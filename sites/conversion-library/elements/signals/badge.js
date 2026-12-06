CL.element({
  id: 'badge',
  family: 'signals',
  name: 'Popularity badge',
  summary: 'A one or two word tag ("Most popular", "Bestseller", "#1 in Trail shoes") on the one pricing tier or the 3–5 products that really sell most.',
  what: 'A badge turns a sales ranking into a shortcut: "most people like me picked this one". In a randomised field experiment, revealing the top-5 dishes raised their demand 13–20%, while naming dishes at random did nothing, so the information is what counts, not the highlight. Its power depends on rarity: if most items carry a badge, it stops working as a highlighter.',
  use: [
    'On the **target tier** of a pricing table (usually the middle one).',
    'On the **top 3–5 products** by real sales in a listing or category.',
    'For first-time or occasional buyers, where the effect is strongest.',
    'Editorial or expert picks ("Staff pick", "Editor\'s choice") when a named person stands behind them.'
  ],
  avoid: [
    'Most items in the grid would get one: the badge stops highlighting anything.',
    '"Most popular" on the priciest plan without data: use "Recommended for teams of 5–20" instead.',
    'Luxury or "distinction" contexts, where popularity can push toward the exclusive option instead (SP-012 in the principles).'
  ],
  placement: 'Pill **20–28 px** tall at the top-left or top-right corner of the card, or straddling the top edge of the pricing tier (PT-002: 24–28 px, 12–13 px caps, tracking +4–6%). One per choice group.',
  rules: [
    '**One popularity badge per choice group**: one tier in a pricing table, 3–5 products in a listing.',
    'Height **20–28 px**, **1–2 words** or a short scoped claim, **12–13 px** text; contrast ≥ 4.5:1.',
    'Colour by meaning (Baymard): **brand accent** for popularity, red only for sales/urgency, green for new/available, grey for informative.',
    'Prefer the **specific, true version** when you have the data: "Chosen by 62% of customers", "#1 in Running · October".',
    'On a pricing tier, the badge counts as one of **two signals maximum** (badge, 2 px border or tint, lift, filled CTA); other tiers keep outline CTAs.',
    'Rank badges need a **scope and period** ("#3 in Desk lamps this month") and must be recomputed from real sales.',
    'Expose the badge text to screen readers as part of the card (real text, not a background image).'
  ],
  mistakes: [
    'Badges on every tier or on half the grid.',
    '"Most popular" on the most expensive plan with no data.',
    'Red "Bestseller" that reads as a discount.',
    'Rankings without category or period.'
  ],
  dp: 'A "Bestseller" or "Most popular" label that is not backed by sales data is a false popularity claim (EU UCPD, UK DMCC); Mathur et al. found 38 of 47 high-demand messages shown statically regardless of the product.',
  principles: [
    { id: 'SP-028', name: '"Bestseller" / "Most sold" / "Most popular" badges', grade: 'B', note: 'Cai, Chen & Fang 2009: top-5 ranking +13–20% demand; random salience had no effect.' },
    { id: 'SP-040', name: '"Most chosen plan" / "Most popular" in pricing', grade: 'C', note: 'Pair with a micro-testimonial from a customer on that plan.' },
    { id: 'SP-029', name: 'Trending and popularity rankings', grade: 'B', note: 'Short windows (24 h, 7 days) rotate the label across more items.' },
    { id: 'AU-004', name: 'Awards and certifications', grade: 'B', note: 'Name, year, body and category; too many badges are counterproductive.' },
    { id: 'SP-042', name: 'Expert proof vs peer proof', grade: 'C', note: 'Staff/editor picks are expert proof; best for technical or risky products.' }
  ],
  evidence: 'Cai, Chen & Fang, *AER* 2009 (randomised field experiment, Beijing restaurant chain): showing the top-5 ranking raised their demand **13–18%** (13–20% in the card), strongest on occasional customers, with higher satisfaction. Sorensen 2007: entering the NYT bestseller list gave a modest lift for the average book, much larger for debut authors. Baymard: if most items have a badge, it stops working.',
  designRules: ['SP-015', 'PT-002'],
  sources: [
    { label: 'Cai, Chen & Fang, NBER w13516 / AER 2009', url: 'https://www.nber.org/papers/w13516' },
    { label: 'Baymard, Badge UI', url: 'https://baymard.com/blog/badge-ui' }
  ],
  checklist: [
    '**One popularity badge per choice group, backed by real sales or a named editor.**',
    'Pill 20–28 px, 1–2 words or a scoped claim, colour by meaning, contrast AA.',
    'Rank badges show category and period.'
  ],
  variants: [
    {
      id: 'badge-pricing-tier',
      name: 'Straddling the pricing tier',
      note: 'PT-002 pattern: one pill sits on the top edge of the target tier, with a 2 px border and the only filled CTA. The badge text is specific.',
      tags: ['SaaS', 'pricing'],
      html: `
<div class="bd1">
  <article class="bd1-tier"><h3>Solo</h3><p class="bd1-p cl-tnum">€12<small>/mo</small></p><p class="bd1-d">1 user, 200 invoices a year</p><a class="cl-btn is-ghost bd1-btn" href="#solo">Choose Solo</a></article>
  <article class="bd1-tier bd1-hi cl-feature cl-spot"><span class="bd1-badge">{{icon:crown-simple}}Chosen by 62% of studios</span><h3>Studio</h3><p class="bd1-p cl-tnum">€29<small>/mo</small></p><p class="bd1-d">Up to 5 users, unlimited invoices</p><a class="cl-btn bd1-btn" href="#studio">Choose Studio {{icon:arrow-right:regular}}</a></article>
  <article class="bd1-tier"><h3>Agency</h3><p class="bd1-p cl-tnum">€79<small>/mo</small></p><p class="bd1-d">Up to 25 users, client portal</p><a class="cl-btn is-ghost bd1-btn" href="#agency">Choose Agency</a></article>
</div>`,
      css: `
.bd1{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;max-width:820px;padding-top:14px}
.bd1-tier{position:relative;display:grid;gap:6px;align-content:start;padding:24px 20px 20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.bd1-tier h3{margin:0;font:var(--display-weight) 20px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.bd1-p{margin:4px 0 0;font:var(--display-weight) 34px/1 var(--font-display);letter-spacing:-.02em;color:var(--ink)}
.bd1-p small{font:400 14px var(--font-text);color:var(--ink-2)}
.bd1-d{margin:0 0 14px;font-size:14px;color:var(--ink-2)}
.bd1-btn{width:100%;min-height:48px;padding:0 16px;font-size:15px}
.bd1-hi{border-color:var(--hairline);background:var(--raise);box-shadow:var(--shadow-2)}
.bd1-badge{position:absolute;top:0;left:50%;z-index:3;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 14px 0 10px;border-radius:var(--radius-pill);background:var(--accent);color:var(--accent-ink);font-size:12px;font-weight:600;letter-spacing:.02em;white-space:nowrap;box-shadow:0 0 0 3px var(--paper)}
.bd1-badge .cl-icon{font-size:15px;color:inherit}`
    },
    {
      id: 'badge-card-pill',
      name: 'Pill on a product card',
      note: 'Top-left pill on the 1 card out of 4 that really is the bestseller; the rest stay clean so the highlight works.',
      tags: ['e-commerce', 'listing'],
      html: `
<div class="bd2">
  <article class="bd2-c"><div class="bd2-media"><div class="cl-photo bd2-ph">{{photo:f-woman-3|Woman carrying the Everyday Tote in sand}}</div><span class="bd2-pill">{{icon:fire}}Bestseller</span></div><h3>Everyday Tote, sand</h3><p class="cl-tnum">€85</p></article>
  <article class="bd2-c"><div class="bd2-media"><div class="cl-photo bd2-ph">{{photo:f-woman-5|Woman carrying the Everyday Tote in slate}}</div></div><h3>Everyday Tote, slate</h3><p class="cl-tnum">€85</p></article>
  <article class="bd2-c"><div class="bd2-media"><div class="cl-photo bd2-ph">{{photo:f-man-6|Man carrying the Mini Tote in moss}}</div></div><h3>Mini Tote, moss</h3><p class="cl-tnum">€65</p></article>
  <article class="bd2-c"><div class="bd2-media"><div class="cl-photo bd2-ph">{{photo:f-woman-8|Woman with the Weekender bag in clay}}</div></div><h3>Weekender, clay</h3><p class="cl-tnum">€149</p></article>
</div>`,
      css: `
.bd2{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:18px;max-width:760px}
.bd2-media{position:relative}
.bd2-ph{aspect-ratio:4/5}
.bd2-pill{position:absolute;top:10px;left:10px;display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px 0 8px;border-radius:var(--radius-pill);background:var(--surface);color:var(--ink);font-size:12px;font-weight:600;box-shadow:var(--shadow-1)}
.bd2-pill .cl-icon{font-size:14px;color:var(--em)}
.bd2-c h3{margin:10px 0 2px;font:500 14px/1.3 var(--font-text);color:var(--ink)}
.bd2-c p{margin:0;font-weight:700}`
    },
    {
      id: 'badge-corner-ribbon',
      name: 'Corner ribbon',
      note: 'A diagonal ribbon on the card corner, for a promoted bundle or box. Classic retail move; keep the text to one word.',
      tags: ['DTC', 'subscription box'],
      html: `
<article class="bd3 cl-spot">
  <span class="bd3-rib"><span>{{icon:star:fill}}Bestseller</span></span>
  <div class="cl-photo bd3-ph">{{photo:s-garden|Seasonal vegetables freshly picked from the farm garden}}</div>
  <h3>The Weekly Veg Box, medium</h3>
  <p class="bd3-d">Feeds 2–3 · 9 seasonal items · free delivery</p>
  <p class="bd3-p cl-tnum">£24.50 <small>/ week</small></p>
</article>`,
      css: `
.bd3{position:relative;overflow:hidden;max-width:300px;padding:16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.bd3-rib{position:absolute;top:0;right:0;width:120px;height:120px;overflow:hidden;pointer-events:none;z-index:1}
.bd3-rib span{position:absolute;top:26px;right:-38px;display:flex;justify-content:center;align-items:center;gap:5px;width:164px;padding:7px 0;transform:rotate(45deg);background:var(--accent);color:var(--accent-ink);font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;box-shadow:inset 0 1px 0 color-mix(in oklch,var(--accent-ink) 30%,transparent),inset 0 -1px 0 color-mix(in oklch,var(--accent-ink) 30%,transparent),var(--shadow-1)}
.bd3-rib .cl-icon{font-size:12px;color:inherit}
.bd3-ph{aspect-ratio:3/2}
.bd3 h3{margin:14px 0 4px;font:var(--display-weight) 18px/1.25 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.bd3-d{margin:0 0 8px;font-size:13px;color:var(--ink-2)}
.bd3-p{margin:0;font:var(--display-weight) 22px/1 var(--font-display);color:var(--ink)}
.bd3-p small{font-weight:400;font-size:13px;color:var(--ink-2)}`
    },
    {
      id: 'badge-rank',
      name: 'Numbered rank badge',
      note: 'Amazon-style "#1 Best Seller in…": number, scope, link to the ranking. Recomputed from sales, with period.',
      tags: ['e-commerce', 'marketplace', 'PDP'],
      html: `
<div class="bd4">
  <a class="bd4-b" href="#ranking"><span class="bd4-n">{{icon:trophy}}<span class="cl-tnum">#1</span></span><span class="bd4-t">Best seller</span></a>
  <span class="bd4-s">in <a href="#desk-lamps">Desk lamps</a> · October 2025</span>
</div>`,
      css: `
.bd4{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;font-size:13px;color:var(--ink-2)}
.bd4-b{display:inline-flex;align-items:stretch;height:30px;border-radius:var(--radius-s);overflow:hidden;box-shadow:inset 0 0 0 1px var(--hairline);text-decoration:none;font-size:12px;font-weight:600}
.bd4-b:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.bd4-n{display:flex;align-items:center;gap:5px;padding:0 10px 0 8px;background:var(--accent);color:var(--accent-ink);font:var(--display-weight) 14px/1 var(--font-display)}
.bd4-n .cl-icon{font-size:15px;color:inherit}
.bd4-t{display:grid;place-items:center;padding:0 10px;background:var(--accent-soft);color:var(--ink)}
.bd4-s a{display:inline-flex;align-items:center;min-height:32px;color:var(--ink)}`
    },
    {
      id: 'badge-seal',
      name: 'Round award seal',
      note: 'A named award as a seal next to the product shot: name, body, year. Use only for real awards; at most two together.',
      tags: ['food', 'awards', 'PDP'],
      html: `
<div class="bd5">
  <div class="bd5-media"><div class="cl-frame"><div class="cl-photo bd5-ph">{{photo:s-kitchen-after|Kitchen counter where the smoked sea salt is used for cooking}}</div></div>
    <span class="bd5-seal"><span class="bd5-ic">{{icon:medal}}</span><span class="bd5-y cl-tnum">2025</span><span class="bd5-n">Gold</span><span class="bd5-o">Great Taste Awards</span></span>
  </div>
  <div class="bd5-txt"><h3>Smoked Sea Salt, 250 g</h3><p>Two-star Great Taste winner, judged blind by 500 chefs and buyers.</p></div>
</div>`,
      css: `
.bd5{display:grid;grid-template-columns:minmax(0,220px) 1fr;gap:24px;align-items:center;max-width:560px}
.bd5-media{position:relative}
.bd5-ph{aspect-ratio:1}
.bd5-seal{--bd5-ink:color-mix(in oklch,var(--star) 22%,#000);position:absolute;right:-14px;bottom:-14px;z-index:2;display:grid;justify-items:center;align-content:center;gap:1px;width:104px;height:104px;border-radius:50%;background:radial-gradient(circle at 35% 30%,color-mix(in oklch,var(--star) 70%,#fff),var(--star) 55%,color-mix(in oklch,var(--star) 78%,#000));color:var(--bd5-ink);box-shadow:inset 0 0 0 4px color-mix(in oklch,var(--star) 80%,#fff),inset 0 0 0 5px color-mix(in oklch,var(--bd5-ink) 35%,transparent),0 0 0 4px var(--paper),var(--shadow-2);text-align:center;transform:rotate(-8deg)}
.bd5-seal::before{content:"";position:absolute;inset:9px;border:1px dashed color-mix(in oklch,var(--bd5-ink) 40%,transparent);border-radius:50%}
.bd5-ic{line-height:0;font-size:16px}
.bd5-ic .cl-icon{color:inherit}
.bd5-y{font:600 10px/1 var(--font-mono);letter-spacing:.12em}
.bd5-n{font:var(--display-weight) 20px/1.05 var(--font-display);text-transform:uppercase;letter-spacing:.04em}
.bd5-o{font-size:8px;line-height:1.15;font-weight:600;max-width:70px;text-transform:uppercase;letter-spacing:.06em}
.bd5-txt h3{margin:0 0 6px;font:var(--display-weight) 22px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.bd5-txt p{margin:0;font-size:14px;color:var(--ink-2)}
@media (max-width:480px){.bd5{grid-template-columns:1fr}.bd5-media{max-width:220px}}
@media (prefers-reduced-motion:reduce){.bd5-seal{transform:none}}`
    },
    {
      id: 'badge-inline-name',
      name: 'Inline with the product name',
      note: 'For dense lists and menus: a small tag right after the name, baseline-aligned. The Cai et al. restaurant case: mark the top dishes.',
      tags: ['restaurant', 'menu', 'dense'],
      html: `
<ul class="bd6">
  <li><span class="bd6-n">Tonkotsu ramen <span class="bd6-tag">{{icon:fire}}Most ordered</span></span><span class="bd6-d">Pork broth, chashu, ajitama, nori</span><span class="bd6-p cl-tnum">£14</span></li>
  <li><span class="bd6-n">Shoyu ramen</span><span class="bd6-d">Chicken & soy broth, bamboo, spring onion</span><span class="bd6-p cl-tnum">£13</span></li>
  <li><span class="bd6-n">Spicy miso ramen <span class="bd6-tag">{{icon:fire}}Most ordered</span></span><span class="bd6-d">Miso, chilli oil, minced pork, corn</span><span class="bd6-p cl-tnum">£14</span></li>
  <li><span class="bd6-n">Vegan tantanmen</span><span class="bd6-d">Sesame, tofu mince, pak choi</span><span class="bd6-p cl-tnum">£13</span></li>
</ul>`,
      css: `
.bd6{max-width:560px;list-style:none;margin:0;padding:0}
.bd6 li{display:grid;grid-template-columns:1fr auto;gap:2px 16px;padding:12px 0;border-bottom:1px dotted var(--ink-3)}
.bd6-n{font:var(--display-weight) 16px/1.3 var(--font-display);color:var(--ink)}
.bd6-tag{display:inline-flex;align-items:center;gap:4px;height:22px;margin-left:6px;padding:0 8px 0 6px;border-radius:var(--radius-pill);background:var(--accent-soft);color:var(--ink);font:600 11px/1 var(--font-text);vertical-align:2px}
.bd6-tag .cl-icon{font-size:13px;color:var(--em)}
.bd6-d{grid-column:1;font-size:13px;color:var(--ink-2)}
.bd6-p{grid-column:2;grid-row:1/3;align-self:center;font:var(--display-weight) 18px/1 var(--font-display);color:var(--ink)}`
    },
    {
      id: 'badge-image-overlay',
      name: 'Overlay on product image',
      note: 'Fashion PDP: two stacked tags on the hero image, one popularity and one informative (new colour), each in its own semantic colour.',
      tags: ['fashion', 'PDP', 'image'],
      html: `
<figure class="bd7">
  <div class="cl-photo bd7-ph">{{photo:f-woman-7|Woman wearing the ribbed knit jumper in the new oat colour}}</div>
  <ul class="bd7-tags">
    <li class="bd7-pop">{{icon:trend-up}}Top 3 in Knitwear</li>
    <li class="bd7-new">{{icon:sparkle}}New colour</li>
  </ul>
</figure>`,
      css: `
.bd7{position:relative;max-width:320px;margin:0}
.bd7-tags{position:absolute;top:12px;left:12px;display:grid;justify-items:start;gap:6px;list-style:none;margin:0;padding:0}
.bd7-ph{aspect-ratio:4/5}
.bd7-tags li{display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 10px 0 8px;border-radius:var(--radius-s);font-size:12px;font-weight:600;box-shadow:var(--shadow-1)}
.bd7-tags .cl-icon{font-size:14px;color:inherit}
.bd7-pop{background:var(--accent);color:var(--accent-ink)}
.bd7-new{background:var(--surface);color:var(--ink)}
.bd7-new .cl-icon{color:var(--em)}`
    },
    {
      id: 'badge-text-tag',
      name: 'Plain text tag',
      note: 'For minimalist and editorial shops: no pill, just small caps in the accent colour above the name. Quiet but scannable.',
      tags: ['minimal', 'editorial', 'listing'],
      html: `
<div class="bd8">
  <article><div class="cl-product">{{photo:p-coffee|White ceramic pour-over brewing coffee}}</div><p class="bd8-tag">Bestseller</p><h3>Ceramic pour-over, white</h3><p class="bd8-p cl-tnum">€42</p></article>
  <article><div class="cl-photo bd8-ph">{{photo:s-restaurant|Glass carafe of water on a set restaurant table}}</div><p class="bd8-tag bd8-blank" aria-hidden="true">&nbsp;</p><h3>Glass carafe, 600 ml</h3><p class="bd8-p cl-tnum">€28</p></article>
  <article><div class="cl-photo bd8-ph">{{photo:s-bakery|Café counter where the walnut hand grinder is used}}</div><p class="bd8-tag">Bestseller</p><h3>Hand grinder, walnut</h3><p class="bd8-p cl-tnum">€89</p></article>
</div>`,
      css: `
.bd8{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:24px;max-width:640px}
.bd8 article .cl-product,.bd8-ph{aspect-ratio:1;border-radius:var(--radius-s)}
.bd8-tag{margin:12px 0 2px;font:600 11px/1.2 var(--font-mono);text-transform:uppercase;letter-spacing:.12em;color:var(--em)}
.bd8-tag:not(.bd8-blank)::before{content:"";display:inline-block;width:14px;height:1px;margin-right:8px;background:currentColor;vertical-align:3px}
.bd8 h3{margin:0;font:400 15px/1.35 var(--font-text);color:var(--ink)}
.bd8-p{margin:4px 0 0;font-size:14px;color:var(--ink-2)}`
    },
    {
      id: 'badge-category-leader',
      name: 'Category leader (G2-style)',
      note: 'B2B: a third-party "Leader" badge with season and category, as G2 and Capterra issue them. Link to the source report.',
      tags: ['B2B', 'SaaS', 'third-party'],
      html: `
<ul class="bd9" aria-label="Category awards">
  <li><a href="#report-1"><span class="bd9-ic">{{icon:trophy}}</span><span class="bd9-k">Leader</span><span class="bd9-c">Field Service Management</span><span class="bd9-s">Fall 2025</span></a></li>
  <li><a href="#report-2"><span class="bd9-ic">{{icon:hand-pointing}}</span><span class="bd9-k">Easiest to use</span><span class="bd9-c">Small business</span><span class="bd9-s">Fall 2025</span></a></li>
  <li><a href="#report-3"><span class="bd9-ic">{{icon:headset}}</span><span class="bd9-k">Best support</span><span class="bd9-c">Mid-market</span><span class="bd9-s">Summer 2025</span></a></li>
</ul>`,
      css: `
.bd9{display:flex;flex-wrap:wrap;gap:12px;list-style:none;margin:0;padding:0}
.bd9 a{position:relative;display:grid;justify-items:center;gap:4px;width:124px;padding:16px 10px 26px;clip-path:polygon(0 0,100% 0,100% 82%,50% 100%,0 82%);background:linear-gradient(var(--surface),var(--surface)) padding-box,var(--hairline);border:1px solid transparent;color:var(--ink);text-align:center;text-decoration:none}
.bd9 a::after{content:"";position:absolute;inset:5px 5px 0;clip-path:polygon(0 0,100% 0,100% 80%,50% 97%,0 80%);border:1px solid var(--line);pointer-events:none}
.bd9 a:hover{background:linear-gradient(var(--accent-soft),var(--accent-soft)) padding-box,var(--hairline)}
.bd9-ic{display:grid;place-items:center;width:34px;height:34px;margin-bottom:2px;border-radius:50%;background:var(--accent);line-height:0}
.bd9-ic .cl-icon{font-size:18px;color:var(--accent-ink)}
.bd9 a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.bd9-k{font:var(--display-weight) 15px/1.1 var(--font-display);color:var(--ink)}
.bd9 a::before{content:"";order:2;width:24px;height:1px;background:var(--em)}
.bd9-c,.bd9-s{order:3}
.bd9-c{font-size:11px;line-height:1.25;font-weight:600}
.bd9-s{font:500 10px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2);padding-bottom:6px}`
    },
    {
      id: 'badge-editorial-pick',
      name: 'Staff pick with a name',
      note: 'Expert proof for bookshops, wine shops, gear stores: the badge names who picked it and why, in one line.',
      tags: ['retail', 'books', 'expert'],
      html: `
<article class="bd10">
  <div class="cl-frame bd10-fr"><div class="cl-photo bd10-img">{{photo:s-desk|The Salt Orchard hardback on a reading desk}}</div></div>
  <div class="bd10-body">
    <p class="bd10-pick"><span class="cl-avatar" style="--size:30px">{{photo:f-woman-1}}</span><span>{{icon:seal-check}} <strong>Staff pick</strong> · Hana, fiction buyer</span></p>
    <h3>The Salt Orchard</h3>
    <p class="bd10-q">“The novel I have pressed into the most hands this autumn. Short chapters, <span class="cl-mark">big ending</span>.”</p>
    <p class="bd10-p cl-tnum">£16.99 · Hardback</p>
  </div>
</article>`,
      css: `
.bd10{display:grid;grid-template-columns:120px 1fr;gap:20px;align-items:start;max-width:520px}
.bd10-fr{padding:6px}
.bd10-img{aspect-ratio:2/3;border-radius:var(--radius-s)}
.bd10-pick{display:inline-flex;align-items:center;gap:8px;margin:0 0 10px;padding:3px 12px 3px 3px;border-radius:var(--radius-pill);background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--line);font-size:12px;color:var(--ink)}
.bd10-pick .cl-avatar{box-shadow:none}
.bd10-pick .cl-icon{font-size:14px;color:var(--em)}
.bd10 h3{margin:0 0 6px;font:var(--display-weight) 20px/1.2 var(--font-display);color:var(--ink)}
.bd10-q{margin:0 0 10px;font:italic 400 17px/1.45 var(--font-display);color:var(--ink-2)}
.bd10-p{margin:0;font-weight:700;font-size:14px}
@media (max-width:420px){.bd10{grid-template-columns:90px 1fr;gap:14px}}`
    }
  ]
});
