"""下载页：下载器的安装核对、按站点存 cookie、yt-dlp 输出变成队列状态。"""
from __future__ import annotations

import hashlib
import os
import stat
import tempfile
import threading
import time
import unittest
from pathlib import Path

from peach import video_download
from peach.user_messages import UserValueError

COOKIES = (
    "# Netscape HTTP Cookie File\n"
    ".x.com\tTRUE\t/\tTRUE\t1893456000\tauth_token\tabc\n"
    "#HttpOnly_.x.com\tTRUE\t/\tTRUE\t1000\tct0\tdef\n"
    "www.youtube.com\tFALSE\t/\tFALSE\t0\tPREF\tf1\n"
)


class FakeProcess:
    def __init__(self, lines, code=0, gate=None):
        self._lines, self._code, self._gate = lines, code, gate
        self.terminated = False

    @property
    def stdout(self):
        for line in self._lines:
            if self._gate is not None:
                self._gate.wait(5)
            if self.terminated:
                return
            yield line + "\n"

    def wait(self):
        return -15 if self.terminated else self._code

    def terminate(self):
        self.terminated = True
        if self._gate is not None:
            self._gate.set()


class VideoDownloadTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.tools = self.root / "tools"
        self.secrets = self.root / "secrets"
        self.media = self.root / "media"
        self.media.mkdir()

    def _install_fake_tool(self):
        path = video_download.tool_path(self.tools)
        path.parent.mkdir(parents=True)
        path.write_text("")

    def _wait(self, queue, status):
        deadline = time.time() + 5
        while time.time() < deadline:
            jobs = queue.snapshot()
            if jobs and jobs[0]["status"] == status:
                return jobs[0]
            time.sleep(0.01)
        self.fail(f"job did not reach {status}: {queue.snapshot()}")

    def test_install_replaces_tool_only_when_checksum_matches(self):
        body = b"#!/usr/bin/env python3\nprint('2026.12.01')\n"
        sums = f"{hashlib.sha256(body).hexdigest()}  yt-dlp\n00ff  yt-dlp.exe\n".encode()
        video_download.install_tool(self.tools, fetch=lambda url: sums if url.endswith("SUMS") else body)
        installed = video_download.tool_path(self.tools)
        self.assertEqual(installed.read_bytes(), body)
        if os.name == "posix":  # Windows 没有可执行位
            self.assertTrue(installed.stat().st_mode & stat.S_IXUSR)

        with self.assertRaises(UserValueError):
            video_download.install_tool(self.tools, fetch=lambda url: sums if url.endswith("SUMS") else b"tampered")
        self.assertEqual(installed.read_bytes(), body)

    def test_cookies_are_split_by_site_and_private(self):
        self.assertEqual(video_download.save_cookies(self.secrets, COOKIES), ["x.com", "youtube.com"])
        saved = video_download.cookie_dir(self.secrets) / "x.com.txt"
        if os.name == "posix":  # Windows 不按 POSIX 权限位存
            self.assertEqual(stat.S_IMODE(saved.stat().st_mode), 0o600)
        self.assertIn("ct0", saved.read_text())
        self.assertNotIn("PREF", saved.read_text())

        sites = {row["site"]: row for row in video_download.cookie_sites(self.secrets, now=1_800_000_000)}
        self.assertEqual(sites["x.com"]["expires_at"], 1893456000)
        self.assertFalse(sites["x.com"]["expired"])
        self.assertIsNone(sites["youtube.com"]["expires_at"])

        self.assertEqual(video_download.cookie_for(self.secrets, "https://x.com/u/status/1"), saved)
        self.assertEqual(video_download.cookie_for(self.secrets, "https://m.youtube.com/watch?v=1").name,
                         "youtube.com.txt")
        self.assertIsNone(video_download.cookie_for(self.secrets, "https://vimeo.com/1"))

        video_download.delete_cookies(self.secrets, "x.com")
        self.assertFalse(saved.exists())
        with self.assertRaises(UserValueError):
            video_download.delete_cookies(self.secrets, "../x")
        with self.assertRaises(UserValueError):
            video_download.save_cookies(self.secrets, "not a cookie file")

    def test_command_passes_url_after_options_and_cookie_when_present(self):
        tool = Path("/t/yt-dlp")
        args = video_download.command(tool, "https://x.com/a", self.media, None)
        self.assertEqual(args[-2:], ["--", "https://x.com/a"])
        self.assertNotIn("--cookies", args)
        self.assertEqual(args[args.index("-P") + 1], str(self.media))
        self.assertEqual(args[args.index("-o") + 1], "%(title).50s [%(id)s].%(ext)s")
        cookie = Path("/s/x.com.txt")
        with_cookie = video_download.command(tool, "https://x.com/a", self.media, cookie)
        self.assertEqual(with_cookie[with_cookie.index("--cookies") + 1], str(cookie))

    def test_queue_reports_progress_file_and_failure(self):
        self._install_fake_tool()
        downloaded = []
        runs = iter([
            FakeProcess(["[x] Extracting", "PEACH-PROGRESS  42.5% 1.2MiB/s 00:10",
                         f"PEACH-FILE {self.media / 'clip [1].mp4'}"]),
            FakeProcess(["ERROR: [x] 1: Requested format is not available", "ERROR: login required"], code=1),
        ])
        seen = []

        def runner(args, **_):
            seen.append(args)
            return next(runs)
        queue = video_download.DownloadQueue(self.tools, self.secrets, after_download=downloaded.append,
                                             runner=runner)
        library = {"id": "lib", "name": "X"}
        queue.add("https://x.com/a", library, self.media)
        done = self._wait(queue, "done")
        self.assertEqual(done["files"], ["clip [1].mp4"])
        self.assertEqual(done["percent"], 100.0)
        self.assertEqual(downloaded, [self.media / "clip [1].mp4"])

        queue.add("https://x.com/b", library, self.media)
        failed = self._wait(queue, "failed")
        self.assertIn("login required", failed["error"])
        self.assertEqual(seen[1][-1], "https://x.com/b")

        with self.assertRaises(UserValueError):
            queue.add("file:///etc/passwd", library, self.media)

    def test_cancel_stops_running_download(self):
        self._install_fake_tool()
        gate = threading.Event()
        process = FakeProcess(["PEACH-PROGRESS 1% - -", "PEACH-PROGRESS 2% - -"], gate=gate)
        queue = video_download.DownloadQueue(self.tools, self.secrets, runner=lambda *_a, **_k: process)
        job = queue.add("https://x.com/a", {"id": "lib", "name": "X"}, self.media)
        self._wait(queue, "running")
        queue.cancel(job["id"])
        self._wait(queue, "cancelled")
        self.assertTrue(process.terminated)


if __name__ == "__main__":
    unittest.main()
