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
assert.equal(needsTranslation('v1.2.3'), false);

// 2. 译文校验
assert.equal(isTranslationValid('Added dark mode support for desktop clients.', '为桌面客户端新增深色模式支持。'), true);
assert.equal(isTranslationValid('Added dark mode support.', 'Added dark mode support.'), false);
assert.equal(isTranslationValid('Added dark mode support.', '   '), false);
assert.equal(isTranslationValid('新機能を追加しました。', '新機能を追加しました。'), false);
assert.equal(isTranslationValid('Fixed crash on startup.', 'クラッシュを修正しました。起動時の問題を解決しました。'), false);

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
assert.ok(!('rel:124' in mockState.translations), '应统一清理历史 rel:* 机翻缓存');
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

console.log('核心单元测试通过：中文判定、噪音清洗、双语拆分、nightly 过滤、状态裁剪 GC 与数据瘦身');
