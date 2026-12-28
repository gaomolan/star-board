import { readFileSync } from 'node:fs';
import { fetchTimeout, pool } from './github.mjs';
import {
  describesProject,
  isChineseDominant,
  plainProjectDescription,
  shortProjectDescription,
} from './text.mjs';

const rawSummaries = JSON.parse(readFileSync(new URL('../project-summaries.json', import.meta.url), 'utf8'));
// 大小写不敏感索引，防止仓库改名大小写变化导致精选简介失效
const curatedSummaries = Object.fromEntries(
  Object.entries(rawSummaries).map(([key, value]) => [key.toLowerCase(), value])
);

export function curatedProjectSummary(full) {
  return curatedSummaries[String(full || '').toLowerCase()];
}

export function cachedProjectSummary(project, state) {
  const curated = curatedProjectSummary(project.full);
  if (curated) return curated;
  const cached = state.siteSummaries?.[project.full];
  if (cached?.description === (project.desc || '').trim()) return cached.summary;
  return shortProjectDescription(plainProjectDescription(project.desc));
}

async function updateProjectSummary(project, state, { translateSmart, ghClient }) {
  const description = (project.desc || '').trim();
  const cached = state.siteSummaries[project.full];
  if (cached?.description === description && cached.refreshAfter > Date.now()) {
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

  const short = shortProjectDescription(source);
  const translated = short && !isChineseDominant(short) && translateSmart
    ? await translateSmart(state, `site-desc:${project.full}`, short, `${project.full}/site-desc`, {
      kind: 'summary',
      repoFull: project.full,
      repoName: project.full.split('/')[1] || project.full,
    })
    : null;
  const summary = translated ? shortProjectDescription(plainProjectDescription(translated.zh)) : short;
  const retry = !summary || (!translated && !isChineseDominant(short));
  const refreshDays = retry ? 1 : usesReadme ? 7 : 365;
  state.siteSummaries[project.full] = {
    description,
    summary,
    refreshAfter: Date.now() + refreshDays * 86400000,
  };
  return summary;
}

export async function prepareProjectSummaries(projects, state, { translateSmart, ghClient, concurrency = 5 } = {}) {
  state.siteSummaries ||= {};
  state.translations ||= {};
  await pool(projects, concurrency, async (project) => {
    project.summary = curatedProjectSummary(project.full)
      ?? await updateProjectSummary(project, state, { translateSmart, ghClient });
  });
}
