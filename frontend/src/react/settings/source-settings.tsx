/* 来源设置：片源入口、刮削浏览器、封面回退与入口链接。 */
import { ButtonLink } from '@/components/base/buttons/button';
import type { ConfigurationGroupProps } from '../bundle';
import { ConfigurationContents } from './configuration-contents';
import { EntryLinksForm } from './entry-links-settings';
import { ScrapingBrowserSettings } from './scraping-browser-settings';
import { CoverFallbackSettings } from './cover-fallback-settings';
import { t } from '../../i18n';

export function SourceSettings({ data, receipt, issues }: ConfigurationGroupProps & { active: boolean }) {
  return <>
    {issues}
    <ConfigurationContents entries={[
      { id: 'sources-link', label: t('settings:sourceSettings.sourcesLink'), content:
        <div data-guide-target="sources"><ButtonLink href="/sources" variant="secondary">{t('settings:sourceSettings.sourcesLink')}</ButtonLink></div> },
      { id: 'sources-scraping-browser', label: t('settings:scrapingBrowser.title'), content: <ScrapingBrowserSettings receipt={receipt} /> },
      { id: 'sources-covers', label: t('settings:coverFallback.title'), content: <CoverFallbackSettings receipt={receipt} /> },
      data.entry_links && { id: 'sources-entry-links', label: t('settings:entryLinks.title'),
        content: <EntryLinksForm initial={data.entry_links} receipt={receipt} /> },
    ]} />
  </>;
}
