"""库外 JAV 作品的封面：按番号取官方封面装进本机封面目录，并逐番号记下取图结果。

详情页按需调用 `ensure_cover`；封面走馆藏那一条：官方候选复用 `jav_cover_fetch.best_cover`，
来源图复用详情的身份校验与缓存，落盘是 `cover_artwork.install_cover`。文件到手、建成 `asset`
之后，这张封面原样就是它的封面。本机已有的封面不再取。
"""
from __future__ import annotations

import hashlib
import json
import re
import time
from datetime import datetime
from pathlib import Path

from . import interface_text, metadata_routes
from .catalog_rules import normalise_code_key
from .user_messages import UserFacingError

#: 官方渠道落空时再问发行方与社区图源的内容类型；有码的官方渠道本来就有好几家。
COVER_FALLBACK_TYPES = ("fc2", "uncensored", "amateur", "unsure")
#: 要本机浏览器过验证的站点，取封面时不问。
FC2_BROWSER_SITES = ("fc2ppvdb", "javten")
#: 一部封面最多等多久（秒）。
COVER_SECONDS = 30


def has_local_cover(cover_root: Path, code: str) -> bool:
    from .library_processing import cover_settled
    key = normalise_code_key(code)
    return bool(key) and cover_settled(Path(cover_root) / f"{key}.jpg")


def fetch_cover(contract, code: str,
                cover_url: str | None = None) -> tuple[bytes, tuple[int, int], dict]:
    """取得当前作品的官方封面与来路。

    `cover_url` 是取资料那一步来源给的地址，它是官方图路径时一起参与择优。`DAZD-308`
    这类番号 r18 与本机快照里都没有，官方渠道一条候选也列不出来，来源给的却正是 DMM 那张
    封套；不收它，这部就只能在页面上拿远程图按固定比例切，书脊切不干净。
    上次装图时证据里记的地址同样参与：图片被删后证据还在，想看条目没有 `cover_url`，
    素人档的 `jp.jpg`、MGS 图这类路径只有靠它才列得回候选。
    取不到就抛；原因交给调用方记账，一部取不到不影响同批其余几部。
    """
    from .jav_cover_fetch import DeadlineExceeded, HostLimitedTransport, best_cover, official_image_candidates
    from .scraping_access import SourceTransport

    prior = {candidate.url: candidate for url in (cover_url, _recorded_cover_url(contract.cover_root, code))
             for candidate in official_image_candidates(url or "")}

    raw = SourceTransport(contract.follow_secrets_root, max_requests=40,
                          max_bytes=32 * 1024 * 1024, max_seconds=COVER_SECONDS)
    transport = HostLimitedTransport(raw, 1.0)
    from .cover_artwork import metadata_snapshots
    from .library_processing import LibraryMetadataProvider, _official_evidence, artwork_title
    snapshots = metadata_snapshots(contract.follow_sources_root / 'library-metadata', code)
    deadline = time.monotonic() + COVER_SECONDS
    # 官方渠道（r18.dev、DMM、Prestige、MGS）对有码作品有好几家；FC2、无码与素人在这里只剩一家或一家都没有，
    # 补上库内封面那两处：FC2 发行方与存档站的图，和社区来源（AVBase、JavBus、JavDB）两个图源对得上的那张。
    provider = (LibraryMetadataProvider(contract.follow_secrets_root)
                if metadata_routes.classify(code) in COVER_FALLBACK_TYPES else None)
    siblings = ()
    try:
        if provider is not None:
            try:
                siblings = provider._official_candidates(code, deadline=deadline, absent=FC2_BROWSER_SITES)
            except Exception:  # noqa: BLE001 - 发行方那一档没给就只靠下面几处
                siblings = ()
        try:
            candidate, size, data = best_cover(
                transport, code, 0,
                metadata_root=contract.follow_sources_root / "metadata" / "javinizer-go",
                known=_official_evidence(snapshots),
                prior_candidates=(*prior.values(), *siblings),
                deadline=deadline)
        except Exception as error:
            if provider is None or isinstance(error, DeadlineExceeded):
                raise
            from .community_catalog import verified_cover
            try:
                candidate, size, data, _ = verified_cover(
                    provider.transport, code, provider.community(code, deadline=deadline),
                    siblings=siblings, deadline=deadline)
            except Exception:  # noqa: BLE001 - 社区那一档也没有时报官方那一档的原因
                raise error from None
    finally:
        transport.close()
        if provider is not None:
            provider.close()
    digest = hashlib.sha256(data).hexdigest()
    evidence = {"code": code, "width": size[0], "height": size[1],
                "title": artwork_title(snapshots),
                "source": candidate.source, "source_url": candidate.url,
                "raw_sha256": digest, "installed_sha256": digest,
                "checked_at": time.time(), "resolver": "peach-jav-cover-v1"}
    return data, size, evidence


def fetch_portrait(contract, cover_url: str) -> bytes | None:
    """装封面前顺带取 DMM 配套的竖版图，交给 `install_cover` 判定版式；不是 DMM 横图或取不到是 None。"""
    from .jav_cover_fetch import HostLimitedTransport, PORTRAIT_LIMIT, dmm_portrait, dmm_portrait_url
    from .scraping_access import SourceTransport

    if not dmm_portrait_url(cover_url):
        return None
    raw = SourceTransport(contract.follow_secrets_root, max_requests=4,
                          max_bytes=PORTRAIT_LIMIT, max_seconds=COVER_SECONDS)
    transport = HostLimitedTransport(raw, 1.0)
    try:
        return dmm_portrait(transport, cover_url, deadline=time.monotonic() + COVER_SECONDS)
    finally:
        transport.close()


def _recorded_cover_url(cover_root: Path, code: str) -> str:
    try:
        evidence = json.loads((Path(cover_root) / f"{normalise_code_key(code)}.scraping.json")
                              .read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return ""
    return str(evidence.get("source_url") or "") if isinstance(evidence, dict) else ""


def cover_attempt_path(cover_root: Path, code: str) -> Path:
    return Path(cover_root).parent / 'feed-cover-attempts' / (normalise_code_key(code) + '.json')


def awaiting_official_cover(contract, code: str, release_date: str | None) -> bool:
    """还没发售、本机没有封面、上次取图官方只回「准备中」占位图：DMM 提前一个多月上架的新作常这样。
    `/cover-image` 不代理那张占位图；官方出图、本机有了封面后照常显示。已发售的旧作不算：官方那几个地址里常有一张
    偏窄的真封面，取图记录照样写成占位图。"""
    from .jav_cover_fetch import OFFICIAL_PLACEHOLDER_ONLY, OFFICIAL_PLACEHOLDER_ONLY_CODE, PLACEHOLDER_CODE, PLACEHOLDER_REASON
    if not release_date or str(release_date)[:10] <= datetime.now().date().isoformat():
        return False
    if contract.has_cover(code):
        return False
    attempt = cover_attempt(contract.cover_root, code)
    if not attempt or attempt.get("ok"):
        return False
    # 记录里的 `reason` 是 zh-CN 原文；原因嵌在别的说法里（「DMM：…」）时也认得出。
    reason = str(attempt.get("reason") or "")
    return (attempt.get("reason_code") in (PLACEHOLDER_CODE, OFFICIAL_PLACEHOLDER_ONLY_CODE)
            or any(text in reason for text in (PLACEHOLDER_REASON, OFFICIAL_PLACEHOLDER_ONLY)))


def _said(name: str, /, **params) -> dict:
    """封面格原因的一句：`labels.feedFollowup.cover.<名字>`。"""
    return {"code": f"labels.feedFollowup.cover.{name}", "params": params}


def attempt_reason(attempt: dict) -> dict | str:
    """取图记录里那次没取到的原因：带 code 的是那一句，旧记录只有原文时是原文，什么都没记时是「封面处理未完成」。"""
    if attempt.get("reason_code"):
        return {"code": attempt["reason_code"], "params": dict(attempt.get("reason_params") or {})}
    return attempt.get("reason") or _said("unfinished")


def cover_attempt(cover_root: Path, code: str) -> dict | None:
    """这个番号上次取图的记录（`record_cover_attempt`）；没取过、或记录读不出来时是 None。"""
    try:
        record = json.loads(cover_attempt_path(cover_root, code).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None
    return record if isinstance(record, dict) else None


def record_cover_attempt(contract, code: str, *, ok: bool, error=None):
    """逐番号保存封面处理结果；不记录请求凭据或来源返回正文。"""
    from .fsutil import atomic_write_text
    path = cover_attempt_path(contract.cover_root, code)
    path.parent.mkdir(parents=True, exist_ok=True)
    record = {'code': code, 'checked_at': time.time(), 'ok': ok}
    if error is not None:
        from .jav_cover_fetch import Unavailable
        from .javdb_public import PublicSourceUnavailable
        from .remote_media_cache import RemoteMediaUnavailable
        import httpx
        if isinstance(error, (Unavailable, PublicSourceUnavailable, RemoteMediaUnavailable)):
            said = ({"code": error.code, "params": _scrubbed(error.params)} if isinstance(error, UserFacingError)
                    else _URL.sub(interface_text.text(f"server:{SOURCE_ADDRESS_CODE}"), str(error)))
        else:
            said = _said("connectFailed" if isinstance(error, httpx.TransportError) else "unfinished")
        record["error_type"] = type(error).__name__
        if isinstance(said, dict):
            record.update(reason=interface_text.text(f"server:{said['code']}", said["params"])[:300],
                          reason_code=said["code"], reason_params=said["params"])
        else:
            record["reason"] = said[:300]
    atomic_write_text(path, json.dumps(record, ensure_ascii=False))


#: 取图记录里代替网址的那一句。
SOURCE_ADDRESS_CODE = "labels.feedFollowup.sourceAddress"
_URL = re.compile(r'https?://\S+')


def _scrubbed(params: dict) -> dict:
    """取图记录不留来源地址：参数里的网址（可能带凭据）换掉，嵌套的那一句逐层换。整个参数就是网址时换成嵌套的
    `SOURCE_ADDRESS_CODE` 一句，界面按当前语言显示「来源地址」；网址夹在别的文字里时只能换成 zh-CN 那几个字。"""
    def clean(value):
        if isinstance(value, str):
            if _URL.fullmatch(value.strip()):
                return {"code": SOURCE_ADDRESS_CODE}
            return _URL.sub(interface_text.text(f"server:{SOURCE_ADDRESS_CODE}"), value)
        if isinstance(value, dict):
            return {key: clean(item) for key, item in value.items()}
        return value
    return clean(dict(params))


def ensure_cover(contract, code: str, cover_url: str | None = None) -> bool:
    """本机还没有这个番号的封面就去取来装上。返回这一部现在有没有封面。"""
    from .catalog_rules import is_korean_mib_code
    from .cover_artwork import install_cover

    key = normalise_code_key(code)
    if not key or is_korean_mib_code(key):
        return False
    if has_local_cover(contract.cover_root, key):
        return True
    try:
        data, size, evidence = fetch_cover(contract, key, cover_url)
        from .community_catalog import origin_of
        from .images import measure_image_file
        target = Path(contract.cover_root) / f'{key}.jpg'
        kept = measure_image_file(target)
        incoming_community = origin_of(str(evidence.get('source_url') or '')) in ('javdb', 'javbus')
        if kept and incoming_community and size[0] * size[1] <= kept[0] * kept[1]:
            record_cover_attempt(contract, key, ok=True)
            return True
        install_cover(target, key, data, size, evidence=evidence,
                      portrait=fetch_portrait(contract, str(evidence.get('source_url') or '')))
    except Exception as error:
        record_cover_attempt(contract, key, ok=False, error=error)
        raise
    record_cover_attempt(contract, key, ok=True)
    return True
