import { RiArrowRightUpLine, RiImageLine } from '@remixicon/react';
import { cx } from '@/utils/cx';
import { coverUrl, detailPosterUrl, type FaceRef } from '@peach/card-art';
import { entityDisplayName } from '../../core/entity-names';
import { t } from '../../i18n';
import { ColumnFilterAvatar } from './column-filter-avatar';

type Person = FaceRef & { name: string; source_avatar?: boolean; source_actor_id?: string };

export interface SearchWork {
  id?: number; code?: string; display_code?: string; display_title?: string; title?: string;
  catalog_title?: string; original_title?: string; name?: string; studio?: string; release_date?: string;
  file_path?: string;
  tags?: string[]; performer_entities?: Person[]; performer_refs?: Person[];
  performers?: string[] | string; performer_total?: number;
  has_cover?: boolean; has_local_poster?: boolean; has_thumb?: boolean; cover_key?: string;
  cover_version?: string; is_jav?: boolean;
}

function peopleOf(work: SearchWork): Person[] {
  const known = work.performer_entities?.length ? work.performer_entities : work.performer_refs;
  if (known?.length) return known;
  const names = Array.isArray(work.performers) ? work.performers : (work.performers || '').split(/[,，、;/]/);
  return [...new Set(names.map(name => name.trim()).filter(Boolean))].map(name => ({ name }));
}

export const workTitle = (item: SearchWork) =>
  item.display_title || item.title || item.catalog_title || item.original_title || item.name || item.display_code || item.code || '';

export function WorkResultBody({ item, selectable = false }: {
  item: SearchWork; selectable?: boolean;
}) {
  const code = item.display_code || item.code;
  const title = workTitle(item);
  const image = item.has_cover ? coverUrl(item, 2)
    : item.id && (item.has_local_poster || item.has_thumb) ? detailPosterUrl({ ...item, id: item.id }, undefined) : '';
  const file = item.file_path || (item.name !== title ? item.name : '');
  const people = peopleOf(item);
  const shown = people.slice(0, 3);
  const extra = Math.max(people.length, item.performer_total || 0) - shown.length;
  return <span data-work-result-body="" className={cx('flex w-full min-w-0 items-start text-left', selectable ? 'gap-2.5 sm:gap-3' : 'gap-3 sm:gap-4')}>
      <span className={cx('relative inline-grid shrink-0 place-items-center overflow-hidden rounded-lg bg-background-tertiary-default text-foreground-icon-tertiary',
        selectable ? 'aspect-4/3 w-14 sm:w-20' : 'aspect-4/3 w-20 sm:w-28')}>
        <RiImageLine aria-hidden="true" className="size-5" />
        {image ? <img src={image} loading="eager" decoding="async" alt={t('catalog:membership.coverOf', { title })}
          className="absolute inset-0 size-full object-cover"
          onError={event => { event.currentTarget.hidden = true; }} /> : null}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-caption-1-medium text-text-secondary">
          {code ? <span>{code}</span> : null}
          {item.release_date ? <time dateTime={item.release_date}>{item.release_date}</time> : null}
          {item.studio ? <span className="max-w-full truncate">{item.studio}</span> : null}
        </span>
        <span className="flex min-w-0 items-start gap-2 text-body-medium text-text-primary">
          <span data-work-result-title="" className={cx('min-w-0 flex-1 whitespace-normal wrap-anywhere', !selectable && 'line-clamp-2 group-hover:underline group-focus-visible:underline')} title={title}>{title}</span>
          {selectable ? null : <RiArrowRightUpLine aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-foreground-icon-secondary" />}
        </span>
        {selectable && file ? <span data-work-file-path="" dir="ltr" className="text-caption-1-regular text-text-secondary whitespace-normal wrap-anywhere">{file}</span> : null}
        {shown.length ? <span data-work-suggestion-cast="" role={selectable ? undefined : 'list'} className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          {shown.map(person => <span key={person.id || person.name} data-work-result-person="" role={selectable ? undefined : 'listitem'} className="flex min-w-0 items-center gap-1.5 text-caption-1-medium text-text-secondary">
            <ColumnFilterAvatar person={{ ...person, source_avatar: false, avatar_code: item.code }} />
            <span className="min-w-0 truncate">{entityDisplayName('performer', person.name, person.id)}</span>
          </span>)}
          {extra > 0 ? <span role={selectable ? undefined : 'listitem'} className="text-caption-1-regular text-text-secondary">+{extra}</span> : null}
        </span> : null}
        {item.tags?.length ? <span className="flex min-w-0 flex-wrap gap-1" data-work-result-tags="" data-work-suggestion-tags="" role={selectable ? undefined : 'list'}>
          {item.tags.slice(0, 5).map(tag => <span key={tag} role={selectable ? undefined : 'listitem'}
            className={cx('max-w-full rounded-md px-1.5 py-0.5 text-caption-1-regular whitespace-normal wrap-anywhere',
              selectable ? 'bg-background-tertiary-default text-text-secondary' : 'text-text-primary')}>{tag}</span>)}
        </span> : null}
      </span>
    </span>;
}
