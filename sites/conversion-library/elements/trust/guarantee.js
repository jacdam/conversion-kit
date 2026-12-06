(() => {
  CL.element({
    id: 'guarantee',
    family: 'trust',
    name: 'Guarantee badge and block',
    summary: 'A risk-reversal promise with an explicit duration and condition, attached to the price and the primary CTA.',
    what: 'The guarantee moves the risk of a bad purchase from the buyer to the seller at the exact moment the buyer reads the price. It works when it is concrete (how many days, what you get back, what you have to do) and sits next to the button, not in the footer or the terms.',
    use: [
      'Any paid offer where the buyer cannot try before paying: courses, coaching, agencies, DTC products, SaaS annual plans.',
      'Next to the price block and **within 24 px of the CTA** (PT-014), repeated in a top bar if it is your main advantage.',
      'High-ticket or unfamiliar brands, where perceived risk is the main brake.'
    ],
    avoid: [
      'You cannot honour it operationally: an unpaid promise does more damage than no promise.',
      'Regulated sectors (finance, health outcomes) where result guarantees are restricted: use a service or process guarantee.',
      'A "100% guaranteed" seal with no duration or condition: it reads as filler (PT-014, SP-017).'
    ],
    placement: 'A line **8–12 px under the button**, 13–15 px text with a 16 px shield or check (SP-017); or a circular seal **64–96 px** beside the price block. Full terms one click away (anchor or `<details>`), and an extended block after the pricing table or in the FAQ.',
    rules: [
      'State **duration + what is refunded + the key condition** in digits: "30-day money-back, no questions asked", not "satisfaction guaranteed".',
      'Keep it **within 24 px of the CTA** it de-risks (PT-014); the price, the button and the guarantee share one visual block (CTA-012).',
      'Microcopy line **≤ 8–10 words**, 12–14 px, secondary colour at ≥ 4.5:1, phrased as a positive promise (CTA-010).',
      'Unconditional for search goods and low tickets; for experience goods or high tickets a **conditional** guarantee with 1–3 clear actions is acceptable (RR-002, RR-003).',
      'Longer windows (30 → 60 → 100 days) are generally safer than shorter ones: time leniency tends to lower returns (RR-010).',
      'Give a strong guarantee a **name** and write the condition in 2–3 lines, the Hormozi "if you don\'t X in Y time, we will Z" form (RR-009, RR-016).',
      'Put the full terms **one click away** from the badge, not only in the footer.',
      'Tell people how to claim it: one email, one form, a named person. A guarantee nobody can find how to use is not a guarantee.'
    ],
    mistakes: [
      'Guarantee written only in the FAQ or the terms page.',
      '"100% guaranteed" seal without duration or condition.',
      'Conditions so heavy (proof of daily use, video logs) that nobody can qualify: the buyer notices and trust drops.',
      'Double or "better than money back" promises on a brand nobody knows: too good to be true (RR-006).'
    ],
    dp: 'A big "100% guaranteed" claim whose conditions sit in small grey text, behind an asterisk or only in the terms is **hidden information** (DP-019, Luguri & Strahilevitz: 30.1% vs 14.8% acceptance), a misleading omission under EU UCPD and a deceptive practice for the FTC. Same for "cancel anytime" when cancellation needs a phone call (DP-021, the FTC Amazon Prime case).',
    principles: [
      { id: 'RR-001', name: 'Risk-reversal principle', grade: 'B' },
      { id: 'RR-002', name: 'Unconditional money-back guarantee', grade: 'B', note: 'Suwelack et al. 2011: MBGs raise purchase intention and willingness to pay a premium.' },
      { id: 'RR-010', name: 'Guarantee duration', grade: 'A', note: 'Meta-analysis of 21 papers: leniency raises purchases more than returns; longer windows lower returns.' },
      { id: 'RR-003', name: 'Conditional guarantee', grade: 'C', note: 'For experience goods, stricter return conditions are advisable.' },
      { id: 'RR-009', name: 'Hormozi guarantee taxonomy', grade: 'C', note: 'Unconditional, conditional, anti-guarantee, implied; reported by secondary summaries.' },
      { id: 'RR-016', name: 'Named guarantee', grade: 'C' }
    ],
    evidence: 'Janakiraman, Syrdal & Freling 2016 (meta-analysis of **21** papers, J. Retailing): return-policy leniency raises purchases more than returns, and leniency on **time** reduces returns. Suwelack, Hogreve & Hoyer 2011 (2 experiments): money-back guarantees raise purchase intention and willingness to pay a price premium. Wood 2001 (JMR, 3 experiments): lenient returns reduce perceived risk in remote purchases. No public A/B test on the badge UI itself was verified.',
    designRules: ['SP-017', 'PT-014', 'CTA-010', 'CTA-012'],
    sources: [
      { label: 'Wood 2001, Remote Purchase Environments, JMR 38', url: 'https://doi.org/10.1509/jmkr.38.2.157.18847' },
      { label: 'Janakiraman et al. 2016, Return policy leniency meta-analysis, J. Retailing', url: 'https://ideas.repec.org/a/eee/jouret/v92y2016i2p226-235.html' },
      { label: 'Suwelack, Hogreve & Hoyer 2011, Understanding Money-Back Guarantees', url: 'https://ideas.repec.org/a/eee/jouret/v87y2011i4p462-478.html' }
    ],
    checklist: [
      '**Guarantee within 24 px of the CTA, with duration, what is refunded and the condition in digits.**',
      'Full terms one click away from the badge; claim process named.',
      'No hidden conditions in small grey text.'
    ],
    variants: [
      {
        id: 'guarantee-under-cta',
        name: 'Line under the button',
        note: 'The default: one reassurance line 10 px under the CTA, duration in bold, terms one click away.',
        tags: ['landing', 'course', 'CTA'],
        html: `
<div class="gtr1">
  <a class="cl-btn" href="#">Enrol in Bookkeeping Basics · €249 {{icon:arrow-right:regular}}</a>
  <p class="gtr1-line">{{icon:shield-check}}<span><strong>30-day money-back</strong>, no questions asked · <a href="#terms">Terms</a></span></p>
</div>`,
        css: `
.gtr1{display:inline-flex;flex-direction:column;align-items:flex-start;gap:10px;max-width:100%}
.gtr1-line a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.gtr1-line{display:flex;align-items:center;gap:8px;margin:0;font-size:14px;color:var(--ink-2)}
.gtr1-line .cl-icon{font-size:19px;color:var(--positive-ink)}
.gtr1-line strong{color:var(--ink)}
.gtr1-line a{color:var(--ink-2);text-underline-offset:3px}`
      },
      {
        id: 'guarantee-seal-price',
        name: 'Round seal beside the price',
        note: 'Decision box with a 88 px circular seal next to the price: the Basecamp / sales-page classic.',
        tags: ['pricing', 'info product', 'card'],
        html: `
<div class="gtr2">
  <div class="gtr2-price">
    <p class="gtr2-plan">Annual plan, Studio Planner</p>
    <p class="gtr2-num"><span class="cl-tnum">€96</span><small>/ year</small></p>
    <a class="cl-btn gtr2-btn" href="#">Start my plan {{icon:arrow-right:regular}}</a>
    <p class="gtr2-micro">{{icon:envelope-simple}}<span>Refund in full within 60 days, one email to support.</span></p>
  </div>
  <div class="gtr2-seal" role="img" aria-label="60-day money-back guarantee">
    <svg class="gtr2-ring" viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id="gtr2-arc" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0"/></defs>
      <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" stroke-width="1"/>
      <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-width=".5" stroke-dasharray="1.5 2.5"/>
      <circle cx="60" cy="60" r="35" fill="none" stroke="currentColor" stroke-width=".75"/>
      <text class="gtr2-arc"><textPath href="#gtr2-arc" textLength="280">MONEY-BACK · GUARANTEE · NO QUESTIONS ·</textPath></text>
    </svg>
    <span class="gtr2-d cl-tnum">60</span><span class="gtr2-t">days</span>
  </div>
</div>`,
        css: `
.gtr2{display:flex;flex-wrap:wrap;align-items:center;gap:24px;max-width:540px;padding:24px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.gtr2-price{flex:1 1 220px}
.gtr2-plan{margin:0;font-size:14px;color:var(--ink-2)}
.gtr2-num{margin:2px 0 14px;font:var(--display-weight) 44px/1 var(--font-display);letter-spacing:-.03em}
.gtr2-num small{font:400 15px var(--font-text);color:var(--ink-2);margin-left:6px;letter-spacing:0}
.gtr2-btn{display:flex;width:100%}
.gtr2-micro{display:flex;align-items:center;gap:6px;margin:10px 0 0;font-size:13px;color:var(--ink-2)}
.gtr2-seal{position:relative;flex:none;display:grid;place-items:center;align-content:center;width:120px;height:120px;color:var(--em);text-align:center}
.gtr2-ring{position:absolute;inset:0;width:100%;height:100%;animation:gtr2-spin 60s linear infinite}
.gtr2-arc{font:600 8.6px/1 var(--font-text);letter-spacing:.12em;fill:currentColor}
.gtr2-d{position:relative;font:var(--display-weight) 30px/1 var(--font-display);color:var(--ink)}
.gtr2-t{position:relative;font:500 11px/1.2 var(--font-text);color:var(--ink-2)}
@keyframes gtr2-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.gtr2-ring{animation:none}}`
      },
      {
        id: 'guarantee-named-conditional',
        name: 'Named conditional guarantee',
        note: 'Hormozi-style "if you don\'t X in Y time, we will Z" with a proper name and 3 numbered conditions.',
        tags: ['coaching', 'agency', 'direct-response'],
        html: `
<section class="gtr3" aria-labelledby="gtr3-h">
  <div class="gtr3-anchor">
    <svg class="gtr3-rings" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49"/><circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="27"/></svg>
    <span class="gtr3-shield">{{icon:shield-check}}</span>
    <div class="gtr3-amt">
      <p class="gtr3-al">Refund if the target is missed</p>
      <p class="gtr3-big cl-tnum">€1,500</p>
      <p class="gtr3-plus">{{icon:plus-circle}}coaching continues, free</p>
    </div>
  </div>
  <div class="gtr3-body">
    <p class="gtr3-k">Our guarantee</p>
    <h3 class="gtr3-h" id="gtr3-h">The "First 10 Clients" Guarantee</h3>
    <p class="gtr3-p">If you don't sign <strong class="cl-mark">10 new paying clients within 90 days</strong>, we refund the full €1,500 <em>and</em> keep coaching you for free until you do.</p>
    <ol class="gtr3-c">
      <li>{{icon:video-camera}}<span>Attend 10 of the 12 weekly calls.</span></li>
      <li>{{icon:paper-plane-tilt}}<span>Send the 40 outreach messages a week we draft with you.</span></li>
      <li>{{icon:envelope-simple}}<span>Claim by day 100 with one email to <a href="#">help@tenclients.co</a>.</span></li>
    </ol>
  </div>
</section>`,
        css: `
.gtr3{display:grid;grid-template-columns:minmax(200px,5fr) 8fr;max-width:860px;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-2)}
.gtr3-anchor{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:32px;padding:28px;overflow:hidden;background:var(--accent);color:var(--accent-ink)}
.gtr3-rings{position:absolute;right:-60px;bottom:-60px;width:220px;height:220px;fill:none;stroke:currentColor;stroke-width:.5;opacity:.18;pointer-events:none}
.gtr3-shield{position:relative;display:grid;place-items:center;width:64px;height:64px;border-radius:50%;box-shadow:inset 0 0 0 1px color-mix(in oklch,currentColor 40%,transparent)}
.gtr3-shield .cl-icon{font-size:34px;color:inherit}
.gtr3-amt{position:relative}
.gtr3-amt p{margin:0}
.gtr3-al{font-size:13px;opacity:.82}
.gtr3-big{margin-top:4px!important;font:var(--display-weight) clamp(40px,5vw,56px)/1 var(--font-display);letter-spacing:-.04em}
.gtr3-plus{display:flex;align-items:center;gap:6px;margin-top:10px!important;font-size:14px;opacity:.88}
.gtr3-plus .cl-icon{color:inherit}
.gtr3-body{padding:28px clamp(20px,4vw,40px)}
.gtr3-k{margin:0;font-size:14px;font-weight:600;color:var(--em)}
.gtr3-h{margin:8px 0 10px;font:var(--display-weight) clamp(24px,3vw,34px)/1.08 var(--font-display);letter-spacing:var(--display-tracking);text-wrap:balance}
.gtr3-p{margin:0 0 22px;font-size:16px;line-height:1.55;color:var(--ink)}
.gtr3-c{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:0 18px;margin:0;padding:0;list-style:none;font-size:14px;color:var(--ink-2)}
.gtr3-c li{display:grid;gap:8px;align-content:start;padding:14px 0 6px;border-top:1px solid var(--hairline)}
.gtr3-c .cl-icon{font-size:26px}
.gtr3-c a{color:var(--ink)}
.gtr3-c a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:620px){.gtr3{grid-template-columns:1fr}}`
      },
      {
        id: 'guarantee-pay-on-results',
        name: 'Pay only if it works',
        note: 'Implied guarantee for performance agencies: the fee only starts after a measurable result (RR-025).',
        tags: ['agency', 'B2B', 'services'],
        html: `
<div class="gtr4">
  <h3 class="gtr4-h">You pay <span class="cl-mark">€0</span> until your cost per lead drops below €40</h3>
  <ol class="gtr4-steps">
    <li><span class="cl-icon-tile">{{icon:wrench}}</span><strong>Weeks 1–4</strong><span>We rebuild your Google Ads account. No fee.</span></li>
    <li><span class="cl-icon-tile">{{icon:chart-line-up}}</span><strong>Week 5 check</strong><span>Cost per lead under €40 in your own dashboard?</span></li>
    <li><span class="cl-icon-tile is-solid">{{icon:hand-coins}}</span><strong>Then €1,200 / month</strong><span>Not under €40? You owe nothing and keep the account.</span></li>
  </ol>
  <a class="cl-btn" href="#">{{icon:calendar-check:regular}} Book the 20-minute audit</a>
</div>`,
        css: `
.gtr4{max-width:720px}
.gtr4-h{margin:0 0 18px;font:var(--display-weight) clamp(22px,3.2vw,30px)/1.15 var(--font-display);letter-spacing:-.02em;max-width:22ch}
.gtr4-steps{list-style:none;margin:0 0 20px;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:var(--radius-m);overflow:hidden}
.gtr4-steps li{display:grid;gap:4px;align-content:start;padding:16px;background:var(--surface);font-size:14px;color:var(--ink-2)}
.gtr4-steps .cl-icon-tile{margin-bottom:8px}
.gtr4-steps strong{color:var(--ink);font-size:15px}`
      },
      {
        id: 'guarantee-double',
        name: 'Double guarantee',
        note: 'Two stacked promises: an unconditional short window plus a conditional result window. Only for known brands with proof (RR-006 risk).',
        tags: ['course', 'info product', 'high ticket'],
        html: `
<div class="gtr5">
  <h3 class="gtr5-h">Two guarantees, so <span class="cl-mark">the risk is ours</span></h3>
  <div class="gtr5-grid">
    <article class="gtr5-g cl-spot">
      <p class="gtr5-tag">{{icon:arrow-counter-clockwise}}Unconditional</p>
      <p class="gtr5-big cl-tnum">14 days</p>
      <p>Watch the first two modules. Not for you? Email us, full refund, no reason needed.</p>
    </article>
    <span class="gtr5-plus" aria-hidden="true">{{icon:plus}}</span>
    <article class="gtr5-g cl-spot">
      <p class="gtr5-tag">{{icon:briefcase}}Conditional</p>
      <p class="gtr5-big cl-tnum">1 year</p>
      <p>Finish all 8 projects and still no interview? Send your portfolio, we refund 100%.</p>
    </article>
  </div>
</div>`,
        css: `
.gtr5{max-width:720px}
.gtr5-h{margin:0 0 16px;font:var(--display-weight) 24px/1.2 var(--font-display);letter-spacing:-.02em}
.gtr5-grid{display:grid;grid-template-columns:1fr auto 1fr;align-items:stretch;gap:12px}
.gtr5-g{padding:20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);font-size:14px;color:var(--ink-2)}
.gtr5-g p{margin:0}
.gtr5-tag{display:flex;align-items:center;gap:8px;font:600 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.gtr5-tag .cl-icon{font-size:20px}
.gtr5-big{margin:12px 0 6px!important;font:var(--display-weight) 36px/1 var(--font-display);color:var(--em);letter-spacing:-.03em}
.gtr5-plus{align-self:center;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--line)}
.gtr5-plus .cl-icon{color:var(--ink-3)}
@media (max-width:560px){.gtr5-grid{grid-template-columns:1fr}.gtr5-plus{justify-self:center}}`
      },
      {
        id: 'guarantee-cancel-anytime',
        name: 'SaaS trial reassurance',
        note: 'The "cancel anytime" form for subscriptions: trial length, card status and the real cancel path under the button.',
        tags: ['SaaS', 'trial', 'signup'],
        html: `
<div class="gtr6">
  <a class="cl-btn" href="#">Start 14-day free trial {{icon:arrow-right:regular}}</a>
  <ul class="gtr6-list">
    <li>{{icon:credit-card}}No card needed</li>
    <li>{{icon:cursor-click}}Cancel in 2 clicks from Settings</li>
    <li>{{icon:download-simple}}Export your data anytime</li>
  </ul>
</div>`,
        css: `
.gtr6{display:inline-flex;flex-direction:column;align-items:center;gap:12px;max-width:100%;text-align:center}
.gtr6 .cl-btn{padding:0 32px}
.gtr6-list{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 16px;margin:0;padding:0;list-style:none;font-size:13px;color:var(--ink-2)}
.gtr6-list li{display:inline-flex;align-items:center;gap:5px}
.gtr6-list .cl-icon{font-size:16px}`
      },
      {
        id: 'guarantee-trial-timeline',
        name: 'Home-trial timeline',
        note: 'Mattress / furniture "100-night trial" drawn as a timeline, with the minimum-use condition visible on the bar.',
        tags: ['DTC', 'e-commerce', 'PDP'],
        html: `
<div class="gtr7">
  <div class="gtr7-top">
    <div class="cl-photo gtr7-ph">{{photo:s-living|The mattress set up in a customer's bedroom on delivery day}}</div>
    <p class="gtr7-h"><strong>100-night home trial</strong>, free pickup if it isn't right</p>
  </div>
  <div class="gtr7-bar" role="img" aria-label="Timeline: night 1 delivery, nights 1 to 30 adjustment period, nights 30 to 100 free return window">
    <span class="gtr7-a"></span><span class="gtr7-b"></span>
  </div>
  <div class="gtr7-legend">
    <span>{{icon:truck}}<b>Night 1</b> Delivered and set up</span>
    <span>{{icon:moon}}<b>Nights 1–30</b> Your body adjusts, keep it</span>
    <span>{{icon:arrow-counter-clockwise}}<b>Nights 30–100</b> Return free, full refund</span>
  </div>
</div>`,
        css: `
.gtr7{max-width:560px;padding:20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2)}
.gtr7-top{display:flex;align-items:center;gap:16px;margin:0 0 16px}
.gtr7-ph{flex:0 0 108px;aspect-ratio:3/2}
.gtr7-h{margin:0;font-size:16px;color:var(--ink-2)}
.gtr7-h strong{display:block;font:var(--display-weight) 22px/1.15 var(--font-display);color:var(--ink)}
.gtr7-bar{display:flex;height:10px;border-radius:var(--radius-pill);overflow:hidden;background:var(--line)}
.gtr7-a{width:30%;background:var(--ink-3)}
.gtr7-b{width:70%;background:var(--positive)}
.gtr7-legend{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px 16px;margin-top:12px;font-size:13px;color:var(--ink-2)}
.gtr7-legend .cl-icon{display:block;margin-bottom:6px;font-size:20px}
.gtr7-legend b{display:block;color:var(--ink);font-size:13px}`
      },
      {
        id: 'guarantee-service-workmanship',
        name: 'Workmanship guarantee (local service)',
        note: '"We come back until it\'s fixed" for trades: a service guarantee with a duration, set next to the call button (RR-034).',
        tags: ['local service', 'mobile', 'card'],
        html: `
<article class="gtr8">
  <div class="cl-photo gtr8-ph" data-label="Marco Bianchi, master plumber">{{photo:s-plumber|Marco Bianchi fixing a pipe under a kitchen sink in Milan}}</div>
  <div class="gtr8-top">
    <span class="cl-icon-tile gtr8-ic">{{icon:shield-check}}</span>
    <div>
      <h3 class="gtr8-h"><span class="cl-mark">12-month</span> leak-free guarantee</h3>
      <p class="gtr8-p">If the same pipe leaks again within a year, we come back and fix it at no cost: parts and labour.</p>
    </div>
  </div>
  <a class="cl-btn gtr8-btn" href="tel:+390212345678">{{icon:phone:regular}} Call 02 1234 5678</a>
  <p class="gtr8-small">{{icon:clock}} Bianchi Plumbing, Milan · answered 7am–9pm</p>
</article>`,
        css: `
.gtr8{max-width:380px;padding:14px 14px 18px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-1)}
.gtr8-ph{aspect-ratio:16/9;margin-bottom:16px}
.gtr8-top{display:flex;gap:14px;align-items:flex-start;padding:0 6px}
.gtr8-ic{background:var(--positive-soft);color:var(--positive-ink)}
.gtr8-h{margin:0 0 4px;font:var(--display-weight) 18px/1.2 var(--font-display)}
.gtr8-p{margin:0;font-size:14px;color:var(--ink-2)}
.gtr8-btn{display:flex;width:calc(100% - 12px);margin:16px 6px 0}
.gtr8-small{display:flex;align-items:center;justify-content:center;gap:5px;margin:8px 0 0;font-size:12px;color:var(--ink-2)}
.gtr8-small .cl-icon{font-size:14px}`
      },
      {
        id: 'guarantee-section-terms',
        name: 'Guarantee section with terms',
        note: 'Full-width block after the pricing table: big promise, how to claim, and the full terms in a `<details>` one click away.',
        tags: ['section', 'pricing', 'SaaS'],
        bleed: true,
        html: `
<section class="gtr9 cl-glow" aria-labelledby="gtr9-h">
  <div class="gtr9-in">
    <svg class="gtr9-seal" viewBox="0 0 150 172" fill="none" aria-hidden="true">
      <path d="M18 0v128l57 40 57-40V0" stroke="currentColor" stroke-width="1"/>
      <path d="M28 0v122l47 33 47-33V0" stroke="currentColor" stroke-width=".6"/>
      <path d="M75 40l20 7.5v15c0 11.3-8.5 20.7-20 22.5-11.5-1.8-20-11.2-20-22.5v-15z" stroke="currentColor" stroke-width="1.2"/>
      <path d="M66 63l6.5 6.5 12-12.5" stroke="currentColor" stroke-width="1.2"/>
      <text class="gtr9-st" x="75" y="118" text-anchor="middle">60 DAYS</text>
    </svg>
    <div class="gtr9-body">
      <h2 class="gtr9-h" id="gtr9-h">Try Ledgerly for 60 days. If it doesn't save you 5 hours a month, <span class="cl-mark">get every euro back.</span></h2>
      <p class="gtr9-p">{{icon:envelope-simple}}<span>Annual plans only. Reply to any invoice email or write to <a href="#">refunds@ledgerly.eu</a>; refunds land in 3–5 business days.</span></p>
      <details class="gtr9-d">
        <summary>{{icon:file-text}}Read the full terms (4 lines){{icon:caret-down}}</summary>
        <ul>
          <li>{{icon:calendar-blank}}Window: 60 days from the first payment of an annual plan.</li>
          <li>{{icon:arrow-counter-clockwise}}Refund: 100% of the plan price, to the original payment method.</li>
          <li>{{icon:check-circle}}Condition: none. We may ask why, you don't have to answer.</li>
          <li>{{icon:buildings}}One refund per company.</li>
        </ul>
      </details>
    </div>
  </div>
</section>`,
        css: `
.gtr9{padding:0 clamp(20px,5vw,48px) clamp(32px,6vw,64px);background-color:var(--surface-2);border-block:1px solid var(--line)}
.gtr9-in{display:flex;flex-wrap:wrap;gap:24px 40px;max-width:960px;margin:0 auto;align-items:flex-start}
.gtr9-seal{flex:none;width:120px;height:auto;color:var(--em)}
.gtr9-st{font:600 11px/1 var(--font-text);letter-spacing:.18em;fill:currentColor}
.gtr9-body{flex:1 1 300px;padding-top:clamp(28px,5vw,48px)}
.gtr9-h{margin:0 0 14px;font:var(--display-weight) clamp(22px,3vw,32px)/1.15 var(--font-display);letter-spacing:-.02em;max-width:30ch}
.gtr9-p{display:flex;gap:8px;margin:0 0 14px;font-size:15px;color:var(--ink-2);max-width:62ch}
.gtr9-p .cl-icon{margin-top:1px}
.gtr9-p a{color:var(--ink)}
.gtr9-d{border-top:1px solid var(--line);padding-top:10px;font-size:14px;color:var(--ink-2)}
.gtr9-d summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:8px;font-weight:600;color:var(--ink);list-style:none}
.gtr9-d summary::-webkit-details-marker{display:none}
.gtr9-d summary .cl-icon:last-child{margin-left:auto;transition:transform .3s var(--ease-out)}
.gtr9-d[open] summary .cl-icon:last-child{transform:rotate(180deg)}
.gtr9-d summary:focus-visible,.gtr9-p a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.gtr9-d ul{margin:4px 0 0;padding:0;list-style:none;display:grid;gap:8px}
.gtr9-d li{display:flex;align-items:flex-start;gap:8px}
.gtr9-d li .cl-icon{font-size:17px;margin-top:1px}`
      },
      {
        id: 'guarantee-hidden-conditions',
        name: '"100% guaranteed*" with buried terms',
        note: 'What not to ship: a loud seal, the real conditions in 10 px grey under an asterisk.',
        tags: ['anti-pattern'],
        dp: 'Hidden information (DP-019): the headline promise is unconditional, the conditions that void it are in tiny low-contrast text. Misleading omission under EU UCPD art. 7, deceptive for the FTC. Fix: put duration and every condition in the same line as the claim.',
        html: `
<div class="gtr10">
  <div class="gtr10-seal">{{icon:seal-check}}<span>100%</span>Guaranteed*</div>
  <a class="cl-btn" href="#">Get Glow Serum now</a>
  <p class="gtr10-fine">*Refunds only on unopened bottles returned within 7 days at the customer's expense, store credit only, excludes sale items and bundles.</p>
</div>`,
        css: `
.gtr10{display:flex;flex-wrap:wrap;align-items:center;gap:16px;max-width:520px}
.gtr10-seal{display:grid;place-items:center;align-content:center;width:104px;height:104px;border-radius:50%;background:var(--danger);color:#fff;font:600 10px/1.1 var(--font-text);text-transform:uppercase;letter-spacing:.06em;text-align:center;box-shadow:var(--shadow-2)}
.gtr10-seal .cl-icon{color:#fff;font-size:18px}
.gtr10-seal span{font:var(--display-weight) 24px/1 var(--font-display);letter-spacing:0}
.gtr10-fine{flex-basis:100%;margin:0;font-size:9px;line-height:1.3;color:var(--line)}`
      }
    ]
  });
})();
