CL.element({
  id: 'stat-counter',
  family: 'signals',
  name: 'Aggregate stat counter',
  summary: 'Two to four big, specific numbers ("12,400 clinics", "97.1% renew") in a row under the hero or near the CTA, each with a short unit label.',
  what: 'A counter turns "lots of people use this" into a fact the visitor can weigh. It works as a descriptive norm: the closer the group is to the visitor (same job, city, situation), the stronger the pull. It only helps when the number is big for the category; below that line, use a rating with count, logos or a growth trend instead.',
  use: [
    'You have a number that is **large for your category** (customers, orders, students, years, retention).',
    'You can make the norm local: "3,200 Italian architects", "1 in 5 dental clinics in Leeds".',
    'Small absolute numbers but strong growth: switch to a **dynamic norm** ("bookings doubled since March").',
    'Milestones worth announcing: "We just passed 5,000 customers".'
  ],
  avoid: [
    'The number is small ("Join 37 users"): it reads as negative social proof. Use a testimonial or the trend.',
    'An expert audience choosing on function (developer tools): Shen & Sood 2026 found bought GitHub stars had no detectable effect.',
    'You cannot source the number or it is a round guess.'
  ],
  placement: 'Directly under the hero CTA or as the first block of section two. Acquisition.com puts **4 counters at 40 px** at Y 639 on desktop (10,000 Businesses Advised · 81 NPS · 97.1% Retention · 12,000 Participants). Next to the CTA, not as an animated counter at the bottom of the page (AU-034).',
  rules: [
    '**3–4 counters** in a row at most; numbers **32–48 px** with `tabular-nums`, label **12–14 px** under each.',
    'Each number has a **clear unit and scope**: "orders shipped since 2019", not just "4.2M".',
    'Use **sharp numbers** when you can ("1,287 firms") or round **down** with a plus ("12,000+"). Never invent a round figure.',
    'Make the norm **local**: same profession, city or situation as the visitor ("2,300 designers in Milan").',
    'Show a counter only **above a threshold** that is credible for the category; below it, hide it and use other proof.',
    'If you animate, count up **once on entry in ≤ 800 ms**, ease-out, and show the final number straight away with `prefers-reduced-motion`. The real number must be in the HTML.',
    'Date a dynamic number ("2,341 sign-ups this week · updated Monday") and update it from real data.'
  ],
  mistakes: [
    '"Join 37 users" or any small number shown as proof.',
    'Counters without a unit ("500+", of what?).',
    'Generic "10,000+" when a local, specific number is available.',
    'Count-up animations that start at 0 every scroll and delay reading.'
  ],
  principles: [
    { id: 'SP-032', name: 'Social counts: "X customers", "X people bought"', grade: 'C', note: 'GoodUI pattern #7, 18 tests (effects members-only).' },
    { id: 'SP-004', name: 'Provincial norms and hotel towels (Goldstein, Cialdini & Griskevicius 2008)', grade: 'D', note: 'Same-room norm won the original study; replication weak, treat local norms as a test.' },
    { id: 'SP-007', name: 'Dynamic norms: "more and more people…" (Sparkman & Walton 2017)', grade: 'B', note: 'Trend norms doubled meatless orders in a café, even against the static norm.' },
    { id: 'SP-036', name: 'User growth and milestones', grade: 'C' },
    { id: 'SP-031', name: 'Backfire of low numbers (negative social proof)', grade: 'C', note: 'Taloon: removing low share counters gave +11.9% add-to-cart clicks.' },
    { id: 'AU-013', name: 'Specificity and precision of numbers', grade: 'B', note: 'Schindler & Yalch 2006: sharp numbers are assumed to be less often estimates.' }
  ],
  evidence: 'Goldstein, Cialdini & Griskevicius 2008: descriptive norms beat the standard appeal, "this room" norm best (**49.3%** vs 37.2% standard, as reported by Bohner & Schlüter, whose replication was weaker). Sparkman & Walton 2017: dynamic norms **doubled** meatless orders. Muchnik et al. 2013: an early positive signal raised later positive votes by **32%**.',
  designRules: ['SP-012', 'MM-014'],
  sources: [
    { label: 'Goldstein, Cialdini & Griskevicius 2008, JCR', url: 'https://doi.org/10.1086/586910' },
    { label: 'Sparkman & Walton 2017, Psychological Science', url: 'https://doi.org/10.1177/0956797617719950' },
    { label: 'NN/g, Social proof in UX', url: 'https://www.nngroup.com/articles/social-proof-ux/' }
  ],
  checklist: [
    '**Every counter is real, large for the category, with a unit and scope; small numbers are hidden.**',
    'Numbers 32–48 px tabular, 3–4 in a row, next to the CTA.',
    'Count-up (if any) runs once, ≤ 800 ms, disabled for reduced motion.'
  ],
  variants: [
    {
      id: 'stat-counter-row',
      name: 'Four-up row under the hero',
      note: 'The Acquisition.com pattern: four 40 px numbers with labels, left-aligned on the grid, hairline separators.',
      tags: ['services', 'B2B', 'under hero'],
      html: `
<dl class="sc1">
  <div><dt>Businesses advised</dt><dd class="cl-tnum"><span class="sc1-ic">{{icon:briefcase}}</span>10,400+</dd></div>
  <div><dt>Net Promoter Score</dt><dd class="cl-tnum"><span class="sc1-ic">{{icon:smiley}}</span>81</dd></div>
  <div><dt>Annual retention</dt><dd class="cl-tnum"><span class="sc1-ic">{{icon:arrow-counter-clockwise}}</span>97.1%</dd></div>
  <div><dt>Workshop participants</dt><dd class="cl-tnum"><span class="sc1-ic">{{icon:users-three}}</span>12,000+</dd></div>
</dl>`,
      css: `
.sc1{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:20px 0;max-width:980px;margin:0}
.sc1 div{display:flex;flex-direction:column-reverse;gap:6px;padding:4px 24px;border-left:1px solid var(--hairline)}
.sc1 dt{font-size:13px;color:var(--ink-2)}
.sc1 dd{margin:0;font:var(--display-weight) clamp(32px,4vw,44px)/1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.sc1-ic{display:block;margin-bottom:12px;font-size:22px;line-height:0}`
    },
    {
      id: 'stat-counter-local-norm',
      name: 'Local norm sentence',
      note: 'One number made as close to the visitor as possible: profession + city. Personalise per landing or geo.',
      tags: ['vertical SaaS', 'local', 'hero'],
      html: `
<div class="sc2">
  <p class="sc2-n"><span class="sc2-ic">{{icon:tooth}}</span><span class="cl-tnum cl-mark">1 in 5</span> dental practices in Greater Manchester</p>
  <p class="sc2-s">now send recall reminders with Toothline. That is <strong class="cl-tnum">214 practices</strong>, from single-chair clinics to groups of 9.</p>
  <a class="cl-btn sc2-btn" href="#demo">See it with your diary {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.sc2{max-width:640px}
.sc2-n{margin:0;font:var(--display-weight) clamp(26px,3.8vw,40px)/1.1 var(--font-display);letter-spacing:-.02em;color:var(--ink);text-wrap:balance}
.sc2-ic{display:inline-grid;place-items:center;margin-right:.3em;font-size:.85em;vertical-align:-.05em}
.sc2-s{margin:12px 0 20px;font-size:16px;color:var(--ink-2)}
.sc2-s strong{color:var(--ink)}`
    },
    {
      id: 'stat-counter-count-up',
      name: 'Count-up on entry',
      note: 'Counts up once when scrolled into view, 800 ms ease-out. Reduced motion shows the final numbers at once; the real numbers are always in the HTML.',
      tags: ['e-commerce', 'motion', 'section'],
      html: `
<section class="sc3" aria-label="Brand in numbers">
  <div class="sc3-i cl-spot"><span class="cl-icon-tile">{{icon:package}}</span><span class="sc3-n cl-tnum" data-to="4200000" data-fmt="M">4.2M</span><span class="sc3-l">orders shipped since 2018</span></div>
  <div class="sc3-i cl-spot"><span class="cl-icon-tile">{{icon:arrow-counter-clockwise}}</span><span class="sc3-n cl-tnum" data-to="98" data-fmt="%">98%</span><span class="sc3-l">of subscribers renew after month three</span></div>
  <div class="sc3-i cl-spot"><span class="cl-icon-tile">{{icon:truck}}</span><span class="sc3-n cl-tnum" data-to="31" data-fmt="">31</span><span class="sc3-l">countries with 2-day delivery</span></div>
</section>`,
      css: `
.sc3{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;max-width:960px}
.sc3-i{display:grid;justify-items:start;gap:8px;padding:22px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.sc3-i .cl-icon-tile{margin-bottom:6px}
.sc3-n{font:var(--display-weight) clamp(36px,5vw,48px)/1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.sc3-l{font-size:14px;color:var(--ink-2)}`,
      js: `
const root = document.querySelector('.sc3');
if (!root) return;
const nums = root.querySelectorAll('.sc3-n');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (v, f) => f === 'M' ? (v / 1e6).toFixed(1) + 'M' : f === '%' ? Math.round(v) + '%' : String(Math.round(v));
if (reduce || !('IntersectionObserver' in window)) return; // final values are already in the HTML
nums.forEach((n) => { n.textContent = fmt(0, n.dataset.fmt); });
const run = () => {
  const start = performance.now();
  const dur = 800;
  const tick = (t) => {
    const p = Math.min(1, (t - start) / dur);
    const e = 1 - Math.pow(1 - p, 3);
    nums.forEach((n) => { n.textContent = fmt(Number(n.dataset.to) * e, n.dataset.fmt); });
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const io = new IntersectionObserver((entries) => {
  if (entries.some((e) => e.isIntersecting)) { io.disconnect(); run(); }
}, { threshold: 0.4 });
io.observe(root);`
    },
    {
      id: 'stat-counter-dynamic-norm',
      name: 'Dynamic norm with trend',
      note: 'For a young product whose absolute numbers are modest: show the direction. A real 12-month sparkline plus "more and more".',
      tags: ['startup', 'SaaS', 'small numbers'],
      html: `
<figure class="sc4 cl-spot">
  <figcaption class="sc4-t">More independent bookshops are moving their stock online with Shelfwise every month</figcaption>
  <svg class="sc4-chart" viewBox="0 0 240 64" role="img" aria-label="New shops per month, Nov 2024 to Oct 2025, rising from 6 to 41">
    <polyline fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="4,58 24,56 44,55 64,52 84,50 104,47 124,42 144,38 164,31 184,24 204,16 236,6"/>
  </svg>
  <p class="sc4-n"><span class="sc4-ic">{{icon:trend-up}}</span><span class="cl-tnum">6 {{icon:arrow-right:regular}} 41</span> new shops per month, Nov 2024 – Oct 2025</p>
</figure>`,
      css: `
.sc4{display:grid;gap:12px;max-width:440px;margin:0;padding:22px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.sc4-t{font:var(--display-weight) 17px/1.3 var(--font-display);color:var(--ink)}
.sc4-chart{width:100%;height:64px;color:var(--positive-ink)}
.sc4-n{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin:0;font-size:13px;color:var(--ink-2)}
.sc4-n .cl-tnum{display:inline-flex;align-items:center;gap:4px;font:var(--display-weight) 18px/1 var(--font-display);color:var(--ink)}
.sc4-n .cl-tnum .cl-icon{font-size:14px;color:var(--ink-3)}
.sc4-ic{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:var(--radius-s);background:var(--positive-soft)}
.sc4-ic .cl-icon{color:var(--positive-ink);font-size:16px}`
    },
    {
      id: 'stat-counter-milestone',
      name: 'Milestone announcement bar',
      note: 'A thin top bar that marks a real milestone with its date. Rotate it out after a few weeks.',
      tags: ['SaaS', 'announcement', 'band'],
      bleed: true,
      html: `
<div class="sc5 cl-glow" role="note">
  <p>{{icon:trophy}} <strong>We just passed 5,000 restaurants</strong> taking orders with Plato · 3 March 2026</p>
  <a href="#story">How the first 100 found us {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.sc5{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 18px;padding:10px 20px;background:var(--ink);color:var(--paper);font-size:14px;text-align:center}
.sc5 p{margin:0}
.sc5 .cl-icon{color:inherit}
.sc5 p .cl-icon{margin-right:4px;font-size:18px}
.sc5 a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--paper);font-weight:600;text-decoration:underline;text-underline-offset:3px}
.sc5 a:focus-visible{outline:2px solid var(--paper);outline-offset:2px}`
    },
    {
      id: 'stat-counter-hero-side',
      name: 'Single big number beside the H1',
      note: 'DotComSecrets-style: one heavy stat as the visual anchor of the hero column, with its source in small print.',
      tags: ['info product', 'book', 'hero'],
      html: `
<div class="sc6">
  <div class="sc6-copy">
    <h2>The bookkeeping course for freelancers <span class="cl-mark">who hate spreadsheets</span></h2>
    <a class="cl-btn" href="#enrol">Enrol for £89 {{icon:arrow-right:regular}}</a>
  </div>
  <aside class="sc6-stat">
    <span class="sc6-ic">{{icon:users-three}}</span>
    <span class="sc6-n cl-tnum">38,612</span>
    <span class="sc6-l">freelancers enrolled since 2021</span>
    <span class="sc6-src">Course platform data, Oct 2025</span>
  </aside>
</div>`,
      css: `
.sc6{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:32px;align-items:center;max-width:1000px}
.sc6-copy h2{margin:0 0 20px;font:var(--display-weight) clamp(26px,3.6vw,42px)/1.08 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.sc6-stat{display:grid;justify-items:start;gap:6px;padding-left:28px;border-left:2px solid var(--em)}
.sc6-ic{font-size:26px;line-height:0;margin-bottom:6px}
.sc6-ic .cl-icon{color:var(--em)}
.sc6-n{font:var(--display-weight) clamp(44px,6vw,72px)/.95 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.sc6-l{font-size:16px;color:var(--ink)}
.sc6-src{font-size:12px;color:var(--ink-2)}
@media (max-width:700px){.sc6{grid-template-columns:1fr}.sc6-stat{order:-1}}`
    },
    {
      id: 'stat-counter-outcome',
      name: 'Outcome counter (money generated)',
      note: 'Counts the result for clients, not the clients: "€4.2M recovered". Strongest when the unit is the buyer\'s own goal.',
      tags: ['agency', 'fintech', 'direct response'],
      html: `
<div class="sc7 cl-feature">
  <span class="cl-icon-tile sc7-ic">{{icon:hand-coins}}</span>
  <p class="sc7-k">Recovered for clients in unpaid invoices</p>
  <p class="sc7-n cl-tnum">€4,218,560</p>
  <p class="sc7-s">From 1,287 small firms since January 2022 · median recovery 34 days</p>
</div>`,
      css: `
.sc7{display:inline-grid;justify-items:start;gap:6px;padding:24px 28px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.sc7-ic{margin-bottom:8px;background:var(--positive-soft);color:var(--positive-ink)}
.sc7 p{margin:0}
.sc7-k{font:600 12px/1.2 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.sc7-n{font:var(--display-weight) clamp(34px,6vw,56px)/1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.sc7-s{font-size:14px;color:var(--ink-2)}`
    },
    {
      id: 'stat-counter-newsletter',
      name: 'Subscriber count in the form',
      note: 'The "Join 12,400 marketers" pattern inside an opt-in: who they are, when it arrives, rounded down.',
      tags: ['newsletter', 'lead magnet', 'creator'],
      html: `
<form class="sc8" onsubmit="return false">
  <p class="sc8-t">Join <strong class="cl-tnum">12,400+</strong> growth marketers who read <em>The Funnel Notes</em> every Tuesday</p>
  <div class="sc8-row">
    <label class="cl-sr" for="sc8-e">Email address</label>
    <span class="sc8-f">{{icon:envelope-simple}}<input id="sc8-e" type="email" placeholder="you@company.com" autocomplete="email" required></span>
    <button class="cl-btn" type="submit">Subscribe {{icon:arrow-right:regular}}</button>
  </div>
  <p class="sc8-s">Readers at Halden, Vantor and Quarry. One email a week, unsubscribe in one click.</p>
</form>`,
      css: `
.sc8{display:grid;gap:12px;max-width:520px;padding:24px;border-radius:var(--radius-m);background:var(--surface);border:1px solid var(--line)}
.sc8-t{margin:0;font:var(--display-weight) 18px/1.35 var(--font-display);color:var(--ink)}
.sc8-row{display:flex;flex-wrap:wrap;gap:8px}
.sc8-f{position:relative;flex:1 1 200px;display:flex}
.sc8-f .cl-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:18px;color:var(--ink-3);pointer-events:none}
.sc8-f input{flex:1;min-width:0;min-height:52px;padding:0 14px 0 42px;border:1px solid var(--ink-3);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);font:inherit}
.sc8-f input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.sc8-row .cl-btn{flex:1 1 auto}
.sc8-s{margin:0;font-size:13px;color:var(--ink-2)}`
    },
    {
      id: 'stat-counter-mobile-stack',
      name: 'Mobile 2×2 tiles',
      note: 'Mobile-first: four numbers in square tiles, 2 per row, readable at 320 px with numbers at 32 px.',
      tags: ['mobile', 'hospitality'],
      html: `
<dl class="sc9">
  <div class="cl-spot"><dt>family-run on the lake</dt><dd class="cl-tnum"><span class="sc9-ic">{{icon:house-line}}</span>27 yrs</dd></div>
  <div class="cl-spot"><dt>guest score, 2,140 stays</dt><dd class="cl-tnum"><span class="sc9-ic">{{icon:star}}</span>9.3</dd></div>
  <div class="cl-spot"><dt>of guests come back</dt><dd class="cl-tnum"><span class="sc9-ic">{{icon:arrow-counter-clockwise}}</span>64%</dd></div>
  <div class="cl-spot"><dt>rooms, all lake view</dt><dd class="cl-tnum"><span class="sc9-ic">{{icon:bed}}</span>18</dd></div>
</dl>`,
      css: `
.sc9{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;max-width:380px;margin:0}
.sc9 div{display:flex;flex-direction:column-reverse;justify-content:flex-start;gap:6px;aspect-ratio:1.2;padding:16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.sc9 dd{margin:0;font:var(--display-weight) 32px/1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.sc9 div dd{display:flex;flex-direction:column;flex:1}
.sc9-ic{display:block;margin-bottom:auto;padding-bottom:10px;font-size:20px;line-height:0}
.sc9 dt{font-size:13px;line-height:1.3;color:var(--ink-2)}`
    },
    {
      id: 'stat-counter-editorial',
      name: 'Editorial inline figures',
      note: 'For an About page or long-form sales letter: numbers set inside a paragraph, bold and tabular, each one sourced.',
      tags: ['editorial', 'about', 'long form'],
      html: `
<p class="sc10">Since opening in 2009 we have fitted <strong class="cl-tnum">11,904</strong> kitchens across Yorkshire. <strong class="cl-tnum">7 in 10</strong> new customers last year came from a neighbour's recommendation, and <strong class="cl-tnum">92%</strong> of installs finished on the day we promised.<span class="sc10-src">{{icon:file-text}} Figures from our job system, January–December 2025.</span></p>`,
      css: `
.sc10{max-width:620px;margin:0;font:400 clamp(18px,2.2vw,22px)/1.55 var(--font-text);color:var(--ink)}
.sc10 strong{font-family:var(--font-display);font-weight:var(--display-weight);font-size:1.1em;padding:0 .08em;background:linear-gradient(transparent 62%,var(--accent-soft) 0)}
.sc10-src{display:flex;align-items:center;gap:6px;margin-top:12px;font:400 13px/1.4 var(--font-text);color:var(--ink-2)}`
    }
  ]
});
