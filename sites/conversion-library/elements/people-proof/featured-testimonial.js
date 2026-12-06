CL.element({
  id: 'featured-testimonial',
  family: 'people-proof',
  thumb: 'featured-testimonial-dr-boxed',
  name: 'Featured testimonial',
  summary: 'One customer, one big face and one quote carrying a whole section or the hero, with the CTA right under the quote.',
  what: 'Instead of a grid of small quotes, a single person is given the space of a section: a large half-body photo, a 28–40 px quote with a concrete result, name and company, then the button. It is the 37signals "Person Page" pattern: for simple sign-up offers a big smiling customer can carry the page better than a long list of features.',
  use: [
    'Sign-up or booking pages with a **simple offer**, where a face and a sentence can replace a long feature page.',
    'As the hero of a segment landing page (one Person Page per segment, chosen by UTM).',
    'As the section right before the pricing or the closing CTA, answering the biggest objection.'
  ],
  avoid: [
    'You do not have a real, good-quality photo of the customer: a stock model destroys the point.',
    'The offer needs explanation (configurators, B2B with many stakeholders): use it as one section, not the hero.',
    'Do not pile the full long page underneath a Person Page: in the 37signals test adding more information cost **over 22%**.'
  ],
  placement: 'As a hero or a full-width section. Photo **40–55% of the width** on desktop with the gaze toward the quote; on mobile the photo is cropped to **260–320 px** high above the quote and the **CTA stays inside the first viewport**. The CTA sits directly under the quote.',
  rules: [
    'Half-body photo of the real customer at **40–55% of the width** on desktop, looking toward the quote, not out of the page.',
    'Quote **28–40 px**, one or two sentences, with a **specific result** (number, time, situation). Name and company **14–16 px**.',
    'Put the **CTA immediately under the quote** (16–32 px), with the same promise as the quote.',
    'On mobile crop the photo to **260–320 px** high above the quote; the CTA must remain in the first viewport.',
    'Do not add the whole long-form page below it; if you need more, add one short proof block and repeat the CTA.',
    'Rotate **3–4 Person Pages** by segment (UTM, ad group) rather than one generic customer for everyone.'
  ],
  mistakes: [
    'A stock model in place of the customer.',
    'A beautiful quote with no result ("Love this team!").',
    'The CTA two screens below the quote, or missing.',
    'Photo looking away from the text, pulling the eye off the page.'
  ],
  dp: 'A "customer" who is a paid actor or a stock model, or a result that is not typical presented as typical, is a misleading testimonial: banned under the EU UCPD and the UK DMCC Act and treated as a deceptive endorsement by the FTC.',
  principles: [
    { id: 'SP-055', name: 'Testimonial with name, photo and role', grade: 'C', note: 'Photos make testimonials memorable (CXL, p = 0.0035).' },
    { id: 'SP-043', name: 'Face and perceived trustworthiness (Airbnb host photos)', grade: 'B', note: 'More trustworthy-looking host photos: higher price and higher chance of being chosen.' },
    { id: 'EM-003', name: 'Identifiable victim effect (one beats the mass)', grade: 'A', note: 'One named person with a photo moves people more than statistics; keep the numbers secondary.' },
    { id: 'EM-002', name: 'Stories vs statistics', grade: 'B' },
    { id: 'AU-030', name: 'Photos of real people, not stock', grade: 'C' }
  ],
  evidence: '37signals (Highrise, 2010): the "Person Page" with a big customer photo and quote made **+47% paid sign-ups** over the long page, which had itself won by +37.5%; adding more information under it lost **over 22%**. CXL Institute: testimonials with photos remembered significantly more (**p = 0.0035**).',
  designRules: ['SP-009', 'SP-007', 'SP-008'],
  sources: [
    { label: '37signals, Behind the scenes: A/B testing part 3', url: 'https://signalvnoise.com/posts/2991-behind-the-scenes-ab-testing-part-3-final' },
    { label: 'CXL Institute, Social proof (eye-tracking study)', url: 'https://cxl.com/research-study/social-proof/' }
  ],
  checklist: [
    '**Real customer photo at 40–55% width, quote 28–40 px with a specific result, CTA directly under the quote.**',
    'On mobile the CTA is still inside the first viewport.',
    'No long feature page stacked underneath.'
  ],
  variants: [
    {
      id: 'featured-testimonial-person-page',
      name: 'Highrise Person Page',
      note: 'The 37signals winner: big half-body photo left, quote and CTA right, nothing else. Simple SaaS sign-up.',
      tags: ['SaaS', 'hero', 'sign-up'],
      bleed: true,
      html: `
<section class="fts1">
  <div class="fts1-media">
    <div class="cl-frame"><div class="cl-photo fts1-photo">{{photo:f-woman-2|Ruth Adeyemi, owner of Adeyemi Joinery, in her workshop}}</div></div>
    <p class="fts1-badge"><span class="fts1-bl">{{icon:trend-up:regular}}Closed in year one</span><b class="cl-tnum">+£84k</b><span class="fts1-bs">more than the year before</span></p>
  </div>
  <div class="fts1-body">
    <span class="fts1-qi">{{icon:quotes:fill}}</span>
    <blockquote class="fts1-q">"I used to lose two quotes a week in my inbox. Now every lead has a next step, and we closed <span class="cl-mark">£84k more</span> last year."</blockquote>
    <p class="fts1-by"><strong>Ruth Adeyemi</strong> · Owner, Adeyemi Joinery, 6 staff</p>
    <a class="cl-btn fts1-btn" href="#">Start your 30-day free trial {{icon:arrow-right:regular}}</a>
    <p class="fts1-micro">No card needed · Set up in 10 minutes</p>
  </div>
</section>`,
      css: `
.fts1{display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);align-items:center;gap:clamp(24px,5vw,72px);padding:clamp(24px,5vw,64px);background:var(--paper)}
.fts1-media{position:relative;padding:0 0 28px}
.fts1-photo{aspect-ratio:4/5}
.fts1-badge{position:absolute;right:-12px;bottom:0;display:grid;gap:2px;margin:0;padding:16px 22px;background:var(--accent);color:var(--accent-ink);border-radius:var(--radius-m);box-shadow:var(--shadow-2)}
.fts1-bl{display:flex;align-items:center;gap:6px;font-size:13px;opacity:.85}
.fts1-bl .cl-icon{color:inherit;font-size:15px}
.fts1-badge b{font:var(--display-weight) clamp(36px,4vw,46px)/1 var(--font-display);letter-spacing:-.03em}
.fts1-bs{font-size:13px;opacity:.85}
[data-theme="elegant"] .fts1-badge{right:auto;left:-14px;bottom:-4px;width:132px;height:132px;place-content:center;justify-items:center;text-align:center;padding:12px;border-radius:50%;background:var(--em);color:#fff}
[data-theme="elegant"] .fts1-bl{display:none}
[data-theme="elegant"] .fts1-badge b{font-size:30px}
[data-theme="elegant"] .fts1-bs{font-size:10px;text-transform:uppercase;letter-spacing:.1em;max-width:11ch}
.fts1-body{display:grid;gap:var(--space-4);justify-items:start;max-width:560px}
.fts1-qi .cl-icon{font-size:40px;color:var(--em)}
.fts1-q{margin:0;font:var(--display-weight) clamp(26px,3.4vw,38px)/1.18 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.fts1-by{margin:0;font-size:15px;color:var(--ink-2)}
.fts1-by strong{color:var(--ink)}
.fts1-btn{margin-top:var(--space-2)}
.fts1-micro{margin:-6px 0 0;font-size:13px;color:var(--ink-2)}
@media (max-width:700px){.fts1{grid-template-columns:1fr;padding:20px}.fts1-photo{aspect-ratio:auto;height:300px}.fts1-badge{right:8px}}`
    },
    {
      id: 'featured-testimonial-pull-number',
      name: 'Pull quote with the number',
      note: 'The result number set huge as the visual, the quote explaining it. Works without a great photo.',
      tags: ['B2B', 'agency', 'section'],
      bleed: true,
      html: `
<section class="fts2 cl-glow">
  <p class="fts2-num"><span class="cl-tnum">3.4×</span><span class="fts2-unit"><span class="cl-icon-tile">{{icon:chart-line-up}}</span>demo requests in 90 days</span></p>
  <blockquote class="fts2-q">"We had traffic and nobody booking. They rebuilt the pricing page and the demo form, and the sales team <span class="cl-mark">asked us to slow down</span>."</blockquote>
  <div class="fts2-by">
    <span class="cl-avatar" style="--size:56px" aria-hidden="true">{{photo:f-woman-4}}</span>
    <span><strong>Kirsten Vos</strong>VP Marketing, Fieldnote (logistics SaaS)</span>
    <a class="fts2-link" href="#">Read the Fieldnote case {{icon:arrow-right:regular}}</a>
  </div>
</section>`,
      css: `
.fts2{padding:clamp(32px,6vw,80px) clamp(20px,6vw,80px);background-color:var(--surface-2);display:grid;gap:var(--space-5)}
.fts2-num{margin:0;display:flex;flex-wrap:wrap;align-items:flex-end;gap:var(--space-3) var(--space-5)}
.fts2-num .cl-tnum{font:var(--display-weight) clamp(72px,12vw,150px)/.9 var(--font-display);letter-spacing:-.04em;color:var(--em)}
.fts2-unit{display:grid;gap:var(--space-2);justify-items:start;padding-bottom:.4em;font:var(--display-weight) clamp(18px,2.4vw,24px)/1.2 var(--font-display);color:var(--ink);max-width:14ch}
.fts2-q{margin:0;max-width:30ch;font:var(--display-weight) clamp(22px,3vw,32px)/1.25 var(--font-display);color:var(--ink);letter-spacing:var(--display-tracking)}
.fts2-by{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-3) var(--space-4);font-size:14px;color:var(--ink-2)}
.fts2-by strong{display:block;color:var(--ink);font-size:16px}
.fts2-link{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:var(--ink);font-weight:600;text-underline-offset:4px}
.fts2-link .cl-icon{transition:transform .3s var(--ease-out)}
.fts2-link:hover .cl-icon{transform:translateX(3px)}
.fts2-link:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'featured-testimonial-mobile-hero',
      name: 'Mobile Person Page',
      note: 'The SP-009 mobile crop: photo 280 px high, quote over 3 lines, full-width CTA still in the first viewport at 390×844.',
      tags: ['mobile', 'hero', 'local services'],
      html: `
<section class="fts3 cl-spot">
  <div class="fts3-media">
    <div class="cl-photo fts3-photo">{{photo:f-man-5|Gareth Lloyd, physiotherapy client from Cardiff}}</div>
    <p class="fts3-badge">{{icon:moon}}<span><b>Full night's sleep</b> after 2 sessions</span></p>
  </div>
  <blockquote class="fts3-q">"Two sessions in, I <span class="cl-mark">slept through the night</span> for the first time since the accident."</blockquote>
  <p class="fts3-by"><strong>Gareth Lloyd</strong>, 52 · Cardiff · treated for neck pain</p>
  <a class="cl-btn fts3-btn" href="#">Book an assessment, £45 {{icon:arrow-right:regular}}</a>
  <p class="fts3-micro">{{icon:calendar-check}}Next free slot: tomorrow 8:30am</p>
</section>`,
      css: `
.fts3{max-width:390px;display:grid;gap:var(--space-3);padding-bottom:var(--space-4);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-l);overflow:hidden;box-shadow:var(--shadow-1)}
.fts3-media{position:relative}
.fts3-photo{aspect-ratio:auto;height:280px;border-radius:0}
.fts3-photo > img{object-position:50% 25%}
.fts3-media::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,oklch(15% 0.02 258 / .75),transparent 55%);pointer-events:none}
.fts3-badge{position:absolute;left:var(--space-4);right:var(--space-4);bottom:var(--space-3);z-index:1;display:flex;align-items:center;gap:10px;margin:0;color:#fff;font-size:14px}
.fts3-badge .cl-icon{display:grid;place-items:center;width:36px;height:36px;padding:8px;border-radius:var(--radius-pill);background:var(--accent);color:var(--accent-ink)}
.fts3-badge b{display:block;font:var(--display-weight) 18px/1.15 var(--font-display)}
.fts3-q,.fts3-by,.fts3-btn,.fts3-micro{margin:0 var(--space-4)}
.fts3-q{margin-top:var(--space-2);font:var(--display-weight) 26px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.fts3-by{font-size:14px;color:var(--ink-2)}
.fts3-by strong{color:var(--ink)}
.fts3-btn{display:flex}
.fts3-micro{display:flex;justify-content:center;align-items:center;gap:6px;font-size:13px;color:var(--ink-2)}
.fts3-micro .cl-icon{font-size:16px}`
    },
    {
      id: 'featured-testimonial-full-bleed',
      name: 'Full-bleed photo, quote overlay',
      note: 'Photo as the whole section background with a solid quote panel. Hospitality, fitness, lifestyle brands with strong photography.',
      tags: ['hotel', 'lifestyle', 'section'],
      bleed: true,
      html: `
<section class="fts4">
  <div class="cl-photo fts4-bg">{{photo:s-hotel|The family suite at the hotel where the Durands stayed}}</div>
  <div class="fts4-panel cl-feature">
    <p class="fts4-chip">{{icon:calendar-check}}Booked 2 nights, stayed 5</p>
    <blockquote class="fts4-q">"We came for two nights and <span class="cl-mark">extended to five</span>. The kids still ask about the morning swim in the cove."</blockquote>
    <p class="fts4-by"><strong>Isabel &amp; Marc Durand</strong> · stayed in August 2026, family suite</p>
    <a class="cl-btn fts4-btn" href="#">Check dates for next summer {{icon:arrow-right:regular}}</a>
  </div>
</section>`,
      css: `
.fts4{position:relative;min-height:520px;display:flex;align-items:flex-end;justify-content:flex-end;padding:clamp(16px,4vw,56px)}
.fts4-bg{position:absolute;inset:0;aspect-ratio:auto;border-radius:0}
.fts4-panel{max-width:460px;display:grid;gap:var(--space-3);justify-items:start;padding:clamp(22px,3vw,38px);background:var(--surface);border-radius:var(--radius-m);box-shadow:var(--shadow-2)}
.fts4-chip{display:inline-flex;align-items:center;gap:8px;margin:0;padding:6px 12px;border-radius:var(--radius-pill);background:var(--accent-soft);color:var(--ink);font-size:13px;font-weight:600}
.fts4-chip .cl-icon{font-size:16px}
.fts4-q{margin:0;font:var(--display-weight) clamp(22px,2.8vw,30px)/1.25 var(--font-display);color:var(--ink);letter-spacing:var(--display-tracking)}
.fts4-by{margin:0;font-size:14px;color:var(--ink-2)}
.fts4-by strong{color:var(--ink)}`
    },
    {
      id: 'featured-testimonial-quote-cta-split',
      name: 'Quote beside the form',
      note: 'Lead-gen split: the form on one side, the person who already filled it on the other. Proof at the exact point of decision.',
      tags: ['lead gen', 'B2B', 'form'],
      bleed: true,
      html: `
<section class="fts5">
  <figure class="fts5-t">
    <div class="fts5-media">
      <div class="cl-photo fts5-photo">{{photo:f-man-1|Owen Patel, IT manager at Marlow and Finch Solicitors}}</div>
      <p class="fts5-badge"><b class="cl-tnum">£11.3k</b>saved a year</p>
    </div>
    <div class="fts5-txt">
      <span class="fts5-qi">{{icon:quotes:fill}}</span>
      <blockquote class="fts5-q">"The audit found <span class="cl-mark">£11,300 a year</span> in duplicate software licences. It took one 40-minute call."</blockquote>
      <figcaption class="fts5-by"><strong>Owen Patel</strong>IT manager, Marlow &amp; Finch Solicitors</figcaption>
    </div>
  </figure>
  <form class="fts5-form cl-spot" onsubmit="return false">
    <h3 class="fts5-h">Get your free licence audit</h3>
    <label class="fts5-l" for="fts5-email">Work email</label>
    <span class="fts5-f">{{icon:envelope-simple}}<input class="fts5-in" id="fts5-email" type="email" autocomplete="email" placeholder="owen@company.co.uk"></span>
    <label class="fts5-l" for="fts5-seats">Number of staff</label>
    <span class="fts5-f">{{icon:users-three}}<input class="fts5-in" id="fts5-seats" type="number" inputmode="numeric" min="1" placeholder="45"></span>
    <button class="cl-btn fts5-btn" type="submit">Book my 40-minute audit {{icon:arrow-right:regular}}</button>
    <p class="fts5-micro">{{icon:clock}}Report in your inbox within 3 working days</p>
  </form>
</section>`,
      css: `
.fts5{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:clamp(24px,5vw,64px);align-items:center;padding:clamp(24px,5vw,64px);background:var(--surface-2)}
.fts5-t{margin:0;display:grid;grid-template-columns:150px 1fr;gap:var(--space-5);align-items:start}
.fts5-media{position:relative;padding-bottom:18px}
.fts5-photo{aspect-ratio:3/4}
.fts5-badge{position:absolute;left:10px;right:10px;bottom:0;display:grid;justify-items:center;margin:0;padding:8px 6px;background:var(--accent);color:var(--accent-ink);border-radius:var(--radius-s);font-size:12px;text-align:center;box-shadow:var(--shadow-2)}
.fts5-badge b{font:var(--display-weight) 24px/1 var(--font-display);letter-spacing:-.02em}
.fts5-txt{display:grid;gap:var(--space-3)}
.fts5-qi .cl-icon{font-size:30px;color:var(--em)}
.fts5-q{margin:0;font:var(--display-weight) clamp(22px,2.6vw,30px)/1.22 var(--font-display);color:var(--ink);letter-spacing:var(--display-tracking)}
.fts5-by{font-size:14px;color:var(--ink-2)}
.fts5-by strong{display:block;color:var(--ink);font-size:15px}
.fts5-form{display:grid;gap:var(--space-2);padding:var(--space-5);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m);box-shadow:var(--shadow-1)}
.fts5-h{margin:0 0 var(--space-2);font:var(--display-weight) 22px/1.2 var(--font-display);color:var(--ink)}
.fts5-l{font-size:14px;font-weight:600;color:var(--ink)}
.fts5-f{position:relative;display:block;margin-bottom:var(--space-2)}
.fts5-f .cl-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:18px;color:var(--ink-3);pointer-events:none}
.fts5-in{width:100%;box-sizing:border-box;min-height:48px;padding:0 14px 0 44px;border:1px solid var(--ink-3);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font:inherit}
.fts5-in:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.fts5-btn{width:100%}
.fts5-micro{display:flex;justify-content:center;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.fts5-micro .cl-icon{font-size:16px}
@media (max-width:420px){.fts5-t{grid-template-columns:1fr}.fts5-photo{height:260px;aspect-ratio:auto}}`
    },
    {
      id: 'featured-testimonial-editorial',
      name: 'Magazine spread',
      note: 'Big serif quote across the page, small portrait set like a magazine byline. Architecture studios, luxury services.',
      tags: ['editorial', 'luxury', 'section'],
      bleed: true,
      html: `
<section class="fts6">
  <p class="fts6-kicker">Client — Casa Rovere, Lake Como</p>
  <span class="fts6-qi">{{icon:quotes}}</span>
  <blockquote class="fts6-q">"They kept the 1920s plaster and still got the villa to <span class="cl-mark">an A energy rating</span>. We spent one winter abroad and came back to a finished house."</blockquote>
  <span class="cl-rule fts6-rule"><i></i></span>
  <div class="fts6-foot">
    <span class="cl-avatar fts6-photo" style="--size:72px">{{photo:f-woman-6|Federica Sala at Casa Rovere}}</span>
    <p class="fts6-by"><strong>Federica and Paolo Sala</strong><br>Owners · restoration completed in 11 months</p>
    <p class="fts6-fact">{{icon:leaf}}<span>Energy class <b>A</b><br>from 1920s fabric</span></p>
    <a class="cl-btn fts6-btn" href="#">Talk to us about your house {{icon:arrow-right:regular}}</a>
  </div>
</section>`,
      css: `
.fts6{padding:clamp(32px,7vw,96px) clamp(20px,7vw,96px);background:var(--paper);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.fts6-kicker{margin:0 0 var(--space-5);font:500 12px/1 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-2)}
.fts6-qi .cl-icon{display:block;margin:0 0 var(--space-2) -6px;font-size:56px;color:var(--em)}
.fts6-q{margin:0;max-width:22ch;font:var(--display-weight) clamp(28px,4.6vw,56px)/1.1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.fts6-rule{margin-top:var(--space-6);max-width:880px}
.fts6-foot{margin-top:var(--space-5);display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-4) var(--space-5);max-width:880px}
.fts6-by{margin:0;font-size:14px;color:var(--ink-2);line-height:1.5}
.fts6-by strong{color:var(--ink)}
.fts6-fact{display:flex;align-items:center;gap:10px;margin:0;padding-left:var(--space-5);border-left:1px solid var(--line);font-size:13px;line-height:1.35;color:var(--ink-2)}
.fts6-fact .cl-icon{font-size:26px}
.fts6-fact b{color:var(--em);font-weight:700}
.fts6-btn{margin-left:auto}
@media (max-width:600px){.fts6-btn{margin-left:0}.fts6-fact{padding-left:0;border-left:0}}`
    },
    {
      id: 'featured-testimonial-dr-boxed',
      name: 'Direct-response boxed story',
      note: 'The long-form sales-page block: headline from the quote, a short story in first person, signature, then a two-line button.',
      tags: ['direct response', 'info product', 'long-form'],
      html: `
<section class="fts7 cl-feature">
  <p class="fts7-eyebrow">{{icon:quotes:fill}}Student story</p>
  <h3 class="fts7-h">"I sold my first <span class="cl-mark">40 prints in 19 days</span>, from a 600-follower account."</h3>
  <div class="fts7-row">
    <div class="fts7-media">
      <div class="cl-photo fts7-photo">{{photo:f-woman-8|Megan Treloar, watercolour artist in St Ives}}</div>
      <p class="fts7-badge"><b class="cl-tnum">40</b>orders in 19 days</p>
    </div>
    <div class="fts7-text">
      <p>I'd been posting watercolours for four years and had sold exactly three, all to my aunt. Module 2 made me pick one subject (Cornish harbours) and one price (£38 framed).</p>
      <p>I launched on a Thursday with the email template from lesson 9. Forty orders by the end of the month, and the local gallery asked for twelve more.</p>
      <p class="fts7-sig"><strong>Megan Treloar</strong>, watercolour artist, St Ives</p>
    </div>
  </div>
  <a class="cl-btn fts7-btn" href="#"><strong>Yes, enrol me in Sell Your Art {{icon:arrow-right:regular}}</strong><span>{{icon:shield-check}}£197 one-time · 30-day refund</span></a>
</section>`,
      css: `
.fts7{max-width:680px;padding:var(--space-6) var(--space-5);border:1px dashed var(--hairline);border-radius:var(--radius-m);background:var(--surface);display:grid;gap:var(--space-4)}
.fts7-eyebrow{display:flex;align-items:center;gap:8px;margin:0;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.1em;color:var(--ink-2)}
.fts7-eyebrow .cl-icon{font-size:20px;color:var(--em)}
.fts7-h{margin:0;font:var(--display-weight) clamp(24px,3.4vw,34px)/1.15 var(--font-display);color:var(--ink);letter-spacing:var(--display-tracking)}
.fts7-row{display:grid;grid-template-columns:170px 1fr;gap:var(--space-5);align-items:start}
.fts7-media{position:relative;padding-bottom:20px}
.fts7-photo{aspect-ratio:4/5}
.fts7-badge{position:absolute;left:10px;bottom:0;display:grid;margin:0;padding:8px 12px;background:var(--accent);color:var(--accent-ink);border-radius:var(--radius-s);font-size:12px;line-height:1.2;box-shadow:var(--shadow-2)}
.fts7-badge b{font:var(--display-weight) 28px/1 var(--font-display)}
.fts7-text p{margin:0 0 var(--space-3);font-size:16px;line-height:1.6;color:var(--ink-2)}
.fts7-text .fts7-sig{font-size:14px;color:var(--ink-2);margin:0}
.fts7-sig strong{color:var(--ink)}
.fts7-btn{flex-direction:column;gap:4px;min-height:68px;padding:12px 20px;text-align:center}
.fts7-btn strong{display:inline-flex;align-items:center;gap:10px;font-size:19px}
.fts7-btn span{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:500;opacity:.9}
.fts7-btn .cl-icon{color:inherit}
@media (max-width:520px){.fts7-row{grid-template-columns:1fr}.fts7-photo{aspect-ratio:auto;height:260px}}`
    },
    {
      id: 'featured-testimonial-segment-rotation',
      name: 'Segment Person Pages',
      note: 'Three Person Pages, one per segment, switched by tab (in production by UTM). Same layout, the customer matches the visitor.',
      tags: ['SaaS', 'personalised', 'hero'],
      bleed: true,
      html: `
<section class="fts8">
  <div class="fts8-tabs" role="tablist" aria-label="I run a">
    <button type="button" role="tab" class="fts8-tab" aria-selected="true" aria-controls="fts8-p0" id="fts8-t0">{{icon:tooth}}Dental practice</button>
    <button type="button" role="tab" class="fts8-tab" aria-selected="false" aria-controls="fts8-p1" id="fts8-t1" tabindex="-1">{{icon:paw-print}}Vet clinic</button>
    <button type="button" role="tab" class="fts8-tab" aria-selected="false" aria-controls="fts8-p2" id="fts8-t2" tabindex="-1">{{icon:person-simple-run}}Physio studio</button>
  </div>
  <div class="fts8-p" role="tabpanel" id="fts8-p0" aria-labelledby="fts8-t0">
    <div class="fts8-media"><div class="cl-photo fts8-photo">{{photo:f-woman-7|Dr Amira Haddad at Haddad Dental, Croydon}}</div><p class="fts8-badge">{{icon:trend-down:regular}}<span><b class="cl-tnum">14 to 3</b>no-shows a month</span></p></div>
    <div class="fts8-b"><span class="fts8-qi">{{icon:quotes:fill}}</span><blockquote>"No-shows dropped from 14 a month to 3 once reminders went out by SMS."</blockquote><p><strong>Dr Amira Haddad</strong> · Haddad Dental, Croydon</p></div>
  </div>
  <div class="fts8-p" role="tabpanel" id="fts8-p1" aria-labelledby="fts8-t1" hidden>
    <div class="fts8-media"><div class="cl-photo fts8-photo">{{photo:f-man-6|Liam Gallagher at Riverside Vets, Galway}}</div><p class="fts8-badge">{{icon:clock:regular}}<span><b class="cl-tnum">2 h</b>a day back at reception</span></p></div>
    <div class="fts8-b"><span class="fts8-qi">{{icon:quotes:fill}}</span><blockquote>"Reception stopped answering 'what time was it again?' calls. That's 2 hours a day back."</blockquote><p><strong>Liam Gallagher</strong> · Riverside Vets, Galway</p></div>
  </div>
  <div class="fts8-p" role="tabpanel" id="fts8-p2" aria-labelledby="fts8-t2" hidden>
    <div class="fts8-media"><div class="cl-photo fts8-photo">{{photo:f-woman-3|Sara Lindqvist at Move Physio, Malmö}}</div><p class="fts8-badge">{{icon:trend-up:regular}}<span><b class="cl-tnum">58% to 81%</b>plan completion</span></p></div>
    <div class="fts8-b"><span class="fts8-qi">{{icon:quotes:fill}}</span><blockquote>"Patients rebook from the reminder link. Our 6-session completion rate went from 58% to 81%."</blockquote><p><strong>Sara Lindqvist</strong> · Move Physio, Malmö</p></div>
  </div>
  <a class="cl-btn fts8-btn" href="#">Try Recall free for 14 days {{icon:arrow-right:regular}}</a>
</section>`,
      css: `
.fts8{padding:clamp(20px,5vw,56px);background:var(--surface);display:grid;gap:var(--space-5);justify-items:start}
.fts8-tabs{display:flex;flex-wrap:wrap;gap:var(--space-2)}
.fts8-tab{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);font:600 14px/1 var(--font-text);cursor:pointer;color:var(--ink-2)}
.fts8-tab .cl-icon{font-size:18px}
.fts8-tab[aria-selected="true"]{background:var(--accent-soft);border-color:var(--accent);color:var(--ink)}
.fts8-tab:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.fts8-p{display:grid;grid-template-columns:minmax(0,42fr) minmax(0,58fr);gap:clamp(20px,4vw,48px);align-items:center;width:100%}
.fts8-p[hidden]{display:none}
.fts8-media{position:relative}
.fts8-photo{aspect-ratio:1;border-radius:var(--radius-l)}
.fts8-photo > img{object-position:50% 25%}
.fts8-badge{position:absolute;left:14px;bottom:14px;display:flex;align-items:center;gap:10px;margin:0;padding:10px 14px;background:var(--accent);color:var(--accent-ink);border-radius:var(--radius-m);font-size:12px;line-height:1.2;box-shadow:var(--shadow-2)}
.fts8-badge .cl-icon{color:inherit;font-size:22px}
.fts8-badge b{display:block;font:var(--display-weight) 22px/1.05 var(--font-display)}
.fts8-qi .cl-icon{font-size:34px;color:var(--em)}
.fts8-b blockquote{margin:var(--space-2) 0 var(--space-3);font:var(--display-weight) clamp(24px,3.2vw,36px)/1.2 var(--font-display);color:var(--ink);letter-spacing:var(--display-tracking)}
.fts8-b p{margin:0;font-size:15px;color:var(--ink-2)}
.fts8-b strong{color:var(--ink)}
@media (max-width:640px){.fts8-p{grid-template-columns:1fr}.fts8-photo{aspect-ratio:auto;height:280px}}`,
      js: `
const root = document.querySelector('.fts8');
if (root) {
  const tabs = [...root.querySelectorAll('.fts8-tab')];
  const select = (t) => {
    tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      root.querySelector('#' + x.getAttribute('aria-controls')).hidden = !on;
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      select(n); n.focus();
    });
  });
}`
    },
    {
      id: 'featured-testimonial-dark-band',
      name: 'Inverted band before pricing',
      note: 'A dark full-width band that breaks the page rhythm right before the plans, quote centred over a round portrait.',
      tags: ['SaaS', 'pricing', 'section'],
      bleed: true,
      html: `
<section class="fts9">
  <div class="fts9-face">
    <span class="cl-avatar fts9-photo" style="--size:112px" aria-hidden="true">{{photo:f-woman-5}}</span>
    <span class="fts9-qi">{{icon:quotes:fill}}</span>
  </div>
  <blockquote class="fts9-q">"I expected to pay for the annual plan in month 12. It paid for itself in <span>week 3</span>, when the first churn alert saved a £9,000 account."</blockquote>
  <p class="fts9-by"><strong>Mei Tanaka</strong> · Head of Customer Success, Orbitly</p>
  <p class="fts9-chip">{{icon:bell-ringing}}One churn alert · <b class="cl-tnum">£9,000</b> account kept</p>
  <a class="fts9-btn" href="#pricing">See plans and prices {{icon:arrow-right:regular}}</a>
</section>`,
      css: `
.fts9{display:grid;justify-items:center;text-align:center;gap:var(--space-4);padding:clamp(40px,7vw,96px) clamp(20px,6vw,64px);background:var(--accent);color:var(--accent-ink)}
.fts9-face{position:relative}
.fts9-photo{box-shadow:0 0 0 4px var(--accent),0 0 0 5px color-mix(in oklch,var(--accent-ink) 50%,transparent)}
.fts9-qi{position:absolute;right:-10px;bottom:-4px;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--accent-ink)}
.fts9-qi .cl-icon{font-size:20px;color:var(--accent)}
.fts9-q{margin:0;max-width:28ch;font:var(--display-weight) clamp(24px,3.4vw,38px)/1.22 var(--font-display);letter-spacing:var(--display-tracking)}
.fts9-q span{text-decoration:underline;text-decoration-color:color-mix(in oklch,var(--accent-ink) 55%,transparent);text-decoration-thickness:3px;text-underline-offset:6px}
[data-theme="elegant"] .fts9-q span{font-style:italic}
.fts9-by{margin:0;font-size:15px;opacity:.85}
.fts9-chip{display:inline-flex;align-items:center;gap:8px;margin:0;padding:6px 14px;border-radius:var(--radius-pill);box-shadow:inset 0 0 0 1px color-mix(in oklch,var(--accent-ink) 35%,transparent);font-size:13px}
.fts9-chip .cl-icon{color:inherit;font-size:16px}
.fts9-btn{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 26px;border-radius:var(--radius-btn);background:var(--accent-ink);color:var(--accent);font-weight:700;text-decoration:none;transition:transform .3s var(--ease-out),opacity .2s}
.fts9-btn .cl-icon{color:inherit;transition:transform .3s var(--ease-out)}
.fts9-btn:hover{opacity:.92}
.fts9-btn:hover .cl-icon{transform:translateX(3px)}
.fts9-btn:focus-visible{outline:3px solid var(--accent-ink);outline-offset:3px}`
    },
    {
      id: 'featured-testimonial-before-after-quote',
      name: 'Quote with before/after strip',
      note: 'Big quote plus a two-cell strip of the measurable change, then the CTA. For trades and home services with clear outcomes.',
      tags: ['local services', 'home', 'section'],
      bleed: true,
      html: `
<section class="fts10">
  <div class="fts10-media">
    <div class="cl-frame"><div class="cl-photo fts10-photo">{{photo:s-living|The Marshes' living room in their insulated 1930s semi, Sheffield}}</div></div>
  </div>
  <div class="fts10-body">
    <span class="fts10-qi">{{icon:quotes:fill}}</span>
    <blockquote class="fts10-q">"Our 1930s semi was the coldest house on the street. This winter the heating bill came in at <span class="cl-mark">less than half</span>."</blockquote>
    <p class="fts10-by"><strong>Helen &amp; Rob Marsh</strong> · Loft and cavity insulation, Sheffield, 2025</p>
    <dl class="fts10-strip">
      <div><dt>{{icon:thermometer-cold}}Gas bill, Jan 2025</dt><dd class="cl-tnum">£312</dd></div>
      <div class="fts10-after cl-feature"><dt>{{icon:trend-down}}Gas bill, Jan 2026</dt><dd class="cl-tnum">£141</dd></div>
    </dl>
    <p class="fts10-note">{{icon:info}}Their bills, shared with permission. Savings depend on the house and the tariff.</p>
    <a class="cl-btn fts10-btn" href="#">Get a free home survey {{icon:arrow-right:regular}}</a>
  </div>
</section>`,
      css: `
.fts10{display:grid;grid-template-columns:minmax(0,45fr) minmax(0,55fr);gap:clamp(20px,5vw,56px);align-items:center;padding:clamp(20px,5vw,56px);background:var(--paper)}
.fts10-photo{aspect-ratio:4/5}
.fts10-body{display:grid;gap:var(--space-4);justify-items:start}
.fts10-qi .cl-icon{font-size:34px;color:var(--em)}
.fts10-q{margin:0;font:var(--display-weight) clamp(24px,3vw,34px)/1.2 var(--font-display);color:var(--ink);letter-spacing:var(--display-tracking)}
.fts10-by{margin:0;font-size:14px;color:var(--ink-2)}
.fts10-by strong{color:var(--ink)}
.fts10-strip{margin:var(--space-2) 0 0;display:flex;gap:var(--space-4);flex-wrap:wrap}
.fts10-strip div{padding:var(--space-3) var(--space-4);border-radius:var(--radius-s);background:var(--surface-2);min-width:150px}
.fts10-strip .fts10-after{background:var(--positive-soft)}
.fts10-strip dt{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ink-2)}
.fts10-strip dt .cl-icon{font-size:16px}
.fts10-after dt .cl-icon{color:var(--positive-ink)}
.fts10-strip dd{margin:0;font:var(--display-weight) 34px/1.1 var(--font-display);color:var(--ink)}
.fts10-after dd{color:var(--positive-ink)}
.fts10-note{display:flex;align-items:center;gap:6px;margin:0;font-size:12px;color:var(--ink-2)}
.fts10-note .cl-icon{font-size:15px;color:var(--ink-3)}
@media (max-width:680px){.fts10{grid-template-columns:1fr}.fts10-photo{aspect-ratio:auto;height:280px}}`
    }
  ]
});
