/* 官方站点图标，来源与摘要见 docs/reference-snapshots/media-source-icons.md。 */
import { MEDIA_SOURCE_REGISTRY } from '../core/media-sources';

const SOURCE_MARKS: Readonly<Record<string, string>> = {
  "local": "hard-drive",
};

export const MEDIA_SOURCE_ICONS: Readonly<Record<string, string>> = {
  ...Object.fromEntries(MEDIA_SOURCE_REGISTRY.map((source) => [source.id, SOURCE_MARKS[source.id] || source.icon])),
  online: 'rss',
  smb: 'network',
};
