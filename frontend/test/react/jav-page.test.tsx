import { expect, it, vi } from 'vitest';
import { JavHeader } from '../../src/react/jav/jav-header';
import { click, mount } from './render';

it('JAV 分区导航依次显示馆藏、在线目录，馆藏使用目录搜索', async () => {
  const navigate = vi.fn();
  const host = await mount(<JavHeader tab="library" navigate={navigate} />);
  const tabs = [...host.querySelectorAll('[role="tab"]')];
  expect(tabs.map(tab => tab.textContent?.trim())).toEqual(['馆藏', '在线目录']);
  expect(tabs[0]?.getAttribute('aria-selected')).toBe('true');
  expect(host.querySelector('input')).toBeNull();
  await click(tabs[1]);
  expect(navigate).toHaveBeenLastCalledWith('/jav?tab=online');
});

it('从在线目录返回馆藏时打开 JAV 目录', async () => {
  const navigate = vi.fn();
  const host = await mount(<JavHeader tab="online" navigate={navigate} />);
  expect(host.querySelector('[role="tab"][aria-selected="true"]')?.textContent?.trim()).toBe('在线目录');
  await click(host.querySelector('[role="tab"]'));
  expect(navigate).toHaveBeenCalledWith('/?jav=1');
});
