/* 相簿页（`/photos`）：当前媒体库里的本地图片，按目录分段铺成照片墙，点一张进灯箱。
 *
 * 只有图片、没有影片的媒体库（`/api/libraries` 的 `photos`）从媒体库选单进来就是这一页；
 * 首页在这种库里也转到这里。墙、格子与灯箱沿用资料页照片视图的样式与 `openPhotoLightbox`，
 * 缩略图走服务端缓存的 `/photo-thumb`，大图读 `/photo`。翻页按目录、文件名续接，段头跟着
 * 第一张出现的位置画，所以一个图集跨页也只标一次。 */
import { RiImageLine } from '@remixicon/react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useCallback, useMemo, useState } from 'react';

import { api } from '@peach/legacy/core';

import { LoadMore } from '../catalog-grid/catalog-grid-page';
import { GroupHead, PhotoCell } from '../entity-body/entity-body-page';
import { EmptyState } from '../components/empty-state';
import { Page } from '../components/page';
import { QueryErrorNote } from '../components/query-error-note';
import { queryClient } from '../query';
import { openPhotoLightbox } from '../photo-lightbox/photo-lightbox-dialog';
import type { LightboxSlide } from '../photo-lightbox/photo-lightbox';
import { codedText } from '../../core/server-text';
import { t } from '../../i18n';

/** `/api/library-photos` 的一个图集：`id` 是目录里最小的图片 id。 */
export interface LibraryPhotoSet { id: number; title: string; title_code?: string; title_params?: Record<string, unknown>; n: number }
export interface LibraryPhoto { id: number; name: string; size: number; location: string; set: number; [field: string]: unknown }
export interface LibraryPhotoPage {
  error?: string;
  sets?: LibraryPhotoSet[];
  items?: LibraryPhoto[];
  total?: number;
  has_more?: boolean;
}

const PAGE = 120;
const currentLibrary = () => sessionStorage.getItem('peach.library') || '';

export const libraryPhotosKey = (library: string) => ['library-photos', library] as const;

const libraryPhotosOptions = (library: string) => ({
  queryKey: libraryPhotosKey(library),
  queryFn: ({ pageParam, signal }: { pageParam: number; signal: AbortSignal }) =>
    api(`/api/library-photos?library=${encodeURIComponent(library)}&limit=${PAGE}&offset=${pageParam}`, { signal }) as Promise<LibraryPhotoPage>,
  initialPageParam: 0,
  getNextPageParam: (last: LibraryPhotoPage, pages: LibraryPhotoPage[]) => (last.has_more && !last.error
    ? pages.reduce((sum, page) => sum + (page.items || []).length, 0) : undefined),
  staleTime: 60_000,
});

export async function prefetchLibraryPhotos(): Promise<void> {
  await queryClient.prefetchInfiniteQuery(libraryPhotosOptions(currentLibrary()));
}

/** 相簿不做多选，格子的选择回调是空的。 */
const noPick = () => {};

const slide = (item: LibraryPhoto): LightboxSlide => (
  { src: `/photo?id=${item.id}`, thumb: `/photo-thumb?id=${item.id}`, name: item.name, asset: item });

export function LibraryPhotosPage({ revealSource }: { revealSource(id: number): Promise<string> }) {
  const library = currentLibrary();
  const query = useInfiniteQuery(libraryPhotosOptions(library));
  const pages = query.data?.pages || [];
  const first = pages[0];
  const items = useMemo(() => pages.flatMap((page) => page.items || []), [pages]);
  const sets = useMemo(() => new Map((first?.sets || []).map((set) => [set.id, set])), [first]);
  const [lost, setLost] = useState<ReadonlySet<number>>(() => new Set());
  const lose = useCallback((index: number) => setLost((prev) => (prev.has(index) ? prev : new Set(prev).add(index))), []);
  const open = useCallback((index: number) => {
    void openPhotoLightbox(index, items.map(slide), { revealSource });
  }, [items, revealSource]);
  const title = sessionStorage.getItem('peach.library-label') || t('shell:routeTitle.album');

  if (query.isError || first?.error) {
    return <Page><QueryErrorNote titleKey="catalog:libraryPhotos.loadFailed" query={query} reason={first?.error} /></Page>;
  }
  if (!first) return <Page><div data-photo-wall="" data-size="small" data-layout="masonry" aria-busy="true" /></Page>;

  const groups: { set: number; from: number; to: number }[] = [];
  items.forEach((item, index) => {
    const last = groups[groups.length - 1];
    if (last && last.set === item.set) last.to = index + 1;
    else groups.push({ set: item.set, from: index, to: index + 1 });
  });
  return (
    <Page>
      <header className="flex items-baseline gap-3">
        <h2 className="text-display-4-medium text-text-primary">{title}</h2>
        <span className="text-body-2-regular text-text-secondary">{t('catalog:entityPhotos.imageCount', { count: first.total || 0 })}</span>
      </header>
      {items.length ? groups.map(({ set, from, to }) => {
        const info = sets.get(set);
        return (
          <section key={`${set}-${from}`} className="flex flex-col gap-3">
            {sets.size > 1 && info ? (
              <GroupHead label={codedText(info, 'title')} meta={t('catalog:entityPhotos.imageCount', { count: info.n })} />
            ) : null}
            <div data-photo-wall="" data-size="small" data-layout="masonry">
              {items.slice(from, to).map((item, offset) => (
                <PhotoCell key={item.id} item={item} index={from + offset} lost={lost.has(from + offset)} onLose={lose}
                  onOpen={open} selectMode={false} selected={false} onPick={noPick} />
              ))}
            </div>
          </section>
        );
      }) : <EmptyState icon={RiImageLine} title={t('catalog:libraryPhotos.empty')} />}
      {query.hasNextPage ? (
        <LoadMore key={items.length} entity={false} load={async () => { await query.fetchNextPage() }}
          enabled={() => !query.isFetchingNextPage} />
      ) : null}
    </Page>
  );
}
