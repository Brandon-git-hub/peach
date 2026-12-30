/* 下载页（`/downloads`）：贴网址，服务端用 yt-dlp 直接下到选定媒体库的目录。
 *
 * 文件下完后由同步新增文件登记（静置期过后服务端会替人点一次），所以这里不刷新目录。
 * 有下载在排队或进行时每两秒轮询一次 `/api/downloads`，都结束就停。Cookie 按站点上传
 * Netscape 格式的 cookies.txt，下载器版本与更新也在这一页。 */
import { useMutation, useQuery } from '@tanstack/react-query';
import { useRef, useState, type FormEvent } from 'react';

import { Button } from '@/components/base/buttons/button';
import { Input } from '@/components/base/input/input';

import { apiGet, apiSend, errorMessage } from '../../api';
import { Page } from '../components/page';
import { QueryErrorNote } from '../components/query-error-note';
import { Select, SelectItem } from '../components/select';
import { queryClient } from '../query';
import { busyProps } from '../settings/use-action';
import { interfaceLanguage, joinList, t } from '../../i18n';

export interface DownloadJob {
  id: string; url: string; library: string; library_name: string;
  status: 'queued' | 'running' | 'done' | 'failed' | 'cancelled';
  percent: number | null; speed: string; eta: string; files: string[]; error: string; hint?: string;
}
export interface CookieSite { site: string; updated_at: number; expires_at: number | null; expired: boolean }
export interface DownloadsState {
  jobs: DownloadJob[];
  libraries: { id: string; name: string }[];
  cookies: CookieSite[];
  tool: { version: string | null };
}

const KEY = ['downloads'] as const;
const LIBRARY_KEY = 'peach.download-library';
const fetchDownloads = (signal?: AbortSignal) => apiGet<DownloadsState>('/api/downloads', signal);
const refresh = () => queryClient.invalidateQueries({ queryKey: KEY });
const date = (seconds: number) => new Date(seconds * 1000).toLocaleDateString(interfaceLanguage);

export async function prefetchDownloads(): Promise<void> {
  await queryClient.prefetchQuery({ queryKey: KEY, queryFn: ({ signal }) => fetchDownloads(signal) });
}

function AddForm({ libraries }: { libraries: DownloadsState['libraries'] }) {
  const [url, setUrl] = useState('');
  const [problem, setProblem] = useState('');
  const remembered = localStorage.getItem(LIBRARY_KEY) || '';
  const [library, setLibrary] = useState(libraries.some((row) => row.id === remembered) ? remembered : libraries[0]?.id || '');
  const add = useMutation({
    mutationFn: () => apiSend('/api/downloads', { url, library }),
    onSuccess: () => { setUrl(''); setProblem(''); void refresh() },
    onError: (cause) => setProblem(errorMessage(cause)),
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!add.isPending && url.trim()) add.mutate();
  };
  return (
    <form data-download-add="" onSubmit={submit} className="flex flex-wrap items-end gap-2">
      <div className="min-w-60 flex-1 basis-80">
        <Input label={t('catalog:downloadsPage.url')} placeholder="https://" value={url} type="url"
          onChange={(value) => { setUrl(value); setProblem('') }}
          validationBehavior="aria" isInvalid={Boolean(problem)} hint={problem || undefined} />
      </div>
      <Select aria-label={t('catalog:downloadsPage.library')} prefix={t('catalog:downloadsPage.library')} className="w-48 min-w-0"
        selectedKey={library || null}
        onSelectionChange={(key) => { if (key !== null) { setLibrary(String(key)); localStorage.setItem(LIBRARY_KEY, String(key)) } }}>
        {libraries.map((row) => <SelectItem key={row.id} id={row.id}>{row.name}</SelectItem>)}
      </Select>
      <Button type="submit" disabled={!library} {...busyProps(add.isPending)}>{t('catalog:downloadsPage.start')}</Button>
    </form>
  );
}

function JobRow({ job }: { job: DownloadJob }) {
  const cancel = useMutation({ mutationFn: () => apiSend('/api/downloads/cancel', { id: job.id }), onSettled: refresh });
  const active = job.status === 'queued' || job.status === 'running';
  return (
    <li data-download-job={job.status} className="flex flex-col gap-1.5 rounded-lg border border-separator-border p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-body-medium text-text-primary">{job.files.length ? joinList(job.files) : job.url}</div>
          <div className="truncate text-body-2-regular text-text-secondary">{job.library_name} · {job.url}</div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-body-2-regular text-text-secondary">{t(`catalog:downloadsPage.status.${job.status}`)}</span>
          {active ? <Button size="small" variant="secondary" onClick={() => cancel.mutate()} {...busyProps(cancel.isPending)}>
            {t('catalog:shared.cancel')}</Button> : null}
        </div>
      </div>
      {job.status === 'running' ? (
        <div className="flex items-center gap-3">
          <progress className="h-1.5 flex-1" max={100} value={job.percent ?? undefined} />
          <span className="text-body-2-regular tabular-nums text-text-secondary">
            {job.percent != null ? `${job.percent.toFixed(1)}%` : ''} {job.speed} {job.eta}</span>
        </div>
      ) : null}
      {job.status === 'failed' ? (
        <pre className="whitespace-pre-wrap break-all text-body-2-regular text-text-error-primary">
          {job.error}{job.hint === 'cookie' ? `\n${t('catalog:downloadsPage.cookieHint')}` : ''}</pre>
      ) : null}
    </li>
  );
}

function CookieSection({ cookies }: { cookies: CookieSite[] }) {
  const file = useRef<HTMLInputElement>(null);
  const [note, setNote] = useState('');
  const upload = useMutation({
    mutationFn: async (picked: File) => apiSend<{ sites: string[] }>('/api/downloads/cookies', { text: await picked.text() }),
    onSuccess: (result) => { setNote(t('catalog:downloadsPage.cookieSaved', { sites: joinList(result.sites) })); void refresh() },
    onError: (cause) => setNote(errorMessage(cause)),
  });
  const remove = useMutation({ mutationFn: (site: string) => apiSend('/api/downloads/cookies/delete', { site }), onSettled: refresh });
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-body-medium text-text-primary">{t('catalog:downloadsPage.cookies')}</h3>
      <p className="text-body-2-regular text-text-secondary">{t('catalog:downloadsPage.cookiesHelp')}</p>
      <ul className="flex flex-col gap-1">
        {cookies.map((row) => (
          <li key={row.site} data-cookie-site={row.site} className="flex items-center gap-3 text-body-2-regular">
            <span className="text-text-primary">{row.site}</span>
            <span className={row.expired ? 'text-text-error-primary' : 'text-text-secondary'}>
              {row.expired ? t('catalog:downloadsPage.cookieExpired')
                : row.expires_at ? t('catalog:downloadsPage.cookieExpires', { date: date(row.expires_at) }) : ''}
              {' '}{t('catalog:downloadsPage.cookieUpdated', { date: date(row.updated_at) })}</span>
            <Button size="small" variant="secondary" onClick={() => remove.mutate(row.site)}>{t('catalog:downloadsPage.cookieDelete')}</Button>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <input ref={file} type="file" accept=".txt,text/plain" hidden
          onChange={(event) => { const picked = event.target.files?.[0]; event.target.value = ''; if (picked) upload.mutate(picked) }} />
        <Button size="small" variant="secondary" onClick={() => file.current?.click()} {...busyProps(upload.isPending)}>
          {t('catalog:downloadsPage.cookieUpload')}</Button>
        {note ? <span className="text-body-2-regular text-text-secondary">{note}</span> : null}
      </div>
    </section>
  );
}

function ToolSection({ version }: { version: string | null }) {
  const [note, setNote] = useState('');
  const update = useMutation({
    mutationFn: () => apiSend<{ version: string }>('/api/downloads/tool', {}),
    onSuccess: (result) => { setNote(t('catalog:downloadsPage.toolUpdated', { version: result.version })); void refresh() },
    onError: (cause) => setNote(errorMessage(cause)),
  });
  return (
    <section className="flex flex-wrap items-center gap-3 text-body-2-regular text-text-secondary">
      <span>{version ? t('catalog:downloadsPage.toolVersion', { version }) : t('catalog:downloadsPage.toolMissing')}</span>
      <Button size="small" variant="secondary" onClick={() => update.mutate()} {...busyProps(update.isPending)}>
        {t('catalog:downloadsPage.toolUpdate')}</Button>
      {note ? <span>{note}</span> : null}
    </section>
  );
}

export function DownloadsPage() {
  const query = useQuery({
    queryKey: KEY,
    queryFn: ({ signal }) => fetchDownloads(signal),
    refetchInterval: (current) => (current.state.data?.jobs.some((job) => job.status === 'queued' || job.status === 'running') ? 2000 : false),
  });
  if (query.isError) return <Page><QueryErrorNote titleKey="catalog:downloadsPage.loadFailed" query={query} /></Page>;
  const data = query.data;
  return (
    <Page>
      <header className="flex flex-col gap-1">
        <h2 className="text-display-4-medium text-text-primary">{t('shell:routeTitle.downloads')}</h2>
        <p className="text-body-2-regular text-text-secondary">{t('catalog:downloadsPage.description')}</p>
      </header>
      {data ? (
        <>
          {data.libraries.length ? <AddForm libraries={data.libraries} />
            : <p className="text-body-2-regular text-text-secondary">{t('catalog:downloadsPage.noLibrary')}</p>}
          {data.jobs.length ? <ul className="flex flex-col gap-2">{data.jobs.map((job) => <JobRow key={job.id} job={job} />)}</ul> : null}
          <CookieSection cookies={data.cookies} />
          <ToolSection version={data.tool.version} />
        </>
      ) : <div aria-busy="true" />}
    </Page>
  );
}
