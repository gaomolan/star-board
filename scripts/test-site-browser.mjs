#!/usr/bin/env node
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { renderSite, buildSiteData } from './build.mjs';

const now = new Date();
function mk(full, desc, lang, topics, stars, tag, body, zh) {
  const ts = now.toISOString();
  return {
    full, url: 'https://github.com/' + full, desc, lang, topics, stars,
    latest: tag ? { tag, prerelease: false, published_at: ts, url: 'https://example.com/r' } : null,
    releases: tag ? [{ tag, prerelease: false, published_at: ts, url: 'https://example.com/r', body, zh }] : [],
    commit: null, zh,
  };
}
const results = [
  mk('tongyi-mai/z-image', 'AI image generation', 'Python', ['ai'], 100, 'v1.0.0', 'AI release notes', 'AI 更新说明'),
  mk('gedoor/legado', '阅读应用', 'Kotlin', ['ebook'], 200, 'v2.0.0', 'Reading notes', '阅读更新说明'),
  mk('rootsunc/cnequity', '金融数据工具', 'Python', ['finance'], 300, 'v3.0.0', 'Finance notes', '金融更新说明'),
  mk('quiet/repo', '无更新的项目', 'Go', [], 10, null, '', null),
];
const html = renderSite(results, results.slice(0, 1), now);
const data = buildSiteData(results, results.slice(0, 1), now);

const dir = mkdtempSync(join(tmpdir(), 'starboard-test-'));
const siteRoot = resolve('site');
try {
  writeFileSync(join(dir, 'index.html'), html);
  writeFileSync(join(dir, 'data.json'), JSON.stringify(data));
  writeFileSync(join(dir, 'app.css'), readFileSync(join(siteRoot, 'app.css')));
  writeFileSync(join(dir, 'app.js'), readFileSync(join(siteRoot, 'app.js')));

  const browser = await chromium.launch({ headless: true, args: ['--allow-file-access-from-files'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(pathToFileURL(join(dir, 'index.html')).href, { waitUntil: 'load' });
    await page.waitForSelector('#all .pcard', { timeout: 10000 });

    assert.match(await page.locator('#meta').textContent(), /4 个项目/);
    assert.equal(await page.locator('#kpis .kpi').count(), 4, 'KPI 应渲染 4 张卡片');
    assert.equal(await page.locator('#all .pcard').count(), 3, '默认仅看更新：3 个有 release 的项目');
    assert.match(await page.locator('#resultCount').textContent(), /显示 3 \/ 3 个项目/);
    assert.equal(await page.locator('.category').count(), 3, '每张项目卡应有主分类徽标');
    assert.ok(await page.locator('.sidebar').isVisible(), '桌面端侧栏应可见');
    assert.equal(await page.locator('#fCatPills').count(), 0, '旧分类 pill 应已移除');
    assert.equal(await page.locator('#gapSec').count(), 0, '旧译文缺口面板应已移除');

    await page.locator('#updatedOnly').uncheck();
    assert.equal(await page.locator('#all .pcard').count(), 4, '关闭仅看更新后应显示全部 4 个项目');
    await page.locator('#updatedOnly').check();

    await page.locator('.sidebar [data-cat="ai"]').click();
    assert.equal(await page.locator('#all .pcard').count(), 2, '取消智能分类后应剩 2 个项目');
    await page.locator('.sidebar [data-cat="finance"]').click();
    assert.equal(await page.locator('#all .pcard').count(), 1, '分类为多选，再取消一个应剩 1 个');
    await page.locator('.sidebar [data-cat="ai"]').click();
    await page.locator('.sidebar [data-cat="finance"]').click();

    await page.locator('#q').fill('rootsunc/cnequity');
    assert.equal(await page.locator('#all .pcard').count(), 1, '搜索应命中单个项目');
    await page.locator('#q').fill('');

    await page.locator('.pcard .pc-open').first().click();
    assert.ok(await page.locator('#sheet').evaluate(el => el.classList.contains('open')), '点击详情应打开 sheet');
    assert.ok((await page.locator('#sheetBody').textContent()).includes('近期更新'), 'sheet 应含近期更新');
    await page.locator('#sheetClose').click();
    assert.ok(!(await page.locator('#sheet').evaluate(el => el.classList.contains('open'))), '关闭按钮应关闭 sheet');

    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(120);
    assert.ok(await page.locator('#menuBtn').isVisible(), '移动端汉堡按钮应可见');
    assert.ok(!(await page.locator('.sidebar').isVisible()), '移动端桌面侧栏应隐藏');
    await page.locator('#menuBtn').click();
    assert.ok(await page.locator('#drawer').evaluate(el => el.classList.contains('open')), '点击汉堡应打开抽屉');
    await page.locator('#drawerMask').click({ position: { x: 360, y: 400 } });
    assert.ok(!(await page.locator('#drawer').evaluate(el => el.classList.contains('open'))), '点击遮罩应关闭抽屉');
    const w375 = await page.evaluate(() => ({ v: document.documentElement.clientWidth, c: document.documentElement.scrollWidth }));
    assert.ok(w375.c <= w375.v, `375px 横向溢出：${JSON.stringify(w375)}`);
    const kpiCols = await page.locator('#kpis').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    assert.equal(kpiCols, 2, '375px 下 KPI 应为 2 列');
    const btnBox = await page.locator('#menuBtn').boundingBox();
    assert.ok(btnBox && btnBox.width >= 44 && btnBox.height >= 44, '移动端汉堡按钮触控区应 ≥44px');

    await page.setViewportSize({ width: 320, height: 700 });
    await page.waitForTimeout(120);
    const w320 = await page.evaluate(() => ({ v: document.documentElement.clientWidth, c: document.documentElement.scrollWidth }));
    assert.ok(w320.c <= w320.v, `320px 横向溢出：${JSON.stringify(w320)}`);

    assert.deepEqual(errors, [], `浏览器运行时报错：${errors.join('; ')}`);
    console.log('页面验收通过：项目卡聚合/仅看更新/侧栏多选/搜索/详情/抽屉/375+320 无溢出/触控区/无报错');
  } finally {
    await browser.close();
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
