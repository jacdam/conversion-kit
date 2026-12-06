CL.element({
  id: 'pricing-tiers',
  family: 'offer',
  name: 'Pricing tiers',
  summary: 'Three (or four) plans side by side with the plan you want to sell in the centre, highlighted, one CTA per plan and the guarantee right under the table.',
  what: 'A pricing table does the choosing work for the visitor: the premium plan sets the anchor, the middle plan reads as the sensible compromise, the entry plan keeps the door open. Laid out well, the decision takes one glance across aligned numbers instead of a read through 40 feature rows.',
  use: [
    'SaaS, memberships, subscriptions and **productized services** with 2–4 real packages.',
    'When you want to raise the average order: add a credible premium above the plan you sell today.',
    'Session packs and quantity bundles (1 / 6 / 12) where the middle pack is cheaper per unit.'
  ],
  avoid: [
    'Only one real package: show a single offer with a value stack, plus "Talk to us" for custom work.',
    'Plans that differ on one line only: merge them, 5–6 near-identical plans add effort and delay the choice.',
    'Experiential products chosen "by eye" (photos of rooms, styles): the decoy effect disappears there.'
  ],
  placement: 'Its own section, usually the second or third screen of a pricing page and right after the proof on a sales page. Desktop: **3 equal columns of 280–360 px, gap 16–24 px**. Mobile: stacked cards with the **target first**, its price and CTA above **Y 600 at 390×844**.',
  rules: [
    'Show **3 plans** (4 if the last is Enterprise "Talk to us"). The plan you sell sits **in the centre**, with a credible premium on one side.',
    'Highlight **one plan only**, always the target, with **two signals at most**: badge, 2 px anchor border or filled background, `translateY(-12px)` lift, filled CTA. Never `scale(1.05)`.',
    'For a higher average ticket order plans **from the most expensive to the cheapest** (premium · target · base) on desktop; on mobile put the target first.',
    'Name plans by profile in **≤ 2 words** ("Freelance", "Studio", "Agency"), not by metal. **4–6 differentiators** per card, the rest in a comparison table under a "Compare all features" link.',
    'A decoy must be **dominated on every numeric attribute** by the target and sit next to it with the same rows in tabular numbers. No different photo per plan.',
    'One CTA per card, **48–52 px** high, full card width, at the same vertical position in every card (subgrid). Verb + plan: "Start with Studio". Target filled, the others outline.',
    'Guarantee **within 24 px of the target CTA** or in one centred line under the table, with duration and condition in numbers.',
    'Enterprise is the last column or a full-width band under the cards with "From €X" or "Custom", 3–4 concrete reasons and an outline "Talk to us".',
    'Mobile: stacked cards, never a carousel; each card compressed to name + price + CTA + 3 differentiators; check at 320 px that the longest price does not wrap.'
  ],
  mistakes: [
    'The badge on the premium plan or on two plans at once.',
    'Target placed left as the cheapest plan, or highlighted in a colour that appears nowhere else on the page.',
    'A premium plan with no CTA, only there to anchor: it gets ignored.',
    'CTAs at different heights because descriptions have different lengths.',
    'Desktop table shrunk into a horizontal scroller on mobile.'
  ],
  principles: [
    { id: 'PR-007', name: 'Compromise effect and extremeness aversion', grade: 'B', note: 'Simonson 1989: people lean to the middle of a set; a premium on top moves your plan to the middle.' },
    { id: 'PR-009', name: 'Center-stage effect', grade: 'B', note: 'Valenzuela & Raghubir 2009: central options are chosen more because they are believed to be popular.' },
    { id: 'PR-012', name: 'Price order: most expensive first', grade: 'B', note: 'Suk, Lee & Lichtenstein 2012: descending order leads to pricier choices.' },
    { id: 'PR-005', name: 'Decoy / asymmetric dominance', grade: 'D', note: 'Replication contested: works only with numeric, comparable attributes.' },
    { id: 'PR-085', name: 'Number of plans and choice overload', grade: 'B', note: '2–4 plans that differ on one main dimension.' },
    { id: 'PR-010', name: 'Recommended / "most chosen" plan', grade: 'D' }
  ],
  evidence: 'Economist demo (Ariely, n = 100 per condition, hypothetical): with a dominated "print" decoy at $125 the combo is chosen by **84%**, without it by **32%**. Suk, Lee & Lichtenstein 2012 (JMR): **descending** price order leads to more expensive choices. Frederick, Lee & Baskin 2014: the decoy vanishes as soon as **one attribute is perceptual** (a photo).',
  designRules: ['PT-001', 'PT-002', 'PT-003', 'PT-004', 'PT-011', 'PT-013', 'PT-014', 'PT-016', 'PT-018'],
  sources: [
    { label: 'Paddle, Best SaaS pricing pages', url: 'https://www.paddle.com/blog/best-saas-pricing-pages' },
    { label: 'Ariely, TED transcript (Economist decoy)', url: 'https://www.ted.com/talks/dan_ariely_are_we_in_control_of_our_own_decisions/transcript' },
    { label: 'PricingPages.design gallery', url: 'https://www.pricingpages.design/' }
  ],
  checklist: [
    '**One highlighted plan, in the centre, with at most two highlight signals; CTAs aligned across cards.**',
    'Guarantee within 24 px of the target CTA or in one line under the table.',
    'Mobile: stacked cards, target first, price and CTA above Y 600 at 390×844.'
  ],
  variants: [
    {
      id: 'pricing-tiers-saas-three',
      name: 'SaaS three cards, descending',
      note: 'The default SaaS table done right: premium left, target centre with badge and border, CTAs aligned with subgrid, target first on mobile.',
      tags: ['SaaS', 'pricing page'],
      html: `
<section class="tr1" aria-labelledby="tr1-h">
  <h2 id="tr1-h" class="tr1-h">Plans for every size of <span class="cl-mark">practice</span></h2>
  <div class="tr1-grid">
    <article class="tr1-card">
      <h3 class="tr1-name">{{icon:buildings}}Agency</h3>
      <p class="tr1-who">For firms running 40+ client ledgers</p>
      <p class="tr1-price cl-tnum"><span class="tr1-cur">€</span>190<span class="tr1-per">/month</span></p>
      <p class="tr1-bill">Billed monthly, VAT excluded</p>
      <a class="tr1-cta cl-btn is-ghost" href="#">Start with Agency</a>
      <ul class="tr1-list"><li>{{icon:check}}Unlimited client ledgers</li><li>{{icon:check}}15 team seats</li><li>{{icon:check}}White-label client portal</li><li>{{icon:check}}Dedicated account manager</li></ul>
    </article>
    <article class="tr1-card tr1-card--target cl-feature cl-spot" aria-label="Studio, recommended plan">
      <span class="tr1-badge">{{icon:star:fill}}Recommended for 3–10 people</span>
      <h3 class="tr1-name">{{icon:users-three}}Studio</h3>
      <p class="tr1-who">For small accounting studios</p>
      <p class="tr1-price cl-tnum"><span class="tr1-cur">€</span>79<span class="tr1-per">/month</span></p>
      <p class="tr1-bill">Billed monthly, VAT excluded</p>
      <a class="tr1-cta cl-btn" href="#">Start with Studio {{icon:arrow-right:regular}}</a>
      <ul class="tr1-list"><li>{{icon:check}}40 client ledgers</li><li>{{icon:check}}5 team seats</li><li>{{icon:check}}Bank feeds from 2,400 banks</li><li>{{icon:check}}Priority email support</li></ul>
    </article>
    <article class="tr1-card">
      <h3 class="tr1-name">{{icon:user}}Freelance</h3>
      <p class="tr1-who">For one bookkeeper on their own</p>
      <p class="tr1-price cl-tnum"><span class="tr1-cur">€</span>29<span class="tr1-per">/month</span></p>
      <p class="tr1-bill">Billed monthly, VAT excluded</p>
      <a class="tr1-cta cl-btn is-ghost" href="#">Start with Freelance</a>
      <ul class="tr1-list"><li>{{icon:check}}8 client ledgers</li><li>{{icon:check}}1 seat</li><li>{{icon:check}}Bank feeds from 2,400 banks</li><li>{{icon:check}}Email support</li></ul>
    </article>
  </div>
  <p class="tr1-guar">{{icon:shield-check}}30-day money-back guarantee on every plan. Cancel from your settings page.</p>
</section>`,
      css: `
.tr1{max-width:1080px;margin:0 auto}
.tr1-h{margin:0 0 28px;font:var(--display-weight) clamp(26px,3.4vw,36px)/1.1 var(--font-display);letter-spacing:-.02em;color:var(--ink)}
.tr1-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:auto auto auto auto auto 1fr;gap:0 20px;align-items:start}
.tr1-card{position:relative;display:grid;grid-row:span 6;grid-template-rows:subgrid;gap:0;padding:28px 24px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.tr1-card--target{border-color:var(--hairline);background:var(--raise);box-shadow:var(--shadow-2);transform:translateY(-12px)}
.tr1-badge{position:absolute;z-index:3;top:0;left:23px;transform:translateY(-50%);display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border-radius:var(--radius-pill);background:var(--accent);color:var(--accent-ink);font:600 12px/1 var(--font-text);letter-spacing:.03em}
.tr1-badge .cl-icon{color:inherit;font-size:13px}
.tr1-name{display:flex;align-items:center;gap:10px;margin:0;font:var(--display-weight) 20px/1.2 var(--font-display);color:var(--ink)}
.tr1-name .cl-icon{font-size:26px;color:var(--ink-3)}
.tr1-card--target .tr1-name .cl-icon{color:var(--icon)}
.tr1-who{margin:4px 0 18px;font-size:14px;color:var(--ink-2)}
.tr1-price{margin:0;font:var(--display-weight) 48px/1 var(--font-display);letter-spacing:-.03em;color:var(--ink);font-variant-numeric:tabular-nums lining-nums}
.tr1-cur{font-size:.45em;vertical-align:.95em;margin-right:2px;font-weight:600}
.tr1-per{margin-left:4px;font:400 15px/1 var(--font-text);letter-spacing:0;color:var(--ink-2)}
.tr1-bill{margin:6px 0 18px;font-size:13px;color:var(--ink-2)}
.tr1-cta{display:flex;width:100%}
.tr1-list{margin:20px 0 0;padding:20px 0 0;border-top:1px solid var(--line);list-style:none;display:grid;gap:10px;font-size:14px;color:var(--ink)}
.tr1-list li{display:flex;align-items:flex-start;gap:10px}
.tr1-list .cl-icon{font-size:17px;color:var(--ink-3)}
.tr1-card--target .tr1-list .cl-icon{color:var(--icon)}
.tr1-guar{display:flex;align-items:center;justify-content:center;gap:10px;margin:36px 0 0;font-size:14px;color:var(--ink-2);text-align:center}
.tr1-guar .cl-icon{font-size:22px}
@media (max-width:760px){
  .tr1-grid{grid-template-columns:1fr;grid-template-rows:none;gap:28px}
  .tr1-card{grid-row:auto;grid-template-rows:none}
  .tr1-card--target{order:-1;transform:none}
  .tr1-price{font-size:40px}
}`
    },
    {
      id: 'pricing-tiers-agency-packages',
      name: 'Agency packages, filled target',
      note: 'Monthly retainers for a content agency: deliverables and turnaround per tier, the target card filled in the anchor colour instead of bordered.',
      tags: ['agency', 'services', 'B2B'],
      html: `
<section class="tr2" aria-labelledby="tr2-h">
  <p class="tr2-eyebrow">{{icon:calendar-blank}}Content retainers · cancel with 30 days' notice</p>
  <h2 id="tr2-h" class="tr2-h">Pick the publishing rhythm <span class="cl-mark">you can sustain</span></h2>
  <div class="tr2-row">
    <article class="tr2-pk">
      <span class="tr2-ic">{{icon:crown-simple}}</span>
      <h3>Authority</h3>
      <p class="tr2-p cl-tnum">€6,800<span>/month</span></p>
      <dl class="tr2-dl"><div>{{icon:article}}<dt>Articles</dt><dd>12</dd></div><div>{{icon:timer}}<dt>Turnaround</dt><dd>5 days</dd></div><div>{{icon:video-camera}}<dt>Strategy calls</dt><dd>Weekly</dd></div></dl>
      <p class="tr2-plus">{{icon:plus:regular}}<span>Plus: original research report each quarter</span></p>
      <a class="tr2-cta cl-btn is-ghost" href="#">Book an Authority call</a>
    </article>
    <article class="tr2-pk tr2-pk--target cl-feature cl-spot">
      <div class="tr2-top"><span class="tr2-ic cl-icon-tile is-solid">{{icon:rocket-launch}}</span><p class="tr2-tag">{{icon:star:fill}}Most of our clients start here</p></div>
      <h3>Momentum</h3>
      <p class="tr2-p cl-tnum">€3,900<span>/month</span></p>
      <dl class="tr2-dl"><div>{{icon:article}}<dt>Articles</dt><dd>6</dd></div><div>{{icon:timer}}<dt>Turnaround</dt><dd>7 days</dd></div><div>{{icon:video-camera}}<dt>Strategy calls</dt><dd>Every 2 weeks</dd></div></dl>
      <p class="tr2-plus">{{icon:plus:regular}}<span>Plus: LinkedIn cut-downs of every article</span></p>
      <a class="tr2-cta cl-btn" href="#">Book a Momentum call {{icon:arrow-right:regular}}</a>
    </article>
    <article class="tr2-pk">
      <span class="tr2-ic">{{icon:lightning}}</span>
      <h3>Starter</h3>
      <p class="tr2-p cl-tnum">€1,900<span>/month</span></p>
      <dl class="tr2-dl"><div>{{icon:article}}<dt>Articles</dt><dd>2</dd></div><div>{{icon:timer}}<dt>Turnaround</dt><dd>10 days</dd></div><div>{{icon:video-camera}}<dt>Strategy calls</dt><dd>Monthly</dd></div></dl>
      <p class="tr2-plus">{{icon:plus:regular}}<span>Plus: keyword plan for the first quarter</span></p>
      <a class="tr2-cta cl-btn is-ghost" href="#">Book a Starter call</a>
    </article>
  </div>
  <p class="tr2-guar">{{icon:shield-check}}<span>First month: if you don't approve the first two drafts, we refund the month in full.</span></p>
</section>`,
      css: `
.tr2{max-width:1080px;margin:0 auto}
.tr2-eyebrow{display:flex;align-items:center;gap:8px;margin:0 0 8px;font:500 12px/1.3 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.tr2-eyebrow .cl-icon{font-size:16px}
.tr2-h{margin:0 0 32px;max-width:640px;font:var(--display-weight) clamp(26px,3.4vw,38px)/1.1 var(--font-display);color:var(--ink)}
.tr2-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;align-items:stretch}
.tr2-pk{display:flex;flex-direction:column;padding:28px 24px 24px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2);color:var(--ink)}
.tr2-pk h3{margin:14px 0 0;font:var(--display-weight) 22px/1.2 var(--font-display)}
.tr2-ic > .cl-icon,.tr2-ic.cl-icon{font-size:30px;color:var(--ink-3)}
.tr2-pk > .tr2-ic{display:block;height:44px}
.tr2-pk--target{border-color:var(--hairline);background:var(--raise);box-shadow:var(--shadow-2)}
.tr2-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.tr2-top .tr2-ic.cl-icon-tile{font-size:16px}
.tr2-top .tr2-ic .cl-icon{font-size:inherit;color:inherit}
.tr2-tag{display:inline-flex;align-items:center;gap:6px;margin:0;padding:6px 10px;border-radius:var(--radius-s);background:var(--accent-soft);color:var(--ink);font:600 13px/1.3 var(--font-text)}
.tr2-tag .cl-icon{font-size:13px;color:var(--em)}
.tr2-p{margin:12px 0 20px;font:var(--display-weight) 40px/1 var(--font-display);letter-spacing:-.03em}
.tr2-pk--target .tr2-p{font-size:48px}
.tr2-p span{margin-left:4px;font:400 15px/1 var(--font-text);letter-spacing:0;color:var(--ink-2)}
.tr2-dl{margin:0;display:grid;gap:0;border-bottom:1px solid var(--line)}
.tr2-dl div{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--line);font-size:14px}
.tr2-dl .cl-icon{font-size:18px;color:var(--ink-3)}
.tr2-pk--target .tr2-dl .cl-icon{color:var(--icon)}
.tr2-dl dt{flex:1;color:var(--ink-2)}
.tr2-dl dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums}
.tr2-plus{display:flex;align-items:flex-start;gap:8px;margin:14px 0 22px;font-size:14px;color:var(--ink-2);flex:1}
.tr2-plus .cl-icon{font-size:15px;margin-top:2px}
.tr2-cta{display:flex;width:100%}
.tr2-guar{display:flex;align-items:center;gap:10px;margin:24px 0 0;padding-top:16px;border-top:1px solid var(--line);font-size:14px;color:var(--ink)}
.tr2-guar .cl-icon{font-size:22px}
@media (max-width:860px){.tr2-pk--target{order:-1}}`
    },
    {
      id: 'pricing-tiers-course-vip',
      name: 'Course: two tiers + VIP',
      note: 'Online course with self-paced and cohort tiers; the VIP sits on top as a band with a real seat cap, so the cohort becomes the middle choice.',
      tags: ['course', 'info product'],
      html: `
<section class="tr3" aria-labelledby="tr3-h">
  <h2 id="tr3-h" class="tr3-h">Join the spring cohort of <span class="cl-mark">Practical Pottery Business</span></h2>
  <article class="tr3-vip">
    <span class="tr3-vic cl-icon-tile">{{icon:crown-simple}}</span><div class="tr3-vtxt"><p class="tr3-vlabel">VIP · 6 seats per cohort</p><h3>Cohort + four 1:1 studio reviews</h3><p class="tr3-vdesc">Everything in Cohort, plus four 45-minute calls with Hana on your pricing, wholesale terms and shop layout.</p></div>
    <div class="tr3-vside"><p class="tr3-vp cl-tnum">€1,500</p><a class="tr3-vcta cl-btn is-ghost" href="#">Apply for VIP</a></div>
  </article>
  <div class="tr3-pair">
    <article class="tr3-card tr3-card--target cl-feature cl-spot">
      <span class="tr3-badge">{{icon:star:fill}}Best way to finish the course</span>
      <h3>{{icon:users-three}}Cohort</h3>
      <p class="tr3-p cl-tnum">€597</p>
      <p class="tr3-bill">{{icon:calendar-check}}One payment · starts 3 March · 8 weeks</p>
      <a class="tr3-cta cl-btn" href="#">Join the Cohort {{icon:arrow-right:regular}}</a>
      <ul><li>{{icon:books}}All 42 lessons and templates</li><li>{{icon:video-camera}}8 live group workshops</li><li>{{icon:chat-circle-text}}Peer critique group of 6</li></ul>
    </article>
    <article class="tr3-card">
      <h3>{{icon:play-circle}}Self-paced</h3>
      <p class="tr3-p cl-tnum">€297</p>
      <p class="tr3-bill">{{icon:clock}}One payment · start today</p>
      <a class="tr3-cta cl-btn is-ghost" href="#">Get Self-paced</a>
      <ul><li>{{icon:books}}All 42 lessons and templates</li><li>{{icon:play}}Recordings of past workshops</li><li>{{icon:users}}Community forum</li></ul>
    </article>
  </div>
  <p class="tr3-guar">{{icon:shield-check}}<span>14-day refund on both tiers: watch the first module, and if it's not for you, email us.</span></p>
</section>`,
      css: `
.tr3{max-width:760px;margin:0 auto}
.tr3-h{margin:0 0 24px;font:var(--display-weight) clamp(24px,3.2vw,34px)/1.12 var(--font-display);color:var(--ink)}
.tr3-vip{display:flex;flex-wrap:wrap;align-items:flex-start;gap:16px 18px;padding:20px 22px;margin-bottom:16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2);color:var(--ink)}
.tr3-vtxt{flex:1 1 280px}
.tr3-vip h3{margin:2px 0 6px;font:var(--display-weight) 18px/1.25 var(--font-display)}
.tr3-vlabel{margin:0;font:500 12px/1.2 var(--font-mono);text-transform:uppercase;letter-spacing:.06em;color:var(--ink-2)}
.tr3-vdesc{margin:0;max-width:420px;font-size:14px;color:var(--ink-2)}
.tr3-vside{display:flex;flex-direction:column;align-items:flex-start;gap:10px}
.tr3-vp{margin:0;font:var(--display-weight) 30px/1 var(--font-display);letter-spacing:-.02em}
.tr3-vcta{min-height:44px;padding:0 18px;font-size:15px}
.tr3-pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}
.tr3-card{position:relative;padding:26px 22px 22px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink)}
.tr3-card--target{border-color:var(--hairline);background:var(--raise);box-shadow:var(--shadow-2)}
.tr3-badge{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;margin-bottom:12px;border-radius:var(--radius-pill);background:var(--accent-soft);color:var(--ink);font:600 12px/1 var(--font-text);letter-spacing:.02em}
.tr3-badge .cl-icon{font-size:13px;color:var(--em)}
.tr3-card h3{display:flex;align-items:center;gap:10px;margin:0;font:var(--display-weight) 20px/1.2 var(--font-display)}
.tr3-card h3 .cl-icon{font-size:24px;color:var(--ink-3)}
.tr3-card--target h3 .cl-icon{color:var(--icon)}
.tr3-p{margin:12px 0 0;font:var(--display-weight) 44px/1 var(--font-display);letter-spacing:-.03em}
.tr3-card--target .tr3-p{font-size:52px}
.tr3-bill{display:flex;align-items:center;gap:6px;margin:8px 0 18px;font-size:13px;color:var(--ink-2)}
.tr3-bill .cl-icon{font-size:16px}
.tr3-cta{display:flex;width:100%}
.tr3-card ul{margin:18px 0 0;padding:16px 0 0;border-top:1px solid var(--line);list-style:none;display:grid;gap:9px;font-size:14px}
.tr3-card li{display:flex;align-items:flex-start;gap:10px}
.tr3-card li .cl-icon{font-size:17px;color:var(--ink-3)}
.tr3-card--target li .cl-icon{color:var(--icon)}
.tr3-guar{display:flex;align-items:center;gap:10px;margin:20px 0 0;font-size:14px;color:var(--ink)}
.tr3-guar .cl-icon{font-size:22px}`
    },
    {
      id: 'pricing-tiers-rows-packs',
      name: 'Horizontal rows, session packs',
      note: 'A physio clinic sells session packs as rows, quantity first ("12 sessions", then the price). Per-session prices sit in one aligned column; the 6-pack is the middle choice and states its saving against single sessions. Rows stack on mobile with the target first.',
      tags: ['local services', 'health', 'quantity'],
      html: `
<section class="tr4" aria-labelledby="tr4-h">
  <h2 id="tr4-h" class="tr4-h">Physiotherapy session packs</h2>
  <p class="tr4-sub">Same 50-minute session with a chartered physio. Packs are valid for 12 months.</p>
  <ol class="tr4-list">
    <li class="tr4-row">
      <span class="tr4-ic cl-icon-tile">{{icon:first-aid}}</span><div class="tr4-name"><strong>12 sessions</strong><span>Post-surgery rehab, includes a gait video analysis</span></div>
      <div class="tr4-unit cl-tnum">€54 <small>per session</small></div>
      <div class="tr4-total cl-tnum">€648</div>
      <a class="tr4-cta cl-btn is-ghost" href="#">Buy 12</a>
    </li>
    <li class="tr4-row tr4-row--target cl-feature cl-spot">
      <span class="tr4-ic cl-icon-tile is-solid">{{icon:person-simple-run}}</span><div class="tr4-name"><strong>6 sessions <em class="tr4-pick">{{icon:star:fill}}Physio's pick</em></strong><span>Typical plan for a running injury · saves €60</span></div>
      <div class="tr4-unit cl-tnum">€55 <small>per session</small></div>
      <div class="tr4-total cl-tnum">€330</div>
      <a class="tr4-cta cl-btn" href="#">Buy 6 {{icon:arrow-right:regular}}</a>
    </li>
    <li class="tr4-row">
      <span class="tr4-ic cl-icon-tile">{{icon:stethoscope}}</span><div class="tr4-name"><strong>1 session</strong><span>Assessment or one-off check</span></div>
      <div class="tr4-unit cl-tnum">€65 <small>per session</small></div>
      <div class="tr4-total cl-tnum">€65</div>
      <a class="tr4-cta cl-btn is-ghost" href="#">Book 1</a>
    </li>
  </ol>
  <p class="tr4-guar">{{icon:arrow-counter-clockwise}}<span>Unused sessions in a pack are refunded at the single-session price difference, any time.</span></p>
</section>`,
      css: `
.tr4{max-width:820px;margin:0 auto;color:var(--ink)}
.tr4-h{margin:0;font:var(--display-weight) clamp(24px,3vw,32px)/1.15 var(--font-display)}
.tr4-sub{margin:8px 0 22px;color:var(--ink-2);font-size:15px}
.tr4-list{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.tr4-row{display:grid;grid-template-columns:auto minmax(0,1.6fr) minmax(0,1fr) auto 120px;align-items:center;gap:12px 20px;padding:16px 18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.tr4-row--target{border-color:var(--hairline);background:var(--raise);box-shadow:var(--shadow-2);padding:20px 18px}
.tr4-ic{font-size:15px}
.tr4-name{display:grid;gap:2px}
.tr4-name strong{font:var(--display-weight) 17px/1.3 var(--font-display)}
.tr4-name span{font-size:13px;color:var(--ink-2)}
.tr4-pick{display:inline-flex;align-items:center;gap:4px;margin-left:8px;padding:3px 8px;border-radius:var(--radius-pill);background:var(--accent-soft);color:var(--ink);font:600 11px/1.3 var(--font-text);font-style:normal;letter-spacing:.02em;vertical-align:2px}
.tr4-pick .cl-icon{font-size:11px;color:var(--em)}
.tr4-unit{font:600 18px/1.2 var(--font-text)}
.tr4-unit small{display:block;font-weight:400;font-size:12px;color:var(--ink-2)}
.tr4-total{font:var(--display-weight) 24px/1 var(--font-display);text-align:right}
.tr4-row--target .tr4-total{font-size:30px}
.tr4-cta{min-height:48px;padding:0 14px;font-size:15px;width:100%}
.tr4-guar{display:flex;align-items:center;gap:10px;margin:18px 0 0;font-size:14px;color:var(--ink-2)}
.tr4-guar .cl-icon{font-size:20px}
@media (max-width:640px){
  .tr4-row{grid-template-columns:auto 1fr auto}
  .tr4-name{grid-column:2/-1}
  .tr4-unit{grid-column:1/3}
  .tr4-total{text-align:right}
  .tr4-cta{grid-column:1/-1}
  .tr4-row--target{order:-1}
}`
    },
    {
      id: 'pricing-tiers-compact-table',
      name: 'Compact comparison table',
      note: 'Email platform with plans as columns, numbers instead of ticks, tinted target column, sticky header with mini CTAs and an Enterprise column. Mobile shows a plan picker over one column.',
      tags: ['SaaS', 'comparison', 'B2B'],
      html: `
<section class="tr5" aria-labelledby="tr5-h">
  <h2 id="tr5-h" class="tr5-h">Compare plans</h2>
  <div class="tr5-pick" role="radiogroup" aria-label="Show plan">
    <button type="button" role="radio" aria-checked="false" data-col="1">Scale</button>
    <button type="button" role="radio" aria-checked="true" data-col="2">Grow</button>
    <button type="button" role="radio" aria-checked="false" data-col="3">Start</button>
    <button type="button" role="radio" aria-checked="false" data-col="4">Enterprise</button>
  </div>
  <div class="tr5-wrap" data-show="2">
    <table class="tr5-t">
      <thead>
        <tr><th scope="col"><span class="cl-sr">Feature</span></th>
          <th scope="col" data-c="1"><span class="tr5-pn">{{icon:rocket-launch}}Scale</span><span class="tr5-pp cl-tnum">€249<small>/mo</small></span><a class="tr5-mini cl-btn is-ghost" href="#">Choose Scale</a></th>
          <th scope="col" data-c="2" class="tr5-tg cl-feature"><span class="tr5-pn">{{icon:trend-up}}Grow <em>{{icon:star:fill}}Recommended</em></span><span class="tr5-pp cl-tnum">€89<small>/mo</small></span><a class="tr5-mini cl-btn" href="#">Choose Grow</a></th>
          <th scope="col" data-c="3"><span class="tr5-pn">{{icon:paper-plane-tilt}}Start</span><span class="tr5-pp cl-tnum">€29<small>/mo</small></span><a class="tr5-mini cl-btn is-ghost" href="#">Choose Start</a></th>
          <th scope="col" data-c="4"><span class="tr5-pn">{{icon:buildings}}Enterprise</span><span class="tr5-pp">Custom</span><a class="tr5-mini cl-btn is-ghost" href="#">Talk to us</a></th></tr>
      </thead>
      <tbody>
        <tr class="tr5-grp"><th colspan="5" scope="colgroup">Sending</th></tr>
        <tr><th scope="row">{{icon:users}}Contacts</th><td data-c="1">100,000</td><td data-c="2" class="tr5-tg">25,000</td><td data-c="3">2,500</td><td data-c="4">From 250,000</td></tr>
        <tr><th scope="row">{{icon:envelope-simple}}Emails per month</th><td data-c="1">1,200,000</td><td data-c="2" class="tr5-tg">300,000</td><td data-c="3">15,000</td><td data-c="4">Custom</td></tr>
        <tr><th scope="row">{{icon:flow-arrow}}Automations</th><td data-c="1">Unlimited</td><td data-c="2" class="tr5-tg">Unlimited</td><td data-c="3">3</td><td data-c="4">Unlimited</td></tr>
        <tr class="tr5-grp"><th colspan="5" scope="colgroup">Team &amp; support</th></tr>
        <tr><th scope="row">{{icon:user}}Seats</th><td data-c="1">20</td><td data-c="2" class="tr5-tg">5</td><td data-c="3">1</td><td data-c="4">Unlimited</td></tr>
        <tr><th scope="row">{{icon:headset}}Support</th><td data-c="1">Phone, 4 h</td><td data-c="2" class="tr5-tg">Chat, 8 h</td><td data-c="3">Email, 48 h</td><td data-c="4">Named CSM, SLA</td></tr>
        <tr><th scope="row">{{icon:lock-simple}}SSO / SAML</th><td data-c="1"><span class="tr5-no">{{icon:minus}}<span class="cl-sr">Not included</span></span></td><td data-c="2" class="tr5-tg"><span class="tr5-no">{{icon:minus}}<span class="cl-sr">Not included</span></span></td><td data-c="3"><span class="tr5-no">{{icon:minus}}<span class="cl-sr">Not included</span></span></td><td data-c="4"><span class="tr5-yes">{{icon:check}}Included</span></td></tr>
      </tbody>
    </table>
  </div>
  <p class="tr5-guar">{{icon:shield-check}}<span>Every plan: 30-day refund, switch plans any time, prorated to the day.</span></p>
</section>`,
      css: `
.tr5{max-width:1080px;margin:0 auto;color:var(--ink)}
.tr5-h{margin:0 0 16px;font:var(--display-weight) 28px/1.15 var(--font-display)}
.tr5-pick{display:none}
.tr5-wrap{max-height:440px;overflow-y:auto;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.tr5-t{width:100%;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}
.tr5-t thead th{position:sticky;top:0;z-index:3;background:var(--surface);padding:16px 12px 14px;border-bottom:1px solid var(--line);vertical-align:top;text-align:center;font-weight:400}
.tr5-t thead th:first-child{width:30%}
.tr5-t thead th.tr5-tg{background:var(--raise);box-shadow:inset 0 3px 0 var(--accent)}
.tr5-t thead th.cl-feature::before{inset:6px 4px}
[data-theme="dark"] .tr5-t thead th.cl-feature::before{inset:0}
.tr5-pn{display:flex;flex-direction:column;align-items:center;gap:6px;font:var(--display-weight) 16px/1.2 var(--font-display)}
.tr5-pn > .cl-icon{font-size:22px;color:var(--ink-3)}
.tr5-tg .tr5-pn > .cl-icon{color:var(--icon)}
.tr5-pn em{display:inline-flex;align-items:center;gap:4px;font:600 11px/1.4 var(--font-text);font-style:normal;letter-spacing:.03em;color:var(--em)}
.tr5-pn em .cl-icon{font-size:11px;color:inherit}
.tr5-pp{display:block;margin:6px 0 10px;font:var(--display-weight) 24px/1 var(--font-display)}
.tr5-tg .tr5-pp{font-size:28px}
.tr5-pp small{font:400 13px/1 var(--font-text);color:var(--ink-2)}
.tr5-mini{display:flex;width:100%;min-height:44px;padding:0 10px;font-size:14px}
.tr5-pick button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.tr5-t tbody th{padding:0 12px;height:46px;text-align:left;font-weight:500;color:var(--ink-2)}
.tr5-t tbody th[scope="row"] .cl-icon{margin-right:10px;font-size:17px}
.tr5-t tbody td{padding:0 12px;height:46px;text-align:center;border-top:1px solid var(--line)}
.tr5-t tbody th[scope="row"]{border-top:1px solid var(--line)}
.tr5-t td.tr5-tg{background:color-mix(in oklch,var(--accent) 6%,transparent);font-weight:600}
.tr5-no .cl-icon{color:var(--ink-3);font-size:16px}
.tr5-yes{display:inline-flex;align-items:center;gap:6px}
.tr5-yes .cl-icon{font-size:16px;color:var(--positive)}
.tr5-grp th{height:38px;padding:14px 12px 4px;font:500 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2);text-align:left;border-top:1px solid var(--line)}
.tr5-guar{display:flex;align-items:center;gap:10px;margin:16px 0 0;font-size:14px;color:var(--ink-2)}
.tr5-guar .cl-icon{font-size:20px}
@media (max-width:700px){
  .tr5-pick{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:4px;margin-bottom:12px;border-radius:var(--radius-m);background:var(--surface-2)}
  .tr5-pick button{min-height:44px;border:0;border-radius:var(--radius-s);background:transparent;color:var(--ink-2);font-size:13px;font-weight:600;cursor:pointer}
  .tr5-pick button[aria-checked="true"]{background:var(--surface);color:var(--ink);box-shadow:var(--shadow-1)}
  .tr5-wrap [data-c]{display:none}
  .tr5-wrap[data-show="1"] [data-c="1"],.tr5-wrap[data-show="2"] [data-c="2"],.tr5-wrap[data-show="3"] [data-c="3"],.tr5-wrap[data-show="4"] [data-c="4"]{display:table-cell}
  .tr5-t thead th:first-child{width:45%}
}`,
      js: `
var root = document.querySelector('.tr5');
var wrap = root.querySelector('.tr5-wrap');
root.querySelectorAll('.tr5-pick button').forEach(function (b) {
  b.addEventListener('click', function () {
    root.querySelectorAll('.tr5-pick button').forEach(function (o) { o.setAttribute('aria-checked', String(o === b)); });
    wrap.setAttribute('data-show', b.getAttribute('data-col'));
  });
});`
    },
    {
      id: 'pricing-tiers-editorial-decoy',
      name: 'Editorial subscription with decoy',
      note: 'The Economist structure set as a quiet print menu: "Print only" at the same price as "Print + Digital" is dominated on every line, so the bundle is the obvious pick.',
      tags: ['publishing', 'subscription', 'editorial'],
      html: `
<section class="tr6" aria-labelledby="tr6-h">
  <p class="tr6-kicker">Subscribe to The Lantern Review</p>
  <h2 id="tr6-h" class="tr6-h">Long reads on cities, <span class="cl-mark">every Saturday</span></h2>
  <div class="tr6-cols">
    <article class="tr6-col">
      <h3>{{icon:device-mobile}}Digital</h3>
      <p class="tr6-p cl-tnum">€59<span> a year</span></p>
      <dl><div><dt>{{icon:calendar-blank}}Weekly issues</dt><dd>52 online</dd></div><div><dt>{{icon:package}}Print copies</dt><dd>0</dd></div><div><dt>{{icon:archive}}Archive since 1998</dt><dd>Yes</dd></div></dl>
      <a class="tr6-cta cl-btn is-ghost" href="#">Subscribe to Digital</a>
    </article>
    <article class="tr6-col tr6-col--target cl-feature">
      <h3>{{icon:newspaper}}Print + Digital <span class="tr6-mark">Best value</span></h3>
      <p class="tr6-p cl-tnum">€125<span> a year</span></p>
      <dl><div><dt>{{icon:calendar-blank}}Weekly issues</dt><dd>52 online</dd></div><div><dt>{{icon:package}}Print copies</dt><dd>52</dd></div><div><dt>{{icon:archive}}Archive since 1998</dt><dd>Yes</dd></div></dl>
      <a class="tr6-cta cl-btn" href="#">Subscribe to Print + Digital</a>
    </article>
    <article class="tr6-col">
      <h3>{{icon:newspaper-clipping}}Print only</h3>
      <p class="tr6-p cl-tnum">€125<span> a year</span></p>
      <dl><div><dt>{{icon:calendar-blank}}Weekly issues</dt><dd>0 online</dd></div><div><dt>{{icon:package}}Print copies</dt><dd>52</dd></div><div><dt>{{icon:archive}}Archive since 1998</dt><dd>No</dd></div></dl>
      <a class="tr6-cta cl-btn is-ghost" href="#">Subscribe to Print</a>
    </article>
  </div>
  <p class="tr6-foot">{{icon:shield-check}}<span>Cancel any time and we refund the issues you haven't received.</span></p>
</section>`,
      css: `
.tr6{max-width:980px;margin:0 auto;color:var(--ink)}
.tr6-kicker{margin:0;font:italic 400 17px/1.3 var(--font-display);color:var(--ink-2)}
.tr6-h{margin:4px 0 28px;font:var(--display-weight) clamp(28px,4vw,44px)/1.05 var(--font-display);letter-spacing:var(--display-tracking)}
.tr6-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--hairline);border-bottom:1px solid var(--hairline)}
.tr6-col{display:flex;flex-direction:column;padding:22px 22px 24px;border-left:1px solid var(--line)}
.tr6-col:first-child{border-left:0}
.tr6-col--target{background:var(--raise);box-shadow:var(--shadow-2)}
.tr6-col h3{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0;font:var(--display-weight) 21px/1.2 var(--font-display)}
.tr6-col h3 > .cl-icon{font-size:24px;color:var(--ink-3)}
.tr6-col--target h3 > .cl-icon{color:var(--icon)}
.tr6-mark{display:inline-block;font:500 11px/1.6 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink);background:var(--accent-soft);padding:0 6px}
.tr6-p{margin:12px 0 16px;font:var(--display-weight) 42px/1 var(--font-display);font-variant-numeric:lining-nums tabular-nums}
.tr6-col--target .tr6-p{font-size:50px}
.tr6-p span{font:400 15px/1 var(--font-text);color:var(--ink-2)}
.tr6-col dl{margin:0 0 20px;flex:1}
.tr6-col dl div{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px dotted var(--line);font-size:14px}
.tr6-col dt{display:flex;align-items:center;gap:8px;color:var(--ink-2)}
.tr6-col dt .cl-icon{font-size:16px}
.tr6-col dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums}
.tr6-cta{display:flex;width:100%;min-height:48px;padding:0 12px;font-size:15px;text-align:center}
.tr6-foot{display:flex;align-items:center;gap:10px;margin:14px 0 0;font:italic 400 15px/1.4 var(--font-display);color:var(--ink-2)}
.tr6-foot .cl-icon{font-size:20px}
@media (max-width:720px){
  .tr6-cols{grid-template-columns:1fr}
  .tr6-col{border-left:0;border-top:1px solid var(--line)}
  .tr6-col--target{order:-1;border-top:0}
}`
    },
    {
      id: 'pricing-tiers-loud-gym',
      name: 'Loud membership board',
      note: 'Climbing gym memberships as a poster: huge prices, hard borders, offset shadow on the target only. Works for gyms, coworking, studios.',
      tags: ['local', 'membership', 'loud'],
      html: `
<section class="tr7" aria-labelledby="tr7-h">
  <h2 id="tr7-h" class="tr7-h">Climb more. <span class="cl-mark">Pay monthly.</span></h2>
  <div class="tr7-grid">
    <article class="tr7-c">
      <span class="tr7-ic">{{icon:medal}}</span><h3>Unlimited + Coach</h3>
      <p class="tr7-p cl-tnum">€99</p>
      <p class="tr7-m">per month · no joining fee</p>
      <ul><li>{{icon:clock}}Any hour, 7 days</li><li>{{icon:users}}2 coached sessions a month</li><li>{{icon:backpack}}Gear hire included</li></ul>
      <a class="tr7-cta cl-btn is-ghost" href="#">Join Unlimited + Coach</a>
    </article>
    <article class="tr7-c tr7-c--target cl-feature cl-spot">
      <p class="tr7-flag">{{icon:star:fill}}Most members pick this</p>
      <span class="tr7-ic">{{icon:mountains}}</span><h3>Unlimited</h3>
      <p class="tr7-p cl-tnum">€59</p>
      <p class="tr7-m">per month · no joining fee</p>
      <ul><li>{{icon:clock}}Any hour, 7 days</li><li>{{icon:user-plus}}Bring a friend free once a month</li><li>{{icon:backpack}}Gear hire €4</li></ul>
      <a class="tr7-cta cl-btn" href="#">Join Unlimited {{icon:arrow-right:regular}}</a>
    </article>
    <article class="tr7-c">
      <span class="tr7-ic">{{icon:moon}}</span><h3>Off-peak</h3>
      <p class="tr7-p cl-tnum">€39</p>
      <p class="tr7-m">per month · no joining fee</p>
      <ul><li>{{icon:sun}}Weekdays before 4 pm</li><li>{{icon:calendar-blank}}Weekends after 6 pm</li><li>{{icon:backpack}}Gear hire €4</li></ul>
      <a class="tr7-cta cl-btn is-ghost" href="#">Join Off-peak</a>
    </article>
  </div>
  <p class="tr7-g">{{icon:shield-check}}<span>Freeze or cancel online with 30 days' notice. First visit free.</span></p>
</section>`,
      css: `
.tr7{max-width:1040px;margin:0 auto;color:var(--ink)}
.tr7-h{margin:0 0 28px;font:var(--display-weight) clamp(38px,6.4vw,72px)/.95 var(--font-display);letter-spacing:var(--display-tracking)}
.tr7-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;align-items:end}
.tr7-c{padding:24px 22px;border:1px solid var(--hairline);border-radius:var(--radius-m);background:var(--surface)}
.tr7-c--target{background:var(--raise);box-shadow:var(--shadow-2);padding-top:20px;padding-bottom:30px}
.tr7-flag{display:inline-flex;align-items:center;gap:6px;margin:0 0 14px;padding:6px 10px;border-radius:var(--radius-s);background:var(--accent);color:var(--accent-ink);font:600 12px/1.2 var(--font-text);letter-spacing:.03em}
.tr7-flag .cl-icon{color:inherit;font-size:12px}
.tr7-ic{display:block;margin-bottom:10px}
.tr7-ic .cl-icon{font-size:32px;color:var(--ink-3)}
.tr7-c--target .tr7-ic .cl-icon{color:var(--icon)}
.tr7-c h3{margin:0;font:var(--display-weight) 20px/1.1 var(--font-display)}
.tr7-p{margin:8px 0 0;font:var(--display-weight) clamp(60px,7.4vw,92px)/.9 var(--font-display);letter-spacing:-.045em}
.tr7-m{margin:6px 0 16px;font:500 13px/1.3 var(--font-text);letter-spacing:.02em;color:var(--ink-2)}
.tr7-c ul{margin:0 0 20px;padding:14px 0 0;border-top:1px solid var(--hairline);list-style:none;display:grid;gap:8px;font:500 15px/1.35 var(--font-text)}
.tr7-c li{display:flex;align-items:flex-start;gap:10px}
.tr7-c li .cl-icon{font-size:18px;color:var(--ink-3)}
.tr7-c--target li .cl-icon{color:var(--icon)}
.tr7-cta{display:flex;width:100%;padding:0 10px;text-align:center}
.tr7-g{display:flex;align-items:center;gap:10px;margin:26px 0 0;font:600 15px/1.4 var(--font-text)}
.tr7-g .cl-icon{font-size:22px}
@media (max-width:780px){
  .tr7-grid{grid-template-columns:1fr}
  .tr7-c--target{order:-1}
}`
    },
    {
      id: 'pricing-tiers-feature-list',
      name: 'Feature lists + Enterprise band',
      note: 'Project tool with "Everything in X, plus" lists, the full list behind a disclosure on mobile, and Enterprise as a full-width band under the cards.',
      tags: ['SaaS', 'PLG', 'enterprise'],
      html: `
<section class="tr8" aria-labelledby="tr8-h">
  <h2 id="tr8-h" class="tr8-h">Planboard pricing</h2>
  <div class="tr8-grid">
    <article class="tr8-c">
      <h3>{{icon:briefcase}}Business</h3><p class="tr8-w">For departments of 25–100</p>
      <p class="tr8-p cl-tnum">€24<span>/seat/month</span></p>
      <a class="tr8-cta cl-btn is-ghost" href="#">Try Business free</a>
      <p class="tr8-micro">14 days, no card needed</p>
      <details class="tr8-d" open><summary>What's included{{icon:caret-down}}</summary><p class="tr8-plus">Everything in Team, plus:</p><ul><li>{{icon:check}}Portfolio view across 50 projects</li><li>{{icon:check}}Time tracking and timesheet export</li><li>{{icon:check}}Guest access with approvals</li><li>{{icon:check}}Audit log, 1 year</li><li>{{icon:check}}Admin roles</li></ul></details>
    </article>
    <article class="tr8-c tr8-c--target cl-feature cl-spot">
      <span class="tr8-badge">{{icon:star:fill}}Recommended</span>
      <h3>{{icon:users-three}}Team</h3><p class="tr8-w">For teams of 5–25</p>
      <p class="tr8-p cl-tnum">€12<span>/seat/month</span></p>
      <a class="tr8-cta cl-btn" href="#">Try Team free {{icon:arrow-right:regular}}</a>
      <p class="tr8-micro">14 days, no card needed</p>
      <details class="tr8-d" open><summary>What's included{{icon:caret-down}}</summary><p class="tr8-plus">Everything in Free, plus:</p><ul><li>{{icon:check}}Unlimited projects</li><li>{{icon:check}}Timeline and workload views</li><li>{{icon:check}}Recurring tasks and dependencies</li><li>{{icon:check}}250 automation runs a month</li><li>{{icon:check}}Integrations: Slack, GitHub, Drive</li></ul></details>
    </article>
    <article class="tr8-c">
      <h3>{{icon:user}}Free</h3><p class="tr8-w">For trying it with 2–4 people</p>
      <p class="tr8-p">Free</p>
      <a class="tr8-cta cl-btn is-ghost" href="#">Start free</a>
      <p class="tr8-micro">Free forever, up to 4 people</p>
      <details class="tr8-d" open><summary>What's included{{icon:caret-down}}</summary><ul><li>{{icon:check}}3 projects</li><li>{{icon:check}}Board and list views</li><li>{{icon:check}}100 MB file storage</li><li>{{icon:check}}Mobile apps</li></ul></details>
    </article>
  </div>
  <aside class="tr8-ent" aria-label="Enterprise">
    <span class="tr8-eic cl-icon-tile">{{icon:buildings}}</span><div><h3>Enterprise</h3><p class="tr8-ep">From €18,000 a year, 100+ seats</p></div>
    <ul><li>{{icon:lock-simple}}SSO / SAML and SCIM</li><li>{{icon:chart-line-up}}99.9% uptime SLA</li><li>{{icon:globe}}EU data residency</li><li>{{icon:receipt}}Invoice billing</li></ul>
    <a class="tr8-ecta cl-btn is-ghost" href="#">Talk to us</a>
  </aside>
</section>`,
      css: `
.tr8{max-width:1080px;margin:0 auto;color:var(--ink)}
.tr8-h{margin:0 0 28px;font:var(--display-weight) 32px/1.1 var(--font-display)}
.tr8-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:start}
.tr8-c{position:relative;padding:26px 22px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.tr8-c--target{border-color:var(--hairline);background:var(--raise);box-shadow:var(--shadow-2)}
.tr8-badge{position:absolute;z-index:3;top:-14px;left:20px;height:28px;display:inline-flex;align-items:center;gap:6px;padding:0 12px;border-radius:var(--radius-pill);background:var(--accent);color:var(--accent-ink);font:600 12px/1 var(--font-text);letter-spacing:.03em}
.tr8-badge .cl-icon{color:inherit;font-size:12px}
.tr8-c h3{display:flex;align-items:center;gap:10px;margin:0;font:var(--display-weight) 20px/1.2 var(--font-display)}
.tr8-c h3 .cl-icon{font-size:24px;color:var(--ink-3)}
.tr8-c--target h3 .cl-icon{color:var(--icon)}
.tr8-w{margin:4px 0 14px;font-size:14px;color:var(--ink-2);min-height:21px}
.tr8-p{margin:0 0 16px;font:var(--display-weight) 44px/1 var(--font-display);letter-spacing:-.03em}
.tr8-p span{margin-left:4px;font:400 14px/1 var(--font-text);letter-spacing:0;color:var(--ink-2)}
.tr8-cta{display:flex;width:100%}
.tr8-micro{margin:8px 0 0;font-size:12.5px;color:var(--ink-2);text-align:center}
.tr8-d{margin-top:18px;padding-top:16px;border-top:1px solid var(--line)}
.tr8-d summary{display:flex;align-items:center;justify-content:space-between;font-weight:600;font-size:14px;cursor:pointer;min-height:24px;list-style:none}
.tr8-d summary::-webkit-details-marker{display:none}
.tr8-d summary .cl-icon{font-size:16px;transition:transform .25s var(--ease-out)}
.tr8-d[open] summary .cl-icon{transform:rotate(180deg)}
.tr8-d summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.tr8-plus{margin:10px 0 4px;font-size:13px;color:var(--ink-2)}
.tr8-d ul{margin:10px 0 0;padding:0;list-style:none;display:grid;gap:8px;font-size:14px}
.tr8-d li{display:flex;align-items:flex-start;gap:10px}
.tr8-d li .cl-icon{font-size:16px;color:var(--ink-3)}
.tr8-c--target .tr8-d li .cl-icon{color:var(--icon)}
.tr8-ent{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1.4fr) auto;align-items:center;gap:16px 24px;margin-top:24px;padding:26px 28px;min-height:120px;border:1px solid var(--hairline);border-radius:var(--radius-m);background:var(--surface-2);color:var(--ink)}
.tr8-eic{font-size:16px}
.tr8-ent h3{margin:0;font:var(--display-weight) 22px/1.2 var(--font-display)}
.tr8-ep{margin:4px 0 0;font-size:14px;color:var(--ink-2)}
.tr8-ent ul{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 20px;font-size:14px}
.tr8-ent li{display:flex;align-items:center;gap:8px}
.tr8-ent li .cl-icon{font-size:17px}
.tr8-ecta{min-height:48px;padding:0 22px;font-size:15px}
@media (max-width:820px){
  .tr8-grid{grid-template-columns:1fr;gap:26px}
  .tr8-c--target{order:-1}
  .tr8-ent{grid-template-columns:auto 1fr}
  .tr8-ent ul,.tr8-ecta{grid-column:1/-1}
  .tr8-ent ul{grid-template-columns:1fr}
}`,
      js: `
var root = document.querySelector('.tr8');
if (matchMedia('(max-width:820px)').matches) root.querySelectorAll('.tr8-d').forEach(function (d) { d.removeAttribute('open'); });`
    },
    {
      id: 'pricing-tiers-save-annual',
      name: 'Annual view with "Save 20%"',
      note: 'Cards default to the annual view: monthly equivalent large, struck monthly price beside it, yearly total small, saving pinned to the toggle. A two-option toggle switches every card.',
      tags: ['SaaS', 'annual billing'],
      html: `
<section class="tr9" aria-labelledby="tr9-h">
  <div class="tr9-top">
    <h2 id="tr9-h" class="tr9-h">Simple pricing for growing shops</h2>
    <fieldset class="tr9-tg"><legend class="cl-sr">Billing period</legend>
      <label><input type="radio" name="tr9-b" value="y" checked><span>Yearly <b>{{icon:tag}}Save 20%</b></span></label>
      <label><input type="radio" name="tr9-b" value="m"><span>Monthly</span></label>
    </fieldset>
  </div>
  <div class="tr9-grid">
    <article class="tr9-c"><h3>{{icon:buildings}}Pro</h3><p class="tr9-w">Up to 10 locations</p>
      <p class="tr9-p cl-tnum"><s class="tr9-was" data-y="€149" data-m="">€149</s><span class="tr9-now" data-y="€119" data-m="€149">€119</span><small>/month</small></p>
      <p class="tr9-bill" data-y="€1,428 billed yearly" data-m="Billed monthly">€1,428 billed yearly</p>
      <a class="tr9-cta cl-btn is-ghost" href="#">Choose Pro</a></article>
    <article class="tr9-c tr9-c--target cl-feature cl-spot"><span class="tr9-badge">{{icon:star:fill}}Recommended</span><h3>{{icon:storefront}}Plus</h3><p class="tr9-w">Up to 3 locations</p>
      <p class="tr9-p cl-tnum"><s class="tr9-was" data-y="€59" data-m="">€59</s><span class="tr9-now" data-y="€47" data-m="€59">€47</span><small>/month</small></p>
      <p class="tr9-bill" data-y="€564 billed yearly" data-m="Billed monthly">€564 billed yearly</p>
      <a class="tr9-cta cl-btn" href="#">Choose Plus {{icon:arrow-right:regular}}</a></article>
    <article class="tr9-c"><h3>{{icon:cash-register}}Basic</h3><p class="tr9-w">One shop, one till</p>
      <p class="tr9-p cl-tnum"><s class="tr9-was" data-y="€25" data-m="">€25</s><span class="tr9-now" data-y="€20" data-m="€25">€20</span><small>/month</small></p>
      <p class="tr9-bill" data-y="€240 billed yearly" data-m="Billed monthly">€240 billed yearly</p>
      <a class="tr9-cta cl-btn is-ghost" href="#">Choose Basic</a></article>
  </div>
  <p class="tr9-live cl-sr" role="status" aria-live="polite"></p>
  <p class="tr9-guar">{{icon:shield-check}}<span>Refund of the unused months if you cancel a yearly plan in the first 60 days.</span></p>
</section>`,
      css: `
.tr9{max-width:1040px;margin:0 auto;color:var(--ink)}
.tr9-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-bottom:28px}
.tr9-h{margin:0;font:var(--display-weight) clamp(24px,3vw,32px)/1.15 var(--font-display);letter-spacing:-.02em}
.tr9-tg{display:inline-flex;gap:4px;margin:0;padding:4px;border:0;border-radius:var(--radius-pill);background:var(--surface-2)}
.tr9-tg label{position:relative}
.tr9-tg input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.tr9-tg span{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 16px;border-radius:var(--radius-pill);font-weight:600;font-size:14px;color:var(--ink-2)}
.tr9-tg b{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:var(--radius-pill);background:var(--positive-soft);color:var(--ink);font-size:12px;font-weight:600}
.tr9-tg b .cl-icon{font-size:12px;color:var(--positive)}
.tr9-tg input:checked+span{background:var(--surface);color:var(--ink);box-shadow:var(--shadow-1)}
.tr9-tg input:focus-visible+span{outline:2px solid var(--accent);outline-offset:2px}
.tr9-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.tr9-c{position:relative;padding:26px 22px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.tr9-c--target{border-color:var(--hairline);background:var(--raise);box-shadow:var(--shadow-2)}
.tr9-badge{position:absolute;z-index:3;top:-14px;left:20px;height:28px;display:inline-flex;align-items:center;gap:6px;padding:0 12px;border-radius:var(--radius-pill);background:var(--accent);color:var(--accent-ink);font:600 12px/1 var(--font-text);letter-spacing:.03em}
.tr9-badge .cl-icon{color:inherit;font-size:12px}
.tr9-c h3{display:flex;align-items:center;gap:10px;margin:0;font:var(--display-weight) 20px/1.2 var(--font-display)}
.tr9-c h3 .cl-icon{font-size:24px;color:var(--ink-3)}
.tr9-c--target h3 .cl-icon{color:var(--icon)}
.tr9-w{margin:4px 0 14px;font-size:14px;color:var(--ink-2)}
.tr9-p{display:flex;align-items:baseline;gap:8px;margin:0;font-variant-numeric:tabular-nums}
.tr9-was{font:var(--display-weight) 26px/1 var(--font-display);color:var(--ink-2);text-decoration-thickness:1.5px;text-decoration-color:var(--ink-3)}
.tr9-was:empty{display:none}
.tr9-now{min-width:2.6ch;font:var(--display-weight) 44px/1 var(--font-display);letter-spacing:-.03em;transition:opacity .18s var(--ease-out)}
.tr9-p small{font-size:14px;color:var(--ink-2)}
.tr9-bill{margin:8px 0 18px;font-size:13px;color:var(--ink-2)}
.tr9-cta{display:flex;width:100%}
.tr9-guar{display:flex;align-items:center;gap:10px;margin:22px 0 0;font-size:14px;color:var(--ink-2)}
.tr9-guar .cl-icon{font-size:20px}
.tr9.is-fading .tr9-now{opacity:.2}
@media (max-width:760px){.tr9-grid{grid-template-columns:1fr;gap:26px}.tr9-c--target{order:-1}}`,
      js: `
var root = document.querySelector('.tr9');
var live = root.querySelector('.tr9-live');
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function apply(k) {
  root.querySelectorAll('[data-y]').forEach(function (el) { el.textContent = el.getAttribute('data-' + k); });
  live.textContent = k === 'y' ? 'Showing yearly prices, 20% less than monthly.' : 'Showing monthly prices.';
}
root.querySelectorAll('input[name="tr9-b"]').forEach(function (r) {
  r.addEventListener('change', function () {
    if (reduce) return apply(r.value);
    root.classList.add('is-fading');
    setTimeout(function () { apply(r.value); root.classList.remove('is-fading'); }, 160);
  });
});`
    },
    {
      id: 'pricing-tiers-productized-service',
      name: 'Productized service, scope and timeline',
      note: 'A brand studio sells fixed-price sprints: each package says what is in, what is not and how long it takes, with the guarantee glued to the target CTA.',
      tags: ['services', 'productized', 'agency'],
      html: `
<section class="tr10" aria-labelledby="tr10-h">
  <h2 id="tr10-h" class="tr10-h">Fixed-price brand work, <span class="cl-mark">no hourly surprises</span></h2>
  <div class="tr10-grid">
    <article class="tr10-c">
      <span class="tr10-ic">{{icon:stack}}</span><header><h3>Brand system</h3><p class="tr10-t">{{icon:calendar-blank}}8 weeks</p></header>
      <p class="tr10-p cl-tnum">€9,500</p>
      <a class="tr10-cta cl-btn is-ghost" href="#">Book a Brand system intro</a>
      <p class="tr10-in">{{icon:check-circle}}<span><b>In:</b> strategy workshop, identity, 40-page guidelines, web design system, 3 launch templates</span></p>
      <p class="tr10-out">{{icon:x-circle}}<span><b>Not in:</b> website build, copywriting</span></p>
    </article>
    <article class="tr10-c tr10-c--target cl-feature cl-spot">
      <span class="tr10-ic cl-icon-tile is-solid">{{icon:lightning}}</span><header><h3>Brand sprint</h3><p class="tr10-t">{{icon:calendar-blank}}4 weeks</p></header>
      <p class="tr10-p cl-tnum">€4,800</p>
      <a class="tr10-cta cl-btn" href="#">Book a Brand sprint intro {{icon:arrow-right:regular}}</a>
      <p class="tr10-g">{{icon:shield-check}}<span>If you don't pick one of the two directions in week 2, we stop and refund 100%.</span></p>
      <p class="tr10-in">{{icon:check-circle}}<span><b>In:</b> strategy workshop, 2 identity directions, logo suite, colour and type, 12-page guidelines</span></p>
      <p class="tr10-out">{{icon:x-circle}}<span><b>Not in:</b> web design system, launch templates</span></p>
    </article>
    <article class="tr10-c">
      <span class="tr10-ic">{{icon:pen-nib}}</span><header><h3>Logo refresh</h3><p class="tr10-t">{{icon:calendar-blank}}2 weeks</p></header>
      <p class="tr10-p cl-tnum">€1,900</p>
      <a class="tr10-cta cl-btn is-ghost" href="#">Book a Logo refresh intro</a>
      <p class="tr10-in">{{icon:check-circle}}<span><b>In:</b> audit of the current mark, 1 refined direction, logo files for print and web</span></p>
      <p class="tr10-out">{{icon:x-circle}}<span><b>Not in:</b> strategy workshop, guidelines</span></p>
    </article>
  </div>
</section>`,
      css: `
.tr10{max-width:1080px;margin:0 auto;color:var(--ink)}
.tr10-h{margin:0 0 26px;max-width:620px;font:var(--display-weight) clamp(26px,3.4vw,38px)/1.08 var(--font-display)}
.tr10-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.tr10-c{padding:26px 24px 28px;border-left:1px solid var(--line);border-radius:inherit}
.tr10-c:first-child{border-left:0}
.tr10-c--target{background:var(--raise);box-shadow:inset 0 3px 0 var(--accent),var(--shadow-2);border-radius:0}
.tr10-ic{display:flex;align-items:center;height:44px;margin-bottom:12px}
.tr10-ic > .cl-icon{font-size:30px;color:var(--ink-3)}
.tr10-ic.cl-icon-tile{font-size:16px}
.tr10-c header{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.tr10-c h3{margin:0;font:var(--display-weight) 19px/1.2 var(--font-display)}
.tr10-t{display:inline-flex;align-items:center;gap:5px;margin:0;font:500 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2);white-space:nowrap}
.tr10-t .cl-icon{font-size:14px}
.tr10-p{margin:16px 0 18px;font:var(--display-weight) 42px/1 var(--font-display);letter-spacing:-.03em;white-space:nowrap}
.tr10-c--target .tr10-p{font-size:48px}
.tr10-cta{display:flex;width:100%;padding:0 12px;font-size:15px;text-align:center}
.tr10-g{display:flex;align-items:flex-start;gap:8px;margin:12px 0 0;padding:10px 12px;border-radius:var(--radius-s);background:var(--positive-soft);font-size:13px;line-height:1.45;color:var(--ink)}
.tr10-g .cl-icon{font-size:18px;color:var(--positive)}
.tr10-in,.tr10-out{display:flex;align-items:flex-start;gap:8px;margin:16px 0 0;font-size:14px;line-height:1.5;color:var(--ink-2)}
.tr10-in .cl-icon,.tr10-out .cl-icon{font-size:18px;margin-top:1px}
.tr10-out .cl-icon{color:var(--ink-3)}
.tr10-out{margin-top:8px}
.tr10-in b,.tr10-out b{color:var(--ink)}
@media (max-width:800px){
  .tr10-grid{grid-template-columns:1fr}
  .tr10-c{border-left:0;border-top:1px solid var(--line)}
  .tr10-c--target{order:-1;border-top:0;border-radius:var(--radius-l) var(--radius-l) 0 0}
}`
    }
  ]
});
