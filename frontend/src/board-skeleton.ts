import { islandButton, islandSearchInput } from './island-skeleton';
import { configurationSkeleton } from './configuration-skeleton';
import { javPageSkeleton } from './jav-skeleton';
import { duplicatesSkeleton, qualityGoalsSkeleton, repairCenterSkeleton, statsSkeleton } from './management-skeletons';
import { CONFIGURATION_SECTIONS, isSettingsSectionPath } from './history/settings-route';
import { t } from './i18n';

/** 等待态复用页面容器，只有异步内容使用占位。 */
const line = (width = '60%') => `<span class="skeleton" style="width:${width}"></span>`;
const lines = () => `${line('80%')}${line('48%')}`;
const repeat = (html: string, count: number) => html.repeat(count);
/* 要等数据才能执行的键另标原生 `disabled` 与 `data-skeleton-action`，外观是全站骨架共用的那副禁用面。 */
const WAITING = 'disabled data-skeleton-action';
const text = (width: string) => `<span class="skeleton skeleton-text" style="width:${width}"></span>`;

/** Board UI `Checkbox` 的未勾静止态；给了字就是「全选本页」那种带标签的一枚。 */
export const skeletonCheck = (label = '') => `<span class="group inline-flex items-center select-none gap-2"><span class="flex shrink-0 items-center justify-center rounded-sm size-4 border bg-background-primary-default shadow-xs border-border-checkbox-default"></span>${label ? `<span class="text-body-medium text-text-primary">${label}</span>` : ''}</span>`;

/** 表头排序标记。 */
export const SORT_MARK = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12.7071 15.2929C12.3166 15.6834 11.6834 15.6834 11.2929 15.2929L7.70711 11.7071C7.07714 11.0771 7.52331 10 8.41421 10H15.5858C16.4767 10 16.9229 11.0771 16.2929 11.7071L12.7071 15.2929Z" fill="currentColor"/></svg>';

/** 详情骨架外层 `[data-skeleton="detail"]` 里面那一格：舞台岛自己画外层，里面照这一份写。格子与详情栏
 *  的几何是舞台的（`react/stage/stage.css`），骨架的底色与行距是壳的 `skeleton` 一族。 */
export function detailSkeletonBody(): string {
  return `<div data-stage-grid="" aria-hidden="true"><div data-stage-media="" class="ui-skeleton-detail-media skeleton"></div><aside data-stage-side=""><div data-stage-side-content="" class="ui-skeleton-lines">${line('85%')}${line('65%')}${repeat(lines(), 4)}</div></aside></div>`;
}

/** 首次读取任务列表时预留主区位置。需要处理、已跳过和云下载按各自的结果出现。 */
export const taskRunSectionsSkeleton = () =>
  [t('manage:taskCenter.inProgress'), t('manage:taskCenter.recentlyCompleted')].map(title => `<section class="activitysection flex min-w-0 flex-col gap-3"><h3 class="text-title-2-medium text-text-primary">${title}</h3><div class="min-w-0 rounded-2xl shadow-card bg-background-secondary-default"><div class="flex flex-col gap-1.5 px-5 pt-5 pb-4"><span class="text-title-1-medium">${text('8em')}</span><span class="text-caption-1-regular">${text('14em')}</span>${text('60%')}${text('40%')}</div><div class="border-t border-separator-border px-5 py-2.5">${text('6em')}</div></div></section>`).join('');

export function boardPageSkeleton(path: string): string {
  let body = '';
  if (path === '/stats') {
    body = statsSkeleton();
  } else if (path === '/ai') {
    body = `<div data-ai-search-workspace="" class="peach-react @container"><div data-ai-search-layout="">
      <div data-ai-search-pane="">
        <div class="flex min-h-14 items-center justify-between px-4 py-2.5 text-headline-medium text-text-primary sm:px-5">${t('catalog:libraryAssistant.title')}<span class="skeleton size-8 rounded-full @min-[52rem]:hidden"></span></div>
        <div data-ai-search-scroll=""><div data-ai-search-content="" class="flex min-h-full flex-col items-center justify-center gap-4 py-4">
          <span class="skeleton size-12 rounded-2xl"></span>
          <div class="flex max-w-full flex-col items-center gap-2">${text('12em')}${text('17em')}</div>
          <div class="flex w-full max-w-2xl flex-wrap justify-center gap-2">${[246,214,188,250,148,170,155,145,197].map(width =>
            `<span class="skeleton h-9 max-w-full rounded-full" style="width:${width}px"></span>`).join('')}</div>
        </div></div>
        <div data-ai-search-content="" data-ai-search-compose="" class="flex flex-col gap-1.5"><div class="flex h-12 items-center gap-2 rounded-full bg-background-primary-default px-1.5 shadow-xs"><span class="skeleton size-9 shrink-0 rounded-full"></span>${text('8em')}<span class="skeleton ml-auto w-12"></span><span class="skeleton size-9 shrink-0 rounded-full"></span></div><div class="flex h-7 items-center justify-between px-2">${text('4em')}${text('3em')}</div></div>
      </div>
      <div data-ai-search-rail=""><div class="flex flex-col gap-3">${text('8em')}${text('4em')}</div></div>
    </div></div>`;
  } else if (path === '/jav') {
    body = javPageSkeleton();
  } else if (isSettingsSectionPath(path) && path.split('/')[2]! in CONFIGURATION_SECTIONS) {
    body = configurationSkeleton(CONFIGURATION_SECTIONS[path.split('/')[2] as keyof typeof CONFIGURATION_SECTIONS]);
  } else if (path === '/tasks') {
    body = `<div class="peach-react"><div class="mx-auto flex w-full max-w-board flex-col gap-8">${taskRunSectionsSkeleton()}</div></div>`;
  } else if (path === '/settings/maintenance/repairs') {
    body = repairCenterSkeleton();
  } else if (path === '/duplicates') {
    body = duplicatesSkeleton();
  } else if (path === '/quality-goals') {
    body = qualityGoalsSkeleton();
  } else if (path === '/playlists') {
    body = `<div class="peach-react"><section class="w-full pt-1 pb-10.5"><header class="mb-4 flex items-start justify-between gap-4.5 max-board-narrow:flex-col max-board-narrow:items-stretch"><div><h2 class="mb-1 text-display-4-medium! text-text-primary">${t('catalog:shared.playlists')}</h2><p class="text-body-2-regular text-text-secondary">${t('catalog:playlistsPage.description')}</p></div><div class="flex flex-wrap items-end gap-2"><div class="min-w-50 max-w-80 flex-1 basis-50 max-board-narrow:min-w-0 max-board-narrow:max-w-none"><span class="text-body-medium">${t('catalog:playlistsPage.newPlaylistLabel')}</span><span class="skeleton ui-configuration-skeleton-input mt-1.5"></span></div>${islandButton({ label: t('catalog:playlistsPage.createButton'), attrs: WAITING })}</div></header><div class="mx-auto w-full max-w-board"><div class="mb-4 flex"><div data-index-search class="ml-auto min-w-0 max-w-80 flex-1">${islandSearchInput('', '', t('catalog:playlistsPage.search'))}</div></div><div class="ui-playlistcards card-grid-cover gap-4.5">${repeat(`<article class="playlistcard skeletoncard"><i></i><b></b><em></em></article>`, 6)}</div></div></section></div>`;
  } else return '';
  return `<div class="board-page-skeleton" data-skeleton="board${path}" role="status" aria-label="${t('manage:manageSkeleton.loadingPage')}"><div aria-hidden="true" inert>${body}</div></div>`;
}
