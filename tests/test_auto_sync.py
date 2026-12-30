"""定时同步新增文件：只在媒体库目录有变化、且没有文件还在写时才发起同步。"""
from __future__ import annotations

import os
import tempfile
import time
import unittest
from pathlib import Path
from unittest.mock import patch

from peach.auto_sync import STALE_PARTIAL_SECONDS, AutoSync, interval_seconds


def _age(path: Path, seconds: float) -> None:
    stamp = time.time() - seconds
    os.utime(path, (stamp, stamp))


class AutoSyncTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        settle = patch.dict(os.environ, {'PEACH_SCAN_SETTLE_SECONDS': '60'})
        settle.start()
        self.addCleanup(settle.stop)
        self.started = 0
        self.accept = True
        self.sync = AutoSync(self._start, lambda: [self.root, self.root / 'missing'], interval=60)

    def _start(self):
        self.started += 1
        return self.accept

    def _add(self, relative: str, age: float = 600) -> Path:
        path = self.root / relative
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(b'0')
        _age(path, age)
        return path

    def test_syncs_once_per_change_and_ignores_unreadable_roots(self):
        self._add('jav/a.mp4')
        self.assertTrue(self.sync.tick())
        self.assertFalse(self.sync.tick())
        self._add('jav/b.mp4')
        self.assertTrue(self.sync.tick())
        self.assertEqual(self.started, 2)

    def test_waits_while_a_file_is_still_being_written(self):
        fresh = self._add('jav/a.mp4', age=5)
        self.assertFalse(self.sync.tick())
        _age(fresh, 120)
        self.assertTrue(self.sync.tick())

    def test_waits_for_a_download_in_progress_but_not_an_abandoned_one(self):
        part = self._add('fc2/b.mp4.part', age=600)
        self.assertFalse(self.sync.tick())
        _age(part, STALE_PARTIAL_SECONDS + 60)
        self.assertTrue(self.sync.tick())

    def test_retries_next_round_when_a_task_is_already_running(self):
        self._add('jav/a.mp4')
        self.accept = False
        self.assertFalse(self.sync.tick())
        self.accept = True
        self.assertTrue(self.sync.tick())
        self.assertEqual(self.started, 2)

    def test_system_directories_do_not_count_as_changes(self):
        self._add('jav/a.mp4')
        (self.root / 'jav' / '@eaDir').mkdir()
        self.assertTrue(self.sync.tick())
        self._add('jav/@eaDir/a.mp4/SYNOPHOTO_THUMB_M.jpg', age=1)
        self.assertFalse(self.sync.tick())
        self.assertEqual(self.started, 1)

    def test_interval_comes_from_the_environment_and_defaults_to_off(self):
        self.assertEqual(interval_seconds({}), 0)
        self.assertEqual(interval_seconds({'PEACH_AUTO_SYNC_MINUTES': '10'}), 600)
        self.assertEqual(interval_seconds({'PEACH_AUTO_SYNC_MINUTES': 'often'}), 0)
        self.assertEqual(interval_seconds({'PEACH_AUTO_SYNC_MINUTES': '-3'}), 0)


if __name__ == '__main__':
    unittest.main()
