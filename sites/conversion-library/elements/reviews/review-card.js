CL.element({
  id: 'review-card',
  family: 'reviews',
  name: 'Review card',
  summary: 'The anatomy of one customer review: stars, short title, text, named reviewer, visible date, verified badge, photos, helpful votes and the owner reply.',
  what: 'A single review is where the visitor checks whether the rating is real. Each piece of the card answers a doubt: the name says a person wrote it, the date says it is still true, the verified badge says they actually bought, the owner reply says someone listens. Spiegel found the verified buyer badge alone raises purchase likelihood by 15%.',
  use: [
    'Every review list on a product, service or listing page, under the rating summary.',
    'Single reviews pulled next to a price, a CTA or a checkout summary.',
    'Any page that shows critical reviews and wants to show how the business answered them.'
  ],
  avoid: [
    'Curated landing-page testimonials with face and role: use a testimonial card, not a review card.',
    'Reviews you cannot attribute to a real purchase or a named person: do not fake the verified badge.',
    'Reviews older than a year at the top of the list: sort by helpful with recent dates first.'
  ],
  placement: 'In the reviews section (`#reviews`), stacked under the rating summary and filters. Cards separated by a **1 px rule**, **20–24 px** vertical padding, text at **60–75 characters** per line.',
  rules: [
    'Show, in this order: **stars, short bold title, text, name (not anonymous), date, "Verified purchase", photos, owner reply**.',
    'The date is always visible as text ("3 weeks ago" or "12 Oct 2026"), never hidden in a tooltip.',
    'Meta line at **13–14 px**: "Giulia R. · Milan · 3 weeks ago · ✓ Verified purchase". Body at **15–16 px**.',
    'Truncate long text after **4–5 lines** with a "Read more" button; the bold title is the scannable excerpt.',
    'Owner reply indented **24–32 px** with a **2 px** vertical rule, labelled "Reply from [Name], [role]" and dated.',
    'Structured attributes (size bought, fit, use, time owned) go under the name, as label + value.',
    '"Was this helpful? (23)" with real buttons ≥ **44 px** tall on mobile; the count updates on click.',
    'Cards are flat: a rule or a light surface, **no heavy shadow** on every review.'
  ],
  mistakes: [
    'Initials only or "Customer" as the name.',
    'No date, or reviews from years ago at the top.',
    'A verified badge on reviews that were not tied to an order.',
    'Critical reviews left without a reply (87% of sites do not respond, per Baymard).'
  ],
  dp: 'Labelling unverified or purchased reviews as "Verified purchase" is fake social proof (study DP-014, DP-015). Fake or misleading reviews are banned in the EU (UCPD as amended by the Omnibus Directive, which also requires saying how reviews are checked), in the UK (DMCC Act) and by the FTC rule on fake reviews.',
  principles: [
    { id: 'SP-019', name: 'Verified buyer badge', grade: 'C', note: 'Spiegel: verified buyer badges raise purchase likelihood by 15%; anonymous reviewers skew to 1–2 stars.' },
    { id: 'SP-022', name: 'Owner replies to reviews (Proserpio & Zervas 2017)', grade: 'B', note: 'Hotels that reply gain +0.12 stars and +12% review volume.' },
    { id: 'SP-023', name: 'Recency: recent reviews', grade: 'C', note: 'BrightLocal 2026: 74% only consider reviews from the last three months.' },
    { id: 'SP-020', name: 'Negative reviews increase credibility', grade: 'C' },
    { id: 'SP-055', name: 'Testimonial with name, photo and role', grade: 'C', note: 'A named reviewer is a trust factor for 35% (BrightLocal 2026).' },
    { id: 'SP-051', name: 'Ratings & reviews as the first stated purchase factor (PowerReviews 2023)', grade: 'C', note: '56% do not trust a star average without text.' }
  ],
  evidence: 'Spiegel 2017: the **verified buyer** badge raises purchase likelihood by **15%**. BrightLocal 2026: published in the last month **44%**, owner replied **37%**, named reviewer **35%** as trust factors; **74%** only read reviews from the last 3 months. Baymard: **53%** look for negative reviews, **37%** value the site\'s replies.',
  designRules: ['SP-004', 'SP-002'],
  sources: [
    { label: 'Spiegel Research Center, How Online Reviews Influence Sales', url: 'https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/' },
    { label: 'BrightLocal, Local Consumer Review Survey', url: 'https://www.brightlocal.com/research/local-consumer-review-survey/' },
    { label: 'Baymard, Respond to negative user reviews', url: 'https://baymard.com/research-articles/respond-to-negative-user-reviews' }
  ],
  checklist: [
    '**Every review shows stars, title, text, a real name, a visible date and the verified badge when tied to an order.**',
    'Critical reviews carry a dated, indented owner reply.',
    'Long text is truncated at 4–5 lines with a working "Read more".'
  ],
  variants: [
    {
      id: 'review-card-amazon',
      name: 'Amazon-style full review',
      note: 'The PDP default: reviewer line, stars + bold title, verified line, body, helpful vote that counts up.',
      tags: ['e-commerce', 'PDP'],
      html: `
<article class="rvc1" aria-label="Review by Daniel Okafor">
  <header class="rvc1-who"><span class="cl-avatar" style="--size:32px">{{photo:f-man-2|Daniel Okafor}}</span><span class="rvc1-name">Daniel Okafor</span></header>
  <div class="rvc1-head">
    <span class="cl-stars" style="--rating:4" role="img" aria-label="4 out of 5 stars"></span>
    <h3 class="rvc1-title">Quiet enough for a small flat, grinds in 20 seconds</h3>
  </div>
  <p class="rvc1-meta">Reviewed in the United Kingdom on <time datetime="2026-10-21">21 October 2026</time></p>
  <p class="rvc1-attr">Colour: Matte Black · <span class="rvc1-ver">{{icon:seal-check}}Verified Purchase</span></p>
  <p class="rvc1-body">I use it every morning for two V60 cups. The burr setting at 14 gives me an even grind and the noise is low enough that I do not wake my partner. Only gripe: the catch cup holds static, so tap it twice before pouring.</p>
  <footer class="rvc1-foot">
    <span class="rvc1-count" role="status" aria-live="polite"><span class="cl-tnum">38</span> people found this helpful</span>
    <button type="button" class="rvc1-btn" aria-pressed="false">{{icon:thumbs-up}}<span class="rvc1-bl">Helpful</span></button>
    <a href="#report" class="rvc1-rep">{{icon:flag}}Report</a>
  </footer>
</article>`,
      css: `
.rvc1{max-width:680px;padding:20px 0;border-bottom:1px solid var(--line);color:var(--ink);font-size:15px}
.rvc1-who{display:flex;align-items:center;gap:10px;font-size:14px}
.rvc1-name{font-weight:500}
.rvc1-head{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;margin-top:10px}
.rvc1-head .cl-stars{--star-size:17px}
.rvc1-title{margin:0;font:var(--display-weight) 16px/1.35 var(--font-display);letter-spacing:var(--display-tracking)}
.rvc1-meta{margin:4px 0 0;font-size:13px;color:var(--ink-2)}
.rvc1-attr{margin:2px 0 0;font-size:13px;color:var(--ink-2)}
.rvc1-ver{display:inline-flex;align-items:center;gap:4px;color:var(--em);font-weight:600}
.rvc1-ver .cl-icon{color:inherit;font-size:15px}
.rvc1-body{margin:10px 0 0;line-height:1.6;max-width:66ch}
.rvc1-foot{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin-top:12px;font-size:13px;color:var(--ink-2)}
.rvc1-count{flex-basis:100%}
.rvc1-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 20px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);font:500 14px/1 var(--font-text);cursor:pointer;box-shadow:var(--shadow-1);transition:background-color .2s,border-color .2s}
.rvc1-btn:hover{border-color:var(--hairline)}
.rvc1-btn .cl-icon{font-size:17px}
.rvc1-btn[aria-pressed="true"] .cl-icon{color:var(--positive-ink)}
.rvc1-btn[aria-pressed="true"]{background:var(--positive-soft);border-color:color-mix(in oklch,var(--positive) 70%,var(--ink))}
.rvc1-btn:focus-visible,.rvc1-rep:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.rvc1-rep{color:var(--ink-2);padding-left:14px;border-left:1px solid var(--line);min-height:44px;display:inline-flex;align-items:center;gap:6px}
.rvc1-rep .cl-icon{font-size:15px;color:var(--ink-3)}`,
      js: `
const root=document.querySelector('.rvc1');
const btn=root.querySelector('.rvc1-btn');const n=root.querySelector('.rvc1-count .cl-tnum');
btn.addEventListener('click',()=>{const on=btn.getAttribute('aria-pressed')!=='true';btn.setAttribute('aria-pressed',on);n.textContent=on?39:38;btn.querySelector('.rvc1-bl').textContent=on?'Thanks for your feedback':'Helpful';});`
    },
    {
      id: 'review-card-compact',
      name: 'Compact card',
      note: 'For a sidebar, a cart drawer or a "top reviews" row: four lines, the date and verification still in.',
      tags: ['e-commerce', 'sidebar', 'card'],
      html: `
<article class="rvc2 cl-spot" aria-label="Review by Priya S.">
  <div class="rvc2-top"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5 stars"></span><time datetime="2026-11-02">2 weeks ago</time></div>
  <h3 class="rvc2-t">Finally a serum that does not pill under SPF</h3>
  <p class="rvc2-b">Six weeks in, the dark patch on my cheek is lighter and it layers fine under my sunscreen.</p>
  <p class="rvc2-by">Priya S. <span aria-hidden="true">·</span> <span class="rvc2-v">{{icon:seal-check}}Verified buyer</span></p>
</article>`,
      css: `
.rvc2{max-width:320px;padding:16px 18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink)}
.rvc2-top{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--ink-2)}
.rvc2 .cl-stars{--star-size:14px}
.rvc2-t{margin:8px 0 4px;font:var(--display-weight) 16px/1.3 var(--font-display);letter-spacing:var(--display-tracking)}
.rvc2-b{margin:0;font-size:14px;line-height:1.5;color:var(--ink-2);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.rvc2-by{margin:10px 0 0;font-size:13px;font-weight:600;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.rvc2-v{display:inline-flex;align-items:center;gap:4px;color:var(--positive-ink);font-weight:600}
.rvc2-v .cl-icon{color:inherit;font-size:15px}`
    },
    {
      id: 'review-card-owner-reply',
      name: 'Critical review + owner reply',
      note: 'A 2-star review answered in public, the reply indented with a 2 px rule. The pattern 88% of local customers reward (BrightLocal 2024).',
      tags: ['local services', 'hospitality'],
      html: `
<article class="rvc3" aria-label="Review by Marco Bellini">
  <div class="rvc3-row">
    <span class="cl-stars" style="--rating:2" role="img" aria-label="2 out of 5 stars"></span>
    <h3 class="rvc3-t">Great repair, but two hours late</h3>
  </div>
  <p class="rvc3-meta">Marco Bellini · Leeds · <time datetime="2026-10-30">30 Oct 2026</time> · <span class="rvc3-v">{{icon:seal-check}}Verified job</span></p>
  <p class="rvc3-b">The boiler works perfectly now and the price matched the quote. But the engineer arrived at 11:40 for a 9:30 slot and nobody called me. I had to take half a day off work.</p>
  <div class="rvc3-reply">
    <p class="rvc3-rl">{{icon:arrow-bend-down-right}}Reply from Sarah Whitfield, owner · <time datetime="2026-10-31">31 Oct 2026</time></p>
    <p>Marco, you are right and I am sorry. The van before yours hit a burst pipe and our office did not call ahead, which is our rule. We now text a live ETA to every customer, and I have refunded the call-out fee to your card.</p>
  </div>
</article>`,
      css: `
.rvc3{max-width:680px;padding:22px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);color:var(--ink)}
.rvc3-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}
.rvc3 .cl-stars{--star-size:16px}
.rvc3-t{margin:0;font:var(--display-weight) 17px/1.3 var(--font-display);letter-spacing:var(--display-tracking)}
.rvc3-meta{margin:6px 0 0;font-size:13px;color:var(--ink-2)}
.rvc3-v{display:inline-flex;align-items:center;gap:3px;color:var(--positive-ink);font-weight:600}
.rvc3-v .cl-icon{color:inherit;font-size:14px}
.rvc3-b{margin:10px 0 0;font-size:15px;line-height:1.6;max-width:68ch}
.rvc3-reply{margin:16px 0 0 28px;padding:4px 0 4px 16px;border-left:2px solid var(--em);font-size:14px;line-height:1.55;color:var(--ink-2)}
.rvc3-reply p{margin:0}
.rvc3-rl{display:flex;align-items:center;gap:6px;font-weight:700;color:var(--ink);margin-bottom:4px!important;font-size:13px}
.rvc3-rl .cl-icon{font-size:16px}
@media (max-width:480px){.rvc3-reply{margin-left:12px}}`
    },
    {
      id: 'review-card-attributes',
      name: 'Verified buyer + fit attributes',
      note: 'Apparel and footwear: reviewer data in a left rail (size bought, usual size, fit scale), the review on the right. Echoes Zappos and ASOS.',
      tags: ['fashion', 'e-commerce'],
      html: `
<article class="rvc4" aria-label="Review by Hannah L.">
  <aside class="rvc4-rail">
    <p class="rvc4-name">Hannah L.</p>
    <p class="rvc4-v">{{icon:seal-check}}Verified buyer</p>
    <dl class="rvc4-dl">
      <div><dt>{{icon:t-shirt}}Size bought</dt><dd>UK 6</dd></div>
      <div><dt>{{icon:user}}Usual size</dt><dd>UK 6–8</dd></div>
      <div><dt>{{icon:ruler}}Height</dt><dd>165 cm</dd></div>
    </dl>
  </aside>
  <div class="rvc4-main">
    <div class="rvc4-top"><span class="cl-stars" style="--rating:4" role="img" aria-label="4 out of 5 stars"></span><time datetime="2026-10-19">19 Oct 2026</time></div>
    <h3 class="rvc4-t">Lovely wool, sleeves run long</h3>
    <p class="rvc4-b">Warm without being itchy and it kept its shape after two hand washes. The sleeves come past my knuckles, which I like, but size down if you have short arms.</p>
    <div class="rvc4-fit" role="img" aria-label="Fit: slightly large">
      <span class="rvc4-fl">Fit</span>
      <span class="rvc4-scale"><span class="rvc4-dot" style="--x:68%"></span></span>
      <span class="rvc4-ends"><span>Runs small</span><span>True</span><span>Runs large</span></span>
    </div>
    <p class="rvc4-used">Bought: Crewneck in Oat · Worn for 5 weeks</p>
  </div>
</article>`,
      css: `
.rvc4{display:grid;grid-template-columns:minmax(140px,180px) 1fr;gap:24px;max-width:760px;padding:22px 0;border-bottom:1px solid var(--line);color:var(--ink)}
.rvc4-rail p{margin:0}
.rvc4-name{font:var(--display-weight) 16px/1.3 var(--font-display);letter-spacing:var(--display-tracking)}
.rvc4-v{display:flex;align-items:center;gap:4px;font-size:13px;color:var(--positive-ink);font-weight:600;margin-top:2px!important}
.rvc4-v .cl-icon{color:inherit;font-size:15px}
.rvc4-dl{margin:12px 0 0;display:grid;gap:6px;font-size:13px}
.rvc4-dl div{display:flex;justify-content:space-between;gap:8px;border-bottom:1px solid var(--line);padding-bottom:4px}
.rvc4-dl dt{display:flex;align-items:center;gap:5px;color:var(--ink-2)}
.rvc4-dl dt .cl-icon{font-size:14px}
.rvc4-dl dd{margin:0;font-weight:600}
.rvc4-top{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--ink-2)}
.rvc4 .cl-stars{--star-size:16px}
.rvc4-t{margin:8px 0 6px;font:var(--display-weight) 17px/1.3 var(--font-display);letter-spacing:-.01em}
.rvc4-b{margin:0;font-size:15px;line-height:1.6}
.rvc4-fit{margin-top:14px;display:grid;grid-template-columns:auto 1fr;gap:4px 12px;align-items:center;max-width:340px;font-size:12px}
.rvc4-fl{font-weight:700}
.rvc4-scale{position:relative;height:6px;border-radius:3px;background:var(--surface-2)}
.rvc4-dot{position:absolute;left:var(--x);top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:var(--em);box-shadow:0 0 0 3px var(--paper)}
.rvc4-ends{grid-column:2;display:flex;justify-content:space-between;color:var(--ink-2)}
.rvc4-used{margin:12px 0 0;font-size:13px;color:var(--ink-2)}
@media (max-width:560px){.rvc4{grid-template-columns:1fr;gap:12px}.rvc4-dl{grid-template-columns:repeat(3,1fr)}.rvc4-dl div{flex-direction:column;border:0}}`
    },
    {
      id: 'review-card-google',
      name: 'Google-style review',
      note: 'For local services and clinics embedding Google reviews: avatar, "Local Guide", relative date, owner response. Pull the real reviews via the Places API or an official widget.',
      tags: ['local services', 'health', 'Google'],
      html: `
<article class="rvc5 cl-spot" aria-label="Google review by Aisha Rahman">
  <header class="rvc5-h">
    <span class="cl-avatar" style="--size:40px">{{photo:f-woman-4|Aisha Rahman}}</span>
    <div><p class="rvc5-n">Aisha Rahman</p><p class="rvc5-s">Local Guide · 41 reviews · 12 photos</p></div>
    <span class="rvc5-g" role="img" aria-label="Posted on Google">{{icon:google-logo:bold}}</span>
  </header>
  <p class="rvc5-r"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5 stars"></span><time datetime="2026-10-28">2 weeks ago</time><span class="rvc5-new">NEW</span></p>
  <p class="rvc5-b">Came in with a frozen shoulder I had for four months. Tom explained exactly what was wrong on the first visit, gave me three exercises and by session five I could put my coat on without help.</p>
  <p class="rvc5-tags"><span>Service: Physiotherapy</span><span>Price: £50–60</span></p>
  <div class="rvc5-own"><p class="rvc5-ol">{{icon:storefront}}Response from the owner <time datetime="2026-10-29">2 weeks ago</time></p><p>Thank you Aisha, keep up the band work at home. See you at the 6-week check.</p></div>
</article>`,
      css: `
.rvc5{max-width:520px;padding:18px 20px;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m);color:var(--ink);font-size:14px}
.rvc5-h{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center}
.rvc5-h p{margin:0}
.rvc5-n{font:var(--display-weight) 16px/1.25 var(--font-display);letter-spacing:var(--display-tracking)}
.rvc5-s{font-size:12px;color:var(--ink-2)}
.rvc5-g{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;border:1px solid var(--line);background:var(--paper)}
.rvc5-g .cl-icon{font-size:16px;color:var(--ink)}
.rvc5-r{display:flex;align-items:center;gap:10px;margin:12px 0 0;font-size:12px;color:var(--ink-2)}
.rvc5 .cl-stars{--star-size:15px}
.rvc5-new{padding:1px 6px;border-radius:var(--radius-s);background:var(--accent-soft);color:var(--ink);font:600 10px/1.6 var(--font-mono);letter-spacing:.06em}
.rvc5-b{margin:8px 0 0;line-height:1.55}
.rvc5-tags{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}
.rvc5-tags span{padding:2px 8px;border-radius:var(--radius-pill);background:var(--surface-2);font-size:12px;color:var(--ink-2)}
.rvc5-own{margin-top:14px;padding:10px 12px;border-radius:var(--radius-s);background:var(--surface-2);font-size:13px;color:var(--ink-2)}
.rvc5-own p{margin:0}
.rvc5-ol{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-weight:600;color:var(--ink);margin-bottom:2px!important}
.rvc5-ol .cl-icon{font-size:15px}
.rvc5-ol time{font-weight:400;color:var(--ink-2)}`
    },
    {
      id: 'review-card-editorial',
      name: 'Editorial pull-quote review',
      note: 'For a premium brand or a book: one review set like a magazine pull quote, but still with stars, name, date and verification so it stays a review.',
      tags: ['editorial', 'premium', 'book'],
      html: `
<figure class="rvc6">
  <span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5 stars"></span>
  <blockquote class="rvc6-q">{{icon:quotes:fill}}<p>I read it on a Sunday and rewrote our onboarding emails on Monday. <span class="cl-mark">Trial-to-paid went from 9% to 14%</span> in a month.</p></blockquote>
  <figcaption class="rvc6-c">
    <span class="cl-avatar">{{photo:f-woman-6|Lena Hoffmann}}</span>
    <span class="rvc6-n">Lena Hoffmann</span>
    <span>Head of Growth, Berlin</span>
    <span class="rvc6-v"><time datetime="2026-09-14">September 2026</time> · {{icon:seal-check}}Verified reader</span>
  </figcaption>
</figure>`,
      css: `
.rvc6{max-width:640px;margin:0;padding:20px 0 0;border-top:1px solid var(--hairline);color:var(--ink)}
.rvc6 .cl-stars{--star-size:16px}
.rvc6-q{margin:14px 0 0}
.rvc6-q > .cl-icon{display:block;margin-bottom:10px;font-size:28px;color:var(--em)}
.rvc6-q p{margin:0;font:var(--display-weight) clamp(22px,3.2vw,30px)/1.25 var(--font-display);letter-spacing:-.015em;text-wrap:balance}
.rvc6-c{display:flex;flex-wrap:wrap;align-items:center;gap:4px 16px;margin-top:18px;font-size:13px;color:var(--ink-2)}
.rvc6-c .cl-avatar{--size:40px}
.rvc6-v{display:inline-flex;align-items:center;gap:4px}
.rvc6-v .cl-icon{font-size:15px}
.rvc6-n{font-weight:700;color:var(--ink)}`
    },
    {
      id: 'review-card-dense-row',
      name: 'Dense list row',
      note: 'For B2B tools or marketplaces with hundreds of reviews: a three-column row (reviewer, review, helpful) that scans like a table.',
      tags: ['SaaS', 'marketplace', 'dense'],
      html: `
<ul class="rvc7" aria-label="Reviews">
  <li class="rvc7-row">
    <div class="rvc7-who"><strong>Tomás R.</strong><span>Ops lead · 51–200 staff</span><span class="rvc7-v">{{icon:seal-check}}Verified user</span></div>
    <div class="rvc7-txt"><p class="rvc7-h"><span class="cl-stars" style="--rating:4" role="img" aria-label="4 out of 5"></span><strong>Rota planning dropped from a day to an hour</strong></p><p>Shift swaps by the staff themselves saved us the most. Reporting exports are clunky.</p></div>
    <div class="rvc7-side"><time datetime="2026-11-03">3 Nov 2026</time><button type="button">{{icon:thumbs-up}}Helpful (14)</button></div>
  </li>
  <li class="rvc7-row">
    <div class="rvc7-who"><strong>Grace N.</strong><span>Clinic manager · 11–50 staff</span><span class="rvc7-v">{{icon:seal-check}}Verified user</span></div>
    <div class="rvc7-txt"><p class="rvc7-h"><span class="cl-stars" style="--rating:3" role="img" aria-label="3 out of 5"></span><strong>Good app, slow support on weekends</strong></p><p>Works well day to day. A Saturday sync issue took until Monday to fix.</p></div>
    <div class="rvc7-side"><time datetime="2026-10-27">27 Oct 2026</time><button type="button">{{icon:thumbs-up}}Helpful (9)</button></div>
  </li>
  <li class="rvc7-row">
    <div class="rvc7-who"><strong>Wei Chen</strong><span>Owner · 1–10 staff</span><span class="rvc7-v">{{icon:seal-check}}Verified user</span></div>
    <div class="rvc7-txt"><p class="rvc7-h"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span><strong>Set up in an afternoon</strong></p><p>Imported 8 staff from a spreadsheet and published the first rota the same day.</p></div>
    <div class="rvc7-side"><time datetime="2026-10-22">22 Oct 2026</time><button type="button">{{icon:thumbs-up}}Helpful (4)</button></div>
  </li>
</ul>`,
      css: `
.rvc7{list-style:none;margin:0;padding:0;max-width:900px;color:var(--ink);font-size:14px}
.rvc7-row{display:grid;grid-template-columns:180px 1fr auto;gap:8px 24px;padding:14px 0;border-bottom:1px solid var(--line)}
.rvc7-who{display:grid;gap:2px;font-size:13px;color:var(--ink-2)}
.rvc7-who strong{color:var(--ink);font-size:14px}
.rvc7-v{display:inline-flex;align-items:center;gap:3px;color:var(--positive-ink);font-weight:600;font-size:12px}
.rvc7-v .cl-icon{color:inherit;font-size:13px}
.rvc7-txt p{margin:0;line-height:1.5;color:var(--ink-2)}
.rvc7-h{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;color:var(--ink)!important;margin-bottom:2px!important}
.rvc7 .cl-stars{--star-size:13px}
.rvc7-side{display:grid;justify-items:end;align-content:start;gap:6px;font-size:12px;color:var(--ink-2);white-space:nowrap}
.rvc7-side button{display:inline-flex;align-items:center;gap:5px;min-height:36px;padding:0 12px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);font:500 12px/1 var(--font-text);cursor:pointer}
.rvc7-side button:hover{border-color:var(--hairline)}
.rvc7-side button .cl-icon{font-size:14px}
.rvc7-side button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:640px){.rvc7-row{grid-template-columns:1fr}.rvc7-side{justify-items:start;grid-auto-flow:column;justify-content:space-between;align-items:center}.rvc7-side button{min-height:44px}}`
    },
    {
      id: 'review-card-photo',
      name: 'With customer photos',
      note: 'Home and furniture: the reviewer\'s own photos as thumbnails under the text. UGC looks more "real" than studio shots (Baymard).',
      tags: ['home', 'e-commerce', 'UGC'],
      html: `
<article class="rvc8" aria-label="Review by Joe Fitzgerald">
  <div class="rvc8-l">
    <div class="rvc8-top"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5 stars"></span><span class="rvc8-v">{{icon:seal-check}}Verified purchase</span></div>
    <h3 class="rvc8-t">Assembled solo in 40 minutes, solid oak feel</h3>
    <p class="rvc8-b">The instructions are clear and every bolt was labelled. It is a shade darker than the website photos, closer to walnut in our north-facing room, as you can see below.</p>
    <p class="rvc8-m">Joe Fitzgerald · Dublin · <time datetime="2026-11-06">6 Nov 2026</time> · Ash Dining Table, 180 cm</p>
  </div>
  <ul class="rvc8-ph" aria-label="Photos from Joe">
    <li><button type="button" aria-label="Open photo 1 of 3"><span class="cl-photo" data-label="Photo 1">{{photo:s-living|Joe's ash dining table in his north-facing living room}}</span></button></li>
    <li><button type="button" aria-label="Open photo 2 of 3"><span class="cl-photo">{{photo:s-kitchen-after|The table seen from the kitchen side}}</span></button></li>
    <li><button type="button" aria-label="Open photo 3 of 3"><span class="cl-photo">{{photo:s-desk|Close-up of the oak grain under window light}}</span></button></li>
  </ul>
</article>`,
      css: `
.rvc8{max-width:680px;padding:22px 0;border-bottom:1px solid var(--line);color:var(--ink)}
.rvc8-top{display:flex;align-items:center;gap:12px;font-size:13px}
.rvc8 .cl-stars{--star-size:16px}
.rvc8-v{display:inline-flex;align-items:center;gap:4px;color:var(--positive-ink);font-weight:600}
.rvc8-v .cl-icon{color:inherit;font-size:15px}
.rvc8-t{margin:8px 0 6px;font:var(--display-weight) 17px/1.3 var(--font-display);letter-spacing:var(--display-tracking)}
.rvc8-b{margin:0;font-size:15px;line-height:1.6}
.rvc8-m{margin:8px 0 0;font-size:13px;color:var(--ink-2)}
.rvc8-ph{list-style:none;display:flex;gap:8px;margin:14px 0 0;padding:0}
.rvc8-ph button{display:block;padding:0;border:0;background:none;cursor:zoom-in;border-radius:var(--radius-s)}
.rvc8-ph button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.rvc8-ph .cl-photo{display:block;width:88px;aspect-ratio:1;border-radius:var(--radius-s)}
.rvc8-ph button:hover .cl-photo > img{transform:scale(1.05)}
.rvc8-ph .cl-photo > img{transition:transform .4s var(--ease-out)}
.rvc8-ph .cl-photo[data-label]::after{font-size:9px}`
    },
    {
      id: 'review-card-mobile',
      name: 'Mobile stacked with Read more',
      note: 'For phones: name and date on one line, stars + title, body clamped at 4 lines with a 44 px "Read more" that expands in place.',
      tags: ['mobile', 'e-commerce'],
      html: `
<article class="rvc9" aria-label="Review by Sofia Marino">
  <p class="rvc9-m"><span class="rvc9-n">Sofia Marino</span><time datetime="2026-11-09">5 days ago</time></p>
  <p class="rvc9-v">{{icon:seal-check}}Verified purchase · Size M</p>
  <div class="rvc9-r"><span class="cl-stars" style="--rating:4" role="img" aria-label="4 out of 5 stars"></span><h3>Rain-proof on a 90-minute ride</h3></div>
  <p class="rvc9-b" id="rvc9-body">Commuted through two proper downpours this week and stayed dry underneath. The hood fits over my helmet and the reflective strips are bright in headlights. The only thing I would change is the chest pocket: my phone fits but it is tight with a case on. The jacket packs into its own pocket and goes in a pannier without taking much room, which I did not expect at this price.</p>
  <button type="button" class="rvc9-more" aria-expanded="false" aria-controls="rvc9-body"><span class="rvc9-ml">Read more</span>{{icon:caret-down:regular}}</button>
</article>`,
      css: `
.rvc9{max-width:390px;padding:18px 16px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:var(--surface);color:var(--ink)}
.rvc9-m{display:flex;justify-content:space-between;margin:0;font-size:13px;color:var(--ink-2)}
.rvc9-n{font-weight:700;color:var(--ink)}
.rvc9-v{display:flex;align-items:center;gap:4px;margin:2px 0 0;font-size:12px;color:var(--positive-ink);font-weight:600}
.rvc9-v .cl-icon{color:inherit;font-size:14px}
.rvc9-r{margin-top:10px}
.rvc9 .cl-stars{--star-size:15px}
.rvc9-r h3{margin:4px 0 0;font:var(--display-weight) 17px/1.3 var(--font-display);letter-spacing:var(--display-tracking)}
.rvc9-b{margin:6px 0 0;font-size:15px;line-height:1.55;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.rvc9-b.rvc9-open{display:block}
.rvc9-more{display:inline-flex;align-items:center;gap:4px;min-height:44px;padding:0;border:0;background:none;color:var(--ink);font:600 14px/1 var(--font-text);cursor:pointer}
.rvc9-ml{text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:3px}
.rvc9-more .cl-icon{font-size:15px;transition:transform .3s var(--ease-out)}
.rvc9-more[aria-expanded="true"] .cl-icon{transform:rotate(180deg)}
.rvc9-more:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`,
      js: `
const r=document.querySelector('.rvc9');const b=r.querySelector('.rvc9-b');const btn=r.querySelector('.rvc9-more');
btn.addEventListener('click',()=>{const open=b.classList.toggle('rvc9-open');btn.setAttribute('aria-expanded',open);btn.querySelector('.rvc9-ml').textContent=open?'Show less':'Read more';});`
    },
    {
      id: 'review-card-reverse',
      name: 'Highlighted critical review ("reverse testimonial")',
      note: 'For high-scrutiny offers: a labelled sceptic\'s review ("I almost did not buy because…") with the objection, the result and the business reply. Two-sided and refutational (AU-019).',
      tags: ['course', 'high ticket', 'services'],
      html: `
<article class="rvc10 cl-feature" aria-label="Most helpful critical review">
  <p class="rvc10-k">{{icon:chat-circle-text}}Most helpful critical review</p>
  <div class="rvc10-g">
    <div>
      <div class="rvc10-top"><span class="cl-stars" style="--rating:3" role="img" aria-label="3 out of 5 stars"></span><span class="rvc10-meta">Ben Adeyemi · <time datetime="2026-10-12">Oct 2026</time> · Verified student</span></div>
      <h3 class="rvc10-t">Worth it, but it is not "10 minutes a day"</h3>
      <p class="rvc10-b">I nearly asked for a refund in week two: the bookkeeping module took me 3 hours a week, not the 10 minutes on the sales page. I stuck with it and filed my first self-assessment without an accountant, which saved me £450. Be honest about the time.</p>
    </div>
    <div class="rvc10-reply">
      <p class="rvc10-rl">{{icon:arrow-bend-down-right}}Reply from Clara, course lead</p>
      <p>Ben is right. We changed the page to "about 3 hours a week for the first month" on 20 Oct, and added a time estimate to every lesson.</p>
    </div>
  </div>
  <a class="rvc10-all" href="#reviews">See all 46 reviews of 3 stars or lower{{icon:arrow-right:regular}}</a>
</article>`,
      css: `
.rvc10{max-width:820px;padding:24px;border-radius:var(--radius-l);background:var(--warn-soft);color:var(--ink)}
.rvc10-k{display:flex;align-items:center;gap:6px;margin:0 0 12px;font:600 11px/1 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2)}
.rvc10-g{display:grid;grid-template-columns:1.6fr 1fr;gap:24px;align-items:start}
.rvc10-top{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px}
.rvc10-k .cl-icon{font-size:16px;color:var(--warn-ink)}
.rvc10 .cl-stars{--star-size:16px;--star-off:var(--surface)}
.rvc10-meta{font-size:13px;color:var(--ink-2)}
.rvc10-t{margin:8px 0 6px;font:var(--display-weight) clamp(18px,2.4vw,22px)/1.25 var(--font-display);letter-spacing:-.01em}
.rvc10-b{margin:0;font-size:15px;line-height:1.6}
.rvc10-reply{padding:4px 0 4px 16px;border-left:1px solid var(--hairline);font-size:14px;line-height:1.55;color:var(--ink-2)}
.rvc10-reply p{margin:0}
.rvc10-rl{display:flex;align-items:center;gap:6px;font-weight:700;color:var(--ink);margin-bottom:4px!important}
.rvc10-rl .cl-icon{font-size:16px}
.rvc10-all{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:12px;color:var(--ink);font-weight:600;font-size:14px;text-underline-offset:3px}
.rvc10-all .cl-icon{color:inherit;transition:transform .3s var(--ease-out)}
.rvc10-all:hover .cl-icon{transform:translateX(3px)}
.rvc10-all:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
@media (max-width:620px){.rvc10{padding:18px}.rvc10-g{grid-template-columns:1fr;gap:16px}}`
    }
  ]
});
