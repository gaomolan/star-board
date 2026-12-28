#!/usr/bin/env node
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { renderSite, buildSiteData, serializeSiteData } from './build.mjs';

const now = new Date('2026-12-09T05:30:00Z');
const latest = {
  tag: 'v2-beta.1', prerelease: true, published_at: '2026-12-09T04:00:00Z',
  url: 'https://example.com/releases/beta',
  zh: '- 中文发布说明，支持 `dns --fast` 参数\n- **`dns-tool` 取代 `old-tool`**\n- 2bd7083 fix: 修复启动超时\n- `148bb6b3` feat: 新增快速重试',
  body: 'Original beta notes'
};
const previous = {
  tag: 'v1', prerelease: false, published_at: '2026-11-12T03:30:00Z',
  url: 'https://example.com/releases/v1', body: 'Historical notes in original language'
};
const releaseWithoutNotes = {
  tag: 'v0.9', prerelease: false, published_at: '2026-10-10T03:30:00Z',
  url: 'https://example.com/releases/v09'
};
function project(full, summary, releases, stars = 1, extra = {}) {
  return {
    full, summary, desc: 'Repository description', url: 'https://github.com/' + full,
    lang: 'Go', topics: [], stars, latest: releases[0], releases, ...extra
  };
}
const results = [
  project('star/dns-tool', '按规则分流 DNS 查询', [latest, releaseWithoutNotes, previous], 1200, {
    desc: 'Smart DNS router', lang: 'Rust', topics: ['dns-proxy', 'networking']
  }),
  project('star/another', '查找 DNS 记录', [{ ...previous, published_at: '2026-12-09T03:00:00Z' }], 2300, {
    desc: 'Record inspector', lang: 'TypeScript', topics: ['cli']
  }),
  project('star/resources', '整理 DNS 学习资料', [], 50),
  ...Array.from({ length: 43 }, (_, index) => project('star/archive-' + index, '整理归档文件', [previous]))
];
const data = buildSiteData(results, [], now);
data.all.find((item) => item.full === 'star/dns-tool').secondary = '网络检测';
for (const item of data.all.filter((p) => p.primary === 'dev').slice(0, 3)) {
  item.secondary = '归档工具';
}
const dir = mkdtempSync(join(tmpdir(), 'starboard-test-'));
const siteRoot = resolve('site');
const edge = process.env.PLAYWRIGHT_EXECUTABLE_PATH;
try {
  writeFileSync(join(dir, 'index.html'), renderSite());
  for (const [name, content] of Object.entries(serializeSiteData(data))) {
    writeFileSync(join(dir, name), content);
  }
  writeFileSync(join(dir, 'app.css'), readFileSync(join(siteRoot, 'app.css')));
  writeFileSync(join(dir, 'app.js'), readFileSync(join(siteRoot, 'app.js')));

  const browser = await chromium.launch({
    headless: true,
    executablePath: edge,
    args: ['--allow-file-access-from-files']
  });
  try {
    for (const [width, height, sidePanel] of [[320, 700, false], [375, 812, false], [820, 1180, false], [1024, 768, true], [1440, 900, true]]) {
      const page = await browser.newPage({ viewport: { width, height } });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.clock.setFixedTime(now);
      await page.goto(pathToFileURL(join(dir, 'index.html')).href);
      const cards = page.locator('.pcard');
      await cards.first().waitFor();

      assert.equal(await page.getByRole('heading', { level: 1 }).textContent(), 'Star-board');
      assert.equal(await page.locator('#repoLink').getAttribute('href'), 'https://github.com/gaomolan/star-board');

      // 顶栏左右严格垂直居中对齐检查（含手机与桌面）
      const brandBlock = await page.locator('.brand-block').boundingBox();
      const repoBox = await page.locator('#repoLink').boundingBox();
      const leftCenter = brandBlock.y + brandBlock.height / 2;
      assert.ok(Math.abs((repoBox.y + repoBox.height / 2) - leftCenter) <= 2, `${width}px 顶栏左右应垂直居中对齐`);

      if (width < 600) {
        assert.equal(await page.locator('#searchToggle').isVisible(), true, '手机端应显示放大镜切换钮');
        assert.equal(await page.locator('#searchWrap').isVisible(), false, '手机端默认应折叠搜索框');
      } else {
        assert.equal(await page.locator('#searchToggle').isVisible(), false, '宽屏不应显示手机搜索切换钮');
        const searchBox = await page.locator('#searchWrap').boundingBox();
        assert.ok(searchBox.width >= 180, '宽屏搜索框应加宽便于输入中文');
        assert.ok(Math.abs((searchBox.y + searchBox.height / 2) - leftCenter) <= 2, '宽屏搜索框应对齐左侧两行中心');
      }

      const isSplit = width >= 1024;
      const isThreeCol = width >= 1280;
      const detailRoot = isSplit ? page.locator('#detailPane') : page.locator('#sheet');
      const detailTitleSel = isSplit ? '#detailTitle' : '#sheetTitle';
      const detailMetaSel = isSplit ? '#detailMeta' : '#sheetMeta';
      const detailRepoSel = isSplit ? '#detailRepo' : '#sheetRepo';
      const detailCloseSel = isSplit ? '#detailClose' : '#sheetClose';

      assert.equal(await page.locator('#catRail').isVisible(), isThreeCol, `${width}px 左侧分类栏显示状态`);
      assert.equal(await page.locator('#detailPane').isVisible(), isSplit, `${width}px 右侧常驻详情区显示状态`);
      if (isSplit) {
        assert.equal(await page.locator('#detailEmpty').isVisible(), true, '桌面端初次打开应显示简洁空态提示');
        assert.equal(await page.locator('#detailView').isVisible(), false);
      }

      // 「项目动态」绝不换行 + 按钮布局检查
      const feedTitleBox = await page.locator('#feedTitle').boundingBox();
      assert.ok(feedTitleBox.height <= 30, `${width}px 项目动态标题不应换行`);
      const sortBtnBox = await page.locator('#sortBtn').boundingBox();
      if (isThreeCol) {
        assert.equal(await page.locator('#categoryBtn').isVisible(), false, '三栏宽屏已有左侧分类栏，列表顶不再重复显示分类按钮');
      } else {
        const catBtnBox = await page.locator('#categoryBtn').boundingBox();
        assert.ok(Math.abs(catBtnBox.width - sortBtnBox.width) <= 1, '分类与排序按钮必须等宽');
        assert.ok(Math.abs(catBtnBox.height - sortBtnBox.height) <= 1, '分类与排序按钮必须等高');
      }

      assert.equal(await page.locator('#meta').textContent(), '共 45 项目 · 生成于 26-12-09 13:30');
      assert.equal(await cards.count(), 20);
      assert.equal(await page.locator('#kpis, .sidebar, #updatedOnly, .tgroup').count(), 0);
      assert.ok(await page.locator('.time-divider').count() >= 1, '按更新时间浏览时应显示时间分组');
      assert.equal(await cards.first().locator('.new-badge').count(), 0, '首次访问不应全部标新');
      assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'dark', '默认应为 Linear Precision Dark 深色主题');
      assert.match(await cards.first().textContent(), /^dns-tool.*1,200.*测试版.*v2-beta.1.*1 小时前/);
      assert.deepEqual(await cards.first().locator('.pc-meta .badge').allTextContents(), ['测试版', '网络检测', 'v2-beta.1']);
      assert.equal(await cards.nth(1).locator('.pc-head strong').textContent(), 'another');

      // 自定义排序面板交互
      await page.locator('#sortBtn').click();
      await page.locator('#pickerMenu').waitFor({ state: 'visible' });
      await page.locator('#pickerList .picker-option[data-value="stars"]').click();
      assert.equal(await page.locator('#sortBtn .picker-label').textContent(), 'Star 数量');
      assert.equal(await cards.first().locator('.pc-head strong').textContent(), 'another');
      await page.locator('#sortBtn').click();
      await page.locator('#pickerList .picker-option[data-value="updated"]').click();
      assert.equal(await cards.first().locator('.pc-head strong').textContent(), 'dns-tool');

      // 分类筛选交互（>=1280px 用左侧分类栏；<1280px 用自定义分类面板）
      if (isThreeCol) {
        assert.equal(await page.locator('#catRailList .cat-rail-item[data-value="network/网络检测"]').count(), 0);
        assert.equal(await page.locator('#catRailList .cat-rail-item[data-value="dev/归档工具"]').count(), 1);
        await page.locator('#catRailList .cat-rail-item[data-value="network"]').click();
      } else {
        const catBtnBox = await page.locator('#categoryBtn').boundingBox();
        await page.locator('#categoryBtn').click();
        await page.locator('#pickerMenu').waitFor({ state: 'visible' });
        const menuBox = await page.locator('#pickerMenu').boundingBox();
        if (width < 600) {
          const bodyWidth = await page.evaluate(() => document.body.clientWidth);
          assert.ok(menuBox.x <= 1 && Math.abs(menuBox.width - bodyWidth) <= 2, `手机端分类面板应底部全宽弹出 (x=${menuBox.x}, w=${menuBox.width}, bw=${bodyWidth})`);
        } else {
          assert.ok(menuBox.y >= catBtnBox.y + catBtnBox.height, `电脑端分类面板应在按钮下方弹出 (menuY=${menuBox.y}, btnBottom=${catBtnBox.y + catBtnBox.height})`);
        }
        assert.equal(await page.locator('#pickerList .picker-option[data-value="network/网络检测"]').count(), 0, '少于 3 个项目的零碎二级分类不应塞进下拉面板');
        assert.equal(await page.locator('#pickerList .picker-option[data-value="dev/归档工具"]').count(), 1);
        await page.locator('#pickerList .picker-option[data-value="network"]').click();
        assert.equal(await page.locator('#categoryBtn .picker-label').textContent(), '网络');
      }
      assert.equal(await cards.count(), 1);
      assert.equal(await cards.first().locator('.pc-head strong').textContent(), 'dns-tool');
      assert.equal(await page.locator('#resetFilters').isVisible(), true, '筛选生效时应显示清空筛选按钮');
      await page.locator('#resetFilters').click();
      if (!isThreeCol) assert.equal(await page.locator('#categoryBtn .picker-label').textContent(), '分类');
      assert.equal(await cards.count(), 20);

      assert.doesNotMatch(await cards.first().textContent(), /中文发布说明|Original beta notes/);
      const cardBounds = await Promise.all([cards.first().boundingBox(), cards.nth(1).boundingBox()]);
      assert.equal(cardBounds[0].x, cardBounds[1].x);
      assert.ok(cardBounds[0].y + cardBounds[0].height <= cardBounds[1].y);

      // 搜索测试（手机先点放大镜展开通栏搜索框）
      if (width < 600) {
        await page.locator('#searchToggle').click();
        await page.locator('#searchWrap').waitFor({ state: 'visible' });
      }
      const search = page.locator('#q');
      await search.fill('original beta notes');
      assert.equal(await cards.count(), 0, '搜索不读取 Release 正文');
      await search.fill('Rust');
      assert.equal(await cards.count(), 1, '应支持按编程语言搜索');
      assert.equal(await cards.first().locator('.pc-head strong').textContent(), 'dns-tool');
      await search.fill('dns-proxy');
      assert.equal(await cards.count(), 1, '应支持按 Topics 搜索');
      await search.fill('网络检测');
      assert.equal(await cards.count(), 1, '应支持按分类名搜索');
      await search.fill('DNS');
      assert.equal(await page.locator('#resultCount').textContent(), '找到 3 个项目');
      assert.match(await cards.last().textContent(), /^resources.*暂无 Release/);
      await cards.last().click();
      assert.equal(await page.locator(detailRepoSel).getAttribute('href'), 'https://github.com/star/resources');
      await page.locator(detailCloseSel).click();
      if (isSplit) await page.locator('#detailEmpty').waitFor({ state: 'visible' });
      else await page.locator('#sheet').waitFor({ state: 'hidden' });
      await search.fill('');
      if (width < 600) {
        await page.locator('#searchToggle').click();
        assert.equal(await page.locator('#searchWrap').isVisible(), false, '再次点击放大镜应收起搜索框');
      }
      assert.equal(await cards.count(), 20);
      assert.equal(await page.locator('#resultCount').isVisible(), false);

      await cards.first().click();
      assert.equal(await detailRoot.locator(detailTitleSel).textContent(), 'dns-tool');
      assert.match(await detailRoot.locator(detailMetaSel).textContent(), /star · ★ 1,200 · Rust · 网络检测 · 共 3 个版本/);
      if (!isSplit) {
        const bounds = await detailRoot.boundingBox();
        assert.equal(sidePanel ? bounds.x > 0 : bounds.x === 0, true);
      } else {
        assert.equal(await page.locator('#sheet').isVisible(), false, '桌面分屏不应再弹出模态弹窗');
      }
      const releases = detailRoot.locator('.sheet-rel');
      assert.equal(await releases.count(), 3);
      assert.equal(await releases.first().getAttribute('open'), '');
      assert.match(await releases.first().textContent(), /2026-12-09 12:00 UTC\+8.*中文发布说明/);
      const note = releases.first().locator('.release-note');
      assert.ok((await note.locator('.inline-code').allTextContents()).includes('dns --fast'), '行内反引号应渲染为轻代码标签');
      assert.deepEqual(
        await note.locator('strong code.inline-code').allTextContents(),
        ['dns-tool', 'old-tool'],
        '加粗包裹的行内代码应正确渲染'
      );
      assert.doesNotMatch(await note.textContent(), /\*\*/, '不应泄露裸 **');
      assert.equal(await note.locator('.conv-tag.conv-fix').textContent(), '修复', '带短哈希前缀的 fix 行应亮出修复标签');
      assert.equal(await note.locator('.conv-tag.conv-feat').textContent(), '新增', '反引号短哈希前缀的 feat 行应亮出新增标签');
      assert.equal(await detailRoot.locator('.sheet-raw pre').isVisible(), false);
      await detailRoot.getByText('查看原文', { exact: true }).click();
      assert.equal(await detailRoot.getByText('Original beta notes', { exact: true }).isVisible(), true);
      await releases.nth(1).locator('summary').click();
      await detailRoot.getByText(previous.body, { exact: true }).waitFor();
      assert.equal(await detailRoot.locator('.sheet-rel[open]').count(), 1);
      assert.equal(await releases.first().getAttribute('open'), null);
      assert.equal(await detailRoot.getByText(previous.body, { exact: true }).isVisible(), true);
      await releases.nth(2).locator('summary').click();
      assert.equal(await detailRoot.getByText('暂无发布说明', { exact: true }).isVisible(), true);
      await releases.nth(2).locator('summary').click();
      assert.equal(await detailRoot.locator('.sheet-rel[open]').count(), 0);

      // 桌面分屏验证键盘 ↓ 切换下一项与 Esc 回到空态
      if (isSplit) {
        await page.locator('#detailPane').click({ position: { x: 10, y: 10 } });
        await page.keyboard.press('ArrowDown');
        assert.equal(await page.locator('#detailTitle').textContent(), 'another', '桌面分屏按 ↓ 应切到下一个项目');
        await page.keyboard.press('Escape');
        await page.locator('#detailEmpty').waitFor({ state: 'visible' });
      } else {
        await page.keyboard.press('Escape');
        await page.locator('#sheet').waitFor({ state: 'hidden' });
      }

      // 回访时验证「上次访问后有新更新」标记出现，且点击卡片后立即消标
      await page.evaluate(() => {
        localStorage.setItem('star-board-last-visit', String(Date.parse('2026-12-09T03:30:00Z')));
      });
      await page.reload();
      await cards.first().waitFor();
      assert.equal(await cards.first().locator('.new-badge').count(), 1, '新于上次访问时间的项目应显示新标');
      assert.equal(await cards.nth(1).locator('.new-badge').count(), 0, '旧于上次访问时间的项目不应显示新标');
      await cards.first().click();
      await page.locator(detailCloseSel).click();
      if (isSplit) await page.locator('#detailEmpty').waitFor({ state: 'visible' });
      else await page.locator('#sheet').waitFor({ state: 'hidden' });
      assert.equal(await cards.first().locator('.new-badge').count(), 0, '查看详情后应清除该卡片的新标');

      await page.locator('#more').click();
      assert.equal(await cards.count(), 40);
      await page.locator('#more').click();
      assert.equal(await cards.count(), 45);
      assert.equal(await page.locator('#more').isVisible(), false);
      const last = cards.last();
      await last.scrollIntoViewIfNeeded();
      if (!isSplit) {
        const position = await page.evaluate(() => window.scrollY);
        await last.click();
        await page.locator('#sheetClose').click();
        assert.equal(await page.evaluate(() => window.scrollY), position);
        assert.equal(await last.evaluate((card) => card === document.activeElement), true);
      } else {
        await last.click();
        assert.equal(await page.locator('#detailView').isVisible(), true);
        await page.locator('#detailClose').click();
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
      assert.deepEqual(errors, []);
      await page.close();
    }
    console.log('通过：320 / 375 / 820 / 1024 / 1440px 的移动单列、两栏分屏与三栏 Linear 工作台回归');
  } finally {
    await browser.close();
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
