CL.element({
  id: 'limited-offer',
  family: 'urgency',
  name: 'Limited-time offer box',
  summary: 'A self-contained offer block: what you get, the saving, the end date and the CTA, all in one frame near the price.',
  what: 'The offer box packages a real promotion (a sale, a launch price, a coupon, an expiring bonus) so the visitor sees the deal, the reference price and the deadline in one read. Short named windows accelerate purchase (Aggarwal & Vaidyanathan 2003); a precise struck-through reference price becomes the anchor because most buyers do not know prices (PT-007).',
  use: [
    'A promotion with a **real end date**: Black Friday, a seasonal sale, a launch week, a coupon with an expiry.',
    'An expiring **fast-action bonus** on an info product or service, when the bonus really disappears.',
    'Next to the price block on a PDP, a sales page or a pricing page, or as a section before the final CTA.'
  ],
  avoid: [
    'The "sale" never ends or restarts every week: that is a permanent sale (DP-035), and the reference price becomes fictitious.',
    'You have no genuine prior price for the strikethrough: use "value" wording (PT-012) or no anchor at all.',
    'Shoppers already in the cart: there a price incentive or a guarantee works better than another urgency message (US-013).'
  ],
  placement: 'In the price block, between the price and the CTA, or as a framed box **within 24 px of the CTA** (US-014). On sales pages repeat it right before the final CTA. Order: offer → price (struck reference + current) → deadline → CTA → guarantee.',
  rules: [
    'Write the **discount, the absolute end date and the time zone** in one place: "30% off until Sunday 30 November, 23:59 CET".',
    'The struck-through reference comes **before** the current price, is a **precise** number (€1,488, not €1,500) and is a price you actually charged. Current price the same size as the reference or at most **1.25×** (PT-007).',
    'Use `<s>` with an accessible sentence: "Was €148, now €111". Saving as an absolute amount for high prices ("Save €300"), as a percentage for low ones.',
    'Red for the saving chip only on **deep discounts**; on a −5% it lowers perceived value (Kim & Jang 2022, PT-007).',
    'Pair the urgency with a **risk reversal in the same block**: free returns, refund window, free cancellation, with its duration (US-016).',
    'Coupon codes: show the code in mono, a **copy button ≥ 44 px** with a visible "Copied" state, and the expiry next to the code.',
    'At the end date the server removes the box and the price returns to the reference. A box that is merely hidden, or that comes back the next Monday, makes the reference false.'
  ],
  mistakes: [
    '"Limited time" with no date.',
    'A reference price that was never charged, or a weekend rate compared with a weekday rate (CMA hotel case).',
    'Scarcity and guarantee crammed into the same line so they contradict each other at a glance (US-014).',
    'Giant new price next to an unreadable struck price.'
  ],
  dp: 'Two lines are legal, not stylistic. **Reference price**: under the EU Omnibus Directive (2019/2161, new art. 6a of the Price Indication Directive) any announced price reduction must show as "prior price" the **lowest price applied in the previous 30 days**; a "was" price you never charged is a misleading action under the UCPD and DP-034 in the study. **Deadline**: a sale that is "ending" but restarts, or a permanent "end of season" sale (DP-035), falsely claims very limited availability, which UCPD Annex I point 7 bans outright; the UK DMCC Act 2024 keeps that blacklist and gives the CMA direct fining powers. The CMA hotel case targeted exactly these: discounts against irrelevant rates and offers that did not really end (Booking.com undertakings, paras 19–22).',
  principles: [
    { id: 'PR-002', name: 'Struck-through reference price ("was / now")', grade: 'A', note: 'Works for large plausible discounts, and the reference must be real.' },
    { id: 'PR-018', name: 'Visual congruence: smaller sale price', grade: 'B' },
    { id: 'SC-012', name: 'Short deadlines beat long deadlines (Shu & Gneezy 2010)', grade: 'B' },
    { id: 'SC-044', name: 'Expiring discount codes', grade: 'B', note: 'Inman & McAlister 1994: a second redemption peak just before expiry.' },
    { id: 'SC-031', name: 'Expiring bonus (fast action bonus)', grade: 'C' },
    { id: 'DP-034', name: 'Fictitious reference price ("was €199, now €99")', grade: 'A' }
  ],
  evidence: 'Aggarwal & Vaidyanathan 2003: short promotions accelerate purchase and reduce search for other deals. Krishna et al. 2002 meta-analysis (20 articles): a regular price as external reference raises perceived savings, even for implausible discounts, which is why regulators police it. Inman & McAlister 1994 (Nielsen coupon data): redemptions spike again just before expiry.',
  designRules: ['US-010', 'US-016', 'US-002', 'US-014', 'PT-007'],
  sources: [
    { label: 'Aggarwal & Vaidyanathan 2003, Journal of Consumer Behaviour', url: 'https://doi.org/10.1002/cb.116' },
    { label: 'HBR, Mind Your Pricing Cues', url: 'https://hbr.org/2003/09/mind-your-pricing-cues' },
    { label: 'CMA, Hotel booking sites to make major changes', url: 'https://www.gov.uk/government/news/hotel-booking-sites-to-make-major-changes-after-cma-probe' }
  ],
  checklist: [
    '**Reference price is the lowest price charged in the last 30 days, and the offer really ends on the stated date.**',
    'Discount, end date with time zone and CTA in one block; guarantee with duration right under the CTA.',
    'Struck price uses `<s>` with an accessible was/now sentence; current price ≤ 1.25× the reference.'
  ],
  variants: [
    {
      id: 'limited-offer-black-friday',
      name: 'Black Friday offer box',
      note: 'The dated seasonal box on a DTC home or PDP: headline offer, end date, clock, CTA, guarantee under it.',
      tags: ['DTC', 'e-commerce', 'seasonal'],
      html: `
<div class="lo1 cl-glow">
  <p class="lo1-k">{{icon:tag:regular}}Black Friday</p>
  <p class="lo1-h"><span class="cl-mark">30% off</span> every Halden wool blanket</p>
  <p class="lo1-when">{{icon:timer}}<span>Until Sunday 30 November, 23:59 CET · <span class="lo1-left cl-tnum" aria-hidden="true"></span></span></p>
  <a class="cl-btn lo1-btn" href="#">Shop the blankets {{icon:arrow-right:regular}}</a>
  <p class="lo1-rr">{{icon:arrow-counter-clockwise}}Free returns for 60 days, even on sale items</p>
</div>`,
      css: `
.lo1{max-width:420px;padding:var(--space-6) var(--space-5);border-radius:var(--radius-l);background-color:var(--ink);color:var(--paper);box-shadow:var(--shadow-2)}
[data-theme="dark"] .lo1{background-color:var(--surface-2);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line),var(--shadow-2)}
.lo1-k{display:inline-flex;align-items:center;gap:6px;margin:0 0 10px;padding:4px 10px;border-radius:var(--radius-pill);background:var(--lo1-red,var(--danger));color:#fff;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.lo1-k .cl-icon{font-size:14px;color:inherit}
[data-theme="dark"] .lo1{--lo1-red:color-mix(in oklch,var(--danger) 52%,black)}
.lo1-h{margin:0 0 8px;font:var(--display-weight) clamp(26px,4vw,34px)/1.05 var(--font-display);letter-spacing:var(--display-tracking)}
[data-theme="light"] .lo1 .cl-mark{background-image:linear-gradient(currentColor,currentColor)}
[data-theme="elegant"] .lo1 .cl-mark{color:color-mix(in oklch,var(--em) 55%,var(--paper))}
.lo1-when{display:flex;align-items:flex-start;gap:8px;margin:0 0 20px;font-size:14px;opacity:.88}
.lo1-when .cl-icon,.lo1-rr .cl-icon{font-size:17px;color:inherit}
.lo1-left{font-weight:700}
.lo1 .lo1-btn{display:flex;width:100%;background:var(--paper);color:var(--ink);box-shadow:none}
.lo1 .lo1-btn:hover{background:var(--surface-2)}
.lo1 .lo1-btn:focus-visible{outline-color:var(--paper)}
[data-theme="dark"] .lo1 .lo1-btn{background:var(--accent);color:var(--accent-ink);box-shadow:var(--shadow-accent)}
[data-theme="dark"] .lo1 .lo1-btn:hover{background:var(--accent-hover)}
.lo1-rr{display:flex;align-items:center;gap:6px;margin:12px 0 0;font-size:13px;opacity:.9}`,
      js: `
(() => {
  document.querySelectorAll('.lo1').forEach((root) => {
    // Demo: now + 3 d 6 h. Production: the fixed sale end (30 November 23:59 CET) from the server.
    const end = Date.now() + 78 * 3600e3;
    const el = root.querySelector('.lo1-left');
    const tick = () => {
      const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      el.textContent = Math.floor(s / 86400) + 'd ' + (Math.floor(s / 3600) % 24) + 'h ' + (Math.floor(s / 60) % 60) + 'm left';
      if (!s) { clearInterval(t); el.textContent = 'ended'; }
    };
    const t = setInterval(tick, 30000);
    tick();
  });
})();`
    },
    {
      id: 'limited-offer-strike-card',
      name: 'Product card with strikethrough',
      note: 'PT-007 done right: precise reference before the price, same-size current price, absolute saving and the end date on the card.',
      tags: ['e-commerce', 'card', 'pricing'],
      html: `
<article class="lo2">
  <div class="cl-product lo2-img">{{photo:p-coffee|Vela 2 espresso grinder with a bag of fresh beans}}</div>
  <div class="lo2-body">
    <p class="lo2-name">Vela 2 espresso grinder</p>
    <p class="lo2-price">
      <s class="lo2-was">€489</s>
      <span class="lo2-now cl-tnum">€389</span>
      <span class="lo2-save">{{icon:percent:regular}}Save €100</span>
    </p>
    <p class="cl-sr">Was €489, now €389.</p>
    <p class="lo2-ref">{{icon:info}}Lowest price in the last 30 days: €489</p>
    <p class="lo2-end">{{icon:calendar-blank}}Offer ends Monday 1 December</p>
    <a class="cl-btn lo2-btn" href="#">{{icon:shopping-cart:regular}} Add to basket</a>
  </div>
</article>`,
      css: `
.lo2{display:grid;grid-template-columns:minmax(0,160px) 1fr;gap:20px;max-width:520px;padding:16px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-1)}
.lo2-img{align-self:start}
.lo2-name{margin:0 0 8px;font:var(--display-weight) 19px/1.2 var(--font-display);color:var(--ink)}
.lo2-price{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin:0}
.lo2-was{font:500 20px/1 var(--font-text);color:var(--ink-2);text-decoration-thickness:1.5px}
.lo2-now{font:var(--display-weight) 24px/1 var(--font-display);color:var(--ink)}
.lo2-save{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:var(--radius-s);background:var(--positive-soft);color:var(--positive-ink);font-size:13px;font-weight:700}
.lo2-save .cl-icon{font-size:13px;color:inherit}
.lo2-ref,.lo2-end{display:flex;align-items:center;gap:6px}
.lo2-ref{margin:8px 0 4px;font-size:12px;color:var(--ink-2)}
.lo2-ref .cl-icon{font-size:14px;color:var(--ink-3)}
.lo2-end .cl-icon{font-size:15px;color:inherit}
.lo2-end{margin:0 0 14px;font-size:13px;font-weight:600;color:var(--danger-ink)}
.lo2-btn{min-height:48px;padding:0 20px}
@media (max-width:440px){.lo2{grid-template-columns:1fr}.lo2-img{max-width:180px}}`
    },
    {
      id: 'limited-offer-coupon',
      name: 'Coupon with copy button',
      note: 'The welcome or newsletter coupon: dashed ticket, mono code, a real copy button with a live "Copied" state, expiry beside the code.',
      tags: ['e-commerce', 'coupon', 'JS'],
      html: `
<div class="lo3">
  <div class="lo3-left">
    <p class="lo3-amt cl-tnum">15% off</p>
    <p class="lo3-what">your first order of loose-leaf tea</p>
  </div>
  <div class="lo3-right">
    <p class="lo3-lbl" id="lo3-lbl">Your code</p>
    <div class="lo3-row">
      <code class="lo3-code" aria-labelledby="lo3-lbl">STEEP15</code>
      <button class="lo3-copy" type="button">{{icon:copy-simple:regular}}<span class="lo3-copy-t">Copy code</span></button>
    </div>
    <p class="lo3-exp">{{icon:calendar-blank}}Valid until 7 December, one use per customer</p>
    <p class="lo3-status cl-sr" role="status" aria-live="polite"></p>
  </div>
</div>`,
      css: `
.lo3{display:flex;flex-wrap:wrap;max-width:560px;border:1.5px dashed var(--hairline);border-radius:var(--radius-m);background:var(--accent-soft);overflow:hidden}
.lo3-left{flex:1 1 180px;padding:20px;border-right:1.5px dashed var(--hairline)}
.lo3-amt{margin:0;font:var(--display-weight) 34px/1 var(--font-display);color:var(--ink);letter-spacing:var(--display-tracking)}
.lo3-what{margin:6px 0 0;font-size:14px;color:var(--ink-2)}
.lo3-right{flex:1 1 240px;padding:20px;background:var(--surface)}
.lo3-lbl{margin:0 0 6px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}
.lo3-row{display:flex;gap:8px;flex-wrap:wrap}
.lo3-code{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:var(--radius-s);background:var(--surface-2);font:600 18px/1 var(--font-mono);letter-spacing:.12em;color:var(--ink)}
.lo3-copy{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:0;border-radius:var(--radius-btn);background:var(--accent);color:var(--accent-ink);font-weight:700;cursor:pointer}
.lo3-copy:hover{background:var(--accent-hover)}
.lo3-copy:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.lo3-copy .cl-icon{color:inherit;font-size:17px}
.lo3-copy[data-done]{background:var(--positive-soft);color:var(--positive-ink);box-shadow:inset 0 0 0 1px var(--positive)}
.lo3-exp{display:flex;align-items:center;gap:6px;margin:10px 0 0;font-size:13px;color:var(--ink-2)}
.lo3-exp .cl-icon{font-size:15px}
@media (max-width:480px){.lo3-left{border-right:0;border-bottom:1.5px dashed var(--hairline)}}`,
      js: `
(() => {
  document.querySelectorAll('.lo3').forEach((root) => {
    const btn = root.querySelector('.lo3-copy');
    const code = root.querySelector('.lo3-code').textContent.trim();
    const status = root.querySelector('.lo3-status');
    const label = root.querySelector('.lo3-copy-t');
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(code); } catch (e) {
        const r = document.createRange(); r.selectNodeContents(root.querySelector('.lo3-code'));
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      }
      label.textContent = 'Copied'; btn.setAttribute('data-done', '');
      status.textContent = 'Code ' + code + ' copied to clipboard';
      setTimeout(() => { label.textContent = 'Copy code'; btn.removeAttribute('data-done'); }, 2500);
    });
  });
})();`
    },
    {
      id: 'limited-offer-bonus-expiring',
      name: 'Expiring fast-action bonus',
      note: 'Hormozi-style bonus card on a sales page: what the bonus is worth, the exact moment it is removed, and that the core offer stays.',
      tags: ['info product', 'sales page', 'direct response'],
      html: `
<div class="lo4 cl-feature">
  <div class="lo4-tag">{{icon:hourglass-medium}}Bonus for the first 72 hours</div>
  <div class="lo4-in">
    <span class="cl-icon-tile lo4-icon" aria-hidden="true">{{icon:gift}}</span>
    <div>
      <p class="lo4-h">Two live portfolio reviews with Dana Ruiz</p>
      <p class="lo4-p">Two 30-minute calls where Dana reviews your case studies line by line. Normally sold at £180.</p>
      <p class="lo4-end">{{icon:clock}}<span><strong>Removed Thursday 20 November at 12:00 GMT.</strong> The course itself stays at £390.</span></p>
    </div>
  </div>
  <a class="cl-btn lo4-btn" href="#">Join with both bonus calls {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.lo4{max-width:560px;border:1px solid var(--hairline);border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-2)}
.lo4-tag{display:flex;align-items:center;gap:8px;padding:9px 16px;border-radius:var(--radius-m) var(--radius-m) 0 0;background:var(--warn-soft);color:var(--warn-ink);font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;border-bottom:1px solid var(--hairline)}
.lo4-tag .cl-icon{font-size:17px;color:inherit}
.lo4-in{display:flex;gap:16px;padding:20px 20px 4px}
.lo4-icon{font-size:19px}
.lo4-h{margin:0 0 6px;font:var(--display-weight) 19px/1.25 var(--font-display);color:var(--ink)}
.lo4-p{margin:0 0 10px;font-size:15px;color:var(--ink-2)}
.lo4-end{display:flex;align-items:flex-start;gap:8px;margin:0;font-size:14px;color:var(--ink)}
.lo4-end .cl-icon{margin-top:1px;font-size:17px}
.lo4-btn{display:flex;margin:16px 20px 20px}
@media (max-width:420px){.lo4-in{flex-direction:column}}`
    },
    {
      id: 'limited-offer-launch-price',
      name: 'Launch-week price for SaaS',
      note: 'For a new SaaS: launch price vs list price (the future price, not struck), the week it ends, and a yearly lock.',
      tags: ['SaaS', 'launch', 'pricing'],
      html: `
<div class="lo5 cl-spot">
  <div class="lo5-head">
    <span class="lo5-pill">{{icon:rocket-launch:regular}}Launch week</span>
    <span class="lo5-end">{{icon:calendar-blank}}Ends Friday 28 November</span>
  </div>
  <div class="lo5-prices">
    <div class="lo5-now"><span class="lo5-amt cl-tnum">$12</span><span class="lo5-per">per seat / month</span></div>
    <div class="lo5-later"><span>From 29 Nov</span><strong class="cl-tnum">$18</strong></div>
  </div>
  <p class="lo5-lock">{{icon:lock-simple}}<span>Sign up this week and keep $12 for as long as you stay subscribed.</span></p>
  <a class="cl-btn lo5-btn" href="#">Start a 14-day trial at $12 {{icon:arrow-right:regular}}</a>
  <p class="lo5-rr">No card needed for the trial. Cancel in two clicks.</p>
</div>`,
      css: `
.lo5{max-width:420px;padding:var(--space-5);border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-2)}
.lo5-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:16px}
.lo5-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:var(--radius-pill);background:var(--accent);color:var(--accent-ink);font-size:12px;font-weight:700}
.lo5-pill .cl-icon{font-size:14px;color:inherit}
.lo5-end{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:var(--ink)}
.lo5-end .cl-icon{font-size:16px}
.lo5-prices{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-bottom:16px;border-bottom:1px solid var(--line)}
.lo5-now{display:flex;flex-direction:column}
.lo5-amt{font:var(--display-weight) 48px/1 var(--font-display);color:var(--ink);letter-spacing:var(--display-tracking)}
.lo5-per{font-size:13px;color:var(--ink-2)}
.lo5-later{display:flex;flex-direction:column;align-items:flex-end;font-size:12px;color:var(--ink-2)}
.lo5-later strong{font:var(--display-weight) 22px/1.1 var(--font-display);color:var(--ink-2)}
.lo5-lock{display:flex;align-items:flex-start;gap:8px;margin:14px 0 16px;font-size:14px;color:var(--ink)}
.lo5-lock .cl-icon{margin-top:1px;font-size:17px}
.lo5-btn{display:flex;width:100%}
.lo5-rr{margin:10px 0 0;font-size:13px;color:var(--ink-2);text-align:center}`
    },
    {
      id: 'limited-offer-scarcity-risk',
      name: 'Scarcity + risk reversal block',
      note: 'US-016 literally: the scarcity line above the CTA in urgency colour, the free-cancellation line below it in green, both with dates.',
      tags: ['travel', 'hotel', 'booking'],
      html: `
<div class="lo6">
  <div class="cl-photo lo6-img" data-label="Hotel Marea · Cala Ratjada">{{photo:s-hotel|Deluxe double room with a sea-view balcony at Hotel Marea}}</div>
  <div class="lo6-top">
    <div>
      <p class="lo6-room">Deluxe double, sea view</p>
      <p class="lo6-dates">{{icon:calendar-blank}}3 nights · 12–15 March · 2 adults</p>
    </div>
    <div class="lo6-price"><s>€642</s><strong class="cl-tnum">€498</strong><span>total incl. taxes</span></div>
  </div>
  <p class="cl-sr">Was €642, now €498 for 3 nights.</p>
  <p class="lo6-scar">{{icon:hourglass-medium}}Early-spring rate ends 31 January · only 2 rooms left at this price on our site</p>
  <a class="cl-btn lo6-btn" href="#">Reserve this room {{icon:arrow-right:regular}}</a>
  <p class="lo6-rr">{{icon:shield-check}}Free cancellation until 9 March · pay at the hotel</p>
</div>`,
      css: `
.lo6{max-width:480px;padding:var(--space-5);border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-1)}
.lo6-img{aspect-ratio:16/7;margin:0 0 16px}
.lo6-top{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:16px}
.lo6-room{margin:0;font:var(--display-weight) 18px/1.2 var(--font-display);color:var(--ink)}
.lo6-dates{display:flex;align-items:center;gap:6px;margin:4px 0 0;font-size:14px;color:var(--ink-2)}
.lo6-dates .cl-icon{font-size:16px}
.lo6-price{display:grid;justify-items:end;text-align:right}
.lo6-price s{font-size:15px;color:var(--ink-2)}
.lo6-price strong{font:var(--display-weight) 26px/1.1 var(--font-display);color:var(--ink)}
.lo6-price span{font-size:12px;color:var(--ink-2)}
.lo6-scar{display:flex;align-items:flex-start;gap:8px;margin:0 0 10px;font-size:14px;font-weight:600;color:var(--danger-ink)}
.lo6-scar .cl-icon,.lo6-rr .cl-icon{margin-top:1px;font-size:17px;color:inherit}
.lo6-btn{display:flex;width:100%}
.lo6-rr{display:flex;align-items:flex-start;gap:8px;margin:10px 0 0;font-size:14px;color:var(--positive-ink)}
@media (max-width:420px){.lo6-price{justify-items:start;text-align:left}}`
    },
    {
      id: 'limited-offer-tiered-discount',
      name: 'Stepped discount by date',
      note: 'Progressive sale "−30% until Friday, then −20%": the current step highlighted, the next steps visible, so the urgency is honest and dated.',
      tags: ['e-commerce', 'seasonal', 'timeline'],
      html: `
<div class="lo7">
  <p class="lo7-h">Garden furniture sale: <span class="cl-mark">the earlier you order, the more you save</span></p>
  <ol class="lo7-steps">
    <li class="lo7-step lo7-on cl-feature"><span class="lo7-pct cl-tnum">−30%</span><span class="lo7-d">{{icon:calendar-check}}until Fri 21 Nov</span><span class="lo7-now">{{icon:lightning:fill}}Now</span></li>
    <li class="lo7-step"><span class="lo7-pct cl-tnum">−20%</span><span class="lo7-d">{{icon:calendar-blank}}22–28 Nov</span></li>
    <li class="lo7-step"><span class="lo7-pct cl-tnum">−10%</span><span class="lo7-d">{{icon:calendar-blank}}29 Nov–5 Dec</span></li>
  </ol>
  <a class="cl-btn lo7-btn" href="#">Shop at −30% this week {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.lo7{max-width:600px}
.lo7-h{margin:0 0 16px;font:var(--display-weight) clamp(19px,2.6vw,23px)/1.2 var(--font-display);color:var(--ink)}
.lo7-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:0 0 18px;padding:0;list-style:none}
.lo7-step{position:relative;display:flex;flex-direction:column;gap:2px;padding:14px 16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink-2)}
.lo7-pct{font:var(--display-weight) 28px/1 var(--font-display);color:var(--ink-3)}
.lo7-d{display:flex;align-items:center;gap:6px;font-size:13px}
.lo7-d .cl-icon{font-size:15px;color:inherit}
.lo7-on .lo7-d .cl-icon{color:var(--icon)}
.lo7-on{border-color:var(--hairline);background:var(--accent-soft);color:var(--ink);box-shadow:var(--shadow-1)}
.lo7-on .lo7-pct{color:var(--ink)}
.lo7-now{display:inline-flex;align-items:center;gap:4px;align-self:flex-start;margin-top:8px;padding:2px 8px;border-radius:var(--radius-pill);background:var(--accent);color:var(--accent-ink);font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
.lo7-now .cl-icon{font-size:12px;color:inherit}`
    },
    {
      id: 'limited-offer-editorial',
      name: 'Editorial offer note',
      note: 'A quiet, letter-like offer for premium services (a photographer, an architect) where a loud sale box would cheapen the brand.',
      tags: ['services', 'premium', 'editorial'],
      html: `
<aside class="lo8">
  <div class="cl-frame lo8-fig"><div class="cl-photo">{{photo:f-woman-6|Marta Lind, family portrait photographer in Bath}}</div></div>
  <div class="lo8-txt">
  <p class="lo8-k">{{icon:calendar-check}}Winter booking window</p>
  <p class="lo8-p">Families who book a spring portrait session <em class="cl-mark">before 15 December</em> receive the printed linen album, normally <span class="lo8-n cl-tnum">£240</span>, at no charge.</p>
  <p class="lo8-sig">Sessions from £650 · Marta Lind Photography, Bath</p>
  <a class="lo8-link" href="#">Check spring dates {{icon:arrow-right:regular}}</a>
  </div>
</aside>`,
      css: `
.lo8{display:grid;grid-template-columns:minmax(0,150px) 1fr;gap:28px;align-items:start;max-width:640px;padding:28px 0 24px;border-top:1px solid var(--hairline);border-bottom:1px solid var(--line)}
.lo8-fig .cl-photo{aspect-ratio:4/5}
@media (max-width:480px){.lo8{grid-template-columns:1fr;gap:18px}.lo8-fig{max-width:160px}}
.lo8-k{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-2)}
.lo8-k .cl-icon{font-size:16px}
.lo8-p{margin:0 0 14px;font:var(--display-weight) clamp(20px,2.6vw,25px)/1.4 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.lo8-p em{font-style:italic}
.lo8-sig{margin:0 0 14px;font-size:14px;color:var(--ink-2)}
.lo8-link{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:var(--ink);font-weight:600;text-decoration:none;border-bottom:1px solid var(--hairline)}
.lo8-link .cl-icon{color:var(--icon);transition:transform .3s var(--ease-out)}
.lo8-link:hover .cl-icon{transform:translateX(3px)}
.lo8-link:focus-visible{outline:3px solid var(--accent);outline-offset:3px}`
    },
    {
      id: 'limited-offer-bundle',
      name: 'Bundle deal in the buy box',
      note: 'Dense e-commerce buy box: a selectable bundle row with the precise saving and the date it ends, next to the single item.',
      tags: ['e-commerce', 'PDP', 'dense'],
      html: `
<fieldset class="lo9">
  <legend class="lo9-lg">Choose your pack</legend>
  <div class="lo9-prod"><div class="cl-product lo9-img">{{photo:p-serum|Nightly retinal serum, 30 ml dropper bottle}}</div><p class="lo9-pn">Nightly retinal serum · 30 ml</p></div>
  <label class="lo9-opt">
    <input type="radio" name="lo9" value="1">
    <span class="lo9-t">1 bottle, 30 days</span>
    <span class="lo9-p cl-tnum">€34.90</span>
  </label>
  <label class="lo9-opt cl-feature">
    <input type="radio" name="lo9" value="3" checked>
    <span class="lo9-t">3 bottles, 90 days<span class="lo9-deal">{{icon:tag}}Winter bundle · until 4 Jan</span></span>
    <span class="lo9-p cl-tnum"><s>€104.70</s> €83.70</span>
  </label>
  <p class="lo9-note">{{icon:truck}}You save €21.00 on the 3-pack. Free shipping on both.</p>
  <button class="cl-btn lo9-btn" type="button">{{icon:shopping-cart:regular}} Add to cart</button>
</fieldset>`,
      css: `
.lo9{max-width:420px;margin:0;padding:0;border:0;display:grid;gap:8px}
.lo9-lg{padding:0;margin-bottom:8px;font-weight:700;color:var(--ink)}
.lo9-prod{display:flex;align-items:center;gap:12px;margin-bottom:4px}
.lo9-img{width:64px;flex:none}
.lo9-pn{margin:0;font-size:14px;color:var(--ink-2)}
.lo9-opt{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px;min-height:56px;padding:10px 14px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);cursor:pointer}
.lo9-opt:has(input:checked){border-color:var(--hairline);background:var(--accent-soft);box-shadow:var(--shadow-1)}
.lo9-opt:not(:has(input:checked))::before{display:none}
.lo9-opt input{width:20px;height:20px;accent-color:var(--accent);margin:0}
.lo9-opt:focus-within{outline:3px solid var(--ink);outline-offset:2px}
.lo9-t{display:flex;flex-direction:column;font-size:15px;color:var(--ink)}
.lo9-deal{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:700;color:var(--danger-ink)}
.lo9-deal .cl-icon{font-size:13px;color:inherit}
.lo9-p{font-weight:700;color:var(--ink);text-align:right;white-space:nowrap}
.lo9-p s{display:block;font-weight:400;font-size:12px;color:var(--ink-2)}
.lo9-note{display:flex;align-items:center;gap:6px;margin:4px 0;font-size:13px;color:var(--ink-2)}
.lo9-note .cl-icon{font-size:16px}
.lo9-btn{width:100%;font-size:16px;cursor:pointer}`
    },
    {
      id: 'limited-offer-fake-reference',
      name: 'Permanent sale, fake reference (DP)',
      note: 'The catalogued pattern: "was" price never charged, a "−70% today only" that is there every day. Shown to recognise it.',
      tags: ['dark pattern', 'e-commerce'],
      dp: 'Fictitious reference price (DP-034) plus permanent sale (DP-035). The "€299" was never charged and the "today only" banner runs every day. In the EU the Omnibus Directive requires the prior price to be the lowest of the last 30 days, so this is unlawful as soon as it is published; "today only" when it is not is a UCPD Annex I point 7 practice. The CMA case targeted discounts against irrelevant reference rates. Fix: real 30-day reference, a real end date, and remove the box when it ends.',
      html: `
<div class="lo10">
  <p class="lo10-flash">{{icon:fire:fill}}Today only! −70%</p>
  <p class="lo10-name">Cordless neck massager</p>
  <p class="lo10-price"><s>€299.00</s> <strong class="cl-tnum">€89.00</strong></p>
  <a class="lo10-btn" href="#">Buy before it is gone</a>
  <p class="lo10-flag">{{icon:warning}}<span>Flag: no date, a reference never charged, and the same banner every day of the year.</span></p>
</div>`,
      css: `
.lo10{--lo10-red:var(--danger);max-width:320px;padding:var(--space-5);border:1px dashed var(--danger);border-radius:var(--radius-m);background:var(--surface);text-align:center}
[data-theme="dark"] .lo10{--lo10-red:color-mix(in oklch,var(--danger) 52%,black)}
.lo10-flash{display:inline-flex;align-items:center;gap:6px;margin:0 0 10px;padding:6px 14px;border-radius:var(--radius-pill);background:var(--lo10-red);color:#fff;font-weight:700;text-transform:uppercase;letter-spacing:.04em}
.lo10-flash .cl-icon{font-size:16px;color:inherit}
.lo10-name{margin:0;font-weight:600;color:var(--ink)}
.lo10-price{margin:8px 0 14px}
.lo10-price s{font-size:14px;color:var(--ink-2)}
.lo10-price strong{font:var(--display-weight) 40px/1 var(--font-display);color:var(--danger-ink)}
.lo10-btn{display:flex;justify-content:center;align-items:center;min-height:50px;border-radius:var(--radius-btn);background:var(--lo10-red);color:#fff;font-weight:700;text-decoration:none}
.lo10-btn:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.lo10-flag{display:flex;align-items:flex-start;gap:6px;margin:12px 0 0;font-size:12px;color:var(--ink-2);text-align:left}
.lo10-flag .cl-icon{font-size:15px;color:var(--danger-ink)}`
    }
  ]
});
