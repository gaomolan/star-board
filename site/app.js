/* The feed and search share project metadata from the generated snapshot. */
(() => {
  'use strict';

  const PAGE_SIZE = 20;
  const LAST_VISIT_KEY = 'star-board-last-visit';
  const dateTime = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Shanghai', dateStyle: 'short', timeStyle: 'short'
  });
  const starCount = new Intl.NumberFormat('zh-CN');
  const byId = (id) => document.getElementById(id);
  const topbar = byId('topbar');
  const toTop = byId('toTop');
  const search = byId('q');
  const themeButton = byId('themeToggle');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const sort = byId('sort');
  const categoryFilter = byId('categoryFilter');
  const filterBar = byId('filterBar');
  const resultCount = byId('resultCount');
  const resetFilters = byId('resetFilters');
  const cards = byId('all');
  const more = byId('more');
  const sheet = byId('sheet');
  const sheetBody = byId('sheetBody');
  let projects = [];
  let categoryLabels = {};
  let visible = PAGE_SIZE;
  let activeCard = null;
  let activeProject = null;
  let lastVisit = 0;
  const seenProjects = new Set();
  const historyRequests = new Map();

  try {
    const theme = localStorage.getItem('star-board-theme');
    if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  } catch {
    // The toggle still works when browser storage is unavailable.
  }
  try {
    const savedVisit = Number(localStorage.getItem(LAST_VISIT_KEY));
    if (Number.isFinite(savedVisit) && savedVisit > 0) lastVisit = savedVisit;
  } catch {
    // Ignore storage errors in restricted environments.
  }

  function updateScrollUI() {
    const y = window.scrollY;
    topbar?.classList.toggle('is-scrolled', y > 4);
    if (toTop) toTop.hidden = y < 420;
  }
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();
  toTop?.addEventListener('click', () => {
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  });

  function syncUrl() {
    try {
      const url = new URL(location.href);
      const params = url.searchParams;
      const setOrDelete = (key, val) => {
        if (val) params.set(key, val);
        else params.delete(key);
      };
      setOrDelete('q', search.value.trim());
      setOrDelete('cat', categoryFilter.value);
      setOrDelete('sort', sort.value);
      setOrDelete('project', activeProject?.full || '');
      const next = url.pathname + (params.toString() ? '?' + params.toString() : '') + url.hash;
      const current = location.pathname + location.search + location.hash;
      if (next !== current) history.replaceState(null, '', next);
    } catch {
      // Ignore history API restrictions (e.g. sandboxed file:// contexts).
    }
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

  function timeBucket(ts) {
    const elapsedMs = Date.now() - Date.parse(ts);
    if (elapsedMs < 86400000) return '今天';
    if (elapsedMs <= 7 * 86400000) return '近 7 天';
    return '更早';
  }

  function versionBadge(release) {
    const type = release.prerelease ? '测试版' : '正式版';
    const tone = release.prerelease ? 'badge-beta' : 'badge-stable';
    return '<span class="badge version-tag ' + tone + '">' + type + '</span>';
  }

  function isNewSinceLastVisit(project) {
    if (!lastVisit || seenProjects.has(project.full)) return false;
    const latest = project.releases[0];
    if (!latest) return false;
    const published = Date.parse(latest.published_at);
    return Number.isFinite(published) && published > lastVisit;
  }

  function matchesQuery(project, query) {
    const haystacks = [
      project.full,
      project.summary,
      project.desc,
      project.lang && project.lang !== '—' ? project.lang : '',
      project.secondary,
      categoryLabels[project.primary],
      ...(project.topics || []),
    ];
    return haystacks.some((value) => (value || '').toLowerCase().includes(query));
  }

  function renderCard(project) {
    const latest = project.releases[0];
    const description = project.summary ? '<span class="pc-desc">' + escape(project.summary) + '</span>' : '';
    const category = project.secondary ? '<span class="badge version-tag">' + escape(project.secondary) + '</span>' : '';
    const owner = project.owner && project.owner.toLowerCase() !== project.name.toLowerCase()
      ? '<span class="pc-owner">' + escape(project.owner) + '</span>'
      : '';
    const freshBadge = isNewSinceLastVisit(project)
      ? '<span class="new-badge" aria-label="上次访问后有新更新">新</span>'
      : '';
    const version = latest
      ? versionBadge(latest) + category + '<span class="badge version-tag">' + escape(latest.tag) + '</span>' +
        '<time datetime="' + escape(latest.published_at) + '">' + ago(latest.published_at) + '</time>'
      : '<span>暂无 Release</span>' + category;
    const starLabel = starCount.format(project.stars || 0);
    return '<button type="button" class="pcard" data-project="' + escape(project.full) + '" aria-haspopup="dialog">' +
      '<span class="pc-head"><span class="pc-title"><strong>' + escape(project.name) + '</strong>' + owner + freshBadge + '</span>' +
      '<span class="pc-stars" aria-label="' + starLabel + ' 个 Star">⭐ ' + starLabel + '</span></span>' +
      description + '<span class="pc-meta">' + version + '</span></button>';
  }

  function renderCards() {
    const query = search.value.trim().toLowerCase();
    const [primary, secondary] = categoryFilter.value.split('/');
    const results = projects.filter((project) => (
      (!primary || project.primary === primary) && (!secondary || project.secondary === secondary)
    ) && (query
      ? matchesQuery(project, query)
      : project.releases.length > 0
    ));
    if (sort.value === 'stars') {
      results.sort((a, b) => (b.stars || 0) - (a.stars || 0));
    }

    const slice = results.slice(0, visible);
    const showTimeGroups = !query && sort.value !== 'stars' && slice.length > 0;
    if (showTimeGroups) {
      const bucketTotals = new Map();
      for (const item of results) {
        const latest = item.releases[0];
        if (!latest) continue;
        const label = timeBucket(latest.published_at);
        bucketTotals.set(label, (bucketTotals.get(label) || 0) + 1);
      }
      const chunks = [];
      let currentBucket = '';
      for (const project of slice) {
        const latest = project.releases[0];
        if (latest) {
          const label = timeBucket(latest.published_at);
          if (label !== currentBucket) {
            currentBucket = label;
            chunks.push('<div class="time-divider" role="separator">' + label + ' · ' + bucketTotals.get(label) + '</div>');
          }
        }
        chunks.push(renderCard(project));
      }
      cards.innerHTML = chunks.join('');
    } else {
      cards.innerHTML = slice.map(renderCard).join('');
    }

    const hasActiveFilter = Boolean(query || categoryFilter.value);
    filterBar.hidden = !hasActiveFilter;
    resultCount.textContent = '找到 ' + results.length + ' 个项目';
    if (!results.length) cards.innerHTML = '<p class="notice">' + (query ? '没有匹配的项目' : '暂时没有 Release') + '</p>';
    more.hidden = visible >= results.length;
    more.textContent = '加载更多（还有 ' + Math.max(0, results.length - visible) + ' 个）';
  }

  function highlightCodeBlock(rawCode) {
    const escaped = escape(rawCode);
    const tokenRe = /((?:^|\n)[ \t]*(?:#|\/\/)[^\n]*|&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;|&#39;(?:\\.|[^&]|&(?!#39;))*?&#39;|(?:^|[\s(=])--?[a-zA-Z][\w-]*|\b(?:const|let|var|function|return|import|from|export|async|await|if|else|for|while|def|class|pip|npm|pnpm|docker|git|curl|brew|cargo|go|python|node|sudo|true|false|null|None)\b|\b\d+(?:\.\d+)*\b)/g;
    return escaped.replace(tokenRe, (match) => {
      const trimmed = match.trimStart();
      if (trimmed.startsWith('#') || trimmed.startsWith('//')) return '<span class="tok-cmt">' + match + '</span>';
      if (trimmed.startsWith('&quot;') || trimmed.startsWith('&#39;')) return '<span class="tok-str">' + match + '</span>';
      if (trimmed.startsWith('-')) return match.replace(/(--?[a-zA-Z][\w-]*)$/, '<span class="tok-flag">$1</span>');
      if (/^\d/.test(trimmed)) return '<span class="tok-num">' + match + '</span>';
      return '<span class="tok-kw">' + match + '</span>';
    });
  }

  const CONV_TYPES = {
    feat: ['新增', 'conv-feat'],
    新增: ['新增', 'conv-feat'],
    壮举: ['新增', 'conv-feat'],
    fix: ['修复', 'conv-fix'],
    修复: ['修复', 'conv-fix'],
    perf: ['优化', 'conv-perf'],
    优化: ['优化', 'conv-perf'],
    性能: ['优化', 'conv-perf'],
    refactor: ['重构', 'conv-refactor'],
    重构: ['重构', 'conv-refactor'],
    docs: ['文档', 'conv-docs'],
    文档: ['文档', 'conv-docs'],
    chore: ['维护', 'conv-other'],
    维护: ['维护', 'conv-other'],
    杂务: ['维护', 'conv-other'],
    琐事: ['维护', 'conv-other'],
    ci: ['CI', 'conv-other'],
    build: ['构建', 'conv-other'],
    构建: ['构建', 'conv-other'],
    style: ['样式', 'conv-other'],
    样式: ['样式', 'conv-other'],
    test: ['测试', 'conv-other'],
    测试: ['测试', 'conv-other'],
    revert: ['回退', 'conv-other'],
    回退: ['回退', 'conv-other'],
  };

  function shortUrlLabel(href) {
    try {
      const u = new URL(href);
      const host = u.hostname.replace(/^www\./, '');
      const path = u.pathname.replace(/\/$/, '');
      if (!path || path === '/') return host;
      const tail = path.length > 22 ? '/…' + path.slice(-18) : path;
      return host + tail;
    } catch {
      return '链接';
    }
  }

  function linkifyUrls(escapedText) {
    return escapedText.replace(/https?:\/\/[^\s<>"'）】，。；！？]+/g, (raw) => {
      let url = raw;
      let trailing = '';
      while (/[.,;:!?)\]]$/.test(url)) {
        trailing = url.slice(-1) + trailing;
        url = url.slice(0, -1);
      }
      const unescaped = url.replace(/&amp;/g, '&');
      const safe = /^https?:\/\//.test(unescaped) ? unescaped : '';
      if (!safe) return raw;
      return '<a class="note-url" href="' + escape(safe) + '" target="_blank" rel="noopener">' + escape(shortUrlLabel(safe)) + ' ↗</a>' + trailing;
    });
  }

  function formatInlineSegment(text) {
    return escape(text)
      .split(/(`[^`\n]+`)/g)
      .map((part) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
          return '<code class="inline-code">' + part.slice(1, -1) + '</code>';
        }
        let html = part
          .replace(/^#{1,6}\s+(.+)$/gm, '<strong class="note-heading">$1</strong>')
          .replace(/^&gt;\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/gim, (_, kind) => {
            const labels = { NOTE: '注', TIP: '提示', IMPORTANT: '重要', WARNING: '注意', CAUTION: '警告' };
            return '<span class="note-callout-label">' + (labels[kind.toUpperCase()] || kind) + '</span>';
          })
          .replace(/^&gt;\s*#{1,6}\s+(.+)$/gm, '<span class="note-quote"><strong class="note-heading">$1</strong></span>')
          .replace(/^&gt;\s?(.*)$/gm, '<span class="note-quote">$1</span>')
          .replace(/^\s*---+\s*$/gm, '<hr class="note-hr">')
          .replace(/^[ \t]{2,}[-*]\s+/gm, '    ◦ ')
          .replace(/^[-*]\s+/gm, '• ')
          .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
        // 把 conventional commit 前缀（含中英文及常见机翻误译）统一转成柔和中文语义微标（避免重复如「修复 修复...」）
        html = html.replace(
          /^([ \t]*(?:[•◦]\s+)?)(feat|fix|perf|refactor|docs|chore|ci|build|style|test|revert|新增|修复|优化|性能|重构|文档|维护|构建|样式|测试|回退|壮举|杂务|琐事)\s*[:：]\s*/gim,
          (_, prefix, type) => {
            const [label, cls] = CONV_TYPES[type.toLowerCase()] || [type, 'conv-other'];
            return prefix + '<span class="conv-tag ' + cls + '">' + label + '</span> ';
          }
        );
        html = html.replace(/(<span class="conv-tag [^"]+">([^<]+)<\/span>) \2(?=[：:\s]|[\u4e00-\u9fff])/g, '$1 ');
        return linkifyUrls(html);
      })
      .join('');
  }

  function renderMarkdownTable(block) {
    const rows = block.trim().split('\n').map((row) =>
      row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim())
    );
    if (rows.length < 2) return formatInlineSegment(block);
    const headers = rows[0];
    const bodyRows = rows.slice(2);
    const thead = '<thead><tr>' + headers.map((cell) => '<th>' + formatInlineSegment(cell) + '</th>').join('') + '</tr></thead>';
    const tbody = '<tbody>' + bodyRows.map((row) => (
      '<tr>' + headers.map((_, i) => '<td>' + formatInlineSegment(row[i] || '') + '</td>').join('') + '</tr>'
    )).join('') + '</tbody>';
    return '<div class="note-table-wrap"><table class="note-table">' + thead + tbody + '</table></div>';
  }

  function formatInlineText(text) {
    const tableRe = /((?:^|\n)\|[ \t]*[^\n]+\|[ \t]*\n\|[\s\-|:]+\|[ \t]*(?:\n\|[ \t]*[^\n]+\|[ \t]*)+)/g;
    return text.split(tableRe).map((chunk) => {
      const trimmed = chunk.trim();
      if (/^\|[^\n]+\|\n\|[\s\-|:]+\|\n\|/.test(trimmed)) {
        const leading = chunk.startsWith('\n') ? '\n' : '';
        return leading + renderMarkdownTable(trimmed);
      }
      return formatInlineSegment(chunk);
    }).join('');
  }

  function releaseText(text) {
    return String(text || '')
      .split(/(```[^\n]*\n[\s\S]*?```)/g)
      .map((segment) => {
        const match = segment.match(/^```[^\n]*\n([\s\S]*?)```$/);
        if (match) return '<pre class="code-block"><code>' + highlightCodeBlock(match[1].replace(/\n$/, '')) + '</code></pre>';
        return formatInlineText(segment);
      })
      .join('');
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

  function openProjectSheet(project, card = null) {
    if (!project) return;
    if (!seenProjects.has(project.full)) {
      seenProjects.add(project.full);
      card?.querySelector('.new-badge')?.remove();
    }

    activeCard = card;
    activeProject = project;
    byId('sheetTitle').textContent = project.name;
    const metaEl = byId('sheetMeta');
    const metaParts = [
      project.owner,
      '⭐ ' + starCount.format(project.stars || 0),
      project.lang && project.lang !== '—' ? project.lang : '',
      project.secondary || categoryLabels[project.primary] || '',
      project.releases.length ? '共 ' + project.releases.length + ' 个版本' : '',
    ].filter(Boolean);
    metaEl.textContent = metaParts.join(' · ');
    metaEl.hidden = !metaParts.length;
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
    syncUrl();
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
    openProjectSheet(project, card);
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

  byId('sheetClose').addEventListener('click', () => {
    activeProject = null;
    syncUrl();
    sheet.close();
  });
  sheet.addEventListener('cancel', () => {
    activeProject = null;
    syncUrl();
  });
  sheet.addEventListener('click', (event) => {
    if (event.target !== sheet) return;
    const bounds = sheet.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX >= bounds.right ||
        event.clientY < bounds.top || event.clientY >= bounds.bottom) {
      activeProject = null;
      syncUrl();
      sheet.close();
    }
  });
  sheet.addEventListener('close', () => {
    if (document.activeElement === document.body || sheet.contains(document.activeElement)) {
      activeCard?.focus({ preventScroll: true });
    }
    activeCard = null;
    activeProject = null;
    syncUrl();
  });
  search.addEventListener('input', () => {
    visible = PAGE_SIZE;
    renderCards();
    syncUrl();
  });
  sort.addEventListener('change', () => {
    visible = PAGE_SIZE;
    renderCards();
    syncUrl();
  });
  categoryFilter.addEventListener('change', () => {
    visible = PAGE_SIZE;
    renderCards();
    syncUrl();
  });
  resetFilters.addEventListener('click', () => {
    search.value = '';
    categoryFilter.value = '';
    visible = PAGE_SIZE;
    renderCards();
    syncUrl();
    search.focus();
  });
  more.addEventListener('click', () => {
    visible += PAGE_SIZE;
    renderCards();
    cards.querySelectorAll('.pcard')[visible - PAGE_SIZE]?.focus({ preventScroll: true });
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
      categoryLabels = data.categoryLabels || {};
      projects = (data.all || []).map((project) => {
        const [owner, name] = project.full.split('/');
        return {
          ...project,
          owner: owner || '',
          name: name || project.full,
          summary: project.summary ?? project.desc,
          releases: (project.releases || [])
            .filter((release) => Number.isFinite(Date.parse(release.published_at)))
            .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))
        };
      }).sort((a, b) => (Date.parse(b.releases[0]?.published_at) || 0) -
        (Date.parse(a.releases[0]?.published_at) || 0));
      const total = projects.filter((project) => project.releases.length).length;
      const MIN_SUBCATEGORY_ITEMS = 3;
      categoryFilter.innerHTML = '<option value="">分类</option>';
      for (const [key, label] of Object.entries(categoryLabels)) {
        const matches = projects.filter((project) => project.primary === key && project.releases.length > 0);
        if (!matches.length) continue;
        const subCounts = new Map();
        for (const project of matches) {
          if (project.secondary) subCounts.set(project.secondary, (subCounts.get(project.secondary) || 0) + 1);
        }
        const popularSubs = [...subCounts.entries()]
          .filter(([, count]) => count >= MIN_SUBCATEGORY_ITEMS)
          .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'));
        if (popularSubs.length) {
          const group = document.createElement('optgroup');
          group.label = label;
          group.append(new Option('全部' + label + ' (' + matches.length + ')', key));
          for (const [subcategory, count] of popularSubs) {
            group.append(new Option(subcategory + ' (' + count + ')', key + '/' + subcategory));
          }
          categoryFilter.append(group);
        } else {
          categoryFilter.append(new Option(label + ' (' + matches.length + ')', key));
        }
      }
      categoryFilter.disabled = categoryFilter.options.length < 2;
      const generated = (data.generatedAt || '').match(/\d{2}(\d{2}-\d{2}-\d{2} \d{2}:\d{2})/);
      const meta = byId('meta');
      meta.textContent = '共 ' + total + ' 项目' + (generated ? ' · 生成于 ' + generated[1] : '');
      meta.hidden = false;
      search.disabled = false;
      sort.disabled = false;

      // 从 URL 恢复筛选/搜索/指定项目状态
      const params = new URLSearchParams(location.search);
      const qParam = params.get('q');
      const catParam = params.get('cat');
      const sortParam = params.get('sort');
      const projectParam = params.get('project');
      if (qParam) search.value = qParam;
      if (catParam && [...categoryFilter.options].some((opt) => opt.value === catParam)) {
        categoryFilter.value = catParam;
      }
      if (sortParam === 'updated' || sortParam === 'stars') sort.value = sortParam;

      renderCards();
      if (projectParam) {
        const target = projects.find((item) => item.full.toLowerCase() === projectParam.toLowerCase());
        if (target) {
          const card = cards.querySelector('[data-project="' + CSS.escape(target.full) + '"]');
          openProjectSheet(target, card);
        }
      }
      try {
        localStorage.setItem(LAST_VISIT_KEY, String(Date.now()));
      } catch {
        // Ignore storage errors.
      }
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
