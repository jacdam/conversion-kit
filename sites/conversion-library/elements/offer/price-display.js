CL.element({
  id: 'price-display',
  family: 'offer',
  name: 'Price display',
  summary: 'How the single price is written: big whole number, small currency, no ",00", the period in secondary text, plus the optional anchor, per-day line, "free" extras and instalments.',
  what: 'The price is the most re-read line on any offer. Its typography decides whether it looks calm and confident or cheap and shouty, and the small lines around it (a struck reference price, "billed yearly", "or 3 × €349") decide whether the number reads as fair. Most buyers do not know the market price, so the reference you print becomes theirs.',
  use: [
    'Every price on a pricing card, PDP buy box, sales page or checkout summary.',
    'With a real reference price (list price actually charged, monthly price next to annual) to anchor against.',
    'High one-off amounts, where an instalment option or a per-unit line makes the number easier to accept.'
  ],
  avoid: [
    'A "was" price that was never charged: that is a fictitious reference price, illegal under the EU Omnibus rule (lowest price of the last 30 days) and UK/US guidance.',
    'Per-day framing as the headline for B2B or high prices: "€0.33 a day" for €1,200/year reads as manipulative.',
    'Charm endings on every price of the page, or on luxury and enterprise prices: use round numbers there.'
  ],
  placement: 'In the card order **plan name → one-line profile → price → billing line → CTA → features**. Price **40–56 px** desktop, **36–44 px** mobile. Secondary lines (billing, per-day, instalments) **13–16 px** directly under the price, never more than 8 px away.',
  rules: [
    'Whole number large (weight 600–700, `tabular-nums lining-nums`), **currency symbol at 0.45em** top-aligned or absent, **no ",00"** on round prices, cents at 0.45em superscript.',
    'Period ("/month") at text size 14–16 px, secondary colour, same baseline as the number.',
    'Use a 9-ending **only when it lowers the left digit** (€49 not €50, €1,990 not €2,000). €47 vs €48 does nothing. Premium and luxury prices stay round (€190, €3,000).',
    'Struck reference price **before** the current price, **precise** (€1,488 not €1,500), at **60–70%** of the current price size, secondary colour, 1.5 px line. The current price is **at most 1.25×** the struck one.',
    'Saving badge in **euros for amounts above €100** ("Save €300"), in **percent below** ("−25%"). Red only for deep discounts.',
    'Per-day or per-unit reframing only as a **secondary line** 13–14 px, for small recurring amounts or donations.',
    'Write **"Free"** as a word, same size as other prices; never "€0.00". Name zero-cost extras with the word "free" next to the price.',
    'Instalments: number of payments first ("3 × €349"), **total shown** ("€1,047 total"), and the one-payment saving stated.',
    'Accessible: wrap struck prices in `<s>` with a screen-reader text ("Was €1,488, now €1,190").'
  ],
  mistakes: [
    '"€49,00" with the currency at full size.',
    'A huge discounted price next to a tiny unreadable struck price.',
    'A round anchor (€2,000) or a "was" price never actually charged.',
    'Instalment amount large with no total, or a hidden instalment surcharge.',
    'Different fonts or proportional digits across cards, so prices do not line up.'
  ],
  dp: 'A reference price that was never charged is a fictitious reference price (DP-034): banned by the EU Omnibus Directive (show the lowest price of the prior 30 days), the UK DMCC Act 2024 and the FTC Guides Against Deceptive Pricing. Hiding the recurring price or the instalment total in small grey text is hidden information (DP-019).',
  principles: [
    { id: 'PR-013', name: 'Prices ending in 9 (charm pricing)', grade: 'A', note: 'Anderson & Simester: a dress moved from $34 to $39 sold about a third more.' },
    { id: 'PR-014', name: 'Left-digit effect', grade: 'B', note: 'Thomas & Morwitz 2005: works only when the left digit changes.' },
    { id: 'PR-002', name: 'Struck reference price ("was / now")', grade: 'A', note: 'Compeau & Grewal 1998 meta-analysis: reference prices raise perceived value and intent.' },
    { id: 'PR-018', name: 'Visual congruency: smaller sale price', grade: 'B', note: 'Coulter & Coulter 2005: a low price in smaller type is judged cheaper.' },
    { id: 'PR-025', name: 'Pennies-a-day (temporal reframing)', grade: 'B' },
    { id: 'PR-032', name: 'Zero price effect ("free")', grade: 'B', note: 'Shampanier, Mazar & Ariely 2007.' },
    { id: 'PR-047', name: 'Instalments and Buy Now Pay Later', grade: 'B' }
  ],
  evidence: 'Anderson & Simester 2003: moving a price from **$44 to $49** raised demand **up to 30%** in 3 field tests, weaker when many prices end in 9. Shampanier, Mazar & Ariely 2007: Hershey\'s share went from **27% to 69%** when its price went from 1¢ to 0¢. Yang, Kimes & Sessarego 2009 (Cornell, 201 checks, one restaurant): menus without "$" spent **+$1.87 per person (8.15%)**, not significant in the full model.',
  designRules: ['PT-005', 'PT-006', 'PT-007', 'PT-009', 'PT-010', 'PT-017'],
  sources: [
    { label: 'Paddle, Psychological pricing', url: 'https://www.paddle.com/blog/psychological-pricing' },
    { label: 'HBR, Mind Your Pricing Cues (Anderson & Simester 2003)', url: 'https://hbr.org/2003/09/mind-your-pricing-cues' },
    { label: 'Yang, Kimes & Sessarego 2009, Cornell CHR', url: 'https://hdl.handle.net/1813/71169' }
  ],
  checklist: [
    '**Struck prices are real prices charged in the last 30 days, precise, and not dwarfed by the new price.**',
    'Small currency, no ",00", period in secondary text, tabular numbers.',
    'Instalments show the number of payments first and the total.'
  ],
  variants: [
    {
      id: 'price-display-saas-card',
      name: 'Card price, small currency',
      note: 'The clean SaaS default: large whole number, currency at 0.45em top-aligned, period at text size, billing line underneath.',
      tags: ['SaaS', 'pricing card'],
      html: `
<div class="pd1">
  <p class="pd1-plan">{{icon:users-three}}Studio</p>
  <p class="pd1-price"><span class="pd1-cur">€</span><span class="pd1-n">49</span><span class="pd1-per">/month</span></p>
  <p class="pd1-bill">{{icon:receipt}}per workspace, billed monthly · VAT excluded</p>
</div>`,
      css: `
.pd1{display:inline-grid;gap:6px;color:var(--ink)}
.pd1-plan{display:flex;align-items:center;gap:8px;margin:0;font:var(--display-weight) 18px/1.2 var(--font-display)}
.pd1-plan .cl-icon{font-size:22px}
.pd1-price{display:flex;align-items:flex-start;margin:0;font-variant-numeric:tabular-nums lining-nums}
.pd1-cur{margin:.25em 2px 0 0;font:var(--display-weight) 24px/1 var(--font-display)}
.pd1-n{font:var(--display-weight) 56px/1 var(--font-display);letter-spacing:-.035em}
.pd1-per{align-self:flex-end;margin:0 0 .35em 6px;font-size:15px;color:var(--ink-2)}
.pd1-bill{display:flex;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.pd1-bill .cl-icon{font-size:15px;color:var(--ink-3)}`
    },
    {
      id: 'price-display-charm-round',
      name: 'Charm vs round, side by side',
      note: 'A teaching pair: 9-ending only where it drops the left digit (€49, €1,990), round on the premium (€190) and luxury (€3,000).',
      tags: ['reference', 'SaaS', 'luxury'],
      html: `
<div class="pd2">
  <div class="pd2-cell pd2-cell--ok"><span class="pd2-k">{{icon:check-circle}}Base plan</span><span class="pd2-n cl-tnum">€49</span><span class="pd2-why">Left digit drops from 5 to 4: use the 9.</span></div>
  <div class="pd2-cell pd2-cell--ok"><span class="pd2-k">{{icon:check-circle}}One-off package</span><span class="pd2-n cl-tnum">€1,990</span><span class="pd2-why">Stays under the €2,000 threshold.</span></div>
  <div class="pd2-cell pd2-cell--no"><span class="pd2-k">{{icon:x-circle}}Pointless</span><span class="pd2-n cl-tnum">€47</span><span class="pd2-why">€47 vs €48: same left digit, no effect.</span></div>
  <div class="pd2-cell pd2-cell--ok"><span class="pd2-k">{{icon:check-circle}}Premium plan</span><span class="pd2-n cl-tnum">€190</span><span class="pd2-why">Round signals quality on the top tier.</span></div>
  <div class="pd2-cell pd2-cell--ok"><span class="pd2-k">{{icon:check-circle}}Watch, luxury</span><span class="pd2-n cl-tnum">€3,000</span><span class="pd2-why">Prestige price: round, no badge, no instalments up front.</span></div>
</div>`,
      css: `
.pd2{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:1px;max-width:920px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--line);overflow:hidden}
.pd2-cell{display:grid;align-content:start;gap:6px;padding:18px;background:var(--surface);color:var(--ink)}
.pd2-k{display:flex;align-items:center;gap:6px;font:500 11px/1.2 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.pd2-k .cl-icon{font-size:16px;color:var(--positive)}
.pd2-cell--no .pd2-k .cl-icon{color:var(--danger)}
.pd2-n{font:var(--display-weight) 38px/1 var(--font-display);letter-spacing:-.03em}
.pd2-cell--no{background:var(--surface-2)}
.pd2-cell--no .pd2-n{color:var(--ink-2);text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:var(--danger)}
.pd2-why{font-size:13px;line-height:1.4;color:var(--ink-2)}`
    },
    {
      id: 'price-display-strike-anchor',
      name: 'Struck anchor, horizontal',
      note: 'Black Friday PDP price: precise list price struck at 65% size on the left, current price on the right, saving in euros because the amount is over €100.',
      tags: ['e-commerce', 'PDP', 'sale'],
      html: `
<div class="pd3">
  <p class="pd3-row">
    <s class="pd3-was cl-tnum"><span class="cl-sr">List price </span>€1,488</s>
    <span class="pd3-now cl-tnum"><span class="cl-sr">now </span>€1,190</span>
    <span class="pd3-save">{{icon:tag}}Save €298</span>
  </p>
  <p class="pd3-fine">{{icon:clock}}<span>Lowest price in the last 30 days: €1,349 · Sale ends 1 December, 23:59 CET</span></p>
</div>`,
      css: `
.pd3{display:inline-grid;gap:8px;color:var(--ink)}
.pd3-row{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 20px;margin:0}
.pd3-was{font:var(--display-weight) 28px/1 var(--font-display);color:var(--ink-2);text-decoration-thickness:1.5px;text-decoration-color:var(--ink-3)}
.pd3-now{font:var(--display-weight) 42px/1 var(--font-display);letter-spacing:-.03em}
.pd3-save{display:inline-flex;align-items:center;gap:6px;align-self:center;padding:5px 10px;border-radius:var(--radius-s);background:var(--positive-soft);color:var(--ink);font-weight:600;font-size:14px}
.pd3-save .cl-icon{font-size:15px;color:var(--positive)}
.pd3-fine{display:flex;align-items:flex-start;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.pd3-fine .cl-icon{font-size:15px;margin-top:1px}`
    },
    {
      id: 'price-display-per-day',
      name: 'Per-day as a secondary line',
      note: 'Meal-kit subscription: the weekly price stays the headline; "€6.50 per meal" sits under it. Never lead with the per-day number.',
      tags: ['DTC', 'subscription'],
      html: `
<div class="pd4">
  <p class="pd4-main"><span class="pd4-n cl-tnum">€52</span><span class="pd4-per">/week</span></p>
  <p class="pd4-sub">{{icon:bowl-food}}<span>4 dinners for 2 · <strong class="cl-tnum">€6.50</strong> per serving</span></p>
  <p class="pd4-ship">{{icon:truck}}Free delivery on every box</p>
</div>`,
      css: `
.pd4{display:inline-grid;gap:4px;padding:20px 24px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2);color:var(--ink)}
.pd4-main{display:flex;align-items:baseline;gap:6px;margin:0}
.pd4-n{font:var(--display-weight) 48px/1 var(--font-display);letter-spacing:-.03em}
.pd4-per{font-size:16px;color:var(--ink-2)}
.pd4-sub{display:flex;align-items:center;gap:6px;margin:4px 0 0;font-size:14px;color:var(--ink-2)}
.pd4-sub .cl-icon{font-size:17px}
.pd4-sub strong{color:var(--ink)}
.pd4-ship{display:flex;align-items:center;gap:6px;margin:8px 0 0;padding-top:10px;border-top:1px solid var(--line);font-weight:600;font-size:14px;color:var(--positive-ink)}
.pd4-ship .cl-icon{font-size:18px;color:var(--positive)}`
    },
    {
      id: 'price-display-free-extras',
      name: '"Free" in words, extras named',
      note: 'Shopify-style ladder: the free tier says Free at full size; the paid price lists zero-cost extras with the word "free" right next to it.',
      tags: ['SaaS', 'PLG', 'e-commerce'],
      html: `
<div class="pd5">
  <div class="pd5-col">
    <p class="pd5-name">{{icon:plant}}Hobby</p>
    <p class="pd5-n">Free</p>
    <p class="pd5-sub">Up to 50 orders a month</p>
  </div>
  <div class="pd5-col pd5-col--paid cl-spot">
    <p class="pd5-name">{{icon:storefront}}Shop</p>
    <p class="pd5-n cl-tnum">€39<span>/month</span></p>
    <ul class="pd5-free"><li>{{icon:gift}}<span><b>Free</b> setup call with a store expert</span></li><li>{{icon:gift}}<span><b>Free</b> custom domain for year one</span></li><li>{{icon:gift}}<span><b>Free</b> migration from your old shop</span></li></ul>
  </div>
</div>`,
      css: `
.pd5{display:flex;flex-wrap:wrap;gap:16px;max-width:640px;color:var(--ink)}
.pd5-col{flex:1 1 220px;padding:20px 22px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.pd5-col--paid{border-color:var(--hairline);background:var(--raise);box-shadow:var(--shadow-1)}
.pd5-name{display:flex;align-items:center;gap:8px;margin:0;font:var(--display-weight) 16px/1.2 var(--font-display);color:var(--ink-2)}
.pd5-name .cl-icon{font-size:20px}
.pd5-n{margin:8px 0 6px;font:var(--display-weight) 46px/1 var(--font-display);letter-spacing:-.03em}
.pd5-n span{margin-left:4px;font:400 15px/1 var(--font-text);letter-spacing:0;color:var(--ink-2)}
.pd5-sub{margin:0;font-size:14px;color:var(--ink-2)}
.pd5-free{margin:12px 0 0;padding:12px 0 0;border-top:1px solid var(--line);list-style:none;display:grid;gap:8px;font-size:14px}
.pd5-free li{display:flex;align-items:flex-start;gap:8px}
.pd5-free .cl-icon{font-size:17px;color:var(--positive)}
.pd5-free b{color:var(--positive-ink)}`
    },
    {
      id: 'price-display-instalments',
      name: 'One payment vs instalments',
      note: 'High-ticket course: two radio cards, number of payments first, total visible, one-payment saving written, one CTA that changes text with the choice.',
      tags: ['course', 'high-ticket', 'info product'],
      html: `
<form class="pd6" onsubmit="return false">
  <fieldset class="pd6-fs"><legend class="pd6-lg">How would you like to pay?</legend>
    <label class="pd6-opt"><input type="radio" name="pd6" value="one" checked>
      <span class="pd6-box"><span class="pd6-t">{{icon:credit-card}}One payment</span><span class="pd6-n cl-tnum">€997</span><span class="pd6-s">Save €50 vs instalments</span></span></label>
    <label class="pd6-opt"><input type="radio" name="pd6" value="three">
      <span class="pd6-box"><span class="pd6-t">{{icon:calendar-dots}}3 monthly payments</span><span class="pd6-n cl-tnum">3 × €349</span><span class="pd6-s">€1,047 total · first today</span></span></label>
  </fieldset>
  <button class="pd6-cta cl-btn" type="submit"><span class="pd6-lbl">Enrol for €997</span>{{icon:arrow-right:regular}}</button>
  <p class="pd6-g">{{icon:shield-check}}30-day refund on either option.</p>
</form>`,
      css: `
.pd6{max-width:560px;color:var(--ink)}
.pd6-fs{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:0;padding:0;border:0}
.pd6-lg{margin-bottom:12px;padding:0;font:var(--display-weight) 18px/1.3 var(--font-display)}
.pd6-opt{position:relative;cursor:pointer}
.pd6-opt input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.pd6-box{display:grid;gap:4px;min-height:44px;padding:16px 18px;border:1.5px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.pd6-opt input:checked+.pd6-box{border:2px solid var(--accent);padding:15.5px 17.5px;background:var(--raise);box-shadow:var(--shadow-1)}
.pd6-opt input:focus-visible+.pd6-box{outline:2px solid var(--accent);outline-offset:2px}
.pd6-t{display:flex;align-items:center;gap:8px;font-weight:600;font-size:14px}
.pd6-t .cl-icon{font-size:18px}
.pd6-n{font:var(--display-weight) 30px/1.1 var(--font-display);letter-spacing:-.02em}
.pd6-s{font-size:13px;color:var(--ink-2)}
.pd6-cta{display:flex;width:100%;margin-top:16px}
.pd6-g{display:flex;align-items:center;justify-content:center;gap:6px;margin:10px 0 0;font-size:13px;color:var(--ink-2);text-align:center}
.pd6-g .cl-icon{font-size:16px}`,
      js: `
var root = document.querySelector('.pd6');
var btn = root.querySelector('.pd6-lbl');
root.querySelectorAll('input[name="pd6"]').forEach(function (r) {
  r.addEventListener('change', function () { btn.textContent = r.value === 'one' ? 'Enrol for €997' : 'Enrol: pay €349 today'; });
});`
    },
    {
      id: 'price-display-annual-equivalent',
      name: 'Annual equivalent, GoodUI style',
      note: 'Annual plan shown as the monthly equivalent, the monthly price and the 12× monthly sum struck as references and the yearly bill in small text, as GoodUI does ("$733 / month, billed yearly at $8,800").',
      tags: ['SaaS', 'annual'],
      html: `
<div class="pd7">
  <p class="pd7-label">{{icon:calendar-check}}Pro, yearly</p>
  <p class="pd7-row"><s class="pd7-was cl-tnum"><span class="cl-sr">Monthly plan </span>$880</s><span class="pd7-n cl-tnum">$733</span><span class="pd7-per">/month</span></p>
  <p class="pd7-bill cl-tnum">Billed yearly at $8,800 <s><span class="cl-sr">instead of </span>$10,560</s></p>
</div>`,
      css: `
.pd7{display:inline-grid;gap:6px;padding:22px 26px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2);color:var(--ink)}
.pd7-label .cl-icon{font-size:15px}
.pd7-label{display:flex;align-items:center;gap:6px;margin:0;font:500 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.pd7-row{display:flex;align-items:baseline;gap:6px;margin:4px 0 0}
.pd7-was{margin-right:10px;font:var(--display-weight) 32px/1 var(--font-display);color:var(--ink-2);text-decoration-thickness:1.5px;text-decoration-color:var(--ink-3)}
.pd7-n{font:var(--display-weight) 52px/1 var(--font-display);letter-spacing:-.035em}
.pd7-per{font-size:16px;color:var(--ink-2)}
.pd7-bill{margin:0;font-size:14px;color:var(--ink-2)}
.pd7-bill s{margin-left:6px;color:var(--ink-2);text-decoration-thickness:1.5px}`
    },
    {
      id: 'price-display-in-button',
      name: 'Price inside the CTA',
      note: 'DotComSecrets-style free-plus-shipping: the offer is "Free", the real cost sits as a second line inside the button so nothing is hidden.',
      tags: ['direct response', 'funnel', 'book'],
      html: `
<div class="pd8">
  <p class="pd8-h">Get the book <strong class="cl-mark">Free</strong></p>
  <a class="pd8-btn cl-btn" href="#"><span class="pd8-l1">Send me my free copy {{icon:arrow-right:regular}}</span><span class="pd8-l2">{{icon:truck}}You pay only €7.95 for shipping to the EU</span></a>
  <p class="pd8-note">{{icon:book-open}}Hardcover, 248 pages · ships in 2 working days</p>
</div>`,
      css: `
.pd8{display:grid;justify-items:start;gap:14px;max-width:460px;color:var(--ink)}
.pd8-h{margin:0;font:var(--display-weight) clamp(26px,4vw,36px)/1.1 var(--font-display);letter-spacing:-.02em}
.pd8-btn{display:flex;flex-direction:column;gap:4px;width:100%;padding:16px 22px;text-align:center}
.pd8-l1{display:inline-flex;align-items:center;gap:8px;font:var(--display-weight) 20px/1.2 var(--font-display)}
.pd8-l2{display:inline-flex;align-items:center;gap:6px;font:400 14px/1.3 var(--font-text);opacity:.92}
.pd8-btn .cl-icon{color:inherit}
.pd8-btn:hover .pd8-l1 .cl-icon{transform:translateX(3px)}
.pd8-note{display:flex;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.pd8-note .cl-icon{font-size:16px}`
    },
    {
      id: 'price-display-unit-pack',
      name: 'Quantity first, unit price',
      note: 'Skincare refill packs: quantity before price ("3 bottles for €78"), unit price in its own column so the bigger pack is easy to judge.',
      tags: ['DTC', 'e-commerce', 'bundle'],
      html: `
<div class="pd9-wrap"><div class="pd9-ph cl-product">{{photo:p-serum|Fifty-millilitre bottle of the refillable face serum}}</div>
<ul class="pd9" aria-label="Pack sizes">
  <li><span class="pd9-q">1 bottle</span><span class="pd9-p cl-tnum">€29</span><span class="pd9-u cl-tnum">€29.00 / 50 ml</span></li>
  <li class="pd9-best cl-feature"><span class="pd9-q">{{icon:seal-percent}}3 bottles</span><span class="pd9-p cl-tnum">€78</span><span class="pd9-u cl-tnum">€26.00 / 50 ml</span></li>
  <li><span class="pd9-q">6 bottles</span><span class="pd9-p cl-tnum">€144</span><span class="pd9-u cl-tnum">€24.00 / 50 ml</span></li>
</ul></div>`,
      css: `
.pd9-wrap{display:flex;flex-wrap:wrap;align-items:center;gap:18px;max-width:600px}
.pd9-ph{flex:0 0 132px}
.pd9{flex:1 1 300px;display:grid;gap:0;max-width:440px;margin:0;padding:0;list-style:none;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink)}
.pd9 li{display:grid;grid-template-columns:1fr auto auto;align-items:baseline;gap:4px 18px;padding:14px 18px;border-top:1px solid var(--line)}
.pd9 li:first-child{border-top:0}
.pd9-q{display:inline-flex;align-items:center;gap:6px;font-weight:600}
.pd9-q .cl-icon{font-size:17px}
.pd9-p{font:var(--display-weight) 22px/1 var(--font-display);text-align:right}
.pd9-u{min-width:9.5em;font-size:13px;color:var(--ink-2);text-align:right}
.pd9-best{background:var(--raise);box-shadow:var(--shadow-1)}
@media (max-width:400px){.pd9 li{grid-template-columns:1fr auto}.pd9-u{grid-column:1/-1;text-align:left;min-width:0}}`
    },
    {
      id: 'price-display-fake-anchor',
      name: 'Inflated "was" price',
      note: 'What not to ship: a round, never-charged "was €299" and a giant red price. Fictitious reference price, illegal in the EU, UK and US.',
      tags: ['anti-pattern'],
      dp: 'Fictitious reference price (DP-034): the "was" price was never charged. Under the EU Omnibus Directive the reference must be the lowest price of the previous 30 days; the UK DMCC Act 2024 and the FTC Guides Against Deceptive Pricing also prohibit it. The oversized red price also breaks PT-007 (sale price at most 1.25× the struck one).',
      html: `
<div class="pd10">
  <s class="pd10-was">Was €299</s>
  <p class="pd10-now cl-tnum">€79</p>
  <span class="pd10-badge">−74% TODAY ONLY</span>
</div>`,
      css: `
.pd10{display:inline-grid;justify-items:start;gap:4px;color:var(--ink)}
.pd10-was{font-size:12px;color:var(--ink-3)}
.pd10-now{margin:0;font:var(--display-weight) 88px/.9 var(--font-display);color:var(--danger-ink);letter-spacing:-.04em}
.pd10-badge{padding:6px 10px;background:var(--danger);color:#fff;font:700 14px/1 var(--font-text);letter-spacing:.04em}`
    }
  ]
});
