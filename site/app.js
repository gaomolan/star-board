/* The feed and search share project metadata from the generated snapshot. */
(() => {
  'use strict';

  const PAGE_SIZE = 20;
  const LAST_VISIT_KEY = 'star-board-last-visit';
  const CHECK_SVG = '<svg class="picker-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>';
  const STAR_SVG = '<svg class="star-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.55 5.17 5.7.83-4.12 4.02.97 5.68L12 16.52 6.9 19.2l.97-5.68-4.12-4.02 5.7-.83L12 3.5Z"/></svg>';
  const SORT_ITEMS = [
    { type: 'option', value: 'updated', label: '更新时间', shortLabel: '更新时间' },
    { type: 'option', value: 'stars', label: 'Star 数量', shortLabel: 'Star 数量' },
  ];
  const dateTime = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Shanghai', dateStyle: 'short', timeStyle: 'short'
  });
  const starCount = new Intl.NumberFormat('zh-CN');
  const byId = (id) => document.getElementById(id);
  const topbar = byId('topbar');
  const toTop = byId('toTop');
  const search = byId('q');
  const searchToggle = byId('searchToggle');
  const themeButton = byId('themeToggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const categoryBtn = byId('categoryBtn');
  const sortBtn = byId('sortBtn');
  const pickerBackdrop = byId('pickerBackdrop');
  const pickerMenu = byId('pickerMenu');
  const pickerTitle = byId('pickerTitle');
  const pickerList = byId('pickerList');
  const pickerClose = byId('pickerClose');
  const filterBar = byId('filterBar');
  const resultCount = byId('resultCount');
  const resetFilters = byId('resetFilters');
  const cards = byId('all');
  const more = byId('more');
  const catRailList = byId('catRailList');
  const detailEmpty = byId('detailEmpty');
  const detailView = byId('detailView');
  const detailBody = byId('detailBody');
  const sheet = byId('sheet');
  const sheetBody = byId('sheetBody');
  const isDesktopSplit = () => window.innerWidth >= 1024;

  let projects = [];
  let categoryLabels = {};
  let categoryItems = [];
  let selectedCategory = '';
  let selectedSort = '';
  let activePicker = null;
  let visible = PAGE_SIZE;
  let activeCard = null;
  let activeProject = null;
  let lastVisit = 0;
  const seenProjects = new Set();
  const historyRequests = new Map();

  try {
    const theme = localStorage.getItem('star-board-theme');
    document.documentElement.dataset.theme = theme === 'light' ? 'light' : 'dark';
  } catch {
    document.documentElement.dataset.theme = 'dark';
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
    if (activePicker && window.innerWidth >= 600) positionPickerPopover();
  }
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();
  toTop?.addEventListener('click', () => {
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
  });

  function setMobileSearchOpen(open) {
    topbar?.classList.toggle('search-open', open);
    searchToggle?.setAttribute('aria-expanded', open ? 'true' : 'false');
    searchToggle?.setAttribute('aria-label', open ? '收起搜索' : '打开搜索');
  }
  searchToggle?.addEventListener('click', () => {
    const next = !topbar.classList.contains('search-open');
    setMobileSearchOpen(next);
    if (next) {
      search.focus();
    } else if (search.value) {
      search.value = '';
      visible = PAGE_SIZE;
      renderCards();
      syncUrl();
    }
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
      setOrDelete('cat', selectedCategory);
      setOrDelete('sort', selectedSort);
      setOrDelete('project', activeProject?.full || '');
      const next = url.pathname + (params.toString() ? '?' + params.toString() : '') + url.hash;
      const current = location.pathname + location.search + location.hash;
      if (next !== current) history.replaceState(null, '', next);
    } catch {
      // Ignore history API restrictions (e.g. sandboxed file:// contexts).
    }
  }

  function updateThemeButton() {
    const dark = document.documentElement.dataset.theme !== 'light';
    const label = dark ? '切换到浅色模式' : '切换到深色模式';
    themeButton.querySelector('[data-icon="moon"]').toggleAttribute('hidden', dark);
    themeButton.querySelector('[data-icon="sun"]').toggleAttribute('hidden', !dark);
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
    if (themeColorMeta) themeColorMeta.content = dark ? '#08090a' : '#e4e7ec';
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

  function updatePickerTriggers() {
    const catOption = categoryItems.find((item) => item.type === 'option' && item.value === selectedCategory);
    categoryBtn.querySelector('.picker-label').textContent = selectedCategory && catOption ? catOption.shortLabel : '分类';
    categoryBtn.classList.toggle('is-active', Boolean(selectedCategory));

    const sortOption = SORT_ITEMS.find((item) => item.value === selectedSort);
    sortBtn.querySelector('.picker-label').textContent = selectedSort && sortOption ? sortOption.shortLabel : '排序';
    sortBtn.classList.toggle('is-active', Boolean(selectedSort));
    renderCatRail();
  }

  function renderCatRail() {
    if (!catRailList || !categoryItems.length) return;
    catRailList.innerHTML = categoryItems.map((item) => {
      if (item.type === 'group') {
        return '<div class="cat-rail-group">' + escape(item.label) + '</div>';
      }
      const selected = item.value === selectedCategory;
      const cls = 'cat-rail-item' + (item.sub ? ' is-sub' : '') + (selected ? ' is-selected' : '');
      const countHtml = item.count != null ? '<span class="cat-rail-count">' + item.count + '</span>' : '';
      return '<button type="button" class="' + cls + '" data-value="' + escape(item.value) + '"' +
        (selected ? ' aria-current="true"' : '') + '><span>' + escape(item.label) + '</span>' + countHtml + '</button>';
    }).join('');
  }

  catRailList?.addEventListener('click', (event) => {
    const btn = event.target.closest('.cat-rail-item');
    if (!btn) return;
    selectedCategory = btn.dataset.value || '';
    visible = PAGE_SIZE;
    updatePickerTriggers();
    renderCards();
    syncUrl();
    byId('feedMain')?.scrollTo({ top: 0 });
  });

  function positionPickerPopover() {
    if (!activePicker) return;
    if (window.innerWidth < 600) {
      pickerMenu.style.top = '';
      pickerMenu.style.left = '';
      return;
    }
    const trigger = activePicker === 'category' ? categoryBtn : sortBtn;
    const rect = trigger.getBoundingClientRect();
    const menuWidth = pickerMenu.offsetWidth || (activePicker === 'sort' ? 176 : 248);
    const left = Math.max(12, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 12));
    const top = Math.min(rect.bottom + 6, window.innerHeight - 160);
    pickerMenu.style.left = left + 'px';
    pickerMenu.style.top = top + 'px';
  }

  function closePicker(restoreFocus = false) {
    if (!activePicker) return;
    const trigger = activePicker === 'category' ? categoryBtn : sortBtn;
    activePicker = null;
    categoryBtn.setAttribute('aria-expanded', 'false');
    sortBtn.setAttribute('aria-expanded', 'false');
    pickerBackdrop.hidden = true;
    pickerMenu.hidden = true;
    document.documentElement.classList.remove('picker-open');
    if (restoreFocus) trigger.focus({ preventScroll: true });
  }

  function openPicker(kind) {
    if (activePicker === kind) {
      closePicker(true);
      return;
    }
    activePicker = kind;
    const isSort = kind === 'sort';
    const items = isSort ? SORT_ITEMS : categoryItems;
    const currentValue = isSort ? selectedSort : selectedCategory;

    categoryBtn.setAttribute('aria-expanded', kind === 'category' ? 'true' : 'false');
    sortBtn.setAttribute('aria-expanded', isSort ? 'true' : 'false');
    pickerTitle.textContent = isSort ? '排序方式' : '选择分类';
    pickerMenu.classList.toggle('is-sort', isSort);

    pickerList.innerHTML = items.map((item) => {
      if (item.type === 'group') {
        return '<div class="picker-group-label" role="presentation">' + escape(item.label) + '</div>';
      }
      const selected = item.value === currentValue;
      const countHtml = item.count != null ? '<span>' + item.count + '</span>' : '';
      const checkHtml = selected ? CHECK_SVG : '';
      const cls = 'picker-option' + (item.sub ? ' is-sub' : '') + (selected ? ' is-selected' : '');
      return '<button type="button" class="' + cls + '" role="option" aria-selected="' + selected +
        '" data-value="' + escape(item.value) + '"><span>' + escape(item.label) + '</span>' +
        '<span class="picker-opt-meta">' + countHtml + checkHtml + '</span></button>';
    }).join('');

    pickerBackdrop.hidden = false;
    pickerMenu.hidden = false;
    if (window.innerWidth < 600) {
      document.documentElement.classList.add('picker-open');
    }
    positionPickerPopover();
    const selectedEl = pickerList.querySelector('.picker-option.is-selected') || pickerList.querySelector('.picker-option');
    selectedEl?.scrollIntoView({ block: 'nearest' });
  }

  categoryBtn.addEventListener('click', () => openPicker('category'));
  sortBtn.addEventListener('click', () => openPicker('sort'));
  pickerBackdrop.addEventListener('click', () => closePicker(true));
  pickerClose.addEventListener('click', () => closePicker(true));
  pickerList.addEventListener('click', (event) => {
    const option = event.target.closest('.picker-option');
    if (!option || !activePicker) return;
    const value = option.dataset.value || '';
    if (activePicker === 'category') selectedCategory = value;
    else selectedSort = value;
    visible = PAGE_SIZE;
    updatePickerTriggers();
    renderCards();
    syncUrl();
    closePicker(true);
  });
  function updateSelectedCardHighlight() {
    const activeFull = activeProject?.full || '';
    cards.querySelectorAll('.pcard').forEach((card) => {
      const selected = Boolean(activeFull) && card.dataset.project === activeFull;
      card.classList.toggle('is-selected', selected);
      if (selected) card.setAttribute('aria-current', 'true');
      else card.removeAttribute('aria-current');
    });
  }

  function clearDesktopDetail() {
    activeProject = null;
    activeCard = null;
    if (detailView) detailView.hidden = true;
    if (detailEmpty) detailEmpty.hidden = false;
    updateSelectedCardHighlight();
    syncUrl();
  }

  window.addEventListener('resize', () => {
    if (activePicker) {
      document.documentElement.classList.toggle('picker-open', window.innerWidth < 600);
      positionPickerPopover();
    }
    if (isDesktopSplit() && sheet.open && activeProject) {
      const target = activeProject;
      sheet.close();
      openProjectSheet(target, cards.querySelector('[data-project="' + CSS.escape(target.full) + '"]'));
    } else if (!isDesktopSplit() && detailView && !detailView.hidden) {
      detailView.hidden = true;
      detailEmpty.hidden = false;
    }
  });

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
      ? versionBadge(latest) + category + '<span class="badge version-tag version-mono">' + escape(latest.tag) + '</span>' +
        '<time datetime="' + escape(latest.published_at) + '">' + ago(latest.published_at) + '</time>'
      : '<span class="no-release">暂无 Release</span>' + category;
    const starLabel = starCount.format(project.stars || 0);
    return '<button type="button" class="pcard" data-project="' + escape(project.full) + '" aria-haspopup="dialog">' +
      '<span class="pc-head"><span class="pc-title"><strong>' + escape(project.name) + '</strong>' + owner + freshBadge + '</span>' +
      '<span class="pc-stars" aria-label="' + starLabel + ' 个 Star">' + STAR_SVG + starLabel + '</span></span>' +
      description + '<span class="pc-meta">' + version + '</span></button>';
  }

  function renderCards() {
    const query = search.value.trim().toLowerCase();
    const [primary, secondary] = selectedCategory.split('/');
    const results = projects.filter((project) => (
      (!primary || project.primary === primary) && (!secondary || project.secondary === secondary)
    ) && (query
      ? matchesQuery(project, query)
      : project.releases.length > 0
    ));
    if (selectedSort === 'stars') {
      results.sort((a, b) => (b.stars || 0) - (a.stars || 0));
    }

    const slice = results.slice(0, visible);
    const showTimeGroups = !query && selectedSort !== 'stars' && slice.length > 0;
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

    const hasActiveFilter = Boolean(query || selectedCategory);
    filterBar.hidden = !hasActiveFilter;
    resultCount.textContent = '找到 ' + results.length + ' 个项目';
    if (!results.length) cards.innerHTML = '<p class="notice">' + (query ? '没有匹配的项目' : '暂时没有 Release') + '</p>';
    more.hidden = visible >= results.length;
    more.textContent = '加载更多（还有 ' + Math.max(0, results.length - visible) + ' 个）';
    updateSelectedCardHighlight();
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
    const codes = [];
    let html = escape(text).replace(/`([^`\n]+)`/g, (_, code) => {
      const idx = codes.push(code) - 1;
      return '\u0000CODE' + idx + '\u0000';
    });
    html = html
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
    html = html.replace(
      /^([ \t]*(?:[•◦]\s+)?)(?:(\u0000CODE(\d+)\u0000|[0-9a-f]{7,10})\s+)?(feat|fix|perf|refactor|docs|chore|ci|build|style|test|revert|新增|修复|优化|性能|重构|文档|维护|构建|样式|测试|回退|壮举|杂务|琐事)\s*[:：]\s*/gim,
      (match, prefix, hash, codeIdx, type) => {
        if (codeIdx !== undefined && !/^[0-9a-f]{7,10}$/i.test(codes[Number(codeIdx)] || '')) return match;
        const [label, cls] = CONV_TYPES[type.toLowerCase()] || [type, 'conv-other'];
        return prefix + (hash ? hash + ' ' : '') + '<span class="conv-tag ' + cls + '">' + label + '</span> ';
      }
    );
    html = html.replace(/(<span class="conv-tag [^"]+">([^<]+)<\/span>) \2(?=[：:\s]|[\u4e00-\u9fff])/g, '$1 ');
    html = linkifyUrls(html);
    return html.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) =>
      '<code class="inline-code">' + codes[Number(idx)] + '</code>'
    );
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
      '<summary><span class="badge version-tag version-mono">' + escape(release.tag) + '</span>' + versionBadge(release) + time + '</summary>' +
      '<div class="release-content"><time datetime="' + escape(release.published_at) + '">' + exact + ' UTC+8</time>' +
      note + (url ? '<a class="sheet-link" href="' + escape(url) + '" target="_blank" rel="noopener">查看原始 Release ↗</a>' : '') +
      '</div></details>';
  }

  function populateProjectDetail(prefix, project) {
    byId(prefix + 'Title').textContent = project.name;
    const metaEl = byId(prefix + 'Meta');
    const metaParts = [
      project.owner,
      '★ ' + starCount.format(project.stars || 0),
      project.lang && project.lang !== '—' ? project.lang : '',
      project.secondary || categoryLabels[project.primary] || '',
      project.releases.length ? '共 ' + project.releases.length + ' 个版本' : '',
    ].filter(Boolean);
    metaEl.textContent = metaParts.join(' · ');
    metaEl.hidden = !metaParts.length;
    const desc = byId(prefix + 'Desc');
    desc.textContent = project.summary || '';
    desc.hidden = !project.summary;
    const repo = byId(prefix + 'Repo');
    const url = httpsUrl(project.url);
    repo.hidden = !url;
    if (url) repo.href = url;
    const body = byId(prefix + 'Body');
    body.innerHTML = project.releases.length
      ? project.releases.map(renderRelease).join('')
      : '<p class="notice">暂无 Release</p>';
    body.scrollTop = 0;
  }

  function openProjectSheet(project, card = null) {
    if (!project) return;
    closePicker(false);
    if (!seenProjects.has(project.full)) {
      seenProjects.add(project.full);
      card?.querySelector('.new-badge')?.remove();
    }

    activeCard = card;
    activeProject = project;
    if (isDesktopSplit() && detailView && detailEmpty) {
      if (sheet.open) sheet.close();
      populateProjectDetail('detail', project);
      detailEmpty.hidden = true;
      detailView.hidden = false;
      updateSelectedCardHighlight();
      syncUrl();
      return;
    }
    populateProjectDetail('sheet', project);
    sheet.showModal();
    syncUrl();
  }

  function bindReleaseContainer(container) {
    if (!container) return;
    container.addEventListener('toggle', async (event) => {
      const details = event.target;
      if (!details.matches('.sheet-rel[open]')) return;
      container.querySelectorAll('.sheet-rel[open]').forEach((release) => {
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

    container.addEventListener('click', (event) => {
      const summary = event.target.closest('.sheet-rel > summary');
      if (!summary || summary.parentElement.open) return;
      requestAnimationFrame(() => {
        if (summary.getBoundingClientRect().top < container.getBoundingClientRect().top) {
          summary.scrollIntoView({ block: 'start' });
        }
      });
    });
  }

  bindReleaseContainer(sheetBody);
  bindReleaseContainer(detailBody);
  byId('detailClose')?.addEventListener('click', clearDesktopDetail);

  cards.addEventListener('click', (event) => {
    const card = event.target.closest('[data-project]');
    if (!card) return;
    const project = projects.find((item) => item.full === card.dataset.project);
    openProjectSheet(project, card);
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
  resetFilters.addEventListener('click', () => {
    search.value = '';
    selectedCategory = '';
    visible = PAGE_SIZE;
    updatePickerTriggers();
    renderCards();
    syncUrl();
    if (window.innerWidth < 600) setMobileSearchOpen(false);
    else search.focus();
  });
  more.addEventListener('click', () => {
    visible += PAGE_SIZE;
    renderCards();
    cards.querySelectorAll('.pcard')[visible - PAGE_SIZE]?.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activePicker) {
      event.preventDefault();
      closePicker(true);
      return;
    }
    const inInput = Boolean(event.target.closest('input, textarea, [contenteditable]'));
    if (event.key === 'Escape' && isDesktopSplit() && activeProject && !sheet.open && !inInput) {
      event.preventDefault();
      clearDesktopDetail();
      return;
    }
    if (isDesktopSplit() && !sheet.open && !activePicker && !inInput &&
        (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'j' || event.key === 'k')) {
      const list = [...cards.querySelectorAll('.pcard')];
      if (!list.length) return;
      event.preventDefault();
      const idx = activeProject ? list.findIndex((el) => el.dataset.project === activeProject.full) : -1;
      const forward = event.key === 'ArrowDown' || event.key === 'j';
      const nextIdx = idx < 0
        ? (forward ? 0 : list.length - 1)
        : Math.max(0, Math.min(list.length - 1, idx + (forward ? 1 : -1)));
      const nextCard = list[nextIdx];
      const project = projects.find((item) => item.full === nextCard.dataset.project);
      if (project) {
        openProjectSheet(project, nextCard);
        nextCard.scrollIntoView({ block: 'nearest' });
      }
      return;
    }
    if (event.key !== '/' || sheet.open || activePicker || search.disabled || inInput) return;
    event.preventDefault();
    if (window.innerWidth < 600) setMobileSearchOpen(true);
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
      categoryItems = [{ type: 'option', value: '', label: '全部分类', shortLabel: '分类', count: total }];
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
          categoryItems.push({ type: 'group', label });
          categoryItems.push({ type: 'option', value: key, label: '全部' + label, shortLabel: label, count: matches.length });
          for (const [subcategory, count] of popularSubs) {
            categoryItems.push({ type: 'option', value: key + '/' + subcategory, label: subcategory, shortLabel: subcategory, count, sub: true });
          }
        } else {
          categoryItems.push({ type: 'option', value: key, label, shortLabel: label, count: matches.length });
        }
      }
      categoryBtn.disabled = categoryItems.length < 2;
      sortBtn.disabled = false;

      const generated = (data.generatedAt || '').match(/\d{2}(\d{2}-\d{2}-\d{2} \d{2}:\d{2})/);
      const meta = byId('meta');
      meta.textContent = '共 ' + total + ' 项目' + (generated ? ' · 生成于 ' + generated[1] : '');
      meta.hidden = false;
      search.disabled = false;

      const params = new URLSearchParams(location.search);
      const qParam = params.get('q');
      const catParam = params.get('cat');
      const sortParam = params.get('sort');
      const projectParam = params.get('project');
      if (qParam) {
        search.value = qParam;
        if (window.innerWidth < 600) setMobileSearchOpen(true);
      }
      if (catParam && categoryItems.some((item) => item.type === 'option' && item.value === catParam)) {
        selectedCategory = catParam;
      }
      if (sortParam === 'updated' || sortParam === 'stars') selectedSort = sortParam;

      updatePickerTriggers();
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
