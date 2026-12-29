/* 配置了根目录的来源清单（/api/sources）：地址、查询键与取数函数只在本模块声明。
 * 数据管理页、资源同步与重复文件页共读此键。 */
import { apiGet } from '../api';

export const MEDIA_SOURCES_URL = '/api/sources';
export const MEDIA_SOURCES_KEY = ['media-sources'] as const;

/** `/api/sources` 的一行。字段与 `routes_api.source_health` 对齐。 */
export interface MediaSourceStatus {
  location: string;
  roots?: { root_id?: string; library_id?: string }[];
}

export interface MediaSourcesData {
  sources: MediaSourceStatus[];
}

export const fetchMediaSources = (signal?: AbortSignal) =>
  apiGet<MediaSourcesData>(MEDIA_SOURCES_URL, signal);
