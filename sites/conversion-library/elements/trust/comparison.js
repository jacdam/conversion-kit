(() => {
  const yes = (p, t = 'Yes') => `<span class="${p}-y">{{icon:check}}<span>${t}</span></span>`;
  const no = (p, t = 'No') => `<span class="${p}-n">{{icon:x}}<span>${t}</span></span>`;
  const part = (p, t) => `<span class="${p}-m">{{icon:minus}}<span>${t}</span></span>`;

  CL.element({
    id: 'comparison',
    family: 'trust',
    name: 'Comparison vs alternatives',
    summary: 'A table or side-by-side that compares your offer with the 2–4 options the buyer is really weighing: competitors, doing it yourself, hiring an agency, or doing nothing.',
    what: 'Buyers compare anyway; a comparison you design lets them do it on the attributes that matter, without leaving the page. It works when the alternatives are the ones the buyer actually considers, the rows are attributes they use to decide, the values are checkable and dated, and you concede the rows where the other option wins.',
    use: [
      'Category with known competitors or a common substitute (spreadsheets, an agency, a freelancer, "we\'ll do it later").',
      'Switching offers, where the status quo is the real competitor (FD-011).',
      'Services: "us vs DIY vs agency" with cost, time and risk rows (SP-019 variant).'
    ],
    avoid: [
      'Attributes picked only because you win them, or crosses everywhere on the other side: it looks fake (SP-019).',
      'Naming competitors with claims you cannot document and date: legal risk under comparative-advertising rules (EU Directive 2006/114/EC, Lanham Act).',
      'Single-attribute products where a comparison adds effort without information (AF-011).'
    ],
    placement: 'After the benefits and proof, before the price or the FAQ. Desktop: **max 5 columns**, sticky header, your column first or highlighted (tinted background + **2 px** border), rows **48–56 px**, **5–9 attributes**. Mobile: you + 1 alternative selectable with tabs, or a sticky attribute column with a visible scroll hint (SP-019). A "verified on" date under the table.',
    rules: [
      '**2–4 alternatives**, the ones the buyer really weighs, including "do nothing" or DIY when that is the true competitor.',
      '**5–9 rows**, attributes the buyer uses to decide (price over 12 months, setup time, support, lock-in), not internal features.',
      'Highlight your column: **tinted background + 2 px border**, logo in the header; put it first or second.',
      'Values short and checkable: check/cross **with text**, a number, or 2–4 words. Never colour alone.',
      '**Concede at least one row** where an alternative wins; it makes the rest believable (AU-019).',
      'Add a **"Prices verified on <month year>"** note with sources for competitor values.',
      'On mobile, never a silent horizontal scroll: use tabs (you vs one) or stacked cards, or show a scroll hint and a sticky first column.'
    ],
    mistakes: [
      'Eight columns on mobile with no scroll hint.',
      'Crosses on every row of every competitor.',
      'Outdated competitor prices with no date.',
      'Comparison buried in a separate page that nobody reaches from the pricing page.'
    ],
    principles: [
      { id: 'AF-011', name: 'Decision aids and comparison tables', grade: 'B', note: 'Häubl & Trifts 2000: comparison matrices support the two stages of the decision.' },
      { id: 'FD-011', name: 'Status quo bias', grade: 'B', note: 'To make people switch, lower the cost of switching and show the cost of staying.' },
      { id: 'PR-081', name: 'Cost-of-inaction anchor and ROI', grade: 'C' },
      { id: 'AU-019', name: 'Two-sided messages (admitting limits)', grade: 'A' },
      { id: 'AU-014', name: 'Verifiability and third parties', grade: 'C' }
    ],
    evidence: 'NN/g: comparison tables support compensatory decisions "among a small set of alternatives (usually fewer than 5–7)" and are useful to compare an organisation\'s products with a competitor\'s. Häubl & Trifts 2000 (Marketing Science): interactive comparison matrices reduce effort and improve choice quality. O\'Keefe 1999: two-sided refutational messages are more credible. No conversion test on competitor tables was verified (SP-019: CONVENTION/PRACTITIONER).',
    designRules: ['SP-019', 'PT-015', 'CTA-012'],
    sources: [
      { label: 'NN/g, Comparison tables for products, services, and features', url: 'https://www.nngroup.com/articles/comparison-tables/' },
      { label: 'Häubl & Trifts 2000, Interactive Decision Aids, Marketing Science', url: 'https://doi.org/10.1287/mksc.19.1.4.15178' }
    ],
    checklist: [
      '**2–4 real alternatives, 5–9 buyer attributes, your column highlighted, a "verified on" date.**',
      'At least one row conceded; icons paired with text.',
      'Mobile: tabs, cards or a sticky column with a visible scroll hint.'
    ],
    variants: [
      {
        id: 'comparison-us-vs-them',
        name: 'Us vs 2 competitors',
        note: 'The SP-019 table: your column tinted with a 2 px border, 6 rows, one row conceded, date and source note. Columns fit at 390 px.',
        tags: ['SaaS', 'pricing', 'table'],
        html: `
<figure class="cm1">
  <table class="cm1-t">
    <caption class="cl-sr">Kanbo compared with two alternatives</caption>
    <thead><tr><th scope="col"><span class="cl-sr">Feature</span></th><th scope="col" class="cm1-us"><span class="cm1-tag">{{icon:seal-check}}Our pick</span>Kanbo</th><th scope="col">Trellow</th><th scope="col">Asanio</th></tr></thead>
    <tbody>
      <tr><th scope="row">Price, 10 seats / year</th><td class="cm1-us"><b>€960</b></td><td>€1,200</td><td>€1,320</td></tr>
      <tr><th scope="row">Client portal</th><td class="cm1-us">${yes('cm1', 'Included')}</td><td>${part('cm1', 'Add-on')}</td><td>${no('cm1')}</td></tr>
      <tr><th scope="row">Time tracking</th><td class="cm1-us">${yes('cm1')}</td><td>${no('cm1')}</td><td>${yes('cm1')}</td></tr>
      <tr><th scope="row">EU data hosting</th><td class="cm1-us">${yes('cm1')}</td><td>${yes('cm1')}</td><td>${no('cm1', 'US only')}</td></tr>
      <tr><th scope="row">Integrations</th><td class="cm1-us">60</td><td>200+</td><td><b>300+</b></td></tr>
      <tr><th scope="row">Free migration</th><td class="cm1-us">${yes('cm1')}</td><td>${no('cm1')}</td><td>${no('cm1')}</td></tr>
    </tbody>
  </table>
  <figcaption class="cm1-cap">Prices verified on public pricing pages, November 2026. Asanio wins on integrations.</figcaption>
</figure>`,
        css: `
.cm1{max-width:760px;margin:0}
.cm1-t{width:100%;border-collapse:separate;border-spacing:0;font-size:15px;table-layout:fixed}
.cm1-t th,.cm1-t td{padding:12px 10px;text-align:center;border-bottom:1px solid var(--line);vertical-align:middle}
.cm1-t thead th{font:var(--display-weight) 15px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink);position:sticky;top:0;background:var(--paper);vertical-align:bottom}
.cm1-t tbody th{text-align:left;font-weight:600;font-size:14px;color:var(--ink);width:34%}
.cm1-t td{color:var(--ink-2)}
.cm1-t .cm1-us{background:var(--accent-soft);color:var(--ink);box-shadow:inset 1px 0 0 var(--em),inset -1px 0 0 var(--em)}
.cm1-t thead .cm1-us{box-shadow:inset 1px 0 0 var(--em),inset -1px 0 0 var(--em),inset 0 2px 0 var(--em);border-radius:var(--radius-s) var(--radius-s) 0 0;background:var(--accent-soft)}
.cm1-t tbody tr:last-child .cm1-us{box-shadow:inset 1px 0 0 var(--em),inset -1px 0 0 var(--em),inset 0 -1px 0 var(--em)}
.cm1-tag{display:flex;align-items:center;justify-content:center;gap:4px;margin-bottom:4px;font:500 10px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--em)}
.cm1-tag .cl-icon{font-size:13px;color:inherit}
.cm1-y,.cm1-n,.cm1-m{display:inline-flex;align-items:center;gap:4px;font-size:13px}
.cm1-y .cl-icon{font-size:18px;color:var(--positive)}
.cm1-n .cl-icon,.cm1-m .cl-icon{font-size:16px;color:var(--ink-3)}
.cm1-cap{margin-top:10px;font-size:13px;color:var(--ink-2)}
@media (max-width:480px){.cm1-t{font-size:13px}.cm1-t th,.cm1-t td{padding:10px 4px}.cm1-y span,.cm1-n span,.cm1-m span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.cm1-tag{font-size:9px}.cm1-t tbody th{width:38%;font-size:13px}.cm1-t thead th{font-size:13px}}`
      },
      {
        id: 'comparison-diy-agency-us',
        name: 'DIY vs agency vs us',
        note: 'For services (SP-019 variant): three cards with cost, time, risk and who does the work; the middle one is yours and lifted.',
        tags: ['services', 'agency', 'cards'],
        html: `
<div class="cm2">
  <article class="cm2-c"><span class="cl-icon-tile">{{icon:user}}</span><h3>Do it yourself</h3><dl><div><dt>Cost</dt><dd>€0 + 60 hours</dd></div><div><dt>Live in</dt><dd>2–4 months</dd></div><div><dt>Risk</dt><dd>You learn Google Ads on your budget</dd></div><div><dt>Who works</dt><dd>You, evenings</dd></div></dl></article>
  <article class="cm2-c cm2-us cl-feature cl-spot"><p class="cm2-badge">{{icon:crown-simple}} Our offer</p><h3>Clickwise</h3><dl><div><dt>Cost</dt><dd>€900 / month</dd></div><div><dt>Live in</dt><dd>10 days</dd></div><div><dt>Risk</dt><dd>Month-to-month, cancel with 30 days' notice</dd></div><div><dt>Who works</dt><dd>A named specialist, 6 accounts max</dd></div></dl><a class="cl-btn cm2-btn" href="#">Get the free audit {{icon:arrow-right:regular}}</a></article>
  <article class="cm2-c"><span class="cl-icon-tile">{{icon:buildings}}</span><h3>Large agency</h3><dl><div><dt>Cost</dt><dd>€2,500+ / month</dd></div><div><dt>Live in</dt><dd>4–6 weeks</dd></div><div><dt>Risk</dt><dd>12-month contract</dd></div><div><dt>Who works</dt><dd>A junior, 30+ accounts</dd></div></dl></article>
</div>`,
        css: `
.cm2{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;max-width:940px;align-items:center}
.cm2-c{padding:20px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.cm2-c .cl-icon-tile{display:grid;font-size:14px;margin-bottom:12px}
.cm2-c h3{margin:0 0 12px;font:var(--display-weight) 20px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.cm2-c dl{display:grid;gap:10px;margin:0}
.cm2-c dt{font:600 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.cm2-c dd{margin:3px 0 0;font-size:14px;color:var(--ink)}
.cm2-us{padding:26px 22px;border-color:var(--hairline);background:var(--raise);box-shadow:var(--shadow-2)}
.cm2-badge{display:inline-flex;align-items:center;gap:5px;margin:0 0 10px;padding:4px 10px;border-radius:var(--radius-pill);background:var(--accent);color:var(--accent-ink);font:600 11px/1.4 var(--font-text);text-transform:uppercase;letter-spacing:.06em}
.cm2-badge .cl-icon{font-size:14px;color:inherit}
.cm2-btn{display:flex;width:100%;margin-top:18px;text-decoration:none}
@media (max-width:760px){.cm2{grid-template-columns:1fr}.cm2-us{order:-1}}`
      },
      {
        id: 'comparison-old-new',
        name: 'Old way vs new way',
        note: 'Two-column "before / after" of the process, row by row, without naming competitors. Villain is the practice, not a brand (CP-087).',
        tags: ['SaaS', 'landing', 'narrative'],
        html: `
<section class="cm3" aria-label="Old way and new way">
  <div class="cm3-head"><p>{{icon:x-circle}} The spreadsheet way</p><p>{{icon:check-circle}} With Rotawise</p></div>
  <ul class="cm3-l">
    <li><span>Sunday evening rebuilding next week's rota</span><span>Rota drafted from availability in 4 minutes</span></li>
    <li><span>WhatsApp group with 40 messages about swaps</span><span>Staff swap shifts in the app, you approve</span></li>
    <li><span>Overtime spotted when payroll arrives</span><span>Warning before you publish a shift over 40 h</span></li>
    <li><span>"I never saw the new rota"</span><span>Read receipts per person</span></li>
  </ul>
</section>`,
        css: `
.cm3{max-width:820px}
.cm3-head,.cm3-l li{display:grid;grid-template-columns:1fr 1fr;gap:0}
.cm3-head p{display:flex;align-items:center;gap:8px;margin:0;padding:12px 16px;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em}
.cm3-head .cl-icon{font-size:17px}
.cm3-head p:first-child{color:var(--ink-2)}
.cm3-head p:first-child .cl-icon{color:var(--ink-3)}
.cm3-head p:last-child{background:var(--accent);color:var(--accent-ink);border-radius:var(--radius-s) var(--radius-s) 0 0}
.cm3-head p:last-child .cl-icon{color:inherit}
.cm3-l{margin:0;padding:0;list-style:none}
.cm3-l span{padding:14px 16px;font-size:15px;border-top:1px solid var(--line)}
.cm3-l span:first-child{color:var(--ink-2);text-decoration:line-through;text-decoration-color:var(--ink-3);text-decoration-thickness:1px}
.cm3-l span:last-child{background:var(--surface);color:var(--ink);font-weight:600;border-inline:1px solid var(--line)}
.cm3-l li:last-child span:last-child{border-bottom:1px solid var(--line)}
@media (max-width:520px){.cm3-head{display:none}.cm3-l li{grid-template-columns:1fr;margin-bottom:10px}.cm3-l span:first-child::before{content:"Before: ";font-weight:700;text-decoration:none;display:inline}.cm3-l span:last-child{border:1px solid var(--line);border-top:0}.cm3-l span:last-child::before{content:"Now: ";font-weight:700}}`
      },
      {
        id: 'comparison-cost-12-months',
        name: '12-month cost breakdown',
        note: 'Cost of alternatives as stacked bars over a year (SP-019 variant, PR-081): shows the hidden costs of the status quo with every line itemised.',
        tags: ['B2B', 'SaaS', 'ROI'],
        html: `
<figure class="cm4">
  <figcaption class="cm4-h">What a year of bookkeeping <span class="cl-mark">really costs</span> a 3-person studio</figcaption>
  <div class="cm4-row">
    <p class="cm4-l"><strong>Accountant only</strong><span class="cl-tnum">€4,800</span></p>
    <div class="cm4-bar" role="img" aria-label="Accountant fees 3,600 euros plus 1,200 euros of your time"><span style="--w:75%" class="cm4-a"></span><span style="--w:25%" class="cm4-t"></span></div>
  </div>
  <div class="cm4-row">
    <p class="cm4-l"><strong>Spreadsheets + accountant at year end</strong><span class="cl-tnum">€4,150</span></p>
    <div class="cm4-bar" role="img" aria-label="Year-end accountant 1,450 euros plus 2,700 euros of your time"><span style="--w:30%" class="cm4-a"></span><span style="--w:56%" class="cm4-t"></span></div>
  </div>
  <div class="cm4-row cm4-us cl-feature">
    <p class="cm4-l"><strong>{{icon:seal-check}} Ledgerly + accountant review</strong><span class="cl-tnum">€2,380</span></p>
    <div class="cm4-bar" role="img" aria-label="Ledgerly 480 euros, accountant review 1,450 euros, your time 450 euros"><span style="--w:10%" class="cm4-s"></span><span style="--w:30%" class="cm4-a"></span><span style="--w:9%" class="cm4-t"></span></div>
  </div>
  <p class="cm4-key"><span><i class="cm4-s"></i>Software</span><span><i class="cm4-a"></i>Accountant fees</span><span><i class="cm4-t"></i>Your time at €30/h</span></p>
  <p class="cm4-n">Based on median fees from 42 studio clients, 2025. Your time: hours logged in our onboarding survey.</p>
</figure>`,
        css: `
.cm4{max-width:640px;margin:0}
.cm4-h{margin:0 0 18px;font:var(--display-weight) 22px/1.25 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.cm4-row{margin-bottom:14px}
.cm4-l{display:flex;justify-content:space-between;gap:12px;margin:0 0 6px;font-size:14px;color:var(--ink)}
.cm4-l strong{display:inline-flex;align-items:center;gap:6px}
.cm4-l .cl-icon{font-size:17px;color:var(--em)}
.cm4-l span{font-weight:700}
.cm4-bar{display:flex;height:16px;border-radius:var(--radius-pill);background:var(--surface-2);overflow:hidden}
.cm4-bar span{width:var(--w)}
.cm4-a{background:var(--ink-3)}
.cm4-t{background:var(--warn)}
.cm4-s{background:var(--accent)}
.cm4-us{padding:14px;margin-inline:-14px;border:1px solid var(--hairline);border-radius:var(--radius-m);background:var(--surface)}
.cm4-key{display:flex;flex-wrap:wrap;gap:6px 16px;margin:6px 0 8px;font-size:13px;color:var(--ink-2)}
.cm4-key span{display:inline-flex;align-items:center;gap:6px}
.cm4-key i{width:12px;height:12px;border-radius:var(--radius-s)}
.cm4-n{margin:0;font-size:12px;color:var(--ink-2)}`
      },
      {
        id: 'comparison-mobile-tabs',
        name: 'Mobile: pick a rival',
        note: 'The SP-019 mobile pattern: your column always visible, the competitor chosen with tabs, so two columns fit at 320 px.',
        tags: ['mobile', 'SaaS', 'interactive'],
        html: `
<div class="cm5">
  <div class="cm5-tabs" role="tablist" aria-label="Compare Fieldnote with">
    <button role="tab" aria-selected="true" data-i="0">Notely</button>
    <button role="tab" aria-selected="false" tabindex="-1" data-i="1">Papyr</button>
    <button role="tab" aria-selected="false" tabindex="-1" data-i="2">Paper notebook</button>
  </div>
  <table class="cm5-t" role="tabpanel" aria-live="polite">
    <caption class="cl-sr">Fieldnote compared with the selected alternative</caption>
    <thead><tr><th scope="col"><span class="cl-sr">Feature</span></th><th scope="col" class="cm5-us">Fieldnote</th><th scope="col" class="cm5-rival">Notely</th></tr></thead>
    <tbody>
      <tr><th scope="row">{{icon:tag}}Price / year</th><td class="cm5-us">€48</td><td data-v="€60|€96|€12"></td></tr>
      <tr><th scope="row">{{icon:wifi-slash}}Works offline</th><td class="cm5-us">{{icon:check}}<span>Yes</span></td><td data-v="No|Yes|Yes"></td></tr>
      <tr><th scope="row">{{icon:magnifying-glass}}Handwriting search</th><td class="cm5-us">{{icon:check}}<span>Yes</span></td><td data-v="Yes|No|No"></td></tr>
      <tr><th scope="row">{{icon:microphone}}Audio sync</th><td class="cm5-us">{{icon:check}}<span>Yes</span></td><td data-v="No|No|No"></td></tr>
      <tr><th scope="row">{{icon:battery-medium}}Battery needed</th><td class="cm5-us">Yes</td><td data-v="Yes|Yes|Never"></td></tr>
    </tbody>
  </table>
  <template class="cm5-ic" data-k="Yes">{{icon:check}}</template><template class="cm5-ic" data-k="No">{{icon:x}}</template>
  <p class="cm5-n">Verified November 2026 on each app's store page.</p>
</div>`,
        css: `
.cm5{max-width:420px}
.cm5-tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px}
.cm5-tabs button{flex:none;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);color:var(--ink-2);font-weight:600;cursor:pointer}
.cm5-tabs button[aria-selected="true"]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
.cm5-tabs button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.cm5-t{width:100%;margin-top:12px;border-collapse:collapse;font-size:15px;table-layout:fixed}
.cm5-t th,.cm5-t td{padding:12px 8px;border-bottom:1px solid var(--line);text-align:center}
.cm5-t tbody th{text-align:left;font-weight:600;font-size:14px;width:42%;color:var(--ink)}
.cm5-t tbody th .cl-icon{font-size:16px;margin-right:6px}
.cm5-t td{color:var(--ink-2)}
.cm5-t td .cl-icon{font-size:17px;margin-right:4px;color:var(--ink-3)}
.cm5-t .cm5-us .cl-icon,.cm5-t td[data-k="Yes"] .cl-icon{color:var(--positive)}
.cm5-t thead th{font:var(--display-weight) 14px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.cm5-us{background:var(--accent-soft);color:var(--ink);font-weight:700;box-shadow:inset 1px 0 0 var(--em),inset -1px 0 0 var(--em)}
.cm5-n{margin:10px 0 0;font-size:12px;color:var(--ink-2)}`,
        js: `
const root = document.querySelector('.cm5');
const tabs = [...root.querySelectorAll('[role=tab]')];
const head = root.querySelector('.cm5-rival');
const cells = [...root.querySelectorAll('td[data-v]')];
const show = (t) => {
  const i = +t.dataset.i;
  tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
  head.textContent = t.textContent;
  cells.forEach(c => {
    const v = c.dataset.v.split('|')[i];
    const ic = c.closest('tr').textContent.includes('Battery') ? null : root.querySelector('.cm5-ic[data-k="' + v + '"]');
    c.replaceChildren();
    if (ic) c.append(ic.content.cloneNode(true));
    const t = document.createElement('span'); t.textContent = v; c.append(t);
    c.dataset.k = ic ? v : '';
  });
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => show(t));
  t.addEventListener('keydown', e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; show(n); n.focus(); }
  });
});
show(tabs[0]);`
      },
      {
        id: 'comparison-sticky-scroll',
        name: 'Wide table with scroll hint',
        note: 'Five columns on desktop; on mobile the attribute column sticks, the table scrolls inside its frame and a fade + "Swipe" hint says so.',
        tags: ['e-commerce', 'table', 'mobile'],
        html: `
<div class="cm6">
  <p class="cm6-hint" aria-hidden="true">Swipe to compare {{icon:arrow-right:regular}}</p>
  <div class="cm6-scroll" tabindex="0" role="region" aria-label="Robot vacuum comparison, scrollable">
    <table class="cm6-t">
      <caption class="cl-sr">Robot vacuums compared</caption>
      <thead><tr><th scope="col">Model</th><th scope="col" class="cm6-us">{{icon:seal-check}} Dusto S2</th><th scope="col">Brand R</th><th scope="col">Brand E</th><th scope="col">Brand X</th></tr></thead>
      <tbody>
        <tr><th scope="row">Price</th><td class="cm6-us">€399</td><td>€549</td><td>€329</td><td>€699</td></tr>
        <tr><th scope="row">Suction</th><td class="cm6-us">6,000 Pa</td><td>5,500 Pa</td><td>3,000 Pa</td><td>7,000 Pa</td></tr>
        <tr><th scope="row">Self-empty dock</th><td class="cm6-us">{{icon:check}} Included</td><td>{{icon:minus}} +€150</td><td>{{icon:x}} No</td><td>{{icon:check}} Included</td></tr>
        <tr><th scope="row">Mop lift on carpet</th><td class="cm6-us">{{icon:check}} Yes</td><td>{{icon:check}} Yes</td><td>{{icon:x}} No</td><td>{{icon:check}} Yes</td></tr>
        <tr><th scope="row">Warranty</th><td class="cm6-us">3 years</td><td>2 years</td><td>2 years</td><td>2 years</td></tr>
        <tr><th scope="row">Spare parts</th><td class="cm6-us">7 years</td><td>Not stated</td><td>Not stated</td><td>5 years</td></tr>
      </tbody>
    </table>
  </div>
  <p class="cm6-n">Manufacturer list prices and specs, checked 3 November 2026.</p>
</div>`,
        css: `
.cm6{max-width:820px;position:relative}
.cm6-hint .cl-icon{font-size:14px;color:inherit}
.cm6-hint{display:none;margin:0 0 6px;font:600 12px/1 var(--font-mono);color:var(--ink-2);text-align:right}
.cm6-scroll{overflow-x:auto;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);-webkit-overflow-scrolling:touch;background-image:linear-gradient(90deg,transparent calc(100% - 28px),color-mix(in oklch,var(--ink) 10%,transparent));background-attachment:local,scroll}
.cm6-scroll:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.cm6-t{width:100%;min-width:560px;border-collapse:separate;border-spacing:0;font-size:14px}
.cm6-t th,.cm6-t td{padding:14px 12px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap}
.cm6-t tbody tr:last-child>*{border-bottom:0}
.cm6-t thead th{font:var(--display-weight) 14px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink);background:var(--surface-2)}
.cm6-t td{color:var(--ink-2)}
.cm6-t td .cl-icon{font-size:16px;color:var(--ink-3)}
.cm6-t thead .cl-icon{font-size:16px;color:var(--em)}
.cm6-t th[scope=row],.cm6-t thead th:first-child{position:sticky;left:0;z-index:1;background:var(--surface);color:var(--ink);font-weight:600;box-shadow:1px 0 0 var(--line)}
.cm6-t thead th:first-child{background:var(--surface-2)}
.cm6-t .cm6-us{background:var(--accent-soft);color:var(--ink);font-weight:700;box-shadow:inset 1px 0 0 var(--em),inset -1px 0 0 var(--em)}
.cm6-t .cm6-us .cl-icon{color:var(--positive)}
.cm6-n{margin:10px 0 0;font-size:12px;color:var(--ink-2)}
@media (max-width:620px){.cm6-hint{display:block}}`
      },
      {
        id: 'comparison-do-nothing',
        name: 'Cost of doing nothing',
        note: 'Status quo as the competitor (FD-011): two panels, "if you wait 12 months" vs "if you start now", with the maths shown.',
        tags: ['B2B', 'energy', 'ROI'],
        html: `
<section class="cm7" aria-labelledby="cm7-h">
  <h3 class="cm7-h" id="cm7-h">A 6 kW solar roof in Bologna: start now or wait a year?</h3>
  <div class="cm7-g">
    <div class="cm7-p"><p class="cm7-k">{{icon:hourglass-medium}} Wait 12 months</p><p class="cm7-big cl-tnum">€1,740</p><p class="cm7-sub">paid in electricity bills</p><ul><li>Electricity bills at €145 / month</li><li>Today\'s quote is held for 60 days, not 12 months</li><li>Installers booked 10 weeks ahead in spring</li></ul></div>
    <div class="cm7-p cm7-us cl-feature"><p class="cm7-k">{{icon:lightning}} Start this month</p><p class="cm7-big cl-tnum">€560</p><p class="cm7-sub">paid in bills, €1,180 kept</p><ul><li>Bills down to ~€47 / month from installation</li><li>Price fixed in writing: €11,400 installed</li><li>Installed in 3 weeks, our crew, not subcontractors</li></ul></div>
  </div>
  <p class="cm7-n">First-year figures for a 4-person household using 4,200 kWh. Your quote uses your own bills.</p>
  <a class="cl-btn cm7-btn" href="#">Get my roof estimate {{icon:arrow-right:regular}}</a>
</section>`,
        css: `
.cm7{max-width:760px}
.cm7-h{margin:0 0 18px;font:var(--display-weight) clamp(22px,3vw,28px)/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink);max-width:30ch}
.cm7-g{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.cm7-p{padding:20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2)}
.cm7-us{background:var(--raise);border-color:var(--hairline);box-shadow:var(--shadow-2)}
.cm7-us .cm7-big{color:var(--em)}
.cm7-k .cl-icon{font-size:16px}
.cm7-k{display:flex;align-items:center;gap:6px;margin:0;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.cm7-sub{margin:-6px 0 12px;font-size:13px;color:var(--ink-2)}
.cm7-big{margin:10px 0 12px;font:var(--display-weight) 40px/1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.cm7-p ul{display:grid;gap:6px;margin:0;padding-left:18px;font-size:14px;color:var(--ink)}
.cm7-n{margin:12px 0 16px;font-size:13px;color:var(--ink-2)}
.cm7-btn{text-decoration:none}
@media (max-width:560px){.cm7-g{grid-template-columns:1fr}.cm7-us{order:-1}}`
      },
      {
        id: 'comparison-stacked-cards',
        name: 'Row-by-row stacked cards',
        note: 'Mobile-first: each attribute is a card with the three answers stacked, so nothing scrolls sideways. Good for DTC and supplements.',
        tags: ['mobile', 'DTC', 'cards'],
        html: `
<div class="cm8">
  <section class="cm8-c cl-spot"><h3>{{icon:barbell}} Protein per serving</h3><p class="cm8-us"><span>Oatwise</span><b>21 g</b></p><p><span>Supermarket bar</span><b>9 g</b></p><p><span>Whey shake</span><b>24 g</b></p></section>
  <section class="cm8-c cl-spot"><h3>{{icon:drop}} Added sugar</h3><p class="cm8-us"><span>Oatwise</span><b>2 g</b></p><p><span>Supermarket bar</span><b>14 g</b></p><p><span>Whey shake</span><b>1 g</b></p></section>
  <section class="cm8-c cl-spot"><h3>{{icon:tag}} Price per serving</h3><p class="cm8-us"><span>Oatwise</span><b>€1.60</b></p><p><span>Supermarket bar</span><b>€1.20</b></p><p><span>Whey shake</span><b>€0.95</b></p></section>
  <p class="cm8-n">Label values from the three best-selling products in each category, a national supermarket chain, October 2026.</p>
</div>`,
        css: `
.cm8{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;max-width:760px}
.cm8-c{padding:16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.cm8-c h3 .cl-icon{font-size:16px}
.cm8-c h3{display:flex;align-items:center;gap:8px;margin:0 0 12px;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.cm8-c p{display:flex;justify-content:space-between;gap:10px;margin:0;padding:8px 10px;font-size:14px;border-radius:var(--radius-s);color:var(--ink-2)}
.cm8-c p b{color:var(--ink)}
.cm8-c .cm8-us{background:var(--accent-soft);color:var(--ink);font-weight:600;box-shadow:inset 0 0 0 1px var(--em)}
.cm8-c .cm8-us b{color:var(--em)}
.cm8-n{grid-column:1/-1;margin:0;font-size:12px;color:var(--ink-2)}`
      },
      {
        id: 'comparison-switch-migration',
        name: 'Switching table with migration',
        note: 'For competitive takeover pages ("Switch from X"): what changes, what stays, and the switching cost removed (FD-011).',
        tags: ['SaaS', 'switch page', 'B2B'],
        html: `
<section class="cm9" aria-labelledby="cm9-h">
  <h3 class="cm9-h" id="cm9-h">Moving from Mailbloom to <span class="cl-mark">Postino</span></h3>
  <dl class="cm9-l">
    <div><dt>Your lists and tags</dt><dd><span class="cm9-k">{{icon:check}}Stays</span>Imported in one click, tags and consent dates kept</dd></div>
    <div><dt>Templates</dt><dd><span class="cm9-k">{{icon:check}}Stays</span>We rebuild your top 5 for free</dd></div>
    <div><dt>Monthly price, 10k contacts</dt><dd><span class="cm9-k cm9-c">{{icon:arrows-clockwise}}Changes</span>€89 <span class="cl-sr">to</span>{{icon:arrow-right:regular}} <strong class="cl-tnum">€54</strong></dd></div>
    <div><dt>Automations</dt><dd><span class="cm9-k cm9-c">{{icon:arrows-clockwise}}Changes</span>Rebuilt with you on a 45-minute call</dd></div>
    <div><dt>Deliverability</dt><dd><span class="cm9-k cm9-c">{{icon:arrows-clockwise}}Changes</span>2-week warm-up on a new sending domain</dd></div>
  </dl>
  <a class="cl-btn cm9-btn" href="#">{{icon:calendar-check:regular}} Book a free migration</a>
</section>`,
        css: `
.cm9{max-width:640px}
.cm9-h{margin:0 0 16px;font:var(--display-weight) 24px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.cm9-l{margin:0;border-top:1px solid var(--line)}
.cm9-l div{display:grid;grid-template-columns:200px 1fr;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)}
.cm9-l dt{font-weight:600;font-size:15px;color:var(--ink)}
.cm9-l dd>.cl-icon{font-size:15px;align-self:center}
.cm9-l dd strong{color:var(--em)}
.cm9-l dd{margin:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;font-size:15px;color:var(--ink-2)}
.cm9-k{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:var(--radius-pill);background:var(--positive-soft);color:var(--positive-ink);font:600 11px/1.5 var(--font-mono);text-transform:uppercase;letter-spacing:.06em}
.cm9-k .cl-icon{font-size:13px;color:inherit}
.cm9-k.cm9-c{background:var(--warn-soft);color:var(--warn-ink)}
.cm9-btn{margin-top:20px;text-decoration:none}
@media (max-width:520px){.cm9-l div{grid-template-columns:1fr;gap:4px}}`
      },
      {
        id: 'comparison-rigged',
        name: 'Rigged checklist',
        note: 'What not to ship: rows picked only because you win, crosses on every competitor cell, unnamed "Others" and no date.',
        tags: ['anti-pattern'],
        dp: 'Misleading comparison (SP-019 common errors; comparison prevention DP-036): cherry-picked attributes, unverifiable crosses and no date. Comparative advertising must be objective and verifiable under EU Directive 2006/114/EC and UCPD; the FTC treats unsubstantiated competitor claims as deceptive. Fix: buyer attributes, a conceded row, sources and a date.',
        html: `
<table class="cm10">
  <caption class="cl-sr">Rigged comparison example</caption>
  <thead><tr><th scope="col"><span class="cl-sr">Feature</span></th><th scope="col">Us</th><th scope="col">Others</th></tr></thead>
  <tbody>
    <tr><th scope="row">Made with love</th><td>{{icon:check:bold}}<span class="cl-sr">Yes</span></td><td>{{icon:x:bold}}<span class="cl-sr">No</span></td></tr>
    <tr><th scope="row">Our patented FlowCore™</th><td>{{icon:check:bold}}<span class="cl-sr">Yes</span></td><td>{{icon:x:bold}}<span class="cl-sr">No</span></td></tr>
    <tr><th scope="row">Award-winning</th><td>{{icon:check:bold}}<span class="cl-sr">Yes</span></td><td>{{icon:x:bold}}<span class="cl-sr">No</span></td></tr>
    <tr><th scope="row">Best quality</th><td>{{icon:check:bold}}<span class="cl-sr">Yes</span></td><td>{{icon:x:bold}}<span class="cl-sr">No</span></td></tr>
  </tbody>
</table>`,
        css: `
.cm10{border-collapse:collapse;min-width:280px;max-width:420px;width:100%;font-size:15px;background:var(--surface)}
.cm10 th,.cm10 td{padding:10px 14px;border:1px solid var(--line);text-align:center}
.cm10 tbody th{text-align:left;font-weight:500}
.cm10 th,.cm10 td{color:var(--ink)}
.cm10 td .cl-icon{font-size:18px}
.cm10 tbody td:nth-child(2) .cl-icon{color:var(--positive)}
.cm10 tbody td:nth-child(3) .cl-icon{color:var(--danger)}`
      }
    ]
  });
})();
