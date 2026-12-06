CL.element({
  id: 'billing-toggle',
  family: 'offer',
  name: 'Billing toggle',
  summary: 'The annual/monthly switch above the pricing table, with the real saving attached to the annual option and every price updating at once.',
  what: 'Annual plans bring cash up front and lower churn, but only if the visitor sees what they save without doing maths. The toggle keeps both cadences one tap apart, shows the annual price as a monthly equivalent so the numbers stay comparable, and puts the saving right on the option that earns it.',
  use: [
    'Subscriptions that offer both monthly and annual billing (SaaS, memberships, media, apps).',
    'When the annual discount is in the usual **15–20%** range and you want to move part of the base to annual.',
    'One-off offers with instalments vs one payment (same control, different labels).'
  ],
  avoid: [
    'One cadence only: do not add a disabled toggle.',
    'A discount above what you need: ProfitWell found discounted cohorts with LTV **reduced by over 30%**.',
    'Showing the annual total as the big number: it looks 12 times more expensive than the monthly view.'
  ],
  placement: '**Above the table**, centred or aligned to the first column, **24–32 px** above the cards. On mobile it stays **sticky** under the header (44 px high) while the cards are in view and leaves when the comparison table starts.',
  rules: [
    'Two segments, **40–44 px** high, built as `role="radiogroup"` / native radios or two buttons with `aria-pressed`. Annual option **first**.',
    'Saving badge **attached to the annual option**: pill 20–24 px, anchor or green, with the real number ("Save 17%", "2 months free").',
    'In the annual view show the **monthly equivalent large** and "billed €X yearly" small under it.',
    'One switch updates **every card** together, with **no layout shift**: reserve the price width with tabular numbers.',
    'Number transition **150–200 ms** (crossfade or rolling digit), off with `prefers-reduced-motion`. Announce the change in an `aria-live="polite"` region.',
    'Keep the annual discount at **15–20%**; "2 months free" = 16.7%, write the true figure.',
    'Default annual vs monthly is **not verified** by any public test: pick by goal (cash and retention vs first conversion) and test it.'
  ],
  mistakes: [
    'Saving badge far from the toggle, or on the monthly side.',
    'Annual view showing the yearly total in big type.',
    'Cards that jump in width when the numbers change.',
    'A toggle that stays at the top of a long page on mobile and is no longer reachable.'
  ],
  principles: [
    { id: 'PR-024', name: 'Monthly/annual toggle with explicit saving', grade: 'B', note: 'DellaVigna & Malmendier 2006: gym members on monthly contracts forgo about $600 in savings; annual vs monthly changes behaviour.' },
    { id: 'PR-016', name: 'Ease of computing the difference', grade: 'B', note: 'Thomas & Morwitz 2009: write the saving instead of making people subtract.' },
    { id: 'AF-002', name: 'Default effect', grade: 'A', note: 'Jachimowicz et al. 2019 meta-analysis: d = 0.68. Applies to the pre-selected option.' },
    { id: 'PR-056', name: 'Subscription vs one-off purchase', grade: 'B' },
    { id: 'DP-023', name: 'Auto-renew as default: net effect can be negative', grade: 'B', note: 'Miller, Sahni & Strulov-Shlain 2023: auto-renew cut sign-ups 24%.' }
  ],
  evidence: 'Paddle: an annual discount of **15–20%** is typically needed to convert to annual; ProfitWell: discounted cohorts show LTV **down by over 30%**. GoodUI\'s own page: "Annual | SAVE 17% | Monthly", annual first, "$733 / month, billed yearly at $8,800". Whether annual should be the default is **not verified** (GoodUI #87 and #119 results are paywalled).',
  designRules: ['PT-008', 'PT-018', 'PT-005'],
  sources: [
    { label: 'Paddle, Annual vs monthly billing', url: 'https://www.paddle.com/blog/annual-vs-monthly-billing' },
    { label: 'Paddle, SaaS discounting strategy', url: 'https://www.paddle.com/blog/saas-discounting-strategy' },
    { label: 'GoodUI patterns', url: 'https://goodui.org/patterns/' }
  ],
  checklist: [
    '**Saving badge with the true figure sits on the annual option; annual view shows the monthly equivalent large.**',
    'Accessible radio group or aria-pressed buttons, 44 px targets, live region announces the change.',
    'All cards switch together with no layout shift; sticky on mobile while cards are in view.'
  ],
  variants: [
    {
      id: 'billing-toggle-segmented',
      name: 'Segmented control + cards',
      note: 'The GoodUI pattern: "Annual" first with "Save 17%" attached, three cards update together, yearly bill in small text, live region for screen readers.',
      tags: ['SaaS', 'pricing page'],
      html: `
<section class="bt1" aria-label="Pricing">
  <div class="bt1-seg" role="radiogroup" aria-label="Billing period">
    <button type="button" role="radio" aria-checked="true" data-k="y">Annual <span class="bt1-save">{{icon:tag}}Save 17%</span></button>
    <button type="button" role="radio" aria-checked="false" data-k="m">Monthly</button>
  </div>
  <div class="bt1-cards">
    <article class="bt1-c cl-spot"><span class="cl-icon-tile">{{icon:user}}</span><h3>Solo</h3><p class="bt1-p"><span class="bt1-n cl-tnum" data-y="€10" data-m="€12">€10</span><span>/month</span></p><p class="bt1-b" data-y="€120 billed yearly" data-m="Billed monthly">€120 billed yearly</p><a class="cl-btn is-ghost bt1-cta" href="#">Choose Solo</a></article>
    <article class="bt1-c bt1-c--t cl-feature cl-spot"><span class="cl-icon-tile is-solid">{{icon:users-three}}</span><h3>Team</h3><p class="bt1-p"><span class="bt1-n cl-tnum" data-y="€25" data-m="€30">€25</span><span>/user/month</span></p><p class="bt1-b" data-y="€300 per user, billed yearly" data-m="Billed monthly">€300 per user, billed yearly</p><a class="cl-btn bt1-cta" href="#">Choose Team {{icon:arrow-right:regular}}</a></article>
    <article class="bt1-c cl-spot"><span class="cl-icon-tile">{{icon:buildings}}</span><h3>Company</h3><p class="bt1-p"><span class="bt1-n cl-tnum" data-y="€40" data-m="€48">€40</span><span>/user/month</span></p><p class="bt1-b" data-y="€480 per user, billed yearly" data-m="Billed monthly">€480 per user, billed yearly</p><a class="cl-btn is-ghost bt1-cta" href="#">Choose Company</a></article>
  </div>
  <p class="bt1-live cl-sr" role="status" aria-live="polite"></p>
</section>`,
      css: `
.bt1{max-width:960px;margin:0 auto;color:var(--ink)}
.bt1-seg{display:flex;width:max-content;max-width:100%;margin:0 auto 28px;padding:4px;gap:4px;border-radius:var(--radius-btn);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line)}
.bt1-seg button{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border:0;border-radius:var(--radius-btn);background:transparent;color:var(--ink-2);font-weight:600;cursor:pointer}
.bt1-seg button[aria-checked="true"]{background:var(--surface);color:var(--ink);box-shadow:var(--shadow-1)}
.bt1-seg button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.bt1-save{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;border-radius:var(--radius-pill);background:var(--positive-soft);color:var(--positive-ink);font-size:12px;font-weight:700}
.bt1-save .cl-icon{color:inherit;font-size:13px}
.bt1-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}
.bt1-c{padding:22px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.bt1-c--t{border-color:var(--hairline);box-shadow:var(--shadow-2)}
.bt1-c .cl-icon-tile{margin-bottom:14px}
.bt1-c h3{margin:0;font:var(--display-weight) 18px/1.2 var(--font-display)}
.bt1-p{display:flex;align-items:baseline;gap:4px;margin:12px 0 4px}
.bt1-p span:last-child{font-size:14px;color:var(--ink-2)}
.bt1-n{display:inline-block;min-width:3ch;font:var(--display-weight) 44px/1 var(--font-display);letter-spacing:-.03em;transition:opacity .18s var(--ease-out)}
.bt1.is-swap .bt1-n{opacity:0}
.bt1-b{margin:0 0 16px;font-size:13px;color:var(--ink-2);min-height:20px}
.bt1-cta{width:100%}`,
      js: `
var root = document.querySelector('.bt1');
var btns = root.querySelectorAll('.bt1-seg button');
var live = root.querySelector('.bt1-live');
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function set(k) {
  root.querySelectorAll('[data-y]').forEach(function (el) { el.textContent = el.getAttribute('data-' + k); });
  live.textContent = k === 'y' ? 'Annual billing selected, prices shown per month.' : 'Monthly billing selected.';
}
btns.forEach(function (b) {
  b.addEventListener('click', function () {
    btns.forEach(function (o) { o.setAttribute('aria-checked', String(o === b)); });
    if (reduce) return set(b.dataset.k);
    root.classList.add('is-swap');
    setTimeout(function () { set(b.dataset.k); root.classList.remove('is-swap'); }, 170);
  });
});
root.querySelector('.bt1-seg').addEventListener('keydown', function (e) {
  if (['ArrowLeft', 'ArrowRight'].indexOf(e.key) < 0) return;
  var next = document.activeElement === btns[0] ? btns[1] : btns[0];
  next.focus(); next.click(); e.preventDefault();
});`
    },
    {
      id: 'billing-toggle-switch',
      name: 'Labelled switch',
      note: 'A single switch with "Monthly" and "Yearly" labels on either side, the badge "2 months free" after the yearly label. Common on app and template sites.',
      tags: ['SaaS', 'app'],
      html: `
<div class="bt2">
  <div class="bt2-row">
    <span class="bt2-l" id="bt2-m">Monthly</span>
    <button class="bt2-sw" type="button" role="switch" aria-checked="true" aria-labelledby="bt2-y"><span class="bt2-k"></span></button>
    <span class="bt2-l" id="bt2-y">Yearly</span>
    <span class="bt2-badge">{{icon:gift}}2 months free</span>
  </div>
  <div class="bt2-card cl-spot">
    <span class="cl-icon-tile">{{icon:note-pencil}}</span>
    <p class="bt2-name">Notecraft Pro</p>
    <p class="bt2-p"><span class="bt2-n cl-tnum">€8.25</span><span>/month</span></p>
    <p class="bt2-b">€99 billed yearly</p>
  </div>
  <p class="cl-sr bt2-live" role="status" aria-live="polite"></p>
</div>`,
      css: `
.bt2{display:grid;justify-items:center;gap:20px;color:var(--ink)}
.bt2-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px}
.bt2-l{font-weight:600;color:var(--ink-2)}
.bt2-sw{position:relative;width:64px;height:44px;padding:0;border:0;background:transparent;cursor:pointer}
.bt2-sw::before{content:"";position:absolute;left:4px;right:4px;top:8px;bottom:8px;border-radius:var(--radius-pill);background:var(--ink-3);transition:background .18s var(--ease-out)}
.bt2-sw[aria-checked="true"]::before{background:var(--accent)}
.bt2-k{position:absolute;top:12px;left:8px;width:20px;height:20px;border-radius:50%;background:var(--surface);box-shadow:var(--shadow-1);transition:transform .18s var(--ease-out)}
.bt2-sw[aria-checked="true"] .bt2-k{transform:translateX(28px)}
.bt2-sw:focus-visible{outline:3px solid var(--accent);outline-offset:0;border-radius:var(--radius-pill)}
.bt2-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:var(--radius-pill);background:var(--accent-soft);color:var(--ink);font-weight:700;font-size:13px}
.bt2-badge .cl-icon{color:var(--em);font-size:15px}
.bt2-card{min-width:min(260px,100%);padding:22px 26px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-1);text-align:center}
.bt2-card .cl-icon-tile{margin-bottom:12px}
.bt2-name{margin:0;font:var(--display-weight) 17px/1.2 var(--font-display)}
.bt2-p{display:flex;align-items:baseline;justify-content:center;gap:4px;margin:10px 0 4px}
.bt2-n{display:inline-block;min-width:4.4ch;font:var(--display-weight) 46px/1 var(--font-display);letter-spacing:-.03em}
.bt2-p span:last-child{font-size:14px;color:var(--ink-2)}
.bt2-b{margin:0;font-size:13px;color:var(--ink-2)}`,
      js: `
var root = document.querySelector('.bt2');
var sw = root.querySelector('.bt2-sw');
var n = root.querySelector('.bt2-n'), b = root.querySelector('.bt2-b'), live = root.querySelector('.bt2-live');
sw.addEventListener('click', function () {
  var y = sw.getAttribute('aria-checked') !== 'true';
  sw.setAttribute('aria-checked', String(y));
  n.textContent = y ? '€8.25' : '€9.90';
  b.textContent = y ? '€99 billed yearly' : 'Billed monthly, cancel any time';
  live.textContent = y ? 'Yearly billing: €8.25 a month, €99 a year.' : 'Monthly billing: €9.90 a month.';
});`
    },
    {
      id: 'billing-toggle-tabs',
      name: 'Tabs above the plans',
      note: 'Onepager-style tabs with an underline: works for 3 cadences (monthly, yearly, two years). Each tab carries its true saving.',
      tags: ['hosting', 'SaaS', 'multi-cadence'],
      html: `
<div class="bt3">
  <div class="bt3-tabs" role="radiogroup" aria-label="Billing period">
    <button type="button" role="radio" aria-checked="false" data-p="12.00" data-b="Billed monthly">Monthly</button>
    <button type="button" role="radio" aria-checked="true" data-p="9.90" data-b="€118.80 billed every 12 months">12 months <small>−17%</small></button>
    <button type="button" role="radio" aria-checked="false" data-p="8.90" data-b="€213.60 billed every 24 months">24 months <small>−25%</small></button>
  </div>
  <div class="bt3-plan">
    <span class="cl-icon-tile">{{icon:hard-drives}}</span><div><p class="bt3-name">Business hosting</p><p class="bt3-sub">50 sites · daily backups · free SSL</p></div>
    <div class="bt3-right"><p class="bt3-p"><span class="bt3-cur">€</span><span class="bt3-n cl-tnum">9.90</span><span class="bt3-per">/mo</span></p><p class="bt3-b">€118.80 billed every 12 months</p></div>
    <a class="cl-btn bt3-cta" href="#">Get Business {{icon:arrow-right:regular}}</a>
  </div>
  <p class="cl-sr bt3-live" role="status" aria-live="polite"></p>
</div>`,
      css: `
.bt3{max-width:760px;color:var(--ink)}
.bt3-tabs{display:flex;gap:0;border-bottom:1px solid var(--line)}
.bt3-tabs button{flex:1 0 auto;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:48px;padding:0 16px;border:0;border-bottom:3px solid transparent;margin-bottom:-1px;background:transparent;color:var(--ink-2);font-weight:600;cursor:pointer;white-space:nowrap}
.bt3-tabs button[aria-checked="true"]{border-bottom-color:var(--accent);color:var(--ink)}
.bt3-tabs small{padding:1px 6px;border-radius:var(--radius-pill);background:var(--positive-soft);color:var(--positive-ink);font-size:12px;font-weight:700}
.bt3-tabs button:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
.bt3-plan{display:grid;grid-template-columns:auto 1fr auto auto;align-items:center;gap:16px 28px;padding:22px 4px}
.bt3-name{margin:0;font:var(--display-weight) 20px/1.2 var(--font-display)}
.bt3-sub{margin:4px 0 0;font-size:14px;color:var(--ink-2)}
.bt3-p{display:flex;align-items:flex-start;margin:0}
.bt3-cur{font:var(--display-weight) 18px/1.4 var(--font-display)}
.bt3-n{display:inline-block;min-width:3.6ch;font:var(--display-weight) 40px/1 var(--font-display);letter-spacing:-.03em}
.bt3-per{align-self:flex-end;font-size:14px;color:var(--ink-2);margin:0 0 4px 4px}
.bt3-b{margin:2px 0 0;font-size:12.5px;color:var(--ink-2);min-width:200px}
@media (max-width:480px){.bt3-tabs button{flex:1 1 0;flex-direction:column;gap:2px;padding:6px 6px;white-space:normal;font-size:14px}}
@media (max-width:620px){.bt3-plan{grid-template-columns:auto 1fr}.bt3-right,.bt3-cta{grid-column:1/-1}.bt3-b{min-width:0}.bt3-cta{width:100%}}`,
      js: `
var root = document.querySelector('.bt3');
var tabs = root.querySelectorAll('.bt3-tabs button');
tabs.forEach(function (t) {
  t.addEventListener('click', function () {
    tabs.forEach(function (o) { o.setAttribute('aria-checked', String(o === t)); });
    root.querySelector('.bt3-n').textContent = t.dataset.p;
    root.querySelector('.bt3-b').textContent = t.dataset.b;
    root.querySelector('.bt3-live').textContent = t.textContent.trim() + ': €' + t.dataset.p + ' per month.';
  });
});`
    },
    {
      id: 'billing-toggle-native-radios',
      name: 'Native radio pills',
      note: 'Zero-ARIA version with real radio inputs: keyboard arrows work for free, and it degrades to a plain form without JS.',
      tags: ['accessibility', 'membership'],
      html: `
<form class="bt4" onsubmit="return false">
  <fieldset class="bt4-fs"><legend class="bt4-lg">Billing</legend>
    <label class="bt4-o"><input type="radio" name="bt4" value="y" checked><span>Yearly <em>{{icon:tag}}Save €36</em></span></label>
    <label class="bt4-o"><input type="radio" name="bt4" value="m"><span>Monthly</span></label>
  </fieldset>
  <p class="bt4-p"><output class="bt4-n cl-tnum" name="price">€15</output><span>/month</span></p>
  <p class="bt4-b">{{icon:ticket}}Museum Friends membership · <output class="bt4-bill" name="bill">€180 billed once a year</output></p>
  <button class="cl-btn bt4-cta" type="submit">Become a Friend {{icon:arrow-right:regular}}</button>
</form>`,
      css: `
.bt4{max-width:420px;padding:24px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface-2);color:var(--ink)}
.bt4-fs{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0;padding:0;border:0}
.bt4-lg{float:left;margin-right:6px;font-weight:700;font-size:14px;color:var(--ink-2)}
.bt4-o{position:relative}
.bt4-o input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}
.bt4-o span{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);font-weight:600}
.bt4-o input:checked+span{border-color:var(--ink);background:var(--ink);color:var(--paper)}
.bt4-o input:focus-visible+span{outline:3px solid var(--accent);outline-offset:2px}
.bt4-o em{display:inline-flex;align-items:center;gap:4px;font-style:normal;font-size:12px;padding:1px 7px;border-radius:var(--radius-pill);background:var(--positive-soft);color:var(--positive-ink)}
.bt4-o em .cl-icon{color:inherit;font-size:13px}
.bt4-o input:checked+span em{background:var(--paper);color:var(--positive-ink)}
.bt4-p{display:flex;align-items:baseline;gap:4px;margin:18px 0 2px}
.bt4-n{display:inline-block;min-width:2.8ch;font:var(--display-weight) 48px/1 var(--font-display);letter-spacing:-.03em}
.bt4-p span{font-size:15px;color:var(--ink-2)}
.bt4-b{display:flex;align-items:center;flex-wrap:wrap;gap:4px 6px;margin:0 0 16px;font-size:13px;color:var(--ink-2)}
.bt4-b .cl-icon{font-size:16px}
.bt4-cta{width:100%}`,
      js: `
var root = document.querySelector('.bt4');
root.addEventListener('change', function () {
  var y = root.querySelector('input[name="bt4"]:checked').value === 'y';
  root.querySelector('.bt4-n').value = y ? '€15' : '€18';
  root.querySelector('.bt4-bill').value = y ? '€180 billed once a year' : 'billed monthly, cancel any time';
});`
    },
    {
      id: 'billing-toggle-sticky-mobile',
      name: 'Sticky on mobile',
      note: 'At 390 px the toggle sticks under the header while the stacked cards scroll beneath it, so the visitor can flip cadence on any card (PT-018).',
      tags: ['mobile', 'SaaS'],
      height: 560,
      html: `
<div class="bt5">
  <header class="bt5-hd">Rowly</header>
  <div class="bt5-scroll">
    <div class="bt5-bar">
      <div class="bt5-seg" role="radiogroup" aria-label="Billing period">
        <button type="button" role="radio" aria-checked="true" data-k="y">Yearly <b>−20%</b></button>
        <button type="button" role="radio" aria-checked="false" data-k="m">Monthly</button>
      </div>
    </div>
    <article class="bt5-c bt5-c--t cl-feature"><h3>Crew <span>{{icon:crown-simple}}Recommended</span></h3><p class="bt5-p cl-tnum" data-y="€16" data-m="€20">€16</p><p class="bt5-b" data-y="per seat/month, €192 yearly" data-m="per seat/month, billed monthly">per seat/month, €192 yearly</p><a href="#" class="cl-btn bt5-cta">Choose Crew {{icon:arrow-right:regular}}</a></article>
    <article class="bt5-c"><h3>Fleet</h3><p class="bt5-p cl-tnum" data-y="€32" data-m="€40">€32</p><p class="bt5-b" data-y="per seat/month, €384 yearly" data-m="per seat/month, billed monthly">per seat/month, €384 yearly</p><a href="#" class="cl-btn is-ghost bt5-cta">Choose Fleet</a></article>
    <article class="bt5-c"><h3>Solo</h3><p class="bt5-p cl-tnum" data-y="€8" data-m="€10">€8</p><p class="bt5-b" data-y="per month, €96 yearly" data-m="per month, billed monthly">per month, €96 yearly</p><a href="#" class="cl-btn is-ghost bt5-cta">Choose Solo</a></article>
    <div class="bt5-fake" aria-hidden="true"><i></i><i></i><i></i></div>
  </div>
  <p class="cl-sr bt5-live" role="status" aria-live="polite"></p>
</div>`,
      css: `
.bt5{position:relative;max-width:390px;height:520px;margin:0 auto;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--paper);overflow:hidden;color:var(--ink)}
.bt5-hd{height:52px;display:flex;align-items:center;padding:0 18px;border-bottom:1px solid var(--line);background:var(--surface);font:var(--display-weight) 18px/1 var(--font-display)}
.bt5-scroll{height:calc(100% - 52px);overflow-y:auto;padding:0 16px 20px}
.bt5-bar{position:sticky;top:0;z-index:2;margin:0 -16px 12px;padding:10px 16px;background:color-mix(in oklch,var(--paper) 92%,transparent);backdrop-filter:blur(6px);border-bottom:1px solid var(--line)}
.bt5-seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:var(--radius-m);background:var(--surface-2)}
.bt5-seg button{min-height:44px;border:0;border-radius:var(--radius-s);background:transparent;color:var(--ink-2);font-weight:600;cursor:pointer}
.bt5-seg button b{margin-left:4px;color:var(--positive-ink)}
.bt5-seg button[aria-checked="true"]{background:var(--surface);color:var(--ink);box-shadow:var(--shadow-1)}
.bt5-seg button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.bt5-c{padding:20px;margin-bottom:12px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.bt5-c--t{border-color:var(--hairline);box-shadow:var(--shadow-1)}
.bt5-c h3{display:flex;justify-content:space-between;align-items:center;margin:0;font:var(--display-weight) 18px/1.2 var(--font-display)}
.bt5-c h3 span{display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:var(--radius-pill);background:var(--accent-soft);font:700 11px/1 var(--font-text);text-transform:uppercase;letter-spacing:.05em;color:var(--ink)}
.bt5-p{margin:10px 0 2px;font:var(--display-weight) 40px/1 var(--font-display);letter-spacing:-.03em}
.bt5-b{margin:0 0 14px;font-size:13px;color:var(--ink-2)}
.bt5-c h3 span .cl-icon{color:var(--em);font-size:13px}
.bt5-cta{width:100%;min-height:48px}
.bt5-fake{display:grid;gap:10px;padding-top:12px}
.bt5-fake i{display:block;height:12px;border-radius:6px;background:var(--surface-2)}
.bt5-fake i:nth-child(2){width:80%}.bt5-fake i:nth-child(3){width:60%}`,
      js: `
var root = document.querySelector('.bt5');
var btns = root.querySelectorAll('.bt5-seg button');
btns.forEach(function (b) {
  b.addEventListener('click', function () {
    btns.forEach(function (o) { o.setAttribute('aria-checked', String(o === b)); });
    root.querySelectorAll('[data-y]').forEach(function (el) { el.textContent = el.getAttribute('data-' + b.dataset.k); });
    root.querySelector('.bt5-live').textContent = b.dataset.k === 'y' ? 'Yearly prices shown.' : 'Monthly prices shown.';
  });
});`
    },
    {
      id: 'billing-toggle-rolling',
      name: 'Rolling digits',
      note: 'For a showcase pricing page: each digit rolls to its new value in 180 ms. Falls back to an instant swap in reduced motion.',
      tags: ['SaaS', 'motion'],
      html: `
<div class="bt6">
  <div class="bt6-seg" role="radiogroup" aria-label="Billing period">
    <button type="button" role="radio" aria-checked="true" data-v="39">Annual · save 19%</button>
    <button type="button" role="radio" aria-checked="false" data-v="48">Monthly</button>
  </div>
  <p class="bt6-p" aria-hidden="true"><span class="bt6-cur">€</span><span class="bt6-d"><span class="bt6-col"></span></span><span class="bt6-d"><span class="bt6-col"></span></span><span class="bt6-per">/month</span></p>
  <p class="cl-sr bt6-live" role="status" aria-live="polite">€39 per month, billed annually.</p>
  <p class="bt6-b">{{icon:waveform}}Transcribe Pro · <span class="bt6-bill">€468 billed annually</span></p>
</div>`,
      css: `
.bt6{display:grid;justify-items:start;gap:14px;color:var(--ink)}
.bt6-seg{display:inline-flex;gap:0;border:1px solid var(--hairline);border-radius:var(--radius-btn);overflow:hidden}
.bt6-seg button{min-height:44px;padding:0 16px;border:0;background:transparent;color:var(--ink);font-weight:600;cursor:pointer}
.bt6-seg button+button{border-left:1px solid var(--hairline)}
.bt6-seg button[aria-checked="true"]{background:var(--accent);color:var(--accent-ink)}
.bt6-seg button:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
.bt6-p{display:flex;align-items:flex-start;margin:0;font:var(--display-weight) 72px/1 var(--font-display);letter-spacing:-.03em}
.bt6-cur{font-size:.42em;line-height:1.4;margin-right:4px}
.bt6-d{display:inline-block;height:1em;overflow:hidden;width:.62em}
.bt6-col{display:flex;flex-direction:column;transition:transform .18s var(--ease-out);font-variant-numeric:tabular-nums}
.bt6-col span{height:1em;line-height:1}
.bt6-per{align-self:flex-end;margin:0 0 .3em 6px;font:400 16px/1 var(--font-text);letter-spacing:0;color:var(--ink-2)}
.bt6-b{display:flex;align-items:center;gap:6px;margin:0;font-size:14px;color:var(--ink-2)}
.bt6-b .cl-icon{font-size:18px}`,
      js: `
var root = document.querySelector('.bt6');
var cols = root.querySelectorAll('.bt6-col');
cols.forEach(function (c) { for (var i = 0; i < 10; i++) { var s = document.createElement('span'); s.textContent = i; c.appendChild(s); } });
if (matchMedia('(prefers-reduced-motion: reduce)').matches) cols.forEach(function (c) { c.style.transition = 'none'; });
function show(v) { String(v).split('').forEach(function (d, i) { cols[i].style.transform = 'translateY(' + (-d) + 'em)'; }); }
show(39);
root.querySelectorAll('.bt6-seg button').forEach(function (b) {
  b.addEventListener('click', function () {
    root.querySelectorAll('.bt6-seg button').forEach(function (o) { o.setAttribute('aria-checked', String(o === b)); });
    show(b.dataset.v);
    var y = b.dataset.v === '39';
    root.querySelector('.bt6-bill').textContent = y ? '€468 billed annually' : 'billed monthly';
    root.querySelector('.bt6-live').textContent = '€' + b.dataset.v + ' per month, ' + (y ? 'billed annually.' : 'billed monthly.');
  });
});`
    },
    {
      id: 'billing-toggle-saving-callout',
      name: 'Toggle with saving in euros',
      note: 'For higher B2B prices: the badge states the yearly saving in euros (over €100) and the struck monthly equivalent shows the difference without maths.',
      tags: ['B2B', 'SaaS'],
      html: `
<div class="bt7">
  <div class="bt7-top">
    <div class="bt7-seg" role="radiogroup" aria-label="Billing period">
      <button type="button" role="radio" aria-checked="true" data-k="y">Yearly</button>
      <button type="button" role="radio" aria-checked="false" data-k="m">Monthly</button>
    </div>
    <p class="bt7-call">{{icon:piggy-bank}}<span data-y="You save €576 a year" data-m="Switch to yearly and save €576">You save €576 a year</span></p>
  </div>
  <div class="bt7-card cl-feature">
    <p class="bt7-name">{{icon:wrench}}Fieldbook Operations · up to 40 technicians</p>
    <p class="bt7-row"><s class="bt7-was cl-tnum" data-y="€288" data-m="">€288</s><span class="bt7-n cl-tnum" data-y="€240" data-m="€288">€240</span><span class="bt7-per">/month</span></p>
    <p class="bt7-b">{{icon:receipt}}<span data-y="€2,880 invoiced yearly · net 30" data-m="Invoiced monthly · cancel with 30 days' notice">€2,880 invoiced yearly · net 30</span></p>
  </div>
  <p class="cl-sr bt7-live" role="status" aria-live="polite"></p>
</div>`,
      css: `
.bt7{max-width:620px;color:var(--ink)}
.bt7-top{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;margin-bottom:16px}
.bt7-seg{display:inline-flex;padding:3px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface)}
.bt7-seg button{min-height:42px;padding:0 18px;border:0;border-radius:var(--radius-btn);background:transparent;color:var(--ink-2);font-weight:600;cursor:pointer}
.bt7-seg button[aria-checked="true"]{background:var(--accent);color:var(--accent-ink)}
.bt7-seg button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.bt7-call{display:inline-flex;align-items:center;gap:6px;margin:0;padding:6px 12px;border-radius:var(--radius-pill);background:var(--positive-soft);color:var(--positive-ink);font-weight:700;font-size:14px}
.bt7-call .cl-icon{color:inherit;font-size:17px}
.bt7-card{padding:22px 24px;border:1px solid var(--line);background:var(--surface-2);border-radius:var(--radius-m)}
.bt7-name{display:flex;align-items:center;gap:8px;margin:0;font-weight:600;color:var(--ink-2);font-size:14px}
.bt7-name .cl-icon{font-size:18px}
.bt7-row{display:flex;align-items:baseline;gap:12px;margin:10px 0 4px}
.bt7-was{font:var(--display-weight) 28px/1 var(--font-display);color:var(--ink-2);text-decoration-thickness:1.5px;min-width:3.4ch}
.bt7-was:empty{display:none}
.bt7-n{font:var(--display-weight) 44px/1 var(--font-display);letter-spacing:-.03em;min-width:3.4ch}
.bt7-per{font-size:15px;color:var(--ink-2)}
.bt7-b{display:flex;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.bt7-b .cl-icon{font-size:16px}`,
      js: `
var root = document.querySelector('.bt7');
var btns = root.querySelectorAll('.bt7-seg button');
btns.forEach(function (b) {
  b.addEventListener('click', function () {
    btns.forEach(function (o) { o.setAttribute('aria-checked', String(o === b)); });
    root.querySelectorAll('[data-y]').forEach(function (el) { el.textContent = el.getAttribute('data-' + b.dataset.k); });
    root.querySelector('.bt7-live').textContent = b.dataset.k === 'y' ? '€240 a month, invoiced yearly.' : '€288 a month, invoiced monthly.';
  });
});`
    },
    {
      id: 'billing-toggle-loud',
      name: 'Loud block toggle',
      note: 'Poster-style toggle for a design-asset subscription: two chunky blocks, the active one inked, the saving printed on a sticker attached to "Yearly".',
      tags: ['creative', 'loud', 'subscription'],
      html: `
<div class="bt8">
  <div class="bt8-seg">
    <button type="button" aria-pressed="true" data-k="y">Yearly<span class="bt8-st">{{icon:sparkle}}Save 25%</span></button>
    <button type="button" aria-pressed="false" data-k="m">Monthly</button>
  </div>
  <p class="bt8-p"><span class="bt8-n cl-tnum" data-y="€12" data-m="€16">€12</span><span class="bt8-per">a month</span></p>
  <p class="bt8-b">{{icon:download-simple}}<span data-y="€144 once a year · unlimited downloads" data-m="Billed monthly · unlimited downloads">€144 once a year · unlimited downloads</span></p>
  <p class="cl-sr bt8-live" role="status" aria-live="polite"></p>
</div>`,
      css: `
.bt8{display:grid;justify-items:start;gap:16px;color:var(--ink)}
.bt8-seg{display:flex;gap:12px;flex-wrap:wrap;padding-top:14px}
.bt8-seg button{position:relative;min-height:64px;min-width:150px;padding:0 30px;border:1px solid var(--hairline);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);font:var(--display-weight) 24px/1 var(--font-display);letter-spacing:var(--display-tracking);cursor:pointer;transition:background-color .2s,color .2s,box-shadow .3s var(--ease-out)}
.bt8-seg button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink);box-shadow:var(--shadow-2)}
.bt8-seg button:focus-visible{outline:3px solid var(--accent);outline-offset:4px}
.bt8-st{position:absolute;top:-14px;right:-12px;display:inline-flex;align-items:center;gap:4px;padding:5px 9px;border-radius:var(--radius-pill);background:var(--raise);color:var(--ink);box-shadow:var(--shadow-1),inset 0 0 0 1px var(--line);font:700 12px/1 var(--font-text);letter-spacing:0;transform:rotate(6deg)}
.bt8-st .cl-icon{color:var(--em);font-size:13px}
.bt8-p{display:flex;align-items:baseline;gap:10px;margin:0}
.bt8-n{font:var(--display-weight) clamp(64px,10vw,104px)/.9 var(--font-display);letter-spacing:-.04em;min-width:2.2ch}
.bt8-per{font:500 18px/1 var(--font-text);color:var(--ink-2)}
.bt8-b{display:flex;align-items:center;gap:8px;margin:0;padding-top:14px;border-top:1px solid var(--hairline);font-weight:600}
.bt8-b .cl-icon{font-size:20px}`,
      js: `
var root = document.querySelector('.bt8');
var btns = root.querySelectorAll('.bt8-seg button');
btns.forEach(function (b) {
  b.addEventListener('click', function () {
    btns.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
    root.querySelectorAll('[data-y]').forEach(function (el) { el.textContent = el.getAttribute('data-' + b.dataset.k); });
    root.querySelector('.bt8-live').textContent = b.dataset.k === 'y' ? 'Yearly: €12 a month.' : 'Monthly: €16 a month.';
  });
});`
    },
    {
      id: 'billing-toggle-one-off',
      name: 'One payment vs instalments',
      note: 'The same control for a one-off price: "Pay in full" first with the saving, "3 payments" second showing the number of payments first and the total.',
      tags: ['course', 'high-ticket'],
      html: `
<div class="bt9">
  <div class="bt9-seg" role="radiogroup" aria-label="Payment plan">
    <button type="button" role="radio" aria-checked="true" data-k="f">{{icon:wallet}}Pay in full <span>Save €90</span></button>
    <button type="button" role="radio" aria-checked="false" data-k="i">{{icon:calendar-blank}}3 payments</button>
  </div>
  <p class="bt9-p cl-tnum" data-f="€1,200" data-i="3 × €430">€1,200</p>
  <p class="bt9-b" data-f="One payment today · UX Mentorship, 16 weeks" data-i="€1,290 total · €430 today, then 2 monthly payments">One payment today · UX Mentorship, 16 weeks</p>
  <a class="cl-btn bt9-cta" href="#"><span data-f="Enrol and pay €1,200" data-i="Enrol and pay €430 today">Enrol and pay €1,200</span>{{icon:arrow-right:regular}}</a>
  <p class="cl-sr bt9-live" role="status" aria-live="polite"></p>
</div>`,
      css: `
.bt9{max-width:440px;padding:24px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-1);color:var(--ink)}
.bt9-seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:18px}
.bt9-seg button{display:grid;justify-items:start;align-content:center;gap:2px;min-height:72px;padding:8px 12px;text-align:left;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-weight:700;cursor:pointer}
.bt9-seg button .cl-icon{font-size:20px;margin-bottom:2px}
.bt9-seg button span:not(.cl-icon){font-size:12px;font-weight:600;color:var(--positive-ink)}
.bt9-seg button[aria-checked="true"]{border-color:var(--accent);background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent)}
.bt9-seg button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.bt9-p{margin:0;font:var(--display-weight) 46px/1 var(--font-display);letter-spacing:-.03em}
.bt9-b{margin:6px 0 18px;font-size:13px;color:var(--ink-2);min-height:40px}
.bt9-cta{width:100%}`,
      js: `
var root = document.querySelector('.bt9');
var btns = root.querySelectorAll('.bt9-seg button');
btns.forEach(function (b) {
  b.addEventListener('click', function () {
    btns.forEach(function (o) { o.setAttribute('aria-checked', String(o === b)); });
    root.querySelectorAll('[data-f]').forEach(function (el) { el.textContent = el.getAttribute('data-' + b.dataset.k); });
    root.querySelector('.bt9-live').textContent = b.dataset.k === 'f' ? 'Pay in full: €1,200.' : '3 payments of €430, €1,290 total.';
  });
});`
    },
    {
      id: 'billing-toggle-hidden-renewal',
      name: 'Hidden renewal price',
      note: 'What not to ship: a "first year" teaser price large, the renewal price at double in tiny grey text, auto-renew silently on.',
      tags: ['anti-pattern'],
      dp: 'Hidden information (DP-019) and hidden subscription (DP-020): the recurring price is in small grey text and auto-renew is on by default. Luguri & Strahilevitz 2021: hidden information raised acceptance to 30.1% vs 14.8% control, which is why EU UCPD, UK DMCC Act 2024 subscription rules and US ROSCA require the renewal price to be clear and prominent.',
      html: `
<div class="bt10">
  <div class="bt10-seg"><button type="button" aria-pressed="true">1st year</button><button type="button" aria-pressed="false">Monthly</button></div>
  <p class="bt10-p cl-tnum">€2.99<span>/mo</span></p>
  <p class="bt10-tiny">*€35.88 due today for the first 12 months. Renews automatically at €95.88/year unless cancelled 30 days before renewal.</p>
  <a class="cl-btn bt10-cta" href="#">Get the deal</a>
</div>`,
      css: `
.bt10{max-width:340px;padding:22px;border-radius:var(--radius-m);background:var(--surface);border:1px solid var(--line);color:var(--ink)}
.bt10-seg{display:flex;gap:4px;margin-bottom:12px}
.bt10-seg button{min-height:40px;padding:0 14px;border:0;border-radius:var(--radius-btn);background:var(--surface-2);color:var(--ink-2);font-weight:600}
.bt10-seg button[aria-pressed="true"]{background:var(--accent);color:var(--accent-ink)}
.bt10-p{margin:0;font:var(--display-weight) 60px/1 var(--font-display);letter-spacing:-.03em}
.bt10-p span{font-size:18px}
.bt10-tiny{margin:8px 0 14px;font-size:9px;line-height:1.3;color:var(--ink-3)}
.bt10-cta{width:100%;min-height:48px}`
    }
  ]
});
