import { JAV_PAGE_BODY } from '../../jav-skeleton';
import { JavSelectionProvider } from './jav-selection';
import { javTab, useJavAddress } from './jav';
import { OnlineCatalog } from './online-catalog';
import { useRef } from 'react';

/** 分区正文。标题、页签与筛选框在常驻页头（`JavPageHeader`）里，筛选词经地址里的 `q` 传到这里。
 *  地址已经换到别的分区或别的页、这一页还没撤下时，沿用最后一次属于它的词，不拿别人的地址重查。 */
export function JavPage({ tab, navigate }: { tab: string; navigate(path: string): void }) {
  const shown = useJavAddress();
  const params = new URLSearchParams(shown.search);
  const own = useRef('');
  if (shown.pathname === '/jav' && javTab(params.get('tab')) === tab) own.current = params.get('q') || '';
  const text = own.current;
  return <JavSelectionProvider key={tab}><div className={JAV_PAGE_BODY}>
    <OnlineCatalog navigate={navigate} query={text.trim()} />
  </div></JavSelectionProvider>;
}
