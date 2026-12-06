CL.element({
  id: 'value-stack',
  family: 'offer',
  name: 'Value stack',
  summary: 'The offer listed component by component, each with a precise value on the right, then a total, then the real price well below it, then the CTA and the guarantee.',
  what: 'For courses, coaching, services and info products there is no market price in the buyer\'s head. The stack gives them one: they read what is inside, add it up, and only then see the price. Done honestly, with values the buyer could check (the price each part sells for on its own), it makes a high price feel like the obvious deal instead of a leap.',
  use: [
    'Services, courses, coaching, memberships, bundles: anything sold as a set of parts without a public reference price.',
    'Long-form sales pages (Brunson Hook, Story, Offer) and Hormozi-style offer pages, right before each CTA.',
    'Bundles whose parts are also sold separately: the separate prices are the strongest, most defensible values.'
  ],
  avoid: [
    'You cannot defend the values: no part is sold separately and no comparable market price exists. Show the outcome and a guarantee instead.',
    'Sophisticated B2B buyers: use values anchored on real prices (your own standalone price list), never "worth €10,000".',
    'Commodity products with known prices: a struck reference price or a bundle saving is clearer.'
  ],
  placement: 'Right before the CTA, after the proof and the "what you get" section; repeat it before every CTA on long pages. Block **560–680 px** wide, one row per component, price **after** the total, CTA immediately under the price, guarantee **within 24 px** of the CTA.',
  rules: [
    'List **4–7 components**, each with a bold name, one line of benefit and a **precise value** right-aligned in tabular numbers (€1,188, not €1,000).',
    'Values must be **defensible**: the price that part sells for on its own, or what the buyer would pay elsewhere. Say so ("sold separately at").',
    'Then a **"Total value"** row with a **2 px rule** above it, the total struck or at medium size.',
    'Then the real price: **"Today: €997"** at **≈ 1.25×** the total size, followed **immediately** by a filled CTA.',
    'Mark bonuses with a **"Bonus"** label, their own name and value; each bonus removes a specific obstacle.',
    'The price never appears **before** the stack in the same block.',
    'Guarantee with a name, a duration in days and a condition, directly under the CTA.'
  ],
  mistakes: [
    'Six round values that are all the same ("€500" × 6).',
    'Values nobody would ever pay, adding to "€12,997" for a €47 product.',
    'The price shown above the stack, so the anchor never forms.',
    'Bonuses unrelated to the buyer\'s obstacles: they read as filler and lower perceived quality.'
  ],
  dp: 'Inflated component values that were never charged and that no market supports work as a fictitious reference price (DP-034). The EU Omnibus Directive, UK DMCC Act 2024 and FTC deceptive-pricing guides apply when a "value" is presented as a former or usual price.',
  principles: [
    { id: 'PR-069', name: 'Value stack ("the stack")', grade: 'C', note: 'Brunson, DotCom Secrets / Expert Secrets: components → value → total → today\'s price.' },
    { id: 'PR-001', name: 'Price anchoring (high anchor first)', grade: 'B', note: 'Ariely, Loewenstein & Prelec 2003: arbitrary anchors shift valuations of familiar goods.' },
    { id: 'PR-019', name: 'Round vs precise prices', grade: 'B', note: 'Precise numbers feel calculated; Thomas, Simon & Kadiyali 2010.' },
    { id: 'PR-071', name: 'Bonuses', grade: 'C' },
    { id: 'PR-065', name: 'Value Equation (Hormozi)', grade: 'C' },
    { id: 'PR-082', name: 'Guarantee as part of the offer', grade: 'C' }
  ],
  evidence: 'No controlled study tests the value stack itself (PT-012, convention). The mechanism is the precise anchor: Janiszewski & Uy 2008 found precise anchors produce **less adjustment** than round ones; Dickson & Sawyer (HBR 2003): **fewer than half** of shoppers know the price they just paid, and **over 20%** do not even guess, so the reference you print becomes theirs.',
  designRules: ['PT-012', 'PT-007', 'PT-014', 'PS-005', 'PS-006'],
  sources: [
    { label: 'HBR, Mind Your Pricing Cues', url: 'https://hbr.org/2003/09/mind-your-pricing-cues' },
    { label: 'Acquisition.com, Training: Offers (Hormozi)', url: 'https://www.acquisition.com/training/offers' }
  ],
  checklist: [
    '**Every value is defensible (sold separately or a real market price) and precise; the price comes after the total.**',
    'Filled CTA directly under the price, named guarantee within 24 px.',
    '4–7 components, bonuses labelled with their own value.'
  ],
  variants: [
    {
      id: 'value-stack-classic',
      name: 'Classic stack card',
      note: 'The Hormozi/Brunson block for a course: rows with right-aligned values, total struck, "Today" price, CTA, named guarantee.',
      tags: ['course', 'info product', 'sales page'],
      html: `
<section class="vs1 cl-feature cl-spot" aria-labelledby="vs1-h">
  <h2 id="vs1-h" class="vs1-h">Everything in the <span class="cl-mark">Bookkeeping Practice Kit</span></h2>
  <ul class="vs1-list">
    <li><span class="vs1-ic cl-icon-tile">{{icon:play-circle}}</span><div><strong>Practice Launch course</strong><span>32 lessons from first client to 20 retainers</span></div><span class="vs1-v cl-tnum">€497</span></li>
    <li><span class="vs1-ic cl-icon-tile">{{icon:file-text}}</span><div><strong>Engagement letter &amp; pricing templates</strong><span>Sold separately in our shop</span></div><span class="vs1-v cl-tnum">€149</span></li>
    <li><span class="vs1-ic cl-icon-tile">{{icon:video-camera}}</span><div><strong>12 monthly group Q&amp;A calls</strong><span>Membership price, €29 a month</span></div><span class="vs1-v cl-tnum">€348</span></li>
    <li><span class="vs1-ic cl-icon-tile">{{icon:list-checks}}</span><div><span class="vs1-b">{{icon:gift}}Bonus</span><strong>Client onboarding checklist in Notion</strong><span>Removes the "what do I send first?" stall</span></div><span class="vs1-v cl-tnum">€39</span></li>
    <li><span class="vs1-ic cl-icon-tile">{{icon:chat-circle-text}}</span><div><span class="vs1-b">{{icon:gift}}Bonus</span><strong>One 30-minute pricing review</strong><span>Our standard consult rate</span></div><span class="vs1-v cl-tnum">€90</span></li>
  </ul>
  <p class="vs1-total"><span>Total if bought separately</span><s class="cl-tnum">€1,123</s></p>
  <p class="vs1-today"><span>Today</span><strong class="cl-tnum">€597</strong></p>
  <a class="vs1-cta cl-btn" href="#">Get the Practice Kit {{icon:arrow-right:regular}}</a>
  <p class="vs1-g">{{icon:shield-check}}<span><strong>First Client Guarantee:</strong> sign a paying client within 90 days or get a full refund.</span></p>
</section>`,
      css: `
.vs1{max-width:640px;padding:28px;border:1px solid var(--hairline);border-radius:var(--radius-l);background:var(--raise);box-shadow:var(--shadow-2);color:var(--ink)}
.vs1-h{margin:0 0 18px;font:var(--display-weight) clamp(22px,3vw,28px)/1.15 var(--font-display)}
.vs1-list{margin:0;padding:0;list-style:none}
.vs1-list li{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:14px;padding:14px 0;border-top:1px solid var(--line)}
.vs1-ic{font-size:14px}
.vs1-list li div{display:grid;gap:2px}
.vs1-list strong{font-weight:600}
.vs1-list li div span:not(.vs1-b){font-size:14px;color:var(--ink-2)}
.vs1-b{justify-self:start;display:inline-flex;align-items:center;gap:4px;padding:2px 8px;margin-bottom:2px;border-radius:var(--radius-pill);background:var(--accent-soft);color:var(--ink);font:600 11px/1.5 var(--font-text);letter-spacing:.04em}
.vs1-b .cl-icon{font-size:12px;color:var(--em)}
.vs1-v{font:var(--display-weight) 18px/1 var(--font-display);white-space:nowrap}
.vs1-total{display:flex;justify-content:space-between;align-items:baseline;gap:16px;margin:0;padding:16px 0 10px;border-top:1px solid var(--hairline);font-size:16px;color:var(--ink-2)}
.vs1-total s{font:var(--display-weight) 26px/1 var(--font-display);color:var(--ink-2);text-decoration-thickness:1.5px;text-decoration-color:var(--ink-3)}
.vs1-today{display:flex;justify-content:space-between;align-items:baseline;gap:16px;margin:0 0 18px}
.vs1-today span{font:var(--display-weight) 20px/1 var(--font-display)}
.vs1-today strong{font:var(--display-weight) clamp(40px,6vw,52px)/1 var(--font-display);letter-spacing:-.03em;color:var(--em)}
.vs1-cta{display:flex;width:100%;min-height:56px;font-size:17px}
.vs1-g{display:flex;align-items:flex-start;justify-content:center;gap:8px;margin:12px 0 0;font-size:14px;color:var(--ink-2);text-align:left}
.vs1-g .cl-icon{font-size:20px}
.vs1-g strong{color:var(--ink)}
@media (max-width:420px){.vs1{padding:20px}.vs1-list li{grid-template-columns:auto 1fr}.vs1-v{grid-column:2}}`
    },
    {
      id: 'value-stack-receipt',
      name: 'Receipt',
      note: 'Monospace till-receipt for a DTC bundle: dotted leaders, perforated edges, the bundle discount as a line item, total at the bottom.',
      tags: ['DTC', 'bundle', 'e-commerce'],
      html: `
<section class="vs2" aria-labelledby="vs2-h">
  <div class="vs2-paper">
    <div class="vs2-ph cl-product">{{photo:p-coffee|Bag of house espresso blend from the Home Espresso Kit}}</div>
    <h2 id="vs2-h" class="vs2-h">THE HOME ESPRESSO KIT</h2>
    <p class="vs2-sub">ITEMS AT THEIR SHOP PRICE</p>
    <ul class="vs2-items">
      <li>{{icon:gear}}<span class="vs2-nm">Hand grinder, 38 mm burrs</span><span class="cl-tnum">€129.00</span></li>
      <li>{{icon:coffee}}<span class="vs2-nm">Bottomless portafilter 58 mm</span><span class="cl-tnum">€49.00</span></li>
      <li>{{icon:scales}}<span class="vs2-nm">Precision scale 0.1 g</span><span class="cl-tnum">€39.00</span></li>
      <li>{{icon:hammer}}<span class="vs2-nm">Tamper + distribution tool</span><span class="cl-tnum">€34.00</span></li>
      <li>{{icon:coffee-bean}}<span class="vs2-nm">1 kg house espresso blend</span><span class="cl-tnum">€28.00</span></li>
    </ul>
    <p class="vs2-line"><span>SUBTOTAL</span><span class="cl-tnum">€279.00</span></p>
    <p class="vs2-line vs2-disc"><span>{{icon:tag}}KIT DISCOUNT</span><span class="cl-tnum">−€60.00</span></p>
    <p class="vs2-line vs2-tot"><span>YOU PAY</span><span class="cl-tnum">€219.00</span></p>
    <p class="vs2-free">{{icon:truck}}SHIPPING: FREE · {{icon:arrow-counter-clockwise}}RETURNS: 60 DAYS</p>
  </div>
  <a class="vs2-cta cl-btn" href="#">{{icon:shopping-bag}}Add the kit to cart · €219</a>
</section>`,
      css: `
.vs2{max-width:420px;color:var(--ink)}
.vs2-paper{position:relative;padding:28px 24px 30px;background:var(--raise);box-shadow:var(--shadow-1);font:500 14px/1.5 var(--font-mono);
  -webkit-mask:radial-gradient(circle 6px at 50% 0,transparent 98%,black) 0 0/16px 51% repeat-x,radial-gradient(circle 6px at 50% 100%,transparent 98%,black) 0 100%/16px 51% repeat-x;
  mask:radial-gradient(circle 6px at 50% 0,transparent 98%,black) 0 0/16px 51% repeat-x,radial-gradient(circle 6px at 50% 100%,transparent 98%,black) 0 100%/16px 51% repeat-x}
.vs2-ph{width:88px;margin:0 auto 14px;border-radius:50%}
.vs2-h{margin:0;font:600 17px/1.3 var(--font-mono);letter-spacing:.06em;text-align:center}
.vs2-sub{margin:2px 0 16px;font-size:11px;letter-spacing:.1em;color:var(--ink-2);text-align:center}
.vs2-items{margin:0;padding:12px 0;list-style:none;border-top:1px dashed var(--ink-3);border-bottom:1px dashed var(--ink-3)}
.vs2-items li{display:flex;align-items:center;gap:8px;padding:3px 0}
.vs2-items li > .cl-icon{font-size:16px}
.vs2-nm{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.vs2-nm::after{content:" ........................................................";color:var(--ink-3)}
.vs2-line{display:flex;justify-content:space-between;margin:8px 0 0}
.vs2-line span{display:inline-flex;align-items:center;gap:6px}
.vs2-disc{color:var(--positive-ink)}
.vs2-disc .cl-icon{font-size:15px;color:var(--positive)}
.vs2-tot{margin-top:12px;padding-top:10px;border-top:1px solid var(--hairline);font:var(--display-weight) 24px/1.2 var(--font-display)}
.vs2-free{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 6px;margin:14px 0 0;font-size:11px;letter-spacing:.08em;text-align:center;color:var(--ink-2)}
.vs2-free .cl-icon{font-size:14px}
.vs2-cta{display:flex;width:100%;margin-top:16px}`
    },
    {
      id: 'value-stack-checklist',
      name: 'Checklist with values',
      note: 'Coaching programme as a ticked checklist: lighter than a table, values in a pill at the end of each line, total and price in a footer strip.',
      tags: ['coaching', 'services'],
      html: `
<section class="vs3" aria-labelledby="vs3-h">
  <h2 id="vs3-h" class="vs3-h">What you get in the <span class="cl-mark">12-week Strength Reset</span></h2>
  <ul class="vs3-l">
    <li>{{icon:user-focus}}<span>Initial movement assessment, 60 min, in person</span><b class="cl-tnum">€85</b></li>
    <li>{{icon:barbell}}<span>24 coached sessions, twice a week</span><b class="cl-tnum">€1,320</b></li>
    <li>{{icon:device-mobile}}<span>Home programme in the app, updated weekly</span><b class="cl-tnum">€108</b></li>
    <li>{{icon:bowl-food}}<span>Nutrition check-ins every 3 weeks</span><b class="cl-tnum">€160</b></li>
    <li>{{icon:chart-line-up}}<span>Re-test and plan for the next 3 months</span><b class="cl-tnum">€85</b></li>
  </ul>
  <p class="vs3-note">Values are our standard per-session and per-service prices.</p>
  <div class="vs3-foot cl-feature cl-spot">
    <p class="vs3-t"><span>Booked separately</span><s class="cl-tnum">€1,758</s></p>
    <p class="vs3-p"><span>Programme price</span><strong class="cl-tnum">€1,290</strong></p>
    <a class="vs3-cta cl-btn" href="#">Book the assessment {{icon:arrow-right:regular}}</a>
  </div>
  <p class="vs3-g">{{icon:shield-check}}<span>Stop after week 2 and we refund everything except the sessions you attended.</span></p>
</section>`,
      css: `
.vs3{max-width:620px;color:var(--ink)}
.vs3-h{margin:0 0 16px;font:var(--display-weight) clamp(22px,3vw,28px)/1.15 var(--font-display)}
.vs3-l{margin:0;padding:0;list-style:none;display:grid;gap:0}
.vs3-l li{display:grid;grid-template-columns:24px 1fr auto;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--line);font-size:15px}
.vs3-l li > .cl-icon{font-size:20px}
.vs3-l b{padding:3px 10px;border-radius:var(--radius-pill);background:var(--surface-2);font-size:13px;font-weight:600;white-space:nowrap}
.vs3-note{margin:12px 0 0;font-size:13px;color:var(--ink-2)}
.vs3-foot{display:grid;grid-template-columns:auto auto 1fr;align-items:center;gap:12px 28px;margin-top:20px;padding:18px 20px;border:1px solid var(--hairline);border-radius:var(--radius-m);background:var(--raise);box-shadow:var(--shadow-1)}
.vs3-t,.vs3-p{display:grid;gap:4px;margin:0}
.vs3-t span,.vs3-p span{font-size:12px;color:var(--ink-2)}
.vs3-t s{font:var(--display-weight) 24px/1 var(--font-display);color:var(--ink-2);text-decoration-thickness:1.5px;text-decoration-color:var(--ink-3)}
.vs3-p strong{font:var(--display-weight) 36px/1 var(--font-display);letter-spacing:-.03em;color:var(--em)}
.vs3-cta{justify-self:end;padding:0 22px}
.vs3-g{display:flex;align-items:center;gap:8px;margin:12px 0 0;font-size:13px;color:var(--ink-2)}
.vs3-g .cl-icon{font-size:18px}
@media (max-width:520px){.vs3-foot{grid-template-columns:1fr 1fr}.vs3-cta{grid-column:1/-1;justify-self:stretch}}`
    },
    {
      id: 'value-stack-bonus-cards',
      name: 'Numbered bonus cards',
      note: 'Core offer on top, then bonus cards with a proper name, the obstacle each removes and its value, as in a Grand Slam Offer page.',
      tags: ['info product', 'Hormozi', 'launch'],
      html: `
<section class="vs4" aria-labelledby="vs4-h">
  <div class="vs4-core cl-feature">
    <span class="vs4-cic cl-icon-tile is-solid">{{icon:camera}}</span>
    <div><p class="vs4-k">The core programme</p>
    <h2 id="vs4-h">Wedding Photographer Pricing Lab</h2>
    <p class="vs4-cv">6 modules, lifetime access · sold alone at <b class="cl-tnum">€390</b></p></div>
  </div>
  <ol class="vs4-grid">
    <li class="cl-spot"><div class="vs4-top"><span class="vs4-ic cl-icon-tile">{{icon:chat-circle-text}}</span><span class="vs4-n">{{icon:gift}}Bonus 1</span></div><h3>The Inquiry Reply Library</h3><p>For "I never know what to answer when they ask the price": 18 email replies.</p><b class="cl-tnum">Value €79</b></li>
    <li class="cl-spot"><div class="vs4-top"><span class="vs4-ic cl-icon-tile">{{icon:images-square}}</span><span class="vs4-n">{{icon:gift}}Bonus 2</span></div><h3>Album Upsell Price Sheet</h3><p>For "I give albums away": the editable sheet we sell in the shop.</p><b class="cl-tnum">Value €49</b></li>
    <li class="cl-spot"><div class="vs4-top"><span class="vs4-ic cl-icon-tile">{{icon:eye}}</span><span class="vs4-n">{{icon:gift}}Bonus 3</span></div><h3>Live Portfolio Teardown</h3><p>For "my site doesn't book": one group review seat, normally a paid workshop.</p><b class="cl-tnum">Value €120</b></li>
  </ol>
  <div class="vs4-end">
    <p class="vs4-tot">Total value <s class="cl-tnum">€638</s></p>
    <p class="vs4-now">Your price <strong class="cl-tnum">€297</strong></p>
    <a class="vs4-cta cl-btn" href="#">Join the Pricing Lab {{icon:arrow-right:regular}}</a>
    <p class="vs4-g">{{icon:shield-check}}60-day refund, even if you've finished every module.</p>
  </div>
</section>`,
      css: `
.vs4{max-width:900px;color:var(--ink)}
.vs4-core{display:flex;align-items:center;gap:18px;padding:22px 24px;border:1px solid var(--hairline);border-radius:var(--radius-m);background:var(--raise);box-shadow:var(--shadow-2)}
.vs4-cic{font-size:18px}
.vs4-k{margin:0;font:500 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.vs4-core h2{margin:8px 0 6px;font:var(--display-weight) clamp(22px,3vw,30px)/1.1 var(--font-display)}
.vs4-cv{margin:0;font-size:15px;color:var(--ink-2)}
.vs4-cv b{color:var(--ink)}
.vs4-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin:14px 0 0;padding:0;list-style:none}
.vs4-grid li{display:flex;flex-direction:column;gap:6px;padding:18px;border:1px dashed var(--hairline);border-radius:var(--radius-m);background:var(--surface)}
.vs4-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px}
.vs4-ic{font-size:14px}
.vs4-n{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:var(--radius-pill);background:var(--accent-soft);color:var(--ink);font:600 11px/1.4 var(--font-text);letter-spacing:.04em}
.vs4-n .cl-icon{font-size:12px;color:var(--em)}
.vs4-grid h3{margin:4px 0 0;font:var(--display-weight) 17px/1.25 var(--font-display)}
.vs4-grid p{margin:0;flex:1;font-size:14px;color:var(--ink-2)}
.vs4-grid b{font:var(--display-weight) 16px/1.2 var(--font-display);padding-top:8px;border-top:1px solid var(--line)}
.vs4-end{display:grid;grid-template-columns:auto auto 1fr;align-items:center;gap:8px 28px;margin-top:20px}
.vs4-tot,.vs4-now{margin:0;display:grid;gap:4px;font-size:13px;color:var(--ink-2)}
.vs4-tot s{font:var(--display-weight) 26px/1.1 var(--font-display);color:var(--ink-2);text-decoration-thickness:1.5px;text-decoration-color:var(--ink-3)}
.vs4-now strong{font:var(--display-weight) 40px/1.05 var(--font-display);color:var(--em);letter-spacing:-.03em}
.vs4-cta{justify-self:end;min-height:56px;padding:0 28px}
.vs4-g{grid-column:1/-1;display:flex;align-items:center;justify-content:flex-end;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.vs4-g .cl-icon{font-size:17px}
@media (max-width:600px){.vs4-end{grid-template-columns:1fr 1fr}.vs4-cta{grid-column:1/-1;justify-self:stretch}.vs4-g{justify-content:center}}`
    },
    {
      id: 'value-stack-direct-response',
      name: 'Direct-response box',
      note: 'ClickFunnels-style offer box: dashed border, yellow highlighter, crossed total, a big launch price with its real end date.',
      tags: ['direct response', 'funnel', 'loud'],
      html: `
<section class="vs5 cl-feature" aria-labelledby="vs5-h">
  <h2 id="vs5-h" class="vs5-h">Here's everything you get when you join <span class="cl-mark">Etsy Shop Accelerator</span> today:</h2>
  <table class="vs5-t">
    <tbody>
      <tr><th scope="row">{{icon:play-circle}}The 21-Day Listing Sprint (video course)</th><td class="cl-tnum">€197</td></tr>
      <tr><th scope="row">{{icon:magnifying-glass}}SEO Title Formula Sheets (PDF, 40 niches)</th><td class="cl-tnum">€37</td></tr>
      <tr><th scope="row">{{icon:camera}}Photo Shot List &amp; Lightroom Presets</th><td class="cl-tnum">€29</td></tr>
      <tr><th scope="row">{{icon:users-three}}Private community, 12 months</th><td class="cl-tnum">€108</td></tr>
    </tbody>
    <tfoot><tr><th scope="row">Total value</th><td><s class="cl-tnum">€371</s></td></tr></tfoot>
  </table>
  <p class="vs5-now">{{icon:calendar-check}}Launch price until 30 November: <strong class="cl-tnum">€97</strong></p>
  <a class="vs5-cta cl-btn" href="#"><span>Yes! I want the Accelerator {{icon:arrow-right:regular}}</span><small>{{icon:lightning}}Instant access · one payment, no subscription</small></a>
  <p class="vs5-g">{{icon:shield-check}}30-day "list 10 products or it's free" guarantee</p>
</section>`,
      css: `
.vs5{max-width:640px;padding:28px 26px;border:1.5px dashed var(--hairline);border-radius:var(--radius-m);background:var(--raise);box-shadow:var(--shadow-2);color:var(--ink)}
.vs5-h{margin:0 0 18px;font:var(--display-weight) clamp(20px,3vw,26px)/1.25 var(--font-display);text-align:center}
.vs5-t{width:100%;border-collapse:collapse;font-size:15px}
.vs5-t th{padding:11px 0;text-align:left;font-weight:500;border-bottom:1px solid var(--line)}
.vs5-t tbody th .cl-icon{margin-right:10px;font-size:19px}
.vs5-t td{padding:11px 0 11px 12px;text-align:right;font:var(--display-weight) 17px/1 var(--font-display);border-bottom:1px solid var(--line);white-space:nowrap}
.vs5-t tfoot th,.vs5-t tfoot td{padding-top:14px;border-top:1px solid var(--hairline);border-bottom:0;font-size:18px}
.vs5-t tfoot s{font:var(--display-weight) 26px/1 var(--font-display);color:var(--ink-2);text-decoration-color:var(--danger);text-decoration-thickness:2px}
.vs5-now{margin:18px 0;text-align:center;font:var(--display-weight) 18px/1.3 var(--font-display)}
.vs5-now > .cl-icon{margin-right:6px}
.vs5-now strong{display:block;margin-top:6px;font:var(--display-weight) clamp(52px,8vw,68px)/1 var(--font-display);letter-spacing:-.035em;color:var(--em)}
.vs5-cta{display:flex;flex-direction:column;gap:4px;width:100%;min-height:64px;padding:14px 18px;text-align:center}
.vs5-cta span{display:inline-flex;align-items:center;gap:8px;font:var(--display-weight) 21px/1.2 var(--font-display)}
.vs5-cta small{display:inline-flex;align-items:center;gap:4px;font:400 13px/1.3 var(--font-text);opacity:.92}
.vs5-cta .cl-icon{color:inherit}
.vs5-cta:hover span .cl-icon{transform:translateX(3px)}
.vs5-g{display:flex;align-items:center;justify-content:center;gap:6px;margin:12px 0 0;font-size:14px;font-weight:600;text-align:center}
.vs5-g .cl-icon{font-size:19px}`
    },
    {
      id: 'value-stack-mobile-accordion',
      name: 'Mobile compact stack',
      note: 'For a 390 px sales page: the total and price stay visible, the component list opens in a disclosure so the CTA stays in the first screen of the block.',
      tags: ['mobile', 'course'],
      html: `
<section class="vs6" aria-labelledby="vs6-h">
  <h2 id="vs6-h" class="vs6-h">Spanish for Remote Workers</h2>
  <details class="vs6-d">
    <summary><span>{{icon:package}}6 parts included</span><span class="vs6-sv">Worth <s class="cl-tnum">€486</s></span>{{icon:caret-down}}</summary>
    <ul>
      <li>{{icon:play-circle}}<span>Video course, 64 lessons</span><b class="cl-tnum">€149</b></li>
      <li>{{icon:video-camera}}<span>8 live conversation classes</span><b class="cl-tnum">€192</b></li>
      <li>{{icon:cards}}<span>Anki deck, 2,000 cards</span><b class="cl-tnum">€19</b></li>
      <li>{{icon:file-text}}<span>Workplace phrasebook PDF</span><b class="cl-tnum">€15</b></li>
      <li>{{icon:microphone}}<span>Pronunciation feedback ×3</span><b class="cl-tnum">€75</b></li>
      <li>{{icon:certificate}}<span>Certificate of completion</span><b class="cl-tnum">€36</b></li>
    </ul>
  </details>
  <p class="vs6-p"><strong class="cl-tnum">€249</strong><span>one payment</span></p>
  <a class="vs6-cta cl-btn" href="#">Start learning today {{icon:arrow-right:regular}}</a>
  <p class="vs6-g">{{icon:shield-check}}Refund within 21 days if you've done fewer than 10 lessons.</p>
</section>`,
      css: `
.vs6{max-width:390px;padding:20px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--raise);box-shadow:var(--shadow-1);color:var(--ink)}
.vs6-h{margin:0 0 12px;font:var(--display-weight) 22px/1.2 var(--font-display)}
.vs6-d{border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.vs6-d summary{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:48px;padding:0 14px;cursor:pointer;font-weight:600;list-style:none}
.vs6-d summary::-webkit-details-marker{display:none}
.vs6-d summary > span:first-child{display:inline-flex;align-items:center;gap:8px}
.vs6-d summary .cl-icon{font-size:18px}
.vs6-d summary > .cl-icon{font-size:16px;transition:transform .25s var(--ease-out)}
.vs6-d[open] summary > .cl-icon{transform:rotate(180deg)}
.vs6-d summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.vs6-sv{margin-left:auto;font-size:14px;font-weight:400;color:var(--ink-2)}
.vs6-sv s{font:var(--display-weight) 17px/1 var(--font-display);color:var(--ink-2);text-decoration-color:var(--ink-3);text-decoration-thickness:1.5px}
.vs6-d ul{margin:0;padding:4px 14px 10px;list-style:none;border-top:1px solid var(--line)}
.vs6-d li{display:flex;align-items:center;gap:10px;padding:7px 0;font-size:14px}
.vs6-d li > .cl-icon{font-size:17px}
.vs6-d li span{flex:1}
.vs6-d li b{font-weight:600}
.vs6-p{display:flex;align-items:baseline;gap:8px;margin:16px 0 12px}
.vs6-p strong{font:var(--display-weight) 44px/1 var(--font-display);letter-spacing:-.03em;color:var(--em)}
.vs6-p span{font-size:14px;color:var(--ink-2)}
.vs6-cta{display:flex;width:100%}
.vs6-g{display:flex;align-items:flex-start;justify-content:center;gap:6px;margin:10px 0 0;font-size:13px;color:var(--ink-2);text-align:left}
.vs6-g .cl-icon{font-size:17px}`
    },
    {
      id: 'value-stack-side-cta',
      name: 'Stack beside the CTA',
      note: 'Desktop layout for a B2B service: the stack on the left, a sticky price-and-CTA panel on the right, values tied to the agency\'s public price list.',
      tags: ['B2B', 'agency', 'services'],
      html: `
<section class="vs7" aria-labelledby="vs7-h">
  <div class="vs7-main">
    <h2 id="vs7-h" class="vs7-h">Conversion Sprint for <span class="cl-mark">SaaS sign-up flows</span></h2>
    <p class="vs7-lead">Each part is on our public price list; the sprint bundles them for 4 weeks.</p>
    <dl class="vs7-dl">
      <div>{{icon:chart-bar}}<dt>Funnel analytics audit<span>GA4 + product events, written report</span></dt><dd class="cl-tnum">€2,400</dd></div>
      <div>{{icon:users-three}}<dt>12 user-test sessions<span>Recruited from your trial users</span></dt><dd class="cl-tnum">€1,800</dd></div>
      <div>{{icon:layout}}<dt>Redesign of 3 key screens<span>Figma, dev-ready specs</span></dt><dd class="cl-tnum">€3,600</dd></div>
      <div>{{icon:flask}}<dt>2 A/B tests set up and read<span>Sample size plan included</span></dt><dd class="cl-tnum">€1,500</dd></div>
    </dl>
  </div>
  <aside class="vs7-side cl-feature cl-spot" aria-label="Sprint price">
    <p class="vs7-t">Separately <s class="cl-tnum">€9,300</s></p>
    <p class="vs7-p cl-tnum">€7,400</p>
    <p class="vs7-s">{{icon:calendar-check}}Fixed price · 4 weeks · invoiced 50/50</p>
    <a class="vs7-cta cl-btn" href="#">{{icon:phone-call}}Book a scoping call</a>
    <p class="vs7-g">{{icon:shield-check}}<span>If the audit finds no fix worth testing, we stop there and you pay only the audit.</span></p>
  </aside>
</section>`,
      css: `
.vs7{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(260px,1fr);gap:28px;max-width:1000px;align-items:start;color:var(--ink)}
.vs7-h{margin:0;font:var(--display-weight) clamp(22px,3vw,30px)/1.12 var(--font-display)}
.vs7-lead{margin:8px 0 16px;color:var(--ink-2);font-size:15px}
.vs7-dl{margin:0}
.vs7-dl div{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:start;gap:14px;padding:14px 0;border-top:1px solid var(--line)}
.vs7-dl div > .cl-icon{font-size:22px;margin-top:1px}
.vs7-dl dt{display:grid;gap:2px;font-weight:600}
.vs7-dl dt span{font-weight:400;font-size:14px;color:var(--ink-2)}
.vs7-dl dd{margin:0;font:var(--display-weight) 18px/1.2 var(--font-display);white-space:nowrap}
.vs7-side{position:sticky;top:16px;padding:24px;border:1px solid var(--hairline);border-radius:var(--radius-l);background:var(--raise);box-shadow:var(--shadow-2)}
.vs7-t{display:flex;align-items:baseline;gap:8px;margin:0;font-size:14px;color:var(--ink-2)}
.vs7-t s{font:var(--display-weight) 22px/1 var(--font-display);color:var(--ink-2);text-decoration-thickness:1.5px;text-decoration-color:var(--ink-3)}
.vs7-p{margin:8px 0 6px;font:var(--display-weight) 52px/1 var(--font-display);letter-spacing:-.035em;color:var(--em)}
.vs7-s{display:flex;align-items:center;gap:6px;margin:0 0 16px;font-size:13px;color:var(--ink-2)}
.vs7-s .cl-icon{font-size:16px}
.vs7-cta{display:flex;width:100%}
.vs7-g{display:flex;align-items:flex-start;gap:8px;margin:12px 0 0;font-size:13px;line-height:1.45;color:var(--ink-2)}
.vs7-g .cl-icon{font-size:18px}
@media (max-width:760px){.vs7{grid-template-columns:1fr}.vs7-side{position:static}}`
    },
    {
      id: 'value-stack-editorial',
      name: 'Editorial menu',
      note: 'A retreat sold like a printed menu: serif, centred, values set small after each item, a hairline before the total. For hospitality and premium experiences.',
      tags: ['hospitality', 'editorial', 'premium'],
      html: `
<section class="vs8" aria-labelledby="vs8-h">
  <div class="vs8-ph cl-frame"><div class="cl-photo">{{photo:s-hotel|Garden suite at the Langhe country hotel where the Harvest Weekend is held}}</div></div>
  <p class="vs8-k">Three nights in the Langhe</p>
  <h2 id="vs8-h" class="vs8-h">The Harvest Weekend</h2>
  <ul class="vs8-l">
    <li>{{icon:bed}}Three nights, garden suite <span class="cl-tnum">€840</span></li>
    <li>{{icon:dog}}Truffle walk with Beppe and his dog <span class="cl-tnum">€180</span></li>
    <li>{{icon:wine}}Barolo cellar tasting for two <span class="cl-tnum">€120</span></li>
    <li>{{icon:fork-knife}}Tasting dinner, Saturday <span class="cl-tnum">€190</span></li>
    <li>{{icon:clock}}Late check-out to 4 pm <span class="cl-tnum">€60</span></li>
  </ul>
  <span class="vs8-rule cl-rule"><i></i></span>
  <p class="vs8-t">Booked separately <s class="cl-tnum">€1,390</s></p>
  <p class="vs8-p cl-tnum">€1,150 <span>for two</span></p>
  <a class="vs8-cta cl-btn" href="#">Reserve the Harvest Weekend {{icon:arrow-right:regular}}</a>
  <p class="vs8-g">{{icon:calendar-check}}Free cancellation until 14 days before arrival.</p>
</section>`,
      css: `
.vs8{max-width:560px;margin:0 auto;padding:32px 28px;border-top:1px solid var(--hairline);border-bottom:1px solid var(--hairline);text-align:center;color:var(--ink)}
.vs8-ph{margin:0 auto 22px;max-width:420px}
.vs8-ph .cl-photo{aspect-ratio:3/2}
.vs8-k{margin:0;font:italic 400 16px/1.3 var(--font-display);color:var(--ink-2)}
.vs8-h{margin:4px 0 22px;font:var(--display-weight) clamp(30px,5vw,44px)/1.05 var(--font-display);letter-spacing:var(--display-tracking)}
.vs8-l{margin:0;padding:0;list-style:none;display:grid;gap:12px;font:400 18px/1.35 var(--font-display)}
.vs8-l li > .cl-icon{margin-right:10px;font-size:20px}
.vs8-l span{display:inline-block;margin-left:10px;font:500 13px/1 var(--font-mono);letter-spacing:.04em;color:var(--ink-2)}
.vs8-rule{max-width:240px;margin:24px auto 0}
.vs8-t{display:flex;align-items:baseline;justify-content:center;gap:8px;margin:14px auto 0;font-size:14px;color:var(--ink-2)}
.vs8-t s{font:var(--display-weight) 22px/1 var(--font-display);color:var(--ink-2);text-decoration-thickness:1.5px;text-decoration-color:var(--ink-3)}
.vs8-p{margin:8px 0 18px;font:var(--display-weight) 52px/1 var(--font-display);letter-spacing:-.02em}
.vs8-p span{font:400 15px/1 var(--font-text);letter-spacing:0;color:var(--ink-2)}
.vs8-cta{padding:0 28px}
.vs8-g{display:flex;align-items:center;justify-content:center;gap:8px;margin:12px 0 0;font:italic 400 15px/1.4 var(--font-display);color:var(--ink-2)}
.vs8-g .cl-icon{font-size:18px}`
    },
    {
      id: 'value-stack-build-up',
      name: 'Running total, animated',
      note: 'Webinar or VSL close: rows reveal one by one and the running total counts up, then the price lands. Static in reduced motion; a replay button restarts it.',
      tags: ['webinar', 'VSL', 'motion'],
      html: `
<section class="vs9 cl-glow cl-spot" aria-labelledby="vs9-h">
  <h2 id="vs9-h" class="vs9-h">Add it up</h2>
  <ol class="vs9-l">
    <li data-v="390">{{icon:microphone}}<span>Podcast Launch System (course)</span><b class="cl-tnum">€390</b></li>
    <li data-v="120">{{icon:files}}<span>Episode template pack, 30 formats</span><b class="cl-tnum">€120</b></li>
    <li data-v="240">{{icon:waveform}}<span>Two edits by our audio team</span><b class="cl-tnum">€240</b></li>
    <li data-v="96">{{icon:address-book}}<span>Guest outreach scripts + CRM board</span><b class="cl-tnum">€96</b></li>
  </ol>
  <p class="vs9-run"><span>Running total</span><s class="vs9-sum cl-tnum">€846</s></p>
  <p class="vs9-p">Your price <strong class="cl-tnum">€347</strong></p>
  <div class="vs9-act"><a class="vs9-cta cl-btn" href="#">Enrol in Podcast Launch {{icon:arrow-right:regular}}</a><button class="vs9-re cl-btn is-ghost" type="button">{{icon:arrow-counter-clockwise}}Replay</button></div>
  <p class="vs9-g">{{icon:shield-check}}45-day refund. Keep the templates either way.</p>
</section>`,
      css: `
.vs9{max-width:560px;padding:26px;border:1px solid var(--hairline);border-radius:var(--radius-l);background-color:var(--raise);box-shadow:var(--shadow-2);color:var(--ink)}
.vs9-h{margin:0 0 14px;font:var(--display-weight) 28px/1.1 var(--font-display)}
.vs9-l{margin:0;padding:0;list-style:none;counter-reset:vs9}
.vs9-l li{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--line);transition:opacity .4s var(--ease-out),transform .4s var(--ease-out)}
.vs9-l li > .cl-icon{font-size:20px}
.vs9-l li span{flex:1}
.vs9-l li b{font:var(--display-weight) 18px/1 var(--font-display);white-space:nowrap}
.vs9.is-armed .vs9-l li{opacity:0;transform:translateY(8px)}
.vs9.is-armed .vs9-l li.is-in{opacity:1;transform:none}
.vs9-run{display:flex;justify-content:space-between;align-items:baseline;margin:0;padding:14px 0;border-top:1px solid var(--hairline);font-size:16px;color:var(--ink-2)}
.vs9-sum{font:var(--display-weight) 28px/1 var(--font-display);color:var(--ink-2);text-decoration-thickness:1.5px;text-decoration-color:var(--ink-3)}
.vs9-p{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 18px;font:var(--display-weight) 18px/1 var(--font-display);transition:opacity .4s var(--ease-out)}
.vs9-p strong{font:var(--display-weight) 48px/1 var(--font-display);letter-spacing:-.03em;color:var(--em)}
.vs9.is-armed .vs9-p{opacity:0}
.vs9.is-armed.is-done .vs9-p{opacity:1}
.vs9-act{display:flex;flex-wrap:wrap;gap:10px}
.vs9-cta{flex:1 1 220px}
.vs9-re{padding:0 18px;font-size:15px}
.vs9-g{display:flex;align-items:center;gap:6px;margin:12px 0 0;font-size:13px;color:var(--ink-2)}
.vs9-g .cl-icon{font-size:17px}`,
      js: `
var root = document.querySelector('.vs9');
var rows = Array.prototype.slice.call(root.querySelectorAll('.vs9-l li'));
var sum = root.querySelector('.vs9-sum');
var fmt = function (n) { return '€' + n.toLocaleString('en-US'); };
var timers = [];
function run() {
  timers.forEach(clearTimeout); timers = [];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.remove('is-armed'); return; }
  root.classList.add('is-armed'); root.classList.remove('is-done');
  rows.forEach(function (r) { r.classList.remove('is-in'); });
  var total = 0; sum.textContent = fmt(0);
  rows.forEach(function (r, i) {
    timers.push(setTimeout(function () { r.classList.add('is-in'); total += +r.getAttribute('data-v'); sum.textContent = fmt(total); }, 400 + i * 600));
  });
  timers.push(setTimeout(function () { root.classList.add('is-done'); }, 400 + rows.length * 600 + 300));
}
root.querySelector('.vs9-re').addEventListener('click', run);
run();`
    },
    {
      id: 'value-stack-inflated',
      name: 'Inflated "value"',
      note: 'What not to ship: round, identical values nobody pays, adding to "€12,997" for a €47 product. It reads as fake and is a fictitious reference price.',
      tags: ['anti-pattern'],
      dp: 'Fictitious values (DP-034, PT-012 common mistakes): round identical amounts that no market supports and that were never charged. Presented as a former or usual price they fall under the EU Omnibus Directive, UK DMCC Act 2024 and FTC deceptive-pricing rules; to sophisticated buyers they also destroy credibility.',
      html: `
<section class="vs10" aria-labelledby="vs10-h">
  <h2 id="vs10-h" class="vs10-h">INSANE VALUE STACK</h2>
  <ul class="vs10-l">
    <li>Mindset Mastery Vault <b>$2,997 value</b></li>
    <li>Secret Traffic Blueprint <b>$2,997 value</b></li>
    <li>VIP Inner Circle <b>$2,997 value</b></li>
    <li>Million-Dollar Swipe File <b>$2,997 value</b></li>
    <li>Surprise Bonus <b>$1,009 value</b></li>
  </ul>
  <p class="vs10-t">TOTAL VALUE: $12,997</p>
  <p class="vs10-p">Yours for just $47!!!</p>
</section>`,
      css: `
.vs10{max-width:480px;padding:22px;border:4px solid var(--danger);background:var(--warn-soft);color:var(--ink);text-align:center}
.vs10-h{margin:0 0 12px;font:var(--display-weight) 28px/1 var(--font-display);color:var(--danger-ink)}
.vs10-l{margin:0;padding:0;list-style:none;display:grid;gap:6px;font-weight:700}
.vs10-l b{color:var(--danger-ink)}
.vs10-t{margin:14px 0 4px;font:var(--display-weight) 22px/1.2 var(--font-display)}
.vs10-p{margin:0;font:var(--display-weight) 32px/1.1 var(--font-display);color:var(--danger-ink)}`
    }
  ]
});
