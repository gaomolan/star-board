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
assert.match(single.text, /<b>3m-ui<\/b>\n管理 Mihomo 的网页面板\n测试版 · /);
assert.match(single.text, /a=1&amp;b=2">pre&lt;&amp; ↗<\/a> · 12-09 13:39/);
assert.doesNotMatch(single.text, /kz\/3m-ui<\/b>|更新正文|旧简介|blockquote/);
assert.deepEqual(single.replyMarkup.inline_keyboard, [[{ text: '打开完整看板 ↗', url: board }]]);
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
  assert.equal((batch.text.match(/ · 12-09 13:39/g) || []).length, batch.projects.length);
}
console.log('Telegram 版式、Release 链接、文字转义和按项目分批验证通过');
