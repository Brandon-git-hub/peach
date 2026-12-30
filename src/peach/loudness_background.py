"""等待 Peach 空闲，再预先测量新入库和完整缓存的视频响度。"""
from __future__ import annotations

import asyncio
from datetime import datetime
import json
import logging
from pathlib import Path
import re
import sqlite3
from uuid import uuid4

from filelock import FileLock

from .fsutil import atomic_write_text
from .media import MediaNotFound, MediaUnavailable
from .update_tasks import state_for
from .user_messages import UserValueError


LOGGER = logging.getLogger(__name__)
CHECK_SECONDS = 5
WINDOW_TIME = re.compile(r"(?:[01][0-9]|2[0-3]):[0-5][0-9]")
#: 旧版同一个队列文件里还排过九宫格与缩略图，这些键不是响度任务。
FOREIGN_PREFIXES = ("preview:", "timeline:", "photo:", "cover:", "avatar:")


def idle_preferences(body: dict) -> dict:
    changes = {}
    if "loudness_idle" in body:
        if type(body["loudness_idle"]) is not bool:
            raise UserValueError("errors.backgroundWork.invalidLoudness")
        changes["loudness_idle"] = body["loudness_idle"]
    if "window" in body:
        window = body["window"]
        if window is not None and (
            not isinstance(window, dict) or window.keys() != {"start", "end"}
            or any(not isinstance(value, str) or not WINDOW_TIME.fullmatch(value) for value in window.values())
            or window["start"] == window["end"]
        ):
            raise UserValueError("errors.backgroundWork.invalidWindow")
        changes["window"] = window
    return changes


def window_open(window, *, now: datetime | None = None) -> bool:
    if window is None:
        return True
    minute = (now or datetime.now()).strftime("%H:%M")
    start, end = window["start"], window["end"]
    return start <= minute < end if start < end else minute >= start or minute < end


class LoudnessQueue:
    def __init__(self, db_path):
        self.path = state_for(Path(db_path)).parent / "loudness-background.json"
        self.lock = FileLock(str(self.path) + ".lock")

    def _read(self) -> dict:
        try:
            return json.loads(self.path.read_text(encoding="utf-8"))
        except FileNotFoundError:
            return {"enabled": False, "pending": {}}

    def _write(self, state: dict) -> None:
        atomic_write_text(self.path, json.dumps(state))

    def enabled(self) -> bool:
        return self.preferences()["loudness_idle"]

    def preferences(self) -> dict:
        state = {}
        if self.path.is_file():
            with self.lock:
                state = self._read()
        saved = state.get("preferences", {})
        return {"loudness_idle": state.get("enabled", False), "window": saved.get("window")}

    def set_enabled(self, enabled: bool) -> None:
        self.configure({"loudness_idle": enabled})

    def configure(self, changes: dict) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with self.lock:
            state = self._read()
            preferences = state.setdefault("preferences", {})
            state["enabled"] = changes.get("loudness_idle", state["enabled"])
            preferences.update({key: value for key, value in changes.items() if key != "loudness_idle"})
            self._write(state)

    def enqueue(self, identities) -> None:
        if not identities or not self.path.is_file():
            return
        try:
            with self.lock:
                state = self._read()
                if state["enabled"]:
                    state["pending"].update((str(identity), uuid4().hex) for identity in identities)
                    self._write(state)
        except (OSError, ValueError, sqlite3.Error):
            LOGGER.exception("Could not queue background loudness analysis")

    def enqueue_assets(self, connection, asset_ids) -> None:
        if not self.path.is_file():
            return
        try:
            with self.lock:
                state = self._read()
                if not state["enabled"]:
                    return
                entries = []
                for start in range(0, len(asset_ids), 900):
                    ids = asset_ids[start:start + 900]
                    entries.extend(str(identity) for (identity,) in connection.execute(
                        "SELECT id FROM asset WHERE location='local' AND disposal IS NULL "
                        "AND medium='video' AND id IN (" + ",".join("?" * len(ids)) + ")", ids,
                    ))
                if entries:
                    state["pending"].update((key, uuid4().hex) for key in entries)
                    self._write(state)
        except (OSError, ValueError, sqlite3.Error):
            LOGGER.exception("Could not queue new assets for idle processing")

    def first(self) -> tuple[str, str] | None:
        with self.lock:
            state = self._read()
            return next(((key, version) for key, version in state["pending"].items()
                         if not key.startswith(FOREIGN_PREFIXES)), None)

    def complete(self, entry: tuple[str, str]) -> None:
        with self.lock:
            state = self._read()
            key, version = entry
            if state["pending"].get(key) == version:
                del state["pending"][key]
                self._write(state)


class IdleLoudness:
    def __init__(self, queue, analyzer, locate, available):
        self.queue = queue
        self.analyzer = analyzer
        self.locate = locate
        self.available = available
        self.current = None

    def step(self) -> None:
        preferences = self.queue.preferences()
        allowed = window_open(preferences["window"])
        enabled = allowed and preferences["loudness_idle"]
        if self.current is not None:
            entry, future = self.current
            if not future.done():
                if not enabled or not self.available():
                    self.analyzer.interrupt_background()
                return
            if future.result():
                self.queue.complete(entry)
            self.current = None
        if not allowed or not self.analyzer.background_ready():
            return
        entry = self.queue.first() if enabled else None
        if entry is None or not self.available():
            return
        key, _ = entry
        identity = int(key) if key.isdecimal() else key
        try:
            located = self.locate(identity)
        except (MediaNotFound, MediaUnavailable):
            located = None
        if located is None:
            self.queue.complete(entry)
            return
        path, stat = located
        with self.queue.lock:
            current = self.queue.preferences()
            if not current["loudness_idle"] or not window_open(current["window"]):
                return
            status, future = self.analyzer.prepare_background(identity, path, stat)
        if future is not None:
            self.current = entry, future
        elif status in {"ready", "unavailable"}:
            self.queue.complete(entry)

    async def run(self, stop: asyncio.Event) -> None:
        while not stop.is_set():
            try:
                await asyncio.to_thread(self.step)
            except (OSError, ValueError, sqlite3.Error):
                LOGGER.exception("Could not process the background loudness queue")
            try:
                await asyncio.wait_for(stop.wait(), timeout=CHECK_SECONDS)
            except TimeoutError:
                pass
