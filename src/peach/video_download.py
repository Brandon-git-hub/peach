"""贴网址下载影片：在服务里跑 yt-dlp，直接下到选定媒体库的目录。

- 下载器：yt-dlp 官方发布的 zipapp（`yt-dlp` 单文件，用本进程的 Python 运行），装在
  `tools_root/yt-dlp/`，按同一发布的 `SHA2-256SUMS` 核对后才换上。站点改版很快，所以不进
  锁定依赖，由页面上的「更新」取最新发布；第一次下载时没有就先装。
- 落盘：下到媒体库第一个本机根目录，文件名 `%(title).50s [%(id)s].%(ext)s`。下载中的
  `.part`、分段文件由扫描的半成品规则略过；下完后等静置期过了，替人点一次定时同步，
  没设定时同步时，下一次手动同步新增文件会收进来。
- Cookie：每个站上传一次 cookies.txt（Netscape 格式），存在 secrets 目录、权限 600，
  按网址的主机名挑对应站点的那份交给 yt-dlp。yt-dlp 跑完会把更新过的 cookie 写回同一个文件。

队列只在内存里：一次跑一个，重启后清空；没下完的 `.part` 留在原处，同一网址再下会续传。
"""
from __future__ import annotations

import hashlib
import logging
import os
import re
import subprocess
import sys
import threading
import time
import uuid
from collections import deque
from pathlib import Path
from urllib.parse import urlsplit

from .user_messages import UserValueError

LOGGER = logging.getLogger(__name__)

RELEASE = "https://github.com/yt-dlp/yt-dlp/releases/latest/download/"
OUTPUT_TEMPLATE = "%(title).50s [%(id)s].%(ext)s"
#: 页面上保留几条已结束的下载。
KEEP_FINISHED = 30
#: 失败时带回页面的 yt-dlp 输出行数。
ERROR_LINES = 4
COOKIE_LIMIT = 1024 * 1024
_PROGRESS = re.compile(r"^PEACH-PROGRESS\s+(\S+)\s+(\S+)\s+(\S+)")
_FILE = re.compile(r"^PEACH-FILE\s+(.+)$")


# ---- 下载器 ---------------------------------------------------------------

def tool_path(tools_root: Path) -> Path:
    return Path(tools_root) / "yt-dlp" / "yt-dlp"


def tool_version(tools_root: Path) -> str | None:
    path = tool_path(tools_root)
    if not path.is_file():
        return None
    try:
        done = subprocess.run([sys.executable, str(path), "--version"], capture_output=True,
                              text=True, encoding="utf-8", errors="replace", timeout=30, check=False)
    except (OSError, subprocess.TimeoutExpired):
        return None
    return (done.stdout.strip() or None) if done.returncode == 0 else None


def install_tool(tools_root: Path, *, fetch=None) -> str:
    """取最新发布并核对校验和，成功才替换旧文件；返回新版本号。"""
    if fetch is None:
        from .public_http import get

        def fetch(url):
            response = get(url, timeout=120, max_bytes=64 * 1024 * 1024)
            if response.status != 200:
                raise UserValueError("api.downloads.toolFetchFailed", params={"status": response.status})
            return response.body
    sums = fetch(RELEASE + "SHA2-256SUMS").decode("utf-8", "replace")
    expected = next((line.split()[0] for line in sums.splitlines()
                     if line.split()[1:] == ["yt-dlp"]), None)
    if not expected:
        raise UserValueError("api.downloads.toolChecksumMissing")
    body = fetch(RELEASE + "yt-dlp")
    if hashlib.sha256(body).hexdigest() != expected.lower():
        raise UserValueError("api.downloads.toolChecksumMismatch")
    path = tool_path(tools_root)
    path.parent.mkdir(parents=True, exist_ok=True)
    staging = path.with_name("yt-dlp.new")
    staging.write_bytes(body)
    staging.chmod(0o755)
    os.replace(staging, path)
    return tool_version(tools_root) or ""


# ---- Cookie ---------------------------------------------------------------

def _site_of(host: str) -> str:
    labels = host.strip(".").lower().split(".")
    return ".".join(labels[-2:])


def _cookie_rows(text: str):
    for line in text.splitlines():
        if line.startswith("#HttpOnly_"):
            line = line[len("#HttpOnly_"):]
        elif not line.strip() or line.startswith("#"):
            continue
        fields = line.split("\t")
        if len(fields) == 7:
            yield fields


def cookie_dir(secrets_root: Path) -> Path:
    return Path(secrets_root) / "yt-dlp-cookies"


def save_cookies(secrets_root: Path, text: str) -> list[str]:
    """把一份 cookies.txt 按站点拆开存；返回存了哪些站。"""
    if len(text.encode("utf-8")) > COOKIE_LIMIT:
        raise UserValueError("api.downloads.cookieTooLarge")
    sites: dict[str, list[str]] = {}
    for fields in _cookie_rows(text):
        sites.setdefault(_site_of(fields[0]), []).append("\t".join(fields))
    sites.pop("", None)
    if not sites:
        raise UserValueError("api.downloads.cookieInvalid")
    folder = cookie_dir(secrets_root)
    folder.mkdir(parents=True, exist_ok=True)
    folder.chmod(0o700)
    for site, rows in sites.items():
        target = folder / f"{site}.txt"
        descriptor = os.open(target.with_suffix(".new"), os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
        with os.fdopen(descriptor, "w", encoding="utf-8") as handle:
            handle.write("# Netscape HTTP Cookie File\n" + "\n".join(rows) + "\n")
        os.replace(target.with_suffix(".new"), target)
    return sorted(sites)


def cookie_sites(secrets_root: Path, now: float | None = None) -> list[dict]:
    """已存的站点、上传时间与最晚到期时间；全部 cookie 都过期时 `expired`。"""
    now = time.time() if now is None else now
    rows = []
    for path in sorted(cookie_dir(secrets_root).glob("*.txt")):
        expiries = []
        for fields in _cookie_rows(path.read_text(encoding="utf-8", errors="replace")):
            try:
                expiries.append(int(fields[4]))
            except ValueError:
                continue
        latest = max(expiries, default=0)
        rows.append({"site": path.stem, "updated_at": int(path.stat().st_mtime),
                     "expires_at": latest or None, "expired": bool(latest) and latest < now})
    return rows


def delete_cookies(secrets_root: Path, site: str) -> None:
    if not re.fullmatch(r"[a-z0-9.-]+", site or ""):
        raise UserValueError("api.downloads.cookieInvalid")
    (cookie_dir(secrets_root) / f"{site}.txt").unlink(missing_ok=True)


def cookie_for(secrets_root: Path, url: str) -> Path | None:
    host = (urlsplit(url).hostname or "").lower()
    path = cookie_dir(secrets_root) / f"{_site_of(host)}.txt"
    return path if host and path.is_file() else None


# ---- 队列 -----------------------------------------------------------------

def command(tool: Path, url: str, folder: Path, cookies: Path | None) -> list[str]:
    args = [sys.executable, str(tool), "--newline", "--progress", "--no-mtime",
            "--remux-video", "mp4", "-P", str(folder), "-o", OUTPUT_TEMPLATE,
            "--progress-template",
            "download:PEACH-PROGRESS %(progress._percent_str)s %(progress._speed_str)s %(progress._eta_str)s",
            "--print", "after_move:PEACH-FILE %(filepath)s"]
    if cookies is not None:
        args += ["--cookies", str(cookies)]
    return args + ["--", url]


class DownloadQueue:
    """一次跑一个 yt-dlp；状态给页面轮询。"""

    def __init__(self, tools_root: Path, secrets_root: Path, *, after_download=None, runner=None):
        self.tools_root = Path(tools_root)
        self.secrets_root = Path(secrets_root)
        #: 一个文件下完后调用（参数是文件路径）；服务里用来替人点定时同步。
        self.after_download = after_download
        self._runner = runner or subprocess.Popen
        self._lock = threading.Lock()
        self._jobs: deque[dict] = deque()
        self._process: subprocess.Popen | None = None
        self._thread: threading.Thread | None = None
        self._tool_busy = False

    def snapshot(self) -> list[dict]:
        with self._lock:
            return [dict(job) for job in reversed(self._jobs)]

    def add(self, url: str, library: dict, folder: Path) -> dict:
        url = (url or "").strip()
        if urlsplit(url).scheme not in ("http", "https") or not urlsplit(url).hostname:
            raise UserValueError("api.downloads.urlInvalid")
        job = {"id": uuid.uuid4().hex[:12], "url": url, "library": library["id"],
               "library_name": library["name"], "folder": str(folder), "status": "queued",
               "percent": None, "speed": "", "eta": "", "files": [], "error": "",
               "created_at": int(time.time())}
        with self._lock:
            self._jobs.append(job)
            finished = [item for item in self._jobs if item["status"] in ("done", "failed", "cancelled")]
            for item in finished[:-KEEP_FINISHED] if len(finished) > KEEP_FINISHED else []:
                self._jobs.remove(item)
            if self._thread is None or not self._thread.is_alive():
                self._thread = threading.Thread(target=self._work, name="peach-video-download", daemon=True)
                self._thread.start()
        return dict(job)

    def cancel(self, job_id: str) -> None:
        with self._lock:
            job = next((item for item in self._jobs if item["id"] == job_id), None)
            if job is None:
                return
            if job["status"] == "queued":
                job["status"] = "cancelled"
            elif job["status"] == "running":
                job["status"] = "cancelled"
                if self._process is not None:
                    self._process.terminate()

    def update_tool(self) -> str:
        with self._lock:
            if self._tool_busy or any(job["status"] == "running" for job in self._jobs):
                raise UserValueError("api.downloads.busy")
            self._tool_busy = True
        try:
            return install_tool(self.tools_root)
        finally:
            with self._lock:
                self._tool_busy = False

    def _next(self) -> dict | None:
        with self._lock:
            job = next((item for item in self._jobs if item["status"] == "queued"), None)
            if job is None:
                self._thread = None
                return None
            job["status"] = "running"
            return job

    def _set(self, job: dict, **fields) -> None:
        with self._lock:
            if job["status"] == "running":
                job.update(fields)

    def _work(self) -> None:
        while (job := self._next()) is not None:
            try:
                self._run(job)
            except Exception as exc:  # 后台异常要变成页面看得到的失败
                LOGGER.warning("Video download failed", exc_info=True)
                self._set(job, status="failed", error=str(exc)[:500])

    def _run(self, job: dict) -> None:
        tool = tool_path(self.tools_root)
        if not tool.is_file():
            with self._lock:
                self._tool_busy = True
            try:
                install_tool(self.tools_root)
            finally:
                with self._lock:
                    self._tool_busy = False
        cookies = cookie_for(self.secrets_root, job["url"])
        tail: deque[str] = deque(maxlen=ERROR_LINES)
        process = self._runner(command(tool, job["url"], Path(job["folder"]), cookies),
                               stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,
                               encoding="utf-8", errors="replace", bufsize=1)
        with self._lock:
            self._process = process
            cancelled = job["status"] == "cancelled"
        if cancelled:
            process.terminate()
        for line in process.stdout:
            line = line.rstrip()
            if progress := _PROGRESS.match(line):
                percent = progress.group(1).rstrip("%")
                self._set(job, percent=float(percent) if re.fullmatch(r"[\d.]+", percent) else None,
                          speed=progress.group(2), eta=progress.group(3))
            elif found := _FILE.match(line):
                with self._lock:
                    job["files"].append(Path(found.group(1)).name)
                if self.after_download is not None:
                    self.after_download(Path(found.group(1)))
            elif line:
                tail.append(line)
        code = process.wait()
        with self._lock:
            self._process = None
        if code == 0:
            self._set(job, status="done", percent=100.0, speed="", eta="")
        else:
            hint = "cookie" if cookies is not None else ""
            self._set(job, status="failed", error="\n".join(tail)[-800:], hint=hint)
