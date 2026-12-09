import assert from 'node:assert/strict';
import { buildTelegramDigest } from './build.mjs';

const board = 'https://gaomolan.github.io/star-board/';
const project = {
  full: 'kz/3m-ui',
  desc: '忽略这段旧简介',
  summary: '管理 Mihomo 的网页面板',
  zh: '不应出现在消息里的更新正文',
  latest: {
    tag: 'pre<&',
    prerelease: true,
    url: 'https://github.com/kz/3m-ui/releases/tag/pre?a=1&b=2',
    published_at: '2026-12-09T05:39:00Z'
  }
};
const [single] = buildTelegramDigest([project], {}, board);
assert.match(single.text, /<h3>3m-ui<\/h3><p>管理 Mihomo 的网页面板<br\/><b>测试版<\/b> · 13:39 · /);
assert.match(single.text, /1 个项目 · 12-09/);
assert.match(single.text, /a=1&amp;b=2">pre&lt;&amp;<\/a>/);
assert.doesNotMatch(single.text, /kz\/3m-ui<\/h3>|更新正文|旧简介|blockquote/);
assert.ok(single.text.includes('<tg-button type="url" url="' + board + '">打开完整看板</tg-button>'));
const [fallback] = buildTelegramDigest([project], {}, board, { rich: false });
assert.match(fallback.text, /<b>3m-ui<\/b>\n管理 Mihomo 的网页面板\n<b>测试版<\/b> · 13:39 · /);
assert.deepEqual(fallback.replyMarkup.inline_keyboard, [[{ text: '打开完整看板', url: board }]]);
const [mixed] = buildTelegramDigest([project, {
  ...project,
  latest: { ...project.latest, published_at: '2026-12-09T17:00:00Z' }
}], {}, board);
assert.match(mixed.text, / · 12-09 13:39 · /);
assert.match(mixed.text, / · 12-10 01:00 · /);
assert.deepEqual(buildTelegramDigest([], {}, board), []);

const projects = Array.from({ length: 80 }, (_, index) => ({
  ...project,
  full: 'owner/project-' + index,
  summary: '中文项目用途'.repeat(12),
  latest: { ...project.latest, prerelease: false }
}));
const batches = buildTelegramDigest(projects, {}, board);
assert.ok(batches.length > 1);
assert.deepEqual(batches.flatMap((batch) => batch.projects), projects);
for (const batch of batches) {
  assert.ok(batch.text.length <= 4000);
  assert.equal((batch.text.match(/ · 13:39 · /g) || []).length, batch.projects.length);
}
console.log('Telegram 版式、Release 链接、文字转义和按项目分批验证通过');
