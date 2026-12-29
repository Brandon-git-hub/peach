"""标签管理的读取、预览与事务写入端点。"""
from __future__ import annotations

import html
import unicodedata
from copy import deepcopy
from datetime import datetime, timezone
from uuid import uuid4

from .catalog_rules import clean_tag_name
from .migrations import sqlite_backup
from .tag_management import apply_plan, duplicate_groups, preview, tag_rows
from .user_messages import UserValueError


def _local(body):
    if body.get('scope', 'local') != 'local':
        raise UserValueError("api.tags.unknownScope")


def q_tag_management(contract, args):
    _local(args)
    def read():
        with contract.read_connection() as connection:
            rows = tag_rows(connection)
            return {'items': rows, 'duplicate_groups': duplicate_groups(rows)}
    inventory = contract.cached('tag-management:local', read,
                                version=contract.ledger_revision(('entity', 'entity_alias', 'asset_entity')))
    if 'limit' not in args:
        return deepcopy(inventory)
    return _tag_page(inventory, args)


def _name_key(value):
    return unicodedata.normalize('NFKC', html.unescape(clean_tag_name(value))).strip().casefold()


def _sort_index_rows(rows, sort):
    if sort in {"name-asc", "name-desc"}:
        rows.sort(key=lambda row: (row["k"].casefold(), row["k"]), reverse=sort == "name-desc")
    elif sort in {"count-asc", "count-desc"}:
        direction = -1 if sort == "count-desc" else 1
        rows.sort(key=lambda row: (direction * row["n"], row["k"].casefold(), row["k"]))


def _tag_page(inventory, args):
    state = str(args.get('state') or 'active').strip().casefold()
    view = str(args.get('view') or 'cloud').strip().casefold()
    if state not in ('active', 'hidden', 'blocked'):
        raise UserValueError("api.tags.unknownState")
    if view not in ('cloud', 'alphabet'):
        raise UserValueError("api.tags.unknownView")
    try:
        limit = min(max(int(args.get('limit') or 20), 1), 600)
    except (TypeError, ValueError):
        limit = 20
    try:
        offset = max(int(args.get('offset') or 0), 0)
    except (TypeError, ValueError):
        offset = 0
    query = _name_key(args.get('q') or '')
    rows = [row for row in inventory['items']
            if _matches_state(row, state) and (not query or any(
                query in _name_key(name) for name in [row['k'], *row.get('aliases', [])]))]
    categories: dict[str, int] = {}
    for row in rows:
        categories[row['cat']] = categories.get(row['cat'], 0) + 1
    category = str(args.get('category') or '')
    if category and category != 'all':
        rows = [row for row in rows if row['cat'] == category]
    def order(row):
        name = (_name_key(row['k']), row['k'], str(row.get('entity_id', row.get('id'))))
        return (-row['n'], *name) if view == 'cloud' else name
    rows.sort(key=order)
    _sort_index_rows(rows, args.get('sort'))
    return {'items': deepcopy(rows[offset:offset + limit]), 'total': len(rows),
            'has_more': offset + limit < len(rows), 'limit': limit, 'offset': offset,
            'categories': categories, 'duplicate_groups': deepcopy(inventory['duplicate_groups'])}


def _matches_state(row, state):
    return row.get(state) if state != 'active' else not (row.get('blocked') or row.get('hidden'))


def w_tag_preview(contract, body):
    _local(body)
    with contract.read_connection() as connection:
        return preview(connection, body)


def w_tag_management(contract, body):
    with contract.write_transaction() as connection:
        connection.execute('BEGIN IMMEDIATE')
        _local(body)
        plan = preview(connection, body)
        if plan['token'] != body.get('token'):
            raise UserValueError("api.tags.tagsChanged")
        stamp = datetime.now(timezone.utc).strftime('%Y%m%d-%H%M%S')
        backup = contract.db_path.with_name(f'ledger.pre-tag-management-{stamp}-{uuid4().hex[:8]}.db')
        sqlite_backup(contract.db_path, backup)
        result = apply_plan(connection, body)
    contract.cache_bust()
    return result
