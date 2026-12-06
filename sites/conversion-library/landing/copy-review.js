/* Copy review layer: explains every copy choice on the home, with an arrow from each note to its copy.
   Data: window.COPYNOTES = { notes: copy-notes.json, cards: {id: rule card}, swipe: {id: real example} }. */
(function () {
  const D = window.COPYNOTES;
  if (!D) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wide = () => innerWidth >= 1180;
  const label = (id) => id.replace('design:', '');
  const KIND = (id) => {
    if (id.startsWith('SX-')) return 'scheda di sezione';
    if (id.startsWith('FX-')) return 'template';
    const c = D.cards[id];
    return c ? { copy: 'regola di copy', design: 'regola di design', principio: 'principio' }[c.l] : '';
  };
  const html = document.documentElement;
  html.classList.add('cr-on');

  const notes = D.notes.notes.map((n, i) => ({ ...n, i: i + 1, el: $(n.sel) })).filter((n) => n.el);
  const chips = (n) =>
    n.da.map((id) => `<button type="button" data-card="${id}" title="${esc(KIND(id))}">${label(id)}</button>`).join('') +
    n.ispirazione.map((id) => `<button type="button" class="sw" data-swipe="${id}" title="esempio reale">${id}</button>`).join('');
  const cardHTML = (n, num) => `<h3>${num ? `<i>${num}</i>` : ''}<span>${esc(n.title)}</span></h3>
    <p class="scelta">${esc(n.scelta)}</p>
    <p class="k">Perché</p><p>${esc(n.perche)}</p>
    <p class="k">Da dove viene</p><div class="cr-chips">${chips(n)}</div>
    ${n.misura ? `<p class="misura">${esc(n.misura)}</p>` : ''}`;

  /* rail, svg, markers */
  const rail = document.createElement('aside');
  rail.className = 'cr-rail';
  rail.setAttribute('aria-label', 'Spiegazione delle scelte di copy');
  rail.innerHTML = `<div class="cr-card" data-n="0">${cardHTML(D.notes.voice)}</div>` +
    notes.map((n) => `<div class="cr-card" data-n="${n.i}" id="cr-${n.i}">${cardHTML(n, n.i)}</div>`).join('');
  document.body.appendChild(rail);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.id = 'cr-svg';
  svg.setAttribute('aria-hidden', 'true');
  document.body.appendChild(svg);
  notes.forEach((n) => {
    n.el.classList.add('cr-target');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cr-num';
    b.textContent = n.i;
    b.setAttribute('aria-label', `Nota ${n.i}: ${n.title}`);
    b.onclick = () => focus(n.i, true);
    document.body.appendChild(b);
    n.btn = b;
    n.card = $(`#cr-${n.i}`, rail);
  });

  const bar = document.createElement('div');
  bar.className = 'cr-bar';
  bar.innerHTML = `<span>${notes.length} scelte di copy spiegate</span><span><button type="button" class="ghost" id="cr-voice">Voce e tono</button> <button type="button" id="cr-toggle">Nascondi</button></span>`;
  document.body.appendChild(bar);
  $('#cr-toggle').onclick = () => {
    const on = html.classList.toggle('cr-on');
    $('#cr-toggle').textContent = on ? 'Nascondi' : 'Mostra le note';
    layout();
  };
  $('#cr-voice').onclick = () => {
    html.classList.add('cr-on');
    $$('.cr-card', rail).forEach((c) => c.classList.toggle('hot', c.dataset.n === '0'));
    if (!wide()) rail.classList.add('open');
    else $('.cr-card[data-n="0"]', rail).scrollIntoView({ block: 'center', behavior: 'smooth' });
  };

  /* layout: cards aligned with their copy, pushed down on collision; arrows from card to copy */
  function layout() {
    const sy = scrollY, docW = document.documentElement.clientWidth;
    svg.setAttribute('width', docW);
    svg.setAttribute('height', document.documentElement.scrollHeight);
    let floor = 80;
    const voice = $('.cr-card[data-n="0"]', rail);
    if (wide()) {
      voice.style.top = floor + 'px';
      floor += voice.offsetHeight + 16;
    }
    let paths = '';
    const railX = rail.getBoundingClientRect().left;
    notes.forEach((n) => {
      const r = n.el.getBoundingClientRect();
      const maxX = (wide() ? rail.getBoundingClientRect().left - 12 : document.documentElement.clientWidth - 12) - 26;
      n.btn.style.left = Math.min(Math.max(4, r.right - 13), maxX) + 'px';
      n.btn.style.top = Math.max(sy + 60, r.top + sy - 13) + 'px';
      if (!wide()) return;
      const top = Math.max(r.top + sy - 8, floor);
      n.card.style.top = top + 'px';
      floor = top + n.card.offsetHeight + 14;
      const x1 = railX - 2, y1 = top + 22, x2 = r.right + 10, y2 = r.top + sy + Math.min(r.height / 2, 28);
      const mx = x1 - Math.max(40, (x1 - x2) * 0.45);
      paths += `<path data-n="${n.i}" d="M${x1} ${y1} C ${mx} ${y1}, ${mx + 30} ${y2}, ${x2} ${y2}"/><circle cx="${x2}" cy="${y2}" r="3"/>`;
    });
    svg.innerHTML = paths;
    rail.style.height = floor + 'px';
  }

  function focus(i, scroll) {
    const n = notes.find((x) => x.i === i);
    notes.forEach((x) => {
      const hot = x.i === i;
      x.el.classList.toggle('cr-hot', hot);
      x.card.classList.toggle('hot', hot);
    });
    $('.cr-card[data-n="0"]', rail).classList.remove('hot');
    $$('#cr-svg path').forEach((p) => p.classList.toggle('hot', +p.dataset.n === i));
    if (!wide()) { rail.classList.add('open'); rail.scrollTop = 0; }
    else if (scroll) n.card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  notes.forEach((n) => {
    n.card.addEventListener('mouseenter', () => wide() && focus(n.i));
    n.el.addEventListener('mouseenter', () => wide() && focus(n.i));
  });
  document.addEventListener('click', (e) => {
    if (!wide() && rail.classList.contains('open') && !e.target.closest('.cr-rail,.cr-num,.cr-bar,dialog')) rail.classList.remove('open');
  });

  /* card dialog: the rule or the real example, from the study */
  const dlg = document.createElement('dialog');
  dlg.className = 'cr-dlg';
  dlg.setAttribute('aria-labelledby', 'cr-dlg-h');
  document.body.appendChild(dlg);
  dlg.addEventListener('click', (e) => e.target === dlg && dlg.close());
  function openCard(id) {
    const c = D.cards[id];
    dlg.innerHTML = `<button class="x" type="button" aria-label="Chiudi"></button><p class="meta">${label(id)} · ${esc(KIND(id))}${c.g ? ' · ' + esc(c.g) : ''}</p><h3 id="cr-dlg-h">${esc(c.n)}</h3><p>${esc(c.r)}</p>${c.e ? `<h4>La prova</h4><p>${esc(c.e)}</p>` : ''}<h4>Nello studio</h4><p><code>${esc(c.f)}</code></p>`;
    $('.x', dlg).onclick = () => dlg.close();
    dlg.showModal();
  }
  function openSwipe(id) {
    const s = D.swipe[id];
    dlg.innerHTML = `<button class="x" type="button" aria-label="Chiudi"></button><p class="meta">${id} · esempio reale dallo swipe file</p><h3 id="cr-dlg-h">${esc(s.n)}</h3><blockquote>${esc(s.t)}</blockquote>${s.u ? `<h4>Fonte</h4><p><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.u)}</a></p>` : ''}<h4>Nello studio</h4><p><code>${esc(s.f)}</code></p>`;
    $('.x', dlg).onclick = () => dlg.close();
    dlg.showModal();
  }
  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-card]'), s = e.target.closest('[data-swipe]');
    if (c && D.cards[c.dataset.card]) openCard(c.dataset.card);
    if (s && D.swipe[s.dataset.swipe]) openSwipe(s.dataset.swipe);
  });

  let t;
  const relayout = () => { clearTimeout(t); t = setTimeout(layout, 80); };
  addEventListener('resize', relayout);
  $$('details').forEach((d) => d.addEventListener('toggle', relayout));
  new ResizeObserver(relayout).observe(document.body);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(layout);
  addEventListener('load', layout);
  layout();
})();
