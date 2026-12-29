import { apiSend } from '../../api';
import type { CoverState, FaceRef, CoverItem } from '@peach/card-art';
import { coverImage, javArtwork, remoteCoverUrl } from '@peach/card-art';
import { esc } from '@peach/legacy/core';
import { useSyncExternalStore } from 'react';
import { navigationBackground, peachHistory, shellNavigate } from '@peach/history';
import { t } from '../../i18n';

export { JAV_TABS, javTab, javPath, javLibraryPath } from './jav-navigation';

/** 分区里的筛选写进地址栏：替换当前记录，不多压一条历史。 */
export function writeJavQuery(patch: Record<string, string>): void {
  const params = new URLSearchParams(location.search);
  for (const [key, value] of Object.entries(patch)) { if (value) params.set(key, value); else params.delete(key) }
  shellNavigate(location.pathname + (params.size ? `?${params}` : ''), { replace: true, state: peachHistory.navigation.location.state });
}

const navigationSeq = () => peachHistory.navigation.seq;
/** JAV 页此刻对应的地址，随每一次历史变化重读；详情压在上面时是它下面那一页的。 */
export function useJavAddress(): { pathname: string; search: string } {
  useSyncExternalStore(peachHistory.listen, navigationSeq);
  return navigationBackground() ?? { pathname: location.pathname, search: location.search };
}

export interface Discovery extends CoverItem {
  id: number; code: string; title: string; performers: string; release_date: string;
  studio: string; link: string; cover_url: string; has_cover: boolean; wanted: boolean;
  online_cover_url?: string;
  studio_ref?: Omit<ReleaseFacetStudio, 'count'>;
  performer_refs?: (FaceRef & { name: string; source_actor_id?: string; source_avatar?: boolean; source_url?: string; dmm_id?: string;
    source_name?: string; source_zh_cn?: string | null })[];
  asset_id?: number | null; performer_total?: number; tags?: string[]; score?: number;
  /** 口味理由，服务端按中文渲染好的原句；`reason_codes`、`reason_params` 与它一一对应。 */
  reasons?: string[]; reason_codes?: string[]; reason_params?: Record<string, unknown>[];
  taste_score?: number | null; ranking_score?: number | null; rank?: number;
  source_score?: number | null; duration?: number | null;
  metadata_state?: 'pending' | 'ready' | 'partial' | 'unavailable' | 'stale'; metadata_message?: string;
  cover_state?: CoverState | null; cover_reason?: string; cover_reason_code?: string;
  cover_reason_params?: Record<string, unknown>;
}

/** `/api/jav/cover` 的回话：取到了就带上版本与取景的两份边车，没取到是原因。 */
export interface CoverNow {
  has_cover: boolean; cover_version: string; message: string;
  cover_frame?: CoverItem['cover_frame']; poster_box?: CoverItem['poster_box'];
}

/* 正在当场取的番号：卡上点的、整批插队里轮到的都记在这里，卡片按它画不定进度圆环，两种入口一个样子。 */
const coversInFlight = new Set<string>();
const coverListeners = new Set<() => void>();
let coverRevision = 0;
const coversChanged = () => { coverRevision += 1; coverListeners.forEach(listener => listener()) };
export const coverFetching = {
  subscribe(listener: () => void) { coverListeners.add(listener); return () => { coverListeners.delete(listener) } },
  revision: () => coverRevision,
  has: (code: string) => coversInFlight.has(code),
};

/** 不进后台的队，当场取这一部的官方封面（详情页「立即重试」同一个接口）。 */
export function fetchCoverNow(code: string, signal?: AbortSignal): Promise<CoverNow> {
  coversInFlight.add(code); coversChanged();
  return apiSend<CoverNow>('/api/jav/cover', { code }, 'POST', signal)
    .finally(() => { coversInFlight.delete(code); coversChanged() });
}

/** 一批番号逐部当场取，`parallel` 部并行。`fetchOne` 回这一部取没取到；`alive()` 为假就停在当前这部，
 *  没轮到的照旧排在后台的队里。JAV 页「新作」与首页、女优页的新作那一行共用。 */
export async function prioritiseCovers(codes: string[], fetchOne: (code: string) => Promise<boolean>,
  progress: (done: number) => void, alive: () => boolean, parallel = 2): Promise<number> {
  const queue = [...codes];
  let done = 0, got = 0;
  const worker = async () => {
    for (let code = queue.shift(); code && alive(); code = queue.shift()) {
      const ok = await fetchOne(code).catch(() => false);
      if (!alive()) return;
      done += 1; got += ok ? 1 : 0;
      progress(done);
    }
  };
  await Promise.all(Array.from({ length: parallel }, worker));
  return got;
}

export interface ReleaseFacetPerformer extends FaceRef { name: string; count: number; source_actor_id?: string; source_avatar?: boolean; avatar_code?: string; aliases?: string[] }
export interface ReleaseFacetStudio { name: string; count: number; has_logo: boolean; logo_version?: string }

export function discoveryArtwork(item: Discovery, layout: 'big' | 'small', javImage: unknown): string {
  const local = javArtwork({ ...item, is_jav: true }, layout, false, javImage);
  if (local.html || !item.cover_url || (!item.code && !item.online_cover_url)) return local.html;
  const remote = esc(item.online_cover_url || remoteCoverUrl(item));
  return coverImage(item, layout).replace(/ src="[^"]*"/,
    ` src="${remote}" data-jav-image="${item.id}" data-jav-cover="${remote}" data-jav-thumb="" data-jav-image-layout="${layout}"${layout === 'big' ? ' data-panel-prior="1"' : ''}`)
    .replace('data-drop="self"', `data-drop="initial" data-initial="${esc(t('shell:artworkGap.coverNotFound'))}" data-drop-class="media-nopic"`);
}
