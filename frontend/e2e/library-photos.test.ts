/* 相簿页在真浏览器里走一遍：选中只有图片的媒体库时首页转到 `/photos`，按目录分段铺照片墙，
 * 点一格从这一张打开灯箱。
 *
 * 媒体库清单与相簿接口由这里回桩，图片一律回 SVG 桩图，用例不碰真的原图与缩略图。 */
import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

import type { Browser, Page } from 'playwright-core';

import { launch, settle, visit, VIEWPORTS } from './harness.ts';

const DESKTOP = VIEWPORTS.find((viewport) => !viewport.mobile)!;
const LIBRARY = 'photos-library';
const svg = (width: number, height: number) => ({
  status: 200, contentType: 'image/svg+xml',
  body: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#3a4a5a"/></svg>`,
});

/** 两个图集：库根三张（标题是库名）、`旅行` 两张。 */
async function stub(page: Page): Promise<void> {
  await page.route(/\/api\/libraries(?:\?|$)/, (route) => route.fulfill({ json: { libraries: [
    { id: LIBRARY, name: 'PHOTOS', icon: 'image', folders: 1, color: '', policy: 'auto', stages: [], roots: [], metered: false, photos: true },
  ] } }));
  await page.route(/\/api\/library-photos\?/, (route) => {
    const url = new URL(route.request().url());
    assert.equal(url.searchParams.get('library'), LIBRARY, '相簿要按当前媒体库取');
    const items = [
      ...[1, 2, 3].map((n) => ({ id: n, name: `${n}.jpg`, size: 1000, location: 'local', set: 1 })),
      ...[4, 5].map((n) => ({ id: n, name: `${n}.jpg`, size: 1000, location: 'local', set: 4 })),
    ];
    return route.fulfill({ json: {
      library: LIBRARY, set: 0, total: items.length, items, has_more: false,
      sets: [{ id: 1, kind: 'dir', title: 'PHOTOS', n: 3 }, { id: 4, kind: 'dir', title: '旅行', n: 2 }],
    } });
  });
  await page.route(/\/photo\?/, (route) => route.fulfill(svg(1600, 1200)));
  await page.route(/\/photo-thumb\?/, (route) => route.fulfill(svg(160, 120)));
}

describe('相簿', () => {
  let browser: Browser;
  before(async () => { browser = await launch(); });
  after(async () => { await browser?.close(); });

  it('选中只有图片的媒体库：首页转到相簿，按目录分段，点第 4 格从那一张打开灯箱', { timeout: 60_000 }, async () => {
    const { page, problems, close } = await visit(browser, '/', DESKTOP, async (page) => {
      await stub(page);
      await page.addInitScript((id) => {
        sessionStorage.setItem('peach.library', id);
        sessionStorage.setItem('peach.library-label', 'PHOTOS');
      }, LIBRARY);
    });
    try {
      await page.waitForURL(/\/photos$/, { timeout: 15_000 });
      await page.locator('[data-photo-cell] img').first().waitFor({ timeout: 15_000 });
      await settle(page);
      assert.deepEqual(await page.locator('[data-photo-group] b').allInnerTexts(), ['PHOTOS', '旅行']);
      assert.equal(await page.locator('[data-photo-cell]').count(), 5);
      if (process.env.PEACH_E2E_SHOT) await page.screenshot({ path: process.env.PEACH_E2E_SHOT, fullPage: true });
      await page.locator('[data-photo-cell]').nth(3).click();
      const box = page.locator('dialog[data-photo-lightbox][open]');
      await box.waitFor();
      assert.equal((await box.locator('[data-photo-count]').innerText()).trim(), '4 / 5');
      assert.equal(await box.locator('[data-photo-main] .swiper-slide-active img').getAttribute('src'), '/photo?id=4');
      assert.deepEqual(problems, []);
    } finally {
      await close();
    }
  });
});
