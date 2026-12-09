/* The feed and search share project metadata from the generated snapshot. */
(() => {
  'use strict';

  const PAGE_SIZE = 20;
  const dateTime = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Taipei', dateStyle: 'short', timeStyle: 'short'
  });
  const starCount = new Intl.NumberFormat('zh-TW');
  const byId = (id) => document.getElementById(id);
  const search = byId('q');
  const themeButton = byId('themeToggle');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const sort = byId('sort');
  const categoryFilter = byId('categoryFilter');
  const cards = byId('all');
  const more = byId('more');
  const sheet = byId('sheet');
  const sheetBody = byId('sheetBody');
  let projects = [];
  let visible = PAGE_SIZE;
  let activeCard = null;
  let activeProject = null;
  const historyRequests = new Map();

  try {
    const theme = localStorage.getItem('star-board-theme');
    if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  } catch {
    // The toggle still works when browser storage is unavailable.
  }
  function updateThemeButton() {
    const theme = document.documentElement.dataset.theme;
    const dark = theme ? theme === 'dark' : systemDark.matches;
    const label = dark ? '切换到浅色模式' : '切换到深色模式';
    themeButton.querySelector('[data-icon="moon"]').toggleAttribute('hidden', dark);
    themeButton.querySelector('[data-icon="sun"]').toggleAttribute('hidden', !dark);
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
    return dark;
  }
  themeButton.addEventListener('click', () => {
    const theme = updateThemeButton() ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    updateThemeButton();
    try {
      localStorage.setItem('star-board-theme', theme);
    } catch {
      // Keep the selected theme for the current page.
    }
  });
  systemDark.addEventListener('change', updateThemeButton);
  updateThemeButton();
  themeButton.hidden = false;

  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function httpsUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' ? url.href : '';
    } catch {
      return '';
    }
  }

  function ago(ts) {
    const minutes = Math.floor((Date.now() - Date.parse(ts)) / 60000);
    if (minutes < 1) return '刚刚';
    if (minutes < 60) return minutes + ' 分钟前';
    if (minutes < 1440) return Math.floor(minutes / 60) + ' 小时前';
    const days = Math.floor(minutes / 1440);
    if (days < 30) return days + ' 天前';
    if (days < 365) return Math.floor(days / 30) + ' 个月前';
    return Math.floor(days / 365) + ' 年前';
  }

  function versionBadge(release) {
    const type = release.prerelease ? '测试版' : '正式版';
    return '<span class="badge version-tag">' + type + '</span>';
  }

  function renderCards() {
    const query = search.value.trim().toLowerCase();
    const [primary, secondary] = categoryFilter.value.split('/');
    const results = projects.filter((project) => (
      (!primary || project.primary === primary) && (!secondary || project.secondary === secondary)
    ) && (query
      ? [project.full, project.summary].some((value) => (value || '').toLowerCase().includes(query))
      : project.releases.length > 0
    ));
    if (sort.value === 'stars') {
      results.sort((a, b) => (b.stars || 0) - (a.stars || 0));
    }

    cards.innerHTML = results.slice(0, visible).map((project) => {
      const latest = project.releases[0];
      const description = project.summary ? '<span class="pc-desc">' + escape(project.summary) + '</span>' : '';
      const category = project.secondary ? '<span class="badge version-tag">' + escape(project.secondary) + '</span>' : '';
      const version = latest
        ? versionBadge(latest) + category + '<span class="badge version-tag">' + escape(latest.tag) + '</span>' +
          '<time datetime="' + escape(latest.published_at) + '">' + ago(latest.published_at) + '</time>'
        : '<span>暂无 Release</span>' + category;
      const starLabel = starCount.format(project.stars || 0);
      return '<button type="button" class="pcard" data-project="' + escape(project.full) + '" aria-haspopup="dialog">' +
        '<span class="pc-head"><strong>' + escape(project.name) + '</strong>' +
        '<span class="pc-stars" aria-label="' + starLabel + ' 个 Star">⭐ ' + starLabel + '</span></span>' +
        description + '<span class="pc-meta">' + version + '</span></button>';
    }).join('');

    const count = byId('resultCount');
    count.hidden = !query;
    count.textContent = '找到 ' + results.length + ' 个项目';
    if (!results.length) cards.innerHTML = '<p class="notice">' + (query ? '没有匹配的项目' : '暂时没有 Release') + '</p>';
    more.hidden = visible >= results.length;
    more.textContent = '加载更多（还有 ' + Math.max(0, results.length - visible) + ' 个）';
  }

  function releaseText(text) {
    return escape(text)
      .replace(/^#{1,6}\s+(.+)$/gm, '<strong class="note-heading">$1</strong>')
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  }

  function renderNote(release) {
    const original = release.body && release.body.trim();
    const chinese = release.zh && release.zh.trim();
    const raw = chinese && original && chinese !== original
      ? '<details class="sheet-raw"><summary>查看原文</summary><pre>' + escape(original) + '</pre></details>'
      : '';
    return '<div class="release-note">' + (chinese || original ? releaseText(chinese || original) : '暂无发布说明') + '</div>' + raw;
  }

  function renderRelease(release, index) {
    const exact = dateTime.format(new Date(release.published_at));
    const time = '<time datetime="' + escape(release.published_at) + '">' + exact.slice(0, 10) + '</time>';
    const url = httpsUrl(release.release_url);
    const note = release.hasNote ? '<div class="release-note" data-note>正在加载发布说明…</div>' : renderNote(release);
    return '<details class="sheet-rel" name="release-history" data-version="' + escape(release.tag) + '"' + (index === 0 ? ' open' : '') + '>' +
      '<summary><span class="badge version-tag">' + escape(release.tag) + '</span>' + versionBadge(release) + time + '</summary>' +
      '<div class="release-content"><time datetime="' + escape(release.published_at) + '">' + exact + ' UTC+8</time>' +
      note + (url ? '<a class="sheet-link" href="' + escape(url) + '" target="_blank" rel="noopener">查看原始 Release ↗</a>' : '') +
      '</div></details>';
  }

  sheetBody.addEventListener('toggle', async (event) => {
    const details = event.target;
    if (!details.matches('.sheet-rel[open]')) return;
    // Match the native accordion behavior in browsers without grouped details.
    sheetBody.querySelectorAll('.sheet-rel[open]').forEach((release) => {
      if (release !== details) release.open = false;
    });
    const target = details.querySelector('[data-note]');
    const project = activeProject;
    if (!target || !project || !/^release-notes-[0-7]\.json$/.test(project.historyFile)) return;
    const filename = project.historyFile;
    if (!historyRequests.has(filename)) {
      historyRequests.set(filename, fetch('./' + filename, { cache: 'no-store' }).then((response) => {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      }).catch((error) => {
        historyRequests.delete(filename);
        throw error;
      }));
    }
    target.textContent = '正在加载发布说明…';
    try {
      const notes = (await historyRequests.get(filename))[project.full];
      const tag = details.dataset.version;
      if (!notes || !Object.hasOwn(notes, tag)) throw new Error('发布说明暂不可用');
      target.outerHTML = renderNote(notes[tag]);
    } catch {
      target.textContent = '发布说明加载失败。重新展开可重试，或打开原始 Release。';
    }
  }, true);

  cards.addEventListener('click', (event) => {
    const card = event.target.closest('[data-project]');
    if (!card) return;
    const project = projects.find((item) => item.full === card.dataset.project);
    if (!project) return;

    activeCard = card;
    activeProject = project;
    byId('sheetTitle').textContent = project.name;
    const desc = byId('sheetDesc');
    desc.textContent = project.summary || '';
    desc.hidden = !project.summary;
    const repo = byId('sheetRepo');
    const url = httpsUrl(project.url);
    repo.hidden = !url;
    if (url) repo.href = url;
    sheetBody.innerHTML = project.releases.length
      ? project.releases.map(renderRelease).join('')
      : '<p class="notice">暂无 Release</p>';
    sheet.showModal();
    sheetBody.scrollTop = 0;
  });

  // Keep the newly chosen summary visible if closing a long release shifts it upward.
  sheetBody.addEventListener('click', (event) => {
    const summary = event.target.closest('.sheet-rel > summary');
    if (!summary || summary.parentElement.open) return;
    requestAnimationFrame(() => {
      if (summary.getBoundingClientRect().top < sheetBody.getBoundingClientRect().top) {
        summary.scrollIntoView({ block: 'start' });
      }
    });
  });

  byId('sheetClose').addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', (event) => {
    if (event.target !== sheet) return;
    const bounds = sheet.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX >= bounds.right ||
        event.clientY < bounds.top || event.clientY >= bounds.bottom) sheet.close();
  });
  sheet.addEventListener('close', () => {
    if (document.activeElement === document.body || sheet.contains(document.activeElement)) {
      activeCard?.focus({ preventScroll: true });
    }
    activeCard = null;
    activeProject = null;
  });
  search.addEventListener('input', () => {
    visible = PAGE_SIZE;
    renderCards();
  });
  sort.addEventListener('change', () => {
    visible = PAGE_SIZE;
    renderCards();
  });
  categoryFilter.addEventListener('change', () => {
    visible = PAGE_SIZE;
    renderCards();
  });
  more.addEventListener('click', () => {
    visible += PAGE_SIZE;
    renderCards();
    cards.children[visible - PAGE_SIZE]?.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || sheet.open || search.disabled ||
        event.target.closest('input, textarea, [contenteditable]')) return;
    event.preventDefault();
    search.focus();
  });

  async function load() {
    byId('loading').hidden = false;
    byId('errorBox').hidden = true;
    try {
      const response = await fetch('./data.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      projects = (data.all || []).map((project) => ({
        ...project,
        name: project.full.split('/').pop(),
        summary: project.summary ?? project.desc,
        releases: (project.releases || [])
          .filter((release) => Number.isFinite(Date.parse(release.published_at)))
          .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))
      })).sort((a, b) => (Date.parse(b.releases[0]?.published_at) || 0) -
        (Date.parse(a.releases[0]?.published_at) || 0));
      const total = projects.filter((project) => project.releases.length).length;
      for (const [key, label] of Object.entries(data.categoryLabels || {})) {
        const matches = projects.filter((project) => project.primary === key);
        if (!matches.length) continue;
        const group = document.createElement('optgroup');
        group.label = label;
        group.append(new Option('全部' + label, key));
        const subcategories = [...new Set(matches.map((project) => project.secondary).filter(Boolean))];
        for (const subcategory of subcategories.sort((a, b) => a.localeCompare(b, 'zh-CN'))) {
          group.append(new Option(subcategory, key + '/' + subcategory));
        }
        categoryFilter.append(group);
      }
      categoryFilter.disabled = categoryFilter.options.length < 2;
      const generated = (data.generatedAt || '').match(/\d{2}(\d{2}-\d{2}-\d{2} \d{2}:\d{2})/);
      const meta = byId('meta');
      meta.textContent = '共 ' + total + ' 项目' + (generated ? ' · 生成于 ' + generated[1] : '');
      meta.hidden = false;
      search.disabled = false;
      sort.disabled = false;
      renderCards();
    } catch (error) {
      byId('errorMsg').textContent = error.message;
      byId('errorBox').hidden = false;
    } finally {
      byId('loading').hidden = true;
    }
  }

  byId('retry').addEventListener('click', load);
  load();
})();
