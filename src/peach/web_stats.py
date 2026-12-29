"""数据面板：库存统计、存储卷、搜索历史与画质目标。

这一域的输出全是聚合数，没有一条是真相字段，都来自 `COUNT`/`SUM`。因此这里的函数都可以走 `contract.cached()`，也都必须能在
缓存被 `cache_bust()` 清掉时安全丢弃结果——口径见 `web_state.WebContract.cached`。

存储卷一节读的是真实挂载点：不在线的来源要显示成「未挂载」而不是 0 字节，
否则面板会把一整块外置盘报告成「空的」。
"""
from __future__ import annotations

import os

from concurrent.futures import ThreadPoolExecutor
from datetime import datetime

from .catalog_rules import tag_cat
from .catalog_vocabulary import LENGTH_BANDS, QUALITY_BANDS
from . import interface_text, media_libraries, settings_file
from .config import LOCATION_ROOT_DECLARATIONS
from .media_io import volume_usage
from .platform import is_unmapped, system_volume, translate_ledger_path
from .web_activity import DEFAULT_PROFILE_ID
from .web_catalog import tag_is_not_a_performer_name, tag_not_hidden
from .media_sources import cost_for
from .web_state import CACHE_TTL, WebContract


def q_search_history(contract: WebContract, limit: int = 10):
    with contract.read_connection() as connection:
        rows = connection.execute(
            "SELECT query FROM search_history ORDER BY last_used_at DESC, query LIMIT ?",
            (max(1, min(limit, 50)),),
        ).fetchall()
    return {"items": [row["query"] for row in rows]}


TASTE_WINDOWS = {"all": None, "7d": 7, "30d": 30, "90d": 90, "365d": 365}


def w_search_history(contract: WebContract, body):
    operation = body.get("operation", "remember")
    query = str(body.get("query", "")).strip()
    if operation == "remove":
        if not query:
            raise ValueError("query is required")
        with contract.write_transaction() as connection:
            connection.execute("DELETE FROM search_history WHERE query=?", (query,))
        return {"ok": True, "operation": operation}
    if operation != "remember" or not query or len(query) > 200:
        raise ValueError("invalid search history request")
    with contract.write_transaction() as connection:
        connection.execute(
            "INSERT INTO search_history(query,used_count,last_used_at) VALUES(?,1,datetime('now')) "
            "ON CONFLICT(query) DO UPDATE SET used_count=used_count+1,last_used_at=excluded.last_used_at",
            (query,),
        )
    return {"ok": True, "operation": operation}

#: 有显示名的存储卷种类：`taste.volume.<种类>.name`，一个来源有几个根时用 `.numbered` 带序号。
#: 不在这里的来源代号原样显示。
STORAGE_KINDS = ("system", "local", "115", "pikpak")
#: 每个根的在线与容量探测期限（秒）；网盘挂载卡住时这一行按离线显示。
VOLUME_PROBE_SECONDS = 10.0


def phrase_fields(name: str, *, code: str, params: dict | None = None) -> dict:
    """结果里的一个显示字段：`<name>` 是按 zh-CN 渲染好的原文，旁边是 `<name>_code` 与 `<name>_params`。"""
    params = dict(params or {})
    return {name: interface_text.text(f"server:{code}", params), f"{name}_code": code, f"{name}_params": params}


def _volume_label(kind: str, index: int | None = None) -> dict:
    """存储卷的显示名：`label` 原文，配 `label_code` 与 `label_params`。"""
    if kind not in STORAGE_KINDS:
        return {"label": kind if index is None else f"{kind} {index}", "label_code": None, "label_params": {}}
    if index is None:
        return phrase_fields("label", code=f"taste.volume.{kind}.name")
    return phrase_fields("label", code=f"taste.volume.{kind}.numbered", params={"index": index})


def _volume_key(root, device) -> tuple[object, ...]:
    """根目录所在的那块卷：同一块卷上的几个根读到的是同一份容量，汇总时只算一次。

    `device` 是 `st_dev`：Windows 上是卷序列号，网盘挂载没有卷 GUID 也有它；POSIX 上是设备号。
    读不到或为 0（有的挂载不报序列号）就认不出是哪块卷，按根各算一卷。
    """
    return ("device", device) if device else ("root", os.path.normcase(str(root)))


def _probe_volume(root, is_system: bool) -> dict:
    """在可终止的子进程里判在线、读容量；卡住或读不到都按离线，统计页和启动预热不跟着卡。"""
    try:
        return volume_usage(root, system=is_system, timeout=VOLUME_PROBE_SECONDS)
    except OSError:
        return {"online": False}


def _storage_volumes() -> list[dict[str, object]]:
    """返回当前主机可验证的系统卷、资源盘和网盘容量。

    一个根一行；取得容量的行带私有的 `_volume`，供 `_storage_stats` 按卷汇总，输出前去掉。
    """
    declarations = [("system", _volume_label("system"), system_volume(), True)] + [
        # 一个来源有几个根就几行；同名来源用序号区分，单根不加。
        (location, _volume_label(location, index + 1 if len(roots) > 1 else None),
         translate_ledger_path(root), False)
        for location, roots in LOCATION_ROOT_DECLARATIONS.items()
        for index, root in enumerate(roots)
    ]
    probing = [(root, is_system) for _kind, _label, root, is_system in declarations if not is_unmapped(root)]
    # 各根并行探测，整页最多等一个期限。
    with ThreadPoolExecutor(max_workers=max(len(probing), 1), thread_name_prefix="peach-volume") as pool:
        probes = dict(zip(probing, pool.map(lambda item: _probe_volume(*item), probing)))
    volumes: list[dict[str, object]] = []
    for kind, label, root, is_system in declarations:
        probe = probes.get((root, is_system), {"online": False})
        mounted = bool(probe.get("online"))
        row: dict[str, object] = {
            "kind": kind,
            **label,
            "root": str(root) if not is_unmapped(root) else None,
            "online": mounted,
            "free": None,
            "used": None,
            "total": None,
        }
        if mounted and probe.get("total") is not None:
            row.update(
                free=probe["free"],
                used=max(probe["total"] - probe["free"], 0),
                total=probe["total"],
                _volume=_volume_key(root, probe.get("device")),
            )
        volumes.append(row)
    return volumes


#: 库存一节只数盘上还在的：标「已消失」的行留着只为个人记录（ADR-0087），不算库存。
#: 回收站里的照旧算进来。播放与消费一节是个人记录本身，不套这一条。
PRESENT = "COALESCE(disposal,'')<>'vanished' AND NOT peach_is_local_extra(name,path)"
PRESENT_A = "COALESCE(a.disposal,'')<>'vanished' AND NOT peach_is_local_extra(a.name,a.path)"


#: 视频的时长与画质分档（`LENGTH_BANDS`、`QUALITY_BANDS`）是账本 `ctx_length`、`ctx_quality` 的取值，
#: 定义在 `catalog_vocabulary`；时长档的显示名由前端按取值给。
#: 画质档里要翻译的那一档（最低一档的取值是中文词）的显示名 code；其余档名本身就是通用写法。
QUALITY_LABEL_CODES = {QUALITY_BANDS[-1]: "taste.qualityBand.low"}


def _bands(c, column: str, order: tuple[str, ...], codes: dict[str, str] | None = None) -> list[dict[str, object]]:
    """一列分档的视频数。判据里的档位按顺序全列出来，没有视频的读 0；账本里多出的档排在后面。
    `codes` 里有的档带上显示名的 `label_code`。"""
    counts = {row[0]: row[1] for row in c.execute(
        f"SELECT {column},count(*) FROM asset WHERE medium='video' AND {column} IS NOT NULL "
        f"AND {PRESENT} GROUP BY {column}")}
    extra = sorted(key for key in counts if key not in order)
    codes = codes or {}
    return [{"k": key, "n": counts.get(key, 0), **({"label_code": codes[key]} if key in codes else {})}
            for key in (*order, *extra)]


def _utc_offset(moment: datetime) -> str:
    offset = moment.strftime("%z") or "+0000"
    return f"UTC{offset[:3]}:{offset[3:]}"


def _play_activity(c) -> dict[str, object]:
    """每个作品最近一次播放落在哪一天、星期几的哪个钟点，按本机时区算。

    形状是 `days`、`hours`、`timezone`。账本每个作品只记最近一次播放的时间，所以一个作品只占一格。"""
    stamps = [row[0] for row in c.execute(
        "SELECT CAST(last_played AS REAL) FROM asset WHERE last_played IS NOT NULL")]
    days: dict[str, int] = {}
    hours: dict[tuple[int, int], int] = {}
    for stamp in stamps:
        if not stamp or stamp <= 0:
            continue
        try:
            moment = datetime.fromtimestamp(stamp).astimezone()
        except (OverflowError, OSError, ValueError):
            continue
        day = moment.date().isoformat()
        days[day] = days.get(day, 0) + 1
        slot = (moment.weekday(), moment.hour)
        hours[slot] = hours.get(slot, 0) + 1
    return {
        "timezone": _utc_offset(datetime.now().astimezone()),
        "days": [{"date": day, "count": count} for day, count in sorted(days.items())],
        "hours": [{"weekday": weekday, "hour": hour, "count": count}
                  for (weekday, hour), count in sorted(hours.items())],
    }


def _replays(c) -> list[dict[str, int]]:
    """播放次数的分布：播过 k 次的作品有几个。合计与 `consumption.played` 相同。"""
    counts: dict[int, int] = {}
    rows = list(c.execute("SELECT play_count,count(*) FROM asset WHERE play_count>0 GROUP BY play_count"))
    for plays, n in rows:
        counts[int(plays)] = counts.get(int(plays), 0) + n
    return [{"k": plays, "n": n} for plays, n in sorted(counts.items())]


#: 库存聚合只依赖编目内容，起播更新的消费统计单独核验完整 asset 版本。
STATS_TABLES = ("asset_catalog", "asset_entity", "entity", "entity_alias", "asset_tag", "asset_tag_preference")
PLAY_STATS_TABLES = ("asset", "asset_preference")


def q_stats(contract: WebContract):
    """库存、消费与存储卷分别按各自依赖缓存。"""
    config = settings_file.active()
    libraries = [(library, media_libraries.predicate(config, library["id"]))
                 for library in media_libraries.libraries(config)]
    out = dict(contract.cached_until_changed(
        "stats-ledger", lambda: _ledger_stats(contract, libraries),
        repr(libraries), tables=STATS_TABLES))
    out.update(contract.cached_until_changed(
        "stats-playback", lambda: _playback_stats(contract),
        _utc_offset(datetime.now().astimezone()), tables=PLAY_STATS_TABLES))
    out.update(contract.cached_for("stats-storage", _storage_stats, ttl=CACHE_TTL))
    return out


def _ledger_stats(contract: WebContract, libraries) -> dict:
    with contract.read_connection() as c:
        out = {}
        out["by_loc"] = [dict(r) for r in c.execute(
            "SELECT location k, count(*) n, COALESCE(sum(size),0) bytes, "
            "SUM(CASE WHEN medium='video' THEN 1 ELSE 0 END) videos "
            f"FROM asset WHERE {PRESENT} GROUP BY location ORDER BY bytes DESC")]
        out["by_medium"] = [dict(r) for r in c.execute(
            "SELECT medium k, count(*) n, COALESCE(sum(size),0) bytes "
            f"FROM asset WHERE {PRESENT} GROUP BY medium ORDER BY bytes DESC")]
        out["by_length"] = _bands(c, "ctx_length", LENGTH_BANDS)
        out["by_quality"] = _bands(c, "ctx_quality", QUALITY_BANDS, QUALITY_LABEL_CODES)
        out["by_library"] = []
        for library, (clause, params) in libraries:
            counts = c.execute(
                "SELECT count(*) videos,COALESCE(sum(a.size),0) bytes FROM asset a "
                f"WHERE a.medium='video' AND {PRESENT_A} AND " + clause, params,
            ).fetchone()
            out["by_library"].append({"k": library["id"], "name": library["name"],
                                      "icon": library["icon"], **dict(counts)})
        v = c.execute(f"SELECT count(*) FROM asset WHERE medium='video' AND {PRESENT}").fetchone()[0]
        def one(sql, *a):
            r = c.execute(sql, a).fetchone()
            return r[0] if r else 0
        out["attribution"] = {
            "videos": v,
            "creator": one("SELECT count(DISTINCT ae.asset_id) FROM asset_entity ae "
                           "JOIN entity e ON e.id=ae.entity_id JOIN asset a ON a.id=ae.asset_id "
                           f"WHERE a.medium='video' AND {PRESENT_A} AND e.kind='creator'"),
            "code": one(f"SELECT count(*) FROM asset WHERE medium='video' AND {PRESENT} "
                        "AND code IS NOT NULL AND code<>''"),
            "studio": one("SELECT count(DISTINCT ae.asset_id) FROM asset_entity ae "
                          "JOIN entity e ON e.id=ae.entity_id JOIN asset a ON a.id=ae.asset_id "
                          f"WHERE a.medium='video' AND {PRESENT_A} AND e.kind='studio'"),
            "thumb": one(f"SELECT count(*) FROM asset WHERE medium='video' AND {PRESENT} "
                         "AND snapshot_path IS NOT NULL"),
            "duration": one(f"SELECT count(*) FROM asset WHERE medium='video' AND {PRESENT} "
                            "AND duration IS NOT NULL"),
        }
        out["tag_source"] = [dict(r) for r in c.execute(
            "SELECT source k, count(*) n, count(DISTINCT asset_id) assets "
            "FROM asset_tag GROUP BY source ORDER BY n DESC")]
        # 内容标签与详情页同一口径：不按写入来源挑（刮削、批次、复核、手动都算），
        # 只去掉演员名和用户隐藏的标签；覆盖与排行用同一判据。
        content_tags = ("FROM asset_tag t JOIN asset a ON a.id=t.asset_id "
                        f"WHERE a.medium='video' AND {PRESENT_A} "
                        "AND " + tag_is_not_a_performer_name("peach_normalize(t.tag)") + " "
                        "AND " + tag_not_hidden('t.asset_id', 'peach_normalize(t.tag)') + " ")
        out["tag_cov"] = one("SELECT count(DISTINCT t.asset_id) " + content_tags)
        out["top_tags"] = [dict(r, cat=tag_cat(r["k"])) for r in c.execute(
            "SELECT t.tag k, count(*) n " + content_tags + "GROUP BY t.tag ORDER BY n DESC LIMIT 30")]
    return out


def _playback_stats(contract: WebContract) -> dict:
    with contract.read_connection() as c:
        out = {}
        def one(sql, *args):
            row = c.execute(sql, args).fetchone()
            return row[0] if row else 0
        tables = {row[0] for row in c.execute(
            "SELECT name FROM sqlite_schema WHERE type='table'"
        )}
        out["consumption"] = {
            "played": one("SELECT count(*) FROM asset WHERE play_count>0"),
            "play_seconds": one("SELECT COALESCE(sum(play_seconds),0) FROM asset"),
            "o_total": one("SELECT COALESCE(sum(o_count),0) FROM asset"),
            "liked": one("SELECT count(*) FROM asset_preference WHERE profile_id=? AND liked=1",
                         DEFAULT_PROFILE_ID) if "asset_preference" in tables else 0,
            "dislike": one("SELECT count(*) FROM asset WHERE feedback='dislike'"),
            "seen": one("SELECT count(*) FROM asset WHERE feedback='seen'"),
            "trash": one("SELECT count(*) FROM asset WHERE disposal='trash'"),
            "skimmed": one("SELECT count(*) FROM asset WHERE duration>0 AND play_seconds>0 "
                           "AND max_reached>0.6 AND play_seconds/duration < max_reached-0.25"),
        }
        out["recent"] = [dict(r, kind="library") for r in c.execute(
            "SELECT id,name,creator,play_seconds,duration,max_reached,leave_ratio,o_count,"
            "CAST(last_played AS REAL) last_played FROM asset WHERE last_played IS NOT NULL "
            "ORDER BY CAST(last_played AS REAL) DESC LIMIT 12")]
        out["play_activity"] = _play_activity(c)
        out["replays"] = _replays(c)
    return out


def _storage_stats() -> dict:
    """存储卷列表一个根一行；汇总按卷算，同一块盘上配了几个根也只计一次容量和一个卷。"""
    rows = _storage_volumes()
    # 没取得容量的行认不出卷，各算一个。
    keys = [row.pop("_volume", None) or ("row", index) for index, row in enumerate(rows)]
    volumes: dict[object, dict[str, object]] = {}
    for key, row in zip(keys, rows):
        volumes.setdefault(key, row)
    measured = [row for row in volumes.values() if row["total"] is not None]
    out = {"storage_volumes": rows}
    out["storage_summary"] = {
        "volumes": len(volumes),
        "online": len({key for key, row in zip(keys, rows) if row["online"]}),
        "measured": len(measured),
        "free": sum(int(row["free"]) for row in measured),
        "used": sum(int(row["used"]) for row in measured),
        "total": sum(int(row["total"]) for row in measured),
    }
    system = next((row for row in out["storage_volumes"] if row["kind"] == "system"), None)
    out["system_disk"] = (
        {"root": system["root"], "free": system["free"], "total": system["total"]}
        if system and system["total"] is not None else None
    )
    out["disk_c"] = out["system_disk"]  # 0.6.x 客户端兼容别名
    return out


def q_quality_goals(contract: WebContract, args):
    """List explicit better-version targets for the management surface."""
    limit = min(max(int(args.get("limit", "60")), 1), 200)
    offset = max(int(args.get("offset", "0")), 0)
    with contract.read_connection() as connection:
        rows = [dict(row) for row in connection.execute(
            "SELECT a.id,a.name,a.code,a.location,a.path,a.size,a.duration,a.snapshot_path,a.studio,a.release_date,"
            "g.reason,g.updated_at FROM asset_quality_goal g "
            "JOIN asset a ON a.id=g.asset_id "
            "WHERE g.profile_id=? AND g.wanted=1 "
            "ORDER BY g.updated_at DESC,a.id DESC",
            (DEFAULT_PROFILE_ID,),
        )]
    # 按番号或文件名找一部，先于列筛选：列头的候选项跟着搜索结果收窄。
    needle = str(args.get("q") or "").strip().casefold()
    if needle:
        rows = [row for row in rows if needle in f"{row.get('code') or ''}\n{row.get('name') or ''}".casefold()]
    from .media_identity import ownership
    config = settings_file.active()
    for row in rows:
        # 媒体库归属同作品列表（`web_catalog.attach_artwork_fields`）：按路径算，路径不下发。
        row["library_id"] = ownership(config, row.get('path') or '').get("library_id", "")
    from .table_filters import MEDIA_RANGE_READERS, filter_rows
    rows, facets = filter_rows(rows, args.get("column_filters"), {
        "library": lambda row: [row["library_id"] or "none"],
        "source": lambda row: [row["location"] or "none"],
        "reason": lambda row: [part.strip() for part in (row["reason"] or "").split("/") if part.strip()],
    }, ranges=MEDIA_RANGE_READERS)
    total = len(rows)
    rows = rows[offset:offset + limit]
    cast: dict[int, list[str]] = {row["id"]: [] for row in rows}
    if cast:
        from .web_catalog import con_entities

        ids = list(cast)
        for asset_id, _, kind, name in con_entities(contract, ids, ",".join("?" for _ in ids)):
            if kind == "performer":
                cast[asset_id].append(name)
    for row in rows:
        row["cost"] = cost_for(row['location'], row.pop('path', None))
        row["has_thumb"] = contract.has_snapshot(row["snapshot_path"])
        row["has_cover"] = contract.has_cover(row.get("code"))
        row["cover_version"] = contract.cover_version(row.get("code"))
        row["performers"] = cast[row["id"]]
        row.pop("snapshot_path", None)
    return {"total": total, "items": rows, "offset": offset, "column_facets": facets,
            "has_more": offset + len(rows) < total}
