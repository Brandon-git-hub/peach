/** Vault 站标（书架上的片盒）的单色矢量稿，颜色跟随容器。 */
export function PeachSilhouette({ variant }: { variant: 'brand' | 'welcome' }) {
  return <svg data-setup-mark={variant} viewBox="144 244 736 596" fill="currentColor" aria-hidden="true" focusable="false">
    <rect x="180" y="292" width="128" height="508" rx="20" />
    <rect x="332" y="372" width="128" height="428" rx="20" />
    <rect x="484" y="244" width="128" height="556" rx="20" />
    <rect x="720" y="352" width="128" height="448" rx="20" transform="rotate(-14 848 800)" />
    <rect x="144" y="800" width="736" height="40" rx="20" opacity=".6" />
  </svg>;
}
