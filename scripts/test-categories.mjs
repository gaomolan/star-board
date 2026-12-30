#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { CAT_ORDER, CAT_LABELS, classifyProject } from './categories.mjs';
const state = JSON.parse(readFileSync(new URL('../state.json', import.meta.url), 'utf8'));
const repos = state.repos || {};
const names = Object.keys(repos);
assert.ok(names.length > 0, 'state.json 中没有仓库记录');
assert.ok(names.length >= 240, `有效仓库数量异常偏少：${names.length}`);

const counts = Object.fromEntries(CAT_ORDER.map((key) => [key, 0]));
const review = [];
for (const full of names) {
  const repo = repos[full] || {};
  const result = classifyProject(full, repo.desc || '', repo.lang || '', repo.topics || []);
  assert.ok(CAT_ORDER.includes(result.primary), `${full} 的主分类无效：${result.primary}`);
  assert.ok(Array.isArray(result.tags), `${full} 的辅助标签必须是数组`);
  assert.equal(new Set(result.tags).size, result.tags.length, `${full} 的辅助标签存在重复`);
  counts[result.primary]++;
  if (result.confidence === 'review') review.push(full);
}
assert.equal(counts.other, 0, '不应存在 other（待复核）项目');
assert.equal(review.length, 0, '不应存在待复核项目');

// 针对曾发现的误分类设定回归测试。
const cases = [
  ['TG-Twilight/AWAvenue-Ads-Rule', 'rules'],
  ['rootSunc/CNEquity', 'finance'],
  ['zhanghai/MaterialFiles', 'system'],
  ['gedoor/legado', 'reading'],
  ['DIYgod/RSSHub', 'reading'],
  ['liuran001/mihomo', 'proxy'],
  ['Microsoft/PowerToys', 'system'],
  ['ShareX/ShareX', 'efficiency'],
  ['example/trademark-generator', 'other'],
  ['example/stockholm-weather', 'other'],
  ['example/quant-trading-dashboard', 'finance'],
  ['example/gpt-agent-tool', 'ai'],
  ['sissbruecker/linkding', 'knowledge'],
  ['n8n-io/n8n', 'efficiency'],
  ['HughRyu/SignMate', 'efficiency'],
];
for (const [full, expected] of cases) {
  const repo = repos[full] || {};
  const result = classifyProject(full, repo.desc || '', repo.lang || '', repo.topics || []);
  assert.equal(result.primary, expected, `${full} 预期分类 ${expected}，实际为 ${result.primary}`);
}
// 验证未人工标注的新 Star 也能自动推断出与既有词表一致的二级分类
assert.equal(classifyProject('sissbruecker/linkding', repos['sissbruecker/linkding']?.desc || 'Self-hosted bookmark manager', 'Python', []).secondary, '书签');
assert.equal(classifyProject('n8n-io/n8n', repos['n8n-io/n8n']?.desc || 'Workflow automation platform', 'TypeScript', []).secondary, '自动操作');
assert.equal(classifyProject('HughRyu/SignMate', repos['HughRyu/SignMate']?.desc || 'Scheduled sign-in dashboard', 'TypeScript', []).secondary, '签到');

// 曾被误判的新 Star：一级与二级分类双重回归断言
const newStarCases = [
  ['blinkospace/blinko', 'knowledge', '随手记与日记'],
  ['czg86389-hub/muse2api', 'ai', '接口网关'],
  ['linguo2625469/workbuddy2api-panel', 'ai', '接口网关'],
  ['misakano7545/workbuddy2api-panel', 'ai', '接口网关'],
  ['M87shaonv/workdaddy-M87', 'ai', '编程'],
  ['jlcodes99/cockpit-tools', 'ai', '编程'],
  ['GHSaiMo/antigravity-mobile', 'ai', '编程'],
  ['yetone/magpie', 'ai', '编程'],
  ['DayuanJiang/PecoFence', 'efficiency', '桌面与搜索'],
  ['markverse-app/markverse', 'knowledge', '文档与知识库'],
  ['nxtrace/ECMPilot', 'network', '路由优化'],
  ['frankt-dev/newsnook', 'reading', 'RSS 阅读'],
  ['jay3-yy/BiliPai', 'media', '影视播放'],
  ['KorenKrita/simul-subtitle', 'media', '字幕'],
  ['togg53192-cmd/jailbreaks', 'ai', '提示词'],
  ['Ikaleio/dubias', 'ai', '模型'],
  ['Water-Run/deepseek-harness-uncensored', 'ai', '提示词'],
  ['1zumiii/AppOpsNext', 'system', '模块与增强'],
  ['sunilxsk/lockperm', 'system', '模块与增强'],
];
for (const [full, primary, secondary] of newStarCases) {
  const repo = repos[full];
  assert.ok(repo, `${full} 应存在于 state.json`);
  const result = classifyProject(full, repo.desc || '', repo.lang || '', repo.topics || []);
  assert.equal(result.primary, primary, `${full} 预期一级分类 ${primary}，实际为 ${result.primary}`);
  assert.equal(result.secondary, secondary, `${full} 预期二级分类 ${secondary}，实际为 ${result.secondary}`);
}

// 验证未人工标注的安卓玩机模块能自动归入「系统 / 模块与增强」，纯权限基础设施归入「系统 / 权限」
for (const [full, desc, expectedSecondary] of [
  ['example/my-kernelsu-mod', 'KernelSU and Zygisk module for Android enhancement', '模块与增强'],
  ['example/lsposed-perm-guard', 'LSPosed module for Android app permission isolation', '模块与增强'],
  ['example/appops-helper', 'Modern Android AppOps manager powered by Shizuku', '模块与增强'],
  ['example/dhizuku-core', 'Share Android device owner permission via Dhizuku API', '权限'],
]) {
  const res = classifyProject(full, desc, 'Kotlin', ['android']);
  assert.equal(res.primary, 'system', `${full} 应自动识别为 system`);
  assert.equal(res.secondary, expectedSecondary, `${full} 应自动归入 ${expectedSecondary}`);
}

// 精选分类表与精选简介表不得残留已取消 Star 的死条目（大小写不敏感）
const stateLower = new Set(names.map((k) => k.toLowerCase()));
for (const file of ['./project-categories.json', './project-summaries.json']) {
  const data = JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
  for (const key of Object.keys(data)) {
    assert.ok(stateLower.has(key.toLowerCase()), `${file} 存在已取消 Star 的死条目：${key}`);
  }
}
assert.ok(stateLower.has('mustangym/wechatextension-formac'), '应保留有效仓库 MustangYM/WeChatExtension-ForMac 的小写键');

console.log(`分类测试通过：${names.length} 个项目`);
console.log('分类统计：' + Object.entries(counts).filter(([, n]) => n).map(([key, n]) => `${CAT_LABELS[key]} ${n}`).join(' / '));
console.log(`其他：${counts.other}（${(counts.other / names.length * 100).toFixed(1)}%）；待复核：${review.length}`);
