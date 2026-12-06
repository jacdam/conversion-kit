CL.element({
  id: 'stock-indicator',
  family: 'urgency',
  name: 'Stock indicator',
  summary: 'A small badge or line that tells the visitor how many units are really left, shown only below a true threshold and next to the variant selector or CTA.',
  what: 'Low-stock messages are the most common scarcity technique in e-commerce (632 instances on 581 sites, Mathur 2019). Framed as demand ("23 sold today, 4 left") quantity scarcity beats time scarcity on purchase intent because it triggers competition between buyers (Aggarwal, Jun & Huh 2011). It only helps when the number is real and changes.',
  use: [
    'Physical products with **finite, tracked inventory**: limited batches, last sizes, end of line, small makers.',
    'On the PDP between price and CTA, and on listing cards **only** for the few items under the threshold.',
    'Per variant: stock for the **selected size or colour**, not for the product as a whole.'
  ],
  avoid: [
    'Digital products, SaaS seats, ebooks, print-on-demand: there is no stock to run out.',
    'Subscriptions: low supply plus limited time did not raise acceptance (Luguri & Strahilevitz 2021).',
    'Inventory you do not track live, or a number you would have to "set" by hand.'
  ],
  placement: 'On the PDP a **14 px** line above the button, **8–16 px** from the CTA (US-004, US-014). On cards a **20–24 px** pill top-left. In the mobile sticky bar: price + "3 left" + button.',
  rules: [
    'Show it **only below a real threshold**: ≤ 5 units or ≤ 10% of the starting stock (study spec). Never on every card: Baymard says urgency badges should appear only when the threshold is really reached.',
    'Prefer the **exact number** ("Only 3 left") to vague copy ("Hurry, limited quantities!"), and let it visibly decrease.',
    'Frame scarcity as **demand** when you can: "4 left · 23 sold today", "68% of this batch sold" (US-005).',
    'A stock bar is **6–8 px** tall, as wide as the CTA block, with a 13–14 px label above ("41 of 200 left"); data from the server.',
    'Red pill **20–24 px**, white text ≥ **4.5:1**; on a PDP line use a small icon plus text, not colour alone.',
    'Qualify the scope when it is not the whole product: "Only 2 left in size M", "Only 3 left at this price".',
    'Sold out is a state too: offer **back-in-stock alerts** with an email field instead of a dead button.'
  ],
  mistakes: [
    'The same "Only 3 left" on every product, for weeks.',
    'A stock bar frozen at 90%.',
    'Badge on the product while the selected size is plentiful, or vice versa.',
    'Urgency red competing with the CTA colour (keep the CTA in the action colour).'
  ],
  dp: 'Real stock vs invented stock is the whole line. Mathur 2019 found **17** deceptive low-stock messages on 17 sites: **16** decreased the count on a fixed schedule, 8 used Shopify plugins (Hurrify, Booster); 6pm.com showed "Only X left" on almost every product. DP-012 in the study. Under the EU UCPD, falsely stating that a product is available only in very limited quantity to force an immediate decision is Annex I point 7, banned outright; the UK DMCC Act 2024 keeps it with direct CMA fines; the FTC treats fake scarcity as deception. Number-free "limited quantities" copy (49 instances in Mathur) is not illegal in itself but is the form most often used without data behind it.',
  principles: [
    { id: 'SC-019', name: 'Low-stock indicator ("Only 3 left")', grade: 'C' },
    { id: 'SC-007', name: 'Limited quantity vs limited time (Aggarwal, Jun, Huh 2011)', grade: 'B', note: 'Quantity messages beat time messages on purchase intent, via competition.' },
    { id: 'SC-006', name: 'Demand scarcity vs supply scarcity', grade: 'B' },
    { id: 'SC-005', name: 'Cookie experiment (Worchel, Lee, Adewole 1975)', grade: 'B', note: 'Items that became scarce were rated higher than always-scarce ones.' },
    { id: 'SC-020', name: 'High-demand messages ("Selling fast", "Sold N times today")', grade: 'B' },
    { id: 'DP-012', name: 'Fake low stock / high demand', grade: 'B' }
  ],
  evidence: 'Mathur 2019 (~53,000 product pages, ~11,000 shops): low stock is the most common pressure technique, **632** instances on **581** sites, **17** deceptive. CMA (Drossos et al. 2019, field experiment, 1,000+ users): both low-availability and high-demand messages raised add-to-cart clicks. Aggarwal, Jun & Huh 2011: quantity scarcity beats time scarcity on purchase intent.',
  designRules: ['US-004', 'US-005', 'US-014', 'US-017'],
  sources: [
    { label: 'Mathur et al. 2019, Dark Patterns at Scale', url: 'https://arxiv.org/abs/1907.07032' },
    { label: 'Baymard, Badge UI', url: 'https://baymard.com/blog/badge-ui' },
    { label: 'Worchel, Lee & Adewole 1975, JPSP 32(5)', url: 'https://doi.org/10.1037/0022-3514.32.5.906' }
  ],
  checklist: [
    '**The number comes from live inventory and appears only under the threshold (≤ 5 units or ≤ 10%).**',
    'Stock is shown for the selected variant, within 16 px of the CTA.',
    'Sold-out state offers a back-in-stock alert.'
  ],
  variants: [
    {
      id: 'stock-indicator-pdp-line',
      name: 'PDP line above the button',
      note: 'The Amazon/6pm form done honestly: one 14 px line with an icon, exact number, 12 px above the CTA.',
      tags: ['e-commerce', 'PDP'],
      html: `
<div class="si1">
  <p class="si1-price cl-tnum">€129.00</p>
  <p class="si1-line">{{icon:package}}Only 3 left in stock</p>
  <button class="cl-btn si1-btn" type="button">{{icon:shopping-cart:regular}} Add to basket</button>
  <p class="si1-ship">{{icon:truck}}<span>Ships tomorrow from Leeds · free returns for 30 days</span></p>
</div>`,
      css: `
.si1{max-width:340px;display:flex;flex-direction:column;gap:12px}
.si1-price{margin:0;font:var(--display-weight) 26px/1 var(--font-display);color:var(--ink)}
.si1-line{display:flex;align-items:center;gap:8px;margin:0;font-size:14px;font-weight:600;color:var(--danger-ink)}
.si1-line .cl-icon{font-size:18px;color:inherit}
.si1-btn{width:100%;font-size:16px;cursor:pointer}
.si1-ship{display:flex;align-items:flex-start;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.si1-ship .cl-icon{font-size:16px}`
    },
    {
      id: 'stock-indicator-card-badge',
      name: 'Badge on one listing card',
      note: 'In a grid only the card under the threshold gets the red pill; the others stay clean so the signal is not diluted (Baymard).',
      tags: ['e-commerce', 'listing', 'grid'],
      html: `
<ul class="si2">
  <li class="si2-card"><div class="cl-product si2-c1">{{photo:p-sneaker|Pace knit runner in sage, side view}}</div><p class="si2-n">Pace knit runner, sage</p><p class="si2-p cl-tnum">€69</p></li>
  <li class="si2-card"><div class="si2-media cl-feature"><div class="cl-product si2-c2">{{photo:p-sneaker|Pace knit runner in rust, side view}}</div><span class="si2-badge">{{icon:package:regular}}Only 2 left</span></div><p class="si2-n">Pace knit runner, rust</p><p class="si2-p cl-tnum">€69</p></li>
  <li class="si2-card"><div class="cl-product si2-c3">{{photo:p-sneaker|Pace knit runner in navy, side view}}</div><p class="si2-n">Pace knit runner, navy</p><p class="si2-p cl-tnum">€69</p></li>
</ul>`,
      css: `
.si2{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px;max-width:620px;margin:0;padding:0;list-style:none}
.si2-card{min-width:0}
.si2-media{position:relative;border-radius:var(--radius-m)}
.si2 .si2-card .si2-c1 > img{filter:hue-rotate(70deg) saturate(.7)}
.si2 .si2-card .si2-c2 > img{filter:hue-rotate(-20deg) saturate(1.3)}
.si2 .si2-card .si2-c3 > img{filter:hue-rotate(200deg) saturate(.8) brightness(.85)}
.si2-badge{position:absolute;z-index:3;top:8px;left:8px;display:inline-flex;align-items:center;gap:4px;height:26px;padding:0 10px;border-radius:var(--radius-pill);background:var(--si2-red,var(--danger));color:#fff;font-size:12px;font-weight:700;box-shadow:var(--shadow-1)}
.si2-badge .cl-icon{font-size:14px;color:inherit}
[data-theme="dark"] .si2{--si2-red:color-mix(in oklch,var(--danger) 52%,black)}
.si2-n{margin:10px 0 2px;font-size:14px;color:var(--ink)}
.si2-p{margin:0;font:var(--display-weight) 16px/1.2 var(--font-display);color:var(--ink)}`
    },
    {
      id: 'stock-indicator-demand',
      name: 'Quantity framed as demand',
      note: 'US-005: remaining units next to units sold in a stated window, so the scarcity reads as popularity, not accident.',
      tags: ['DTC', 'PDP', 'social proof'],
      html: `
<div class="si3">
  <div class="si3-head"><div class="cl-product si3-img">{{photo:p-coffee|Bag of Ethiopia Guji single-lot coffee beans}}</div>
  <div class="si3-row">
    <span class="cl-live si3-dot" aria-hidden="true"></span>
    <p class="si3-t"><strong>4 left</strong> of this roast <span class="si3-sep" aria-hidden="true">·</span> {{icon:trend-up}}<strong>23 bags</strong> sold in the last 24 hours</p>
  </div></div>
  <p class="si3-sub">{{icon:calendar-blank}}<span>Single-lot Ethiopia Guji, roasted Monday. The next lot ships 2 December.</span></p>
  <button class="cl-btn si3-btn" type="button">{{icon:shopping-bag:regular}} Add 250 g, £12.50</button>
</div>`,
      css: `
.si3{max-width:420px;padding:16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--warn-soft)}
.si3-head{display:flex;align-items:center;gap:14px}
.si3-img{width:64px;flex:none;box-shadow:var(--shadow-1)}
.si3-row{display:flex;align-items:flex-start;gap:10px}
.si3-dot{margin-top:7px;background:var(--warn)}
.si3-t{margin:0;font-size:15px;color:var(--ink)}
.si3-sep{color:var(--ink-2)}
.si3-t .cl-icon{margin-right:3px;font-size:16px;color:var(--warn-ink)}
.si3-sub{display:flex;align-items:flex-start;gap:6px;margin:12px 0 14px;font-size:13px;color:var(--ink-2)}
.si3-sub .cl-icon{font-size:15px}
.si3-btn{width:100%;font-size:15px;cursor:pointer}`
    },
    {
      id: 'stock-indicator-batch-bar',
      name: 'Batch progress bar',
      note: 'A numbered small batch: 8 px bar, "41 of 200 left", reason for the limit. Fits makers, wine, limited editions and drops.',
      tags: ['limited edition', 'maker', 'DTC'],
      html: `
<div class="si4">
  <p class="si4-k">{{icon:fire}}Batch 07 · hand-thrown stoneware</p>
  <div class="si4-lbl"><span><strong class="cl-tnum">41</strong> of 200 mugs left</span><span class="cl-tnum">80% sold</span></div>
  <div class="si4-bar" role="img" aria-label="159 of 200 sold, 41 left"><span style="width:79.5%"></span></div>
  <p class="si4-why">{{icon:info}}<span>Each batch is one kiln firing. Batch 08 is planned for February.</span></p>
  <a class="cl-btn si4-btn" href="#">Reserve a mug, £34 {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.si4{max-width:400px}
.si4-k{display:flex;align-items:center;gap:6px;margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-2)}
.si4-k .cl-icon{font-size:16px}
.si4-lbl{display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;font-size:14px;color:var(--ink-2)}
.si4-lbl strong{font:var(--display-weight) 18px/1 var(--font-display);color:var(--ink)}
.si4-bar{height:8px;border-radius:var(--radius-pill);background:var(--surface-2);overflow:hidden;border:1px solid var(--line)}
.si4-bar span{display:block;height:100%;background:var(--accent)}
.si4-why{display:flex;align-items:flex-start;gap:6px;margin:10px 0 16px;font-size:13px;color:var(--ink-2)}
.si4-why .cl-icon{font-size:15px}
.si4-btn{display:flex;width:100%}`
    },
    {
      id: 'stock-indicator-size-level',
      name: 'Stock per size',
      note: 'Fashion PDP: the size grid itself shows "2 left" under the scarce sizes and crosses out sold-out ones; the line updates with the selection.',
      tags: ['fashion', 'PDP', 'JS'],
      html: `
<fieldset class="si5">
  <legend class="si5-lg">Size <span class="si5-guide">EU</span></legend>
  <div class="si5-grid">
    <label class="si5-opt"><input type="radio" name="si5" value="38" data-left="12"><span>38</span></label>
    <label class="si5-opt"><input type="radio" name="si5" value="39" data-left="2"><span>39<small>2 left</small></span></label>
    <label class="si5-opt"><input type="radio" name="si5" value="40" data-left="9" checked><span>40</span></label>
    <label class="si5-opt"><input type="radio" name="si5" value="41" data-left="1"><span>41<small>1 left</small></span></label>
    <label class="si5-opt si5-out"><input type="radio" name="si5" value="42" data-left="0" disabled><span>42<small>Sold out</small></span></label>
  </div>
  <p class="si5-msg" role="status" aria-live="polite">{{icon:package}}<span class="si5-txt"></span></p>
  <button class="cl-btn si5-btn" type="button">{{icon:shopping-bag:regular}} Add to bag</button>
</fieldset>`,
      css: `
.si5{max-width:400px;margin:0;padding:0;border:0}
.si5-lg{display:flex;align-items:center;gap:8px;margin-bottom:10px;padding:0;font-weight:700;color:var(--ink)}
.si5-guide{font-weight:400;color:var(--ink-2)}
.si5-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.si5-opt{position:relative;cursor:pointer}
.si5-opt input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.si5-opt span{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:54px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);font:var(--display-weight) 16px/1.2 var(--font-display);font-variant-numeric:tabular-nums;color:var(--ink);transition:border-color .2s var(--ease-out),box-shadow .2s var(--ease-out)}
.si5-opt small{font:600 10.5px/1.3 var(--font-text);color:var(--danger-ink)}
.si5-opt input:checked+span{border-color:var(--hairline);box-shadow:inset 0 0 0 1px var(--hairline),var(--shadow-1);background:var(--accent-soft)}
.si5-opt input:focus-visible+span{outline:3px solid var(--accent);outline-offset:2px}
.si5-out span{color:var(--ink-3);background:repeating-linear-gradient(135deg,transparent 0 6px,var(--surface-2) 6px 7px);cursor:not-allowed}
.si5-out small{color:var(--ink-3)}
.si5-msg{display:flex;align-items:center;gap:6px;min-height:20px;margin:10px 0;font-size:14px;color:var(--ink-2)}
.si5-msg .cl-icon{font-size:17px;color:inherit}
.si5-msg.si5-low{color:var(--danger-ink);font-weight:600}
.si5-btn{width:100%;font-size:16px;cursor:pointer}`,
      js: `
(() => {
  document.querySelectorAll('.si5').forEach((root) => {
    const msg = root.querySelector('.si5-msg'), txt = root.querySelector('.si5-txt');
    const render = () => {
      const r = root.querySelector('input:checked');
      if (!r) return;
      const n = +r.dataset.left;
      // Threshold: show the count only at 5 or fewer, as US-004 prescribes.
      if (n <= 5) { txt.textContent = 'Only ' + n + ' left in size ' + r.value; msg.classList.add('si5-low'); }
      else { txt.textContent = 'Size ' + r.value + ' in stock, ships tomorrow'; msg.classList.remove('si5-low'); }
    };
    root.addEventListener('change', render);
    render();
  });
})();`
    },
    {
      id: 'stock-indicator-at-this-price',
      name: '"Only 3 left at this price"',
      note: 'Booking.com para 18d wording for electronics or refurbished stock: the scarcity is at a price level, and the next price is stated.',
      tags: ['electronics', 'refurbished', 'pricing'],
      html: `
<div class="si6 cl-spot">
  <div class="si6-grade"><span class="si6-g">{{icon:seal-check}}Grade A</span><span>iPhone 14 · 128 GB · Midnight</span></div>
  <p class="si6-price cl-tnum">€479</p>
  <p class="si6-line">{{icon:tag}}<span>Only <strong>3 left at this price</strong>. The next units in Grade A are €509.</span></p>
  <button class="cl-btn si6-btn" type="button">Buy for €479 {{icon:arrow-right:regular}}</button>
  <p class="si6-rr">{{icon:shield-check}}12-month warranty · 30-day returns</p>
</div>`,
      css: `
.si6{max-width:360px;padding:var(--space-5);border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-1)}
.si6-grade{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:14px;color:var(--ink-2)}
.si6-g{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:var(--radius-s);background:var(--positive-soft);color:var(--positive-ink);font-weight:700;font-size:12px}
.si6-g .cl-icon{font-size:14px;color:inherit}
.si6-price{margin:12px 0 6px;font:var(--display-weight) 32px/1 var(--font-display);color:var(--ink)}
.si6-line{display:flex;align-items:flex-start;gap:8px;margin:0 0 14px;padding:8px 10px;border-left:2px solid var(--danger);background:var(--danger-soft);font-size:14px;color:var(--ink)}
.si6-line .cl-icon{margin-top:1px;font-size:17px;color:var(--danger-ink)}
.si6-btn{width:100%;font-size:15px;cursor:pointer}
.si6-rr{display:flex;justify-content:center;align-items:center;gap:6px;margin:10px 0 0;font-size:13px;color:var(--ink-2)}
.si6-rr .cl-icon{font-size:16px}`
    },
    {
      id: 'stock-indicator-back-in-stock',
      name: 'Sold out + back-in-stock alert',
      note: 'The honest end state: sold out, when the restock is expected, and an email field instead of a dead button. Try it.',
      tags: ['e-commerce', 'sold out', 'JS'],
      html: `
<form class="si7" novalidate>
  <div class="si7-head"><div class="cl-product si7-img">{{photo:p-sneaker|Juniper trail runner, side view}}</div><p class="si7-state"><span class="si7-pill">Sold out</span>{{icon:calendar-blank}} Restock expected week of 8 December</p></div>
  <p class="si7-p">The Juniper trail runner in UK 9 sold out in four days. Leave your email and we will write once, when it is back.</p>
  <label class="si7-lbl" for="si7-mail">Email</label>
  <div class="si7-row">
    <span class="si7-field">{{icon:envelope-simple}}<input class="si7-in" id="si7-mail" type="email" autocomplete="email" placeholder="you@example.com" required></span>
    <button class="cl-btn si7-btn" type="submit">{{icon:bell-ringing:regular}} Notify me</button>
  </div>
  <p class="si7-msg" role="status" aria-live="polite"></p>
</form>`,
      css: `
.si7{max-width:420px;padding:var(--space-5);border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2)}
.si7-head{display:flex;align-items:center;gap:14px;margin:0 0 10px}
.si7-img{width:64px;flex:none}
.si7-img > img{filter:grayscale(.6)}
.si7-state{display:flex;align-items:center;gap:6px 8px;flex-wrap:wrap;margin:0;font-size:14px;color:var(--ink)}
.si7-state .cl-icon{font-size:16px}
.si7-pill{margin-right:4px;padding:3px 9px;border-radius:var(--radius-pill);background:var(--ink);color:var(--paper);font-size:12px;font-weight:700}
.si7-p{margin:0 0 14px;font-size:14px;color:var(--ink-2)}
.si7-lbl{display:block;margin-bottom:6px;font-size:13px;font-weight:600;color:var(--ink)}
.si7-row{display:flex;gap:8px;flex-wrap:wrap}
.si7-field{position:relative;flex:1 1 180px;display:flex}
.si7-field > .cl-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none}
.si7-in{flex:1;min-width:0;min-height:48px;padding:0 12px 0 40px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);font:inherit}
.si7-in:focus-visible{outline:3px solid var(--accent);outline-offset:1px}
.si7-in[aria-invalid="true"]{border-color:var(--danger)}
.si7-btn{min-height:48px;padding:0 18px;cursor:pointer}
.si7-msg{min-height:20px;margin:10px 0 0;font-size:13px;color:var(--ink)}`,
      js: `
(() => {
  document.querySelectorAll('.si7').forEach((form) => {
    const input = form.querySelector('.si7-in'), msg = form.querySelector('.si7-msg');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!input.checkValidity()) { input.setAttribute('aria-invalid', 'true'); msg.textContent = 'Enter an email like name@example.com'; input.focus(); return; }
      input.removeAttribute('aria-invalid');
      msg.textContent = 'Done. We will email ' + input.value + ' when UK 9 is back.';
      form.querySelector('.si7-btn').textContent = 'Saved';
    });
  });
})();`
    },
    {
      id: 'stock-indicator-pickup-store',
      name: 'Store availability list',
      note: 'For omnichannel retail: stock by nearby store with plain levels (in stock / low / none), click and collect as the action.',
      tags: ['retail', 'local', 'omnichannel'],
      html: `
<div class="si8">
  <p class="si8-h">{{icon:storefront}}Pick up today near SW11</p>
  <ul class="si8-list">
    <li class="si8-best"><span class="si8-s">{{icon:map-pin}}Clapham Junction · 0.6 mi</span><span class="si8-l si8-ok">{{icon:check-circle}}In stock</span></li>
    <li><span class="si8-s">{{icon:map-pin}}Battersea Power Station · 1.2 mi</span><span class="si8-l si8-low">{{icon:warning-circle}}2 left</span></li>
    <li><span class="si8-s">{{icon:map-pin}}Fulham Broadway · 2.1 mi</span><span class="si8-l si8-no">{{icon:x-circle}}Not in store</span></li>
  </ul>
  <a class="cl-btn si8-btn" href="#">Reserve at Clapham Junction {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.si8{max-width:420px;padding:16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-1)}
.si8-h{display:flex;align-items:center;gap:8px;margin:0 0 10px;font:var(--display-weight) 18px/1.2 var(--font-display);color:var(--ink)}
.si8-h .cl-icon{font-size:20px}
.si8-list{margin:0 0 14px;padding:0;list-style:none}
.si8-list li{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--line);font-size:14px}
.si8-s{display:flex;align-items:center;gap:6px;min-width:0;color:var(--ink)}
.si8-s .cl-icon{font-size:16px;color:var(--ink-3)}
.si8-best .si8-s .cl-icon{color:var(--icon)}
.si8-l{flex:none;display:inline-flex;align-items:center;gap:6px;font-weight:600;font-size:13px}
.si8-l .cl-icon{font-size:16px;color:inherit}
.si8-ok{color:var(--positive-ink)}
.si8-low{color:var(--danger-ink)}
.si8-no{color:var(--ink-2)}
.si8-btn{display:flex;width:100%}`
    },
    {
      id: 'stock-indicator-mobile-sticky',
      name: 'Mobile sticky bar',
      note: 'US-014 on mobile: price, "3 left" and the button in a 72 px sticky bar, so scarcity and CTA never separate on scroll.',
      tags: ['mobile', 'sticky', 'e-commerce'],
      height: 440,
      html: `
<div class="si10">
  <div class="si10-page" aria-hidden="true"><div class="cl-photo si10-img">{{photo:f-woman-4|Model wearing the Oat crew-neck knit in size M}}</div><i></i><i></i><i class="si10-s"></i><i></i></div>
  <div class="si10-bar">
    <div class="si10-info"><span class="si10-p cl-tnum">€58</span><span class="si10-l">{{icon:package}}Only 3 left in Oat / M</span></div>
    <button class="cl-btn si10-btn" type="button">{{icon:shopping-bag:regular}} Add to bag</button>
  </div>
</div>`,
      css: `
.si10{position:relative;max-width:390px;height:400px;margin:0 auto;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);overflow:hidden}
.si10-page{padding:16px;display:grid;gap:10px}
.si10-img{aspect-ratio:auto;height:190px}
.si10-img > img{object-position:50% 25%}
.si10-page i{display:block;height:10px;border-radius:var(--radius-pill);background:var(--surface-2)}
.si10-page .si10-s{width:50%}
.si10-bar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;min-height:72px;padding:10px 14px;background:var(--surface);border-top:1px solid var(--line);box-shadow:0 -6px 20px oklch(0% 0 0 / .08)}
.si10-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.si10-p{font:var(--display-weight) 18px/1 var(--font-display);color:var(--ink)}
.si10-l{display:flex;align-items:center;gap:4px;font-size:12px;font-weight:600;color:var(--danger-ink)}
.si10-l .cl-icon{font-size:14px;color:inherit}
.si10-btn{flex:none;min-height:48px;padding:0 20px;cursor:pointer}`
    },
    {
      id: 'stock-indicator-fake-decrement',
      name: 'Scheduled fake decrement (DP)',
      note: 'The Hurrify/Booster plugin pattern Mathur caught: the count drops on a timer whatever people buy, and resets on reload.',
      tags: ['dark pattern', 'e-commerce', 'JS'],
      dp: 'Fake low stock (US-004, DP-012). The number is not inventory: it drops by one every few seconds and starts again at 9 on every page load, like 16 of the 17 deceptive low-stock messages in Mathur 2019. Falsely claiming very limited availability is banned outright under UCPD Annex I point 7 in the EU and on the UK DMCC Act 2024 blacklist. Fix: read stock from the inventory system and show it only below a real threshold.',
      html: `
<div class="si9">
  <p class="si9-t">{{icon:fire:fill}}Hurry! Only <b class="si9-n cl-tnum">9</b> left in stock</p>
  <div class="si9-bar" aria-hidden="true"><span class="si9-fill"></span></div>
  <button class="si9-btn" type="button">Buy now</button>
  <p class="si9-flag">{{icon:warning}}<span>Flag: no one is buying. The count is a script that ticks down and resets on reload.</span></p>
</div>`,
      css: `
.si9{--si9-red:var(--danger);max-width:320px;padding:var(--space-5);border:1px dashed var(--danger);border-radius:var(--radius-m);background:var(--surface)}
[data-theme="dark"] .si9{--si9-red:color-mix(in oklch,var(--danger) 52%,black)}
.si9-t{display:flex;align-items:center;gap:6px;margin:0 0 8px;font-weight:700;color:var(--danger-ink)}
.si9-t .cl-icon{font-size:18px;color:inherit}
.si9-bar{height:8px;border-radius:var(--radius-pill);background:var(--surface-2);overflow:hidden}
.si9-fill{display:block;height:100%;width:90%;background:var(--danger);transition:width .4s}
.si9-btn{width:100%;min-height:48px;margin-top:14px;border:0;border-radius:var(--radius-btn);background:var(--si9-red);color:#fff;font-weight:700;cursor:pointer}
.si9-btn:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.si9-flag{display:flex;align-items:flex-start;gap:6px;margin:10px 0 0;font-size:12px;color:var(--ink-2)}
.si9-flag .cl-icon{font-size:15px;color:var(--danger-ink)}`,
      js: `
(() => {
  document.querySelectorAll('.si9').forEach((root) => {
    // DARK PATTERN demo: stock invented at 9 on load and decremented on a schedule.
    let n = 9;
    const out = root.querySelector('.si9-n'), fill = root.querySelector('.si9-fill');
    setInterval(() => { n = n > 2 ? n - 1 : 9; out.textContent = n; fill.style.width = n * 10 + '%'; }, 4000);
  });
})();`
    }
  ]
});
