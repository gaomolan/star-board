#!/usr/bin/env node
/**
 * 离线裁剪并压缩 state.json（每仓库保留最近 N 个 Release，清理已取消 Star 仓库与孤立缓存）
 */
import { statSync } from 'node:fs';
import { DEFAULT_MAX_RELEASES_PER_REPO, loadState, pruneState, saveState } from './lib/state.mjs';

const statePath = process.env.STATE_PATH || 'state.json';
const maxReleases = Math.max(1, parseInt(process.env.MAX_RELEASES_PER_REPO || String(DEFAULT_MAX_RELEASES_PER_REPO), 10));

const beforeMB = statSync(statePath).size / 1048576;
const state = loadState(statePath);
const activeFullNames = new Set(
  Object.values(state.starredPages || {}).flatMap((page) => (page.items || []).map((repo) => repo.full_name))
);

if (activeFullNames.size === 0) {
  console.error('未找到 starredPages 有效仓库列表，已中止裁剪。');
  process.exit(1);
}

const gc = pruneState(state, activeFullNames, { maxReleases });
saveState(statePath, state);
const afterMB = statSync(statePath).size / 1048576;

console.log(
  `state.json 裁剪完成：${beforeMB.toFixed(2)} MB -> ${afterMB.toFixed(2)} MB（-${((1 - afterMB / beforeMB) * 100).toFixed(1)}%）\n` +
  `有效仓库 ${activeFullNames.size} 个 | 移除取消 Star ${gc.removedRepos} 个 | 裁剪历史 Release ${gc.trimmedReleases} 条 | ` +
  `清理孤立译文 ${gc.removedTranslations} 条 | 规范化清洗正文/译文 ${gc.normalizedNotes} 条 | 清理旧摘要 ${gc.removedSummaries} 条 | 清理旧 Tag 缓存 ${gc.removedTagMsgs} 条`
);
