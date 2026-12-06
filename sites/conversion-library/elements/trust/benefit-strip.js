(() => {

  CL.element({
    id: 'benefit-strip',
    family: 'trust',
    name: 'Benefit and reassurance strip',
    summary: 'A row of 3–5 short reassurance chips (free shipping, free returns, warranty, pay in 3, made in, support time) near the price or across the top bar.',
    what: 'The strip answers the logistics doubts that kill a purchase after the product is already wanted: extra costs, returns, warranty, how to pay, who answers if something breaks. DTC brands like Ridge and AG1 put the strongest one in the top bar; e-commerce product pages repeat 3–4 of them right under the buy button.',
    use: [
      'E-commerce and DTC: under the add-to-cart button, in the cart and in a top bar (US-009).',
      'When your policy is genuinely better than the category default (free returns, long warranty, fast dispatch).',
      'Services and SaaS: response time, no lock-in, data export, local support.'
    ],
    avoid: [
      'Chips that state the legal minimum as a perk (a 2-year warranty is the EU legal guarantee: say "2-year warranty included", do not imply it is a bonus only you give).',
      'More than 5 items: the strip turns into a badge wall and none of them is read.',
      'Conditions that change the meaning (free shipping only over €80) hidden behind the chip: put the threshold in the chip.'
    ],
    placement: 'PDP: **8–16 px** under the buy button, 3–4 items, icon **18–20 px** + 13–14 px text. Top bar: **32–44 px** tall, **one message** (or a slow rotation of 2 at ≥ 5 s, paused on hover/focus), contrast ≥ 4.5:1 (US-009). Cart and checkout: returns and delivery date in one line beside the pay button (FC-016).',
    rules: [
      '**3–5 items max**, each 2–5 words with the number in it: "Free returns, 30 days", "Ships in 48 h", "2-year warranty".',
      'Put the **condition inside the chip** when there is one: "Free shipping over €60", not "Free shipping*".',
      'Lead with the worry your buyers actually have: Baymard lists extra costs **40%**, slow delivery **20%**, returns **13%** among abandonment causes.',
      'Icon + text, never icon alone; icons simple and consistent (one stroke weight).',
      'Top bar: one message per bar, 13–14 px, closable or rotating at **≥ 5 s** with pause on hover/focus; must not push the mobile headline below Y 300 (US-009).',
      'Show "Pay in 3" **next to** the full price, never instead of it (DP-040).',
      'Each chip links to the policy (returns page, warranty terms) or opens it in place.'
    ],
    mistakes: [
      'Six or more chips that wrap into three lines on mobile.',
      'Top bar + cookie banner + double nav eating half of the mobile viewport.',
      '"Free shipping" in the strip and a shipping fee that appears only at checkout (drip pricing).',
      'Vague promises with no number: "Fast delivery", "Great support".'
    ],
    principles: [
      { id: 'RR-012', name: 'Free returns', grade: 'B', note: 'Bower & Maxham 2012: customers who pay for returns cut later spend by 75–100%.' },
      { id: 'RR-013', name: 'Free shipping and the zero-price effect', grade: 'B', note: 'Shampanier, Mazar & Ariely 2007: share jumps from 27% to 69% when a price becomes zero.' },
      { id: 'RR-011', name: 'Return policy leniency', grade: 'A' },
      { id: 'RR-017', name: 'Guarantees and warranties as quality signals', grade: 'B' },
      { id: 'AU-040', name: 'Visible return policy', grade: 'C' },
      { id: 'DP-040', name: 'BNPL as a purchase nudge', grade: 'B', note: 'Show instalments next to the full price, never in place of it.' }
    ],
    evidence: 'Baymard cart abandonment (excluding "just browsing"): extra costs too high **40%**, delivery too slow **20%**, unsatisfactory returns policy **13%**. Bower & Maxham 2012 (J. Marketing, 4-year field data): customers who paid for their own return cut post-return spend by **75–100%** within two years; with free returns spend went up. Shampanier, Mazar & Ariely 2007: Hershey\'s share rose from **27% to 69%** when its price dropped to zero.',
    designRules: ['US-009', 'SP-017', 'FC-016', 'CTA-010'],
    sources: [
      { label: 'Baymard, Cart abandonment rate statistics', url: 'https://baymard.com/lists/cart-abandonment-rate' },
      { label: 'Bower & Maxham 2012, Return Shipping Policies of Online Retailers, J. Marketing', url: 'https://doi.org/10.1509/jm.10.0419' },
      { label: 'Shampanier, Mazar & Ariely 2007, Zero as a Special Price', url: 'https://web.mit.edu/ariely/www/MIT/Papers/zero.pdf' }
    ],
    checklist: [
      '**3–5 chips with numbers and conditions inside the text, 8–16 px under the buy button.**',
      'Top bar carries one message and does not push the mobile H1 below Y 300.',
      'Pay-in-3 shown next to the full price, not instead.'
    ],
    variants: [
      {
        id: 'benefit-strip-pdp-row',
        name: 'Under the buy button',
        note: 'The PDP default: four icon + text items in a 2×2 grid right below add-to-cart.',
        tags: ['e-commerce', 'PDP'],
        html: `
<div class="bs1">
  <p class="bs1-price">€89.00 <span>incl. VAT</span></p>
  <button class="cl-btn bs1-btn" type="button">Add to bag {{icon:arrow-right:regular}}</button>
  <ul class="bs1-list">
    <li>{{icon:truck}}<span><strong>Free shipping</strong> over €60</span></li>
    <li>{{icon:arrow-counter-clockwise}}<span><strong>Free returns</strong>, 30 days</span></li>
    <li>{{icon:shield-check}}<span><strong>2-year warranty</strong> included</span></li>
    <li>{{icon:clock}}<span>Order by 2pm, <strong>ships today</strong></span></li>
  </ul>
</div>`,
        css: `
.bs1{max-width:400px}
.bs1-price{margin:0 0 12px;color:var(--ink);font:var(--display-weight) 26px/1 var(--font-display)}
.bs1-price span{font:400 13px var(--font-text);color:var(--ink-2)}
.bs1-btn{width:100%;font-size:16px;cursor:pointer}
.bs1-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px 16px;margin:14px 0 0;padding:0;list-style:none;font-size:13px;color:var(--ink-2)}
.bs1-list li{display:flex;align-items:center;gap:8px}
.bs1-list .cl-icon{font-size:18px}
.bs1-list strong{color:var(--ink)}`
      },
      {
        id: 'benefit-strip-topbar-rotate',
        name: 'Ridge-style top bar',
        note: 'Full-width bar above the nav with the risk-reversal promises, one at a time on mobile with a 6 s rotation that pauses on hover/focus.',
        tags: ['DTC', 'top bar', 'mobile'],
        bleed: true,
        html: `
<div class="bs2" role="region" aria-label="Store promises">
  <ul class="bs2-list" aria-live="off">
    <li class="bs2-on"><a href="#">{{icon:arrow-counter-clockwise}}99-day risk-free trial</a></li>
    <li><a href="#">{{icon:shield-check}}Lifetime warranty</a></li>
    <li><a href="#">{{icon:truck}}Free shipping on all orders</a></li>
  </ul>
</div>
<div class="bs2-nav" aria-hidden="true"><span class="cl-logo" data-style="4">Ridgeline</span><i></i><i></i><i></i></div>`,
        css: `
.bs2{background:var(--ink);color:var(--paper)}
.bs2-list{display:flex;justify-content:center;gap:40px;margin:0;padding:0 16px;list-style:none;min-height:44px;align-items:center;font:600 12px/1 var(--font-text);text-transform:uppercase;letter-spacing:.1em}
.bs2-list a{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:inherit;text-decoration:none}
.bs2-list .cl-icon{font-size:16px;color:inherit;opacity:.85}
.bs2-list a:hover{text-decoration:underline;text-underline-offset:3px}
.bs2-list a:focus-visible{outline:2px solid currentColor;outline-offset:2px}
.bs2-nav{background:var(--paper);display:flex;align-items:center;gap:20px;padding:18px clamp(16px,4vw,40px);border-bottom:1px solid var(--line)}
.bs2-nav .cl-logo{color:var(--ink);margin-right:auto}
.bs2-nav i{display:block;width:56px;height:10px;border-radius:var(--radius-s);background:var(--surface-2)}
@media (max-width:640px){.bs2-list li{display:none}.bs2-list li.bs2-on{display:block}.bs2-nav i:nth-child(n+3){display:none}}`,
        js: `
const root = document.querySelector('.bs2');
const items = [...root.querySelectorAll('li')];
let i = 0, paused = false;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
root.addEventListener('mouseenter', () => paused = true);
root.addEventListener('mouseleave', () => paused = false);
root.addEventListener('focusin', () => paused = true);
root.addEventListener('focusout', () => paused = false);
if (!reduce) setInterval(() => {
  if (paused) return;
  items[i].classList.remove('bs2-on');
  i = (i + 1) % items.length;
  items[i].classList.add('bs2-on');
}, 6000);`
      },
      {
        id: 'benefit-strip-band-columns',
        name: 'Band under the hero',
        note: 'AG1-style full-width band: 4 columns with icon, a bold promise and one line of detail. Stacks to 2×2 on mobile.',
        tags: ['DTC', 'section', 'homepage'],
        bleed: true,
        html: `
<section class="bs3 cl-glow" aria-label="Why order from us">
  <ul class="bs3-g">
    <li><span class="cl-icon-tile">{{icon:truck}}</span><strong>Free delivery</strong><span>On every subscription, EU-wide</span></li>
    <li><span class="cl-icon-tile">{{icon:arrow-counter-clockwise}}</span><strong>90-day money back</strong><span>Even on an empty pouch</span></li>
    <li><span class="cl-icon-tile">{{icon:calendar-check}}</span><strong>Skip or pause</strong><span>Any month, from your account</span></li>
    <li><span class="cl-icon-tile">{{icon:chat-circle-text}}</span><strong>Nutritionist chat</strong><span>Replies in under 4 hours</span></li>
  </ul>
</section>`,
        css: `
.bs3{background-color:var(--surface);border-block:1px solid var(--line);padding:clamp(20px,4vw,36px) clamp(16px,4vw,40px)}
.bs3-g{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;max-width:1080px;margin:0 auto;padding:0;list-style:none}
.bs3-g li{display:grid;gap:4px;justify-items:start;font-size:14px;color:var(--ink-2)}
.bs3-g .cl-icon-tile{font-size:15px;margin-bottom:10px}
.bs3-g strong{font:var(--display-weight) 17px/1.2 var(--font-display);color:var(--ink)}
@media (max-width:760px){.bs3-g{grid-template-columns:1fr 1fr}}`
      },
      {
        id: 'benefit-strip-cart-progress',
        name: 'Cart with free-shipping progress',
        note: 'Drawer cart: a progress bar to the free-shipping threshold (US-009 variant) and two policy chips under the checkout button.',
        tags: ['e-commerce', 'cart'],
        html: `
<aside class="bs4" aria-label="Your bag">
  <p class="bs4-msg" role="status" aria-live="polite">{{icon:truck}} You're <strong>€12.00</strong> away from free shipping</p>
  <div class="bs4-bar" role="progressbar" aria-label="Progress to free shipping" aria-valuemin="0" aria-valuemax="60" aria-valuenow="48"><span style="width:80%"></span></div>
  <div class="bs4-item"><div class="cl-product">{{photo:p-serum|Hydrating face serum in an amber dropper bottle}}</div><p><strong>Hydrating serum, 30 ml</strong><span>Qty 2 · €48.00</span></p></div>
  <button class="cl-btn bs4-btn" type="button">{{icon:lock-simple:regular}} Checkout · €48.00</button>
  <p class="bs4-chips"><span>{{icon:arrow-counter-clockwise}} Free returns, 30 days</span><span>{{icon:truck}} Arrives Thu 19 Nov</span></p>
</aside>`,
        css: `
.bs4{max-width:380px;padding:18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.bs4-msg{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:14px;color:var(--ink-2)}
.bs4-msg .cl-icon{font-size:18px}
.bs4-msg strong{margin-inline:-.15em}
.bs4-msg strong{color:var(--ink)}
.bs4-bar{height:8px;border-radius:var(--radius-pill);background:var(--surface-2);overflow:hidden}
.bs4-bar span{display:block;height:100%;background:var(--positive);border-radius:inherit}
.bs4-item{display:flex;gap:12px;align-items:center;margin:16px 0;padding:12px 0;border-block:1px solid var(--line)}
.bs4-item .cl-product{width:64px;flex:none}
.bs4-item p{margin:0;display:grid;gap:2px;font-size:14px;color:var(--ink)}
.bs4-item span{color:var(--ink-2);font-size:13px}
.bs4-btn{width:100%;font-size:16px;cursor:pointer}
.bs4-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin:10px 0 0;font-size:13px;color:var(--ink-2)}
.bs4-chips span{display:inline-flex;align-items:center;gap:5px}
.bs4-chips .cl-icon{font-size:15px}`
      },
      {
        id: 'benefit-strip-pills',
        name: 'Pill chips, dense listing',
        note: 'Marketplace / category page: tinted pills under the price on a product card, two chips max to keep the card scannable.',
        tags: ['e-commerce', 'listing', 'dense'],
        html: `
<div class="bs5">
  <article class="bs5-c"><div class="cl-product">{{photo:p-coffee|Espresso cup on a saucer}}</div><h3>Espresso cup set, 4 pcs</h3><p class="bs5-p">€34.90</p><p class="bs5-chips"><span class="bs5-g">{{icon:truck}}Free delivery</span><span>{{icon:map-pin}}Made in Faenza</span></p></article>
  <article class="bs5-c"><div class="cl-product">{{photo:p-watch|Field watch with a leather strap}}</div><h3>Field watch, 38 mm</h3><p class="bs5-p">€59.00</p><p class="bs5-chips"><span class="bs5-g">{{icon:truck}}Free delivery</span><span>{{icon:credit-card}}Pay in 3 × €19.67</span></p></article>
  <article class="bs5-c"><div class="cl-product">{{photo:p-sneaker|White canvas sneaker, side view}}</div><h3>Canvas sneaker, white</h3><p class="bs5-p">€42.00</p><p class="bs5-chips"><span>{{icon:package}}Ships in 48 h</span><span>{{icon:arrow-counter-clockwise}}Free returns</span></p></article>
</div>`,
        css: `
.bs5{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:18px;max-width:640px}
.bs5-c h3{margin:10px 0 2px;font:600 14px/1.3 var(--font-text);color:var(--ink)}
.bs5-p{margin:0 0 8px;font-weight:700;color:var(--ink)}
.bs5-chips{display:flex;flex-wrap:wrap;gap:4px;margin:0}
.bs5-chips span{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:var(--radius-pill);background:var(--surface-2);font-size:12px;color:var(--ink-2)}
.bs5-chips .cl-icon{font-size:13px}
.bs5-chips .bs5-g{background:var(--positive-soft);color:var(--positive-ink)}
.bs5-chips .bs5-g .cl-icon{color:inherit}`
      },
      {
        id: 'benefit-strip-editorial-ledger',
        name: 'Editorial ledger',
        note: 'Quiet luxury / heritage brands: no icons, serif statements separated by hairlines, like a printed colophon.',
        tags: ['luxury', 'editorial', 'fashion'],
        html: `
<dl class="bs6">
  <div><dt>Made in</dt><dd>Biella, Italy, by Lanificio Sella</dd></div>
  <div><dt>Delivery</dt><dd>Complimentary, 2–3 working days</dd></div>
  <div><dt>Returns</dt><dd>Within 30 days, collected from your door</dd></div>
  <div><dt>Repairs</dt><dd>Free for the first 5 years</dd></div>
</dl>`,
        css: `
.bs6{display:grid;margin:0;max-width:560px;border-top:1px solid var(--hairline)}
.bs6 div{display:grid;grid-template-columns:120px 1fr;gap:16px;padding:12px 0;border-bottom:1px solid var(--line)}
.bs6 dt{font:500 11px/1.6 var(--font-mono);text-transform:uppercase;letter-spacing:.12em;color:var(--ink-2)}
.bs6 dd{margin:0;font:var(--display-weight) 17px/1.4 var(--font-display);color:var(--ink)}
@media (max-width:420px){.bs6 div{grid-template-columns:1fr;gap:2px}}`
      },
      {
        id: 'benefit-strip-pay-in-3',
        name: 'Price with pay-in-3 line',
        note: 'Instalments shown next to the full price, never instead of it (DP-040), with the zero-interest condition in the line.',
        tags: ['e-commerce', 'high ticket', 'PDP'],
        html: `
<div class="bs7">
  <p class="bs7-price cl-tnum">€1,290.00</p>
  <p class="bs7-bnpl">{{icon:credit-card}}<span>or 3 interest-free payments of <strong>€430.00</strong> · <a href="#">How it works</a></span></p>
  <ul class="bs7-row">
    <li>{{icon:shield-check}} 3-year warranty</li>
    <li>{{icon:truck}} White-glove delivery</li>
  </ul>
</div>`,
        css: `
.bs7{max-width:420px}
.bs7-price{margin:0;font:var(--display-weight) 34px/1.1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.bs7-bnpl{display:flex;align-items:center;gap:8px;margin:6px 0 14px;font-size:14px;color:var(--ink-2)}
.bs7-bnpl .cl-icon{font-size:18px}
.bs7-bnpl strong{color:var(--ink)}
.bs7-bnpl a{color:var(--ink-2);text-underline-offset:3px}
.bs7-bnpl a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.bs7-row{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:14px 0 0;list-style:none;border-top:1px solid var(--line)}
.bs7-row li{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:1px solid var(--line);border-radius:var(--radius-pill);font-size:13px;color:var(--ink)}
.bs7-row .cl-icon{font-size:16px}`
      },
      {
        id: 'benefit-strip-support-time',
        name: 'SaaS reassurance row',
        note: 'For software: no lock-in, data export and a real median support reply time from your helpdesk, in a bordered row under the pricing table.',
        tags: ['SaaS', 'pricing'],
        html: `
<ul class="bs8">
  <li class="cl-spot">{{icon:headset}}<span class="bs8-k cl-tnum">1h 52m</span><span>median first reply, Mon–Fri</span></li>
  <li class="cl-spot">{{icon:calendar-check}}<span class="bs8-k">Monthly</span><span>billing, cancel from Settings</span></li>
  <li class="cl-spot">{{icon:download-simple}}<span class="bs8-k">CSV + API</span><span>export all your data, any plan</span></li>
  <li class="cl-spot">{{icon:globe}}<span class="bs8-k">EU</span><span>hosting in Frankfurt, GDPR DPA</span></li>
</ul>`,
        css: `
.bs8{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin:0;padding:0;list-style:none;max-width:760px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);overflow:hidden}
.bs8 li{display:grid;gap:2px;align-content:start;padding:16px;font-size:13px;color:var(--ink-2);border-right:1px solid var(--line)}
.bs8 li:last-child{border-right:0}
.bs8 .cl-icon{font-size:20px;margin-bottom:8px}
.bs8-k{font:var(--display-weight) 18px/1.2 var(--font-display);color:var(--ink)}
@media (max-width:640px){.bs8 li{border-right:0;border-bottom:1px solid var(--line)}.bs8 li:last-child{border-bottom:0}}`
      },
      {
        id: 'benefit-strip-big-numbers',
        name: 'Big-number band before the footer',
        note: 'Closing band with four oversized numbers: works for furniture, bikes, appliances where warranty length is the selling point.',
        tags: ['DTC', 'section', 'closing'],
        bleed: true,
        html: `
<section class="bs9 cl-glow" aria-label="Our promises">
  <ul class="bs9-g">
    <li>{{icon:moon}}<span class="bs9-n cl-tnum">100</span><span>nights to try it at home</span></li>
    <li>{{icon:shield-check}}<span class="bs9-n cl-tnum">10</span><span>years frame warranty</span></li>
    <li>{{icon:package}}<span class="bs9-n cl-tnum">48h</span><span>dispatch from our Treviso workshop</span></li>
    <li>{{icon:arrow-counter-clockwise}}<span class="bs9-n cl-tnum">€0</span><span>to return it, we collect</span></li>
  </ul>
</section>`,
        css: `
.bs9{padding:clamp(28px,5vw,56px) clamp(16px,4vw,40px);background-color:var(--surface);border-block:1px solid var(--line)}
.bs9-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:24px 32px;max-width:1080px;margin:0 auto;padding:0;list-style:none}
.bs9-g li{display:grid;gap:6px;justify-items:start;padding-top:16px;border-top:1px solid var(--hairline);font-size:14px;color:var(--ink-2)}
.bs9-g .cl-icon{font-size:22px;margin-bottom:6px}
.bs9-n{font:var(--display-weight) clamp(40px,6vw,64px)/.95 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}`
      },
      {
        id: 'benefit-strip-local-service',
        name: 'Local service trust line',
        note: 'Mobile-first strip for a trades or clinic site: response time, fixed quote, insured and local, with the call button.',
        tags: ['local service', 'mobile'],
        html: `
<div class="bs10">
  <a class="cl-btn bs10-btn" href="tel:+390612345678">{{icon:phone-call:regular}} Call for a fixed quote</a>
  <ul class="bs10-l">
    <li>{{icon:clock}} On site within 2 hours in Rome</li>
    <li>{{icon:receipt}} Fixed price before we start</li>
    <li>{{icon:shield-check}} Insured, €2M liability</li>
    <li>{{icon:map-pin}} Family-run since 1994</li>
  </ul>
</div>`,
        css: `
.bs10{max-width:380px}
.bs10-btn{display:flex;width:100%;text-decoration:none}
.bs10-l{display:grid;gap:8px;margin:12px 0 0;padding:12px 14px;list-style:none;border-radius:var(--radius-s);background:var(--surface-2);font-size:14px;color:var(--ink)}
.bs10-l li{display:flex;align-items:center;gap:8px}
.bs10-l .cl-icon{font-size:18px}`
      }
    ]
  });
})();
