import { readFileSync } from 'node:fs';
import { CAT_LABELS, classifyProject } from '../categories.mjs';
import { fetchTimeout, pool } from './github.mjs';
import {
  describesProject,
  isChineseDominant,
  needsSummaryRefinement,
  plainProjectDescription,
  shortProjectDescription,
} from './text.mjs';
import { PROMPT_VERSION } from './translate.mjs';

// 先译后截断：按句/词优雅裁到上限，不产生硬切省略号残片
function limitSummarySource(text, maxChars = 320) {
  const s = String(text || '').trim();
  if (s.length <= maxChars) return s;
  const window = s.slice(0, maxChars);
  const min = Math.floor(maxChars * 0.7);
  const sentence = Math.max(
    window.lastIndexOf('. '), window.lastIndexOf('! '), window.lastIndexOf('? '),
    window.lastIndexOf('。'), window.lastIndexOf('！'), window.lastIndexOf('？')
  );
  if (sentence >= min) return window.slice(0, sentence + 1).trim();
  const space = window.lastIndexOf(' ');
  return (space >= min ? window.slice(0, space) : window).trim();
}

const rawSummaries = JSON.parse(readFileSync(new URL('../project-summaries.json', import.meta.url), 'utf8'));
// 大小写不敏感索引，防止仓库改名大小写变化导致精选简介失效
const curatedSummaries = Object.fromEntries(
  Object.entries(rawSummaries).map(([key, value]) => [key.toLowerCase(), value])
);

export function curatedProjectSummary(full, aliases = []) {
  const name = String(full || '').toLowerCase();
  if (Object.hasOwn(curatedSummaries, name)) return curatedSummaries[name];
  if (Array.isArray(aliases)) {
    for (const alias of aliases) {
      const key = String(alias || '').toLowerCase();
      if (key && Object.hasOwn(curatedSummaries, key)) return curatedSummaries[key];
    }
  }
  return undefined;
}

export function cachedProjectSummary(project, state) {
  const curated = curatedProjectSummary(project.full, project.aliases);
  if (curated) return curated;
  const cached = state.siteSummaries?.[project.full];
  if (cached?.description === (project.desc || '').trim()) return cached.summary;
  return shortProjectDescription(plainProjectDescription(project.desc));
}

async function updateProjectSummary(project, state, { translateSmart, ghClient }) {
  const description = (project.desc || '').trim();
  state.siteSummaries ||= {};
  const cached = state.siteSummaries[project.full];
  const plainDesc = plainProjectDescription(description);
  const cachedSummaryBroken = Boolean(cached?.summary && /…|\.{3}/.test(cached.summary));
  const needsRefresh = cachedSummaryBroken || ((cached?.v || 0) < PROMPT_VERSION
    && (!isChineseDominant(plainDesc) || needsSummaryRefinement(plainDesc)));
  if (cached?.description === description && cached.refreshAfter > Date.now() && !needsRefresh) {
    return cached.summary;
  }

  let source = plainProjectDescription(description);
  const usesReadme = !describesProject(source);
  if (usesReadme) {
    try {
      const path = project.full.split('/').map(encodeURIComponent).join('/');
      const raw = await fetchTimeout(`https://raw.githubusercontent.com/${path}/HEAD/README.md`, {}, 8000);
      let readme;
      if (raw.ok) {
        readme = await raw.text();
      } else if (ghClient) {
        const response = await ghClient.ghCached(`/repos/${path}/readme`, null, 0);
        readme = Buffer.from(response?.json?.content || '', 'base64').toString('utf8');
      }
      const paragraphs = (readme || '').slice(0, 16000)
        .replace(/<!--[\s\S]*?-->|```[\s\S]*?```/g, '')
        .replace(/^#{1,6}[ \t]+.+$/gm, '')
        .split(/\r?\n\s*\r?\n/)
        .map((part) => part.trim())
        .filter((part) => part && !/^(?:[#>|!-]|\[!)/.test(part));
      source = paragraphs.map(plainProjectDescription).find(describesProject) || source;
    } catch {
      // README 不存在或暂时不可用时，先用仓库简介
    }
  }

  const isZh = isChineseDominant(source);
  const shouldRefine = isZh && needsSummaryRefinement(source) && Boolean(translateSmart);
  // 英文等外语简介与中文超长简介：把完整源文（最多 320 字符，不切出省略号）交给模型，译回/精炼后再收敛长度
  const input = shouldRefine || !isZh ? limitSummarySource(source) : shortProjectDescription(source);
  const cat = classifyProject(project.full, source, project.lang, project.topics, project.aliases);
  const category = `${CAT_LABELS[cat.primary]}${cat.secondary ? ' / ' + cat.secondary : ''}`;
  const translated = (shouldRefine || !isZh) && input && translateSmart
    ? await translateSmart(state, `site-desc:${project.full}`, input, `${project.full}/site-desc`, {
      kind: shouldRefine ? 'summary-refine' : 'summary',
      repoFull: project.full,
      repoName: project.full.split('/')[1] || project.full,
      lang: project.lang,
      category,
      categoryKey: cat.primary,
      topics: project.topics,
    }, { forceRefresh: Boolean(needsRefresh) })
    : null;
  // 旧版缓存刷新失败时保留原简介与旧版本号，避免空白并留待下轮重试
  if (!translated && !isZh && needsRefresh && cached?.summary) return cached.summary;
  let finalZh = translated ? plainProjectDescription(translated.zh) : '';
  if (finalZh && !shouldRefine && needsSummaryRefinement(finalZh) && translateSmart) {
    const refined = await translateSmart(state, `site-desc-refine:${project.full}`, finalZh, `${project.full}/site-desc-refine`, {
      kind: 'summary-refine',
      repoFull: project.full,
      repoName: project.full.split('/')[1] || project.full,
      lang: project.lang,
      category,
      categoryKey: cat.primary,
      topics: project.topics,
    }, { forceRefresh: Boolean(needsRefresh) });
    if (refined?.zh) finalZh = plainProjectDescription(refined.zh);
  }
  const summary = finalZh
    ? shortProjectDescription(finalZh)
    : shortProjectDescription(source);
  const retry = !summary || (!translated && (!isZh || shouldRefine));
  const refreshDays = retry ? 1 : usesReadme ? 7 : 365;
  state.siteSummaries[project.full] = {
    description,
    summary,
    refreshAfter: Date.now() + refreshDays * 86400000,
    v: PROMPT_VERSION,
  };
  return summary;
}

export async function prepareProjectSummaries(projects, state, { translateSmart, ghClient, concurrency = 5 } = {}) {
  state.siteSummaries ||= {};
  state.translations ||= {};
  await pool(projects, concurrency, async (project) => {
    project.summary = curatedProjectSummary(project.full, project.aliases)
      ?? await updateProjectSummary(project, state, { translateSmart, ghClient });
  });
}
