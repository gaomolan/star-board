import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { buildSiteData, cachedProjectSummary, prepareProjectSummaries, renderSite, serializeSiteData } from './build.mjs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const state = JSON.parse(read('../state.json'));
const projects = Object.values(state.starredPages || {}).flatMap((page) => page.items || []).map((repo) => {
  const full = repo.full_name;
  const cached = state.repos[full] || {};
  const releases = (cached.cachedReleases || (cached.cachedLatest ? [cached.cachedLatest] : [])).map((release) => ({
    ...release,
    zh: release.authorZh || release.zh || state.translations[`rel:${release.id}`]?.zh || null,
  }));
  releases.sort((a, b) => (Date.parse(b.published_at) || 0) - (Date.parse(a.published_at) || 0));
  const project = {
    full,
    url: repo.html_url,
    desc: repo.description || '',
    lang: repo.language,
    topics: repo.topics || [],
    stars: repo.stargazers_count,
    latest: releases[0],
    releases,
    commit: cached.cachedCommit,
  };
  project.summary = cachedProjectSummary(project, state);
  return project;
});

if (process.argv.includes('--refresh-summaries')) {
  await prepareProjectSummaries(projects, state);
}

const data = serializeSiteData(buildSiteData(projects, [], new Date()));
const files = {
  '/': ['text/html', () => renderSite()],
  '/app.css': ['text/css', () => read('../site/app.css')],
  '/app.js': ['text/javascript', () => read('../site/app.js')],
  ...Object.fromEntries(Object.entries(data).map(([name, content]) => [
    `/${name}`, ['application/json', () => content],
  ])),
};

const port = Number(process.env.PREVIEW_PORT || 4173);
const server = createServer((request, response) => {
  const path = new URL(request.url, 'http://127.0.0.1').pathname;
  const file = Object.hasOwn(files, path) ? files[path] : null;
  if (!file) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': `${file[0]}; charset=utf-8`, 'Cache-Control': 'no-store' });
  response.end(file[1]());
});
server.listen(port, '127.0.0.1', () => console.log(`Star Board 本地预览 http://127.0.0.1:${port}`));
