CL.element({
  id: 'price-increase',
  family: 'urgency',
  name: 'Price increase notice',
  summary: 'The current price, the future price and the date it changes, shown in the price block and in the top bar before a real increase.',
  what: 'A price that will really go up is a time-limited promotion in reverse: today’s price is valid for a window. Showing the current price, the next price and the date lets the visitor see the cost of waiting without a fake discount. It covers launch early-bird tiers, founding-member prices and announced list-price changes.',
  use: [
    'A **scheduled, real** increase: end of early bird, end of a launch price, a yearly list-price change, the next batch of tickets.',
    'Founding-member or beta pricing for the first N customers, with the price **locked** for them afterwards.',
    'Existing subscribers before a change: tell them the date and whether they are grandfathered.'
  ],
  avoid: [
    'The increase is not decided or might be postponed. An announced rise that never happens kills credibility for the next launch (PR-053).',
    'Showing the future price struck through: it is not a discount, and a struck price implies a past price (US-012).',
    'B2B buyers on long procurement cycles: offer a price lock for 30 days instead of "ends tonight" (SC-040).'
  ],
  placement: 'In the price block next to the CTA and in the announcement bar, not only in emails (US-012). Tier timelines sit directly above or below the price, the active step highlighted.',
  rules: [
    'Always three facts together: **current price, future price, date**. "€297 until 1 December, then €397".',
    'Current price large at full weight; future price **smaller, not struck**, labelled with its date ("from 1 Dec").',
    'Tiered launches as a **3-step horizontal timeline** (early bird · standard · last call) with the active step highlighted and past steps marked closed.',
    'Quantity tiers say both limits: "First 50 seats at €297, then €397" and how many of the 50 are left.',
    'Founding prices say what is locked and for how long: "€9/month for as long as you stay subscribed".',
    'Give the reason for the rise when there is one (new modules, more support, costs).',
    'Then **apply it on the date**. If you postpone, say so publicly; never relaunch the "last chance" price next month.'
  ],
  mistakes: [
    'Increase announced and never applied.',
    'Future price shown struck through like a discount.',
    'Only the date, no future price ("price goes up soon").',
    'Early-bird price quietly extended after the deadline.'
  ],
  dp: 'The line is whether the increase happens. A "price goes up on Friday" that never goes up is a false claim that a price is available only for a very limited time, on the EU UCPD Annex I blacklist (point 7) and the UK DMCC Act 2024 list; the Booking.com undertakings (paras 19–22) require time-limited prices to really expire and not come back as the same "deal". Showing the future price as a struck "was" price misrepresents a price that was never charged (DP-034, EU Omnibus prior-price rule). A countdown on a price that is not time-limited is banned by para 21.',
  principles: [
    { id: 'PR-053', name: 'Announced price increase', grade: 'D', note: 'Announce with date or early-bird tiers and always keep the deadline.' },
    { id: 'SC-042', name: 'Price increase announcement', grade: 'D' },
    { id: 'SC-033', name: 'Early-bird pricing', grade: 'C' },
    { id: 'SC-012', name: 'Short deadlines beat long deadlines (Shu & Gneezy 2010)', grade: 'B' },
    { id: 'SC-013', name: 'Deadline effect: the spike before the close', grade: 'B' },
    { id: 'RR-024', name: 'Price lock', grade: 'D' }
  ],
  evidence: 'No UI test found on the price-increase notice itself (US-012, convention). Indirect support: Aggarwal & Vaidyanathan 2003, short time-limited promotions accelerate purchase; Inman & McAlister 1994, a second spike right before a deadline; Shu & Gneezy 2010, long windows invite procrastination. Inman, Peter & Raghubir 1997 on restrictions raising perceived value is **not verified** on the primary text.',
  designRules: ['US-012', 'US-009', 'US-002'],
  sources: [
    { label: 'Aggarwal & Vaidyanathan 2003, Journal of Consumer Behaviour', url: 'https://doi.org/10.1002/cb.116' },
    { label: 'Inman, Peter & Raghubir 1997, JCR 24(1) (metadata only)', url: 'https://doi.org/10.1086/209494' }
  ],
  checklist: [
    '**The increase is scheduled and will be applied on the stated date.**',
    'Current price, future price (not struck) and date in the price block, near the CTA.',
    'Tier timeline marks the active step; founding price says what is locked.'
  ],
  variants: [
    {
      id: 'price-increase-two-prices',
      name: 'Now vs from date',
      note: 'The base US-012 block: big current price, smaller future price with its date, not struck. For courses and info products.',
      tags: ['course', 'pricing', 'info product'],
      html: `
<div class="pi1">
  <div class="pi1-prices">
    <div class="pi1-now"><span class="pi1-l">Today</span><span class="pi1-a cl-tnum">€297</span></div>
    <div class="pi1-arrow" aria-hidden="true">{{icon:trend-up}}</div>
    <div class="pi1-next"><span class="pi1-l">From 1 December</span><span class="pi1-b cl-tnum">€397</span></div>
  </div>
  <p class="pi1-why">{{icon:calendar-blank}}<span>The price rises when the two new modules on client pricing are released.</span></p>
  <a class="cl-btn" href="#">Join at €297 {{icon:arrow-right:regular}}</a>
  <p class="pi1-rr">{{icon:shield-check}} 30-day refund, no questions. Lifetime access to every update.</p>
</div>`,
      css: `
.pi1{max-width:440px}
.pi1-prices{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.pi1-now,.pi1-next{display:flex;flex-direction:column}
.pi1-l{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}
.pi1-a{font:var(--display-weight) 48px/1 var(--font-display);letter-spacing:-.03em}
.pi1-b{font:var(--display-weight) 26px/1.2 var(--font-display);color:var(--ink-2)}
.pi1-a{color:var(--em)}
.pi1-arrow .cl-icon{font-size:24px;color:var(--ink-3)}
.pi1-why{display:flex;gap:8px;margin:14px 0 16px;font-size:14px;color:var(--ink-2)}
.pi1-rr{display:flex;align-items:center;gap:6px;margin:10px 0 0;font-size:13px;color:var(--ink-2)}`
    },
    {
      id: 'price-increase-tier-timeline',
      name: 'Early-bird tier timeline',
      note: 'Conference ticketing: early bird · standard · last call as a 3-step line, past step closed, active step highlighted with its end date.',
      tags: ['events', 'tickets', 'timeline'],
      html: `
<div class="pi2">
  <div class="pi2-top">
    <div class="cl-photo pi2-ph">{{photo:s-meeting|Speakers on stage at last year's Northern Product Summit}}</div>
    <p class="pi2-h">Tickets for Northern Product Summit · 19 March, Leeds</p>
  </div>
  <ol class="pi2-line">
    <li class="pi2-s pi2-done"><span class="pi2-n">Super early</span><span class="pi2-p">£149</span><span class="pi2-d">{{icon:lock-simple}} Closed 31 Oct</span></li>
    <li class="pi2-s pi2-on" aria-current="step"><span class="pi2-n">Early bird</span><span class="pi2-p">£199</span><span class="pi2-d">{{icon:clock}} Until 12 Dec</span></li>
    <li class="pi2-s"><span class="pi2-n">Standard</span><span class="pi2-p">£279</span><span class="pi2-d">13 Dec – 28 Feb</span></li>
    <li class="pi2-s"><span class="pi2-n">Last call</span><span class="pi2-p">£329</span><span class="pi2-d">From 1 Mar</span></li>
  </ol>
  <a class="cl-btn" href="#">{{icon:ticket:regular}} Buy early bird, £199</a>
</div>`,
      css: `
.pi2{max-width:680px}
.pi2-top{display:flex;align-items:center;gap:16px;margin:0 0 18px}
.pi2-ph{flex:0 0 96px;aspect-ratio:3/2}
.pi2-h{margin:0;font:var(--display-weight) 19px/1.25 var(--font-display);color:var(--ink)}
.pi2-line{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:0 0 18px;padding:0;list-style:none;counter-reset:pi2}
.pi2-s{position:relative;display:flex;flex-direction:column;gap:2px;padding:22px 10px 0 0;color:var(--ink-2)}
.pi2-s::before{content:"";position:absolute;left:0;right:0;top:7px;height:2px;background:var(--line)}
.pi2-s::after{content:"";position:absolute;left:0;top:1px;width:14px;height:14px;border-radius:50%;background:var(--surface);border:2px solid var(--line)}
.pi2-n{font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase}
.pi2-p{font:var(--display-weight) 22px/1.1 var(--font-display);color:var(--ink-2);font-variant-numeric:tabular-nums}
.pi2-d{display:flex;align-items:center;gap:4px;font-size:12px}
.pi2-d .cl-icon{font-size:14px;color:inherit}
.pi2-done{color:var(--ink-2)}
.pi2-done .pi2-p{color:var(--ink-2);text-decoration:line-through;text-decoration-thickness:1.5px}
.pi2-done::after{background:var(--ink-3);border-color:var(--ink-3)}
.pi2-on{color:var(--ink)}
.pi2-on .pi2-p{color:var(--em);font-size:28px}
.pi2-on .pi2-d .cl-icon{color:var(--icon)}
.pi2-on::before{background:var(--accent)}
.pi2-on::after{background:var(--accent);border-color:var(--accent);box-shadow:0 0 0 4px var(--accent-soft)}
@media (max-width:520px){.pi2-line{grid-template-columns:1fr 1fr;row-gap:18px}}`
    },
    {
      id: 'price-increase-founding',
      name: 'Founding member price',
      note: 'For a new SaaS or membership: the founding price, how many founding seats remain, and what is locked for life.',
      tags: ['SaaS', 'membership', 'launch'],
      html: `
<div class="pi3 cl-feature">
  <p class="pi3-k">{{icon:crown-simple}}Founding members</p>
  <p class="pi3-p"><span class="pi3-a cl-tnum">$9</span><span class="pi3-u">/month, <span class="cl-mark">locked for as long as you stay</span></span></p>
  <p class="pi3-n">{{icon:tag}} Regular price from launch: <strong>$19/month</strong></p>
  <div class="pi3-seats">
    <div class="pi3-bar" role="img" aria-label="312 of 500 founding seats taken"><span style="width:62.4%"></span></div>
    <p class="pi3-c"><strong>188</strong> of 500 founding seats left · offer ends at launch on 15 January</p>
  </div>
  <a class="cl-btn pi3-btn" href="#">Become a founding member {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.pi3{max-width:420px;padding:var(--space-6) var(--space-5);border-radius:var(--radius-l);background:var(--accent-soft);color:var(--ink)}
.pi3-k{display:flex;align-items:center;gap:6px;margin:0 0 6px;font:500 12px/1.2 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2)}
.pi3-p{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:0}
.pi3-a{font:var(--display-weight) 56px/1 var(--font-display);letter-spacing:-.04em}
.pi3-u{font-size:15px;color:var(--ink-2)}
.pi3-k .cl-icon{font-size:16px}
.pi3-n{display:flex;align-items:center;gap:6px;margin:8px 0 18px;font-size:14px;color:var(--ink-2)}
.pi3-n strong{color:var(--ink)}
.pi3-bar{height:8px;border-radius:var(--radius-pill);background:var(--surface);overflow:hidden}
.pi3-bar span{display:block;height:100%;background:var(--accent)}
.pi3-c{margin:8px 0 18px;font-size:13px;color:var(--ink-2)}
.pi3-c strong{color:var(--ink);font-variant-numeric:tabular-nums}
.pi3-btn{display:flex;width:100%}`
    },
    {
      id: 'price-increase-step-chart',
      name: 'Price step chart',
      note: 'A small bar chart of the price by batch, the current batch filled: makes "the earlier, the cheaper" visible. Good for crowdfunding and pre-orders.',
      tags: ['pre-order', 'crowdfunding', 'hardware'],
      html: `
<figure class="pi4">
  <figcaption class="pi4-cap">Pre-order price of the Arc desk lamp by batch</figcaption>
  <div class="pi4-chart" role="img" aria-label="Batch 1 €119 sold out, batch 2 €139 current, batch 3 €159, retail €189">
    <div class="pi4-col pi4-past"><span class="pi4-v">€119</span><i style="--v:63"></i><span class="pi4-x">{{icon:lock-simple}}Batch 1<br>sold out</span></div>
    <div class="pi4-col pi4-on"><span class="pi4-v">€139</span><i style="--v:74"></i><span class="pi4-x">{{icon:lightning}}Batch 2<br>now</span></div>
    <div class="pi4-col"><span class="pi4-v">€159</span><i style="--v:84"></i><span class="pi4-x">Batch 3<br>from 400</span></div>
    <div class="pi4-col"><span class="pi4-v">€189</span><i style="--v:100"></i><span class="pi4-x">Retail<br>May 2027</span></div>
  </div>
  <p class="pi4-note">{{icon:package}} Batch 2: <strong class="cl-tnum">137 of 400</strong> left. Ships in March.</p>
  <a class="cl-btn" href="#">Pre-order at €139 {{icon:arrow-right:regular}}</a>
</figure>`,
      css: `
.pi4{max-width:440px;margin:0}
.pi4-cap{margin-bottom:14px;font-weight:700;color:var(--ink)}
.pi4-chart{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;align-items:end;height:200px;padding-bottom:4px;border-bottom:1px solid var(--line)}
.pi4-col{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:6px}
.pi4-col i{display:block;width:100%;height:calc(var(--v) * 1%);max-height:120px;border-radius:var(--radius-s) var(--radius-s) 0 0;background:var(--surface-2);border:1px solid var(--line);border-bottom:0}
.pi4-v{font:var(--display-weight) 15px/1 var(--font-display);color:var(--ink-2);font-variant-numeric:tabular-nums}
.pi4-x{order:3;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;line-height:1.25;text-align:center;color:var(--ink-2)}
.pi4-x .cl-icon{font-size:14px;color:inherit}
.pi4-on .pi4-x .cl-icon{color:var(--icon)}
.pi4-past .pi4-v{color:var(--ink-2);text-decoration:line-through}
.pi4-past i{background:repeating-linear-gradient(135deg,var(--surface-2) 0 6px,var(--line) 6px 7px)}
.pi4-on i{background:var(--accent);border-color:var(--accent)}
.pi4-on .pi4-v{color:var(--em);font-size:18px}
.pi4-on .pi4-x{color:var(--ink);font-weight:700}
.pi4-note{display:flex;align-items:center;gap:6px;margin:14px 0;font-size:14px;color:var(--ink-2)}
.pi4-note strong{color:var(--ink)}
`
    },
    {
      id: 'price-increase-quantity-tier',
      name: 'Quantity tier: first 50',
      note: 'SC-033 by quantity: "first 50 seats at €297, then €397", with the live count of the current tier. For cohorts and launches.',
      tags: ['course', 'launch', 'quantity'],
      html: `
<div class="pi5">
  <div class="pi5-row">
    <div class="pi5-tier pi5-on cl-feature">
      <p class="pi5-t">Seats 1–50</p>
      <p class="pi5-p cl-tnum">€297</p>
      <p class="pi5-s">{{icon:hourglass-medium}}<span><strong>11</strong> left at this price</span></p>
    </div>
    <div class="pi5-tier">
      <p class="pi5-t">Seats 51–120</p>
      <p class="pi5-p cl-tnum">€397</p>
      <p class="pi5-s">{{icon:lock-simple}}<span>Opens after seat 50</span></p>
    </div>
  </div>
  <a class="cl-btn pi5-btn" href="#">Take seat 40 at €297 {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.pi5{max-width:460px}
.pi5-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-bottom:14px}
.pi5-tier{padding:16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink-2)}
.pi5-on{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);color:var(--ink)}
.pi5-on .pi5-p{color:var(--em)}
.pi5-t{margin:0;font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.pi5-p{margin:6px 0 4px;font:var(--display-weight) 32px/1 var(--font-display);color:inherit}
.pi5-tier:not(.pi5-on) .pi5-p{font-size:24px;font-weight:600}
.pi5-s{display:flex;align-items:center;gap:6px;margin:0;font-size:13px}
.pi5-s .cl-icon{font-size:16px;color:var(--ink-3)}
.pi5-on .pi5-s .cl-icon{color:var(--danger-ink)}
.pi5-s strong{font-variant-numeric:tabular-nums;color:var(--danger-ink)}
.pi5-btn{display:flex;width:100%}`
    },
    {
      id: 'price-increase-bar',
      name: 'Notice in the top bar',
      note: 'US-012 says the notice belongs in the top bar too: one line, both prices, the date, a link to pricing.',
      tags: ['SaaS', 'announcement', 'site-wide'],
      bleed: true,
      html: `
<div class="pi6">
  <p class="pi6-t">{{icon:trend-up}}Team plan goes from <strong>$24</strong> to <strong>$32</strong> per seat on 1 February. Subscribe before then and keep $24. <a class="pi6-a" href="#">See pricing {{icon:arrow-right:regular}}</a></p>
</div>`,
      css: `
.pi6{background:var(--warn-soft);color:var(--ink);border-bottom:1px solid var(--line)}
.pi6-t{margin:0;display:flex;align-items:center;justify-content:center;gap:4px 8px;flex-wrap:wrap;min-height:42px;padding:4px 16px;font-size:14px;text-align:center}
.pi6-t>.cl-icon{font-size:17px;color:var(--warn-ink)}
.pi6-a .cl-icon{color:inherit;font-size:15px}
.pi6-a{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:-6px 0;color:var(--ink);font-weight:700;text-underline-offset:3px}
.pi6-a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}`
    },
    {
      id: 'price-increase-existing-customers',
      name: 'Notice to existing subscribers',
      note: 'In-app or account page: the change, the date, the reason, and that they are grandfathered. Honest increases keep trust.',
      tags: ['SaaS', 'in-app', 'retention'],
      html: `
<section class="pi7" aria-labelledby="pi7-h">
  <span class="cl-icon-tile pi7-icon" aria-hidden="true">{{icon:lock-simple}}</span>
  <div>
    <p class="pi7-h" id="pi7-h">Your price <span class="cl-mark">stays at €14/month</span></p>
    <p class="pi7-p">On 1 March the Solo plan rises to €19/month for new customers, to cover the new bank-feed integrations. Accounts active before 1 March keep €14 for as long as the plan stays active.</p>
    <a class="pi7-a" href="#">What changes on 1 March {{icon:arrow-right:regular}}</a>
  </div>
</section>`,
      css: `
.pi7{display:flex;gap:14px;max-width:560px;padding:18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.pi7-icon{background:var(--positive-soft);color:var(--positive-ink)}
.pi7-h{margin:0 0 4px;font:var(--display-weight) 20px/1.25 var(--font-display);color:var(--ink)}
.pi7-p{margin:0 0 8px;font-size:14px;color:var(--ink-2)}
.pi7-a .cl-icon{color:inherit;font-size:15px}
.pi7-a{display:inline-flex;align-items:center;gap:4px;min-height:44px;color:var(--ink);font-weight:600;font-size:14px;text-underline-offset:3px}
.pi7-a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'price-increase-batch-countdown',
      name: 'Lot price with live switch',
      note: 'A ticketed lot that closes at a fixed time: current lot, next lot price and a ticking switch time. At zero the next lot becomes current.',
      tags: ['events', 'festival', 'JS'],
      html: `
<div class="pi8">
  <div class="pi8-head"><span class="pi8-lot">{{icon:ticket}}<span class="pi8-lt">Lot 2 of 4</span></span><span class="pi8-ev">Riverside Jazz Weekend · 3-day pass</span></div>
  <p class="pi8-p"><span class="pi8-now cl-tnum">€89</span><span class="pi8-next">Lot 3: €109</span></p>
  <p class="pi8-t">{{icon:timer}} Lot 2 closes in <b class="pi8-c" aria-hidden="true">…</b><span class="cl-sr">Lot 2 closes on Sunday 23 November at 20:00 CET</span></p>
  <a class="cl-btn pi8-btn" href="#"><span class="pi8-bt">Buy at €89</span> {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.pi8{max-width:380px;padding:var(--space-5);border-radius:var(--radius-l);background:var(--ink);color:var(--paper)}
.pi8-head{display:flex;flex-direction:column;gap:2px}
.pi8-lot{display:flex;align-items:center;gap:6px;font:600 12px/1.2 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;opacity:.75}
.pi8-lot .cl-icon,.pi8-t .cl-icon{color:inherit;font-size:16px}
.pi8-ev{font-weight:700}
.pi8-p{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:14px 0 6px}
.pi8-now{font:var(--display-weight) 46px/1 var(--font-display);letter-spacing:-.03em}
.pi8-next{font-size:15px;opacity:.75}
.pi8-t{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0 0 16px;font-size:14px;opacity:.9}
.pi8-c{font-variant-numeric:tabular-nums}
.pi8-btn{display:flex;width:100%;background:var(--paper);color:var(--ink)}
.pi8-btn:hover{background:var(--surface-2)}
.pi8-btn:focus-visible{outline-color:var(--paper)}`,
      js: `
(() => {
  document.querySelectorAll('.pi8').forEach((root) => {
    // Demo: lot closes now + 2 d 7 h. Production: fixed lot close from the ticketing server.
    const end = Date.now() + 55 * 3600e3;
    const c = root.querySelector('.pi8-c');
    const tick = () => {
      const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      c.textContent = Math.floor(s / 86400) + 'd ' + (Math.floor(s / 3600) % 24) + 'h ' + String(Math.floor(s / 60) % 60).padStart(2, '0') + 'm';
      if (!s) {
        clearInterval(t);
        root.querySelector('.pi8-lt').textContent = 'Lot 3 of 4';
        root.querySelector('.pi8-now').textContent = '€109';
        root.querySelector('.pi8-next').textContent = 'Lot 4: €129';
        root.querySelector('.pi8-bt').textContent = 'Buy at €109';
      }
    };
    const t = setInterval(tick, 30000);
    tick();
  });
})();`
    },
    {
      id: 'price-increase-b2b-lock',
      name: 'B2B quote with price lock',
      note: 'For long procurement cycles: no "ends tonight", a written 30-day lock on the current rate and the new list price with its date (SC-040).',
      tags: ['B2B', 'agency', 'quote'],
      html: `
<div class="pi10">
  <div class="pi10-top">
    <p class="pi10-k">{{icon:file-text}}Proposal for Halden Logistics · ref. Q-2611</p>
    <p class="pi10-badge">{{icon:lock-simple}}Rate locked until 14 Dec</p>
  </div>
  <dl class="pi10-rows">
    <div><dt>{{icon:receipt}}Annual platform licence, 40 seats</dt><dd class="cl-tnum">€18,400</dd></div>
    <div><dt>{{icon:calendar-blank}}List price from 1 January</dt><dd class="cl-tnum pi10-next">€21,200</dd></div>
  </dl>
  <p class="pi10-why">The 2027 list price includes the new routing module. Sign by 14 December and this rate holds for the full first year, whatever the start date.</p>
  <div class="pi10-act">
    <a class="cl-btn" href="#">{{icon:handshake:regular}} Accept the proposal</a>
    <a class="pi10-sec" href="#">{{icon:phone-call}} Book a call with procurement</a>
  </div>
</div>`,
      css: `
.pi10{max-width:600px;padding:var(--space-5);border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink)}
.pi10-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 16px;padding-bottom:14px;border-bottom:1px solid var(--line)}
.pi10-k{display:flex;align-items:center;gap:6px;margin:0;font:500 12px/1.3 var(--font-mono);color:var(--ink-2)}
.pi10-k .cl-icon{font-size:16px}
.pi10-badge{display:inline-flex;align-items:center;gap:6px;margin:0;padding:6px 10px;border-radius:var(--radius-pill);background:var(--positive-soft);color:var(--ink);font-size:13px;font-weight:600}
.pi10-badge .cl-icon{color:var(--positive-ink);font-size:15px}
.pi10-rows{margin:0;padding:6px 0}
.pi10-rows div{display:flex;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px dashed var(--line)}
.pi10-rows dt{display:flex;align-items:center;gap:8px;font-size:15px}
.pi10-rows dt .cl-icon{color:var(--ink-3)}
.pi10-rows dd{margin:0;font:var(--display-weight) 20px/1.2 var(--font-display)}
.pi10-rows .pi10-next{font-size:16px;font-weight:500;color:var(--ink-2)}
.pi10-why{margin:14px 0 18px;font-size:14px;color:var(--ink-2)}
.pi10-act{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px}
.pi10-sec{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--ink);font-weight:600;font-size:14px;text-underline-offset:3px}
.pi10-sec:focus-visible{outline:2px solid var(--ink);outline-offset:2px}`
    },
    {
      id: 'price-increase-never-applied',
      name: 'The increase that never comes (DP)',
      note: 'The "price goes up Friday" banner that is back every Monday at the same price, with the future price struck like a discount.',
      tags: ['dark pattern', 'info product'],
      dp: 'Fake price increase (PR-053 warning, US-012 common mistakes). The rise is never applied and the "€997" was never charged, yet it is shown struck through as if it were a past price. False very-limited-time claims are on the EU UCPD Annex I blacklist (point 7) and the UK DMCC Act 2024 list; a never-charged reference price breaks the Omnibus prior-price rule (DP-034). Fix: schedule the rise, apply it on the date, and show the future price unstruck.',
      html: `
<div class="pi9">
  <p class="pi9-k">{{icon:fire}}Price goes up this Friday!</p>
  <p class="pi9-p"><s>€997</s> <strong>€497</strong></p>
  <a class="pi9-btn" href="#">Lock in €497 before Friday</a>
  <p class="pi9-flag">{{icon:warning}} Flag: same banner every week since March. €997 was never the price.</p>
</div>`,
      css: `
.pi9{max-width:320px;padding:var(--space-5);border:1px dashed var(--danger);border-radius:var(--radius-m);background:var(--surface);text-align:center}
.pi9-k{display:flex;align-items:center;justify-content:center;gap:6px;margin:0;font-weight:700;color:var(--danger-ink)}
.pi9-k .cl-icon,.pi9-flag .cl-icon{color:var(--danger-ink)}
.pi9-p{margin:8px 0 14px}
.pi9-p s{font-size:18px;color:var(--ink-2)}
.pi9-p strong{font:var(--display-weight) 40px/1 var(--font-display);color:var(--ink)}
.pi9-btn{display:flex;justify-content:center;align-items:center;min-height:50px;border-radius:var(--radius-btn);background:var(--danger);color:#fff;font-weight:700;text-decoration:none}
.pi9-btn:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.pi9-flag{margin:10px 0 0;font-size:12px;color:var(--ink-2)}`
    }
  ]
});
