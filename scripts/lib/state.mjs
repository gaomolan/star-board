import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { normalizeNote, simpleHash } from './text.mjs';

export const DEFAULT_MAX_RELEASES_PER_REPO = 15;
export const DEFAULT_MAX_TRANSLATED_RELEASES = 3;

export function loadState(path) {
  const state = existsSync(path)
    ? JSON.parse(readFileSync(path, 'utf8'))
    : { repos: {}, translations: {} };
  state.repos ||= {};
  state.translations ||= {};
  state.pushed ||= {};
  state.starredPages ||= {};
  state.siteSummaries ||= {};
  state.tagMsgCache ||= {};
  return state;
}

// 紧凑序列化 state.json，显著减小仓库体积与 Git diff
export function saveState(path, state) {
  writeFileSync(path, JSON.stringify(state) + '\n', 'utf8');
}

export function sortAndCapReleases(releases, maxReleases = DEFAULT_MAX_RELEASES_PER_REPO) {
  if (!Array.isArray(releases)) return [];
  const seen = new Set();
  const deduped = [];
  for (const item of releases) {
    if (!item) continue;
    const key = item.id != null ? String(item.id) : `${item.tag || ''}@${item.published_at || ''}`;
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(item);
  }
  deduped.sort((a, b) => (Date.parse(b.published_at || '') || 0) - (Date.parse(a.published_at || '') || 0));
  return maxReleases > 0 ? deduped.slice(0, maxReleases) : deduped;
}

// 自动清理已取消 Star 的仓库、超过上限的历史 Release 以及孤立翻译/摘要/Tag 缓存
export function pruneState(state, activeFullNames, {
  maxReleases = DEFAULT_MAX_RELEASES_PER_REPO,
  maxTranslatedReleases = DEFAULT_MAX_TRANSLATED_RELEASES,
  now = Date.now(),
} = {}) {
  const activeSet = activeFullNames instanceof Set ? activeFullNames : new Set(activeFullNames);
  const stats = {
    removedRepos: 0,
    trimmedReleases: 0,
    removedTranslations: 0,
    removedSummaries: 0,
    removedTagMsgs: 0,
    removedPushed: 0,
    normalizedNotes: 0,
  };

  const liveReleaseIds = new Set();
  const liveTranslatedIds = new Set();

  for (const full of Object.keys(state.repos || {})) {
    if (!activeSet.has(full)) {
      delete state.repos[full];
      stats.removedRepos++;
      continue;
    }
    const rec = state.repos[full];
    if (Array.isArray(rec.cachedReleases)) {
      const before = rec.cachedReleases.length;
      rec.cachedReleases = sortAndCapReleases(rec.cachedReleases, maxReleases).map((rel) => {
        const { zh: _dupZh, ...cleanRel } = rel;
        if (cleanRel.body) {
          const oldBody = cleanRel.body;
          const nextBody = normalizeNote(oldBody);
          if (nextBody !== oldBody) {
            cleanRel.body = nextBody;
            stats.normalizedNotes++;
            // 无损同步已有有效译文的哈希，避免因清洗噪音而误失效缓存
            if (cleanRel.id != null) {
              const tKey = `rel:${cleanRel.id}`;
              const hit = state.translations?.[tKey];
              if (hit && hit.hash === simpleHash(oldBody)) {
                hit.hash = simpleHash(nextBody);
              }
            }
          }
        }
        if (cleanRel.authorZh) {
          const nextAuthorZh = normalizeNote(cleanRel.authorZh);
          if (nextAuthorZh !== cleanRel.authorZh) {
            cleanRel.authorZh = nextAuthorZh;
            stats.normalizedNotes++;
          }
        }
        return cleanRel;
      });
      stats.trimmedReleases += Math.max(0, before - rec.cachedReleases.length);
      delete rec.cachedLatest;
      for (const rel of rec.cachedReleases) {
        if (rel.id != null) liveReleaseIds.add(`rel:${rel.id}`);
      }
      for (const rel of rec.cachedReleases.slice(0, Math.max(0, maxTranslatedReleases))) {
        if (rel.id != null) liveTranslatedIds.add(`rel:${rel.id}`);
      }
    } else if (rec.cachedLatest?.id != null) {
      liveReleaseIds.add(`rel:${rec.cachedLatest.id}`);
      if (maxTranslatedReleases > 0) liveTranslatedIds.add(`rel:${rec.cachedLatest.id}`);
    }
  }

  for (const full of Object.keys(state.siteSummaries || {})) {
    if (!activeSet.has(full)) {
      delete state.siteSummaries[full];
      stats.removedSummaries++;
    }
  }

  for (const key of Object.keys(state.tagMsgCache || {})) {
    const colon = key.indexOf(':');
    const repo = colon > 0 ? key.slice(0, colon) : '';
    if (!activeSet.has(repo)) {
      delete state.tagMsgCache[key];
      stats.removedTagMsgs++;
    }
  }

  for (const key of Object.keys(state.translations || {})) {
    if (key.startsWith('rel:')) {
      // 仅保留活跃仓库最近 maxTranslatedReleases 个版本的翻译缓存，清理过期/取消 Star 的 rel:*
      if (!liveTranslatedIds.has(key)) {
        delete state.translations[key];
        stats.removedTranslations++;
      }
    } else if (key.startsWith('site-desc:')) {
      const repo = key.slice('site-desc:'.length);
      if (!activeSet.has(repo)) {
        delete state.translations[key];
        stats.removedTranslations++;
      }
    }
  }

  for (const key of Object.keys(state.pushed || {})) {
    if (now - state.pushed[key] > 7 * 86400 * 1000) {
      delete state.pushed[key];
      stats.removedPushed++;
    }
  }

  return stats;
}
