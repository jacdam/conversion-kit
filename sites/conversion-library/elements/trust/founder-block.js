CL.element({
  id: 'founder-block',
  family: 'trust',
  name: 'Founder and authority block',
  summary: 'A real face, a name, 3–4 verifiable credentials and one line on why this exists, placed where the buyer asks "who is behind this?".',
  what: 'When the person is the product (consultant, coach, creator, small studio) the buyer is buying that person\'s judgement. The block shows that a real, competent and reachable human stands behind the page: Stanford\'s credibility guidelines ask for exactly this. For enterprise positioning the same job is done better by logos and numbers than by a face.',
  use: [
    'Personal brands, consultants, coaches, clinics, small studios and founder-led DTC brands.',
    'Long sales pages and direct-response letters: as an "about the author" block before the offer, or a signed founder letter.',
    'Any page where the visitor has no prior relationship with the brand.'
  ],
  avoid: [
    'Enterprise or B2B positioning where "small shop" hurts: CXL found the no-photo version looked more professional on 3 of 8 agency homepages. Use client logos and metrics.',
    'Credentials you cannot verify or link: unverifiable claims cost more trust than they add.',
    'Stock photos or AI portraits: real people get looked at, stock is ignored (AU-030).'
  ],
  placement: 'After the problem/solution and proof sections, before the offer; or in the hero for personal brands (ATF-009). Photo **3:4, 240–360 px** wide, looking toward the text; name **20–24 px**; **3–4 credentials** as lines with a number or a recognisable name; short quote or signature; a direct contact (email, LinkedIn) (SP-020).',
  rules: [
    'Use a **real photo** of the person, 3:4, **240–360 px** wide, eyes or body turned toward the copy.',
    'Name **20–24 px**, then role in one line. No "visionary", "guru", "thought leader".',
    '**3–4 credentials**, each with a number or a checkable name: "Physiotherapist, 14 years", "Ex-Head of Growth at a fintech with 2M users", "Author of *Small Shop Pricing* (2024)".',
    'One sentence of **method or reason** ("why I built this"), tied to the buyer\'s problem, not a life story.',
    'Add a **direct contact** (email, LinkedIn, booking link): Stanford guideline 5, "make it easy to contact you".',
    'Media mentions only if real and linkable; mono or grey wordmarks **20–28 px**, max 5.',
    'One small honest limitation or failure humanises a competent expert (pratfall, AU-017); keep it brief.'
  ],
  mistakes: [
    'Founder photo on an enterprise offer.',
    'A wall of credentials with no number, date or name to check.',
    'A three-paragraph biography with no link to the buyer\'s problem.',
    '"As seen in" logos for a single guest post or a paid placement.'
  ],
  principles: [
    { id: 'AU-006', name: 'Founder face and story', grade: 'C', note: 'NN/g eye-tracking: real staff photos are looked at, stock photos ignored.' },
    { id: 'AU-002', name: 'Explicit credentials and titles', grade: 'C', note: 'Stanford guideline 3: highlight the expertise, give credentials.' },
    { id: 'AU-031', name: 'Warmth and competence', grade: 'B', note: 'Small organisations gain by adding competence cues; corporates by adding warmth.' },
    { id: 'AU-010', name: 'Visible contacts', grade: 'C' },
    { id: 'AU-003', name: '"As seen in" media logos', grade: 'D' },
    { id: 'AU-007', name: 'Handwritten signature', grade: 'D' }
  ],
  evidence: 'Stanford Guidelines for Web Credibility (research on **4,500+** people): show the real organisation, highlight expertise, show honest people behind the site, make contact easy; in Fogg et al. 2002 operator identity appears in **8.8%** of credibility comments. MarketingExperiments (ATF-009): founder photo instead of a stock "headset lady" **+35%** consultation requests. Counter-evidence, CXL (**445** participants, 8 agency homepages): the version without the authority photo was seen as more professional on 3 of 8 sites.',
  designRules: ['SP-020', 'ATF-009'],
  sources: [
    { label: 'Stanford, Guidelines for Web Credibility', url: 'https://credibility.stanford.edu/guidelines/index.html' },
    { label: 'CXL Institute, Appeal to authority', url: 'https://cxl.com/research-study/appeal-to-authority-credibility/' },
    { label: 'NN/g, Photos as web content', url: 'https://www.nngroup.com/articles/photos-as-web-content/' }
  ],
  checklist: [
    '**Real photo, name, 3–4 checkable credentials and a direct contact, placed before the offer.**',
    'No founder face on enterprise positioning: logos and metrics instead.',
    'Media logos only when real and linkable.'
  ],
  variants: [
    {
      id: 'founder-block-split',
      name: 'Photo + credentials split',
      note: 'The SP-020 default: 3:4 photo on the left looking at the text, name, one method line, four credential lines and contact.',
      tags: ['consultant', 'services', 'section'],
      html: `
<section class="fb1" aria-labelledby="fb1-h">
  <div class="cl-frame fb1-fr"><div class="cl-photo fb1-ph">{{photo:f-woman-2|Marta Colombo, pricing consultant, in her Milan office}}</div></div>
  <div class="fb1-t">
    <p class="fb1-k">Who you'll work with</p>
    <h3 class="fb1-h" id="fb1-h">Marta Colombo</h3>
    <p class="fb1-role">Pricing consultant for independent SaaS</p>
    <p class="fb1-why">I spent 9 years setting prices at two software companies and kept seeing founders undercharge by half. This programme is the process I used there.</p>
    <ul class="fb1-c">
      <li>{{icon:briefcase}}<span><strong>9 years</strong> in pricing at two B2B SaaS scale-ups</span></li>
      <li>{{icon:chart-line-up}}<span><strong>63 pricing pages</strong> rebuilt since 2021</span></li>
      <li>{{icon:medal}}<span>Speaker, <strong>Pricing Summit Milan 2024</strong></span></li>
      <li>{{icon:certificate}}<span>MSc Economics, <strong>Bocconi</strong></span></li>
    </ul>
    <p class="fb1-contact"><a href="#">{{icon:envelope-simple}}marta@pricingdesk.eu</a> · <a href="#">{{icon:linkedin-logo}}LinkedIn</a></p>
  </div>
</section>`,
      css: `
.fb1{display:grid;grid-template-columns:minmax(200px,300px) 1fr;gap:clamp(20px,4vw,40px);align-items:center;max-width:860px}
.fb1-ph{aspect-ratio:3/4}
.fb1-k{margin:0 0 6px;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.fb1-h{margin:0;font:var(--display-weight) 28px/1.1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.fb1-role{margin:2px 0 14px;color:var(--ink-2)}
.fb1-why{color:var(--ink);margin:0 0 16px;font-size:16px;line-height:1.55;max-width:58ch}
.fb1-c{display:grid;gap:8px;margin:0 0 16px;padding:0;list-style:none;font-size:15px;color:var(--ink-2)}
.fb1-c li{display:flex;gap:10px;align-items:flex-start;padding-bottom:8px;border-bottom:1px solid var(--line)}
.fb1-c .cl-icon{font-size:18px;margin-top:1px}
.fb1-c strong{color:var(--ink)}
.fb1-contact{margin:0;font-size:14px}
.fb1-contact{color:var(--ink-3)}
.fb1-contact .cl-icon{font-size:17px}
.fb1-contact a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--ink);text-underline-offset:3px}
.fb1-contact a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
@media (max-width:620px){.fb1{grid-template-columns:1fr}.fb1-fr{max-width:260px}}`
    },
    {
      id: 'founder-block-letter',
      name: 'Signed founder letter',
      note: 'Direct-response "letter from the founder": serif body, first person, handwritten-style signature and the name typed under it.',
      tags: ['direct-response', 'DTC', 'editorial'],
      html: `
<article class="fb2" aria-labelledby="fb2-h">
  <h3 class="fb2-h" id="fb2-h">Why we make <span class="cl-mark">only one knife</span></h3>
  <p>In 2017 I bought eleven chef's knives in a year and returned nine. They were either beautiful and soft, or hard and impossible to sharpen at home.</p>
  <p>So we make one: 52100 steel, hardened to 61 HRC, sharpened by hand in Maniago. If it ever chips in normal use, we replace it. That promise has cost us 38 knives since 2019.</p>
  <footer class="fb2-sig">
    <span class="cl-avatar fb2-av">{{photo:f-man-6|Luca Ferrante}}</span>
    <span class="fb2-hand" aria-hidden="true">Luca Ferrante</span>
    <span class="fb2-name">Luca Ferrante, founder, Forgia Uno</span>
  </footer>
</article>`,
      css: `
.fb2{max-width:600px;padding:clamp(24px,4vw,40px);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m);font:400 18px/1.65 var(--font-display);color:var(--ink)}
.fb2-h{margin:0 0 14px;font:var(--display-weight) 28px/1.15 var(--font-display);letter-spacing:var(--display-tracking)}
.fb2 p{margin:0 0 14px}
.fb2-sig{display:grid;grid-template-columns:auto 1fr;column-gap:14px;row-gap:2px;align-items:end;margin-top:20px;padding-top:18px;border-top:1px solid var(--line)}
.fb2-av{--size:56px;grid-row:span 2}
.fb2-hand{font:italic 400 34px/1 "Snell Roundhand","Brush Script MT",cursive;color:var(--ink);transform:rotate(-3deg);transform-origin:left;width:max-content}
.fb2-name{font:500 13px/1.4 var(--font-text);color:var(--ink-2)}`
    },
    {
      id: 'founder-block-hero',
      name: 'Founder in the hero',
      note: 'Personal brand hero (ATF-009): the person is the visual, facing the headline; credentials as one compact line under the CTA.',
      tags: ['personal brand', 'hero', 'coach'],
      bleed: true,
      html: `
<section class="fb3 cl-glow">
  <div class="fb3-t">
    <p class="fb3-k">Running coach · Turin</p>
    <h2 class="fb3-h">Your first marathon, <span class="cl-mark">without the knee pain</span> that stopped you last time</h2>
    <a class="cl-btn" href="#">Book a free gait check {{icon:arrow-right:regular}}</a>
    <p class="fb3-cred">{{icon:seal-check}}<span><strong>Davide Rinaldi</strong> · Physiotherapist, 14 years · 412 runners coached to a finish</span></p>
  </div>
  <div class="cl-frame fb3-fr"><div class="cl-photo fb3-ph">{{photo:f-man-3|Davide Rinaldi, running coach and physiotherapist}}</div></div>
</section>`,
      css: `
.fb3{display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(20px,4vw,48px);align-items:center;padding:clamp(28px,5vw,64px) clamp(16px,5vw,56px);background-color:var(--paper)}
.fb3-k{margin:0 0 10px;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.fb3-h{margin:0 0 24px;font:var(--display-weight) clamp(28px,4.4vw,48px)/1.05 var(--font-display);letter-spacing:var(--display-tracking);max-width:18ch;color:var(--ink)}
.fb3 .cl-btn{text-decoration:none}
.fb3-cred{display:flex;gap:8px;align-items:flex-start;margin:16px 0 0;font-size:14px;color:var(--ink-2)}
.fb3-cred .cl-icon{font-size:18px}
.fb3-cred strong{color:var(--ink)}
.fb3-ph{aspect-ratio:4/5}
@media (max-width:700px){.fb3{grid-template-columns:1fr}.fb3-fr{order:2}.fb3-ph{aspect-ratio:16/10;max-height:260px}.fb3-ph img{object-position:50% 25%}}`
    },
    {
      id: 'founder-block-media-row',
      name: 'Compact with media mentions',
      note: 'Small avatar, name and role, then a grey "Featured in" row of 4 wordmarks. Fits under a sales-page headline or a course card.',
      tags: ['course', 'creator', 'compact'],
      html: `
<div class="fb4">
  <div class="fb4-who">
    <span class="cl-avatar" style="--size:64px">{{photo:f-woman-4|Sara Valli, food photographer}}</span>
    <p><strong>Sara Valli</strong><span>Food photographer, 11 years, clients incl. Molino Verde and Casa Orsini</span></p>
  </div>
  <span class="cl-rule fb4-rule"><i></i></span>
  <p class="fb4-lbl">Work featured in</p>
  <div class="fb4-logos">
    <span class="cl-logo" data-style="5">La Cucina</span>
    <span class="cl-logo" data-style="4">Gusto Mag</span>
    <span class="cl-logo" data-style="2">Saveur Italia</span>
    <span class="cl-logo" data-style="3">Plate Daily</span>
  </div>
</div>`,
      css: `
.fb4{max-width:560px}
.fb4-who{display:flex;gap:14px;align-items:center}
.fb4-who p{margin:0;display:grid;gap:2px;font-size:14px;color:var(--ink-2)}
.fb4-who strong{font:var(--display-weight) 18px/1.2 var(--font-display);color:var(--ink)}
.fb4-rule{margin-top:18px}
.fb4-lbl{margin:14px 0 10px;font:600 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.1em;color:var(--ink-2)}
.fb4-logos{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center}
.fb4-logos .cl-logo{font-size:18px;color:var(--ink-2)}`
    },
    {
      id: 'founder-block-numbers',
      name: 'Authority by numbers',
      note: 'Acquisition.com pattern for B2B: no face, the authority is four counters with sources. Use when a founder photo would read "small shop".',
      tags: ['B2B', 'agency', 'enterprise'],
      html: `
<section class="fb5" aria-label="Track record">
  <p class="fb5-k">Northbeam Advisory, since 2012</p>
  <ul class="fb5-g">
    <li class="cl-spot">{{icon:buildings}}<span class="fb5-n cl-tnum">140+</span>mid-market ERP migrations</li>
    <li class="cl-spot">{{icon:trend-up}}<span class="fb5-n cl-tnum">€2.1B</span>client revenue on our systems</li>
    <li class="cl-spot">{{icon:rocket-launch}}<span class="fb5-n cl-tnum">0</span>failed go-lives since 2016</li>
    <li class="cl-spot">{{icon:shield-check}}<span class="fb5-n">ISO 27001</span>certified, audited yearly</li>
  </ul>
</section>`,
      css: `
.fb5{max-width:880px}
.fb5-k{margin:0 0 14px;font:600 13px/1 var(--font-text);color:var(--ink-2)}
.fb5-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:1px;margin:0;padding:0;list-style:none;background:var(--line);border:1px solid var(--line);border-radius:var(--radius-m);overflow:hidden}
.fb5-g li{display:grid;gap:6px;align-content:start;padding:18px;background:var(--surface);font-size:14px;color:var(--ink-2)}
.fb5-g .cl-icon{font-size:22px;margin-bottom:6px}
.fb5-n{font:var(--display-weight) clamp(28px,4vw,40px)/1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}`
    },
    {
      id: 'founder-block-quote-card',
      name: 'Quote card with method',
      note: 'For clinics and practices: a pull quote of method, the practitioner\'s face and the registration number you can check.',
      tags: ['health', 'clinic', 'card'],
      html: `
<figure class="fb6">
  {{icon:quotes:fill}}
  <blockquote class="fb6-q">"I don't treat the knee. I find out why the knee is doing the hip's job, and we fix that <span class="cl-mark">in six sessions or fewer</span>."</blockquote>
  <figcaption class="fb6-by">
    <span class="cl-avatar" style="--size:56px">{{photo:f-woman-7|Dr. Elena Bassi, sports physiotherapist}}</span>
    <span><strong>Dr. Elena Bassi</strong>Sports physiotherapist · Reg. no. TO-4471 · <a href="#">{{icon:seal-check}}Check on the national register</a></span>
  </figcaption>
</figure>`,
      css: `
.fb6{max-width:540px;margin:0;padding:28px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.fb6>.cl-icon{font-size:30px;color:var(--em);margin-bottom:10px}
.fb6-q{margin:0 0 18px;font:var(--display-weight) clamp(19px,2.4vw,22px)/1.35 var(--font-display);letter-spacing:-.01em;color:var(--ink)}
.fb6-by{display:flex;gap:12px;align-items:center}
.fb6-by span:last-child{display:grid;gap:2px;font-size:13px;color:var(--ink-2)}
.fb6-by strong{font-size:16px;color:var(--ink)}
.fb6-by a{display:inline-flex;align-items:center;gap:5px;color:var(--ink);text-underline-offset:3px}
.fb6-by a .cl-icon{font-size:16px}
.fb6-by a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}`
    },
    {
      id: 'founder-block-team-strip',
      name: 'Small team strip',
      note: 'When two or three people deliver the work (studio, agency): three faces, names and one hard credential each, plus who answers the email.',
      tags: ['studio', 'agency', 'services'],
      html: `
<section class="fb7" aria-labelledby="fb7-h">
  <h3 class="fb7-h" id="fb7-h">The three people who will build your site</h3>
  <ul class="fb7-g">
    <li><div class="cl-photo">{{photo:f-woman-5|Anna Greco, design lead}}</div><strong>Anna Greco</strong><span>Design lead, 12 years, ex-design consultancy lead</span></li>
    <li><div class="cl-photo">{{photo:f-man-2|Tommaso Riva, developer}}</div><strong>Tommaso Riva</strong><span>Developer, 80+ Shopify stores shipped</span></li>
    <li><div class="cl-photo">{{photo:f-woman-8|Ilaria Conti, copy and SEO}}</div><strong>Ilaria Conti</strong><span>Copy and SEO, writes in IT and EN</span></li>
  </ul>
  <p class="fb7-n">{{icon:envelope-simple}}<span>You email Anna directly: <a href="#">anna@studiogreco.it</a>, reply within one working day.</span></p>
</section>`,
      css: `
.fb7{max-width:760px}
.fb7-h{margin:0 0 18px;font:var(--display-weight) 24px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.fb7-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:18px;margin:0;padding:0;list-style:none}
.fb7-g li{display:grid;gap:4px;font-size:14px;color:var(--ink-2)}
.fb7-g .cl-photo{aspect-ratio:3/4;margin-bottom:8px}
.fb7-g strong{font-size:16px;color:var(--ink)}
.fb7-n{display:flex;gap:8px;align-items:flex-start;margin:20px 0 0;padding-top:14px;border-top:1px solid var(--line);font-size:14px;color:var(--ink-2)}
.fb7-n .cl-icon{font-size:18px}
.fb7-n a{color:var(--ink);text-underline-offset:3px}
.fb7-n a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}`
    },
    {
      id: 'founder-block-timeline',
      name: 'Credential timeline',
      note: 'For career-driven authority (ex-employee of known firms, author): a vertical timeline of 4 dated milestones next to a small portrait.',
      tags: ['consultant', 'B2B', 'editorial'],
      html: `
<section class="fb8" aria-labelledby="fb8-h">
  <div class="fb8-who">
    <div class="cl-frame"><div class="cl-photo fb8-ph">{{photo:f-man-1|Paolo Serra, supply-chain consultant}}</div></div>
    <h3 class="fb8-h" id="fb8-h">Paolo Serra</h3>
    <p>Supply-chain consultant for food producers</p>
  </div>
  <ol class="fb8-tl">
    <li><b class="cl-tnum">2009</b>Logistics planner, a national pasta maker</li>
    <li><b class="cl-tnum">2015</b>Head of operations, a 400-store grocery chain</li>
    <li><b class="cl-tnum">2020</b>Independent; 31 producers since</li>
    <li class="fb8-now"><b class="cl-tnum">2024</b>Author of <em>Cold Chain, Warm Margins</em></li>
  </ol>
</section>`,
      css: `
.fb8{display:grid;grid-template-columns:200px 1fr;gap:28px;max-width:720px;align-items:start}
.fb8-ph{aspect-ratio:3/4}
.fb8-h{margin:14px 0 2px;font:var(--display-weight) 22px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.fb8-who p{margin:0;font-size:14px;color:var(--ink-2)}
.fb8-tl{position:relative;display:grid;gap:18px;margin:0;padding:0 0 0 22px;list-style:none;border-left:1px solid var(--hairline);font-size:15px;color:var(--ink)}
.fb8-tl li{position:relative;display:grid;gap:2px}
.fb8-tl li::before{content:"";position:absolute;left:-28.5px;top:3px;width:12px;height:12px;border-radius:50%;background:var(--paper);border:1px solid var(--em)}
.fb8-tl .fb8-now::before{background:var(--em)}
.fb8-tl b{font:600 13px/1 var(--font-mono);color:var(--ink-2)}
@media (max-width:560px){.fb8{grid-template-columns:1fr}.fb8-who .cl-frame{max-width:200px}}`
    },
    {
      id: 'founder-block-mobile-card',
      name: 'Mobile "about the maker" card',
      note: 'Founder-led DTC product page on mobile: a compact horizontal card under the reviews, with a link to the full story.',
      tags: ['DTC', 'mobile', 'PDP'],
      html: `
<a class="fb9 cl-spot" href="#story">
  <div class="cl-photo fb9-ph">{{photo:f-woman-6|Giulia Marino in her ceramics studio}}</div>
  <span class="fb9-t">
    <span class="fb9-k">Made by</span>
    <strong>Giulia Marino, ceramicist</strong>
    <span>Every mug thrown by hand in her Grottaglie studio, 22 a day.</span>
    <span class="fb9-more">Read Giulia's story {{icon:arrow-right:regular}}</span>
  </span>
</a>`,
      css: `
.fb9{position:relative;display:flex;gap:14px;align-items:stretch;max-width:420px;padding:12px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);text-decoration:none}
.fb9:hover{border-color:var(--ink-3)}
.fb9:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.fb9-ph{flex:none;width:96px;aspect-ratio:3/4;border-radius:var(--radius-s)}
.fb9-t{display:grid;gap:3px;align-content:center;font-size:13px;color:var(--ink-2)}
.fb9-k{font:600 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em}
.fb9-t strong{font-size:16px;color:var(--ink)}
.fb9-more{display:inline-flex;align-items:center;gap:6px;margin-top:4px;font-weight:600;color:var(--ink)}
.fb9-more .cl-icon{color:inherit;transition:transform .3s var(--ease-out)}
.fb9:hover .fb9-more .cl-icon{transform:translateX(3px)}`
    },
    {
      id: 'founder-block-two-sided',
      name: 'Credentials plus an honest limit',
      note: 'Two-sided authority (AU-019, AU-017): what the expert is great at and the one thing they do not do, which makes the rest more credible.',
      tags: ['consultant', 'coach', 'high ticket'],
      html: `
<section class="fb10" aria-labelledby="fb10-h">
  <div class="fb10-top">
    <span class="cl-avatar" style="--size:72px">{{photo:f-woman-3|Roberta Aimi, tax adviser}}</span>
    <div><h3 class="fb10-h" id="fb10-h">Roberta Aimi, tax adviser for freelancers</h3><p>{{icon:certificate}} Chartered accountant since 2011 · ODCEC Milano no. 9182</p></div>
  </div>
  <div class="fb10-g">
    <div><p class="fb10-l">What I'm good at</p><ul><li>{{icon:check}}Forfettario vs ordinario, with the numbers</li><li>{{icon:check}}Moving from Italy to the EU and back</li><li>{{icon:check}}VAT for selling digital products abroad</li></ul></div>
    <div><p class="fb10-l fb10-no">What I don't do</p><ul><li>{{icon:x}}Companies with employees: I'll refer you to a colleague I trust.</li></ul></div>
  </div>
</section>`,
      css: `
.fb10{max-width:680px;padding:24px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.fb10-top{display:flex;gap:16px;align-items:center;margin-bottom:18px}
.fb10-h{margin:0;font:var(--display-weight) 22px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.fb10-top p{margin:4px 0 0;font-size:13px;color:var(--ink-2)}
.fb10-top .cl-icon{font-size:16px}
.fb10-g{display:grid;grid-template-columns:3fr 2fr;gap:20px}
.fb10-g ul{margin:0;padding:0;list-style:none;display:grid;gap:8px;font-size:14px;color:var(--ink)}
.fb10-g li{display:flex;gap:8px;align-items:flex-start}
.fb10-g li .cl-icon{font-size:17px;margin-top:1px;color:var(--positive)}
.fb10-g div:last-child li .cl-icon{color:var(--ink-3)}
.fb10-g div:last-child{padding-left:20px;border-left:1px solid var(--line)}
.fb10-l{margin:0 0 8px;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink)}
.fb10-l.fb10-no{color:var(--ink-2)}
@media (max-width:560px){.fb10-g{grid-template-columns:1fr}.fb10-g div:last-child{padding:16px 0 0;border-left:0;border-top:1px solid var(--line)}}`
    }
  ]
});
