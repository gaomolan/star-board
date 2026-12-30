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
  zh: [
    '- 中文发布说明，支持 `dns --fast` 参数',
    '- **`dns-tool` 取代 `old-tool`**',
    '- 2bd7083 fix: 修复启动超时',
    '- `148bb6b3` feat: 新增快速重试',
    '- 0c5ac6c4 feat: 新增规则订阅管理',
    '- 02415211 fix: 修复 Linux 上启动超时',
    '- a965ca0b chore: 更新构建依赖',
    '- `5b9fedf` fix: 修复了问题',
    '- a965ca0 修复了配置加载失败',
    '- i18n(vpngate): 更新繁体中文文案',
    '- Feature(request): 新增请求超时配置',
    '- ci: 更新构建流水线',
    '- *(Android、iOS)* 支持双端同步',
    '- *本次更新由 Claude 协作完成*',
    '- ~~旧版规则已移除~~',
    ' * 单空格列表条目',
    '- [新增]拦截广告域名',
    '- [iOS] 平台专项优化',
    '- `已更改` 回收站多选逻辑统一',
    '- **修复源码模式键入 ` ``` ` 回车闪退**，支持 ```` ```markmap ```` 卡片',
    '',
    '模块变更：',
    '- luci-app-ssr-plus：版本升至 v198.9',
    '- ci：为发布标签构建并发布 NetBird 和 LuCI',
    '- netbird：更新至 0.86.1',
    '- xray-core：复用 UPX 输出',
    '',
    '```bash',
    '# 刷新 DNS 缓存',
    'dns --flush --mode "fast" -m \'cache\'',
    '```',
    '',
    '| 参数 | 说明 |',
    '| --- | --- |',
    '| --fast | 快速模式 |',
  ].join('\n'),
  body: 'Original beta notes'
};
const previous = {
  tag: 'v1', prerelease: false, published_at: '2026-11-12T03:30:00Z',
  url: 'https://example.com/releases/v1',
  zh: '历史中文说明，支持 `dns --cache` 参数',
  body: 'Historical notes in original language'
};
const releaseWithoutNotes = {
  tag: 'v0.9', prerelease: false, published_at: '2026-10-10T03:30:00Z',
  url: 'https://example.com/releases/v09'
};
const longCiTag = 'v0.7.0-nightly.20261229.52473718903.1.g58eb759543b0';
const ciNightly = {
  tag: longCiTag, prerelease: true, published_at: '2026-10-10T03:30:00Z',
  url: 'https://example.com/releases/ci-nightly',
  zh: '中文 CI 构建说明。', body: 'CI nightly build notes'
};
const ciNightlyOld = {
  tag: 'autogpt-platform-beta-v0.12.28', prerelease: true, published_at: '2026-10-09T03:30:00Z',
  url: 'https://example.com/releases/ci-nightly-old',
  zh: '历史中文 CI 说明。', body: 'Historical CI notes'
};
const staleOld = {
  tag: 'v0.1', prerelease: false, published_at: '2025-06-01T03:30:00Z',
  url: 'https://example.com/releases/v01', body: 'Ancient release notes'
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
  project('star/another', '查找 DNS 记录', [{ ...previous, published_at: '2026-12-09T03:00:00Z', zh: null }], 2300, {
    desc: 'Record inspector', lang: 'TypeScript', topics: ['cli']
  }),
  project('star/resources', '整理 DNS 学习资料', [], 50),
  ...Array.from({ length: 43 }, (_, index) => project(
    'star/archive-' + index,
    '整理归档文件',
    index === 0 ? [ciNightly, ciNightlyOld] : [staleOld],
    index + 1,
    index === 0 ? { desc: '整理归档文件' } : {}
  ))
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
      assert.equal(await page.locator('meta[name="color-scheme"]').getAttribute('content'), 'dark', '深色主题应同步 color-scheme');
      assert.equal(await page.locator('#sheet').getAttribute('closedby'), 'any', '<dialog id="sheet"> 应声明 closedby="any"');
      assert.equal(await page.locator('.skip-link').getAttribute('href'), '#feedMain', '应提供跳过导航链接');
      assert.equal(await page.locator('#feedMain').getAttribute('tabindex'), '-1', '跳过导航目标应可聚焦');
      assert.equal(await page.locator('search.search-region').count(), 1, '搜索框应位于 <search> 地标内');
      if (isSplit) {
        assert.equal(await cards.first().getAttribute('aria-haspopup'), null, '桌面分屏卡片不应声明 aria-haspopup="dialog"');
      } else {
        assert.equal(await cards.first().getAttribute('aria-haspopup'), 'dialog', '非分屏卡片应声明 aria-haspopup="dialog"');
      }
      assert.equal(await page.title(), 'Star 动态看板', '列表页标题应为默认标题');
      assert.match(await cards.first().textContent(), /^dns-tool.*1,200.*v2-beta.1.*1 小时前/);
      assert.deepEqual(await cards.first().locator('.pc-meta .badge').allTextContents(), ['网络检测', 'v2-beta.1'], '首页卡片不展示正式版/测试版，保留分类与版本号');
      assert.equal(await cards.first().locator('.badge-stable, .badge-beta').count(), 0, '首页卡片不应渲染版本类型标记');
      assert.equal(await cards.nth(1).locator('.pc-head strong').textContent(), 'another');
      assert.equal(await page.locator('.pc-owner').count(), 0, '卡片不应显示作者名');
      assert.equal(await cards.first().locator('.pc-title strong').textContent(), 'dns-tool');

      // 更新时间着色：<=30 天、31–365 天、>365 天及精确日期 title
      const recentTime = cards.first().locator('.pc-meta time');
      assert.equal(await recentTime.getAttribute('class'), 'fresh-recent');
      assert.equal(await recentTime.getAttribute('title'), '最近更新：2026-12-09');
      assert.equal(await recentTime.textContent(), '1 小时前');
      const midTime = cards.nth(2).locator('.pc-meta time');
      assert.equal(await midTime.getAttribute('class'), 'fresh-mid');
      assert.equal(await midTime.getAttribute('title'), '最近更新：2026-10-10');
      assert.match(await midTime.textContent(), /天前|个月前/);
      const staleTime = cards.nth(3).locator('.pc-meta time');
      assert.equal(await staleTime.getAttribute('class'), 'fresh-stale');
      assert.equal(await staleTime.getAttribute('title'), '最近更新：2025-06-01');
      assert.match(await staleTime.textContent(), /年前/);
      const freshVars = async () => page.evaluate(() => {
        const s = getComputedStyle(document.documentElement);
        return ['--fresh-recent', '--fresh-mid', '--fresh-stale'].map((k) => s.getPropertyValue(k).trim());
      });
      assert.deepEqual(await freshVars(), ['#aeb5c2', '#878e9b', '#7c8390'], '深色主题克制灰度时间层级变量');
      assert.equal(await recentTime.evaluate((el) => getComputedStyle(el).color), 'rgb(174, 181, 194)');
      const tokVars = () => page.evaluate(() => {
        const s = getComputedStyle(document.documentElement);
        return ['--tok-accent', '--tok-cmt'].map((k) => s.getPropertyValue(k).trim());
      });
      assert.deepEqual(await tokVars(), ['#e0825f', '#7c8390'], '深色代码块暖橙克制双色变量');
      await page.locator('#themeToggle').click();
      assert.equal(await page.locator('meta[name="color-scheme"]').getAttribute('content'), 'light', '浅色主题应同步 color-scheme');
      assert.equal(await page.locator('meta[name="theme-color"]').getAttribute('content'), '#fcfcfd', '浅色主题应同步 theme-color');
      const lightSurfaces = await page.evaluate(() => {
        const s = getComputedStyle(document.documentElement);
        return ['--bg', '--surface', '--sheet-bg', '--scrollbar-thumb'].map((k) => s.getPropertyValue(k).trim());
      });
      assert.deepEqual(lightSurfaces, ['#fcfcfd', '#f4f5f7', '#f8f9fb', '#848d9d'], '浅色主题应保持清晰纸白内容层与柔和中性导航层');
      assert.deepEqual(await freshVars(), ['#3b4252', '#575f6e', '#5c6473'], '浅色主题克制灰度时间层级变量');
      assert.equal(await recentTime.evaluate((el) => getComputedStyle(el).color), 'rgb(59, 66, 82)');
      assert.deepEqual(await tokVars(), ['#ae4724', '#5c6473'], '浅色代码块暖橙克制双色变量');
      await page.locator('#themeToggle').click();
      assert.equal(await page.locator('meta[name="color-scheme"]').getAttribute('content'), 'dark', '切回深色应同步 color-scheme');
      assert.equal(await page.locator('meta[name="theme-color"]').getAttribute('content'), '#090a0b', '切回深色应同步 theme-color');
      if (isSplit) {
        assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollbarGutter), 'auto', '桌面分屏 html 不应保留多余滚动条留白槽');
      }

      // 自定义排序面板交互（焦点隔离、方向键导航与焦点归还）
      await page.locator('#sortBtn').click();
      await page.locator('#pickerMenu').waitFor({ state: 'visible' });
      assert.equal(await page.evaluate(() => document.getElementById('feed').inert), true, '打开弹层时 #feed 应为 inert');
      assert.equal(await page.evaluate(() => document.activeElement?.dataset?.value), 'updated', '打开弹层应聚焦当前选中项');
      await page.keyboard.press('ArrowDown');
      assert.equal(await page.evaluate(() => document.activeElement?.dataset?.value), 'stars', 'ArrowDown 应移动焦点到下一项');
      await page.keyboard.press('ArrowUp');
      assert.equal(await page.evaluate(() => document.activeElement?.dataset?.value), 'updated', 'ArrowUp 应返回上一项');
      await page.locator('#pickerList .picker-option[data-value="stars"]').click();
      assert.equal(await page.evaluate(() => document.getElementById('feed').inert), false, '关闭弹层应解除 #feed inert');
      assert.equal(await page.evaluate(() => document.activeElement?.id), 'sortBtn', '关闭弹层应归还焦点至触发按钮');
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
      const searchBeforeFocus = await page.locator('#searchWrap').boundingBox();
      await search.focus();
      const searchAfterFocus = await page.locator('#searchWrap').boundingBox();
      assert.ok(Math.abs(searchBeforeFocus.width - searchAfterFocus.width) <= 0.5, '搜索框聚焦不应产生布局偏移');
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
      assert.equal(await page.title(), 'Star 动态看板', '关闭详情应恢复页面标题');
      await search.fill('');
      if (width < 600) {
        await page.locator('#searchToggle').click();
        assert.equal(await page.locator('#searchWrap').isVisible(), false, '再次点击放大镜应收起搜索框');
      }
      assert.equal(await cards.count(), 20);
      assert.equal(await page.locator('#resultCount').isVisible(), false);

      await cards.first().click();
      assert.equal(await detailRoot.locator(detailTitleSel).textContent(), 'dns-tool');
      assert.equal(await page.title(), 'dns-tool · Star 动态看板', '打开项目详情应更新页面标题');
      assert.equal(await detailRoot.locator(detailMetaSel).textContent(), '★ 1,200 · Rust · 网络检测 · 共 3 个版本', '详情 meta 不显示作者名');
      if (!isSplit) {
        const bounds = await detailRoot.boundingBox();
        assert.equal(sidePanel ? bounds.x > 0 : bounds.x === 0, true);
      } else {
        assert.equal(await page.locator('#sheet').isVisible(), false, '桌面分屏不应再弹出模态弹窗');
      }

      // 详情头「原描述」对照按钮：默认收起，悬停可读原文，展开/收起与切换项目重置
      const descSel = isSplit ? '#detailDesc' : '#sheetDesc';
      const descRawSel = isSplit ? '#detailDescRaw' : '#sheetDescRaw';
      const descToggleSel = isSplit ? '#detailDescToggle' : '#sheetDescToggle';
      assert.equal(await page.locator(descSel).getAttribute('title'), 'Smart DNS router');
      assert.equal(await page.locator(descToggleSel).isVisible(), true);
      assert.equal(await page.locator(descToggleSel).textContent(), '原描述');
      assert.equal(await page.locator(descRawSel).isVisible(), false);
      await page.locator(descToggleSel).click();
      assert.equal(await page.locator(descRawSel).isVisible(), true);
      assert.equal(await page.locator(descRawSel).textContent(), 'Smart DNS router');
      assert.equal(await page.locator(descRawSel).getAttribute('lang'), 'en', '英文原描述应标注 lang="en"');
      assert.equal(await page.locator(descToggleSel).textContent(), '收起原描述');
      assert.equal(await page.locator(descToggleSel).getAttribute('aria-expanded'), 'true');
      await page.locator(descToggleSel).click();
      assert.equal(await page.locator(descRawSel).isVisible(), false);
      assert.equal(await page.locator(descToggleSel).textContent(), '原描述');
      assert.equal(await page.locator(descToggleSel).getAttribute('aria-expanded'), 'false');

      const releases = detailRoot.locator('.sheet-rel');
      assert.equal(await releases.count(), 3);
      assert.equal(await releases.first().getAttribute('open'), '');
      assert.match(await releases.first().textContent(), /v2-beta\.1.*测试版.*2026-12-09 12:00.*中文发布说明/);
      const note = releases.first().locator('.release-note');
      assert.ok((await note.locator('.inline-code').allTextContents()).includes('dns --fast'), '行内反引号应渲染为轻代码标签');
      assert.deepEqual(
        await note.locator('strong code.inline-code').allTextContents(),
        ['dns-tool', 'old-tool', '```'],
        '加粗包裹的行内代码应正确渲染'
      );
      assert.doesNotMatch(await note.textContent(), /\*\*/, '不应泄露裸 **');
      assert.equal(await note.locator('.conv-tag.conv-fix').first().textContent(), '修复', '带短哈希前缀的 fix 行应亮出修复标签');
      assert.equal(await note.locator('.conv-tag.conv-feat').first().textContent(), '新增', '反引号短哈希前缀的 feat 行应亮出新增标签');

      // mihomo 风格多行 commit hash 等宽对齐、标签间距与行内排版
      const hashEls = note.locator('.commit-hash');
      assert.equal(await hashEls.count(), 7, '行首裸哈希与反引号短哈希均应统一渲染为 .commit-hash');
      const hashStyle = await hashEls.first().evaluate((el) => {
        const s = getComputedStyle(el);
        return { fontFamily: s.fontFamily, numeric: s.fontVariantNumeric };
      });
      assert.match(hashStyle.fontFamily, /monospace|ui-monospace|Consolas|Menlo/i, '.commit-hash 应使用等宽字体');
      assert.match(hashStyle.numeric, /tabular-nums/, '.commit-hash 应启用等宽数字');
      const aligned = await note.evaluate((el) => {
        const hashes = new Set(['0c5ac6c4', '02415211', 'a965ca0b']);
        return [...el.querySelectorAll('.conv-tag')]
          .filter((tag) => tag.previousElementSibling?.classList.contains('commit-hash') &&
            hashes.has(tag.previousElementSibling.textContent))
          .map((tag) => ({
            left: tag.getBoundingClientRect().left,
            width: tag.getBoundingClientRect().width,
            after: tag.nextSibling?.textContent || '',
          }));
      });
      assert.equal(aligned.length, 3, '三条等长哈希行应渲染出对齐的 .conv-tag');
      const lefts = aligned.map((item) => item.left);
      assert.ok(Math.max(...lefts) - Math.min(...lefts) <= 0.5, `各行 .conv-tag 左边缘像素差应 <= 0.5px (${lefts})`);
      const tagWidths = await note.evaluate((el) =>
        [...el.querySelectorAll('.conv-tag')].map((tag) => tag.getBoundingClientRect().width));
      assert.ok(Math.max(...tagWidths) - Math.min(...tagWidths) <= 0.5, '所有 2 字中文 .conv-tag 列宽应严格一致');
      assert.match(aligned[1].after, /^ Linux 上启动超时/, 'fix: 修复 Linux 上... 应渲染为单空格 + Linux，不得出现双空格');
      assert.doesNotMatch(aligned[1].after, /^  +/, '.conv-tag 后不得残留双空格');
      const afterFixed = await note.evaluate((el) => {
        const hash = [...el.querySelectorAll('.commit-hash')].find((h) => h.textContent === '5b9fedf');
        const tag = hash?.nextElementSibling;
        return (tag?.nextSibling?.textContent || '').split('\n')[0];
      });
      assert.equal(afterFixed, ' 问题', 'fix: 修复了问题 不应残留孤立「了」');
      const bracketTag = await note.evaluate((el) => {
        const tag = [...el.querySelectorAll('.conv-tag')]
          .find((t) => t.nextSibling?.textContent?.includes('拦截广告域名'));
        return tag ? tag.textContent + '|' + tag.nextSibling.textContent.split('\n')[0] : '';
      });
      assert.equal(bracketTag, '新增| 拦截广告域名', '[新增]紧贴正文应渲染标签并恒保留单空格');
      assert.equal(await note.locator('.conv-tag').count(), 11, '[iOS] 平台标签与模块名列表中的 ci 不应误判为变更类型标签');
      assert.deepEqual(
        await note.locator('.conv-tag').allTextContents(),
        ['修复', '新增', '新增', '修复', '维护', '修复', '语言', '新增', 'CI', '新增', '变更'],
        'scope、译名、中括号与反引号状态标签应统一映射为 2 字中文或 CI'
      );
      const codeTexts = await note.locator('.inline-code').allTextContents();
      assert.ok(codeTexts.includes('```'), '` ``` ` 应渲染为包含三个反引号的单枚行内代码');
      assert.ok(codeTexts.includes('```markmap'), '多反引号代码跨度应正确渲染');
      assert.ok(codeTexts.every((t) => t.trim().length > 0), '不应产生空白行内代码框');
      assert.match(await note.textContent(), /• ci：为发布标签构建并发布 NetBird 和 LuCI/, '模块名列表中的 ci：应保持原样而非转成孤立徽章');
      assert.equal(await releases.first().locator('summary .badge-beta').textContent(), '测试版', '详情页应保留版本类型标记');
      assert.equal(await releases.first().locator('summary time').textContent(), '2026-12-09 12:00', '详情时间戳应省略 UTC+8 并置于版本摘要栏内');
      const summarySizes = await releases.first().locator('summary').evaluate((el) => ({
        ver: getComputedStyle(el.querySelector('.version-mono')).fontSize,
        time: getComputedStyle(el.querySelector('time')).fontSize,
      }));
      assert.equal(summarySizes.time, summarySizes.ver, '详情时间戳字号应与版本号字号一致');
      assert.equal(await releases.first().locator('.release-meta-bar time').count(), 0, '展开内容区不应重复显示第二个时间戳');
      assert.deepEqual(
        await note.locator('em').allTextContents(),
        ['(Android、iOS)', '本次更新由 Claude 协作完成'],
        '*斜体* 应渲染为 <em>'
      );
      assert.deepEqual(await note.locator('del').allTextContents(), ['旧版规则已移除'], '~~删除线~~ 应渲染为 <del>');
      assert.match(await note.textContent(), /• 单空格列表条目/, '单空格列表 " * 条目" 应渲染为 • 前缀');
      const codeBlock = note.locator('pre.code-block');
      assert.equal(await codeBlock.getAttribute('tabindex'), '0', '可横向滚动代码块应可聚焦');
      assert.equal(await codeBlock.getAttribute('role'), 'region');
      assert.equal(await codeBlock.getAttribute('aria-label'), '代码块');
      assert.match(await codeBlock.locator('.tok-cmt').first().textContent(), /# 刷新 DNS 缓存/, '注释应命中 .tok-cmt');
      const accentTokens = await codeBlock.locator('.tok-accent').allTextContents();
      assert.ok(accentTokens.some((s) => s.includes('--flush')), '命令行参数应命中 .tok-accent');
      assert.ok(accentTokens.some((s) => s.includes('"fast"')), '字符串字面量应命中 .tok-accent');
      assert.equal(await codeBlock.locator('.tok-kw, .tok-num, .tok-str, .tok-flag').count(), 0, '不应残留旧多色 token 类名');
      const tableHeaders = note.locator('.note-table th');
      assert.ok((await tableHeaders.count()) >= 2, 'Markdown 表格应渲染表头');
      for (let i = 0; i < await tableHeaders.count(); i++) {
        assert.equal(await tableHeaders.nth(i).getAttribute('scope'), 'col', 'Markdown 表格表头应声明 scope="col"');
      }

      // Release 顶部就地「译文 / 原文」切换（首条与异步加载历史版本）
      const langSwitch = releases.first().locator('.release-meta-bar .note-lang-switch');
      assert.equal(await langSwitch.count(), 1);
      assert.equal(await detailRoot.locator('.sheet-raw').count(), 0, '不再使用底部 details 查看原文');
      assert.deepEqual(await langSwitch.locator('button').allTextContents(), ['译文', '原文']);
      assert.equal(await langSwitch.locator('button[data-lang="zh"]').getAttribute('aria-pressed'), 'true');
      assert.equal(await langSwitch.locator('button[data-lang="raw"]').getAttribute('aria-pressed'), 'false');
      const langBtnBox = await langSwitch.locator('button[data-lang="zh"]').boundingBox();
      assert.ok(langBtnBox.height >= 24, `译文/原文按钮高度应 >= 24px (${langBtnBox.height})`);
      assert.ok(langBtnBox.width >= 44, `译文/原文按钮宽度应 >= 44px (${langBtnBox.width})`);
      assert.equal(await releases.first().locator('.release-raw').isVisible(), false);
      await langSwitch.locator('button[data-lang="raw"]').click();
      assert.equal(await note.isVisible(), false);
      assert.equal(await releases.first().locator('.release-raw').isVisible(), true);
      assert.equal(await releases.first().locator('.release-raw').textContent(), latest.body);
      assert.equal(await releases.first().locator('.release-raw').getAttribute('lang'), 'en', '英文原文应标注 lang="en"');
      assert.equal(await langSwitch.locator('button[data-lang="raw"]').getAttribute('aria-pressed'), 'true');
      await langSwitch.locator('button[data-lang="zh"]').click();
      assert.equal(await note.isVisible(), true);
      assert.equal(await releases.first().locator('.release-raw').isVisible(), false);

      await langSwitch.locator('button[data-lang="raw"]').click();
      await releases.nth(1).locator('summary').click();
      await releases.nth(1).locator('.note-lang-switch').waitFor();
      assert.equal(await langSwitch.locator('button[data-lang="raw"]').getAttribute('aria-pressed'), 'true', '切换只影响当前 Release');
      assert.equal(await note.getAttribute('hidden'), '');
      assert.equal(await detailRoot.locator('.sheet-rel[open]').count(), 1);
      assert.equal(await releases.first().getAttribute('open'), null);
      const histSwitch = releases.nth(1).locator('.release-meta-bar .note-lang-switch');
      assert.equal(await histSwitch.count(), 1, '异步加载历史 Release 也应支持顶部就地切换');
      assert.equal(await histSwitch.locator('button[data-lang="zh"]').getAttribute('aria-pressed'), 'true');
      assert.match(await releases.nth(1).locator('.release-note').textContent(), /历史中文说明/);
      await histSwitch.locator('button[data-lang="raw"]').click();
      assert.equal(await releases.nth(1).locator('.release-note').isVisible(), false);
      assert.equal(await releases.nth(1).locator('.release-raw').isVisible(), true);
      assert.equal(await releases.nth(1).locator('.release-raw').textContent(), previous.body);
      await releases.nth(2).locator('summary').click();
      assert.equal(await releases.nth(2).locator('.note-lang-switch').count(), 0, '仅原文 Release 不显示切换控件');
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

      // 详情头原描述按钮的隐藏条件与切换项目重置
      const closeDetail = async () => {
        await page.locator(detailCloseSel).click();
        if (isSplit) await page.locator('#detailEmpty').waitFor({ state: 'visible' });
        else await page.locator('#sheet').waitFor({ state: 'hidden' });
        assert.equal(await page.title(), 'Star 动态看板', '关闭详情应恢复页面标题');
      };
      await cards.nth(2).click();
      assert.equal(await page.locator(descToggleSel).isVisible(), false, '简介与原描述一致时不应显示切换按钮');
      assert.equal(await page.locator(descSel).getAttribute('title'), '');
      const ciCardTag = cards.nth(2).locator('.pc-meta .version-mono');
      assert.equal(await ciCardTag.textContent(), 'v0.7.0-nightly.20261229', '卡片超长 CI 版本号应显示精简版');
      assert.equal(await ciCardTag.getAttribute('title'), longCiTag, '卡片 title 应保留完整原始 tag');
      assert.equal(await ciCardTag.evaluate((el) => getComputedStyle(el).display), 'block', '版本号标签作为 flex 子项应块化为 block 而非 flex，保证省略号生效');
      const ciSummaryTag = detailRoot.locator('.sheet-rel > summary .version-mono').first();
      assert.equal(await ciSummaryTag.textContent(), 'v0.7.0-nightly.20261229', '详情超长 CI 版本号应显示精简版');
      assert.equal(await ciSummaryTag.getAttribute('title'), longCiTag, '详情 title 应保留完整原始 tag');
      const ciHistory = detailRoot.locator('.sheet-rel').nth(1);
      assert.equal(await ciHistory.getAttribute('data-version'), 'autogpt-platform-beta-v0.12.28', '历史版本应保留原始 data-version');
      const prefixedTag = ciHistory.locator('summary .version-mono');
      assert.equal(await prefixedTag.textContent(), 'beta-v0.12.28', '带冗余前缀的超长标签应剥离前缀保留真实版本号');
      assert.equal(await prefixedTag.getAttribute('title'), 'autogpt-platform-beta-v0.12.28', '精简前缀标签的 title 应保留原始完整 tag');
      await ciHistory.locator('summary').click();
      await ciHistory.locator('.note-lang-switch').waitFor();
      assert.match(await ciHistory.locator('.release-note').textContent(), /历史中文 CI 说明/, '点击历史版本应按原始 data-version 正常加载');
      await closeDetail();
      await cards.nth(3).click();
      await page.locator(descToggleSel).click();
      assert.equal(await page.locator(descRawSel).isVisible(), true);
      await closeDetail();
      await cards.first().click();
      assert.equal(await page.locator(descRawSel).isVisible(), false, '切换项目后原描述应重置为收起');
      assert.equal(await page.locator(descToggleSel).textContent(), '原描述');
      await closeDetail();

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
      assert.equal(await cards.first().evaluate((el) => getComputedStyle(el).contentVisibility), 'visible', '首屏卡片不应启用 content-visibility: auto');
      assert.equal(await cards.nth(11).evaluate((el) => getComputedStyle(el).contentVisibility), 'auto', '首屏之后的卡片应启用 content-visibility: auto');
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
      if (!isSplit && width === 375) {
        await page.evaluate(() => window.scrollTo(0, 600));
        await page.locator('#toTop').waitFor({ state: 'visible' });
        await page.locator('#toTop').click();
        assert.equal(await page.evaluate(() => document.activeElement?.id), 'feedMain', '回到顶部后应把焦点移回列表主区域');
        await page.waitForFunction(() => window.scrollY === 0);
        assert.equal(await page.locator('#topbar').evaluate((el) => el.classList.contains('is-scrolled')), false, '回到顶部后顶栏应取消滚动态');
        await cards.first().click();
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.locator('#detailView').waitFor({ state: 'visible' });
        await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 0)));
        assert.equal(await page.title(), 'dns-tool · Star 动态看板', '从移动抽屉切换到桌面分屏应保持当前项目标题');
        assert.equal(await page.locator('#detailTitle').textContent(), 'dns-tool');
        await page.locator('#detailClose').click();
        assert.equal(await page.title(), 'Star 动态看板');
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
      assert.deepEqual(errors, []);
      await page.close();
    }
    // 跨标签页主题同步（storage 事件）
    const context = await browser.newContext({ viewport: { width: 375, height: 812 } });
    try {
      const first = await context.newPage();
      const second = await context.newPage();
      const url = pathToFileURL(join(dir, 'index.html')).href;
      await first.goto(url);
      await second.goto(url);
      assert.equal(await first.evaluate(() => document.documentElement.dataset.theme), 'dark');
      await second.locator('#themeToggle').click();
      await first.waitForFunction(() => document.documentElement.dataset.theme === 'light');
      assert.equal(await first.locator('meta[name="color-scheme"]').getAttribute('content'), 'light', '跨标签页主题同步应更新 color-scheme');
      assert.equal(await first.locator('#themeToggle').getAttribute('aria-label'), '切换到深色模式');
    } finally {
      await context.close();
    }

    console.log('通过：320 / 375 / 820 / 1024 / 1440px 的移动单列、两栏分屏与三栏 Linear 工作台回归');
  } finally {
    await browser.close();
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
