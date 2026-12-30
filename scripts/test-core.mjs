#!/usr/bin/env node
import assert from 'node:assert/strict';
import {
  cleanBody,
  isChineseDominant,
  isNoisyBuild,
  isPrerelease,
  isTranslationValid,
  needsTranslation,
  needsSummaryRefinement,
  normalizeNote,
  plainProjectDescription,
  shortProjectDescription,
  simpleHash,
  splitBilingual,
  stripDonation,
  stripTechnicalTokens,
  stripThirdLangMirror,
  truncateAtLineBoundary,
} from './lib/text.mjs';
import { migrateRenamedRepos, pruneState, sortAndCapReleases } from './lib/state.mjs';
import { classifyProject } from './categories.mjs';
import {
  DEFAULT_API_URL,
  DEFAULT_FALLBACK_MODEL,
  DEFAULT_LONG_MODEL,
  DEFAULT_MODEL,
  PROMPT_VERSION,
  buildInstTransPrompt,
  createTranslator,
  maskCodeBlocks,
  pickGlossaryTerms,
  restoreCodeBlocks,
  stripThink,
} from './lib/translate.mjs';
import { filterTelegramProjects } from './lib/telegram.mjs';
import { cachedProjectSummary, curatedProjectSummary, prepareProjectSummaries } from './lib/summaries.mjs';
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

// 6b. 仓库改名迁移（数字 ID 静默关联，缓存/摘要/Tag 消息与 aliases 继承）
{
  const state = {
    repos: {
      'org/old-name': { repoId: 424242, aliases: ['org/older-name'], key: 'rel:7', cachedReleases: [{ id: 7, tag: 'v1' }] },
      'org/still-active': { repoId: 555, key: 'rel:8' },
      'org/without-id': { key: 'rel:9' },
    },
    siteSummaries: {
      'org/old-name': { description: 'Old', summary: '旧简介' },
      'org/still-active': { description: 'Active', summary: '活跃简介' },
    },
    translations: {
      'site-desc:org/old-name': { zh: '旧简介', hash: 'h' },
      'site-desc:org/still-active': { zh: '活跃简介', hash: 'h2' },
    },
    tagMsgCache: {
      'org/old-name:v1': 'tag v1',
      'org/old-name:v2': 'tag v2',
      'org/still-active:v1': 'active tag',
    },
  };
  const starred = [
    { id: 424242, full_name: 'org/new-name' },
    { id: 555, full_name: 'org/still-active' },
    { full_name: 'org/without-id' },
    { id: 777, full_name: 'org/fresh' },
  ];
  assert.deepEqual(migrateRenamedRepos(state, starred), [
    { repoId: 424242, from: 'org/old-name', to: 'org/new-name' },
  ]);
  assert.equal('org/old-name' in state.repos, false);
  assert.deepEqual(state.repos['org/new-name'], {
    repoId: 424242,
    aliases: ['org/older-name', 'org/old-name'],
    key: 'rel:7',
    cachedReleases: [{ id: 7, tag: 'v1' }],
  });
  assert.deepEqual(state.siteSummaries['org/new-name'], { description: 'Old', summary: '旧简介' });
  assert.equal('org/old-name' in state.siteSummaries, false);
  assert.deepEqual(state.translations['site-desc:org/new-name'], { zh: '旧简介', hash: 'h' });
  assert.equal('site-desc:org/old-name' in state.translations, false);
  assert.equal(state.tagMsgCache['org/new-name:v1'], 'tag v1');
  assert.equal(state.tagMsgCache['org/new-name:v2'], 'tag v2');
  assert.equal('org/old-name:v1' in state.tagMsgCache, false);
  assert.equal(state.tagMsgCache['org/still-active:v1'], 'active tag');
  assert.deepEqual(migrateRenamedRepos(state, starred), [], '重复调用应幂等');

  // 旧名仍在活跃 star 列表中，即使 id 重复也不应误迁
  const dupState = { repos: { 'org/a': { repoId: 999 } } };
  assert.deepEqual(migrateRenamedRepos(dupState, [
    { id: 999, full_name: 'org/a' }, { id: 999, full_name: 'org/b' },
  ]), []);
  assert.equal('org/a' in dupState.repos, true);
}

// 6c. aliases 继承人工分类与精选简介（改写名前先匹配现名）
{
  const cat = classifyProject('org/renamed-tool', 'Some random description', 'Rust', [], ['gedoor/legado']);
  assert.equal(cat.primary, 'reading');
  assert.equal(cat.secondary, '电子书');
  assert.equal(cat.confidence, 'reviewed');
  assert.equal(classifyProject('GEDOOR/LEGADO', 'Some random description', 'Rust', [], []).confidence, 'reviewed');
  assert.equal(classifyProject('org/renamed-tool', 'Some random description', 'Rust', [], ['gedoor/legado']).primary,
    classifyProject('gedoor/legado', 'Some random description', 'Rust', [], []).primary);

  const curated = curatedProjectSummary('org/renamed-bookmark', ['sissbruecker/linkding']);
  assert.equal(curated, curatedProjectSummary('sissbruecker/linkding'));
  assert.equal(curatedProjectSummary('org/unknown', ['org/another-unknown']), undefined);
  const renamed = { full: 'org/renamed-bookmark', aliases: ['sissbruecker/linkding'], desc: 'Old description', lang: 'Python', topics: [] };
  assert.equal(cachedProjectSummary(renamed, { siteSummaries: {} }), curated);
  let calls = 0;
  const prepared = [{ ...renamed }];
  await prepareProjectSummaries(prepared, { siteSummaries: {}, translations: {} }, {
    translateSmart: async () => { calls++; return null; },
  });
  assert.equal(calls, 0, '命中曾用名精选简介无需调用翻译服务');
  assert.equal(prepared[0].summary, curated);
}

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

const privateSiteData = buildSiteData([{
  id: 9001, repoId: 9001, aliases: ['star/old'],
  full: 'star/demo', url: 'https://github.com/star/demo', desc: 'Demo', lang: 'Rust', topics: ['cli'], stars: 10,
  latest: { id: 77, tag: 'v1', prerelease: false, published_at: '2026-12-09T00:00:00Z', url: 'https://github.com/star/demo/releases/tag/v1', zh: '中文', body: 'EN' },
  releases: [{ id: 77, tag: 'v1', prerelease: false, published_at: '2026-12-09T00:00:00Z', url: 'https://github.com/star/demo/releases/tag/v1', zh: '中文', body: 'EN' }],
}], [], new Date('2026-12-09T05:30:00Z'));
const serialized = JSON.stringify(privateSiteData);
assert.doesNotMatch(serialized, /"repoId"|"aliases"|"id":|"id"/, 'buildSiteData 严禁向前端输出 repoId / id / aliases');
assert.equal('id' in privateSiteData.all[0], false);
assert.equal('repoId' in privateSiteData.all[0], false);
assert.equal('aliases' in privateSiteData.all[0], false);
assert.equal('id' in privateSiteData.all[0].releases[0], false);

// 8. B 站 Index-Translate 翻译管线单元测试（无网络 mock SSE）
assert.equal(DEFAULT_MODEL, 'Index-Translate-35B-A3B');
assert.equal(DEFAULT_FALLBACK_MODEL, 'Index-Translate-9B');
assert.equal(DEFAULT_LONG_MODEL, 'Index-Nailong-9B');
assert.equal(PROMPT_VERSION, 3);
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
assert.ok(!terms.includes('feat:→feat:') && !terms.includes('fix:→fix:'), '提交前缀不应放进专名/术语对照');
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
assert.match(summaryPrompt, /译成一句自然、精炼、完整的简体中文项目说明（控制在 15–45 字，准确点明核心用途，不要省略号截断，不要加“这是一个”等废话，严禁使用敬语“您”）/);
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
  assert.deepEqual(models, ['Index-Translate-35B-A3B', 'Index-Translate-9B']);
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

// 8f. 常规与长文均优先 35B-A3B，失败依次降级 9B、长文再兜底 Nailong-9B；长文失败可按段落切块重试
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
  assert.equal(calls[0], DEFAULT_MODEL, '长文也应优先使用 Index-Translate-35B-A3B');
  assert.equal(r.model, DEFAULT_MODEL);
  assert.ok(r?.zh);

  const fallbackCalls = [];
  const trFallback = createTranslator({
    requestIntervalMs: 0,
    fetchImpl: async (_url, opts) => {
      const body = JSON.parse(opts.body);
      fallbackCalls.push(body.model);
      if (body.model !== DEFAULT_LONG_MODEL) {
        return sseResponse([frame('English only without Han characters.'), 'data: [DONE]\n\n']);
      }
      return sseResponse([frame('此版本显著改进了工作池稳定性与优雅退出行为。'), 'data: [DONE]\n\n']);
    },
  });
  const rFallback = await trFallback.translateSmart({}, 'rel:long-fallback', longSrc, 'org/repo long');
  assert.deepEqual([...new Set(fallbackCalls)], [
    'Index-Translate-35B-A3B', 'Index-Translate-9B', 'Index-Nailong-9B',
  ], '长文应按 35B → 9B → Nailong-9B 顺序降级兜底');
  assert.equal(rFallback?.model, DEFAULT_LONG_MODEL);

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

// 9. 真实抽样修复专项测试（8 项）

// 9.1 impeccable URL 掩码、尾部标点保留、占位符提示折叠与含汉字 URL 译文拦截
{
  const urlSrc = 'Impeccable: https://impeccable.example.com/release/v1.2.3, see [notes](https://example.com/notes) and https://en.wikipedia.org/wiki/Foo_(bar).';
  const { masked, blocks } = maskCodeBlocks(urlSrc);
  assert.equal(blocks.length, 3);
  assert.equal(blocks[0], 'https://impeccable.example.com/release/v1.2.3');
  assert.equal(blocks[1], 'https://example.com/notes');
  assert.equal(blocks[2], 'https://en.wikipedia.org/wiki/Foo_(bar)', 'Wikipedia 这类成对括号应保持完整');
  assert.equal(masked, 'Impeccable: {v0}, see [notes]({v1}) and {v2}.', '剥离的尾部标点与 Markdown 右括号必须原样拼回');
  assert.equal(restoreCodeBlocks(masked, blocks), urlSrc);
  assert.match(buildInstTransPrompt(masked), /保留源文中的占位符 \{v0\}、\{v1\}、\{v2\} 原样不变/);

  const manyUrls = Array.from({ length: 13 }, (_, i) => `https://example.com/path-${i}`).join(' ');
  const manyMasked = maskCodeBlocks(manyUrls).masked;
  assert.match(buildInstTransPrompt(manyMasked), /保留源文中的占位符 从 \{v0\} 到 \{v12\} 的全部 \{vN\} 占位符 原样不变/);

  assert.equal(isTranslationValid('See https://example.com/docs for details.', '详见 https://example.com/文档 了解详情。'), false, '译文 URL 含汉字而源文不含时应拦截');
  assert.equal(isTranslationValid('详见 https://example.com/文档。', 'See https://example.com/文档 for details.'), true, '源文 URL 本就含汉字时不应误杀');
}

// 9.2 PecoFence / rakazo 多行加粗不吃空格、不跨块匹配
assert.equal(
  normalizeNote('choose ** Windows 11 ** under ** Menu style ** in Settings'),
  'choose **Windows 11** under **Menu style** in Settings',
  '同一行多个加粗块不应互相吞掉空格'
);
assert.equal(
  normalizeNote('Choose ** Windows 11 **under ** Menu style ** in Settings'),
  'Choose **Windows 11** under **Menu style** in Settings',
  '加粗外侧缺失空格时应补齐，避免与前后文字粘连'
);

// 9.3 UniClipboard / LibChecker / ECMPilot / openwrt-passwall / yaf 双语拆分与去重
{
  const uniClipboard = [
    '## Release Notes',
    '- Added new clipboard history search and improved screenshot annotation.',
    '- Fixed a crash when pasting large images from remote desktop sessions.',
    '- Updated keyboard shortcuts for quick access to pinned items.',
    '',
    '中文变更日志',
    '- 新增剪贴板历史搜索，并改进截图标注体验。',
    '- 修复从远程桌面粘贴大图片时的崩溃问题。',
    '- 更新固定项快速访问的键盘快捷键。',
    '',
    '## Prerelease Warning',
    'This is a prerelease build and may contain unfinished features.',
  ].join('\n');
  const uni = splitBilingual(uniClipboard);
  assert.ok(uni, 'UniClipboard 式英文在前 + 中文变更日志应拆分');
  assert.match(uni.zh, /新增剪贴板历史搜索/);
  assert.doesNotMatch(uni.zh, /Prerelease Warning/);
  assert.match(uni.en, /Added new clipboard history/);
  assert.match(uni.en, /Prerelease Warning/);
}
{
  const libChecker = [
    '## 更新内容',
    '- 新增对 Android 15 目标 SDK 的检测与展示，并优化应用列表加载速度。',
    '- 修复部分设备上无法正确读取原生库依赖的问题，提升兼容性表现。',
    '- 更新了依赖库版本与界面文案，改进深色主题下的对比度。',
    '',
    "## What's New",
    '- Added detection and display for Android 15 target SDK and improved app list loading speed.',
    '- Fixed an issue where native library dependencies could not be read correctly on some devices.',
    '- Updated dependencies and UI strings for better contrast in dark theme.',
  ].join('\n');
  const lc = splitBilingual(libChecker);
  assert.ok(lc, 'LibChecker 式中文在前 + ## What\'s New 应拆分');
  assert.match(lc.zh, /新增对 Android 15/);
  assert.doesNotMatch(lc.zh, /What's New/);
  assert.match(lc.en, /Added detection and display/);
}
{
  const ecmpilot = [
    '## 更新亮点 · Highlights',
    '本次更新优化了多线路负载均衡策略，显著降低了高并发场景下的延迟波动，并修复了若干路由同步异常。',
    '',
    '## Highlights',
    'This update optimizes the multi-wan load balancing strategy, significantly reduces latency jitter under high concurrency, and fixes several route synchronization issues.',
    '',
    '## 功能改进 · Improvements',
    '新增对 IPv6 双栈环境的健康检查支持，改进了故障切换判定逻辑，同时完善了 Web 控制台的状态展示。',
    '',
    '## Improvements',
    'Added health check support for IPv6 dual-stack environments, improved failover decision logic, and enhanced status display in the web console.',
    '',
    '## 问题修复 · Fixes',
    '修复了配置文件热重载时偶发的内存泄漏问题，并解决了日志记录在重启后丢失的缺陷。',
    '',
    '## Fixes',
    'Fixed an occasional memory leak during hot reload of configuration files and resolved lost log entries after restart.',
  ].join('\n');
  const ec = splitBilingual(ecmpilot);
  assert.ok(ec, 'ECMPilot 式双语标题 + 交错镜像段落应拆出纯中文');
  assert.match(ec.zh, /多线路负载均衡策略/);
  assert.doesNotMatch(ec.zh, /This update optimizes|· Highlights|· Improvements|· Fixes/);
  assert.equal(ec.en, ecmpilot);
}
{
  const passwall = [
    '## 更新说明',
    '本版本重构了代理节点的测速与自动切换机制，大幅改善了弱网环境下的连接稳定性，并修复了订阅链接解析失败的问题。',
    '',
    'This release refactored node latency testing and automatic switching, improving stability on unstable networks and fixing subscription parsing failures.',
    '',
    '新增对最新内核模块的支持，优化了 DNS 分流策略与域名缓存命中率，减少了启动阶段的等待时间。',
    '',
    'Added support for the latest kernel modules, optimized DNS routing and domain cache hit rate, and reduced startup wait time.',
    '',
    '改进了客户端配置导入流程，补充了多语言界面提示，并解决若干偶发的面板刷新异常。',
    '',
    'Improved client configuration import, added multilingual UI hints, and resolved intermittent dashboard refresh errors.',
  ].join('\n');
  const pw = splitBilingual(passwall);
  assert.ok(pw, 'openwrt-passwall 式中文/纯英文段落交替应拆出纯中文');
  assert.match(pw.zh, /重构了代理节点的测速/);
  assert.doesNotMatch(pw.zh, /Refactored proxy node latency|Added support for the latest kernel modules/);
}
{
  const yaf = [
    '## 新功能 · Features',
    '- 新增波形预览与音频导出 / Added waveform preview and audio export',
    '- 改进插件加载流程与错误提示 / Improved plugin loading and error messages',
    '- 支持自定义主题配色与快捷键 / Support custom theme colors and shortcuts',
    '- 新增批量重命名与标签管理 / Added batch rename and tag management',
    '',
    '## 修复 · Fixes',
    '- 修复启动时偶发崩溃 / Fixed occasional crash on startup',
    '- 修复中文路径下无法保存的问题 / Fixed saving failure under Chinese paths',
    '- 修复导出文件损坏 / Fixed corrupted export files',
    '- 修复界面缩放异常 / Fixed UI scaling glitches',
  ].join('\n');
  assert.equal(isChineseDominant(yaf), true, 'yaf 式同行双语 + 多个双语标题应判为中文主导，避免重复翻译');
}

// 9.4 ScopeView / dsh-purge-safe 第三语种镜像清理与纯外文日志保护
{
  const scopeView = [
    '## 更新日志',
    '- 新增作用域视图的层级筛选与缓存优化，修复了大型项目下的渲染卡顿问题，并改进了键盘导航体验。',
    '- 调整了状态栏信息展示与主题配色，同时更新了依赖版本以提升整体稳定性与启动速度。',
    '',
    '## Русский',
    'Добавлена фильтрация и оптимизация кэша, исправлены ошибки отображения.',
  ].join('\n');
  assert.doesNotMatch(cleanBody(scopeView), /Русский|Добавлена/, '主正文已有充足内容时应删掉第三语种镜像章节');
  const dsh = [
    '## 更新内容',
    '- 新增安全清理模式与交互式确认提示，避免误删受保护目录，并改进了日志输出的可读性。',
    '- 修复了符号链接处理不当导致的清理失败问题，补充了对应的自动化回归测试用例。',
    '',
    '## 日本語',
    '安全な削除モードを追加し、シンボリックリンクの処理を修正しました。',
  ].join('\n');
  assert.doesNotMatch(normalizeNote(dsh), /日本語|安全な削除モード/);
  const pureJapanese = '## 日本語\n安全な削除モードを追加し、シンボリックリンクの処理を修正しました。設定画面も改善しました。';
  assert.equal(stripThirdLangMirror(pureJapanese), pureJapanese.trim(), '纯日文日志前面不足 80 字符，不应被误删');
  const pureRussian = '## Русский\nДобавлена новая функция и исправлены ошибки в обработке конфигурации.';
  assert.equal(stripThirdLangMirror(pureRussian), pureRussian.trim(), '纯俄文日志前面不足 80 字符，不应被误删');
}

// 9.5 MIHOMO_YAMLS 纯文件清单表直接跳过，不再死循环调用翻译
{
  assert.equal(stripTechnicalTokens('config.yaml 1.5 MB').includes('MB'), false, '文件大小单位应作为技术 token 剥离');
  const yamlList = [
    '## YAML Files',
    '| File | Size |',
    '| --- | --- |',
    ...Array.from({ length: 8 }, (_, i) => `| \`config-${i}.yaml\` | ${(i + 1) * 12} KB |`),
  ].join('\n');
  assert.equal(needsTranslation(yamlList), false, '纯代码/文件/大小清单表无需翻译');
  assert.equal(
    needsTranslation('| File | Size |\n| --- | --- |\n| `a.yaml` | 12 KB |\n\nFixed the memory leak in worker pool and improved startup stability.'),
    true,
    '表格行数不足且含自然语言时仍按常规判定'
  );
  // 真实 MIHOMO_YAMLS 头部约 80 个非技术英文字母，同样应跳过
  const mihomoYaml = [
    '## Auto Backup',
    '> **Time:** 2026-12-27_22-34',
    '> **This release contains configs from:** THEYAMLS, THEINI, THEOPENCLASH',
    '### YAML 配置目录 (THEYAMLS)',
    '| Path | Size |',
    '|:--- |:--- |',
    ...Array.from({ length: 12 }, (_, i) => `| \`General_Config/cfg_${i}.yaml\` | ${12 + i}.5 KB |`),
  ].join('\n');
  assert.equal(needsTranslation(mihomoYaml), false, 'MIHOMO_YAMLS 风格备份文件清单应跳过翻译');
  // 标点紧贴正常加粗不被误插空格
  assert.equal(normalizeNote('支持(**核心功能**)与**自定义规则**：立即可用。'), '支持(**核心功能**)与**自定义规则**：立即可用。');
  // TVBoxOSC 风格：中文更新日志写在代码块里，外部仅英文元数据
  const tvbox = 'Credit: q215613905\nCommit: 89ec1b7504426b3f\nChangelog:\n```\n优化播放界面快进手势体验，修复部分片源切集后画面黑屏与字幕不同步问题，增强网络抖动时的自动重连能力。\n```';
  assert.equal(isChineseDominant(tvbox), true, '中文更新说明写在代码块内的日志应判定为中文主导');
}

// 9.6 4000 字按换行边界截断并清理末尾孤立标题
{
  const short = '## 说明\n- 完整内容';
  assert.equal(truncateAtLineBoundary(short, 4000), short);
  const lines = ['## 更新日志', '第一条完整更新说明内容。', '第二条完整更新说明内容。', '', '### Preview', '下一节详细内容'];
  const full = lines.join('\n');
  const limit = full.indexOf('### Preview') + '### Preview'.length;
  const cut = truncateAtLineBoundary(full, limit);
  assert.equal(cut, ['## 更新日志', '第一条完整更新说明内容。', '第二条完整更新说明内容。'].join('\n'));
  assert.ok(cut.length <= limit);
  const withTrailingHead = ['## Notes', 'Intro line.', '', '### Preview', 'Detailed preview text here.'].join('\n');
  const out = truncateAtLineBoundary(withTrailingHead, withTrailingHead.indexOf('### Preview') + 12);
  assert.doesNotMatch(out, /### Preview/, '末尾悬空的孤立标题应清理');
  assert.match(out, /Intro line\./, '不得在半句处硬切');
}

// 9.7 小写提交前缀硬约束不误伤 homepage 的 ## Fixes
{
  const prompt = buildInstTransPrompt('## Fixes\n- fix: resolve startup crash\n- perf: speed up indexing');
  assert.doesNotMatch(prompt, /fix:→fix:/, '不得把提交前缀放入专名/术语对照');
  assert.match(prompt, /【硬性要求】仅行首小写常规提交前缀（fix:、perf:）保持原样不翻译，章节标题（如 ## Fixes）照常译为中文/);
  assert.equal(pickGlossaryTerms('## Fixes\n- Fix: uppercase header').some((t) => t.startsWith('fix:→')), false, '大写 Fix: 不应被当作提交前缀');
}

// 9.8 MeiloX 贡献者章节、紧贴标题的 emoji 短码与嵌套方括号链接清洗
{
  const meilox = [
    '##:mega: 获取其他软件包',
    '- 修复启动错误',
    '',
    '###:fire: OpenWrtAction',
    '- @[dependabot[bot]](https://github.com/apps/dependabot) updated dependencies',
    '',
    '## Contributors',
    '- @alice made their first contribution',
  ].join('\n');
  const mx = cleanBody(meilox);
  assert.match(mx, /## 获取其他软件包/);
  assert.match(mx, /### OpenWrtAction/);
  assert.match(mx, /@dependabot\[bot\]/);
  assert.doesNotMatch(mx, /Contributors|:mega:|:fire:|dependabot\[bot\]\]\(/);
  assert.doesNotMatch(normalizeNote('## 修复内容\n- 修复崩溃\n\n## Thanks to our contributors\n- @alice'), /Thanks to our contributors/);
  assert.doesNotMatch(normalizeNote('## 修复内容\n- 修复崩溃\n\n## 贡献者\n- @alice'), /贡献者/);
}

// 9.9 术语表高频漏词
{
  const terms = pickGlossaryTerms('Manage secrets and rollback the docker image after smoke test. Breaking changes in container image.');
  for (const pair of ['secrets→密钥', 'breaking changes→破坏性变更', 'rollback→回滚', 'docker image→Docker 镜像', 'container image→容器镜像', 'smoke test→冒烟测试']) {
    assert.ok(terms.includes(pair), `术语表应命中 ${pair}`);
  }
  // 9.10 n8n <picture>/<source> 徽章标签、孤立 Full Changelog 行与品牌大小写保留
  assert.doesNotMatch(
    cleanBody('### Bug Fixes\n* fix bug\n\n<picture><source srcset="https://a.svg"></picture>\n\nFull Changelog'),
    /<picture|<source|Full Changelog/i
  );
  assert.ok(
    pickGlossaryTerms('Thank you for using daisyUI!', { repoName: 'daisyui' }).includes('daisyUI→daisyUI'),
    '项目品牌术语应保留源文大小写（daisyUI 而非小写 daisyui）'
  );
}

// 10. 模型路由、forceRefresh、术语表与去翻译腔 Prompt 回归
{
  const newTerms = pickGlossaryTerms(
    'Support pull requests, prewarm, prewarming, context menu, inbound, outbound, text-to-speech, speech-to-text, contact sheet.'
  );
  for (const pair of [
    'pull requests→PR', 'prewarm→预热', 'prewarming→预热', 'context menu→右键菜单',
    'inbound→入站', 'outbound→出站', 'text-to-speech→文本转语音',
    'speech-to-text→语音转文本', 'contact sheet→缩略图索引表',
  ]) {
    assert.ok(newTerms.includes(pair), `新词表应命中 ${pair}`);
  }
  assert.ok(!pickGlossaryTerms('Fixed a startup crash.').includes('prewarm→预热'), '未命中的术语不应注入');

  const prompt = buildInstTransPrompt('## BUG & Fix\n## Maintenance\n- respect system settings with `key` in config.yaml');
  assert.match(prompt, /配置文件\/YAML 中的 `key` 译为“配置项\/键”/);
  assert.match(prompt, /仅在加密、认证或安全语境下才译为“密钥”/);
  assert.match(prompt, /respect \/ honor 译为“遵循\/沿用\/生效”/);
  assert.match(prompt, /绝不直译为“尊重”/);
  assert.match(prompt, /“标签页”“右键菜单”“预热”/);
  assert.match(prompt, /“新增…、修复…、支持…”/);
  assert.match(prompt, /【硬性要求】保持客观精炼的技术日志语气：优先使用无主句（如“新增…、修复…、支持…”）或第二人称“你”，严禁使用敬语“您”/);
  assert.match(prompt, /## BUG & Fix/);
  assert.match(prompt, /## Maintenance/);
}

// 10a. GitHub 生态高频术语与 Release 标点排版规范
{
  const ghTermsA = pickGlossaryTerms(
    'pre-release workflow workflows runner runners artifact artifacts rebase cherry-pick security advisory advisory'
  );
  const ghTermsB = pickGlossaryTerms(
    'vulnerability vulnerabilities dependency dependencies checksum checksums submodule submodules'
  );
  for (const pair of [
    'pre-release→预发布版', 'workflow→工作流', 'workflows→工作流',
    'runner→运行器', 'runners→运行器', 'artifact→构建产物', 'artifacts→构建产物',
    'rebase→变基', 'cherry-pick→挑拣', 'security advisory→安全公告', 'advisory→安全公告',
    'vulnerability→漏洞', 'vulnerabilities→漏洞', 'dependency→依赖项', 'dependencies→依赖项',
    'checksum→校验和', 'checksums→校验和', 'submodule→子模块', 'submodules→子模块',
  ]) {
    assert.ok([...ghTermsA, ...ghTermsB].includes(pair), `GitHub 术语表应命中 ${pair}`);
  }
  assert.equal(ghTermsA.filter((t) => t.endsWith('→安全公告')).length, 2, 'security advisory 与 advisory 应分别命中且不重复');
  assert.ok(ghTermsA.indexOf('security advisory→安全公告') < ghTermsA.indexOf('advisory→安全公告'), '长短语应优先于单词');
  assert.ok(!pickGlossaryTerms('Fixed startup crash.').some((t) => t.startsWith('workflow→')), '未命中的新词不应注入');
  assert.equal(PROMPT_VERSION, 3, '词表扩充不应递增 PROMPT_VERSION');

  const fmtPrompt = buildInstTransPrompt('## Fixes\n- Update CI (PNG) dependencies');
  assert.match(fmtPrompt, /使用标准全角中文标点/);
  assert.match(fmtPrompt, /纯英文缩写括号用半角 \(\)/);
  assert.match(fmtPrompt, /中英文间适度留白/);
  assert.match(fmtPrompt, /原文标题或短条无句末标点时，译文不强行补句号/);
  assert.doesNotMatch(
    buildInstTransPrompt('A fast local-first engine.', { kind: 'summary' }),
    /使用标准全角中文标点/,
    '标点排版规范仅属 Release 更新日志约束'
  );
}

{
  const oldZh = '旧译文：已修复启动崩溃并提升了工作池稳定性。';
  const newZh = '新译文：修复启动崩溃并提升工作池稳定性。';
  const hash = simpleHash(shortSrc);
  const oldHit = { zh: oldZh, hash, model: DEFAULT_FALLBACK_MODEL, v: PROMPT_VERSION - 1 };
  let calls = 0;
  const { translateSmart } = createTranslator({
    requestIntervalMs: 0,
    fetchImpl: async () => { calls++; return sseResponse([frame(newZh), 'data: [DONE]\n\n']); },
  });
  const state = { translations: { 'rel:refresh': { ...oldHit } } };
  const res = await translateSmart(state, 'rel:refresh', shortSrc, 'org/repo v1', {}, { forceRefresh: true });
  assert.equal(calls, 1, 'forceRefresh 应跳过缓存直接调用翻译');
  assert.equal(res.zh, newZh);
  assert.equal(res.cached, false);
  assert.deepEqual(state.translations['rel:refresh'], {
    zh: newZh, hash, model: DEFAULT_MODEL, v: PROMPT_VERSION,
  }, '刷新成功应覆写缓存并写入 PROMPT_VERSION');

  const keptHit = { ...oldHit };
  const failState = { translations: { 'rel:refresh-fail': keptHit } };
  const { translateSmart: failTr } = createTranslator({
    requestIntervalMs: 0,
    fetchImpl: async () => failResponse(500),
  });
  assert.equal(
    await failTr(failState, 'rel:refresh-fail', shortSrc, 'org/repo v1', {}, { forceRefresh: true }),
    null,
    '刷新失败应返回 null'
  );
  assert.deepEqual(failState.translations['rel:refresh-fail'], keptHit, '刷新失败时原有效旧缓存必须完好保留');
}

// 11. 译前清洗补漏：空壳链接、加密/NFT 捐款墙、冗长致谢名单与标题多余空格
{
  const emptyLink = '## Release\n- 修复启动崩溃 [](https://opensea.io/collection/vless)\n[](https://example.com/badge)';
  assert.doesNotMatch(cleanBody(emptyLink), /\[\s*\]\(https?:\/\//, 'stripNoise 应清掉空文本 Markdown 链接');
  assert.doesNotMatch(normalizeNote('### 修复\n[](https://opensea.io/item/1)\n- 修复崩溃。'), /\[\s*\]\(https?:\/\//);

  // XTLS/Xray-core 真实捐款墙样本
  const xrayWall = [
    '紧急安全更新：由于 Linux 内核刚被爆出监听 IPv4 MPTCP 极易被远程拿 root，本版本默认关闭了 MPTCP 以显著减小攻击面，用户应尽快升级到该版本。',
    '',
    '### Collect a Project X NFT to support the development of Project X!',
    '',
    '[](https://opensea.io/item/ethereum/0x5ee362866001613093361eb8569d59c4141b76d1/1)',
    '',
    '- **TRX(Tron)/USDT/USDC: `TNrDh5VSfwd4RPrwsohr6poyNTfFefNYan`**',
    '- **TON: `UQApeV-u2gm43aC1uP76xAC1m6vCylstaN1gpfBmre_5IyTH`**',
    '- **BTC: `1JpqcziZZuqv3QQJhZGNGBVdCBrGgkL6cT`**',
    '- **ETH/USDT/USDC: `0xDc3Fe44F0f25D13CACb1C4896CD0D321df3146Ee`**',
    '- **Project X NFT: https://opensea.io/item/ethereum/0x5ee362866001613093361eb8569d59c4141b76d1/1**',
    '- **Related links: VLESS Post-Quantum Encryption, XHTTP: Beyond REALITY**',
  ].join('\n');
  const xrayClean = cleanBody(xrayWall);
  assert.match(xrayClean, /MPTCP/, '捐款墙清洗不得误伤正文');
  assert.doesNotMatch(xrayClean, /Collect a Project X NFT|opensea|TNrDh5VS|1JpqcziZ|0xDc3Fe44|Related links/i);
  assert.doesNotMatch(stripDonation(xrayWall), /Collect a Project X NFT|TNrDh5VS|opensea/i);
  const walletNote = '## Wallet support\n- Added support for ETH and BTC wallets in the settings dialog.\n- `0xDc3Fe44F0f25D13CACb1C4896CD0D321df3146Ee` is an example address in the docs.';
  assert.equal(stripDonation(walletNote), walletNote, '普通讨论钱包功能的正文不应被误删');

  // openGym 真实冗长致谢名单（>= 8 个 @username）
  const openGym = [
    '# openGym 1.4.7',
    '',
    '## Highlights',
    '- **Training max plans.** 5/3/1 and accumulation / intensification per exercise.',
    '',
    '## Before you update (self-hosting)',
    '- Nothing to change. New optional `REAL_IP_FROM` lets nginx trust X-Forwarded-For.',
    '',
    '## Thank you',
    '1.4.7 is built on your ideas, reports, translations and pull requests. Everyone is named in the changelog next to what they did:',
    '',
    '@00ReI0, @Abdaishere, @Alex-Keyes, @bash-hike, @Be-Woodw, @Borgna02, @casungo, @cdkooistra, @cestivan, @crazyserver',
    '',
    '- **Which one?** Not sure: Standard.',
  ].join('\n');
  assert.match(cleanBody(openGym), /Training max plans/);
  assert.match(cleanBody(openGym), /REAL_IP_FROM/);
  assert.doesNotMatch(cleanBody(openGym), /Thank you|@00ReI0|Which one\?/);
  assert.doesNotMatch(normalizeNote(openGym), /Thank you|@00ReI0/);
  assert.match(normalizeNote(openGym), /Training max plans/);

  // open-notebook 真实孤立短致谢（无列表、<= 160 字、无代码）
  const openNotebook = [
    '##  Security',
    '- Source processing now enforces the uploads-directory and URL checks in the background worker itself, so they apply on every path that processes a source.',
    '',
    '## Thanks',
    'This release is mostly community work. Thank you:',
  ].join('\n');
  assert.match(cleanBody(openNotebook), /Source processing now enforces/);
  assert.doesNotMatch(cleanBody(openNotebook), /## Thanks|Thank you:/);
  assert.doesNotMatch(normalizeNote(openNotebook), /## Thanks/);

  // Linkwarden 正常 ## Thanks!（> 160 字且 @ < 8）应保留
  const linkwarden = [
    '### Much better search',
    'Search is improved, a lot.',
    '',
    '## Thanks!',
    "Thanks to everyone using Linkwarden, reporting bugs, suggesting improvements, contributing to the project, responsibly disclosing security issues, and supporting its development.",
    '',
    "If you'd like to try Linkwarden without dealing with server setup and maintenance, our **Cloud offering** is the easiest way to get started.",
    '',
    'We hope you enjoy the latest Linkwarden updates!',
  ].join('\n');
  assert.match(cleanBody(linkwarden), /## Thanks!/);
  assert.match(cleanBody(linkwarden), /Cloud offering/);
  assert.match(normalizeNote(linkwarden), /## Thanks!/);

  assert.equal(normalizeNote('###  错误修复\n- 修复启动崩溃。'), '### 错误修复\n- 修复启动崩溃。');
}

// 12. 双语拆分补漏：yetone/magpie、zjssun/TradeMirror 与 TikTools 反向保护
{
  const magpie = [
    '### Usage',
    '- In usage, showing a line again or hiding a row no longer shifts the next one from where it was.',
    '',
    '### Install',
    '',
    'Download from usemagpie.ai, or `curl -fsSL https://usemagpie.ai/install.sh | sh`. An installed magpie updates itself.',
    '',
    '- **macOS (Apple Silicon):** `magpie-darwin-arm64.dmg`',
    '- **Windows:** `magpie-windows-amd64.exe`',
    '',
    '### 用量',
    '- 在使用中，再次显示一行或隐藏一行不再使下一行偏离原本位置（#2276、#3414）。',
    '',
    '### 安装',
    '',
    '从 usemagpie.ai 下载，或运行 `curl -fsSL https://usemagpie.ai/install.sh | sh`。已安装的 magpie 会自动更新。',
    '',
    '---',
    'The same release, and the feed magpie updates from: https://github.com/yetone/magpie-releases/releases/tag/v0.1.7917',
  ].join('\n');
  const mp = splitBilingual(magpie);
  assert.ok(mp, 'yetone/magpie v0.1.7917 式短上下双语镜像应成功拆分');
  assert.match(mp.zh, /### 用量/, '应保留紧邻中文正文的中文标题');
  assert.match(mp.zh, /### 安装/);
  assert.match(mp.zh, /再次显示一行或隐藏一行/);
  assert.doesNotMatch(mp.zh, /### Usage|### Install|showing a line again/);
  assert.match(mp.en, /### Usage/);
}
{
  const tradeMirror = [
    '- **2026-08-04 — 整体优化与功能增强 / General Improvements and Feature Enhancements**',
    '  - 复盘图表增加指标功能，目前支持指标有SMA、EMA、BOLL、RSI、MACD、ATR。',
    '    Added indicator functionality to replay charts, currently supporting indicators such as SMA, EMA, BOLL, RSI, MACD, and ATR.',
    '  - 用户可以选择图表时区，以适配不同经纪商的服务器时区。',
    '    Users can select the chart timezone to accommodate different broker server timezones.',
    '  - 优化复盘图表中的交易标签样式。',
    '    Improved the styling of trade labels in replay charts.',
    '  - 在“交易记录”中新增“复盘全部”和“删除全部”按钮。',
    '    Added “Review All” and “Delete All” buttons to Trade Records.',
  ].join('\n');
  const tm = splitBilingual(tradeMirror);
  assert.ok(tm, 'zjssun/TradeMirror v1.2 式逐条缩进英中对照应成功拆分');
  assert.match(tm.zh, /- \*\*2026-08-04 — 整体优化与功能增强\*\*/, '加粗双语标题应只保留中文侧');
  assert.match(tm.zh, /复盘图表增加指标功能/);
  assert.doesNotMatch(tm.zh, /Added indicator functionality|Review All|General Improvements/);
  assert.equal(tm.en, tradeMirror);
}
{
  const tikTools = [
    '## English settings / 英文设置',
    '',
    'TikTools **0.4.1 / versionCode 6** addresses #1.',
    '',
    '- Open **Overview → App language** and choose **Follow system**, **English**, or **简体中文**. This also syncs with Android 13+ system app-language settings.',
    '- Settings pages, the map, 23 region names, 46 city names, device preset labels and validation messages support English and Simplified Chinese.',
    '- Existing module parameters, custom names, TikTok locale overrides and translation target settings are preserved.',
    '',
    '在“概览 → 界面语言”切换跟随系统、English 或简体中文。设置页、地图、预设名称和校验提示支持中英双语；原参数和功能开关保留。',
    '',
    'Tested on Redmi K40 / Android 17: all six English pages, the language picker in both directions, restart persistence, English preset dialogs and city search, map selection after locale changes, and 1.3× font size.',
    '',
    'This update covers the settings app and map. It adds no new target-app support. Online map loading, media saving and long-term operation were not revalidated in this run. See testing notes.',
    '',
    'Source and usage · Privacy',
  ].join('\n');
  assert.equal(splitBilingual(tikTools), null, 'TikTools 式 1 段短中文摘要 + 大段英文说明不应被误拆');
}

// 13. 垂类领域动态微词表与禁“您”硬约束
{
  const proxyCtx = { category: '代理 / 客户端', categoryKey: 'proxy', topics: ['mihomo', 'clash'] };
  const proxySrc = 'Support fake-ip, dialer-proxy, split-tunnel and tailnet with inbound/outbound rules.';
  const proxyTerms = pickGlossaryTerms(proxySrc, proxyCtx);
  for (const pair of [
    'fake-ip→Fake-IP', 'dialer-proxy→前置代理(dialer-proxy)', 'split-tunnel→分流',
    'tailnet→Tailnet', 'inbound→入站', 'outbound→出站',
  ]) {
    assert.ok(proxyTerms.includes(pair), `代理领域应注入 ${pair}`);
  }
  const plainTerms = pickGlossaryTerms(proxySrc, { categoryKey: 'dev', lang: 'TypeScript', topics: ['cli'] });
  for (const pair of [
    'fake-ip→Fake-IP', 'dialer-proxy→前置代理(dialer-proxy)', 'split-tunnel→分流', 'tailnet→Tailnet',
  ]) {
    assert.ok(!plainTerms.includes(pair), `普通项目不应注入 ${pair}`);
  }
  assert.ok(pickGlossaryTerms('Enable fake-ip mode.', { topics: ['sing-box'] }).includes('fake-ip→Fake-IP'));
  assert.ok(pickGlossaryTerms('Fix split-tunnel routing.', { categoryKey: 'network' }).includes('split-tunnel→分流'));

  const rustTerms = pickGlossaryTerms('Publish the crate and update crates in the workspace.', { lang: 'Rust' });
  assert.ok(rustTerms.includes('crate→crate') && rustTerms.includes('crates→crate'), 'Rust 项目应消灭“板条箱”');
  assert.ok(!pickGlossaryTerms('Publish the crate.', { lang: 'TypeScript' }).includes('crate→crate'));

  const androidTerms = pickGlossaryTerms('Room database with Material You and a splash screen.', {
    lang: 'Kotlin', topics: ['android'],
  });
  assert.ok(androidTerms.includes('Room→Room'), '大写 Jetpack Room 应注入');
  assert.ok(androidTerms.includes('Material You→Material You') && androidTerms.includes('splash screen→启动页'));
  assert.ok(!pickGlossaryTerms('Book a room in the app.', { lang: 'Kotlin', topics: ['android'] }).includes('Room→Room'), '小写 room 不应触发 Room→Room');
  assert.doesNotMatch(buildInstTransPrompt('Fix lowercase room layout.', { lang: 'Kotlin', topics: ['android'] }), /Room→Room/);
  assert.match(buildInstTransPrompt('Fix Room database migrations.', { lang: 'Kotlin', topics: ['android'] }), /Room→Room/);

  const aiTerms = pickGlossaryTerms('Improve prompt handling, embedding quality and agent tool calling.', {
    categoryKey: 'ai', topics: ['llm'],
  });
  for (const pair of ['prompt→提示词', 'embedding→向量嵌入', 'agent→智能体', 'tool calling→工具调用']) {
    assert.ok(aiTerms.includes(pair), `AI 领域应注入 ${pair}`);
  }
  assert.ok(!pickGlossaryTerms('Improve prompt handling.', { categoryKey: 'dev', lang: 'Go', topics: ['cli'] }).includes('prompt→提示词'));
  assert.ok(pickGlossaryTerms('Share stories with friends.', { categoryKey: 'social' }).includes('stories→快拍'));
  assert.ok(proxyTerms.length <= 18, '术语注入总数不得超过 MAX_GLOSSARY_TERMS');

  const relPrompt = buildInstTransPrompt('新增功能', { category: '代理 / 客户端', repoFull: 'org/mihomo', lang: 'Go' });
  assert.match(relPrompt, /所属领域 代理 \/ 客户端/);
  assert.match(relPrompt, /【硬性要求】保持客观精炼的技术日志语气.*严禁使用敬语“您”/);
  assert.match(relPrompt, /第二人称“你”/);
  assert.doesNotMatch(relPrompt, /您可以…您的…请您…/);

  const sumPrompt = buildInstTransPrompt('A proxy client with fake-ip and split-tunnel support.', {
    kind: 'summary', repoFull: 'org/mihomo', repoName: 'mihomo',
    category: '代理 / 客户端', lang: 'Go', topics: ['mihomo'],
  });
  assert.match(sumPrompt, /所属领域 代理 \/ 客户端；主要语言 Go/);
  assert.match(sumPrompt, /严禁使用敬语“您”/);
  assert.match(sumPrompt, /fake-ip→Fake-IP/);

  const refinePrompt = buildInstTransPrompt('一个开源自托管的个人 AI 卡片笔记工具，支持多端同步，欢迎 Star 收藏……', {
    kind: 'summary-refine', repoFull: 'blinkospace/blinko', repoName: 'blinko',
    category: '笔记 / 随手记与日记', lang: 'TypeScript', topics: [],
  });
  assert.match(refinePrompt, /中文简介精炼为一句简洁说明/);
  assert.match(refinePrompt, /不超过 38 字/);
  assert.match(refinePrompt, /核心项目名称与主要用途/);
  assert.match(refinePrompt, /省略冗长的工具\/格式枚举清单/);
  assert.match(refinePrompt, /严禁使用敬语“您”/);
  assert.match(refinePrompt, /不杜撰源文没有的功能/);
}

// 13a. summary-refine 模式允许中文进入 translateSmart 并产出精炼一句
{
  const zhSource = 'QD [v20261108] —— HTTP请求定时任务自动执行框架 base on HAR Editor and Tornado Server，欢迎 Star 收藏……';
  const zhRefined = '基于 HAR 模板自动执行 HTTP 定时与签到任务的框架。';
  const calls = [];
  const { translateSmart } = createTranslator({
    requestIntervalMs: 0,
    fetchImpl: async (_url, opts) => {
      const body = JSON.parse(opts.body);
      calls.push(body.messages[0].content);
      return sseResponse([frame(zhRefined), 'data: [DONE]\n\n']);
    },
  });
  const result = await translateSmart({}, 'site-desc:qd-today/qd', zhSource, 'qd-today/qd/site-desc', {
    kind: 'summary-refine', repoFull: 'qd-today/qd', repoName: 'qd', lang: 'Python',
  });
  assert.equal(result?.zh, zhRefined, 'summary-refine 应允许中文源文进入模型精炼');
  assert.equal(calls.length, 1);
  assert.match(calls[0], /不超过 38 字/);
  const skipped = await translateSmart({}, 'site-desc:qd-today/qd-ordinary', zhSource, 'qd-today/qd/site-desc', {
    kind: 'summary', repoFull: 'qd-today/qd', repoName: 'qd',
  });
  assert.equal(skipped, null, '普通 summary 模式仍应跳过中文主导文本');
}

// 14. 首页简介：完整英文先译后截断、Emoji 清洗与旧版缓存自动刷新/失败回退
{
  assert.equal(
    plainProjectDescription('⚡️⚡️⚡️ Fast 🌼 🌼 🚀 proxy toolkit'),
    'Fast proxy toolkit',
    'plainProjectDescription 应清洗开头与正文中的 Emoji'
  );
  assert.doesNotMatch(
    plainProjectDescription('⚡️⚡️⚡️ Fast 🌼 🌼 🚀 proxy toolkit'),
    /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE00}-\u{FE0F}]/u
  );
  assert.equal(
    plainProjectDescription('  QD  [v20261108]  ——   HTTP请求定时任务自动执行框架  '),
    'QD —— HTTP请求定时任务自动执行框架',
    'plainProjectDescription 应移除方括号版本号并收敛连续空白'
  );
  assert.equal(needsSummaryRefinement('轻量、快速的开源自托管书签管理工具。'), false);
  assert.equal(needsSummaryRefinement('一个开源自托管的个人 AI 卡片笔记与知识管理工具，支持多端同步、语义搜索、标签归档与团队协作。'), true);
  assert.equal(needsSummaryRefinement('批量下载微信公众号文章…'), true);
  assert.equal(needsSummaryRefinement('HTTP请求定时任务自动执行框架 base on HAR Editor'), true);
  assert.equal(needsSummaryRefinement('基于 HAR 模板的自动签到框架，base on Python 与 Tornado Server'), true);

  const desc = 'A lightweight local-first toolkit for creative coding and generative art, offering a fast preview canvas, deterministic rendering, GPU-accelerated shaders, instant hot reload, and a tiny plugin API for building interactive visual experiments on desktop and web.';
  assert.ok(desc.length > 150);
  const full = 'zzz-probe/summary-refresh';
  assert.equal(curatedProjectSummary(full), undefined);
  const project = { full, desc, lang: 'TypeScript', topics: ['cli', 'web'] };
  const zhResult = '一个面向创意编程与生成艺术的本地轻量工具箱，提供快速预览画布、确定性渲染与着色器加速。';
  const calls = [];
  const spyTr = async (_s, key, text, _label, context, options) => {
    calls.push({ key, text, context, options });
    return { zh: zhResult, cached: false, model: DEFAULT_MODEL };
  };

  const freshState = { siteSummaries: {}, translations: {} };
  const p1 = { ...project };
  await prepareProjectSummaries([p1], freshState, { translateSmart: spyTr });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].key, `site-desc:${full}`);
  assert.equal(calls[0].text, desc, '150+ 字符英文简介应完整传入，不得提前按 100 字符硬切加 …');
  assert.doesNotMatch(calls[0].text, /…/);
  assert.equal(calls[0].options.forceRefresh, true, '无 v 版本号的英文简介同样满足 needsRefresh');
  assert.equal(calls[0].context.kind, 'summary');
  assert.equal(calls[0].context.lang, 'TypeScript');
  assert.ok(calls[0].context.category && calls[0].context.categoryKey && Array.isArray(calls[0].context.topics));
  assert.equal(freshState.siteSummaries[full].v, PROMPT_VERSION);
  assert.doesNotMatch(p1.summary, /…/);

  const staleCache = { description: desc, summary: '旧版截断机翻简介…', refreshAfter: Date.now() + 86400000 };
  const staleState = { siteSummaries: { [full]: { ...staleCache } }, translations: {} };
  calls.length = 0;
  const p2 = { ...project };
  await prepareProjectSummaries([p2], staleState, { translateSmart: spyTr });
  assert.equal(calls.length, 1, '旧版缺 v 缓存应自动触发刷新');
  assert.equal(calls[0].options.forceRefresh, true, '旧版缺 v 缓存必须传入 forceRefresh');
  assert.equal(staleState.siteSummaries[full].v, PROMPT_VERSION);
  assert.notEqual(p2.summary, staleCache.summary);

  const failState = { siteSummaries: { [full]: { ...staleCache } }, translations: {} };
  const p3 = { ...project };
  await prepareProjectSummaries([p3], failState, { translateSmart: async () => null });
  assert.equal(p3.summary, staleCache.summary, '刷新失败应回退保留原 cached.summary');
  assert.deepEqual(failState.siteSummaries[full], staleCache, '刷新失败不应覆写旧缓存');

  const zhCalls = [];
  const pZh = {
    full: 'zzz-probe/zh-summary',
    desc: '⚡️⚡️⚡️ 一个面向本地开发的轻量代理客户端，🌼 🌼 🚀 支持多协议分流与规则订阅，提供简洁的桌面界面与自动更新能力。',
    lang: 'TypeScript', topics: [],
  };
  await prepareProjectSummaries([pZh], { siteSummaries: {}, translations: {} }, {
    translateSmart: async (...args) => { zhCalls.push(args); return null; },
  });
  assert.equal(zhCalls.length, 1, '超长中文简介应触发 summary-refine 精炼');
  assert.equal(zhCalls[0][4].kind, 'summary-refine');
  assert.equal(zhCalls[0][2], plainProjectDescription(pZh.desc), '应传入完整源文而非短截断');
  assert.doesNotMatch(pZh.summary, /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}]/u);

  const shortZhCalls = [];
  const pShortZh = {
    full: 'zzz-probe/zh-short-summary',
    desc: '轻量、快速的开源自托管书签管理工具。',
    lang: 'Python', topics: [],
  };
  await prepareProjectSummaries([pShortZh], { siteSummaries: {}, translations: {} }, {
    translateSmart: async (...args) => { shortZhCalls.push(args); return null; },
  });
  assert.equal(shortZhCalls.length, 0, '简洁中文主导简介不应触发精炼或翻译');

  const longZhDesc = '一个开源自托管的个人 AI 卡片笔记与知识管理工具，支持多端同步、语义搜索与标签归档，欢迎 Star 收藏……';
  const pRefine = { full: 'zzz-probe/zh-refine', desc: longZhDesc, lang: 'TypeScript', topics: [] };
  const refineCalls = [];
  const refined = '开源自托管的个人 AI 卡片笔记与知识管理工具。';
  const refineState = { siteSummaries: {}, translations: {} };
  await prepareProjectSummaries([pRefine], refineState, {
    translateSmart: async (...args) => { refineCalls.push(args); return { zh: refined, cached: false, model: DEFAULT_MODEL }; },
  });
  assert.equal(refineCalls.length, 1);
  assert.equal(refineCalls[0][4].kind, 'summary-refine');
  assert.equal(pRefine.summary, refined);

  const pRefineFail = { full: 'zzz-probe/zh-refine-fail', desc: longZhDesc, lang: 'TypeScript', topics: [] };
  await prepareProjectSummaries([pRefineFail], { siteSummaries: {}, translations: {} }, {
    translateSmart: async () => null,
  });
  assert.equal(pRefineFail.summary, shortProjectDescription(plainProjectDescription(longZhDesc)), '精炼失败应安全回退到 shortProjectDescription(source)');
}

// 15. 译前/译后闭单标记、纯署名归因括号与尾部署名清洗
{
  const cases = [
    ['- 修复启动崩溃 (ba4a328), closes #2284', /修复启动崩溃/, /(?:ba4a328|closes|#2284)/],
    ['- feat(ui): add dark mode (#18766, #18781, @ntindle)', /- feat(?:\(ui\))?: add dark mode/, /#18766|#18781|@ntindle/],
    ['- 支持快捷设置磁贴 (#197, by @huecoder)', /支持快捷设置磁贴/, /#197|@huecoder/],
    ['- Fix startup crash by @Karim Masmoudi', /Fix startup crash/, /Karim|Masmoudi/],
    ['- 优化性能 by @肆意妄为', /优化性能/, /肆意妄为/],
    ['- 修复崩溃 (closes #19) fixes #123', /修复崩溃/, /closes|fixes|#19|#123/],
    ['- 优化同步逻辑，关闭了 #2284，解决了 #19', /优化同步逻辑/, /关闭了|解决了|#2284|#19/],
    ['- 重构配置 (#180 by @the-phuctran, #345 by @suningnet; feedback #144, #251)', /重构配置/, /the-phuctran|suningnet|feedback|#180|#345|#144|#251/],
    ['- 新增快拍（#18766、#18781、@ntindle）', /新增快拍/, /#18766|@ntindle/],
  ];
  for (const [src, keep, drop] of cases) {
    assert.match(cleanBody(src), keep, `cleanBody 应保留实质内容: ${src}`);
    assert.doesNotMatch(cleanBody(src), drop, `cleanBody 应清理元信息: ${src}`);
    assert.match(normalizeNote(src), keep, `normalizeNote 应保留实质内容: ${src}`);
    assert.doesNotMatch(normalizeNote(src), drop, `normalizeNote 应清理元信息: ${src}`);
  }
  const technical = '- 支持 (ARM: 平台架构，needs GTK 3) 与 `示例 (#123)` 及 `by @Karim Masmoudi`';
  assert.equal(cleanBody(technical), technical, '技术说明括号与反引号内代码不得误伤');
  assert.equal(normalizeNote(technical), technical);
}

// 16. 译后排版精修：不可见修饰符、空白收敛、尾注哈希/署名/裸编号、标题前空行与站点展示清洗
{
  assert.equal(normalizeNote('- 修复启动崩溃\u200D\uFE0F\u20E3'), '- 修复启动崩溃', '应清理 emoji 剥离后残余的不可见修饰符');
  assert.equal(
    normalizeNote('-  新增功能\n>  引用说明\n1.  有序条目\n  -  缩进条目'),
    '- 新增功能\n> 引用说明\n1. 有序条目\n  - 缩进条目',
    '列表符与引用符后的连续多空格应收敛为单空格并保留缩进'
  );
  assert.equal(
    normalizeNote(' 新增功能\n 网站 |  Discord'),
    '新增功能\n网站 | Discord',
    '行首孤立单空格与正文内部连续多空格应清理'
  );
  const codeAndTable = [
    '```js',
    'const a = 1;   // 保留多余空格',
    '```',
    '| 名称 |  说明 |',
    '| --- | --- |',
    '| `a  b` | 值 |',
  ].join('\n');
  assert.equal(normalizeNote(codeAndTable), codeAndTable, '代码块与 Markdown 表格及反引号代码不得被空白收敛破坏');
  assert.equal(normalizeNote('- 修复启动崩溃 (`4f44962`)'), '- 修复启动崩溃', '应清理行尾反引号短哈希括号');
  assert.equal(normalizeNote('- 修复启动崩溃（`4f44962`）'), '- 修复启动崩溃');
  assert.equal(
    normalizeNote('- 修复启动崩溃 (2703370e) (a04b7553) (4f6cd60e)'),
    '- 修复启动崩溃',
    '应清理行尾连续多个短哈希括号'
  );
  assert.equal(normalizeNote('- 优化同步逻辑 via @PandaQuQ @NEORUAA'), '- 优化同步逻辑', '应清理行尾串联 via @user');
  assert.equal(normalizeNote('- 修复了启动崩溃 #221'), '- 修复了启动崩溃', '应清理行尾裸 PR/Issue 编号');
  assert.equal(normalizeNote('- 修复了启动崩溃 #195 #197'), '- 修复了启动崩溃', '应清理行尾串联裸编号');
  assert.equal(normalizeNote('更新说明 · 详情 · #6'), '更新说明 · 详情', '清理裸编号后不得残留悬空分隔符');
  assert.equal(normalizeNote('1. 修复了 Issue #3'), '1. 修复了 Issue #3', '不得误伤 Issue #3 主语');
  assert.equal(normalizeNote('支持 PR #105 的合并流程'), '支持 PR #105 的合并流程');
  assert.equal(normalizeNote('- 修复启动崩溃 by alice'), '- 修复启动崩溃', '应清理中文行尾无 @ 署名');
  assert.equal(normalizeNote('Fixed startup crash by alice'), 'Fixed startup crash by alice', '英文句子不得误删 by 署名');
  const sha40 = 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2';
  assert.equal(normalizeNote(`- 修复启动崩溃\n源码提交：${sha40}`), '- 修复启动崩溃', '应清理 GitHub 自动提交元数据行');
  assert.equal(
    normalizeNote('- 修复启动崩溃\n### 新增功能\n- 新增快捷设置'),
    '- 修复启动崩溃\n\n### 新增功能\n- 新增快捷设置',
    '紧接正文的 Markdown 标题前应自动补空行'
  );
  assert.equal(normalizeNote('### 标题一\n- 内容\n### 标题二\n- 内容'), '### 标题一\n- 内容\n\n### 标题二\n- 内容');

  const displayCleaned = buildSiteData([{
    full: 'star/clean', url: 'https://github.com/star/clean', desc: 'Demo', lang: 'Rust', topics: [], stars: 1,
    latest: { tag: 'v1', published_at: '2026-12-09T00:00:00Z', zh: ' 新增功能\n### 标题\n- 内容', body: 'EN  RAW' },
    releases: [
      { tag: 'v1', published_at: '2026-12-09T00:00:00Z', zh: ' 新增功能\n### 标题\n- 内容', body: 'EN  RAW' },
      { tag: 'v0', published_at: '2026-11-09T00:00:00Z', body: '  Raw  note  ' },
    ],
  }], [], new Date('2026-12-09T05:30:00Z'));
  const [r1, r0] = displayCleaned.all[0].releases;
  assert.equal(r1.zh, '新增功能\n\n### 标题\n- 内容', 'buildSiteData 应清洗输出译文');
  assert.equal(r1.body, 'EN  RAW', '双语项目原文内容应原样保留');
  assert.equal(r0.body, 'Raw note', '仅原文日志也应应用展示清洗');
}

// 17. 译后中文日志排版精修：松散列表、校验哈希/孤立残词、中英镜像与无效中文缓存回退
{
  assert.equal(
    normalizeNote('- 修复启动崩溃\n\n- 新增缓存开关\n\n\n- 优化同步速度'),
    '- 修复启动崩溃\n- 新增缓存开关\n- 优化同步速度',
    '相邻无序列表项之间仅有空行时应收紧'
  );
  assert.equal(
    normalizeNote('1. 第一步\n\n2. 第二步\n\n3. 第三步'),
    '1. 第一步\n2. 第二步\n3. 第三步',
    '相邻有序列表项之间仅有空行时应收紧'
  );
  const fencedList = '```md\n- 条目一\n\n- 条目二\n```';
  assert.equal(normalizeNote(fencedList), fencedList, '代码块内松散列表不得收紧');

  assert.equal(
    normalizeNote('修复启动崩溃。\n**SHA-256:** `c5ad5fba759facc3f992890324f352f3cb92a361298bc35636ad91d93dd75767`\nFull comparison'),
    '修复启动崩溃。',
    '整行 SHA-256 与孤立 Full comparison 应清除'
  );
  assert.doesNotMatch(
    normalizeNote([
      '更新说明。',
      'APK SHA-256：a68d6925bd0d040aa60b7de170a511c4eafea8665a36f688be170ff828e02108',
      'NIGHTLY.json SHA256：8af46e79f7c2a0d94c7c8819a2347d5e65d62e67f1a0b2c3d4e5f60718293a4',
      '- `sha256:ac1a9ead4567890abcdef1234567890abcdef1234567890abcdef1234567890abcd`',
      'Compare changes',
      'View full changelog',
    ].join('\n')),
    /a68d6925|8af46e79|ac1a9ead|Compare changes|View full changelog/,
    '各类单行校验哈希与孤立对比残词应清除'
  );

  const financeMcp = [
    '## 5.6.0 · 历史数据、财报版本和行情口径',
    '',
    '- **按时间重放财报。** `finance-snapshot append` 将获准留存的版本追加到本地加密档案。',
    '',
    '### 迁移提示 / Migration',
    '',
    'A 股日线省略 `adjust` 恢复 v5.0.1 行为：Tushare 因子齐全才前复权，聚源返回原价，Qveris 标明未知。需要前复权的调用请显式传入 `adjust: "qfq"`。默认不启用付费扩展或自动采集。',
    '',
    'For A-share daily prices, request `adjust: "qfq"` explicitly when forward-adjusted prices are required. Unspecified adjustment restores v5.0.1 source defaults. Backward adjustment starts at the first visible session. See the English README.',
    '',
    '### Validation',
    '',
    'Node 20 and 22: 518 tests passed on each. Evaluation and coverage separate public filing and constituent replays from live provider checks.',
    '',
    '**SHA-256:** `c5ad5fba759facc3f992890324f352f3cb92a361298bc35636ad91d93dd75767`',
    '',
    'Full comparison',
  ].join('\n');
  const financeOut = normalizeNote(financeMcp);
  assert.match(financeOut, /### 迁移提示\n/, '双语标题应收窄为中文侧');
  assert.doesNotMatch(financeOut, /Migration|For A-share daily prices/);
  assert.match(financeOut, /### Validation\n\nNode 20 and 22: 518 tests passed/, '独立英文标题章节必须完整保留');
  assert.doesNotMatch(financeOut, /c5ad5fba|Full comparison/);

  const astrBot = [
    '本次更新修复了 OneBot v11 重连、历史消息缺失与流式响应截断问题，并优化了启动性能与敏感信息脱敏，改进插件卡片与详情页体验。',
    '',
    'v4.30.0 introduced many changes to improve stability, plugin management, startup performance and sensitive information redaction across the dashboard and provider layers.',
    '',
    '- 修复个人微信二维码登录时的数字验证码校验。',
  ].join('\n');
  assert.doesNotMatch(normalizeNote(astrBot), /v4\.30\.0 introduced many changes/, '中文主日志后的英文镜像段应剔除');
  assert.match(normalizeNote(astrBot), /修复个人微信二维码登录/);

  const winShun = 'Win顺 0.99.34 可以用桌面快捷方式的名字找到合并后的应用。桌面盒子可选用文件管理器打开子文件夹，截图时拖动选区里的空心圆就能调圆角。WinShun 0.99.34 keeps shortcut names searchable, lets Desktop Boxes open subfolders in your file manager and adds draggable corner controls to screenshots.';
  assert.equal(
    normalizeNote(winShun),
    'Win顺 0.99.34 可以用桌面快捷方式的名字找到合并后的应用。桌面盒子可选用文件管理器打开子文件夹，截图时拖动选区里的空心圆就能调圆角。',
    '单行同行英文镜像摘要应截除，保留中文摘要'
  );

  const fallback = buildSiteData([{
    full: 'star/chordvox', url: 'https://github.com/star/chordvox', desc: 'Demo', lang: 'Rust', topics: [], stars: 1,
    latest: { tag: 'v1', published_at: '2026-12-09T00:00:00Z', zh: 'Installer package list\nApp-x64.exe', body: '  Install package  ' },
    releases: [{ tag: 'v1', published_at: '2026-12-09T00:00:00Z', zh: 'Installer package list\nApp-x64.exe', body: '  Install package  ' }],
  }], [], new Date('2026-12-09T05:30:00Z'));
  assert.equal(fallback.all[0].releases[0].zh, null, '纯英文安装包列表不应作为中文译文缓存');
  assert.equal(fallback.all[0].releases[0].body, 'Install package', '回退后应展示清洗后的原文');

  const passwallAndArgus = normalizeNote([
    '**简体中文** · 繁體中文 · **English** · Español · Deutsch · 日本語 · 한국어 · Français · Русский · Türkçe · Português (Brasil) · Italiano',
    '',
    '### OpenWrtAction —— 集成 Passwall 的 CI 固件 / Ready-to-use firmware with Passwall',
    '- 支持官方 OpenWrt 固件，刷入即用，提供稳定的多协议分流能力与在线升级支持。',
    ':warning: 请将 /path/to/package 替换为实际下载的软件包路径。',
    '### eBPF 透明入站（Linux / Android）',
    '- 放行的私有网段自动从路由中排除。',
  ].join('\n'));
  assert.doesNotMatch(passwallAndArgus, /Español|Português/, '多语种切换导航行应整行清理');
  assert.match(passwallAndArgus, /### OpenWrtAction —— 集成 Passwall 的 CI 固件\n/, '含英文专有名词的双语标题应收窄为中文侧');
  assert.doesNotMatch(passwallAndArgus, /Ready-to-use|:warning:/, '英文镜像侧与正文 :warning: 短码应清理');
  assert.match(passwallAndArgus, /### eBPF 透明入站（Linux \/ Android）/, '括号内平台斜杠不应被误判为双语标题');

  const phoneboxLong = 'phonebox 将旧安卓手机变为 Windows、Linux 和 macOS 的桌面控制面板与触控台，提供 160 多个小组件和 35 个模板，涵盖 PC 状态、AI 编码配额与会话、媒体、智能家居与自动化功能，支持 25 种语言。';
  const cutSummary = shortProjectDescription(phoneboxLong);
  assert.ok(cutSummary.endsWith('…') && !cutSummary.includes('智能家…'), `中文长简介截断应在分句标点收口，不得半截切词：${cutSummary}`);
  assert.equal(cutSummary, 'phonebox 将旧安卓手机变为 Windows、Linux 和 macOS 的桌面控制面板与触控台，提供 160 多个小组件和 35 个模板，涵盖 PC 状态、AI 编码配额与会话、媒体…');
}

console.log('核心单元测试通过：中文判定、译文质检、噪音清洗、双语拆分、nightly 过滤、状态裁剪 GC、数据瘦身、排版精修与 B 站 SSE 翻译管线');
