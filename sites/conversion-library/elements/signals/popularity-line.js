CL.element({
  id: 'popularity-line',
  family: 'signals',
  name: 'Inline popularity line',
  summary: 'One small line near the price or the CTA that says how many people bought it in a stated time window: "128 people bought this in the last 24 hours".',
  what: 'A popularity line tells an undecided visitor that others made this choice recently, at the exact point where they hesitate. The verb matters: in the NYX test "bought" beat "viewed" (buy-button CTR +43% and transactions doubled, against +32% and +33%). It is calm information, not pressure: the urgent versions (live viewers, "booked N times" with low stock) live in the urgency family.',
  use: [
    'Product and offer pages with **enough real volume** for the number to be meaningful in a short window.',
    'Lesser-known brands: effects reported in double digits for smaller brands, low single digits for big retailers.',
    'Listings and cards, as "Most bought in Running this week" on the top 3–5 items.'
  ],
  avoid: [
    'Volume below a credible threshold: set a minimum (for example **≥ 10 in the window**, SP-032) under which the line is hidden.',
    'You cannot compute it server-side from real orders.',
    'It would read the same on every product: then it carries no information.'
  ],
  placement: '**8–16 px** from the CTA or the price, inside the buy box. On cards, under the price. Calm neutral or warm accent colour, never alarm red.',
  rules: [
    'Use a **purchase verb** ("bought", "booked", "enrolled") over "viewed": NYX measured **+43%** buy CTR vs +32%.',
    'Always state the **time window** in the same line and at the same size: "in the last 24 hours", "this week".',
    'Line at **13–15 px** with a small icon (bag, chart, check); neutral or warm accent, not red.',
    'Set a **minimum threshold**; below it the line does not render. Never show "1 person bought this".',
    'Compute it **server-side** and cache it; the number must not jump on every refresh.',
    'Alternating two real metrics (bought / saved) added **+2% UK, +1% US** at Hunter Boots; rotate at most every few seconds, with `aria-live="polite"`.',
    'Make "most bought" claims **scoped**: category and period ("Most bought in Trail shoes · Oct 2025").'
  ],
  mistakes: [
    'Numbers without a time window.',
    'The identical line on every product.',
    'Random numbers generated in the browser (Mathur: 29 deceptive notices on 20 sites).',
    'Red alarm styling that turns information into pressure.'
  ],
  dp: 'A popularity number generated at page load or hard-coded is catalogued by Mathur et al. 2019 as deceptive social proof; it is a misleading commercial practice under EU UCPD (fake popularity claims) and UK DMCC, and the CMA has acted against unqualified popularity claims on booking sites.',
  principles: [
    { id: 'SP-032', name: 'Social counts: "X people bought"', grade: 'C', note: 'Show "bought in the last 7 days" only at ≥ 10.' },
    { id: 'SC-020', name: 'High-demand messages ("Sold N times today")', grade: 'B', note: 'Mathur: 38 of 47 high-demand messages were static regardless of the item.' },
    { id: 'SP-028', name: '"Bestseller" / "Most popular" badges', grade: 'B', note: 'Cai, Chen & Fang 2009: showing the top-5 ranking lifted their demand 13–20%.' },
    { id: 'SP-029', name: 'Trending, popularity rankings', grade: 'B', note: 'Short windows (24 h, 7 days) rotate the label across more items.' },
    { id: 'SP-059', name: 'Authenticity vs fake proof', grade: 'B' }
  ],
  evidence: 'NYX (VWO/AB Tasty): "bought" wording raised buy-button CTR **+43%** and **doubled** transactions; "viewed" +32% CTR, +33% transactions. Decathlon UK (views widget, 400 PDPs): transactions **+2.4%**. Hunter Boots: **+9%** conversion UK; alternating two metrics added +2% UK and +1% US.',
  designRules: ['SP-013', 'US-007'],
  sources: [
    { label: 'VWO, NYX Professional Makeup', url: 'https://wingify.com/success-stories/nyx-professional-makeup-social-proof/' },
    { label: 'VWO, Decathlon', url: 'https://wingify.com/success-stories/decathlon-social-proof/' },
    { label: 'VWO, Hunter Boots', url: 'https://wingify.com/success-stories/hunter-boots-value-social-proof/' }
  ],
  checklist: [
    '**Purchase verb + real number + time window, computed server-side, hidden below a threshold.**',
    'Within 8–16 px of the price or CTA, 13–15 px, not alarm red.',
    'Different numbers on different products.'
  ],
  variants: [
    {
      id: 'popularity-line-under-cta',
      name: 'Under the add-to-cart',
      note: 'The NYX pattern: a calm line 12 px under the button with purchase verb and window.',
      tags: ['e-commerce', 'PDP', 'CTA'],
      html: `
<div class="pl1">
  <button class="cl-btn pl1-btn" type="button">{{icon:shopping-bag}} Add to bag · €24</button>
  <p class="pl1-l">
    {{icon:fire}}
    <span><strong class="cl-tnum">128 people</strong> bought this lip tint in the last 24 hours</span>
  </p>
</div>`,
      css: `
.pl1{display:grid;gap:12px;max-width:360px}
.pl1-btn{width:100%}
.pl1-l{display:flex;align-items:center;gap:8px;margin:0;font-size:14px;color:var(--ink-2)}
.pl1-l .cl-icon{font-size:18px;color:var(--em)}
.pl1-l strong{color:var(--ink)}`
    },
    {
      id: 'popularity-line-near-price',
      name: 'Beside the price',
      note: 'Sits on the price row, divided by a hairline. Good when the buy box is tight and the CTA is already crowded.',
      tags: ['e-commerce', 'PDP'],
      html: `
<div class="pl2">
  <span class="pl2-p cl-tnum">£68</span>
  <span class="pl2-l">{{icon:trend-up}}<strong class="cl-tnum">412</strong> sold this week</span>
</div>`,
      css: `
.pl2{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px}
.pl2-p{font:var(--display-weight) 32px/1 var(--font-display);letter-spacing:-.02em;color:var(--ink)}
.pl2-l{display:inline-flex;align-items:center;gap:6px;padding-left:14px;border-left:1px solid var(--hairline);font-size:14px;color:var(--ink-2)}
.pl2-l .cl-icon{font-size:17px;color:var(--positive-ink)}
.pl2-l strong{color:var(--ink)}`
    },
    {
      id: 'popularity-line-most-bought',
      name: '"Most bought in category" chip',
      note: 'Scoped ranking with period, for the top 3–5 items only. Links to the category sorted by best sellers.',
      tags: ['e-commerce', 'listing', 'PDP'],
      html: `
<a class="pl3" href="#trail-bestsellers">
  {{icon:chart-line-up}}
  <span><strong>#2 most bought</strong> in Trail shoes this week</span>
  {{icon:caret-right:regular}}
</a>`,
      css: `
.pl3{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:0 14px 0 12px;border-radius:var(--radius-pill);background:var(--accent-soft);color:var(--ink);font-size:13px;text-decoration:none}
.pl3 .cl-icon{font-size:17px;color:var(--em)}
.pl3 .cl-icon:last-child{font-size:12px;color:var(--ink-2)}
.pl3:hover{text-decoration:underline;text-underline-offset:3px}
.pl3:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'popularity-line-pdp-block',
      name: 'Full PDP buy box',
      note: 'In context: title, rating, price, CTA, then the popularity line where the hesitation happens. Amazon-style "bought in past month".',
      tags: ['e-commerce', 'PDP', 'context'],
      html: `
<article class="pl4">
  <div class="cl-frame"><div class="cl-product pl4-img">{{photo:p-coffee|Glass cold-brew coffee maker on a kitchen counter}}</div></div>
  <div class="pl4-box">
    <h3 class="pl4-t">Cold-brew coffee maker, 1.5 L</h3>
    <a class="pl4-r" href="#reviews"><span class="cl-stars" style="--rating:4.5" role="img" aria-label="Rated 4.5 out of 5"></span><span>4.5 (2,318)</span></a>
    <p class="pl4-pop">{{icon:shopping-cart}}<strong class="cl-tnum">3,000+ bought</strong> in the past month</p>
    <p class="pl4-p cl-tnum">€39.90</p>
    <button class="cl-btn pl4-btn" type="button">Add to basket {{icon:arrow-right:regular}}</button>
  </div>
</article>`,
      css: `
.pl4{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:24px;max-width:680px;align-items:start}
.pl4-t{margin:0 0 6px;font:var(--display-weight) 22px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.pl4-r{display:inline-flex;align-items:center;gap:8px;min-height:32px;font-size:13px;color:var(--ink-2);text-decoration:none}
.pl4 .cl-stars{--star-size:15px}
.pl4-pop{display:flex;align-items:center;gap:6px;margin:2px 0 12px;font-size:13px;color:var(--ink-2)}
.pl4-pop .cl-icon{font-size:16px}
.pl4-pop strong{color:var(--ink)}
.pl4-p{margin:0 0 14px;font:var(--display-weight) 28px/1 var(--font-display);color:var(--ink)}
.pl4-btn{width:100%}
@media (max-width:560px){.pl4{grid-template-columns:1fr}}`
    },
    {
      id: 'popularity-line-on-card',
      name: 'On listing cards',
      note: 'Only the genuinely popular cards carry the line, with different real numbers. The third card shows the threshold at work: no line.',
      tags: ['e-commerce', 'listing'],
      html: `
<div class="pl5">
  <article class="pl5-c"><div class="cl-photo pl5-ph">{{photo:f-man-3|Man wearing the sage linen shirt}}</div><h3>Linen shirt, sage</h3><p class="pl5-p cl-tnum">€59</p><p class="pl5-l">{{icon:trend-up}}<span><strong>86</strong> bought this week</span></p></article>
  <article class="pl5-c"><div class="cl-photo pl5-ph">{{photo:f-woman-4|Woman wearing the rust linen shirt}}</div><h3>Linen shirt, rust</h3><p class="pl5-p cl-tnum">€59</p><p class="pl5-l">{{icon:trend-up}}<span><strong>41</strong> bought this week</span></p></article>
  <article class="pl5-c"><div class="cl-photo pl5-ph">{{photo:f-man-6|Man wearing the navy linen shirt}}</div><h3>Linen shirt, navy</h3><p class="pl5-p cl-tnum">€59</p></article>
</div>`,
      css: `
.pl5{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:20px;max-width:640px}
.pl5-c h3{margin:12px 0 2px;font:600 15px/1.3 var(--font-text);color:var(--ink)}
.pl5-p{margin:0;font-weight:700}
.pl5-ph{aspect-ratio:4/5}
.pl5-l{display:flex;align-items:center;gap:5px;margin:4px 0 0;font-size:12px;color:var(--ink-2)}
.pl5-l strong{color:var(--ink)}
.pl5-l .cl-icon{font-size:15px;color:var(--positive-ink)}`
    },
    {
      id: 'popularity-line-icon-tag',
      name: 'Icon tag in a booking card',
      note: 'For services and classes: "Booked 23 times this week" with a calendar icon, in the informative tone (no scarcity attached).',
      tags: ['services', 'fitness', 'booking'],
      html: `
<div class="pl6 cl-spot">
  <div class="pl6-top"><h3>Reformer Pilates · Beginners</h3><span class="pl6-pr cl-tnum">£18</span></div>
  <p class="pl6-meta">{{icon:clock}} Thursdays 18:30 · 50 min · Studio 2</p>
  <p class="pl6-tag">
    {{icon:calendar-check}}
    Booked <strong>23 times</strong> this week
  </p>
  <a class="cl-btn pl6-btn" href="#book">Book a spot {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.pl6{display:grid;gap:8px;max-width:380px;padding:20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.pl6-top{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.pl6-top h3{margin:0;font:var(--display-weight) 19px/1.25 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.pl6-pr{font:var(--display-weight) 22px/1 var(--font-display);color:var(--ink)}
.pl6-meta{display:flex;align-items:center;gap:6px;margin:0;font-size:14px;color:var(--ink-2)}
.pl6-tag{display:flex;align-items:center;gap:8px;margin:4px 0 8px;font-size:13px;color:var(--ink-2)}
.pl6-tag .cl-icon{font-size:17px;color:var(--positive-ink)}
.pl6-tag strong{font-weight:700;color:var(--ink)}
.pl6-btn{width:100%}`
    },
    {
      id: 'popularity-line-alternating',
      name: 'Alternating two metrics',
      note: 'The Hunter Boots test: two real metrics rotate every 5 s in one polite live region. Rotation stops with reduced motion and on hover.',
      tags: ['e-commerce', 'PDP', 'JS'],
      html: `
<div class="pl7">
  <p class="pl7-l" role="status" aria-live="polite">
    <span class="pl7-ic">{{icon:users-three}}</span>
    <span class="pl7-txt"><strong>214 people</strong> bought these boots in the last 7 days</span>
  </p>
</div>`,
      css: `
.pl7{max-width:420px}
.pl7-l{display:flex;align-items:center;gap:10px;min-height:44px;margin:0;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);font-size:14px;color:var(--ink-2)}
.pl7-l strong{color:var(--ink)}
.pl7-ic{flex:none;line-height:0;font-size:18px}
.pl7-txt{transition:opacity .25s var(--ease-out)}
.pl7-txt.pl7-out{opacity:0}`,
      js: `
const root = document.querySelector('.pl7');
if (!root) return;
const txt = root.querySelector('.pl7-txt');
// production: both metrics come from the server, cached for the window
const msgs = [
  '<strong>214 people</strong> bought these boots in the last 7 days',
  '<strong>1,930 people</strong> saved them to a wishlist this month'
];
if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
let i = 0, paused = false;
root.addEventListener('mouseenter', () => { paused = true; });
root.addEventListener('mouseleave', () => { paused = false; });
setInterval(() => {
  if (paused) return;
  txt.classList.add('pl7-out');
  setTimeout(() => { i = (i + 1) % msgs.length; txt.innerHTML = msgs[i]; txt.classList.remove('pl7-out'); }, 260);
}, 5000);`
    },
    {
      id: 'popularity-line-saved',
      name: 'Saved / wishlisted count',
      note: 'For considered purchases (furniture, travel) where "bought today" would be small: a softer verb with a bigger real number.',
      tags: ['furniture', 'high consideration'],
      html: `
<div class="pl8">
  <button class="pl8-save" type="button" aria-pressed="false">
    <span class="pl8-off">{{icon:heart}}</span><span class="pl8-on">{{icon:heart:fill}}</span>
    Save
  </button>
  <p class="pl8-l">{{icon:bookmark-simple}}<strong class="cl-tnum">3,400 people</strong> have saved the Alder 3-seat sofa</p>
</div>`,
      css: `
.pl8{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px}
.pl8-save{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1px solid var(--ink-3);border-radius:var(--radius-pill);background:var(--surface);color:var(--ink);cursor:pointer}
.pl8-save:hover{border-color:var(--ink)}
.pl8-save:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.pl8-save .cl-icon{font-size:18px;color:var(--em)}
.pl8-on{display:none;line-height:0}
.pl8-off{line-height:0}
.pl8-save[aria-pressed="true"] .pl8-on{display:inline}
.pl8-save[aria-pressed="true"] .pl8-off{display:none}
.pl8-l{display:flex;align-items:center;gap:6px;margin:0;font-size:14px;color:var(--ink-2)}
.pl8-l .cl-icon{font-size:17px}
.pl8-l strong{color:var(--ink)}`,
      js: `
const b = document.querySelector('.pl8-save');
if (b) b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'));`
    },
    {
      id: 'popularity-line-course',
      name: 'Course enrolment line',
      note: 'For info products and SaaS: "enrolled this month" plus a local norm (same role). Placed between the price and the button.',
      tags: ['course', 'info product', 'SaaS'],
      html: `
<div class="pl9">
  <p class="pl9-price"><span class="cl-tnum">€249</span> one-time · lifetime access</p>
  <p class="pl9-l"><span class="pl9-av" aria-hidden="true"><span class="cl-avatar" style="--size:28px">{{photo:f-woman-6}}</span><span class="cl-avatar" style="--size:28px">{{photo:f-man-2}}</span><span class="cl-avatar" style="--size:28px">{{photo:f-woman-8}}</span></span><span><strong class="cl-tnum">187 UX designers</strong> enrolled in October</span></p>
  <a class="cl-btn pl9-btn" href="#enrol">Enrol now {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.pl9{display:grid;gap:12px;max-width:360px}
.pl9-price{margin:0;font-size:14px;color:var(--ink-2)}
.pl9-price span{font:var(--display-weight) 30px/1 var(--font-display);color:var(--ink);margin-right:6px}
.pl9-l{display:flex;align-items:center;gap:10px;margin:0;font-size:14px;color:var(--ink-2)}
.pl9-l strong{color:var(--ink)}
.pl9-av{display:flex}
.pl9-av .cl-avatar{box-shadow:0 0 0 2px var(--paper)}
.pl9-av .cl-avatar+.cl-avatar{margin-left:-8px}
.pl9-btn{width:100%}`
    },
    {
      id: 'popularity-line-random-dp',
      name: 'Random number at page load (DP)',
      note: 'What not to ship: the count is generated in the browser, changes on every refresh and appears on every product. Reload the preview to watch it change.',
      tags: ['dark pattern'],
      dp: 'Dark pattern catalogued by Mathur et al. 2019 (29 deceptive activity notices on 20 sites, mostly random-number generators). The number is not backed by data: misleading under EU UCPD and UK DMCC.',
      html: `
<div class="pl10">
  <p class="pl10-l">{{icon:fire:fill}}<strong class="pl10-n cl-tnum">97</strong>&nbsp;people bought this in the last hour!</p>
  <code class="pl10-code">n = Math.floor(Math.random() * 80) + 40</code>
</div>`,
      css: `
.pl10{display:grid;gap:10px;max-width:420px}
.pl10-l{display:flex;align-items:center;gap:8px;margin:0;padding:10px 14px;border-radius:var(--radius-s);background:var(--danger-soft);color:var(--danger-ink);font-size:14px;font-weight:600}
.pl10-l .cl-icon{font-size:18px;color:var(--danger)}
.pl10-code{font:500 12px/1.4 var(--font-mono);color:var(--ink-2)}`,
      js: `
const n = document.querySelector('.pl10-n');
if (n) n.textContent = Math.floor(Math.random() * 80) + 40; // the dark pattern: no data behind it`
    }
  ]
});
