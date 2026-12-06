CL.element({
  id: 'order-bump',
  family: 'offer',
  name: 'Order bump and upsell',
  summary: 'One small, related add-on the buyer ticks in the checkout, or one one-click offer right after payment, priced well below the main order.',
  what: 'At checkout the buyer has already decided; a single complementary add-on that makes the purchase work better (the template, the protection, the refill) is an easy yes and lifts the average order. After payment, a one-click upsell does the same without asking for the card again. Both work only while they stay small, related and opt-in.',
  use: [
    'Checkout of info products, courses, DTC and bookings: **one** low-price complement (audio version, template pack, priority shipping, breakfast).',
    'Right after payment, before the thank-you page: one upsell that is a better or faster version of what was just bought, or its complement.',
    'Product pages: a "frequently bought together" bundle of items people actually combine, at a price below the sum.'
  ],
  avoid: [
    'More than one bump, or a bump priced near the order value: checkout friction rises (Baymard: long or complicated checkout = **17%** of abandonments).',
    'Unrelated items: they distract from paying and raise refunds.',
    'Chains of 3+ upsells after payment: they increase regret and refunds.'
  ],
  placement: 'Checkout bump: **directly above the pay button**, under the payment fields, inside the order area. Post-purchase upsell: a full page or block **between payment and the thank-you page**. Bundles: on the PDP under the buy box.',
  rules: [
    '**One** bump per checkout. Price a small fraction of the order; the item must improve the result of what is in the cart.',
    '**Never pre-ticked.** The checkbox starts empty; ticking it is the buyer\'s explicit action.',
    'A visible checkbox **≥ 24 px** inside a tap area **≥ 44 px**, a short headline that starts with the action ("Yes, add the audio edition for €12"), one or two lines of benefit.',
    'Distinguish it from the form with a **dashed 2 px border** or tinted background, never with a fake alert style.',
    'Ticking it **updates the order total immediately** and the pay button repeats the total ("Pay €109").',
    'One-click upsell: **one** button to accept, a plain **"No thanks"** link to decline (neutral wording), no card re-entry, order summary visible.',
    'If declined, at most **one** downsell (fewer parts or instalments), then the thank-you page.',
    'Bundles: show each item with its own price and checkbox, the bundle total, and a single "Add selected to cart".'
  ],
  mistakes: [
    'A pre-ticked bump, or an add-on put in the basket without action (sneak into basket).',
    'Bump copy that is all hype and no price, or a price that only appears in the total.',
    'Confirmshaming declines ("No, I don\'t want to grow my business").',
    'Upsells unrelated to the purchase, or a chain of four offers before the receipt.'
  ],
  dp: 'Pre-ticked add-ons and items added without an explicit action are "sneak into basket" (DP-017, Mathur et al. 2019; EC 2022 found it on 3 of 75 sites). The EU Consumer Rights Directive art. 22 bans pre-ticked boxes for extra payments (the consumer can claim a refund), and the UK and FTC treat it as unauthorised charging. Shaming decline links are confirmshaming (DP-026).',
  principles: [
    { id: 'PR-073', name: 'Order bump', grade: 'C', note: 'Brunson, DotCom Secrets: "Yes, add [complement] for €X" box under the payment form.' },
    { id: 'PC-003', name: 'Order bump (pre-purchase, in checkout)', grade: 'D', note: 'One bump, complementary, low price, never pre-ticked.' },
    { id: 'PC-002', name: 'One-click post-purchase upsell', grade: 'D', note: 'Complementary, cheaper than the main order; avoid chains of unrelated upsells.' },
    { id: 'PR-074', name: 'Upsell, downsell, cross-sell: pricing logic', grade: 'C' },
    { id: 'PR-036', name: 'Price bundling', grade: 'C', note: 'Stremersch & Tellis 2002: pure vs mixed bundling.' },
    { id: 'DP-017', name: 'Sneak into basket', grade: 'D', note: 'Mathur et al. 2019: 7 instances on 7 sites.' }
  ],
  evidence: 'No independent test of order bumps or one-click upsells is verified in the study (PR-073, PC-002, PC-003 are practitioner frameworks: Brunson, Hormozi). The closest measured number: Aagaard, a secondary "View Bundle" link next to "Add To Basket" = **+17.18%** sales. Baymard: long or complicated checkout = **17%** of abandonments, so keep it to one bump.',
  designRules: ['CTA-020', 'CTA-006', 'FC-014'],
  sources: [
    { label: 'Baymard, Cart abandonment rate', url: 'https://baymard.com/lists/cart-abandonment-rate' },
    { label: 'Acquisition.com, $100M Money Models', url: 'https://www.acquisition.com/training/money/context' }
  ],
  checklist: [
    '**The bump checkbox starts unticked and ticking it updates the total and the pay button.**',
    'One bump per checkout, related and priced well below the order.',
    'Post-purchase upsell: one-click accept, neutral "No thanks", at most one downsell.'
  ],
  variants: [
    {
      id: 'order-bump-checkout-box',
      name: 'Classic checkout bump',
      note: 'The ClickFunnels box under the card fields: dashed border, tinted header with the checkbox, two lines of benefit, the total and the pay button update live.',
      tags: ['info product', 'checkout', 'funnel'],
      html: `
<form class="ob1" onsubmit="return false" aria-label="Checkout">
  <div class="ob1-field"><label for="ob1-card">Card number</label><span class="ob1-in">{{icon:credit-card}}<input id="ob1-card" inputmode="numeric" autocomplete="cc-number" placeholder="1234 1234 1234 1234"></span></div>
  <div class="ob1-bump cl-feature">
    <label class="ob1-head"><input type="checkbox" class="ob1-cb"><span>{{icon:gift}}Yes, add the <b>Done-for-you Notion Planner</b> for €17</span></label>
    <p class="ob1-txt"><span class="cl-product ob1-th">{{photo:s-desk|Notion planner open on a laptop on a tidy desk}}</span><span>The exact planner from Module 3, already built: duplicate it and start your first week tonight instead of setting it up yourself. One-time, not in the course.</span></p>
  </div>
  <dl class="ob1-sum">
    <div><dt>Deep Work Fundamentals course</dt><dd class="cl-tnum">€97.00</dd></div>
    <div class="ob1-line" hidden><dt>Notion Planner</dt><dd class="cl-tnum">€17.00</dd></div>
    <div class="ob1-tot"><dt>Total today</dt><dd class="ob1-t cl-tnum">€97.00</dd></div>
  </dl>
  <button class="cl-btn ob1-pay" type="submit">{{icon:lock-simple}}<span class="ob1-pl">Pay €97.00</span></button>
  <p class="cl-sr ob1-live" role="status" aria-live="polite"></p>
</form>`,
      css: `
.ob1{max-width:480px;padding:22px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink)}
.ob1-field{display:grid;gap:6px;margin-bottom:16px}
.ob1-field label{font-weight:600;font-size:14px}
.ob1-in{position:relative;display:block}
.ob1-in .cl-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none}
.ob1-field input{width:100%;min-height:46px;padding:0 12px 0 40px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);font:inherit}
.ob1-field input:focus-visible{outline:3px solid var(--accent);outline-offset:1px}
.ob1-bump{border:1.5px dashed var(--hairline);border-radius:var(--radius-s);background:var(--surface)}
.ob1-head{display:flex;align-items:center;gap:12px;min-height:48px;padding:10px 14px;background:var(--warn-soft);font-size:15px;cursor:pointer}
.ob1-head .cl-icon{margin-right:6px;color:var(--warn-ink)}
.ob1-cb{flex:none;width:24px;height:24px;margin:0;accent-color:var(--accent);cursor:pointer}
.ob1-cb:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ob1-txt{display:flex;gap:12px;align-items:flex-start;margin:0;padding:12px 14px;font-size:14px;line-height:1.45;color:var(--ink-2)}
.ob1-th{width:64px;flex:none;border-radius:var(--radius-s)}
.ob1-sum{margin:18px 0 0}
.ob1-sum div{display:flex;justify-content:space-between;gap:12px;padding:6px 0;font-size:14px}
.ob1-sum div[hidden]{display:none}
.ob1-sum dd{margin:0}
.ob1-tot{border-top:1px solid var(--line);margin-top:4px;padding-top:10px!important;font-weight:700;font-size:17px!important}
.ob1-pay{width:100%;margin-top:14px}`,
      js: `
var root = document.querySelector('.ob1');
var cb = root.querySelector('.ob1-cb');
cb.addEventListener('change', function () {
  var t = (cb.checked ? 114 : 97).toFixed(2);
  root.querySelector('.ob1-line').hidden = !cb.checked;
  root.querySelector('.ob1-t').textContent = '€' + t;
  root.querySelector('.ob1-pl').textContent = 'Pay €' + t;
  root.querySelector('.ob1-live').textContent = (cb.checked ? 'Notion Planner added. ' : 'Notion Planner removed. ') + 'Total €' + t + '.';
});`
    },
    {
      id: 'order-bump-summary-row',
      name: 'Add-on row in the order summary',
      note: 'Shopify-style: a quiet row with a thumbnail and an "Add" button inside the sticky order summary. Pressed state shows "Added" and a remove control.',
      tags: ['DTC', 'e-commerce', 'checkout'],
      html: `
<aside class="ob2" aria-label="Order summary">
  <div class="ob2-item"><div class="cl-product">{{photo:s-living|Sage linen bedding set on a double bed}}</div><div><p class="ob2-n">Linen bedding set, double</p><p class="ob2-v">Sage · 1 × €189</p></div><p class="ob2-p cl-tnum">€189.00</p></div>
  <div class="ob2-add cl-feature">
    <div class="cl-product">{{photo:p-skincare-set|Linen wash bottle, 500 ml}}</div>
    <div><p class="ob2-n">{{icon:drop}}Linen wash, 500 ml</p><p class="ob2-v">Keeps the set soft for ~40 washes</p></div>
    <button type="button" class="ob2-btn" aria-pressed="false">{{icon:plus}}<span class="ob2-bl">Add · €14</span></button>
  </div>
  <dl class="ob2-tot"><div><dt>{{icon:truck}}Shipping</dt><dd>Free</dd></div><div class="ob2-big"><dt>Total</dt><dd class="ob2-t cl-tnum">€189.00</dd></div></dl>
  <p class="cl-sr ob2-live" role="status" aria-live="polite"></p>
</aside>`,
      css: `
.ob2{max-width:420px;padding:20px;border-radius:var(--radius-m);background:var(--surface-2);color:var(--ink)}
.ob2-item,.ob2-add{display:grid;grid-template-columns:56px 1fr auto;align-items:center;gap:12px}
.ob2-item .cl-product,.ob2-add .cl-product{width:56px}
.ob2-n{display:flex;align-items:center;gap:5px;margin:0;font-weight:600;font-size:14px}
.ob2-n .cl-icon{font-size:15px}
.ob2-v{margin:2px 0 0;font-size:13px;color:var(--ink-2)}
.ob2-p{margin:0;font-weight:600}
.ob2-add{margin-top:14px;padding:12px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.ob2-add .cl-product,.ob2-item .cl-product{border-radius:var(--radius-s)}
.ob2-btn{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border:1px solid var(--hairline);border-radius:var(--radius-btn);background:transparent;color:var(--ink);font-weight:700;font-size:14px;white-space:nowrap;cursor:pointer}
.ob2-btn .cl-icon{color:inherit;font-size:15px}
.ob2-btn[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
.ob2-btn[aria-pressed="true"] .cl-icon{display:none}
.ob2-btn:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ob2-tot{margin:16px 0 0;padding-top:12px;border-top:1px solid var(--line)}
.ob2-tot div{display:flex;justify-content:space-between;padding:4px 0;font-size:14px}
.ob2-tot dt{display:flex;align-items:center;gap:6px}
.ob2-tot dt .cl-icon{font-size:16px}
.ob2-tot dd{margin:0}
.ob2-big{font-weight:700;font-size:20px!important}`,
      js: `
var root = document.querySelector('.ob2');
var b = root.querySelector('.ob2-btn');
b.addEventListener('click', function () {
  var on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', String(on));
  b.querySelector('.ob2-bl').textContent = on ? 'Added · remove' : 'Add · €14';
  var t = on ? '€203.00' : '€189.00';
  root.querySelector('.ob2-t').textContent = t;
  root.querySelector('.ob2-live').textContent = (on ? 'Linen wash added. ' : 'Linen wash removed. ') + 'Total ' + t + '.';
});`
    },
    {
      id: 'order-bump-protection',
      name: 'Protection add-on',
      note: 'Electronics checkout: an extended warranty as an opt-in card with what it covers in numbers, its own price and a link to the terms. Unticked by default.',
      tags: ['e-commerce', 'electronics', 'warranty'],
      html: `
<div class="ob3">
  <label class="ob3-card">
    <input type="checkbox" class="ob3-cb">
    <span class="ob3-ic"><span class="cl-product">{{photo:s-laptop|Aero 14 laptop open on a desk}}</span><span class="cl-icon-tile is-solid">{{icon:shield-check}}</span></span>
    <span class="ob3-body"><span class="ob3-h">Add 3-year accident cover <b class="cl-tnum">€39</b></span><span class="ob3-d">Drops, spills and cracked screens on your Aero 14 laptop. 2 claims, no excess, repair or replace in 7 days.</span></span>
  </label>
  <p class="ob3-terms">{{icon:file-text}}<a href="#">Cover terms (PDF, 2 pages)</a> · cancel within 30 days for a full refund</p>
  <p class="ob3-tot">Order total <strong class="ob3-t cl-tnum">€1,149.00</strong></p>
</div>`,
      css: `
.ob3{max-width:520px;color:var(--ink)}
.ob3-card{display:grid;grid-template-columns:24px 64px 1fr;align-items:start;gap:14px;padding:16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);cursor:pointer}
.ob3-card:has(.ob3-cb:checked){border-color:var(--accent);background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent)}
.ob3-cb{width:24px;height:24px;margin:2px 0 0;accent-color:var(--accent);cursor:pointer}
.ob3-cb:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ob3-ic{position:relative;display:block}
.ob3-ic .cl-product{border-radius:var(--radius-s)}
.ob3-ic .cl-icon-tile{position:absolute;right:-8px;bottom:-8px;font-size:11px;box-shadow:0 0 0 2px var(--surface)}
.ob3-body{display:grid;gap:4px}
.ob3-h{font-weight:700}
.ob3-d{font-size:14px;line-height:1.45;color:var(--ink-2)}
.ob3-terms{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;margin:8px 0 0;font-size:13px;color:var(--ink-2)}
.ob3-terms .cl-icon{font-size:16px}
.ob3-terms a{color:var(--ink);display:inline-block;min-height:24px}
.ob3-tot{display:flex;justify-content:space-between;margin:14px 0 0;padding-top:12px;border-top:1px solid var(--line)}
.ob3-tot strong{font:var(--display-weight) 20px/1 var(--font-display)}`,
      js: `
var root = document.querySelector('.ob3');
root.querySelector('.ob3-cb').addEventListener('change', function (e) {
  root.querySelector('.ob3-t').textContent = e.target.checked ? '€1,188.00' : '€1,149.00';
});`
    },
    {
      id: 'order-bump-booking-extra',
      name: 'Booking extra with quantity',
      note: 'Hotel checkout: breakfast as an opt-in extra priced per person per night, with the computed amount shown before it is added.',
      tags: ['hospitality', 'booking'],
      html: `
<div class="ob4">
  <p class="ob4-k">{{icon:bed}}Your stay · 2 adults · 3 nights</p>
  <div class="ob4-x cl-feature">
    <div class="cl-photo ob4-pic">{{photo:s-hotel|Breakfast table in the hotel garden room}}</div>
    <div class="ob4-txt"><p class="ob4-h">{{icon:coffee}}Breakfast in the garden room</p><p class="ob4-d">7–10:30, local bakery, eggs to order. €14 per person per night.</p></div>
    <div class="ob4-act"><p class="ob4-calc cl-tnum">+€84</p><button type="button" class="ob4-btn" aria-pressed="false">{{icon:plus}}<span class="ob4-bl">Add breakfast</span></button></div>
  </div>
  <dl class="ob4-sum"><div><dt>Room, 3 nights</dt><dd class="cl-tnum">€435</dd></div><div class="ob4-bf" hidden><dt>Breakfast, 6 servings</dt><dd class="cl-tnum">€84</dd></div><div class="ob4-tot"><dt>Total</dt><dd class="ob4-t cl-tnum">€435</dd></div></dl>
  <p class="cl-sr ob4-live" role="status" aria-live="polite"></p>
</div>`,
      css: `
.ob4{max-width:540px;padding:22px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);color:var(--ink)}
.ob4-k{display:flex;align-items:center;gap:8px;margin:0 0 14px;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.ob4-k .cl-icon{font-size:16px}
.ob4-x{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;padding:16px;border-radius:var(--radius-m);background:var(--surface-2)}
.ob4-pic{flex:0 0 96px;aspect-ratio:1;border-radius:var(--radius-s)}
.ob4-txt{flex:1 1 200px}
.ob4-h{display:flex;align-items:center;gap:6px;margin:0;font:var(--display-weight) 17px/1.3 var(--font-display)}
.ob4-d{margin:4px 0 0;font-size:14px;color:var(--ink-2)}
.ob4-act{display:flex;align-items:center;gap:12px}
.ob4-calc{margin:0;font-weight:700}
.ob4-btn{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 16px;border:1px solid var(--accent);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);font-weight:700;cursor:pointer}
.ob4-btn .cl-icon{font-size:15px}
.ob4-btn[aria-pressed="true"]{background:var(--accent);color:var(--accent-ink)}
.ob4-btn[aria-pressed="true"] .cl-icon{display:none}
.ob4-btn:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ob4-sum{margin:16px 0 0}
.ob4-sum div{display:flex;justify-content:space-between;padding:5px 0;font-size:14px}
.ob4-sum div[hidden]{display:none}
.ob4-sum dd{margin:0}
.ob4-tot{margin-top:6px;padding-top:10px!important;border-top:1px solid var(--line);font-weight:700;font-size:18px!important}`,
      js: `
var root = document.querySelector('.ob4');
var b = root.querySelector('.ob4-btn');
b.addEventListener('click', function () {
  var on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', String(on));
  b.querySelector('.ob4-bl').textContent = on ? 'Added · remove' : 'Add breakfast';
  root.querySelector('.ob4-bf').hidden = !on;
  root.querySelector('.ob4-t').textContent = on ? '€519' : '€435';
  root.querySelector('.ob4-live').textContent = on ? 'Breakfast added, total €519.' : 'Breakfast removed, total €435.';
});`
    },
    {
      id: 'order-bump-bought-together',
      name: 'Frequently bought together',
      note: 'Amazon PDP bundle: items with "+" between them, each with its own price and checkbox, live total and a single "Add 3 to basket".',
      tags: ['e-commerce', 'PDP', 'bundle'],
      html: `
<section class="ob5" aria-labelledby="ob5-h">
  <h2 id="ob5-h" class="ob5-h">Frequently bought together</h2>
  <div class="ob5-row">
    <div class="ob5-pics" aria-hidden="true"><div class="cl-product">{{photo:p-coffee}}</div>{{icon:plus}}<div class="cl-product">{{photo:s-kitchen-after}}</div>{{icon:plus}}<div class="cl-product">{{photo:s-bakery}}</div></div>
    <div class="ob5-buy">
      <p class="ob5-t">Total: <strong class="ob5-sum cl-tnum">€87.97</strong></p>
      <button type="button" class="cl-btn ob5-cta">{{icon:shopping-cart}}<span class="ob5-cl">Add all 3 to basket</span></button>
    </div>
  </div>
  <ul class="ob5-l">
    <li><label><input type="checkbox" checked disabled><span><b>This item:</b> Pour-over kettle, 0.9 L</span><span class="cl-tnum">€54.99</span></label></li>
    <li><label><input type="checkbox" checked data-p="21.99"><span>Paper filters, size 02, 200 pack</span><span class="cl-tnum">€21.99</span></label></li>
    <li><label><input type="checkbox" checked data-p="10.99"><span>Glass dripper stand</span><span class="cl-tnum">€10.99</span></label></li>
  </ul>
  <p class="cl-sr ob5-live" role="status" aria-live="polite"></p>
</section>`,
      css: `
.ob5{max-width:640px;color:var(--ink)}
.ob5-h{margin:0 0 14px;font:var(--display-weight) 20px/1.2 var(--font-display)}
.ob5-row{display:flex;flex-wrap:wrap;align-items:center;gap:16px 28px}
.ob5-pics{display:flex;align-items:center;gap:8px}
.ob5-pics .cl-product{width:84px;border-radius:var(--radius-s)}
.ob5-pics .cl-icon{font-size:18px;color:var(--ink-3)}
.ob5-buy{display:grid;gap:8px}
.ob5-t{margin:0;font-size:15px}
.ob5-sum{font:var(--display-weight) 22px/1 var(--font-display)}
.ob5-cta{min-height:48px}
.ob5-l{margin:16px 0 0;padding:0;list-style:none;display:grid;gap:2px}
.ob5-l label{display:grid;grid-template-columns:22px 1fr auto;align-items:center;gap:10px;min-height:40px;font-size:14px;cursor:pointer}
.ob5-l input{width:20px;height:20px;margin:0;accent-color:var(--accent)}
.ob5-l input:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ob5-l span:last-child{font-weight:600}`,
      js: `
var root = document.querySelector('.ob5');
function upd() {
  var sel = root.querySelectorAll('input[data-p]:checked');
  var t = 54.99; sel.forEach(function (i) { t += +i.dataset.p; });
  var n = sel.length + 1;
  root.querySelector('.ob5-sum').textContent = '€' + t.toFixed(2);
  root.querySelector('.ob5-cl').textContent = n === 1 ? 'Add to basket' : (n === 3 ? 'Add all 3 to basket' : 'Add both to basket');
  root.querySelector('.ob5-live').textContent = n + ' items selected, total €' + t.toFixed(2) + '.';
}
root.querySelectorAll('input[data-p]').forEach(function (i) { i.addEventListener('change', upd); });`
    },
    {
      id: 'order-bump-one-click-upsell',
      name: 'One-click upsell page',
      note: 'Between payment and receipt: "Your order is confirmed" first, then one related offer, one button that charges the saved card, a neutral "No thanks" link.',
      tags: ['funnel', 'post-purchase', 'info product'],
      html: `
<section class="ob6" aria-labelledby="ob6-h">
  <p class="ob6-ok">{{icon:check-circle:fill}}Payment received: Home Sourdough course, €49. Your receipt is on its way.</p>
  <div class="ob6-steps" aria-label="Step 2 of 3"><span class="is-done">Order</span><span class="is-now">One more thing</span><span>Access</span></div>
  <h2 id="ob6-h" class="ob6-h">Add the Starter Rescue Kit to the same order?</h2>
  <div class="ob6-body">
    <div class="cl-frame"><div class="cl-photo" data-label="Starter Rescue Kit">{{photo:s-bakery|Sourdough loaves and a starter jar on a bakery counter}}</div></div>
    <div>
      <ul class="ob6-l"><li>{{icon:leaf}}Dried rye starter, 3 sachets, revives in 48 h</li><li>{{icon:package}}Glass jar with feeding marks</li><li>{{icon:file-text}}Printed feeding schedule for Module 1</li></ul>
      <p class="ob6-p"><strong class="cl-tnum">€19</strong> · shipped free with tracking · only offered on this page</p>
      <button type="button" class="cl-btn ob6-yes">Yes, add it for €19 {{icon:arrow-right:regular}}</button>
      <p class="ob6-fine">{{icon:lock-simple}}Charged to the card ending 4242. No need to re-enter details.</p>
      <a class="ob6-no" href="#">No thanks, take me to my course</a>
    </div>
  </div>
</section>`,
      css: `
.ob6{max-width:760px;color:var(--ink)}
.ob6-ok{display:flex;align-items:center;gap:8px;margin:0;padding:10px 14px;border-radius:var(--radius-s);background:var(--positive-soft);font-size:14px}
.ob6-ok .cl-icon{font-size:18px;color:var(--positive-ink)}
.ob6-steps{display:flex;gap:6px;margin:18px 0 10px;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.06em;color:var(--ink-2)}
.ob6-steps span{flex:1;padding-top:8px;border-top:3px solid var(--line)}
.ob6-steps .is-done{border-color:var(--positive);color:var(--ink-2)}
.ob6-steps .is-now{border-color:var(--accent);color:var(--ink)}
.ob6-h{margin:0 0 18px;font:var(--display-weight) clamp(22px,3vw,30px)/1.15 var(--font-display);letter-spacing:-.02em}
.ob6-body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:24px;align-items:start}
.ob6-l{margin:0 0 14px;padding:0;list-style:none;display:grid;gap:8px;font-size:15px}
.ob6-l li{display:flex;align-items:flex-start;gap:10px}
.ob6-l .cl-icon{font-size:20px;margin-top:-1px}
.ob6-p{margin:0 0 14px;font-size:14px;color:var(--ink-2)}
.ob6-p strong{font:var(--display-weight) 26px/1 var(--font-display);color:var(--ink)}
.ob6-yes{width:100%;min-height:54px;font-size:17px}
.ob6-no:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.ob6-fine{display:flex;align-items:center;justify-content:center;gap:6px;margin:8px 0 0;font-size:13px;color:var(--ink-2);text-align:center}
.ob6-fine .cl-icon{font-size:15px}
.ob6-no{display:flex;align-items:center;justify-content:center;min-height:44px;margin-top:4px;color:var(--ink-2);font-size:14px}
@media (max-width:620px){.ob6-body{grid-template-columns:1fr}}`
    },
    {
      id: 'order-bump-downsell',
      name: 'Upsell, then one downsell',
      note: 'Course funnel: decline the coaching upsell and one lighter option appears (recordings only), then the path ends. Demonstrates the "at most one downsell" rule.',
      tags: ['funnel', 'coaching', 'post-purchase'],
      html: `
<section class="ob7" aria-live="polite">
  <div class="ob7-step" data-s="up">
    <p class="ob7-k">Offer for course buyers</p>
    <div class="ob7-who"><span class="cl-avatar">{{photo:f-woman-4|Marta, portfolio coach}}</span>{{icon:users-three}}<span>Live with Marta · max 12</span></div>
    <h2 class="ob7-h">Get 4 weekly group coaching calls on your portfolio</h2>
    <p class="ob7-d">Live with Marta, max 12 people, feedback on your actual case studies. Starts Monday.</p>
    <p class="ob7-p cl-tnum">€149</p>
    <button type="button" class="cl-btn ob7-yes">Add coaching for €149 {{icon:arrow-right:regular}}</button>
    <button type="button" class="ob7-no">No thanks</button>
  </div>
  <div class="ob7-step" data-s="down" hidden>
    <p class="ob7-k">Lighter option</p>
    <div class="ob7-who">{{icon:play-circle}}<span>6 hours of recordings</span></div>
    <h2 class="ob7-h">Just the recordings of the last cohort's 4 calls?</h2>
    <p class="ob7-d">Six hours of real portfolio reviews, with timestamps per topic. No live seat.</p>
    <p class="ob7-p cl-tnum">€39</p>
    <button type="button" class="cl-btn ob7-yes">Add recordings for €39 {{icon:arrow-right:regular}}</button>
    <button type="button" class="ob7-no">No thanks, finish my order</button>
  </div>
  <div class="ob7-step" data-s="end" hidden>
    <span class="cl-icon-tile is-solid">{{icon:check}}</span>
    <h2 class="ob7-h">You're all set</h2>
    <p class="ob7-d">Your course login is in your inbox. <button type="button" class="ob7-re">Restart demo</button></p>
  </div>
</section>`,
      css: `
.ob7{max-width:520px;padding:26px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-1);color:var(--ink)}
.ob7-who{display:flex;align-items:center;gap:8px;margin-top:14px;font-size:13px;color:var(--ink-2)}
.ob7-who .cl-avatar{--size:36px}
.ob7-who .cl-icon{font-size:18px}
.ob7 .cl-icon-tile{margin-bottom:6px}
.ob7-k{margin:0;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.ob7-h{margin:8px 0 8px;font:var(--display-weight) 22px/1.2 var(--font-display);letter-spacing:-.01em}
.ob7-d{margin:0;font-size:15px;color:var(--ink-2)}
.ob7-p{margin:14px 0;font:var(--display-weight) 36px/1 var(--font-display)}
.ob7-yes{width:100%}
.ob7-no,.ob7-re{display:block;width:100%;min-height:44px;margin-top:6px;border:0;background:transparent;color:var(--ink-2);font-size:14px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.ob7-re{display:inline;width:auto;min-height:0;margin:0;padding:0 2px}
.ob7-no:focus-visible,.ob7-re:focus-visible{outline:3px solid var(--accent);outline-offset:2px}`,
      js: `
var root = document.querySelector('.ob7');
function go(s) { root.querySelectorAll('.ob7-step').forEach(function (st) { st.hidden = st.dataset.s !== s; }); var h = root.querySelector('[data-s="' + s + '"] .ob7-h'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } }
root.querySelector('[data-s="up"] .ob7-yes').addEventListener('click', function () { go('end'); });
root.querySelector('[data-s="up"] .ob7-no').addEventListener('click', function () { go('down'); });
root.querySelector('[data-s="down"] .ob7-yes').addEventListener('click', function () { go('end'); });
root.querySelector('[data-s="down"] .ob7-no').addEventListener('click', function () { go('end'); });
root.querySelector('.ob7-re').addEventListener('click', function () { go('up'); });`
    },
    {
      id: 'order-bump-thank-you-refill',
      name: 'Thank-you page cross-sell',
      note: 'After a DTC skincare order: the receipt first, then one card offering the refill subscription timed to when the bottle runs out, with clear cancel terms.',
      tags: ['DTC', 'thank-you page', 'subscription'],
      html: `
<section class="ob8" aria-labelledby="ob8-h">
  <h2 id="ob8-h" class="ob8-h">{{icon:check-circle}}<span>Thanks, Laura. Order #20417 is confirmed.</span></h2>
  <p class="ob8-s">{{icon:truck}}Vitamin C serum 30 ml · arrives Tue 18 Nov</p>
  <article class="ob8-card cl-feature">
    <div class="cl-product">{{photo:p-serum|Vitamin C serum refill, 30 ml}}</div>
    <div class="ob8-c">
      <p class="ob8-k">{{icon:hourglass-medium}}Runs out in about 8 weeks</p>
      <h3>Get the refill delivered on 13 January</h3>
      <p class="ob8-d">{{icon:arrows-clockwise}}<span>€29 instead of €34 per refill, every 8 weeks. Skip, move or cancel from the email we send 5 days before each delivery.</span></p>
      <div class="ob8-a"><a class="cl-btn ob8-cta" href="#">Start refills at €29 {{icon:arrow-right:regular}}</a><a class="ob8-x" href="#">Not now</a></div>
    </div>
  </article>
</section>`,
      css: `
.ob8{max-width:680px;color:var(--ink)}
.ob8-h{display:flex;align-items:flex-start;gap:10px;margin:0;font:var(--display-weight) clamp(22px,3vw,28px)/1.2 var(--font-display);letter-spacing:-.02em}
.ob8-h .cl-icon{margin-top:.1em;color:var(--positive-ink)}
.ob8-s{display:flex;align-items:center;gap:6px;margin:6px 0 22px;color:var(--ink-2)}
.ob8-s .cl-icon{font-size:18px}
.ob8-card{display:grid;grid-template-columns:140px 1fr;gap:20px;padding:20px;border-radius:var(--radius-l);background:var(--surface-2)}
.ob8-card .cl-product{border-radius:var(--radius-m)}
.ob8-k{display:flex;align-items:center;gap:6px;margin:0;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.ob8-c h3{margin:8px 0 6px;font:var(--display-weight) 19px/1.25 var(--font-display)}
.ob8-k .cl-icon{font-size:15px}
.ob8-d{display:flex;gap:8px;align-items:flex-start;margin:0 0 16px;font-size:14px;line-height:1.5;color:var(--ink-2)}
.ob8-d .cl-icon{font-size:18px}
.ob8-a{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px}
.ob8-cta{min-height:48px}
.ob8-x{display:inline-flex;align-items:center;min-height:44px;color:var(--ink-2);font-size:14px}
.ob8-x:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
@media (max-width:520px){.ob8-card{grid-template-columns:1fr}.ob8-card .cl-product{max-width:140px}}`
    },
    {
      id: 'order-bump-upgrade-mobile',
      name: 'Mobile upgrade bump',
      note: 'At 390 px in a ticket checkout: the bump upgrades the item itself (standard → front-row seat) and sits right above the pay button; the button repeats the total.',
      tags: ['mobile', 'tickets', 'events'],
      html: `
<form class="ob9" onsubmit="return false" aria-label="Ticket checkout">
  <p class="ob9-sum"><span>{{icon:ticket}}2 × Standard · Jazz at the Foundry, 6 Dec</span><span class="cl-tnum">€56</span></p>
  <label class="ob9-b">
    <input type="checkbox" class="ob9-cb">
    <span class="cl-icon-tile ob9-ic">{{icon:armchair}}</span><span><b>Upgrade both to rows A–C</b> for €8 each<br><small>Seated within 6 m of the stage, entry 15 min early</small></span>
  </label>
  <button class="cl-btn ob9-pay" type="submit">{{icon:lock-simple}}<span class="ob9-pl">Pay €56</span></button>
  <p class="ob9-n">Apple Pay, Google Pay or card · free exchange up to 48 h before</p>
  <p class="cl-sr ob9-live" role="status" aria-live="polite"></p>
</form>`,
      css: `
.ob9{max-width:390px;padding:16px;border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-1);color:var(--ink)}
.ob9-sum{display:flex;justify-content:space-between;gap:12px;margin:0 0 12px;font-size:14px}
.ob9-sum span:first-child{display:flex;align-items:center;gap:6px}
.ob9-sum .cl-icon{font-size:17px}
.ob9-sum span:last-child{font-weight:700}
.ob9-b{display:grid;grid-template-columns:24px auto 1fr;gap:12px;align-items:start;padding:14px;border:1.5px dashed var(--accent);border-radius:var(--radius-m);background:var(--surface);font-size:15px;cursor:pointer}
.ob9-b:has(.ob9-cb:checked){border-style:solid;background:var(--accent-soft)}
.ob9-ic{font-size:13px}
.ob9-b small{font-size:13px;color:var(--ink-2)}
.ob9-cb{width:24px;height:24px;margin:0;accent-color:var(--accent)}
.ob9-cb:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ob9-pay{width:100%;margin-top:12px;font-size:17px}
.ob9-n{margin:8px 0 0;font-size:12.5px;color:var(--ink-2);text-align:center}`,
      js: `
var root = document.querySelector('.ob9');
root.querySelector('.ob9-cb').addEventListener('change', function (e) {
  var t = e.target.checked ? 72 : 56;
  root.querySelector('.ob9-pl').textContent = 'Pay €' + t;
  root.querySelector('.ob9-live').textContent = (e.target.checked ? 'Upgrade added. ' : 'Upgrade removed. ') + 'Total €' + t + '.';
});`
    },
    {
      id: 'order-bump-prechecked',
      name: 'Pre-ticked add-on',
      note: 'What not to ship: the "VIP support" box is already ticked, grey and small, so the total silently includes it. Sneak into basket.',
      tags: ['anti-pattern'],
      dp: 'Sneak into basket (DP-017, Mathur et al. 2019): a pre-ticked paid add-on. Banned for extra payments by the EU Consumer Rights Directive art. 22 (the buyer can claim the money back) and treated as unauthorised charging by the UK CMA and the FTC. Study verdict (PC-003): never pre-tick a bump.',
      html: `
<form class="ob10" onsubmit="return false" aria-label="Checkout">
  <p class="ob10-row"><span>Website theme "Atelier"</span><span class="cl-tnum">€59.00</span></p>
  <label class="ob10-sneak"><input type="checkbox" checked> Include 12 months VIP support (€29.00)</label>
  <p class="ob10-row ob10-tot"><span>Total</span><span class="cl-tnum">€88.00</span></p>
  <button class="cl-btn ob10-pay" type="submit">Complete purchase</button>
</form>`,
      css: `
.ob10{max-width:420px;padding:20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink)}
.ob10-row{display:flex;justify-content:space-between;margin:0;padding:6px 0;font-size:15px}
.ob10-sneak{display:flex;align-items:center;gap:6px;margin:4px 0;font-size:11px;color:var(--ink-3)}
.ob10-sneak input{width:12px;height:12px;margin:0}
.ob10-tot{border-top:1px solid var(--line);margin-top:6px;padding-top:10px;font-weight:700}
.ob10-pay{width:100%;margin-top:12px}`
    }
  ]
});
