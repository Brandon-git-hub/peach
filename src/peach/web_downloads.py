"""下载页（`/downloads`）的 JSON 契约：队列、可下载的媒体库、站点 cookie 与下载器版本。

下载本身在 `video_download.DownloadQueue`；这里只把媒体库换成本机目录、把请求体交过去。
这些端点都不碰账本：文件落盘后由同步新增文件登记。
"""
from __future__ import annotations

import os
from pathlib import Path

from . import video_download
from .user_messages import UserValueError


def _folders(config) -> list[tuple[dict, Path]]:
    """每个媒体库取第一个本机、可写的根目录；没有的库不出现在下载页。"""
    from . import media_libraries
    from .platform import translate_ledger_path
    rows = []
    for library in media_libraries.libraries(config):
        for root in library["roots"]:
            if root["location"] != "local":
                continue
            folder = translate_ledger_path(root["root"])
            if folder.is_dir() and os.access(folder, os.W_OK):
                rows.append((library, folder))
                break
    return rows


def q_downloads(contract, _args):
    from . import settings_file
    folders = _folders(settings_file.active())
    return {
        "jobs": contract.video_downloads.snapshot(),
        "libraries": [{"id": library["id"], "name": library["name"]} for library, _ in folders],
        "cookies": video_download.cookie_sites(contract.follow_secrets_root),
        "tool": {"version": video_download.tool_version(contract.tools_root)},
    }


def w_download_add(contract, body):
    from . import settings_file
    library = (body or {}).get("library") or ""
    match = next(((row, folder) for row, folder in _folders(settings_file.active()) if row["id"] == library), None)
    if match is None:
        raise UserValueError("api.downloads.libraryUnavailable")
    return {"job": contract.video_downloads.add((body or {}).get("url") or "", *match)}


def w_download_cancel(contract, body):
    contract.video_downloads.cancel(str((body or {}).get("id") or ""))
    return {"ok": True}


def w_download_tool(contract, _body):
    return {"version": contract.video_downloads.update_tool()}


def w_download_cookies(contract, body):
    text = (body or {}).get("text")
    if not isinstance(text, str):
        raise UserValueError("api.downloads.cookieInvalid")
    return {"sites": video_download.save_cookies(contract.follow_secrets_root, text)}


def w_download_cookies_delete(contract, body):
    video_download.delete_cookies(contract.follow_secrets_root, str((body or {}).get("site") or ""))
    return {"ok": True}
