(function () {
  const app = document.getElementById('app');
  const themeSel = document.getElementById('theme');
  const STORE = 'cl-compose-v2';
  const VIEWPORTS = { desktop: 1200, tablet: 768, mobile: 390 };
  const SKINS = [
    { id: 'light', name: 'Light', hint: 'Swiss institutional' },
    { id: 'dark', name: 'Dark', hint: 'Midnight advisory' },
    { id: 'elegant', name: 'Elegant', hint: 'Private bank' }
  ];
  const readJSON = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) || d;
    } catch (e) {
      return d;
    }
  };
  const state = {
    theme: CLRender.skinOf(localStorage.getItem('cl-theme') || 'light'),
    skins: readJSON('cl-skins-v1', {}),
    compose: readJSON(STORE, []).filter((x) => x && x.id),
    viewport: 'desktop',
    cols: localStorage.getItem('cl-cols') || '2'
  };
  const skinFor = (vid) => state.skins[vid] || state.theme;
  const ICON = (n, w) => CLRender.icon(n, w || 'regular');
  let frameSeq = 0;

  const esc = (s) =>
    String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const md = (s) =>
    esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`(.+?)`/g, '<code>$1</code>');

  const composeIdx = (vid) => state.compose.findIndex((x) => x.id === vid);

  function saveCompose() {
    localStorage.setItem(STORE, JSON.stringify(state.compose));
    document.getElementById('compose-count').textContent = state.compose.length;
  }

  function gradeBadge(g) {
    return g ? '<span class="grade grade-' + esc(g) + '" title="Evidence grade ' + esc(g) + '">' + esc(g) + '</span>' : '';
  }

  function maxGrade(el) {
    const order = ['A', 'B', 'C', 'D'];
    const gs = (el.principles || []).map((p) => p.grade).filter(Boolean);
    return gs.sort((a, b) => order.indexOf(a) - order.indexOf(b))[0];
  }

  const FAMILY_ICON = {
    reviews: 'star',
    'people-proof': 'users-three',
    signals: 'chart-line-up',
    cta: 'cursor-click',
    urgency: 'hourglass-medium',
    trust: 'shield-check',
    offer: 'tag',
    capture: 'layout'
  };

  function skinSwitch(vid, current, label) {
    return (
      '<div class="skin-switch" role="radiogroup" aria-label="' +
      esc(label || 'Skin') +
      '">' +
      SKINS.map(
        (s) =>
          '<button type="button" role="radio" data-skin="' +
          s.id +
          '"' +
          (vid ? ' data-for="' + esc(vid) + '"' : '') +
          ' aria-checked="' +
          (current === s.id) +
          '" title="' +
          s.hint +
          '"><span class="sw sw-' +
          s.id +
          '" aria-hidden="true"></span>' +
          s.name +
          '</button>'
      ).join('') +
      '</div>'
    );
  }

  /* ---------- iframe previews ---------- */

  window.addEventListener('message', (e) => {
    if (!e.data || !e.data.clFrame) return;
    const f = document.querySelector('iframe[data-frame="' + e.data.clFrame + '"]');
    if (f && !f.dataset.fixed) f.style.height = Math.max(60, Math.ceil(e.data.h)) + 'px';
  });

  function frame(variants, opts) {
    opts = opts || {};
    const id = 'f' + ++frameSeq;
    const f = document.createElement('iframe');
    f.dataset.frame = id;
    f.title = opts.title || 'Preview';
    f.loading = opts.lazy === false ? 'eager' : 'lazy';
    const fixed = variants.length === 1 && variants[0].height;
    if (fixed) {
      f.dataset.fixed = '1';
      f.style.height = variants[0].height + 'px';
    }
    f.srcdoc = CLRender.doc(variants, { theme: opts.skin || state.theme, autoHeight: true, frameId: id });
    return f;
  }

  /* ---------- views ---------- */

  /* ---------- catalog: dashboard + filterable library ---------- */

  const GRADE_ORDER = ['A', 'B', 'C', 'D'];
  const CONTEXTS = [
    { id: 'saas', name: 'SaaS & B2B', icon: 'browser', match: ['saas', 'b2b'] },
    { id: 'ecom', name: 'E-commerce & DTC', icon: 'shopping-bag', match: ['e-commerce', 'dtc', 'pdp', 'fashion', 'listing', 'checkout'] },
    { id: 'services', name: 'Services & agencies', icon: 'briefcase', match: ['services', 'agency', 'consulting', 'coaching', 'high ticket'] },
    { id: 'local', name: 'Local & trades', icon: 'map-pin', match: ['local services', 'local', 'trades', 'health'] },
    { id: 'course', name: 'Courses & creators', icon: 'graduation-cap', match: ['course', 'info product', 'creator', 'webinar', 'launch'] },
    { id: 'hosp', name: 'Hospitality & booking', icon: 'bed', match: ['hospitality', 'booking'] },
    { id: 'mobile', name: 'Mobile-first', icon: 'device-mobile', match: ['mobile'] }
  ];
  const elTags = (el) => {
    if (!el.__tags) el.__tags = new Set(el.variants.flatMap((v) => (v.tags || []).map((t) => t.toLowerCase())));
    return el.__tags;
  };
  const elContexts = (el) => CONTEXTS.filter((c) => c.match.some((m) => elTags(el).has(m))).map((c) => c.id);
  const gradeCount = (el, g) => (el.principles || []).filter((p) => p.grade === g).length;
  const evidenceScore = (el) => (el.principles || []).reduce((n, p) => n + ({ A: 8, B: 4, C: 2, D: 1 }[p.grade] || 0), 0);
  const thumbVariant = (el) => (el.thumb && CL.variantsById[el.thumb]) || el.variants.find((x) => !x.bleed && !x.dp) || el.variants[0];

  function readFilters() {
    const q = new URLSearchParams((location.hash.split('?')[1] || ''));
    return {
      fam: q.get('fam') || '',
      ctx: q.get('ctx') || '',
      grade: q.get('grade') || '',
      q: q.get('q') || '',
      dp: q.get('dp') === '1',
      sort: q.get('sort') || 'page',
      view: q.get('view') || 'grid'
    };
  }

  function filterHash(f) {
    const q = new URLSearchParams();
    ['fam', 'ctx', 'grade', 'q', 'sort', 'view'].forEach((k) => f[k] && !(k === 'sort' && f[k] === 'page') && !(k === 'view' && f[k] === 'grid') && q.set(k, f[k]));
    if (f.dp) q.set('dp', '1');
    const qs = q.toString();
    return '#/lib' + (qs ? '?' + qs : '');
  }

  function matches(el, f) {
    if (f.fam && el.family !== f.fam) return false;
    if (f.ctx && !elContexts(el).includes(f.ctx)) return false;
    if (f.grade && !(el.principles || []).some((p) => GRADE_ORDER.indexOf(p.grade) <= GRADE_ORDER.indexOf(f.grade))) return false;
    if (f.dp && !el.variants.some((v) => v.dp)) return false;
    if (f.q) {
      const hay = [el.name, el.summary, el.what, ...(el.principles || []).map((p) => p.id + ' ' + p.name), ...el.variants.map((v) => v.name + ' ' + (v.tags || []).join(' '))].join(' ').toLowerCase();
      if (!f.q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w))) return false;
    }
    return true;
  }

  function mountThumbs(scope) {
    scope.querySelectorAll('[data-thumb]').forEach((box) => {
      if (box.querySelector('iframe')) return;
      const el = CL.byId[box.dataset.thumb];
      const v = thumbVariant(el);
      if (!v) return;
      const f = frame([v], { title: el.name + ' preview', skin: skinFor(v.id) });
      f.setAttribute('tabindex', '-1');
      f.setAttribute('aria-hidden', 'true');
      if (v.height) {
        const s = Math.min(0.5, box.clientHeight / v.height);
        f.style.width = 100 / s + '%';
        f.style.setProperty('height', v.height + 'px', 'important');
        f.style.transform = 'scale(' + s + ')';
      }
      box.appendChild(f);
    });
  }

  function famStats(fam) {
    const els = CL.elements.filter((e) => e.family === fam.id);
    const layouts = els.reduce((n, e) => n + e.variants.length, 0);
    const grades = GRADE_ORDER.map((g) => els.reduce((n, e) => n + gradeCount(e, g), 0));
    const dps = els.reduce((n, e) => n + e.variants.filter((v) => v.dp).length, 0);
    return { els, layouts, grades, dps, total: grades.reduce((a, b) => a + b, 0) };
  }

  function gradeBar(grades, total) {
    return (
      '<span class="gbar" role="img" aria-label="Evidence mix: ' +
      GRADE_ORDER.map((g, i) => grades[i] + ' ' + g).join(', ') +
      '">' +
      GRADE_ORDER.map((g, i) => (grades[i] ? '<span class="gbar-' + g + '" style="flex:' + grades[i] + '"></span>' : '')).join('') +
      '</span>'
    );
  }

  function viewDashboard() {
    const total = CL.elements.reduce((n, e) => n + e.variants.length, 0);
    const principles = new Set(CL.elements.flatMap((e) => (e.principles || []).map((p) => p.id)));
    const aEls = CL.elements.filter((e) => gradeCount(e, 'A') > 0).length;
    const dps = CL.elements.reduce((n, e) => n + e.variants.filter((v) => v.dp).length, 0);
    const top = CL.elements.slice().sort((a, b) => evidenceScore(b) - evidenceScore(a)).slice(0, 5);

    let h =
      '<section class="dash-head"><div><p class="kicker-line">' +
      ICON('squares-four') +
      'Library overview</p><h1>Conversion elements, sorted by where they go on the page</h1></div>' +
      '<form class="omni" role="search" data-omni><label class="cl-sr" for="omni-q">Search elements</label>' +
      ICON('magnifying-glass') +
      '<input id="omni-q" type="search" placeholder="Search 47 elements: “guarantee”, “countdown”, “SP-015”…" autocomplete="off"><kbd>/</kbd></form></section>';

    h +=
      '<section class="kpis" aria-label="Library in numbers">' +
      [
        [/*i*/'stack', CL.elements.length, 'elements', 'in 8 sections'],
        [/*i*/'layout', total, 'layouts', '× 3 skins each'],
        [/*i*/'flask', principles.size, 'principles cited', 'with evidence grade'],
        [/*i*/'seal-check', aEls, 'elements with A-grade proof', 'meta-analyses, field tests'],
        [/*i*/'warning-octagon', dps, 'dark-pattern examples', 'flagged with legal risk']
      ]
        .map((k) => '<div class="kpi"><span class="kpi-ic">' + ICON(k[0]) + '</span><p class="kpi-n">' + k[1] + '</p><p class="kpi-l">' + k[2] + '</p><p class="kpi-s">' + k[3] + '</p></div>')
        .join('') +
      '</section>';

    h += '<div class="dash-grid"><section class="sections" aria-labelledby="sec-h"><header class="panel-head"><h2 id="sec-h">Sections</h2><a href="#/lib" class="link-more">All elements' + ICON('arrow-right') + '</a></header><div class="sec-grid">';
    CL.families.forEach((fam, i) => {
      const st = famStats(fam);
      if (!st.els.length) return;
      h +=
        '<a class="sec-card" href="#/lib?fam=' +
        fam.id +
        '"><span class="sec-top"><span class="fam-icon">' +
        ICON(FAMILY_ICON[fam.id]) +
        '</span><span class="sec-n">' +
        String(i + 1).padStart(2, '0') +
        '</span></span><h3>' +
        esc(fam.name) +
        '</h3><p class="sec-blurb">' +
        esc(fam.blurb) +
        '</p><p class="sec-els">' +
        st.els.map((e) => esc(e.name)).join(' · ') +
        '</p><span class="sec-foot"><span class="sec-stat"><b>' +
        st.els.length +
        '</b> elements</span><span class="sec-stat"><b>' +
        st.layouts +
        '</b> layouts</span>' +
        gradeBar(st.grades, st.total) +
        '<span class="go">' +
        ICON('arrow-right') +
        '</span></span></a>';
    });
    h += '</div></section><aside class="dash-side">';

    h +=
      '<section class="panel"><header class="panel-head"><h2>' +
      ICON('compass') +
      'Start from your site</h2></header><ul class="ctx-list">' +
      CONTEXTS.map((c) => {
        const n = CL.elements.filter((e) => elContexts(e).includes(c.id)).length;
        return '<li><a href="#/lib?ctx=' + c.id + '">' + ICON(c.icon) + '<span>' + c.name + '</span><b>' + n + '</b></a></li>';
      }).join('') +
      '</ul></section>';

    h +=
      '<section class="panel"><header class="panel-head"><h2>' +
      ICON('medal') +
      'Strongest evidence</h2><a href="#/lib?sort=evidence" class="link-more">Ranking' +
      ICON('arrow-right') +
      '</a></header><ol class="rank">' +
      top
        .map(
          (e) =>
            '<li><a href="#/el/' +
            e.id +
            '"><span class="rank-name">' +
            esc(e.name) +
            '<small>' +
            esc((CL.families.find((f) => f.id === e.family) || {}).name) +
            '</small></span><span class="rank-g">' +
            GRADE_ORDER.filter((g) => gradeCount(e, g)).map((g) => gradeBadge(g) + '<i>×' + gradeCount(e, g) + '</i>').join('') +
            '</span></a></li>'
        )
        .join('') +
      '</ol></section>';

    h +=
      '<section class="panel panel-legend"><header class="panel-head"><h2>' +
      ICON('info') +
      'Evidence grades</h2></header><p class="legend">' +
      gradeBadge('A') +
      ' meta-analyses, repeated field tests<br>' +
      gradeBadge('B') +
      ' one solid study or large real test<br>' +
      gradeBadge('C') +
      ' practitioner tests, expert consensus<br>' +
      gradeBadge('D') +
      ' contested or unproven<br><span class="dp-chip">DP</span> dark-pattern example, legal risk</p><p class="side-label">Default skin for previews</p>' +
      skinSwitch(null, state.theme, 'Default skin') +
      '</section>';

    h += '</aside></div>';
    app.innerHTML = h;
    bindSkinSwitches();
    bindOmni();
  }

  function bindOmni() {
    const form = app.querySelector('[data-omni]');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = readFilters();
      f.q = form.querySelector('input').value.trim();
      location.hash = filterHash(Object.assign({}, f, { fam: f.fam }));
    });
  }

  function chip(label, key, val, f, count, icon) {
    const on = f[key] === val || (key === 'dp' && f.dp && val);
    const next = Object.assign({}, f, { [key]: on ? (key === 'dp' ? false : '') : val });
    return (
      '<a class="fchip" href="' +
      filterHash(next) +
      '" aria-pressed="' +
      !!on +
      '"' +
      (count === 0 && !on ? ' data-empty' : '') +
      '>' +
      (icon ? ICON(icon) : '') +
      '<span>' +
      label +
      '</span>' +
      (count != null ? '<b>' + count + '</b>' : '') +
      '</a>'
    );
  }

  function viewLibrary() {
    const f = readFilters();
    const fam = f.fam && CL.families.find((x) => x.id === f.fam);
    const pool = (over) => CL.elements.filter((e) => matches(e, Object.assign({}, f, over)));
    let els = pool({});
    const rel = (e) => {
      const w = f.q.toLowerCase().split(/\s+/).filter(Boolean);
      return w.reduce((n, x) => n + (e.name.toLowerCase().includes(x) ? 10 : 0) + (e.summary.toLowerCase().includes(x) ? 3 : 0), 0);
    };
    if (f.q && f.sort === 'page') els = els.slice().sort((a, b) => rel(b) - rel(a));
    else if (f.sort === 'evidence') els = els.slice().sort((a, b) => evidenceScore(b) - evidenceScore(a));
    else if (f.sort === 'layouts') els = els.slice().sort((a, b) => b.variants.length - a.variants.length);
    else if (f.sort === 'az') els = els.slice().sort((a, b) => a.name.localeCompare(b.name));
    const active = ['ctx', 'grade', 'q'].filter((k) => f[k]).length + (f.dp ? 1 : 0);

    let h = '<div class="lib">';
    h +=
      '<aside class="lib-side" aria-label="Filters"><form class="omni is-side" role="search" data-omni><label class="cl-sr" for="lib-q">Search</label>' +
      ICON('magnifying-glass') +
      '<input id="lib-q" type="search" value="' +
      esc(f.q) +
      '" placeholder="Search name, principle, tag" autocomplete="off"><kbd>/</kbd></form>';
    h +=
      '<div class="fgroup"><h2>Section</h2><nav class="fam-nav">' +
      '<a href="' +
      filterHash(Object.assign({}, f, { fam: '' })) +
      '" aria-current="' +
      (!f.fam) +
      '">' +
      ICON('squares-four') +
      '<span>All sections</span><b>' +
      pool({ fam: '' }).length +
      '</b></a>' +
      CL.families
        .map((x) => {
          const n = pool({ fam: x.id }).length;
          return '<a href="' + filterHash(Object.assign({}, f, { fam: x.id })) + '" aria-current="' + (f.fam === x.id) + '"' + (n ? '' : ' data-empty') + '>' + ICON(FAMILY_ICON[x.id]) + '<span>' + esc(x.name) + '</span><b>' + n + '</b></a>';
        })
        .join('') +
      '</nav></div>';
    h += '<details class="fmore"' + (active ? ' open' : '') + '><summary>' + ICON('faders') + 'Filters' + (active ? ' <b>' + active + '</b>' : '') + ICON('caret-down') + '</summary><div class="fmore-in">';
    h += '<div class="fgroup"><h2>Site type</h2><div class="fchips">' + CONTEXTS.map((c) => chip(c.name, 'ctx', c.id, f, pool({ ctx: c.id }).length, c.icon)).join('') + '</div></div>';
    h +=
      '<div class="fgroup"><h2>Evidence at least</h2><div class="fchips is-row">' +
      GRADE_ORDER.map((g) => chip(gradeBadge(g) + '<span class="cl-sr"> grade ' + g + ' or better</span>', 'grade', g, f, pool({ grade: g }).length)).join('') +
      '</div></div>';
    h += '<div class="fgroup"><h2>Includes</h2><div class="fchips">' + chip('Dark-pattern examples', 'dp', '1', f, pool({ dp: true }).length, 'warning-octagon') + '</div></div>';
    h += '</div></details>';
    if (active) h += '<a class="fclear" href="' + filterHash({ fam: f.fam }) + '">' + ICON('x') + 'Clear ' + active + ' filter' + (active > 1 ? 's' : '') + '</a>';
    h += '</aside>';

    h += '<section class="lib-main" aria-labelledby="lib-h">';
    h +=
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">' +
      ICON('squares-four') +
      'Overview</a><span aria-hidden="true">/</span>' +
      (fam ? '<a href="#/lib">Library</a><span aria-hidden="true">/</span><span>' + esc(fam.name) + '</span>' : '<span>Library</span>') +
      '</nav>';
    if (fam) {
      const st = famStats(fam);
      h +=
        '<header class="lib-head is-fam"><span class="fam-icon">' +
        ICON(FAMILY_ICON[fam.id]) +
        '</span><div><h1 id="lib-h">' +
        esc(fam.name) +
        '</h1><p>' +
        esc(fam.blurb) +
        '</p></div><dl class="fam-kpis"><div><dt>Elements</dt><dd>' +
        st.els.length +
        '</dd></div><div><dt>Layouts</dt><dd>' +
        st.layouts +
        '</dd></div><div><dt>Evidence mix</dt><dd>' +
        gradeBar(st.grades, st.total) +
        '</dd></div></dl></header>';
    } else {
      h += '<header class="lib-head"><h1 id="lib-h">All elements</h1></header>';
    }
    h +=
      '<div class="lib-bar"><p class="lib-count" role="status" aria-live="polite"><b>' +
      els.length +
      '</b> element' +
      (els.length === 1 ? '' : 's') +
      ' · ' +
      els.reduce((n, e) => n + e.variants.length, 0) +
      ' layouts' +
      (f.q ? ' for “' + esc(f.q) + '”' : '') +
      '</p><div class="lib-tools"><label class="sortpick">' +
      ICON('sort-ascending') +
      '<span class="cl-sr">Sort</span><select data-sort>' +
      [
        ['page', 'Page order'],
        ['evidence', 'Strongest evidence'],
        ['layouts', 'Most layouts'],
        ['az', 'A to Z']
      ]
        .map((o) => '<option value="' + o[0] + '"' + (f.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>')
        .join('') +
      '</select></label><div class="vp-switch" role="group" aria-label="View">' +
      [
        ['grid', /*i*/'squares-four', 'Grid'],
        ['rows', /*i*/'rows', 'Compact list']
      ]
        .map((o) => '<a href="' + filterHash(Object.assign({}, f, { view: o[0] })) + '" aria-pressed="' + (f.view === o[0]) + '" title="' + o[2] + '">' + ICON(o[1]) + '<span class="cl-sr">' + o[2] + '</span></a>')
        .join('') +
      '</div></div></div>';

    if (!els.length) {
      h += '<p class="empty">' + ICON('magnifying-glass') + 'No element matches these filters. <a href="' + filterHash({ fam: f.fam }) + '">Clear the filters</a>.</p>';
    } else if (f.view === 'rows') {
      h +=
        '<div class="el-rows" role="table" aria-label="Elements"><div class="er-head" role="row"><span role="columnheader">Element</span><span role="columnheader">Section</span><span role="columnheader">Layouts</span><span role="columnheader">Evidence</span><span role="columnheader"><span class="cl-sr">Open</span></span></div>' +
        els
          .map((el) => {
            const fm = CL.families.find((x) => x.id === el.family);
            const dps = el.variants.filter((v) => v.dp).length;
            return (
              '<a class="er" role="row" href="#/el/' +
              el.id +
              '"><span role="cell" class="er-name"><b>' +
              esc(el.name) +
              '</b><small>' +
              esc(el.summary) +
              '</small></span><span role="cell" class="er-fam">' +
              ICON(FAMILY_ICON[el.family]) +
              esc(fm ? fm.name : '') +
              '</span><span role="cell" class="er-n">' +
              el.variants.length +
              (dps ? ' <span class="dp-chip">DP ×' + dps + '</span>' : '') +
              '</span><span role="cell" class="er-g">' +
              GRADE_ORDER.filter((g) => gradeCount(el, g)).map((g) => gradeBadge(g) + '<i>×' + gradeCount(el, g) + '</i>').join('') +
              '</span><span role="cell" class="go">' +
              ICON('arrow-right') +
              '</span></a>'
            );
          })
          .join('') +
        '</div>';
    } else {
      h += '<div class="el-grid">';
      els.forEach((el) => {
        const dps = el.variants.filter((v) => v.dp).length;
        const fm = CL.families.find((x) => x.id === el.family);
        h +=
          '<a class="el-card" href="#/el/' +
          el.id +
          '"><div class="specimen el-thumb" data-thumb="' +
          el.id +
          '"></div><div class="el-meta">' +
          (fam ? '' : '<p class="el-fam">' + ICON(FAMILY_ICON[el.family]) + esc(fm ? fm.name : '') + '</p>') +
          '<h3>' +
          esc(el.name) +
          '</h3><p>' +
          esc(el.summary) +
          '</p><p class="el-stats"><span>' +
          ICON('layout') +
          el.variants.length +
          ' layouts</span><span class="el-g">' +
          GRADE_ORDER.filter((g) => gradeCount(el, g)).map((g) => gradeBadge(g)).join('') +
          '</span>' +
          (dps ? '<span class="dp-chip">DP ×' + dps + '</span>' : '') +
          '<span class="go">' +
          ICON('arrow-right') +
          '</span></p></div></a>';
      });
      h += '</div>';
    }
    h += '</section></div>';
    app.innerHTML = h;
    bindOmni();
    const more = app.querySelector('.fmore');
    if (more && matchMedia('(min-width: 961px)').matches) more.open = true;
    const sel = app.querySelector('[data-sort]');
    if (sel) sel.addEventListener('change', () => (location.hash = filterHash(Object.assign({}, f, { sort: sel.value }))));
    mountThumbs(app);
  }

  function list(items, icon) {
    return '<ul class="ilist">' + items.map((x) => '<li>' + ICON(icon) + '<span>' + md(x) + '</span></li>').join('') + '</ul>';
  }

  /* ---------- element: gallery of layouts first, the brief second ---------- */

  const variantHash = (el, v) => '#/el/' + el.id + (v ? '/' + v.id.slice(el.id.length + 1) : '');
  const findVariant = (el, short) => short && el.variants.find((v) => v.id === el.id + '-' + short);

  // A live preview rendered at `w` CSS px and scaled into its box (so a 1200px layout reads as a thumbnail).
  function scaledPreview(box, v, w) {
    const old = box.querySelector('iframe');
    const f = frame([v], { title: CL.byId[v.element].name + ': ' + v.name, skin: skinFor(v.id), lazy: !old });
    f.setAttribute('tabindex', '-1');
    f.setAttribute('aria-hidden', 'true');
    f.dataset.fixed = '1';
    // Non-bleed blocks are rendered narrower so small components read at a useful size.
    const vw = v.bleed || v.height ? w : Math.round(w * 0.72);
    const fit = () => {
      const bw = box.clientWidth;
      const bh = box.clientHeight;
      if (!bw || !bh) return;
      const d = f.contentDocument;
      const b = d && d.body;
      const kids = b ? [...b.children].filter((c) => c.tagName !== 'SCRIPT') : [];
      const natural = v.height || (kids.length ? Math.ceil(Math.max(...kids.map((c) => c.getBoundingClientRect().bottom))) : 600);
      let sc = Math.min(bw / vw, bh / natural);
      if (v.bleed && natural * (bw / vw) > bh) sc = bw / vw; // tall sections: fill the width, crop the bottom
      f.style.width = vw + 'px';
      f.style.height = natural + 'px';
      const left = Math.max(0, (bw - vw * sc) / 2);
      const top = Math.max(0, (bh - natural * sc) / 2);
      f.style.transform = 'translate(' + left + 'px,' + top + 'px) scale(' + sc + ')';
    };
    f.addEventListener('load', () => {
      fit();
      setTimeout(fit, 350);
      setTimeout(fit, 1200);
      try {
        new ResizeObserver(fit).observe(f.contentDocument.body);
      } catch (e) {}
    });
    box.style.setProperty('--shot-bg', { light: 'oklch(99.2% 0.002 250)', dark: 'oklch(16.5% 0.018 258)', elegant: 'oklch(96.4% 0.013 85)' }[skinFor(v.id)]);
    if (old) old.replaceWith(f);
    else box.appendChild(f);
    if (!box.__ro) {
      box.__ro = new ResizeObserver(fit);
      box.__ro.observe(box);
    }
  }

  function viewElement(id, short) {
    const el = CL.byId[id];
    if (!el) return viewMissing();
    const focus = findVariant(el, short);
    if (focus) return viewVariant(el, focus);
    const fam = CL.families.find((f) => f.id === el.family);
    const famEls = CL.elements.filter((e) => e.family === el.family);
    const idx = famEls.indexOf(el);
    const prev = famEls[idx - 1];
    const next = famEls[idx + 1];
    const dps = el.variants.filter((v) => v.dp).length;

    let h =
      '<article class="el-page"><div class="ep-top"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/">' +
      ICON('squares-four') +
      'Overview</a><span aria-hidden="true">/</span><a href="#/lib?fam=' +
      el.family +
      '">' +
      esc(fam ? fam.name : el.family) +
      '</a><span aria-hidden="true">/</span><span>' +
      esc(el.name) +
      '</span></nav><nav class="ep-step" aria-label="Elements in this section">' +
      (prev ? '<a href="#/el/' + prev.id + '" title="' + esc(prev.name) + '">' + ICON('caret-left') + '<span class="cl-sr">Previous: ' + esc(prev.name) + '</span></a>' : '<span aria-hidden="true">' + ICON('caret-left') + '</span>') +
      '<span class="ep-pos">' +
      (idx + 1) +
      ' / ' +
      famEls.length +
      '</span>' +
      (next ? '<a href="#/el/' + next.id + '" title="' + esc(next.name) + '">' + ICON('caret-right') + '<span class="cl-sr">Next: ' + esc(next.name) + '</span></a>' : '<span aria-hidden="true">' + ICON('caret-right') + '</span>') +
      '</nav></div>';

    h +=
      '<header class="ep-head"><span class="fam-icon">' +
      ICON(FAMILY_ICON[el.family]) +
      '</span><div class="ep-title"><h1>' +
      esc(el.name) +
      '</h1><p>' +
      md(el.summary) +
      '</p></div><dl class="ep-facts"><div><dt>Layouts</dt><dd>' +
      el.variants.length +
      '</dd></div><div><dt>Evidence</dt><dd class="ep-g">' +
      GRADE_ORDER.filter((g) => gradeCount(el, g)).map((g) => gradeBadge(g) + '<i>×' + gradeCount(el, g) + '</i>').join('') +
      '</dd></div>' +
      (dps ? '<div><dt>Dark patterns</dt><dd><span class="dp-chip">DP ×' + dps + '</span></dd></div>' : '') +
      '</dl><a class="ep-jump" href="#brief" data-jump-brief>' +
      ICON('book-open-text') +
      'How to use it</a></header>';

    h +=
      '<section class="gallery" aria-labelledby="gal-h"><header class="gal-bar"><h2 id="gal-h" class="cl-sr">Layouts</h2><div class="all-skins"><span>Skin for all</span>' +
      skinSwitch('*', null, 'Set the skin of every layout') +
      '</div><div class="vp-switch" role="group" aria-label="Card size">' +
      [
        ['2', /*i*/'square-split-horizontal', 'Two per row'],
        ['3', /*i*/'squares-four', 'Three per row'],
        ['1', /*i*/'rectangle', 'One per row']
      ]
        .map((o) => '<button type="button" data-cols="' + o[0] + '" aria-pressed="' + (String(state.cols || 2) === o[0]) + '" title="' + o[2] + '">' + ICON(o[1]) + '<span class="cl-sr">' + o[2] + '</span></button>')
        .join('') +
      '</div></header><div class="vgrid" data-cols="' +
      (state.cols || 2) +
      '">';
    el.variants.forEach((v) => {
      const inCompose = composeIdx(v.id) >= 0;
      h +=
        '<article class="vcard' +
        (v.dp ? ' is-dp' : '') +
        '" id="' +
        v.id +
        '"><a class="vc-stage specimen" href="' +
        variantHash(el, v) +
        '" aria-label="Open ' +
        esc(v.name) +
        '"><span class="vc-shot" data-vshot="' +
        v.id +
        '" data-max="440"></span><span class="vc-open">' +
        ICON('arrows-out-simple') +
        'Open</span></a><div class="vc-meta"><p class="vc-num">' +
        String(v.index).padStart(2, '0') +
        '</p><h3><a href="' +
        variantHash(el, v) +
        '">' +
        esc(v.name) +
        '</a>' +
        (v.dp ? ' <span class="dp-chip">DP</span>' : '') +
        '</h3>' +
        (v.tags ? '<p class="v-tags">' + v.tags.slice(0, 3).map((t) => '<span>' + esc(t) + '</span>').join('') + '</p>' : '') +
        '<div class="vc-actions">' +
        skinSwitch(v.id, skinFor(v.id), 'Skin for ' + v.name).replace('class="skin-switch"', 'class="skin-switch is-dots"') +
        '<button type="button" class="btn-icon" data-add="' +
        v.id +
        '" aria-pressed="' +
        inCompose +
        '" title="' +
        (inCompose ? 'In composer' : 'Add to composer') +
        '">' +
        ICON(inCompose ? 'check' : 'plus') +
        '<span class="cl-sr">' +
        (inCompose ? 'In composer' : 'Add to composer') +
        '</span></button></div></div></article>';
    });
    h += '</div></section>';

    // The brief: collapsed into a compact, scannable block under the gallery.
    h += '<section class="brief" id="brief" aria-labelledby="brief-h"><header class="brief-head"><h2 id="brief-h">' + ICON('book-open-text') + 'How to use it</h2><p>' + md(el.what) + '</p></header>';
    h += '<div class="brief-grid">';
    h += '<div class="bcard"><h3>' + ICON('check-circle') + 'Use when</h3>' + list(el.use || [], 'check') + '</div>';
    h += '<div class="bcard"><h3>' + ICON('prohibit') + 'Skip when</h3>' + list(el.avoid || [], 'minus') + '</div>';
    h += '<div class="bcard"><h3>' + ICON('map-pin') + 'Where it goes</h3><p>' + md(el.placement || '') + '</p></div>';
    h += '<div class="bcard is-evidence"><h3>' + ICON('flask') + 'Why it works</h3><p>' + md(el.evidence || '') + '</p></div>';
    h += '</div>';
    h +=
      '<details class="bfold" open><summary>' +
      ICON('ruler') +
      'Rules <b>' +
      el.rules.length +
      '</b>' +
      ICON('caret-down') +
      '</summary><ol class="rules">' +
      el.rules.map((r) => '<li>' + md(r) + '</li>').join('') +
      '</ol></details>';
    if (el.mistakes && el.mistakes.length) h += '<details class="bfold"><summary>' + ICON('warning') + 'Common mistakes <b>' + el.mistakes.length + '</b>' + ICON('caret-down') + '</summary>' + list(el.mistakes, 'x') + '</details>';
    if (el.dp) h += '<details class="bfold is-dp"><summary>' + ICON('warning-octagon') + 'Dark-pattern line' + ICON('caret-down') + '</summary><p>' + md(el.dp) + '</p></details>';
    h +=
      '<details class="bfold"><summary>' +
      ICON('graduation-cap') +
      'Principles and sources <b>' +
      (el.principles || []).length +
      '</b>' +
      ICON('caret-down') +
      '</summary><ul class="refs">' +
      (el.principles || []).map((p) => '<li>' + gradeBadge(p.grade) + '<div><code>' + esc(p.id) + '</code> <strong>' + esc(p.name) + '</strong>' + (p.note ? '<span>' + md(p.note) + '</span>' : '') + '</div></li>').join('') +
      '</ul>' +
      (el.designRules && el.designRules.length ? '<p class="dr">' + el.designRules.map((r) => '<code>' + esc(r) + '</code>').join(' ') + '</p>' : '') +
      (el.sources && el.sources.length ? '<ul class="srcs">' + el.sources.map((x) => '<li>' + ICON('arrow-square-out') + (x.url ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.label) + '</a>' : esc(x.label)) + '</li>').join('') + '</ul>' : '') +
      '</details>';
    h += '</section>';

    h +=
      '<nav class="ep-pager" aria-label="Next element">' +
      (prev ? '<a href="#/el/' + prev.id + '">' + ICON('arrow-left') + '<span><small>Previous</small>' + esc(prev.name) + '</span></a>' : '<span></span>') +
      (next ? '<a class="is-next" href="#/el/' + next.id + '"><span><small>Next</small>' + esc(next.name) + '</span>' + ICON('arrow-right') + '</a>' : '<span></span>') +
      '</nav></article>';

    app.innerHTML = h;
    window.scrollTo(0, 0);
    el.variants.forEach((v) => scaledPreview(app.querySelector('[data-vshot="' + v.id + '"]'), v, 1200));
    bindSkinSwitches(el);
    bindAdd();
    app.querySelector('[data-jump-brief]').addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('brief').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    app.querySelectorAll('[data-cols]').forEach((b) =>
      b.addEventListener('click', () => {
        state.cols = b.dataset.cols;
        localStorage.setItem('cl-cols', state.cols);
        app.querySelector('.vgrid').dataset.cols = state.cols;
        app.querySelectorAll('[data-cols]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      })
    );
  }

  function bindAdd() {
    app.querySelectorAll('[data-add]').forEach((b) =>
      b.addEventListener('click', () => {
        const vid = b.dataset.add;
        const i = composeIdx(vid);
        if (i >= 0) state.compose.splice(i, 1);
        else state.compose.push({ id: vid, skin: skinFor(vid) });
        saveCompose();
        const on = i < 0;
        b.setAttribute('aria-pressed', on);
        const label = on ? 'In composer' : 'Add to composer';
        b.title = label;
        b.innerHTML = b.classList.contains('btn-icon') ? ICON(on ? 'check' : 'plus') + '<span class="cl-sr">' + label + '</span>' : ICON(on ? 'check' : 'plus') + label;
      })
    );
  }

  // One layout in focus: big live preview with widths, skins, code, and its neighbours as a filmstrip.
  function viewVariant(el, v) {
    const i = el.variants.indexOf(v);
    const prev = el.variants[i - 1];
    const next = el.variants[i + 1];
    const inCompose = composeIdx(v.id) >= 0;
    let h =
      '<article class="vfocus"><div class="ep-top"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/lib?fam=' +
      el.family +
      '">' +
      ICON(FAMILY_ICON[el.family]) +
      esc((CL.families.find((f) => f.id === el.family) || {}).name) +
      '</a><span aria-hidden="true">/</span><a href="' +
      variantHash(el) +
      '">' +
      esc(el.name) +
      '</a><span aria-hidden="true">/</span><span>' +
      esc(v.name) +
      '</span></nav><nav class="ep-step" aria-label="Layouts">' +
      (prev ? '<a href="' + variantHash(el, prev) + '" title="' + esc(prev.name) + '">' + ICON('caret-left') + '<span class="cl-sr">Previous layout</span></a>' : '<span aria-hidden="true">' + ICON('caret-left') + '</span>') +
      '<span class="ep-pos">' +
      (i + 1) +
      ' / ' +
      el.variants.length +
      '</span>' +
      (next ? '<a href="' + variantHash(el, next) + '" title="' + esc(next.name) + '">' + ICON('caret-right') + '<span class="cl-sr">Next layout</span></a>' : '<span aria-hidden="true">' + ICON('caret-right') + '</span>') +
      '<a class="ep-close" href="' +
      variantHash(el) +
      '#' +
      v.id +
      '" title="Back to all layouts">' +
      ICON('x') +
      '<span class="cl-sr">Back to all layouts</span></a></nav></div>';

    h +=
      '<div class="vf-layout"><section class="vf-stage" aria-label="Preview"><div class="vf-toolbar">' +
      skinSwitch(v.id, skinFor(v.id), 'Skin') +
      '<div class="vp-switch" role="group" aria-label="Preview width">' +
      Object.keys(VIEWPORTS)
        .map((k) => '<button type="button" data-vp="' + k + '" aria-pressed="' + (state.viewport === k) + '">' + ICON({ desktop: 'desktop', tablet: 'device-tablet', mobile: 'device-mobile' }[k]) + '<span>' + VIEWPORTS[k] + '</span></button>')
        .join('') +
      '</div></div><div class="specimen v-frame" data-vf="' +
      v.id +
      '"><p class="specimen-tag" aria-hidden="true"><span>Preview</span><span data-tag-skin>' +
      esc(SKINS.find((s) => s.id === skinFor(v.id)).name) +
      '</span></p></div></section>';

    h +=
      '<aside class="vf-side"><p class="vc-num">' +
      String(v.index).padStart(2, '0') +
      ' · ' +
      esc(el.name) +
      '</p><h1>' +
      esc(v.name) +
      (v.dp ? ' <span class="dp-chip">DP</span>' : '') +
      '</h1>' +
      (v.note ? '<p class="vf-note">' + md(v.note) + '</p>' : '') +
      (v.dp ? '<p class="dp-warn">' + ICON('warning-octagon') + md(v.dp === true ? 'Dark-pattern variant: only with real, verifiable data. Fake or resetting versions are illegal under EU and UK consumer law.' : v.dp) + '</p>' : '') +
      (v.tags ? '<p class="v-tags">' + v.tags.map((t) => '<span>' + esc(t) + '</span>').join('') + '</p>' : '') +
      '<div class="vf-btns"><button type="button" class="btn-add" data-add="' +
      v.id +
      '" aria-pressed="' +
      inCompose +
      '">' +
      (inCompose ? ICON('check') + 'In composer' : ICON('plus') + 'Add to composer') +
      '</button><button type="button" class="btn-ghost" data-code="' +
      v.id +
      '" aria-expanded="false">' +
      ICON('code') +
      'Code</button></div><div class="vf-rules"><h2>' +
      ICON('ruler') +
      'Rules this layout follows</h2><ol class="rules is-mini">' +
      el.rules.slice(0, 4).map((r) => '<li>' + md(r) + '</li>').join('') +
      '</ol><a class="link-more" href="' +
      variantHash(el) +
      '#brief">All rules and evidence' +
      ICON('arrow-right') +
      '</a></div></aside></div><pre class="v-code" hidden><code></code></pre>';

    h +=
      '<section class="filmstrip" aria-label="Other layouts of ' +
      esc(el.name) +
      '"><h2>' +
      el.variants.length +
      ' layouts</h2><div class="fs-row">' +
      el.variants
        .map(
          (x) =>
            '<a class="fs-item" href="' +
            variantHash(el, x) +
            '"' +
            (x === v ? ' aria-current="true"' : '') +
            '><span class="fs-shot specimen" data-fshot="' +
            x.id +
            '" data-max="120"></span><span class="fs-name"><b>' +
            String(x.index).padStart(2, '0') +
            '</b>' +
            esc(x.name) +
            '</span></a>'
        )
        .join('') +
      '</div></section></article>';

    app.innerHTML = h;
    window.scrollTo(0, 0);
    const box = app.querySelector('[data-vf="' + v.id + '"]');
    box.style.maxWidth = VIEWPORTS[state.viewport] + 'px';
    mountVariant(v, box);
    el.variants.forEach((x) => scaledPreview(app.querySelector('[data-fshot="' + x.id + '"]'), x, 1200));
    const cur = app.querySelector('.fs-item[aria-current]');
    if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'center' });
    window.scrollTo(0, 0);
    bindSkinSwitches(el);
    bindAdd();
    app.querySelectorAll('[data-vp]').forEach((b) =>
      b.addEventListener('click', () => {
        state.viewport = b.dataset.vp;
        app.querySelectorAll('[data-vp]').forEach((x) => x.setAttribute('aria-pressed', x === b));
        box.style.maxWidth = VIEWPORTS[state.viewport] + 'px';
      })
    );
    app.querySelector('[data-code]').addEventListener('click', (e) => {
      const b = e.currentTarget;
      const pre = app.querySelector('.v-code');
      if (pre.hidden) pre.querySelector('code').textContent = CLRender.snippet(v, skinFor(v.id));
      pre.hidden = !pre.hidden;
      b.setAttribute('aria-expanded', String(!pre.hidden));
      b.innerHTML = ICON('code') + (pre.hidden ? 'Code' : 'Hide code');
      if (!pre.hidden) pre.scrollIntoView({ block: 'nearest' });
    });
  }

  function mountVariant(v, box) {
    const old = box.querySelector('iframe');
    const f = frame([v], { title: CL.byId[v.element].name + ': ' + v.name, skin: skinFor(v.id), lazy: !old });
    if (old) {
      f.style.height = old.style.height;
      old.replaceWith(f);
    } else box.appendChild(f);
    box.dataset.skin = skinFor(v.id);
    const tag = box.querySelector('[data-tag-skin]');
    if (tag) tag.textContent = SKINS.find((s) => s.id === skinFor(v.id)).name;
    const pre = app.querySelector('.v-code');
    if (pre && !pre.hidden) pre.querySelector('code').textContent = CLRender.snippet(v, skinFor(v.id));
  }

  function mountVariantFrames(el) {
    el.variants.forEach((v) => {
      const box = app.querySelector('[data-vf="' + v.id + '"]');
      box.style.maxWidth = VIEWPORTS[state.viewport] + 'px';
      mountVariant(v, box);
    });
  }

  function setRadio(group, skin) {
    group.querySelectorAll('[data-skin]').forEach((x) => x.setAttribute('aria-checked', String(x.dataset.skin === skin)));
  }

  function bindSkinSwitches(el) {
    app.querySelectorAll('.skin-switch').forEach((group) => {
      const btns = [...group.querySelectorAll('[data-skin]')];
      btns.forEach((b, i) => {
        b.addEventListener('keydown', (e) => {
          const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          const n = btns[(i + d + btns.length) % btns.length];
          n.focus();
          n.click();
        });
        b.addEventListener('click', () => {
          const skin = b.dataset.skin;
          const vid = b.dataset.for;
          setRadio(group, skin);
          if (!vid) {
            // catalog default skin
            state.theme = skin;
            localStorage.setItem('cl-theme', skin);
            themeSel.value = skin;
            const y = window.scrollY;
            render();
            window.scrollTo(0, y);
            return;
          }
          const targets = vid === '*' ? el.variants : [CL.variantsById[vid]];
          targets.forEach((v) => {
            state.skins[v.id] = skin;
            const box = app.querySelector('[data-vf="' + v.id + '"]');
            if (box) mountVariant(v, box);
            app.querySelectorAll('[data-vshot="' + v.id + '"], [data-fshot="' + v.id + '"]').forEach((b) => scaledPreview(b, v, 1200));
            const g = app.querySelector('.skin-switch [data-for="' + v.id + '"]');
            if (g) setRadio(g.parentElement, skin);
            const ci = composeIdx(v.id);
            if (ci >= 0) state.compose[ci].skin = skin;
          });
          localStorage.setItem('cl-skins-v1', JSON.stringify(state.skins));
          saveCompose();
        });
      });
    });
  }

  function viewChecklist() {
    let h =
      '<article class="checklist"><header><p class="kicker-line">' +
      ICON('list-checks') +
      'Operational checklist</p><h1>Before a page ships</h1><p class="lede">The must-do items of every element, in page order. Bold items block launch on a page that sells.</p></header>';
    CL.families.forEach((fam) => {
      const els = CL.elements.filter((e) => e.family === fam.id && e.checklist && e.checklist.length);
      if (!els.length) return;
      h += '<section><h2><span class="fam-icon">' + ICON(FAMILY_ICON[fam.id]) + '</span>' + esc(fam.name) + '</h2>';
      els.forEach((el) => {
        h += '<h3><a href="#/el/' + el.id + '">' + esc(el.name) + '</a></h3><ul class="checks">';
        el.checklist.forEach((c, i) => {
          const key = 'ck-' + el.id + '-' + i;
          h += '<li><label><input type="checkbox" data-ck="' + key + '"' + (localStorage.getItem(key) ? ' checked' : '') + '> <span>' + md(c) + '</span></label></li>';
        });
        h += '</ul>';
      });
      h += '</section>';
    });
    h += '</article>';
    app.innerHTML = h;
    app.querySelectorAll('[data-ck]').forEach((c) =>
      c.addEventListener('change', () => (c.checked ? localStorage.setItem(c.dataset.ck, '1') : localStorage.removeItem(c.dataset.ck)))
    );
  }

  function composedItems() {
    return state.compose
      .map((x) => {
        const v = CL.variantsById[x.id];
        return v ? Object.assign({}, v, { skin: x.skin || state.theme }) : null;
      })
      .filter(Boolean);
  }

  function viewCompose() {
    const items = composedItems();
    let h =
      '<article class="compose"><header class="compose-head"><div><p class="kicker-line">' +
      ICON('stack') +
      'Composer</p><h1>Stack blocks into a page</h1><p class="lede">Add layouts from any element, give each block its skin, reorder them, then export a single HTML file.</p></div><div class="compose-actions">' +
      '<div class="vp-switch" role="group" aria-label="Preview width">' +
      Object.keys(VIEWPORTS)
        .map((k) => '<button type="button" data-vp="' + k + '" aria-pressed="' + (state.viewport === k) + '">' + ICON({ desktop: 'desktop', tablet: 'device-tablet', mobile: 'device-mobile' }[k]) + '<span class="cl-sr">' + k + '</span></button>')
        .join('') +
      '</div><button type="button" class="btn-add" id="export"' +
      (items.length ? '' : ' disabled') +
      '>' +
      ICON('download-simple') +
      'Export HTML</button><button type="button" class="btn-ghost" id="clear"' +
      (items.length ? '' : ' disabled') +
      '>' +
      ICON('trash') +
      'Clear</button></div></header>';
    if (!items.length) {
      h += '<p class="empty">' + ICON('stack') + 'Nothing here yet. Open an element in the <a href="#/">catalog</a> and press “Add to composer” on the layouts you want.</p></article>';
      app.innerHTML = h;
      return;
    }
    h += '<div class="compose-body"><ol class="stack">';
    items.forEach((v, i) => {
      const el = CL.byId[v.element];
      h +=
        '<li><div class="stack-row"><span class="stack-n">' +
        (i + 1) +
        '</span><a href="#/el/' +
        el.id +
        '">' +
        esc(el.name) +
        '<small>' +
        esc(v.name) +
        '</small></a><span class="stack-btns"><button type="button" data-mv="' +
        i +
        ':-1" aria-label="Move up"' +
        (i === 0 ? ' disabled' : '') +
        '>' +
        ICON('arrow-up') +
        '</button><button type="button" data-mv="' +
        i +
        ':1" aria-label="Move down"' +
        (i === items.length - 1 ? ' disabled' : '') +
        '>' +
        ICON('arrow-down') +
        '</button><button type="button" data-rm="' +
        i +
        '" aria-label="Remove">' +
        ICON('x') +
        '</button></span></div>' +
        '<div class="skin-switch is-compact" role="radiogroup" aria-label="Skin for block ' +
        (i + 1) +
        '">' +
        SKINS.map((s) => '<button type="button" role="radio" data-cskin="' + i + ':' + s.id + '" aria-checked="' + (v.skin === s.id) + '"><span class="sw sw-' + s.id + '" aria-hidden="true"></span>' + s.name + '</button>').join('') +
        '</div></li>';
    });
    h += '</ol><div class="compose-preview"><div class="specimen v-frame" id="compose-frame"><p class="specimen-tag" aria-hidden="true"><span>Composed page</span><span>' + items.length + ' blocks</span></p></div></div></div></article>';
    app.innerHTML = h;
    const box = document.getElementById('compose-frame');
    box.style.maxWidth = VIEWPORTS[state.viewport] + 'px';
    const f = frame(items, { title: 'Composed page', lazy: false });
    f.dataset.fixed = '1';
    f.style.height = '80vh';
    box.appendChild(f);

    app.querySelectorAll('[data-vp]').forEach((b) =>
      b.addEventListener('click', () => {
        state.viewport = b.dataset.vp;
        render();
      })
    );
    app.querySelectorAll('[data-cskin]').forEach((b) =>
      b.addEventListener('click', () => {
        const [i, s] = b.dataset.cskin.split(':');
        state.compose[Number(i)].skin = s;
        state.skins[state.compose[Number(i)].id] = s;
        localStorage.setItem('cl-skins-v1', JSON.stringify(state.skins));
        saveCompose();
        render();
      })
    );
    app.querySelectorAll('[data-mv]').forEach((b) =>
      b.addEventListener('click', () => {
        const [i, d] = b.dataset.mv.split(':').map(Number);
        const t = state.compose.splice(i, 1)[0];
        state.compose.splice(i + d, 0, t);
        saveCompose();
        render();
      })
    );
    app.querySelectorAll('[data-rm]').forEach((b) =>
      b.addEventListener('click', () => {
        state.compose.splice(Number(b.dataset.rm), 1);
        saveCompose();
        render();
      })
    );
    document.getElementById('clear').addEventListener('click', () => {
      state.compose = [];
      saveCompose();
      render();
    });
    document.getElementById('export').addEventListener('click', async () => {
      const tokens = await fetch('assets/tokens.css')
        .then((r) => r.text())
        .catch(() => null);
      // Export keeps photo URLs absolute to this library, so the file renders when opened anywhere on this machine/server.
      const html = CLRender.doc(composedItems(), { theme: state.theme, inlineTokens: tokens });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      a.download = 'composed-page.html';
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }

  function viewMissing() {
    app.innerHTML = '<p class="empty">' + ICON('magnifying-glass') + 'Element not found. <a href="#/">Back to the catalog</a>.</p>';
  }

  function render() {
    const hash = location.hash.replace(/^#\/?/, '').split('?')[0].split('#')[0];
    const [route, arg] = hash.split('/');
    document.querySelectorAll('[data-nav]').forEach((a) => {
      const on = (route || 'catalog') === a.dataset.nav || ((route === 'el' || route === 'lib') && a.dataset.nav === 'catalog');
      on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    });
    if (route === 'el') viewElement(arg, hash.split('/')[2]);
    else if (route === 'compose') viewCompose();
    else if (route === 'checklist') viewChecklist();
    else if (route === 'lib') viewLibrary();
    else viewDashboard();
    const vv = route === 'el' && CL.byId[arg] && findVariant(CL.byId[arg], hash.split('/')[2]);
    document.title = (vv ? vv.name + ' · ' : '') + (route === 'el' && CL.byId[arg] ? CL.byId[arg].name + ' · ' : route === 'lib' ? 'Library · ' : '') + 'Conversion Element Library';
    // "#/el/x#variant-id" scrolls back to the card you came from
    const anchor = location.hash.split('#')[2];
    if (anchor) setTimeout(() => { const t = document.getElementById(anchor); if (t) t.scrollIntoView({ block: 'center' }); }, 60);
  }

  // "/" focuses the search field; keeps typing in inputs untouched.
  document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const q = app.querySelector('[data-omni] input');
    if (q) {
      e.preventDefault();
      q.focus();
    }
  });

  themeSel.value = state.theme;
  themeSel.addEventListener('change', () => {
    state.theme = themeSel.value;
    localStorage.setItem('cl-theme', state.theme);
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  });

  document.querySelectorAll('[data-nav-icon]').forEach((s) => (s.innerHTML = ICON(s.dataset.navIcon)));

  CL.load(window.CL_MANIFEST, () => {
    saveCompose();
    window.addEventListener('hashchange', render);
    render();
  });
})();
