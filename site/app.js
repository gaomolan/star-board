/* star-board front controller — data via fetch('./data.json') */
(function () {
  'use strict';

  var CAT_LABELS = window.CAT_LABELS || {};
  var CAT_ORDER = window.CAT_ORDER || Object.keys(CAT_LABELS);
  var CAT_DEFAULT = window.CAT_DEFAULT || CAT_ORDER;
  var CHANGE_LABELS = { add: '新增', fix: '修复', improve: '改进', remove: '移出', change: '变更', adjust: '调整', other: '其他' };
  var SECTIONS = [
    { icon: '⚡', name: '今日内有更新' },
    { icon: '🔥', name: '7 天内有更新' },
    { icon: '🗓', name: '30 天内有更新' },
    { icon: '🕰', name: '更早之前' }
  ];

  var state = {
    data: null,
    cats: new Set(CAT_DEFAULT),
    changes: new Set(Object.keys(CHANGE_LABELS)),
    query: '',
    sort: 'new',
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
  function sectionOf(r) {
    if (!r.published_at) return 3;
    var d = (Date.now() - new Date(r.published_at).getTime()) / 86400000;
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
  function badge(r) {
    if (r.isCommit || !r.tag) return '<span class="badge commit">📝 仅提交</span>';
    if (isRuleSet(r.full, r.desc)) return '<span class="badge ruleset">📦 规则集</span>';
    return r.prerelease ? '<span class="badge beta">🧪 测试版</span>' : '<span class="badge stable">✅ 正式版</span>';
  }
  function typeOf(r) {
    if (r.isCommit || !r.tag) return 'commit';
    if (isRuleSet(r.full, r.desc)) return 'ruleset';
    return r.prerelease ? 'beta' : 'stable';
  }
  function changeType(text) {
    var t = String(text || '');
    if (!t) return 'other';
    if (/新增|添加|增加|新功能|\badd(ed|s)?\b|\bnew\b|introduc/i.test(t)) return 'add';
    if (/修复|闪退|崩溃|\bfix(ed|es)?\b|\bbug\b|hotfix/i.test(t)) return 'fix';
    if (/优化|改进|增强|提升|\bimprov|\benhanc|\boptimi|performance/i.test(t)) return 'improve';
    if (/移除|删除|去掉|下线|不再支持|\bremove|\bdelete|\bdrop\b/i.test(t)) return 'remove';
    if (/变更|改为|更新|升级|\bchange|\bupdate|\bupgrade/i.test(t)) return 'change';
    if (/调整|微调|\badjust|\btweak|\bpolish/i.test(t)) return 'adjust';
    return 'other';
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
    var gaps = d.gaps || null;
    var covered = gaps ? Math.round((gaps.valid / gaps.eligible) * 100) : null;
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

  function renderFresh() {
    var list = state.data.fresh || [];
    var box = $('fresh');
    if (!list.length) { box.innerHTML = '<div class="empty">本轮无新增</div>'; return; }
    box.innerHTML = list.map(function (r) {
      var text = r.zh || r.body || '（无文字更新说明，详见 Release）';
      return '<article class="fresh-card" data-open="' + esc(r.full) + '">' +
        '<h3><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.full) + '</a></h3>' +
        '<div class="meta">' + badge(r) +
        (r.tag ? '<span class="badge tag">' + esc(r.tag) + '</span>' : '') +
        (r.primary ? '<span class="badge cat category">' + esc(CAT_LABELS[r.primary] || r.primary) + '</span>' : '') +
        '<span>' + esc(r.date || '') + ' · ' + esc(ago(r.published_at)) + '</span></div>' +
        '<div class="excerpt">' + mdInline(String(text).slice(0, 260)) + '</div></article>';
    }).join('');
  }

  function match(r) {
    if (state.cats.size > 0) {
      var cs = r.cats || (r.primary ? [r.primary] : ['other']);
      var hit = false;
      for (var i = 0; i < cs.length; i++) { if (state.cats.has(cs[i])) { hit = true; break; } }
      if (!hit) return false;
    }
    if (state.changes.size < Object.keys(CHANGE_LABELS).length) {
      if (!state.changes.has(changeType(r.zh || r.body || ''))) return false;
    }
    if (state.query) {
      var q = state.query.toLowerCase();
      var hay = (r.full + ' ' + (r.desc || '') + ' ' + (r.tag || '') + ' ' + (r.zh || '') + ' ' + (r.body || '')).toLowerCase();
      if (hay.indexOf(q) < 0) return false;
    }
    return true;
  }

  function flatReleases() {
    var out = [];
    (state.data.all || []).forEach(function (r) {
      var rels = (r.releases && r.releases.length) ? r.releases : null;
      if (rels) {
        rels.forEach(function (L) {
          out.push({
            full: r.full, url: r.url, desc: r.desc, lang: r.lang, stars: r.stars,
            cats: r.cats, primary: r.primary, tags: r.tags,
            tag: L.tag, prerelease: L.prerelease, published_at: L.published_at, date: L.date,
            zh: L.zh, body: L.body, release_url: L.release_url, isCommit: false
          });
        });
      } else {
        out.push(r);
      }
    });
    return out;
  }

  function tlItem(r) {
    var dot = typeOf(r);
    var text = r.zh || r.body;
    var h = '<article class="titem" data-open="' + esc(r.full) + '"><span class="dot ' + dot + '"></span><div class="tbody">';
    h += '<div class="thead"><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.full) + '</a></div>';
    h += '<div class="rowmeta">' + badge(r) +
      (r.tag ? '<span class="badge tag">' + esc(r.tag) + '</span>' : '') +
      (r.primary ? '<span class="badge cat category">' + esc(CAT_LABELS[r.primary] || r.primary) + '</span>' : '') +
      (r.release_url ? '<a href="' + esc(r.release_url) + '" target="_blank" rel="noopener">Release ↗</a>' : '') +
      '</div>';
    h += '<div class="rowmeta">' + esc(r.date || '') + (r.published_at ? ' · ' + esc(ago(r.published_at)) : '') + ' · ⭐ ' + (r.stars || 0) + '</div>';
    if (r.desc) h += '<div class="desc">' + esc(r.desc) + '</div>';
    if (text) {
      h += '<div class="zh">' + mdInline(String(text).slice(0, 420)) + '</div>';
      h += '<details class="more"><summary>展开全文</summary><pre>' + esc(text) + '</pre></details>';
    }
    return h + '</div></article>';
  }

  function renderAll() {
    var list = flatReleases().filter(match);
    if (state.sort === 'old') list.sort(function (a, b) { return (a.published_at || '') < (b.published_at || '') ? 1 : -1; });
    else list.sort(function (a, b) { return (a.published_at || '') > (b.published_at || '') ? 1 : -1; });
    var groups = [[], [], [], []];
    list.forEach(function (r) { groups[sectionOf(r)].push(r); });
    var html = '';
    groups.forEach(function (g, i) {
      if (!g.length) return;
      html += '<details class="tgroup"' + (i === 0 ? ' open' : '') + '><summary>' +
        SECTIONS[i].icon + ' ' + SECTIONS[i].name + '（' + g.length + '）</summary>' +
        '<div class="timeline">' + g.map(tlItem).join('') + '</div></details>';
    });
    if (!list.length) html = '<div class="empty">没有匹配的项目</div>';
    $('all').innerHTML = html;
    $('allCount').textContent = '（' + list.length + ' 个版本 / ' + (state.data.all || []).length + ' 个项目）';
  }

  function syncPills() {
    var ps = $('fCatPills').querySelectorAll('.pill');
    for (var i = 0; i < ps.length; i++) {
      var v = ps[i].getAttribute('data-v');
      ps[i].classList.toggle('active', v === '' ? state.cats.size === CAT_ORDER.length : state.cats.has(v));
    }
    var ds = document.querySelectorAll('.drawer-item[data-cat]');
    for (var j = 0; j < ds.length; j++) {
      ds[j].classList.toggle('active', state.cats.has(ds[j].getAttribute('data-cat')));
    }
  }

  function openDrawer(open) {
    $('drawer').classList.toggle('open', !!open);
    $('drawerMask').classList.toggle('open', !!open);
  }

  function openSheet(full) {
    var d = state.data;
    var r = (d.fresh || []).concat(d.all || []).filter(function (x) { return x.full === full; })[0];
    if (!r) return;
    var releases = r.releases || [{ tag: r.tag, zh: r.zh, body: r.body, published_at: r.published_at, release_url: r.release_url }];
    var body = releases.map(function (L) {
      var text = L.zh || L.body;
      return '<section style="margin-bottom:22px">' +
        '<div style="font-size:12px;color:var(--muted);margin-bottom:6px">' + esc(L.tag || '') + ' · ' + esc(L.date || '') + '</div>' +
        '<pre>' + esc(text || '（无文字更新说明）') + '</pre>' +
        (L.release_url ? '<a href="' + esc(L.release_url) + '" target="_blank" rel="noopener">查看原始 Release ↗</a>' : '') +
        '</section>';
    }).join('');
    $('sheetTitle').textContent = r.full;
    $('sheetBody').innerHTML = body;
    var link = r.release_url || releases[0] && releases[0].release_url;
    $('sheetLink').href = link || r.url;
    $('sheetRepo').href = r.url;
    $('sheetMask').classList.add('open');
    $('sheet').classList.add('open');
  }
  function closeSheet() {
    $('sheetMask').classList.remove('open');
    $('sheet').classList.remove('open');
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
    $('q').addEventListener('input', function (e) { state.query = e.target.value.trim(); renderAll(); });
    $('fCatPills').addEventListener('click', function (e) {
      var b = e.target.closest('.pill');
      if (!b) return;
      var v = b.getAttribute('data-v');
      if (v === '') state.cats = new Set(CAT_ORDER);
      else if (state.cats.has(v)) state.cats.delete(v);
      else state.cats.add(v);
      syncPills(); renderAll();
    });
    $('changePills').addEventListener('click', function (e) {
      var b = e.target.closest('.change-pill');
      if (!b) return;
      var v = b.getAttribute('data-v');
      if (state.changes.has(v)) state.changes.delete(v); else state.changes.add(v);
      var ps = this.querySelectorAll('.change-pill');
      for (var i = 0; i < ps.length; i++) ps[i].classList.toggle('active', state.changes.has(ps[i].getAttribute('data-v')));
      renderAll();
    });
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-open]');
      if (!t) return;
      if (e.target.closest('a')) return;
      openSheet(t.getAttribute('data-open'));
    });
    $('retry').addEventListener('click', load);
  }

  function render() {
    state.ready = true;
    var d = state.data;
    $('meta').textContent = '共 ' + (d.all || []).length + ' 个项目 · 生成于 ' + (d.generatedAt || '') + ' · 每 3 小时自动更新';
    renderKpis();
    renderFresh();
    renderAll();
    syncPills();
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
