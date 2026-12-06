CL.element({
  id: 'testimonial-card',
  family: 'people-proof',
  name: 'Testimonial card',
  summary: 'A real customer with face, full name, role and one specific result, placed next to the objection or the button it answers.',
  what: 'A short first-person statement that turns a claim into something a named, similar person lived. The card works when it reads as a witness statement: a face, a full name, a role, the worry they had and the concrete result they got. Pages use 2–3 of them, each answering a different objection, as close as possible to the decision.',
  use: [
    'Services, courses, SaaS and DTC where the buyer asks "will it work **for me**?".',
    'Right under the CTA, next to the price or in the checkout summary, answering the objection of that section.',
    'When you have permission to show the customer\'s real photo, full name and role.'
  ],
  avoid: [
    'You only have initials or "Happy customer": use a rating line or a logo instead.',
    'The quote is generic praise ("Great service!"): ask the customer for the before, the change and the number.',
    'A wall of 12 identical cards at the bottom of the page, far from any button.'
  ],
  placement: 'The strongest card sits **within one screen of the CTA or the price**: a compact version **16–24 px** under the button, a full card next to the pricing table or above the total in the checkout. Every repeated CTA down the page carries a different testimonial.',
  rules: [
    'Every card has a **real face photo** (48–64 px; 96–160 px in the large version), **first and last name**, **role and company or city**.',
    'Lead with a **one-line bold excerpt at 18–22 px** that states a result or an objection overcome ("From 3 to 11 interviews in 6 weeks"); body 15–16 px, 1–3 sentences; signature 13–14 px.',
    'Write it as **objection → result**: what they were worried about, what changed, the concrete number, time or situation.',
    'Show **2–3 cards**, each on a **different objection** (price, time, "does it work for my case?"). Match the reviewer to the visitor\'s segment.',
    'Place the strongest one **within one screen of the CTA**; under a button keep it compact (40 px photo + 1-line excerpt + name) **16–24 px** from it.',
    'No stars inside each card if a rating line already sits next to it; big typographic quotes only if they belong to the brand.',
    'On mobile, a horizontal row with scroll-snap at **85% card width** so the next card peeks.'
  ],
  mistakes: [
    '"Great service! – M." with no face and no role.',
    'Stock photos as avatars: once spotted, every other proof on the page loses credibility.',
    'All testimonials in a "What people say" section as the second-to-last block, far from every button.',
    'Long and vague instead of short and specific: detail beats length.'
  ],
  dp: 'Invented testimonials, stock faces presented as customers or quotes reused across products are "testimonials of uncertain origin" (Mathur et al. 2019: 12 instances on 12 sites; EC 2022: 9 of 75 sites). Fake or undisclosed testimonials are banned under the EU UCPD (Omnibus), the UK DMCC Act and the FTC rule on fake reviews and testimonials.',
  principles: [
    { id: 'SP-055', name: 'Testimonial with name, photo and role', grade: 'C', note: 'CXL: testimonials with photos remembered significantly better (p = 0.0035).' },
    { id: 'SP-035', name: 'Testimonial specificity (objection → result)', grade: 'C', note: 'Counter real objections, not just praise; specificity beats length.' },
    { id: 'SP-039', name: 'Similarity: "people like you"', grade: 'B', note: 'Dissimilar reviewers persuade less than ambiguous ones (Naylor et al. 2011).' },
    { id: 'SP-027', name: 'Testimonials on the landing page and in the funnel', grade: 'C', note: 'Put them at friction points: price, form, checkout.' },
    { id: 'SP-043', name: 'Face and perceived trustworthiness (Airbnb host photos)', grade: 'B' },
    { id: 'AU-030', name: 'Photos of real people, not stock', grade: 'C' }
  ],
  evidence: 'WikiJob (VWO): the same testimonials moved next to the purchase raised purchases **+34%**; lower on the page they had no detectable effect. CXL Institute eye-tracking: testimonials with photos remembered significantly more (**p = 0.0035**), text proof held gaze longest (**1.06 s** average fixation). BrightLocal 2026: a named reviewer is a trust factor for **35%**.',
  designRules: ['SP-007', 'SP-008', 'CTA-012'],
  sources: [
    { label: 'CXL Institute, Social proof (eye-tracking study)', url: 'https://cxl.com/research-study/social-proof/' },
    { label: 'VWO, WikiJob case study', url: 'https://wingify.com/success-stories/wikijob/' }
  ],
  checklist: [
    '**Each testimonial has a real photo, full name, role/company and one specific result in a bold first line.**',
    'The strongest testimonial is within one screen of the primary CTA or the price.',
    'The 2–3 testimonials answer different objections.'
  ],
  variants: [
    {
      id: 'testimonial-card-classic',
      name: 'Classic result card',
      note: 'The SP-007 anatomy: face, bold result excerpt, two sentences, full signature. Default for services and courses.',
      tags: ['services', 'course', 'card'],
      html: `
<figure class="tcd1 cl-spot">
  <blockquote class="tcd1-q">
    <span class="tcd1-qm">{{icon:quotes:fill}}</span>
    <p class="tcd1-lead">From 3 to <span class="cl-mark">11 interviews in 6 weeks.</span></p>
    <p>I had sent 140 applications with a CV nobody read. We rewrote it around two projects and I changed how I wrote every cover note. By week six I was turning interviews down.</p>
  </blockquote>
  <figcaption class="tcd1-by">
    <span class="cl-avatar" style="--size:56px" aria-hidden="true">{{photo:f-woman-2}}</span>
    <span><strong>Priya Nair</strong><span>Product designer, now at Ledgerline · Leeds</span></span>
  </figcaption>
</figure>`,
      css: `
.tcd1{margin:0;max-width:460px;padding:var(--space-5);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m);display:grid;gap:var(--space-4)}
.tcd1-q{margin:0;display:grid;gap:var(--space-2);color:var(--ink-2);font-size:15px;line-height:1.55}
.tcd1-q p{margin:0}
.tcd1-qm{font-size:26px;line-height:0}
.tcd1-qm .cl-icon{color:var(--em)}
.tcd1 .tcd1-lead{font:var(--display-weight) clamp(18px,2.4vw,21px)/1.25 var(--font-display);color:var(--ink);letter-spacing:-.01em}
.tcd1-by{display:flex;align-items:center;gap:var(--space-3);font-size:13px;color:var(--ink-2)}
.tcd1-by strong{display:block;font-size:15px;color:var(--ink)}
.tcd1-by>span:last-child{display:grid;gap:2px}`
    },
    {
      id: 'testimonial-card-objection',
      name: 'Objection → result',
      note: 'The interview script made visible: "I was worried that…" then "What happened". Best when one objection kills most sales.',
      tags: ['SaaS', 'B2B', 'objection handling'],
      html: `
<figure class="tcd2">
  <div class="tcd2-row">
    <span class="tcd2-k">{{icon:warning}}The worry</span>
    <p>"Moving 6 years of invoices out of our old tool would take a month we didn't have."</p>
  </div>
  <div class="tcd2-row tcd2-after">
    <span class="tcd2-k">{{icon:check-circle}}What happened</span>
    <p><strong>Imported 9,214 invoices in one afternoon.</strong> Month-end close went from 4 days to 1.5, and our accountant stopped emailing me spreadsheets.</p>
  </div>
  <figcaption class="tcd2-by">
    <span class="cl-avatar" style="--size:48px" aria-hidden="true">{{photo:f-man-4}}</span>
    <span><strong>Tomás Ortega</strong> · Finance lead, Brasa Coffee Roasters (38 staff)</span>
  </figcaption>
</figure>`,
      css: `
.tcd2{margin:0;max-width:540px;border-left:1px solid var(--hairline);padding:var(--space-2) 0 var(--space-2) var(--space-5);display:grid;gap:var(--space-4)}
.tcd2-row{display:grid;gap:4px}
.tcd2-row p{margin:0;font-size:16px;line-height:1.5;color:var(--ink-2)}
.tcd2-k{display:flex;align-items:center;gap:6px;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.tcd2-k .cl-icon{font-size:16px;color:var(--ink-3)}
.tcd2-after .tcd2-k{color:var(--em)}
.tcd2-after .tcd2-k .cl-icon{color:var(--em)}
.tcd2-after{position:relative}
.tcd2-after::before{content:"";position:absolute;left:calc(-1 * var(--space-5) - 1px);top:0;bottom:0;width:3px;background:var(--em)}
.tcd2-after strong{display:block;font:var(--display-weight) 20px/1.25 var(--font-display);color:var(--ink);margin-bottom:4px}
.tcd2-by{display:flex;align-items:center;gap:var(--space-3);font-size:14px;color:var(--ink-2)}
.tcd2-by strong{color:var(--ink)}`
    },
    {
      id: 'testimonial-card-trio',
      name: 'Trio, one objection each',
      note: 'Three cards labelled by the doubt they answer: price, time, "my case". The CXL advice in layout form.',
      tags: ['course', 'landing', 'section'],
      html: `
<section class="tcd3" aria-label="What students say">
  <figure class="tcd3-c cl-spot">
    <span class="tcd3-tag">{{icon:tag}}"Is it worth £490?"</span>
    <blockquote><strong>Paid for itself with the first client.</strong> I raised my day rate from £320 to £450 using the pricing module.</blockquote>
    <figcaption><span class="cl-avatar" style="--size:44px" aria-hidden="true">{{photo:f-woman-5}}</span><span><b>Hannah Brooks</b>Copywriter · Bristol</span></figcaption>
  </figure>
  <figure class="tcd3-c cl-spot">
    <span class="tcd3-tag">{{icon:clock}}"I only have evenings"</span>
    <blockquote><strong>Finished in 5 weeks, 40 minutes a night.</strong> Every lesson ends with one task, so I never had to block a weekend.</blockquote>
    <figcaption><span class="cl-avatar" style="--size:44px" aria-hidden="true">{{photo:f-man-7}}</span><span><b>Daniel Kowalski</b>Nurse, writing on the side · Manchester</span></figcaption>
  </figure>
  <figure class="tcd3-c cl-spot">
    <span class="tcd3-tag">{{icon:question}}"I'm not a writer yet"</span>
    <blockquote><strong>Zero portfolio to 3 paid briefs.</strong> The spec-piece exercise gave me something real to send on day 12.</blockquote>
    <figcaption><span class="cl-avatar" style="--size:44px" aria-hidden="true">{{photo:f-woman-8}}</span><span><b>Aisha Mensah</b>Ex-retail manager · Leicester</span></figcaption>
  </figure>
</section>`,
      css: `
.tcd3{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:var(--space-4);max-width:980px}
.tcd3-c{margin:0;display:flex;flex-direction:column;gap:var(--space-3);padding:var(--space-5);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m);box-shadow:var(--shadow-1)}
.tcd3-tag{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:4px 10px;border-radius:var(--radius-pill);background:var(--accent-soft);color:var(--ink);font-size:13px;font-weight:600}
.tcd3-tag .cl-icon{font-size:15px}
.tcd3-c blockquote{margin:0;font-size:15px;line-height:1.5;color:var(--ink-2);flex:1}
.tcd3-c blockquote strong{display:block;margin-bottom:6px;font:var(--display-weight) 18px/1.3 var(--font-display);color:var(--ink)}
.tcd3-c figcaption{display:flex;gap:var(--space-3);align-items:center;font-size:13px;color:var(--ink-2)}
.tcd3-c b{display:block;font-size:14px;color:var(--ink)}`
    },
    {
      id: 'testimonial-card-snap-row',
      name: 'Mobile snap row',
      note: 'Horizontal scroll-snap at 85% card width: the next card peeks, so people know there is more. Mobile-first pages.',
      tags: ['mobile', 'DTC', 'carousel'],
      html: `
<div class="tcd4">
  <p class="tcd4-h" id="tcd4-label">Riders on their first 100 km <span class="tcd4-hint">Swipe {{icon:arrow-right:regular}}</span></p>
  <ul class="tcd4-row" aria-labelledby="tcd4-label" tabindex="0">
    <li class="tcd4-c cl-spot">
      <p><strong>No numb hands after 3 hours.</strong> I had swapped two saddles and three pairs of gloves before this bar tape.</p>
      <span class="tcd4-by"><span class="cl-avatar" style="--size:40px" aria-hidden="true">{{photo:f-woman-6}}</span><span><b>Lena Fischer</b>Audax rider · Freiburg</span></span>
    </li>
    <li class="tcd4-c cl-spot">
      <p><strong>Fitted it in 20 minutes, first try.</strong> The video got me through it without a bike shop.</p>
      <span class="tcd4-by"><span class="cl-avatar" style="--size:40px" aria-hidden="true">{{photo:f-man-3}}</span><span><b>Rafael Silva</b>Commuter · Porto</span></span>
    </li>
    <li class="tcd4-c cl-spot">
      <p><strong>Still grippy after 4,000 km of rain.</strong> Previous tape went shiny in a month.</p>
      <span class="tcd4-by"><span class="cl-avatar" style="--size:40px" aria-hidden="true">{{photo:f-man-1}}</span><span><b>Ewan McLeod</b>Gravel racer · Inverness</span></span>
    </li>
  </ul>
</div>`,
      css: `
.tcd4{max-width:420px}
.tcd4-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:0 0 var(--space-3);font:var(--display-weight) 18px/1.2 var(--font-display);color:var(--ink)}
.tcd4-hint{display:inline-flex;align-items:center;gap:4px;font:500 13px/1 var(--font-text);color:var(--ink-2)}
.tcd4-hint .cl-icon{font-size:14px}
.tcd4-row{list-style:none;margin:0;padding:0 0 var(--space-3);display:flex;gap:var(--space-3);overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin}
.tcd4-row:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
.tcd4-c{flex:0 0 85%;scroll-snap-align:start;display:grid;gap:var(--space-3);align-content:space-between;padding:var(--space-4);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m)}
.tcd4-c p{margin:0;font-size:15px;line-height:1.5;color:var(--ink-2)}
.tcd4-c strong{display:block;font:var(--display-weight) 18px/1.25 var(--font-display);color:var(--ink);margin-bottom:4px}
.tcd4-by{display:flex;gap:10px;align-items:center;font-size:13px;color:var(--ink-2)}
.tcd4-by b{display:block;color:var(--ink);font-size:14px}`
    },
    {
      id: 'testimonial-card-under-cta',
      name: 'Micro-proof under the CTA',
      note: 'The WikiJob placement: a compact testimonial 16–24 px under the button, the last thing read before the click.',
      tags: ['landing', 'CTA', 'above the fold'],
      html: `
<div class="tcd5">
  <a class="cl-btn tcd5-btn" href="#">{{icon:calendar-check:regular}}Book a free 20-minute assessment {{icon:arrow-right:regular}}</a>
  <figure class="tcd5-proof">
    <span class="cl-avatar" style="--size:40px" aria-hidden="true">{{photo:f-woman-3}}</span>
    <figcaption><span class="cl-stars" style="--rating:5" role="img" aria-label="Rated 5 out of 5"></span><q>Back to 10 km runs after 7 weeks, without the knee brace.</q><span>Marta Conti, physio patient since March</span></figcaption>
  </figure>
</div>`,
      css: `
.tcd5{display:inline-flex;flex-direction:column;align-items:flex-start;gap:20px;max-width:440px}
.tcd5-proof{margin:0;display:flex;gap:var(--space-3);align-items:center}
.tcd5-proof figcaption{display:grid;gap:2px;font-size:13px;color:var(--ink-2)}
.tcd5-proof .cl-stars{--star-size:13px}
.tcd5-proof q{font-size:15px;font-weight:600;color:var(--ink);line-height:1.35}`
    },
    {
      id: 'testimonial-card-pricing-side',
      name: 'Beside the price',
      note: 'The card answers the price objection right next to the plan. Encapsulated decision box, B2B or high-ticket services.',
      tags: ['pricing', 'B2B', 'services'],
      html: `
<div class="tcd6">
  <div class="tcd6-plan cl-feature">
    <span class="tcd6-name">Quarterly SEO retainer</span>
    <span class="tcd6-price">£2,400<small>/month</small></span>
    <ul><li>{{icon:check}}Technical audit and fixes</li><li>{{icon:check}}4 long-form articles a month</li><li>{{icon:check}}Monthly call with your strategist</li></ul>
    <a class="cl-btn tcd6-btn" href="#">Request a proposal {{icon:arrow-right:regular}}</a>
  </div>
  <figure class="tcd6-t">
    <span class="tcd6-tag">{{icon:quotes:fill}}On the price</span>
    <blockquote><strong>"We were quoted half this elsewhere. <span class="cl-mark">Organic leads went from 22 to 71 a month</span> in two quarters."</strong></blockquote>
    <figcaption><span class="cl-avatar" style="--size:48px" aria-hidden="true">{{photo:f-woman-7}}</span><span><b>Sophie Reid</b>Marketing director, Halden Windows</span></figcaption>
  </figure>
</div>`,
      css: `
.tcd6{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:var(--space-5);align-items:center;max-width:720px;padding:var(--space-5);background:var(--surface-2);border-radius:var(--radius-l)}
.tcd6-plan{display:grid;gap:var(--space-3);padding:var(--space-5);background:var(--surface);border:1px solid var(--hairline);border-radius:var(--radius-m);box-shadow:var(--shadow-2)}
.tcd6-name{font-weight:600;color:var(--ink-2);font-size:14px}
.tcd6-price{font:var(--display-weight) 36px/1 var(--font-display);color:var(--ink);font-variant-numeric:tabular-nums}
.tcd6-price small{font:500 15px var(--font-text);color:var(--ink-2)}
.tcd6-plan ul{list-style:none;margin:0;padding:0;color:var(--ink-2);font-size:14px;display:grid;gap:6px}
.tcd6-plan li{display:flex;align-items:center;gap:8px}
.tcd6-plan li .cl-icon{font-size:16px}
.tcd6-btn{width:100%}
.tcd6-t{margin:0;display:grid;gap:var(--space-3)}
.tcd6-tag{display:flex;align-items:center;gap:6px;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.tcd6-tag .cl-icon{font-size:18px;color:var(--em)}
.tcd6-t blockquote{margin:0}
.tcd6-t strong{font:var(--display-weight) 19px/1.35 var(--font-display);color:var(--ink)}
.tcd6-t figcaption{display:flex;gap:var(--space-3);align-items:center;font-size:13px;color:var(--ink-2)}
.tcd6-t b{display:block;color:var(--ink);font-size:14px}`
    },
    {
      id: 'testimonial-card-screenshot',
      name: 'Message screenshot',
      note: 'Raw credibility: the unedited team-chat message the client actually sent, with timestamp. Agencies and freelancers.',
      tags: ['agency', 'freelance', 'raw'],
      html: `
<figure class="tcd7">
  <div class="tcd7-win" role="img" aria-label="Chat message from Jonas Berg, Head of Growth at Pillo, Tuesday 09:42: The new onboarding is live and trial-to-paid went from 9.1% to 14.6% in the first two weeks. Drinks on me in Berlin.">
    <div class="tcd7-bar"><span></span><span></span><span></span><b>{{icon:hash}}pillo-x-studio</b></div>
    <div class="tcd7-msg">
      <span class="cl-avatar" style="--size:40px" aria-hidden="true">{{photo:f-man-2}}</span>
      <div><p class="tcd7-meta"><b>Jonas Berg</b> Head of Growth, Pillo · Tue 09:42</p>
      <p>ok the new onboarding is live and trial-to-paid went from <mark>9.1% to 14.6%</mark> in the first two weeks. drinks on me in Berlin</p>
      <span class="tcd7-react">{{icon:heart}}2 reactions</span></div>
    </div>
  </div>
  <figcaption class="tcd7-cap">{{icon:seal-check}}Shared with permission. Screenshot from our client channel, March 2026.</figcaption>
</figure>`,
      css: `
.tcd7{margin:0;max-width:480px}
.tcd7-win{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m);overflow:hidden;box-shadow:var(--shadow-2)}
.tcd7-bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:var(--surface-2);border-bottom:1px solid var(--line);font-size:13px}
.tcd7-bar span{width:10px;height:10px;border-radius:50%;background:var(--line)}
.tcd7-bar b{display:inline-flex;align-items:center;gap:2px;margin-left:8px;color:var(--ink-2);font-family:var(--font-mono);font-weight:500}
.tcd7-bar b .cl-icon{font-size:14px}
.tcd7-msg{display:flex;gap:var(--space-3);padding:var(--space-4)}
.tcd7-msg p{margin:0;font-size:15px;line-height:1.5;color:var(--ink)}
.tcd7 .tcd7-meta{font-size:13px;color:var(--ink-2);margin-bottom:2px}
.tcd7-meta b{color:var(--ink);font-size:15px;margin-right:4px}
.tcd7-msg mark{background:var(--accent-soft);color:var(--ink);padding:0 2px;border-radius:2px;font-weight:600}
.tcd7-react{display:inline-flex;align-items:center;gap:4px;margin-top:8px;padding:2px 8px;border:1px solid var(--line);border-radius:var(--radius-pill);font-size:12px;color:var(--ink-2)}
.tcd7-react .cl-icon{font-size:13px;color:var(--em)}
.tcd7-cap{display:flex;align-items:center;gap:6px;margin-top:var(--space-2);font-size:13px;color:var(--ink-2)}
.tcd7-cap .cl-icon{font-size:15px}`
    },
    {
      id: 'testimonial-card-editorial',
      name: 'Editorial pull quote',
      note: 'Typographic quote marks, hairline rules, the result as a standfirst. For brands where the quote mark belongs to the identity.',
      tags: ['editorial', 'agency', 'architecture'],
      html: `
<figure class="tcd8">
  <span class="tcd8-mark" aria-hidden="true">{{icon:quotes:fill}}</span>
  <blockquote class="tcd8-q">They found 41 m² in a flat we thought we knew by heart, and the build came in <em class="cl-mark">£6,200 under</em> the tender.</blockquote>
  <span class="cl-rule tcd8-rule" aria-hidden="true"><i></i></span>
  <figcaption class="tcd8-by">
    <span class="cl-avatar" style="--size:52px" aria-hidden="true">{{photo:f-woman-4}}</span>
    <span><strong>Clara Whitfield</strong><span>Homeowner, Victorian conversion in Hackney · completed 2025</span></span>
  </figcaption>
</figure>`,
      css: `
.tcd8{margin:0;max-width:600px;position:relative;padding-top:var(--space-7)}
.tcd8-mark{position:absolute;top:0;left:0;font-size:38px;line-height:0}
.tcd8-mark .cl-icon{color:var(--em)}
.tcd8-q{margin:0;font:var(--display-weight) clamp(22px,3vw,30px)/1.3 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.tcd8-q em{font-style:normal}
.tcd8-rule{margin:var(--space-5) 0 var(--space-4);max-width:120px}
.tcd8-by{display:flex;gap:var(--space-3);align-items:center;font-size:13px;color:var(--ink-2)}
.tcd8-by strong{display:block;font-size:15px;color:var(--ink)}`
    },
    {
      id: 'testimonial-card-segment',
      name: 'Pick your skin type',
      note: 'Similarity made interactive: the visitor picks a segment and sees the reviewer most like them, with comparable attributes. DTC skincare.',
      tags: ['DTC', 'beauty', 'personalised'],
      html: `
<section class="tcd9" aria-label="Customer stories by skin type">
  <div class="tcd9-tabs" role="group" aria-label="My skin is">
    <span class="tcd9-lbl">My skin is</span>
    <button type="button" class="tcd9-tab" aria-pressed="true" data-k="0">{{icon:sun}}Oily</button>
    <button type="button" class="tcd9-tab" aria-pressed="false" data-k="1">{{icon:drop}}Dry</button>
    <button type="button" class="tcd9-tab" aria-pressed="false" data-k="2">{{icon:leaf}}Sensitive</button>
  </div>
  <figure class="tcd9-card" data-k="0">
    <div class="cl-product tcd9-p">{{photo:p-serum|The moisturiser Jade Liu used for 8 weeks}}</div>
    <blockquote><strong>Shine gone by lunch instead of by 10am.</strong> I stopped blotting twice a day in week three.</blockquote>
    <figcaption><span class="cl-avatar" style="--size:48px" aria-hidden="true">{{photo:f-woman-1}}</span><span><b>Jade Liu, 27</b>Oily, acne-prone · used 8 weeks</span></figcaption>
  </figure>
  <figure class="tcd9-card" data-k="1" hidden>
    <div class="cl-product tcd9-p">{{photo:p-skincare-set|The day and night set Fiona Muir used for 12 weeks}}</div>
    <blockquote><strong>No more tight cheeks after the shower.</strong> One pump morning and night got me through a Glasgow winter.</blockquote>
    <figcaption><span class="cl-avatar" style="--size:48px" aria-hidden="true">{{photo:f-woman-6}}</span><span><b>Fiona Muir, 46</b>Dry, mature · used 12 weeks</span></figcaption>
  </figure>
  <figure class="tcd9-card" data-k="2" hidden>
    <div class="cl-product tcd9-p">{{photo:p-serum|The fragrance-free moisturiser Nadia Amari reordered}}</div>
    <blockquote><strong>First moisturiser in years that didn't sting.</strong> Fragrance-free was the reason I tried it; the redness easing is why I reordered.</blockquote>
    <figcaption><span class="cl-avatar" style="--size:48px" aria-hidden="true">{{photo:f-woman-8}}</span><span><b>Nadia Amari, 34</b>Sensitive, rosacea · used 10 weeks</span></figcaption>
  </figure>
</section>`,
      css: `
.tcd9{max-width:520px;display:grid;gap:var(--space-4)}
.tcd9-tabs{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-2)}
.tcd9-lbl{font-size:14px;color:var(--ink-2);margin-right:4px}
.tcd9-tab{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 18px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);cursor:pointer;font-weight:600;font-size:14px}
.tcd9-tab .cl-icon{font-size:16px;color:inherit}
.tcd9-tab:hover{border-color:var(--hairline)}
.tcd9-tab[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.tcd9-tab:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.tcd9-card{margin:0;display:grid;grid-template-columns:96px 1fr;gap:var(--space-4);padding:var(--space-5);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m)}
.tcd9-card[hidden]{display:none}
.tcd9-p{grid-row:span 2;align-self:start}
.tcd9-card figcaption,.tcd9-card blockquote{grid-column:2}
@media (max-width:420px){.tcd9-card{grid-template-columns:1fr}.tcd9-p{grid-row:auto;width:96px}.tcd9-card figcaption,.tcd9-card blockquote{grid-column:1}}
.tcd9-card blockquote{margin:0;font-size:15px;line-height:1.5;color:var(--ink-2)}
.tcd9-card strong{display:block;font:var(--display-weight) 20px/1.25 var(--font-display);color:var(--ink);margin-bottom:6px}
.tcd9-card figcaption{display:flex;gap:var(--space-3);align-items:center;font-size:13px;color:var(--ink-2)}
.tcd9-card b{display:block;font-size:15px;color:var(--ink)}`,
      js: `
const root = document.querySelector('.tcd9');
if (root) {
  const tabs = root.querySelectorAll('.tcd9-tab');
  const cards = root.querySelectorAll('.tcd9-card');
  tabs.forEach((t) => t.addEventListener('click', () => {
    tabs.forEach((x) => x.setAttribute('aria-pressed', String(x === t)));
    cards.forEach((c) => { c.hidden = c.dataset.k !== t.dataset.k; });
  }));
}`
    },
    {
      id: 'testimonial-card-checkout',
      name: 'In the checkout summary',
      note: 'One compact testimonial in the order summary, above the total: proof at the last friction point.',
      tags: ['checkout', 'e-commerce', 'subscription'],
      html: `
<aside class="tcd10" aria-label="Order summary">
  <h3 class="tcd10-h">Order summary</h3>
  <div class="tcd10-line"><span class="tcd10-ic">{{icon:package}}Weekly veg box, 2 people</span><span>£18.50</span></div>
  <div class="tcd10-line"><span class="tcd10-ic">{{icon:truck}}Delivery, Thursdays</span><span>Free</span></div>
  <figure class="tcd10-t">
    <span class="cl-avatar" style="--size:40px" aria-hidden="true">{{photo:f-man-5}}</span>
    <figcaption><q>We throw away almost nothing now. Saved about £30 a month on the supermarket shop.</q><span class="tcd10-by">{{icon:seal-check}}Oliver Bennett, subscriber since 2024 · Bath</span></figcaption>
  </figure>
  <div class="tcd10-total"><span>Total today</span><strong>£18.50</strong></div>
  <button type="button" class="cl-btn tcd10-btn">Start my first box {{icon:arrow-right:regular}}</button>
  <p class="tcd10-micro">{{icon:arrow-counter-clockwise}}Skip or cancel any week before Monday 6pm</p>
</aside>`,
      css: `
.tcd10{max-width:360px;padding:var(--space-5);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m);display:grid;gap:var(--space-3)}
.tcd10-h{margin:0;font:var(--display-weight) 18px/1.2 var(--font-display);color:var(--ink)}
.tcd10-line,.tcd10-total{display:flex;justify-content:space-between;gap:var(--space-3);font-size:14px;color:var(--ink-2);font-variant-numeric:tabular-nums}
.tcd10-t{margin:var(--space-2) 0;display:flex;gap:var(--space-3);padding:var(--space-3);background:var(--surface-2);border-radius:var(--radius-s)}
.tcd10-t figcaption{display:grid;gap:4px;font-size:12px;color:var(--ink-2)}
.tcd10-t q{font-size:14px;font-weight:600;color:var(--ink);line-height:1.4}
.tcd10-total{padding-top:var(--space-3);border-top:1px solid var(--hairline);color:var(--ink);font-size:16px}
.tcd10-total strong{font:var(--display-weight) 22px/1 var(--font-display)}
.tcd10-btn{width:100%;cursor:pointer}
.tcd10-ic{display:inline-flex;align-items:center;gap:8px}
.tcd10-ic .cl-icon{font-size:16px}
.tcd10-by{display:flex;align-items:center;gap:4px}
.tcd10-by .cl-icon{font-size:13px}
.tcd10-micro{display:flex;justify-content:center;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.tcd10-micro .cl-icon{font-size:14px}`
    }
  ]
});
