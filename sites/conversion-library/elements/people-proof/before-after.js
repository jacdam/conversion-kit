CL.element({
  id: 'before-after',
  family: 'people-proof',
  name: 'Before / after comparison',
  summary: 'Two comparable states of the same thing, same framing, scale and unit, shown side by side, on a slider or as numbers over time.',
  what: 'The visual form of Before–After–Bridge: the visitor sees where a real customer started, where they ended and, ideally, how long it took. It is the most persuasive proof for visible outcomes (renovations, gardens, design, dashboards, teeth, skin) and the easiest to fake, so credibility comes from honest framing: same angle and light, a date, a named customer and a "results vary" line where outcomes differ.',
  use: [
    'Outcomes you can photograph or measure the same way twice: home improvement, landscaping, cleaning, web redesign, performance, finance dashboards.',
    'Case studies and service pages, next to the CTA that buys the same result.',
    'Health, fitness and beauty only with real, unretouched, dated customer photos, a typical-result statement and the claim rules of the sector.'
  ],
  avoid: [
    'The two photos differ in light, angle, distance or scale: the comparison becomes manipulation.',
    'Medical, weight-loss or cosmetic claims that are not substantiated or not typical: regulated sectors need prudence (EM-009).',
    'You cannot show who it is and when it was taken: an anonymous before/after reads as stock.'
  ],
  placement: 'In the case-study section or right before the CTA that sells the outcome. Labels "Before"/"After" fixed **top-left** of each panel; slider full width on mobile, panels stacked under **600 px**. Disclaimer **12–13 px** directly under the comparison, not in the footer.',
  rules: [
    'Show **two comparable states**: same framing, same light, same scale, same unit. If you cannot, do not show it.',
    'Fixed labels **"Before" / "After" top-left** of each panel, with the **date or the elapsed time** ("Week 1 → Week 12").',
    'Slider: handle **≥ 44 px**, operable with **arrow keys**, value announced ("62% after shown"); Home/End jump to the ends.',
    'On mobile, stack the panels or make the slider **full width**; never two tiny thumbnails side by side.',
    'Name the customer and the context (city, project, product used), and link the full case when there is one.',
    'Where results differ between people, put **"Results vary"** with the typical range **directly under** the comparison, 12–13 px, ≥ 4.5:1 contrast.',
    'Numbers: before and after **in the same unit and on the same axis**, with the base and the period.'
  ],
  mistakes: [
    'Different light, angle or scale between the two images.',
    'Percentages without base or period.',
    'A disclaimer hidden in the footer or in 9 px grey.',
    'Anonymous "a client" before/after.'
  ],
  principles: [
    { id: 'EM-009', name: 'Before–After–Bridge', grade: 'C', note: 'The after must be credible; in regulated sectors (health) be prudent with before/after images.' },
    { id: 'CP-035', name: 'BAB (Before–After–Bridge)', grade: 'C' },
    { id: 'SP-034', name: 'Case studies with numbers', grade: 'C' },
    { id: 'SP-025', name: 'Customer photos and videos (visual UGC)', grade: 'C', note: 'For services: before/after photos, student work, results.' },
    { id: 'AU-019', name: 'Two-sided messages (admitting limits)', grade: 'A', note: 'A stated typical range is more credible than a best case.' },
    { id: 'AU-013', name: 'Specificity and precision of numbers', grade: 'B' }
  ],
  evidence: 'No verified conversion test on before/after blocks (SP-018: convention). Supporting evidence: NN/g (Singapore study) recommends photos "from all phases of the service, not just the end result"; O\'Keefe 1999 meta-analysis: two-sided refutational messages are more credible and more persuasive outside advertising; PowerReviews 2023: **73%** consider customer photos and videos.',
  designRules: ['SP-018', 'IC-007'],
  sources: [
    { label: 'NN/g, Trustworthiness in Web Design', url: 'https://www.nngroup.com/articles/trustworthy-design/' },
    { label: 'Stanford, Guidelines for Web Credibility', url: 'https://credibility.stanford.edu/guidelines/index.html' }
  ],
  checklist: [
    '**Before and after share framing, light, scale and unit, and carry fixed labels with date or elapsed time.**',
    'Slider is keyboard operable with a 44 px handle and an announced value.',
    '"Results vary" with the typical range sits directly under any outcome that differs between people.'
  ],
  variants: [
    {
      id: 'before-after-slider',
      name: 'Drag slider (keyboard accessible)',
      note: 'The classic reveal slider built on a native range input: drag, arrow keys, Home/End, value announced. Renovation and cleaning.',
      tags: ['home services', 'interactive', 'renovation'],
      html: `
<figure class="ba1">
  <div class="ba1-stage" style="--pos:50%">
    <div class="cl-photo ba1-img ba1-after" aria-hidden="true">{{photo:s-kitchen-after}}</div>
    <div class="ba1-clip" aria-hidden="true"><div class="cl-photo ba1-img ba1-before">{{photo:s-kitchen-before}}</div></div>
    <span class="ba1-lab ba1-lb" aria-hidden="true">Before · Mar 2026</span>
    <span class="ba1-lab ba1-la" aria-hidden="true">After · May 2026</span>
    <span class="ba1-handle" aria-hidden="true"><span class="ba1-knob">{{icon:arrows-left-right:bold}}</span></span>
    <input class="ba1-range" type="range" min="0" max="100" value="50" aria-label="Compare the kitchen before and after: drag or use arrow keys" aria-valuetext="50% before shown">
  </div>
  <figcaption class="ba1-cap"><strong>Kitchen refitted in 9 days</strong> · Same camera position, both shot at 11am. The Kaur family, Wolverhampton.</figcaption>
</figure>`,
      css: `
.ba1{margin:0;max-width:640px;display:grid;gap:var(--space-2)}
.ba1-stage{position:relative;aspect-ratio:3/2;border-radius:var(--radius-m);overflow:hidden;touch-action:pan-y;box-shadow:var(--shadow-2)}
.ba1-img{position:absolute;inset:0;aspect-ratio:auto;border-radius:0}
.ba1-clip{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--pos)) 0 0)}
.ba1-lab{position:absolute;top:10px;padding:4px 8px;border-radius:var(--radius-s);background:oklch(0% 0 0 / .72);color:#fff;font:600 12px/1 var(--font-mono)}
.ba1-lb{left:10px}
.ba1-la{right:10px}
.ba1-handle{position:absolute;top:0;bottom:0;left:var(--pos);width:3px;margin-left:-1.5px;background:#fff;pointer-events:none}
.ba1-knob{position:absolute;top:50%;left:50%;display:grid;place-items:center;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:#fff;box-shadow:0 2px 10px oklch(0% 0 0 / .35)}
.ba1-knob .cl-icon{font-size:20px;color:oklch(25% 0.02 258)}
.ba1-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize}
.ba1-stage:has(.ba1-range:focus-visible) .ba1-knob{outline:3px solid var(--accent);outline-offset:2px}
.ba1-cap{font-size:13px;color:var(--ink-2)}
.ba1-cap strong{color:var(--ink)}`,
      js: `
const root = document.querySelector('.ba1');
if (root) {
  const stage = root.querySelector('.ba1-stage');
  const r = root.querySelector('.ba1-range');
  const set = () => {
    stage.style.setProperty('--pos', r.value + '%');
    r.setAttribute('aria-valuetext', r.value + '% before shown');
  };
  r.addEventListener('input', set);
  set();
}`
    },
    {
      id: 'before-after-side-by-side',
      name: 'Side by side, stacked on mobile',
      note: 'Two equal panels with fixed top-left labels; stacks under 600 px. The most honest format: nothing hidden behind a handle.',
      tags: ['landscaping', 'case study', 'static'],
      html: `
<figure class="ba2">
  <div class="ba2-pair">
    <div class="ba2-p"><div class="ba2-ph" role="img" aria-label="Before photo not shown here: clay lawn, north-facing, 10am">{{icon:image}}<span>Clay lawn, north-facing, 10am<small>Original photo on the project page</small></span></div><span class="ba2-lab">Before · Apr 2025</span></div>
    <div class="ba2-p"><div class="cl-frame"><div class="cl-photo" data-label="North-facing, 10am">{{photo:s-garden|The Okoros' finished gravel garden with low planting}}</div></div><span class="ba2-lab ba2-after">After · Sep 2025</span></div>
  </div>
  <figcaption class="ba2-cap"><strong>Clay lawn to a low-maintenance gravel garden, 5 weeks on site.</strong> Ruth and Ben Okoro, Harrogate. <a href="#">See the planting plan {{icon:arrow-right:regular}}</a></figcaption>
</figure>`,
      css: `
.ba2{margin:0;max-width:820px;display:grid;gap:var(--space-3)}
.ba2-pair{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2)}
.ba2-p{position:relative}
.ba2-p .cl-photo{aspect-ratio:4/3}
.ba2-ph{display:grid;place-content:center;justify-items:center;gap:10px;height:100%;min-height:200px;aspect-ratio:4/3;padding:var(--space-4);border:1px dashed var(--hairline);border-radius:var(--radius-m);background:var(--surface-2);color:var(--ink-2);font-size:13px;text-align:center}
.ba2-ph > .cl-icon{font-size:34px}
.ba2-ph small{display:block;margin-top:2px;font-size:12px;color:var(--ink-3)}
.ba2-lab{position:absolute;top:10px;left:10px;z-index:3;padding:4px 8px;border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font:600 12px/1 var(--font-mono);box-shadow:var(--shadow-1)}
.ba2-after{top:20px;left:20px;background:var(--ink);color:var(--paper)}
.ba2-cap{font-size:14px;color:var(--ink-2)}
.ba2-cap strong{color:var(--ink)}
.ba2-cap a{color:var(--ink);text-underline-offset:3px}
@media (max-width:600px){.ba2-pair{grid-template-columns:1fr}}`
    },
    {
      id: 'before-after-metric',
      name: 'Metric before → after',
      note: 'No photo: two numbers in the same unit with an arrow, base and period underneath. Web performance, finance, ops.',
      tags: ['SaaS', 'performance', 'B2B'],
      html: `
<div class="ba3 cl-spot">
  <p class="ba3-k">Largest Contentful Paint, mobile, p75</p>
  <div class="ba3-row">
    <div class="ba3-v"><span class="ba3-l">Before</span><b class="cl-tnum">4.8 s</b></div>
    <span class="ba3-arr">{{icon:arrow-right}}</span>
    <div class="ba3-v ba3-after cl-feature"><span class="ba3-l">After</span><b class="cl-tnum">1.9 s</b></div>
  </div>
  <p class="ba3-base">Kettle&amp;Co storefront · Chrome UX Report, 28-day windows, Feb vs May 2026 · mobile conversion rate 1.6% to 2.1% over the same period</p>
</div>`,
      css: `
.ba3{max-width:560px;display:grid;gap:var(--space-3);padding:var(--space-5);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m)}
.ba3-k{margin:0;font:600 13px/1.3 var(--font-mono);text-transform:uppercase;letter-spacing:.06em;color:var(--ink-2)}
.ba3-row{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-4)}
.ba3-v{display:grid;gap:2px}
.ba3-l{font-size:13px;color:var(--ink-2)}
.ba3-v b{font:var(--display-weight) clamp(40px,7vw,60px)/1 var(--font-display);letter-spacing:-.03em;color:var(--ink-3);text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:var(--danger)}
.ba3-after b{color:var(--positive-ink);text-decoration:none}
.ba3-arr .cl-icon{font-size:40px;color:var(--ink-3)}
.ba3-after{padding:10px 14px;background:var(--positive-soft);border-radius:var(--radius-s)}
.ba3-base{margin:0;font-size:12px;line-height:1.5;color:var(--ink-2)}`
    },
    {
      id: 'before-after-timeline',
      name: 'Week 1 → week 12 timeline',
      note: 'Four same-framed shots at fixed intervals with a typical-result disclaimer right under them. Fitness or skincare, carefully.',
      tags: ['fitness', 'beauty', 'regulated'],
      html: `
<figure class="ba4">
  <ol class="ba4-strip">
    <li><div class="ba4-ph" aria-hidden="true">{{icon:camera}}<small>Member photo</small></div><span>Week 1</span></li>
    <li><div class="ba4-ph" aria-hidden="true">{{icon:camera}}<small>Member photo</small></div><span>Week 4</span></li>
    <li><div class="ba4-ph" aria-hidden="true">{{icon:camera}}<small>Member photo</small></div><span>Week 8</span></li>
    <li><div class="ba4-ph ba4-last cl-feature" aria-hidden="true">{{icon:barbell}}<small>Member photo</small></div><span>Week 12</span></li>
  </ol>
  <figcaption class="ba4-cap">
    <strong>Hana, 31, Leeds · deadlift 60 kg {{icon:arrow-right:regular}} <span class="ba4-to">95 kg</span></strong>
    <span>Same room, same lighting, phone on a tripod, no filters or retouching. 3 sessions a week on the Strong Start plan.</span>
    <span class="ba4-disc">{{icon:info}}<span>Results vary. Across 412 members who finished the 12 weeks in 2025, the median deadlift gain was 22 kg.</span></span>
  </figcaption>
</figure>`,
      css: `
.ba4{margin:0;max-width:760px;display:grid;gap:var(--space-3)}
.ba4-strip{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:var(--space-2);position:relative}
.ba4-strip li{display:grid;gap:6px}
.ba4-ph{display:grid;place-content:center;justify-items:center;gap:6px;aspect-ratio:3/4;border:1px dashed var(--hairline);border-radius:var(--radius-m);background:var(--surface-2);color:var(--ink-3)}
.ba4-ph > .cl-icon{font-size:28px}
.ba4-ph small{font-size:11px}
.ba4-last{border-style:solid;border-color:var(--em);background:var(--surface)}
.ba4-last > .cl-icon{color:var(--em)}
.ba4-strip > li > span{font:600 12px/1 var(--font-mono);color:var(--ink-2);text-transform:uppercase;letter-spacing:.06em}
.ba4-strip li:last-child > span{color:var(--em)}
.ba4-cap{display:grid;gap:4px;font-size:14px;color:var(--ink-2)}
.ba4-cap strong{font:var(--display-weight) 18px/1.3 var(--font-display);color:var(--ink)}
.ba4-cap strong .cl-icon{font-size:16px;color:var(--ink-3)}
.ba4-to{color:var(--em)}
.ba4-disc{display:flex;gap:8px;align-items:flex-start;margin-top:4px;padding:8px 10px;border-left:2px solid var(--hairline);background:var(--surface-2);font-size:13px;color:var(--ink)}
.ba4-disc > .cl-icon{font-size:17px;margin-top:1px}
@media (max-width:480px){.ba4-strip{grid-template-columns:repeat(2,1fr)}}`
    },
    {
      id: 'before-after-toggle',
      name: 'Before/after toggle',
      note: 'One frame, two states, a segmented toggle. Lighter than a slider and fully keyboard-native. Website and UI redesigns.',
      tags: ['web design', 'agency', 'interactive'],
      html: `
<figure class="ba5">
  <div class="ba5-seg" role="group" aria-label="Show version">
    <button type="button" class="ba5-b" aria-pressed="true" data-s="before">Before</button>
    <button type="button" class="ba5-b" aria-pressed="false" data-s="after">After</button>
  </div>
  <div class="ba5-frame" data-s="before">
    <div class="ba5-mock ba5-old" aria-hidden="true"><span></span><span></span><span></span><span class="ba5-btnold"></span></div>
    <div class="ba5-mock ba5-new" aria-hidden="true"><span></span><span></span><span class="ba5-btnnew"></span></div>
    <span class="ba5-tag" role="status" aria-live="polite">Before: 3 competing banners, CTA below the fold</span>
  </div>
  <figcaption class="ba5-cap"><strong>Wren Linen home page</strong> · add-to-cart rate 3.2% to 4.4% over 6 weeks, 61,000 sessions per arm (A/B, 2026).</figcaption>
</figure>`,
      css: `
.ba5{margin:0;max-width:600px;display:grid;gap:var(--space-3)}
.ba5-seg{display:inline-flex;justify-self:start;padding:3px;border-radius:var(--radius-pill);background:var(--surface-2)}
.ba5-b{min-height:44px;padding:0 20px;border:0;border-radius:var(--radius-pill);background:transparent;font-weight:600;color:var(--ink-2);cursor:pointer}
.ba5-b[aria-pressed="true"]{background:var(--surface);color:var(--ink);box-shadow:var(--shadow-1)}
.ba5-b:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.ba5-frame{position:relative;aspect-ratio:16/10;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);overflow:hidden;box-shadow:var(--shadow-2)}
.ba5-mock{position:absolute;inset:0;padding:6% 7%;display:grid;align-content:start;gap:4%;transition:opacity .3s var(--ease-out)}
.ba5-mock span{display:block;border-radius:var(--radius-s);background:var(--surface-2)}
.ba5-old span{height:18%;background:var(--warn-soft)}
.ba5-old span:nth-child(2){background:var(--danger-soft)}
.ba5-old .ba5-btnold{height:8%;width:22%;background:var(--ink-3)}
.ba5-new span:first-child{height:22%;width:70%;background:var(--ink)}
.ba5-new span:nth-child(2){height:10%;width:50%}
.ba5-new .ba5-btnnew{height:12%;width:30%;background:var(--accent)}
.ba5-frame[data-s="before"] .ba5-new,.ba5-frame[data-s="after"] .ba5-old{opacity:0}
.ba5-tag{position:absolute;left:10px;bottom:10px;padding:4px 8px;border-radius:var(--radius-s);background:oklch(0% 0 0 / .75);color:#fff;font-size:12px}
.ba5-cap{font-size:13px;color:var(--ink-2)}
.ba5-cap strong{color:var(--ink)}`,
      js: `
const root = document.querySelector('.ba5');
if (root) {
  const frame = root.querySelector('.ba5-frame');
  const tag = root.querySelector('.ba5-tag');
  const txt = { before: 'Before: 3 competing banners, CTA below the fold', after: 'After: one offer, CTA in the first viewport' };
  root.querySelectorAll('.ba5-b').forEach((b, _, all) => b.addEventListener('click', () => {
    all.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    frame.dataset.s = b.dataset.s;
    tag.textContent = txt[b.dataset.s];
  }));
}`
    },
    {
      id: 'before-after-bab-copy',
      name: 'Before–After–Bridge block',
      note: 'The copy form of EM-009: before (the day today), after (the same day solved), bridge (the product), then CTA. Text-only pages.',
      tags: ['copy', 'SaaS', 'section'],
      bleed: true,
      html: `
<section class="ba6 cl-glow">
  <div class="ba6-col ba6-before">
    <span class="ba6-k">{{icon:clock}}Before</span>
    <p>Friday, 4:40pm. Three spreadsheets open, a supplier on hold, and payroll still not checked. You leave at 7.</p>
  </div>
  <div class="ba6-col ba6-after cl-feature">
    <span class="ba6-k">{{icon:check-circle}}After</span>
    <p>Friday, 4:40pm. Invoices matched overnight, payroll approved on your phone at lunch. You leave at 5.</p>
  </div>
  <div class="ba6-bridge">
    <p><strong>The bridge:</strong> Tally connects your bank, your suppliers and payroll, and flags only what needs a human. Average set-up 38 minutes.</p>
    <a class="cl-btn ba6-btn" href="#">Start the 14-day trial {{icon:arrow-right:regular}}</a>
  </div>
</section>`,
      css: `
.ba6{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:var(--space-4);padding:clamp(24px,5vw,56px);background:var(--paper)}
.ba6-col{padding:var(--space-5);border-radius:var(--radius-m)}
.ba6-before{background:var(--surface-2)}
.ba6-after{background:var(--positive-soft)}
.ba6-k{display:inline-flex;align-items:center;gap:8px;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.1em;color:var(--ink-2)}
.ba6-col p{margin:var(--space-2) 0 0;font:var(--display-weight) clamp(18px,2.2vw,22px)/1.4 var(--font-display);color:var(--ink)}
.ba6-bridge{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--space-4);padding-top:var(--space-4);border-top:1px solid var(--line)}
.ba6-bridge p{margin:0;flex:1 1 320px;font-size:16px;line-height:1.5;color:var(--ink-2)}
.ba6-bridge strong{color:var(--ink)}
.ba6-k .cl-icon{font-size:17px}
.ba6-after .ba6-k .cl-icon{color:var(--positive)}
.ba6-btn{flex:0 0 auto}`
    },
    {
      id: 'before-after-dashboard',
      name: 'Same chart, two periods',
      note: 'One axis, two series: the before period in grey, the after in accent. Comparable by construction. Marketing and analytics.',
      tags: ['analytics', 'agency', 'data'],
      html: `
<figure class="ba7 cl-spot">
  <figcaption class="ba7-h"><strong>Organic sessions per week</strong><span>Halden Windows · 12 weeks before vs 12 weeks after the site rebuild</span></figcaption>
  <div class="ba7-chart" role="img" aria-label="Weekly organic sessions: before averaged about 410, after averaged about 1,020, same scale">
    <div class="ba7-grp"><span style="--v:38"></span><span style="--v:41"></span><span style="--v:40"></span><span style="--v:43"></span><span style="--v:39"></span><span style="--v:42"></span></div>
    <div class="ba7-grp ba7-after"><span style="--v:61"></span><span style="--v:78"></span><span style="--v:92"></span><span style="--v:104"></span><span style="--v:112"></span><span style="--v:118"></span></div>
  </div>
  <div class="ba7-leg"><span><i class="ba7-sw"></i>Before · avg <b class="cl-tnum">410</b></span><span><i class="ba7-sw ba7-swa"></i>After · avg <b class="cl-tnum">1,020</b></span><span class="ba7-src">{{icon:chart-line-up}}Source: Google Search Console, fortnightly samples</span></div>
</figure>`,
      css: `
.ba7{margin:0;max-width:640px;display:grid;gap:var(--space-3);padding:var(--space-5);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m)}
.ba7-h{display:grid;gap:2px;font-size:13px;color:var(--ink-2)}
.ba7-h strong{font:var(--display-weight) 18px/1.2 var(--font-display);color:var(--ink)}
.ba7-chart{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-4);height:160px;padding-bottom:4px;border-bottom:1px solid var(--ink-3);background:repeating-linear-gradient(to top,var(--line) 0 1px,transparent 1px 40px)}
.ba7-grp{display:flex;align-items:flex-end;gap:4px}
.ba7-grp span{flex:1;height:calc(var(--v) / 120 * 100%);border-radius:3px 3px 0 0;background:var(--ink-3)}
.ba7-after span{background:var(--accent)}
.ba7-leg{display:flex;flex-wrap:wrap;gap:var(--space-2) var(--space-4);font-size:12px;color:var(--ink-2)}
.ba7-leg b{color:var(--ink)}
.ba7-sw{display:inline-block;width:10px;height:10px;margin-right:6px;border-radius:var(--radius-s);background:var(--ink-3);vertical-align:-1px}
.ba7-swa{background:var(--accent)}
.ba7-src{display:inline-flex;align-items:center;gap:6px}
.ba7-src .cl-icon{font-size:15px}`
    },
    {
      id: 'before-after-gallery',
      name: 'Project gallery grid',
      note: 'Several small paired thumbnails, each pair a link to its project page. Trades with many jobs: kitchens, roofs, driveways.',
      tags: ['trades', 'local services', 'gallery'],
      html: `
<section class="ba8" aria-label="Recent projects">
  <a class="ba8-c ba8-top cl-spot" href="#"><span class="ba8-pair"><span class="cl-photo" data-label="Before">{{photo:s-kitchen-before|Solihull kitchen before the refit}}</span><span class="cl-photo" data-label="After">{{photo:s-kitchen-after|The same kitchen after the refit}}</span></span><b>Kitchen refit, shaker units</b><span class="ba8-m">{{icon:map-pin}}Solihull · 9 days · Oct 2026</span></a>
  <a class="ba8-c cl-spot" href="#"><span class="ba8-pair"><span class="ba8-ph">{{icon:image}}<small>Before photo<br>on project page</small></span><span class="cl-photo" data-label="After">{{photo:s-living|Refurbished open-plan living room in Sutton Coldfield}}</span></span><b>Open-plan living room, 38 m²</b><span class="ba8-m">{{icon:map-pin}}Sutton Coldfield · 12 days · Sep 2026</span></a>
  <a class="ba8-c cl-spot" href="#"><span class="ba8-pair"><span class="ba8-ph">{{icon:image}}<small>Before photo<br>on project page</small></span><span class="cl-photo" data-label="After">{{photo:s-garden|Replanted front garden in Lichfield}}</span></span><b>Front garden + drop kerb</b><span class="ba8-m">{{icon:map-pin}}Lichfield · 6 days · Aug 2026</span></a>
</section>`,
      css: `
.ba8{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:var(--space-4);max-width:960px}
.ba8-c{display:grid;gap:4px;color:var(--ink-2);text-decoration:none;font-size:13px;border-radius:var(--radius-m);padding:var(--space-2)}
.ba8-c:hover{background:var(--surface-2)}
.ba8-c:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.ba8-pair{display:grid;grid-template-columns:1fr 1fr;gap:3px;margin-bottom:6px}
.ba8-pair .cl-photo{aspect-ratio:1;border-radius:var(--radius-s)}
.ba8-ph{display:grid;place-content:center;justify-items:center;gap:6px;aspect-ratio:1;border:1px dashed var(--hairline);border-radius:var(--radius-s);background:var(--surface-2);color:var(--ink-3);text-align:center}
.ba8-ph > .cl-icon{font-size:24px}
.ba8-ph small{font-size:11px;line-height:1.3}
.ba8-m{display:flex;align-items:center;gap:4px}
.ba8-m .cl-icon{font-size:14px}
.ba8-c b{font:var(--display-weight) 16px/1.25 var(--font-display);color:var(--ink)}`
    },
    {
      id: 'before-after-vertical-mobile',
      name: 'Mobile stacked with swipe hint',
      note: 'Full-width before on top, after below, the delta in a band between them. Thumb-friendly; no gesture conflict with page scroll.',
      tags: ['mobile', 'cleaning', 'local services'],
      html: `
<figure class="ba9">
  <div class="ba9-p"><div class="ba9-ph" aria-hidden="true">{{icon:oven}}<small>Customer photo, before</small></div><span class="ba9-lab">Before</span></div>
  <p class="ba9-band">{{icon:clock}}<span><b>Oven deep clean</b> · 2 h 40 min · same oven, same angle</span></p>
  <div class="ba9-p"><div class="ba9-ph ba9-pa" aria-hidden="true">{{icon:sparkle}}<small>Customer photo, after</small></div><span class="ba9-lab ba9-la">After</span></div>
  <figcaption class="ba9-cap">Customer photos by Aoife Byrne, Dublin 8, 3 Nov 2026 · <a href="#">Book a clean from €95 {{icon:arrow-right:regular}}</a></figcaption>
</figure>`,
      css: `
.ba9{margin:0;max-width:390px;display:grid;background:var(--surface);border-radius:var(--radius-m);overflow:hidden;box-shadow:var(--shadow-1)}
.ba9-p{position:relative}
.ba9-ph{display:grid;place-content:center;justify-items:center;gap:8px;aspect-ratio:4/3;background:var(--surface-2);color:var(--ink-3);font-size:12px}
.ba9-ph > .cl-icon{font-size:40px}
.ba9-pa{background:var(--positive-soft);color:var(--ink-2)}
.ba9-pa > .cl-icon{color:var(--positive)}
.ba9-lab{position:absolute;top:10px;left:10px;padding:4px 8px;border-radius:var(--radius-s);background:oklch(0% 0 0 / .72);color:#fff;font:600 12px/1 var(--font-mono)}
.ba9-la{background:var(--ink);color:var(--paper)}
.ba9-band{margin:0;display:flex;align-items:center;gap:8px;padding:10px var(--space-4);font-size:13px;color:var(--ink-2);background:var(--surface-2)}
.ba9-band b{color:var(--ink)}
.ba9-cap{padding:var(--space-3) var(--space-4);font-size:13px;color:var(--ink-2)}
.ba9-band .cl-icon{font-size:17px}
.ba9-cap a{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-weight:700;color:var(--em);text-underline-offset:3px}
.ba9-cap a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'before-after-regulated',
      name: 'Regulated claim with typical range',
      note: 'For dental, skincare or weight services: real dated patient photos, what was done, and the typical range in a bordered box beside them.',
      tags: ['dental', 'health', 'regulated'],
      html: `
<figure class="ba10">
  <div class="ba10-pair">
    <div class="ba10-p"><div class="ba10-ph" aria-hidden="true">{{icon:tooth}}<small>Clinic photo, before</small></div><span class="ba10-lab">Before · 12 Jan 2026</span></div>
    <div class="ba10-p"><div class="ba10-ph ba10-pa" aria-hidden="true">{{icon:tooth}}<small>Clinic photo, after</small></div><span class="ba10-lab">After · 27 Jul 2026</span></div>
  </div>
  <figcaption class="ba10-side">
    <strong>Clear aligners, 28 weeks</strong>
    <span>Patient: James, 34, mild crowding (lower front teeth). Photos taken in clinic, same camera and lighting, not retouched. Shared with written consent.</span>
    <span class="ba10-box">{{icon:info}}<span><b>What to expect.</b> Treatment time for mild crowding at our clinics ranged from 4 to 9 months in 2025. Your dentist confirms suitability at a free assessment. Results vary.</span></span>
    <a class="cl-btn ba10-btn" href="#">{{icon:calendar-check:regular}}Book a free assessment</a>
  </figcaption>
</figure>`,
      css: `
.ba10{margin:0;max-width:900px;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:var(--space-5);align-items:start}
.ba10-pair{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2)}
.ba10-p{position:relative}
.ba10-ph{display:grid;place-content:center;justify-items:center;gap:8px;aspect-ratio:1;border:1px dashed var(--hairline);border-radius:var(--radius-m);background:var(--surface-2);color:var(--ink-3);font-size:12px}
.ba10-ph > .cl-icon{font-size:36px}
.ba10-pa{border-style:solid;background:var(--surface)}
.ba10-pa > .cl-icon{color:var(--em)}
.ba10-lab{position:absolute;top:8px;left:8px;padding:3px 7px;border-radius:var(--radius-s);background:oklch(0% 0 0 / .72);color:#fff;font:600 11px/1.2 var(--font-mono)}
.ba10-side{display:grid;gap:var(--space-3);font-size:14px;line-height:1.5;color:var(--ink-2)}
.ba10-side strong{font:var(--display-weight) 20px/1.2 var(--font-display);color:var(--ink)}
.ba10-box{display:flex;gap:10px;align-items:flex-start;padding:var(--space-3) var(--space-4);border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font-size:13px}
.ba10-box > .cl-icon{font-size:18px;margin-top:1px}
.ba10-btn{justify-self:start}`
    }
  ]
});
