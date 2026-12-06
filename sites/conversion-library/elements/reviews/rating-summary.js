CL.element({
  id: 'rating-summary',
  family: 'reviews',
  name: 'Rating summary',
  summary: 'The header of the reviews section: a big average, the 5→1 star distribution as clickable filters, the total count, sort options and the "Write a review" action.',
  what: 'Before reading any review, visitors read the distribution: Baymard found it is the most used part of the whole reviews section, more than the review text. Clicking a bar lets them jump straight to the 1- and 2-star reviews, which 53% go looking for, and the visible spread is what makes a 4.4 credible.',
  use: [
    'At the top of any reviews section with roughly **10 or more** ratings.',
    'On product, course, hotel or service pages where buyers compare options.',
    'As the anchor the rating line under the H1 scrolls to (`#reviews`).'
  ],
  avoid: [
    'Fewer than about 10 ratings: hide the bars, show the count and the reviews themselves.',
    'Inside a closed accordion or toggle: Home Depot hid the filters and only 11% used them.',
    'Mixing ratings from different products or platforms in one distribution without saying so.'
  ],
  placement: 'First block of the reviews section, open by default. Desktop: two columns, the average at **40–56 px** on the left, five rows of **28–32 px** with bars **160–240 px** on the right. Mobile: one column, rows **≥ 44 px** tall.',
  rules: [
    'Bars run **5 → 1 stars**, top to bottom, with the percentage or the count on each row and the total above.',
    'Every bar is a **clickable filter with radio logic** (one rating at a time), not a decorative chart and not checkboxes.',
    'Hover highlights the whole row with a pointer cursor; the active row turns accent and a chip "Showing 2-star reviews ×" appears above the list.',
    'Sort options: **"Most helpful" by default**, then "Most recent", "Lowest rating", "Highest rating". Keep "Lowest rating" visible.',
    'Average to **one decimal**, never rounded up; show "out of 5" or "based on 1,284 ratings".',
    'Hide the distribution below about **10 ratings**; users prefer 4.5 from 12 ratings to 5.0 from 2.',
    'Never filter reviews out by star rating before they reach the page.',
    'The "Write a review" action is a secondary button, never louder than the page\'s primary CTA.'
  ],
  mistakes: [
    'Bars that look clickable but do nothing (only 61% of sites make them clickable, per Baymard).',
    'Multi-select checkbox filters for stars.',
    'Distribution collapsed in an accordion or shown only on a separate page.',
    'Only 5-star reviews in the first screen with no distribution: users conclude they are fake.'
  ],
  principles: [
    { id: 'SP-017', name: 'Review volume vs valence (meta-analysis)', grade: 'A', note: 'Both the count and the score move sales; show both.' },
    { id: 'SP-016', name: 'Optimal rating below 5: "too good to be true"', grade: 'B', note: 'Purchase likelihood peaks at 4.0–4.7.' },
    { id: 'SP-020', name: 'Negative reviews increase credibility', grade: 'C', note: 'Offer a star filter so people who look for negatives find them.' },
    { id: 'SP-013', name: 'Reviews and sales: the asymmetric impact of 1-star reviews (Chevalier & Mayzlin 2006)', grade: 'B' },
    { id: 'SP-024', name: 'Sentiment consistency and handling dissent', grade: 'C', note: 'Group by theme: "12 customers mention speed".' }
  ],
  evidence: 'Baymard: **95%** of users use reviews and the distribution is "the most used feature of the reviews section"; **90%** of those wanting a given rating tried to click the bars, but only **61%** of sites make them clickable; Home Depot\'s hidden filters were used by **11%**. **43%** of the top 60 e-commerce sites show no distribution.',
  designRules: ['SP-003', 'SP-002'],
  sources: [
    { label: 'Baymard, Ratings distribution summary', url: 'https://baymard.com/research-articles/user-ratings-distribution-summary' },
    { label: 'Baymard, Respond to negative user reviews', url: 'https://baymard.com/research-articles/respond-to-negative-user-reviews' },
    { label: 'Spiegel Research Center, How Online Reviews Influence Sales', url: 'https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/' }
  ],
  checklist: [
    '**Distribution 5→1 visible by default, each bar a single-select filter, with the total count.**',
    'Sort includes "Lowest rating"; default is "Most helpful".',
    'Rows ≥ 44 px on mobile; active filter shown as a removable chip.'
  ],
  variants: [
    {
      id: 'rating-summary-classic',
      name: 'Two-column with bar filters',
      note: 'The Baymard reference layout (Microsoft Store pattern): big average left, clickable bars right, active chip and sort above the list. Click a bar to try it.',
      tags: ['e-commerce', 'PDP'],
      html: `
<section class="rs1 cl-spot" aria-labelledby="rs1-h">
  <h2 id="rs1-h" class="rs1-h">Customer reviews</h2>
  <div class="rs1-g">
    <div class="rs1-avg">
      <p class="rs1-n cl-tnum">4.4</p>
      <span class="cl-stars" style="--rating:4.4" role="img" aria-label="4.4 out of 5"></span>
      <p class="rs1-c">Based on 1,284 ratings</p>
      <a class="rs1-w cl-btn is-ghost" href="#write">{{icon:pencil-simple-line}}Write a review</a>
    </div>
    <div class="rs1-bars" role="radiogroup" aria-label="Filter reviews by rating">
      <button type="button" role="radio" aria-checked="false" data-s="5" style="--w:68%"><span class="rs1-s">5{{icon:star:fill}}</span><span class="rs1-b"></span><span class="cl-tnum">68%</span></button>
      <button type="button" role="radio" aria-checked="false" data-s="4" style="--w:17%"><span class="rs1-s">4{{icon:star:fill}}</span><span class="rs1-b"></span><span class="cl-tnum">17%</span></button>
      <button type="button" role="radio" aria-checked="false" data-s="3" style="--w:7%"><span class="rs1-s">3{{icon:star:fill}}</span><span class="rs1-b"></span><span class="cl-tnum">7%</span></button>
      <button type="button" role="radio" aria-checked="false" data-s="2" style="--w:3%"><span class="rs1-s">2{{icon:star:fill}}</span><span class="rs1-b"></span><span class="cl-tnum">3%</span></button>
      <button type="button" role="radio" aria-checked="false" data-s="1" style="--w:5%"><span class="rs1-s">1{{icon:star:fill}}</span><span class="rs1-b"></span><span class="cl-tnum">5%</span></button>
    </div>
  </div>
  <div class="rs1-bar">
    <p class="rs1-status" role="status" aria-live="polite">Showing all 1,284 reviews</p>
    <button type="button" class="rs1-chip" hidden>Clear filter {{icon:x:regular}}</button>
    <label class="rs1-sort">Sort by <select><option>Most helpful</option><option>Most recent</option><option>Lowest rating</option><option>Highest rating</option></select></label>
  </div>
</section>`,
      css: `
.rs1{max-width:760px;color:var(--ink)}
.rs1-h{margin:0 0 16px;font:var(--display-weight) 24px/1.2 var(--font-display);letter-spacing:-.01em}
.rs1-g{display:grid;grid-template-columns:200px 1fr;gap:32px;align-items:start}
.rs1-avg p{margin:0}
.rs1-n{font:var(--display-weight) 52px/1 var(--font-display);letter-spacing:-.03em}
.rs1-avg .cl-stars{--star-size:20px;margin-top:6px}
.rs1-c{font-size:14px;color:var(--ink-2);margin-top:6px!important}
.rs1-w{min-height:44px;margin-top:14px;padding:0 18px;font-size:14px}
.rs1-s{display:inline-flex;align-items:center;gap:3px}
.rs1-s .cl-icon{font-size:13px;color:var(--star)}
.rs1-bars{display:grid;gap:2px}
.rs1-bars button{display:grid;grid-template-columns:36px minmax(120px,240px) 40px;align-items:center;gap:12px;min-height:32px;padding:0 8px;border:0;border-radius:var(--radius-s);background:none;color:var(--ink);font-size:14px;text-align:left;cursor:pointer}
.rs1-bars button:hover{background:var(--surface-2)}
.rs1-bars button:focus-visible,.rs1-chip:focus-visible,.rs1-w:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.rs1-bars button>span:last-child{color:var(--ink-2);text-align:right}
.rs1-b{height:10px;border-radius:5px;background:linear-gradient(90deg,var(--star) var(--w),var(--surface-2) 0)}
.rs1-bars button[aria-checked="true"]{background:var(--accent-soft)}
.rs1-bars button[aria-checked="true"] .rs1-b{background:linear-gradient(90deg,var(--accent) var(--w),var(--surface) 0)}
.rs1-bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:20px;padding-top:16px;border-top:1px solid var(--line);font-size:14px}
.rs1-status{margin:0;color:var(--ink-2)}
.rs1-chip{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 14px;border:0;border-radius:var(--radius-pill);background:var(--ink);color:var(--paper);font-size:13px;font-weight:600;cursor:pointer}
.rs1-chip .cl-icon{color:inherit;font-size:14px}
.rs1-sort{margin-left:auto;display:flex;align-items:center;gap:8px;color:var(--ink-2)}
.rs1-sort select{min-height:40px;padding:0 10px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink)}
@media (max-width:600px){.rs1-g{grid-template-columns:1fr;gap:16px}.rs1-bars button{min-height:44px;grid-template-columns:36px 1fr 40px}.rs1-sort{margin-left:0}}`,
      js: `
const r=document.querySelector('.rs1');const counts={5:873,4:218,3:90,2:39,1:64};
const btns=[...r.querySelectorAll('.rs1-bars button')];const st=r.querySelector('.rs1-status');const chip=r.querySelector('.rs1-chip');
function set(s){btns.forEach(b=>b.setAttribute('aria-checked',b.dataset.s===s));chip.hidden=!s;st.textContent=s?'Showing '+counts[s]+' reviews with '+s+' star'+(s==='1'?'':'s'):'Showing all 1,284 reviews';}
btns.forEach(b=>b.addEventListener('click',()=>set(b.getAttribute('aria-checked')==='true'?null:b.dataset.s)));
chip.addEventListener('click',()=>set(null));`
    },
    {
      id: 'rating-summary-inline',
      name: 'Single-row compact header',
      note: 'For listing-heavy shops where vertical space matters: average, stars, count and five mini bars in one band, sort on the right.',
      tags: ['e-commerce', 'compact'],
      html: `
<div class="rs2">
  <div class="rs2-score"><strong class="cl-tnum">4.6</strong><span class="cl-stars" style="--rating:4.6" role="img" aria-label="4.6 out of 5"></span><span class="rs2-c">2,031 ratings</span></div>
  <ul class="rs2-mini" aria-label="Filter by rating">
    <li><a href="#r5" style="--w:74%"><span class="rs2-s">5{{icon:star:fill}}</span><i></i><span class="cl-tnum">1,503</span></a></li>
    <li><a href="#r4" style="--w:15%"><span class="rs2-s">4{{icon:star:fill}}</span><i></i><span class="cl-tnum">305</span></a></li>
    <li><a href="#r3" style="--w:5%"><span class="rs2-s">3{{icon:star:fill}}</span><i></i><span class="cl-tnum">102</span></a></li>
    <li><a href="#r2" style="--w:2%"><span class="rs2-s">2{{icon:star:fill}}</span><i></i><span class="cl-tnum">41</span></a></li>
    <li><a href="#r1" style="--w:4%"><span class="rs2-s">1{{icon:star:fill}}</span><i></i><span class="cl-tnum">80</span></a></li>
  </ul>
  <label class="rs2-sort"><span class="cl-sr">Sort reviews</span><select><option>Most helpful</option><option>Most recent</option><option>Lowest rating</option><option>Highest rating</option></select></label>
</div>`,
      css: `
.rs2{display:flex;flex-wrap:wrap;align-items:center;gap:16px 28px;max-width:980px;padding:14px 18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:14px}
.rs2-score{display:flex;align-items:center;gap:10px}
.rs2-score strong{font:var(--display-weight) 28px/1 var(--font-display);letter-spacing:var(--display-tracking)}
.rs2 .cl-stars{--star-size:16px}
.rs2-c{color:var(--ink-2)}
.rs2-mini{display:flex;flex-wrap:wrap;gap:4px 14px;list-style:none;margin:0;padding:0}
.rs2-mini a{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 6px;border-radius:var(--radius-s);color:var(--ink-2);text-decoration:none;font-size:12px}
.rs2-mini a:hover{background:var(--surface-2);color:var(--ink)}
.rs2-mini a:focus-visible{outline:2px solid var(--accent)}
.rs2-s{display:inline-flex;align-items:center;gap:2px}
.rs2-s .cl-icon{font-size:12px;color:var(--star)}
.rs2-mini i{display:block;width:48px;height:6px;border-radius:3px;background:linear-gradient(90deg,var(--star) var(--w),var(--surface-2) 0)}
.rs2-sort{margin-left:auto}
.rs2-sort select{min-height:40px;padding:0 10px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);color:var(--ink)}
@media (max-width:640px){.rs2-sort{margin-left:0}}`
    },
    {
      id: 'rating-summary-mobile',
      name: 'Mobile stacked, 44 px rows',
      note: 'The phone version: centred score, full-width tap rows with counts, sticky-feeling action pair (Sort, Write) underneath.',
      tags: ['mobile', 'e-commerce'],
      html: `
<section class="rs3" aria-label="Ratings">
  <div class="rs3-top"><p class="rs3-n cl-tnum">4.3</p><div><span class="cl-stars" style="--rating:4.3" role="img" aria-label="4.3 out of 5"></span><p>612 ratings · 284 with text</p></div></div>
  <div class="rs3-rows" role="radiogroup" aria-label="Filter by stars">
    <button type="button" role="radio" aria-checked="false" style="--w:61%">5 stars<i></i><span class="cl-tnum">373</span></button>
    <button type="button" role="radio" aria-checked="false" style="--w:19%">4 stars<i></i><span class="cl-tnum">116</span></button>
    <button type="button" role="radio" aria-checked="false" style="--w:9%">3 stars<i></i><span class="cl-tnum">55</span></button>
    <button type="button" role="radio" aria-checked="false" style="--w:5%">2 stars<i></i><span class="cl-tnum">31</span></button>
    <button type="button" role="radio" aria-checked="false" style="--w:6%">1 star<i></i><span class="cl-tnum">37</span></button>
  </div>
  <div class="rs3-act"><button type="button" class="rs3-sort cl-btn is-ghost">{{icon:sort-ascending}}Sort: Most helpful</button><a href="#write" class="rs3-w cl-btn">{{icon:pencil-simple-line}}Write a review</a></div>
</section>`,
      css: `
.rs3{max-width:390px;padding:20px 16px;background:var(--surface);border-top:1px solid var(--line);border-bottom:1px solid var(--line);color:var(--ink)}
.rs3-top{display:flex;align-items:center;gap:14px}
.rs3-top p{margin:0}
.rs3-n{font:var(--display-weight) 48px/1 var(--font-display);letter-spacing:-.03em}
.rs3 .cl-stars{--star-size:18px}
.rs3-top div p{font-size:13px;color:var(--ink-2);margin-top:4px}
.rs3-rows{display:grid;margin-top:14px}
.rs3-rows button{display:grid;grid-template-columns:56px 1fr 36px;gap:10px;align-items:center;min-height:44px;padding:0 4px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font-size:14px;text-align:left;cursor:pointer}
.rs3-rows button:last-child{border-bottom:0}
.rs3-rows button span{text-align:right;color:var(--ink-2)}
.rs3-rows i{height:8px;border-radius:4px;background:linear-gradient(90deg,var(--star) var(--w),var(--surface-2) 0)}
.rs3-rows button[aria-checked="true"]{background:var(--accent-soft);font-weight:700}
.rs3-rows button:focus-visible,.rs3-act>*:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.rs3-act{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}
.rs3-act>.cl-btn{min-height:44px;padding:0 12px;font-size:14px;gap:6px}`,
      js: `
const r=document.querySelector('.rs3');const bs=[...r.querySelectorAll('.rs3-rows button')];
bs.forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-checked')!=='true';bs.forEach(x=>x.setAttribute('aria-checked','false'));b.setAttribute('aria-checked',on);}));`
    },
    {
      id: 'rating-summary-themes',
      name: 'Summary + what customers mention',
      note: 'Adds theme chips with counts ("Comfort 212") under the bars, so the repeated benefit reads as consensus (SP-024). Chips filter too.',
      tags: ['footwear', 'e-commerce'],
      html: `
<section class="rs4" aria-label="Review summary">
  <div class="rs4-l">
    <p class="rs4-n"><span class="cl-tnum">4.5</span><small>/5</small></p>
    <span class="cl-stars" style="--rating:4.5" role="img" aria-label="4.5 out of 5"></span>
    <p class="rs4-c">{{icon:seal-check}}from 948 verified buyers</p>
  </div>
  <div class="rs4-r">
    <ol class="rs4-d" reversed aria-label="Rating distribution, click to filter">
      <li><a href="#s5" style="--w:70%">5<i></i><span>664</span></a></li>
      <li><a href="#s4" style="--w:16%">4<i></i><span>152</span></a></li>
      <li><a href="#s3" style="--w:7%">3<i></i><span>66</span></a></li>
      <li><a href="#s2" style="--w:3%">2<i></i><span>28</span></a></li>
      <li><a href="#s1" style="--w:4%">1<i></i><span>38</span></a></li>
    </ol>
    <p class="rs4-k">Customers mention</p>
    <ul class="rs4-t">
      <li><a href="#t1">{{icon:thumbs-up}}Comfort <span>212</span></a></li>
      <li><a href="#t2">{{icon:thumbs-up}}Wide fit <span>131</span></a></li>
      <li><a href="#t3">{{icon:thumbs-up}}Grip in rain <span>87</span></a></li>
      <li><a href="#t4" class="rs4-neg">{{icon:thumbs-down}}Squeaks <span>23</span></a></li>
      <li><a href="#t5" class="rs4-neg">{{icon:thumbs-down}}Laces too short <span>19</span></a></li>
    </ul>
  </div>
</section>`,
      css: `
.rs4{display:grid;grid-template-columns:minmax(150px,200px) 1fr;gap:32px;max-width:760px;padding:24px;border-radius:var(--radius-l);background:var(--surface-2);color:var(--ink)}
.rs4-l p{margin:0}
.rs4-n{font:var(--display-weight) 56px/1 var(--font-display);letter-spacing:-.03em}
.rs4-n small{font-size:20px;color:var(--ink-2);font-weight:500}
.rs4 .cl-stars{--star-size:19px;--star-off:var(--surface);margin-top:6px}
.rs4-c{display:flex;align-items:center;gap:5px;font-size:14px;color:var(--ink-2);margin-top:6px!important}
.rs4-c .cl-icon{font-size:16px}
.rs4-d{list-style:none;margin:0;padding:0;display:grid;gap:2px}
.rs4-d a{display:grid;grid-template-columns:16px 1fr 40px;gap:10px;align-items:center;min-height:28px;padding:0 6px;border-radius:var(--radius-s);color:var(--ink);text-decoration:none;font-size:13px;font-weight:600}
.rs4-d a:hover{background:var(--surface)}
.rs4-d span{text-align:right;color:var(--ink-2);font-weight:400}
.rs4-d i{height:8px;border-radius:4px;background:linear-gradient(90deg,var(--star) var(--w),var(--surface) 0)}
.rs4-k{margin:16px 0 8px;font:600 11px/1 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2)}
.rs4-t{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}
.rs4-t a{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);color:var(--ink);font-size:13px;text-decoration:none}
.rs4-t a span{color:var(--ink-2)}
.rs4-t a .cl-icon{font-size:15px;color:var(--positive-ink)}
.rs4-t a:hover{border-color:var(--hairline)}
.rs4-t a.rs4-neg{border-style:dashed}
.rs4-t a.rs4-neg .cl-icon{color:var(--ink-3)}
.rs4 a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:560px){.rs4{grid-template-columns:1fr;gap:16px;padding:18px}.rs4-d a{min-height:44px}}`
    },
    {
      id: 'rating-summary-subscores',
      name: 'Sub-scores by aspect',
      note: 'Hotels, courses and services where the buyer weighs aspects: overall average + distribution + aspect scores (cleanliness, location, value). Booking and Airbnb use this.',
      tags: ['hospitality', 'travel'],
      html: `
<section class="rs5" aria-label="Guest ratings">
  <header class="rs5-h">
    <span class="rs5-badge cl-tnum cl-feature">4.7</span>
    <div><p class="rs5-w">Exceptional</p><p class="rs5-c">326 verified guest reviews · last review 3 days ago</p></div>
    <a href="#write" class="rs5-wr">{{icon:pencil-simple-line}}Stayed here? Write a review</a>
  </header>
  <div class="rs5-g">
    <div class="rs5-dist" role="radiogroup" aria-label="Filter by rating">
      <button type="button" role="radio" aria-checked="false" style="--w:78%">5<i></i>254</button>
      <button type="button" role="radio" aria-checked="false" style="--w:14%">4<i></i>46</button>
      <button type="button" role="radio" aria-checked="false" style="--w:4%">3<i></i>13</button>
      <button type="button" role="radio" aria-checked="false" style="--w:2%">2<i></i>7</button>
      <button type="button" role="radio" aria-checked="false" style="--w:2%">1<i></i>6</button>
    </div>
    <dl class="rs5-asp">
      <div style="--v:96%"><dt>{{icon:broom}}Cleanliness</dt><dd class="cl-tnum">4.8</dd><i></i></div>
      <div style="--v:98%"><dt>{{icon:map-pin}}Location</dt><dd class="cl-tnum">4.9</dd><i></i></div>
      <div style="--v:92%"><dt>{{icon:users-three}}Staff</dt><dd class="cl-tnum">4.6</dd><i></i></div>
      <div style="--v:84%"><dt>{{icon:tag}}Value for money</dt><dd class="cl-tnum">4.2</dd><i></i></div>
      <div style="--v:80%"><dt>{{icon:coffee}}Breakfast</dt><dd class="cl-tnum">4.0</dd><i></i></div>
    </dl>
  </div>
</section>`,
      css: `
.rs5{max-width:820px;color:var(--ink);font-size:14px}
.rs5-h{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;padding-bottom:16px;border-bottom:1px solid var(--line)}
.rs5-h p{margin:0}
.rs5-badge{display:grid;place-items:center;width:56px;height:56px;border-radius:var(--radius-m) var(--radius-m) var(--radius-m) 0;background:var(--accent);color:var(--accent-ink);font:var(--display-weight) 22px/1 var(--font-display)}
.rs5-w{font:var(--display-weight) 20px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.rs5-c{color:var(--ink-2);font-size:13px}
.rs5-wr{margin-left:auto;display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--ink);font-weight:600;text-underline-offset:3px}
.rs5-g{display:grid;grid-template-columns:1fr 1.2fr;gap:32px;margin-top:18px}
.rs5-dist{display:grid;gap:2px}
.rs5-dist button{display:grid;grid-template-columns:16px 1fr 36px;gap:10px;align-items:center;min-height:30px;padding:0 6px;border:0;border-radius:var(--radius-s);background:none;color:var(--ink);font-size:13px;text-align:left;cursor:pointer;font-variant-numeric:tabular-nums}
.rs5-dist button:hover{background:var(--surface-2)}
.rs5-dist button[aria-checked="true"]{background:var(--accent-soft);font-weight:700}
.rs5-dist button:focus-visible,.rs5-wr:focus-visible{outline:2px solid var(--accent)}
.rs5-dist i{height:8px;border-radius:4px;background:linear-gradient(90deg,var(--star) var(--w),var(--surface-2) 0)}
.rs5-asp{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px 20px;margin:0}
.rs5-asp div{display:grid;grid-template-columns:1fr auto;gap:4px}
.rs5-asp dt{display:flex;align-items:center;gap:6px;color:var(--ink-2)}
.rs5-asp dt .cl-icon{font-size:16px}
.rs5-asp dd{margin:0;font-weight:700}
.rs5-asp i{grid-column:1/-1;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--em) var(--v),var(--surface-2) 0)}
@media (max-width:620px){.rs5-g{grid-template-columns:1fr;gap:20px}.rs5-dist button{min-height:44px}.rs5-wr{margin-left:0}}`,
      js: `
const r=document.querySelector('.rs5');const bs=[...r.querySelectorAll('.rs5-dist button')];
bs.forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-checked')!=='true';bs.forEach(x=>x.setAttribute('aria-checked','false'));b.setAttribute('aria-checked',on);}));`
    },
    {
      id: 'rating-summary-toolbar',
      name: 'Filter + sort toolbar',
      note: 'For long review lists: star chips as a segmented radio group, a "With photos" toggle, sort and count, on one bar above the reviews.',
      tags: ['marketplace', 'e-commerce'],
      html: `
<div class="rs6">
  <p class="rs6-t"><strong>4.2</strong> <span class="cl-stars" style="--rating:4.2" role="img" aria-label="4.2 out of 5"></span> <span class="rs6-c" role="status" aria-live="polite">3,416 reviews</span></p>
  <div class="rs6-seg" role="radiogroup" aria-label="Filter by stars">
    <button type="button" role="radio" aria-checked="true" data-n="3,416">All</button>
    <button type="button" role="radio" aria-checked="false" data-n="2,050">5{{icon:star:fill}} 60%</button>
    <button type="button" role="radio" aria-checked="false" data-n="718">4{{icon:star:fill}} 21%</button>
    <button type="button" role="radio" aria-checked="false" data-n="273">3{{icon:star:fill}} 8%</button>
    <button type="button" role="radio" aria-checked="false" data-n="137">2{{icon:star:fill}} 4%</button>
    <button type="button" role="radio" aria-checked="false" data-n="238">1{{icon:star:fill}} 7%</button>
  </div>
  <div class="rs6-end">
    <label class="rs6-ph"><input type="checkbox">{{icon:camera}}With photos</label>
    <label class="rs6-s"><span class="cl-sr">Sort</span><select><option>Most helpful</option><option>Most recent</option><option>Lowest rating</option><option>Highest rating</option></select></label>
  </div>
</div>`,
      css: `
.rs6{display:grid;gap:12px;max-width:900px;padding:14px 0;border-top:1px solid var(--hairline);border-bottom:1px solid var(--line);color:var(--ink);font-size:14px}
.rs6-t{display:flex;align-items:center;gap:8px;margin:0}
.rs6-t strong{font:var(--display-weight) 20px/1 var(--font-display)}
.rs6 .cl-stars{--star-size:15px}
.rs6-c{color:var(--ink-2)}
.rs6-seg{display:flex;flex-wrap:wrap;gap:6px}
.rs6-seg button{display:inline-flex;align-items:center;gap:3px;min-height:40px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);font-size:13px;cursor:pointer;font-variant-numeric:tabular-nums}
.rs6-seg button:hover{border-color:var(--ink-2)}
.rs6-seg button .cl-icon{font-size:13px;color:var(--star)}
.rs6-seg button[aria-checked="true"]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink);font-weight:700}
.rs6-seg button[aria-checked="true"] .cl-icon{color:inherit}
.rs6-seg button:focus-visible,.rs6 select:focus-visible,.rs6 input:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.rs6-end{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center}
.rs6-ph{display:inline-flex;align-items:center;gap:8px;min-height:44px;cursor:pointer}
.rs6-ph input{width:18px;height:18px;accent-color:var(--accent)}
.rs6-ph .cl-icon{font-size:18px}
.rs6-s select{min-height:40px;padding:0 10px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink)}`,
      js: `
const r=document.querySelector('.rs6');const bs=[...r.querySelectorAll('.rs6-seg button')];const c=r.querySelector('.rs6-c');
bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-checked',x===b));c.textContent=b.dataset.n+' reviews';}));`
    },
    {
      id: 'rating-summary-few',
      name: 'Few ratings: no distribution yet',
      note: 'The honest early state under about 10 ratings: count, average and the reviews, no bars. Paired with a clear ask to review.',
      tags: ['new product', 'DTC'],
      html: `
<section class="rs7" aria-label="Reviews">
  <div class="rs7-l">
    <p class="rs7-k">{{icon:sparkle}}Early reviews</p>
    <p class="rs7-n"><span class="cl-stars" style="--rating:4.6" role="img" aria-label="4.6 out of 5"></span><strong>4.6</strong> from 7 buyers</p>
    <p class="rs7-d">Launched 3 October 2026. We show every review, including the 3-star one.</p>
  </div>
  <a href="#write" class="rs7-b cl-btn">{{icon:pencil-simple-line}}Bought one? Review it{{icon:arrow-right:regular}}</a>
</section>`,
      css: `
.rs7{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 32px;max-width:760px;padding:20px 22px;border:1px dashed var(--hairline);border-radius:var(--radius-m);color:var(--ink)}
.rs7 p{margin:0}
.rs7-k{display:flex;align-items:center;gap:6px;font:600 11px/1 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2)}
.rs7-k .cl-icon{font-size:15px}
.rs7-n{display:flex;align-items:center;gap:8px;margin-top:8px!important;font-size:16px}
.rs7 .cl-stars{--star-size:18px}
.rs7-d{margin-top:6px!important;font-size:14px;color:var(--ink-2);max-width:46ch}
.rs7-b{min-height:48px;padding:0 20px;font-size:15px}`
    },
    {
      id: 'rating-summary-fit',
      name: 'Recommend % + fit summary',
      note: 'Apparel: distribution plus "92% would recommend" and an aggregate fit scale, answering the size question before the list.',
      tags: ['fashion', 'e-commerce'],
      html: `
<section class="rs8" aria-label="Ratings and fit">
  <div class="rs8-c1">
    <p class="rs8-n"><span class="cl-tnum">4.4</span></p>
    <span class="cl-stars" style="--rating:4.4" role="img" aria-label="4.4 out of 5"></span>
    <p class="rs8-s">517 reviews</p>
  </div>
  <div class="rs8-c2">
    <a href="#f5" style="--w:66%"><span>5</span><i></i></a>
    <a href="#f4" style="--w:19%"><span>4</span><i></i></a>
    <a href="#f3" style="--w:8%"><span>3</span><i></i></a>
    <a href="#f2" style="--w:3%"><span>2</span><i></i></a>
    <a href="#f1" style="--w:4%"><span>1</span><i></i></a>
  </div>
  <div class="rs8-c3">
    <p class="rs8-rec">{{icon:thumbs-up}}<strong class="cl-tnum">92%</strong> would recommend</p>
    <div class="rs8-fit" role="img" aria-label="Fit: true to size, slightly small">
      <p>{{icon:t-shirt}}Fit</p>
      <div class="rs8-sc"><span style="--x:44%"></span></div>
      <div class="rs8-e"><span>Small</span><span>True to size</span><span>Large</span></div>
    </div>
  </div>
</section>`,
      css: `
.rs8{display:grid;grid-template-columns:auto minmax(160px,1fr) minmax(200px,1fr);gap:28px;align-items:center;max-width:860px;padding:20px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);color:var(--ink)}
.rs8 p{margin:0}
.rs8-n{font:var(--display-weight) 44px/1 var(--font-display)}
.rs8 .cl-stars{--star-size:16px;margin-top:4px}
.rs8-s{font-size:13px;color:var(--ink-2);margin-top:4px!important}
.rs8-c2{display:grid;gap:2px}
.rs8-c2 a{display:grid;grid-template-columns:14px 1fr;gap:8px;align-items:center;min-height:26px;padding:0 6px;border-radius:var(--radius-s);color:var(--ink-2);text-decoration:none;font-size:12px}
.rs8-c2 a:hover{background:var(--surface-2)}
.rs8-c2 a:focus-visible{outline:2px solid var(--accent)}
.rs8-c2 i{height:6px;border-radius:3px;background:linear-gradient(90deg,var(--ink) var(--w),var(--surface-2) 0)}
.rs8-rec{display:flex;align-items:center;gap:8px;font-size:15px}
.rs8-rec .cl-icon{font-size:22px;color:var(--em)}
.rs8-rec strong{font:var(--display-weight) 22px/1 var(--font-display);letter-spacing:var(--display-tracking)}
.rs8-fit{margin-top:14px;font-size:12px}
.rs8-fit>p{display:flex;align-items:center;gap:5px;font-weight:700;margin-bottom:6px!important}
.rs8-fit>p .cl-icon{font-size:15px}
.rs8-sc{position:relative;height:4px;background:var(--line)}
.rs8-sc span{position:absolute;left:var(--x);top:50%;width:4px;height:16px;margin:-8px 0 0 -2px;background:var(--em)}
.rs8-e{display:flex;justify-content:space-between;margin-top:6px;color:var(--ink-2)}
@media (max-width:640px){.rs8{grid-template-columns:auto 1fr;gap:20px}.rs8-c3{grid-column:1/-1}.rs8-c2 a{min-height:44px}}`
    },
    {
      id: 'rating-summary-critical',
      name: 'Critical-first panel',
      note: 'For high-scrutiny buys (courses, coaching, B2B): the distribution plus an explicit door to the low ratings and the reply rate. Embraces the 53% who look for negatives.',
      tags: ['course', 'B2B', 'high ticket'],
      html: `
<section class="rs9 cl-spot" aria-label="Student ratings">
  <div class="rs9-top">
    <p class="rs9-n cl-tnum">4.3</p>
    <div><span class="cl-stars" style="--rating:4.3" role="img" aria-label="4.3 out of 5"></span><p>389 student reviews since 2023</p></div>
  </div>
  <ul class="rs9-d" aria-label="Filter by rating">
    <li><a href="#s5" style="--w:58%"><span class="rs9-s">5{{icon:star:fill}}</span><i></i><span class="cl-tnum">226</span></a></li>
    <li><a href="#s4" style="--w:22%"><span class="rs9-s">4{{icon:star:fill}}</span><i></i><span class="cl-tnum">86</span></a></li>
    <li><a href="#s3" style="--w:9%"><span class="rs9-s">3{{icon:star:fill}}</span><i></i><span class="cl-tnum">35</span></a></li>
    <li><a href="#s2" style="--w:5%" class="rs9-low"><span class="rs9-s">2{{icon:star:fill}}</span><i></i><span class="cl-tnum">19</span></a></li>
    <li><a href="#s1" style="--w:6%" class="rs9-low"><span class="rs9-s">1{{icon:star:fill}}</span><i></i><span class="cl-tnum">23</span></a></li>
  </ul>
  <div class="rs9-cta">
    <a href="#low" class="rs9-a">{{icon:warning-circle}}Read the 42 reviews of 1–2 stars{{icon:arrow-right:regular}}</a>
    <p class="rs9-rep">{{icon:chat-circle-text}}We replied to all 42. Most common complaint: "more time needed than promised" (14).</p>
  </div>
</section>`,
      css: `
.rs9{display:grid;grid-template-columns:auto 1fr;gap:20px 32px;max-width:820px;padding:24px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);color:var(--ink)}
.rs9 p{margin:0}
.rs9-top{display:flex;align-items:center;gap:14px;grid-row:span 2;align-self:start}
.rs9-n{font:var(--display-weight) 56px/1 var(--font-display);letter-spacing:-.03em}
.rs9 .cl-stars{--star-size:18px}
.rs9-top div p{font-size:13px;color:var(--ink-2);margin-top:4px}
.rs9-d{list-style:none;margin:0;padding:0;display:grid;gap:4px;font-size:13px}
.rs9-d a{display:grid;grid-template-columns:28px 1fr 36px;gap:10px;align-items:center;min-height:28px;padding:0 6px;border-radius:var(--radius-s);color:var(--ink);text-decoration:none}
.rs9-d a:hover{background:var(--surface-2)}
.rs9-d a:focus-visible{outline:2px solid var(--accent)}
.rs9-d a span:last-child{text-align:right;color:var(--ink-2)}
.rs9-s{display:inline-flex;align-items:center;gap:2px}
.rs9-s .cl-icon{font-size:12px;color:var(--star)}
.rs9-d i{height:8px;border-radius:4px;background:linear-gradient(90deg,var(--star) var(--w),var(--surface-2) 0)}
.rs9-d .rs9-low i{background:linear-gradient(90deg,var(--danger) var(--w),var(--surface-2) 0)}
.rs9-cta{grid-column:2;padding-top:14px;border-top:1px solid var(--line);font-size:13px;color:var(--ink-2)}
.rs9-a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:var(--radius-btn);background:var(--danger-soft);color:var(--ink);font-weight:700;font-size:14px;text-decoration:none;margin-bottom:6px}
.rs9-a .cl-icon{color:var(--danger-ink);font-size:17px}
.rs9-a .cl-icon:last-child{color:inherit;transition:transform .3s var(--ease-out)}
.rs9-a:hover .cl-icon:last-child{transform:translateX(3px)}
.rs9-rep{display:flex;align-items:flex-start;gap:6px;line-height:1.5}
.rs9-rep .cl-icon{font-size:16px;margin-top:1px}
.rs9-a:focus-visible{outline:2px solid var(--danger);outline-offset:2px}
@media (max-width:620px){.rs9{grid-template-columns:1fr;padding:18px}.rs9-top{grid-row:auto}.rs9-cta{grid-column:1}}`
    },
    {
      id: 'rating-summary-editorial',
      name: 'Editorial band with write CTA',
      note: 'A full-width band for a brand-led site: oversized score set in the display face, a hairline histogram and the ask to review as a quiet link.',
      tags: ['DTC', 'editorial', 'section'],
      bleed: true,
      html: `
<section class="rs10 cl-glow" aria-label="What customers say">
  <div class="rs10-in">
    <div class="rs10-l">
      <p class="rs10-k">Reviews, all of them</p>
      <p class="rs10-n cl-tnum">4.7</p>
      <p class="rs10-c"><span class="cl-stars" style="--rating:4.7" role="img" aria-label="4.7 out of 5"></span> 4,862 ratings for the Everyday Linen Duvet</p>
    </div>
    <div class="rs10-r">
      <div class="rs10-d" role="radiogroup" aria-label="Filter by stars">
        <button type="button" role="radio" aria-checked="false" style="--w:81%"><span>Five</span><i></i><span class="cl-tnum">81%</span></button>
        <button type="button" role="radio" aria-checked="false" style="--w:11%"><span>Four</span><i></i><span class="cl-tnum">11%</span></button>
        <button type="button" role="radio" aria-checked="false" style="--w:4%"><span>Three</span><i></i><span class="cl-tnum">4%</span></button>
        <button type="button" role="radio" aria-checked="false" style="--w:2%"><span>Two</span><i></i><span class="cl-tnum">2%</span></button>
        <button type="button" role="radio" aria-checked="false" style="--w:2%"><span>One</span><i></i><span class="cl-tnum">2%</span></button>
      </div>
      <p class="rs10-f"><a href="#write">{{icon:pencil-simple-line}}Slept on it? Tell us how it went</a><label>Sort <select><option>Most helpful</option><option>Most recent</option><option>Lowest rating</option><option>Highest rating</option></select></label></p>
    </div>
  </div>
</section>`,
      css: `
.rs10{background:var(--surface-2);color:var(--ink);padding:clamp(32px,6vw,64px) clamp(20px,5vw,56px)}
.rs10-in{display:grid;grid-template-columns:1fr 1.3fr;gap:clamp(24px,5vw,72px);max-width:1100px;margin:0 auto;align-items:end}
.rs10 p{margin:0}
.rs10-k{font:600 12px/1 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-2)}
.rs10-n{font:var(--display-weight) clamp(88px,14vw,160px)/.85 var(--font-display);letter-spacing:-.05em;color:var(--em);margin-top:12px!important}
.rs10-c{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:14px!important;font-size:15px;color:var(--ink-2)}
.rs10 .cl-stars{--star-size:18px;--star-off:var(--surface)}
.rs10-d{display:grid}
.rs10-d button{display:grid;grid-template-columns:56px 1fr 44px;gap:16px;align-items:center;min-height:44px;padding:0;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font-size:15px;text-align:left;cursor:pointer}
.rs10-d button span:last-child{text-align:right;color:var(--ink-2)}
.rs10-d i{height:2px;background:linear-gradient(90deg,var(--hairline) var(--w),transparent 0);transition:height .2s var(--ease-out)}
.rs10-d button:hover i{height:4px}
.rs10-d button[aria-checked="true"]{font-weight:700}
.rs10-d button[aria-checked="true"] i{height:6px;background:linear-gradient(90deg,var(--em) var(--w),transparent 0)}
.rs10 button:focus-visible,.rs10 a:focus-visible,.rs10 select:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.rs10-f{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:16px!important;font-size:14px}
.rs10-f a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--ink);font-weight:600;text-underline-offset:4px}
.rs10-f label{display:flex;align-items:center;gap:8px;color:var(--ink-2)}
.rs10-f select{min-height:40px;padding:0 10px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink)}
@media (max-width:720px){.rs10-in{grid-template-columns:1fr}}`,
      js: `
const r=document.querySelector('.rs10');const bs=[...r.querySelectorAll('.rs10-d button')];
bs.forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-checked')!=='true';bs.forEach(x=>x.setAttribute('aria-checked','false'));b.setAttribute('aria-checked',on);}));`
    }
  ]
});
