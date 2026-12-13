#!/usr/bin/env node
/**
 * star-board 主构建脚本
 * 抓取 GitHub star 列表 -> 每个仓库最近 N 个 Release（含测试版区分）
 * -> 噪音过滤 + 双语拆分 + 智能主备翻译（含自动温和补翻）
 * -> 裁剪并紧凑保存 state.json -> 生成精简静态站包 -> Telegram 汇总推送
 */
import { appendFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createGitHubClient, pool } from './lib/github.mjs';
import { buildSiteData, renderSite, serializeSiteData, writeSiteBundle } from './lib/site.mjs';
import { DEFAULT_MAX_RELEASES_PER_REPO, loadState, pruneState, saveState, sortAndCapReleases } from './lib/state.mjs';
import { cachedProjectSummary, curatedProjectSummary, prepareProjectSummaries } from './lib/summaries.mjs';
import { buildTelegramDigest, filterTelegramProjects, isQuietHours, releasePushId, sendDigest } from './lib/telegram.mjs';
import {
  MAX_BODY_CHARS,
  MAX_ZH_CHARS,
  cleanBody,
  isChineseDominant,
  isPrerelease,
  isTranslationValid,
  needsTranslation,
  simpleHash,
  splitBilingual,
  stripDonation,
} from './lib/text.mjs';
import { createTranslator } from './lib/translate.mjs';

export {
  buildSiteData,
  buildTelegramDigest,
  cachedProjectSummary,
  curatedProjectSummary,
  filterTelegramProjects,
  isChineseDominant,
  isTranslationValid,
  needsTranslation,
  prepareProjectSummaries,
  renderSite,
  serializeSiteData,
  simpleHash,
};

// ---------------- 配置 ----------------
const GH_USER = process.env.GH_USER || 'gaomolan';
const GH_TOKEN = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || '';
const REPO_SLUG = process.env.REPO_SLUG || '';
const STATE_PATH = process.env.STATE_PATH || 'state.json';
const SITE_OUT_DIR = process.env.SITE_OUT_DIR || 'site-dist';
const MAX_RELEASES = Math.max(1, parseInt(process.env.MAX_RELEASES_PER_REPO || String(DEFAULT_MAX_RELEASES_PER_REPO), 10));
const BACKFILL_DAYS = parseInt(process.env.BACKFILL_DAYS || '30', 10);
const BACKFILL_ALL = process.env.BACKFILL_ALL === '1';
const AUTO_BACKFILL_BUDGET = Math.max(0, parseInt(process.env.AUTO_BACKFILL_BUDGET || '15', 10));
const TEST_LIMIT = parseInt(process.env.TEST_LIMIT || '0', 10);
const CONCURRENCY = 5;

const T_API_URL = process.env.TRANSLATE_API_URL || 'https://api.life-pulse.io/v1';
const T_API_KEY = process.env.TRANSLATE_API_KEY || '';
const T_MODEL = process.env.TRANSLATE_MODEL || 'tencent/Hy-MT2-30B-A3B';
const DEEPL_KEY = process.env.DEEPL_API_KEY || '';
const TG_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const TG_CHAT = process.env.TELEGRAM_CHAT_ID || '';
const TG_USE_RICH = process.env.TG_USE_RICH !== '0';
const TG_QUIET_HOURS = process.env.TG_QUIET_HOURS !== '0';
const PUSH_COMMIT_ONLY = process.env.PUSH_COMMIT_ONLY === '1';
const SKIP_NOISY_TG = process.env.SKIP_NOISY_TG !== '0';

function siteUrl() {
  if (!REPO_SLUG || !REPO_SLUG.includes('/')) return '';
  const [owner, repo] = REPO_SLUG.split('/');
  return `https://${owner}.github.io/${repo}/`;
}

async function main() {
  const startedAt = new Date();
  const state = loadState(STATE_PATH);
  const gh = createGitHubClient({ token: GH_TOKEN });
  const { translateSmart } = createTranslator({
    apiUrl: T_API_URL,
    apiKey: T_API_KEY,
    model: T_MODEL,
    deeplKey: DEEPL_KEY,
  });

  const isFirstRun = Object.keys(state.repos).length === 0;
  const backfillCutoff = Date.now() - BACKFILL_DAYS * 86400 * 1000;
  console.log(`star-board 启动${isFirstRun ? '（首次运行，建立基线）' : ''}，用户 ${GH_USER}，每库保留最近 ${MAX_RELEASES} 个 Release`);

  // 1. 拉取 star 列表（分页 ETag 缓存）
  let starred = [];
  let maxPage = 0;
  for (let page = 1; ; page++) {
    maxPage = page;
    const ck = `p${page}`;
    const cached = state.starredPages[ck];
    const res = await gh.ghCached(`/users/${GH_USER}/starred?per_page=100&page=${page}`, cached?.etag);
    let batch;
    if (res.notModified && cached) {
      batch = cached.items;
    } else {
      batch = res.json.map((r) => ({
        full_name: r.full_name,
        html_url: r.html_url,
        description: r.description,
        language: r.language,
        topics: Array.isArray(r.topics) ? r.topics : [],
        stargazers_count: r.stargazers_count,
      }));
      state.starredPages[ck] = { etag: res.etag, items: batch };
    }
    starred = starred.concat(batch);
    if (batch.length < 100) break;
  }
  for (const k of Object.keys(state.starredPages)) {
    if (parseInt(k.slice(1), 10) > maxPage) delete state.starredPages[k];
  }
  const activeFullNames = new Set(starred.map((r) => r.full_name));
  if (TEST_LIMIT > 0) starred = starred.slice(0, TEST_LIMIT);
  console.log(`共 ${starred.length} 个 star`);

  // 2. 并发拉取每个仓库的最新 Release（ETag 304 不消耗配额；无 Release 则取最新 commit 兜底）
  let etagHits = 0;
  const perPage = Math.min(100, MAX_RELEASES);
  const results = await pool(starred, CONCURRENCY, async (repo) => {
    const full = repo.full_name;
    state.repos[full] ||= {};
    const prev = state.repos[full];

    let topics = Array.isArray(repo.topics) && repo.topics.length
      ? repo.topics
      : (Array.isArray(prev.topics) ? prev.topics : []);
    if (!topics.length && !prev.topicsFetched) {
      try {
        const metaRes = await gh.ghCached(`/repos/${full}`, prev.repoMetaEtag);
        if (!metaRes.notModified && metaRes.json) {
          topics = Array.isArray(metaRes.json.topics) ? metaRes.json.topics : [];
          prev.repoMetaEtag = metaRes.etag || prev.repoMetaEtag;
        }
        prev.topics = topics;
        prev.topicsFetched = true;
      } catch (e) {
        console.warn(`Topics 获取失败 ${full}: ${e.message}`);
      }
    }

    const relRes = await gh.ghCached(`/repos/${full}/releases?per_page=${perPage}`, prev.releasesEtag);
    let releases;
    if (relRes.notModified && Array.isArray(prev.cachedReleases)) {
      releases = sortAndCapReleases(prev.cachedReleases, MAX_RELEASES);
      etagHits++;
    } else {
      const freshReleases = (relRes.json || []).filter((r) => !r.draft).slice(0, MAX_RELEASES);
      releases = [];
      for (const L of freshReleases) {
        let rawBody = L.body || '';
        if (!rawBody.trim() && L.tag_name) {
          const tm = await gh.getTagMessage(full, L.tag_name, state);
          if (tm) rawBody = tm;
        }
        const cleaned = cleanBody(rawBody);
        const bi = splitBilingual(cleaned);
        const authorZh = bi ? bi.zh.slice(0, MAX_BODY_CHARS) : '';
        const body = (bi ? bi.en : cleaned).slice(0, MAX_BODY_CHARS);
        releases.push({
          id: L.id,
          tag: L.tag_name,
          name: L.name || L.tag_name,
          prerelease: isPrerelease(L.tag_name, L.name, !!L.prerelease),
          published_at: L.published_at,
          url: L.html_url,
          body,
          authorZh,
        });
      }
      if (Array.isArray(prev.cachedReleases) && prev.cachedReleases.length) {
        const knownIds = new Set(releases.map((item) => String(item.id)));
        for (const old of prev.cachedReleases) {
          if (!knownIds.has(String(old.id))) releases.push(old);
        }
      }
      releases = sortAndCapReleases(releases, MAX_RELEASES);
      prev.releasesEtag = relRes.etag;
    }
    prev.cachedReleases = releases;
    delete prev.cachedLatest;

    const latest = releases[0] || null;
    let commit = null;
    if (!latest) {
      const cRes = await gh.ghCached(`/repos/${full}/commits?per_page=1`, prev.commitsEtag);
      if (cRes.notModified && 'cachedCommit' in prev) {
        commit = prev.cachedCommit;
        etagHits++;
      } else {
        const c = cRes.json?.[0];
        commit = c
          ? { sha: c.sha.slice(0, 7), date: c.commit.committer.date, message: (c.commit.message || '').split('\n')[0], url: c.html_url }
          : null;
        prev.commitsEtag = cRes.etag;
        prev.cachedCommit = commit;
      }
    }

    return {
      full,
      url: repo.html_url,
      desc: repo.description || '',
      lang: repo.language || '—',
      topics,
      stars: repo.stargazers_count || 0,
      latest,
      releases,
      commit,
    };
  });
  console.log(`ETag 缓存命中 ${etagHits} 次（304，不消耗配额）`);

  // 3. 判定新增 + 翻译（先处理近期/最新，再按预算自动补翻少量历史缺口）
  const fresh = [];
  const backfillCandidates = [];
  let translatedCount = 0;

  for (const r of results) {
    if (r.__error) {
      console.warn(`跳过 ${r.full || '?'}: ${r.__error}`);
      continue;
    }
    const prev = state.repos[r.full] || {};
    const curKey = r.latest ? `rel:${r.latest.id}` : (r.commit ? `commit:${r.commit.sha}` : 'none');
    const isNew = !isFirstRun && prev.key && prev.key !== curKey && curKey !== 'none';

    const releases = (r.releases || []).map((item) => ({ ...item }));
    for (let idx = 0; idx < releases.length; idx++) {
      const L = releases[idx];
      const persisted = prev.cachedReleases?.[idx];
      if (L.body) {
        const noDon = stripDonation(L.body);
        if (noDon !== L.body) {
          L.body = noDon;
          if (persisted && persisted.id === L.id) persisted.body = noDon;
        }
        if (!L.authorZh) {
          const bi = splitBilingual(L.body);
          if (bi) {
            L.authorZh = bi.zh.slice(0, MAX_BODY_CHARS);
            L.body = bi.en.slice(0, MAX_BODY_CHARS);
            if (persisted && persisted.id === L.id) {
              persisted.authorZh = L.authorZh;
              persisted.body = L.body;
            }
          }
        }
      } else if (L.tag) {
        const tm = await gh.getTagMessage(r.full, L.tag, state);
        if (tm) {
          const cleaned = cleanBody(tm);
          const bi = splitBilingual(cleaned);
          if (bi) {
            L.authorZh = bi.zh.slice(0, MAX_BODY_CHARS);
            L.body = bi.en.slice(0, MAX_BODY_CHARS);
          } else {
            L.body = cleaned.slice(0, MAX_BODY_CHARS);
          }
          if (persisted && persisted.id === L.id) {
            persisted.authorZh = L.authorZh || '';
            persisted.body = L.body;
          }
        }
      }

      const bodyText = L.body || '';
      const pubTime = L.published_at ? Date.parse(L.published_at) : 0;
      const inWeek = pubTime >= Date.now() - 7 * 864e5;
      const withinBackfill = pubTime >= backfillCutoff;
      let zh = null;

      if (L.authorZh) {
        zh = L.authorZh.slice(0, MAX_ZH_CHARS);
      } else if (needsTranslation(bodyText)) {
        const key = `rel:${L.id}`;
        const hit = state.translations[key];
        const hash = simpleHash(bodyText);
        if (hit && hit.hash === hash && isTranslationValid(bodyText, hit.zh)) {
          zh = hit.zh.slice(0, MAX_ZH_CHARS);
        } else if (BACKFILL_ALL || idx === 0 || inWeek || (isFirstRun && withinBackfill)) {
          const t = await translateSmart(state, key, bodyText, r.full);
          if (t) {
            zh = t.zh.slice(0, MAX_ZH_CHARS);
            if (!t.cached) translatedCount++;
          }
        } else {
          backfillCandidates.push({ repo: r.full, release: L, pubTime });
        }
      }
      L.zh = zh;
    }

    r.releases = releases;
    r.latest = releases[0] || null;
    r.zh = r.latest?.zh || null;
    state.repos[r.full] = {
      ...prev,
      key: curKey,
      tag: r.latest?.tag || null,
      prerelease: r.latest?.prerelease || false,
      published_at: r.latest?.published_at || r.commit?.date || null,
      url: r.url,
      lang: r.lang,
      desc: r.desc,
    };
    if (isNew) fresh.push({ ...r, zh: r.zh });
  }

  // 温和自动补翻历史缺口（按发布时间从新到旧，每轮最多 AUTO_BACKFILL_BUDGET 条）
  if (AUTO_BACKFILL_BUDGET > 0 && backfillCandidates.length > 0) {
    backfillCandidates.sort((a, b) => b.pubTime - a.pubTime);
    let backfilled = 0;
    for (const item of backfillCandidates) {
      if (backfilled >= AUTO_BACKFILL_BUDGET) break;
      const { repo, release } = item;
      const t = await translateSmart(state, `rel:${release.id}`, release.body, repo);
      if (t) {
        release.zh = t.zh.slice(0, MAX_ZH_CHARS);
        if (!t.cached) {
          translatedCount++;
          backfilled++;
        }
      }
    }
    const remaining = Math.max(0, backfillCandidates.length - backfilled);
    console.log(`历史译文自动补翻：本轮补齐 ${backfilled} 条，剩余待补 ${remaining} 条`);
  }
  console.log(`新增 ${fresh.length} 条，本次新翻译 ${translatedCount} 条`);

  // 4. 补齐项目简介 + 清理过期/已取消 Star 状态并保存紧凑 state.json
  const okResults = results.filter((r) => !r.__error);
  await prepareProjectSummaries(okResults, state, { translateSmart, ghClient: gh, concurrency: CONCURRENCY });

  if (TEST_LIMIT === 0) {
    const gc = pruneState(state, activeFullNames, { maxReleases: MAX_RELEASES });
    console.log(
      `状态清理：移除取消 Star ${gc.removedRepos} 个，裁剪历史 Release ${gc.trimmedReleases} 条，清理孤立译文 ${gc.removedTranslations} 条`
    );
  }
  saveState(STATE_PATH, state);
  console.log(`已写入紧凑 ${STATE_PATH}`);

  // 5. 生成精简静态网站打包目录（由工作流原子推送至 gh-pages）
  const siteData = buildSiteData(okResults, fresh, startedAt);
  const siteFiles = serializeSiteData(siteData);
  writeSiteBundle(SITE_OUT_DIR, { repoSlug: REPO_SLUG, siteFiles });
  console.log(`已生成静态站资源到 ${SITE_OUT_DIR}/（data.json ${(Buffer.byteLength(siteFiles['data.json']) / 1024).toFixed(1)} KB）`);

  // 6. Telegram 推送（正式版 + 测试版，跳过高频 nightly/canary 自动构建与已推送项）
  const { eligible, skippedCommitOnly, skippedNoisy, skippedDuplicate } = filterTelegramProjects(fresh, state, {
    pushCommitOnly: PUSH_COMMIT_ONLY,
    skipNoisy: SKIP_NOISY_TG,
  });
  if (skippedCommitOnly) console.log(`Telegram 跳过仅提交条目 ${skippedCommitOnly} 条`);
  if (skippedNoisy) console.log(`Telegram 跳过 nightly/canary 高频构建 ${skippedNoisy} 条`);

  let pushedCount = 0;
  if (!isFirstRun && eligible.length > 0 && TG_TOKEN && TG_CHAT) {
    const sent = await sendDigest(eligible, state, {
      token: TG_TOKEN,
      chatId: TG_CHAT,
      dashboard: siteUrl(),
      useRich: TG_USE_RICH,
      silent: TG_QUIET_HOURS && isQuietHours(startedAt),
    });
    pushedCount = sent.length;
    const now = Date.now();
    for (const r of sent) {
      const pid = releasePushId(r);
      if (pid) state.pushed[pid] = now;
    }
    if (sent.length) saveState(STATE_PATH, state);
    console.log(`Telegram 已推送 ${sent.length} / ${eligible.length} 个项目`);
  } else if (!TG_TOKEN || !TG_CHAT) {
    console.log('未配置 Telegram，跳过推送');
  } else if (fresh.length > 0 && eligible.length === 0) {
    console.log(`Telegram 跳过 ${fresh.length} 条（重复 ${skippedDuplicate} / 仅提交 ${skippedCommitOnly} / 高频构建 ${skippedNoisy}）`);
  }

  // 7. 在 GitHub Actions 运行页输出简洁战报，一眼查看运行健康度与待复核新分类
  const summaryFile = process.env.GITHUB_STEP_SUMMARY;
  if (summaryFile) {
    const remainingBackfill = Math.max(0, backfillCandidates.length - Math.min(AUTO_BACKFILL_BUDGET, backfillCandidates.length));
    const reviewItems = siteData.all.filter((item) => item.primary === 'other').map((item) => `\`${item.full}\``);
    const lines = [
      '## ⭐ Star-board 运行战报',
      '',
      `- 监控仓库：**${okResults.length}** 个（ETag 304 命中 **${etagHits}** 次）`,
      `- 本轮新增：**${fresh.length}** 条 | 新翻译：**${translatedCount}** 条 | 待自动补翻：**${remainingBackfill}** 条`,
      `- Telegram 推送：**${pushedCount}** 条（跳过高频构建 ${skippedNoisy} / 仅提交 ${skippedCommitOnly} / 重复 ${skippedDuplicate}）`,
      `- 站点首屏数据：\`data.json\` **${(Buffer.byteLength(siteFiles['data.json']) / 1024).toFixed(1)} KB**`,
      reviewItems.length ? `- 待复核分类（归入「其他」）：${reviewItems.join('、')}` : '- 分类健康度：全部项目均已命中明确业务分类',
      '',
    ];
    appendFileSync(summaryFile, lines.join('\n'), 'utf8');
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((e) => {
    console.error('FATAL', e);
    process.exit(1);
  });
}
