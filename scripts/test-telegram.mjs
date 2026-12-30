import assert from 'node:assert/strict';
import { buildTelegramDigest } from './build.mjs';
import { compactTelegramSummary, isQuietHours, sendDigest } from './lib/telegram.mjs';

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
const longTagAndSummaryProject = {
  full: 'Significant-Gravitas/AutoGPT',
  desc: 'AutoGPT',
  summary: 'phonebox 将旧安卓手机变为 Windows、Linux 和 macOS 的桌面控制面板与触控台，提供 160 多个小组件和 35 个模板，涵盖 PC 状态、AI 编码配额与会话、媒体、智能家居与自动化。',
  latest: {
    tag: 'autogpt-platform-beta-v0.12.28',
    prerelease: true,
    url: 'https://github.com/Significant-Gravitas/AutoGPT/releases/tag/autogpt-platform-beta-v0.12.28',
    published_at: '2026-12-09T07:00:00Z',
  },
};

// 1. 极简降噪富消息（去大色点保留纯文字、无更新正文与横线；折叠框「详情」展开双按钮）
const [single] = buildTelegramDigest([betaProject], {}, board);
assert.match(single.text, /<p>⭐ <b>Star 更新<\/b> · 1 个项目 · 12-09<\/p>/);
assert.match(single.text, /<h3>3m-ui · 面板<\/h3><p>用于管理 Mihomo 用户、订阅和节点的自托管网页面板。<br\/><b>测试版<\/b> · 13:39 · <code>pre&lt;&amp;<\/code><\/p>/);
assert.doesNotMatch(single.text, /🟢|🟠|📝/, '不应再输出实心色点或图标前缀');
assert.match(single.text, /<details><summary>详情<\/summary><tg-button-row><tg-button type="url" url="https:\/\/gaomolan\.github\.io\/star-board\/\?project=kazeyukiro%2F3m-ui">在看板查看<\/tg-button><tg-button type="url" url="https:\/\/github\.com\/kazeyukiro\/3m-ui\/releases\/tag\/pre\?a=1&amp;b=2">GitHub Release<\/tg-button><\/tg-button-row><\/details>/);
assert.doesNotMatch(single.text, /<hr\/>|冗长更新正文/, '不应包含横线或冗长更新正文');
assert.ok(single.text.includes(`<tg-button type="url" url="${board}">打开完整看板</tg-button>`));

// 1b. 标准 sendMessage 兜底格式
const [fallback] = buildTelegramDigest([betaProject], {}, board, { rich: false });
assert.match(fallback.text, /<b>3m-ui<\/b> · 面板\n用于管理 Mihomo 用户、订阅和节点的自托管网页面板。\n<b>测试版<\/b> · 13:39 · /);
assert.match(fallback.text, /\?project=kazeyukiro%2F3m-ui">在看板查看<\/a>/);
assert.deepEqual(fallback.replyMarkup.inline_keyboard, [[{ text: '打开完整看板', url: board }]]);

// 1c. 超长版本号精简与超长简介分句收口
const [compact] = buildTelegramDigest([longTagAndSummaryProject], {}, board);
assert.match(compact.text, /<code>beta-v0\.12\.28<\/code>/, '超长带前缀版本号应精简为真实版本号');
assert.doesNotMatch(compact.text, /<code>autogpt-platform-beta-v0\.12\.28<\/code>/);
assert.equal(
  compactTelegramSummary(longTagAndSummaryProject.summary),
  'phonebox 将旧安卓手机变为 Windows、Linux 和 macOS 的桌面控制面板与触控台…',
  '超长简介应在分句标点处收口，避免手机端刷屏或半截切词'
);

// 2. 按发布时间倒序 + 头部正式/测试统计（正式版无加粗色点）
const [ordered] = buildTelegramDigest([betaProject, newerStable], {}, board);
assert.match(ordered.text, /2 个项目（1 正式 · 1 测试） · 12-09/);
assert.ok(ordered.text.indexOf('ParseHub') < ordered.text.indexOf('3m-ui'), '最新发布的项目应排在前面');
assert.match(ordered.text, /正式版 · 16:41 · <code>v2\.4\.11<\/code>/);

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

// 6. 投递稳定性：429 限流按 retry_after 自动重试一次，以及非 JSON 网关响应不抛异常
{
  let calls = 0;
  const sleeps = [];
  const sent = await sendDigest([newerStable], {}, {
    token: 't',
    chatId: 'c',
    dashboard: board,
    silent: false,
    sleepImpl: async (ms) => { sleeps.push(ms); },
    fetchImpl: async () => {
      calls++;
      if (calls === 1) {
        return {
          ok: false,
          status: 429,
          text: async () => JSON.stringify({ ok: false, description: 'Too Many Requests', parameters: { retry_after: 3 } }),
        };
      }
      return { ok: true, status: 200, text: async () => JSON.stringify({ ok: true }) };
    },
  });
  assert.equal(calls, 2, '429 应自动重试一次');
  assert.deepEqual(sleeps, [3000], '应严格按 retry_after 等待秒数');
  assert.equal(sent.length, 1, '重试成功后应计入已发送列表');
}
{
  const sent = await sendDigest([newerStable], {}, {
    token: 't',
    chatId: 'c',
    dashboard: board,
    silent: false,
    sleepImpl: async () => {},
    fetchImpl: async () => ({
      ok: false,
      status: 502,
      text: async () => '<html><body>502 Bad Gateway</body></html>',
    }),
  });
  assert.equal(sent.length, 0, '非 JSON 502 网关异常应优雅降级返回空数组而非崩溃');
}

console.log('Telegram 极简降噪版（倒序、分类、去色点纯文字、精简版本号与简介、429 重试、夜间静音、分批）验证通过');
