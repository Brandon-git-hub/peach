"""随版本分发的公开断言的结构与校验。"""
from __future__ import annotations

from datetime import datetime
import hashlib
import ipaddress
import json
import re
from typing import Literal
from urllib.parse import parse_qsl, urlsplit

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

from .catalog_rules import is_jav_code, normalise_code_key

KANA = re.compile(r'[\u3040-\u30ff]')
HAN = re.compile(r'[\u3400-\u9fff]')


def public_text(value: str) -> str:
    """文本字段拒绝路径、凭据和网址；不靠截断或脱敏伪造原始断言。"""
    from .error_reporting import redact
    if (value != value.strip() or not value or len(value) > 1000 or redact(value) != value
            or re.search(r'[\x00-\x1f]|https?://|magnet:|[A-Za-z]:[\\/]|\\\\', value, re.I)):
        raise ValueError('invalid public text')
    return value


def public_url(value: str) -> str:
    """只保存公开 HTTPS 引用；查询参数只接受公开作品编号，不请求引用地址。"""
    if re.search(r'[\s\x00-\x1f]', value):
        raise ValueError('URL contains whitespace')
    parsed = urlsplit(value)
    host = parsed.hostname or ''
    if (len(value) > 1000 or parsed.scheme != 'https' or not host or '.' not in host
            or host.endswith(('.local', '.localhost', '.internal')) or parsed.username or parsed.password
            or parsed.port not in (None, 443) or parsed.fragment):
        raise ValueError('invalid public URL')
    try:
        ipaddress.ip_address(host)
    except ValueError:
        pass
    else:
        raise ValueError('IP addresses are not public references')
    if any(key not in {'id', 'cid', 'content_id', 'dvd_id'} or not re.fullmatch(r'[A-Za-z0-9_-]{1,100}', val)
           for key, val in parse_qsl(parsed.query, keep_blank_values=True)):
        raise ValueError('URL contains private or unsupported parameters')
    return value


class Reference(BaseModel):
    model_config = ConfigDict(extra='forbid', frozen=True)
    provider: str = Field(pattern=r'^[a-z0-9][a-z0-9_-]{0,39}$')
    kind: str = Field(pattern=r'^[a-z][a-z0-9-]{0,39}$')
    id: str = Field(pattern=r'^[A-Za-z0-9_-]{1,100}$')

    @model_validator(mode='after')
    def public_provider(self):
        if self.provider == 'stash':
            raise ValueError('local database ids are not public identities')
        return self


class Crop(BaseModel):
    model_config = ConfigDict(extra='forbid')
    image_sha256: str = Field(pattern=r'^[a-f0-9]{64}$')
    width: int = Field(gt=0, le=100000)
    height: int = Field(gt=0, le=100000)
    box: tuple[int, int, int, int]

    @model_validator(mode='after')
    def edges(self):
        x0, y0, x1, y1 = self.box
        if not (0 <= x0 < x1 <= self.width and 0 <= y0 < y1 <= self.height):
            raise ValueError('crop outside source image')
        return self


class Claim(BaseModel):
    model_config = ConfigDict(extra='forbid')
    subject: str = Field(min_length=1, max_length=180)
    field: Literal['catalog_title', 'release_date', 'studio', 'series', 'creator', 'performers',
                   'source-id', 'tag', 'tag-mapping', 'cover', 'cover-crop', 'source-result', 'chinese-name',
                   'entity-alias', 'entity-link', 'entity-profile', 'entity-membership']
    value: str | list[str] | Crop
    origin: Literal['manual', 'review', 'source', 'import', 'observed']
    source: str = Field(pattern=r'^[A-Za-z0-9:_@.\-]{1,120}$')
    evidence_url: str | None = None
    original: str | None = None
    language: Literal['zh-CN', 'zh-Hant'] | None = None
    refs: list[Reference] = Field(default_factory=list, max_length=30)
    elapsed_ms: int | None = Field(default=None, ge=0, le=3600000)
    observed_at: datetime | None = None

    @field_validator('evidence_url')
    @classmethod
    def evidence(cls, value):
        return public_url(value) if value is not None else None

    @field_validator('original')
    @classmethod
    def wording(cls, value):
        return public_text(value) if value is not None else None

    @model_validator(mode='after')
    def contract(self):
        self._validate_subject()
        self._validate_value()
        if self.observed_at is not None and self.observed_at.tzinfo is None:
            raise ValueError('observation time requires timezone')
        return self

    def _validate_subject(self):
        if self.field == 'chinese-name':
            if (not self.refs or not self.original or not self.language
                    or not isinstance(self.value, str) or not HAN.search(self.value) or KANA.search(self.value)
                    or len(self.value) > 40 or self.subject != identity_key(self.refs[0])):
                raise ValueError('Chinese name requires public identity, original name and language')
        elif self.field == 'tag-mapping':
            if self.subject != 'vocabulary' or self.original is None:
                raise ValueError('tag mapping requires original wording')
        elif self.field.startswith('entity-'):
            if not self.refs or not re.fullmatch(r'(performer|studio|agency):[A-Za-z0-9:_-]+', self.subject):
                raise ValueError('entity facts require public references')
        elif self.field == 'source-result' and re.fullmatch(r'source:[a-z0-9_-]{1,40}', self.subject):
            pass
        elif not is_jav_code(self.subject) or normalise_code_key(self.subject) != self.subject:
            raise ValueError('work subject must be a normalized public code')

    def _validate_value(self):
        if self.field == 'cover-crop':
            if not isinstance(self.value, Crop):
                raise ValueError('crop requires source fingerprint and geometry')
        elif isinstance(self.value, Crop):
            raise ValueError('geometry only belongs to cover crops')
        elif self.field in {'cover', 'source-id', 'entity-link'}:
            if not isinstance(self.value, str):
                raise ValueError('cover requires a public URL')
            public_url(self.value)
        elif isinstance(self.value, list):
            if self.field != 'performers' or not 1 <= len(self.value) <= 100:
                raise ValueError('only performer lists accept arrays')
            for name in self.value:
                public_text(name)
        else:
            public_text(self.value)
        if self.field == 'source-result' and (not isinstance(self.value, str) or self.value not in {'success', 'not-found', 'error', 'timeout', 'rate-limit'}):
            raise ValueError('invalid source result')


def identity_key(ref: Reference) -> str:
    return f'performer:{ref.provider}:{ref.kind}:{ref.id}'


def claim_key(claim: Claim) -> str:
    value = claim.model_dump(mode='json', exclude_none=True)
    identity = {key: value[key] for key in ('subject', 'field', 'value', 'original', 'language') if key in value}
    return hashlib.sha256(json.dumps(identity, ensure_ascii=False, sort_keys=True).encode()).hexdigest()
