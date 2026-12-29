/* 标签管理：预览影响范围，确认后提交；来源证据与隐藏决定由服务端保存。 */
import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { SortingState } from '@tanstack/react-table';
import { Button } from '@/components/base/buttons/button';
import { apiGet } from '../../api';
import { tagSkeletonHtml, TAG_PAGE_SIZES } from '../../tag-skeleton';
import { DataTableFooter } from '../components/table-controls';
import { useTagPageBounds, useTagPagination } from './tag-pagination';
import { FilterActionButton } from '../components/filter-glass';
import { Note } from '../components/note';
import { enterPageSelection, exitPageSelection, usePageSelection } from '../components/page-selection';
import { SelectionDock } from '../components/selection-dock';
import { useAction } from '../settings/use-action';
import { TAG_CATEGORIES, indexOrder, tagGroups, type TagView } from './index-data';
import { TagAlphabet, TagCloud, TagFilters, TagList } from './index-tags';
import { TagEditor, useTagStatusCounts, confirmTagOperation, managedTagId, previewTagOperation, toastHost, tagOperation, type Command, type EditorOperation, type ManagedTag, type TagId } from './tag-operations';
import { contentTrashAction } from './roster-actions';
import { CatalogAssignment, type MembershipTarget } from './catalog-membership';
import { t } from '../../i18n';

export type { ManagedTag } from './tag-operations';
interface TagInventory { items: ManagedTag[]; duplicate_groups: number[][]; total: number; categories: Record<string, number> }

export function TagManager({ search, onSearch, category = 'all', view = 'cloud', onCategory, onView, onJump, state = 'active' }:
  { search?: string; onSearch?(q: string): void; category?: string; view?: TagView; onCategory?(category: string): void; onView?(view: TagView): void; onJump?(at: number): void;
    /** 从标签页平时那排状态药丸点进来时，直接落在「已隐藏」。 */
    state?: 'active' | 'hidden' }) {
  const root = useRef<HTMLElement>(null);
  const [localSearch, setLocalSearch] = useState('');
  const [localCategory, setLocalCategory] = useState(category);
  const [localView, setLocalView] = useState(view);
  const activeCategory = onCategory ? category : localCategory;
  const activeView = onView ? view : localView;
  const [listSort, setListSort] = useState<SortingState>([]);
  const sort = activeView === 'list' ? indexOrder(listSort) : undefined;
  const query = search ?? localSearch;
  const [hidden, setHidden] = useState(state === 'hidden');
  const counts = useTagStatusCounts();
  const inventoryOrder = activeView === 'alphabet' ? 'alphabet' : 'cloud';
  const filter = JSON.stringify([query, activeCategory, inventoryOrder, hidden]);
  const { pagination, onChange: changePage } = useTagPagination(JSON.stringify([filter, sort]));
  const params = new URLSearchParams({ limit:String(pagination.pageSize), offset:String(pagination.pageIndex * pagination.pageSize),
    q:query, category:activeCategory, view:inventoryOrder, state:hidden ? 'hidden' : 'active' });
  if (sort) params.set('sort', sort);
  const inventory = useQuery({ queryKey:['tag-management', 'local', 'page', params.toString()],
    queryFn:({ signal }) => apiGet<TagInventory>(`/api/tag-management?${params}`, signal) });
  useTagPageBounds(inventory.data?.total, pagination, changePage);
  const [selection, setPicked] = useState<ReadonlyMap<string, ManagedTag>>(new Map());
  useEffect(() => { setPicked(new Map()) }, [filter]);
  /* 管理模式的勾选接右上角多选开关：勾了就进入多选，点开关退出时清空。 */
  const selecting = usePageSelection(() => setPicked(new Map()), { topbar: true });
  useEffect(() => { if (selection.size) enterPageSelection() }, [selection]);
  const picked = new Set(selection.keys());
  const [editing, setEditing] = useState<EditorOperation | null>(null);
  const [assignment, setAssignment] = useState<MembershipTarget[] | null>(null);
  const action = useAction();
  const rows = inventory.data?.items || [];
  const visible = rows;
  const categories = TAG_CATEGORIES.filter(([key]) => key === 'all' || key === activeCategory || inventory.isPending || Number(inventory.data?.categories[key]) > 0);
  const tags = visible.map(row => ({ ...row, label: row.k }));
  const groups = activeView === 'alphabet' ? tagGroups(tags, key => key) : [];
  const selected = [...selection.values()];
  const run = (command: Command) => { void action.run(command.operation, async signal => {
    const plan = await previewTagOperation(command, signal);
    return confirmTagOperation(command, plan, signal);
  }, changed => { if (changed) setPicked(new Map()) }) };
  const ids = selected.map(managedTagId);
  const actions = { favorites: false, picked, selecting, editProfile: true,
    rectangle: (keys: string[], add: boolean) => setPicked(current => {
      const hits = new Set(keys);
      return new Map([...(add ? current : []), ...visible.filter(row => hits.has(row.k)).map(row => [row.k, row] as const)]);
    }),
    press: (key: string) => setPicked(current => {
      const next = new Map(current); const row = rows.find(row => row.k === key); if (!next.delete(key) && row) next.set(key, row); return next;
    }) };

  return <section ref={root} aria-label={t('catalog:tagManager.label')} data-tag-manager="" className="flex min-w-0 flex-col">
    <TagFilters categories={categories} category={activeCategory} readout={inventory.data ? t('catalog:peopleIndex.tagCount', { count: inventory.data.total }) : inventory.isError ? '' : undefined}
      letters={groups.map(([letter]) => letter)} view={activeView} onCategory={next => { setLocalCategory(next); onCategory?.(next) }}
      onView={next => { setLocalView(next); onView?.(next) }} onJump={at => onJump ? onJump(at) : root.current?.querySelector(`[data-alpha-group="${at}"]`)?.scrollIntoView({ block:'start', behavior:'smooth' })} status={{ hidden, ...counts, onChange: setHidden }}
      search={{ value: query, onQuery: onSearch ?? setLocalSearch }}
      actions={<>
        {inventory.data?.duplicate_groups.length ? <FilterActionButton busy={action.busy === 'repair'} onPress={() => run({ operation: 'repair', ids: [] })}>{t('catalog:tagManager.mergeDuplicates')}</FilterActionButton> : null}
        {/* 标签还没到时也摆着（按不动），取到以后这一排不再长出一颗键把旁边的挤开。 */}
        {inventory.isPending || visible.length ? <FilterActionButton busy={!visible.length} onPress={() => setPicked(current => new Map([...current, ...visible.map(row => [row.k, row] as const)]))}>{t('catalog:tagManager.selectPage')}</FilterActionButton> : null}
        {picked.size ? <FilterActionButton onPress={exitPageSelection}>{t('catalog:tagManager.clearSelection')}</FilterActionButton> : null}
      </>} />
    {inventory.isPending ? <div dangerouslySetInnerHTML={{ __html:tagSkeletonHtml({ mode:activeView, pageSize:pagination.pageSize, selecting }) }} />
      : inventory.isError ? <Note tone="error" action={<Button variant="secondary" onClick={() => void inventory.refetch()}>{t('catalog:shared.retryNow')}</Button>}>{t('catalog:tagManager.loadFailed')}</Note>
        : visible.length ? (activeView === 'alphabet' ? <TagAlphabet groups={groups} actions={actions} />
          : activeView === 'list' ? <TagList tags={tags} actions={actions} managed sorting={{ value: listSort, onChange: setListSort }} />
            : <TagCloud tags={tags} actions={actions} />)
          : <Note tone="neutral">{t('catalog:tagManager.noMatches')}</Note>}
    {inventory.data ? <div className="mt-5"><DataTableFooter label={t('catalog:tagManager.label')} total={inventory.data.total} pagination={pagination}
      onChange={changePage} unit={t('catalog:peopleIndex.footerUnit')} pageUnit={t('catalog:peopleIndex.footerPageUnit')} pageSizes={TAG_PAGE_SIZES} /></div> : null}
    {action.error ? <Note tone="error">{action.error}</Note> : null}
    <SelectionDock label={t('catalog:tagManager.actions')} count={t('catalog:tagFilters.selectedCount', { count: picked.size })} visible={picked.size > 0}
      actions={[
        {
          action: tagOperation({ operation: hidden ? 'restore' : 'hide' },
            hidden ? t('catalog:tagManager.unhide') : t('catalog:tagManager.hide')), items: ids, host: toastHost, done: () => setPicked(new Map()),
        },
        /* 两种删除分开：删标签本身（关联去掉、作品留着，撤不回），删标签下的作品（进回收站，能撤销）。 */
        { action: contentTrashAction<TagId>(t('catalog:tagManager.deleteContent'), Number,
          (count, assets) => t('catalog:rosterActions.tagTrashConfirm', { count, assets })), items: ids, host: toastHost, done: () => setPicked(new Map()) },
        { action: { ...tagOperation({ operation: 'delete' }), danger: true }, items: ids, host: toastHost, done: () => setPicked(new Map()) },
      ]} leading={<>
      {!hidden && selected.length ? <Button variant="secondary" size="small" onClick={() => setAssignment(
        selected.flatMap(row => row.entity_id ? [{ id: row.entity_id, name: row.k }] : []),
      )}>
        <span data-copy-key="catalog.membership.addVideos">{t('catalog:membership.addVideos')}</span>
      </Button> : null}
      <Button variant="secondary" size="small" disabled={selected.length !== 1} onClick={() => setEditing('rename')}>{t('catalog:shared.rename')}</Button>
      <Button variant="secondary" size="small" disabled={selected.length < 2} onClick={() => setEditing('merge')}>{t('catalog:shared.merge')}</Button>
    </>}>
      <Button variant="ghost" size="small" onClick={exitPageSelection}>{t('catalog:tagManager.clearSelection')}</Button>
    </SelectionDock>
    {editing ? <TagEditor key={editing} operation={editing} selected={selected}
      close={() => setEditing(null)} done={() => setPicked(new Map())} /> : null}
    {assignment?.length ? <CatalogAssignment kind="tag" targets={assignment}
      close={() => setAssignment(null)} onAdded={() => setPicked(new Map())} /> : null}
  </section>;
}
