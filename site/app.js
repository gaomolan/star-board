/* The feed and search share project metadata from the generated snapshot. */
(() => {
  'use strict';

  const PAGE_SIZE = 20;
  const PAGE_TITLE = 'Star 动态看板';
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
  const feed = byId('feed');
  const feedMain = byId('feedMain');
  const topbar = byId('topbar');
  const toTop = byId('toTop');
  const scrollSentinel = byId('scrollSentinel');
  const toTopSentinel = byId('toTopSentinel');
  const search = byId('q');
  const searchToggle = byId('searchToggle');
  const themeButton = byId('themeToggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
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

  window.addEventListener('scroll', () => {
    if (activePicker && window.innerWidth >= 600) positionPickerPopover();
  }, { passive: true });
  if ('IntersectionObserver' in window && scrollSentinel && toTopSentinel) {
    new IntersectionObserver(([entry]) => {
      topbar?.classList.toggle('is-scrolled', !entry.isIntersecting);
    }).observe(scrollSentinel);
    new IntersectionObserver(([entry]) => {
      if (toTop) toTop.hidden = entry.isIntersecting;
    }).observe(toTopSentinel);
  } else {
    const updateScrollUI = () => {
      const y = window.scrollY;
      topbar?.classList.toggle('is-scrolled', y > 4);
      if (toTop) toTop.hidden = y < 420;
    };
    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();
  }
  toTop?.addEventListener('click', () => {
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    if (document.activeElement === toTop) feedMain?.focus({ preventScroll: true });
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
    if (themeColorMeta) themeColorMeta.content = dark ? '#090a0b' : '#fcfcfd';
    if (colorSchemeMeta) colorSchemeMeta.content = dark ? 'dark' : 'light';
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
  window.addEventListener('storage', (event) => {
    if (event.key !== 'star-board-theme') return;
    document.documentElement.dataset.theme = event.newValue === 'light' ? 'light' : 'dark';
    updateThemeButton();
  });
  updateThemeButton();
  themeButton.hidden = false;

  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function isEnglishDominant(text) {
    const value = String(text || '');
    const chinese = (value.match(/[\u3400-\u9fff]/g) || []).length;
    const latin = (value.match(/[A-Za-z]/g) || []).length;
    return latin > chinese;
  }
  function setEnglishLang(el, text) {
    if (!el) return;
    if (isEnglishDominant(text)) el.setAttribute('lang', 'en');
    else el.removeAttribute('lang');
  }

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

  function freshnessClass(ts) {
    const elapsedDays = (Date.now() - Date.parse(ts)) / 86400000;
    if (!Number.isFinite(elapsedDays) || elapsedDays > 365) return 'fresh-stale';
    return elapsedDays <= 30 ? 'fresh-recent' : 'fresh-mid';
  }

  function exactDate(ts) {
    const ms = Date.parse(ts);
    return Number.isFinite(ms) ? dateTime.format(new Date(ms)).slice(0, 10) : '';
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
    if (feed) feed.inert = false;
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
    if (feed) feed.inert = true;
    if (window.innerWidth < 600) {
      document.documentElement.classList.add('picker-open');
    }
    positionPickerPopover();
    const selectedEl = pickerList.querySelector('.picker-option.is-selected') || pickerList.querySelector('.picker-option');
    selectedEl?.focus({ preventScroll: true });
    selectedEl?.scrollIntoView({ block: 'nearest' });
  }

  categoryBtn.addEventListener('click', () => openPicker('category'));
  sortBtn.addEventListener('click', () => openPicker('sort'));
  pickerBackdrop.addEventListener('click', () => closePicker(true));
  pickerClose.addEventListener('click', () => closePicker(true));
  pickerList.addEventListener('keydown', (event) => {
    const options = [...pickerList.querySelectorAll('.picker-option')];
    if (!options.length) return;
    const index = options.indexOf(document.activeElement);
    let next = -1;
    if (event.key === 'ArrowDown') next = Math.min(options.length - 1, index + 1);
    else if (event.key === 'ArrowUp') next = Math.max(0, index <= 0 ? 0 : index - 1);
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = options.length - 1;
    else return;
    event.preventDefault();
    options[next].focus({ preventScroll: true });
    options[next].scrollIntoView({ block: 'nearest' });
  });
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
    document.title = PAGE_TITLE;
    if (detailView) detailView.hidden = true;
    if (detailEmpty) detailEmpty.hidden = false;
    updateSelectedCardHighlight();
    syncUrl();
  }

  window.addEventListener('resize', () => {
    cards.querySelectorAll('.pcard').forEach((card) => {
      if (isDesktopSplit()) card.removeAttribute('aria-haspopup');
      else card.setAttribute('aria-haspopup', 'dialog');
    });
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

  function formatDisplayTag(tag) {
    const s = String(tag || '');
    if (s.length <= 22) return s;
    let short = s.replace(/(?:[.\-_]\d{9,}(?:[.\-_]\d+)?(?:[.\-_]g?[0-9a-f]{7,16})?|[.\-_]g[0-9a-f]{7,16})$/, '');
    if (short.length > 22) {
      const stripped = short.replace(/^[a-z0-9][a-z0-9._-]*?-(?=(?:(?:alpha|beta|rc|nightly|canary|stable|dev|preview)[.\-_])?v?\d+\.\d+)/i, '');
      if (stripped.length >= 4 && stripped.length < short.length) short = stripped;
    }
    return short.length >= 4 ? short : s;
  }

  function versionTagBadge(tag) {
    const display = formatDisplayTag(tag);
    return '<span class="badge version-tag version-mono"' +
      (display !== tag || String(tag || '').length > 20 ? ' title="' + escape(tag) + '"' : '') + '>' + escape(display) + '</span>';
  }

  function renderCard(project) {
    const latest = project.releases[0];
    const description = project.summary ? '<span class="pc-desc">' + escape(project.summary) + '</span>' : '';
    const category = project.secondary ? '<span class="badge version-tag">' + escape(project.secondary) + '</span>' : '';
    const freshBadge = isNewSinceLastVisit(project)
      ? '<span class="new-badge" aria-label="上次访问后有新更新">新</span>'
      : '';
    const version = latest
      ? category + versionTagBadge(latest.tag) +
        '<time class="' + freshnessClass(latest.published_at) + '" datetime="' + escape(latest.published_at) +
        '" title="最近更新：' + escape(exactDate(latest.published_at)) + '">' + ago(latest.published_at) + '</time>'
      : '<span class="no-release">暂无 Release</span>' + category;
    const starLabel = starCount.format(project.stars || 0);
    return '<button type="button" class="pcard" data-project="' + escape(project.full) + '"' +
      (isDesktopSplit() ? '' : ' aria-haspopup="dialog"') + '>' +
      '<span class="pc-head"><span class="pc-title"><strong>' + escape(project.name) + '</strong>' + freshBadge + '</span>' +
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
    const tokenRe = /((?:^|\n)[ \t]*(?:#|\/\/)[^\n]*|&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;|&#39;(?:\\.|[^&]|&(?!#39;))*?&#39;|(?:^|[\s(=])--?[a-zA-Z][\w-]*)/g;
    return escaped.replace(tokenRe, (match) => {
      const trimmed = match.trimStart();
      if (trimmed.startsWith('#') || trimmed.startsWith('//')) return '<span class="tok-cmt">' + match + '</span>';
      if (trimmed.startsWith('&quot;') || trimmed.startsWith('&#39;')) return '<span class="tok-accent">' + match + '</span>';
      return match.replace(/(--?[a-zA-Z][\w-]*)$/, '<span class="tok-accent">$1</span>');
    });
  }

  const CONV_TYPES = {
    feat: ['新增', 'conv-feat'],
    feature: ['新增', 'conv-feat'],
    added: ['新增', 'conv-feat'],
    新增: ['新增', 'conv-feat'],
    已新增: ['新增', 'conv-feat'],
    功能新增: ['新增', 'conv-feat'],
    新功能: ['新增', 'conv-feat'],
    壮举: ['新增', 'conv-feat'],
    fix: ['修复', 'conv-fix'],
    fixed: ['修复', 'conv-fix'],
    修复: ['修复', 'conv-fix'],
    已修复: ['修复', 'conv-fix'],
    错误修复: ['修复', 'conv-fix'],
    问题修复: ['修复', 'conv-fix'],
    缺陷修复: ['修复', 'conv-fix'],
    perf: ['优化', 'conv-perf'],
    improved: ['优化', 'conv-perf'],
    优化: ['优化', 'conv-perf'],
    已优化: ['优化', 'conv-perf'],
    性能: ['优化', 'conv-perf'],
    性能优化: ['优化', 'conv-perf'],
    改进: ['优化', 'conv-perf'],
    已改进: ['优化', 'conv-perf'],
    refactor: ['重构', 'conv-refactor'],
    重构: ['重构', 'conv-refactor'],
    docs: ['文档', 'conv-docs'],
    文档: ['文档', 'conv-docs'],
    chore: ['维护', 'conv-other'],
    维护: ['维护', 'conv-other'],
    杂务: ['维护', 'conv-other'],
    琐事: ['维护', 'conv-other'],
    清理: ['维护', 'conv-other'],
    移除: ['维护', 'conv-other'],
    已移除: ['维护', 'conv-other'],
    removed: ['维护', 'conv-other'],
    ci: ['CI', 'conv-other'],
    build: ['构建', 'conv-other'],
    构建: ['构建', 'conv-other'],
    style: ['样式', 'conv-other'],
    样式: ['样式', 'conv-other'],
    test: ['测试', 'conv-other'],
    测试: ['测试', 'conv-other'],
    revert: ['回退', 'conv-other'],
    回退: ['回退', 'conv-other'],
    security: ['安全', 'conv-fix'],
    安全: ['安全', 'conv-fix'],
    i18n: ['语言', 'conv-other'],
    语言: ['语言', 'conv-other'],
    调整: ['变更', 'conv-other'],
    变更: ['变更', 'conv-other'],
    已变更: ['变更', 'conv-other'],
    已更改: ['变更', 'conv-other'],
    changed: ['变更', 'conv-other'],
  };
  const BRACKET_CONV = {
    新增: '新增', 已新增: '新增', 修复: '修复', 已修复: '修复',
    改进: '优化', 已改进: '优化', 优化: '优化', 已优化: '优化',
    清理: '维护', 调整: '变更', 重构: '重构', 安全: '安全',
    变更: '变更', 已变更: '变更', 已更改: '变更', 移除: '维护', 已移除: '维护',
  };
  const BACKTICK_CONV = new Set([
    '新增', '已新增', '修复', '已修复', '优化', '已优化', '改进', '已改进',
    '变更', '已变更', '已更改', '移除', '已移除', 'added', 'fixed', 'changed', 'improved', 'removed',
  ]);
  const CONV_TYPE_RE = Object.keys(CONV_TYPES).sort((a, b) => b.length - a.length).join('|');
  const HASH_LINE_RE = /^([ \t]*(?:[•◦]\s+)?)(?:\u0000CODE(\d+)\u0000|([0-9a-f]{7,10}))(?![0-9a-f])[ \t]+/gim;
  const CONV_LINE_RE = new RegExp(
    '^([ \\t]*(?:[•◦]\\s+)?(?:<span class="commit-hash">[0-9a-f]{7,10}<\\/span>\\s+)?)' +
    '(?:(\\u0000CODE(\\d+)\\u0000|(?=[0-9a-f]*\\d)[0-9a-f]{7,10})\\s+)?' +
    '(' + CONV_TYPE_RE + ')(?:\\([^)\\n]+\\))?\\s*[:：]\\s*', 'i'
  );
  const MODULE_PREFIX_RE = /^[ \t]*[•◦]\s+[a-z][a-z0-9._/-]{1,32}\s*[:：]/i;
  const BRACKET_LINE_RE = /^([ \t]*(?:[•◦]\s+)?(?:<span class="commit-hash">[0-9a-f]{7,10}<\/span>\s+)?)\[(已?(?:新增|修复|改进|优化|变更|移除)|已更改|清理|调整|重构|安全)\][ \t]*/gm;
  const BACKTICK_CONV_RE = /^([ \t]*(?:[•◦]\s+)?(?:<span class="commit-hash">[0-9a-f]{7,10}<\/span>\s+)?)\u0000CODE(\d+)\u0000[ \t]+/gm;
  const CONV_DEDUP_RE = /(<span class="conv-tag [^"]+">(新增|修复|优化|重构|维护|清理|调整)<\/span>) \2(?:了)?(?:[：:][ \t]*|[ \t]+|(?![的中后时前器])(?=[\u4e00-\u9fffA-Za-z0-9\u0000「“]))/g;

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

  function extractInlineCodes(escapedText, codes) {
    // Support author shorthand like ` ``` ` (single backtick wrapping spaced multi-backticks)
    const pre = escapedText.replace(/`[ \t]+(`{2,})[ \t]+`/g, (_, ticks) => {
      const idx = codes.push(ticks) - 1;
      return '\u0000CODE' + idx + '\u0000';
    });
    let out = '';
    let i = 0;
    while (i < pre.length) {
      if (pre[i] !== '`') { out += pre[i++]; continue; }
      let n = 0;
      while (i + n < pre.length && pre[i + n] === '`') n++;
      let j = i + n;
      let close = -1;
      while (j < pre.length && pre[j] !== '\n') {
        if (pre[j] === '`') {
          let m = 0;
          while (j + m < pre.length && pre[j + m] === '`') m++;
          if (m === n) { close = j; break; }
          j += m;
          continue;
        }
        j++;
      }
      if (close > i + n) {
        let inner = pre.slice(i + n, close);
        const validMulti = n === 1 || inner.includes('`');
        if (validMulti) {
          if (inner.length >= 2 && inner.startsWith(' ') && inner.endsWith(' ') && /[^ ]/.test(inner)) {
            inner = inner.slice(1, -1);
          }
          if (inner.trim()) {
            const idx = codes.push(inner) - 1;
            out += '\u0000CODE' + idx + '\u0000';
            i = close + n;
            continue;
          }
        }
      }
      out += pre.slice(i, i + n);
      i += n;
    }
    return out;
  }

  function applyConvLineTags(html, codes) {
    const lines = html.split('\n');
    const isBullet = (line) => /^[ \t]*[•◦]\s+/.test(line);
    const convertLine = (line) => line.replace(CONV_LINE_RE, (match, prefix, hash, codeIdx, type) => {
      if (codeIdx !== undefined &&
          (!/^[0-9a-f]{7,10}$/i.test(codes[Number(codeIdx)] || '') || !/\d/.test(codes[Number(codeIdx)]))) {
        return match;
      }
      const [label, cls] = CONV_TYPES[type.toLowerCase()] || [type, 'conv-other'];
      return prefix + (hash ? '<span class="commit-hash">' + hash + '</span> ' : '') +
        '<span class="conv-tag ' + cls + '">' + label + '</span> ';
    });
    for (let i = 0; i < lines.length;) {
      if (!isBullet(lines[i])) {
        lines[i] = convertLine(lines[i]);
        i++;
        continue;
      }
      let end = i;
      while (end < lines.length && isBullet(lines[end])) end++;
      let skipModuleList = false;
      if (end - i >= 3) {
        let convHits = 0;
        let moduleHits = 0;
        for (let k = i; k < end; k++) {
          if (CONV_LINE_RE.test(lines[k])) convHits++;
          else if (MODULE_PREFIX_RE.test(lines[k])) moduleHits++;
        }
        skipModuleList = moduleHits > convHits;
      }
      if (!skipModuleList) {
        for (let k = i; k < end; k++) lines[k] = convertLine(lines[k]);
      }
      i = end;
    }
    return lines.join('\n');
  }

  function formatInlineSegment(text) {
    const codes = [];
    const urls = [];
    let html = extractInlineCodes(escape(text), codes)
      .replace(/https?:\/\/[^\s<>"'）】，。；！？]+/g, (raw) => {
        const idx = urls.push(raw) - 1;
        return '\u0000URL' + idx + '\u0000';
      });
    html = html
      .replace(/^#{1,6}\s+(.+)$/gm, '<strong class="note-heading">$1</strong>')
      .replace(/^&gt;\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/gim, (_, kind) => {
        const labels = { NOTE: '注', TIP: '提示', IMPORTANT: '重要', WARNING: '注意', CAUTION: '警告' };
        return '<span class="note-callout-label">' + (labels[kind.toUpperCase()] || kind) + '</span>';
      })
      .replace(/^(?:&gt;[ \t]*)+#{1,6}\s+(.+)$/gm, '<span class="note-quote"><strong class="note-heading">$1</strong></span>')
      .replace(/^(?:&gt;[ \t]*)+(.*)$/gm, '<span class="note-quote">$1</span>')
      .replace(/^\s*---+\s*$/gm, '<hr class="note-hr">')
      .replace(/^[ \t]{2,}[-*]\s+/gm, '    ◦ ')
      .replace(/^[ \t]?[-*]\s+/gm, '• ')
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
      .replace(/~~([^~\n]+)~~/g, '<del>$1</del>')
      .replace(/(?<![A-Za-z0-9*])\*([^\s*](?:[^\n*]*[^\s*])?)\*(?![A-Za-z0-9*])/g, '<em>$1</em>');
    html = html.replace(HASH_LINE_RE, (match, prefix, codeIdx, bare) => {
      const hash = codeIdx !== undefined ? codes[Number(codeIdx)] : bare;
      if (!/^[0-9a-f]{7,10}$/i.test(hash || '') || !/\d/.test(hash)) return match;
      return prefix + '<span class="commit-hash">' + hash + '</span> ';
    });
    html = applyConvLineTags(html, codes);
    html = html.replace(BRACKET_LINE_RE, (match, prefix, raw) => {
      const [label, cls] = CONV_TYPES[BRACKET_CONV[raw]] || [BRACKET_CONV[raw], 'conv-other'];
      return prefix + '<span class="conv-tag ' + cls + '">' + label + '</span> ';
    });
    html = html.replace(BACKTICK_CONV_RE, (match, prefix, codeIdx) => {
      const raw = (codes[Number(codeIdx)] || '').trim();
      if (!BACKTICK_CONV.has(raw.toLowerCase())) return match;
      const [label, cls] = CONV_TYPES[raw.toLowerCase()] || [raw, 'conv-other'];
      return prefix + '<span class="conv-tag ' + cls + '">' + label + '</span> ';
    });
    html = html.replace(CONV_DEDUP_RE, '$1 ');
    html = html.replace(/\u0000URL(\d+)\u0000/g, (_, idx) => urls[Number(idx)]);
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
    const thead = '<thead><tr>' + headers.map((cell) => '<th scope="col">' + formatInlineSegment(cell) + '</th>').join('') + '</tr></thead>';
    const tbody = '<tbody>' + bodyRows.map((row) => (
      '<tr>' + headers.map((_, i) => '<td>' + formatInlineSegment(row[i] || '') + '</td>').join('') + '</tr>'
    )).join('') + '</tbody>';
    return '<div class="note-table-wrap"><table class="note-table">' + thead + tbody + '</table></div>';
  }

  function convergeBlockNewlines(html) {
    return html
      .replace(/\n+(?=<pre class="code-block"|<div class="note-table-wrap"|<hr class="note-hr")/g, '')
      .replace(/(<\/pre>|<\/div>|<hr class="note-hr">)\n+/g, '$1');
  }

  function formatInlineText(text) {
    const tableRe = /((?:^|\n)\|[ \t]*[^\n]+\|[ \t]*\n\|[\s\-|:]+\|[ \t]*(?:\n\|[ \t]*[^\n]+\|[ \t]*)+)/g;
    return convergeBlockNewlines(text.split(tableRe).map((chunk) => {
      const trimmed = chunk.trim();
      if (/^\|[^\n]+\|\n\|[\s\-|:]+\|\n\|/.test(trimmed)) return renderMarkdownTable(trimmed);
      return formatInlineSegment(chunk);
    }).join(''));
  }

  function releaseText(text) {
    return convergeBlockNewlines(String(text || '')
      .split(/(^[ \t]*```[^\n]*\n[\s\S]*?^[ \t]*```[ \t]*$)/gm)
      .map((segment) => {
        const match = segment.match(/^[ \t]*```[^\n]*\n([\s\S]*?)^[ \t]*```[ \t]*$/m);
        if (match) return '<pre class="code-block" tabindex="0" role="region" aria-label="代码块"><code>' +
          highlightCodeBlock(match[1].replace(/\n$/, '')) + '</code></pre>';
        return formatInlineText(segment);
      })
      .join(''));
  }

  function hasBilingualNote(release) {
    const original = String(release.body || '').trim();
    const chinese = String(release.zh || '').trim();
    return Boolean(chinese && original && chinese !== original);
  }

  function renderLangSwitch() {
    return '<div class="note-lang-switch" role="group" aria-label="切换译文与原文">' +
      '<button type="button" data-lang="zh" class="is-active" aria-pressed="true">译文</button>' +
      '<button type="button" data-lang="raw" aria-pressed="false">原文</button>' +
      '</div>';
  }

  function renderNote(release) {
    const original = String(release.body || '').trim();
    const chinese = String(release.zh || '').trim();
    const text = '<div class="release-note">' + (chinese || original ? releaseText(chinese || original) : '暂无发布说明') + '</div>';
    const raw = hasBilingualNote(release)
      ? '<pre class="release-raw"' + (isEnglishDominant(original) ? ' lang="en"' : '') + ' hidden>' + escape(original) + '</pre>'
      : '';
    return text + raw;
  }

  function applyLoadedNote(details, release) {
    const content = details.querySelector('.release-content');
    content?.querySelector('.release-meta-bar')?.remove();
    if (hasBilingualNote(release)) {
      content?.insertAdjacentHTML('afterbegin', '<div class="release-meta-bar">' + renderLangSwitch() + '</div>');
    }
    const slot = details.querySelector('.note-slot');
    if (slot) slot.innerHTML = renderNote(release);
  }

  function renderRelease(release, index) {
    const exact = dateTime.format(new Date(release.published_at));
    const fullTime = '<time datetime="' + escape(release.published_at) + '">' + exact + '</time>';
    const url = httpsUrl(release.release_url);
    const metaBar = hasBilingualNote(release) ? '<div class="release-meta-bar">' + renderLangSwitch() + '</div>' : '';
    const note = release.hasNote ? '<div class="release-note" data-note>正在加载发布说明…</div>' : renderNote(release);
    return '<details class="sheet-rel" name="release-history" data-version="' + escape(release.tag) + '"' + (index === 0 ? ' open' : '') + '>' +
      '<summary>' + versionTagBadge(release.tag) + versionBadge(release) + fullTime + '</summary>' +
      '<div class="release-content">' + metaBar + '<div class="note-slot">' + note + '</div>' +
      (url ? '<a class="sheet-link" href="' + escape(url) + '" target="_blank" rel="noopener">查看原始 Release ↗</a>' : '') +
      '</div></details>';
  }

  function populateProjectDetail(prefix, project) {
    byId(prefix + 'Title').textContent = project.name;
    const metaEl = byId(prefix + 'Meta');
    const metaParts = [
      '★ ' + starCount.format(project.stars || 0),
      project.lang && project.lang !== '—' ? project.lang : '',
      project.secondary || categoryLabels[project.primary] || '',
      project.releases.length ? '共 ' + project.releases.length + ' 个版本' : '',
    ].filter(Boolean);
    metaEl.textContent = metaParts.join(' · ');
    metaEl.hidden = !metaParts.length;
    const desc = byId(prefix + 'Desc');
    const summary = String(project.summary || '').trim();
    const rawDesc = String(project.desc || '').trim();
    const hasRawDesc = Boolean(rawDesc && rawDesc !== summary);
    desc.textContent = project.summary || '';
    desc.hidden = !project.summary;
    desc.title = hasRawDesc ? rawDesc : '';
    const descRaw = byId(prefix + 'DescRaw');
    descRaw.textContent = hasRawDesc ? rawDesc : '';
    setEnglishLang(descRaw, rawDesc);
    descRaw.hidden = true;
    const descToggle = byId(prefix + 'DescToggle');
    descToggle.hidden = !hasRawDesc;
    descToggle.textContent = '原描述';
    descToggle.setAttribute('aria-expanded', 'false');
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

  for (const prefix of ['detail', 'sheet']) {
    const toggle = byId(prefix + 'DescToggle');
    const raw = byId(prefix + 'DescRaw');
    toggle?.addEventListener('click', () => {
      const open = raw.hidden;
      raw.hidden = !open;
      toggle.textContent = open ? '收起原描述' : '原描述';
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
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
    document.title = project.name + ' · ' + PAGE_TITLE;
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
        historyRequests.set(filename, fetch('./' + filename, { cache: 'no-cache' }).then((response) => {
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
        applyLoadedNote(details, notes[tag]);
      } catch {
        target.textContent = '发布说明加载失败。重新展开可重试，或打开原始 Release。';
      }
    }, true);

    container.addEventListener('click', (event) => {
      const langBtn = event.target.closest('.note-lang-switch button');
      if (langBtn) {
        const details = langBtn.closest('.sheet-rel');
        const slot = details?.querySelector('.note-slot');
        const zh = slot?.querySelector('.release-note');
        const raw = slot?.querySelector('.release-raw');
        if (!zh || !raw) return;
        const showRaw = langBtn.dataset.lang === 'raw';
        zh.hidden = showRaw;
        raw.hidden = !showRaw;
        langBtn.parentElement.querySelectorAll('button').forEach((btn) => {
          const active = btn === langBtn;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        return;
      }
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
    document.title = PAGE_TITLE;
    syncUrl();
    sheet.close();
  });
  sheet.addEventListener('cancel', () => {
    activeProject = null;
    document.title = PAGE_TITLE;
    syncUrl();
  });
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    let downOutside = false;
    sheet.addEventListener('pointerdown', (event) => {
      const bounds = sheet.getBoundingClientRect();
      downOutside = event.clientX < bounds.left || event.clientX >= bounds.right ||
        event.clientY < bounds.top || event.clientY >= bounds.bottom;
    });
    sheet.addEventListener('pointerup', (event) => {
      if (!downOutside) return;
      downOutside = false;
      const bounds = sheet.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX >= bounds.right ||
          event.clientY < bounds.top || event.clientY >= bounds.bottom) {
        sheet.close();
      }
    });
  }
  sheet.addEventListener('close', () => {
    if (activeProject && isDesktopSplit()) return;
    const card = activeCard;
    activeCard = null;
    activeProject = null;
    document.title = PAGE_TITLE;
    syncUrl();
    if (document.activeElement === document.body && card) card.focus({ preventScroll: true });
  });
  let composing = false;
  search.addEventListener('compositionstart', () => { composing = true; });
  search.addEventListener('compositionend', () => {
    composing = false;
    visible = PAGE_SIZE;
    renderCards();
    syncUrl();
  });
  search.addEventListener('input', () => {
    if (composing) return;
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
      const response = await fetch('./data.json', { cache: 'no-cache' });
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
