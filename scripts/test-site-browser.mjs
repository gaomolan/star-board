#!/usr/bin/env node
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { renderSite, buildSiteData } from './build.mjs';

const now = new Date();
const results = [
  {
    full: 'tongyi-mai/z-image', url: 'https://github.com/tongyi-mai/z-image',
    desc: 'AI image generation', lang: 'Python', topics: ['ai'], stars: 100,
    latest: { tag: 'v1.0.0', prerelease: false, published_at: now.toISOString(), url: 'https://example.com/ai' },
    releases: [{ tag: 'v1.0.0', prerelease: false, published_at: now.toISOString(), url: 'https://example.com/ai', body: 'AI release notes', zh: 'AI 更新说明' }],
    commit: null, zh: 'AI 更新说明',
  },
  {
    full: 'gedoor/legado', url: 'https://github.com/gedoor/legado',
    desc: '阅读应用', lang: 'Kotlin', topics: ['ebook'], stars: 200,
    latest: { tag: 'v2.0.0', prerelease: false, published_at: now.toISOString(), url: 'https://example.com/reading' },
    releases: [{ tag: 'v2.0.0', prerelease: false, published_at: now.toISOString(), url: 'https://example.com/reading', body: 'Reading release notes', zh: '阅读更新说明' }],
    commit: null, zh: '阅读更新说明',
  },
  {
    full: 'rootsunc/cnequity', url: 'https://github.com/rootsunc/cnequity',
    desc: '金融数据工具', lang: 'Python', topics: ['finance'], stars: 300,
    latest: { tag: 'v3.0.0', prerelease: false, published_at: now.toISOString(), url: 'https://example.com/finance' },
    releases: [{ tag: 'v3.0.0', prerelease: false, published_at: now.toISOString(), url: 'https://example.com/finance', body: 'Finance release notes', zh: '金融更新说明' }],
    commit: null, zh: '金融更新说明',
  },
];
const fresh = [results[0]];
const html = renderSite(results, fresh, now);
const data = buildSiteData(results, fresh, now);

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
    await page.waitForSelector('#all .titem', { timeout: 10000 });

    assert.match(await page.locator('#meta').textContent(), /3 个项目/);
    assert.equal(await page.locator('.titem').count(), 2, '默认分类筛选应显示智能与金融项目');
    assert.equal(await page.locator('#all .category').count(), 2, '时间线应显示主分类徽标');

    await page.locator('#fCatPills button[data-v="reading"]').click();
    assert.equal(await page.locator('.titem').count(), 3, '多选阅读分类后应显示全部三个项目');
    await page.locator('#q').fill('rootsunc/cnequity');
    assert.equal(await page.locator('.titem').count(), 1, '搜索应与分类筛选同时生效');

    await page.locator('#fCatPills button[data-v=""]').click();
    await page.locator('#q').fill('');
    assert.equal(await page.locator('.titem').count(), 3, '全部分类按钮应显示所有项目');

    await page.locator('#q').fill('rootsunc/cnequity');
    assert.equal(await page.locator('.titem').count(), 1, '搜索应命中单个项目');
    await page.locator('#q').fill('');

    assert.equal(await page.locator('#kpis .kpi').count(), 4, 'KPI 应渲染 4 张卡片');
    assert.ok(await page.locator('.sidebar').isVisible(), '桌面端侧栏应可见');

    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(120);
    assert.ok(await page.locator('#menuBtn').isVisible(), '移动端汉堡按钮应可见');
    assert.ok(!(await page.locator('.sidebar').isVisible()), '移动端桌面侧栏应隐藏');
    await page.locator('#menuBtn').click();
    assert.ok(await page.locator('#drawer').evaluate((el) => el.classList.contains('open')), '点击汉堡应打开抽屉');
    await page.locator('#drawerMask').click({ position: { x: 360, y: 400 } });
    assert.ok(!(await page.locator('#drawer').evaluate((el) => el.classList.contains('open'))), '点击遮罩应关闭抽屉');

    const w375 = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    assert.ok(w375.content <= w375.viewport, `375px 横向溢出：${JSON.stringify(w375)}`);
    const kpiCols = await page.locator('#kpis').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    assert.equal(kpiCols, 2, '375px 下 KPI 应为 2 列');

    await page.setViewportSize({ width: 320, height: 700 });
    await page.waitForTimeout(120);
    const w320 = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    assert.ok(w320.content <= w320.viewport, `320px 横向溢出：${JSON.stringify(w320)}`);

    const btnBox = await page.locator('#menuBtn').boundingBox();
    assert.ok(btnBox && btnBox.width >= 44 && btnBox.height >= 44, '移动端汉堡按钮触控区应 ≥44px');

    assert.deepEqual(errors, [], `浏览器运行时报错：${errors.join('; ')}`);
    console.log('页面验收通过：KPI/分类徽标/搜索联动/抽屉开合/375+320 无溢出/触控区/无浏览器异常');
  } finally {
    await browser.close();
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
