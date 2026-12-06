CL.element({
  id: 'case-study',
  family: 'people-proof',
  name: 'Case study block',
  summary: 'A scannable client story on the page: recognisable client, one big metric with its period, two or three lines of context and a link to the full case.',
  what: 'The B2B and service version of a testimonial: proof that you solved a problem like the visitor\'s, with numbers a buyer can repeat to their boss. On the landing page it is a block, not an article: client and logo, one headline metric, the period, the before state, what was done and a quote from the person who signed off.',
  use: [
    'B2B, agencies, consultants and high-ticket services, where buyers need a comparable reference.',
    'Next to the objection it answers ("will it work in my industry?"), or as a strip of 3 cases filtered by sector.',
    'When the client has approved the numbers and the use of their name and logo.'
  ],
  avoid: [
    'Anonymous cases ("a company in the sector"): they read as invented.',
    'Percentages without base or period ("+300%!"): give the before value and the timeframe.',
    'Only enterprise logos when you sell to small firms: show at least one case of the visitor\'s size.'
  ],
  placement: 'On services and B2B pages after the "how it works" section and before pricing or the contact form; on the home page as a one-line metric strip under the hero. Each block links to the full case; the CTA follows within **16–32 px** after the strongest case.',
  rules: [
    'Each block = **recognisable client + 1 headline metric + period + 2–3 lines of context + link to the full case**.',
    'Headline metric **40–64 px** in tabular numbers ("+212% qualified leads"), label and period **13–14 px** ("in 5 months, 2025").',
    'Client logo **24–32 px**, plus the name, role and **40 px photo** of the person who vouches for it.',
    'Always give the **base and the period**: "from 22 to 71 leads a month in 6 months", not "+223%".',
    'Structure: **challenge → what we did → result**, with numbers in the challenge and in the result.',
    'Before/after values in the **same unit and scale**, side by side.',
    'Segment by sector or company size so each visitor finds "their" case; show **1–3** relevant ones, not a wall.'
  ],
  mistakes: [
    'Percentages without base or period.',
    'Anonymous clients.',
    'A 1,500-word case pasted onto the landing page instead of a block + link.',
    'Cherry-picked best case presented as the typical result.'
  ],
  principles: [
    { id: 'SP-034', name: 'Case studies with numbers', grade: 'C', note: 'Client, problem, solution, quantified result, quote, CTA; filter by segment.' },
    { id: 'AU-016', name: 'Structured case studies', grade: 'D', note: 'Named client, starting numbers, process, result with time, quote, link.' },
    { id: 'AU-013', name: 'Specificity and precision of numbers', grade: 'B', note: 'Sharp numbers (1,287) read as measured, round ones as estimates.' },
    { id: 'AU-014', name: 'Verifiability and third parties', grade: 'C' },
    { id: 'SP-039', name: 'Similarity: "people like you"', grade: 'B', note: 'Show cases from the visitor\'s sector and size.' },
    { id: 'EM-009', name: 'Before–After–Bridge', grade: 'C' }
  ],
  evidence: 'No verified conversion test on case-study blocks (SP-018: convention). Supporting evidence: sharp numbers are judged less likely to be estimates and more credible, even by ad sceptics (Schindler & Yalch 2006); NN/g recommends showing service photos "from all phases, not just the end result"; Stanford web credibility guidelines: make information verifiable.',
  designRules: ['SP-018', 'SP-007', 'CTA-012'],
  sources: [
    { label: 'NN/g, Trustworthiness in Web Design', url: 'https://www.nngroup.com/articles/trustworthy-design/' },
    { label: 'Stanford, Guidelines for Web Credibility', url: 'https://credibility.stanford.edu/guidelines/index.html' }
  ],
  checklist: [
    '**Every case shows a named client, one big metric with its base and period, and a link to the full case.**',
    'At least one case matches the visitor\'s sector or size.',
    'Numbers approved by the client.'
  ],
  variants: [
    {
      id: 'case-study-metric-card',
      name: 'Metric-first card',
      note: 'The SP-018 block: logo, huge metric, period, two lines of context, vouching person and link.',
      tags: ['B2B', 'agency', 'card'],
      html: `
<article class="cs1 cl-spot">
  <span class="cl-logo" data-style="4">Halden Windows</span>
  <p class="cs1-metric"><span class="cs1-n"><span class="cl-tnum cl-mark">+223%</span><span class="cl-icon-tile is-solid">{{icon:trend-up:regular}}</span></span> organic leads</p>
  <p class="cs1-period">{{icon:calendar-blank}}From 22 to 71 a month · Jan–Jun 2026</p>
  <p class="cs1-ctx">A regional installer invisible on Google outside its own name. We rebuilt 34 service-area pages and the quote form.</p>
  <div class="cs1-by"><span class="cl-avatar" style="--size:44px" aria-hidden="true">{{photo:f-woman-3}}</span><span><b>Sophie Reid</b>Marketing director</span></div>
  <a class="cs1-link" href="#">Read the full case {{icon:arrow-right:regular}}</a>
</article>`,
      css: `
.cs1{max-width:400px;display:grid;gap:var(--space-2);padding:var(--space-5);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m)}
.cs1 .cl-logo{color:var(--ink-2);font-size:14px;margin-bottom:var(--space-2)}
.cs1-metric{margin:0;font:600 16px/1.2 var(--font-text);color:var(--ink-2)}
.cs1-n{display:flex;align-items:center;justify-content:space-between;gap:var(--space-3);margin-bottom:4px}
.cs1-n .cl-tnum{font:var(--display-weight) clamp(44px,6vw,60px)/1 var(--font-display);letter-spacing:-.03em;color:var(--ink)}
.cs1-period{display:flex;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.cs1-period .cl-icon{font-size:16px}
.cs1-ctx{margin:var(--space-2) 0;font-size:15px;line-height:1.5;color:var(--ink-2)}
.cs1-by{display:flex;gap:var(--space-3);align-items:center;font-size:13px;color:var(--ink-2)}
.cs1-by b{display:block;color:var(--ink);font-size:14px}
.cs1-link{justify-self:start;display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:600;color:var(--em);text-underline-offset:4px}
.cs1-link .cl-icon{color:inherit;transition:transform .3s var(--ease-out)}
.cs1-link:hover .cl-icon{transform:translateX(3px)}
.cs1-link:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'case-study-trio',
      name: 'Metric trio',
      note: 'Three numbers from one engagement in a row, client and quote below. Shows the result is not a single lucky stat.',
      tags: ['SaaS', 'section', 'B2B'],
      bleed: true,
      html: `
<section class="cs2 cl-glow">
  <div class="cs2-head"><span class="cl-logo" data-style="1">Brasa Coffee</span><span class="cs2-tag">Wholesale roaster · 38 staff · 2025</span></div>
  <dl class="cs2-stats">
    <div><dt>{{icon:calendar-check}}Month-end close</dt><dd><span class="cl-tnum">4 to 1.5</span> days</dd></div>
    <div class="cs2-key"><dt>{{icon:receipt}}Late invoices</dt><dd><span class="cl-tnum">−61%</span> in 3 months</dd></div>
    <div><dt>{{icon:lightning}}Invoices migrated</dt><dd><span class="cl-tnum">9,214</span> in one afternoon</dd></div>
  </dl>
  <figure class="cs2-q">
    <span class="cl-avatar" style="--size:56px" aria-hidden="true">{{photo:f-man-2}}</span>
    <blockquote>"Our accountant <span class="cl-mark">stopped emailing me spreadsheets</span>."</blockquote>
    <figcaption>Tomás Ortega, Finance lead</figcaption>
  </figure>
</section>`,
      css: `
.cs2{padding:clamp(24px,5vw,56px);background-color:var(--surface-2);display:grid;gap:var(--space-5)}
.cs2 .cl-logo{color:var(--ink-2)}
.cs2-head{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-3) var(--space-4)}
.cs2-tag{font-size:13px;color:var(--ink-2)}
.cs2-stats{margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:var(--space-5)}
.cs2-stats div{border-top:1px solid var(--hairline);padding-top:var(--space-3)}
.cs2-stats .cs2-key{border-top:2px solid var(--em)}
.cs2-stats dt{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--ink-2)}
.cs2-stats dt .cl-icon{font-size:17px}
.cs2-stats dd{margin:4px 0 0;font-size:14px;color:var(--ink-2)}
.cs2-stats .cl-tnum{display:block;font:var(--display-weight) clamp(36px,5vw,52px)/1.05 var(--font-display);letter-spacing:-.03em;color:var(--ink)}
.cs2-key .cl-tnum{color:var(--em)}
.cs2-q{margin:0;display:grid;grid-template-columns:auto 1fr;align-items:center;gap:4px var(--space-4);max-width:560px}
.cs2-q .cl-avatar{grid-row:span 2}
.cs2-q blockquote{margin:0;font:var(--display-weight) 20px/1.35 var(--font-display);color:var(--ink)}
.cs2-q figcaption{font-size:14px;color:var(--ink-2)}`
    },
    {
      id: 'case-study-csr',
      name: 'Challenge → solution → result',
      note: 'Three columns that read as a story. The classic agency case block, short enough for the landing page.',
      tags: ['agency', 'consulting', 'section'],
      html: `
<article class="cs3">
  <header class="cs3-h"><span class="cl-logo" data-style="5">Marlow &amp; Finch</span><span>Law firm · 60 staff · London</span></header>
  <ol class="cs3-steps">
    <li><span class="cs3-k">{{icon:warning-circle}}Challenge</span><p>£46,000 a year on software, nobody sure who used what. 3 tools did the same job.</p></li>
    <li><span class="cs3-k">{{icon:wrench}}What we did</span><p>Licence audit in 40 minutes, then cancelled 112 unused seats and merged two document tools.</p></li>
    <li class="cs3-res cl-feature"><span class="cs3-k">{{icon:trophy}}Result</span><p><strong class="cl-tnum">£11,300</strong> saved per year, from month 2.</p></li>
  </ol>
  <a class="cs3-link" href="#">{{icon:file-text}}See the audit report</a>
</article>`,
      css: `
.cs3{max-width:900px;display:grid;gap:var(--space-4)}
.cs3 .cl-logo{color:var(--ink-2)}
.cs3-h{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-2) var(--space-4);font-size:13px;color:var(--ink-2)}
.cs3-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:var(--space-4);counter-reset:cs3}
.cs3-steps li{position:relative;padding:var(--space-5) var(--space-4) var(--space-4);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m);counter-increment:cs3}
.cs3-steps li::after{content:counter(cs3);position:absolute;top:-12px;left:var(--space-4);width:24px;height:24px;display:grid;place-items:center;border-radius:50%;background:var(--ink);color:var(--paper);font:600 12px/1 var(--font-mono)}
.cs3-steps p{margin:6px 0 0;font-size:15px;line-height:1.5;color:var(--ink-2)}
.cs3-k{display:flex;align-items:center;gap:8px;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.cs3-k .cl-icon{font-size:18px}
.cs3-steps .cs3-res{background:var(--positive-soft);border-color:transparent}
.cs3-steps .cs3-res::after{background:var(--accent);color:var(--accent-ink)}
.cs3-res .cs3-k .cl-icon{color:var(--positive-ink)}
.cs3-res strong{display:block;font:var(--display-weight) 40px/1.05 var(--font-display);color:var(--positive-ink)}
.cs3-link{justify-self:start;display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:600;color:var(--ink);text-underline-offset:4px}
.cs3-link .cl-icon{font-size:18px}
.cs3-link:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'case-study-before-after-bars',
      name: 'Before/after bars',
      note: 'Same metric, same scale, two bars. The cleanest visual "before/after" for numbers. Performance and ops services.',
      tags: ['SaaS', 'performance', 'data'],
      html: `
<article class="cs4 cl-spot">
  <div class="cs4-top"><span class="cl-logo" data-style="3">Pillo</span><span class="cs4-sub">{{icon:rocket-launch}}Onboarding redesign · 14 days after launch</span></div>
  <p class="cs4-title">Trial-to-paid conversion <span class="cs4-delta">{{icon:trend-up:regular}}<span class="cl-tnum">+60%</span></span></p>
  <div class="cs4-bars" role="img" aria-label="Trial to paid conversion: before 9.1 percent, after 14.6 percent">
    <div class="cs4-row"><span>Before</span><span class="cs4-bar" style="--v:9.1"></span><b class="cl-tnum">9.1%</b></div>
    <div class="cs4-row cs4-after"><span>After</span><span class="cs4-bar" style="--v:14.6"></span><b class="cl-tnum">14.6%</b></div>
  </div>
  <p class="cs4-base">{{icon:info}}Base: 4,180 trials in each 14-day window. Same traffic sources, same pricing.</p>
</article>`,
      css: `
.cs4{max-width:520px;display:grid;gap:var(--space-3);padding:var(--space-5);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m);box-shadow:var(--shadow-1)}
.cs4-top{display:flex;flex-wrap:wrap;gap:var(--space-2) var(--space-4);align-items:center}
.cs4 .cl-logo{color:var(--ink-2);font-size:14px}
.cs4-sub{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--ink-2)}
.cs4-sub .cl-icon{font-size:16px}
.cs4-title{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--space-2);margin:var(--space-2) 0 0;font:var(--display-weight) 20px/1.2 var(--font-display);color:var(--ink)}
.cs4-delta{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:var(--radius-pill);background:var(--positive-soft);color:var(--positive-ink);font:600 14px/1 var(--font-text)}
.cs4-delta .cl-icon{color:inherit;font-size:15px}
.cs4-bars{display:grid;gap:var(--space-2)}
.cs4-row{display:grid;grid-template-columns:56px minmax(0,1fr) auto;align-items:center;gap:var(--space-3);font-size:14px;color:var(--ink-2)}
.cs4-bar{height:28px;border-radius:var(--radius-s);background:linear-gradient(90deg,var(--ink-3) calc(var(--v) / 16 * 100%),var(--surface-2) 0)}
.cs4-after .cs4-bar{background:linear-gradient(90deg,var(--accent) calc(var(--v) / 16 * 100%),var(--surface-2) 0)}
.cs4-row b{font:var(--display-weight) 22px/1 var(--font-display);color:var(--ink);text-align:right}
.cs4-after b{color:var(--em)}
.cs4-base{display:flex;align-items:flex-start;gap:6px;margin:0;font-size:12px;color:var(--ink-2)}
.cs4-base .cl-icon{font-size:15px;color:var(--ink-3)}`
    },
    {
      id: 'case-study-timeline',
      name: 'Engagement timeline',
      note: 'Milestones across the months with the metric at each step. Shows the period and makes the result feel earned.',
      tags: ['agency', 'SEO', 'long engagement'],
      html: `
<article class="cs5">
  <header class="cs5-h"><span class="cl-logo" data-style="6">Northcote Dental</span><p>Monthly new-patient bookings from the website</p></header>
  <ol class="cs5-tl">
    <li><span class="cs5-m">Month 0</span><b class="cl-tnum">9</b><span>{{icon:globe-simple}}Old site, no booking form</span></li>
    <li><span class="cs5-m">Month 1</span><b class="cl-tnum">17</b><span>{{icon:calendar-check}}Online booking + Google profile fixed</span></li>
    <li><span class="cs5-m">Month 3</span><b class="cl-tnum">31</b><span>{{icon:tooth}}Treatment pages for implants and Invisalign</span></li>
    <li class="cs5-last"><span class="cs5-m">Month 6</span><b class="cl-tnum">48</b><span>{{icon:star}}Reviews flow: 212 new Google reviews</span></li>
  </ol>
  <p class="cs5-foot">Practice in Leeds, 4 chairs. Data from their booking system, 2025.</p>
</article>`,
      css: `
.cs5{max-width:860px;display:grid;gap:var(--space-4)}
.cs5 .cl-logo{color:var(--ink-2)}
.cs5-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:var(--space-2) var(--space-4)}
.cs5-h p{margin:0;font:var(--display-weight) 18px/1.3 var(--font-display);color:var(--ink)}
.cs5-tl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:var(--space-4);position:relative}
.cs5-tl li{display:grid;gap:4px;align-content:start;padding-top:var(--space-5);border-top:2px solid var(--line);position:relative}
.cs5-tl li::before{content:"";position:absolute;top:-8px;left:0;width:14px;height:14px;border-radius:50%;background:var(--surface);border:2px solid var(--ink-3)}
.cs5-tl .cs5-last{border-top-color:var(--accent)}
.cs5-tl .cs5-last::before{border-color:var(--accent);background:var(--accent);box-shadow:0 0 0 5px var(--accent-soft)}
.cs5-m{font:500 12px var(--font-mono);color:var(--ink-2);text-transform:uppercase;letter-spacing:.06em}
.cs5-tl b{font:var(--display-weight) 40px/1 var(--font-display);color:var(--ink)}
.cs5-last b{color:var(--em);font-size:52px}
.cs5-tl li > span:last-child{display:flex;align-items:flex-start;gap:6px;font-size:14px;color:var(--ink-2);line-height:1.4}
.cs5-tl li > span:last-child .cl-icon{font-size:17px}
.cs5-foot{margin:0;font-size:12px;color:var(--ink-2)}`
    },
    {
      id: 'case-study-filter',
      name: 'Filter by industry',
      note: 'Three cases with a sector filter so each visitor finds a comparable one (SP-039 similarity). Agencies with mixed clients.',
      tags: ['agency', 'interactive', 'segmented'],
      html: `
<section class="cs6" aria-label="Client results">
  <div class="cs6-f" role="group" aria-label="Filter by industry">
    <button type="button" class="cs6-b" aria-pressed="true" data-f="all">All</button>
    <button type="button" class="cs6-b" aria-pressed="false" data-f="ecom">{{icon:shopping-bag}}E-commerce</button>
    <button type="button" class="cs6-b" aria-pressed="false" data-f="saas">{{icon:code}}SaaS</button>
    <button type="button" class="cs6-b" aria-pressed="false" data-f="local">{{icon:map-pin}}Local services</button>
  </div>
  <div class="cs6-grid" role="status" aria-live="polite">
    <article class="cs6-c cl-spot" data-s="ecom"><span class="cl-logo" data-style="7">Kettle&amp;Co</span><b class="cl-tnum">+38%</b><p>revenue per visitor in 10 weeks, after a checkout rebuild</p></article>
    <article class="cs6-c cl-spot" data-s="saas"><span class="cl-logo" data-style="3">Orbitly</span><b class="cl-tnum">−27%</b><p>monthly churn in 2 quarters, from 3.7% to 2.7%</p></article>
    <article class="cs6-c cl-spot" data-s="local"><span class="cl-logo" data-style="8">fixright plumbing</span><b class="cl-tnum">3.1×</b><p>calls from Google in 4 months, from 41 to 127 a month</p></article>
    <article class="cs6-c cl-spot" data-s="ecom"><span class="cl-logo" data-style="2">Wren Linen</span><b class="cl-tnum">+£62k</b><p>email revenue in 2025, with 3 automated flows</p></article>
  </div>
</section>`,
      css: `
.cs6{max-width:900px;display:grid;gap:var(--space-4)}
.cs6-f{display:flex;flex-wrap:wrap;gap:var(--space-2)}
.cs6-b{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);font:600 14px/1 var(--font-text);color:var(--ink-2);cursor:pointer}
.cs6-b .cl-icon{font-size:17px}
.cs6-b[aria-pressed="true"]{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.cs6-b[aria-pressed="true"] .cl-icon{color:inherit}
.cs6-b:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.cs6-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:var(--space-3)}
.cs6-c{display:grid;gap:var(--space-2);align-content:start;padding:var(--space-4);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m)}
.cs6-c[hidden]{display:none}
.cs6-c .cl-logo{color:var(--ink-2);font-size:15px}
.cs6-c b{font:var(--display-weight) 40px/1 var(--font-display);color:var(--em);letter-spacing:-.02em}
.cs6-c p{margin:0;font-size:14px;line-height:1.45;color:var(--ink-2)}`,
      js: `
const root = document.querySelector('.cs6');
if (root) {
  const btns = root.querySelectorAll('.cs6-b');
  const cards = root.querySelectorAll('.cs6-c');
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    cards.forEach((c) => { c.hidden = b.dataset.f !== 'all' && c.dataset.s !== b.dataset.f; });
  }));
}`
    },
    {
      id: 'case-study-home-strip',
      name: 'One-line home strip',
      note: 'The SP-034 home-page format: "Client: +38% quotes in 3 months", three in a row under the hero, each a link.',
      tags: ['home', 'compact', 'services'],
      html: `
<nav class="cs7" aria-label="Client results">
  <a class="cs7-i" href="#"><span class="cl-logo" data-style="1">Hale Builders</span><span><b class="cl-tnum">+38%</b> quote requests in 3 months</span>{{icon:arrow-right:regular}}</a>
  <a class="cs7-i" href="#"><span class="cl-logo" data-style="5">Rook Studio</span><span><b class="cl-tnum">£0 to £14k</b> MRR in 9 months</span>{{icon:arrow-right:regular}}</a>
  <a class="cs7-i" href="#"><span class="cl-logo" data-style="4">Vela Physio</span><span><b class="cl-tnum">81%</b> plan completion, from 58%</span>{{icon:arrow-right:regular}}</a>
</nav>`,
      css: `
.cs7{display:flex;flex-wrap:wrap;gap:0;border-top:1px solid var(--hairline);border-bottom:1px solid var(--line);max-width:1000px}
.cs7-i{position:relative;flex:1 1 240px;display:grid;gap:6px;padding:var(--space-4) calc(var(--space-4) + 28px) var(--space-4) var(--space-4);min-height:44px;color:var(--ink-2);text-decoration:none;font-size:14px;border-right:1px solid var(--line);transition:background-color .2s}
.cs7-i:last-child{border-right:0}
.cs7-i .cl-logo{color:var(--ink-2);font-size:14px}
.cs7-i b{font:var(--display-weight) 18px/1 var(--font-display);color:var(--em)}
.cs7-i > .cl-icon{position:absolute;right:var(--space-4);top:50%;transform:translateY(-50%);font-size:18px;transition:transform .3s var(--ease-out)}
.cs7-i:hover{background:var(--surface-2)}
.cs7-i:hover > .cl-icon{transform:translate(3px,-50%)}
.cs7-i:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}`
    },
    {
      id: 'case-study-feature-split',
      name: 'Photo + story split',
      note: 'Process photo on one side (NN/g: show all phases, not only the end), the case on the other, CTA at the end. Construction and trades.',
      tags: ['construction', 'trades', 'section'],
      bleed: true,
      html: `
<section class="cs8">
  <div class="cs8-media">
    <div class="cl-photo" data-label="Week 3: steel beam installed">{{photo:s-kitchen-before|The Hughes kitchen extension in week 3, steel beam installed}}</div>
    <div class="cl-photo" data-label="Week 9: finished kitchen">{{photo:s-kitchen-after|The finished 24 square metre kitchen extension in week 9}}</div>
    <p class="cs8-badge">{{icon:timer:regular}}<span><b class="cl-tnum">9 weeks</b>start to handover</span></p>
  </div>
  <div class="cs8-body">
    <p class="cs8-k">Case · Rear extension, Stockport</p>
    <h3 class="cs8-h">A 24 m² kitchen extension, finished in <span class="cl-tnum">9 weeks</span> and <span class="cl-tnum cl-mark">£3,400 under the quote</span></h3>
    <p class="cs8-p">The Hughes family had a 6-week window before a new baby. We pre-ordered the steel and windows during planning, so building work never waited on a delivery.</p>
    <div class="cs8-by"><span class="cl-avatar" style="--size:48px" aria-hidden="true">{{photo:f-woman-1}}</span><span><span class="cs8-qi">{{icon:quotes:fill}}</span><b>Emma Hughes</b>"We moved the cot in on the Friday."</span></div>
    <a class="cl-btn" href="#">Get a fixed-price quote {{icon:arrow-right:regular}}</a>
  </div>
</section>`,
      css: `
.cs8{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:clamp(24px,5vw,56px);align-items:center;padding:clamp(20px,5vw,56px);background:var(--paper)}
.cs8-media{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2);padding-bottom:30px}
.cs8-media .cl-photo{aspect-ratio:3/4}
.cs8-media .cl-photo[data-label]::after{top:10px;bottom:auto}
.cs8-badge{position:absolute;left:50%;bottom:0;transform:translateX(-50%);display:flex;align-items:center;gap:10px;margin:0;padding:12px 18px;white-space:nowrap;background:var(--accent);color:var(--accent-ink);border-radius:var(--radius-m);font-size:12px;line-height:1.2;box-shadow:var(--shadow-2)}
.cs8-badge .cl-icon{color:inherit;font-size:24px}
.cs8-badge b{display:block;font:var(--display-weight) 26px/1 var(--font-display)}
.cs8-body{display:grid;gap:var(--space-3);justify-items:start}
.cs8-k{margin:0;font:500 12px var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.cs8-h{margin:0;font:var(--display-weight) clamp(24px,3vw,32px)/1.18 var(--font-display);color:var(--ink);letter-spacing:var(--display-tracking)}
.cs8-p{margin:0;font-size:16px;line-height:1.55;color:var(--ink-2)}
.cs8-by{display:flex;gap:var(--space-3);align-items:center;font-size:14px;color:var(--ink-2)}
.cs8-by b{display:block;color:var(--ink)}
.cs8-qi .cl-icon{float:right;margin-left:8px;font-size:18px;color:var(--em)}`
    },
    {
      id: 'case-study-table',
      name: 'Dense results table',
      note: 'Many cases in one sortable-looking table: client, sector, metric, before, after, period. Procurement-heavy B2B buyers.',
      tags: ['B2B', 'enterprise', 'dense'],
      html: `
<div class="cs9">
  <table class="cs9-t">
    <caption>{{icon:seal-check}}Results from 2025 deployments (client-approved)</caption>
    <thead><tr><th scope="col">Client</th><th scope="col">Metric</th><th scope="col">Before</th><th scope="col">After</th><th scope="col">Period</th></tr></thead>
    <tbody>
      <tr><th scope="row">Hollis Freight<span>Logistics</span></th><td>Fuel claim review</td><td class="cl-tnum">2 days</td><td class="cl-tnum">15 min</td><td>1 quarter</td></tr>
      <tr><th scope="row">Greenway Foods<span>Distribution</span></th><td>Duplicate tolls found</td><td class="cl-tnum">£0</td><td class="cl-tnum">£38,000</td><td>first audit</td></tr>
      <tr><th scope="row">Kestrel Couriers<span>Last mile</span></th><td>Vans off the road</td><td class="cl-tnum">11%</td><td class="cl-tnum">4%</td><td>6 months</td></tr>
      <tr><th scope="row">Arden Coaches<span>Passenger</span></th><td>Fuel per 100 km</td><td class="cl-tnum">31.2 L</td><td class="cl-tnum">28.9 L</td><td>9 months</td></tr>
    </tbody>
  </table>
</div>`,
      css: `
.cs9{max-width:860px;overflow-x:auto;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.cs9-t{width:100%;min-width:560px;border-collapse:collapse;font-size:14px}
.cs9-t caption{text-align:left;padding:var(--space-3) var(--space-4);font:var(--display-weight) 16px/1.3 var(--font-display);color:var(--ink)}
.cs9-t caption .cl-icon{margin-right:8px;font-size:18px}
.cs9-t th,.cs9-t td{padding:12px var(--space-4);text-align:left;border-top:1px solid var(--line);color:var(--ink-2)}
.cs9-t thead th{font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.06em;color:var(--ink-2);background:var(--surface-2)}
.cs9-t thead th:nth-child(4){color:var(--em)}
.cs9-t tbody th{color:var(--ink);font-weight:700}
.cs9-t tbody th span{display:block;font-weight:400;font-size:12px;color:var(--ink-2)}
.cs9-t td:nth-child(4){color:var(--ink);font-weight:700;background:var(--accent-soft)}`
    },
    {
      id: 'case-study-quote-led',
      name: 'Quote-led with logo wall link',
      note: 'The champion\'s quote leads, the number sits in a badge, the logo and role sign it. Enterprise SaaS where a named title matters.',
      tags: ['enterprise', 'SaaS', 'card'],
      html: `
<article class="cs10 cl-spot">
  <div class="cs10-top">
    <span class="cs10-qi">{{icon:quotes:fill}}</span>
    <span class="cs10-badge">{{icon:trend-down:regular}}<b class="cl-tnum">−42%</b> ticket backlog in 8 weeks</span>
  </div>
  <blockquote class="cs10-q">"We cut the backlog nearly in half without hiring, and our first-response time went <span class="cl-mark">from 9 hours to 2</span>."</blockquote>
  <footer class="cs10-f">
    <span class="cl-avatar" style="--size:52px" aria-hidden="true">{{photo:f-woman-7}}</span>
    <span class="cs10-who"><b>Lina Haddad</b>Director of Support, Quayside Bank</span>
    <span class="cl-logo" data-style="5">Quayside</span>
  </footer>
  <a class="cs10-link" href="#">{{icon:article}}How Quayside did it, 6-minute read</a>
</article>`,
      css: `
.cs10{max-width:560px;display:grid;gap:var(--space-4);padding:var(--space-6) var(--space-5);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-l);box-shadow:var(--shadow-2)}
.cs10-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--space-3)}
.cs10-qi .cl-icon{font-size:36px;color:var(--em)}
.cs10-badge{display:inline-flex;gap:8px;align-items:center;padding:8px 14px;border-radius:var(--radius-pill);background:var(--accent);color:var(--accent-ink);font-size:14px}
.cs10-badge .cl-icon{color:inherit;font-size:17px}
.cs10-badge b{font:var(--display-weight) 20px/1 var(--font-display)}
.cs10-q{margin:0;font:var(--display-weight) clamp(20px,2.6vw,26px)/1.3 var(--font-display);color:var(--ink);letter-spacing:var(--display-tracking)}
.cs10 .cl-logo{color:var(--ink-2)}
.cs10-f{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-3);padding-top:var(--space-4);border-top:1px solid var(--line)}
.cs10-who{flex:1;min-width:160px;font-size:13px;color:var(--ink-2)}
.cs10-who b{display:block;font-size:15px;color:var(--ink)}
.cs10-link{justify-self:start;display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:600;color:var(--ink);text-underline-offset:4px}
.cs10-link .cl-icon{font-size:18px}
.cs10-link:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    }
  ]
});
