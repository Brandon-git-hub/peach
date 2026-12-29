/* 从首次设置返回与开发工具开关的地址参数处理。 */
import { writeShell } from '../shell/index';
import { peachHistory, shellNavigate } from '../history/index';

export function consumeEntryFlags() {
  const clean = new URL(location.href);
  const fromSetup = clean.searchParams.get('onboarding') === '1';
  writeShell({ cameFromSetup: fromSetup });
  if (fromSetup) clean.searchParams.delete('onboarding');
  const flag = clean.searchParams.get('agentation');
  try { localStorage.removeItem('peach.agentation') } catch { /* 禁用本地存储时保留页面功能。 */ }
  if (flag !== null) clean.searchParams.delete('agentation');
  if (clean.href !== location.href) shellNavigate(clean, { replace: true, state: peachHistory.navigation.location.state });
  if (flag === 'on') import('/dev/agentation.js').catch(() => {});
}
