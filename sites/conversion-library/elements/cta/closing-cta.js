CL.element({
  id: 'closing-cta',
  family: 'cta',
  name: 'Closing CTA section',
  summary: 'The last full-width section of the page: a recap of the promise, the same primary button as the hero and the risk reducers that answer the final doubt.',
  what: 'Visitors who scroll to the end are the most motivated and the most doubtful: they read everything and still have not clicked. The closing section restates the outcome in one line, repeats the exact hero CTA so they do not have to scroll back, and encapsulates it with the guarantee, the cost and one piece of proof. On complex offers this is where the "hard" ask belongs, after the argument.',
  use: [
    'At the bottom of every long page, landing or sales page, just above the footer.',
    'After the last persuasive block (FAQ, testimonials, pricing) on pages with several CTAs.',
    'Complex or high-commitment offers, where the full form comes after the argument.'
  ],
  avoid: [
    'A different action than the hero (newsletter at the end of a trial page): keep the same label and goal.',
    'Wall of seals and five reassurances: pick the one doubt the page has not answered yet.',
    'A saturated panel with the text inside an image: it slides into the "ad look" and gets skipped.'
  ],
  placement: 'Last section before the footer, full width. The action lives in an encapsulated area (**360–480 px** panel or a full colour band), padding **24–32 px**; the button **16–32 px** after the last argument, reassurance **8–12 px** below it. Mid-page repeats: after each persuasive block, about every **1–2 screens** on long pages.',
  rules: [
    'Repeat the **same label and style** as the hero CTA; vary only the microcopy to answer the doubt of the section above.',
    'Recap the outcome in one line (the headline), not a new pitch. The button label is "the tail of the headline".',
    'Encapsulate: a panel or band with **3–6% OKLCH lightness delta** from the page, or a full colour field, containing **only** the action and its anxiety reducers.',
    'Put the risk reversal right under the button: guarantee in days, cancellation, cost ("Full refund within 60 days, one email").',
    'Proof within **16–48 px**: a short attributed quote or stars + count. Max **1–2** greyscale seals.',
    'At most **one** directional cue per screen: a hand-drawn arrow whose tip lands **≤ 8–16 px** from the button, or a face looking at it. On mobile rotate it downward or remove it.',
    'On desktop align the button to the left edge of the text (80% of fixations on the left half); full width on mobile.'
  ],
  mistakes: [
    'Page that just ends with the footer: the motivated reader has to scroll back to the hero.',
    'Closing CTA with a different label from the hero, so it reads as a different action.',
    'Three arrows, a face and a badge all pointing at different things.',
    'The guarantee in a separate section two screens away from the final button.'
  ],
  principles: [
    { id: 'RR-001', name: 'Risk reversal principle', grade: 'B', note: 'Neutralise the specific risk next to price and CTA.' },
    { id: 'RR-032', name: '"Risk-free" framing in the copy', grade: 'C', note: '"All the risk is on us" near the final CTA, only if true.' },
    { id: 'RR-010', name: 'Guarantee duration', grade: 'A' },
    { id: 'AT-019', name: 'Gestalt principles (perceptual grouping)', grade: 'B', note: 'Price, benefit and CTA in the same visual group.' },
    { id: 'AT-003', name: 'Gaze cueing', grade: 'C', note: 'A face should look at the CTA, not at the viewer.' },
    { id: 'RR-030', name: 'FAQ as objection handling', grade: 'C', note: 'FAQ right before the final CTA.' }
  ],
  evidence: 'NN/g 2018: **57%** of viewing time in the first screen, **74%** in the first two, so later CTAs serve the motivated minority who scroll. Aagaard: removing a small arrow from a B2B button = **−12.29%** conversions. GoodUI #60 *Repeated Bottom Call To Action*: 7 tests (effects member-only).',
  designRules: ['CTA-013', 'CTA-012', 'CTA-017', 'VH-010', 'VH-011', 'VH-019', 'CTA-010'],
  sources: [
    { label: 'NN/g, Scrolling and attention', url: 'https://www.nngroup.com/articles/scrolling-and-attention/' },
    { label: 'CXL, Visual cues: the surprising ways to guide attention', url: 'https://cxl.com/blog/visual-cues/' },
    { label: 'GoodUI pattern #60, Repeated Bottom Call To Action', url: 'https://goodui.org/patterns/60/' }
  ],
  checklist: [
    '**Closing section repeats the hero CTA label and style, inside an encapsulated area, with the risk reversal under the button.**',
    'One proof element within 48 px; at most one directional cue that touches the button.',
    'Full-width button on mobile, left-aligned with the text on desktop.'
  ],
  variants: [
    {
      id: 'closing-cta-recap-band',
      name: 'Recap band with guarantee',
      note: 'The default SaaS closer: one-line outcome, the hero button repeated, cost and cancellation under it, a single attributed quote on the right.',
      tags: ['SaaS', 'landing', 'end of page'],
      bleed: true,
      html: `
<section class="ccta1 cl-glow" aria-labelledby="ccta1-h">
  <div class="ccta1-act">
    <h2 class="ccta1-h" id="ccta1-h">Close the month <span class="cl-mark">in two days</span>, starting this one.</h2>
    <a class="cl-btn ccta1-btn" href="#trial">Start my free 30-day trial {{icon:arrow-right:regular}}</a>
    <ul class="ccta1-micro"><li>{{icon:credit-card}}No card needed</li><li>{{icon:arrow-counter-clockwise}}Cancel in 1 click</li><li>{{icon:download-simple}}Your data exports anytime</li></ul>
  </div>
  <figure class="ccta1-q cl-spot">
    {{icon:quotes:fill}}
    <blockquote>"We went from a 9-day close to 2 days in our second month."</blockquote>
    <figcaption><span class="cl-avatar">{{photo:f-woman-2|Priya Lal, controller at Brightwater Foods}}</span><span><b>Priya Lal</b><br>Controller, Brightwater Foods</span></figcaption>
  </figure>
</section>`,
      css: `
.ccta1{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:32px 56px;align-items:center;padding:clamp(36px,6vw,80px) clamp(18px,5vw,64px);background:var(--surface-2)}
.ccta1-act{display:grid;gap:16px;justify-items:start}
.ccta1-h{margin:0;max-width:20ch;font:var(--display-weight) clamp(28px,4vw,44px)/1.04 var(--font-display);letter-spacing:-.025em;color:var(--ink)}
.ccta1-btn{min-height:56px;padding:0 32px;font-size:17px}
.ccta1-micro{display:flex;flex-wrap:wrap;gap:6px 18px;margin:-4px 0 0;padding:0;list-style:none;font-size:14px;color:var(--ink-2)}
.ccta1-micro li{display:inline-flex;align-items:center;gap:6px}
.ccta1-micro .cl-icon{font-size:16px}
.ccta1-q{margin:0;padding:24px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-1)}
.ccta1-q > .cl-icon{font-size:28px;color:var(--em);margin-bottom:8px}
.ccta1-q blockquote{margin:0 0 14px;font:var(--display-weight) clamp(17px,2vw,20px)/1.35 var(--font-display);color:var(--ink)}
.ccta1-q .cl-avatar{--size:44px}
.ccta1-q figcaption{display:flex;align-items:center;gap:10px;font-size:13px;line-height:1.35;color:var(--ink-2)}
.ccta1-q b{color:var(--ink)}
@media (max-width:480px){.ccta1-btn{width:100%;justify-content:center}}`
    },
    {
      id: 'closing-cta-arrow',
      name: 'Hand-drawn arrow to the button',
      note: 'One explicit cue: a hand-drawn arrow from the last line of copy whose tip stops just short of the button. Rotates down on mobile.',
      tags: ['course', 'creator', 'landing'],
      bleed: true,
      html: `
<section class="ccta2" aria-labelledby="ccta2-h">
  <div class="ccta2-in">
    <h2 class="ccta2-h" id="ccta2-h">Your first watercolour you would actually frame, <span class="cl-mark">in 21 days.</span></h2>
    <div class="ccta2-row">
      <p class="ccta2-note">{{icon:clock}}<span>Doors close Sunday at midnight. The next cohort starts in April.</span></p>
      <svg class="ccta2-arrow" viewBox="0 0 120 70" aria-hidden="true"><path d="M4 12c22-8 52-6 72 10 12 10 20 22 28 38" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M92 54l13 9 3-16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>
    <a class="cl-btn ccta2-btn" href="#enrol">Save my spot in the cohort {{icon:arrow-right:regular}}</a>
    <p class="ccta2-micro">{{icon:shield-check}}$189 · 30-day refund if you do the first 5 lessons and are not happy</p>
  </div>
</section>`,
      css: `
.ccta2{padding:clamp(36px,6vw,80px) clamp(18px,5vw,64px);background:var(--paper);border-top:1px solid var(--line)}
.ccta2-in{display:grid;gap:12px;max-width:640px;margin-inline:auto}
.ccta2-h{margin:0;font:var(--display-weight) clamp(28px,4vw,42px)/1.06 var(--font-display);letter-spacing:-.02em;color:var(--ink)}
.ccta2-row{display:flex;align-items:flex-start;gap:12px}
.ccta2-note{display:flex;gap:8px;margin:8px 0 0;max-width:34ch;font-size:16px;color:var(--ink-2)}
.ccta2-note .cl-icon{font-size:19px;margin-top:2px}
.ccta2-arrow{flex:none;width:110px;height:64px;color:var(--em);margin-bottom:-8px}
.ccta2-btn{justify-self:start;min-height:56px;padding:0 30px;font-size:17px;margin-left:min(190px,30vw)}
.ccta2-micro{display:flex;gap:6px;margin:0;margin-left:min(190px,30vw);font-size:14px;color:var(--ink-2)}
.ccta2-micro .cl-icon{font-size:16px;margin-top:1px}
@media (max-width:560px){.ccta2-row{flex-direction:column;align-items:center}.ccta2-arrow{transform:rotate(60deg);width:64px;height:48px;margin:0}.ccta2-btn{justify-self:stretch;margin-left:0}.ccta2-micro{margin-left:0;justify-content:center;text-align:center}}`
    },
    {
      id: 'closing-cta-panel',
      name: 'Encapsulated decision panel',
      note: 'Price, what is included, button and guarantee inside one panel on a quiet section: the box itself is the implicit cue (VH-011).',
      tags: ['services', 'agency', 'productized'],
      bleed: true,
      html: `
<section class="ccta3" aria-labelledby="ccta3-h">
  <div class="ccta3-copy">
    <p class="ccta3-k">Website Sprint</p>
    <h2 class="ccta3-h" id="ccta3-h">A finished 5-page site <span class="cl-mark">in 10 working days.</span></h2>
    <p class="ccta3-sub">Strategy, copy, design and build by one senior team. You approve each step in a 30-minute call.</p>
    <div class="cl-photo ccta3-img" data-label="Sprint review, day 6">{{photo:s-team|Senior studio team reviewing page designs on a wall during the sprint}}</div>
  </div>
  <div class="ccta3-box cl-feature">
    <p class="ccta3-price"><b>€6,900</b> fixed price</p>
    <ul class="ccta3-list"><li>{{icon:check-circle}}Copy written with you</li><li>{{icon:check-circle}}Two design rounds</li><li>{{icon:check-circle}}Built in Webflow, handed over</li></ul>
    <a class="cl-btn ccta3-btn" href="#book">{{icon:calendar-check}}Book my sprint kick-off</a>
    <p class="ccta3-micro">{{icon:shield-check}}Not live in 10 days? You pay nothing for the extra time.</p>
    <p class="ccta3-proof">{{icon:medal}}<span class="cl-stars" style="--rating:4.9" role="img" aria-label="Rated 4.9 out of 5"></span> 4.9 on Clutch · 37 reviews</p>
  </div>
</section>`,
      css: `
.ccta3{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:32px 56px;align-items:center;padding:clamp(36px,6vw,80px) clamp(18px,5vw,64px);background:var(--paper)}
.ccta3-copy{display:grid;gap:12px}
.ccta3-k{margin:0;font:600 12px/1 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-2)}
.ccta3-h{margin:0;font:var(--display-weight) clamp(28px,3.8vw,42px)/1.05 var(--font-display);letter-spacing:-.02em;color:var(--ink)}
.ccta3-sub{margin:0;max-width:44ch;font-size:16px;color:var(--ink-2)}
.ccta3-img{aspect-ratio:16/9;max-width:520px;margin-top:8px}
.ccta3-box{display:grid;gap:12px;max-width:440px;padding:28px;border:1px solid var(--hairline);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-2)}
.ccta3-price{margin:0;font-size:15px;color:var(--ink-2)}
.ccta3-price b{font:var(--display-weight) 32px/1 var(--font-display);color:var(--ink)}
.ccta3-list{display:grid;gap:6px;margin:0;padding:0 0 4px;list-style:none;font-size:15px;color:var(--ink)}
.ccta3-list li{display:flex;align-items:center;gap:10px}
.ccta3-list .cl-icon{font-size:18px;color:var(--positive)}
.ccta3-btn{width:100%;min-height:54px}
.ccta3-micro{display:flex;justify-content:center;gap:6px;margin:-2px 0 0;font-size:13px;color:var(--ink-2);text-align:center}
.ccta3-micro .cl-icon{font-size:15px;margin-top:1px}
.ccta3-proof .cl-icon{font-size:16px}
.ccta3-proof{display:flex;justify-content:center;align-items:center;gap:6px;margin:4px 0 0;padding-top:12px;border-top:1px solid var(--line);font-size:13px;color:var(--ink-2)}
.ccta3 .cl-stars{--star-size:14px}`
    },
    {
      id: 'closing-cta-risk-recap',
      name: 'Risk reversal recap',
      note: 'Sales-page closer that lists the three promises already made (guarantee, cancellation, support) in one row, then the button. Hormozi-style "all the risk is on us".',
      tags: ['sales page', 'info product', 'coaching'],
      bleed: true,
      html: `
<section class="ccta4 cl-glow" aria-labelledby="ccta4-h">
  <h2 class="ccta4-h" id="ccta4-h">All the risk is <span class="cl-mark">on us.</span></h2>
  <ul class="ccta4-list">
    <li class="cl-spot"><span class="cl-icon-tile">{{icon:arrow-counter-clockwise}}</span><b class="cl-tnum">90 days</b><span>Full refund, one email, no questions</span></li>
    <li class="cl-spot"><span class="cl-icon-tile">{{icon:file-text}}</span><b>Keep the templates</b><span>Even if you ask for the refund</span></li>
    <li class="cl-spot"><span class="cl-icon-tile">{{icon:chat-circle-text}}</span><b>Same-day replies</b><span>From a coach, Monday to Friday</span></li>
  </ul>
  <a class="cl-btn ccta4-btn" href="#join">Join the Cold Email Lab · $497 {{icon:arrow-right:regular}}</a>
  <p class="ccta4-micro">{{icon:lock-simple}}Or 3 payments of $179 · Secure checkout by Stripe</p>
</section>`,
      css: `
.ccta4{display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;gap:22px;padding:clamp(40px,6vw,88px) clamp(18px,5vw,64px);background:var(--accent-soft);text-align:center}
.ccta4-h{margin:0;font:var(--display-weight) clamp(30px,4.6vw,52px)/1 var(--font-display);letter-spacing:-.03em;color:var(--ink)}
.ccta4-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;width:100%;max-width:820px;margin:0;padding:0;list-style:none}
.ccta4-list li{display:grid;justify-items:center;gap:6px;padding:20px 16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-1)}
.ccta4-list .cl-icon-tile{margin-bottom:4px}
.ccta4-list b{font:var(--display-weight) 20px/1.1 var(--font-display);color:var(--ink)}
.ccta4-list span{font-size:14px;color:var(--ink-2)}
.ccta4-btn{max-width:100%;text-align:center;min-height:58px;padding:0 34px;font-size:18px}
.ccta4-micro{display:flex;align-items:center;gap:6px;margin:-12px 0 0;font-size:14px;color:var(--ink-2)}
.ccta4-micro .cl-icon{font-size:16px}
@media (max-width:480px){.ccta4-btn{width:100%}}`
    },
    {
      id: 'closing-cta-face',
      name: 'Founder looking at the button',
      note: 'Personal-brand close: founder photo on the left with the gaze toward the CTA, a short signed note, the booking button. Implicit cue, no arrow needed.',
      tags: ['personal brand', 'consulting', 'coaching'],
      bleed: true,
      html: `
<section class="ccta5 cl-glow" aria-labelledby="ccta5-h">
  <div class="cl-frame ccta5-frame"><div class="cl-photo ccta5-face">{{photo:f-woman-5|Lena Hoff, conversion strategist, looking toward the booking button}}</div></div>
  <div class="ccta5-copy">
    <h2 class="ccta5-h" id="ccta5-h">Bring me the pricing page <span class="cl-mark">that is not converting.</span></h2>
    <p class="ccta5-note">In 30 minutes I will tell you the three changes I would test first. If I cannot find three, the call was on me.</p>
    <p class="ccta5-sig">Lena Hoff, conversion strategist for B2B SaaS</p>
    <a class="cl-btn ccta5-btn" href="#book">{{icon:calendar-check}}Book my 30-min review</a>
    <p class="ccta5-micro">{{icon:arrow-counter-clockwise}}€150, refunded if I do not find three tests</p>
  </div>
</section>`,
      css: `
.ccta5{display:grid;grid-template-columns:minmax(160px,300px) minmax(0,560px);gap:28px clamp(24px,5vw,64px);align-items:center;justify-content:center;padding:clamp(36px,6vw,80px) clamp(18px,5vw,64px);background:var(--surface)}
.ccta5-face{aspect-ratio:4/5}
.ccta5-copy{display:grid;gap:12px;justify-items:start}
.ccta5-h{margin:0;font:var(--display-weight) clamp(26px,3.6vw,40px)/1.06 var(--font-display);letter-spacing:-.02em;color:var(--ink)}
.ccta5-note{margin:0;max-width:46ch;font-size:16px;color:var(--ink-2)}
.ccta5-sig{margin:0;font:italic 500 14px/1.3 var(--font-display);color:var(--ink)}
.ccta5-btn{min-height:54px;margin-top:6px;padding:0 28px}
.ccta5-micro{display:flex;align-items:center;gap:6px;margin:-2px 0 0;font-size:13px;color:var(--ink-2)}
.ccta5-micro .cl-icon{font-size:15px}
@media (max-width:620px){.ccta5{grid-template-columns:1fr}.ccta5-frame{width:min(240px,64%)}.ccta5-face{aspect-ratio:1}.ccta5-btn{width:100%}}`
    },
    {
      id: 'closing-cta-repeat-mid',
      name: 'Mid-page repeat after a block',
      note: 'The in-between repeat: a slim row right after a testimonial block, same label as the hero, microcopy that answers what the block raised.',
      tags: ['SaaS', 'long page', 'repeat'],
      bleed: true,
      html: `
<section class="ccta6" aria-label="Customer stories and next step">
  <div class="ccta6-block" aria-hidden="true">
    <div class="ccta6-card"><span class="cl-avatar">{{photo:f-man-1}}</span><i></i><i></i><i class="ccta6-s"></i></div>
    <div class="ccta6-card"><span class="cl-avatar">{{photo:f-woman-8}}</span><i></i><i></i><i class="ccta6-s"></i></div>
    <div class="ccta6-card"><span class="cl-avatar">{{photo:f-man-4}}</span><i></i><i></i><i class="ccta6-s"></i></div>
  </div>
  <div class="ccta6-row">
    <p class="ccta6-txt">{{icon:clock}}<span><b>Like Brightwater, most teams are set up in one afternoon.</b> We import your last 12 months for you.</span></p>
    <a class="cl-btn ccta6-btn" href="#trial">Start my free 30-day trial {{icon:arrow-right:regular}}</a>
  </div>
</section>`,
      css: `
.ccta6{display:grid;gap:24px;padding:clamp(28px,5vw,56px) clamp(18px,5vw,64px);background:var(--paper)}
.ccta6-block{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.ccta6-card{display:grid;gap:8px;padding:18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.ccta6-card .cl-avatar{--size:36px;margin-bottom:4px}
.ccta6-card i{display:block;height:9px;border-radius:5px;background:var(--surface-2)}
.ccta6-card i.ccta6-s{width:45%}
.ccta6-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 28px;padding-top:20px;border-top:1px solid var(--line)}
.ccta6-txt{display:flex;gap:10px;flex:1 1 320px;margin:0;font-size:15px;color:var(--ink-2)}
.ccta6-txt .cl-icon{font-size:20px;margin-top:1px}
.ccta6-txt b{color:var(--ink)}
.ccta6-btn{padding:0 28px}
@media (max-width:480px){.ccta6-btn{width:100%}}`
    },
    {
      id: 'closing-cta-faq-then-cta',
      name: 'FAQ, then the button',
      note: 'Objections answered right above the final ask: three open questions in a disclosure list, then the same CTA with the guarantee.',
      tags: ['e-commerce', 'subscription', 'DTC'],
      bleed: true,
      html: `
<section class="ccta7" aria-labelledby="ccta7-h">
  <div class="ccta7-in">
    <div class="cl-photo ccta7-img">{{photo:s-living|Dog resting on the living-room rug after dinner}}</div>
    <h2 class="ccta7-h" id="ccta7-h">Still <span class="cl-mark">deciding?</span></h2>
    <details class="ccta7-q" open><summary>Can I skip a month?{{icon:plus:regular}}</summary><p>Yes. Skip or pause from your account up to 2 days before dispatch.</p></details>
    <details class="ccta7-q"><summary>What if my dog does not like it?{{icon:plus:regular}}</summary><p>Tell us within 30 days and we refund the first box in full.</p></details>
    <details class="ccta7-q"><summary>How is the portion worked out?{{icon:plus:regular}}</summary><p>From weight, age and activity. A vet nutritionist checks every plan.</p></details>
    <div class="ccta7-act">
      <a class="cl-btn ccta7-btn" href="#plan">Build my dog's plan {{icon:arrow-right:regular}}</a>
      <p class="ccta7-micro"><span>{{icon:tag}}First box half price</span><span>{{icon:shield-check}}30-day full refund</span></p>
    </div>
  </div>
</section>`,
      css: `
.ccta7{padding:clamp(36px,6vw,80px) clamp(18px,5vw,64px);background:var(--surface-2)}
.ccta7-in{display:grid;gap:10px;max-width:680px;margin-inline:auto}
.ccta7-img{aspect-ratio:21/8;margin-bottom:10px}
.ccta7-h{margin:0 0 8px;font:var(--display-weight) clamp(26px,3.6vw,38px)/1.08 var(--font-display);letter-spacing:-.02em;color:var(--ink)}
.ccta7-q{border-bottom:1px solid var(--line)}
.ccta7-q summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px;font:600 16px/1.3 var(--font-text);color:var(--ink);cursor:pointer;list-style:none}
.ccta7-q summary::-webkit-details-marker{display:none}
.ccta7-q summary .cl-icon{font-size:18px;transition:transform .25s var(--ease-out)}
.ccta7-q[open] summary .cl-icon{transform:rotate(45deg)}
.ccta7-q summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.ccta7-q p{margin:0 0 14px;font-size:15px;color:var(--ink-2)}
.ccta7-act{display:grid;justify-items:start;gap:10px;margin-top:20px}
.ccta7-btn{min-height:56px;padding:0 32px;font-size:17px}
.ccta7-micro{display:flex;flex-wrap:wrap;gap:4px 16px;margin:0;font-size:14px;color:var(--ink-2)}
.ccta7-micro span{display:inline-flex;align-items:center;gap:6px}
.ccta7-micro .cl-icon{font-size:16px}
@media (max-width:480px){.ccta7-btn{width:100%}}`
    },
    {
      id: 'closing-cta-dark-form',
      name: 'Full form at the end',
      note: 'Complex B2B offer: the hard ask (four fields) comes after the argument, in an inverted band; response time and what happens next beside it.',
      tags: ['B2B', 'enterprise', 'lead-gen'],
      bleed: true,
      html: `
<section class="ccta8 cl-glow" aria-labelledby="ccta8-h">
  <div class="ccta8-copy">
    <h2 class="ccta8-h" id="ccta8-h">Get a <span class="cl-mark">fleet-cost audit</span> for your depots.</h2>
    <ol class="ccta8-steps">
      <li>{{icon:envelope-simple}}We reply within 4 working hours.</li>
      <li>{{icon:phone-call}}A 30-min call to map your routes.</li>
      <li>{{icon:chart-line-up}}A written savings estimate in 5 days.</li>
    </ol>
  </div>
  <form class="ccta8-form cl-feature" onsubmit="return false">
    <label class="ccta8-l" for="ccta8-n">Full name</label><span class="ccta8-f">{{icon:user}}<input class="ccta8-in" id="ccta8-n" autocomplete="name"></span>
    <label class="ccta8-l" for="ccta8-e">Work email</label><span class="ccta8-f">{{icon:envelope-simple}}<input class="ccta8-in" id="ccta8-e" type="email" autocomplete="email"></span>
    <label class="ccta8-l" for="ccta8-v">Vehicles in your fleet</label>
    <span class="ccta8-f">{{icon:truck}}<select class="ccta8-in" id="ccta8-v"><option>20–49</option><option>50–199</option><option>200+</option></select></span>
    <button class="cl-btn ccta8-btn" type="submit">Request my free audit {{icon:arrow-right:regular}}</button>
    <p class="ccta8-micro">{{icon:lock-simple}}We use your details only to prepare the audit.</p>
  </form>
</section>`,
      css: `
.ccta8{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:32px 56px;align-items:center;padding:clamp(36px,6vw,80px) clamp(18px,5vw,64px);background:var(--ink);color:var(--paper)}
.ccta8-copy{display:grid;gap:16px}
[data-theme="dark"] .ccta8{background:var(--surface);color:var(--ink)}
[data-theme="dark"] .ccta8-h{color:var(--ink)}
[data-theme="dark"] .ccta8-steps{color:var(--ink-2)}
[data-theme="elegant"] .ccta8 .cl-mark{color:oklch(80% 0.075 70)}
.ccta8-h{margin:0;font:var(--display-weight) clamp(28px,3.8vw,42px)/1.05 var(--font-display);letter-spacing:-.02em;color:var(--paper)}
.ccta8-steps{display:grid;gap:10px;margin:0;padding:0;list-style:none;font-size:16px;color:color-mix(in oklch,var(--paper) 85%,transparent)}
.ccta8-steps li{display:flex;align-items:center;gap:12px}
.ccta8-steps .cl-icon{font-size:22px;color:inherit}
.ccta8-form{display:grid;gap:6px;max-width:440px;padding:26px;border-radius:var(--radius-l);background:var(--surface);color:var(--ink);box-shadow:var(--shadow-2)}
.ccta8-l{margin-top:6px;font:600 14px/1.2 var(--font-text);color:var(--ink)}
.ccta8-f{position:relative;display:grid}
.ccta8-f .cl-icon{position:absolute;left:13px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none}
.ccta8-in{min-height:48px;padding:0 12px 0 40px;border:1px solid var(--hairline);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);font:inherit}
.ccta8-in:focus-visible{outline:3px solid var(--accent);outline-offset:1px}
.ccta8-btn{min-height:54px;margin-top:14px}
.ccta8-micro{display:flex;justify-content:center;align-items:center;gap:6px;margin:4px 0 0;font-size:13px;color:var(--ink-2);text-align:center}
.ccta8-micro .cl-icon{font-size:15px}`
    },
    {
      id: 'closing-cta-editorial',
      name: 'Editorial sign-off',
      note: 'Quiet-luxury close: big serif line, a thin rule, the button left-aligned with the text and a single greyscale press mention. No box, the whitespace isolates it.',
      tags: ['hospitality', 'editorial', 'luxury'],
      bleed: true,
      html: `
<section class="ccta9" aria-labelledby="ccta9-h">
  <div class="cl-frame ccta9-frame"><div class="cl-photo ccta9-img">{{photo:s-architecture|Stone façade of the lakeside hotel on a still March morning}}</div></div>
  <h2 class="ccta9-h" id="ccta9-h">The lake is quieter in March. <span class="cl-mark">So are the rates.</span></h2>
  <div class="ccta9-row">
    <a class="cl-btn ccta9-btn" href="#availability">{{icon:calendar-blank}}Check my dates {{icon:arrow-right:regular}}</a>
    <p class="ccta9-micro">{{icon:calendar-check}}<span>Free cancellation up to 7 days before arrival · Best rate booking direct</span></p>
  </div>
  <p class="ccta9-press">{{icon:article}}<span>"One of twelve small hotels worth the detour" · <i>The Slow Travel Review</i>, 2025</span></p>
</section>`,
      css: `
.ccta9{display:grid;gap:24px;padding:clamp(48px,8vw,112px) clamp(18px,6vw,96px);background:var(--paper)}
.ccta9-h{margin:0;max-width:22ch;font:var(--display-weight) clamp(32px,5vw,60px)/1.02 var(--font-display);letter-spacing:-.025em;color:var(--ink)}
.ccta9-frame{max-width:760px}
.ccta9-img{aspect-ratio:21/8}
.ccta9-row{display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px;padding-top:24px;border-top:1px solid var(--hairline)}
.ccta9-btn{min-height:54px;padding:0 30px;font-size:15px;letter-spacing:.04em}
.ccta9-micro{display:flex;gap:8px;margin:0;max-width:44ch;font-size:14px;color:var(--ink-2)}
.ccta9-press{display:flex;align-items:center;gap:8px;margin:0;font-size:13px;color:var(--ink-2)}
.ccta9-micro .cl-icon,.ccta9-press .cl-icon{font-size:17px;flex:none}
@media (max-width:480px){.ccta9-btn{width:100%}}`
    },
    {
      id: 'closing-cta-chevron-band',
      name: 'Chevron into the CTA band',
      note: 'A triangle "exits" the content section and points into a full colour band holding only the button and one line: the shape is the cue.',
      tags: ['app', 'fintech', 'landing'],
      bleed: true,
      html: `
<section class="ccta10" aria-labelledby="ccta10-h">
  <div class="ccta10-top">
    <p class="ccta10-k">{{icon:trend-up}}Average saved by Pennyroll users in year one</p>
    <p class="ccta10-n cl-tnum">£1,240</p>
    <p class="ccta10-src">Median of 18,600 accounts open 12 months, Oct 2025</p>
  </div>
  <div class="ccta10-band cl-glow">
    <h2 class="ccta10-h" id="ccta10-h">Start your first round-up today.</h2>
    <a class="ccta10-btn" href="#download">{{icon:download-simple}}Get the app free</a>
    <p class="ccta10-micro"><span>{{icon:bank}}FCA-regulated</span><span>{{icon:arrow-counter-clockwise}}Withdraw anytime, no fee</span></p>
  </div>
</section>`,
      css: `
.ccta10{display:grid;background:var(--surface)}
.ccta10-top{position:relative;display:grid;justify-items:center;gap:6px;padding:clamp(32px,5vw,64px) 18px clamp(40px,6vw,72px);text-align:center;background:var(--surface)}
.ccta10-top::after{content:"";position:absolute;left:50%;bottom:-27px;width:56px;height:28px;transform:translateX(-50%);background:var(--surface);clip-path:polygon(0 0,100% 0,50% 100%);z-index:1}
.ccta10-k{display:flex;align-items:center;gap:8px;margin:0;font-size:15px;color:var(--ink-2)}
.ccta10-k .cl-icon{font-size:19px;color:var(--positive)}
.ccta10-n{margin:0;font:var(--display-weight) clamp(48px,8vw,88px)/0.95 var(--font-display);letter-spacing:-.04em;color:var(--ink)}
.ccta10-src{margin:0;font:500 12px/1.3 var(--font-mono);color:var(--ink-2)}
.ccta10-band{display:grid;justify-items:center;gap:14px;padding:clamp(48px,7vw,80px) 18px clamp(36px,6vw,64px);background:var(--accent);color:var(--accent-ink);text-align:center}
.ccta10-h{margin:0;font:var(--display-weight) clamp(26px,3.6vw,38px)/1.08 var(--font-display);letter-spacing:-.02em;color:var(--accent-ink)}
.ccta10-btn{display:inline-flex;align-items:center;justify-content:center;gap:.6em;min-height:56px;padding:0 34px;border-radius:var(--radius-btn);background:var(--accent-ink);color:var(--accent);font:600 17px/1 var(--font-text);text-decoration:none;box-shadow:var(--shadow-2);transition:background-color .2s,transform .3s var(--ease-out)}
.ccta10-btn .cl-icon{color:inherit}
.ccta10-btn:hover{background:color-mix(in oklch,var(--accent-ink) 88%,var(--accent));transform:translateY(-1px)}
.ccta10-btn:focus-visible{outline:2px solid var(--accent-ink);outline-offset:3px}
.ccta10-micro{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 16px;margin:0;font-size:14px;color:var(--accent-ink);opacity:.9}
.ccta10-micro span{display:inline-flex;align-items:center;gap:6px}
.ccta10-micro .cl-icon{font-size:16px;color:inherit}
@media (max-width:480px){.ccta10-btn{width:100%}}`
    }
  ]
});
