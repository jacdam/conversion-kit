(() => {
  // Fake page behind every popup so the placement reads. Trigger = the on-click CTA that reopens the popup.
  const page = (p, brand, h1, trigger) => `
  <div class="${p}-page">
    <header class="${p}-nav"><span class="cl-logo" data-style="1">${brand}</span><i></i><i></i><i></i></header>
    <div class="${p}-body">
      <h2 class="${p}-ph">${h1}</h2>
      <p class="${p}-ln"></p><p class="${p}-ln"></p><p class="${p}-ln ${p}-short"></p>
      <button type="button" class="cl-btn is-ghost ${p}-trigger" data-open>${trigger}</button>
      <p class="${p}-ln"></p><p class="${p}-ln ${p}-short"></p>
    </div>
  </div>`;
  const pageCss = (p) => `
.${p}{position:relative;height:100%;min-height:540px;overflow:hidden;background:var(--paper);color:var(--ink)}
.${p} [hidden]{display:none!important}
.${p}-nav{display:flex;align-items:center;gap:20px;height:56px;padding:0 20px;border-bottom:1px solid var(--line);background:var(--surface)}
.${p}-nav i{width:56px;height:8px;border-radius:var(--radius-pill);background:var(--line)}
.${p}-nav i:first-of-type{margin-left:auto}
.${p}-body{max-width:720px;padding:28px 20px}
.${p}-ph{margin:0 0 16px;font:var(--display-weight) 26px/1.15 var(--font-display);color:var(--ink-2)}
.${p}-ln{height:10px;margin:0 0 12px;border-radius:var(--radius-pill);background:var(--line)}
.${p}-short{width:60%}
.${p}-trigger{min-height:48px;margin:10px 0 22px;padding:0 20px;font-size:15px;cursor:pointer}
.${p}-trigger:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.${p}-ov{position:absolute;inset:0;display:grid;place-items:center;padding:16px;background:oklch(0% 0 0 / .5);opacity:0;transition:opacity .2s var(--ease-out)}
.${p}-ov.${p}-open{opacity:1}
.${p}-dlg{position:relative;width:min(100%,var(--w,520px));max-height:calc(100% - 24px);overflow:auto;border-radius:var(--radius-l);background:var(--surface);color:var(--ink);box-shadow:var(--shadow-2);transform:scale(.96);transition:transform .2s var(--ease-out)}
.${p}-open .${p}-dlg{transform:none}
.${p}-x{position:absolute;top:12px;right:12px;z-index:2;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:var(--surface-2);color:var(--ink);cursor:pointer;box-shadow:inset 0 0 0 1px var(--line)}
.${p}-x:hover{background:var(--line)}
.${p}-x>.cl-icon{font-size:18px;color:inherit}
.${p}-fw{position:relative;display:block;min-width:0}
.${p}-fw>.cl-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none;color:var(--ink-3)}
.${p}-fw>input{width:100%;padding-left:44px!important}
.${p}-ic{font-size:17px;margin-right:6px}
.${p}-x:focus-visible,.${p}-dlg button:focus-visible,.${p}-dlg a:focus-visible,.${p}-dlg input:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.${p}-no{display:block;min-height:44px;margin:6px auto 0;padding:0 8px;border:0;background:none;color:var(--ink-2);font-size:14px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.${p}-err{margin:6px 0 0;font-size:14px;color:var(--danger-ink)}
.${p}-err:empty{display:none}`;
  const X = (p) => `<button type="button" class="${p}-x" data-close aria-label="Close">{{icon:x}}</button>`;

  // Modal engine: opens on load without stealing focus (preview), focus trap, Escape closes, focus returns to the opener.
  // Panels: [data-panel] inside the dialog, [data-go="name"] switches panel, form[data-done="name"] validates email then switches.
  const modalJs = (p, opts, extra) => `
const root = document.querySelector('.${p}');
if (!root) return;
const ov = root.querySelector('.${p}-ov');
const dlg = root.querySelector('.${p}-dlg');
const passive = ${opts && opts.passive ? 'true' : 'false'};
let opener = null;
const tabbables = () => [...dlg.querySelectorAll('button,a[href],input,[tabindex]:not([tabindex="-1"])')].filter((el) => !el.disabled && el.getClientRects().length);
const panel = (name) => {
  dlg.querySelectorAll('[data-panel]').forEach((el) => { el.hidden = el.dataset.panel !== name; });
  const t = dlg.querySelector('[data-panel="' + name + '"] [data-h]');
  if (t && !ov.hidden && dlg.contains(document.activeElement)) t.focus();
  root.dispatchEvent(new CustomEvent('${p}-panel', { detail: name }));
};
const open = (from, quiet) => {
  opener = from || null;
  ov.hidden = false;
  const pg = root.querySelector(".${p}-page"); if (pg) pg.inert = true;
  requestAnimationFrame(() => ov.classList.add('${p}-open'));
  if (!quiet) { const f = dlg.querySelector('[data-first]') || tabbables()[0]; f && f.focus({ preventScroll: true }); }
  root.dispatchEvent(new CustomEvent('${p}-open'));
};
const close = () => {
  ov.classList.remove('${p}-open');
  ov.hidden = true;
  const pg = root.querySelector(".${p}-page"); if (pg) pg.inert = false;
  const first = dlg.querySelector('[data-panel]');
  if (first) panel(first.dataset.panel);
  (opener || root.querySelector('[data-open]')).focus({ preventScroll: true });
};
root.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => open(b)));
dlg.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', close));
dlg.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => panel(b.dataset.go)));
ov.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { e.preventDefault(); close(); return; }
  if (e.key !== 'Tab') return;
  const t = tabbables();
  if (!t.length) return;
  if (e.shiftKey && document.activeElement === t[0]) { e.preventDefault(); t[t.length - 1].focus(); }
  else if (!e.shiftKey && document.activeElement === t[t.length - 1]) { e.preventDefault(); t[0].focus(); }
});
if (passive) ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
const bad = (el) => {
  const v = el.value.trim();
  if (!v) return el.dataset.req || 'Add your email to get it.';
  if (el.type === 'email' && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v)) return 'Add the full email, like name@mail.com.';
  return '';
};
dlg.querySelectorAll('form').forEach((f) => {
  const inp = f.querySelector('input[required]');
  const err = inp && f.querySelector('#' + inp.id + '-err');
  if (inp) {
    inp.addEventListener('blur', () => { if (inp.value.trim()) { const m = bad(inp); err.textContent = m; inp.setAttribute('aria-invalid', String(!!m)); } });
    inp.addEventListener('input', () => { if (inp.getAttribute('aria-invalid') === 'true' && !bad(inp)) { err.textContent = ''; inp.setAttribute('aria-invalid', 'false'); } });
  }
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (inp) { const m = bad(inp); err.textContent = m; inp.setAttribute('aria-invalid', String(!!m)); if (m) { inp.focus(); return; } }
    if (f.dataset.done) panel(f.dataset.done);
  });
});
const firstPanel = dlg.querySelector('[data-panel]');
if (firstPanel) panel(firstPanel.dataset.panel);
open(null, true);
${extra || ''}`;

  const emailField = (p, id, label, btn, extraAttrs) => `
      <label class="${p}-lab" for="${id}">${label}</label>
      <span class="${p}-fw">{{icon:envelope-simple}}<input class="${p}-in" id="${id}" type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" aria-describedby="${id}-err" ${extraAttrs || ''}></span>
      <p class="${p}-err" id="${id}-err" aria-live="polite"></p>
      <button class="cl-btn ${p}-cta" type="submit">${btn} {{icon:arrow-right:regular}}</button>`;

  CL.element({
    id: 'popup',
    family: 'capture',
    name: 'Popup (modal)',
    summary: 'A centred modal that gives something named in return for one email: opened by a click, or passively after 11–15 s, with a ≥ 44 px close button and a plain text decline.',
    what: 'A popup interrupts, so it only earns its place when it offers something concrete and arrives at the right moment. The one the visitor asks for converts by far the most: on-click popups convert 54.42% against 4.72% for popups shown on arrival (Wisepops 2026). Passive ones work when the offer is in the headline in numbers, the first step is just an email or a yes/no, and closing is easy.',
    use: [
      '**On click** from an in-page CTA ("Get the checklist", "Download the PDF"): the default and the strongest trigger.',
      'Passive welcome offer in e-commerce with a real discount, after **11–15 s** or on the **2nd page view**.',
      'Two-step opt-in: a yes/no or interest question first, the email field on the second screen.'
    ],
    avoid: [
      'On arrival (0–4 s), or on mobile organic landings: Google can rank pages lower when an overlay covers content on arrival.',
      'During a checkout or a form in progress, or right after a cookie banner: one overlay per page view.',
      'With nothing to give ("Subscribe to stay updated"), or as the only list-growth tool via exit intent.'
    ],
    placement: 'Centred modal (the best-converting position: **6.84%** vs 2.65–2.88% bottom corners). Desktop **480–640 px** wide, max **85vh**. Mobile passive popups **20–30% of the screen**. Backdrop black at **40–60%**.',
    rules: [
      'Order: **offer headline → one detail line → field → CTA → text decline**. Headline **28–40 px** desktop, **22–28 px** mobile, max 8 words, benefit in numbers ("10% off your first order").',
      'Close button **≥ 44×44 px**, top right, at least **12 px** from the edge, contrast **≥ 3:1**. Escape closes; focus moves into the dialog and returns to the opener (`role="dialog"`, `aria-modal="true"`, focus trap).',
      'First step: **email only** (or one click of choice). Name, interests, phone go in a separate step.',
      'Field and CTA **48–52 px** tall; CTA names the result ("Send my 10% code"); CTA full width on mobile.',
      'Decline is neutral text, **13–14 px**, contrast ≥ 4.5:1, 44 px tap area: "No thanks". Never shame, never "Maybe later" (lost **−14.4%** leads in GoodUI #57).',
      'Timing for passive popups: **11–15 s** or 2nd page view; mobile **≥ 30 s** or a few pages. Never again for **≥ 1 day** after a close, never after signup.',
      'Countdown only when the deadline is real (tied to the code or a date); `mm:ss` at **20–24 px** tabular figures above the CTA.',
      'After submit, deliver **in the same popup**: show the code (applied automatically if possible) or the download link.',
      'Open within **100 ms** of the click; animate **180–220 ms** (scale from 0.96 + opacity); click on the backdrop closes only passive popups.'
    ],
    mistakes: [
      '16 px light-grey X, flush with the screen edge.',
      'Name + surname + email + phone on the first screen.',
      'Headline "Join our newsletter" with no offer.',
      'Confirmation that closes the popup without giving the code or the file.',
      'Popup that reappears on every page, or shows to people who already subscribed.'
    ],
    dp: 'Confirmshaming decline copy ("No, I don\'t like saving money") is catalogued as a dark pattern (DP-026, grade B); the EU DSA art. 25 and the UK CMA name it among manipulative interface designs. Gamified popups become deceptive when prizes or odds are misrepresented, codes expire faster than shown, or the countdown resets: misleading under EU UCPD and FTC Section 5.',
    principles: [
      { id: 'RC-004', name: 'Two-step popups (yes/no, click-to-open)', grade: 'C', note: 'Open the form only after a click or a yes/no, repeating the chosen benefit in a short second step.' },
      { id: 'RC-002', name: 'Popup timing: delay and page views', grade: 'C', note: 'Never at 0 s: after 6–15 s or on the second page view.' },
      { id: 'RC-005', name: 'Popup: incentive, countdown and audience segmentation', grade: 'C' },
      { id: 'RC-003', name: 'Spin-to-win and gamified popups', grade: 'C', note: 'Only B2C e-commerce with margins; every prize real.' },
      { id: 'IP-040', name: 'Two-step opt-in (click before the form)', grade: 'D', note: 'Weak evidence: always test against the inline form.' },
      { id: 'DP-026', name: 'Confirmshaming', grade: 'B', note: 'Keep decline buttons neutral ("No thanks").' }
    ],
    evidence: 'Wisepops 2026 (1 bn views): on-click **54.42%** vs on-landing **4.72%**; best delay **11–15 s: 6.45%**; discount **7.45%** vs 4.60%; countdown **12.84%** vs 4.73%; multi-step **5.17%** vs 4.62%. OptinMonster Wholesale Suite: two-step opt-in from **2.5%** to **40.19%**. GoodUI #57: "Maybe later" decline **−14.4%** leads.',
    designRules: ['PO-002', 'PO-003', 'PO-007', 'PO-008', 'PO-009', 'PO-010', 'PO-011', 'PO-012', 'PO-013', 'PO-014', 'PO-015', 'MO-011'],
    sources: [
      { label: 'Wisepops, Popup statistics 2026', url: 'https://wisepops.com/blog/popup-stats' },
      { label: 'OptinMonster, Wholesale Suite two-step opt-ins', url: 'https://optinmonster.com/how-wholesale-suite-gains-6500-leads-a-year-using-two-step-optins/' },
      { label: 'GoodUI #57, Maybe later', url: 'https://goodui.org/patterns/57/' }
    ],
    checklist: [
      '**Close button ≥ 44 px, Escape closes, focus trapped and returned; never on arrival or on mobile organic landings.**',
      'Headline is the offer in numbers; first step is email only or a yes/no; decline is neutral text.',
      'Not shown again for ≥ 1 day after close; offer delivered inside the popup after submit.'
    ],
    variants: [
      {
        id: 'popup-on-click-lead-magnet',
        name: 'On-click lead magnet, split layout',
        note: 'The highest-converting trigger: the visitor clicked "Get the template", the modal repeats the same title, shows the real cover (40%) and asks only for the email (PO-002, PO-008 split).',
        tags: ['B2B', 'lead magnet', 'on click'],
        height: 560,
        html: `
<div class="pop1">${page('pop1', 'Tallyfox', 'How we plan a quarter of content in one afternoon', 'Get the content calendar template')}
  <div class="pop1-ov" hidden>
    <div class="pop1-dlg" role="dialog" aria-modal="true" aria-labelledby="pop1-t" style="--w:640px">
      ${X('pop1')}
      <div class="pop1-split">
        <div class="pop1-cover" aria-hidden="true"><div class="pop1-doc cl-feature"><span class="pop1-doc-ic">{{icon:file-text}}</span><small>Google Sheets · 52 weeks</small><strong>Content calendar template</strong><i></i><i></i><i></i></div><span>{{icon:users-three}} Used by 9,300 marketers</span></div>
        <div class="pop1-main">
          <div data-panel="ask">
            <h2 id="pop1-t" data-h tabindex="-1">Get the <span class="cl-mark">content calendar</span> template</h2>
            <p class="pop1-d">The exact sheet we use: 52 weeks, channel tabs, a status column that colours itself.</p>
            <form novalidate data-done="ok">${emailField('pop1', 'pop1-e', 'Email', 'Send me the template', 'data-first')}</form>
            <p class="pop1-micro">{{icon:clock}} Link arrives in under a minute. One email a week after, unsubscribe anytime.</p>
          </div>
          <div data-panel="ok" hidden>
            <h2 data-h tabindex="-1">{{icon:check-circle}} It's in your inbox</h2>
            <p class="pop1-d">Or open it now, then File &gt; Make a copy.</p>
            <a class="cl-btn pop1-cta" href="#">Open the template {{icon:arrow-right:regular}}</a>
            <button type="button" class="pop1-no" data-close>Back to the article</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,
        css: pageCss('pop1') + `
.pop1-split{display:grid;grid-template-columns:40% 1fr}
.pop1-cover{display:flex;flex-direction:column;gap:14px;padding:28px 22px;background:var(--surface-2);border-right:1px solid var(--line)}
.pop1-doc{display:flex;flex-direction:column;gap:8px;padding:18px 16px 16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-2);transform:rotate(-2deg)}
.pop1-doc-ic{display:grid;place-items:center;width:44px;height:44px;border-radius:var(--radius-s);background:var(--accent);color:var(--accent-ink)}
.pop1-doc-ic .cl-icon{font-size:22px;color:inherit}
.pop1-doc small{font:500 11px/1.3 var(--font-mono);text-transform:uppercase;letter-spacing:.06em;color:var(--ink-2)}
.pop1-doc strong{font:var(--display-weight) 24px/1.05 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.pop1-doc i{display:block;height:6px;border-radius:var(--radius-pill);background:var(--line)}
.pop1-doc i:last-child{width:55%}
.pop1-cover>span{display:flex;align-items:center;gap:6px;margin-top:auto;font-size:13px;color:var(--ink-2)}
.pop1-main{padding:32px 28px 22px}
.pop1-main h2 .cl-icon{color:var(--positive)}
.pop1-main h2{margin:0 40px 8px 0;font:var(--display-weight) 28px/1.1 var(--font-display);letter-spacing:-.02em}
.pop1-main h2:focus{outline:none}
.pop1-d{margin:0 0 16px;font-size:15px;color:var(--ink-2)}
.pop1-lab{display:block;margin-bottom:6px;font-size:14px}
.pop1-in{width:100%;min-height:50px;padding:0 14px;border:1px solid var(--ink-3);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px}
.pop1-cta{display:flex;width:100%;margin-top:12px;text-decoration:none}
.pop1-micro{display:flex;gap:6px;margin:10px 0 0;font-size:13px;color:var(--ink-2)}
.pop1-micro .cl-icon{font-size:16px}
@media (max-width:560px){.pop1-split{grid-template-columns:1fr}.pop1-cover{padding:16px 20px;min-height:0;border-right:0;border-bottom:1px solid var(--line)}.pop1-cover>span,.pop1-doc i{display:none}.pop1-doc{flex-direction:row;align-items:center;flex-wrap:wrap;transform:none;box-shadow:none;padding:10px 12px}.pop1-doc small{flex-basis:calc(100% - 60px)}.pop1-doc strong{font-size:18px}.pop1-main{padding:22px 20px 16px}.pop1-main h2{font-size:24px}}`,
        js: modalJs('pop1')
      },
      {
        id: 'popup-welcome-discount',
        name: 'Typographic welcome discount',
        note: 'PO-008 no-image variant: the offer is a giant number on the brand anchor colour. Passive, so it waits 12 s (simulated by the button), backdrop click closes, neutral "No thanks".',
        tags: ['e-commerce', 'DTC', 'welcome'],
        height: 560,
        html: `
<div class="pop2">${page('pop2', 'Oakhide', 'Leather goods made to be repaired, not replaced', 'Simulate 12 s on the page')}
  <div class="pop2-ov" hidden>
    <div class="pop2-dlg" role="dialog" aria-modal="true" aria-labelledby="pop2-t" style="--w:480px">
      ${X('pop2')}
      <div data-panel="ask" class="pop2-in-wrap">
        <p class="pop2-k">{{icon:tag}} First order</p>
        <h2 id="pop2-t" data-h tabindex="-1"><span class="pop2-big">10%</span> off your first bag</h2>
        <p class="pop2-d">Plus free resoling for life on every belt and bag.</p>
        <form novalidate data-done="ok">${emailField('pop2', 'pop2-e', 'Email', 'Send my 10% code', 'data-first')}</form>
        <button type="button" class="pop2-no" data-close>No thanks</button>
      </div>
      <div data-panel="ok" hidden class="pop2-in-wrap">
        <h2 data-h tabindex="-1">{{icon:check-circle}} Your code is ready</h2>
        <p class="pop2-code"><span class="cl-tnum">WELCOME10</span></p>
        <p class="pop2-d">Already applied to your basket. Also sent to your inbox.</p>
        <button type="button" class="cl-btn pop2-cta" data-close>Continue shopping {{icon:arrow-right:regular}}</button>
      </div>
    </div>
  </div>
</div>`,
        css: pageCss('pop2') + `
.pop2-dlg{background:var(--accent);color:var(--accent-ink);text-align:center}
.pop2-dlg .cl-icon{color:inherit}
.pop2-dlg .pop2-fw>.cl-icon{color:var(--ink-3)}
.pop2-x{background:oklch(100% 0 0 / .18);color:var(--accent-ink);box-shadow:none}
.pop2-x:hover{background:oklch(100% 0 0 / .3)}
.pop2-in-wrap{padding:40px 32px 24px}
.pop2-k{display:inline-flex;align-items:center;gap:6px;margin:0;font:600 12px/1 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;opacity:.85}
.pop2-dlg h2{margin:8px 0 6px;font:var(--display-weight) 30px/1.05 var(--font-display);letter-spacing:-.02em}
.pop2-dlg h2:focus{outline:none}
.pop2-big{display:block;font:var(--display-weight) 104px/0.9 var(--font-display);letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.pop2-d{margin:0 0 18px;font-size:15px;opacity:.92}
.pop2-lab{display:block;margin-bottom:6px;font-size:14px;text-align:left}
.pop2-in{width:100%;min-height:52px;padding:0 14px;border:0;border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px}
.pop2-err{text-align:left;background:var(--surface);color:var(--danger-ink);padding:4px 8px;border-radius:var(--radius-s)}
.pop2-cta{width:100%;margin-top:12px;background:var(--accent-ink);color:var(--accent);box-shadow:none}
.pop2-cta:hover{background:var(--surface-2);color:var(--accent)}
.pop2-no{color:var(--accent-ink)}
.pop2-code span{display:inline-block;padding:12px 22px;border:1px dashed currentColor;border-radius:var(--radius-m);font:600 26px/1 var(--font-mono);letter-spacing:.08em}
.pop2-dlg button:focus-visible,.pop2-dlg input:focus-visible{outline-color:var(--accent-ink)}
@media (max-width:480px){.pop2-in-wrap{padding:32px 20px 18px}.pop2-big{font-size:80px}.pop2-dlg h2{font-size:24px}}`,
        js: modalJs('pop2', { passive: true })
      },
      {
        id: 'popup-two-step-yes-no',
        name: 'Two-step Yes/No opt-in',
        note: 'PO-013: one question and two equal-height buttons, Yes filled, No outline and neutral; the email field only appears on step 2 with a title that confirms the choice ("2 of 2").',
        tags: ['e-commerce', 'two-step', 'opt-in'],
        height: 540,
        html: `
<div class="pop3">${page('pop3', 'Grindhouse', 'Single-origin coffee, roasted on Tuesday, at your door Thursday', 'Reopen the offer')}
  <div class="pop3-ov" hidden>
    <div class="pop3-dlg" role="dialog" aria-modal="true" aria-labelledby="pop3-t" style="--w:500px">
      ${X('pop3')}
      <div data-panel="q" class="pop3-pad">
        <div class="cl-product pop3-img">{{photo:p-coffee|Bag of Grindhouse single-origin coffee with beans}}</div>
        <h2 id="pop3-t" data-h tabindex="-1">Want your first bag for £5?</h2>
        <p class="pop3-d">Any 250 g bag, normally <s>£11.50</s>. {{icon:truck}} Free delivery included.</p>
        <div class="pop3-yn"><button type="button" class="cl-btn pop3-yes" data-go="email" data-first>Yes, £5 please {{icon:arrow-right:regular}}</button><button type="button" class="cl-btn is-ghost pop3-nob" data-close>No thanks</button></div>
      </div>
      <div data-panel="email" hidden class="pop3-pad">
        <p class="pop3-step">Step 2 of 2</p>
        <h2 data-h tabindex="-1">Great. Where do we send your £5 code?</h2>
        <form novalidate data-done="ok">${emailField('pop3', 'pop3-e', 'Email', 'Send my £5 code')}</form>
        <button type="button" class="pop3-no" data-go="q">Back</button>
      </div>
      <div data-panel="ok" hidden class="pop3-pad">
        <h2 data-h tabindex="-1">{{icon:check-circle}} Code BREW5 is applied</h2>
        <p class="pop3-d">Pick any bag; the £5 price shows in the basket.</p>
        <button type="button" class="cl-btn pop3-cta" data-close>Choose my coffee {{icon:arrow-right:regular}}</button>
      </div>
    </div>
  </div>
</div>`,
        css: pageCss('pop3') + `
.pop3-pad{padding:36px 28px 22px;min-height:240px}
.pop3-img{float:right;width:112px;margin:30px 0 8px 16px;border-radius:var(--radius-m)}
.pop3-yn{clear:both}
.pop3-dlg h2 .cl-icon{color:var(--positive)}
.pop3-d .cl-icon{margin-left:4px}
.pop3-d s{color:var(--ink-3)}
.pop3-dlg h2{margin:0 40px 8px 0;font:var(--display-weight) 28px/1.12 var(--font-display);letter-spacing:-.02em}
.pop3-dlg h2:focus{outline:none}
.pop3-d{margin:0 0 20px;color:var(--ink-2)}
.pop3-step{margin:0 0 6px;font:600 12px/1 var(--font-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}
.pop3-yn{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pop3-yes,.pop3-nob{min-height:52px;padding:0 14px;font-size:16px;cursor:pointer}
.pop3-lab{display:block;margin:6px 0;font-size:14px}
.pop3-in{width:100%;min-height:52px;padding:0 14px;border:1px solid var(--ink-3);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px}
.pop3-cta{width:100%;margin-top:12px}
.pop3 [data-panel]:not([hidden]){animation:pop3-in .2s var(--ease-out)}
@keyframes pop3-in{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}
@media (max-width:420px){.pop3-yn{grid-template-columns:1fr}.pop3-dlg h2{font-size:24px}.pop3-img{width:84px;margin-top:40px}}`,
        js: modalJs('pop3')
      },
      {
        id: 'popup-interest-chips',
        name: 'Interest chips before the email',
        note: 'Emma Sleep pattern (+50% signups): a segmentation step of chips first, then the email with a promise that matches the chosen interests. Mattress retailer.',
        tags: ['e-commerce', 'segmentation', 'two-step'],
        height: 580,
        html: `
<div class="pop4">${page('pop4', 'Duvetta', 'The mattress that sleeps 3 °C cooler', 'Get sleep tips for me')}
  <div class="pop4-ov" hidden>
    <div class="pop4-dlg" role="dialog" aria-modal="true" aria-labelledby="pop4-t" style="--w:520px">
      ${X('pop4')}
      <div class="cl-photo pop4-img">{{photo:s-hotel|Freshly made double bed in a calm, bright bedroom}}</div>
      <div data-panel="pick" class="pop4-pad">
        <h2 id="pop4-t" data-h tabindex="-1">What would help you sleep better?</h2>
        <p class="pop4-d">Pick any. We'll only send what matches, plus £50 off your first order.</p>
        <div class="pop4-chips" role="group" aria-label="Interests">
          <button type="button" aria-pressed="false" data-first>{{icon:check}}Sleeping cooler</button><button type="button" aria-pressed="false">{{icon:check}}Back pain</button><button type="button" aria-pressed="false">{{icon:check}}Partner moves a lot</button><button type="button" aria-pressed="false">{{icon:check}}Kids' beds</button><button type="button" aria-pressed="false">{{icon:check}}Falling asleep faster</button><button type="button" aria-pressed="false">{{icon:check}}Pillows</button>
        </div>
        <button type="button" class="cl-btn pop4-cta" data-go="email">Continue {{icon:arrow-right:regular}}</button>
        <button type="button" class="pop4-no" data-close>No thanks</button>
      </div>
      <div data-panel="email" hidden class="pop4-pad">
        <h2 data-h tabindex="-1">Your £50 code and tips on <span class="pop4-echo">sleep</span></h2>
        <form novalidate data-done="ok">${emailField('pop4', 'pop4-e', 'Email', 'Send my £50 code')}</form>
        <p class="pop4-micro">{{icon:envelope-simple}} Two emails a month, only on the topics you picked.</p>
      </div>
      <div data-panel="ok" hidden class="pop4-pad"><h2 data-h tabindex="-1">{{icon:check-circle}} Check your inbox for £50 off</h2><p class="pop4-d">Code DREAM50 works on any mattress for 14 days.</p><button type="button" class="cl-btn pop4-cta" data-close>Back to the mattress {{icon:arrow-right:regular}}</button></div>
    </div>
  </div>
</div>`,
        css: pageCss('pop4') + `
.pop4-img{aspect-ratio:auto;height:110px;border-radius:0}
.pop4-x{background:var(--surface)}
.pop4-pad{padding:22px 26px 20px}
.pop4-dlg h2 .cl-icon{color:var(--positive)}
.pop4-dlg h2{margin:0 44px 8px 0;font:var(--display-weight) 26px/1.15 var(--font-display)}
.pop4-dlg h2:focus{outline:none}
.pop4-d{margin:0 0 16px;color:var(--ink-2);font-size:15px}
.pop4-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.pop4-chips button{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);color:var(--ink);font-size:15px;cursor:pointer;transition:border-color .2s,background .2s}
.pop4-chips button:hover{border-color:var(--hairline)}
.pop4-chips .cl-icon{display:none;font-size:16px;color:var(--em)}
.pop4-chips button[aria-pressed="true"]{border-color:var(--em);background:var(--accent-soft);font-weight:600}
.pop4-chips button[aria-pressed="true"] .cl-icon{display:inline-block}
.pop4-lab{display:block;margin:6px 0;font-size:14px}
.pop4-in{width:100%;min-height:52px;padding:0 14px;border:1px solid var(--ink-3);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px}
.pop4-cta{width:100%;margin-top:12px}
.pop4-micro{display:flex;gap:6px;margin:10px 0 0;font-size:13px;color:var(--ink-2)}
.pop4-micro .cl-icon{font-size:16px}`,
        js: modalJs('pop4', null, `
const echo = root.querySelector('.pop4-echo');
root.querySelectorAll('.pop4-chips button').forEach((b) => b.addEventListener('click', () => {
  b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
  const on = [...root.querySelectorAll('.pop4-chips [aria-pressed="true"]')].map((x) => x.textContent.toLowerCase());
  echo.textContent = on.length ? on.slice(0, 2).join(' and ') + (on.length > 2 ? ' and more' : '') : 'sleep';
}));`)
      },
      {
        id: 'popup-countdown-offer',
        name: 'Offer with a real countdown',
        note: 'PO-010: the deadline is tied to the code, shown as mm:ss at 22 px tabular figures above the CTA. Here relative to page load so the demo ticks; production uses the code\'s real expiry.',
        tags: ['e-commerce', 'urgency', 'flash sale'],
        height: 580,
        html: `
<div class="pop5">${page('pop5', 'Trailkit', 'Ultralight tents for the long weekend', 'See my free-shipping code')}
  <div class="pop5-ov" hidden>
    <div class="pop5-dlg" role="dialog" aria-modal="true" aria-labelledby="pop5-t" style="--w:520px">
      ${X('pop5')}
      <div class="cl-photo pop5-img" data-label="Weekend camp, Lake District">{{photo:s-garden|Green meadow ready for a weekend tent pitch}}</div>
      <div data-panel="ask" class="pop5-pad">
        <h2 id="pop5-t" data-h tabindex="-1"><span class="cl-mark">Free express shipping</span> on today's order</h2>
        <p class="pop5-d">Your code expires with this session:</p>
        <p class="pop5-clock" role="timer" aria-live="off">{{icon:timer}}<span class="cl-tnum pop5-t">15:00</span><small>min · sec</small></p>
        <form novalidate data-done="ok">${emailField('pop5', 'pop5-e', 'Email', 'Get free express shipping', 'data-first')}</form>
        <button type="button" class="pop5-no" data-close>No thanks</button>
      </div>
      <div data-panel="ok" hidden class="pop5-pad"><h2 data-h tabindex="-1">{{icon:truck}} Free express shipping applied</h2><p class="pop5-d">Valid for <span class="cl-tnum pop5-t2">15:00</span> more. It won't reset if you reload.</p><button type="button" class="cl-btn pop5-cta" data-close>Back to tents {{icon:arrow-right:regular}}</button></div>
    </div>
  </div>
</div>`,
        css: pageCss('pop5') + `
.pop5-img{aspect-ratio:auto;height:120px;border-radius:0}
.pop5-pad{padding:22px 26px 18px}
.pop5-dlg h2{margin:0 0 6px;font:var(--display-weight) 26px/1.15 var(--font-display)}
.pop5-dlg h2:focus{outline:none}
.pop5-x{background:var(--surface)}
.pop5-d{margin:0 0 8px;color:var(--ink-2);font-size:15px}
.pop5-clock{display:flex;align-items:baseline;gap:8px;margin:0 0 14px}
.pop5-clock .cl-icon{font-size:22px;align-self:center;color:var(--em)}
.pop5-dlg h2 .cl-icon{color:var(--positive)}
.pop5-t{font:600 24px/1 var(--font-mono);color:var(--ink)}
.pop5-clock small{font-size:12px;color:var(--ink-2)}
.pop5-lab{display:block;margin:0 0 6px;font-size:14px}
.pop5-in{width:100%;min-height:50px;padding:0 14px;border:1px solid var(--ink-3);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px}
.pop5-cta{width:100%;margin-top:12px}`,
        js: modalJs('pop5', null, `
// Demo deadline: 15 minutes from page load. Production uses the fixed expiry stored with the issued code.
const end = Date.now() + 15 * 60 * 1000;
const outs = root.querySelectorAll('.pop5-t,.pop5-t2');
const tick = () => {
  const s = Math.max(0, Math.round((end - Date.now()) / 1000));
  const txt = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  outs.forEach((o) => { o.textContent = txt; });
  if (s > 0) setTimeout(tick, 1000);
};
tick();`)
      },
      {
        id: 'popup-b2b-content',
        name: 'B2B content offer, no discount',
        note: 'PO-010 B2B variant: a benchmark report instead of a discount, coherent with the page (pricing page → pricing benchmark). Dense, editorial, list of what is inside.',
        tags: ['B2B', 'SaaS', 'content offer'],
        height: 560,
        html: `
<div class="pop6">${page('pop6', 'Meterly', 'Usage-based pricing for API products', 'Get the 2026 pricing benchmark')}
  <div class="pop6-ov" hidden>
    <div class="pop6-dlg" role="dialog" aria-modal="true" aria-labelledby="pop6-t" style="--w:560px">
      ${X('pop6')}
      <div data-panel="ask" class="pop6-pad">
        <p class="pop6-k">{{icon:file-pdf}} Report · 31 pages · PDF</p>
        <h2 id="pop6-t" data-h tabindex="-1">How 214 API companies price per call</h2>
        <ul class="pop6-list"><li>{{icon:chart-bar}}Median price per 1,000 calls, by category</li><li>{{icon:trend-up}}Where free tiers stop (and how many convert)</li><li>{{icon:article}}3 pricing pages rebuilt, before and after</li></ul>
        <form novalidate data-done="ok" class="pop6-row">${emailField('pop6', 'pop6-e', 'Work email', 'Email me the report', 'data-first')}</form>
        <button type="button" class="pop6-no" data-close>No thanks</button>
      </div>
      <div data-panel="ok" hidden class="pop6-pad"><h2 data-h tabindex="-1">{{icon:check-circle}} Report sent</h2><p class="pop6-k">Or download it now</p><a class="cl-btn pop6-cta" href="#">{{icon:download-simple:regular}} Download PDF · 3.1 MB</a></div>
    </div>
  </div>
</div>`,
        css: pageCss('pop6') + `
.pop6-dlg{border-radius:var(--radius-m);border-top:3px solid var(--hairline)}
.pop6-dlg h2 .cl-icon{color:var(--positive)}
.pop6-pad{padding:28px 28px 18px}
.pop6-k{display:flex;align-items:center;gap:6px;margin:0 0 6px;font:600 12px/1 var(--font-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}
.pop6-dlg h2{margin:0 44px 12px 0;font:var(--display-weight) 28px/1.12 var(--font-display);letter-spacing:-.01em}
.pop6-dlg h2:focus{outline:none}
.pop6-list{margin:0 0 18px;padding:0;list-style:none;display:grid;gap:0;border-top:1px solid var(--line)}
.pop6-list li{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line);font-size:15px}
.pop6-list .cl-icon{font-size:20px}
.pop6-row{display:grid;grid-template-columns:1fr auto;column-gap:8px}
.pop6-lab{grid-column:1/-1;margin-bottom:6px;font-size:14px}
.pop6-in{width:100%;min-height:50px;padding:0 14px;border:1px solid var(--ink-3);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font-size:16px;min-width:0}
.pop6-err{grid-column:1/-1;grid-row:4}
.pop6-cta{min-height:50px;padding:0 18px;font-size:15px;text-decoration:none;white-space:nowrap}
.pop6-row .pop6-cta{grid-row:2;grid-column:2}
@media (max-width:480px){.pop6-row{grid-template-columns:1fr}.pop6-row .pop6-cta{grid-row:auto;grid-column:1;margin-top:10px}.pop6-err{grid-row:auto}.pop6-dlg h2{font-size:23px}}`,
        js: modalJs('pop6')
      },
      {
        id: 'popup-mobile-sheet',
        name: 'Mobile bottom sheet on click',
        note: 'PO-011/MO-011 at 390 px: opened only by a tap, max ~30% of the screen, one field, 44 px X away from the edge, page content still visible above.',
        tags: ['mobile', 'e-commerce', 'on click'],
        height: 640,
        html: `
<div class="pop7">
  <div class="pop7-phone">${page('pop7', 'Lumen', 'Linen bedding, washed for softness', 'Get 15% off')}
    <div class="pop7-ov" hidden>
      <div class="pop7-dlg" role="dialog" aria-modal="true" aria-labelledby="pop7-t">
        <span class="pop7-grab" aria-hidden="true"></span>
        ${X('pop7')}
        <div data-panel="ask">
          <h2 id="pop7-t" data-h tabindex="-1">{{icon:percent}} 15% off your first set</h2>
          <form novalidate data-done="ok">${emailField('pop7', 'pop7-e', 'Email', 'Send my 15% code', 'data-first enterkeyhint="send"')}</form>
        </div>
        <div data-panel="ok" hidden><h2 data-h tabindex="-1">{{icon:check-circle}} Code LINEN15 applied</h2><button type="button" class="cl-btn pop7-cta" data-close>Keep browsing {{icon:arrow-right:regular}}</button></div>
      </div>
    </div>
  </div>
</div>`,
        css: pageCss('pop7') + `
.pop7{display:flex;justify-content:center;min-height:620px;padding:10px 0;background:var(--surface-2)}
.pop7-phone{position:relative;width:min(100%,390px);height:600px;overflow:hidden;border-radius:calc(var(--radius-l) + 12px);border:1px solid var(--line);background:var(--paper)}
.pop7-body{padding:20px 16px}
.pop7-ov{place-items:end stretch;padding:0;background:oklch(0% 0 0 / .4)}
.pop7-dlg{width:100%;max-height:34%;min-height:0;padding:14px 16px 16px;border-radius:var(--radius-l) var(--radius-l) 0 0;transform:translateY(24px)}
.pop7-open .pop7-dlg{transform:none}
.pop7-grab{display:block;width:40px;height:4px;margin:0 auto 8px;border-radius:var(--radius-pill);background:var(--line)}
.pop7-dlg h2 .cl-icon{color:var(--em)}
.pop7-x{top:10px;right:12px}
.pop7-dlg h2{margin:0 52px 10px 0;font:var(--display-weight) 22px/1.15 var(--font-display)}
.pop7-dlg h2:focus{outline:none}
.pop7-lab{display:block;margin-bottom:4px;font-size:14px}
.pop7-in{width:100%;min-height:48px;padding:0 14px;border:1px solid var(--ink-3);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px}
.pop7-cta{width:100%;min-height:50px;margin-top:10px}
@media (max-width:420px){.pop7{padding:0;background:var(--paper)}.pop7-phone{border-radius:0;border:0}}`,
        js: modalJs('pop7', { passive: true })
      },
      {
        id: 'popup-mini-quiz',
        name: '3-question quiz popup to a product',
        note: 'PO-012 variant: a short quiz (OptiMonk quiz popups 15.2%) that ends on a matching product and a code; email asked before the result, with the value stated. Skincare.',
        tags: ['DTC', 'quiz', 'skincare'],
        height: 580,
        html: `
<div class="pop8">${page('pop8', 'Verdant', 'Skincare made for your skin, not everyone\'s', 'Find my routine')}
  <div class="pop8-ov" hidden>
    <div class="pop8-dlg" role="dialog" aria-modal="true" aria-labelledby="pop8-t" style="--w:500px">
      ${X('pop8')}
      <div class="pop8-bar" aria-hidden="true"><span></span></div>
      <div data-panel="q1" class="pop8-pad"><p class="pop8-n">1 of 3</p><h2 id="pop8-t" data-h tabindex="-1">How does your skin feel by noon?</h2><div class="pop8-o"><button type="button" data-go="q2" data-first>Shiny{{icon:caret-right}}</button><button type="button" data-go="q2">Tight or flaky{{icon:caret-right}}</button><button type="button" data-go="q2">Shiny on the T-zone only{{icon:caret-right}}</button></div></div>
      <div data-panel="q2" hidden class="pop8-pad"><p class="pop8-n">2 of 3</p><h2 data-h tabindex="-1">What bothers you most?</h2><div class="pop8-o"><button type="button" data-go="q3">Breakouts{{icon:caret-right}}</button><button type="button" data-go="q3">Dark spots{{icon:caret-right}}</button><button type="button" data-go="q3">Redness{{icon:caret-right}}</button></div></div>
      <div data-panel="q3" hidden class="pop8-pad"><p class="pop8-n">3 of 3</p><h2 data-h tabindex="-1">{{icon:sparkle}} Your routine is ready</h2><p class="pop8-d">We'll email it with 20% off the matching set, so you can come back to it.</p><form novalidate data-done="res">${emailField('pop8', 'pop8-e', 'Email', 'Show my routine')}</form></div>
      <div data-panel="res" hidden class="pop8-pad"><h2 data-h tabindex="-1">Your match: the Balance set</h2><div class="pop8-res"><div class="cl-product cl-feature">{{photo:p-skincare-set|Verdant Balance set: gel cleanser, serum and moisturiser}}</div><p>Gel cleanser, niacinamide serum, light moisturiser. <strong>£38 with 20% off</strong>, code applied.</p></div><a class="cl-btn pop8-cta" href="#">See the Balance set {{icon:arrow-right:regular}}</a></div>
    </div>
  </div>
</div>`,
        css: pageCss('pop8') + `
.pop8-bar{height:4px;margin:0 64px 0 0;background:var(--surface-2)}
.pop8-bar span{display:block;height:100%;width:33%;background:var(--positive);transition:width .3s var(--ease-out)}
.pop8-pad{padding:26px 26px 22px}
.pop8-n{margin:0 0 4px;font:600 12px/1 var(--font-mono);color:var(--ink-2)}
.pop8-dlg h2{margin:0 40px 14px 0;font:var(--display-weight) 25px/1.15 var(--font-display)}
.pop8-dlg h2 .cl-icon{color:var(--em)}
.pop8-dlg h2:focus{outline:none}
.pop8-d{margin:-6px 0 14px;color:var(--ink-2);font-size:15px}
.pop8-o{display:grid;gap:8px}
.pop8-o button{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:56px;padding:0 18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px;font-weight:600;text-align:left;cursor:pointer;transition:border-color .2s,background .2s}
.pop8-o button:hover{border-color:var(--hairline);background:var(--surface-2)}
.pop8-o .cl-icon{font-size:18px;color:var(--ink-3)}
.pop8-lab{display:block;margin-bottom:6px;font-size:14px}
.pop8-in{width:100%;min-height:50px;padding:0 14px;border:1px solid var(--ink-3);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px}
.pop8-cta{display:flex;width:100%;margin-top:12px;text-decoration:none}
.pop8-res .cl-product{overflow:visible}
.pop8-res .cl-product>img{border-radius:inherit}
.pop8-res{display:grid;grid-template-columns:96px 1fr;gap:14px;align-items:center;font-size:15px;color:var(--ink-2)}
.pop8-res strong{color:var(--ink)}`,
        js: modalJs('pop8', null, `
const bar = root.querySelector('.pop8-bar span');
const w = { q1: 33, q2: 66, q3: 90, res: 100 };
root.addEventListener('pop8-panel', (e) => { bar.style.width = (w[e.detail] || 33) + '%'; });`)
      },
      {
        id: 'popup-dp-confirmshaming',
        name: 'Confirmshaming decline',
        note: 'PO-014 catalogues it: the decline is written to make the visitor feel bad. It appears in OptinMonster winning cases, but no test isolates it. Shown for recognition, not use.',
        tags: ['dark pattern', 'e-commerce'],
        height: 540,
        dp: 'Confirmshaming (DP-026, grade B): "No, I prefer paying full price" guilt-trips the decline. Named among manipulative designs by the EU DSA art. 25 and the UK CMA; widely recognised by users, uncertain effect. Use "No thanks".',
        html: `
<div class="pop9">${page('pop9', 'Fitbelt', 'Resistance bands for home workouts', 'Reopen the popup')}
  <div class="pop9-ov" hidden>
    <div class="pop9-dlg" role="dialog" aria-modal="true" aria-labelledby="pop9-t" style="--w:480px">
      ${X('pop9')}
      <div data-panel="ask" class="pop9-pad">
        <h2 id="pop9-t" data-h tabindex="-1">Get 20% off your first order</h2>
        <form novalidate data-done="ok">${emailField('pop9', 'pop9-e', 'Email', 'Claim 20% off', 'data-first')}</form>
        <button type="button" class="pop9-no" data-close>No, I'd rather pay full price and stay out of shape</button>
        <p class="pop9-flag">{{icon:warning}} Shame wording. Honest version: "No thanks".</p>
      </div>
      <div data-panel="ok" hidden class="pop9-pad"><h2 data-h tabindex="-1">{{icon:check-circle}} Code FIT20 sent</h2><button type="button" class="cl-btn pop9-cta" data-close>Close</button></div>
    </div>
  </div>
</div>`,
        css: pageCss('pop9') + `
.pop9-dlg{border:2px dashed var(--danger)}
.pop9-pad{padding:34px 26px 20px;text-align:center}
.pop9-dlg h2{margin:0 36px 14px;font:var(--display-weight) 28px/1.1 var(--font-display)}
.pop9-dlg h2:focus{outline:none}
.pop9-lab{display:block;margin-bottom:6px;font-size:14px;text-align:left}
.pop9-in{width:100%;min-height:50px;padding:0 14px;border:1px solid var(--ink-3);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px}
.pop9-cta{width:100%;margin-top:12px}
.pop9-dlg h2 .cl-icon{color:var(--positive)}
.pop9-no{font-size:13px}
.pop9-flag .cl-icon{color:var(--danger)}
.pop9-flag{margin:10px 0 0;padding:6px 10px;border-radius:var(--radius-s);background:var(--danger-soft);color:var(--ink);font-size:12px}`,
        js: modalJs('pop9')
      },
      {
        id: 'popup-dp-spin-to-win',
        name: 'Spin-to-win wheel',
        note: 'PO-012: the strongest passive format in the vendor data (29.99% vs 4.04%), and a dark-pattern risk when odds are rigged or the prize countdown resets. Email before the spin, reduced motion shows the result at once.',
        tags: ['dark pattern', 'gamified', 'e-commerce'],
        height: 600,
        dp: 'Gamified popups (PO-012, RC-003): the brand sets the odds, so the "luck" is staged. It turns deceptive when prizes are near-identical, odds are implied but not real, or the prize timer resets on reload (EU UCPD misleading practice, FTC Section 5). Keep every slice a real prize, state the odds, never on B2B or premium brands.',
        html: `
<div class="pop10">${page('pop10', 'Snackbox', 'Healthy snacks, delivered monthly', 'Reopen the wheel')}
  <div class="pop10-ov" hidden>
    <div class="pop10-dlg" role="dialog" aria-modal="true" aria-labelledby="pop10-t" style="--w:600px">
      ${X('pop10')}
      <div class="pop10-grid">
        <div class="pop10-wheel-wrap" aria-hidden="true"><div class="pop10-wheel"><span style="--i:0">−10%</span><span style="--i:1">Free box</span><span style="--i:2">−15%</span><span style="--i:3">Free ship</span><span style="--i:4">−10%</span><span style="--i:5">−20%</span></div><i class="pop10-pin"></i></div>
        <div>
          <div data-panel="ask">
            <h2 id="pop10-t" data-h tabindex="-1">Spin for your first-box discount</h2>
            <p class="pop10-d">Every slice is a real prize. Odds: −10% 50%, free shipping 25%, −15% 15%, −20% 8%, free box 2%.</p>
            <form novalidate data-done="spin">${emailField('pop10', 'pop10-e', 'Email', 'Spin the wheel', 'data-first')}</form>
            <button type="button" class="pop10-no" data-close>No thanks</button>
          </div>
          <div data-panel="spin" hidden>
            <h2 data-h tabindex="-1" class="pop10-res" role="status" aria-live="polite">Spinning…</h2>
            <p class="pop10-d pop10-code-w">{{icon:gift}}<span class="pop10-code"></span></p>
            <button type="button" class="cl-btn pop10-cta" data-close>Use it on my first box {{icon:arrow-right:regular}}</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,
        css: pageCss('pop10') + `
.pop10-dlg{border:2px dashed var(--danger)}
.pop10-grid{display:grid;grid-template-columns:240px 1fr;gap:20px;align-items:center;padding:28px 24px 20px}
.pop10-wheel-wrap{position:relative;width:240px;height:240px}
.pop10-wheel{position:relative;width:100%;height:100%;border-radius:50%;background:conic-gradient(var(--surface-2) 0 60deg,var(--accent-soft) 0 120deg,var(--surface-2) 0 180deg,var(--accent-soft) 0 240deg,var(--surface-2) 0 300deg,var(--accent-soft) 0);box-shadow:inset 0 0 0 6px var(--surface),0 0 0 1px var(--hairline),var(--shadow-2);transition:transform 3.4s cubic-bezier(.12,.75,.18,1)}
.pop10-wheel span{position:absolute;left:50%;top:50%;width:50%;transform-origin:0 50%;transform:rotate(calc(var(--i) * 60deg - 60deg)) translateY(-50%);padding-left:42px;font:600 13px/1 var(--font-text);color:var(--ink);white-space:nowrap}
.pop10-pin{position:absolute;top:-6px;left:50%;margin-left:-11px;border-style:solid;border-width:22px 11px 0;border-color:var(--em) transparent transparent}
.pop10-dlg h2{margin:0 40px 8px 0;font:var(--display-weight) 24px/1.15 var(--font-display)}
.pop10-dlg h2:focus{outline:none}
.pop10-d{margin:0 0 12px;font-size:13px;color:var(--ink-2)}
.pop10-lab{display:block;margin-bottom:6px;font-size:14px}
.pop10-in{width:100%;min-height:48px;padding:0 14px;border:1px solid var(--ink-3);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:16px}
.pop10-cta{width:100%;min-height:50px;margin-top:10px}
.pop10-code-w{display:flex;align-items:center;gap:8px}
.pop10-code-w .cl-icon{font-size:22px;color:var(--em)}
.pop10-code{font:600 16px/1.3 var(--font-mono);color:var(--ink)}
.pop10-code-w:has(.pop10-code:empty) .cl-icon{display:none}
@media (max-width:560px){.pop10-grid{grid-template-columns:1fr;justify-items:center;padding:24px 18px 16px}.pop10-wheel-wrap{width:170px;height:170px}.pop10-wheel span{padding-left:22px;font-size:11px}.pop10-grid>div:last-child{width:100%}}`,
        js: modalJs('pop10', null, `
const wheel = root.querySelector('.pop10-wheel');
const res = root.querySelector('.pop10-res');
const code = root.querySelector('.pop10-code');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let turns = 0;
root.addEventListener('pop10-panel', (e) => {
  if (e.detail !== 'spin') return;
  // Demo always lands on slice 0 (−10%, the 50% prize). Production draws the prize server-side with the stated odds.
  turns += 5;
  res.textContent = 'Spinning…';
  code.textContent = '';
  wheel.style.transition = reduce ? 'none' : '';
  wheel.style.transform = 'rotate(' + (turns * 360 - 30) + 'deg)';
  setTimeout(() => { res.textContent = 'You won 10% off'; code.textContent = 'Code SPIN10 · applied at checkout · valid 48 h'; }, reduce ? 0 : 3500);
});`)
      }
    ]
  });
})();
