CL.element({
  id: 'review-wall',
  family: 'reviews',
  name: 'Review wall (wall of love)',
  summary: 'A full section of many real reviews and posts at once: masonry, tweet-style cards, slow marquee rows, topic filters or a featured review over a grid.',
  what: 'Where a single review proves one person was happy, a wall proves volume: dozens of named people, in their own words, often linking to the original post. It reads as "everyone says X", which is the consensus signal BrightLocal found matters most (56%). It works best just before the pricing or the final CTA, or as a dedicated /love page linked from the hero.',
  use: [
    'SaaS, creators, courses and DTC brands with dozens of public posts, tweets, emails or reviews.',
    'Before the pricing table or the final CTA, or as a dedicated `/love` page.',
    'When many reviews repeat the same key benefit in different words.'
  ],
  avoid: [
    'Fewer than about 12 real items: use 2–3 strong testimonials near the CTA instead.',
    'As the only proof, far from any button: the strongest one must still sit next to the CTA.',
    'Twelve identical "Great product!" cards: a wall of vague praise does damage.'
  ],
  placement: 'A full-width section **before pricing or the final CTA**, or a `/love` page linked from the hero and the price. Cards in **3–4 columns** desktop, **1–2** on mobile, each with **name, photo or handle, date and source link**.',
  rules: [
    'Every item has a **real name, a photo or handle, a date and a link to the original** post or review.',
    'Mix sources (X, LinkedIn, email, Google, Trustpilot) and label each one; never reword a quote.',
    'Lead with **specific outcomes** ("cut month-end close from 6 days to 2") over generic praise.',
    'Group or filter by topic so the repeated benefit reads as consensus: "38 people mention onboarding".',
    'Keep at least **one critical or mixed review** in view; an all-5-star wall reads as curated.',
    'Marquee rows scroll **slowly**, pause on hover and focus, and become a **static grid** under `prefers-reduced-motion`.',
    'Cap the first view at **9–12 items** with a "Show more" button; do not load 200 cards at once.',
    'Put a CTA directly under the wall: the proof must lead somewhere.'
  ],
  mistakes: [
    'Anonymous initials or stock avatars on the cards.',
    'Fast, endless marquees that cannot be paused or read.',
    'The same testimonials reused across products or other sites.',
    'A wall at the bottom of the page with no CTA after it.'
  ],
  principles: [
    { id: 'SP-054', name: '"Wall of love" (testimonial wall)', grade: 'D', note: 'No verified public numbers; the Rollbar test result is members-only on GoodUI.' },
    { id: 'SP-024', name: 'Sentiment consistency and handling dissent', grade: 'C', note: 'BrightLocal 2026: "confirmed by other reviews with similar sentiment" is the top trust factor (56%).' },
    { id: 'SP-055', name: 'Testimonial with name, photo and role', grade: 'C', note: 'CXL: testimonials with photos remembered significantly better (p = 0.0035).' },
    { id: 'SP-059', name: 'Authenticity against fake proof', grade: 'B', note: 'Full names, real photos, links to profiles; avoid identical testimonials across sites.' },
    { id: 'SP-039', name: 'Similarity: "people like you"', grade: 'B', note: 'Segment the wall by persona or industry so visitors find someone like them.' }
  ],
  evidence: 'There is **no verified public A/B number** for walls of love (SP-054, grade D). Supporting data: BrightLocal 2026, the top trust factor in a review is consistency with other reviews (**56%**); CXL eye-tracking, testimonials with photos are remembered significantly better (**p = 0.0035**); WikiJob (VWO), testimonials near the purchase **+34%**, lower on the page no detectable effect.',
  designRules: ['SP-004', 'SP-002', 'SP-007', 'SP-008'],
  sources: [
    { label: 'BrightLocal, Local Consumer Review Survey', url: 'https://www.brightlocal.com/research/local-consumer-review-survey/' },
    { label: 'CXL Institute, Social proof (eye-tracking)', url: 'https://cxl.com/research-study/social-proof/' },
    { label: 'VWO, WikiJob case study', url: 'https://wingify.com/success-stories/wikijob/' }
  ],
  checklist: [
    '**Every card has a real name, photo or handle, date and a link to the original source.**',
    'Marquee pauses on hover/focus and is static under reduced motion.',
    'A CTA sits right after the wall; the best testimonial is also next to the main CTA.'
  ],
  variants: [
    {
      id: 'review-wall-masonry',
      name: 'Masonry wall of love',
      note: 'The Senja / Testimonial.to look done with CSS columns: mixed lengths, mixed sources, each card linking to the original. CTA under the wall.',
      tags: ['SaaS', 'section'],
      bleed: true,
      html: `
<section class="rw1 cl-glow" aria-labelledby="rw1-h">
  <div class="rw1-in">
    <h2 id="rw1-h" class="rw1-h">412 finance teams, <span class="cl-mark">in their own words</span></h2>
    <div class="rw1-cols">
      <article class="rw1-c cl-spot"><p>Month-end close went from 6 days to 2. I did not believe the demo, then we ran March on it.</p><footer><span class="cl-avatar" style="--size:32px" aria-hidden="true">{{photo:f-woman-3}}</span><span><strong>Priya Kapoor</strong>Controller, Brightline Freight</span><a href="#src1">LinkedIn · Oct 2026</a></footer></article>
      <article class="rw1-c cl-spot"><p>Bank feeds just work.</p><footer><span class="cl-avatar" style="--size:32px" aria-hidden="true">{{photo:f-man-2}}</span><span><strong>Jonas Meyer</strong>CFO, Kettle &amp; Co</span><a href="#src2">X · Sep 2026</a></footer></article>
      <article class="rw1-c cl-spot"><span class="cl-stars" style="--rating:4" role="img" aria-label="4 out of 5"></span><p>Reconciliation is the best I have used. Custom reports still need a CSV round-trip, hoping that improves.</p><footer><span class="cl-avatar" style="--size:32px" aria-hidden="true">{{photo:f-woman-6}}</span><span><strong>Ana Lopes</strong>Finance lead, Moro Studio</span><a href="#src3">G2 · Oct 2026</a></footer></article>
      <article class="rw1-c cl-spot"><p>We onboarded 14 entities in a week. Support answered every message within the hour, including one at 11 pm before our audit.</p><footer><span class="cl-avatar" style="--size:32px" aria-hidden="true">{{photo:f-man-5}}</span><span><strong>Rob Whitaker</strong>Group FD, Halden Homes</span><a href="#src4">Email · Aug 2026</a></footer></article>
      <article class="rw1-c cl-spot"><p>Our auditors asked which tool we moved to. That has never happened.</p><footer><span class="cl-avatar" style="--size:32px" aria-hidden="true">{{photo:f-woman-7}}</span><span><strong>Sade Nwosu</strong>Head of Finance, Loop Health</span><a href="#src5">X · Nov 2026</a></footer></article>
      <article class="rw1-c cl-spot"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span><p>Approvals on mobile mean I sign off invoices on the train. 120 a week, no more Friday backlog.</p><footer><span class="cl-avatar" style="--size:32px" aria-hidden="true">{{photo:f-man-8}}</span><span><strong>Tom Baxter</strong>Ops director, Northgate</span><a href="#src6">Capterra · Oct 2026</a></footer></article>
    </div>
    <a class="cl-btn rw1-cta" href="#trial">Start a 14-day trial {{icon:arrow-right:regular}}</a>
  </div>
</section>`,
      css: `
.rw1{background:var(--surface-2);color:var(--ink);padding:clamp(36px,6vw,72px) clamp(16px,5vw,56px)}
.rw1-in{max-width:1100px;margin:0 auto}
.rw1-h{margin:0 0 28px;font:var(--display-weight) clamp(26px,4vw,40px)/1.1 var(--font-display);letter-spacing:var(--display-tracking);max-width:20ch}
.rw1-cols{columns:3 280px;column-gap:16px}
.rw1-c{break-inside:avoid;margin:0 0 16px;padding:18px;border-radius:var(--radius-m);background:var(--surface);border:1px solid var(--line)}
.rw1-c .cl-stars{--star-size:14px}
.rw1-c p{margin:8px 0 14px;font-size:15px;line-height:1.55}
.rw1-c p:first-child{margin-top:0}
.rw1-c footer{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;align-items:center;font-size:13px;color:var(--ink-2)}
.rw1-c footer .cl-avatar{grid-row:span 2}
.rw1-c footer span:not(.cl-avatar){display:grid}
.rw1-c footer strong{color:var(--ink)}
.rw1-c footer a{grid-column:2;color:var(--ink-2);font-size:12px;text-underline-offset:2px}
.rw1-cta{margin-top:12px}
.rw1 a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'review-wall-tweets',
      name: 'Tweet-style wall',
      note: 'For dev tools and creators: post cards with handle, verified-style source mark, timestamp and engagement, each linking to the post. Echoes Linear and Raycast love pages.',
      tags: ['dev tools', 'creator', 'social'],
      html: `
<section class="rw2" aria-labelledby="rw2-h">
  <h2 id="rw2-h" class="rw2-h">What developers post about Patchwork</h2>
  <div class="rw2-g">
    <article class="rw2-c cl-spot"><header><span class="cl-avatar" style="--size:40px" aria-hidden="true">{{photo:f-woman-4}}</span><span><strong>Mira Varga</strong>@miravcodes</span><span class="rw2-x" role="img" aria-label="Posted on X">{{icon:x-logo:bold}}</span></header><p>Moved our monorepo CI to Patchwork on Friday. Builds went from 14 min to 3 min 40 s. I am going to have to find something else to complain about at standup.</p><footer><time datetime="2026-11-07">7 Nov 2026</time><span class="rw2-e">{{icon:heart}}412 likes</span><a href="#post-a">View post {{icon:arrow-up-right:regular}}</a></footer></article>
    <article class="rw2-c cl-spot"><header><span class="cl-avatar" style="--size:40px" aria-hidden="true">{{photo:f-man-6}}</span><span><strong>Dmitri K.</strong>@dkalinin</span><span class="rw2-x" role="img" aria-label="Posted on X">{{icon:x-logo:bold}}</span></header><p>The cache key debugger is the feature I did not know I needed. Found a stale lockfile hash in 30 seconds.</p><footer><time datetime="2026-10-30">30 Oct 2026</time><span class="rw2-e">{{icon:heart}}88 likes</span><a href="#post-b">View post {{icon:arrow-up-right:regular}}</a></footer></article>
    <article class="rw2-c cl-spot"><header><span class="cl-avatar" style="--size:40px" aria-hidden="true">{{photo:f-woman-2}}</span><span><strong>Adaeze Okoye</strong>Staff engineer at Fernway</span><span class="rw2-x rw2-li" role="img" aria-label="Posted on LinkedIn">{{icon:linkedin-logo:bold}}</span></header><p>Honest take after 3 months: pricing gets steep past 40 seats, but it paid for itself in runner costs in week two.</p><footer><time datetime="2026-10-18">18 Oct 2026</time><span class="rw2-e">{{icon:thumbs-up}}1,204 reactions</span><a href="#post-c">View post {{icon:arrow-up-right:regular}}</a></footer></article>
  </div>
</section>`,
      css: `
.rw2{max-width:1000px;color:var(--ink)}
.rw2-h{margin:0 0 20px;font:var(--display-weight) clamp(22px,3vw,30px)/1.15 var(--font-display);letter-spacing:-.01em}
.rw2-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
.rw2-c{display:grid;grid-template-rows:auto 1fr auto;gap:12px;padding:18px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.rw2-c header{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center}
.rw2-c header span:nth-child(2){display:grid;font-size:13px;color:var(--ink-2);line-height:1.3}
.rw2-c header strong{color:var(--ink);font-size:14px}
.rw2-x{display:grid;place-items:center;width:24px;height:24px;color:var(--ink)}
.rw2-x .cl-icon{font-size:18px;color:inherit}
.rw2-c p{margin:0;font-size:15px;line-height:1.5}
.rw2-e{display:inline-flex;align-items:center;gap:4px}
.rw2-e .cl-icon{font-size:14px}
.rw2-c footer{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;font-size:12px;color:var(--ink-2)}
.rw2-c footer a .cl-icon{font-size:13px;color:inherit}
.rw2-c footer a{margin-left:auto;display:inline-flex;align-items:center;gap:4px;min-height:32px;color:var(--ink);font-weight:600;text-underline-offset:2px}
.rw2-c footer a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'review-wall-marquee',
      name: 'Two marquee rows (static under reduced motion)',
      note: 'Two slow rows moving in opposite directions; they pause on hover/focus and fall back to a wrapped static grid under prefers-reduced-motion. Toggle the button to pause.',
      tags: ['SaaS', 'DTC', 'section', 'motion'],
      bleed: true,
      html: `
<section class="rw3 cl-glow" aria-labelledby="rw3-h">
  <div class="rw3-top"><h2 id="rw3-h">Loved by <span class="cl-mark cl-tnum">9,000+</span> independent cafés</h2><button type="button" class="cl-btn is-ghost rw3-pause" aria-pressed="false">{{icon:pause:regular}}<span>Pause</span></button></div>
  <div class="rw3-row">
    <ul class="rw3-track">
      <li><p>"Queue time at 8 am down from 9 minutes to 4."</p><span>Hanna, Grind House, Leeds · Google</span></li>
      <li><p>"Set up the menu and card reader in one evening."</p><span>Luca, Caffè Lume, Bristol · Trustpilot</span></li>
      <li><p>"Daily takings report lands at 6 pm, no spreadsheet."</p><span>Ama, Kofi Corner, London · Email</span></li>
      <li><p>"Offline mode saved a Saturday when the Wi-Fi died."</p><span>Pete, Dockside Roasters, Hull · X</span></li>
    </ul>
    <ul class="rw3-track" aria-hidden="true">
      <li><p>"Queue time at 8 am down from 9 minutes to 4."</p><span>Hanna, Grind House, Leeds · Google</span></li>
      <li><p>"Set up the menu and card reader in one evening."</p><span>Luca, Caffè Lume, Bristol · Trustpilot</span></li>
      <li><p>"Daily takings report lands at 6 pm, no spreadsheet."</p><span>Ama, Kofi Corner, London · Email</span></li>
      <li><p>"Offline mode saved a Saturday when the Wi-Fi died."</p><span>Pete, Dockside Roasters, Hull · X</span></li>
    </ul>
  </div>
  <div class="rw3-row rw3-rev">
    <ul class="rw3-track">
      <li><p>"Loyalty stamps went digital, regulars actually use it."</p><span>Sian, The Bean Shed, Cardiff · Google</span></li>
      <li><p>"Fees are clear. 1.4%, no monthly surprise."</p><span>Omar, Habibi Coffee, Leicester · Trustpilot</span></li>
      <li><p>"Support picked up on a bank holiday Monday."</p><span>Ruth, Ferry Café, Oban · Email</span></li>
      <li><p>"Hardware is fine, the tablet stand wobbles a bit."</p><span>Ben, Northern Pour, Durham · Google</span></li>
    </ul>
    <ul class="rw3-track" aria-hidden="true">
      <li><p>"Loyalty stamps went digital, regulars actually use it."</p><span>Sian, The Bean Shed, Cardiff · Google</span></li>
      <li><p>"Fees are clear. 1.4%, no monthly surprise."</p><span>Omar, Habibi Coffee, Leicester · Trustpilot</span></li>
      <li><p>"Support picked up on a bank holiday Monday."</p><span>Ruth, Ferry Café, Oban · Email</span></li>
      <li><p>"Hardware is fine, the tablet stand wobbles a bit."</p><span>Ben, Northern Pour, Durham · Google</span></li>
    </ul>
  </div>
</section>`,
      css: `
.rw3{padding:clamp(32px,5vw,64px) 0;background:var(--paper);color:var(--ink);overflow:hidden}
.rw3-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;max-width:1100px;margin:0 auto 24px;padding:0 clamp(16px,5vw,56px)}
.rw3-top h2{margin:0;font:var(--display-weight) clamp(24px,3.6vw,36px)/1.1 var(--font-display);letter-spacing:-.02em}
.rw3-pause{min-height:44px;padding:0 18px;font-size:14px;cursor:pointer}
.rw3-pause .cl-icon{font-size:15px}
.rw3-row{display:flex;gap:14px;margin-bottom:14px;width:max-content}
.rw3-track{display:flex;gap:14px;list-style:none;margin:0;padding:0;animation:rw3-move 60s linear infinite}
.rw3-rev .rw3-track{animation-direction:reverse}
.rw3-row:hover .rw3-track,.rw3-row:focus-within .rw3-track,.rw3.rw3-paused .rw3-track{animation-play-state:paused}
.rw3-track li{flex:none;width:300px;padding:16px 18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.rw3-track p{margin:0;font:var(--display-weight) 16px/1.35 var(--font-display)}
.rw3-track span{display:block;margin-top:8px;font-size:12px;color:var(--ink-2)}
@keyframes rw3-move{to{transform:translateX(calc(-100% - 14px))}}
@media (prefers-reduced-motion:reduce){
.rw3-row{width:auto;flex-wrap:wrap;max-width:1100px;margin:0 auto 14px;padding:0 clamp(16px,5vw,56px)}
.rw3-track{animation:none;flex-wrap:wrap}
.rw3-track[aria-hidden="true"]{display:none}
.rw3-track li{width:auto;flex:1 1 240px}
.rw3-pause{display:none}}`,
      js: `
const r=document.querySelector('.rw3');const b=r.querySelector('.rw3-pause');
b.addEventListener('click',()=>{const on=r.classList.toggle('rw3-paused');b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'Play':'Pause';b.querySelector('.cl-icon').style.opacity=on?'.5':'';});`
    },
    {
      id: 'review-wall-topics',
      name: 'Filterable by topic',
      note: 'Topic tabs with counts ("Onboarding 38") filter the wall, so the visitor finds the review about their own worry. Click a topic.',
      tags: ['SaaS', 'B2B', 'interactive'],
      html: `
<section class="rw4" aria-labelledby="rw4-h">
  <h2 id="rw4-h" class="rw4-h">Find a review about what worries you</h2>
  <div class="rw4-tabs" role="group" aria-label="Filter by topic">
    <button type="button" aria-pressed="true" data-t="all">All <span>126</span></button>
    <button type="button" aria-pressed="false" data-t="setup">Setup <span>38</span></button>
    <button type="button" aria-pressed="false" data-t="support">Support <span>41</span></button>
    <button type="button" aria-pressed="false" data-t="price">Price <span>22</span></button>
    <button type="button" aria-pressed="false" data-t="migration">Migration <span>25</span></button>
  </div>
  <p class="rw4-s" role="status" aria-live="polite">Showing 6 of 126 reviews</p>
  <ul class="rw4-g">
    <li class="cl-spot" data-t="setup"><span class="rw4-tag">{{icon:rocket-launch}}Setup</span><p>Live with 3 clinics in 4 days, including the online booking page.</p><span class="rw4-by">Dr Nia Hughes, Cardiff Physio · Google · Oct 2026</span></li>
    <li class="cl-spot" data-t="support"><span class="rw4-tag">{{icon:headset}}Support</span><p>A real person called me back in 12 minutes on a Saturday.</p><span class="rw4-by">Mark Ellis, Ellis Osteopathy · Trustpilot · Nov 2026</span></li>
    <li class="cl-spot" data-t="price"><span class="rw4-tag">{{icon:tag}}Price</span><p>Pricier than our old system, but no-shows dropped from 11% to 4% with the SMS reminders.</p><span class="rw4-by">Jo Tan, Align Pilates · Capterra · Sep 2026</span></li>
    <li class="cl-spot" data-t="migration"><span class="rw4-tag">{{icon:arrow-counter-clockwise}}Migration</span><p>They moved 9 years of patient notes over a weekend. Nothing lost.</p><span class="rw4-by">Sam Okoro, Riverside Chiro · Email · Aug 2026</span></li>
    <li class="cl-spot" data-t="support"><span class="rw4-tag">{{icon:headset}}Support</span><p>Response times slipped in July, but they fixed the invoice bug within a week.</p><span class="rw4-by">Lena Park, Park Sports Rehab · Google · Jul 2026</span></li>
    <li class="cl-spot" data-t="setup"><span class="rw4-tag">{{icon:rocket-launch}}Setup</span><p>Templates for SOAP notes saved me building my own forms.</p><span class="rw4-by">Ravi Shah, Move Well · Trustpilot · Oct 2026</span></li>
  </ul>
</section>`,
      css: `
.rw4{max-width:1000px;color:var(--ink)}
.rw4-h{margin:0 0 16px;font:var(--display-weight) clamp(22px,3vw,30px)/1.15 var(--font-display);letter-spacing:-.01em}
.rw4-tabs{display:flex;flex-wrap:wrap;gap:8px}
.rw4-tabs button{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);font-size:14px;font-weight:600;cursor:pointer}
.rw4-tabs button:hover{border-color:var(--hairline)}
.rw4-tabs button span{font-weight:400;color:var(--ink-2)}
.rw4-tabs button[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.rw4-tabs button[aria-pressed="true"] span{color:inherit;opacity:.75}
.rw4-tabs button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.rw4-s{margin:12px 0;font-size:13px;color:var(--ink-2)}
.rw4-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;list-style:none;margin:0;padding:0}
.rw4-g li{display:grid;align-content:start;gap:8px;padding:16px;border:1px solid var(--line);background:var(--surface);border-radius:var(--radius-m)}
.rw4-g li[hidden]{display:none}
.rw4-tag{display:inline-flex;align-items:center;gap:5px;justify-self:start;padding:4px 8px;border-radius:var(--radius-pill);background:var(--accent-soft);font:600 10px/1 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:var(--ink)}
.rw4-tag .cl-icon{font-size:13px}
.rw4-g p{margin:0;font-size:15px;line-height:1.5}
.rw4-by{font-size:12px;color:var(--ink-2)}`,
      js: `
const r=document.querySelector('.rw4');const bs=[...r.querySelectorAll('.rw4-tabs button')];const items=[...r.querySelectorAll('.rw4-g li')];const s=r.querySelector('.rw4-s');
const totals={all:126,setup:38,support:41,price:22,migration:25};
bs.forEach(b=>b.addEventListener('click',()=>{const t=b.dataset.t;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));let n=0;items.forEach(li=>{const show=t==='all'||li.dataset.t===t;li.hidden=!show;if(show)n++;});s.textContent='Showing '+n+' of '+totals[t]+' reviews'+(t==='all'?'':' about '+b.firstChild.textContent.trim().toLowerCase());}));`
    },
    {
      id: 'review-wall-featured',
      name: 'Featured review + grid',
      note: 'One long, specific review leads big with face and outcome; six short ones sit in a grid beside it. For agencies and high-ticket services.',
      tags: ['agency', 'services', 'section'],
      bleed: true,
      html: `
<section class="rw5 cl-glow" aria-labelledby="rw5-h">
  <div class="rw5-in">
    <h2 id="rw5-h" class="rw5-h">Clients on working with Fieldnote</h2>
    <div class="rw5-g">
      <figure class="rw5-f cl-feature">
        <span class="cl-frame rw5-fr"><span class="cl-photo" data-label="Orbit Robotics marketing team">{{photo:s-meeting|Claire Donovan reviewing the new Orbit Robotics site with her marketing team}}</span></span>
        <blockquote><p>We had three agencies before. Fieldnote was the first to ask for our sales data before writing a word. The new site went live in 7 weeks and <span class="cl-mark">demo requests went from 22 to 61 a month.</span></p></blockquote>
        <figcaption><strong>Claire Donovan</strong> · CMO, Orbit Robotics · <time datetime="2026-09">Sep 2026</time> · <a href="#case">Read the case study {{icon:arrow-right:regular}}</a></figcaption>
      </figure>
      <ul class="rw5-l">
        <li><p>"They told us which page to cut. It was the right call."</p><span>Ibrahim Saleh, Tallow Foods</span></li>
        <li><p>"Fixed price, fixed date, both held."</p><span>Kate Morris, Hearth Legal</span></li>
        <li><p>"The copy sounds like us, not like an agency."</p><span>Yusuf Demir, Brew Lab</span></li>
        <li><p>"Slower than promised on the CMS, worth the wait."</p><span>Lily Chan, Kinfolk Dental</span></li>
        <li><p>"Our sales team uses the case pages in every call."</p><span>Peter Lund, Nordvik Steel</span></li>
        <li><p>"Clear weekly updates. No chasing."</p><span>Ana Ruiz, Sol Clinics</span></li>
      </ul>
    </div>
  </div>
</section>`,
      css: `
.rw5{background:var(--surface-2);color:var(--ink);padding:clamp(36px,6vw,72px) clamp(16px,5vw,56px)}
.rw5-in{max-width:1100px;margin:0 auto}
.rw5-h{margin:0 0 28px;font:var(--display-weight) clamp(26px,4vw,40px)/1.1 var(--font-display);letter-spacing:-.02em}
.rw5-g{display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(20px,4vw,48px)}
.rw5-f{margin:0;padding:var(--space-4);background:var(--surface);border-radius:var(--radius-l)}
.rw5-fr{display:block}
.rw5-f .cl-photo{display:block;width:100%;aspect-ratio:16/10;border-radius:var(--radius-m)}
.rw5-f blockquote{margin:18px 0 0}
.rw5-f blockquote p{margin:0;font:var(--display-weight) clamp(18px,2.2vw,23px)/1.4 var(--font-display);letter-spacing:-.01em}
.rw5-f figcaption{margin-top:14px;font-size:14px;color:var(--ink-2)}
.rw5-f figcaption strong{color:var(--ink)}
.rw5-f figcaption a{display:inline-flex;align-items:center;gap:4px;color:var(--ink);font-weight:600;text-underline-offset:3px}
.rw5-f figcaption a .cl-icon{font-size:14px;color:inherit}
.rw5-f a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.rw5-l{display:grid;grid-template-columns:1fr 1fr;gap:0;list-style:none;margin:0;padding:0;align-content:start;border-top:1px solid var(--line)}
.rw5-l li{padding:16px 14px 16px 0;border-bottom:1px solid var(--line)}
.rw5-l li:nth-child(odd){border-right:1px solid var(--line)}
.rw5-l li:nth-child(even){padding-left:14px}
.rw5-l p{margin:0;font:var(--display-weight) 16px/1.4 var(--font-display)}
.rw5-l span{display:block;margin-top:6px;font-size:12px;color:var(--ink-2)}
@media (max-width:760px){.rw5-g{grid-template-columns:1fr}}
@media (max-width:420px){.rw5-l{grid-template-columns:1fr}.rw5-l li:nth-child(odd){border-right:0}.rw5-l li:nth-child(even){padding-left:0}}`
    },
    {
      id: 'review-wall-screenshots',
      name: 'Message screenshot wall',
      note: 'For coaches and course creators: raw DMs, emails and Slack messages as chat bubbles, each with name, channel and date. SP-007 calls this "raw credibility". Get permission for every one.',
      tags: ['coaching', 'course', 'creator'],
      html: `
<section class="rw6" aria-labelledby="rw6-h">
  <h2 id="rw6-h" class="rw6-h">Messages from the last cohort</h2>
  <div class="rw6-g">
    <figure class="rw6-c"><figcaption><span class="rw6-ch">{{icon:whatsapp-logo}}WhatsApp</span> Marta G. · 12 Oct</figcaption><p class="rw6-b">just signed my first £2k retainer!!! used the exact pricing script from week 3</p><p class="rw6-b rw6-me">Huge Marta. Which objection came up?</p><p class="rw6-b">"can you do it cheaper" and I didn't flinch</p></figure>
    <figure class="rw6-c"><figcaption><span class="rw6-ch">{{icon:envelope-simple}}Email</span> Owen Price · 3 Nov</figcaption><p class="rw6-b rw6-mail">Subject: quick update<br><br>Booked 4 discovery calls from the LinkedIn post template. Two closed. That is the course paid back twice.</p></figure>
    <figure class="rw6-c"><figcaption><span class="rw6-ch">{{icon:slack-logo}}Slack</span> Hui Min L. · 28 Oct</figcaption><p class="rw6-b rw6-sl"><strong>Hui Min</strong> honest feedback: module 5 was too long, but the client onboarding doc alone saved me ~3 hrs per client</p></figure>
  </div>
  <a class="cl-btn rw6-cta" href="#apply">Apply for the January cohort {{icon:arrow-right:regular}}</a>
</section>`,
      css: `
.rw6{max-width:1000px;color:var(--ink)}
.rw6-h{margin:0 0 18px;font:var(--display-weight) clamp(22px,3vw,30px)/1.15 var(--font-display)}
.rw6-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;align-items:start}
.rw6-c{display:grid;gap:6px;margin:0;padding:14px;border-radius:var(--radius-l);background:var(--surface-2)}
.rw6-c figcaption{font-size:12px;color:var(--ink-2);margin-bottom:4px}
.rw6-ch{display:inline-flex;align-items:center;gap:4px;margin-right:6px;padding:2px 8px;border-radius:var(--radius-pill);background:var(--surface);font:600 10px/1.5 var(--font-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ink)}
.rw6-ch .cl-icon{font-size:13px}
.rw6-b{justify-self:start;max-width:92%;margin:0;padding:8px 12px;border-radius:var(--radius-l) var(--radius-l) var(--radius-l) var(--radius-s);background:var(--surface);font-size:14px;line-height:1.45}
.rw6-me{justify-self:end;border-radius:var(--radius-l) var(--radius-l) var(--radius-s) var(--radius-l);background:var(--accent-soft)}
.rw6-mail{max-width:100%;border-radius:var(--radius-s);font-family:var(--font-mono);font-size:12.5px}
.rw6-sl{max-width:100%;border-radius:var(--radius-s);border:1px solid var(--line)}
.rw6-sl strong{display:block}
.rw6-cta{margin-top:18px}`
    },
    {
      id: 'review-wall-stats-header',
      name: 'Consensus header + review grid',
      note: 'A row of theme counts ("38 mention the fit") on top of a 3-column review grid, turning the wall into "everyone says X" (SP-024). For DTC.',
      tags: ['DTC', 'e-commerce', 'section'],
      bleed: true,
      html: `
<section class="rw7 cl-glow" aria-labelledby="rw7-h">
  <div class="rw7-in">
    <h2 id="rw7-h" class="rw7-h">4.6 from 2,380 reviews. Here is <span class="cl-mark">what keeps coming up.</span></h2>
    <ul class="rw7-themes">
      <li>{{icon:sparkle}}<strong class="cl-tnum">612</strong> mention <em>all-day comfort</em></li>
      <li>{{icon:check-circle}}<strong class="cl-tnum">418</strong> mention <em>no blisters</em></li>
      <li>{{icon:info}}<strong class="cl-tnum">97</strong> say <em>size up half</em></li>
    </ul>
    <ul class="rw7-g">
      <li><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span><p>12-hour shifts on a ward, first shoes that do not hurt by 4 pm.</p><span>Grace O., nurse · {{icon:seal-check}}Verified · 2 Nov</span></li>
      <li><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span><p>Walked 18 km around Lisbon on day one, no blisters.</p><span>Marek W. · {{icon:seal-check}}Verified · 28 Oct</span></li>
      <li><span class="cl-stars" style="--rating:3" role="img" aria-label="3 out of 5"></span><p>Comfortable, but size up half: my usual 42 pinched. Exchange was free.</p><span>Sunita R. · {{icon:seal-check}}Verified · 25 Oct</span></li>
      <li><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span><p>On my feet teaching all day, back pain is noticeably better.</p><span>Chris D., teacher · {{icon:seal-check}}Verified · 21 Oct</span></li>
      <li><span class="cl-stars" style="--rating:4" role="img" aria-label="4 out of 5"></span><p>Great cushioning. Laces are short if you use the top eyelet.</p><span>Elif K. · {{icon:seal-check}}Verified · 19 Oct</span></li>
      <li><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span><p>Third pair. They last about 900 km for me.</p><span>Jamal B. · {{icon:seal-check}}Verified · 14 Oct</span></li>
    </ul>
    <a href="#all-reviews" class="cl-btn is-ghost rw7-more">Read all 2,380 reviews {{icon:arrow-right:regular}}</a>
  </div>
</section>`,
      css: `
.rw7{background:var(--paper);color:var(--ink);padding:clamp(36px,6vw,64px) clamp(16px,5vw,56px)}
.rw7-in{max-width:1100px;margin:0 auto}
.rw7-h{margin:0;max-width:24ch;font:var(--display-weight) clamp(24px,3.6vw,36px)/1.12 var(--font-display);letter-spacing:var(--display-tracking)}
.rw7-themes{display:flex;flex-wrap:wrap;gap:10px;list-style:none;margin:20px 0 24px;padding:0}
.rw7-themes li{display:inline-flex;align-items:center;gap:6px;padding:10px 16px;border-radius:var(--radius-pill);background:var(--accent-soft);font-size:14px}
.rw7-themes .cl-icon{font-size:17px}
.rw7-themes strong{font-size:16px}
.rw7-themes em{font-style:normal;font-weight:700}
.rw7-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:0;list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
.rw7-g li{display:grid;align-content:start;gap:8px;padding:18px 18px 18px 0;border-bottom:1px solid var(--line)}
.rw7-g .cl-stars{--star-size:14px}
.rw7-g p{margin:0;font-size:15px;line-height:1.5}
.rw7-g li>span:last-child{display:flex;align-items:center;gap:4px;font-size:12px;color:var(--ink-2)}
.rw7-g li>span:last-child .cl-icon{font-size:14px}
.rw7-more{margin-top:18px}`
    },
    {
      id: 'review-wall-mobile-swipe',
      name: 'Mobile swipe row',
      note: 'The phone version: cards at 85% width with scroll-snap so the next one peeks in, a counter and a "See all" link. Per SP-007\'s mobile variant.',
      tags: ['mobile', 'section'],
      html: `
<section class="rw8" aria-labelledby="rw8-h">
  <div class="rw8-top"><h2 id="rw8-h">Parents on Little Atlas</h2><a href="#all">See all 530 {{icon:arrow-right:regular}}</a></div>
  <ul class="rw8-row">
    <li class="cl-spot"><span class="cl-avatar" style="--size:36px" aria-hidden="true">LM</span><p>My 6-year-old asks to do the maths map before school. That has never happened.</p><span class="rw8-by">Laura M., mum of two · App Store · Oct 2026</span></li>
    <li class="cl-spot"><span class="cl-avatar" style="--size:36px" aria-hidden="true">KA</span><p>Reading level went up a full band in one term, per his teacher.</p><span class="rw8-by">Kwame A., dad · Google Play · Sep 2026</span></li>
    <li class="cl-spot"><span class="cl-avatar" style="--size:36px" aria-hidden="true">ST</span><p>Love it, but the subscription renews quietly. Set a reminder.</p><span class="rw8-by">Sara T. · App Store · Nov 2026</span></li>
    <li class="cl-spot"><span class="cl-avatar" style="--size:36px" aria-hidden="true">HJ</span><p>No ads, no chat with strangers. That is why we picked it.</p><span class="rw8-by">Henrik J. · Trustpilot · Oct 2026</span></li>
  </ul>
</section>`,
      css: `
.rw8{max-width:420px;color:var(--ink)}
.rw8-top{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}
.rw8-top h2{margin:0;font:var(--display-weight) 20px/1.2 var(--font-display)}
.rw8-top a .cl-icon{font-size:14px;color:inherit}
.rw8-top a{display:inline-flex;align-items:center;gap:4px;min-height:44px;color:var(--ink);font-size:14px;font-weight:600;text-underline-offset:3px}
.rw8-top a:focus-visible{outline:2px solid var(--accent)}
.rw8-row:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
.rw8-row{display:flex;gap:12px;list-style:none;margin:0;padding:0 0 8px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 0 0 0}
.rw8-row li{flex:0 0 85%;scroll-snap-align:start;display:grid;align-content:start;gap:10px;padding:16px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.rw8-row .cl-avatar{background:var(--accent-soft);color:var(--ink);font-size:13px;font-weight:600}
.rw8-row p{margin:0;font-size:15px;line-height:1.5}
.rw8-by{font-size:12px;color:var(--ink-2)}`
    },
    {
      id: 'review-wall-editorial',
      name: 'Editorial big-quote columns',
      note: 'For a premium hotel, restaurant or publisher: three oversized quotes in the display face with thin rules, sources and dates. Quiet, no cards.',
      tags: ['hospitality', 'editorial', 'premium'],
      bleed: true,
      html: `
<section class="rw9 cl-glow" aria-labelledby="rw9-h">
  <div class="rw9-in">
    <h2 id="rw9-h" class="rw9-k">Guests, recently</h2>
    <div class="rw9-g">
      <figure><span class="rw9-q">{{icon:quotes:fill}}</span><blockquote><p>The quietest room we have slept in, in any city.</p></blockquote><figcaption>Helena &amp; Mark, Copenhagen<span>Tripadvisor · October 2026</span></figcaption></figure>
      <figure><span class="rw9-q">{{icon:quotes:fill}}</span><blockquote><p>Breakfast alone is worth the trip. Get the rye porridge.</p></blockquote><figcaption>Joaquín R., Madrid<span>Google · October 2026</span></figcaption></figure>
      <figure><span class="rw9-q">{{icon:quotes:fill}}</span><blockquote><p>Beautiful, but the stairs to the attic suites are steep with luggage.</p></blockquote><figcaption>Patricia W., Boston<span>Booking.com · September 2026</span></figcaption></figure>
    </div>
    <a href="#book" class="cl-btn rw9-cta">{{icon:calendar-blank:regular}}Check dates</a>
  </div>
</section>`,
      css: `
.rw9{background:var(--paper);color:var(--ink);padding:clamp(40px,7vw,88px) clamp(16px,5vw,56px)}
.rw9-in{max-width:1100px;margin:0 auto}
.rw9-k{margin:0 0 28px;font:600 12px/1 var(--font-mono);letter-spacing:.14em;text-transform:uppercase;color:var(--ink-2)}
.rw9-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0}
.rw9-g figure{margin:0;padding:0 clamp(16px,3vw,32px) 24px;border-left:1px solid var(--hairline)}
.rw9-q{display:block;margin-bottom:14px;font-size:24px;line-height:0}
.rw9-q .cl-icon{color:var(--em)}
.rw9-g figure:first-child{border-left:0;padding-left:0}
.rw9-g blockquote{margin:0}
.rw9-g blockquote p{margin:0;font:var(--display-weight) clamp(24px,3vw,34px)/1.15 var(--font-display);letter-spacing:var(--display-tracking);text-wrap:balance}
.rw9-g figcaption{margin-top:18px;font-size:14px;font-weight:600}
.rw9-g figcaption span{display:block;font-weight:400;font-size:12px;color:var(--ink-2);margin-top:2px}
.rw9-cta{margin-top:32px}
@media (max-width:560px){.rw9-g figure{border-left:0;padding-left:0;border-top:1px solid var(--line);padding-top:20px}.rw9-g figure:first-child{border-top:0;padding-top:0}}`
    },
    {
      id: 'review-wall-load-more',
      name: 'Dense grid with Show more',
      note: 'A love page for a product with hundreds of reviews: 9 compact cards first, "Show 9 more" appends the next batch and announces the count.',
      tags: ['SaaS', 'love page', 'interactive'],
      html: `
<section class="rw10" aria-labelledby="rw10-h">
  <h2 id="rw10-h" class="rw10-h">{{icon:heart}}/love <span>· 318 posts and reviews</span></h2>
  <ul class="rw10-g">
    <li><p>Invoicing in 2 clicks. Clients pay faster, my average dropped from 21 to 9 days.</p><span>@freelancefran · X · Nov</span></li>
    <li><p>The time tracker finally stays out of my way.</p><span>Theo B. · G2 · Oct</span></li>
    <li><p>Wish there were more invoice templates.</p><span>Ingrid L. · Capterra · Oct</span></li>
    <li><p>Moved 40 clients over in an afternoon.</p><span>Rahul P. · Email · Oct</span></li>
    <li><p>Tax summary at year end saved me a day with my accountant.</p><span>@sam.designs · X · Sep</span></li>
    <li><p>Support replied in 6 minutes. On a Sunday.</p><span>Femi A. · Trustpilot · Sep</span></li>
    <li><p>Mobile app is good for receipts, clunky for edits.</p><span>Olga S. · App Store · Sep</span></li>
    <li><p>Best £9 I spend each month.</p><span>@jordanwrites · X · Aug</span></li>
    <li><p>Recurring invoices are set and forget.</p><span>Mei W. · G2 · Aug</span></li>
  </ul>
  <p class="rw10-s" role="status" aria-live="polite">Showing 9 of 318</p>
  <button type="button" class="cl-btn is-ghost rw10-more">{{icon:plus:regular}}<span>Show 9 more</span></button>
</section>`,
      css: `
.rw10{max-width:1000px;color:var(--ink)}
.rw10-h{margin:0 0 16px;font:var(--display-weight) clamp(24px,3.4vw,34px)/1.1 var(--font-display);letter-spacing:var(--display-tracking)}
.rw10-h .cl-icon{font-size:.8em;margin-right:6px;color:var(--em)}
.rw10-h span{font:400 15px/1 var(--font-text);color:var(--ink-2);letter-spacing:0}
.rw10-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;list-style:none;margin:0;padding:0}
.rw10-g li{display:grid;align-content:space-between;gap:10px;padding:14px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface)}
.rw10-g li:hover{border-color:var(--hairline)}
.rw10-g p{margin:0;font-size:14px;line-height:1.45}
.rw10-g span{font:500 11px/1.3 var(--font-mono);color:var(--ink-2)}
.rw10-s{margin:14px 0 8px;font-size:13px;color:var(--ink-2)}
.rw10-more{cursor:pointer}`,
      js: `
const r=document.querySelector('.rw10');const g=r.querySelector('.rw10-g');const s=r.querySelector('.rw10-s');const b=r.querySelector('.rw10-more');
const extra=[['Expense categories match my accountant\\'s exactly.','Nadia R. · G2 · Aug'],['Late payment reminders do the awkward part for me.','@kofi.builds · X · Aug'],['Currency conversion on invoices is spot on.','Lars E. · Capterra · Jul'],['Price went up £2 this year, still worth it.','Amy C. · Trustpilot · Jul'],['Onboarding video was 4 minutes and enough.','Diego M. · Email · Jul'],['Client portal looks more professional than my site.','@hannah.ux · X · Jun'],['Bank sync broke once, fixed same day.','Tariq H. · G2 · Jun'],['Finally stopped using spreadsheets for invoices.','June P. · App Store · Jun'],['Proposals to invoice in one click.','Ewan F. · Capterra · May']];
let shown=9;
b.addEventListener('click',()=>{extra.splice(0,9).forEach(([t,by])=>{const li=document.createElement('li');const p=document.createElement('p');p.textContent=t;const sp=document.createElement('span');sp.textContent=by;li.append(p,sp);g.append(li);shown++;});s.textContent='Showing '+shown+' of 318';if(!extra.length){b.querySelector('span').textContent='Load more on the full love page';}});`
    }
  ]
});
