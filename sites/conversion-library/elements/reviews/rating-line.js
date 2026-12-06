CL.element({
  id: 'rating-line',
  family: 'reviews',
  name: 'Rating line',
  summary: 'Stars, the average to one decimal and the number of ratings, sitting right next to the title or the CTA.',
  what: 'A single compact line that tells the visitor how many people bought and how they rated it, before they have to scroll. It is the cheapest piece of social proof on a page and the one buyers now expect by default: since 2022 only about 5% of large e-commerce sites still hide the rating count.',
  use: [
    'Any product, offer or service that has **real ratings** (own reviews, Google, Trustpilot, G2, Amazon).',
    'In the first viewport, next to the H1, the price or the primary CTA.',
    'On product cards in listings, in a reduced size.'
  ],
  avoid: [
    'You have fewer than 5 ratings: show one strong testimonial or a logo instead.',
    'The average is below 4.0: lead with a specific result or a guarantee, keep the rating lower on the page.',
    'The rating is not about this offer (a company-wide score on a brand-new product): label it.'
  ],
  placement: 'Within **16–32 px** of the headline or the primary CTA, inside the first viewport on both desktop and mobile. Amazon puts it **above the product photo on mobile** (Y 378 at 390 px wide).',
  rules: [
    'Always show **stars + average with one decimal + number of ratings**: "4.6 (1,284)". An average without the count is not trusted.',
    'Draw partial stars with a mask: 4.6 is four full stars and 60% of the fifth. Never round up to 5.',
    'Stars **16–20 px** on desktop, **14–16 px** on mobile; the average bold at text size; the count regular weight in a secondary colour with ≥ 4.5:1 contrast.',
    'The whole line is a link to the reviews section (`#reviews`), with a **≥ 44 px** tap area on mobile.',
    'If the score comes from a platform, show the platform name or logo (Google, Trustpilot, G2) next to it.',
    'A score between **4.0 and 4.7** with visible negatives is more credible than a perfect 5.0. Do not filter low reviews out.',
    'Keep it on product cards too, even reduced to stars + count.'
  ],
  mistakes: [
    'Stars without a count.',
    'Average rounded to 5.0, or a suspicious perfect score.',
    'Rating shown only at the bottom of the page.',
    'A line that looks clickable but does not scroll anywhere.'
  ],
  principles: [
    { id: 'SP-015', name: 'The first 5 reviews: +270% purchase likelihood', grade: 'B', note: 'Spiegel Research Center: going from 0 to 5 reviews multiplies purchase likelihood.' },
    { id: 'SP-016', name: 'Optimal rating below 5: "too good to be true"', grade: 'B', note: 'Purchase likelihood peaks between 4.0 and 4.7, then drops toward 5.0.' },
    { id: 'SP-017', name: 'Review volume vs valence (meta-analysis)', grade: 'A', note: 'Both how many and how good matter; volume alone moves sales.' },
    { id: 'SP-014', name: 'Rating and revenue: +1 Yelp star = +5–9% revenue', grade: 'B' },
    { id: 'SP-001', name: 'Social proof, general principle (Cialdini)', grade: 'B' }
  ],
  evidence: 'Spiegel: purchase likelihood rises **270%** from 0 to 5 reviews and peaks at **4.0–4.7**. PowerReviews 2023 (8,153 US shoppers): **45%** will not buy without reviews. Baymard: without a count, "a substantial share" of users distrust the average.',
  designRules: ['SP-001', 'SP-002', 'ATF-008'],
  sources: [
    { label: 'Spiegel Research Center, How Online Reviews Influence Sales', url: 'https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/' },
    { label: 'Baymard, User perception of product ratings', url: 'https://baymard.com/research-articles/user-perception-of-product-ratings' }
  ],
  checklist: [
    '**Rating shows stars, one-decimal average and count, within 32 px of the H1 or CTA, above the fold.**',
    'The line links to the reviews section with a 44 px tap area.',
    'Platform named when the score is third-party.'
  ],
  variants: [
    {
      id: 'rating-line-classic',
      name: 'Classic inline',
      note: 'The Amazon pattern: stars, bold average, count in parentheses, all one link.',
      tags: ['e-commerce', 'PDP'],
      html: `
<a class="rl1" href="#reviews">
  <span class="cl-stars" style="--rating:4.6" role="img" aria-label="Rated 4.6 out of 5"></span>
  <strong>4.6</strong>
  <span class="rl1-count">(1,284 ratings)</span>
</a>`,
      css: `
.rl1{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:var(--ink);text-decoration:none;font-size:15px}
.rl1 .cl-stars{--star-size:18px}
.rl1-count{color:var(--ink-2);text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:3px}
.rl1:hover .rl1-count{text-decoration-color:currentColor}`
    },
    {
      id: 'rating-line-eyebrow',
      name: 'Eyebrow above the headline',
      note: 'For services and landing pages: the rating becomes the first thing read, right above the H1.',
      tags: ['services', 'landing', 'above the fold'],
      html: `
<div class="rl2">
  <a class="rl2-line" href="#reviews">
    {{icon:google-logo:bold}}
    <span class="cl-stars" style="--rating:4.8" role="img" aria-label="Rated 4.8 out of 5"></span>
    <span><strong>4.8 on Google</strong> · 312 reviews</span>
  </a>
  <h2 class="rl2-h cl-display">Physiotherapy that gets you back to running <span class="cl-mark">in six weeks</span></h2>
</div>`,
      css: `
.rl2{max-width:620px}
.rl2-line{display:inline-flex;align-items:center;gap:10px;min-height:44px;font-size:14px;color:var(--ink-2);text-decoration:none}
.rl2-line strong{color:var(--ink)}
.rl2-line .cl-icon{color:var(--ink);font-size:17px}
.rl2-line .cl-stars{--star-size:16px}
.rl2-h{margin:6px 0 0;font-size:clamp(30px,4.2vw,46px);color:var(--ink)}`
    },
    {
      id: 'rating-line-near-cta',
      name: 'Glued to the CTA',
      note: 'Proof as the last thing seen before the click: rating line 12 px under the button.',
      tags: ['landing', 'CTA'],
      html: `
<div class="rl3">
  <a class="cl-btn" href="#">Book my first session {{icon:arrow-right:regular}}</a>
  <a class="rl3-proof" href="#reviews">
    {{icon:users-three}}
    <span class="cl-stars" style="--rating:4.7" role="img" aria-label="Rated 4.7 out of 5"></span>
    <span><strong>4.7</strong> from 860 patients</span>
  </a>
</div>`,
      css: `
.rl3{display:inline-flex;flex-direction:column;align-items:flex-start;gap:12px}
.rl3-proof{display:inline-flex;align-items:center;gap:8px;min-height:32px;font-size:14px;color:var(--ink-2);text-decoration:none}
.rl3-proof strong{color:var(--ink)}
.rl3-proof .cl-icon{font-size:18px}
.rl3 .cl-stars{--star-size:15px}`
    },
    {
      id: 'rating-line-platform',
      name: 'Platform-branded',
      note: 'Third-party score with the platform mark. Use the real platform badge in production.',
      tags: ['SaaS', 'info product', 'third-party'],
      html: `
<a class="rl4" href="#reviews">
  <span class="rl4-mark">{{icon:star:fill}}</span>
  <span class="rl4-txt"><strong>Excellent</strong> 4.7 out of 5 on <span class="rl4-tp">Trustpilot</span></span>
  <span class="rl4-n">2,019 reviews</span>
</a>`,
      css: `
.rl4{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px 10px;min-height:44px;font-size:14px;color:var(--ink);text-decoration:none}
.rl4-mark{display:grid;place-items:center;width:24px;height:24px;background:var(--trustpilot)}
.rl4-mark .cl-icon{color:#fff;font-size:15px}
.rl4-tp{font-weight:700}
.rl4-n{color:var(--ink-2);padding-left:10px;border-left:1px solid var(--line)}`
    },
    {
      id: 'rating-line-multi',
      name: 'Multi-platform row',
      note: 'Several sources side by side: each score stays checkable, the sum feels large.',
      tags: ['SaaS', 'services'],
      html: `
<ul class="rl5" aria-label="Ratings">
  <li><span class="rl5-src">{{icon:google-logo:bold}}Google</span><span class="cl-stars" style="--rating:4.8" role="img" aria-label="4.8 out of 5"></span><strong>4.8</strong><span class="rl5-n">312 reviews</span></li>
  <li><span class="rl5-src">{{icon:star:fill}}Trustpilot</span><span class="cl-stars" style="--rating:4.6" role="img" aria-label="4.6 out of 5"></span><strong>4.6</strong><span class="rl5-n">1,140 reviews</span></li>
  <li><span class="rl5-src">{{icon:seal-check}}G2</span><span class="cl-stars" style="--rating:4.5" role="img" aria-label="4.5 out of 5"></span><strong>4.5</strong><span class="rl5-n">96 reviews</span></li>
</ul>`,
      css: `
.rl5{display:flex;flex-wrap:wrap;gap:12px 0;list-style:none;margin:0;padding:0}
.rl5 li{display:grid;grid-template-columns:auto auto;align-items:center;justify-content:start;gap:4px 8px;padding:4px 24px 4px 0;margin-right:24px;border-right:1px solid var(--line);font-size:14px}
.rl5 li:last-child{border-right:0}
.rl5-src{grid-column:1/-1;display:flex;align-items:center;gap:6px;font:600 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.rl5-src .cl-icon{font-size:14px;color:var(--ink)}
.rl5 .cl-stars{--star-size:15px}
.rl5-n{grid-column:1/-1;color:var(--ink-2);font-size:13px}`
    },
    {
      id: 'rating-line-card',
      name: 'On a product card',
      note: 'Reduced but never removed in listings: stars + count only.',
      tags: ['e-commerce', 'listing'],
      html: `
<div class="rl6">
  <article class="rl6-card"><div class="cl-product">{{photo:p-sneaker|Trail Runner 2 shoe, side view}}</div><h3>Trail Runner 2</h3><a href="#reviews" class="rl6-r"><span class="cl-stars" style="--rating:4.4" role="img" aria-label="4.4 out of 5"></span><span>(2,031)</span></a><p>€129</p></article>
  <article class="rl6-card"><div class="cl-product">{{photo:p-headphones|Road Glide ANC headphones}}</div><h3>Road Glide ANC</h3><a href="#reviews" class="rl6-r"><span class="cl-stars" style="--rating:4.7" role="img" aria-label="4.7 out of 5"></span><span>(684)</span></a><p>€149</p></article>
  <article class="rl6-card"><div class="cl-product">{{photo:p-watch|Daily Pace watch}}</div><h3>Daily Pace watch</h3><a href="#reviews" class="rl6-r"><span class="cl-stars" style="--rating:4.2" role="img" aria-label="4.2 out of 5"></span><span>(97)</span></a><p>€99</p></article>
</div>`,
      css: `
.rl6{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:20px;max-width:640px}
.rl6-card h3{margin:12px 0 2px;font:600 15px/1.3 var(--font-text);color:var(--ink)}
.rl6-card p{margin:2px 0 0;font-weight:700}
.rl6-r{display:inline-flex;align-items:center;gap:6px;min-height:28px;font-size:13px;color:var(--ink-2);text-decoration:none}
.rl6 .cl-stars{--star-size:13px}`
    },
    {
      id: 'rating-line-big-number',
      name: 'Big score block',
      note: 'For a hero side panel: the number becomes the visual anchor.',
      tags: ['landing', 'services'],
      html: `
<a class="rl7" href="#reviews">
  <span class="rl7-n cl-tnum">4.9</span>
  <span class="rl7-side">
    <span class="cl-stars" style="--rating:4.9" role="img" aria-label="4.9 out of 5"></span>
    <span class="rl7-v">{{icon:seal-check}}Average of <strong>1,906</strong> verified reviews</span>
  </span>
</a>`,
      css: `
.rl7{display:inline-flex;align-items:center;gap:18px;padding:18px 24px 18px 20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-1);color:var(--ink);text-decoration:none}
.rl7-n{font:var(--display-weight) 56px/0.9 var(--font-display);letter-spacing:-.04em}
.rl7-side{display:grid;gap:6px;font-size:14px;color:var(--ink-2)}
.rl7-side strong{color:var(--ink)}
.rl7-v{display:flex;align-items:center;gap:6px}
.rl7-v .cl-icon{font-size:17px}
.rl7 .cl-stars{--star-size:20px}`
    },
    {
      id: 'rating-line-pill',
      name: 'Pill chip',
      note: 'Fits over a hero image or inside a dense header. Keep contrast on photos.',
      tags: ['DTC', 'hero'],
      html: `
<a class="rl8" href="#reviews">
  <span class="rl8-av" aria-hidden="true"><span class="cl-avatar">{{photo:f-woman-1}}</span><span class="cl-avatar">{{photo:f-man-3}}</span><span class="cl-avatar">{{photo:f-woman-5}}</span></span>
  <span class="cl-stars" style="--rating:4.8" role="img" aria-label="4.8 out of 5"></span>
  <span><strong>4.8</strong> · 40,000+ happy customers</span>
</a>`,
      css: `
.rl8{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 18px 0 8px;border-radius:var(--radius-pill);background:var(--surface);box-shadow:var(--shadow-1);font-size:14px;color:var(--ink-2);text-decoration:none}
.rl8 strong{color:var(--ink)}
.rl8-av{display:flex}
.rl8-av .cl-avatar{--size:28px;margin-left:-8px}
.rl8-av .cl-avatar:first-child{margin-left:0}
.rl8 .cl-stars{--star-size:15px}`
    },
    {
      id: 'rating-line-headline-quote',
      name: 'Rating + one-line quote',
      note: 'Adds a specific result to the number. The quote must be real and attributed.',
      tags: ['services', 'info product'],
      html: `
<a class="rl9" href="#reviews">
  <span class="rl9-top"><span class="cl-stars" style="--rating:4.7" role="img" aria-label="4.7 out of 5"></span><strong>4.7</strong><span>· 418 reviews</span></span>
  <q>{{icon:quotes:fill}}Booked 9 new clients in the first month.</q>
  <span class="rl9-by"><span class="cl-avatar">{{photo:f-woman-3}}</span>Giulia R., studio owner</span>
</a>`,
      css: `
.rl9{display:grid;gap:6px;max-width:380px;color:var(--ink);text-decoration:none;font-size:14px}
.rl9-top{display:flex;align-items:center;gap:8px;color:var(--ink-2)}
.rl9-top strong{color:var(--ink)}
.rl9 .cl-stars{--star-size:16px}
.rl9 q{display:block;font:var(--display-weight) 20px/1.3 var(--font-display);letter-spacing:-.01em;quotes:none}
.rl9 q .cl-icon{display:block;margin-bottom:6px;font-size:22px;color:var(--em)}
.rl9-by{display:flex;align-items:center;gap:10px;color:var(--ink-2);font-size:13px}
.rl9-by .cl-avatar{--size:32px}`
    },
    {
      id: 'rating-line-distribution-mini',
      name: 'With mini distribution',
      note: 'Shows that low ratings exist. Builds trust at 4.0–4.7, where credibility peaks.',
      tags: ['e-commerce', 'high scrutiny'],
      html: `
<a class="rl10" href="#reviews">
  <span class="rl10-head"><span class="cl-stars" style="--rating:4.4" role="img" aria-label="4.4 out of 5"></span><strong>4.4</strong> <span>(732)</span></span>
  <span class="rl10-bars" aria-hidden="true">
    <span style="--w:68%"></span><span style="--w:18%"></span><span style="--w:7%"></span><span style="--w:3%"></span><span style="--w:4%"></span>
  </span>
  <span class="cl-sr">68% five stars, 18% four, 7% three, 3% two, 4% one</span>
</a>`,
      css: `
.rl10{display:inline-grid;gap:8px;min-width:220px;color:var(--ink);text-decoration:none;font-size:14px}
.rl10-head{display:flex;align-items:center;gap:8px}
.rl10-head span:last-child{color:var(--ink-2)}
.rl10 .cl-stars{--star-size:16px}
.rl10-bars{display:grid;gap:3px}
.rl10-bars span{display:block;height:5px;border-radius:3px;background:linear-gradient(90deg,var(--star) var(--w),var(--surface-2) 0)}`
    }
  ]
});
