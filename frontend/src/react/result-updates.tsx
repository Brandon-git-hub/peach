/** 页面持续读取已提交结果；仅使发生变化的资料缓存失效。
 *  这也是全站唯一常驻的那一处检查：在排在跑的任务（`running_tasks`）由它带来，别的页面只读缓存
 *  （`running-tasks.ts`），据此决定要不要开始盯自己那份进度。 */
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { ShellActions } from './router/shell-actions';

import {
  fetchResultUpdates, RESULT_BUSY_POLL_MS, RESULT_IDLE_POLL_MS, RESULT_UPDATES_KEY, type ResultUpdatesData,
} from './activity/tasks';
import { withBackoff } from '../polling';
import { queryClient } from './query';
import { appSettingsStore } from '../appearance/settings';
import { browserNoticePermission, deliverBrowserNotices, type BrowserNotice } from './browser-notifications';

const CATALOG = ['catalog-grid', 'catalog-folders', 'item', 'item-related', 'item-queue',
  'entity', 'entity-items', 'entity-photos', 'entity-route', 'index', 'stats',
  'quality-goals', 'duplicates', 'orphan-records', 'trash-summary', 'junk-summary', 'immerse-list'];
/* 每个版本键刷新的页面，要覆盖服务端按表缓存的那几页实际读到的表。对照见
   `tests/test_ledger_revision.py` 的 `ResultVersionTablesTests`。 */
const READINGS: Record<string, string[]> = {
  catalog: [...CATALOG, 'review', 'library-processing'],
  review: ['review'],
  library_processing: ['library-processing'],
  artwork: [...CATALOG, 'jav-detail', 'avatar-choices'],
};

export function createResultRefresher() {
  const pending = new Set<string>();
  let running: Promise<void> | null = null;
  return (before: Record<string, string>, next: Record<string, string>): Promise<void> => {
    for (const key of Object.keys(next)) {
      if (next[key] !== before[key]) for (const head of READINGS[key] || []) pending.add(head);
    }
    if (!running && pending.size) {
      running = (async () => {
        while (pending.size) {
          const heads = new Set(pending);
          pending.clear();
          const filters = { predicate: (query: { queryKey: readonly unknown[] }) => heads.has(String(query.queryKey[0])) };
          const inFlight = queryClient.getQueryCache().findAll(filters)
            .some(query => query.isActive() && query.state.fetchStatus === 'fetching');
          await queryClient.invalidateQueries(filters, { cancelRefetch: false });
          if (inFlight) for (const head of heads) pending.add(head);
        }
      })().finally(() => { running = null });
    }
    return running || Promise.resolve();
  };
}

/** 有任务在排在跑时五秒一次，闲着十秒一次；读失败按 4、8、16、30 秒退避，成功一次就回到常规间隔。 */
export const resultUpdatesInterval = withBackoff<ResultUpdatesData>((data) =>
  (data?.busy ? RESULT_BUSY_POLL_MS : RESULT_IDLE_POLL_MS));

export function ResultUpdates({ navigate }: Partial<Pick<ShellActions, 'navigate'>>) {
  const preferences = appSettingsStore();
  useSyncExternalStore(preferences.subscribe, preferences.version);
  const browser = preferences.value.browserNotices && browserNoticePermission() === 'granted';
  const query = useQuery({ queryKey: RESULT_UPDATES_KEY, queryFn: ({ signal }) => fetchResultUpdates(signal, browser),
    refetchInterval: resultUpdatesInterval, refetchIntervalInBackground: browser });
  const previous = useRef<Record<string, string> | undefined>(undefined);
  const seenTasks = useRef<Set<string> | null>(null);
  const [refresh] = useState(createResultRefresher);
  const versions = query.data?.result_versions;
  const tasks = query.data?.task_notices;
  useEffect(() => {
    if (!versions) return;
    if (previous.current) void refresh(previous.current, versions);
    previous.current = versions;
  }, [versions, refresh]);
  useEffect(() => {
    const events: BrowserNotice[] = [];
    if (!browser) seenTasks.current = null;
    if (browser && tasks) {
      const next = new Set<string>();
      for (const task of tasks) {
        const id = `peach-task-${task.id}-${task.finished_at}`;
        next.add(id);
        const ended = Date.parse(task.finished_at);
        const started = task.started_at ? Date.parse(task.started_at) : NaN;
        if (seenTasks.current && !seenTasks.current.has(id)
          && (task.status === 'failed' || ended - started >= 30_000)) {
          events.push({ id, kind: task.status === 'failed' ? 'failed' : 'completed', href: `/tasks#run-${task.id}` });
        }
      }
      seenTasks.current = next;
    }
    if (browser) deliverBrowserNotices(events, navigate ?? (href => window.location.assign(href)));
  }, [tasks, navigate, browser]);
  return null;
}
