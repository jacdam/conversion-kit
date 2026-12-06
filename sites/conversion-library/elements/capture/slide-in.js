(() => {
  // Fake page inside a positioned frame; overlays use position:absolute so placement reads in the preview.
  const page = (p, brand, h, opts) => `
  <div class="${p}-page">
    <header class="${p}-nav"><span class="cl-logo" data-style="${(opts && opts.logo) || 1}">${brand}</span><i></i><i></i><i></i></header>
    <div class="${p}-body">
      <h2 class="${p}-ph">${h}</h2>
      <p class="${p}-ln"></p><p class="${p}-ln"></p><p class="${p}-ln ${p}-short"></p><p class="${p}-ln"></p><p class="${p}-ln ${p}-short"></p>
    </div>
  </div>`;
  const sim = (p, buttons) => `<div class="${p}-sim" aria-label="Demo triggers">${buttons.map(([attr, label]) => `<button type="button" ${attr}>${label}</button>`).join('')}</div>`;
  const X = (p, label) => `<button type="button" class="${p}-x" data-hide aria-label="${label || 'Close'}">{{icon:x}}</button>`;
  const base = (p) => `
.${p}{position:relative;height:100%;min-height:500px;overflow:hidden;background:var(--paper);color:var(--ink)}
.${p} [hidden]{display:none!important}
.${p}-nav{display:flex;align-items:center;gap:20px;height:56px;padding:0 20px;border-bottom:1px solid var(--line);background:var(--surface)}
.${p}-nav i{width:56px;height:8px;border-radius:var(--radius-pill);background:var(--line)}
.${p}-nav i:first-of-type{margin-left:auto}
.${p}-body{max-width:680px;padding:28px 20px}
.${p}-ph{margin:0 0 16px;font:var(--display-weight) 26px/1.15 var(--font-display);color:var(--ink-2)}
.${p}-ln{height:10px;margin:0 0 12px;border-radius:var(--radius-pill);background:var(--line)}
.${p}-short{width:60%}
.${p}-sim{position:absolute;top:64px;right:12px;z-index:1;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;max-width:calc(100% - 24px)}
.${p}-sim button{min-height:44px;padding:0 14px;border:1px dashed var(--ink-3);border-radius:var(--radius-pill);background:var(--surface);color:var(--ink);font:600 13px/1 var(--font-mono);cursor:pointer}
.${p}-x{display:grid;place-items:center;flex:none;width:44px;height:44px;border:0;border-radius:50%;background:var(--surface-2);color:var(--ink);cursor:pointer;box-shadow:inset 0 0 0 1px var(--line)}
.${p}-x:hover{background:var(--line)}
.${p}-x>.cl-icon{font-size:18px;color:inherit}
.${p}-fw{position:relative;flex:1;min-width:0;display:flex}
.${p}-fw>.cl-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none;color:var(--ink-3)}
.${p}-fw>input{flex:1;width:100%;padding-left:40px!important}
.${p} button:focus-visible,.${p} a:focus-visible,.${p} input:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.${p}-err{margin:4px 0 0;font-size:14px;color:var(--danger-ink)}
.${p}-err:empty{display:none}`;

  // Engine: [data-show="name"] shows [data-ui="name"] (one overlay at a time, PO-015), [data-hide] hides the current one.
  // [data-after-close="name"] on a panel shows another UI (teaser tab) when it is closed. Escape closes. Optional real triggers.
  const uiJs = (p, opts, extra) => `
const root = document.querySelector('.${p}');
if (!root) return;
const uis = [...root.querySelectorAll('[data-ui]')];
const live = root.querySelector('.${p}-live');
let cur = null, opener = null, shown = {};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const show = (name, from, quiet) => {
  const el = root.querySelector('[data-ui="' + name + '"]');
  if (!el) return;
  if (cur && cur !== el) hide(true);
  opener = from || null;
  el.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('${p}-shown')));
  cur = el;
  shown[name] = 1;
  if (live && el.dataset.say) live.textContent = el.dataset.say;
  if (!quiet) (el.querySelector('[data-first]') || el.querySelector('[data-h]'))?.focus({ preventScroll: true });
  root.dispatchEvent(new CustomEvent('${p}-show', { detail: name }));
};
const hide = (silent) => {
  if (!cur) return;
  const el = cur;
  el.classList.remove('${p}-shown');
  el.hidden = true;
  cur = null;
  el.querySelectorAll('[data-panel]').forEach((x, k) => { x.hidden = k !== 0; });
  if (!silent && el.dataset.afterClose) show(el.dataset.afterClose, null, true);
  if (!silent) (opener || root.querySelector('[data-show]'))?.focus({ preventScroll: true });
};
root.addEventListener('click', (e) => {
  const t = e.target.closest('button,a');
  if (!t || !root.contains(t)) return;
  if (t.dataset.show) { e.preventDefault(); show(t.dataset.show, t); }
  else if ('hide' in t.dataset) { e.preventDefault(); hide(); }
  else if (t.dataset.go) {
    const box = t.closest('[data-ui]');
    box.querySelectorAll('[data-panel]').forEach((x) => { x.hidden = x.dataset.panel !== t.dataset.go; });
    box.querySelector('[data-panel="' + t.dataset.go + '"] [data-h]')?.focus();
  }
});
root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && cur && cur.contains(document.activeElement)) { e.preventDefault(); hide(); } });
const bad = (el) => {
  const v = el.value.trim();
  if (!v) return el.dataset.req || 'Add your email to get it.';
  if (el.type === 'email' && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v)) return 'Add the full email, like name@mail.com.';
  return '';
};
root.querySelectorAll('[data-ui] form').forEach((f) => {
  const inp = f.querySelector('input[required]');
  const err = inp && f.querySelector('#' + inp.id + '-err');
  if (inp) {
    inp.addEventListener('blur', () => { if (inp.value.trim()) { const m = bad(inp); err.textContent = m; inp.setAttribute('aria-invalid', String(!!m)); } });
    inp.addEventListener('input', () => { if (inp.getAttribute('aria-invalid') === 'true' && !bad(inp)) { err.textContent = ''; inp.setAttribute('aria-invalid', 'false'); } });
  }
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (inp) { const m = bad(inp); err.textContent = m; inp.setAttribute('aria-invalid', String(!!m)); if (m) { inp.focus(); return; } }
    const box = f.closest('[data-ui]');
    box.querySelectorAll('[data-panel]').forEach((x) => { x.hidden = x.dataset.panel !== f.dataset.done; });
    box.querySelector('[data-panel="' + f.dataset.done + '"] [data-h]')?.focus();
  });
});
uis.forEach((el) => { el.hidden = true; el.querySelectorAll('[data-panel]').forEach((x, k) => { x.hidden = k !== 0; }); });
${opts && opts.start ? `show('${opts.start}', null, true);` : ''}
${extra || ''}`;

  const email = (p, id, btn, extra) => `
      <label class="${p}-lab" for="${id}">Email</label>
      <div class="${p}-row"><span class="${p}-fw">{{icon:envelope-simple}}<input class="${p}-in" id="${id}" type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" aria-describedby="${id}-err" ${extra || ''}></span><button class="cl-btn ${p}-cta" type="submit">${btn} {{icon:arrow-right:regular}}</button></div>
      <p class="${p}-err" id="${id}-err" aria-live="polite"></p>`;

  CL.element({
    id: 'slide-in',
    family: 'capture',
    name: 'Slide-in, bars and behavioural overlays',
    summary: 'The non-centred overlay formats: corner slide-in, top or bottom bar, welcome mat, teaser tab, exit-intent cart overlay and inactivity help, each tied to the trigger that justifies it.',
    what: 'Not every prompt deserves a modal. Low-friction formats (a slide-in at the end of an article, a one-line bar) ask for attention without blocking the page, and behaviour-based ones appear only when something is at stake: leaving a full cart, stalling on checkout. Exit intent converts 3.94% for generic signups but 17.12% with items in the cart and an incentive, so the trigger and the format must match the moment.',
    use: [
      '**Slide-in** at 40–60% scroll or at the end of a post, with an offer tied to the content (PO-004).',
      '**Top or bottom bar** for passive offers and the only arrival format compatible with Google on mobile organic traffic.',
      '**Exit intent / inactivity** only on cart, checkout and pricing pages, where there is something to lose (PO-005, PO-016).',
      '**Teaser tab** after a close, so the offer can be reopened on request.'
    ],
    avoid: [
      'Exit intent as the main list-growth tool: it is the weakest trigger for generic signups.',
      'Slide-in bottom-left for an important offer: the lowest-converting position (2.65%).',
      'Welcome mat or full-screen on arrival from mobile organic search.',
      'Stacking a bar, a slide-in and a cookie banner on the same page view.'
    ],
    placement: 'Slide-in **360–400 px** wide, bottom right on desktop, **≥ 16 px** from the edges. Bars **44–56 px** tall (mobile **48–64 px**). Mobile bottom sheet **≤ 30%** of the screen height and never on top of the sticky CTA bar. Teaser tab **40–48 px** wide on the side edge.',
    rules: [
      'Match format to trigger: **slide-in or bar** for passive prompts, **modal** only for on-click or strong incentives, **welcome mat** only on click, exit or 2nd page view.',
      'Scroll trigger between **40% and 60%**, armed only after **≥ 10 s** on the page; end-of-article slide-in never covers the last paragraph.',
      'Exit intent: desktop = cursor leaving through the top edge, armed after **5–10 s**; **once per session**; only on cart, checkout or pricing pages.',
      'Cart overlay shows **thumbnail and name of up to 3 items** ("+2 more"), the total, the incentive and **"Complete my order"**; code applied automatically, never to retype; email field only if the visitor is unknown.',
      'Inactivity (**30–60 s** without scroll, click or input) on checkout opens a **non-modal** help slide-in (FAQ, contact), never a blocking modal while the card is being typed.',
      'Every format has a visible close **≥ 44×44 px**; Escape closes; after closing, do not show again for **≥ 1 day**, and never after signup.',
      'Mobile: on arrival from organic search only a bar or a small banner (**20–30%** of the screen); full overlays after a tap, deep scroll or the 2nd page; one overlay per session.',
      'Non-modal formats never trap focus and leave the page usable; announce their appearance in a polite live region.'
    ],
    mistakes: [
      'Scroll trigger at 10%: the same as a popup on arrival.',
      'Generic "Join our newsletter" overlay on the checkout.',
      'Discount code the visitor has to copy and paste by hand.',
      'Bottom sheet that covers the mobile sticky CTA bar, or an X off-screen at 320 px.',
      'Exit intent on mobile faked with a timer.'
    ],
    dp: 'MO-011 catalogues as a dark-pattern technique the mobile "exit" overlay fired by a quick scroll-up or by hijacking the Back button: the visitor asked to leave and the page blocks them (nagging/obstruction, DP-029; EU DSA art. 25 on interfaces that impair free decisions). Back must always go back.',
    principles: [
      { id: 'RC-001', name: 'Exit-intent offer', grade: 'C', note: 'Only to visitors who did not convert, with an offer different from the main one.' },
      { id: 'RC-002', name: 'Popup timing: delay and page views', grade: 'C' },
      { id: 'AF-024', name: 'Cart abandonment and its causes', grade: 'C', note: 'Costs, payment reassurance, guest checkout: what a cart overlay must answer.' },
      { id: 'AT-005', name: 'Banner blindness', grade: 'B', note: 'Bars and slide-ins styled like ads get ignored; integrate them into the page style.' },
      { id: 'AT-013', name: 'Movement and sudden appearance', grade: 'B', note: 'Appear once at a precise moment, never animate in a loop; respect reduced motion.' },
      { id: 'DP-029', name: 'Nagging and insistent prompts', grade: 'C', note: 'Ask once, offer a definitive decline, do not repeat every session.' }
    ],
    evidence: 'Wisepops 2026: exit intent **3.94%** (lowest trigger) for generic signups; by position centre **6.84%**, bottom-right **2.88%**, bottom-left **2.65%**. OptiMonk 2026: cart-abandonment overlay **17.12%**. OptinMonster Crossrope: Yes/No exit lightbox converted **13.71%** of abandoning visitors and recovered **7.65%** of abandoning buyers. GoodUI: delayed modal **72%** dismissals vs ~0.1% for a floating footer control.',
    designRules: ['PO-004', 'PO-005', 'PO-006', 'PO-007', 'PO-008', 'PO-011', 'PO-015', 'PO-016', 'MO-011', 'MO-015'],
    sources: [
      { label: 'NN/g, Popups: 10 problematic trends', url: 'https://www.nngroup.com/articles/popups/' },
      { label: 'OptinMonster, Crossrope exit-intent case study', url: 'https://optinmonster.com/case-study-crossrope-grew-list-900-percent-exit-intent-optins/' },
      { label: 'Wisepops, Popup statistics 2026', url: 'https://wisepops.com/blog/popup-stats' }
    ],
    checklist: [
      '**Exit intent and inactivity only on cart, checkout or pricing; once per session; never via the Back button.**',
      'Mobile organic arrivals see at most a bar or a ≤ 30% sheet; close ≥ 44 px; one overlay per page view.',
      'Cart overlay shows items, total and an auto-applied incentive with "Complete my order".'
    ],
    variants: [
      {
        id: 'slide-in-end-of-article',
        name: 'End-of-article slide-in',
        note: 'MarkManson.net pattern cited by NN/g: a non-modal card slides in bottom-right when the reader reaches the end, with a content upgrade matching the post. Never covers the last paragraph.',
        tags: ['blog', 'content', 'non-modal'],
        height: 520,
        html: `
<div class="sli1">${page('sli1', 'Fieldnotes', 'How to run a 30-minute customer interview')}
  ${sim('sli1', [['data-show="card"', 'Simulate: reached end of post']])}
  <p class="sli1-live cl-sr" role="status" aria-live="polite"></p>
  <aside class="sli1-card" data-ui="card" role="dialog" aria-labelledby="sli1-t" data-say="Offer: the interview script, opened at the bottom right.">
    <div data-panel="ask">
      <div class="sli1-top"><p class="sli1-k">{{icon:file-text}} Free · 2-page PDF</p>${X('sli1')}</div>
      <div class="sli1-main"><span class="sli1-doc" aria-hidden="true">{{icon:file-text}}<b class="cl-tnum">14</b><i></i><i></i><i></i></span>
      <h3 id="sli1-t" data-h tabindex="-1">Get the 14 questions from this post as a printable script</h3></div>
      <form novalidate data-done="ok">${email('sli1', 'sli1-e', 'Send it')}</form>
    </div>
    <div data-panel="ok"><div class="sli1-top"><p class="sli1-k">{{icon:check-circle}} Sent</p>${X('sli1')}</div><h3 data-h tabindex="-1">Check your inbox for the script</h3></div>
  </aside>
</div>`,
        css: base('sli1') + `
.sli1-card{position:absolute;right:16px;bottom:16px;width:min(380px,calc(100% - 32px));padding:16px 18px 18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-2);transform:translateY(calc(100% + 24px));transition:transform .3s var(--ease-out)}
.sli1-card.sli1-shown{transform:none}
.sli1-top{display:flex;justify-content:space-between;align-items:center;margin:-6px -8px 0 0}
.sli1-k{display:flex;align-items:center;gap:6px;margin:0;font:600 12px/1 var(--font-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--em)}
.sli1-k .cl-icon{font-size:16px;color:inherit}
.sli1-main{display:flex;gap:14px;align-items:flex-start;margin:6px 0 12px}
.sli1-doc{position:relative;display:flex;flex-direction:column;gap:4px;flex:none;width:58px;padding:8px 7px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface-2);box-shadow:var(--shadow-1);transform:rotate(-3deg)}
.sli1-doc .cl-icon{font-size:16px}
.sli1-doc b{font:var(--display-weight) 22px/1 var(--font-display);color:var(--em)}
.sli1-doc i{display:block;height:3px;border-radius:var(--radius-pill);background:var(--line)}
.sli1-doc i:last-child{width:60%}
.sli1-card h3{margin:2px 0 0;font:var(--display-weight) 18px/1.25 var(--font-display)}
.sli1-card h3:focus{outline:none}
.sli1-lab{display:block;margin-bottom:4px;font-size:13px}
.sli1-row{display:flex;gap:6px}
.sli1-in{flex:1;min-width:0;min-height:46px;padding:0 12px;border:1px solid var(--ink-3);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font-size:16px}
.sli1-cta{min-height:46px;padding:0 16px}`,
        js: uiJs('sli1', { start: 'card' })
      },
      {
        id: 'slide-in-top-bar',
        name: 'Top bar, one line',
        note: 'PO-007: the low-friction passive format (GoodUI moved to "a slide element at the top of the screen" after 72% modal dismissals). 48 px, offer + inline email + close, pushes the page down instead of covering it.',
        tags: ['e-commerce', 'passive', 'bar'],
        height: 460,
        html: `
<div class="sli2">
  <div class="sli2-bar" data-ui="bar" role="region" aria-labelledby="sli2-t" data-say="Offer bar opened at the top of the page.">
    <div data-panel="ask" class="sli2-in-wrap">
      <p id="sli2-t" data-h tabindex="-1">{{icon:truck}} <strong>Free delivery on your first order</strong><span> · no minimum</span></p>
      <form novalidate data-done="ok" class="sli2-form"><label class="cl-sr" for="sli2-e">Email</label><input id="sli2-e" type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" placeholder="you@email.com" aria-describedby="sli2-e-err"><button type="submit" class="cl-btn">Get the code {{icon:arrow-right:regular}}</button><p class="sli2-err" id="sli2-e-err" aria-live="polite"></p></form>
      ${X('sli2', 'Close offer bar')}
    </div>
    <div data-panel="ok" class="sli2-in-wrap"><p data-h tabindex="-1">{{icon:check-circle}} <strong>Code FIRSTFREE</strong> applied at checkout.</p>${X('sli2', 'Close offer bar')}</div>
  </div>
  ${page('sli2', 'Greenpantry', 'Organic groceries from 40 Kent farms')}
  ${sim('sli2', [['data-show="bar"', 'Simulate: 2nd page view']])}
  <p class="sli2-live cl-sr" role="status" aria-live="polite"></p>
</div>`,
        css: base('sli2') + `
.sli2-sim{top:auto;bottom:12px}
.sli2-bar{background:var(--ink);color:var(--paper)}
.sli2-in-wrap{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;min-height:52px;padding:4px 8px 4px 16px}
.sli2-in-wrap p{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:0;font-size:14px}
.sli2-in-wrap p .cl-icon{font-size:20px;color:inherit}
.sli2-in-wrap p:focus{outline:none}
.sli2-in-wrap span{opacity:.8}
.sli2-form{display:flex;flex-wrap:wrap;gap:6px;margin-left:auto}
.sli2-form input{width:200px;min-height:40px;padding:0 10px;border:0;border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font-size:16px}
.sli2-form button{min-height:44px;padding:0 16px}
.sli2-err{flex-basis:100%;color:var(--paper)!important;font-size:13px!important}
.sli2-x{background:transparent;color:var(--paper);box-shadow:none}
.sli2-x:hover{background:oklch(100% 0 0 / .15)}
.sli2-in-wrap>.sli2-x{margin-left:auto}
.sli2-form+.sli2-x{margin-left:0}
@media (max-width:620px){.sli2-form{margin-left:0;width:100%}.sli2-form input{flex:1}}`,
        js: uiJs('sli2', { start: 'bar' })
      },
      {
        id: 'slide-in-mobile-bar',
        name: 'Mobile bottom bar above the sticky CTA',
        note: 'PO-011 + MO-015 at 390 px: the only arrival format Google accepts on mobile organic traffic, 56 px, stacked above (not over) the sticky Add-to-bag bar; tapping expands a ≤ 30% sheet.',
        tags: ['mobile', 'e-commerce', 'SEO-safe'],
        height: 640,
        html: `
<div class="sli3">
  <div class="sli3-phone">
    ${page('sli3', 'Ferment', 'Live kombucha, 6-pack')}
    <p class="sli3-live cl-sr" role="status" aria-live="polite"></p>
    <div class="sli3-stack">
      <div class="sli3-bar" data-ui="bar" role="region" aria-labelledby="sli3-t" data-after-close="none">
        <button type="button" class="sli3-open" data-show="sheet" id="sli3-t">{{icon:percent}} 10% off your first box {{icon:caret-up}}</button>${X('sli3', 'Dismiss offer')}
      </div>
      <div class="sli3-sheet" data-ui="sheet" role="dialog" aria-labelledby="sli3-st" data-say="Discount sheet opened.">
        <div data-panel="ask">
          <div class="sli3-sh"><h3 id="sli3-st" data-h tabindex="-1">10% off your first box</h3>${X('sli3')}</div>
          <form novalidate data-done="ok">${email('sli3', 'sli3-e', 'Send', 'data-first enterkeyhint="send"')}</form>
        </div>
        <div data-panel="ok"><div class="sli3-sh"><h3 data-h tabindex="-1">{{icon:check-circle}} Code BUBBLE10 applied</h3>${X('sli3')}</div></div>
      </div>
      <div class="sli3-sticky"><span class="sli3-prod">{{icon:package}}<span><b>£18</b> · 6 × 330 ml</span></span><a class="cl-btn" href="#">{{icon:shopping-bag:regular}} Add to bag</a></div>
    </div>
    ${sim('sli3', [['data-show="bar"', 'Show bar again']])}
  </div>
</div>`,
        css: base('sli3') + `
.sli3{display:flex;justify-content:center;min-height:620px;padding:10px 0;background:var(--surface-2)}
.sli3-phone{position:relative;width:min(100%,390px);height:600px;overflow:hidden;border-radius:calc(var(--radius-l) + 12px);border:1px solid var(--line);background:var(--paper)}
.sli3-page{height:100%}
.sli3-sim{top:64px}
.sli3-stack{position:absolute;left:0;right:0;bottom:0}
.sli3-bar{display:flex;align-items:center;gap:4px;min-height:56px;padding:0 6px 0 4px;background:var(--accent-soft);border-top:1px solid var(--line)}
.sli3-open{display:flex;align-items:center;gap:8px;flex:1;min-height:48px;padding:0 12px;border:0;background:none;color:var(--ink);font-weight:600;font-size:15px;text-align:left;cursor:pointer}
.sli3-open .cl-icon{font-size:20px;color:var(--em)}
.sli3-open .cl-icon:last-child{margin-left:auto;font-size:16px;color:var(--ink-2)}
.sli3-x{background:transparent;box-shadow:none}
.sli3-sheet{max-height:180px;padding:12px 16px 14px;border-radius:var(--radius-l) var(--radius-l) 0 0;background:var(--surface);box-shadow:var(--shadow-2);transform:translateY(20px);transition:transform .25s var(--ease-out)}
.sli3-sheet.sli3-shown{transform:none}
.sli3-sh{display:flex;justify-content:space-between;align-items:center}
.sli3-sh h3{margin:0;font:var(--display-weight) 19px/1.2 var(--font-display)}
.sli3-sh h3 .cl-icon{color:var(--positive)}
.sli3-sh h3:focus{outline:none}
.sli3-lab{display:block;margin:4px 0;font-size:13px}
.sli3-row{display:flex;gap:6px}
.sli3-in{flex:1;min-width:0;min-height:48px;padding:0 12px;border:1px solid var(--ink-3);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px}
.sli3-cta{min-height:48px;padding:0 16px}
.sli3-sticky{display:flex;justify-content:space-between;align-items:center;gap:10px;height:64px;padding:0 12px 0 16px;background:var(--surface);border-top:1px solid var(--line)}
.sli3-sticky a{min-height:48px;padding:0 20px;text-decoration:none}
.sli3-prod{display:flex;align-items:center;gap:10px;font-size:14px}
.sli3-prod .cl-icon{font-size:22px}
@media (max-width:420px){.sli3{padding:0;background:var(--paper)}.sli3-phone{border-radius:0;border:0}}`,
        js: uiJs('sli3', { start: 'bar' }, `
root.querySelectorAll('.sli3-sheet [data-hide]').forEach((b) => b.addEventListener('click', () => setTimeout(() => show('bar', null, true))));`)
      },
      {
        id: 'slide-in-welcome-mat',
        name: 'Welcome mat on the 2nd page view',
        note: 'Full-screen takeover (OptiMonk full-screen 14.40%) allowed only on click, exit or 2nd page view, never on mobile organic arrival. The page peeks below with a "scroll to continue" exit.',
        tags: ['e-commerce', 'full-screen', 'DTC'],
        height: 560,
        html: `
<div class="sli4">${page('sli4', 'Northbound', 'Merino base layers for cold mornings', { logo: 4 })}
  ${sim('sli4', [['data-show="mat"', 'Simulate: 2nd page view']])}
  <p class="sli4-live cl-sr" role="status" aria-live="polite"></p>
  <section class="sli4-mat cl-glow" data-ui="mat" role="dialog" aria-modal="true" aria-labelledby="sli4-t" data-say="Welcome offer covering the page.">
    ${X('sli4')}
    <div class="cl-photo sli4-bg" aria-hidden="true">{{photo:s-yoga}}</div>
    <div data-panel="ask" class="sli4-c">
      <p class="sli4-k">New here?</p>
      <h3 id="sli4-t" data-h tabindex="-1"><span class="cl-mark">£15 off</span> your first merino layer</h3>
      <p class="sli4-d">On orders over £60. {{icon:arrow-counter-clockwise}} Free returns for 100 days, even if you've worn it.</p>
      <form novalidate data-done="ok">${email('sli4', 'sli4-e', 'Send my £15 code', 'data-first')}</form>
      <button type="button" class="sli4-down" data-hide>No thanks, show me the shop {{icon:arrow-down}}</button>
    </div>
    <div data-panel="ok" class="sli4-c"><h3 data-h tabindex="-1">{{icon:check-circle}} £15 off applied</h3><button type="button" class="cl-btn sli4-cta sli4-big" data-hide>Start shopping {{icon:arrow-right:regular}}</button></div>
  </section>
</div>`,
        css: base('sli4') + `
.sli4-mat{position:absolute;inset:0 0 56px 0;display:grid;place-items:center;padding:24px;overflow:hidden;background-color:oklch(17% 0.015 258);color:#fff;text-align:center;transform:translateY(-100%);transition:transform .35s var(--ease-out);box-shadow:var(--shadow-2)}
.sli4-bg{position:absolute;inset:0;aspect-ratio:auto;border-radius:0;opacity:.32}
.sli4-c{position:relative;z-index:1}
.sli4-mat .cl-mark{--em:oklch(100% 0 0)}
[data-theme="dark"] .sli4-mat .cl-mark{color:var(--accent)}
[data-theme="elegant"] .sli4-mat .cl-mark{color:oklch(82% 0.07 70)}
.sli4-d .cl-icon,.sli4-down .cl-icon,.sli4-mat h3 .cl-icon{color:inherit}
.sli4-mat.sli4-shown{transform:none}
.sli4-mat>.sli4-x{position:absolute;top:14px;right:14px;z-index:2;background:oklch(100% 0 0 / .15);color:#fff;box-shadow:none}
.sli4-c{max-width:480px}
.sli4-k{margin:0;font:600 12px/1 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;opacity:.8}
.sli4-mat h3{margin:10px 0 8px;font:var(--display-weight) clamp(30px,5vw,46px)/1.02 var(--font-display);letter-spacing:-.03em}
.sli4-mat h3:focus{outline:none}
.sli4-d{margin:0 0 20px;opacity:.85}
.sli4-lab{display:block;margin-bottom:6px;font-size:14px;text-align:left}
.sli4-row{display:flex;gap:8px}
.sli4-in{flex:1;min-width:0;min-height:52px;padding:0 14px;border:1px solid oklch(100% 0 0 / .2);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px}
.sli4-cta{min-height:52px;padding:0 18px}
.sli4-big{min-width:220px}
.sli4-err{color:#fff!important;text-align:left}
.sli4-down{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:14px;padding:0 10px;border:0;background:none;color:#fff;text-decoration:underline;text-underline-offset:3px;cursor:pointer;font-size:14px}
.sli4-mat button:focus-visible,.sli4-mat input:focus-visible{outline-color:#fff}
@media (max-width:520px){.sli4-row{flex-direction:column}}`,
        js: uiJs('sli4', { start: 'mat' })
      },
      {
        id: 'slide-in-teaser-tab',
        name: 'Teaser tab after close',
        note: 'PO-007: once the slide-in is closed it collapses into a 44 px vertical tab on the edge ("−10%"), so the offer is still there on request and nothing reappears uninvited.',
        tags: ['e-commerce', 'persistent', 'reopen'],
        height: 500,
        html: `
<div class="sli5">${page('sli5', 'Paperlane', 'Notebooks, refills and fountain pens')}
  <p class="sli5-live cl-sr" role="status" aria-live="polite"></p>
  <aside class="sli5-card" data-ui="card" role="dialog" aria-labelledby="sli5-t" data-after-close="tab" data-say="Offer opened.">
    <div data-panel="ask">
      <div class="sli5-top"><span class="cl-icon-tile is-solid">{{icon:tag}}</span><h3 id="sli5-t" data-h tabindex="-1">10% off your first order</h3>${X('sli5', 'Close, keep the tab')}</div>
      <form novalidate data-done="ok">${email('sli5', 'sli5-e', 'Get 10%')}</form>
    </div>
    <div data-panel="ok"><div class="sli5-top"><span class="cl-icon-tile">{{icon:check-circle}}</span><h3 data-h tabindex="-1">Code INK10 applied</h3>${X('sli5')}</div></div>
  </aside>
  <button type="button" class="sli5-tab" data-ui="tab" data-show="card" data-say="Offer tab on the right edge.">{{icon:tag}}−10%</button>
</div>`,
        css: base('sli5') + `
.sli5-card{position:absolute;right:16px;bottom:16px;width:min(340px,calc(100% - 32px));padding:14px 16px 16px;border-radius:var(--radius-m);background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow-2);opacity:0;transform:translateX(30px);transition:opacity .25s,transform .25s var(--ease-out)}
.sli5-card.sli5-shown{opacity:1;transform:none}
.sli5-top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-right:-6px}
.sli5-top h3{flex:1;margin:0;font:var(--display-weight) 19px/1.2 var(--font-display)}
.sli5-top .cl-icon-tile{font-size:14px}
.sli5-top h3:focus{outline:none}
.sli5-lab{display:block;margin:6px 0 4px;font-size:13px}
.sli5-row{display:flex;gap:6px}
.sli5-in{flex:1;min-width:0;min-height:46px;padding:0 12px;border:1px solid var(--ink-3);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font-size:16px}
.sli5-cta{min-height:46px;padding:0 14px}
.sli5-tab{position:absolute;right:0;top:50%;display:flex;align-items:center;gap:8px;width:44px;min-height:110px;padding:12px 0;border:0;border-radius:var(--radius-m) 0 0 var(--radius-m);background:var(--accent);color:var(--accent-ink);font:var(--display-weight) 15px/1 var(--font-display);writing-mode:vertical-rl;transform:translate(100%,-50%) rotate(180deg);transition:transform .25s var(--ease-out);cursor:pointer;box-shadow:var(--shadow-1)}
.sli5-tab.sli5-shown{transform:translate(0,-50%) rotate(180deg)}
.sli5-tab .cl-icon{font-size:18px;color:inherit;transform:rotate(90deg)}`,
        js: uiJs('sli5', { start: 'card' })
      },
      {
        id: 'slide-in-exit-cart',
        name: 'Exit-intent cart overlay',
        note: 'PO-005 + PO-006: fires when the cursor leaves through the top of the frame (or the demo button), once per session, only with items in the cart. Items, total, auto-applied free shipping, "Complete my order".',
        tags: ['e-commerce', 'cart', 'exit intent'],
        height: 580,
        html: `
<div class="sli6">
  <div class="sli6-page">
    <header class="sli6-nav"><span class="cl-logo" data-style="5">Hearth &amp; Co</span><span class="sli6-bag">{{icon:shopping-bag}} Bag (3)</span></header>
    <div class="sli6-body"><h2 class="sli6-ph">Your bag</h2><p class="sli6-ln"></p><p class="sli6-ln sli6-short"></p><p class="sli6-ln"></p></div>
  </div>
  ${sim('sli6', [['data-show="exit"', 'Simulate exit intent']])}
  <p class="sli6-live cl-sr" role="status" aria-live="polite"></p>
  <div class="sli6-ov" data-ui="exit" role="dialog" aria-modal="true" aria-labelledby="sli6-t" data-say="Your bag is saved. Free shipping applied.">
    <div class="sli6-dlg">
      <div class="sli6-head"><h3 id="sli6-t" data-h tabindex="-1">Your bag is saved, and shipping's on us</h3>${X('sli6')}</div>
      <ul class="sli6-items">
        <li><span class="cl-product">{{photo:p-coffee|Oat stoneware mug of coffee}}</span><b>Stoneware mug, oat</b><span class="cl-tnum">£18</span></li>
        <li><span class="cl-photo">{{photo:s-kitchen-after|Linen tea towels in a bright kitchen}}</span><b>Linen tea towel ×2</b><span class="cl-tnum">£24</span></li>
        <li><span class="cl-photo">{{photo:s-bakery|Bread served on an olive wood board}}</span><b>Olive wood board</b><span class="cl-tnum">£42</span></li>
      </ul>
      <dl class="sli6-tot"><dt>{{icon:truck}} Shipping</dt><dd><s>£5.95</s> <b>Free</b></dd><dt>Total</dt><dd class="cl-tnum"><b>£84.00</b></dd></dl>
      <p class="sli6-note">{{icon:clock}} Free shipping is already applied for the next 24 hours, nothing to copy.</p>
      <a class="cl-btn sli6-cta" href="#" data-first>{{icon:lock-simple:regular}} Complete my order · £84.00</a>
      <button type="button" class="sli6-no" data-hide>Keep browsing</button>
    </div>
  </div>
</div>`,
        css: base('sli6') + `
.sli6-nav{display:flex;align-items:center;justify-content:space-between;height:56px;padding:0 20px;border-bottom:1px solid var(--line);background:var(--surface)}
.sli6-bag{display:flex;align-items:center;gap:6px;font-weight:600;font-size:14px}
.sli6-ov{position:absolute;inset:0;display:grid;place-items:center;padding:14px;background:oklch(0% 0 0 / .5);opacity:0;transition:opacity .2s}
.sli6-ov.sli6-shown{opacity:1}
.sli6-dlg{width:min(100%,520px);max-height:100%;overflow:auto;padding:18px 22px 16px;border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-2)}
.sli6-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
.sli6-head h3{margin:6px 0 0;font:var(--display-weight) 23px/1.15 var(--font-display)}
.sli6-head h3:focus{outline:none}
.sli6-items{margin:14px 0 0;padding:0;list-style:none;display:grid;gap:8px}
.sli6-items li{display:grid;grid-template-columns:52px 1fr auto;gap:12px;align-items:center;font-size:15px}
.sli6-items .cl-product,.sli6-items .cl-photo{width:52px;aspect-ratio:1;border-radius:var(--radius-s)}
.sli6-tot{display:grid;grid-template-columns:1fr auto;gap:4px 12px;margin:14px 0 0;padding-top:12px;border-top:1px solid var(--line);font-size:15px}
.sli6-tot dd{margin:0;text-align:right}
.sli6-tot dt{display:flex;align-items:center;gap:6px}
.sli6-tot s{color:var(--ink-2)}
.sli6-tot dd b{color:var(--positive-ink)}
.sli6-tot dd.cl-tnum b{color:var(--ink);font-size:18px}
.sli6-note{display:flex;gap:6px;margin:8px 0 12px;font-size:13px;color:var(--ink-2)}
.sli6-note .cl-icon{font-size:16px}
.sli6-cta{display:flex;width:100%;min-height:54px;text-decoration:none}
.sli6-no{display:block;min-height:44px;margin:4px auto 0;border:0;background:none;color:var(--ink-2);text-decoration:underline;cursor:pointer;font-size:14px}`,
        js: uiJs('sli6', null, `
// Real desktop exit intent: cursor leaves through the top edge, armed after 5 s, once per session.
const armedAt = Date.now() + 5000;
root.addEventListener('mouseleave', (e) => {
  if (e.clientY <= 0 && Date.now() > armedAt && !shown.exit) show('exit', null);
});
const trap = root.querySelector('.sli6-dlg');
trap.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const t = [...trap.querySelectorAll('a[href],button')];
  if (e.shiftKey && document.activeElement === t[0]) { e.preventDefault(); t[t.length - 1].focus(); }
  else if (!e.shiftKey && document.activeElement === t[t.length - 1]) { e.preventDefault(); t[0].focus(); }
});`)
      },
      {
        id: 'slide-in-inactivity-help',
        name: 'Inactivity help on checkout',
        note: 'PO-016: after 45 s with no input on the payment step a non-modal help card slides in with the 3 questions that stall people and a human contact. It never blocks the card fields.',
        tags: ['checkout', 'support', 'non-modal'],
        height: 540,
        html: `
<div class="sli7">
  <div class="sli7-page">
    <header class="sli7-nav"><span class="cl-logo" data-style="3">Voltbike</span><span>{{icon:lock-simple}} Secure checkout · Step 2 of 3</span></header>
    <div class="sli7-body">
      <h2 class="sli7-ph">Payment</h2>
      <label class="sli7-fl" for="sli7-card">Card number</label><span class="sli7-fw">{{icon:credit-card}}<input class="sli7-fi" id="sli7-card" inputmode="numeric" autocomplete="cc-number"></span>
      <div class="sli7-two"><div><label class="sli7-fl" for="sli7-exp">Expiry</label><input class="sli7-fi" id="sli7-exp" inputmode="numeric" autocomplete="cc-exp"></div><div><label class="sli7-fl" for="sli7-cvc">CVC</label><input class="sli7-fi" id="sli7-cvc" inputmode="numeric" autocomplete="cc-csc"></div></div>
      <p class="sli7-idle" aria-live="off">{{icon:timer}} <span class="cl-tnum">45</span> s idle until help</p>
    </div>
  </div>
  ${sim('sli7', [['data-show="help"', 'Simulate 45 s idle']])}
  <p class="sli7-live cl-sr" role="status" aria-live="polite"></p>
  <aside class="sli7-help" data-ui="help" role="dialog" aria-labelledby="sli7-t" data-say="Help panel opened at the bottom right. Your card details are untouched.">
    <div class="sli7-top"><span class="sli7-av cl-avatar">{{photo:f-man-6|Marcus, Voltbike rider support}}</span><h3 id="sli7-t" data-h tabindex="-1">Questions before you pay?</h3>${X('sli7')}</div>
    <details><summary>{{icon:truck}}When will my bike arrive?{{icon:caret-down}}</summary><p>Ships in 2 working days, delivered assembled by DPD on a 1-hour slot.</p></details>
    <details><summary>{{icon:credit-card}}Can I pay in instalments?{{icon:caret-down}}</summary><p>Yes, 3 interest-free payments with Klarna at the next step.</p></details>
    <details><summary>{{icon:arrow-counter-clockwise}}What if it doesn't fit?{{icon:caret-down}}</summary><p>30-day free returns, we collect it from your door.</p></details>
    <a class="cl-btn is-ghost sli7-call" href="tel:+442079460811">{{icon:phone-call:regular}} Call a rider: 020 7946 0811 · 8–20</a>
  </aside>
</div>`,
        css: base('sli7') + `
.sli7-nav{display:flex;align-items:center;justify-content:space-between;gap:12px;height:56px;padding:0 20px;border-bottom:1px solid var(--line);background:var(--surface);font-size:13px;color:var(--ink-2)}
.sli7-nav>span:last-child{display:flex;align-items:center;gap:6px}
.sli7-fw{position:relative;display:block}
.sli7-fw>.cl-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none;color:var(--ink-3)}
.sli7-fw>input{padding-left:40px!important}
.sli7-body{max-width:420px}
.sli7-fl{display:block;margin:10px 0 6px;font-size:14px}
.sli7-fi{width:100%;min-height:48px;padding:0 12px;border:1px solid var(--ink-3);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font-size:16px}
.sli7-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.sli7-idle{display:flex;align-items:center;gap:6px;margin:14px 0 0;font:500 12px/1 var(--font-mono);color:var(--ink-3)}
.sli7-idle .cl-icon{font-size:16px;color:inherit}
.sli7-help{position:absolute;right:16px;bottom:16px;width:min(360px,calc(100% - 32px));padding:14px 16px 16px;border-radius:var(--radius-m);background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow-2);transform:translateY(calc(100% + 24px));transition:transform .3s var(--ease-out)}
.sli7-help.sli7-shown{transform:none}
.sli7-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-right:-6px}
.sli7-av{--size:36px}
.sli7-top h3{flex:1;margin:0;font:var(--display-weight) 18px/1.2 var(--font-display)}
.sli7-top h3:focus{outline:none}
.sli7-help details{border-bottom:1px solid var(--line)}
.sli7-help summary{display:flex;align-items:center;gap:10px;min-height:44px;font-size:15px;font-weight:600;cursor:pointer;list-style:none}
.sli7-help summary::-webkit-details-marker{display:none}
.sli7-help summary .cl-icon{font-size:18px}
.sli7-help summary .cl-icon:last-child{margin-left:auto;font-size:15px;color:var(--ink-3);transition:transform .2s var(--ease-out)}
.sli7-help details[open] summary .cl-icon:last-child{transform:rotate(180deg)}
.sli7-help summary:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.sli7-help details p{margin:0 0 10px 28px;font-size:14px;color:var(--ink-2)}
.sli7-call{display:flex;width:100%;min-height:46px;margin-top:12px;padding:0 14px;font-size:14px;text-decoration:none}`,
        js: uiJs('sli7', null, `
// Real idle trigger: 45 s with no input, click or key inside the frame. Shown once.
const out = root.querySelector('.sli7-idle span');
let left = 45;
const reset = () => { left = 45; out.textContent = left; };
['input', 'pointerdown', 'keydown'].forEach((ev) => root.querySelector('.sli7-page').addEventListener(ev, reset));
const iv = setInterval(() => {
  if (shown.help) { clearInterval(iv); out.parentNode.textContent = 'Help shown once this session'; return; }
  left -= 1; out.textContent = left;
  if (left <= 0) { clearInterval(iv); show('help', null, true); }
}, 1000);`)
      },
      {
        id: 'slide-in-pricing-scroll',
        name: 'Pricing page: scroll-armed comparison slide-in',
        note: 'B2B pricing page: armed at 50% scroll after 10 s, slides in top-right (higher than bottom corners) with a content offer, not a discount: the plan comparison PDF for the buying committee.',
        tags: ['SaaS', 'B2B', 'pricing'],
        height: 520,
        html: `
<div class="sli8">
  <div class="sli8-page">
    <header class="sli8-nav"><span class="cl-logo" data-style="8">rotaplan</span><i></i><i></i></header>
    <div class="sli8-scroll" tabindex="0" aria-label="Pricing page, scroll to 50% to arm the slide-in">
      <h2 class="sli8-ph">Pricing</h2>
      <div class="sli8-plans"><span></span><span class="cl-feature"></span><span></span></div>
      <p class="sli8-ln"></p><p class="sli8-ln sli8-short"></p><p class="sli8-ln"></p><p class="sli8-ln"></p><p class="sli8-ln sli8-short"></p><p class="sli8-ln"></p><p class="sli8-ln"></p><p class="sli8-ln sli8-short"></p><p class="sli8-ln"></p><p class="sli8-ln"></p><p class="sli8-ln"></p><p class="sli8-ln sli8-short"></p>
      <p class="sli8-meter" aria-live="off">Scrolled <span class="cl-tnum">0</span>%</p>
    </div>
  </div>
  ${sim('sli8', [['data-show="card"', 'Simulate 50% scroll']])}
  <p class="sli8-live cl-sr" role="status" aria-live="polite"></p>
  <aside class="sli8-card" data-ui="card" role="dialog" aria-labelledby="sli8-t" data-say="Plan comparison offer opened at the top right.">
    <div data-panel="ask">
      <div class="sli8-top"><p class="sli8-k">{{icon:briefcase}} For your finance team</p>${X('sli8')}</div>
      <h3 id="sli8-t" data-h tabindex="-1">Plan comparison + security pack, as one PDF</h3>
      <ul class="sli8-d"><li>{{icon:file-text}}Feature table</li><li>{{icon:shield-check}}SOC 2 summary</li><li>{{icon:receipt}}A sample invoice, ready to forward</li></ul>
      <form novalidate data-done="ok">${email('sli8', 'sli8-e', 'Email it')}</form>
    </div>
    <div data-panel="ok"><div class="sli8-top"><p class="sli8-k">{{icon:check-circle}} Sent</p>${X('sli8')}</div><h3 data-h tabindex="-1">PDF on its way, forward it as is</h3></div>
  </aside>
</div>`,
        css: base('sli8') + `
.sli8-sim{top:auto;bottom:12px;left:12px;right:auto;justify-content:flex-start}
.sli8-page{display:flex;flex-direction:column;height:100%}
.sli8-nav{display:flex;align-items:center;gap:20px;height:56px;padding:0 20px;border-bottom:1px solid var(--line);background:var(--surface)}
.sli8-nav i{width:56px;height:8px;border-radius:4px;background:var(--surface-2)}
.sli8-nav i:first-of-type{margin-left:auto}
.sli8-scroll{flex:1;overflow:auto;padding:24px 20px 80px}
.sli8-scroll:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
.sli8-plans{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:20px}
.sli8-plans span{height:140px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.sli8-plans .cl-feature{border-color:var(--hairline)}
.sli8-meter{position:sticky;bottom:0;margin:0;font:500 12px/1 var(--font-mono);color:var(--ink-3)}
.sli8-card{position:absolute;top:68px;right:16px;width:min(360px,calc(100% - 32px));padding:14px 16px 16px;border-radius:var(--radius-m);background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow-2);opacity:0;transform:translateY(-12px);transition:opacity .25s,transform .25s var(--ease-out)}
.sli8-card.sli8-shown{opacity:1;transform:none}
.sli8-top{display:flex;justify-content:space-between;align-items:center;margin:-4px -6px 0 0}
.sli8-k{display:flex;align-items:center;gap:6px;margin:0;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-2)}
.sli8-k .cl-icon{font-size:16px}
.sli8-card h3{margin:2px 0 6px;font:var(--display-weight) 18px/1.25 var(--font-display)}
.sli8-card h3:focus{outline:none}
.sli8-d{display:grid;gap:4px;margin:0 0 10px;padding:0;list-style:none;font-size:14px;color:var(--ink-2)}
.sli8-d li{display:flex;align-items:center;gap:8px}
.sli8-d .cl-icon{font-size:17px}
.sli8-lab{display:block;margin-bottom:4px;font-size:13px}
.sli8-row{display:flex;gap:6px}
.sli8-in{flex:1;min-width:0;min-height:46px;padding:0 12px;border:1px solid var(--ink-3);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font-size:16px}
.sli8-cta{min-height:46px;padding:0 14px}`,
        js: uiJs('sli8', null, `
// Scroll trigger at 50%, armed only after 10 s on the page (PO-004).
const sc = root.querySelector('.sli8-scroll');
const out = root.querySelector('.sli8-meter span');
const armed = Date.now() + 10000;
sc.addEventListener('scroll', () => {
  const pct = Math.round(sc.scrollTop / Math.max(1, sc.scrollHeight - sc.clientHeight) * 100);
  out.textContent = pct + (Date.now() < armed ? ' (arming…)' : '');
  if (pct >= 50 && Date.now() >= armed && !shown.card) show('card', null, true);
}, { passive: true });`)
      },
      {
        id: 'slide-in-save-cart-email',
        name: 'Save my cart by email (mobile sheet)',
        note: 'PO-006 variant for unidentified mobile visitors: after a tap on "Save for later" a ≤ 30% bottom sheet offers to email the cart. No discount needed, no exit trick.',
        tags: ['mobile', 'e-commerce', 'cart recovery'],
        height: 640,
        html: `
<div class="sli9">
  <div class="sli9-phone">
    <div class="sli9-page">
      <header class="sli9-nav"><span class="cl-logo" data-style="2">Bramble</span><span>{{icon:shopping-bag}} Bag (2)</span></header>
      <div class="sli9-body">
        <h2 class="sli9-ph">Your bag · £126</h2>
        <div class="sli9-item"><span class="cl-photo">{{photo:s-living|Heather wool throw on a living-room sofa}}</span><p><b>Wool throw, heather</b><br><span class="cl-tnum">£89</span></p></div>
        <div class="sli9-item"><span class="cl-photo">{{photo:s-hotel|Beeswax candles on a bedside table}}</span><p><b>Beeswax candle set</b><br><span class="cl-tnum">£37</span></p></div>
        <button type="button" class="cl-btn is-ghost sli9-save" data-show="sheet">{{icon:bookmark-simple:regular}} Save my bag for later</button>
        <a class="cl-btn sli9-pay" href="#">{{icon:lock-simple:regular}} Checkout · £126</a>
      </div>
    </div>
    <p class="sli9-live cl-sr" role="status" aria-live="polite"></p>
    <div class="sli9-sheet" data-ui="sheet" role="dialog" aria-labelledby="sli9-t" data-say="Save your bag by email.">
      <div data-panel="ask">
        <div class="sli9-top"><h3 id="sli9-t" data-h tabindex="-1">We'll email you this bag</h3>${X('sli9')}</div>
        <form novalidate data-done="ok">${email('sli9', 'sli9-e', 'Save', 'data-first enterkeyhint="send"')}</form>
        <p class="sli9-micro">{{icon:envelope-simple}} One email with a link back to these 2 items. That's it.</p>
      </div>
      <div data-panel="ok"><div class="sli9-top"><h3 data-h tabindex="-1">{{icon:check-circle}} Saved. Check your inbox</h3>${X('sli9')}</div></div>
    </div>
  </div>
</div>`,
        css: base('sli9') + `
.sli9{display:flex;justify-content:center;min-height:620px;padding:10px 0;background:var(--surface-2)}
.sli9-phone{position:relative;width:min(100%,390px);height:600px;overflow:hidden;border-radius:calc(var(--radius-l) + 12px);border:1px solid var(--line);background:var(--paper)}
.sli9-nav{display:flex;justify-content:space-between;align-items:center;height:56px;padding:0 16px;border-bottom:1px solid var(--line);background:var(--surface);font-size:14px;font-weight:600}
.sli9-nav>span:last-child{display:flex;align-items:center;gap:6px}
.sli9-body{padding:18px 16px}
.sli9-item{display:grid;grid-template-columns:72px 1fr;gap:12px;align-items:center;margin-bottom:12px;font-size:15px}
.sli9-item p{margin:0}
.sli9-item .cl-photo{aspect-ratio:1;border-radius:var(--radius-s)}
.sli9-save{width:100%;min-height:48px;margin-top:6px;cursor:pointer}
.sli9-pay{display:flex;width:100%;min-height:54px;margin-top:10px;text-decoration:none}
.sli9-sheet{position:absolute;left:0;right:0;bottom:0;max-height:30%;padding:12px 16px 16px;border-radius:var(--radius-l) var(--radius-l) 0 0;background:var(--surface);box-shadow:0 -8px 30px oklch(0% 0 0 / .18);transform:translateY(100%);transition:transform .28s var(--ease-out)}
.sli9-sheet.sli9-shown{transform:none}
.sli9-top{display:flex;justify-content:space-between;align-items:center}
.sli9-top h3{margin:0;font:var(--display-weight) 19px/1.2 var(--font-display)}
.sli9-top h3 .cl-icon{color:var(--positive)}
.sli9-top h3:focus{outline:none}
.sli9-lab{display:block;margin:4px 0;font-size:13px}
.sli9-row{display:flex;gap:6px}
.sli9-in{flex:1;min-width:0;min-height:48px;padding:0 12px;border:1px solid var(--ink-3);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px}
.sli9-cta{min-height:48px;padding:0 18px}
.sli9-micro{display:flex;gap:6px;margin:6px 0 0;font-size:13px;color:var(--ink-2)}
.sli9-micro .cl-icon{font-size:16px}
@media (max-width:420px){.sli9{padding:0;background:var(--paper)}.sli9-phone{border-radius:0;border:0}}`,
        js: uiJs('sli9')
      },
      {
        id: 'slide-in-dp-back-button',
        name: 'Mobile "exit" overlay on the Back button',
        note: 'Catalogued in MO-011 as the DP technique: on mobile the page hijacks Back (or a quick scroll-up) to throw a full-screen offer at someone who chose to leave.',
        tags: ['dark pattern', 'mobile'],
        height: 640,
        dp: 'Back-button hijack / scroll-up "exit" overlay on mobile (MO-011 DP technique): the visitor asked to leave and gets a full-screen interstitial instead. It is nagging and obstruction (DP-029), covers content as Google\'s mobile interstitial rule penalises, and conflicts with the EU DSA art. 25 ban on interfaces that impair free decisions. Let Back go back.',
        html: `
<div class="sli10">
  <div class="sli10-phone">
    ${page('sli10', 'Megadeal', 'Flash sale: wireless earbuds')}
    <div class="sli10-chrome"><button type="button" data-show="trap" aria-label="Browser Back (simulated)">{{icon:arrow-left}} Back</button><span>megadeal.example</span></div>
    <p class="sli10-live cl-sr" role="status" aria-live="polite"></p>
    <section class="sli10-trap" data-ui="trap" role="dialog" aria-modal="true" aria-labelledby="sli10-t" data-say="Full-screen offer shown instead of going back.">
      ${X('sli10')}
      <span class="sli10-img cl-product">{{photo:p-headphones|Wireless headphones from the flash sale}}</span>
      <h3 id="sli10-t" data-h tabindex="-1">WAIT! Don't leave yet!</h3>
      <p>Take 25% off before this deal disappears forever.</p>
      <button type="button" class="sli10-cta" data-hide>Give me 25% off</button>
      <p class="sli10-flag">{{icon:warning}} You pressed Back. The page should have gone back.</p>
    </section>
  </div>
</div>`,
        css: base('sli10') + `
.sli10{display:flex;justify-content:center;min-height:620px;padding:10px 0;background:var(--surface-2)}
.sli10-phone{position:relative;width:min(100%,390px);height:600px;overflow:hidden;border-radius:calc(var(--radius-l) + 12px);border:2px dashed var(--danger);background:var(--paper)}
.sli10-page{height:calc(100% - 56px)}
.sli10-chrome{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;height:56px;padding:0 10px;background:var(--surface-2);border-top:1px solid var(--line);font:500 13px/1 var(--font-mono);color:var(--ink-2)}
.sli10-chrome button{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);color:var(--ink);font-weight:600;cursor:pointer}
.sli10-chrome .cl-icon{color:inherit}
.sli10-trap{position:absolute;inset:0;display:grid;align-content:center;justify-items:center;gap:8px;padding:24px;background:oklch(42% 0.17 27);color:#fff;text-align:center;opacity:0;transition:opacity .2s}
.sli10-trap.sli10-shown{opacity:1}
.sli10-trap>.sli10-x{position:absolute;top:14px;right:14px;background:oklch(100% 0 0 / .2);color:#fff;box-shadow:none}
.sli10-img{width:96px;border-radius:50%;box-shadow:0 0 0 3px oklch(100% 0 0 / .35)}
.sli10-flag .cl-icon{color:inherit}
.sli10-trap h3{margin:0;font:var(--display-weight) 30px/1.05 var(--font-display)}
.sli10-trap h3:focus{outline:none}
.sli10-trap p{margin:0;max-width:30ch}
.sli10-cta{min-height:52px;margin-top:10px;padding:0 24px;border:0;border-radius:var(--radius-btn);background:#fff;color:oklch(30% 0.15 27);font-weight:700;cursor:pointer}
.sli10-flag{display:flex;align-items:center;gap:6px;margin-top:14px!important;padding:6px 10px;border-radius:var(--radius-s);background:oklch(0% 0 0 / .25);font-size:12px}
.sli10-trap button:focus-visible{outline-color:#fff}
@media (max-width:420px){.sli10{padding:0;background:var(--paper)}.sli10-phone{border-radius:0}}`,
        js: uiJs('sli10')
      }
    ]
  });
})();
