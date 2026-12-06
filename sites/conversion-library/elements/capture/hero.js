CL.element({
  id: 'hero',
  family: 'capture',
  name: 'Hero (above-the-fold value proposition)',
  summary: 'The first screen: headline with the outcome, a one-line sub, 2–3 benefit chips, a real visual, the primary CTA and one quantitative proof, all inside the first viewport.',
  what: 'The hero is a self-contained mini landing page: in the first 10 seconds the visitor decides whether to stay, and 57% of viewing time is spent in the first screen (NN/g 2018). It must say what this is, for whom, why trust it and what to do next, and show the top of the next section so nobody thinks the page ends there.',
  use: [
    'Every landing page, homepage, product page and lead-gen page: the first screen always carries the value proposition and a CTA.',
    'When the action is simple and low risk (search, trial, quote with 1–2 fields, first quiz question): put the form itself in the hero.',
    'Cold or paid traffic: make the hero dense with proof and explanation, and repeat the ad promise in the headline.'
  ],
  avoid: [
    'A mood photo or video filling the screen with a poetic slogan: the CTA slides below the real fold.',
    'A carousel of offers: the first slide gets 89.1% of the few clicks, the others are mistaken for ads.',
    'A form in the hero for a €10,000 service sold to cold traffic: use a CTA that anchors to the form after the proof.'
  ],
  placement: 'Everything must **finish within 550 px** on a 1366×768 laptop, 650 px on 1536×864 and **600 px on an iPhone 390** (ATF-001). Headline and CTA in the **top half** of the viewport (desktop CTA by Y ≈ 450–500 on 900). Leave **40–120 px** of the next section visible at the bottom.',
  rules: [
    'Include the full block: **headline with the outcome → sub of 1–2 sentences (what, for whom, why) → 2–3 benefit or proof chips → CTA → one trust signal**, plus a relevant visual.',
    'Headline **40–72 px** desktop, **32–44 px** mobile (≤ 3 lines); sub **18–22 px**; CTA **≥ 48 px** tall (56–64 px on landing pages).',
    'Desktop: left-align the message in a **480–640 px** column, visual on the right at 40–55% of the width. Centre only single-element heroes (a search box, a quiz question).',
    'Put **at least one quantitative proof** in the first screen, **16–32 px** under the CTA or as an eyebrow: stars + average + count, a customer count, 4–6 logos at 20–32 px.',
    'The visual shows **the product, the result or the real person**. A face looks **at the headline or CTA**, never at the camera beside the button, and takes at most a third of the viewport height.',
    'Hero height `min(100svh, 820px)` minus **64–120 px**, so the top of the next section peeks in. Never `100vh` with the CTA centred vertically.',
    'One static image and one offer. **No carousel**; if unavoidable: max 3 slides, the main offer first, no auto-rotation.',
    'Mobile order: **headline → sub → CTA or first field → short proof → visual** (visual below the CTA or compressed to 180–260 px).',
    'Text and CTA render server-side and never wait for the image or video: first viewport readable in **≤ 2.5 s** LCP on 4G.'
  ],
  mistakes: [
    'Slogan headline with no content and a sub that repeats it.',
    'Social proof first seen halfway down the page.',
    'Full-height dark hero followed by a section of the same colour: the page looks finished (false bottom).',
    'Promo bar + double nav + breadcrumb pushing the mobile headline below Y 300.',
    'Founder photo looking at the camera next to the CTA: attention stays on the face.'
  ],
  principles: [
    { id: 'CP-015', name: 'Value proposition in one line (clarity first)', grade: 'C', note: 'Headline and sub say what it is, what I get, for whom and why it is different; check with a 5-second test.' },
    { id: 'AT-006', name: 'First impression in 50 ms', grade: 'B', note: 'Visual appeal forms before reading: order and category fit win the first screen.' },
    { id: 'AT-012', name: 'Faces (and text) capture the gaze', grade: 'B', note: 'Put a face where you want the first look, oriented toward the message.' },
    { id: 'AT-003', name: 'Gaze cueing', grade: 'C', note: 'A face looking at the headline gets the text read sooner (Breeze: 5th fixation instead of 7th).' },
    { id: 'CP-078', name: 'Pre-headline / eyebrow', grade: 'C', note: 'Category, audience or a short true proof above the H1.' },
    { id: 'IP-002', name: 'Foot-in-the-door', grade: 'A', note: 'Why form-heroes and quiz-heroes work: the first step is tiny and on topic.' }
  ],
  evidence: 'NN/g 2018 (120 users, 130,000 fixations): **57%** of viewing time in the first screen, **>65%** of it in the top half; 100 px above the fold get **+102%** viewing. Notre Dame carousel data (3.76 M visits): **1.07%** clicked the carousel, **89.1%** of clicks on slide one. MECLABS: founder photo instead of a stock image **+35%** consultation requests.',
  designRules: ['ATF-001', 'ATF-002', 'ATF-004', 'ATF-005', 'ATF-006', 'ATF-008', 'ATF-009', 'ATF-010', 'ATF-012', 'FC-020', 'MO-004', 'IC-003', 'PS-016'],
  sources: [
    { label: 'NN/g, Scrolling and Attention (2018)', url: 'https://www.nngroup.com/articles/scrolling-and-attention/' },
    { label: 'NN/g, The Illusion of Completeness', url: 'https://www.nngroup.com/articles/illusion-of-completeness/' },
    { label: 'CXL, Above the fold', url: 'https://cxl.com/blog/above-the-fold/' }
  ],
  checklist: [
    '**Headline, sub, CTA and one quantitative proof end within 550 px on 1366×768 and 600 px on a 390 px phone.**',
    'The next section peeks in by 40–120 px; no carousel; visual shows the product, result or real person.',
    'Five-second test: 80% of 5–10 target users can say what it is, for whom, why different and the next step.'
  ],
  variants: [
    {
      id: 'hero-saas-product-shot',
      name: 'SaaS split with product shot',
      note: 'The default B2B pattern done right: left message column, a real UI screenshot on the right, G2 rating under the CTA and the logo bar peeking at the fold.',
      tags: ['SaaS', 'B2B', 'homepage'],
      bleed: true,
      html: `
<section class="hro1 cl-glow">
  <div class="hro1-in">
    <div class="hro1-copy">
      <p class="hro1-eye">Accounts payable for finance teams of 5–200</p>
      <h1 class="hro1-h">Pay every supplier invoice <span class="cl-mark">in two clicks</span>, not two days</h1>
      <p class="hro1-sub">Ledgerline reads invoices from your inbox, matches them to purchase orders and queues payments for one-click approval. Works with Xero and QuickBooks.</p>
      <ul class="hro1-chips">
        <li>{{icon:arrows-clockwise}}Two-way Xero &amp; QuickBooks sync</li>
        <li>{{icon:shield-check}}SOC 2 Type II</li>
        <li>{{icon:lightning}}Live in one afternoon</li>
      </ul>
      <div class="hro1-ctas">
        <a class="cl-btn hro1-btn" href="#">Start my 14-day trial {{icon:arrow-right:regular}}</a>
        <a class="cl-btn is-ghost hro1-ghost" href="#">{{icon:play-circle}}Watch the 2-min demo</a>
      </div>
      <a class="hro1-proof" href="#reviews">
        {{icon:seal-check}}
        <span class="cl-stars" style="--rating:4.7" role="img" aria-label="Rated 4.7 out of 5"></span>
        <span><strong>4.7 on G2</strong> · 386 reviews · no card needed</span>
      </a>
    </div>
    <figure class="hro1-shot cl-spot" aria-label="Product screenshot: the invoice approval queue">
      <div class="cl-photo hro1-ctx">{{photo:s-dashboard|Finance lead reviewing the Ledgerline approval queue on a monitor}}</div>
      <div class="hro1-win">
      <div class="hro1-bar" aria-hidden="true"><i></i><i></i><i></i><span>Approvals · March</span></div>
      <div class="hro1-app" aria-hidden="true">
        <div class="hro1-side"><b></b><span></span><span></span><span></span><span></span></div>
        <div class="hro1-main">
          <div class="hro1-sum"><div><small>Due this week</small><strong class="cl-tnum">€48,210</strong></div><div><small>Matched to PO</small><strong class="cl-tnum">31 / 34</strong></div></div>
          <div class="hro1-row"><span>Brightwater Packaging</span><span class="cl-tnum">€12,400</span><em class="hro1-ok">Matched</em></div>
          <div class="hro1-row"><span>Northwind Freight</span><span class="cl-tnum">€3,980</span><em class="hro1-ok">Matched</em></div>
          <div class="hro1-row"><span>Kestrel Office Supply</span><span class="cl-tnum">€640</span><em class="hro1-warn">Check qty</em></div>
          <div class="hro1-row"><span>Atlas Cloud Hosting</span><span class="cl-tnum">€2,150</span><em class="hro1-ok">Matched</em></div>
          <div class="hro1-approve">{{icon:check-circle}}Approve 3 payments · €18,530</div>
        </div>
      </div>
      </div>
    </figure>
  </div>
  <div class="hro1-peek" aria-label="Customers">
    <p>Finance teams at 2,400 companies close the month with Ledgerline</p>
    <div class="hro1-logos"><span class="cl-logo" data-style="1">Northwind</span><span class="cl-logo" data-style="3">Kestrel</span><span class="cl-logo" data-style="5">Brightwater</span><span class="cl-logo" data-style="4">Atlas</span><span class="cl-logo" data-style="7">Fernhill</span></div>
  </div>
</section>`,
      css: `
.hro1{background-color:var(--paper);color:var(--ink);overflow:hidden}
.hro1-in{max-width:1200px;margin:0 auto;padding:clamp(32px,6vw,72px) clamp(20px,4vw,48px) 40px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(28px,4vw,56px);align-items:center}
.hro1-copy{max-width:600px}
.hro1-eye{margin:0 0 14px;font:600 13px/1.3 var(--font-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--em)}
.hro1-h{margin:0;font:var(--display-weight) clamp(34px,4.6vw,58px)/1.04 var(--font-display);letter-spacing:-.03em;text-wrap:balance}
.hro1-sub{margin:18px 0 0;font-size:clamp(17px,1.6vw,20px);line-height:1.5;color:var(--ink-2);max-width:54ch}
.hro1-chips{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 0;padding:0;list-style:none}
.hro1-chips li{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:1px solid var(--line);border-radius:var(--radius-pill);font-size:14px;background:var(--surface)}
.hro1-chips li .cl-icon{font-size:16px}
.hro1-ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.hro1-btn,.hro1-ghost{min-height:56px}
.hro1-proof:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.hro1-proof{display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px;min-height:44px;margin-top:14px;font-size:14px;color:var(--ink-2);text-decoration:none}
.hro1-proof strong{color:var(--ink)}
.hro1-proof .cl-icon{font-size:18px}
.hro1 .cl-stars{--star-size:17px}
.hro1-shot{position:relative;margin:0;padding:0 0 28px 28px}
.hro1-ctx{position:absolute;inset:0 28px 64px 0;aspect-ratio:auto;border-radius:var(--radius-l)}
.hro1-ctx::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(0deg,oklch(15% 0.02 258 / .35),transparent 60%)}
.hro1-win{position:relative;margin-top:48px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-2);overflow:hidden}
.hro1-bar{display:flex;align-items:center;gap:6px;padding:10px 14px;border-bottom:1px solid var(--line);background:var(--surface-2)}
.hro1-bar i{width:9px;height:9px;border-radius:50%;background:var(--line)}
.hro1-bar span{margin-left:10px;font:500 12px/1 var(--font-mono);color:var(--ink-3)}
.hro1-app{display:grid;grid-template-columns:64px 1fr;min-height:320px}
.hro1-side{display:grid;align-content:start;gap:12px;padding:16px 14px;border-right:1px solid var(--line)}
.hro1-side b{display:block;width:28px;height:28px;border-radius:var(--radius-s);background:var(--accent)}
.hro1-side span{display:block;height:8px;border-radius:4px;background:var(--surface-2)}
.hro1-main{padding:16px;display:grid;gap:8px;align-content:start;font-size:13px}
.hro1-sum{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:6px}
.hro1-sum div{padding:10px 12px;border-radius:var(--radius-s);background:var(--surface-2)}
.hro1-sum small{display:block;color:var(--ink-3);font-size:11px}
.hro1-sum strong{font:var(--display-weight) 20px/1.2 var(--font-display)}
.hro1-row{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;padding:8px 10px;border:1px solid var(--line);border-radius:var(--radius-s)}
.hro1-row em{font-style:normal;font-size:11px;font-weight:600;padding:2px 8px;border-radius:var(--radius-pill)}
.hro1-ok{background:var(--positive-soft);color:var(--positive-ink)}
.hro1-warn{background:var(--warn-soft);color:var(--warn-ink)}
.hro1-approve{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:6px;padding:10px;border-radius:var(--radius-btn);background:var(--accent);color:var(--accent-ink);font-weight:700;text-align:center}
.hro1-approve .cl-icon{color:inherit;font-size:17px}
.hro1-peek{max-width:1200px;margin:0 auto;padding:22px clamp(20px,4vw,48px) 0;height:104px;border-top:1px solid var(--line);overflow:hidden}
.hro1-peek p{margin:0 0 14px;font-size:13px;color:var(--ink-3);text-align:center}
.hro1-logos{display:flex;flex-wrap:wrap;justify-content:center;gap:16px 40px;opacity:.75}
@media (max-width:820px){.hro1-shot{padding:0 0 16px 16px}.hro1-ctx{inset:0 16px 48px 0}.hro1-win{margin-top:32px}.hro1-in{grid-template-columns:1fr}.hro1-app{min-height:0}.hro1-side{display:none}.hro1-app{grid-template-columns:1fr}}
@media (max-width:480px){.hro1-ctas a{flex:1 1 100%;justify-content:center}}`
    },
    {
      id: 'hero-services-gaze',
      name: 'Services with face looking at the headline',
      note: 'For consultants, clinics and coaches: the real person on the left, gaze aimed at the headline (IC-003). The MECLABS founder-photo test (+35%) is the reason this beats stock.',
      tags: ['services', 'consulting', 'personal'],
      bleed: true,
      html: `
<section class="hro2 cl-glow">
  <div class="hro2-in">
    <figure class="hro2-pic">
      <div class="cl-frame hro2-fr"><div class="cl-photo">{{photo:f-woman-2|Marta Lindqvist in a grey jacket, looking toward the headline}}</div></div>
      <div class="hro2-badge"><span class="cl-icon-tile is-solid">{{icon:certificate}}</span><span><b>Chartered tax adviser</b>practising since 2009</span></div>
      <figcaption><span>Marta Lindqvist</span><span>Self-assessment for freelancers</span></figcaption>
    </figure>
    <div class="hro2-copy">
      <a class="hro2-eye" href="#reviews">{{icon:google-logo:bold}}<span class="cl-stars" style="--rating:4.9" role="img" aria-label="Rated 4.9 out of 5"></span><span><strong>4.9 on Google</strong> · 214 reviews</span></a>
      <h1 class="hro2-h">Your freelance tax return, filed and explained <span class="cl-mark">in 10 days</span></h1>
      <p class="hro2-sub">I handle self-assessment for designers, developers and writers earning £30k–£250k. Fixed fee, plain-English call, no surprise bills in January.</p>
      <ul class="hro2-list">
        <li>{{icon:receipt}}<span><b>£390 fixed fee</b>, VAT included</span></li>
        <li>{{icon:chat-circle-text}}<span><b>30-minute call</b> to go through every number</span></li>
        <li>{{icon:shield-check}}<span><b>HMRC enquiry cover</b> for 12 months</span></li>
      </ul>
      <div class="hro2-act"><a class="cl-btn hro2-btn" href="#">Book my free 15-minute check {{icon:arrow-right:regular}}</a>
      <p class="hro2-micro">{{icon:calendar-check}}Next free slot: tomorrow 10:30 · video or phone</p></div>
    </div>
  </div>
  <div class="hro2-peek"><h2>What 214 freelancers said after their first return</h2><div class="hro2-cards"><span class="cl-spot"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span>{{icon:quotes:fill}}</span><span class="cl-spot"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span>{{icon:quotes:fill}}</span><span class="cl-spot"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span>{{icon:quotes:fill}}</span></div></div>
</section>`,
      css: `
.hro2{background-color:var(--surface);color:var(--ink);overflow:hidden}
.hro2-in{max-width:1160px;margin:0 auto;padding:clamp(28px,5vw,64px) clamp(20px,4vw,48px) 32px;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(28px,5vw,64px);align-items:center}
.hro2-pic{position:relative;margin:0}
.hro2-pic .cl-photo{aspect-ratio:4/5;border-radius:var(--radius-l);max-height:520px;width:100%}
.hro2-pic .cl-photo>img{object-position:50% 22%}
.hro2-badge{position:absolute;right:-14px;bottom:64px;display:flex;align-items:center;gap:12px;padding:10px 18px 10px 10px;border-radius:var(--radius-m);background:var(--raise);box-shadow:var(--shadow-2);font-size:13px;line-height:1.3;color:var(--ink-2)}
.hro2-badge b{display:block;color:var(--ink);font-weight:600}
.hro2-badge .cl-icon-tile{font-size:14px}
.hro2-pic figcaption{display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px 16px;margin-top:14px;padding-top:10px;border-top:1px solid var(--line);font-size:13px;color:var(--ink-2)}
.hro2-copy{max-width:600px}
.hro2-eye{display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px;min-height:44px;font-size:14px;color:var(--ink-2);text-decoration:none}
.hro2-eye strong{color:var(--ink)}
.hro2-eye .cl-icon{font-size:18px;color:var(--ink)}
.hro2 .cl-stars{--star-size:16px}
.hro2-h{margin:6px 0 0;font:var(--display-weight) clamp(32px,4.4vw,54px)/1.05 var(--font-display);letter-spacing:-.025em;text-wrap:balance}
.hro2-sub{margin:16px 0 0;font-size:clamp(17px,1.5vw,19px);color:var(--ink-2);max-width:52ch}
.hro2-list{margin:20px 0 0;padding:0;list-style:none;display:grid;gap:8px}
.hro2-list li{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--line);font-size:16px}
.hro2-list li:last-child{border-bottom:1px solid var(--line)}
.hro2-list .cl-icon{font-size:24px}
.hro2-act{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin-top:26px}
.hro2-btn{min-height:56px}
.hro2-eye:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.hro2-micro{display:flex;align-items:center;gap:8px;margin:0;font-size:14px;color:var(--ink-2)}
.hro2-micro .cl-icon{font-size:19px}
.hro2-peek{max-width:1160px;margin:0 auto;padding:28px clamp(20px,4vw,48px) 0;height:120px;overflow:hidden;background:var(--paper);border-radius:var(--radius-l) var(--radius-l) 0 0}
.hro2-peek h2{margin:0 0 16px;font:var(--display-weight) 22px/1.2 var(--font-display)}
.hro2-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.hro2-cards>span{display:flex;justify-content:space-between;align-items:flex-start;height:120px;padding:16px;border-radius:var(--radius-m);background:var(--surface);border:1px solid var(--line)}
.hro2-cards .cl-stars{--star-size:14px}
.hro2-cards .cl-icon{font-size:22px;color:var(--em)}
@media (max-width:760px){.hro2-in{grid-template-columns:1fr}.hro2-copy{order:-1}.hro2-pic .cl-photo{aspect-ratio:16/10;max-height:280px}.hro2-badge{right:8px;bottom:56px}.hro2-btn{width:100%}.hro2-cards{grid-template-columns:1fr 1fr}}`
    },
    {
      id: 'hero-dtc-product',
      name: 'DTC product with rating and benefit chips',
      note: 'Amazon/Ridge hybrid for a single-product store: risk reversal in the top bar, rating above the title, benefit chips, price and add-to-bag in the first screen.',
      tags: ['DTC', 'e-commerce', 'PDP'],
      bleed: true,
      html: `
<section class="hro3">
  <p class="hro3-top"><span>{{icon:arrow-counter-clockwise}}60-night trial</span><span>{{icon:truck}}free UK delivery over £30</span><span>{{icon:map-pin}}made in Bristol</span></p>
  <div class="hro3-in">
    <div class="hro3-media">
      <div class="cl-frame hro3-fr"><div class="cl-product">{{photo:p-serum|Daybreak vitamin C serum, 30 ml airless pump bottle}}</div></div>
      <div class="hro3-thumbs" aria-hidden="true"><span class="cl-product">{{photo:p-serum}}</span><span class="cl-product">{{photo:p-skincare-set}}</span><span class="cl-product">{{photo:f-woman-6}}</span></div>
    </div>
    <div class="hro3-buy">
      <a class="hro3-rating" href="#reviews">{{icon:seal-check}}<span class="cl-stars" style="--rating:4.6" role="img" aria-label="Rated 4.6 out of 5"></span><strong>4.6</strong><span>(3,118 reviews)</span></a>
      <h1 class="hro3-h">Daybreak 15% vitamin C serum</h1>
      <p class="hro3-sub">Fades dark spots <span class="cl-mark">in 8 weeks</span> without the sting. Stable formula in an airless pump, so the last drop works like the first.</p>
      <ul class="hro3-chips">
        <li>{{icon:sparkle}}Visible results in 8 weeks</li><li>{{icon:leaf}}Fragrance-free</li><li>{{icon:drop}}Sensitive-skin tested</li>
      </ul>
      <div class="hro3-price"><strong class="cl-tnum">£34</strong><span>30 ml · about 3 months</span></div>
      <fieldset class="hro3-size"><legend class="cl-sr">Size</legend>
        <label><input type="radio" name="hro3-s" checked> 30 ml</label>
        <label><input type="radio" name="hro3-s"> 50 ml · £49</label>
      </fieldset>
      <button class="cl-btn hro3-btn" type="button">{{icon:shopping-bag}}Add to bag · £34</button>
      <p class="hro3-ship">{{icon:clock}}Order by 2 pm, ships today · returns free for 60 nights</p>
    </div>
  </div>
  <div class="hro3-peek"><span>{{icon:drop}}Why it doesn't sting</span><span>{{icon:eye}}Before / after, week 8</span><span>{{icon:leaf}}Ingredients</span></div>
</section>`,
      css: `
.hro3{background:var(--paper);color:var(--ink);overflow:hidden}
.hro3-top{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 22px;margin:0;padding:8px 16px;background:var(--accent);color:var(--accent-ink);font-size:13px;font-weight:600;letter-spacing:.01em}
.hro3-top span{display:inline-flex;align-items:center;gap:6px}
.hro3-top .cl-icon{color:inherit;font-size:15px}
.hro3-in{max-width:1120px;margin:0 auto;padding:clamp(20px,4vw,48px) clamp(16px,4vw,40px) 28px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:start}
.hro3-fr .cl-product{border-radius:var(--radius-l);max-height:460px;width:100%}
.hro3-thumbs{display:grid;grid-template-columns:repeat(3,72px);gap:10px;margin-top:12px}
.hro3-thumbs>*{aspect-ratio:1;border-radius:var(--radius-s)}
.hro3-thumbs>*:last-child>img{object-position:50% 25%}
.hro3-thumbs>*:first-child{outline:2px solid var(--ink);outline-offset:2px}
.hro3-buy{max-width:520px}
.hro3-rating{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-size:14px;color:var(--ink-2);text-decoration:none}
.hro3-rating strong{color:var(--ink)}
.hro3-rating .cl-icon{font-size:18px}
.hro3 .cl-stars{--star-size:16px}
.hro3-h{margin:0;font:var(--display-weight) clamp(30px,3.6vw,46px)/1.06 var(--font-display);letter-spacing:-.02em}
.hro3-sub{margin:12px 0 0;font-size:17px;color:var(--ink-2)}
.hro3-chips{display:flex;flex-wrap:wrap;gap:6px;margin:16px 0 0;padding:0;list-style:none}
.hro3-chips li{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:var(--radius-pill);background:var(--icon-soft);color:var(--ink);font-size:14px;font-weight:600}
.hro3-chips .cl-icon{font-size:16px}
.hro3-price{display:flex;align-items:baseline;gap:10px;margin-top:20px}
.hro3-price strong{font:var(--display-weight) 30px/1 var(--font-display)}
.hro3-price span{font-size:14px;color:var(--ink-2)}
.hro3-size{display:flex;gap:8px;margin:14px 0 0;padding:0;border:0}
.hro3-size label{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-m);font-size:14px;cursor:pointer;background:var(--surface)}
.hro3-size label:has(input:checked){border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.hro3-size input{accent-color:var(--accent)}
.hro3-btn{width:100%;min-height:56px;margin-top:16px;font-size:17px}
.hro3-rating:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.hro3-ship{display:flex;align-items:center;gap:6px;margin:10px 0 0;font-size:14px;color:var(--ink-2)}
.hro3-ship .cl-icon{font-size:17px}
.hro3-peek{max-width:1120px;margin:0 auto;padding:18px clamp(16px,4vw,40px) 0;height:84px;overflow:hidden;display:flex;gap:28px;border-top:1px solid var(--line);font:var(--display-weight) 18px/1.2 var(--font-display);color:var(--ink-2)}
.hro3-peek span{display:inline-flex;align-items:center;gap:8px}
@media (max-width:760px){.hro3-in{grid-template-columns:1fr}.hro3-fr .cl-product{max-height:260px;aspect-ratio:4/3}.hro3-thumbs{display:none}.hro3-buy{order:0}}`
    },
    {
      id: 'hero-local-leadgen',
      name: 'Local lead gen: phone + 3-field form',
      note: 'Emergency trades, legal, dental: service + area + response time in the H1, a tap-to-call number in the first screen and a 3-field callback form beside it (PS-012, FC-020).',
      tags: ['local services', 'lead gen', 'click-to-call'],
      bleed: true,
      html: `
<section class="hro4 cl-glow">
  <div class="hro4-in">
    <div class="hro4-copy">
      <p class="hro4-eye">{{icon:map-pin}}Leeds, Bradford &amp; Wakefield · open 24/7</p>
      <h1 class="hro4-h">Emergency plumber at your door <span class="cl-mark">in 60 minutes</span></h1>
      <p class="hro4-sub">Burst pipes, leaks, no hot water, blocked drains. Fixed call-out of £79, quoted before we touch anything.</p>
      <div class="hro4-media"><div class="cl-photo hro4-pic">{{photo:s-plumber|Dan from the Leeds team fixing a leaking pipe under a kitchen sink}}</div><span class="hro4-eta"><span class="cl-live"></span>2 plumbers free near LS6 now</span></div>
      <a class="cl-btn hro4-call" href="tel:+441134960123">
        {{icon:phone-call}}
        <span><strong>0113 496 0123</strong><small>Call now · answered in under 30 s</small></span>
      </a>
      <ul class="hro4-proof">
        <li>{{icon:google-logo:bold}}<span class="cl-stars" style="--rating:4.9" role="img" aria-label="Rated 4.9 out of 5"></span> <strong>4.9</strong> · 512 Google reviews</li>
        <li>{{icon:certificate}}Gas Safe reg. 559012</li>
        <li>{{icon:wrench}}18 years in Leeds</li>
      </ul>
    </div>
    <form class="hro4-form cl-feature" novalidate aria-labelledby="hro4-ft">
      <h2 id="hro4-ft">Or get a callback in 15 minutes</h2>
      <label for="hro4-n">Your name <span aria-hidden="true">*</span></label>
      <span class="hro4-in">{{icon:user}}<input id="hro4-n" name="name" autocomplete="name" autocapitalize="words" required></span>
      <label for="hro4-p">Mobile number <span aria-hidden="true">*</span></label>
      <span class="hro4-in">{{icon:phone}}<input id="hro4-p" name="tel" type="tel" autocomplete="tel" inputmode="tel" required></span>
      <label for="hro4-q">What's the problem? <span class="hro4-opt">(optional)</span></label>
      <span class="hro4-in">{{icon:wrench}}<input id="hro4-q" name="problem" aria-describedby="hro4-qh"></span>
      <p id="hro4-qh" class="hro4-help">E.g. "water leaking under the kitchen sink"</p>
      <button class="cl-btn" type="submit">Call me back in 15 min {{icon:arrow-right:regular}}</button>
      <p class="hro4-micro">{{icon:lock-simple}}We only use your number for this job.</p>
    </form>
  </div>
  <div class="hro4-peek"><b>How it works</b><span>{{icon:phone}}1. Call or request a callback</span><span>{{icon:receipt}}2. Fixed quote on the doorstep</span><span>{{icon:shield-check}}3. Fixed, tidied, 12-month guarantee</span></div>
</section>`,
      css: `
.hro4{background-color:var(--surface-2);color:var(--ink);overflow:hidden}
.hro4-in{max-width:1160px;margin:0 auto;padding:clamp(28px,5vw,56px) clamp(16px,4vw,40px) 32px;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(300px,420px);gap:clamp(24px,4vw,56px);align-items:start}
.hro4-eye{display:flex;align-items:center;gap:6px;margin:0 0 10px;font-size:14px;font-weight:700;color:var(--positive-ink)}
.hro4-eye .cl-icon{color:inherit;font-size:17px}
.hro4-h{margin:0;font:var(--display-weight) clamp(32px,4.4vw,56px)/1.03 var(--font-display);letter-spacing:-.03em;text-wrap:balance}
.hro4-sub{margin:14px 0 0;font-size:18px;color:var(--ink-2);max-width:48ch}
.hro4-media{position:relative;margin-top:22px;max-width:520px}
.hro4-pic{aspect-ratio:16/7;border-radius:var(--radius-m)}
.hro4-eta{position:absolute;left:10px;bottom:10px;display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:var(--radius-pill);background:oklch(15% 0.02 258 / .72);color:#fff;font-size:13px;font-weight:600;backdrop-filter:blur(6px)}
.hro4-call{justify-content:flex-start;gap:14px;min-height:64px;margin-top:16px;padding:10px 26px 10px 20px;text-align:left}
.hro4-call>.cl-icon{font-size:26px}
.hro4-call strong{display:block;font:var(--display-weight) 24px/1.1 var(--font-display);letter-spacing:.01em}
.hro4-call small{display:block;font-size:13px;font-weight:500;opacity:.85}
.hro4-proof{display:flex;flex-wrap:wrap;gap:8px 20px;margin:20px 0 0;padding:0;list-style:none;font-size:14px;color:var(--ink-2)}
.hro4-proof li{display:inline-flex;align-items:center;gap:6px}
.hro4-proof .cl-icon{font-size:17px}
.hro4-proof strong{color:var(--ink)}
.hro4 .cl-stars{--star-size:15px;vertical-align:-1px}
.hro4-form{display:grid;gap:6px;padding:24px;border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-2)}
.hro4-in{position:relative;display:block}
.hro4-in .cl-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none}
.hro4-form h2{margin:0 0 8px;font:var(--display-weight) 20px/1.2 var(--font-display)}
.hro4-form label{margin-top:8px;font-size:15px}
.hro4-form label span[aria-hidden]{color:var(--danger-ink)}
.hro4-opt{color:var(--ink-2);font-size:14px}
.hro4-form input{width:100%;min-height:50px;padding:0 14px 0 42px;border:1px solid var(--ink-3);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font:inherit;font-size:16px}
.hro4-form input:focus-visible{outline:2px solid var(--accent);outline-offset:1px;border-color:var(--accent)}
.hro4-help{margin:0;font-size:13px;color:var(--ink-2)}
.hro4-form .cl-btn{min-height:54px;margin-top:14px;font-size:17px}
.hro4-micro{display:flex;align-items:center;justify-content:center;gap:6px;margin:4px 0 0;font-size:13px;color:var(--ink-2);text-align:center}
.hro4-micro .cl-icon{font-size:15px}
.hro4-peek{max-width:1160px;margin:0 auto;padding:20px clamp(16px,4vw,40px) 0;height:76px;overflow:hidden;display:flex;flex-wrap:wrap;gap:12px 28px;align-items:baseline;border-top:1px solid var(--line);font-size:15px;color:var(--ink-2)}
.hro4-peek span{display:inline-flex;align-items:center;gap:6px}
.hro4-peek .cl-icon{font-size:18px}
.hro4-peek b{font:var(--display-weight) 20px/1 var(--font-display);color:var(--ink)}
@media (max-width:820px){.hro4-in{grid-template-columns:1fr}.hro4-call{width:100%}}`
    },
    {
      id: 'hero-direct-response',
      name: 'Info product direct response',
      note: 'DotComSecrets-style free-book funnel: authority eyebrow, fascination bullets, an oversized two-line button with the shipping cost stated, rating next to it, VSL on the right.',
      tags: ['info product', 'direct response', 'funnel'],
      bleed: true,
      html: `
<section class="hro5">
  <div class="hro5-in">
    <div class="hro5-copy">
      <p class="hro5-eye">{{icon:package}}Over 41,000 copies shipped to shop owners in 23 countries</p>
      <h1 class="hro5-h">Get this <span class="cl-mark">free</span> book and turn one-time buyers into regulars</h1>
      <ul class="hro5-bul">
        <li>{{icon:envelope-simple}}<span>The 3-email sequence that brings back <b>1 in 5</b> first-time buyers (chapter 4)</span></li>
        <li>{{icon:percent}}<span>Why a discount after the first order makes repeat buying <b>less</b> likely</span></li>
        <li>{{icon:file-text}}<span>The one-page loyalty offer a bakery used to fill Tuesday mornings</span></li>
      </ul>
      <a class="cl-btn hro5-btn" href="#">
        <strong>Send my free copy {{icon:arrow-right:regular}}</strong>
        <small>{{icon:truck}}You only cover $7.95 shipping, anywhere in the US</small>
      </a>
      <a class="hro5-proof" href="#reviews">{{icon:amazon-logo:bold}}<span class="cl-stars" style="--rating:4.6" role="img" aria-label="Rated 4.6 out of 5"></span><span><strong>4.6</strong> · 1,912 Amazon ratings</span></a>
    </div>
    <div class="hro5-media">
      <button class="hro5-vsl" type="button" aria-label="Play the 6-minute video from the author">
        <span class="cl-photo" data-label="Author video · 6:12">{{photo:f-man-4|Dan Okafor, author, talking to camera}}</span>
        <span class="hro5-play" aria-hidden="true">{{icon:play:fill}}</span>
      </button>
      <div class="hro5-book" aria-hidden="true"><span>The Repeat Customer Playbook</span><i>Dan Okafor</i></div>
    </div>
  </div>
  <div class="hro5-peek"><b>What's inside the 212 pages</b><span>Part 1 · Why first orders are the most expensive sale you'll make</span></div>
</section>`,
      css: `
.hro5{background:var(--paper);color:var(--ink);overflow:hidden}
.hro5-in{max-width:1180px;margin:0 auto;padding:clamp(24px,4vw,48px) clamp(16px,4vw,40px) 28px;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(24px,4vw,48px);align-items:center}
.hro5-eye{display:inline-flex;align-items:center;gap:8px;margin:0 0 14px;padding:6px 12px;border:1px solid var(--hairline);border-radius:var(--radius-pill);font:600 13px/1.3 var(--font-text);letter-spacing:.02em}
.hro5-eye .cl-icon{font-size:16px}
.hro5-h{margin:0;font:var(--display-weight) clamp(32px,4.4vw,56px)/1.03 var(--font-display);letter-spacing:-.025em;text-wrap:balance}
.hro5-bul{margin:18px 0 0;padding:0;list-style:none;display:grid;gap:10px;font-size:17px}
.hro5-bul li{display:flex;align-items:flex-start;gap:12px}
.hro5-bul .cl-icon{font-size:22px;margin-top:-1px}
.hro5-btn{display:grid;gap:6px;justify-items:center;width:min(100%,460px);margin-top:26px;padding:20px 24px;text-align:center}
.hro5-btn strong{display:inline-flex;align-items:center;gap:10px;font:var(--display-weight) clamp(22px,2.4vw,28px)/1.1 var(--font-display)}
.hro5-btn small{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:500;opacity:.92}
.hro5-btn .cl-icon{color:inherit}
.hro5-btn small .cl-icon{font-size:16px}
.hro5-proof:focus-visible,.hro5-vsl:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.hro5-proof{display:flex;align-items:center;gap:8px;min-height:44px;margin-top:10px;width:min(100%,460px);justify-content:center;font-size:14px;color:var(--ink-2);text-decoration:none}
.hro5-proof strong{color:var(--ink)}
.hro5-proof .cl-icon{font-size:18px;color:var(--ink)}
.hro5 .cl-stars{--star-size:16px}
.hro5-media{position:relative}
.hro5-vsl{position:relative;display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;border-radius:var(--radius-m);overflow:hidden}
.hro5-vsl .cl-photo{display:block;aspect-ratio:16/10;border-radius:var(--radius-m)}
.hro5-vsl .cl-photo>img{object-position:50% 25%}
.hro5-vsl .cl-photo::before{content:"";position:absolute;inset:0;z-index:0;background:linear-gradient(0deg,oklch(15% 0.02 258 / .45),transparent 60%)}
.hro5-play{position:absolute;left:50%;top:50%;display:grid;place-items:center;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;background:var(--accent);box-shadow:var(--shadow-2);transition:transform .3s var(--ease-out)}
.hro5-play .cl-icon{font-size:28px;color:var(--accent-ink);margin-left:4px}
.hro5-vsl:hover .hro5-play{transform:scale(1.06)}
.hro5-book{position:absolute;right:-8px;bottom:-24px;width:120px;aspect-ratio:3/4.4;padding:12px 10px;border-radius:var(--radius-s);background:var(--accent);color:var(--accent-ink);box-shadow:var(--shadow-2);display:flex;flex-direction:column;justify-content:space-between;font:var(--display-weight) 14px/1.1 var(--font-display)}
.hro5-book i{font:500 11px/1 var(--font-text)}
.hro5-peek{max-width:1180px;margin:0 auto;padding:20px clamp(16px,4vw,40px) 0;height:80px;overflow:hidden;display:flex;flex-wrap:wrap;gap:8px 20px;align-items:baseline;border-top:1px solid var(--hairline);color:var(--ink-2)}
.hro5-peek b{font:var(--display-weight) 20px/1.2 var(--font-display);color:var(--ink)}
@media (max-width:820px){.hro5-in{grid-template-columns:1fr}.hro5-book{width:84px;bottom:-14px;font-size:11px}.hro5-btn,.hro5-proof{width:100%}}`
    },
    {
      id: 'hero-webinar',
      name: 'Webinar registration',
      note: 'Date, time, time zone and duration in the first screen, a 2-field form, the speaker as the visual and "everyone gets the recording" as the anxiety reducer (PS-017).',
      tags: ['webinar', 'B2B', 'education'],
      bleed: true,
      html: `
<section class="hro6 cl-glow">
  <div class="hro6-in">
    <div class="hro6-copy">
      <p class="hro6-when"><span><i class="cl-live"></i>Free live workshop</span> {{icon:calendar-blank}}Thursday 3 December 2026 · {{icon:clock}}17:00 CET / 11:00 ET · 50 min</p>
      <h1 class="hro6-h">Price your design retainer so clients say yes <span class="cl-mark">in the first call</span></h1>
      <ul class="hro6-list">
        <li>{{icon:file-text}}<span>The 3-tier retainer sheet 140 studios now send instead of a quote</span></li>
        <li>{{icon:chat-circle-text}}<span>What to say when a client asks "can you do it for less?"</span></li>
        <li>{{icon:eye}}<span>Live teardown of 4 real proposals sent in by attendees</span></li>
      </ul>
      <form class="hro6-form" novalidate aria-label="Register for the workshop">
        <div><label for="hro6-n">First name</label><span class="hro6-in">{{icon:user}}<input id="hro6-n" autocomplete="given-name" autocapitalize="words" required></span></div>
        <div><label for="hro6-e">Work email</label><span class="hro6-in">{{icon:envelope-simple}}<input id="hro6-e" type="email" autocomplete="email" inputmode="email" spellcheck="false" required></span></div>
        <button class="cl-btn" type="submit">Save my seat {{icon:arrow-right:regular}}</button>
      </form>
      <p class="hro6-micro">{{icon:video-camera}}Can't make it live? Everyone registered gets the recording the next morning.</p>
    </div>
    <figure class="hro6-speaker">
      <div class="cl-frame hro6-fr"><div class="cl-photo" data-label="Live host · Jonas Mehra">{{photo:f-man-2|Jonas Mehra, workshop host, turned toward the registration form}}</div></div>
      <figcaption>{{icon:users-three}}<span><strong>Jonas Mehra</strong> ran pricing at a 40-person studio · 1,340 designers joined his last session</span></figcaption>
    </figure>
  </div>
  <div class="hro6-peek"><b>Who it's for</b><span>Freelancers and studios billing €3k–€30k a month</span></div>
</section>`,
      css: `
.hro6{background-color:var(--surface);color:var(--ink);overflow:hidden}
.hro6-in{max-width:1160px;margin:0 auto;padding:clamp(24px,5vw,56px) clamp(16px,4vw,40px) 28px;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:clamp(24px,4vw,56px);align-items:center}
.hro6-when{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0 0 16px;font:600 14px/1.4 var(--font-text);color:var(--ink)}
.hro6-when>span{display:inline-flex;align-items:center;gap:8px;padding:4px 10px;border-radius:var(--radius-pill);background:var(--accent);color:var(--accent-ink);font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.hro6-when .cl-icon{font-size:17px}
.hro6-h{margin:0;font:var(--display-weight) clamp(30px,4vw,52px)/1.05 var(--font-display);letter-spacing:-.025em;text-wrap:balance}
.hro6-list{margin:18px 0 0;padding:0;list-style:none;display:grid;gap:10px;font-size:17px;color:var(--ink-2)}
.hro6-list li{display:flex;align-items:flex-start;gap:12px}
.hro6-list .cl-icon{font-size:22px;margin-top:-1px}
.hro6-form{display:grid;grid-template-columns:1fr 1.3fr auto;gap:10px;align-items:end;margin-top:24px;max-width:640px}
.hro6-form label{display:block;margin-bottom:6px;font-size:14px}
.hro6-in{position:relative;display:block}
.hro6-in .cl-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none}
.hro6-form input{width:100%;min-height:52px;padding:0 14px 0 42px;border:1px solid var(--ink-3);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font:inherit;font-size:16px}
.hro6-form input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.hro6-form .cl-btn{min-height:52px;padding:0 24px;white-space:nowrap}
.hro6-micro{display:flex;align-items:center;gap:8px;margin:10px 0 0;font-size:14px;color:var(--ink-2)}
.hro6-micro .cl-icon{font-size:18px}
.hro6-speaker{margin:0}
.hro6-speaker .cl-photo{aspect-ratio:4/5;max-height:440px;width:100%;border-radius:var(--radius-l)}
.hro6-speaker .cl-photo>img{object-position:50% 22%}
.hro6-speaker figcaption{display:flex;gap:10px;align-items:flex-start;margin-top:12px;font-size:14px;color:var(--ink-2)}
.hro6-speaker figcaption .cl-icon{font-size:20px}
.hro6-speaker strong{color:var(--ink)}
.hro6-peek{max-width:1160px;margin:0 auto;padding:20px clamp(16px,4vw,40px) 0;height:72px;overflow:hidden;display:flex;flex-wrap:wrap;gap:6px 20px;align-items:baseline;border-top:1px solid var(--line);color:var(--ink-2)}
.hro6-peek b{font:var(--display-weight) 20px/1.2 var(--font-display);color:var(--ink)}
@media (max-width:820px){.hro6-in{grid-template-columns:1fr}.hro6-form{grid-template-columns:1fr}.hro6-speaker{display:grid;grid-template-columns:110px 1fr;gap:12px;align-items:center}.hro6-speaker .hro6-fr{padding:0;box-shadow:none;background:none}.hro6-speaker .cl-photo{aspect-ratio:1;max-height:none;border-radius:50%}.hro6-speaker .cl-photo::after{display:none}.hro6-speaker figcaption{margin:0}}`
    },
    {
      id: 'hero-editorial-personal',
      name: 'Editorial personal brand',
      note: 'Writer, operator or creator: big serif statement of what you do for whom, the real photo looking back at the headline, newsletter field with subscriber count, press logos.',
      tags: ['personal brand', 'newsletter', 'editorial'],
      bleed: true,
      html: `
<section class="hro7">
  <div class="hro7-in">
    <div class="hro7-copy">
      <p class="hro7-eye">Priya Raman · founder of two bootstrapped SaaS, both profitable</p>
      <h1 class="hro7-h">I help bootstrapped founders win <span class="cl-mark">their first 100 customers</span> without ads.</h1>
      <p class="hro7-sub">One practical essay every Tuesday: the cold email, the pricing page, the onboarding call. What worked for me and for the 60 founders I've advised.</p>
      <form class="hro7-form" novalidate aria-label="Subscribe to the newsletter">
        <label for="hro7-e">Your email</label>
        <div class="hro7-row"><span class="hro7-in">{{icon:envelope-simple}}<input id="hro7-e" type="email" autocomplete="email" inputmode="email" spellcheck="false" required></span><button class="cl-btn" type="submit">Send me Tuesday's essay {{icon:arrow-right:regular}}</button></div>
        <p class="hro7-micro">{{icon:users-three}}<span><strong>18,600 founders</strong> read it · one email a week · unsubscribe in one click</span></p>
      </form>
      <div class="hro7-press"><span>Featured in</span><span class="cl-logo" data-style="5">The Ledger</span><span class="cl-logo" data-style="2">Indie Weekly</span><span class="cl-logo" data-style="3">Shipfast</span></div>
    </div>
    <div class="cl-frame hro7-fr"><div class="cl-photo hro7-pic" data-label="Priya Raman, Lisbon">{{photo:f-woman-7|Portrait of Priya Raman looking back toward the headline}}</div></div>
  </div>
  <div class="hro7-peek"><span>{{icon:article}}Start here</span><h2>The cold email that got my first 11 customers</h2></div>
</section>`,
      css: `
.hro7{background:var(--paper);color:var(--ink);overflow:hidden}
.hro7-in{max-width:1180px;margin:0 auto;padding:clamp(28px,5vw,64px) clamp(16px,4vw,40px) 32px;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,.65fr);gap:clamp(24px,5vw,72px);align-items:end}
.hro7-eye{margin:0 0 18px;padding-bottom:12px;border-bottom:1px solid var(--ink);font-size:14px;color:var(--ink-2)}
.hro7-h{margin:0;font:var(--display-weight) clamp(34px,4.8vw,64px)/1.04 var(--font-display);letter-spacing:-.02em;text-wrap:balance}
.hro7-sub{margin:18px 0 0;max-width:56ch;font-size:18px;color:var(--ink-2)}
.hro7-form{margin-top:26px;max-width:560px}
.hro7-form label{display:block;margin-bottom:6px;font-size:14px}
.hro7-row{display:flex;gap:8px}
.hro7-in{position:relative;flex:1;min-width:0;display:block}
.hro7-in .cl-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none}
.hro7-row input{width:100%;min-height:54px;padding:0 14px 0 42px;border:1px solid var(--hairline);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);font:inherit;font-size:16px}
.hro7-row input:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.hro7-row .cl-btn{min-height:54px;white-space:nowrap}
.hro7-micro{display:flex;align-items:center;gap:8px;margin:10px 0 0;font-size:14px;color:var(--ink-2)}
.hro7-micro .cl-icon{font-size:18px}
.hro7-micro strong{color:var(--ink)}
.hro7-press{display:flex;flex-wrap:wrap;align-items:center;gap:10px 24px;margin-top:24px;font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-3)}
.hro7-press .cl-logo{font-size:17px;text-transform:none;letter-spacing:0}
.hro7-pic{aspect-ratio:3/4;max-height:480px;width:100%;border-radius:var(--radius-s)}
.hro7-pic>img{transform:scaleX(-1);object-position:50% 22%}
.hro7-peek{max-width:1180px;margin:0 auto;padding:20px clamp(16px,4vw,40px) 0;height:92px;overflow:hidden;border-top:1px solid var(--line)}
.hro7-peek span{display:inline-flex;align-items:center;gap:6px;font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-3)}
.hro7-peek .cl-icon{font-size:16px}
.hro7-peek h2{margin:6px 0 0;font:var(--display-weight) 28px/1.15 var(--font-display)}
@media (max-width:760px){.hro7-in{grid-template-columns:1fr}.hro7-fr{order:2}.hro7-pic{aspect-ratio:16/10;max-height:260px}.hro7-row{flex-direction:column}}`
    },
    {
      id: 'hero-booking-search',
      name: 'Search box as the hero',
      note: 'Booking.com pattern for marketplaces and task sites: almost no imagery, the search form is the hero, four benefit/proof blocks under it and the deals row peeking in.',
      tags: ['marketplace', 'travel', 'form hero'],
      bleed: true,
      html: `
<section class="hro8">
  <div class="hro8-band cl-glow">
    <div class="hro8-in">
      <h1 class="hro8-h">Alpine hotels and chalets from €64 a night</h1>
      <p class="hro8-sub">Compare 9,400 stays across Austria, Switzerland and Northern Italy. Most rooms can be cancelled for free.</p>
      <form class="hro8-form" role="search" aria-label="Search stays">
        <div class="hro8-f hro8-dest">{{icon:map-pin}}<label for="hro8-d">Where to?</label><input id="hro8-d" placeholder="e.g. Kitzbühel" autocomplete="off"></div>
        <div class="hro8-f">{{icon:calendar-blank}}<label for="hro8-in">Check-in</label><input id="hro8-in" type="date"></div>
        <div class="hro8-f">{{icon:calendar-check}}<label for="hro8-out">Check-out</label><input id="hro8-out" type="date"></div>
        <div class="hro8-f">{{icon:users}}<label for="hro8-g">Guests</label><input id="hro8-g" inputmode="numeric" value="2 adults · 1 room"></div>
        <button class="cl-btn" type="submit">{{icon:magnifying-glass}}Search stays</button>
      </form>
      <label class="hro8-work"><input type="checkbox"> I'm travelling for work</label>
    </div>
  </div>
  <ul class="hro8-ben">
    <li class="cl-spot">{{icon:credit-card}}<b>Pay at the property</b><span>No charge until you arrive on most stays</span></li>
    <li class="cl-spot">{{icon:arrow-counter-clockwise}}<b>Free cancellation</b><span>Up to 48 h before check-in on 7 in 10 rooms</span></li>
    <li class="cl-spot">{{icon:star}}<b>612,000 guest reviews</b><span>Only from guests who actually stayed</span></li>
    <li class="cl-spot">{{icon:headset}}<b>Help 7 days a week</b><span>Phone and chat in 6 languages</span></li>
  </ul>
  <div class="hro8-peek"><h2>Last-minute weekend deals</h2><div><span class="cl-photo" data-label="Kitzbühel · from €89">{{photo:s-hotel|Hotel room with mountain view in Kitzbühel}}</span><span class="cl-photo" data-label="Bolzano · from €72">{{photo:s-architecture|Old town facades in Bolzano}}</span><span class="cl-photo" data-label="Zermatt · from €118">{{photo:s-living|Chalet living room in Zermatt}}</span><span class="cl-photo" data-label="Hallstatt · from €64">{{photo:s-restaurant|Lakeside restaurant terrace in Hallstatt}}</span></div></div>
</section>`,
      css: `
.hro8{background:var(--paper);color:var(--ink);overflow:hidden}
.hro8-band{background-color:var(--accent);color:var(--accent-ink);padding:clamp(28px,5vw,56px) clamp(16px,4vw,40px) 44px}
.hro8-in{max-width:1120px;margin:0 auto}
.hro8-h{margin:0;font:var(--display-weight) clamp(30px,4vw,48px)/1.06 var(--font-display);letter-spacing:-.02em}
.hro8-sub{margin:10px 0 0;font-size:18px;opacity:.92;max-width:60ch}
.hro8-form{display:grid;grid-template-columns:1.6fr 1fr 1fr 1.1fr auto;gap:4px;margin-top:24px;padding:4px;border-radius:var(--radius-m);background:var(--warn);box-shadow:var(--shadow-2)}
.hro8-f{display:grid;grid-template-columns:auto 1fr;column-gap:10px;align-items:center;padding:8px 12px;border-radius:var(--radius-s);background:var(--surface);color:var(--ink)}
.hro8-f .cl-icon{grid-row:1/3;grid-column:1;font-size:20px}
.hro8-f label,.hro8-f input{grid-column:2}
.hro8-f label{font-size:12px;font-weight:600;color:var(--ink-2)}
.hro8-f input{min-height:32px;padding:0;border:0;background:transparent;color:var(--ink);font:inherit;font-size:16px;min-width:0;width:100%}
.hro8-f:focus-within{outline:2px solid var(--ink);outline-offset:-2px}
.hro8-f input:focus{outline:none}
.hro8-form .cl-btn{min-height:56px;padding:0 26px;font-size:17px}
.hro8-form .cl-btn:focus-visible{outline:3px solid var(--ink);outline-offset:-5px}
.hro8-work{display:inline-flex;align-items:center;gap:8px;min-height:44px;margin-top:6px;font-size:14px}
.hro8-work input{width:18px;height:18px}
.hro8-ben{max-width:1120px;margin:0 auto;padding:24px clamp(16px,4vw,40px);list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.hro8-ben li{display:grid;gap:4px;padding:14px 16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.hro8-ben .cl-icon{font-size:24px;margin-bottom:4px}
.hro8-ben b{font-size:16px}
.hro8-ben span{font-size:14px;color:var(--ink-2)}
.hro8-peek{max-width:1120px;margin:0 auto;padding:0 clamp(16px,4vw,40px);height:96px;overflow:hidden}
.hro8-peek h2{margin:0 0 12px;font:var(--display-weight) 22px/1.2 var(--font-display)}
.hro8-peek div{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.hro8-peek .cl-photo{height:140px;aspect-ratio:auto;border-radius:var(--radius-m)}
@media (max-width:900px){.hro8-form{grid-template-columns:1fr 1fr}.hro8-dest,.hro8-form button{grid-column:1/-1}.hro8-ben{grid-template-columns:1fr 1fr}}
@media (max-width:420px){.hro8-ben{grid-template-columns:1fr}.hro8-ben li:nth-child(n+3){display:none}}`,
      js: `
const root = document.querySelector('.hro8');
if (!root) return;
root.querySelector('form').addEventListener('submit', (e) => e.preventDefault());`
    },
    {
      id: 'hero-quiz-entry',
      name: 'Quiz entry: the first question is the hero',
      note: 'Noom-style quiz funnel: no navigation, the H1 is the question the visitor already asks themselves, four large answer buttons, effort stated ("8 questions, 2 minutes").',
      tags: ['quiz funnel', 'health', 'DTC'],
      bleed: true,
      html: `
<section class="hro9">
  <header class="hro9-top"><span class="cl-logo" data-style="8">sleepwise</span><span>{{icon:timer}}Free sleep check · 8 questions · 2 min</span></header>
  <div class="hro9-in">
    <h1 class="hro9-h" id="hro9-q">What keeps you <span class="cl-mark">up at night?</span></h1>
    <p class="hro9-sub">Answer 8 quick questions and get a 4-week sleep plan built around your answers, from a team of sleep clinicians.</p>
    <div class="hro9-opts" role="group" aria-labelledby="hro9-q">
      <button type="button" aria-pressed="false" class="cl-spot">{{icon:moon-stars}}<span>I can't fall asleep</span><small>Lying awake 30+ min</small></button>
      <button type="button" aria-pressed="false" class="cl-spot">{{icon:alarm}}<span>I wake up at 3 am</span><small>And can't get back to sleep</small></button>
      <button type="button" aria-pressed="false" class="cl-spot">{{icon:battery-low}}<span>I wake up tired</span><small>Even after 8 hours</small></button>
      <button type="button" aria-pressed="false" class="cl-spot">{{icon:dots-three}}<span>Something else</span><small>Snoring, shifts, a new baby</small></button>
    </div>
    <p class="hro9-live" role="status" aria-live="polite"></p>
    <p class="hro9-proof"><span class="hro9-av" aria-hidden="true"><span class="cl-avatar">{{photo:f-woman-5}}</span><span class="cl-avatar">{{photo:f-man-6}}</span><span class="cl-avatar">{{photo:f-woman-8}}</span></span><span class="cl-stars" style="--rating:4.7" role="img" aria-label="Rated 4.7 out of 5"></span> <strong>4.7</strong> · taken by 212,000 people · no email until your results</p>
  </div>
</section>`,
      css: `
.hro9{background:var(--paper);color:var(--ink);min-height:560px}
.hro9-top span:last-child{display:inline-flex;align-items:center;gap:6px}
.hro9-top .cl-icon{font-size:16px}
.hro9-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;max-width:880px;margin:0 auto;padding:16px clamp(16px,4vw,32px);font-size:13px;color:var(--ink-2)}
.hro9-top .cl-logo{color:var(--ink)}
.hro9-in{max-width:880px;margin:0 auto;padding:clamp(24px,5vw,56px) clamp(16px,4vw,32px) 40px}
.hro9-h{margin:0;font:var(--display-weight) clamp(34px,5vw,60px)/1.02 var(--font-display);letter-spacing:-.03em}
.hro9-sub{margin:14px 0 0;max-width:56ch;font-size:18px;color:var(--ink-2)}
.hro9-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:28px}
.hro9-opts button{display:grid;grid-template-columns:auto 1fr;column-gap:16px;row-gap:4px;align-items:center;text-align:left;min-height:84px;padding:16px 20px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);color:var(--ink);cursor:pointer;transition:border-color .15s,box-shadow .2s,transform .15s var(--ease-out)}
.hro9-opts button .cl-icon{grid-row:1/3;font-size:30px}
.hro9-opts button small{grid-column:2}
.hro9-opts button span{font:var(--display-weight) 18px/1.2 var(--font-display)}
.hro9-opts button small{font-size:14px;color:var(--ink-2)}
.hro9-opts button:hover{border-color:var(--hairline);box-shadow:var(--shadow-1)}
.hro9-opts button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent)}
.hro9-opts button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.hro9-live{min-height:24px;margin:12px 0 0;font-size:15px;font-weight:600;color:var(--positive-ink)}
.hro9-proof{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:4px 0 0;font-size:14px;color:var(--ink-2)}
.hro9-av{display:flex}
.hro9-av .cl-avatar{--size:28px;margin-left:-8px}
.hro9-av .cl-avatar:first-child{margin-left:0}
.hro9-proof strong{color:var(--ink)}
.hro9 .cl-stars{--star-size:15px;vertical-align:-1px}
@media (max-width:520px){.hro9-opts{grid-template-columns:1fr}.hro9-opts button{min-height:64px}}`,
      js: `
const root = document.querySelector('.hro9');
if (!root) return;
const live = root.querySelector('.hro9-live');
root.querySelectorAll('.hro9-opts button').forEach((b) => b.addEventListener('click', () => {
  root.querySelectorAll('.hro9-opts button').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
  live.textContent = 'Got it. Question 2 of 8 is next: how long does it take you to fall asleep?';
}));`
    },
    {
      id: 'hero-mobile-compact',
      name: 'Mobile-first compact',
      note: 'The MO-004 order at 390 px: headline ≤ 3 lines, sub ≤ 2, full-width CTA by Y ≈ 450, proof line, visual compressed under the CTA. On wide screens the annotations show the target Y values.',
      tags: ['mobile', 'local services', 'booking'],
      bleed: true,
      html: `
<section class="hro10">
  <div class="hro10-phone">
    <header class="hro10-nav"><span class="cl-logo" data-style="1">Pawtrail</span><a href="tel:+441174960321">{{icon:phone}}Call</a></header>
    <div class="hro10-body">
      <h1 class="hro10-h">Dog walks in Bristol, booked <span class="cl-mark">in 30 seconds</span></h1>
      <p class="hro10-sub">Insured, DBS-checked walkers. 1-hour walks in groups of four, photos after every walk.</p>
      <a class="cl-btn hro10-btn" href="#">{{icon:calendar-check}}See this week's free slots {{icon:arrow-right:regular}}</a>
      <a class="hro10-proof" href="#reviews"><span class="cl-stars" style="--rating:4.9" role="img" aria-label="Rated 4.9 out of 5"></span><span><strong>4.9</strong> · 640 reviews · from £14 a walk</span></a>
      <div class="cl-photo hro10-pic" data-label="Walker with 3 dogs, Clifton Down">{{photo:s-garden|Pawtrail walker with three dogs on Clifton Down}}</div>
      <div class="hro10-peek"><b>How it works</b><span>{{icon:paw-print}}1. Pick a slot</span></div>
    </div>
  </div>
  <ol class="hro10-notes" aria-label="Mobile first-screen targets">
    <li><b>Nav 56–64 px</b>, no promo bar, no breadcrumb</li>
    <li><b>Headline 32–44 px</b>, ≤ 3 lines</li>
    <li><b>CTA full width by Y ≈ 450–600</b>, ≥ 48 px tall</li>
    <li><b>Proof in one line</b> right under the CTA</li>
    <li><b>Visual 180–260 px</b>, below the CTA</li>
    <li><b>Next section peeks</b> at the bottom of 664 px</li>
  </ol>
</section>`,
      css: `
.hro10{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:32px 56px;padding:32px 16px;background:var(--surface-2);color:var(--ink)}
.hro10-phone{width:min(100%,390px);height:664px;overflow:hidden;border-radius:calc(var(--radius-l) + 12px);background:var(--paper);box-shadow:var(--shadow-2);border:1px solid var(--line)}
.hro10-nav{display:flex;justify-content:space-between;align-items:center;height:56px;padding:0 16px;border-bottom:1px solid var(--line)}
.hro10-nav a{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-btn);color:var(--ink);font-weight:600;font-size:14px;text-decoration:none}
.hro10-body{padding:24px 16px 0}
.hro10-h{margin:0;font:var(--display-weight) 36px/1.06 var(--font-display);letter-spacing:-.025em}
.hro10-sub{margin:12px 0 0;font-size:16px;color:var(--ink-2)}
.hro10-nav .cl-icon{font-size:17px}
.hro10-btn{display:flex;width:100%;min-height:54px;margin-top:20px;padding:0 18px}
.hro10-proof:focus-visible,.hro10-nav a:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.hro10-proof{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;font-size:14px;color:var(--ink-2);text-decoration:none}
.hro10-proof strong{color:var(--ink)}
.hro10 .cl-stars{--star-size:14px}
.hro10-pic{aspect-ratio:auto;height:200px;margin-top:8px;border-radius:var(--radius-m)}
.hro10-peek{display:flex;gap:12px;align-items:baseline;margin-top:20px;font-size:14px;color:var(--ink-2)}
.hro10-peek span{display:inline-flex;align-items:center;gap:6px}
.hro10-peek .cl-icon{font-size:17px}
.hro10-peek b{font:var(--display-weight) 20px/1 var(--font-display);color:var(--ink)}
.hro10-notes{max-width:300px;margin:24px 0 0;padding:0 0 0 22px;display:grid;gap:14px;font-size:14px;color:var(--ink-2)}
.hro10-notes b{color:var(--ink)}
.hro10-notes li::marker{font:600 13px var(--font-mono);color:var(--em)}
@media (max-width:760px){.hro10-notes{display:none}.hro10{padding:0;background:var(--paper)}.hro10-phone{border-radius:0;box-shadow:none;border:0;width:100%}}`
    }
  ]
});
