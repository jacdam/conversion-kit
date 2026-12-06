CL.element({
  id: 'press-bar',
  family: 'signals',
  name: 'Press bar ("As seen in")',
  summary: 'A row of 3–5 media mastheads that covered you, or a short quote from one of them, placed under the hero or near the first CTA.',
  what: 'A press bar lends the authority of an editor who chose to write about you. It answers "is this real and known?" for visitors who have never heard of the brand. CXL found press mentions among the most remembered proof types, and logo-only press bars slightly better recalled than logos with quotes (p = 0.0953, not significant), while quotes hold attention longer.',
  use: [
    'Consumer brands, authors, founders and local businesses with **real editorial coverage** the audience reads.',
    'Young or unknown brands: Berger et al. found even a negative NYT review raised sales for low-awareness authors.',
    'Local lead gen: a regional paper or radio station the visitor knows beats a national title they do not.'
  ],
  avoid: [
    'The "coverage" is a paid press release, a sponsored post or a one-line mention: if discovered, it destroys credibility.',
    'Technical B2B, where client logos (see `logo-bar`) carry more weight than media.',
    'You would need 15 obscure titles to fill the row: show 3 strong ones or none.'
  ],
  placement: 'Under the hero or next to the first CTA, as a thin strip (labels **12–14 px**, mastheads **20–32 px** tall). Quote cards go mid-page near the offer; award badges go where the doubt arises (pricing, booking).',
  rules: [
    'Show **3–5 mastheads** the visitor recognises; better 3 relevant titles than 15 unknown ones.',
    'Label it as press, not clients: "As featured in", "Written about in". Add the **year** when coverage is older than 12 months.',
    'Link each masthead to the **actual article** (or an archived copy). Verifiability is the point, even if few click.',
    'Monochrome mastheads at **60–80% opacity**, normalised by visual weight; never brighter than the CTA.',
    'If you add a quote, keep it to **one line (≤ 20 words)** from the article, attributed to the publication and ideally the writer.',
    'Awards need **name, year, awarding body and category** ("Best Small Hotel, Coast Awards 2025"), never a generic laurel.',
    'At most **3 award badges** together: too many seals lower completion (Ozpolat et al.).'
  ],
  mistakes: [
    'Paid placements or "featured on" a site that accepts any press release.',
    'Mastheads of outlets that only reprinted a wire story.',
    'Generic laurels with "Award winning" and no award name.',
    'Logos mixed with client logos under one unclear label.'
  ],
  dp: 'Implying coverage that did not happen (a TV logo because you bought an ad slot, "as seen on" for a press release) is a misleading claim under EU UCPD Annex I and UK DMCC, and the FTC treats fake endorsements as deceptive.',
  principles: [
    { id: 'SP-048', name: 'Media mentions ("As seen in…")', grade: 'C', note: 'CXL: logo-only press recalled moderately more than logos + quotes (p = 0.0953).' },
    { id: 'AU-003', name: '"As seen in" / media logos', grade: 'D', note: 'No public test with numbers; rests on Stanford credibility guidelines 1 and 3.' },
    { id: 'AU-004', name: 'Awards and certifications', grade: 'B', note: 'Seals help small unknown sellers most; too many lower completion.' },
    { id: 'SP-021', name: 'Negative publicity that helps unknown products', grade: 'B', note: 'Berger, Sorensen & Rasmussen 2010: a negative NYT review raised sales for low-awareness authors.' },
    { id: 'AU-014', name: 'Verifiability and third parties', grade: 'C' }
  ],
  evidence: 'CXL Institute: press mentions among the most recalled proof; logo-only recall moderately higher than logos + quotes (**p = 0.0953**), quotes hold attention longer. Fogg et al. 2002: name/reputation in **14.1%** of 2,440 credibility comments. Ozpolat et al.: field experiment on **250,000+ transactions** in 493 retailers, a seal raises completion, too many lower it.',
  designRules: ['SP-011'],
  sources: [
    { label: 'CXL Institute, Social proof research study', url: 'https://cxl.com/research-study/social-proof/' },
    { label: 'Baymard, Ways to instill trust', url: 'https://baymard.com/research-articles/ways-to-instill-trust' },
    { label: 'Stanford Web Credibility Guidelines', url: 'https://credibility.stanford.edu/guidelines/index.html' }
  ],
  checklist: [
    '**Only real editorial coverage, 3–5 mastheads, each linked to the article.**',
    'Label says press, with year when older than 12 months.',
    'Awards show name, year, body and category; 3 badges maximum.'
  ],
  variants: [
    {
      id: 'press-bar-strip',
      name: 'Classic "As featured in" strip',
      note: 'The DTC default under the hero: small label, four mastheads, each one a link to the article.',
      tags: ['DTC', 'consumer', 'under hero'],
      html: `
<section class="pb1" aria-labelledby="pb1-t">
  <p class="pb1-t" id="pb1-t">As featured in</p>
  <ul class="pb1-row">
    <li><a href="#article-1" aria-label="The Morning Ledger article"><span class="cl-logo" data-style="5">The Morning Ledger</span></a></li>
    <li><a href="#article-2" aria-label="Kitchen Weekly article"><span class="cl-logo" data-style="4">Kitchen Weekly</span></a></li>
    <li><a href="#article-3" aria-label="Brightside Magazine article"><span class="cl-logo" data-style="2">Brightside</span></a></li>
    <li><a href="#article-4" aria-label="Metro Food article"><span class="cl-logo" data-style="7">METRO FOOD</span></a></li>
  </ul>
</section>`,
      css: `
.pb1{display:flex;flex-wrap:wrap;align-items:center;gap:14px 36px;max-width:960px}
.pb1-t{margin:0;font:600 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.12em;color:var(--ink-2)}
.pb1-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 36px;list-style:none;margin:0;padding:0}
.pb1-row a{display:inline-flex;align-items:center;min-height:44px;text-decoration:none}
.pb1-row .cl-logo{color:var(--ink-2);opacity:.85;transition:opacity .2s var(--ease-out)}
.pb1-row a:hover .cl-logo,.pb1-row a:focus-visible .cl-logo{opacity:1;color:var(--ink)}
.pb1-row a:focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:2px}`
    },
    {
      id: 'press-bar-serif-mastheads',
      name: 'Serif mastheads, newspaper rule',
      note: 'Editorial brands and authors: mastheads set like a newspaper front, between double rules, with the year under each.',
      tags: ['author', 'editorial', 'books'],
      html: `
<section class="pb2" aria-labelledby="pb2-t">
  <p class="pb2-t" id="pb2-t">Reviewed in</p>
  <ul class="pb2-row">
    <li><a href="#review-1"><span class="pb2-m">The Northern Review</span><span class="pb2-y">{{icon:calendar-blank}}March 2025</span></a></li>
    <li><a href="#review-2"><span class="pb2-m">Saturday Courier</span><span class="pb2-y">{{icon:medal}}Books of the year 2024</span></a></li>
    <li><a href="#review-3"><span class="pb2-m">The Quarterly</span><span class="pb2-y">{{icon:calendar-blank}}January 2025</span></a></li>
  </ul>
</section>`,
      css: `
.pb2{max-width:880px;padding:14px 0;border-top:3px double var(--hairline);border-bottom:1px solid var(--hairline)}
.pb2-t{margin:0 0 10px;font:600 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.14em;color:var(--ink-2);text-align:center}
.pb2-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));list-style:none;margin:0;padding:0}
.pb2-row li+li{border-left:1px solid var(--line)}
.pb2-row a{display:grid;justify-items:center;gap:6px;padding:10px 16px;min-height:44px;color:var(--ink);text-decoration:none;text-align:center}
.pb2-row a:hover .pb2-m{text-decoration:underline;text-underline-offset:4px}
.pb2-row a:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.pb2-m{font:var(--display-weight) clamp(20px,2.4vw,26px)/1.05 var(--font-display);letter-spacing:var(--display-tracking)}
.pb2-y{display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--ink-2)}
.pb2-y .cl-icon{font-size:14px}
@media (max-width:640px){.pb2-row li+li{border-left:0;border-top:1px solid var(--line)}}`
    },
    {
      id: 'press-bar-quote-cards',
      name: 'Press quote cards',
      note: 'Three short pull quotes, each with masthead, writer and date. Holds attention longer than logos; use mid-page near the offer.',
      tags: ['consumer', 'hospitality', 'section'],
      html: `
<section class="pb3" aria-labelledby="pb3-h">
  <h2 class="pb3-h" id="pb3-h">What the critics wrote</h2>
  <div class="pb3-grid">
    <figure class="cl-spot"><blockquote>{{icon:quotes:fill}}"The best bowl of ramen we ate north of the river this year."</blockquote><figcaption><span class="cl-logo" data-style="5">City Eater</span><span>Jo Marsh · Oct 2025</span></figcaption></figure>
    <figure class="cl-spot"><blockquote>{{icon:quotes:fill}}"Twelve seats, no reservations, and worth every minute of the queue."</blockquote><figcaption><span class="cl-logo" data-style="4">Late Edition</span><span>Ravi Patel · Aug 2025</span></figcaption></figure>
    <figure class="cl-spot"><blockquote>{{icon:quotes:fill}}"A broth that has clearly been simmering since before lunch."</blockquote><figcaption><span class="cl-logo" data-style="2">The Table</span><span>Anna Kerr · May 2025</span></figcaption></figure>
  </div>
</section>`,
      css: `
.pb3{max-width:1000px}
.pb3-h{margin:0 0 20px;font:var(--display-weight) clamp(22px,2.8vw,28px)/1.15 var(--font-display);color:var(--ink)}
.pb3-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.pb3-grid figure{display:grid;align-content:space-between;gap:20px;margin:0;padding:22px;border-radius:var(--radius-m);background:var(--surface);border:1px solid var(--line)}
.pb3-grid blockquote{margin:0;font:var(--display-weight) 18px/1.35 var(--font-display);letter-spacing:-.01em;color:var(--ink)}
.pb3-grid blockquote .cl-icon{display:block;margin-bottom:10px;font-size:22px;color:var(--em)}
.pb3-grid figcaption{display:grid;gap:6px;font-size:12px;color:var(--ink-2)}
.pb3-grid .cl-logo{font-size:17px;color:var(--ink-2)}`
    },
    {
      id: 'press-bar-single-quote',
      name: 'One big pull quote',
      note: 'When one outlet matters more than all the rest: the quote becomes a section, the masthead its signature.',
      tags: ['founder', 'course', 'editorial'],
      bleed: true,
      html: `
<section class="pb4 cl-glow">
  <figure class="pb4-in">
    <blockquote class="pb4-q">"Hollis has done for household budgeting what the couch-to-5k did for running: <span class="cl-mark">made the first week easy enough that people stay</span>."</blockquote>
    <figcaption class="pb4-by"><span class="cl-logo" data-style="5">The Weekend Standard</span><span>Personal finance column, 12 April 2025 · <a href="#article">Read the piece {{icon:arrow-right:regular}}</a></span></figcaption>
  </figure>
</section>`,
      css: `
.pb4{padding:clamp(40px,7vw,80px) 24px;background:var(--surface-2)}
.pb4-in{max-width:820px;margin:0 auto}
.pb4-q{margin:0;font:var(--display-weight) clamp(22px,3.4vw,36px)/1.22 var(--font-display);letter-spacing:-.02em;color:var(--ink);text-wrap:balance}
.pb4-q::before{content:"";display:block;width:48px;height:2px;margin-bottom:24px;background:var(--em)}
.pb4-by{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin-top:24px;font-size:14px;color:var(--ink-2)}
.pb4-by .cl-logo{color:var(--ink)}
.pb4-by a{color:var(--ink);font-weight:600;display:inline-flex;align-items:center;gap:6px;min-height:44px}`
    },
    {
      id: 'press-bar-awards',
      name: 'Award badges',
      note: 'Three named awards with year and body, drawn as simple outlined seals. Fits hotels, restaurants, local services.',
      tags: ['hospitality', 'local', 'awards'],
      html: `
<ul class="pb5" aria-label="Awards">
  <li class="pb5-b">{{icon:trophy}}<span class="pb5-y cl-tnum">2025</span><span class="pb5-n">Best Small Hotel</span><span class="pb5-o">Coastline Travel Awards</span></li>
  <li class="pb5-b">{{icon:leaf}}<span class="pb5-y cl-tnum">2024</span><span class="pb5-n">Green Key certified</span><span class="pb5-o">Foundation for Env. Education</span></li>
  <li class="pb5-b">{{icon:medal}}<span class="pb5-y cl-tnum">2024</span><span class="pb5-n">Breakfast of the Year</span><span class="pb5-o">South West Food Guide</span></li>
</ul>`,
      css: `
.pb5{display:flex;flex-wrap:wrap;gap:16px;list-style:none;margin:0;padding:0}
.pb5-b{display:grid;justify-items:center;align-content:center;gap:4px;width:160px;height:160px;padding:18px;border-radius:50%;border:1px solid var(--hairline);background:var(--surface);box-shadow:inset 0 0 0 5px var(--surface),inset 0 0 0 6px var(--line);text-align:center;color:var(--ink)}
.pb5-b > .cl-icon{font-size:24px;color:var(--em);margin-bottom:2px}
.pb5-y{font:700 12px/1 var(--font-mono);letter-spacing:.1em;color:var(--ink-2)}
.pb5-n{font:var(--display-weight) 15px/1.15 var(--font-display);letter-spacing:-.01em}
.pb5-o{font-size:11px;line-height:1.25;color:var(--ink-2)}
@media (max-width:420px){.pb5-b{width:140px;height:140px;padding:14px}.pb5-b > .cl-icon{font-size:20px}}`
    },
    {
      id: 'press-bar-near-cta',
      name: 'Glued to the CTA',
      note: 'For a book or course landing: two mastheads in one line under the button, the last reassurance before the click.',
      tags: ['info product', 'book', 'CTA'],
      html: `
<div class="pb6">
  <a class="cl-btn pb6-btn" href="#order">Order the book · £14.99 {{icon:arrow-right:regular}}</a>
  <p class="pb6-p">Recommended by <a href="#a1"><span class="cl-logo" data-style="5">The Ledger</span></a> and <a href="#a2"><span class="cl-logo" data-style="4">Founders Radio</span></a></p>
</div>`,
      css: `
.pb6{display:inline-grid;gap:12px;justify-items:start}
.pb6-p{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;margin:0;font-size:13px;color:var(--ink-2)}
.pb6-p a{display:inline-flex;align-items:center;min-height:32px;text-decoration:none}
.pb6-p .cl-logo{font-size:15px;color:var(--ink-2)}
.pb6-p a:hover .cl-logo{color:var(--ink)}`
    },
    {
      id: 'press-bar-tv-radio',
      name: 'Broadcast with episode',
      note: 'TV, radio and podcasts: say which show and episode, because "as seen on TV" with no programme reads as invented.',
      tags: ['founder', 'coach', 'media'],
      html: `
<section class="pb7" aria-labelledby="pb7-t">
  <p class="pb7-t" id="pb7-t">Heard and seen on</p>
  <ul class="pb7-list">
    <li><span class="pb7-k">{{icon:radio}}Radio</span><span class="pb7-s">Money Hour, Westside FM</span><a href="#ep">{{icon:play-circle}}Ep. 212 · 9 min</a></li>
    <li><span class="pb7-k">{{icon:television-simple}}TV</span><span class="pb7-s">Small Business Live, Channel North</span><a href="#clip">{{icon:play-circle}}Clip · Feb 2025</a></li>
    <li><span class="pb7-k">{{icon:microphone}}Podcast</span><span class="pb7-s">The Bootstrapped Show</span><a href="#pod">{{icon:play-circle}}Ep. 88 · 41 min</a></li>
  </ul>
</section>`,
      css: `
.pb7{max-width:680px}
.pb7-t{margin:0 0 10px;font-size:13px;color:var(--ink-2)}
.pb7-list{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
.pb7-list li{display:grid;grid-template-columns:104px 1fr auto;align-items:center;gap:6px 16px;padding:10px 0;border-bottom:1px solid var(--line)}
.pb7-k{display:inline-flex;align-items:center;gap:8px;font:600 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.1em;color:var(--ink-2)}
.pb7-s{font-weight:600;color:var(--ink)}
.pb7-k .cl-icon{font-size:18px}
.pb7-list a{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-size:13px;color:var(--ink-2)}
.pb7-list a .cl-icon{font-size:18px}
.pb7-list a:hover{color:var(--ink)}
@media (max-width:520px){.pb7-list li{grid-template-columns:1fr}.pb7-list a{min-height:32px}}`
    },
    {
      id: 'press-bar-local-paper',
      name: 'Local press clipping',
      note: 'Local lead gen: one regional article as a clipped card with headline and date. A local paper beats a national title here.',
      tags: ['local', 'trades', 'services'],
      html: `
<a class="pb8 cl-spot" href="#article">
  <span class="pb8-src"><span class="cl-logo" data-style="5">Harrogate Gazette</span><span>14 June 2025</span></span>
  <span class="pb8-h">"Plumber who answers the phone at 7 a.m." wins Trader of the Year</span>
  <span class="pb8-more">{{icon:newspaper}}Read the article</span>
</a>`,
      css: `
.pb8{display:grid;gap:10px;max-width:420px;padding:20px 22px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);text-decoration:none;box-shadow:var(--shadow-1);transform:rotate(-.6deg)}
.pb8:hover{box-shadow:var(--shadow-2)}
.pb8:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.pb8-src{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px 12px;padding-bottom:10px;border-bottom:1px solid var(--line);font-size:12px;color:var(--ink-2)}
.pb8-src .cl-logo{color:var(--ink);font-size:20px}
.pb8-h{font:var(--display-weight) 20px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.pb8-more{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;text-decoration:underline;text-underline-offset:3px}
@media (prefers-reduced-motion:reduce){.pb8{transform:none}}`
    },
    {
      id: 'press-bar-dark-band',
      name: 'Inverted press band',
      note: 'A full-width ink band right after the hero; mastheads in paper tone. Good between a photo hero and a light section.',
      tags: ['DTC', 'band'],
      bleed: true,
      html: `
<section class="pb9 cl-glow" aria-labelledby="pb9-t">
  <div class="pb9-in">
    <p class="pb9-t" id="pb9-t">Written about in</p>
    <ul class="pb9-row">
      <li><span class="cl-logo" data-style="5">The Morning Ledger</span></li>
      <li><span class="cl-logo" data-style="7">OUTDOOR MONTHLY</span></li>
      <li><span class="cl-logo" data-style="2">Wanderlist</span></li>
      <li><span class="cl-logo" data-style="4">Gear Patrol North</span></li>
    </ul>
  </div>
</section>`,
      css: `
.pb9{background:var(--ink);padding:26px 24px}
.pb9-in{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px 44px;max-width:1100px;margin:0 auto}
.pb9-t{margin:0;font:600 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.14em;color:color-mix(in oklch,var(--paper) 72%,transparent)}
.pb9-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 40px;list-style:none;margin:0;padding:0}
.pb9-row .cl-logo{color:var(--paper);opacity:.75}`
    },
    {
      id: 'press-bar-masthead-quote-row',
      name: 'Masthead + 5-word line',
      note: 'Compromise for a hero: each masthead gets a tiny verdict under it. Short enough not to slow the scan.',
      tags: ['DTC', 'skincare', 'hero'],
      html: `
<ul class="pb10" aria-label="Press">
  <li><span class="cl-logo" data-style="2">Glow Report</span><q>Best mineral SPF of 2025</q></li>
  <li><span class="cl-logo" data-style="4">Skin Desk</span><q>No white cast, finally</q></li>
  <li><span class="cl-logo" data-style="5">The Ledger Style</span><q>A cult product, deservedly</q></li>
  <li><span class="cl-logo" data-style="8">dermwire</span><q>Gentle enough for rosacea</q></li>
</ul>`,
      css: `
.pb10{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:20px;max-width:960px;list-style:none;margin:0;padding:0}
.pb10 li{display:grid;justify-items:center;gap:8px;text-align:center}
.pb10 .cl-logo{font-size:18px;color:var(--ink-2)}
.pb10 q{font-size:13px;line-height:1.35;color:var(--ink-2);font-style:italic}`
    }
  ]
});
