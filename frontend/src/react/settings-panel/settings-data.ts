/* 设置偏好与 Peach 配置的三份服务端数据，各一个 Query 键。
 *
 * - `['settings']`：跟数据库走、所有访问端同一份的那几项（`/api/settings`，`src/peach/web_settings.py`）。
 *   面板每次打开都重取一次，取回来交给壳对账（`host.syncRemote`）：界面偏好的真相仍是壳里那一份
 *   `appSettings`，这个键只是数据库那边的快照。写入同样走这个端点，成功后回来的整份写回这个键。
 * - `['thumbnail-jobs']`：视频缩略图采集的档位与状态。档位跟着机器走，不存在浏览器里。
 * - `['media-processing']`：这台机器生成预览的开关与抽帧、转码的编解码方式。配置页「视频预览」与
 *   「视频播放」两张卡读写同一份。
 *
 * 面板常驻不卸载，每次打开重取设置；Peach 配置在挂载时重取各自的数据。 */
import type { InterfaceLanguageChoice } from '../../i18n';
import type { NameLanguage } from '../../core/entity-names';
import { useMutation, type QueryClient } from '@tanstack/react-query';

import { apiGet, apiSend } from '../../api';
import { queryClient } from '../query';
import type { NavigationOrders } from '../../navigation-order';
import type { SortControls } from '../../sort-controls';
import type { SidebarFilterPreferences } from '../../sidebar-filters';
import { PROFILE_SETTINGS_KEY, type TableLayout, type TableLayoutChange } from '../../table-column-order';

export const SETTINGS_URL = '/api/settings';
export const THUMBNAIL_JOBS_URL = '/api/thumbnail-jobs';

export const SETTINGS_KEY = PROFILE_SETTINGS_KEY;
export const settingsMutationKey = (scope: string) => [...SETTINGS_KEY, scope] as const;
export const THUMBNAIL_JOBS_KEY = ['thumbnail-jobs'] as const;
export const MEDIA_PROCESSING_URL = '/api/media-processing';
export const MEDIA_PROCESSING_KEY = ['media-processing'] as const;

/** `/api/media-processing` 的整份；写入只送改了的那一项，回来的仍是整份。 */
export interface MediaProcessingPolicy {
  metadata_only: boolean;
  preview_acceleration?: 'auto' | 'software';
  playback_acceleration?: 'auto' | 'software';
  /** 播放转码的画质上限（短边像素），0 为原画。 */
  playback_max_height?: number;
}
export const fetchMediaProcessing = (signal?: AbortSignal) =>
  apiGet<MediaProcessingPolicy>(MEDIA_PROCESSING_URL, signal);

/** `q_settings` 返回的整份；写入时只送改了的那几个键，回来的仍是整份。 */
export interface SyncedSettings {
  taskSpeedMode?: 'low' | 'standard' | 'high';
  performerNameLanguage?: NameLanguage;
  interfaceLanguage?: InterfaceLanguageChoice;
  systemLanguage?: string | null;
  sidebarOrder?: string[];
  sidebarFilters?: SidebarFilterPreferences;
  manageOrder?: string[];
  navigationOrders?: NavigationOrders;
  sortControls?: SortControls;
  tableLayouts?: Record<string, TableLayout>;
  libraryOrder?: string[];
  postSetupTutorialDone?: boolean;
  /** 数据库里还没存过时是 null：这台设备本地那个数替所有访问端先定下来。 */
  searchHistoryLimit?: number | null;
  /** 番号识别规则，一条一个正则；配置页「媒体库与入库」里编辑。 */
  codePatterns?: string[];
  /** 每趟扫描与采集向外部来源要的总量：请求次数、小时数、GB 数，档位与服务端 `SOURCE_BUDGET_CHOICES` 一致。 */
  sourceBudgetRequests?: number;
  sourceBudgetHours?: number;
  sourceBudgetGigabytes?: number;
  /** 没有别的封面时用 JavDB 带水印的图（#531），默认关。 */
  javdbCoverFallback?: boolean;
  sourceTagsOriginal?: boolean;
}

export type SettingsPatch = Omit<SyncedSettings, 'tableLayouts'> & { tableLayouts?: Record<string, TableLayoutChange> };

export interface ThumbnailJobStatus {
  mode: string;
  status: 'idle' | 'running' | 'failed' | 'complete' | string;
  stopped?: string;
}

export const fetchSettings = (signal?: AbortSignal) => apiGet<SyncedSettings>(SETTINGS_URL, signal);
export const fetchThumbnailJobs = (signal?: AbortSignal) =>
  apiGet<ThumbnailJobStatus>(THUMBNAIL_JOBS_URL, signal);

/** 打开偏好弹窗时重取共享设置；采集状态由 Peach 配置中的控件读取。 */
export function refreshPanelData(client: QueryClient = queryClient): Promise<SyncedSettings | null> {
  return client.fetchQuery({
    queryKey: SETTINGS_KEY, queryFn: ({ signal }) => fetchSettings(signal), staleTime: 0,
  }).catch(() => null);
}

/** 写跟数据库走的那几项。回来的是合并之后的整份，写回 `['settings']`。 */
export function useSaveSettings(scope?: string) {
  return useMutation({
    scope: scope ? { id: scope } : undefined,
    mutationKey: scope ? settingsMutationKey(scope) : undefined,
    mutationFn: (patch: SettingsPatch) => apiSend<SyncedSettings>(SETTINGS_URL, patch),
    onSuccess: (saved) => queryClient.setQueryData(SETTINGS_KEY, saved),
  }, queryClient);
}

export function useSaveThumbnailMode() {
  return useMutation({
    mutationFn: (mode: string) => apiSend<ThumbnailJobStatus>(THUMBNAIL_JOBS_URL, { mode }),
    onSuccess: (status) => queryClient.setQueryData(THUMBNAIL_JOBS_KEY, status),
  });
}
