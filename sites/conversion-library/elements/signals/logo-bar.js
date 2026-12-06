CL.element({
  id: 'logo-bar',
  family: 'signals',
  name: 'Customer logo bar',
  summary: 'A quiet row of 4–6 monochrome customer logos with a "Used by" label, right under the hero CTA or peeking into section two.',
  what: 'A logo bar borrows the reputation of the companies that already pay you: the visitor reads "people like the ones I respect chose this" in under a second. It only works when the names are known to this audience. CXL found high-profile client logos remembered significantly better than low-profile ones, and called them probably the best social proof for the balance between recall and cognitive load.',
  use: [
    'B2B, SaaS and agencies with **4–6 clients the target audience recognises** (category leaders, local names, brands in the visitor\'s industry).',
    'Under the hero CTA, or as the first thing of section two peeking 40–120 px above the fold.',
    'On pricing and demo-request pages, as a reminder near the decision.'
  ],
  avoid: [
    'Your clients are unknown to the visitor: show photo testimonials or an external rating instead.',
    'You have no written permission to use the marks.',
    'You only have 2 logos: one named case study or quote does more than a thin strip.'
  ],
  placement: 'Directly below the hero CTA or as the "peek" of section two (ATF-006: 40–120 px of the next section visible at the fold). Notion shows its bar "The most ambitious companies run on Notion" at **Y 557 on a 390 px mobile**.',
  rules: [
    'Show **4–6 logos** in the primary bar. A wall of 20 turns into wallpaper; move extra names to a customers page.',
    'Monochrome logos (grey or text colour) at **20–32 px height**, normalised by **visual weight** not by height, opacity **60–80%** of a dark grey (keep ≥ 3:1 against the background), gap **32–56 px**.',
    'Add a **12–14 px label** above or to the left that says what the logos are: "Used by finance teams at", "Clients". Never leave the row unlabelled.',
    'Pick the names **this visitor knows**: lead with the biggest brands, then logos from the visitor\'s own industry or city.',
    'On mobile use **2 rows of 3** (or a 2-column grid) or a slow scroll; no fast marquee. A marquee must stop for `prefers-reduced-motion` and pause on hover.',
    'Give the bar a real accessible name: each logo as an image with the company name, or the name as text.',
    'Variants that add meaning beat bare logos: **logo + metric** ("Halden Freight · −32% onboarding time") or logo + industry caption.'
  ],
  mistakes: [
    'Unknown client logos in full colour, louder than the CTA.',
    '20 logos in a fast marquee.',
    'Logos used without permission, or of companies that only ran a free trial.',
    'No label, so the visitor cannot tell clients from partners or investors.'
  ],
  principles: [
    { id: 'SP-037', name: 'Client logos ("Chosen by…")', grade: 'C', note: 'CXL eye-tracking: high-profile client logos recalled significantly more than low-profile ones (p = 0.009).' },
    { id: 'SP-001', name: 'Social proof, general principle (Cialdini)', grade: 'B' },
    { id: 'SP-039', name: 'Similarity: "people like you"', grade: 'B', note: 'Lead with logos from the visitor\'s own industry or region.' },
    { id: 'SP-030', name: 'Popularity favours the niche (Tucker & Zhang 2011)', grade: 'B', note: 'Niche names known to the segment still work: "used by 340 dental clinics".' },
    { id: 'AU-014', name: 'Verifiability and third parties', grade: 'C', note: 'Linking a logo to its case study shows confidence even if few click.' }
  ],
  evidence: 'CXL Institute (eye-tracking + recall, 8 proof types on a HostGator page): high-profile client logos recalled more than low-profile ones (**p = 0.009**); mean time to first fixation **8.3 s** across proof types. Fogg et al. 2002 (Stanford, 2,684 people): name and reputation appear in **14.1%** of credibility comments. Both measure recall and attention, not conversion.',
  designRules: ['SP-011', 'ATF-006'],
  sources: [
    { label: 'CXL Institute, Social proof research study', url: 'https://cxl.com/research-study/social-proof/' },
    { label: 'Baymard, Ways to instill trust', url: 'https://baymard.com/research-articles/ways-to-instill-trust' }
  ],
  checklist: [
    '**4–6 logos the target audience recognises, monochrome at 60–80% opacity, with a label saying they are clients.**',
    'Bar sits under the hero CTA or peeks above the fold; 2 rows or a 2-column grid on mobile.',
    'Written permission for every mark; marquee (if any) stops for reduced motion.'
  ],
  variants: [
    {
      id: 'logo-bar-single-row',
      name: 'Single grayscale row',
      note: 'The default under-the-hero strip: label above, six monochrome marks, wraps to two rows on mobile.',
      tags: ['SaaS', 'B2B', 'under hero'],
      html: `
<section class="lb1" aria-labelledby="lb1-t">
  <p class="lb1-t" id="lb1-t">Used by operations teams at</p>
  <ul class="lb1-row">
    <li><span class="cl-logo" data-style="1">Northwind</span></li>
    <li><span class="cl-logo" data-style="4">Halden</span></li>
    <li><span class="cl-logo" data-style="2">Marlowe &amp; Co</span></li>
    <li><span class="cl-logo" data-style="7">Kestrel</span></li>
    <li><span class="cl-logo" data-style="3">Brightpath</span></li>
    <li><span class="cl-logo" data-style="6">Oakline</span></li>
  </ul>
</section>`,
      css: `
.lb1{max-width:960px}
.lb1-t{margin:0 0 18px;font-size:13px;color:var(--ink-2)}
.lb1-row{display:flex;flex-wrap:wrap;align-items:center;gap:20px clamp(28px,5vw,52px);list-style:none;margin:0;padding:0}
.lb1-row .cl-logo{color:var(--ink-2);opacity:.85}
@media (max-width:520px){.lb1-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px 12px}.lb1-row .cl-logo{font-size:15px}}
@media (max-width:400px){.lb1-row{grid-template-columns:repeat(2,minmax(0,1fr))}}`
    },
    {
      id: 'logo-bar-label-left',
      name: 'Label on the left',
      note: 'Stripe/Linear style: the label sits in its own column, divided by a hairline, so the row reads as one sentence.',
      tags: ['SaaS', 'fintech'],
      html: `
<section class="lb2" aria-label="Customers">
  <p class="lb2-t">Payroll runs on Tallyhand at <strong>1,900+</strong> European firms, including</p>
  <ul class="lb2-row">
    <li><span class="cl-logo" data-style="5">Ashgrove</span></li>
    <li><span class="cl-logo" data-style="1">Vantor</span></li>
    <li><span class="cl-logo" data-style="4">Pellam</span></li>
    <li><span class="cl-logo" data-style="8">fernhill</span></li>
    <li><span class="cl-logo" data-style="3">Quarry</span></li>
  </ul>
</section>`,
      css: `
.lb2{display:grid;grid-template-columns:minmax(180px,240px) 1fr;align-items:center;gap:20px 32px;max-width:1040px;padding:20px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.lb2-t{margin:0;padding-right:28px;border-right:1px solid var(--line);font-size:13px;line-height:1.45;color:var(--ink-2)}
.lb2-t strong{color:var(--ink)}
.lb2-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px 36px;list-style:none;margin:0;padding:0}
.lb2-row .cl-logo{color:var(--ink-2);opacity:.85}
@media (max-width:640px){.lb2{grid-template-columns:1fr}.lb2-t{padding:0;border:0}.lb2-row{justify-content:flex-start}}`
    },
    {
      id: 'logo-bar-grid',
      name: 'Bordered 2×4 grid',
      note: 'A customers section lower on the page, where 8 names are fine: hairline cells keep uneven marks aligned.',
      tags: ['B2B', 'agency', 'section'],
      html: `
<section class="lb3" aria-labelledby="lb3-h">
  <h2 class="lb3-h" id="lb3-h">Brands we have shipped Shopify Plus stores for</h2>
  <ul class="lb3-grid">
    <li><span class="cl-logo" data-style="7">Rusk</span></li>
    <li><span class="cl-logo" data-style="2">Bellwether</span></li>
    <li><span class="cl-logo" data-style="4">Omni Outdoor</span></li>
    <li><span class="cl-logo" data-style="1">Calder</span></li>
    <li><span class="cl-logo" data-style="5">Hartley Tea</span></li>
    <li><span class="cl-logo" data-style="3">Lumen Labs</span></li>
    <li><span class="cl-logo" data-style="8">softgoods</span></li>
    <li><span class="cl-logo" data-style="6">Meridian</span></li>
  </ul>
  <a class="lb3-more" href="#cases">Read the case studies {{icon:arrow-right:regular}}</a>
</section>`,
      css: `
.lb3{max-width:960px}
.lb3-h{margin:0 0 20px;font:var(--display-weight) clamp(20px,2.6vw,26px)/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.lb3-grid li:hover .cl-logo{color:var(--ink);opacity:1}
.lb3-grid{display:grid;grid-template-columns:repeat(4,1fr);list-style:none;margin:0;padding:0;border-top:1px solid var(--line);border-left:1px solid var(--line)}
.lb3-grid li{display:grid;place-items:center;min-height:96px;padding:16px;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}
.lb3-grid .cl-logo{color:var(--ink-2);opacity:.85}
.lb3-more{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin-top:8px;font-size:14px;font-weight:600;color:var(--ink)}
@media (max-width:600px){.lb3-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.lb3-grid li{min-height:76px;padding:12px 8px}.lb3-grid .cl-logo{font-size:14px}}`
    },
    {
      id: 'logo-bar-marquee',
      name: 'Slow marquee band',
      note: 'For brands with more than six known clients. 40 s per loop, pauses on hover and focus, becomes a static wrapped row with reduced motion.',
      tags: ['SaaS', 'band', 'motion'],
      bleed: true,
      html: `
<section class="lb4" aria-label="Customers">
  <p class="lb4-t">Trusted by 640 hotel groups</p>
  <div class="lb4-mask" tabindex="0" aria-label="Customer logos, scrolling slowly. Hover or focus to pause.">
    <ul class="lb4-track">
      <li><span class="cl-logo" data-style="5">The Harbour</span></li>
      <li><span class="cl-logo" data-style="4">Alpen Lodge</span></li>
      <li><span class="cl-logo" data-style="1">Corvo Hotels</span></li>
      <li><span class="cl-logo" data-style="2">Casa Ostra</span></li>
      <li><span class="cl-logo" data-style="7">Stayloft</span></li>
      <li><span class="cl-logo" data-style="3">Nordhaus</span></li>
      <li><span class="cl-logo" data-style="6">Larchwood</span></li>
      <li><span class="cl-logo" data-style="8">roomkind</span></li>
    </ul>
    <ul class="lb4-track lb4-dup" aria-hidden="true">
      <li><span class="cl-logo" data-style="5">The Harbour</span></li>
      <li><span class="cl-logo" data-style="4">Alpen Lodge</span></li>
      <li><span class="cl-logo" data-style="1">Corvo Hotels</span></li>
      <li><span class="cl-logo" data-style="2">Casa Ostra</span></li>
      <li><span class="cl-logo" data-style="7">Stayloft</span></li>
      <li><span class="cl-logo" data-style="3">Nordhaus</span></li>
      <li><span class="cl-logo" data-style="6">Larchwood</span></li>
      <li><span class="cl-logo" data-style="8">roomkind</span></li>
    </ul>
  </div>
</section>`,
      css: `
.lb4{padding:28px 0;background:var(--surface-2)}
.lb4-t{margin:0 24px 16px;font-size:13px;color:var(--ink-2);text-align:center}
.lb4-mask{display:flex;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.lb4-mask:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
.lb4-track{display:flex;flex:none;align-items:center;gap:56px;list-style:none;margin:0;padding:6px 28px;animation:lb4-roll 40s linear infinite}
.lb4-track .cl-logo{color:var(--ink-2);opacity:.9}
.lb4-mask:hover .lb4-track,.lb4-mask:focus-within .lb4-track{animation-play-state:paused}
@keyframes lb4-roll{to{transform:translateX(-100%)}}
@media (prefers-reduced-motion:reduce){
  .lb4-mask{-webkit-mask-image:none;mask-image:none;justify-content:center}
  .lb4-track{animation:none;flex-wrap:wrap;justify-content:center;flex:1;gap:20px 40px}
  .lb4-dup{display:none}
}`
    },
    {
      id: 'logo-bar-with-metric',
      name: 'Logo + result metric',
      note: 'Each logo carries the outcome it got. Turns a passive strip into four micro case studies; link each to its story.',
      tags: ['B2B', 'SaaS', 'case study'],
      html: `
<section class="lb5" aria-labelledby="lb5-t">
  <p class="lb5-t" id="lb5-t">What customers measured after switching</p>
  <ul class="lb5-row">
    <li class="cl-spot"><a href="#case-halden"><span class="cl-logo" data-style="4">Halden</span><span class="lb5-m"><strong class="cl-tnum">{{icon:trend-down}}−32%</strong> onboarding time</span></a></li>
    <li class="cl-spot"><a href="#case-vantor"><span class="cl-logo" data-style="1">Vantor</span><span class="lb5-m"><strong class="cl-tnum">{{icon:trend-up}}2.4×</strong> tickets per agent</span></a></li>
    <li class="cl-spot"><a href="#case-ashgrove"><span class="cl-logo" data-style="5">Ashgrove</span><span class="lb5-m"><strong class="cl-tnum">{{icon:clock}}11 h</strong> saved per week</span></a></li>
    <li class="cl-spot"><a href="#case-quarry"><span class="cl-logo" data-style="3">Quarry</span><span class="lb5-m"><strong class="cl-tnum">{{icon:currency-eur}}€48k</strong> tooling cut in year one</span></a></li>
  </ul>
</section>`,
      css: `
.lb5{max-width:1000px}
.lb5-t{margin:0 0 14px;font-size:13px;color:var(--ink-2)}
.lb5-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0;list-style:none;margin:0;padding:0}
.lb5-row li{border-left:1px solid var(--line)}
.lb5-row a{display:grid;gap:12px;padding:14px 20px;min-height:44px;color:var(--ink);text-decoration:none}
.lb5-row a:hover .lb5-m{text-decoration:underline}
.lb5-row a:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.lb5-row .cl-logo{color:var(--ink-2);font-size:18px}
.lb5-m{font-size:14px;color:var(--ink-2)}
.lb5-m strong{display:flex;align-items:center;gap:6px;font:var(--display-weight) 24px/1.1 var(--font-display);color:var(--ink);letter-spacing:-.02em}
.lb5-m strong .cl-icon{font-size:20px;color:var(--em)}`
    },
    {
      id: 'logo-bar-hero-bottom',
      name: 'Inside the hero, at the fold',
      note: 'The Notion move: the bar is the last line of the hero so it peeks above the fold and signals there is more below.',
      tags: ['SaaS', 'hero', 'above the fold'],
      bleed: true,
      html: `
<section class="lb6 cl-glow">
  <div class="lb6-in">
    <h2 class="lb6-h">Field service scheduling your dispatchers will <span class="cl-mark">actually keep open</span></h2>
    <p class="lb6-sub">Plan 300 jobs a day across vans, skills and postcodes. Live in two weeks.</p>
    <a class="cl-btn lb6-btn" href="#trial">Start a 14-day trial {{icon:arrow-right:regular}}</a>
    <div class="lb6-bar">
      <p>Running 2.1 million jobs a year for</p>
      <ul>
        <li><span class="cl-logo" data-style="7">Fixwell</span></li>
        <li><span class="cl-logo" data-style="1">Brennan Gas</span></li>
        <li><span class="cl-logo" data-style="4">Coolcare</span></li>
        <li><span class="cl-logo" data-style="2">Aldridge</span></li>
        <li><span class="cl-logo" data-style="6">Pipeline</span></li>
      </ul>
    </div>
  </div>
</section>`,
      css: `
.lb6{background:var(--accent-soft);padding:clamp(40px,7vw,72px) 24px 0}
.lb6-in{max-width:1040px;margin:0 auto}
.lb6-h{max-width:720px;margin:0;font:var(--display-weight) clamp(30px,4.6vw,52px)/1.04 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.lb6-sub{max-width:520px;margin:16px 0 24px;font-size:17px;color:var(--ink-2)}
.lb6-bar{display:flex;flex-wrap:wrap;align-items:center;gap:14px 32px;margin-top:clamp(40px,6vw,64px);padding:22px 0 26px;border-top:1px solid var(--hairline)}
.lb6-bar p{margin:0;font-size:13px;color:var(--ink-2)}
.lb6-bar ul{display:flex;flex-wrap:wrap;align-items:center;gap:16px 36px;list-style:none;margin:0;padding:0}
.lb6-bar .cl-logo{color:var(--ink-2);opacity:.75;font-size:18px}`
    },
    {
      id: 'logo-bar-card-wall',
      name: 'Logo cards with a one-line quote',
      note: 'Halfway between a logo bar and testimonials: the logo identifies, the line and the name make it credible.',
      tags: ['agency', 'B2B', 'section'],
      html: `
<section class="lb7" aria-labelledby="lb7-h">
  <h2 class="lb7-h" id="lb7-h">Clients who came back for a second project</h2>
  <div class="lb7-wall">
    <figure class="cl-spot cl-feature"><span class="cl-logo" data-style="5">Hartley Tea</span><blockquote>{{icon:quotes:fill}}"Subscriptions went from 9% to 21% of orders in one quarter."</blockquote><figcaption><span class="cl-avatar">{{photo:f-woman-5|Priya Nair, Head of E-commerce at Hartley Tea}}</span>Priya Nair, Head of E-commerce</figcaption></figure>
    <figure class="cl-spot"><span class="cl-logo" data-style="7">Rusk</span><blockquote>{{icon:quotes:fill}}"The only agency that showed up with our churn data already read."</blockquote><figcaption><span class="cl-avatar">{{photo:f-man-4|Tom Ellery, founder of Rusk}}</span>Tom Ellery, Founder</figcaption></figure>
    <figure class="cl-spot"><span class="cl-logo" data-style="2">Bellwether</span><blockquote>{{icon:quotes:fill}}"Checkout rebuilt in five weeks, zero downtime on Black Friday."</blockquote><figcaption><span class="cl-avatar">{{photo:f-woman-2|Sara Lind, CTO at Bellwether}}</span>Sara Lind, CTO</figcaption></figure>
  </div>
</section>`,
      css: `
.lb7{max-width:1000px}
.lb7-h{margin:0 0 20px;font:var(--display-weight) clamp(20px,2.6vw,26px)/1.2 var(--font-display);color:var(--ink)}
.lb7-wall{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.lb7-wall figure{display:grid;align-content:start;gap:12px;margin:0;padding:20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.lb7-wall .cl-logo{color:var(--ink-2);font-size:18px}
.lb7-wall blockquote{margin:0;font-size:15px;line-height:1.45;color:var(--ink)}
.lb7-wall blockquote .cl-icon{display:block;margin-bottom:8px;font-size:20px;color:var(--em)}
.lb7-wall figcaption{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--ink-2)}
.lb7-wall .cl-avatar{--size:32px}`
    },
    {
      id: 'logo-bar-dark-band',
      name: 'Inverted band',
      note: 'A full-width band in the ink colour between two light sections; logos in paper tone at 70%. Inverts again in dark skins.',
      tags: ['SaaS', 'band', 'B2B'],
      bleed: true,
      html: `
<section class="lb8 cl-glow" aria-label="Customers">
  <div class="lb8-in">
    <p class="lb8-t">{{icon:shield-check}}<span><strong>Security reviews passed</strong> at 30 regulated companies, including</span></p>
    <ul class="lb8-row">
      <li><span class="cl-logo" data-style="4">Crestbank</span></li>
      <li><span class="cl-logo" data-style="5">Whitmore Life</span></li>
      <li><span class="cl-logo" data-style="1">Polaris Health</span></li>
      <li><span class="cl-logo" data-style="3">Ledgerline</span></li>
      <li><span class="cl-logo" data-style="7">Avant</span></li>
    </ul>
  </div>
</section>`,
      css: `
.lb8{background:var(--ink);color:var(--paper);padding:32px 24px}
.lb8-in{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px 40px;max-width:1100px;margin:0 auto}
.lb8-t{display:flex;gap:10px;align-items:flex-start;margin:0;max-width:290px;font-size:14px;line-height:1.45;color:color-mix(in oklch,var(--paper) 78%,transparent)}
.lb8-t strong{color:var(--paper)}
.lb8-t .cl-icon{font-size:24px;color:var(--paper)}
.lb8-row{display:flex;flex-wrap:wrap;align-items:center;gap:18px 44px;list-style:none;margin:0;padding:0}
.lb8-row .cl-logo{color:var(--paper);opacity:.72}`
    },
    {
      id: 'logo-bar-mobile-two-col',
      name: 'Mobile 2-column grid',
      note: 'Mobile-first block: six logos in a 2×3 grid with even cells, no wrapping surprises, fits 320 px.',
      tags: ['mobile', 'DTC', 'B2B'],
      html: `
<section class="lb9" aria-labelledby="lb9-t">
  <p class="lb9-t" id="lb9-t">{{icon:storefront}}<span>Stocked by <b class="cl-tnum">420</b> independent shops, including</span></p>
  <ul class="lb9-grid">
    <li><span class="cl-logo" data-style="2">Pemberton's</span></li>
    <li><span class="cl-logo" data-style="4">Field Store</span></li>
    <li><span class="cl-logo" data-style="8">goodpantry</span></li>
    <li><span class="cl-logo" data-style="5">Mill Lane</span></li>
    <li><span class="cl-logo" data-style="1">Norrland</span></li>
    <li><span class="cl-logo" data-style="7">Grocer 9</span></li>
  </ul>
</section>`,
      css: `
.lb9{max-width:380px;padding:clamp(12px,4vw,20px);border-radius:var(--radius-l);background:var(--surface)}
.lb9-t{display:flex;align-items:center;gap:8px;margin:0 0 14px;font-size:13px;color:var(--ink-2)}
.lb9-t b{color:var(--ink)}
.lb9-t .cl-icon{font-size:18px}
.lb9-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;list-style:none;margin:0;padding:0}
.lb9-grid li{display:grid;place-items:center;min-height:64px;padding:8px;border-radius:var(--radius-s);background:var(--surface-2)}
.lb9-grid .cl-logo{font-size:15px;color:var(--ink-2);opacity:.9}`
    },
    {
      id: 'logo-bar-industry-captions',
      name: 'Logo + industry caption',
      note: 'Similarity made explicit: each mark says the sector, so a clinic owner spots "another clinic" in one glance.',
      tags: ['vertical SaaS', 'services'],
      html: `
<section class="lb10" aria-labelledby="lb10-t">
  <p class="lb10-t" id="lb10-t">Booking software for appointment businesses, used by</p>
  <ul class="lb10-row">
    <li><span class="cl-logo" data-style="1">Motus Physio</span><span class="lb10-c">{{icon:person-simple-run}}Physiotherapy · 6 clinics</span></li>
    <li><span class="cl-logo" data-style="5">Harrow Dental</span><span class="lb10-c">{{icon:tooth}}Dental · Leeds</span></li>
    <li><span class="cl-logo" data-style="8">clipjoint</span><span class="lb10-c">{{icon:scissors}}Barbers · 14 chairs</span></li>
    <li><span class="cl-logo" data-style="4">Kinvara</span><span class="lb10-c">{{icon:paw-print}}Veterinary · 3 sites</span></li>
    <li><span class="cl-logo" data-style="2">Studio Fenn</span><span class="lb10-c">{{icon:person-simple-tai-chi}}Pilates · Bristol</span></li>
  </ul>
</section>`,
      css: `
.lb10{max-width:1040px}
.lb10-t{margin:0 0 18px;font-size:13px;color:var(--ink-2)}
.lb10-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:20px 28px;list-style:none;margin:0;padding:0}
.lb10-row li{display:grid;gap:8px;padding-top:14px;border-top:1px solid var(--hairline)}
.lb10-row .cl-logo{font-size:18px;color:var(--ink-2)}
.lb10-c .cl-icon{font-size:15px}
.lb10-c{display:flex;align-items:center;gap:6px;font:500 11px/1.3 var(--font-mono);text-transform:uppercase;letter-spacing:.06em;color:var(--ink-2)}`
    }
  ]
});
