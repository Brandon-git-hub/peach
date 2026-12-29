import { useRef, type ReactNode } from 'react';
import { JAV_TABS, javPath, javTab, useJavAddress, writeJavQuery } from './jav';
import { JAV_SEARCH_LABELS } from './jav-navigation';
import { SortableBoardTabs } from '../components/navigation-order';
import { FilterSearch } from '../components/filter-glass';
import { t } from '../../i18n';

/** 页头一行：标题与分区自己的筛选框（同名册页的 `IndexSearch`，靠右）。有筛选浮层的分区
 *  筛选在浮层里（`JavGlassSearch`），不传；馆藏用目录那条浮层的。 */
export function JavHeader({ tab, navigate, search }: {
  tab: string; navigate(path: string): void; search?: ReactNode;
}) {
  return <div className="flex w-full flex-col gap-4">
    <div className="flex min-w-0 flex-wrap items-center gap-3 max-board-narrow:gap-x-2">
      <h2 data-page-title="" className="text-display-4-medium text-text-primary max-board-narrow:text-title-1-medium">JAV</h2>
      {search}
    </div>
    <SortableBoardTabs group="jav" tabs={JAV_TABS.map(([value, label]) => ({ value, label }))} value={tab}
      label={t('catalog:javTabs.label')} className="" onChange={key => navigate(javPath(key))} />
  </div>;
}

/** 在线目录浮层下排的查找：词就是地址里的 `q`。 */
export function JavGlassSearch({ tab }: { tab: string }) {
  const shown = useJavAddress();
  return <FilterSearch label={JAV_SEARCH_LABELS[tab] || ''} value={new URLSearchParams(shown.search).get('q') || ''}
    onQuery={q => writeJavQuery({ q })} />;
}

/** 各分区共用的常驻页头：换分区时这一棵不拆，页签的选中底板从上一格滑到下一格，标题原地不动。
 *  分区取自地址（详情压在上面时取它下面那一页），筛选词就是地址里的 `q`；显隐由壳按表面切。
 *  地址不在 JAV 上时页头藏着，选中的那一格停在离开时的分区：回到同一个分区时底板不必再滑一次。 */
export function JavPageHeader({ navigate }: { navigate(path: string): void }) {
  const shown = useJavAddress();
  const params = new URLSearchParams(shown.search);
  const last = useRef('library');
  if (shown.pathname === '/jav') last.current = javTab(params.get('tab'));
  else if (shown.pathname === '/' && params.get('jav') === '1') last.current = 'library';
  const tab = last.current;
  return <JavHeader tab={tab} navigate={navigate} />;
}
