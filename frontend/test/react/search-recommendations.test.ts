import { describe, expect, it, vi } from 'vitest';
import { pendingRecommendations, searchRecommendations } from '../../src/react/search/recommendations';

describe('搜索推荐', () => {
  it('一个请求取齐作品与占位词', async () => {
    const request = vi.fn(async (_url: string) => ({
      items: { items: [{ id: 11, name: '本地作品' }] }, words: ['ABW-101', '女优'],
    }));
    const { groups, words } = await searchRecommendations(request);
    expect(request.mock.calls).toEqual([['/api/search/recommendations']]);
    expect(words).toEqual(['ABW-101', '女优']);
    expect(groups[0]!.items[0]!.id).toBe(11);
    // 整池带着，「换一批」在池里翻页。
    expect(groups[0]).toMatchObject({ offset: 0, size: 5 });
    expect(groups.map(group => group.kind)).toEqual(pendingRecommendations().map(group => group.kind));
  });

  it('服务端没取到作品时那一组是空的', async () => {
    const { groups } = await searchRecommendations(async () => ({ items: null, words: [] }));
    expect(groups[0]!.items).toEqual([]);
    expect(groups.some(group => group.pending)).toBe(false);
  });
});
