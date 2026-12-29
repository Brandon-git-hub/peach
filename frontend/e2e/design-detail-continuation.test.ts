import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import type { Browser } from 'playwright-core';
import { ITEM, openItemPage } from './item-fixture.ts';
import { launch, VIEWPORTS } from './harness.ts';

describe('详情底部的队列与推荐', () => {
  let browser: Browser;
  before(async () => { browser = await launch() });
  after(async () => { await browser.close() });

  it('分卷队列使用详情实体头像', async () => {
    const opened = await openItemPage(browser, `/assets/${ITEM.part}?parts=${ITEM.part}`, VIEWPORTS[0]!);
    try {
      const images = opened.page.locator('#stage [data-queue-item="21"] .mav img');
      assert.equal(await images.count(), 2);
      assert.match(await images.first().getAttribute('src') || '', /entity-image\?kind=performer&id=1/);
      await opened.page.waitForFunction(() => [...document.querySelectorAll<HTMLImageElement>(
        '#stage [data-queue-item="21"] .mav img')].every(image => image.complete && image.naturalWidth > 0));
    } finally { await opened.close() }
  });

});
