/* star-board — project-centric controller. Data via fetch('./data.json'). */
(function () {
  'use strict';

  var CAT_LABELS = window.CAT_LABELS || {};
  var CAT_ORDER = window.CAT_ORDER || Object.keys(CAT_LABELS);
  var PAGE = 10;

  var state = {
    data: null,
    cats: new Set(CAT_ORDER),
    query: '',
    updatedOnly: true,
    visible: PAGE,
    ready: false
  };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function mdInline(s) {
    var t = esc(s);
    t = t.replace(/^#{1,6}\s+(.+)$/gm, '<b class="md-h">$1</b>');
    t = t.replace(/\*{2}(.+?)\*{2}/g, '<b>$1</b>');
    return t;
  }
  function ago(ts) {
    if (!ts) return '';
    var s = Math.floor((Date.now() - new Date(ts).getTime()) / 1000);
    if (s < 0) return '刚刚';
    if (s < 3600) return Math.floor(s / 60) + ' 分钟前';
    if (s < 86400) return Math.floor(s / 3600) + ' 小时前';
    if (s < 86400 * 30) return Math.floor(s / 86400) + ' 天前';
    if (s < 86400 * 365) return Math.floor(s / (86400 * 30)) + ' 个月前';
    return Math.floor(s / (86400 * 365)) + ' 年前';
  }
  function latestTs(p) {
    if (p.published_at) return p.published_at;
    if (p.releases && p.releases.length) return p.releases[0].published_at;
    return null;
  }
  function sectionOf(p) {
    var ts = latestTs(p);
    if (!ts) return 3;
    var d = (Date.now() - new Date(ts).getTime()) / 86400000;
    if (d < 1) return 0;
    if (d <= 7) return 1;
    if (d <= 30) return 2;
    return 3;
  }
  function isRuleSet(full, desc) {
    var n = String(full || '').toLowerCase().split('/')[1] || '';
    if (/(^|[-_ ])rules?([-_ ]|$)/.test(n)) return true;
    return /规则集|rule.?set/i.test(desc || '');
  }
  function kindOf(p) {
    if (!p.tag) return 'commit';
    if (isRuleSet(p.full, p.desc)) return 'ruleset';
    return p.prerelease ? 'beta' : 'stable';
  }
  function badgeHtml(p) {
    var k = kindOf(p);
    var labels = { stable: '✅ 正式版', beta: '🧪 测试版', commit: '📝 仅提交', ruleset: '📦 规则集' };
    var h = '<span class="badge ' + k + '">' + labels[k] + '</span>';
    if (p.tag) h += '<span class="badge tag">' + esc(p.tag) + '</span>';
    if (p.primary) h += '<span class="badge cat category">' + esc(CAT_LABELS[p.primary] || p.primary) + '</span>';
    return h;
  }
  function summaryOf(rel) {
    var t = String(rel.zh || rel.body || '');
    return t.split('\n')
      .map(function (line) { return line.replace(/^[#*\s]+/, '').replace(/\*\*/g, '').trim(); })
      .filter(function (line) { return line && !/^!\[/.test(line) && !/^https?:\/\/\S+$/.test(line); })
      .slice(0, 2)
      .join(' · ')
      .slice(0, 140);
  }

  function sparkPath(id) {
    var seeds = [3, 5, 4, 7, 6, 9, 8, 11];
    var sum = 0;
    for (var i = 0; i < id.length; i++) sum += id.charCodeAt(i);
    var pts = seeds.map(function (v, i) {
      var jitter = ((sum >> (i % 5)) & 3) - 1;
      return [i * (100 / (seeds.length - 1)), 20 - (v + jitter) * 1.45];
    });
    return {
      line: 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L'),
      area: 'M0 22 L' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L') + ' L100 22 Z'
    };
  }

  function renderKpis() {
    var d = state.data;
    var s = d.stats || { today: { rel: 0, stable: 0, beta: 0 }, week: { rel: 0, stable: 0, beta: 0 } };
    var total = (d.all || []).length;
    var gaps = d.gaps;
    var covered = gaps && gaps.eligible ? Math.round((gaps.valid / gaps.eligible) * 100) : null;
    var items = [
      { label: '今日更新', value: s.today.rel, sub: '<span class="up">' + s.today.stable + ' 正式</span> · ' + s.today.beta + ' 测试', id: 'today' },
      { label: '7 天更新', value: s.week.rel, sub: s.week.stable + ' 正式 · ' + s.week.beta + ' 测试', id: 'week' },
      { label: '追踪项目', value: total, sub: CAT_ORDER.length + ' 个分类', id: 'repos' },
      gaps
        ? { label: '译文覆盖', value: covered + '%', sub: '<span style="color:var(--amber)">' + gaps.missing + ' 条缺口</span>', id: 'gap' }
        : { label: '生成时间', value: (d.generatedAt || '').slice(5, 10), sub: d.generatedAt || '', id: 'gen' }
    ];
    $('kpis').innerHTML = items.map(function (k) {
      var sp = sparkPath(k.id);
      return '<div class="kpi"><div class="label">' + esc(k.label) + '</div>' +
        '<div class="value">' + esc(k.value) + '</div>' +
        '<div class="sub">' + k.sub + '</div>' +
        '<svg class="spark" viewBox="0 0 100 22" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="area" d="' + sp.area + '"/><path d="' + sp.line + '"/></svg></div>';
    }).join('');
  }

  function renderSidebarCounts() {
    var counts = {};
    (state.data.all || []).forEach(function (p) {
      if (p.primary) counts[p.primary] = (counts[p.primary] || 0) + 1;
    });
    document.querySelectorAll('.drawer-item[data-cat]').forEach(function (el) {
      var k = el.getAttribute('data-cat');
      var span = el.querySelector('.count');
      if (!span) { span = document.createElement('span'); span.className = 'count'; el.appendChild(span); }
      span.textContent = counts[k] || 0;
    });
  }

  function match(p) {
    if (state.cats.size > 0 && !state.cats.has(p.primary)) return false;
    if (state.updatedOnly && !(p.releases && p.releases.length)) return false;
    if (state.query) {
      var q = state.query.toLowerCase();
      var hay = [p.full, p.desc, p.tag, p.zh || '', p.body || '']
        .concat((p.releases || []).map(function (r) { return (r.zh || '') + ' ' + (r.body || ''); }))
        .join(' ').toLowerCase();
      if (hay.indexOf(q) < 0) return false;
    }
    return true;
  }

  function filtered() {
    return (state.data.all || []).filter(match).sort(function (a, b) {
      var x = latestTs(a) || '', y = latestTs(b) || '';
      return x > y ? -1 : (x < y ? 1 : 0);
    });
  }

  function releaseLine(rel) {
    var s = summaryOf(rel) || '（无文字说明）';
    return '<li class="rel-line"><a href="' + esc(rel.release_url || '#') + '" target="_blank" rel="noopener">' +
      esc(rel.tag || '') + '</a> ' + esc(s) + '</li>';
  }

  function projectCard(p) {
    var rels = (p.releases || []).slice(0, 3);
    var h = '<article class="pcard" data-full="' + esc(p.full) + '">';
    h += '<div class="pc-head"><h3 class="pc-title"><a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.full) + '</a></h3>';
    h += '<div class="pc-badges">' + badgeHtml(p) + '</div></div>';
    h += '<div class="pc-meta"><span>⭐ ' + (p.stars || 0) + '</span><span>' + esc(p.date || '') +
      (latestTs(p) ? ' · ' + esc(ago(latestTs(p))) : '') + '</span></div>';
    if (p.desc) h += '<p class="pc-desc">' + esc(p.desc) + '</p>';
    h += '<ul class="pc-rels">';
    rels.forEach(function (r) { h += releaseLine(r); });
    h += '</ul>';
    h += '<button class="pc-open" data-open="' + esc(p.full) + '">查看详情 →</button>';
    return h + '</article>';
  }

  function renderAll(reset) {
    if (reset) state.visible = PAGE;
    var list = filtered();
    var shown = list.slice(0, state.visible);
    var groups = [[], [], [], []];
    var SECTIONS = [
      ['⚡', '今日内有更新'], ['🔥', '7 天内有更新'],
      ['🗓', '30 天内有更新'], ['🕰', '更早之前']
    ];
    shown.forEach(function (p) { groups[sectionOf(p)].push(p); });
    var html = '';
    groups.forEach(function (g, i) {
      if (!g.length) return;
      html += '<details class="tgroup"' + (i === 0 ? ' open' : '') + '><summary>' +
        SECTIONS[i][0] + ' ' + SECTIONS[i][1] + '（' + g.length + '）</summary>' +
        '<div class="pcards">' + g.map(projectCard).join('') + '</div></details>';
    });
    if (!shown.length) html = '<div class="empty">没有匹配的项目</div>';
    $('all').innerHTML = html;

    $('resultCount').textContent = '显示 ' + shown.length + ' / ' + list.length + ' 个项目';
    var more = $('more');
    if (state.visible < list.length) {
      more.hidden = false;
      more.textContent = '加载更多（还有 ' + (list.length - state.visible) + ' 个）';
    } else {
      more.hidden = true;
    }
  }

  function syncCats() {
    document.querySelectorAll('.drawer-item[data-cat]').forEach(function (el) {
      var k = el.getAttribute('data-cat');
      el.classList.toggle('active', state.cats.has(k));
      el.setAttribute('aria-pressed', state.cats.has(k) ? 'true' : 'false');
    });
  }

  function openDrawer(open) {
    $('drawer').classList.toggle('open', !!open);
    $('drawerMask').classList.toggle('open', !!open);
  }
  function closeSheet() {
    $('sheetMask').classList.remove('open');
    $('sheet').classList.remove('open');
  }
  function openSheet(full) {
    var p = (state.data.all || []).filter(function (x) { return x.full === full; })[0];
    if (!p) return;
    $('sheetTitle').textContent = p.full;
    var h = '<div class="sheet-meta">' + badgeHtml(p) + '</div>';
    if (p.desc) h += '<p class="sheet-desc">' + esc(p.desc) + '</p>';
    h += '<div class="sheet-stats">⭐ ' + (p.stars || 0) + ' · ' + esc(p.lang || '—') + ' · ' + esc(p.date || '') + '</div>';
    var rels = p.releases || [];
    if (rels.length) {
      h += '<h4 class="sheet-h">近期更新（' + rels.length + '）</h4>';
      rels.forEach(function (rel, i) {
        h += '<details class="sheet-rel"' + (i === 0 ? ' open' : '') + '><summary>' +
          esc(rel.tag || '') + ' · ' + esc(rel.date || '') + '</summary>';
        if (rel.zh) h += '<div class="sheet-zh">' + mdInline(rel.zh) + '</div>';
        if (rel.body) h += '<details class="sheet-raw"><summary>查看原文</summary><pre>' + esc(rel.body) + '</pre></details>';
        if (rel.release_url) h += '<a class="sheet-link" href="' + esc(rel.release_url) + '" target="_blank" rel="noopener">查看原始 Release ↗</a>';
        h += '</details>';
      });
    } else {
      h += '<p class="sheet-empty">近期无 release，详见仓库。</p>';
    }
    $('sheetBody').innerHTML = h;
    $('sheetRepo').href = p.url;
    $('sheetMask').classList.add('open');
    $('sheet').classList.add('open');
  }

  function bind() {
    $('menuBtn').addEventListener('click', function () { openDrawer(true); });
    $('drawerMask').addEventListener('click', function () { openDrawer(false); });
    $('drawerClose').addEventListener('click', function () { openDrawer(false); });
    $('sheetClose').addEventListener('click', closeSheet);
    $('sheetMask').addEventListener('click', closeSheet);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeSheet(); openDrawer(false); }
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); $('q').focus(); }
    });
    $('q').addEventListener('input', function (e) { state.query = e.target.value.trim(); renderAll(true); });
    $('updatedOnly').addEventListener('change', function (e) { state.updatedOnly = e.target.checked; renderAll(true); });
    $('more').addEventListener('click', function () { state.visible += PAGE; renderAll(false); });
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.drawer-item[data-cat]');
      if (!b) return;
      var k = b.getAttribute('data-cat');
      if (state.cats.has(k)) state.cats.delete(k); else state.cats.add(k);
      syncCats(); renderAll(true);
    });
    $('all').addEventListener('click', function (e) {
      var b = e.target.closest('[data-open]');
      if (!b) return;
      openSheet(b.getAttribute('data-open'));
    });
    $('retry').addEventListener('click', load);
  }

  function render() {
    state.ready = true;
    var d = state.data;
    $('meta').textContent = '共 ' + (d.all || []).length + ' 个项目 · 生成于 ' + (d.generatedAt || '') + ' · 每 3 小时自动更新';
    renderKpis();
    renderSidebarCounts();
    syncCats();
    renderAll(true);
  }

  function load() {
    $('loading').style.display = 'block';
    $('errorBox').style.display = 'none';
    fetch('./data.json', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) { state.data = d; $('loading').style.display = 'none'; render(); })
      .catch(function (e) {
        $('loading').style.display = 'none';
        $('errorBox').style.display = 'block';
        $('errorMsg').textContent = String(e && e.message || e);
      });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { bind(); load(); });
  else { bind(); load(); }
})();
