import assert from 'node:assert/strict';
import { buildTelegramDigest } from './build.mjs';
import { isQuietHours, renderRichReleaseBody } from './lib/telegram.mjs';

const board = 'https://gaomolan.github.io/star-board/';
const betaProject = {
  full: 'kazeyukiro/3m-ui',
  desc: '忽略这段旧简介',
  summary: '用于管理 Mihomo 用户、订阅和节点的自托管网页面板。',
  zh: '0.4.26\n2026-12-13\n### 新功能\n- feat: 支持 `acme.sh 3.1.8` 自动续签证书\n- fix: 修复配置保存卡顿',
  latest: {
    tag: 'pre<&',
    prerelease: true,
    url: 'https://github.com/kazeyukiro/3m-ui/releases/tag/pre?a=1&b=2',
    published_at: '2026-12-09T05:39:00Z',
  },
};
const newerStable = {
  full: 'z-mio/ParseHub',
  desc: 'ParseHub',
  summary: '用统一接口异步解析多个社交平台的内容链接。',
  zh: '- feat: 支持 X 文章链接',
  latest: {
    tag: 'v2.4.11',
    prerelease: false,
    url: 'https://github.com/z-mio/ParseHub/releases/tag/v2.4.11',
    published_at: '2026-12-09T08:41:00Z',
  },
};

// 1. 档位 2 + 折叠框零重复标题（查看更新说明 · N 条变更）、无多余分隔线与内嵌双按钮
const [single] = buildTelegramDigest([betaProject], {}, board);
assert.match(single.text, /<p>⭐ <b>Star 更新<\/b> · 1 个项目 · 12-09<\/p>/);
assert.doesNotMatch(single.text, /<hr\/>/, '不应包含占空间的横线分隔符');
assert.match(single.text, /<h3>3m-ui · 面板<\/h3><p>🟠 <b>测试版<\/b> · 13:39 · <code>pre&lt;&amp;<\/code><\/p>/);
assert.match(single.text, /<details><summary>查看更新说明 · 2 条变更<\/summary>/);
assert.doesNotMatch(single.text, /<p>0\.4\.26<\/p>|<p>2026-12-13<\/p>/, '展开正文开头应剔除重复的版本号与日期行');
assert.match(single.text, /<ul><li><b>\[新增\]<\/b> 支持 <code>acme\.sh 3\.1\.8<\/code> 自动续签证书<\/li><li><b>\[修复\]<\/b> 配置保存卡顿<\/li><\/ul>/);
assert.match(single.text, /<tg-button-row><tg-button type="url" url="https:\/\/gaomolan\.github\.io\/star-board\/\?project=kazeyukiro%2F3m-ui">在看板查看<\/tg-button><tg-button type="url" url="https:\/\/github\.com\/kazeyukiro\/3m-ui\/releases\/tag\/pre\?a=1&amp;b=2">GitHub Release<\/tg-button><\/tg-button-row><\/details>/);
assert.ok(single.text.includes(`<tg-button type="url" url="${board}">打开完整看板</tg-button>`));

// 1b. 无内嵌按钮降级富消息（折叠块内改用双文字链接）
const [richLinkFallback] = buildTelegramDigest([betaProject], {}, board, { rich: true, nestedButtons: false });
assert.match(richLinkFallback.text, /<p><a href="https:\/\/gaomolan\.github\.io\/star-board\/\?project=kazeyukiro%2F3m-ui">在看板查看<\/a> · <a href="https:\/\/github\.com\/kazeyukiro\/3m-ui\/releases\/tag\/pre\?a=1&amp;b=2">GitHub Release<\/a><\/p><\/details>/);

// 1c. 标准 sendMessage 兜底格式
const [fallback] = buildTelegramDigest([betaProject], {}, board, { rich: false });
assert.match(fallback.text, /<b>3m-ui<\/b> · 面板\n🟠 <b>测试版<\/b> · 13:39 · /);
assert.match(fallback.text, /\?project=kazeyukiro%2F3m-ui">看板详情<\/a>/);
assert.deepEqual(fallback.replyMarkup.inline_keyboard, [[{ text: '打开完整看板', url: board }]]);

// 2. 纯时间倒序 + 头部正式/测试统计
const [ordered] = buildTelegramDigest([betaProject, newerStable], {}, board);
assert.match(ordered.text, /2 个项目（1 正式 · 1 测试） · 12-09/);
assert.ok(ordered.text.indexOf('ParseHub') < ordered.text.indexOf('3m-ui'), '最新发布的项目应排在前面');
assert.match(ordered.text, /🟢 <b>正式版<\/b> · 16:41 · <code>v2\.4\.11<\/code>/);

// 3. Rich Body 块级元素渲染（引用块 + 代码块 + 有序列表）
const richBlockHtml = renderRichReleaseBody('> 重要提示\n\n1. 安装依赖\n\n```sh\nnpm test\n```');
assert.match(richBlockHtml, /<blockquote>重要提示<\/blockquote>/);
assert.match(richBlockHtml, /<ol><li>安装依赖<\/li><\/ol>/);
assert.match(richBlockHtml, /<pre><code>npm test<\/code><\/pre>/);

// 4. 夜间静音时间判断（UTC+8 23:00-08:00 为静音时段）
assert.equal(isQuietHours(new Date('2026-12-13T15:30:00Z')), true);  // 23:30 UTC+8
assert.equal(isQuietHours(new Date('2026-12-13T23:30:00Z')), true);  // 07:30 UTC+8
assert.equal(isQuietHours(new Date('2026-12-13T00:05:00Z')), false); // 08:05 UTC+8
assert.equal(isQuietHours(new Date('2026-12-13T14:59:00Z')), false); // 22:59 UTC+8

// 5. 跨天时间展示 & 空输入
const [mixed] = buildTelegramDigest([betaProject, {
  ...betaProject,
  latest: { ...betaProject.latest, published_at: '2026-12-09T17:00:00Z' },
}], {}, board);
assert.match(mixed.text, / · 12-09 13:39 · /);
assert.match(mixed.text, / · 12-10 01:00 · /);
assert.deepEqual(buildTelegramDigest([], {}, board), []);

// 6. 大批量自动按项目分批（富消息单批 <= 28000，标准消息单批 <= 4000）
const projects = Array.from({ length: 80 }, (_, index) => ({
  ...betaProject,
  full: `owner/project-${index}`,
  zh: '• 优化核心渲染性能并修复内存泄漏问题。',
  latest: { ...betaProject.latest, prerelease: false },
}));
const richBatches = buildTelegramDigest(projects, {}, board, { rich: true });
assert.equal(richBatches.flatMap((b) => b.projects).length, projects.length);
for (const b of richBatches) assert.ok(b.text.length <= 28000);

const legacyBatches = buildTelegramDigest(projects, {}, board, { rich: false });
assert.ok(legacyBatches.length > 1);
assert.equal(legacyBatches.flatMap((b) => b.projects).length, projects.length);
for (const b of legacyBatches) assert.ok(b.text.length <= 4000);

console.log('Telegram 档位 2+（富消息折叠详情、内嵌双按钮、双层降级、夜间静音、分批）验证通过');
