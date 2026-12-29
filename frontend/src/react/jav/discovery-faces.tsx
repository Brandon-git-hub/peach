import { avatarInner } from '../../card-art/markup';
import { MediaAvatarStack } from '../components/media-avatar-stack';
import { PerformerCredit, performerProfileHref } from '../components/performer-credit';
import { SourceAvatar } from '../components/source-avatar';
import { useEntityNames } from '../use-entity-names';
import type { Discovery } from './jav';
import { castPersonName, discoveryCast, type CastPerson } from '../components/cast-popover';
import { t } from '../../i18n';

export type DiscoveryPerson = CastPerson;


export function DiscoveryPerformerName({ person, name, title, icon, onFilter }: {
  person?: DiscoveryPerson; name: string; title?: string; icon?: boolean; onFilter?(person: DiscoveryPerson): void;
}) {
  if (!name) return null;
  return <>
    <PerformerCredit name={name} title={title} href={performerProfileHref(person ?? { name })} icon={icon}
      external={!!person?.source_url && !person.id} onFilter={onFilter && person ? () => onFilter(person) : undefined} />
  </>;
}

/** 发现人物使用馆藏的共演头像几何与悬停动作。 */
export function DiscoveryFaces({ item, limit = 5 }: { item: Discovery; limit?: number }) {
  useEntityNames();
  const people = discoveryCast(item.performer_refs, item.performers);
  const faces = people.slice(0, limit).map(person => {
    const face = person.source_avatar && person.source_actor_id && !person.has_image && !person.has_avatar
      ? { children: <SourceAvatar code={item.code} person={person} /> }
      : { dangerouslySetInnerHTML: { __html: avatarInner(person.name, person, null) } };
    const label = t('catalog:javDiscovery.openActress', { name: castPersonName(person) });
    return <a key={person.dmm_id || person.name} data-media-avatar="" href={performerProfileHref(person)} aria-label={label}
      {...(person.source_url && !person.id ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...face} />;
  });
  return <MediaAvatarStack faces={faces} />;
}
