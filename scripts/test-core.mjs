#!/usr/bin/env node
import assert from 'node:assert/strict';
import {
  cleanBody,
  isChineseDominant,
  isNoisyBuild,
  isPrerelease,
  isTranslationValid,
  needsTranslation,
  normalizeNote,
  simpleHash,
  splitBilingual,
} from './lib/text.mjs';
import { pruneState, sortAndCapReleases } from './lib/state.mjs';
import {
  DEFAULT_API_URL,
  DEFAULT_FALLBACK_MODEL,
  DEFAULT_LONG_MODEL,
  DEFAULT_MODEL,
  buildInstTransPrompt,
  createTranslator,
  maskCodeBlocks,
  pickGlossaryTerms,
  restoreCodeBlocks,
  stripThink,
} from './lib/translate.mjs';
import { filterTelegramProjects } from './lib/telegram.mjs';
import { curatedProjectSummary } from './lib/summaries.mjs';
import { buildSiteData } from './lib/site.mjs';

// 1. 中文主导与翻译需求判定（含中英技术混排与日文样本）
assert.equal(isChineseDominant('修复通达信卡死与同花顺盘中日线修复，升级需运行 `cne upgrade --apply` 并切换 Python 3.11 与 DuckDB 2.0。'), true);
assert.equal(needsTranslation('修复通达信卡死与同花顺盘中日线修复，升级需运行 `cne upgrade --apply` 并切换 Python 3.11 与 DuckDB 2.0。'), false);
assert.equal(
  needsTranslation('## 更新日志\n- 新增 `moneyflow` 接口并切换 `api/v2/market_data.py` 配置\n- 修复 `docker-compose.yml` 启动超时问题，支持 `--retry 3`'),
  false
);
assert.equal(needsTranslation('Fixed memory leak in worker pool and added support for HTTP/3 streaming requests.'), true);
assert.equal(needsTranslation('新機能を追加しました。設定画面のレイアウトを改善し、クラッシュを修正しました。'), true);
assert.equal(isChineseDominant('新機能を追加しました。設定画面のレイアウトを改善しました。'), false);
assert.equal(isChineseDominant('汉字'.repeat(300) + 'あいうえ'), true, '646 汉字夹带 4 个假名仍应判为中文主导');
assert.equal(isChineseDominant('漢字' + 'あいうえおかきくけこ'), false, '假名占多数时仍应判为日文');
assert.equal(needsTranslation('v1.2.3'), false);

// 2. 译文校验
assert.equal(isTranslationValid('Added dark mode support for desktop clients.', '为桌面客户端新增深色模式支持。'), true);
assert.equal(isTranslationValid('Added dark mode support.', 'Added dark mode support.'), false);
assert.equal(isTranslationValid('Added dark mode support.', '   '), false);
assert.equal(isTranslationValid('新機能を追加しました。', '新機能を追加しました。'), false);
assert.equal(isTranslationValid('Fixed crash on startup.', 'クラッシュを修正しました。起動時の問題を解決しました。'), false);

// 2b. 代码密集型高质量译文（剥离技术 token 后不被误杀）与模型对话式废话拦截
const codeDenseSrc = [
  '## Release Notes',
  'This release improves the stability of the worker pool and fixes a race condition during graceful shutdown.',
  'The updated configuration file is `config/server.yaml` and the recommended command is `tool --retry 3 --timeout 3000`.',
  'See https://docs.example.com/guide/v2.1.0 for details and report bugs to @maintainer.',
  '```js',
  'const veryLongIdentifierNameForTesting = initializeWorkerPool(configurationObjectWithManyLetters);',
  'export async function handleIncomingRequestPayloadAndReturnResponse(parameters) { return await process(parameters); }',
  '```',
].join('\n');
const codeDenseZh = [
  '## 更新日志',
  '此版本提升了工作池的稳定性，并修复了优雅退出期间的竞态条件。',
  '更新后的配置文件为 `config/server.yaml`，推荐命令为 `tool --retry 3 --timeout 3000`。',
  '详见 https://docs.example.com/guide/v2.1.0，问题请反馈给 @maintainer。',
  '```js',
  'const veryLongIdentifierNameForTesting = initializeWorkerPool(configurationObjectWithManyLetters);',
  'export async function handleIncomingRequestPayloadAndReturnResponse(parameters) { return await process(parameters); }',
  '```',
].join('\n');
assert.equal(isTranslationValid(codeDenseSrc, codeDenseZh), true, '代码密集型高质量译文不应被误杀');
assert.equal(isTranslationValid('Please translate the following release notes into Chinese.', 'Please translate the following release notes into Chinese, thanks.'), false, '英文残留过高应拦截');
assert.equal(isTranslationValid(codeDenseSrc, '好的，请提供需要翻译的内容。'), false);
assert.equal(isTranslationValid(codeDenseSrc, '请提供需要翻译的文本。'), false);
assert.equal(isTranslationValid(codeDenseSrc, '抱歉，我无法翻译此内容。'), false);
assert.equal(isTranslationValid(codeDenseSrc, '以下是译文：'), false);

// 3. 噪音清洗与双语拆分
const noisy = [
  '<!-- comment -->',
  '## What\'s Changed',
  '- feat(ui): add dark mode by @alice in https://github.com/org/repo/pull/12',
  '**Full Changelog**: https://github.com/org/repo/compare/v1...v2',
  '',
  '## Checksums',
  'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2',
].join('\n');
const cleaned = cleanBody(noisy);
assert.match(cleaned, /- feat: add dark mode/);
assert.doesNotMatch(cleaned, /What's Changed|Full Changelog|Checksums|a1b2c3d4/);

// 3b. 译后与旧缓存规范化清洗（去裸 HTML/新贡献者/PR号/提交哈希/空标题，同时保留技术占位符）
const messyNote = [
  '###新功能',
  '- 支持 `mcp__<server>__<tool>` 命名规范 (#11686)',
  '### 特点',
  '- **常用权限（#28）**：按需启用功能（#699）。',
  '### 家务/CI',
  '- 优化缓存性能 - by @akazwz (4934f)',
  '- 壮举：新增选项卡式对话框',
  '- 杂务：更新依赖配置',
  '- chore: 发布 v2026.9.30.1',
  '- 修复 ** 空格加粗 ** 异常<br>并清理 <sub>同步元数据</sub>',
  '**未闭合的孤立星号',
  '<img alt="badge" src="https://example.com/a.png">',
  '- ',
  '',
  '| 平台 | 官方下载 |',
  '| --- | --- |',
  '| Windows | 点此下载 |',
  '',
  '| Dependency | Old | New |',
  '| --- | --- | --- |',
  '| React | 18 | 19 |',
  '',
  '## 空标题',
  '',
  '## 新贡献者',
  '- @someone made their first contribution',
  '完整变更记录: https://github.com/org/repo/compare/v1...v2',
].join('\n');
const norm = normalizeNote(messyNote);
assert.match(norm, /### 新功能/);
assert.match(norm, /### 维护\/CI/);
assert.doesNotMatch(norm, /### 特点|### 家务/);
assert.match(norm, /`mcp__<server>__<tool>`/);
assert.match(norm, /\*\*空格加粗\*\*/);
assert.match(norm, /- feat: 新增选项卡式对话框/);
assert.match(norm, /- chore: 更新依赖配置/);
assert.match(norm, /\| Dependency \| Old \| New \|/, '有价值的对比表格应保留');
assert.doesNotMatch(norm, /#11686|#28|#699|4934f|@akazwz|壮举|杂务|v2026\.9\.30\.1|<img|<br>|<sub>|官方下载|空标题|新贡献者|完整变更记录|\*\*未闭合/);

// 3c. 孤立语种标题行清理
const langHeads = normalizeNote(['## 英文', '', '## English', '### 更新日志', '- 修复启动崩溃。', '## 简体中文', '### 中文'].join('\n'));
assert.doesNotMatch(langHeads, /^#{1,4}\s*(?:English|英文|简体中文|中文)\s*$/im);
assert.match(langHeads, /### 更新日志/);
assert.match(langHeads, /- 修复启动崩溃。/);

const bilingual = [
  '## 更新说明',
  '- 优化了缓存机制并显著降低内存占用，同时修复了多端同步异常问题。',
  '- 新增命令行参数支持自定义并发数量与超时阈值设置。',
  '',
  '## English',
  '- Improved caching mechanism and significantly reduced memory usage while fixing sync bugs.',
  '- Added CLI options for configuring concurrency and timeout thresholds.',
].join('\n');
const split = splitBilingual(bilingual);
assert.ok(split, '应成功识别中英双语 Release');
assert.match(split.zh, /优化了缓存机制/);
assert.match(split.en, /Improved caching mechanism/);

// 4. Prerelease 与高频构建过滤
assert.equal(isPrerelease('v2.0.0-beta.1', 'Beta 1', false), true);
assert.equal(isPrerelease('v2.0.0', 'Release 2.0', false), false);
assert.equal(isNoisyBuild({ tag: 'nightly-20261213', name: 'Nightly build' }), true);
assert.equal(isNoisyBuild({ tag: 'v1.5.0-canary.4', name: 'v1.5.0-canary.4' }), true);
assert.equal(isNoisyBuild({ tag: 'desktop/v2.5.1-build.1', name: 'desktop/v2.5.1-build.1' }), true);
assert.equal(isNoisyBuild({ tag: 'v2026.12.13-8861.ge71adae', name: 'v2026.12.13-8861.ge71adae' }), true);
assert.equal(isNoisyBuild({ tag: 'v1.5.0-beta.2', name: 'v1.5.0-beta.2' }), false);
assert.equal(isNoisyBuild({ tag: 'v1.5.0', name: 'v1.5.0' }), false);

// 5. Telegram 过滤（保留正式版与 beta 测试版，过滤 nightly、仅提交与已推送项）
const tgState = { pushed: { 'rel:1': Date.now() } };
const tgFresh = [
  { full: 'a/dup', latest: { id: 1, tag: 'v1.0.0', prerelease: false } },
  { full: 'a/stable', latest: { id: 2, tag: 'v2.0.0', prerelease: false } },
  { full: 'a/beta', latest: { id: 3, tag: 'v2.1.0-beta.1', prerelease: true } },
  { full: 'a/nightly', latest: { id: 4, tag: 'nightly-20261213', prerelease: true } },
  { full: 'a/commit-only', latest: null, commit: { sha: 'abc1234' } },
];
const filtered = filterTelegramProjects(tgFresh, tgState, { pushCommitOnly: false, skipNoisy: true });
assert.deepEqual(filtered.eligible.map((p) => p.full), ['a/stable', 'a/beta']);
assert.equal(filtered.skippedDuplicate, 1);
assert.equal(filtered.skippedNoisy, 1);
assert.equal(filtered.skippedCommitOnly, 1);

// 6. 状态裁剪与取消 Star 垃圾回收
const rels = Array.from({ length: 25 }, (_, i) => ({
  id: 100 + i,
  tag: `v1.0.${i}`,
  published_at: new Date(Date.UTC(2026, 0, i + 1)).toISOString(),
}));
assert.equal(sortAndCapReleases(rels, 15).length, 15);
assert.equal(sortAndCapReleases(rels, 15)[0].tag, 'v1.0.24');

const mockState = {
  repos: {
    'org/keep': { cachedReleases: rels },
    'org/unstarred': { cachedReleases: [{ id: 999, tag: 'v1', published_at: '2026-01-01T00:00:00Z' }] },
  },
  translations: {
    'rel:124': { zh: '最新译文', hash: simpleHash('a') },
    'rel:123': { zh: '第 2 版译文', hash: simpleHash('a2') },
    'rel:122': { zh: '第 3 版译文', hash: simpleHash('a3') },
    'rel:121': { zh: '第 4 版译文，应清理', hash: simpleHash('a4') },
    'rel:100': { zh: '将被裁剪的旧译文', hash: simpleHash('b') },
    'rel:999': { zh: '取消 star 的译文', hash: simpleHash('c') },
    'site-desc:org/keep': { zh: '保留', hash: '1' },
    'site-desc:org/unstarred': { zh: '清理', hash: '2' },
  },
  siteSummaries: {
    'org/keep': { summary: '保留' },
    'org/unstarred': { summary: '清理' },
  },
  tagMsgCache: {
    'org/keep:v1.0.24': 'msg',
    'org/unstarred:v1': 'msg',
  },
  pushed: {
    'rel:124': Date.now(),
    'rel:old': Date.now() - 10 * 86400 * 1000,
  },
};
const gc = pruneState(mockState, new Set(['org/keep']), { maxReleases: 15 });
assert.equal(gc.removedRepos, 1);
assert.equal(gc.trimmedReleases, 10);
assert.equal(gc.removedTranslations, 4);
assert.equal(gc.removedSummaries, 1);
assert.equal(gc.removedTagMsgs, 1);
assert.equal(gc.removedPushed, 1);
assert.ok('rel:124' in mockState.translations && 'rel:123' in mockState.translations && 'rel:122' in mockState.translations, '活跃仓库最近 3 个版本的 rel:* 缓存应保留');
assert.ok(!('rel:121' in mockState.translations), '第 4 个版本的 rel:* 缓存应清理');
assert.ok(!('rel:100' in mockState.translations) && !('rel:999' in mockState.translations), '被裁剪/取消 Star 的 rel:* 缓存应清理');
assert.ok('site-desc:org/keep' in mockState.translations, '活跃仓库的简介翻译缓存应保留');
assert.ok(!('org/unstarred' in mockState.repos));

// 7. 精选简介大小写不敏感匹配 + 站点数据瘦身检查
assert.ok(curatedProjectSummary('1zumiii/appopsnext'));
assert.equal(curatedProjectSummary('1ZUMIII/APPOPSNEXT'), curatedProjectSummary('1zumiii/AppOpsNext'));
const siteData = buildSiteData([{
  full: 'star/demo',
  url: 'https://github.com/star/demo',
  desc: 'Demo',
  lang: 'Rust',
  topics: ['cli'],
  stars: 10,
  latest: { tag: 'v1', prerelease: false, published_at: '2026-12-09T00:00:00Z', url: 'https://github.com/star/demo/releases/tag/v1', zh: '中文', body: 'EN' },
  releases: [{ tag: 'v1', prerelease: false, published_at: '2026-12-09T00:00:00Z', url: 'https://github.com/star/demo/releases/tag/v1', zh: '中文', body: 'EN' }],
}], [], new Date('2026-12-09T05:30:00Z'));
assert.equal('fresh' in siteData, false);
assert.equal('stats' in siteData, false);
assert.equal('gaps' in siteData, false);
assert.equal('zh' in siteData.all[0], false);
assert.equal('body' in siteData.all[0], false);

// 8. B 站 Index-Translate 翻译管线单元测试（无网络 mock SSE）
const frame = (s) => `data: ${JSON.stringify({ choices: [{ delta: { content: s } }] })}\n\n`;
function sseResponse(parts) {
  let i = 0;
  return {
    ok: true,
    status: 200,
    body: {
      getReader: () => ({
        async read() {
          if (i >= parts.length) return { done: true };
          return { done: false, value: new TextEncoder().encode(parts[i++]) };
        },
      }),
    },
  };
}
const failResponse = (status) => ({ ok: false, status, text: async () => 'service error' });
const shortSrc = 'Fixed crash on startup and improved worker pool stability.';
const shortZh = '已修复启动崩溃并提升了工作池稳定性。';

assert.equal(stripThink('<think>内部推理</think>最终译文'), '最终译文');
assert.equal(stripThink('<think>未闭合的前缀'), '未闭合的前缀');

const maskedSample = maskCodeBlocks('修复问题。\n\n```js\nconsole.log("hi");\n```\n\n```py\nprint(1)\n```\n\n完成。');
assert.equal(maskedSample.blocks.length, 2);
assert.match(maskedSample.masked, /\{v0\}/);
assert.match(maskedSample.masked, /\{v1\}/);
assert.doesNotMatch(maskedSample.masked, /console\.log/);
assert.equal(
  restoreCodeBlocks('修复问题。\n\n{v0}\n\n{v1}\n\n完成。', maskedSample.blocks),
  '修复问题。\n\n```js\nconsole.log("hi");\n```\n\n```py\nprint(1)\n```\n\n完成。'
);
assert.equal(restoreCodeBlocks('修复问题。\n\n{v0}\n\n完成。', maskedSample.blocks), null, '占位符缺失应返回 null');

const glossaryText = 'feat: add sandbox support\nfix: resolve memory leak\nBreaking change: upstream wire change and rate limit fallback.';
const terms = pickGlossaryTerms(glossaryText, { repoName: 'eros-engine' });
assert.ok(terms.includes('feat:→feat:') && terms.includes('fix:→fix:'));
assert.ok(!terms.includes('docs:→docs:'), '未出现的提交前缀不应加入');
assert.ok(terms.includes('breaking change→破坏性变更'));
assert.ok(terms.includes('memory leak→内存泄漏'));
assert.ok(terms.includes('upstream→上游'));
assert.ok(terms.includes('sandbox→沙箱'), '原文出现的术语应加入');
assert.ok(!terms.includes('monorepo→单仓库'), '未出现的术语不应加入');
assert.ok(terms.length <= 15, '术语数量应受上限约束');
assert.ok(pickGlossaryTerms('Nothing relevant here.', { repoName: 'eros-engine' }).includes('eros-engine→eros-engine') === false);
assert.ok(pickGlossaryTerms('Upgrade eros-engine now.', { repoName: 'eros-engine' }).includes('eros-engine→eros-engine'));

const summaryPrompt = buildInstTransPrompt('A fast local-first engine for creative coding.', {
  kind: 'summary', repoFull: 'etherfunlab/eros-engine', repoName: 'eros-engine',
});
assert.match(summaryPrompt, /^请将以下开源项目简介翻译成简体中文，并且严格遵循所有约束要求。/);
assert.match(summaryPrompt, /【硬性要求】专名\/术语对照: eros-engine→eros-engine/);
assert.match(summaryPrompt, /【注意】译成自然简洁的一句简体中文说明/);
assert.ok(summaryPrompt.endsWith('只输出译文，不要有任何额外说明。'));

const releasePrompt = buildInstTransPrompt('feat: add rate limit\n\n{v0}\n\nFixed memory leak.', {
  repoFull: 'etherfunlab/eros-engine', repoName: 'eros-engine', lang: 'Rust', summary: '创意编程引擎',
});
assert.match(releasePrompt, /^请将以下开源软件版本更新日志翻译成简体中文，并且严格遵循所有约束要求。/);
assert.match(releasePrompt, /【源文】\nfeat: add rate limit/);
assert.match(releasePrompt, /【硬性要求】保留源文中的占位符 \{v0\} 原样不变/);
assert.match(releasePrompt, /【硬性要求】专名\/术语对照: .*rate limit→限流.*memory leak→内存泄漏/);
assert.match(releasePrompt, /项目 etherfunlab\/eros-engine；主要语言 Rust；项目简介 创意编程引擎/);
assert.ok(releasePrompt.endsWith('只输出译文，不要有任何额外说明。'));

// 8a. SSE 流式解析（跨 chunk 拆行 / 心跳 / 空 choices / [DONE]）与官方请求契约
{
  const calls = [];
  const { translateSmart } = createTranslator({
    requestIntervalMs: 0,
    fetchImpl: async (url, opts) => {
      calls.push({ url, opts, body: JSON.parse(opts.body) });
      const full = ': heartbeat\n\n' + frame('已修复') + 'data: {"choices":[]}\n\n' + frame('启动崩溃并提升了工作池稳定性。') + 'data: [DONE]\n\n';
      const mid = Math.floor(full.length / 2);
      return sseResponse([full.slice(0, mid), full.slice(mid)]);
    },
  });
  const state = {};
  const result = await translateSmart(state, 'rel:1', shortSrc, 'org/repo v1', { repoFull: 'org/repo', repoName: 'repo' });
  assert.equal(result.zh, shortZh);
  assert.equal(result.cached, false);
  assert.equal(result.model, DEFAULT_MODEL);
  assert.equal(state.translations['rel:1'].model, DEFAULT_MODEL);
  assert.equal(state.translations['rel:1'].hash, simpleHash(shortSrc));
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `${DEFAULT_API_URL}/chat/completions`);
  assert.equal(calls[0].opts.headers['Content-Type'], 'application/json');
  assert.equal(calls[0].opts.headers['User-Agent'], 'Index-Translate-Client/1.0');
  assert.equal('Authorization' in calls[0].opts.headers, false, '免 Key 时不应发送空 Authorization');
  assert.equal(calls[0].body.messages.length, 1);
  assert.equal(calls[0].body.messages[0].role, 'user');
  assert.equal(calls[0].body.temperature, 0);
  assert.equal(calls[0].body.max_tokens, 4096);
  assert.equal(calls[0].body.stream, true);
  assert.equal(calls[0].body.chat_template_kwargs.enable_thinking, false);
  assert.equal(calls[0].body.model, DEFAULT_MODEL);
  const cached = await translateSmart(state, 'rel:1', shortSrc, 'org/repo v1');
  assert.equal(cached.cached, true);
  assert.equal(cached.zh, shortZh);
}

// 8b. 仅在 apiKey 非空时附带 Authorization
{
  let seenHeaders = null;
  const { translateSmart } = createTranslator({
    apiKey: 'test-key',
    requestIntervalMs: 0,
    fetchImpl: async (_url, opts) => {
      seenHeaders = opts.headers;
      return sseResponse([frame(shortZh), 'data: [DONE]\n\n']);
    },
  });
  await translateSmart({}, 'rel:auth', shortSrc);
  assert.equal(seenHeaders.Authorization, 'Bearer test-key');
}

// 8c. 主模型失败降级到备选模型
{
  const models = [];
  const { translateSmart } = createTranslator({
    requestIntervalMs: 0,
    fetchImpl: async (_url, opts) => {
      const body = JSON.parse(opts.body);
      models.push(body.model);
      if (body.model === DEFAULT_MODEL) return failResponse(500);
      return sseResponse([frame(shortZh), 'data: [DONE]\n\n']);
    },
  });
  const result = await translateSmart({}, 'rel:2', shortSrc, 'org/repo v2');
  assert.deepEqual(models, [DEFAULT_MODEL, DEFAULT_FALLBACK_MODEL]);
  assert.equal(result.model, DEFAULT_FALLBACK_MODEL);
  assert.equal(result.zh, shortZh);
}

// 8d. 占位符丢失触发降级并恢复代码块
{
  const srcCode = 'Fixed crash.\n\n```js\nconsole.log("ok");\n```\n\nImproved stability.';
  const expected = '修复了崩溃问题。\n\n```js\nconsole.log("ok");\n```\n\n提升了稳定性。';
  const models = [];
  const { translateSmart } = createTranslator({
    requestIntervalMs: 0,
    fetchImpl: async (_url, opts) => {
      const body = JSON.parse(opts.body);
      models.push(body.model);
      const zh = body.model === DEFAULT_MODEL
        ? '修复了崩溃问题。\n\n提升了稳定性。'
        : '修复了崩溃问题。\n\n{v0}\n\n提升了稳定性。';
      return sseResponse([frame(zh), 'data: [DONE]\n\n']);
    },
  });
  const result = await translateSmart({}, 'rel:3', srcCode, 'org/repo v3');
  assert.equal(result.model, DEFAULT_FALLBACK_MODEL, '占位符缺失应降级到备选模型');
  assert.equal(result.zh, expected);
  assert.deepEqual(models, [DEFAULT_MODEL, DEFAULT_FALLBACK_MODEL]);
}

// 8e. 连续 4 次服务异常触发熔断，单条内容质检失败不触发熔断
{
  const calls = [];
  const { translateSmart } = createTranslator({
    requestIntervalMs: 0,
    fetchImpl: async (_url, opts) => {
      calls.push(JSON.parse(opts.body).model);
      return failResponse(503);
    },
  });
  const state = {};
  await translateSmart(state, 'f1', shortSrc);
  await translateSmart(state, 'f2', 'Added dark mode support for desktop clients.');
  assert.equal(calls.length, 4);
  assert.equal(await translateSmart(state, 'f3', 'Improved logging and fixed a startup crash.'), null);
  assert.equal(calls.length, 4, '熔断后不应再发起公网请求');
}
{
  const calls = [];
  const { translateSmart } = createTranslator({
    requestIntervalMs: 0,
    fetchImpl: async (_url, opts) => {
      calls.push(JSON.parse(opts.body).model);
      return sseResponse([frame('好的，请提供需要翻译的内容。'), 'data: [DONE]\n\n']);
    },
  });
  const state = {};
  for (let i = 0; i < 3; i++) await translateSmart(state, `content-${i}`, `${shortSrc} Item ${i}.`);
  assert.equal(calls.length, 6, '单条内容质检失败不应拖垮后续翻译');
}

// 8f. 长文优先 Nailong 模型，并在失败时按段落切块重试
{
  const longSrc = Array.from({ length: 20 }, (_, i) =>
    `Paragraph ${i}: this release significantly improves the worker pool stability, graceful shutdown behavior, memory usage and startup performance of the application.`
  ).join('\n\n');
  assert.ok(longSrc.length > 2200);
  const calls = [];
  const trRoute = createTranslator({
    requestIntervalMs: 0,
    fetchImpl: async (_url, opts) => {
      const body = JSON.parse(opts.body);
      calls.push(body.model);
      return sseResponse([frame('此版本显著改进了工作池稳定性与优雅退出行为。'), 'data: [DONE]\n\n']);
    },
  });
  const r = await trRoute.translateSmart({}, 'rel:long', longSrc, 'org/repo long');
  assert.equal(calls[0], DEFAULT_LONG_MODEL, '长文应优先使用 Index-Nailong-9B');
  assert.ok(r?.zh);

  const chunkCalls = [];
  const trChunk = createTranslator({
    requestIntervalMs: 0,
    fetchImpl: async (_url, opts) => {
      const body = JSON.parse(opts.body);
      const prompt = body.messages[0].content;
      const srcLen = prompt.split('【源文】\n')[1].split('\n\n【约束要求】')[0].length;
      chunkCalls.push(srcLen);
      if (srcLen > 1800) return failResponse(504);
      return sseResponse([frame('此版本改进了工作池稳定性与优雅退出行为。'), 'data: [DONE]\n\n']);
    },
  });
  const rChunk = await trChunk.translateSmart({}, 'rel:chunk', longSrc, 'org/repo chunk');
  assert.ok(rChunk?.zh, '长文单条失败后应切块翻译成功');
  assert.ok(chunkCalls.length > 2, '应拆分为多个段落块');
  assert.equal(chunkCalls[0], longSrc.length, '首次为整段请求');
}

console.log('核心单元测试通过：中文判定、译文质检、噪音清洗、双语拆分、nightly 过滤、状态裁剪 GC、数据瘦身与 B 站 SSE 翻译管线');
