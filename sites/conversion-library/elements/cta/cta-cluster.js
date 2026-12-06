CL.element({
  id: 'cta-cluster',
  family: 'cta',
  name: 'CTA cluster (button + microcopy + proof)',
  summary: 'The primary button with one line of positive reassurance 8–12 px under it and a short proof or guarantee glued within 16–48 px.',
  what: 'The click happens when the last doubt is answered at the exact spot of the decision. A cluster packs the button, the one reassurance that matters for this offer (cost, time, risk or privacy) and a piece of proof into a single visual unit, so the visitor does not have to scroll back to find a reason. The wording decides the sign of the effect: a guarantee phrased with confidence helped, a sentence that names the fear hurt.',
  use: [
    'Every primary CTA after the hero: pricing, final section, forms, buy boxes.',
    'Offers with a known blocker: card required, long call, returns, privacy, contract length.',
    'Lead-gen forms where the visitor fears sales calls or email volume.'
  ],
  avoid: [
    'Stacking five trust seals and three reassurances under one button: it "can sometimes come across as desperate" (Unbounce).',
    'Naming the fear ("No spam", "No hidden fees", "We won\'t scam you"): rewrite it as a positive promise.',
    'Reassurances that are not true or not easy ("Cancel anytime" behind a phone-only cancellation).'
  ],
  placement: 'Microcopy **8–12 px** below the button, **12–14 px** text. Proof (rating, short quote, counter) and guarantee **16–48 px** from the button, inside the same block; price and button in the same visual group.',
  rules: [
    'One line of **≤ 8–10 words** under the button answering the doubt of the moment: cost ("No card needed"), time ("Reply within 4 hours"), risk ("Cancel in 1 click"), privacy.',
    'Phrase it **in the positive**, as a guarantee. "We guarantee 100% privacy. Your information will not be shared" = **+19.47%**; "100% privacy – we will never spam you" = **−18.70%** (Aagaard).',
    'No stop words near the CTA: "spam", "hidden fees", "no catch", "no scam". Test even "free" in lead-gen.',
    'Use a "·" separator for 2–3 items at most: "14 days free · No card · Cancel in 1 click".',
    'Secondary text colour at **≥ 4.5:1**; an optional 14–16 px icon (lock, check) per line, not a row of badges.',
    'Proof within **16–48 px**: stars + count, or a 1–2 line quote with name, role and a 32–40 px photo. **Max 1–2 seals**, in greyscale.',
    'Put the price, the guarantee and the button in the **same block**: the button sits right after the element that solves the last doubt.'
  ],
  mistakes: [
    '"No spam, promise!" copied under every newsletter field.',
    'Price in one section and the button two screens later.',
    'Testimonials only in a carousel halfway down the page, far from any button.',
    'Microcopy at 11 px in light grey that fails contrast.'
  ],
  dp: 'Becomes a dark pattern when the decline link shames the visitor ("No thanks, I prefer paying more"): confirmshaming (DP-026, PO-014). Luguri & Strahilevitz 2021 measured a modest lift (**19.6%** vs 14.8%), the European Commission 2022 lab found no significant effect, and **71%** of users recognise it (Bongard-Blanchy). It is catalogued among dark patterns in EU and US consumer-protection reviews (OECD 2022): low gain, real trust and legal risk.',
  principles: [
    { id: 'RR-029', name: 'Reassurance microcopy near the CTA', grade: 'C', note: 'One reassurance, the most relevant, without naming the risk.' },
    { id: 'CP-073', name: 'Microcopy near the CTA (anxiety reducers)', grade: 'C', note: 'Find the anxiety with an on-page survey first.' },
    { id: 'RR-001', name: 'Risk reversal principle', grade: 'B', note: 'Neutralise the specific risk that blocks the buyer, next to price and CTA.' },
    { id: 'RR-010', name: 'Guarantee duration', grade: 'A', note: 'A longer window, stated in days, in large type near the CTA.' },
    { id: 'SP-046', name: 'Stars and rating near CTA, title and ads', grade: 'C' },
    { id: 'DP-026', name: 'Confirmshaming', grade: 'B', note: 'Phrase the decline neutrally ("No, thanks").' }
  ],
  evidence: 'Aagaard (BettingExpert): "We guarantee 100% privacy. Your information will not be shared" = **+19.47%** sign-ups (20,257 visits, 96% conf.); "100% privacy – we will never spam you" = **−18.70%** (16,152 visits). Unbounce: adding the author photo + "free" next to a course CTA lost **14%**.',
  designRules: ['CTA-010', 'CTA-011', 'CTA-012', 'VH-019', 'VH-011', 'PO-014'],
  sources: [
    { label: 'ContentVerve (Aagaard), Sign-up privacy policy tests (archive)', url: 'https://web.archive.org/web/20141216233440/http://contentverve.com/sign-up-privacy-policy-tests/' },
    { label: 'Unbounce, Gardner, Conversions are for closers', url: 'https://unbounce.com/conversion-rate-optimization/conversion-design-principles-to-inspire-more-clicks/' },
    { label: 'GoodUI #57, Maybe Later', url: 'https://goodui.org/patterns/57/' }
  ],
  checklist: [
    '**One positive reassurance ≤ 10 words, 8–12 px under the button, with no stop word ("spam", "hidden").**',
    'Proof or guarantee within 16–48 px of the button, in the same block as the price.',
    'At most 1–2 seals, greyscale; microcopy ≥ 4.5:1 contrast.'
  ],
  variants: [
    {
      id: 'cta-cluster-saas',
      name: 'SaaS trial: no card needed',
      note: 'The classic self-serve stack: first-person button, one cost reassurance, a third-party rating right under it.',
      tags: ['SaaS', 'trial', 'hero'],
      html: `
<div class="ccl1">
  <a class="cl-btn ccl1-btn" href="#trial">Start my 14-day free trial {{icon:arrow-right:regular}}</a>
  <p class="ccl1-micro">{{icon:check-circle}}No card needed · Cancel in 1 click</p>
  <a class="ccl1-proof" href="#reviews">{{icon:seal-check}}<span class="cl-stars" style="--rating:4.6" role="img" aria-label="Rated 4.6 out of 5"></span><span><b>4.6</b> on G2 · 1,032 reviews from finance teams</span></a>
</div>`,
      css: `
.ccl1{display:grid;justify-items:start;max-width:440px}
.ccl1-btn{min-height:54px;padding:0 30px;font-size:17px}
.ccl1-micro{display:flex;align-items:center;gap:6px;margin:10px 0 0;font-size:14px;color:var(--ink-2)}
.ccl1-micro .cl-icon{font-size:17px;color:var(--positive)}
.ccl1-proof .cl-icon{font-size:18px;color:var(--ink)}
.ccl1-proof{display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px;min-height:44px;margin-top:14px;padding-top:12px;border-top:1px solid var(--line);font-size:14px;color:var(--ink-2);text-decoration:none}
.ccl1-proof b{color:var(--ink)}
.ccl1 .cl-stars{--star-size:15px}
@media (max-width:480px){.ccl1-btn{width:100%;justify-content:center}}`
    },
    {
      id: 'cta-cluster-consulting',
      name: 'Consulting: free 20-min call',
      note: 'For a fear of being sold to: time and agenda in the microcopy, a named client quote with face glued underneath.',
      tags: ['consulting', 'services', 'B2B'],
      html: `
<div class="ccl2">
  <a class="cl-btn ccl2-btn" href="#book">{{icon:calendar-check}}Book my free 20-min call</a>
  <p class="ccl2-micro"><span class="cl-avatar">{{photo:f-woman-4|Marta, the consultant you will speak to}}</span><span>You talk to Marta, not a sales rep · Reply within 4 hours</span></p>
  <figure class="ccl2-quote">
    <span class="cl-avatar">{{photo:f-man-6|Tomás K., founder of Fieldnote Analytics}}</span>
    <blockquote>"In 20 minutes she found the two pricing pages costing us leads."</blockquote>
    <figcaption>Tomás K., founder, Fieldnote Analytics</figcaption>
  </figure>
</div>`,
      css: `
.ccl2{display:grid;justify-items:start;max-width:440px}
.ccl2-btn{padding:0 28px}
.ccl2-micro{display:flex;align-items:center;gap:10px;margin:12px 0 0;font-size:14px;color:var(--ink-2)}
.ccl2-micro .cl-avatar{--size:30px}
.ccl2-quote{display:grid;grid-template-columns:44px 1fr;gap:4px 12px;margin:22px 0 0;padding:14px 16px;border-left:2px solid var(--em);border-radius:var(--radius-s);background:var(--surface)}
.ccl2-quote .cl-avatar{--size:44px;grid-row:span 2}
.ccl2-quote blockquote{margin:0;font:var(--display-weight) 15px/1.35 var(--font-display);color:var(--ink)}
.ccl2-quote figcaption{font-size:13px;color:var(--ink-2)}
@media (max-width:480px){.ccl2-btn{width:100%;justify-content:center}}`
    },
    {
      id: 'cta-cluster-ecommerce',
      name: 'E-commerce: payment marks + returns',
      note: 'Buy-box cluster: price and button in one block, delivery date and returns as two short lines, payment marks in greyscale under it.',
      tags: ['e-commerce', 'PDP', 'DTC'],
      html: `
<div class="ccl3">
  <div class="cl-photo ccl3-img">{{photo:s-hotel|Linen duvet cover, double, on a made bed}}</div>
  <div class="ccl3-price"><span class="ccl3-now">€89</span><span class="ccl3-unit">Linen duvet cover, double</span></div>
  <button class="cl-btn ccl3-btn" type="button">{{icon:shopping-bag}}Add to bag</button>
  <ul class="ccl3-list">
    <li>{{icon:truck}}Arrives Wed 19 Nov, order within 3 h</li>
    <li>{{icon:arrow-counter-clockwise}}100 nights to try it, free returns</li>
  </ul>
  <div class="ccl3-pay" aria-label="Accepted payments: Visa, Mastercard, PayPal, Apple Pay, Klarna">
    <span class="ccl3-lock">{{icon:lock-simple}}</span><span>VISA</span><span>Mastercard</span><span>PayPal</span><span>Apple Pay</span><span>Klarna</span>
  </div>
</div>`,
      css: `
.ccl3{display:grid;gap:12px;max-width:380px;padding:18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.ccl3-price{display:grid;gap:2px}
.ccl3-now{font:var(--display-weight) 28px/1 var(--font-display);color:var(--ink)}
.ccl3-unit{font-size:14px;color:var(--ink-2)}
.ccl3-img{aspect-ratio:16/9}
.ccl3-btn{width:100%}
.ccl3-list{display:grid;gap:6px;margin:0;padding:0;list-style:none;font-size:14px;color:var(--ink-2)}
.ccl3-list li{display:flex;align-items:center;gap:8px}
.ccl3-list .cl-icon{font-size:18px}
.ccl3-pay{display:flex;flex-wrap:wrap;gap:6px;padding-top:10px;border-top:1px solid var(--line)}
.ccl3-pay{align-items:center}
.ccl3-pay span{padding:4px 7px;border:1px solid var(--line);border-radius:var(--radius-s);font:700 10px/1 var(--font-text);letter-spacing:.02em;color:var(--ink-2);background:var(--surface-2)}
.ccl3-pay .ccl3-lock{padding:0;border:0;background:none;font-size:16px}`
    },
    {
      id: 'cta-cluster-course',
      name: 'Course with named guarantee',
      note: 'Sales-page close: price, button, then a guarantee seal with the duration in large type and a one-sentence condition.',
      tags: ['course', 'info product', 'sales page'],
      html: `
<div class="ccl4">
  <div class="ccl4-buy">
    <p class="ccl4-price"><b>$349</b> one-time · or 3 × $119</p>
    <a class="cl-btn ccl4-btn" href="#enrol">Enrol me in the March cohort {{icon:arrow-right:regular}}</a>
    <p class="ccl4-micro">Lifetime access to all 38 lessons and updates</p>
  </div>
  <div class="ccl4-seal cl-feature">
    <span class="ccl4-days">{{icon:shield-check}}<b class="cl-tnum">60</b><span>days</span></span>
    <p><b>The Finished Portfolio Guarantee.</b> Do the first 4 modules; if you do not have a portfolio you are proud of, email us within 60 days for a full refund.</p>
  </div>
</div>`,
      css: `
.ccl4{display:grid;gap:22px;max-width:520px}
.ccl4-buy{display:grid;justify-items:start}
.ccl4-price{margin:0 0 10px;font-size:15px;color:var(--ink-2)}
.ccl4-price b{font:var(--display-weight) 26px/1 var(--font-display);color:var(--ink)}
.ccl4-btn{min-height:56px;padding:0 30px;font-size:17px}
.ccl4-micro{margin:10px 0 0;font-size:14px;color:var(--ink-2)}
.ccl4-seal{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;padding:18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.ccl4-days{display:grid;place-items:center;align-content:center;gap:2px;width:84px;height:84px;border:1px solid var(--hairline);border-radius:50%;color:var(--ink);box-shadow:inset 0 0 0 4px var(--surface),inset 0 0 0 5px var(--line)}
.ccl4-days .cl-icon{font-size:16px;color:var(--em)}
.ccl4-days b{font:var(--display-weight) 28px/0.9 var(--font-display)}
.ccl4-days span{font:600 10px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.1em}
.ccl4-seal p{margin:0;font-size:14px;line-height:1.45;color:var(--ink-2)}
.ccl4-seal p b{color:var(--ink)}
@media (max-width:480px){.ccl4-btn{width:100%;justify-content:center}}`
    },
    {
      id: 'cta-cluster-local',
      name: 'Local service with phone',
      note: 'Plumber or locksmith: quote button plus a tap-to-call number with answer hours, and Google rating as the proof.',
      tags: ['local', 'trades', 'mobile'],
      html: `
<div class="ccl5">
  <div class="ccl5-row">
    <a class="cl-btn ccl5-btn" href="#quote">Get my fixed-price quote {{icon:arrow-right:regular}}</a>
    <a class="cl-btn is-ghost ccl5-call" href="tel:+442079460123">{{icon:phone-call}}020 7946 0123</a>
  </div>
  <p class="ccl5-micro">{{icon:clock}}<span>We pick up 7 am – 9 pm, 7 days · Engineer at your door in 2 hours on average</span></p>
  <p class="ccl5-proof">{{icon:google-logo:bold}}<span class="cl-stars" style="--rating:4.8" role="img" aria-label="Rated 4.8 out of 5"></span><b>4.8</b> on Google · 642 reviews in Islington and Camden</p>
</div>`,
      css: `
.ccl5{display:grid;gap:10px;max-width:560px}
.ccl5-row{display:flex;flex-wrap:wrap;gap:12px}
.ccl5-btn,.ccl5-call{padding:0 24px}
.ccl5-call .cl-icon{color:inherit}
.ccl5-micro{display:flex;gap:8px;margin:0;font-size:14px;color:var(--ink-2)}
.ccl5-micro .cl-icon{font-size:17px;margin-top:1px}
.ccl5-proof .cl-icon{font-size:16px;color:var(--ink)}
.ccl5-proof{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 0;font-size:14px;color:var(--ink-2)}
.ccl5-proof b{color:var(--ink)}
.ccl5 .cl-stars{--star-size:15px}
@media (max-width:480px){.ccl5-row{flex-direction:column}.ccl5-btn,.ccl5-call{width:100%}}`
    },
    {
      id: 'cta-cluster-lead-privacy',
      name: 'Lead form: privacy as a guarantee',
      note: 'The Aagaard winner pattern: the privacy line is a confident guarantee with a lock, written without the word "spam".',
      tags: ['lead-gen', 'insurance', 'form'],
      html: `
<form class="ccl6" onsubmit="return false">
  <label class="ccl6-l" for="ccl6-email">Work email</label>
  <span class="ccl6-field">{{icon:envelope-simple}}<input class="ccl6-in" id="ccl6-email" type="email" autocomplete="email" placeholder="you@company.com"></span>
  <button class="cl-btn ccl6-btn" type="submit">{{icon:file-text}}Send me the 2026 rate sheet</button>
  <p class="ccl6-micro">{{icon:lock-simple}}We guarantee 100% privacy. We use your email only to send the rate sheet.</p>
</form>`,
      css: `
.ccl6{display:grid;gap:8px;max-width:400px;padding:22px;border-radius:var(--radius-m);background:var(--surface-2)}
.ccl6-l{font:600 14px/1.2 var(--font-text);color:var(--ink)}
.ccl6-field{position:relative;display:grid}
.ccl6-field .cl-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none}
.ccl6-in{min-height:50px;padding:0 14px 0 42px;border:1px solid var(--hairline);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font:inherit}
.ccl6-in:focus-visible{outline:3px solid var(--accent);outline-offset:1px;border-color:var(--ink)}
.ccl6-btn{margin-top:4px}
.ccl6-micro{display:flex;gap:8px;margin:4px 0 0;font-size:13px;line-height:1.4;color:var(--ink-2)}
.ccl6-micro .cl-icon{font-size:16px;margin-top:1px;color:var(--positive)}`
    },
    {
      id: 'cta-cluster-checklist',
      name: 'Bulleted reassurances',
      note: 'GoodUI-style bulleted reassurances (pattern #15) for a higher-commitment step: three short checks beside the button, not under it.',
      tags: ['SaaS', 'B2B', 'demo'],
      html: `
<div class="ccl7 cl-spot">
  <div class="ccl7-left">
    <a class="cl-btn ccl7-btn" href="#migrate">Move my store to Parcelo {{icon:arrow-right:regular}}</a>
    <p class="ccl7-proof">{{icon:package}}412 Shopify stores moved this quarter</p>
  </div>
  <ul class="ccl7-list">
    <li>{{icon:check-circle}}We migrate products and orders for you</li>
    <li>{{icon:check-circle}}Your store stays live during the move</li>
    <li>{{icon:check-circle}}First month on us</li>
  </ul>
</div>`,
      css: `
.ccl7{display:flex;flex-wrap:wrap;align-items:center;gap:18px 32px;max-width:720px;padding:22px 24px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.ccl7-left{display:grid;gap:10px;justify-items:start}
.ccl7-btn{min-height:54px;padding:0 28px}
.ccl7-proof{display:flex;align-items:center;gap:6px;margin:0;font:500 12px/1.3 var(--font-mono);color:var(--ink-2)}
.ccl7-proof .cl-icon{font-size:15px}
.ccl7-list{display:grid;gap:8px;margin:0;padding:0;list-style:none;font-size:14px;color:var(--ink)}
.ccl7-list li{display:flex;gap:10px;align-items:center}
.ccl7-list .cl-icon{font-size:18px;color:var(--positive)}
@media (max-width:480px){.ccl7-left,.ccl7-btn{width:100%}.ccl7-btn{justify-content:center}}`
    },
    {
      id: 'cta-cluster-centered-proof-above',
      name: 'Proof above, cost below',
      note: 'DotComSecrets order of reading: rating line just above the button, cost and dispatch line just below. Centred, single-goal page.',
      tags: ['direct response', 'supplement', 'landing'],
      html: `
<div class="ccl8">
  <p class="ccl8-proof"><span class="cl-stars" style="--rating:4.5" role="img" aria-label="Rated 4.5 out of 5"></span><span><b>4.5</b> from 3,870 verified buyers</span></p>
  <a class="cl-btn ccl8-btn" href="#order">Get my first box for $29 {{icon:arrow-right:regular}}</a>
  <p class="ccl8-micro"><span>{{icon:calendar-blank}}Skip or pause any month</span><span>{{icon:truck}}Ships free in 48 h</span></p>
  <div class="ccl8-seals" aria-label="Certifications"><span>{{icon:certificate}}NSF Certified for Sport</span><span>{{icon:seal-check}}Third-party lab tested</span></div>
</div>`,
      css: `
.ccl8{display:grid;justify-items:center;gap:0;max-width:420px;margin-inline:auto;text-align:center}
.ccl8-proof{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;margin:0 0 12px;font-size:14px;color:var(--ink-2)}
.ccl8-proof b{color:var(--ink)}
.ccl8 .cl-stars{--star-size:16px}
.ccl8-btn{width:100%;min-height:58px;font-size:18px}
.ccl8-micro{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 16px;margin:10px 0 0;font-size:14px;color:var(--ink-2)}
.ccl8-micro span,.ccl8-seals span{display:inline-flex;align-items:center;gap:6px}
.ccl8-micro .cl-icon{font-size:16px}
.ccl8-seals{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:18px}
.ccl8-seals span{padding:6px 10px;border:1px solid var(--line);border-radius:var(--radius-pill);font:600 11px/1 var(--font-mono);color:var(--ink-2)}
.ccl8-seals .cl-icon{font-size:14px}`
    },
    {
      id: 'cta-cluster-health-split',
      name: 'Two-column decision box',
      note: 'Physio clinic: what happens next on the left, button + insurance line + counter on the right. The box itself is the cue (encapsulation).',
      tags: ['health', 'local', 'booking'],
      html: `
<section class="ccl9 cl-feature" aria-labelledby="ccl9-h">
  <div class="ccl9-info">
    <div class="cl-photo ccl9-img">{{photo:s-physio|Physiotherapist assessing a patient's knee at the Leeds clinic}}</div>
    <h3 id="ccl9-h">Your first visit, step by step</h3>
    <ol>
      <li>{{icon:user}}45-min assessment with a chartered physio</li>
      <li>{{icon:file-text}}A written plan the same day</li>
      <li>{{icon:heart}}First treatment in the same session</li>
    </ol>
  </div>
  <div class="ccl9-act">
    <a class="cl-btn ccl9-btn" href="#book">{{icon:calendar-check}}Book my assessment · £65</a>
    <p class="ccl9-micro">{{icon:shield-check}}Covered by Bupa, AXA and Vitality</p>
    <p class="ccl9-count"><b class="cl-tnum">2,140</b> patients treated in Leeds since 2019</p>
  </div>
</section>`,
      css: `
.ccl9{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px 32px;max-width:760px;padding:24px;border-radius:var(--radius-l);background:var(--accent-soft)}
.ccl9-info h3{margin:0 0 10px;font:var(--display-weight) 19px/1.2 var(--font-display);color:var(--ink)}
.ccl9-img{aspect-ratio:16/9;margin-bottom:14px}
.ccl9-info ol{display:grid;gap:8px;margin:0;padding:0;list-style:none;font-size:14px;color:var(--ink)}
.ccl9-info li{display:flex;align-items:center;gap:10px}
.ccl9-info li .cl-icon{font-size:18px}
.ccl9-act{display:grid;align-content:center;gap:0}
.ccl9-btn{min-height:54px;padding:0 20px;text-align:center}
.ccl9-micro{display:flex;justify-content:center;align-items:center;gap:6px;margin:10px 0 0;font-size:14px;color:var(--ink-2);text-align:center}
.ccl9-micro .cl-icon{font-size:16px}
.ccl9-count{margin:14px 0 0;padding-top:12px;border-top:1px solid color-mix(in oklch,var(--ink) 15%,transparent);font-size:13px;color:var(--ink-2);text-align:center}
.ccl9-count b{color:var(--ink)}`
    },
    {
      id: 'cta-cluster-confirmshaming',
      name: 'Shaming decline link',
      note: 'What not to ship: a good cluster spoiled by a decline link that guilt-trips. Use a neutral "No, thanks" at 13–14 px with a 44 px tap area instead.',
      tags: ['popup', 'e-commerce', 'anti-pattern'],
      dp: 'Confirmshaming (DP-026, PO-014): the decline makes the visitor feel foolish for refusing. Effect mixed (Luguri & Strahilevitz 19.6% vs 14.8%; EC 2022 no significant effect), recognised by 71% of users. Ship a neutral "No, thanks" instead.',
      html: `
<div class="ccl10">
  <p class="ccl10-h">Take <span class="cl-mark">15% off</span> your first order</p>
  <a class="cl-btn ccl10-btn" href="#code">{{icon:gift}}Send me my 15% code</a>
  <p class="ccl10-micro">Code arrives in 1 minute · works on everything</p>
  <a class="ccl10-no" href="#close">No thanks, I prefer paying more</a>
</div>`,
      css: `
.ccl10{display:grid;justify-items:center;gap:0;max-width:380px;margin-inline:auto;padding:26px 22px 14px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);text-align:center}
.ccl10-h{margin:0 0 14px;font:var(--display-weight) 22px/1.15 var(--font-display);color:var(--ink)}
.ccl10-btn{width:100%}
.ccl10-no:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.ccl10-micro{margin:10px 0 4px;font-size:13px;color:var(--ink-2)}
.ccl10-no{display:inline-flex;align-items:center;min-height:44px;font-size:13px;color:var(--ink-2);text-decoration:underline;text-underline-offset:3px}`
    }
  ]
});
