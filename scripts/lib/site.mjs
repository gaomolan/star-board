import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { CAT_LABELS, CAT_ORDER, classifyProject } from '../categories.mjs';
import { normalizeNote, plainProjectDescription, shortProjectDescription, simpleHash } from './text.mjs';

const SITE_TEMPLATE = new URL('../../site/index.html', import.meta.url);
const SITE_CSS = new URL('../../site/app.css', import.meta.url);
const SITE_JS = new URL('../../site/app.js', import.meta.url);

// 精简站点数据：仅输出前端实际消费的字段，消除顶层 zh/body 重复与未使用统计块
export function buildSiteData(results, _fresh = [], startedAt = new Date()) {
  const sorted = [...results].sort((a, b) => {
    const ta = a.latest?.published_at || a.commit?.date || '';
    const tb = b.latest?.published_at || b.commit?.date || '';
    return tb.localeCompare(ta);
  });

  const all = sorted.map((r) => {
    const ts = r.latest?.published_at || r.commit?.date || null;
    const category = classifyProject(r.full, r.desc, r.lang, r.topics, r.aliases);
    const releases = (r.releases || []).map((L) => {
      const zh = L.zh ? normalizeNote(L.zh) : null;
      const validZh = zh && /\p{Script=Han}/u.test(zh) ? zh : null;
      return {
        tag: L.tag,
        prerelease: !!L.prerelease,
        published_at: L.published_at,
        zh: validZh,
        body: L.body ? (validZh ? L.body : normalizeNote(L.body)) : null,
        release_url: L.url || null,
      };
    });
    return {
      full: r.full,
      url: r.url,
      desc: (r.desc || '').slice(0, 160),
      summary: r.summary ?? shortProjectDescription(plainProjectDescription(r.desc)),
      lang: r.lang || '—',
      stars: r.stars || 0,
      topics: r.topics || [],
      primary: category.primary,
      secondary: category.secondary || null,
      tags: category.tags,
      tag: r.latest?.tag || null,
      prerelease: !!r.latest?.prerelease,
      published_at: ts,
      release_url: r.latest?.url || null,
      releases,
    };
  });

  const categoryCounts = Object.fromEntries(CAT_ORDER.map((k) => [k, 0]));
  for (const item of all) {
    if (Object.hasOwn(categoryCounts, item.primary)) categoryCounts[item.primary]++;
  }
  if (all.length && categoryCounts.other / all.length > 0.25) {
    console.warn(`分类质量检查：其他占比 ${Math.round(categoryCounts.other / all.length * 100)}%，建议检查分类规则`);
  }
  console.log(
    '主分类统计：' +
    Object.entries(categoryCounts).filter(([, n]) => n > 0).map(([k, n]) => `${CAT_LABELS[k]}:${n}`).join(' / ')
  );

  return {
    generatedAt: new Date(startedAt.getTime() + 8 * 3600 * 1000).toISOString().replace('T', ' ').slice(0, 16) + ' UTC+8',
    categoryLabels: CAT_LABELS,
    all,
  };
}

export function renderSite(repoSlug = process.env.REPO_SLUG || '') {
  const html = readFileSync(SITE_TEMPLATE, 'utf8');
  if (!/^[\w.-]+\/[\w.-]+$/.test(repoSlug)) return html;
  return html.replaceAll(
    'href="https://github.com/gaomolan/star-board"',
    `href="https://github.com/${repoSlug}"`
  );
}

// 历史发布说明按仓库名哈希分片（8 份），首屏 data.json 仅内联最新版本说明
export function serializeSiteData(data) {
  const history = Array.from({ length: 8 }, () => ({}));
  const all = data.all.map((project) => {
    const group = Number(simpleHash(project.full)) % history.length;
    const historyFile = `release-notes-${group}.json`;
    const notes = Object.create(null);
    const latest = project.releases.reduce((newest, release) => (
      !newest || Date.parse(release.published_at) > Date.parse(newest.published_at) ? release : newest
    ), null);
    const releases = project.releases.map((release) => {
      if (release === latest || !(release.zh || release.body)) return release;
      const { zh, body, ...metadata } = release;
      notes[metadata.tag] = { zh, body };
      return { ...metadata, hasNote: true };
    });
    if (!Object.keys(notes).length) return project;
    history[group][project.full] = notes;
    return { ...project, releases, historyFile };
  });

  const files = Object.fromEntries(
    history.map((group, index) => [`release-notes-${index}.json`, JSON.stringify(group)])
  );
  files['data.json'] = JSON.stringify({ ...data, all });
  return files;
}

export function writeSiteBundle(outDir, { repoSlug = '', siteFiles }) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), renderSite(repoSlug), 'utf8');
  writeFileSync(join(outDir, 'app.css'), readFileSync(SITE_CSS, 'utf8'), 'utf8');
  writeFileSync(join(outDir, 'app.js'), readFileSync(SITE_JS, 'utf8'), 'utf8');
  for (const [name, content] of Object.entries(siteFiles)) {
    writeFileSync(join(outDir, name), content, 'utf8');
  }
}
