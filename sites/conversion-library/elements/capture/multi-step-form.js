(() => {
  // Shared step engine, scoped to one variant root. Steps: .P-step (data-pct = progress shown, data-final = thank-you).
  // Controls: [data-pick] auto-advances, [data-next], [data-back], [data-goto="n"], [data-submit], [data-restart].
  // Fields in a step: validated on blur and before advancing (FC-006).
  const stepJs = (p, extra) => `
const root = document.querySelector('.${p}');
if (!root) return;
const steps = [...root.querySelectorAll('.${p}-step')];
const bar = root.querySelector('.${p}-bar span');
const count = root.querySelector('.${p}-count');
const live = root.querySelector('.${p}-live');
const form = root.querySelector('form');
const total = steps.filter((s) => !('final' in s.dataset) && !('aside' in s.dataset)).length;
const answers = {};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let i = 0;
const history = [];
const err = (el) => {
  const v = el.value.trim();
  if (el.required && !v) return el.dataset.req || 'Please fill this in to continue.';
  if (!v) return '';
  if (el.type === 'email' && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v)) return el.dataset.bad;
  if (el.type === 'tel' && v.replace(/[^0-9]/g, '').length < 9) return el.dataset.bad;
  if (el.dataset.min && v.replace(/\\s/g, '').length < +el.dataset.min) return el.dataset.bad;
  return '';
};
const show = (el, m) => {
  const box = root.querySelector('#' + el.id + '-err');
  const wrap = el.closest('.${p}-f');
  el.setAttribute('aria-invalid', m ? 'true' : 'false');
  wrap?.classList.toggle('${p}-bad', !!m);
  wrap?.classList.toggle('${p}-good', !m && !!el.value.trim() && (el.type === 'email' || el.type === 'tel'));
  if (box) box.textContent = m;
};
root.querySelectorAll('.${p}-f input').forEach((el) => {
  el.addEventListener('blur', () => { if (el.value.trim()) show(el, err(el)); });
  el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true' && !err(el)) show(el, ''); });
});
const valid = () => {
  const bad = [...steps[i].querySelectorAll('.${p}-f input')].filter((el) => { const m = err(el); show(el, m); return m; });
  if (bad.length) bad[0].focus();
  return !bad.length;
};
const paint = () => {
  const s = steps[i];
  if (bar) bar.style.width = (s.dataset.pct || 0) + '%';
  const n = steps.slice(0, i + 1).filter((x) => !('final' in x.dataset) && !('aside' in x.dataset)).length;
  if (count) count.textContent = 'final' in s.dataset ? 'Done' : 'Step ' + n + ' of ' + total;
  root.querySelectorAll('[data-dot]').forEach((d) => {
    const k = +d.dataset.dot;
    const cur = +(s.dataset.dot ?? i);
    d.classList.toggle('${p}-on', k === cur);
    d.classList.toggle('${p}-past', k < cur);
    if (k === cur) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
  });
  root.querySelectorAll('[data-echo]').forEach((e) => { e.textContent = answers[e.dataset.echo] || e.dataset.empty || ''; });
  root.querySelectorAll('[data-back]').forEach((b) => { b.hidden = !history.length || 'final' in s.dataset; });
  if (live) live.textContent = (count ? count.textContent + '. ' : '') + (s.querySelector('[data-h]')?.textContent || '');
};
const go = (n, back) => {
  if (n < 0 || n >= steps.length) return;
  if (!back) history.push(i);
  steps[i].hidden = true;
  i = n;
  steps[i].hidden = false;
  paint();
  steps[i].querySelector('[data-h]')?.focus({ preventScroll: true });
  root.dispatchEvent(new CustomEvent('${p}-step', { detail: i }));
};
const next = (el) => go(el && el.dataset.goto != null ? +el.dataset.goto : i + 1);
root.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t || !root.contains(t)) return;
  if ('pick' in t.dataset) {
    t.closest('[role="group"],[role="radiogroup"],.${p}-opts')?.querySelectorAll('[data-pick]').forEach((o) => o.setAttribute('aria-pressed', String(o === t)));
    const key = t.closest('.${p}-step').dataset.key;
    if (key) answers[key] = t.dataset.pick || t.textContent.trim();
    if ('stay' in t.dataset) { paint(); return; }
    setTimeout(() => next(t), reduce ? 0 : 220);
  } else if ('next' in t.dataset) { if (valid()) next(t); }
  else if ('back' in t.dataset) { if (history.length) go(history.pop(), true); }
  else if ('submit' in t.dataset) { submit(t); }
  else if ('restart' in t.dataset) {
    form?.reset();
    root.querySelectorAll('[aria-pressed="true"]').forEach((o) => o.setAttribute('aria-pressed', 'false'));
    root.querySelectorAll('.${p}-f input').forEach((el) => show(el, ''));
    for (const k in answers) delete answers[k];
    history.length = 0;
    go(0, true);
  }
});
const submit = (t) => {
  if (!valid()) return;
  const label = t.innerHTML;
  t.disabled = true;
  t.textContent = t.dataset.busy || 'Sending…';
  setTimeout(() => { t.disabled = false; t.innerHTML = label; go(steps.findIndex((s) => 'final' in s.dataset)); }, reduce ? 200 : 700);
};
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const s = steps[i].querySelector('[data-submit]');
  if (s) submit(s); else { const n = steps[i].querySelector('[data-next]'); if (n && valid()) next(n); }
});
steps.forEach((s, k) => { s.hidden = k !== 0; });
paint();
${extra || ''}`;

  // Field with an icon inside (left, accent on focus), "Looks good" on email/phone, error row with an icon.
  const TYPE_ICON = { email: '{{icon:envelope-simple}}', tel: '{{icon:phone}}', url: '{{icon:globe}}' };
  const field = (p, id, label, attrs, extra = {}) => {
    const type = (attrs.match(/type="([a-z]+)"/) || [])[1];
    const icon = extra.icon || TYPE_ICON[type] || '{{icon:user}}';
    const ok = type === 'email' || type === 'tel' ? `<p class="${p}-ok">{{icon:check-circle:fill}}Looks good</p>` : '';
    return `<div class="${p}-f"><label for="${id}">${label}</label>${extra.why ? `<p class="${p}-why" id="${id}-why">${extra.why}</p>` : ''}<div class="${p}-in"><input id="${id}" ${attrs} aria-describedby="${extra.why ? id + '-why ' : ''}${id}-err">${icon}</div>${ok}<div class="${p}-msg">{{icon:warning-circle}}<p class="${p}-err" id="${id}-err" aria-live="polite"></p></div></div>`;
  };
  const fieldCss = (p, h = 52) => `
.${p}-in{position:relative}
.${p}-in>input{width:100%;min-height:${h}px;padding:0 14px 0 44px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);font:400 16px/1.2 var(--font-text);transition:border-color .2s,box-shadow .2s}
.${p}-in>input:hover{border-color:var(--ink-3)}
.${p}-in>input:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}
.${p}-in>.cl-icon{position:absolute;left:14px;top:50%;width:20px;height:20px;transform:translateY(-50%);color:var(--ink-3);pointer-events:none;transition:color .2s}
.${p}-in:focus-within>.cl-icon{color:var(--accent)}
.${p}-bad .${p}-in>input{border-color:var(--danger);box-shadow:0 0 0 1px var(--danger)}
.${p}-bad .${p}-in>.cl-icon{color:var(--danger-ink)}
.${p}-good .${p}-in>input{border-color:var(--positive)}
.${p}-ok{display:none;align-items:center;gap:6px;margin:0;font-size:13px;font-weight:500;color:var(--positive-ink)}
.${p}-good .${p}-ok{display:flex}
.${p}-msg{display:flex;align-items:flex-start;gap:6px;color:var(--danger-ink)}
.${p}-msg:has(.${p}-err:empty){display:none}
.${p}-ok>.cl-icon,.${p}-msg>.cl-icon{width:16px;height:16px;color:inherit}
.${p}-msg>.cl-icon{margin-top:2px}
.${p}-err{margin:0;font-size:14px;font-weight:500;color:var(--danger-ink)}`;
  const req = '<span class="REQ" aria-hidden="true">*</span>';
  const opt = '<span class="OPT">(optional)</span>';
  const r = (p, s) => s.replace(/REQ/g, p + '-req').replace(/OPT/g, p + '-opt');

  CL.element({
    id: 'multi-step-form',
    family: 'capture',
    name: 'Multi-step form',
    summary: 'A long form split into short screens: an easy, tap-only question first, contact details last, a progress indicator that starts fast and a back link on every step.',
    what: 'When you need more than 4–5 answers, splitting them into steps converts better than one long form because the first commitment is tiny and every completed step raises the cost of leaving. Venture Harbour moved a consultation form from 0.96% to 8.1% leads by going multi-step. The order is what does the work: the question the visitor enjoys answering comes first, the email and phone come when they already want the result.',
    use: [
      'Lead forms that need **qualification**: quotes, insurance, finance, high-ticket applications, B2B demos.',
      'Quiz funnels where the result really depends on the answers (product finder, plan, diagnosis).',
      'Booking flows: service → time → details. Configurators that show a live price.'
    ],
    avoid: [
      'You only need 1–3 fields: a single-step form is shorter and clearer.',
      'Steps that each hold one text field and add clicks without a sense of progress.',
      'The result does not depend on the answers: a fake quiz that ends in the same offer erodes trust.'
    ],
    placement: 'Step 1 sits **in the first viewport**, often as the hero itself (FC-020): mobile button by **Y ≈ 450** on 844 (Noom "Continue" 340×60 at Y 456). Container keeps one height between steps so the button does not jump.',
    rules: [
      'Step 1 is an **easy single choice with a benefit in the wording** ("What do you need help with?"), as **3–6 cards**, 2 per row on mobile, tap targets **≥ 64 px** tall, **auto-advance on tap**.',
      '**Email and phone last**, framed as delivery ("Where should we send your quote?"). Phone optional or explained; sensitive data never on step 1.',
      'Later steps: question as the title (**20–28 px**), **1–3 fields**, full-width Next on mobile, a text "Back" link on every step after the first.',
      'Progress: either **"Step 1 of 3"** text for **≤ 3–4 steps**, or a bar that **starts fast** (first answer worth **25–33%**). Never a linear bar on 10+ questions, never "Step 1 of 9".',
      'Thin bar **4–6 px** at the top of the form in the action colour, transition **300–400 ms**.',
      'Quiz funnels: **one question per screen**, zero navigation, opt-in **before the result** with the value stated; never ask for the email before question 3.',
      'Validate each step on blur and before advancing; keep all answers when going back; save partial answers per step for recovery.',
      'Move focus to the new step heading and announce "Step 2 of 3" in a live region; transitions **≤ 250 ms** and disabled with `prefers-reduced-motion`.'
    ],
    mistakes: [
      'Step 1 = "Enter your email".',
      'A bar that crawls at the start (slow-then-fast): abandonment **21.8%** vs 12.7% with no bar (Conrad et al. 2010).',
      'Asking for the email before question 3 of a quiz.',
      'Back link that wipes the previous answers.',
      'Different container heights per step, so the Next button jumps around.'
    ],
    dp: 'A progress bar pre-filled to 20–30% before any answer, with no real step behind it, is catalogued as a dark-pattern variant of endowed progress (FC-010). Fake "analysing your answers" delays that hide a fixed result, or a quiz that always recommends the most expensive plan, mislead the consumer (EU UCPD misleading actions; FTC Section 5).',
    principles: [
      { id: 'IP-002', name: 'Foot-in-the-door', grade: 'A', note: 'A tiny, real first request on the same topic makes the larger one easier.' },
      { id: 'IP-041', name: 'Breadcrumb technique (easy questions first, personal data later)', grade: 'C' },
      { id: 'AF-020', name: 'Multi-step forms (breadcrumb technique)', grade: 'C', note: 'Start with a choice without typing, contacts at the end, show progress, save partial data.' },
      { id: 'IP-009', name: 'Progress bars in funnels', grade: 'C', note: 'Easy questions first and a bar that moves fast at the start.' },
      { id: 'IP-016', name: 'Quiz funnel (Ask Method and similar)', grade: 'C', note: '5–12 easy questions, contacts before the result, 3–5 profiles with different offers.' },
      { id: 'IP-008', name: 'Endowed progress', grade: 'B', note: 'Only with a real, motivated head start ("account created ✓").' }
    ],
    evidence: 'Venture Harbour: consultation form **0.96% → 8.1%** leads after going multi-step; a B2C finance lead site **11% → 46%**. Conrad et al. 2010 (n = 3,179): abandonment **12.7%** with no indicator, **21.8%** slow-then-fast, **11.3%** fast-then-slow; Villar et al. 2013 meta-analysis of **32 experiments** confirms. Interact 2026 quiz benchmark: **40.1%** start→lead, **65%** start→finish.',
    designRules: ['FC-009', 'FC-010', 'FC-012', 'FC-019', 'FC-020', 'PS-016', 'PO-013', 'MO-013'],
    sources: [
      { label: 'Venture Harbour, Multi-step lead forms get 300% more conversions', url: 'https://ventureharbour.com/multi-step-lead-forms-get-300-conversions/' },
      { label: 'Interact, Quiz conversion rate report', url: 'https://www.tryinteract.com/blog/quiz-conversion-rate-report/' },
      { label: 'Wisepops, Multi-step popups', url: 'https://wisepops.com/blog/multistep-popups' }
    ],
    checklist: [
      '**Step 1 is a tap-only easy choice; email and phone are on the last step.**',
      'Progress is "Step X of 3" or a fast-start bar; never slow at the start or "1 of 9".',
      'Back keeps answers; focus moves to each new step heading; works with keyboard only.'
    ],
    variants: [
      {
        id: 'multi-step-form-b2b-three',
        name: 'B2B quote in 3 steps',
        note: 'The FC-009 reference: service cards → budget and timing → contact. "Step 1 of 3" text plus a fast-start bar, back link, same height throughout.',
        tags: ['agency', 'B2B', 'lead gen'],
        html: r('msf1', `
<form class="msf1 cl-spot" novalidate aria-labelledby="msf1-t">
  <div class="msf1-head"><p id="msf1-t" class="msf1-title">{{icon:browser}}Get a proposal for your website</p><p class="msf1-count" aria-hidden="true"></p></div>
  <div class="msf1-bar" aria-hidden="true"><span></span></div>
  <p class="msf1-live cl-sr" role="status" aria-live="polite"></p>
  <div class="msf1-step" data-pct="12" data-key="service">
    <h3 data-h tabindex="-1">What do you need help with?</h3>
    <div class="msf1-opts" role="group" aria-label="Service">
      <button type="button" data-pick="New website" aria-pressed="false">{{icon:browser}}<b>New website</b><small>From brief to launch</small></button>
      <button type="button" data-pick="Redesign" aria-pressed="false">{{icon:paint-brush}}<b>Redesign</b><small>Keep content, new look</small></button>
      <button type="button" data-pick="Online shop" aria-pressed="false">{{icon:storefront}}<b>Online shop</b><small>Shopify or WooCommerce</small></button>
      <button type="button" data-pick="Ongoing care" aria-pressed="false">{{icon:wrench}}<b>Ongoing care</b><small>Updates and fixes monthly</small></button>
    </div>
  </div>
  <div class="msf1-step" data-pct="40">
    <h3 data-h tabindex="-1">Budget and timing for your <span data-echo="service" data-empty="project"></span></h3>
    <fieldset class="msf1-chips"><legend>{{icon:tag}}Budget</legend><label><input type="radio" name="msf1-b" checked> Under €8k</label><label><input type="radio" name="msf1-b"> €8k–€20k</label><label><input type="radio" name="msf1-b"> €20k+</label><label><input type="radio" name="msf1-b"> Not sure yet</label></fieldset>
    <fieldset class="msf1-chips"><legend>{{icon:rocket-launch}}Launch</legend><label><input type="radio" name="msf1-w" checked> Within 2 months</label><label><input type="radio" name="msf1-w"> 3–6 months</label><label><input type="radio" name="msf1-w"> Flexible</label></fieldset>
    <button class="cl-btn msf1-go" type="button" data-next>Continue {{icon:arrow-right:regular}}</button>
  </div>
  <div class="msf1-step" data-pct="85">
    <h3 data-h tabindex="-1">Where should we send your proposal?</h3>
    ${field('msf1', 'msf1-n', 'Full name ' + req, 'required autocomplete="name" autocapitalize="words" spellcheck="false" data-req="Add your name for the proposal."')}
    ${field('msf1', 'msf1-e', 'Work email ' + req, 'type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" data-req="Add your email: the proposal goes there." data-bad="Add the full email, like eva@company.com."')}
    ${field('msf1', 'msf1-p', 'Phone ' + opt, 'type="tel" autocomplete="tel" inputmode="tel" data-bad="That number looks short, include the area code."', { why: 'Only if you prefer a call to an email.' })}
    <button class="cl-btn msf1-go" type="button" data-submit>Send me the proposal {{icon:arrow-right:regular}}</button>
    <p class="msf1-micro">{{icon:receipt}}Written proposal with a fixed price within 2 working days</p>
  </div>
  <div class="msf1-step" data-final data-pct="100">
    <span class="cl-icon-tile is-solid msf1-badge">{{icon:check:bold}}</span>
    <h3 data-h tabindex="-1">Thanks, it's with our team</h3>
    <p>We'll send a proposal for your <strong data-echo="service" data-empty="project"></strong> within 2 working days.</p>
    <button class="msf1-link" type="button" data-restart>Start again</button>
  </div>
  <button class="msf1-back msf1-link" type="button" data-back hidden>{{icon:arrow-left:regular}}Back</button>
</form>`),
        css: `
.msf1 [hidden]{display:none!important}
.msf1{position:relative;max-width:520px;min-height:500px;padding:24px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);color:var(--ink);box-shadow:var(--shadow-1)}
.msf1-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.msf1-title{display:flex;align-items:center;gap:8px;margin:0;font-size:14px;font-weight:600;color:var(--ink-2)}
.msf1-title .cl-icon{width:18px;height:18px}
.msf1-count{margin:0;font:500 13px/1 var(--font-mono);color:var(--ink-2)}
.msf1-bar{height:5px;margin:12px 0 20px;border-radius:var(--radius-pill);background:var(--surface-2);overflow:hidden}
.msf1-bar span{display:block;height:100%;width:0;background:var(--accent);transition:width .35s var(--ease-out)}
.msf1-step h3{margin:0 0 16px;font:var(--display-weight) 24px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.msf1-step h3:focus{outline:none}
.msf1-step:not([hidden]){animation:msf1-in .22s var(--ease-out)}
@keyframes msf1-in{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:none}}
.msf1-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.msf1-opts button{display:grid;gap:4px;justify-items:start;text-align:left;min-height:84px;padding:14px 16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--paper);color:var(--ink);cursor:pointer;transition:border-color .2s,background-color .2s}
.msf1-opts .cl-icon{width:26px;height:26px;margin-bottom:6px}
.msf1-opts b{font-size:16px;font-weight:600}
.msf1-opts small{font-size:13px;color:var(--ink-2)}
.msf1-opts button:hover{border-color:var(--ink-3)}
.msf1-opts button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent)}
.msf1-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px;padding:0;border:0}
.msf1-chips legend{display:flex;align-items:center;gap:6px;margin-bottom:8px;font-size:15px;font-weight:600}
.msf1-chips legend .cl-icon{width:18px;height:18px}
.msf1-chips label{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-pill);font-size:15px;cursor:pointer}
.msf1-chips label:has(input:checked){border-color:var(--accent);background:var(--accent-soft)}
.msf1-chips label:has(input:focus-visible){outline:2px solid var(--accent);outline-offset:2px}
.msf1-chips input{accent-color:var(--accent)}
.msf1-f{display:grid;gap:6px;margin-bottom:12px}
.msf1-f label{font-size:15px}
.msf1-req{color:var(--danger-ink)}
.msf1-opt{font-size:14px;color:var(--ink-2)}
.msf1-why{margin:0;font-size:13px;color:var(--ink-2)}
${fieldCss('msf1', 50)}
.msf1-go{width:100%;min-height:54px}
.msf1-micro{display:flex;align-items:center;justify-content:center;gap:6px;margin:8px 0 0;font-size:13px;color:var(--ink-2);text-align:center}
.msf1-micro .cl-icon{width:16px;height:16px}
.msf1-badge{margin-bottom:12px}
.msf1-link{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 4px;border:0;background:none;color:var(--ink-2);text-decoration:underline;text-underline-offset:3px;cursor:pointer;font:400 15px/1 var(--font-text)}
.msf1-link .cl-icon{width:16px;height:16px;color:inherit}
.msf1-back{margin-top:8px;text-decoration:none}
.msf1 button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:420px){.msf1{padding:18px}.msf1-opts button{min-height:72px}}`,
        js: stepJs('msf1')
      },
      {
        id: 'multi-step-form-quiz-funnel',
        name: 'Quiz funnel, one question per screen',
        note: 'Noom-style product finder (PS-016): no navigation, tap to advance, a reinforcement screen, opt-in before the result with the value stated, then a personal result and offer.',
        tags: ['quiz funnel', 'e-commerce', 'DTC'],
        html: r('msf2', `
<form class="msf2" novalidate aria-label="Running shoe finder">
  <div class="msf2-top"><span class="cl-logo" data-style="7">STRIDE</span><div class="msf2-bar" aria-hidden="true"><span></span></div></div>
  <p class="msf2-live cl-sr" role="status" aria-live="polite"></p>
  <div class="msf2-step" data-pct="22" data-key="where">
    <p class="msf2-q">Question 1</p>
    <h3 data-h tabindex="-1">Where do you run most?</h3>
    <div class="msf2-opts" role="group" aria-label="Surface">
      <button type="button" data-pick="Road" aria-pressed="false">{{icon:road-horizon}}Roads and pavement</button>
      <button type="button" data-pick="Trail" aria-pressed="false">{{icon:mountains}}Trails and gravel</button>
      <button type="button" data-pick="Treadmill" aria-pressed="false">{{icon:person-simple-run}}Treadmill</button>
      <button type="button" data-pick="Mixed" aria-pressed="false">{{icon:shuffle}}A bit of everything</button>
    </div>
  </div>
  <div class="msf2-step" data-pct="45" data-key="km">
    <p class="msf2-q">Question 2</p>
    <h3 data-h tabindex="-1">How far in a typical week?</h3>
    <div class="msf2-opts" role="group" aria-label="Weekly distance">
      <button type="button" data-pick="under 10 km" aria-pressed="false">Under 10 km</button>
      <button type="button" data-pick="10–30 km" aria-pressed="false">10–30 km</button>
      <button type="button" data-pick="30 km+" aria-pressed="false">More than 30 km</button>
    </div>
  </div>
  <div class="msf2-step msf2-boost" data-pct="58">
    <span class="cl-icon-tile msf2-tile">{{icon:sparkle}}</span>
    <h3 data-h tabindex="-1">Good. Two more and we'll <span class="cl-mark">match your stride</span>.</h3>
    <p>Most runners pick shoes by looks or size. Your answers on surface and distance narrow 64 models down to a handful.</p>
    <button class="cl-btn msf2-go" type="button" data-next>Continue {{icon:arrow-right:regular}}</button>
  </div>
  <div class="msf2-step" data-pct="72" data-key="pain">
    <p class="msf2-q">Question 3</p>
    <h3 data-h tabindex="-1">Anything hurt after a long run?</h3>
    <div class="msf2-opts" role="group" aria-label="Pain">
      <button type="button" data-pick="knees" aria-pressed="false">Knees</button>
      <button type="button" data-pick="shins" aria-pressed="false">Shins</button>
      <button type="button" data-pick="arches" aria-pressed="false">Feet or arches</button>
      <button type="button" data-pick="nothing" aria-pressed="false">Nothing, I feel fine</button>
    </div>
  </div>
  <div class="msf2-step" data-pct="90">
    <h3 data-h tabindex="-1">Your 3 matches are ready</h3>
    <p class="msf2-val">We'll email your shortlist with sizes that fit and a code for free 60-day returns.</p>
    ${field('msf2', 'msf2-e', 'Email ' + req, 'type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" enterkeyhint="go" data-req="Add your email to see and save your matches." data-bad="Add the full email, like alex@mail.com."')}
    <button class="cl-btn msf2-go" type="button" data-submit data-busy="Matching your answers…">Show my matches {{icon:arrow-right:regular}}</button>
    <p class="msf2-micro">One email with your results, then running tips twice a month.</p>
  </div>
  <div class="msf2-step" data-final data-pct="100">
    <p class="msf2-q">Your best match</p>
    <h3 data-h tabindex="-1">Road Glide 3, cushioned daily trainer</h3>
    <div class="msf2-res"><div class="cl-product cl-feature">{{photo:p-sneaker|The Road Glide 3 running shoe in white and grey}}</div><p>For <span data-echo="where"></span> running at <span data-echo="km"></span> a week, with extra foam where <span data-echo="pain" data-empty="you land"></span> takes the load.</p></div>
    <a class="cl-btn msf2-go" href="#">See Road Glide 3 · €149 {{icon:arrow-right:regular}}</a>
    <button class="msf2-link" type="button" data-restart>Retake the quiz</button>
  </div>
  <button class="msf2-link msf2-back" type="button" data-back hidden>{{icon:arrow-left:regular}}Back</button>
</form>`),
        css: `
.msf2 [hidden]{display:none!important}
.msf2{max-width:560px;min-height:560px;margin:0 auto;padding:20px 20px 24px;border-radius:var(--radius-l);background:var(--paper);color:var(--ink);text-align:center}
.msf2-top{display:grid;justify-items:center;gap:14px;margin-bottom:28px}
.msf2-top .cl-logo{color:var(--ink)}
.msf2-bar{width:100%;height:6px;border-radius:var(--radius-pill);background:var(--surface-2);overflow:hidden}
.msf2-bar span{display:block;height:100%;width:0;background:var(--accent);transition:width .35s var(--ease-out)}
.msf2-q{margin:0 0 6px;font:500 12px/1 var(--font-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--ink-2)}
.msf2-step h3{margin:0 0 22px;font:var(--display-weight) clamp(26px,4vw,34px)/1.1 var(--font-display);letter-spacing:var(--display-tracking)}
.msf2-step h3:focus{outline:none}
.msf2-step:not([hidden]){animation:msf2-in .25s var(--ease-out)}
@keyframes msf2-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.msf2-opts{display:grid;gap:10px;max-width:460px;margin:0 auto}
.msf2-opts button{display:flex;align-items:center;justify-content:center;gap:10px;min-height:60px;padding:0 20px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);font:600 17px/1.2 var(--font-text);cursor:pointer;transition:border-color .2s,background-color .2s}
.msf2-opts .cl-icon{width:22px;height:22px;color:inherit}
.msf2-opts button:hover{border-color:var(--ink-3)}
.msf2-opts button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent);color:var(--accent-ink)}
.msf2-tile{margin-bottom:14px}
.msf2-boost p,.msf2-val{margin:0 auto 22px;max-width:42ch;font-size:17px;color:var(--ink-2)}
.msf2-f{display:grid;gap:6px;margin:0 auto 14px;max-width:420px;text-align:left}
.msf2-f label{font-size:15px}
.msf2-req{color:var(--danger-ink)}
${fieldCss('msf2', 56)}
.msf2-in>input{font-size:17px}
.msf2-go{width:min(100%,420px);min-height:60px;font-size:17px}
.msf2-micro{margin:10px 0 0;font-size:13px;color:var(--ink-2)}
.msf2-res{display:grid;grid-template-columns:120px 1fr;gap:18px;align-items:center;margin:0 auto 22px;max-width:440px;text-align:left;font-size:16px;color:var(--ink-2)}
.msf2-link{display:flex;align-items:center;justify-content:center;gap:6px;margin:8px auto 0;min-height:44px;padding:0 8px;border:0;background:none;color:var(--ink-2);text-decoration:underline;cursor:pointer;font:400 15px/1 var(--font-text)}
.msf2-back{text-decoration:none}
.msf2-link .cl-icon{width:16px;height:16px;color:inherit}
.msf2 button:focus-visible,.msf2 a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}`,
        js: stepJs('msf2')
      },
      {
        id: 'multi-step-form-yes-no',
        name: 'Yes/No first step with a branch',
        note: 'PO-013 inline: one question and two equal buttons; "No" is respected and routed to a useful alternative instead of a guilt line. Solar installer.',
        tags: ['energy', 'home services', 'branching'],
        html: r('msf3', `
<form class="msf3" novalidate aria-label="Solar savings check">
  <div class="msf3-bar" aria-hidden="true"><span></span></div>
  <p class="msf3-live cl-sr" role="status" aria-live="polite"></p>
  <div class="msf3-step" data-pct="10">
    <div class="cl-photo msf3-photo">{{photo:s-architecture|Terraced houses with solar panels on south-facing roofs in Bristol}}</div>
    <p class="msf3-kick">{{icon:sun}}Free solar savings check · 40 seconds</p>
    <h3 data-h tabindex="-1">Do you own the home you live in?</h3>
    <div class="msf3-yn" role="group" aria-label="Home ownership">
      <button type="button" data-pick="yes" class="cl-btn msf3-yes" aria-pressed="false">{{icon:house-line}}Yes, I own it</button>
      <button type="button" data-pick="no" data-goto="4" class="cl-btn is-ghost msf3-no" aria-pressed="false">{{icon:key}}No, I rent</button>
    </div>
  </div>
  <div class="msf3-step" data-pct="45">
    <h3 data-h tabindex="-1">What's your postcode?</h3>
    <p class="msf3-hint">We check your roof's direction and local sunshine hours.</p>
    ${field('msf3', 'msf3-z', 'Postcode ' + req, 'required autocomplete="postal-code" autocapitalize="characters" spellcheck="false" enterkeyhint="next" data-min="5" data-req="Add your postcode to check your roof." data-bad="Add the full postcode, like BS3 4LQ."', { icon: '{{icon:map-pin}}' })}
    <button class="cl-btn msf3-go" type="button" data-next>Next {{icon:arrow-right:regular}}</button>
  </div>
  <div class="msf3-step" data-pct="70" data-key="bill">
    <h3 data-h tabindex="-1">Roughly, your monthly electricity bill?</h3>
    <div class="msf3-opts" role="group" aria-label="Monthly bill">
      <button type="button" data-pick="under £80" aria-pressed="false">{{icon:lightning}}Under £80</button><button type="button" data-pick="£80–£150" aria-pressed="false">{{icon:lightning}}£80–£150</button><button type="button" data-pick="over £150" aria-pressed="false">{{icon:lightning}}Over £150</button>
    </div>
  </div>
  <div class="msf3-step" data-pct="90">
    <h3 data-h tabindex="-1">Where should we send your savings estimate?</h3>
    ${field('msf3', 'msf3-e', 'Email ' + req, 'type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" enterkeyhint="send" data-req="Add your email for the estimate." data-bad="Add the full email, like sam@mail.co.uk."')}
    <button class="cl-btn msf3-go" type="button" data-submit>Email my estimate {{icon:arrow-right:regular}}</button>
    <p class="msf3-micro">{{icon:file-text}}PDF with panel layout, cost and payback year. No sales call unless you ask.</p>
  </div>
  <div class="msf3-step" data-aside data-pct="60">
    <h3 data-h tabindex="-1">Solar needs the owner's sign-off. Want the renter's guide instead?</h3>
    <p class="msf3-hint">Nine changes renters can make without asking the landlord, with typical savings for each.</p>
    ${field('msf3', 'msf3-e2', 'Email ' + req, 'type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" data-req="Add your email for the guide." data-bad="Add the full email, like sam@mail.co.uk."')}
    <button class="cl-btn msf3-go" type="button" data-submit>Send me the renter's guide {{icon:arrow-right:regular}}</button>
    <button class="msf3-link" type="button" data-restart>No thanks</button>
  </div>
  <div class="msf3-step" data-final data-pct="100">
    <span class="cl-icon-tile is-solid msf3-badge">{{icon:check:bold}}</span>
    <h3 data-h tabindex="-1">On its way to your inbox</h3>
    <p class="msf3-hint">Check your email in the next few minutes.</p>
    <button class="msf3-link" type="button" data-restart>Start over</button>
  </div>
  <button class="msf3-link msf3-back" type="button" data-back hidden>{{icon:arrow-left:regular}}Back</button>
</form>`),
        css: `
.msf3 [hidden]{display:none!important}
.msf3{max-width:480px;min-height:400px;padding:0 0 20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);box-shadow:var(--shadow-2);overflow:hidden}
.msf3-bar{height:4px;background:var(--surface-2)}
.msf3-bar span{display:block;height:100%;width:0;background:var(--positive);transition:width .35s var(--ease-out)}
.msf3-step{padding:24px 24px 0}
.msf3-photo{aspect-ratio:21/9;margin:-24px -24px 20px;border-radius:0}
.msf3-kick{display:flex;align-items:center;gap:6px;margin:0 0 8px;font-size:13px;font-weight:600;color:var(--positive-ink)}
.msf3-kick .cl-icon{width:18px;height:18px;color:inherit}
.msf3-step h3{margin:0 0 18px;font:var(--display-weight) 24px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.msf3-step h3:focus{outline:none}
.msf3-hint{margin:-8px 0 16px;font-size:15px;color:var(--ink-2)}
.msf3-yn{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.msf3-yn .cl-btn{padding:0 14px}
.msf3-yn .cl-icon{width:20px;height:20px}
.msf3-opts{display:grid;gap:8px}
.msf3-opts button{display:flex;align-items:center;gap:10px;min-height:52px;padding:0 18px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);font:600 16px/1 var(--font-text);text-align:left;cursor:pointer;transition:border-color .2s}
.msf3-opts button:hover{border-color:var(--ink-3)}
.msf3-opts .cl-icon{width:20px;height:20px}
.msf3-opts button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent)}
.msf3-f{display:grid;gap:6px;margin-bottom:12px}
.msf3-f label{font-size:15px}
.msf3-req{color:var(--danger-ink)}
${fieldCss('msf3')}
.msf3-in>input{font-size:17px}
.msf3-go{width:100%}
.msf3-micro{display:flex;align-items:flex-start;gap:6px;margin:8px 0 0;font-size:13px;color:var(--ink-2)}
.msf3-micro .cl-icon{width:16px;height:16px}
.msf3-badge{margin-bottom:14px}
.msf3-link{display:flex;align-items:center;gap:6px;min-height:44px;margin:6px 24px 0;padding:0;border:0;background:none;color:var(--ink-2);text-decoration:underline;cursor:pointer;font:400 15px/1 var(--font-text)}
.msf3-back{text-decoration:none}
.msf3-link .cl-icon{width:16px;height:16px;color:inherit}
.msf3-step .msf3-link{margin:6px 0 0}
.msf3 button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`,
        js: stepJs('msf3')
      },
      {
        id: 'multi-step-form-insurance-cards',
        name: 'Illustrated cards with named stepper',
        note: 'Pet insurance quote: illustrated choice cards first, a labelled stepper (About your pet · Where you live · Your quote), postcode explained, phone optional on the last step.',
        tags: ['insurance', 'finance', 'B2C'],
        html: r('msf4', `
<form class="msf4" novalidate aria-label="Pet insurance quote">
  <ol class="msf4-dots" aria-label="Progress"><li data-dot="0">About your pet</li><li data-dot="1">Where you live</li><li data-dot="2">Your quote</li></ol>
  <p class="msf4-live cl-sr" role="status" aria-live="polite"></p>
  <div class="msf4-step" data-dot="0" data-key="pet">
    <h3 data-h tabindex="-1">Who are we covering?</h3>
    <div class="msf4-opts" role="group" aria-label="Pet type">
      <button type="button" data-pick="dog" aria-pressed="false" class="cl-spot">{{icon:dog}}A dog</button>
      <button type="button" data-pick="cat" aria-pressed="false" class="cl-spot">{{icon:cat}}A cat</button>
    </div>
  </div>
  <div class="msf4-step" data-dot="0">
    <h3 data-h tabindex="-1">Tell us about your <span data-echo="pet" data-empty="pet"></span></h3>
    ${field('msf4', 'msf4-pn', 'Pet\'s name ' + req, 'required autocapitalize="words" spellcheck="false" autocomplete="off" data-req="Add your pet\'s name for the policy."', { icon: '{{icon:paw-print}}' })}
    <fieldset class="msf4-age"><legend>Age</legend><label><input type="radio" name="msf4-a" checked> Under 1</label><label><input type="radio" name="msf4-a"> 1–4</label><label><input type="radio" name="msf4-a"> 5–8</label><label><input type="radio" name="msf4-a"> 9+</label></fieldset>
    <button class="cl-btn msf4-go" type="button" data-next>Next: where you live {{icon:arrow-right:regular}}</button>
  </div>
  <div class="msf4-step" data-dot="1">
    <h3 data-h tabindex="-1">Where do you live?</h3>
    ${field('msf4', 'msf4-z', 'Postcode ' + req, 'required autocomplete="postal-code" autocapitalize="characters" spellcheck="false" data-min="5" data-req="Add your postcode to price the cover." data-bad="Add the full postcode, like M14 5RX."', { why: 'Vet fees vary by area; it changes the price by up to a third.', icon: '{{icon:map-pin}}' })}
    <button class="cl-btn msf4-go" type="button" data-next>Next: your quote {{icon:arrow-right:regular}}</button>
  </div>
  <div class="msf4-step" data-dot="2">
    <h3 data-h tabindex="-1">Where should we send the quote?</h3>
    ${field('msf4', 'msf4-e', 'Email ' + req, 'type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" data-req="Add your email: the quote is saved there for 30 days." data-bad="Add the full email, like jo@mail.com."')}
    ${field('msf4', 'msf4-t', 'Mobile ' + opt, 'type="tel" autocomplete="tel" inputmode="tel" data-bad="That number looks short."', { why: 'Only if you want a text when the quote is ready.' })}
    <button class="cl-btn msf4-go" type="button" data-submit data-busy="Pricing 3 levels of cover…">See my 3 quotes {{icon:arrow-right:regular}}</button>
  </div>
  <div class="msf4-step" data-dot="3" data-final>
    <h3 data-h tabindex="-1">Quotes ready</h3>
    <ul class="msf4-q"><li><b>Essential</b><span>£4,000 vet fees · £11.40/mo</span></li><li class="msf4-pick cl-feature"><b>{{icon:seal-check}}Lifetime</b><span>£8,000 a year, renewed · £18.90/mo</span></li><li><b>Lifetime Plus</b><span>£15,000 a year · £26.10/mo</span></li></ul>
    <button class="msf4-link" type="button" data-restart>Start a new quote</button>
  </div>
  <button class="msf4-link msf4-back" type="button" data-back hidden>{{icon:arrow-left:regular}}Back</button>
</form>`),
        css: `
.msf4 [hidden]{display:none!important}
.msf4{max-width:540px;min-height:520px;padding:24px;border-radius:var(--radius-l);background:var(--surface-2);color:var(--ink)}
.msf4-dots{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 22px;padding:0;list-style:none}
.msf4-dots li{display:grid;gap:6px;font-size:13px;color:var(--ink-2)}
.msf4-dots li::before{content:"";height:4px;border-radius:var(--radius-pill);background:var(--line)}
.msf4-dots li.msf4-on{color:var(--ink);font-weight:600}
.msf4-dots li.msf4-on::before,.msf4-dots li.msf4-past::before{background:var(--accent)}
.msf4-step h3{margin:0 0 16px;font:var(--display-weight) 24px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.msf4-step h3:focus{outline:none}
.msf4-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.msf4-opts button{display:grid;justify-items:center;align-content:center;gap:12px;min-height:150px;padding:20px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);color:var(--ink);font:var(--display-weight) 19px/1 var(--font-display);cursor:pointer;box-shadow:var(--shadow-1);transition:border-color .2s,transform .3s var(--ease-out)}
.msf4-opts .cl-icon{width:60px;height:60px}
.msf4-opts button:hover{border-color:var(--ink-3);transform:translateY(-2px)}
.msf4-opts button[aria-pressed="true"]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.msf4-age{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 16px;padding:0;border:0}
.msf4-age legend{margin-bottom:8px;font-size:15px}
.msf4-age label{display:grid;place-items:center;min-height:48px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);font-size:15px;cursor:pointer;position:relative}
.msf4-age input{position:absolute;opacity:0}
.msf4-age label:has(input:checked){border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);font-weight:600}
.msf4-age label:has(input:focus-visible){outline:2px solid var(--accent);outline-offset:2px}
.msf4-f{display:grid;gap:6px;margin-bottom:14px}
.msf4-f label{font-size:15px}
.msf4-req{color:var(--danger-ink)}
.msf4-opt{font-size:14px;color:var(--ink-2)}
.msf4-why{margin:0;font-size:13px;color:var(--ink-2)}
${fieldCss('msf4')}
.msf4-in>input{background:var(--surface)}
.msf4-go{width:100%;min-height:54px}
.msf4-q{margin:0 0 12px;padding:0;list-style:none;display:grid;gap:10px}
.msf4-q li{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px 12px;padding:14px 16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);font-size:15px}
.msf4-q b{display:flex;align-items:center;gap:6px;font-weight:600}
.msf4-q b .cl-icon{width:18px;height:18px}
.msf4-q span{color:var(--ink-2)}
.msf4-q .msf4-pick{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.msf4-link{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:var(--ink-2);text-decoration:underline;cursor:pointer;font:400 15px/1 var(--font-text)}
.msf4-back{text-decoration:none}
.msf4-link .cl-icon{width:16px;height:16px;color:inherit}
.msf4 button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:420px){.msf4{padding:16px}.msf4-dots li{font-size:11px}.msf4-opts button{min-height:120px}}`,
        js: stepJs('msf4')
      },
      {
        id: 'multi-step-form-configurator',
        name: 'Configurator with live price',
        note: 'House cleaning price builder (IP-017): each tap updates a live estimate beside the steps, so the contact step reads as "lock this price", not "give us your data".',
        tags: ['home services', 'configurator', 'pricing'],
        html: r('msf5', `
<form class="msf5" novalidate aria-label="Cleaning price builder">
  <div class="msf5-main">
    <p class="msf5-count" aria-hidden="true"></p>
    <p class="msf5-live cl-sr" role="status" aria-live="polite"></p>
    <div class="msf5-step" data-key="rooms">
      <h3 data-h tabindex="-1">How many bedrooms?</h3>
      <div class="msf5-seg" role="group" aria-label="Bedrooms">
        <button type="button" data-pick="1" data-stay aria-pressed="false">1</button><button type="button" data-pick="2" data-stay aria-pressed="true">2</button><button type="button" data-pick="3" data-stay aria-pressed="false">3</button><button type="button" data-pick="4+" data-stay aria-pressed="false">4+</button>
      </div>
      <button class="cl-btn msf5-go" type="button" data-next>Next: how often {{icon:arrow-right:regular}}</button>
    </div>
    <div class="msf5-step" data-key="freq">
      <h3 data-h tabindex="-1">How often?</h3>
      <div class="msf5-list" role="group" aria-label="Frequency">
        <button type="button" data-pick="Weekly" data-stay aria-pressed="false">{{icon:calendar-check}}<b>Weekly</b><span>Same cleaner every time · save 20%</span></button>
        <button type="button" data-pick="Fortnightly" data-stay aria-pressed="true">{{icon:arrows-clockwise}}<b>Fortnightly</b><span>Our most booked · save 10%</span></button>
        <button type="button" data-pick="One-off" data-stay aria-pressed="false">{{icon:sparkle}}<b>One-off deep clean</b><span>Includes oven and inside windows</span></button>
      </div>
      <button class="cl-btn msf5-go" type="button" data-next>Next: lock my price {{icon:arrow-right:regular}}</button>
    </div>
    <div class="msf5-step">
      <h3 data-h tabindex="-1">Lock this price for 7 days</h3>
      ${field('msf5', 'msf5-z', 'Postcode ' + req, 'required autocomplete="postal-code" autocapitalize="characters" spellcheck="false" data-min="5" data-req="Add your postcode to check a cleaner is free near you." data-bad="Add the full postcode, like SW4 7AA."', { icon: '{{icon:map-pin}}' })}
      ${field('msf5', 'msf5-e', 'Email ' + req, 'type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" data-req="Add your email to save the price." data-bad="Add the full email, like mo@mail.com."')}
      <button class="cl-btn msf5-go" type="button" data-submit data-busy="Checking cleaners near you…">{{icon:lock-simple}}Lock my price</button>
    </div>
    <div class="msf5-step" data-final>
      <span class="cl-icon-tile is-solid msf5-badge">{{icon:check:bold}}</span>
      <h3 data-h tabindex="-1">Price locked until next Saturday</h3>
      <p>Two cleaners near you have Thursday slots. We've emailed both profiles.</p>
      <button class="msf5-link" type="button" data-restart>Change my clean</button>
    </div>
    <button class="msf5-link msf5-back" type="button" data-back hidden>{{icon:arrow-left:regular}}Back</button>
  </div>
  <aside class="msf5-est" aria-label="Your estimate">
    <div class="cl-photo msf5-photo">{{photo:s-living|A freshly cleaned living room with the cushions plumped}}</div>
    <p>Your estimate</p>
    <strong class="msf5-price cl-tnum">£58</strong>
    <span class="msf5-per">per clean</span>
    <dl><dt>Bedrooms</dt><dd data-echo="rooms" data-empty="2"></dd><dt>Frequency</dt><dd data-echo="freq" data-empty="Fortnightly"></dd></dl>
    <small>{{icon:shield-check}}Insured cleaners · supplies included · skip or cancel any clean with 48 h notice</small>
  </aside>
</form>`),
        css: `
.msf5 [hidden]{display:none!important}
.msf5{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(200px,1fr);max-width:760px;min-height:430px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);color:var(--ink);overflow:hidden}
.msf5-main{padding:24px}
.msf5-count{margin:0 0 10px;font:500 13px/1 var(--font-mono);color:var(--ink-2)}
.msf5-step h3{margin:0 0 16px;font:var(--display-weight) 24px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.msf5-step h3:focus{outline:none}
.msf5-seg{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--hairline);border-radius:var(--radius-s);overflow:hidden;margin-bottom:18px}
.msf5-seg button{min-height:64px;border:0;border-right:1px solid var(--line);background:var(--paper);color:var(--ink);font:var(--display-weight) 22px/1 var(--font-display);cursor:pointer;transition:background-color .2s}
.msf5-seg button:last-child{border-right:0}
.msf5-seg button[aria-pressed="true"]{background:var(--accent);color:var(--accent-ink)}
.msf5-list{display:grid;gap:8px;margin-bottom:18px}
.msf5-list button{display:grid;grid-template-columns:28px 1fr;column-gap:12px;align-items:center;text-align:left;min-height:64px;padding:10px 16px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);cursor:pointer;transition:border-color .2s}
.msf5-list .cl-icon{grid-row:span 2;width:24px;height:24px}
.msf5-list b{font-weight:600}
.msf5-list span{font-size:14px;color:var(--ink-2)}
.msf5-list button[aria-pressed="true"]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);background:var(--accent-soft)}
.msf5-f{display:grid;gap:6px;margin-bottom:12px}
.msf5-f label{font-size:15px}
.msf5-req{color:var(--danger-ink)}
${fieldCss('msf5', 50)}
.msf5-go{width:100%}
.msf5-badge{margin-bottom:12px}
.msf5-link{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:var(--ink-2);text-decoration:underline;cursor:pointer;font:400 15px/1 var(--font-text)}
.msf5-back{text-decoration:none}
.msf5-link .cl-icon{width:16px;height:16px;color:inherit}
.msf5-est{display:flex;flex-direction:column;padding:16px 24px 24px;background:var(--surface-2);color:var(--ink)}
.msf5-photo{aspect-ratio:16/9;margin-bottom:16px;border-radius:var(--radius-s)}
.msf5-est p{margin:0;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-2)}
.msf5-price{margin-top:6px;font:var(--display-weight) 52px/1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--em)}
.msf5-per{font-size:14px;color:var(--ink-2)}
.msf5-est dl{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;margin:20px 0;font-size:14px}
.msf5-est dt{color:var(--ink-2)}
.msf5-est dd{margin:0;font-weight:600}
.msf5-est small{display:flex;gap:6px;margin-top:auto;font-size:13px;color:var(--ink-2)}
.msf5-est small .cl-icon{width:16px;height:16px}
.msf5 button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:640px){.msf5{grid-template-columns:1fr}.msf5-est{order:-1;padding:16px 20px;display:grid;grid-template-columns:auto 1fr;align-items:baseline;column-gap:10px}.msf5-est dl,.msf5-est small,.msf5-photo{display:none}.msf5-est p{grid-column:1/-1}}`,
        js: stepJs('msf5', `
const price = root.querySelector('.msf5-price');
const base = { '1': 44, '2': 58, '3': 72, '4+': 88 };
const off = { Weekly: 0.8, Fortnightly: 0.9, 'One-off': 1.6 };
let rooms = '2', freq = 'Fortnightly';
const calc = () => { price.textContent = '£' + Math.round(base[rooms] * off[freq] / 0.9); };
root.querySelectorAll('.msf5-seg button').forEach((b) => b.addEventListener('click', () => { rooms = b.dataset.pick; calc(); }));
root.querySelectorAll('.msf5-list button').forEach((b) => b.addEventListener('click', () => { freq = b.dataset.pick; calc(); }));
root.querySelectorAll('[data-restart]').forEach((b) => b.addEventListener('click', () => setTimeout(() => { rooms = '2'; freq = 'Fortnightly'; calc(); root.querySelectorAll('.msf5-seg button')[1].setAttribute('aria-pressed','true'); root.querySelectorAll('.msf5-list button')[1].setAttribute('aria-pressed','true'); })));
calc();`)
      },
      {
        id: 'multi-step-form-mobile-screens',
        name: 'Mobile one-question screens',
        note: 'Removals quote at 390 px (MO-013): back arrow + bar in a fixed header, chips for dates, the postcode with numeric-friendly hints and a full-width Continue right under the field.',
        tags: ['mobile', 'local services', 'quote'],
        html: r('msf6', `
<div class="msf6-wrap">
<form class="msf6" novalidate aria-label="Moving quote">
  <header class="msf6-head"><button class="msf6-back" type="button" data-back hidden aria-label="Back to previous question">{{icon:arrow-left:regular}}</button><div class="msf6-bar" aria-hidden="true"><span></span></div><span class="msf6-count" aria-hidden="true"></span></header>
  <p class="msf6-live cl-sr" role="status" aria-live="polite"></p>
  <div class="msf6-step" data-pct="25" data-key="when">
    <div class="cl-photo msf6-photo">{{photo:s-living|Boxes packed and labelled in a living room on moving day}}</div>
    <h3 data-h tabindex="-1">When are you moving?</h3>
    <div class="msf6-opts" role="group" aria-label="Moving date">
      <button type="button" data-pick="this month" aria-pressed="false">{{icon:calendar-check}}This month</button><button type="button" data-pick="next month" aria-pressed="false">{{icon:calendar-blank}}Next month</button><button type="button" data-pick="in 2–3 months" aria-pressed="false">{{icon:calendar-dots}}In 2–3 months</button><button type="button" data-pick="not sure" aria-pressed="false">{{icon:question}}Not sure yet</button>
    </div>
  </div>
  <div class="msf6-step" data-pct="55">
    <h3 data-h tabindex="-1">Moving from which postcode?</h3>
    ${field('msf6', 'msf6-z', 'Current postcode ' + req, 'required autocomplete="postal-code" autocapitalize="characters" spellcheck="false" enterkeyhint="next" data-min="5" data-req="Add the postcode you are moving from." data-bad="Add the full postcode, like LS6 2AB."', { icon: '{{icon:map-pin}}' })}
    <button class="cl-btn msf6-go" type="button" data-next>Continue {{icon:arrow-right:regular}}</button>
  </div>
  <div class="msf6-step" data-pct="80" data-key="size">
    <h3 data-h tabindex="-1">How big is the home?</h3>
    <div class="msf6-opts" role="group" aria-label="Home size">
      <button type="button" data-pick="studio" aria-pressed="false">{{icon:house-line}}Studio or 1 bed</button><button type="button" data-pick="2–3 bed" aria-pressed="false">{{icon:house}}2–3 bedrooms</button><button type="button" data-pick="4+ bed" aria-pressed="false">{{icon:buildings}}4+ bedrooms</button>
    </div>
  </div>
  <div class="msf6-step" data-pct="95">
    <h3 data-h tabindex="-1">Where should we send 3 quotes?</h3>
    ${field('msf6', 'msf6-e', 'Email ' + req, 'type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" enterkeyhint="send" data-req="Add your email for the quotes." data-bad="Add the full email, like ali@mail.com."')}
    <button class="cl-btn msf6-go" type="button" data-submit>Get my 3 quotes {{icon:arrow-right:regular}}</button>
    <p class="msf6-micro">{{icon:truck}}From vetted local movers · usually within 2 hours</p>
  </div>
  <div class="msf6-step" data-final data-pct="100">
    <span class="cl-icon-tile is-solid msf6-badge">{{icon:check:bold}}</span>
    <h3 data-h tabindex="-1">Done. Quotes are on their way</h3>
    <p class="msf6-micro">For a <span data-echo="size"></span> move <span data-echo="when"></span>.</p>
    <button class="cl-btn is-ghost msf6-go" type="button" data-restart>New quote</button>
  </div>
</form>
</div>`),
        css: `
.msf6 [hidden]{display:none!important}
.msf6-wrap{display:flex;justify-content:center}
.msf6{width:min(100%,390px);min-height:600px;padding:0 16px 24px;border-radius:var(--radius-l);border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.msf6-head{display:grid;grid-template-columns:44px 1fr auto;align-items:center;gap:10px;height:60px}
.msf6-back{width:44px;height:44px;display:grid;place-items:center;border:0;border-radius:50%;background:var(--surface-2);color:var(--ink);cursor:pointer}
.msf6-back .cl-icon{width:20px;height:20px;color:inherit}
.msf6 .msf6-back[hidden]{display:grid!important;visibility:hidden}
.msf6-bar{height:6px;border-radius:var(--radius-pill);background:var(--surface-2);overflow:hidden}
.msf6-bar span{display:block;height:100%;width:0;background:var(--accent);transition:width .35s var(--ease-out)}
.msf6-count{font:500 12px/1 var(--font-mono);color:var(--ink-2)}
.msf6-step{padding-top:20px}
.msf6-photo{aspect-ratio:16/9;margin-bottom:20px}
.msf6-step h3{margin:0 0 20px;font:var(--display-weight) 30px/1.1 var(--font-display);letter-spacing:var(--display-tracking)}
.msf6-step h3:focus{outline:none}
.msf6-opts{display:grid;gap:10px}
.msf6-opts button{display:flex;align-items:center;gap:12px;min-height:64px;padding:0 18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font:600 17px/1.2 var(--font-text);text-align:left;cursor:pointer;transition:border-color .2s}
.msf6-opts .cl-icon{width:24px;height:24px}
.msf6-opts button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent)}
.msf6-f{display:grid;gap:6px;margin-bottom:12px}
.msf6-f label{font-size:15px}
.msf6-req{color:var(--danger-ink)}
${fieldCss('msf6', 56)}
.msf6-in>input{background:var(--surface);font-size:18px;letter-spacing:.02em}
.msf6-go{width:100%;min-height:56px;font-size:17px}
.msf6-micro{display:flex;align-items:center;gap:6px;margin:10px 0 16px;font-size:14px;color:var(--ink-2)}
.msf6-micro .cl-icon{width:18px;height:18px}
.msf6-badge{margin-bottom:14px}
.msf6 button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`,
        js: stepJs('msf6')
      },
      {
        id: 'multi-step-form-application',
        name: 'High-ticket application funnel',
        note: 'Coaching or agency application (IP-037): checkout-style text stepper with the current step in bold, qualifying radios first, the only long text field optional, contact last, booking after.',
        tags: ['high-ticket', 'coaching', 'application'],
        html: r('msf7', `
<form class="msf7" novalidate aria-label="Programme application">
  <header class="msf7-head">
    <span class="cl-avatar" style="--size:48px">{{photo:f-woman-2|Nadia Rahman, Scale Studio founder}}</span>
    <div>
    <p class="msf7-name">Scale Studio · 12-week founder programme · application</p>
    <ol class="msf7-steps" aria-label="Application steps"><li data-dot="0">Your business</li><li data-dot="1">Your goal</li><li data-dot="2">Contact</li></ol>
    </div>
  </header>
  <p class="msf7-live cl-sr" role="status" aria-live="polite"></p>
  <div class="msf7-step" data-dot="0">
    <h3 data-h tabindex="-1">What's your agency's monthly revenue?</h3>
    <div class="msf7-radios" role="group" aria-label="Monthly revenue">
      <button type="button" data-pick="under €20k" aria-pressed="false">Under €20k <small>The programme is not a fit yet: we'll suggest our free course</small></button>
      <button type="button" data-pick="€20k–€80k" aria-pressed="false">€20k–€80k</button>
      <button type="button" data-pick="€80k–€250k" aria-pressed="false">€80k–€250k</button>
      <button type="button" data-pick="€250k+" aria-pressed="false">€250k+</button>
    </div>
  </div>
  <div class="msf7-step" data-dot="1" data-key="goal">
    <h3 data-h tabindex="-1">What would make the next 12 weeks a win?</h3>
    <div class="msf7-radios" role="group" aria-label="Goal">
      <button type="button" data-pick="productised offer" aria-pressed="false">A productised offer I can sell without me</button>
      <button type="button" data-pick="hiring" aria-pressed="false">Hiring a delivery lead</button>
      <button type="button" data-pick="pipeline" aria-pressed="false">A predictable pipeline</button>
    </div>
  </div>
  <div class="msf7-step" data-dot="2">
    <h3 data-h tabindex="-1">Last step: where can we reach you?</h3>
    ${field('msf7', 'msf7-n', 'Full name ' + req, 'required autocomplete="name" autocapitalize="words" spellcheck="false" data-req="Add your name."')}
    ${field('msf7', 'msf7-e', 'Email ' + req, 'type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" data-req="Add your email: the decision comes there." data-bad="Add the full email, like nadia@agency.com."')}
    ${field('msf7', 'msf7-w', 'Agency website ' + opt, 'type="url" autocomplete="url" inputmode="url" spellcheck="false" autocapitalize="off"')}
    <button class="cl-btn msf7-go" type="button" data-submit>Submit my application {{icon:arrow-right:regular}}</button>
    <p class="msf7-micro">{{icon:hourglass-medium}}We review every application within 48 hours. 22 of 40 places left for the March cohort.</p>
  </div>
  <div class="msf7-step" data-dot="3" data-final>
    <span class="cl-icon-tile is-solid msf7-badge">{{icon:check:bold}}</span>
    <h3 data-h tabindex="-1">Application received</h3>
    <p>Next: a 30-minute call with Nadia to check fit for your <strong data-echo="goal" data-empty="goal"></strong> goal.</p>
    <a class="cl-btn msf7-go" href="#">{{icon:calendar-check}}Pick my call time</a>
    <button class="msf7-link" type="button" data-restart>Start over</button>
  </div>
  <button class="msf7-link msf7-back" type="button" data-back hidden>{{icon:arrow-left:regular}}Back</button>
</form>`),
        css: `
.msf7 [hidden]{display:none!important}
.msf7{max-width:620px;min-height:520px;border:1px solid var(--hairline);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);box-shadow:var(--shadow-1)}
.msf7-head{display:flex;align-items:center;gap:14px;padding:18px 24px;border-bottom:1px solid var(--hairline)}
.msf7-name{margin:0 0 8px;font-size:13px;color:var(--ink-2)}
.msf7-steps{display:flex;flex-wrap:wrap;gap:6px 0;margin:0;padding:0;list-style:none;counter-reset:s;font-size:14px;color:var(--ink-2)}
.msf7-steps li{counter-increment:s}
.msf7-steps li::before{content:counter(s) ". "}
.msf7-steps li+li::before{content:"  ·  " counter(s) ". ";white-space:pre}
.msf7-steps .msf7-on{color:var(--ink);font-weight:600}
.msf7-steps .msf7-past{color:var(--positive-ink)}
.msf7-step{padding:22px 24px 0}
.msf7-step h3{margin:0 0 16px;font:var(--display-weight) 24px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.msf7-step h3:focus{outline:none}
.msf7-radios{display:grid;gap:0;border:1px solid var(--line);border-radius:var(--radius-s);overflow:hidden}
.msf7-radios button{display:grid;gap:2px;min-height:56px;padding:12px 16px 12px 46px;border:0;border-bottom:1px solid var(--line);background:var(--surface);color:var(--ink);text-align:left;font:400 16px/1.3 var(--font-text);cursor:pointer;position:relative;transition:background-color .2s}
.msf7-radios button:last-child{border-bottom:0}
.msf7-radios button:hover{background:var(--paper)}
.msf7-radios button::before{content:"";position:absolute;left:16px;top:18px;width:18px;height:18px;border:1px solid var(--ink-3);border-radius:50%;box-sizing:border-box;transition:border-width .2s}
.msf7-radios button[aria-pressed="true"]{background:var(--accent-soft)}
.msf7-radios button[aria-pressed="true"]::before{border:6px solid var(--accent)}
.msf7-radios small{font-size:13px;color:var(--ink-2)}
.msf7-f{display:grid;gap:6px;margin-bottom:12px}
.msf7-f label{font-size:15px}
.msf7-req{color:var(--danger-ink)}
.msf7-opt{font-size:14px;color:var(--ink-2)}
${fieldCss('msf7', 48)}
.msf7-go{width:100%;min-height:54px}
.msf7-micro{display:flex;align-items:flex-start;gap:6px;margin:8px 0 0;font-size:13px;color:var(--ink-2)}
.msf7-micro .cl-icon{width:16px;height:16px;color:var(--em)}
.msf7-badge{margin-bottom:12px}
.msf7-step>p{color:var(--ink-2)}
.msf7-link{display:flex;align-items:center;gap:6px;min-height:44px;margin:4px 24px 12px;padding:0;border:0;background:none;color:var(--ink-2);text-decoration:underline;cursor:pointer;font:400 15px/1 var(--font-text)}
.msf7-back{text-decoration:none}
.msf7-link .cl-icon{width:16px;height:16px;color:inherit}
.msf7-step .msf7-link{margin:6px 0 0}
.msf7 button:focus-visible,.msf7 a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`,
        js: stepJs('msf7')
      },
      {
        id: 'multi-step-form-booking',
        name: 'Booking: service, time, details',
        note: 'Barber or salon booking: tap a service (price + duration shown), tap a slot, then name and mobile for the SMS reminder. A summary column echoes each choice.',
        tags: ['booking', 'local services', 'beauty'],
        html: r('msf8', `
<form class="msf8" novalidate aria-label="Book an appointment">
  <div class="msf8-main">
    <ol class="msf8-tabs" aria-label="Booking steps"><li data-dot="0">Service</li><li data-dot="1">Time</li><li data-dot="2">Details</li></ol>
    <p class="msf8-live cl-sr" role="status" aria-live="polite"></p>
    <div class="msf8-step" data-dot="0" data-key="svc">
      <h3 data-h tabindex="-1">Choose a service</h3>
      <div class="msf8-svc" role="group" aria-label="Service">
        <button type="button" data-pick="Skin fade · 45 min · £28" aria-pressed="false"><b>Skin fade</b><span>{{icon:clock}}45 min</span><em>£28</em></button>
        <button type="button" data-pick="Cut &amp; beard · 60 min · £36" aria-pressed="false"><b>Cut &amp; beard trim</b><span>{{icon:clock}}60 min</span><em>£36</em></button>
        <button type="button" data-pick="Hot towel shave · 30 min · £22" aria-pressed="false"><b>Hot towel shave</b><span>{{icon:clock}}30 min</span><em>£22</em></button>
      </div>
    </div>
    <div class="msf8-step" data-dot="1" data-key="slot">
      <h3 data-h tabindex="-1">Saturday 21 November</h3>
      <div class="msf8-slots" role="group" aria-label="Time">
        <button type="button" data-pick="Sat 21 Nov, 09:15" aria-pressed="false">09:15</button><button type="button" data-pick="Sat 21 Nov, 10:00" aria-pressed="false">10:00</button><button type="button" data-pick="Sat 21 Nov, 11:30" aria-pressed="false">11:30</button><button type="button" data-pick="Sat 21 Nov, 13:45" aria-pressed="false">13:45</button><button type="button" data-pick="Sat 21 Nov, 15:00" aria-pressed="false">15:00</button><button type="button" data-pick="Sat 21 Nov, 16:30" aria-pressed="false">16:30</button>
      </div>
    </div>
    <div class="msf8-step" data-dot="2">
      <h3 data-h tabindex="-1">Your details</h3>
      ${field('msf8', 'msf8-n', 'Name ' + req, 'required autocomplete="name" autocapitalize="words" spellcheck="false" data-req="Add your name for the booking."')}
      ${field('msf8', 'msf8-p', 'Mobile ' + req, 'type="tel" required autocomplete="tel" inputmode="tel" data-req="Add a mobile for the reminder text." data-bad="That number looks short, like 07700 900456."', { why: 'For one reminder text the day before. Nothing else.' })}
      <button class="cl-btn msf8-go" type="button" data-submit>{{icon:calendar-check}}Confirm booking</button>
    </div>
    <div class="msf8-step" data-dot="3" data-final>
      <span class="cl-icon-tile is-solid msf8-badge">{{icon:check:bold}}</span>
      <h3 data-h tabindex="-1">Booked. See you Saturday</h3>
      <p>Pay in the shop. Cancel free up to 12 hours before by replying to the text.</p>
      <button class="msf8-link" type="button" data-restart>Book another</button>
    </div>
    <button class="msf8-link msf8-back" type="button" data-back hidden>{{icon:arrow-left:regular}}Back</button>
  </div>
  <aside class="msf8-sum" aria-label="Your booking">
    <div class="cl-photo msf8-photo">{{photo:f-man-6|Marcus, senior barber at Fade &amp; Co}}</div>
    <p class="msf8-shop">{{icon:map-pin}}Fade &amp; Co · 14 Stokes Croft, Bristol</p>
    <dl><dt>Service</dt><dd data-echo="svc" data-empty="Not chosen yet"></dd><dt>Time</dt><dd data-echo="slot" data-empty="Not chosen yet"></dd></dl>
    <p class="msf8-r">{{icon:google-logo:bold}}<span class="cl-stars" style="--rating:4.9" role="img" aria-label="Rated 4.9 out of 5"></span> 4.9 · 820 reviews</p>
  </aside>
</form>`),
        css: `
.msf8 [hidden]{display:none!important}
.msf8{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(200px,1fr);gap:0;max-width:760px;min-height:440px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);overflow:hidden}
.msf8-main{padding:20px 24px}
.msf8-tabs{display:flex;gap:6px;margin:0 0 18px;padding:0;list-style:none}
.msf8-tabs li{flex:1;padding:8px 0;border-bottom:2px solid var(--line);font-size:14px;color:var(--ink-2);text-align:center}
.msf8-tabs .msf8-on{border-color:var(--accent);color:var(--ink);font-weight:600}
.msf8-tabs .msf8-past{border-color:var(--positive)}
.msf8-step h3{margin:0 0 14px;font:var(--display-weight) 22px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.msf8-step h3:focus{outline:none}
.msf8-svc{display:grid;gap:8px}
.msf8-svc button{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;column-gap:12px;row-gap:2px;text-align:left;min-height:64px;padding:10px 16px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);cursor:pointer;transition:border-color .2s}
.msf8-svc button:hover,.msf8-slots button:hover{border-color:var(--ink-3)}
.msf8-svc b{font-size:16px;font-weight:600}
.msf8-svc span{display:flex;align-items:center;gap:4px;font-size:14px;color:var(--ink-2)}
.msf8-svc span .cl-icon{width:15px;height:15px;color:inherit}
.msf8-svc em{grid-row:1/3;grid-column:2;align-self:center;font:var(--display-weight) 18px/1 var(--font-display);font-style:normal}
.msf8-svc button[aria-pressed="true"],.msf8-slots button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent);color:var(--accent-ink)}
.msf8-svc button[aria-pressed="true"] span{color:var(--accent-ink)}
.msf8-slots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.msf8-slots button{min-height:52px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);font:600 16px/1 var(--font-text);cursor:pointer;transition:border-color .2s}
.msf8-f{display:grid;gap:6px;margin-bottom:12px}
.msf8-f label{font-size:15px}
.msf8-req{color:var(--danger-ink)}
.msf8-why{margin:0;font-size:13px;color:var(--ink-2)}
${fieldCss('msf8', 50)}
.msf8-go{width:100%}
.msf8-badge{margin-bottom:12px}
.msf8-step>p{color:var(--ink-2)}
.msf8-link{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:var(--ink-2);text-decoration:underline;cursor:pointer;font:400 15px/1 var(--font-text)}
.msf8-back{text-decoration:none}
.msf8-link .cl-icon{width:16px;height:16px;color:inherit}
.msf8-sum{padding:16px 20px 20px;background:var(--surface-2);font-size:14px}
.msf8-photo{aspect-ratio:4/3;margin-bottom:14px;border-radius:var(--radius-s)}
.msf8-shop{display:flex;align-items:flex-start;gap:6px;margin:0 0 14px;font-weight:600}
.msf8-shop .cl-icon{width:18px;height:18px}
.msf8-sum dl{display:grid;gap:4px;margin:0}
.msf8-sum dt{color:var(--ink-2);font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.msf8-sum dd{margin:0 0 10px;font-weight:600}
.msf8-r{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0;color:var(--ink-2)}
.msf8-r>.cl-icon{width:15px;height:15px;color:var(--ink)}
.msf8 .cl-stars{--star-size:14px}
.msf8 button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:640px){.msf8{grid-template-columns:1fr}.msf8-sum{order:-1;padding:12px 20px}.msf8-photo{display:none}.msf8-sum dl{grid-template-columns:auto 1fr;column-gap:10px}.msf8-r{display:none}.msf8-slots{grid-template-columns:repeat(2,1fr)}}`,
        js: stepJs('msf8')
      },
      {
        id: 'multi-step-form-fast-start',
        name: 'Fast-start percentage bar',
        note: 'Mortgage eligibility check that shows "40% done" after the first answer: the fast-then-slow indicator had the lowest abandonment in Conrad et al. (11.3%). Dense finance styling.',
        tags: ['finance', 'mortgage', 'eligibility'],
        html: r('msf9', `
<form class="msf9" novalidate aria-label="Mortgage eligibility check">
  <div class="msf9-top"><b>{{icon:house-line}}Can I get a mortgage?</b><span class="msf9-pct cl-tnum" aria-hidden="true">0% done</span></div>
  <div class="msf9-bar" aria-hidden="true"><span></span></div>
  <p class="msf9-live cl-sr" role="status" aria-live="polite"></p>
  <div class="msf9-step" data-pct="8" data-key="who">
    <h3 data-h tabindex="-1">Is this your first home?</h3>
    <div class="msf9-opts" role="group" aria-label="Buyer type">
      <button type="button" data-pick="first-time buyer" aria-pressed="false">{{icon:key}}Yes, first home</button><button type="button" data-pick="mover" aria-pressed="false">{{icon:truck}}No, I'm moving</button><button type="button" data-pick="remortgage" aria-pressed="false">{{icon:arrows-clockwise}}Remortgaging</button>
    </div>
  </div>
  <div class="msf9-step" data-pct="40">
    <h3 data-h tabindex="-1">Your yearly income before tax</h3>
    ${field('msf9', 'msf9-i', 'Income (£) ' + req, 'required inputmode="decimal" autocomplete="off" data-min="4" data-req="Add a yearly figure, like 42000." data-bad="Add the full yearly figure, like 42000."', { icon: '{{icon:currency-gbp}}' })}
    ${field('msf9', 'msf9-d', 'Deposit saved (£) ' + req, 'required inputmode="decimal" autocomplete="off" data-min="3" data-req="Add your deposit, even a rough figure." data-bad="Add the full amount, like 25000."', { icon: '{{icon:piggy-bank}}' })}
    <button class="cl-btn msf9-go" type="button" data-next>Check what I can borrow {{icon:arrow-right:regular}}</button>
  </div>
  <div class="msf9-step" data-pct="80">
    <h3 data-h tabindex="-1">You could borrow up to <span class="msf9-big cl-tnum">£189,000</span></h3>
    <p class="msf9-note">Based on 4.5× income. To get an agreement in principle from 90+ lenders, add where we send it.</p>
    ${field('msf9', 'msf9-e', 'Email ' + req, 'type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" data-req="Add your email for the agreement." data-bad="Add the full email, like priya@mail.com."')}
    <button class="cl-btn msf9-go" type="button" data-submit>Get my agreement in principle {{icon:arrow-right:regular}}</button>
    <p class="msf9-micro">{{icon:shield-check}}Soft credit check only, no mark on your file</p>
  </div>
  <div class="msf9-step" data-final data-pct="100">
    <span class="cl-icon-tile is-solid msf9-badge">{{icon:check:bold}}</span>
    <h3 data-h tabindex="-1">Sent. Check your inbox</h3>
    <p class="msf9-note">An adviser reviews it within one working day, as a <span data-echo="who"></span>.</p>
    <button class="msf9-link" type="button" data-restart>Start again</button>
  </div>
  <button class="msf9-link msf9-back" type="button" data-back hidden>{{icon:arrow-left:regular}}Back</button>
</form>`),
        css: `
.msf9 [hidden]{display:none!important}
.msf9{max-width:480px;min-height:470px;padding:20px;border:1px solid var(--line);border-top:4px solid var(--accent);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);box-shadow:var(--shadow-1)}
.msf9-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:15px}
.msf9-top b{display:flex;align-items:center;gap:8px;font-weight:600}
.msf9-top b .cl-icon{width:20px;height:20px}
.msf9-pct{font:600 14px/1 var(--font-mono);color:var(--positive-ink)}
.msf9-bar{height:8px;margin:10px 0 22px;background:var(--surface-2);border-radius:var(--radius-pill);overflow:hidden}
.msf9-bar span{display:block;height:100%;width:0;background:var(--positive);transition:width .4s var(--ease-out)}
.msf9-step h3{margin:0 0 14px;font:var(--display-weight) 22px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.msf9-step h3:focus{outline:none}
.msf9-big{color:var(--em)}
.msf9-opts{display:grid;gap:8px}
.msf9-opts button{display:flex;align-items:center;gap:12px;min-height:56px;padding:0 16px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);font:500 16px/1 var(--font-text);text-align:left;cursor:pointer;transition:border-color .2s}
.msf9-opts button:hover{border-color:var(--ink-3)}
.msf9-opts .cl-icon{width:22px;height:22px}
.msf9-opts button[aria-pressed="true"]{border-color:var(--positive);background:var(--positive-soft);box-shadow:inset 0 0 0 1px var(--positive)}
.msf9-f{display:grid;gap:6px;margin-bottom:12px}
.msf9-f label{font-size:14px;font-weight:600}
.msf9-req{color:var(--danger-ink)}
${fieldCss('msf9', 50)}
.msf9-in>input{font:500 18px/1 var(--font-mono)}
.msf9-in>input[type="email"]{font:400 16px/1.2 var(--font-text)}
.msf9-note{margin:-6px 0 14px;font-size:15px;color:var(--ink-2)}
.msf9-go{width:100%}
.msf9-micro{display:flex;align-items:center;gap:6px;margin:8px 0 0;font-size:13px;color:var(--ink-2)}
.msf9-micro .cl-icon{width:16px;height:16px}
.msf9-badge{margin-bottom:12px}
.msf9-link{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:var(--ink-2);text-decoration:underline;cursor:pointer;font:400 15px/1 var(--font-text)}
.msf9-back{text-decoration:none}
.msf9-link .cl-icon{width:16px;height:16px;color:inherit}
.msf9 button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`,
        js: stepJs('msf9', `
const pct = root.querySelector('.msf9-pct');
root.addEventListener('msf9-step', (e) => { pct.textContent = (root.querySelectorAll('.msf9-step')[e.detail].dataset.pct) + '% done'; });`)
      },
      {
        id: 'multi-step-form-dp-prefilled',
        name: 'Pre-filled progress with nothing behind it',
        note: 'Catalogued in FC-010 as the DP technique: the bar starts at 30% before any answer, labelled "Almost there". Compare with the motivated head start of IP-008 ("Account created ✓").',
        tags: ['dark pattern', 'SaaS'],
        dp: 'The bar opens at 30% "complete" before the visitor has answered anything, to manufacture sunk cost. FC-010 lists it as a dark-pattern technique; a head start is only honest when a real step was done (IP-008: "account created ✓").',
        html: r('msf10', `
<form class="msf10" novalidate aria-label="Workspace setup">
  <div class="msf10-top"><span class="msf10-badge">{{icon:hourglass-medium}}Almost there</span><span class="msf10-pct cl-tnum" aria-hidden="true">30% complete</span></div>
  <div class="msf10-bar" aria-hidden="true"><span></span></div>
  <p class="msf10-live cl-sr" role="status" aria-live="polite"></p>
  <div class="msf10-step" data-pct="30" data-key="team">
    <h3 data-h tabindex="-1">How big is your team?</h3>
    <div class="msf10-opts" role="group" aria-label="Team size"><button type="button" data-pick="just me" aria-pressed="false">{{icon:user}}Just me</button><button type="button" data-pick="2–10" aria-pressed="false">{{icon:users}}2–10</button><button type="button" data-pick="11–50" aria-pressed="false">{{icon:users-three}}11–50</button><button type="button" data-pick="50+" aria-pressed="false">{{icon:buildings}}50+</button></div>
  </div>
  <div class="msf10-step" data-pct="75">
    <h3 data-h tabindex="-1">Your work email to finish</h3>
    ${field('msf10', 'msf10-e', 'Work email ' + req, 'type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" data-req="Add your work email." data-bad="Add the full email, like li@team.com."')}
    <button class="cl-btn msf10-go" type="button" data-submit>Create my workspace {{icon:arrow-right:regular}}</button>
  </div>
  <div class="msf10-step" data-final data-pct="100">
    <h3 data-h tabindex="-1">Workspace created</h3>
    <button class="msf10-link" type="button" data-restart>Replay</button>
  </div>
  <button class="msf10-link msf10-back" type="button" data-back hidden>{{icon:arrow-left:regular}}Back</button>
</form>`),
        css: `
.msf10 [hidden]{display:none!important}
.msf10{max-width:440px;min-height:340px;padding:22px;border:2px dashed var(--danger);border-radius:var(--radius-m);background:var(--surface);color:var(--ink)}
.msf10-top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.msf10-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:var(--radius-pill);background:var(--danger-soft);color:var(--ink);font-size:12px;font-weight:600}
.msf10-badge .cl-icon{width:14px;height:14px;color:var(--danger-ink)}
.msf10-pct{font:500 13px/1 var(--font-mono);color:var(--ink-2)}
.msf10-bar{height:6px;margin:12px 0 20px;border-radius:var(--radius-pill);background:var(--surface-2);overflow:hidden}
.msf10-bar span{display:block;height:100%;width:0;background:var(--danger);transition:width .35s var(--ease-out)}
.msf10-step h3{margin:0 0 14px;font:var(--display-weight) 22px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.msf10-step h3:focus{outline:none}
.msf10-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.msf10-opts button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:56px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);font:600 16px/1 var(--font-text);cursor:pointer}
.msf10-opts .cl-icon{width:20px;height:20px}
.msf10-opts button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft)}
.msf10-f{display:grid;gap:6px;margin-bottom:12px}
.msf10-f label{font-size:15px}
.msf10-req{color:var(--danger-ink)}
${fieldCss('msf10', 50)}
.msf10-go{width:100%}
.msf10-link{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:6px;padding:0;border:0;background:none;color:var(--ink-2);text-decoration:underline;cursor:pointer;font:400 15px/1 var(--font-text)}
.msf10-back{text-decoration:none}
.msf10-link .cl-icon{width:16px;height:16px;color:inherit}
.msf10 button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`,
        js: stepJs('msf10', `
const pct = root.querySelector('.msf10-pct');
root.addEventListener('msf10-step', (e) => { pct.textContent = root.querySelectorAll('.msf10-step')[e.detail].dataset.pct + '% complete'; });`)
      }
    ]
  });
})();
