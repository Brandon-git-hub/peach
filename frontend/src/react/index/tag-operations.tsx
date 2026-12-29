/* 编辑与确认沿用 formModal / confirmModal，表单字段复用 BoardUI。 */
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { UNSAFE_PortalProvider } from 'react-aria';
import { formModal } from '@peach/legacy/ui';
import { overlayHost } from '../components/overlay-host';
import { Input } from '@/components/base/input/input';
import { Select, SelectItem } from '../components/select';
import { useQuery } from '@tanstack/react-query';
import { apiGet, apiSend } from '../../api';
import { queryClient } from '../query';
import { showToast } from '../toaster';
import { runBulkAction, type BulkAction, type BulkHost, type BulkReversal } from '../components/bulk-action';
import { joinList, quoted, t } from '../../i18n';

export type TagId = number | string;
export interface ManagedTag { entity_id?: number; id?: string; k: string; n: number; hidden: boolean;
  aliases: string[]; cat?: string; favorite?: boolean }
export const managedTagId = (tag: ManagedTag): TagId => tag.id ?? tag.entity_id!;
export type Operation = 'rename' | 'merge' | 'hide' | 'restore' | 'repair' | 'delete';
export interface Command { operation: Operation; ids: TagId[]; name?: string; target_id?: TagId }
interface Plan { token: string; ids?: TagId[]; name?: string; assets: number; overlap: number; tags: ManagedTag[] }
export const TAG_ACTION_LABELS: Record<Operation, string> = {
  rename: t('catalog:tagOperations.renameTag'), merge: t('catalog:tagOperations.mergeTags'), hide: t('catalog:tagOperations.hideTags'), restore: t('catalog:tagOperations.unhideTags'), repair: t('catalog:tagManager.mergeDuplicates'),
  delete: t('catalog:tagManager.deleteTag'),
};
/** 操作做完后的提示，每种操作一句完成态。 */
const TAG_ACTION_DONE: Record<Operation, string> = {
  rename: t('catalog:tagOperations.doneRename'), merge: t('catalog:tagOperations.doneMerge'), hide: t('catalog:tagOperations.doneHide'), restore: t('catalog:tagOperations.doneUnhide'),
  repair: t('catalog:tagOperations.doneRepair'), delete: t('catalog:tagOperations.doneDelete'),
};

/** 已隐藏的有几个：标签页平时那排状态药丸与标签管理共用。写入后 `invalidateQueries()` 一并刷新。 */
export function useTagStatusCounts(enabled = true) {
  const hidden = useQuery({
    queryKey: ['tag-management', 'local', 'count', 'hidden'],
    queryFn: ({ signal }) => apiGet<{ total: number }>(
      `/api/tag-management?${new URLSearchParams({ state: 'hidden', limit: '1' })}`, signal).then((page) => page.total),
    enabled,
  });
  // 还在取是 `null`（药丸上摆骨架）。
  return { hiddenCount: hidden.data ?? (enabled ? null : undefined) };
}

export const previewTagOperation = (command: Command, signal?: AbortSignal) =>
  apiSend<Plan>('/api/tag-management/preview', command, 'POST', signal);

const applyTagOperation = (command: Command, plan: Plan, signal?: AbortSignal) =>
  apiSend('/api/tag-management', { ...command, token: plan.token }, 'POST', signal);

const INVERSE: Partial<Record<Operation, Operation>> = { hide: 'restore', restore: 'hide' };
export const TAG_REVERSAL: Record<Operation, BulkReversal> = {
  rename: 'irreversible', merge: 'irreversible', repair: 'irreversible', delete: 'irreversible',
  hide: 'undo', restore: 'undo',
};

function consequence(command: Command, plan: Plan): string {
  const names = joinList(plan.tags.map(tag => quoted(tag.k)));
  return command.operation === 'merge' || command.operation === 'repair'
    ? t('catalog:tagOperations.mergeConfirm', { count: plan.tags.length, assets: plan.assets, overlap: plan.overlap })
    : command.operation === 'rename' ? t('catalog:tagOperations.renameConfirm', { names, newName: quoted(plan.name || command.name || ''), count: plan.assets })
      : command.operation === 'delete' ? t('catalog:tagOperations.deleteConfirm', { count: plan.tags.length, assets: plan.assets })
        : command.operation === 'hide' ? t('catalog:tagOperations.hideConfirm', { count: plan.tags.length, assets: plan.assets })
            : t('catalog:tagOperations.unhideConfirm', { count: plan.tags.length, assets: plan.assets });
}

/** 标签与名册批量动作的回执走全站 Toast；带撤销时撤销结果写回同一条。 */
export const toastHost: BulkHost = {
  receipt: (message, options) => {
    const id = `bulk-action-${Date.now()}`;
    const undo = options?.undo;
    showToast(id, { html: message, alert: false, timeout: undo ? 8000 : 6000, action: undo ? { label: t('shell:shared.undo'), run: () => {
      void undo().then(() => showToast(id, { html: t('shell:receipt.undone'), alert: false, timeout: 6000, action: null }),
        (error: unknown) => showToast(id, { html: t('shell:receipt.undoFailed', { message: error instanceof Error ? error.message : String(error) }),
          alert: true, timeout: 6000, action: null }));
    } } : null });
  },
};

/** 一次标签操作：先预览拿到影响范围与令牌再弹窗，确认后按令牌写入。`plan` 已经预览过时直接用。 */
export function tagOperation(command: Omit<Command, 'ids'>, label = TAG_ACTION_LABELS[command.operation], prepared?: Plan): BulkAction<TagId> {
  let plan: Plan | null = prepared ?? null;
  const op = command.operation;
  const body = (ids: readonly TagId[]): Command => ({ ...command, ids: [...ids] });
  return {
    key: op, label, reversal: TAG_REVERSAL[op], holdToConfirm: op === 'delete',
    confirm: async (ids) => {
      plan ??= await previewTagOperation(body(ids));
      return { title: TAG_ACTION_LABELS[op], body: consequence(body(ids), plan) };
    },
    run: async (ids) => {
      await applyTagOperation(body(ids), plan!);
      await queryClient.invalidateQueries();
      const inverse = INVERSE[op];
      if (!inverse) return;
      return async () => {
        const { name: _name, ...rest } = command;
        const back: Command = { ...rest, operation: inverse, ids: [...ids] };
        try {
          await applyTagOperation(back, await previewTagOperation(back));
        } finally {
          await queryClient.invalidateQueries();
        }
      };
    },
    receipt: () => TAG_ACTION_DONE[op],
  };
}

export async function confirmTagOperation(command: Command, plan: Plan, signal?: AbortSignal) {
  if (signal?.aborted) return false;
  const { ids, ...rest } = command;
  return runBulkAction(tagOperation(rest, undefined, plan), ids.length ? ids : plan.ids ?? [], toastHost);
}

type FormDialog = ReturnType<typeof formModal>;
export type EditorOperation = 'rename' | 'merge';
type TagDraft = { name: string; target_id: TagId };
export function TagEditor({ operation, selected, close, done }: {
  operation: EditorOperation; selected: ManagedTag[]; close(): void; done(): void;
}) {
  const initial = useRef({ operation, selected, close, done });
  const draft = useRef<TagDraft>({ name: selected[0]?.k || '', target_id: selected[0] ? managedTagId(selected[0]) : 0 });
  const [view, setView] = useState<{ host: Element; dialog: FormDialog } | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const given = initial.current;
    const title = TAG_ACTION_LABELS[given.operation];
    const dialog = formModal({ title,
      confirmLabel: t('catalog:tagOperations.previewImpact'), confirmDisabled: true, deferShow: true,
      body: '<div class="peach-react" data-tag-editor-fields></div>',
      onConfirm: async () => {
        const { name, target_id } = draft.current;
        const command: Command = { operation: given.operation, ids: given.selected.map(managedTagId),
          ...(given.operation === 'merge' ? { target_id } : { name: name.trim() }) };
        const plan = await previewTagOperation(command, controller.signal);
        return { command, plan };
      } });
    setView({ host: dialog.dialog.querySelector('[data-tag-editor-fields]')!, dialog });
    void dialog.done.then(async result => {
      if (controller.signal.aborted) return;
      if (result.confirmed) {
        const prepared = result.result as { command: Command; plan: Plan };
        if (await confirmTagOperation(prepared.command, prepared.plan, controller.signal)) given.done();
      }
      if (!controller.signal.aborted) given.close();
    });
    return () => { controller.abort(); dialog.close() };
  }, []);
  useEffect(() => { view?.dialog.show() }, [view]);
  /* 「保留哪一个」的下拉挂进这个弹层自己的 dialog。 */
  return view ? createPortal(<UNSAFE_PortalProvider getContainer={() => overlayHost(view.dialog.dialog)}>
    <TagFields operation={initial.current.operation} selected={initial.current.selected} dialog={view.dialog}
      initialDraft={draft.current}
      update={value => { draft.current = value }} />
  </UNSAFE_PortalProvider>, view.host) : null;
}

function TagFields({ operation, selected, dialog, initialDraft, update }: {
  operation: EditorOperation; selected: ManagedTag[]; dialog: FormDialog; initialDraft: TagDraft;
  update(value: TagDraft): void;
}) {
  const [name, setName] = useState(initialDraft.name);
  const [target, setTarget] = useState(initialDraft.target_id);
  useEffect(() => {
    update({ name, target_id: target });
    dialog.confirmButton.disabled = operation === 'rename' && (!name.trim() || name.trim() === selected[0]?.k);
  }, [name, target, dialog, operation, selected, update]);
  return operation !== 'merge' ? <Input autoFocus aria-label={t('catalog:tagOperations.tagName')} value={name} onChange={setName} maxLength={80} />
    : <Select aria-label={t('catalog:tagOperations.tagToKeep')} prefix={t('catalog:tagOperations.keep')} selectedKey={String(target)} onSelectionChange={key => {
      const row = selected.find(tag => String(managedTagId(tag)) === String(key)); if (row) setTarget(managedTagId(row));
    }}>
      {selected.map(row => <SelectItem key={managedTagId(row)} id={String(managedTagId(row))}>{row.k}</SelectItem>)}
    </Select>;
}
