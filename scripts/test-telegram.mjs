import assert from 'node:assert/strict';
import { buildTelegramDigest } from './build.mjs';
import { isQuietHours } from './lib/telegram.mjs';

const board = 'https://gaomolan.github.io/star-board/';
const betaProject = {
  full: 'kazeyukiro/3m-ui',
  desc: '忽略这段旧简介',
  summary: '用于管理 Mihomo 用户、订阅和节点的自托管网页面板。',
  zh: '不应出现在推送里的冗长更新正文',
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
  zh: '不应出现在推送里的正文',
  latest: {
    tag: 'v2.4.11',
    prerelease: false,
    url: 'https://github.com/z-mio/ParseHub/releases/tag/v2.4.11',
    published_at: '2026-12-09T08:41:00Z',
  },
};

// 1. 极简通知富消息（无更新正文、无横线；折叠框「详情」展开即「在看板查看」「GitHub Release」双按钮）
const [single] = buildTelegramDigest([betaProject], {}, board);
assert.match(single.text, /<p>⭐ <b>Star 更新<\/b> · 1 个项目 · 12-09<\/p>/);
assert.match(single.text, /<h3>3m-ui · 面板<\/h3><p>用于管理 Mihomo 用户、订阅和节点的自托管网页面板。<br\/>🟠 <b>测试版<\/b> · 13:39 · <code>pre&lt;&amp;<\/code><\/p>/);
assert.match(single.text, /<details><summary>详情<\/summary><tg-button-row><tg-button type="url" url="https:\/\/gaomolan\.github\.io\/star-board\/\?project=kazeyukiro%2F3m-ui">在看板查看<\/tg-button><tg-button type="url" url="https:\/\/github\.com\/kazeyukiro\/3m-ui\/releases\/tag\/pre\?a=1&amp;b=2">GitHub Release<\/tg-button><\/tg-button-row><\/details>/);
assert.doesNotMatch(single.text, /<hr\/>|冗长更新正文/, '不应包含横线或冗长更新正文');
assert.ok(single.text.includes(`<tg-button type="url" url="${board}">打开完整看板</tg-button>`));

// 1b. 标准 sendMessage 兜底格式
const [fallback] = buildTelegramDigest([betaProject], {}, board, { rich: false });
assert.match(fallback.text, /<b>3m-ui<\/b> · 面板\n用于管理 Mihomo 用户、订阅和节点的自托管网页面板。\n🟠 <b>测试版<\/b> · 13:39 · /);
assert.match(fallback.text, /\?project=kazeyukiro%2F3m-ui">在看板查看<\/a>/);
assert.deepEqual(fallback.replyMarkup.inline_keyboard, [[{ text: '打开完整看板', url: board }]]);

// 2. 按发布时间倒序 + 头部正式/测试统计
const [ordered] = buildTelegramDigest([betaProject, newerStable], {}, board);
assert.match(ordered.text, /2 个项目（1 正式 · 1 测试） · 12-09/);
assert.ok(ordered.text.indexOf('ParseHub') < ordered.text.indexOf('3m-ui'), '最新发布的项目应排在前面');
assert.match(ordered.text, /🟢 <b>正式版<\/b> · 16:41/);

// 3. 夜间静音时间判断（UTC+8 23:00-08:00 为静音时段）
assert.equal(isQuietHours(new Date('2026-12-13T15:30:00Z')), true);
assert.equal(isQuietHours(new Date('2026-12-13T23:30:00Z')), true);
assert.equal(isQuietHours(new Date('2026-12-13T00:05:00Z')), false);
assert.equal(isQuietHours(new Date('2026-12-13T14:59:00Z')), false);

// 4. 跨天时间展示 & 空输入
const [mixed] = buildTelegramDigest([betaProject, {
  ...betaProject,
  latest: { ...betaProject.latest, published_at: '2026-12-09T17:00:00Z' },
}], {}, board);
assert.match(mixed.text, / · 12-09 13:39 · /);
assert.match(mixed.text, / · 12-10 01:00 · /);
assert.deepEqual(buildTelegramDigest([], {}, board), []);

// 5. 大批量自动按项目分批
const projects = Array.from({ length: 80 }, (_, index) => ({
  ...betaProject,
  full: `owner/project-${index}`,
  summary: '中文项目用途'.repeat(12),
  latest: { ...betaProject.latest, prerelease: false },
}));
const legacyBatches = buildTelegramDigest(projects, {}, board, { rich: false });
assert.ok(legacyBatches.length > 1);
assert.equal(legacyBatches.flatMap((b) => b.projects).length, projects.length);
for (const b of legacyBatches) assert.ok(b.text.length <= 4000);

console.log('Telegram 极简通知版（倒序、分类、色点、看板详情深链、夜间静音、分批）验证通过');
