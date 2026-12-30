"""浏览器的本机版本快照；读取不触发外部更新检查。"""
from __future__ import annotations

import hashlib
from functools import lru_cache
from pathlib import Path

from . import __version__, release_updates
from .buildinfo import frozen_build
from .config import PROJECT_ROOT


def runtime_identity() -> dict:
    paths = list(sorted(Path(__file__).parent.glob('*.py')))
    paths += sorted((PROJECT_ROOT / 'web/dist').glob('*'))
    signature = tuple((str(path), path.stat().st_mtime_ns, path.stat().st_size)
                      for path in paths if path.is_file())
    return _identity(signature)


@lru_cache(maxsize=1)
def _identity(signature) -> dict:
    digest = hashlib.sha256(__version__.encode())
    build = frozen_build()
    if build is not None:
        digest.update(str(build).encode())
    for name, _, _ in signature:
        path = Path(name)
        digest.update(path.name.encode())
        digest.update(path.read_bytes())
    return {'version': __version__, 'build_id': digest.hexdigest()[:24]}


def snapshot() -> dict:
    """这份 fork 没有发行渠道，不检查新版本：`release` 固定为未检查，横幅只报运行版本、迁移与修复。"""
    return {'runtime': runtime_identity(), 'release': release_updates.snapshot()}
