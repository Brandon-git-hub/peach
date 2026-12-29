import { cardRatio, gridLayout, javLayout, JAV_LAYOUTS } from './appearance';
import { tierPlaceholdersHtml } from './catalog-filter-skeleton';
import { FILTER_WAITING, filterControlsSkeletonHtml, filterSearchSkeletonHtml } from './filter-controls-skeleton';
import { listTableSkeletonHtml } from './catalog-content-skeleton';
import { catalogView } from './react/catalog-grid/catalog-view';
import { t } from './i18n';
import { esc } from './core';
import { ONLINE_SORTS, ONLINE_STATUS, onlineSorting, onlineStatus, onlineTableSnapshot } from './react/jav/online-catalog-layout';

const text = (width: string) => `<span data-jav-skeleton-text class="skeleton block rounded-md" style="width:${width}" aria-hidden="true"></span>`;
export const JAV_RECOMMENDATION_GRID = 'w-full min-w-0';
/** 分区正文的容器，页面与骨架同一串。上提的 14px 抵掉 `main` 的顶部内边距：正文第一行落在馆藏分区
 *  筛选条的同一高度，换分区时页头下面那条线不跳。 */
export const JAV_PAGE_BODY = '-mt-3.5 flex w-full flex-col gap-6';

/** 探索卡占位里随页面变的几处：卡底几颗键的宽度、有没有头像、卡上额外的属性（处理队列页的卡带
 *  `data-queue-card`，署名排法跟着它走）与标题占几行（垃圾卡的文件名由中段截断收成一行）。 */
export interface DiscoverySkeletonShape {
  actions?: readonly string[];
  avatar?: boolean;
  attrs?: string;
  titleLines?: 1 | 2;
}

/** 一张探索卡排法的占位：封面、头像、两行标题、署名、标签与一排动作键。高清版、垃圾文件的卡也是这一副，
 *  它们没有头像（`avatar` 为假）。 */
export function discoveryCardSkeleton(ratio: number | string,
  { actions = ['w-20', 'w-12', 'w-26'], avatar = true, attrs = '', titleLines = 2 }: DiscoverySkeletonShape = {}): string {
  return `<div data-jav-skeleton-card data-media-card data-jav-card${attrs} class="flex min-w-0 flex-col gap-3">
    <span data-jav-skeleton-cover class="skeleton block w-full rounded-2lg" style="aspect-ratio:${ratio}"></span>
    <div data-media-meta>${avatar ? '<span data-jav-skeleton-avatar class="skeleton block shrink-0"></span>' : ''}<div data-media-text>
      <div data-media-title${titleLines === 2 ? '' : ' style="min-height:0"'}>${text('85%')}${titleLines === 2 ? text('65%') : ''}</div><div data-media-byline><span data-media-who>${text('6em')}</span><span data-media-facts><span data-media-release>${text('7em')}</span></span></div>
      <div data-media-tags><span class="skeleton block h-5 w-20 rounded-md"></span><span class="skeleton block h-5 w-24 rounded-md"></span></div>
    </div></div>
    <div data-jav-skeleton-actions class="flex flex-wrap gap-2">${actions.map(width => `<span data-jav-skeleton-action class="skeleton block h-9 ${width} rounded-md"></span>`).join('')}</div>
  </div>`;
}

// 抵消 JAV 正文的两侧内边距和分区间距，让头像排与首页的筛选浮层对齐。
export const JAV_CATALOG_TIERS = '-mx-4 -mb-4';

export const javFacetTiersHtml = () =>
  `<div data-catalog-tiers="" data-loading="" class="${JAV_CATALOG_TIERS}" aria-hidden="true">
    <div data-catalog-tier="performers">${tierPlaceholdersHtml('performer')}</div>
    <div data-catalog-tier="studios">${tierPlaceholdersHtml('studio')}</div>
  </div>`;

export const javTagPlaceholdersHtml = () =>
  `<span data-catalog-placeholder="tag">${'<span></span>'.repeat(8)}</span>`;
export const JAV_TAG_STRIP_SKELETON = 'jav-filter-tags';
const javTagStripSkeletonHtml = () =>
  `<div data-filter-tag-strip data-skeleton="${JAV_TAG_STRIP_SKELETON}" data-loading aria-hidden="true">${javTagPlaceholdersHtml()}</div>`;

export function onlineCatalogCardsHtml(ratio: number): string {
  return `<div data-media-grid class="${JAV_RECOMMENDATION_GRID}" data-skeleton="jav-online-cards" aria-hidden="true">${discoveryCardSkeleton(ratio, { actions: ['w-24'] }).repeat(6)}</div>`;
}

function onlineCatalogPageSkeleton(): string {
  const status = onlineStatus();
  const { sort, dir } = onlineSorting();
  const sorts = ONLINE_SORTS.map(([key, label]) => ({ key, label: t(label), ariaLabel: t(label), pressed: key === sort, dir }));
  const fields = [
    { key: 'performer', id: 'online-performer', label: t('catalog:shared.performers') },
    { key: 'studio', id: 'online-studio', label: t('catalog:shared.label') },
    { key: 'tags', id: 'online-tags', label: t('catalog:shared.tags') },
  ];
  const controls = filterControlsSkeletonHtml(sorts,
    { name: 'jav-layout', label: t('catalog:entityFilter.javCardLayout'), value: javLayout(), options: JAV_LAYOUTS },
    { folders: false, shuffle: false, fields, group: 'javOnline' });
  const body = catalogView() === 'list'
    ? `<div data-catalog-table data-release-table class="min-w-0">${listTableSkeletonHtml(onlineTableSnapshot(), '', { separateCode: true })}</div>`
    : onlineCatalogCardsHtml(cardRatio(gridLayout({ active: true, home: false, portrait: false })));
  return `<section data-skeleton="jav-online" aria-busy="true" aria-label="${esc(t('catalog:javTabs.online'))}" class="flex min-w-0 flex-col gap-4">
    ${javFacetTiersHtml()}
    <div data-filter-glass data-glass-pane data-filter-frame data-jav-filter data-catalog-frame class="sticky top-topbar z-10 mb-5.5 flex flex-col">
      <div data-filter-row="top" class="flex h-12 min-w-0 items-center gap-1.5 overflow-visible overscroll-x-contain px-3 py-2">
        <div data-catalog-scroll><div data-catalog-views role="group" aria-label="${esc(t('catalog:javOnline.pageStatus'))}">
          ${ONLINE_STATUS.map(([key, label]) => `<button type="button" data-catalog-view="${key}" data-entity-tag="${key}" aria-pressed="${key === status}" ${FILTER_WAITING}>${esc(t(label))}</button>`).join('')}
          <span data-entity-sep="" aria-hidden="true"></span>
        </div>${javTagStripSkeletonHtml()}</div>
      </div>
      <div data-filter-row="bottom" aria-busy="true" class="flex min-h-12 min-w-0 items-center gap-3 px-3 py-2">
        <span data-catalog-summary><span data-catalog-readout><span data-skeleton="count" class="skeleton-sheen inline-block h-3.5 w-28 rounded-md"></span></span>${filterSearchSkeletonHtml()}</span>
        ${controls}
      </div>
    </div>
    ${body}
  </section>`;
}

/** 在线目录等数据时的样子：筛选条与卡片占位。标题、页签与筛选框在常驻页头
 *  （`JavPageHeader`）里，它随路由树先于这一张画上，不在这里重画。 */
export function javPageSkeleton(): string {
  return `<div class="peach-react"><div class="${JAV_PAGE_BODY}">${onlineCatalogPageSkeleton()}</div></div>`;
}

