CL.element({
  id: 'avatar-counter',
  family: 'people-proof',
  name: 'Avatar stack counter',
  summary: 'A row of overlapping small faces with a real count ("Join 12,400 designers"), sitting next to the email field or under the CTA.',
  what: 'A compact descriptive norm: it tells the visitor that many people like them already said yes. The faces make the number feel like people instead of a statistic; the label says who they are. It works only when the number is large for the category and the group is close to the visitor (same job, city or situation).',
  use: [
    'Newsletter, waitlist and lead-magnet forms: "Join 12,400 marketers who read it every Tuesday".',
    'Under the primary CTA of a course, community, app or product with a large real base.',
    'When you can name the group precisely ("2,300 Italian architects") instead of "10,000+ users".'
  ],
  avoid: [
    'The number is small for the category ("Join 37 users"): a low count is negative social proof. Use a testimonial, a trend or the founder instead.',
    'An expert audience choosing on function (developers, procurement): counts may be ignored, show what it does.',
    'You cannot back the number with your data at the moment it is shown.'
  ],
  placement: 'Within **8–16 px** of the email field or the button (above, below or inside the form card). Faces **24–32 px** overlapping by **25–35%**, 3–5 of them; count bold at text size; label in secondary colour.',
  rules: [
    'Show a counter **only above a credible threshold** for the category; set it dynamically (hide under N). Below it, switch to a testimonial, rating + count or logos.',
    'Make the norm **local**: profession, city, situation ("2,300 architects in Italy", "4,100 nurses in the UK"), never just "users".',
    '**Round down** and add "+" ("12,400+"), never an invented round number; keep the source updatable (date or "this week").',
    '**3–5 avatars, 24–32 px**, overlapping by 25–35% with a 2 px ring in the background colour; use real (opt-in) photos of members.',
    'The count reads as one sentence with a verb: "Join", "read by", "bought by". Number in **bold**, label in ≥ 4.5:1 secondary text.',
    'Place it **within 16 px** of the field or button it supports.',
    'Count-up animation at most once on entry (≤ 800 ms), disabled under `prefers-reduced-motion`.'
  ],
  mistakes: [
    '"Join 37 users": a low number tells the visitor that almost nobody chose this.',
    'Generic "10,000+" when you could say "2,300 designers in Milan".',
    'Stock faces or the same avatars on every site that uses the plugin.',
    'A counter with no clear unit (people? downloads? visits?).'
  ],
  dp: 'Random or hard-coded numbers presented as live counts are a catalogued dark pattern: Mathur et al. 2019 found 29 deceptive activity messages on 20 sites, with numbers generated at random or never changing. Fake social proof is a banned practice under the EU UCPD (Annex I) and the UK DMCC Act, and the FTC treats it as deceptive.',
  principles: [
    { id: 'SP-038', name: '"Join 10,000+ subscribers": proof in newsletters and lead magnets', grade: 'C', note: 'Say who they are; round down; show only above threshold.' },
    { id: 'SP-031', name: 'Backfire of low numbers (negative social proof)', grade: 'C', note: 'Taloon: removing share buttons with mostly 0 shares, +11.9% add-to-cart clicks.' },
    { id: 'SP-032', name: 'Social counts: "X customers", "X people bought"', grade: 'C' },
    { id: 'SP-003', name: 'Descriptive vs injunctive norms (focus theory)', grade: 'A' },
    { id: 'SP-004', name: 'Provincial norms and hotel towels (Goldstein, Cialdini & Griskevicius 2008)', grade: 'D', note: 'The closer the group to the reader, the stronger the norm; the replication is weaker (grade D).' },
    { id: 'SP-039', name: 'Similarity: "people like you"', grade: 'B' }
  ],
  evidence: 'Goldstein, Cialdini & Griskevicius 2008: descriptive norms beat the standard appeal and work better when "provincial" (guests of **this room**). VWO Taloon: removing share buttons that mostly showed 0 shares raised add-to-cart clicks **+11.9%**. BrightLocal 2026: **47%** will not use a business with fewer than 20 reviews. No public A/B test verified on the "Join X+" format itself.',
  designRules: ['SP-012', 'CTA-010', 'CTA-021'],
  sources: [
    { label: 'Goldstein, Cialdini & Griskevicius 2008, Journal of Consumer Research', url: 'https://doi.org/10.1086/586910' },
    { label: 'NN/g, Social proof in UX', url: 'https://www.nngroup.com/articles/social-proof-ux/' },
    { label: 'VWO, Taloon case study', url: 'https://vwo.com/success-stories/taloon/' }
  ],
  checklist: [
    '**The count is real, above the category threshold, rounded down and names who the people are.**',
    'Sits within 16 px of the field or button it supports.',
    'Hidden (replaced by another proof) when the number is below threshold.'
  ],
  variants: [
    {
      id: 'avatar-counter-classic',
      name: 'Overlapping faces + count',
      note: 'The default: four overlapping faces, bold number, who they are. Under a SaaS or community hero CTA.',
      tags: ['SaaS', 'community', 'CTA'],
      html: `
<div class="ac1">
  <span class="ac1-faces" aria-hidden="true">
    <span class="cl-avatar">{{photo:f-woman-2}}</span><span class="cl-avatar">{{photo:f-man-1}}</span><span class="cl-avatar">{{photo:f-woman-6}}</span><span class="cl-avatar">{{photo:f-man-5}}</span>
  </span>
  <p class="ac1-txt">Used by <strong class="cl-tnum">12,400+</strong> product designers</p>
</div>`,
      css: `
.ac1{display:inline-flex;align-items:center;gap:var(--space-3);flex-wrap:wrap}
.ac1-faces{display:flex}
.ac1-faces .cl-avatar{--size:32px;box-shadow:0 0 0 2px var(--paper)}
.ac1-faces .cl-avatar + .cl-avatar{margin-left:-10px}
.ac1-txt{margin:0;font-size:15px;color:var(--ink-2)}
.ac1-txt strong{color:var(--ink)}`
    },
    {
      id: 'avatar-counter-stars',
      name: 'Faces + stars',
      note: 'Avatars with the rating line beside them: two proofs in one line. Popular on course and template landing pages.',
      tags: ['course', 'info product', 'hero'],
      html: `
<div class="ac2">
  <span class="ac2-faces" aria-hidden="true">
    <span class="cl-avatar">{{photo:f-man-2}}</span><span class="cl-avatar">{{photo:f-woman-4}}</span><span class="cl-avatar">{{photo:f-man-6}}</span><span class="cl-avatar">{{photo:f-woman-7}}</span><span class="cl-avatar">{{photo:f-man-8}}</span>
  </span>
  <div class="ac2-txt">
    <a class="ac2-rate" href="#reviews"><span class="cl-stars" style="--rating:4.8" role="img" aria-label="Rated 4.8 out of 5"></span><b>4.8</b> from 1,930 reviews</a>
    <span><b class="cl-tnum">6,200+</b> freelance writers enrolled</span>
  </div>
</div>`,
      css: `
.ac2{display:inline-flex;align-items:center;gap:var(--space-3);flex-wrap:wrap}
.ac2-faces{display:flex}
.ac2-faces .cl-avatar{--size:36px;box-shadow:0 0 0 3px var(--paper)}
.ac2-faces .cl-avatar + .cl-avatar{margin-left:-12px}
.ac2-txt{display:grid;gap:0;font-size:14px;color:var(--ink-2)}
.ac2-txt b{color:var(--ink)}
.ac2-rate{display:inline-flex;align-items:center;gap:6px;min-height:28px;color:var(--ink-2);text-decoration:none}
.ac2-rate .cl-stars{--star-size:15px}
.ac2-rate:hover{text-decoration:underline}
.ac2-rate:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'avatar-counter-email',
      name: 'Under the email field',
      note: 'SP-038 in place: newsletter inline form, the counter 12 px under the field with the reading ritual ("every Tuesday").',
      tags: ['newsletter', 'lead gen', 'form'],
      html: `
<form class="ac3" onsubmit="return false">
  <label class="ac3-l" for="ac3-e">Get the Tuesday teardown</label>
  <div class="ac3-row">
    <span class="ac3-field">{{icon:envelope-simple}}<input class="ac3-in" id="ac3-e" type="email" autocomplete="email" placeholder="you@company.com"></span>
    <button class="cl-btn ac3-btn" type="submit">Subscribe free {{icon:arrow-right:regular}}</button>
  </div>
  <p class="ac3-proof">
    <span class="ac3-faces" aria-hidden="true"><span class="cl-avatar">{{photo:f-woman-8}}</span><span class="cl-avatar">{{photo:f-man-4}}</span><span class="cl-avatar">{{photo:f-woman-3}}</span></span>
    Join <b class="cl-tnum">18,600</b> growth marketers, incl. teams at Monzo and Deliveroo
  </p>
</form>`,
      css: `
.ac3{max-width:480px;display:grid;gap:var(--space-2)}
.ac3-l{font:var(--display-weight) 18px/1.2 var(--font-display);color:var(--ink)}
.ac3-row{display:flex;flex-wrap:wrap;gap:var(--space-2)}
.ac3-field{position:relative;flex:1 1 220px;display:flex}
.ac3-field > .cl-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none}
.ac3-in{flex:1;width:100%;min-height:52px;padding:0 14px 0 42px;border:1px solid var(--hairline);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font:inherit;font-size:15px}
.ac3-in:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.ac3-btn{flex:0 0 auto}
.ac3-proof{margin:4px 0 0;display:flex;align-items:center;gap:10px;font-size:13px;color:var(--ink-2)}
.ac3-proof b{color:var(--ink)}
.ac3-faces{display:flex;flex:none}
.ac3-faces .cl-avatar{--size:24px;box-shadow:0 0 0 2px var(--paper)}
.ac3-faces .cl-avatar + .cl-avatar{margin-left:-8px}`
    },
    {
      id: 'avatar-counter-pill',
      name: 'Eyebrow pill',
      note: 'Faces and count in a pill above the H1, the Linear/Vercel-era hero eyebrow. Links to the community or wall of love.',
      tags: ['SaaS', 'hero', 'eyebrow'],
      html: `
<div class="ac4">
  <a class="ac4-pill" href="#">
    <span class="ac4-faces" aria-hidden="true"><span class="cl-avatar">{{photo:f-man-7}}</span><span class="cl-avatar">{{photo:f-woman-5}}</span><span class="cl-avatar">{{photo:f-man-3}}</span></span>
    <span><b class="cl-tnum">3,100</b> indie studios ship with Patchwork</span>
    <span class="ac4-arr">{{icon:arrow-right:regular}}</span>
  </a>
  <h2 class="ac4-h">Release notes your players <span class="cl-mark">actually read</span></h2>
</div>`,
      css: `
.ac4{display:grid;gap:var(--space-4);justify-items:start;max-width:620px}
.ac4-pill{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:4px 14px 4px 5px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);color:var(--ink-2);font-size:14px;text-decoration:none}
.ac4-pill b{color:var(--ink)}
.ac4-pill:hover{border-color:var(--ink-3)}
.ac4-pill:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.ac4-faces{display:flex}
.ac4-faces .cl-avatar{--size:30px;box-shadow:0 0 0 2px var(--surface)}
.ac4-faces .cl-avatar + .cl-avatar{margin-left:-9px}
.ac4-arr .cl-icon{font-size:16px;color:var(--ink-2);transition:transform .3s var(--ease-out)}
.ac4-pill:hover .ac4-arr .cl-icon{transform:translateX(3px)}
.ac4-h{margin:0;font:var(--display-weight) clamp(30px,4.6vw,48px)/1.05 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}`
    },
    {
      id: 'avatar-counter-weekly',
      name: 'With "+N this week"',
      note: 'A dynamic norm (SP-007 principle: "more and more people…"): total plus the recent trend, timestamped. Waitlists and launches.',
      tags: ['waitlist', 'launch', 'app'],
      html: `
<div class="ac5 cl-spot">
  <span class="ac5-faces" aria-hidden="true"><span class="cl-avatar">{{photo:f-woman-1}}</span><span class="cl-avatar">{{photo:f-man-8}}</span><span class="cl-avatar">{{photo:f-woman-6}}</span><span class="cl-avatar">{{photo:f-man-2}}</span></span>
  <div class="ac5-txt">
    <p><b class="cl-tnum">4,218</b> runners on the waitlist</p>
    <p class="ac5-trend">{{icon:trend-up}}<b class="cl-tnum">+386</b> joined this week · updated Sun 9am</p>
  </div>
  <a class="cl-btn ac5-btn" href="#">Join the waitlist {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.ac5{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-3) var(--space-4);max-width:560px;padding:var(--space-4);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m)}
.ac5-faces{display:flex}
.ac5-faces .cl-avatar{--size:34px;box-shadow:0 0 0 2px var(--surface)}
.ac5-faces .cl-avatar + .cl-avatar{margin-left:-11px}
.ac5-txt{flex:1 1 200px}
.ac5-txt p{margin:0;font-size:15px;color:var(--ink)}
.ac5-txt .ac5-trend{font-size:13px;color:var(--ink-2);display:flex;align-items:center;gap:6px}
.ac5-trend b{color:var(--ink)}
.ac5-trend .cl-icon{font-size:16px;color:var(--positive)}
.ac5-btn{flex:0 0 auto}`
    },
    {
      id: 'avatar-counter-local-norm',
      name: 'Profession + country norm',
      note: 'The provincial norm made literal: "2,300 architects in Italy" with a role tag on each face. Professional SaaS and associations.',
      tags: ['B2B', 'professional', 'local norm'],
      html: `
<figure class="ac6">
  <ul class="ac6-faces" aria-label="Some of our members">
    <li><span class="cl-avatar" style="--size:48px" aria-hidden="true">{{photo:f-woman-4}}</span><span>Giulia B.<small>{{icon:map-pin}}Milan</small></span></li>
    <li><span class="cl-avatar" style="--size:48px" aria-hidden="true">{{photo:f-man-3}}</span><span>Marco R.<small>{{icon:map-pin}}Turin</small></span></li>
    <li><span class="cl-avatar" style="--size:48px" aria-hidden="true">{{photo:f-woman-7}}</span><span>Elena F.<small>{{icon:map-pin}}Bologna</small></span></li>
    <li><span class="cl-avatar" style="--size:48px" aria-hidden="true">{{photo:f-man-6}}</span><span>Luca C.<small>{{icon:map-pin}}Naples</small></span></li>
  </ul>
  <figcaption class="ac6-cap"><b class="cl-tnum">2,300</b> architects in Italy file their building-permit drawings with Tavola</figcaption>
</figure>`,
      css: `
.ac6{margin:0;max-width:560px;display:grid;gap:var(--space-4)}
.ac6-faces{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:var(--space-4)}
.ac6-faces li{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;color:var(--ink)}
.ac6-faces small{display:flex;align-items:center;gap:3px;font-weight:400;font-size:12px;color:var(--ink-2)}
.ac6-faces small .cl-icon{font-size:13px}
.ac6-faces .cl-avatar{box-shadow:0 0 0 1px var(--line)}
.ac6-cap{font:var(--display-weight) clamp(18px,2.4vw,22px)/1.3 var(--font-display);color:var(--ink-2)}
.ac6-cap b{color:var(--ink)}`
    },
    {
      id: 'avatar-counter-big-centered',
      name: 'Big centred counter',
      note: 'The NN/g "over 100 million served" archetype: a large number with a ring of faces, centred, as a section of its own.',
      tags: ['section', 'consumer app', 'milestone'],
      bleed: true,
      html: `
<section class="ac7 cl-glow">
  <div class="ac7-faces" aria-hidden="true">
    <span class="cl-avatar">{{photo:f-woman-3}}</span><span class="cl-avatar">{{photo:f-man-5}}</span><span class="cl-avatar">{{photo:f-woman-8}}</span><span class="cl-avatar">{{photo:f-man-1}}</span><span class="cl-avatar">{{photo:f-woman-2}}</span><span class="cl-avatar">{{photo:f-man-7}}</span><span class="cl-avatar">{{photo:f-woman-5}}</span>
  </div>
  <p class="ac7-num"><span class="cl-tnum" data-to="1240000">1,240,000+</span></p>
  <p class="ac7-lbl">people have learned to cook a weeknight dinner in under 30 minutes with Mise</p>
  <p class="ac7-src">{{icon:download-simple}}App Store and Google Play installs, October 2026</p>
</section>`,
      css: `
.ac7{display:grid;justify-items:center;text-align:center;gap:var(--space-3);padding:clamp(40px,7vw,96px) var(--space-5);background:var(--accent-soft)}
.ac7-faces{display:flex}
.ac7-faces .cl-avatar{--size:44px;box-shadow:0 0 0 3px var(--accent-soft)}
.ac7-faces .cl-avatar + .cl-avatar{margin-left:-14px}
.ac7-num{margin:0;font:var(--display-weight) clamp(52px,10vw,112px)/1 var(--font-display);letter-spacing:-.04em;color:var(--ink)}
.ac7-num .cl-tnum{color:var(--em)}
.ac7-lbl{margin:0;max-width:34ch;font-size:clamp(17px,2vw,20px);color:var(--ink)}
.ac7-src{margin:0;display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ink-2)}
.ac7-src .cl-icon{font-size:15px}`,
      js: `
// Count-up once on entry, max 800 ms, skipped with reduced motion.
const root = document.querySelector('.ac7');
if (root && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const el = root.querySelector('[data-to]');
  const to = Number(el.dataset.to);
  const io = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return;
    io.disconnect();
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 800);
      el.textContent = Math.floor(to * (1 - Math.pow(1 - p, 3))).toLocaleString('en-GB') + '+';
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  io.observe(el);
}`
    },
    {
      id: 'avatar-counter-inline-sentence',
      name: 'Inline in the sentence',
      note: 'Tiny faces embedded in running copy, Superhuman/Notion style: "…trusted by [faces] 840 clinics". Editorial pages.',
      tags: ['editorial', 'inline', 'health services'],
      html: `
<p class="ac8">Our booking software is already used by <span class="ac8-chip"><span class="ac8-faces" aria-hidden="true"><span class="cl-avatar">{{photo:f-woman-6}}</span><span class="cl-avatar">{{photo:f-man-4}}</span><span class="cl-avatar">{{photo:f-woman-1}}</span></span><b class="cl-tnum">840</b> physio clinics</span> across the UK and Ireland, from single-room practices to 14-site groups.</p>`,
      css: `
.ac8{margin:0;max-width:620px;font:var(--display-weight) clamp(20px,2.6vw,26px)/1.5 var(--font-display);color:var(--ink-2)}
.ac8-chip{display:inline-flex;align-items:center;gap:6px;padding:0 10px 0 3px;border-radius:var(--radius-pill);background:var(--surface-2);color:var(--ink);vertical-align:middle;line-height:1.6;white-space:nowrap}
.ac8-faces{display:inline-flex}
.ac8-faces .cl-avatar{--size:24px;box-shadow:0 0 0 2px var(--surface-2)}
.ac8-faces .cl-avatar + .cl-avatar{margin-left:-8px}`
    },
    {
      id: 'avatar-counter-mobile',
      name: 'Mobile compact under CTA',
      note: 'Full-width button, then one 13 px line with three 24 px faces. Fits the thumb zone without pushing anything below the fold.',
      tags: ['mobile', 'e-commerce', 'CTA'],
      html: `
<div class="ac9">
  <a class="cl-btn ac9-btn" href="#">{{icon:shopping-bag:regular}}Add to bag · £34</a>
  <p class="ac9-line">
    <span class="ac9-faces" aria-hidden="true"><span class="cl-avatar">{{photo:f-woman-7}}</span><span class="cl-avatar">{{photo:f-man-2}}</span><span class="cl-avatar">{{photo:f-woman-4}}</span></span>
    <span><b class="cl-tnum">21,000+</b> bought in 2026</span>
  </p>
</div>`,
      css: `
.ac9{max-width:390px;display:grid;gap:10px}
.ac9-btn{display:flex;width:100%}
.ac9-line{margin:0;display:flex;justify-content:center;align-items:center;gap:8px;font-size:13px;color:var(--ink-2)}
.ac9-line b{color:var(--ink)}
.ac9-faces{display:flex}
.ac9-faces .cl-avatar{--size:24px;box-shadow:0 0 0 2px var(--paper)}
.ac9-faces .cl-avatar + .cl-avatar{margin-left:-8px}`
    },
    {
      id: 'avatar-counter-fake-live',
      name: 'Inflated live counter (DP)',
      note: 'What not to ship: a "live" number that starts high, ticks up at random and resets on reload, with recycled stock faces.',
      tags: ['dark pattern', 'e-commerce'],
      dp: 'Random, inflated counter presented as live activity. Mathur et al. 2019 catalogue it (numbers generated at random or hard-coded). Fake social proof is a banned practice under the EU UCPD and the UK DMCC Act and deceptive under the FTC Act. Do not ship.',
      html: `
<div class="ac10">
  <span class="ac10-faces" aria-hidden="true"><span class="cl-avatar">{{photo:f-man-5}}</span><span class="cl-avatar">{{photo:f-man-5}}</span><span class="cl-avatar">{{photo:f-man-5}}</span></span>
  <p class="ac10-txt" role="status" aria-live="off"><span class="ac10-dot" aria-hidden="true"></span><b class="ac10-n cl-tnum">48,912</b> people joined today!</p>
  <span class="ac10-flag">{{icon:warning}}Random number, resets on reload</span>
</div>`,
      css: `
.ac10{display:inline-flex;flex-wrap:wrap;align-items:center;gap:10px;padding:10px 14px;border:2px dashed var(--danger);border-radius:var(--radius-m);background:var(--danger-soft)}
.ac10-faces{display:flex}
.ac10-faces .cl-avatar{--size:28px;box-shadow:0 0 0 2px var(--danger-soft)}
.ac10-faces .cl-avatar + .cl-avatar{margin-left:-9px}
.ac10-txt{margin:0;display:flex;align-items:center;gap:6px;font-size:15px;color:var(--ink)}
.ac10-dot{width:8px;height:8px;border-radius:50%;background:var(--danger);animation:ac10-blink 1s infinite}
@keyframes ac10-blink{50%{opacity:.2}}
.ac10-flag{display:inline-flex;align-items:center;gap:6px;font:600 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.06em;color:var(--ink)}
.ac10-flag .cl-icon{font-size:15px;color:var(--danger)}`,
      js: `
// DP demo: the number is invented and grows at random. This is exactly what not to do.
const root = document.querySelector('.ac10');
if (root && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const n = root.querySelector('.ac10-n');
  let v = 48000 + Math.floor(Math.random() * 1500);
  n.textContent = v.toLocaleString('en-GB');
  setInterval(() => { v += 1 + Math.floor(Math.random() * 4); n.textContent = v.toLocaleString('en-GB'); }, 2200);
}`
    }
  ]
});
