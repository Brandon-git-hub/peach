"""定时同步新增文件：每隔一段时间替人点一次资料处理里的「同步新增文件」。

间隔由环境变量 `PEACH_AUTO_SYNC_MINUTES` 给定，未设或为 0 时不启动。每一轮先在本机遍历
媒体库目录，只看目录的修改时间和文件名、修改时间，不读文件内容、不碰账本：

- 文件清单指纹（全部路径，不含系统目录与系统文件）与上次成功发起同步时相同，说明没有文件
  新增、改名或删除，这一轮什么都不做，任务记录里不会每隔几分钟多一条空跑。目录修改时间
  不当指纹：不少文件系统的时间戳粒度粗，前后两次建文件可能落在同一个时间戳上。
- 还有文件在写：下载器的半成品（`partial_download`）或静置未满 `scan.settle_seconds()` 的文件，
  先不发起，等下一轮。超过 `STALE_PARTIAL_SECONDS` 没动的半成品是下载中断留下的，不再挡同步。
- 已有处理任务在跑时也等下一轮，不打断人手发起的任务。

指纹是在发起同步前取的；同步进行中又新增的文件会让下一轮指纹不同，再同步一次。
SMB 地址形态的来源不遍历：每一轮都走网络列目录，代价与全量扫描相当。
"""
from __future__ import annotations

import hashlib
import logging
import os
import threading
import time
from collections.abc import Callable, Iterable
from pathlib import Path

from .discovery_rules import partial_download, system_directory, system_file
from .scan import still_writing

LOGGER = logging.getLogger(__name__)

ENVIRONMENT_VARIABLE = 'PEACH_AUTO_SYNC_MINUTES'
STALE_PARTIAL_SECONDS = 3600


def interval_seconds(environ=os.environ) -> float:
    raw = (environ.get(ENVIRONMENT_VARIABLE) or '').strip()
    if not raw:
        return 0
    try:
        minutes = float(raw)
    except ValueError:
        LOGGER.warning('%s=%r is not a number; scheduled sync stays off', ENVIRONMENT_VARIABLE, raw)
        return 0
    return max(minutes, 0) * 60


def survey(roots: Iterable[Path], now: float | None = None) -> tuple[str, bool]:
    """返回（文件清单指纹, 是否还有文件在写）。读不到的目录跳过，不算变化。"""
    now = time.time() if now is None else now
    digest = hashlib.sha256()
    writing = False
    pending = [Path(root) for root in roots]
    while pending:
        directory = pending.pop()
        try:
            with os.scandir(directory) as iterator:
                entries = sorted(iterator, key=lambda entry: entry.name)
        except OSError:
            continue
        for entry in entries:
            try:
                if entry.is_dir(follow_symlinks=False):
                    if not system_directory(entry.name):
                        pending.append(Path(entry.path))
                        digest.update(f'{entry.path}/\n'.encode('utf-8', 'surrogateescape'))
                    continue
                if system_file(entry.name):
                    continue
                digest.update(f'{entry.path}\n'.encode('utf-8', 'surrogateescape'))
                if writing:
                    continue
                mtime = entry.stat().st_mtime
            except OSError:
                continue
            if partial_download(entry.name):
                writing = now - mtime < STALE_PARTIAL_SECONDS
            else:
                writing = still_writing(mtime, now)
    return digest.hexdigest(), writing


class AutoSync:
    """后台线程。`start_sync` 发起一趟同步新增文件，真的发起了才返回 True。"""

    def __init__(self, start_sync: Callable[[], bool | None], roots: Callable[[], Iterable[Path]],
                 interval: float):
        self._start_sync = start_sync
        self._roots = roots
        self.interval = interval
        self.synced: str | None = None
        self._stop = threading.Event()
        self._thread: threading.Thread | None = None

    def tick(self) -> bool:
        fingerprint, writing = survey(self._roots())
        if fingerprint == self.synced or writing:
            return False
        if not self._start_sync():
            return False
        self.synced = fingerprint
        return True

    def _run(self) -> None:
        while not self._stop.wait(self.interval):
            try:
                self.tick()
            except Exception:
                LOGGER.warning('Scheduled sync of new files failed', exc_info=True)

    def start(self) -> None:
        if self.interval <= 0 or self._thread is not None:
            return
        self._thread = threading.Thread(target=self._run, name='peach-auto-sync', daemon=True)
        self._thread.start()

    def stop(self) -> None:
        self._stop.set()
        if self._thread is not None:
            self._thread.join(timeout=5)
