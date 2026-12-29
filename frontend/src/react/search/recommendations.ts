import type { IdentityItem } from '@peach/card-art';
import type { Recommendations, SuggestCard, SuggestGroup, SuggestItem } from './search';
import { t } from '../../i18n';

type Request = (url: string) => Promise<any>;

/** 推荐栏的分组固定：还没取到时照样占着位置（`pending`），取到了填进去，栏不改版式。`size` 是一页摆几条。 */
const GROUPS = [
  { kind: 'asset', label: t('catalog:searchSuggest.recommendedVideos'), href: '/', action: t('catalog:searchSuggest.allVideos'), size: 5 },
] as const;

/* 一次取一池（池的大小由 `/api/search/recommendations` 定），「换一批」在池里翻页，不再发请求。 */

/** 还没取到时的推荐栏：版式与取齐之后相同。 */
export function pendingRecommendations(): SuggestGroup[] {
  return GROUPS.map(group => ({ ...group, items: [], pending: true }));
}

/** 空搜索那一栏：一个请求取齐（`/api/search/recommendations`）。服务端没取到作品时那一组是空的。 */
export async function searchRecommendations(request: Request): Promise<Recommendations> {
  const bundle = await request('/api/search/recommendations') as {
    items?: { items?: SuggestCard[] } | null; words?: string[];
  };
  const work = (card: SuggestCard): SuggestItem => ({
    value: String(card.code || card.display_title || card.title || card.name || t('catalog:catalogList.untitled')),
    id: card.id, code: card.code, title: String(card.display_title || card.title || ''),
    identity: card as IdentityItem, card,
  });
  const pool = (bundle.items?.items || []).map(work);
  const groups = GROUPS.map(group => ({ ...group, items: pool.slice(0, group.size), pool, offset: 0 }));
  return { groups, words: (bundle.words || []).map(String) };
}
