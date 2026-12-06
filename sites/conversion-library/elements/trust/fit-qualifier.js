(() => {

  CL.element({
    id: 'fit-qualifier',
    family: 'trust',
    name: 'Fit qualifier: for you / not for you',
    summary: 'Two short lists, "This is for you if…" and "This is not for you if…", placed before the price so the right buyer recognises themselves and the wrong one leaves early.',
    what: 'Saying who should not buy is a two-sided message: it admits a limit, so the claims around it become more believable, and it lets the target buyer self-identify. It also filters out the customers who would ask for refunds or burn support time. It only works if the "not for you" side is honest and specific, not false modesty.',
    use: [
      'Courses, coaching, programmes, agencies and B2B services where fit decides the outcome.',
      'High-ticket offers or applications, where a bad-fit buyer costs a refund or a churned client.',
      'Products with a real technical or situational boundary (only for Shopify stores, only for teams over 10 people).'
    ],
    avoid: [
      'Commodity e-commerce: nobody needs to qualify for a phone case.',
      'An empty or fake-modest "not for you" ("not for people who hate success"): it reads as manipulation (SP-020).',
      'When you have not checked your real objections: write it from customer research and refund reasons, not guesses.'
    ],
    placement: 'A two-column **50/50** section **before the price** (SP-020), stacked on mobile with the positive list first. **4–6 items per side**, check and cross icons **with text**, headings "This is for you if…" / "This is not for you if…". Follow it with the offer or the CTA within one scroll.',
    rules: [
      '**4–6 items per side**, each a concrete situation the reader can recognise: numbers, tools, stages ("You already sell at least €3k a month").',
      'The "not for you" side must exclude **real buyers you turn away**, written without contempt.',
      'Use icons **and** words: check/cross plus the heading; never colour alone.',
      'Same length and visual weight on both sides; positive side first in reading order and on mobile.',
      'Place it **before the price** and lead to the CTA or application right after.',
      'Where possible, give the excluded reader an alternative (a cheaper product, a free guide, a colleague).',
      'Draw items from refund reasons, sales calls and support tickets (RR-031, CP-074).'
    ],
    mistakes: [
      'Joke disqualifiers ("not for you if you like wasting money").',
      'Lists of 12 items per side that nobody reads.',
      'A "for you" side so broad it describes everyone.',
      'Placing it after the price, when the buyer has already decided.'
    ],
    principles: [
      { id: 'RR-031', name: '"Who it is for / not for"', grade: 'C', note: 'Theory from two-sided messages; no public A/B test verified.' },
      { id: 'AU-019', name: 'Two-sided messages (admitting limits)', grade: 'A', note: 'O\'Keefe 1999 meta-analysis: refutational two-sided messages are more credible and more persuasive outside advertising.' },
      { id: 'AF-015', name: 'Good friction: qualification and perceived value', grade: 'C' },
      { id: 'CP-074', name: 'Copy to handle objections', grade: 'C' },
      { id: 'FD-082', name: 'Decision deferral under conflict', grade: 'B', note: 'Say who each option is for so the choice is easier.' }
    ],
    evidence: 'O\'Keefe 1999 (meta-analysis, Communication Yearbook 22): outside consumer advertising, **two-sided refutational** messages are both more credible and more persuasive than one-sided ones; non-refutational two-sided messages are less persuasive. No public A/B test on "for / not for" sections was verified (SP-020: CONVENTION).',
    designRules: ['SP-020', 'CTA-012'],
    sources: [
      { label: 'O\'Keefe 1999, How to Handle Opposing Arguments in Persuasive Messages', url: 'https://doi.org/10.1080/23808985.1999.11678963' },
      { label: 'Stanford, Guidelines for Web Credibility', url: 'https://credibility.stanford.edu/guidelines/index.html' }
    ],
    checklist: [
      '**Two balanced lists of 4–6 specific items, before the price, positive side first.**',
      'The "not for you" side is honest and names a real excluded buyer.',
      'Icons always paired with text.'
    ],
    variants: [
      {
        id: 'fit-qualifier-two-columns',
        name: 'Two-column 50/50',
        note: 'The SP-020 default: two equal cards with check and cross lists, stacked on mobile.',
        tags: ['course', 'section'],
        html: `
<section class="fq1" aria-label="Is this course for you">
  <div class="fq1-c fq1-y cl-feature">
    <h3 class="fq1-h">{{icon:check-circle}} This is for you if…</h3>
    <ul>
      <li>{{icon:check}}You run a Shopify store doing €3k–€30k a month.</li>
      <li>{{icon:check}}You write your own product emails and want them to sell.</li>
      <li>{{icon:check}}You can spend 3 hours a week for 6 weeks.</li>
      <li>{{icon:check}}You use Klaviyo or are willing to switch.</li>
    </ul>
  </div>
  <div class="fq1-c fq1-n">
    <h3 class="fq1-h">{{icon:x-circle}} This is not for you if…</h3>
    <ul>
      <li>{{icon:x}}You haven't made your first sale yet.</li>
      <li>{{icon:x}}You want someone to write the emails for you.</li>
      <li>{{icon:x}}You sell B2B with a sales team.</li>
      <li>{{icon:x}}You need results before Black Friday this year.</li>
    </ul>
  </div>
</section>`,
        css: `
.fq1{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:860px}
.fq1-c{padding:22px;border-radius:var(--radius-m);border:1px solid var(--line);background:var(--surface)}
.fq1-y{box-shadow:inset 0 2px 0 var(--positive)}
.fq1-n{box-shadow:inset 0 2px 0 var(--ink-3);background:var(--surface-2)}
.fq1-h{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:var(--display-weight) 20px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.fq1-h .cl-icon{font-size:24px}
.fq1-y .cl-icon{color:var(--positive)}
.fq1-n .cl-icon{color:var(--ink-3)}
.fq1-c ul{display:grid;gap:10px;margin:0;padding:0;list-style:none;font-size:15px;color:var(--ink)}
.fq1-c li{display:flex;gap:10px;align-items:flex-start}
.fq1-c li .cl-icon{font-size:17px;margin-top:2px}
.fq1-n li{color:var(--ink-2)}
@media (max-width:640px){.fq1{grid-template-columns:1fr}}`
      },
      {
        id: 'fit-qualifier-paired-rows',
        name: 'Paired rows',
        note: 'Each row puts a "yes" and its mirror "no" side by side, so the boundary is explicit on every criterion.',
        tags: ['B2B', 'agency', 'table'],
        html: `
<div class="fq2" role="table" aria-label="Good fit and bad fit">
  <div class="fq2-r fq2-head" role="row"><span role="columnheader">{{icon:check-circle}} Good fit</span><span role="columnheader">{{icon:x-circle}} Not a fit</span></div>
  <div class="fq2-r" role="row"><span role="cell">10–200 employees</span><span role="cell">Solo founders or 1,000+</span></div>
  <div class="fq2-r" role="row"><span role="cell">You have a HubSpot or Pipedrive CRM</span><span role="cell">Leads live in spreadsheets</span></div>
  <div class="fq2-r" role="row"><span role="cell">Average deal over €5,000</span><span role="cell">Self-serve plans under €50</span></div>
  <div class="fq2-r" role="row"><span role="cell">A sales lead who joins a weekly call</span><span role="cell">"Just send us leads"</span></div>
</div>`,
        css: `
.fq2{max-width:720px;border:1px solid var(--line);border-radius:var(--radius-m);overflow:hidden;background:var(--surface)}
.fq2-r{display:grid;grid-template-columns:1fr 1fr}
.fq2-r span{padding:12px 16px;font-size:15px;border-top:1px solid var(--line);color:var(--ink)}
.fq2-r span+span{border-left:1px solid var(--line);color:var(--ink-2)}
.fq2-head span{display:flex;align-items:center;gap:8px;border-top:0;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.06em;background:var(--surface-2);color:var(--ink)}
.fq2-head .cl-icon{font-size:18px;color:var(--ink-3)}
.fq2-head span:first-child .cl-icon{color:var(--positive)}
.fq2-head span+span{color:var(--ink)}`
      },
      {
        id: 'fit-qualifier-checklist-self',
        name: 'Interactive self-check',
        note: 'Visitors tick what applies; at 3 of 4 the CTA copy confirms the fit. A gentle qualification step before an application form (AF-015).',
        tags: ['coaching', 'application', 'interactive'],
        html: `
<fieldset class="fq3">
  <legend class="fq3-lg">{{icon:list-checks}} Tick what's true for you</legend>
  <label><input type="checkbox"> I'm a freelance designer billing at least €2,500 a month</label>
  <label><input type="checkbox"> I want to raise my rates, not my hours</label>
  <label><input type="checkbox"> I can show 3 finished client projects</label>
  <label><input type="checkbox"> I can join a live call on Tuesdays, 6pm CET</label>
  <p class="fq3-out" role="status" aria-live="polite">Tick at least 3 to see if the cohort is a fit.</p>
  <a class="cl-btn fq3-btn" href="#">Apply for the March cohort {{icon:arrow-right:regular}}</a>
</fieldset>`,
        css: `
.fq3{max-width:520px;margin:0;padding:22px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);display:grid;gap:6px}
.fq3-lg{display:flex;align-items:center;gap:8px;padding:0 6px;font:var(--display-weight) 19px/1.2 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.fq3 label{display:flex;gap:12px;align-items:center;min-height:44px;font-size:15px;color:var(--ink);cursor:pointer}
.fq3 input{width:20px;height:20px;flex:none;accent-color:var(--positive)}
.fq3 input:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.fq3-out{margin:8px 0 4px;font-size:14px;color:var(--ink-2)}
.fq3-out.fq3-ok{color:var(--positive-ink);font-weight:600}
.fq3-btn{display:flex;text-decoration:none}`,
        js: `
const root = document.querySelector('.fq3');
const boxes = [...root.querySelectorAll('input')];
const out = root.querySelector('.fq3-out');
root.addEventListener('change', () => {
  const n = boxes.filter(b => b.checked).length;
  out.classList.toggle('fq3-ok', n >= 3);
  out.textContent = n >= 3 ? n + ' of 4: you are the person this cohort was built for.' : n + ' of 4 ticked. Tick at least 3 to see if the cohort is a fit.';
});`
      },
      {
        id: 'fit-qualifier-with-alternative',
        name: 'Not for you? Here\'s what is',
        note: 'Every "not for you" item points to an alternative: a cheaper product, a free guide, a partner. Turns disqualification into help.',
        tags: ['SaaS', 'course', 'ladder'],
        html: `
<section class="fq4" aria-labelledby="fq4-h">
  <h3 class="fq4-h" id="fq4-h">Who Ledgerly Pro is not for, and what to use instead</h3>
  <ul class="fq4-l">
    <li><span>{{icon:x-circle}} You invoice fewer than 5 clients a month</span><a href="#">Ledgerly Free does that {{icon:arrow-right:regular}}</a></li>
    <li><span>{{icon:x-circle}} You need payroll for employees</span><a href="#">We recommend a payroll partner {{icon:arrow-right:regular}}</a></li>
    <li><span>{{icon:x-circle}} You file taxes outside the EU</span><a href="#">Read our honest comparison {{icon:arrow-right:regular}}</a></li>
  </ul>
  <p class="fq4-y">{{icon:check-circle}} Everyone else with 5–200 invoices a month: <a href="#">start the 14-day trial</a>.</p>
</section>`,
        css: `
.fq4{max-width:640px}
.fq4-h{margin:0 0 14px;font:var(--display-weight) 22px/1.25 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.fq4-l{margin:0;padding:0;list-style:none;border-top:1px solid var(--line)}
.fq4-l li{color:var(--ink);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 16px;padding:12px 0;border-bottom:1px solid var(--line);font-size:15px}
.fq4-l span{display:inline-flex;align-items:center;gap:8px}
.fq4-l span .cl-icon{font-size:18px;color:var(--ink-3)}
.fq4-l a .cl-icon{font-size:15px;color:inherit;transition:transform .3s var(--ease-out)}
.fq4-l a:hover .cl-icon{transform:translateX(3px)}
.fq4-l a,.fq4-y a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--ink);font-weight:600;text-underline-offset:3px}
.fq4-l a:focus-visible,.fq4-y a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.fq4-y{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:12px 0 0;font-size:15px;color:var(--ink)}
.fq4-y>.cl-icon{font-size:18px;color:var(--positive)}`
      },
      {
        id: 'fit-qualifier-persona-cards',
        name: 'Persona cards',
        note: 'Three named situations as cards ("The solo clinic", "The two-site practice", "The hospital ward") with a fit verdict on each.',
        tags: ['SaaS', 'B2B', 'cards'],
        html: `
<ul class="fq5">
  <li class="fq5-c fq5-yes cl-spot"><span class="cl-icon-tile">{{icon:user}}</span><p class="fq5-v">{{icon:check-circle}} Built for this</p><h3>Solo or two-room clinic</h3><p>One calendar, online booking, reminders by SMS. Set up in an afternoon.</p></li>
  <li class="fq5-c fq5-yes cl-spot"><span class="cl-icon-tile">{{icon:users-three}}</span><p class="fq5-v">{{icon:check-circle}} Built for this</p><h3>Practice with 2–6 sites</h3><p>Shared patient records, per-site rotas, one invoice.</p></li>
  <li class="fq5-c fq5-no"><span class="cl-icon-tile">{{icon:buildings}}</span><p class="fq5-v">{{icon:x-circle}} Not a fit</p><h3>Hospital ward</h3><p>You need HL7 integration and on-premise hosting. We don't offer either.</p></li>
</ul>`,
        css: `
.fq5{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;max-width:860px;margin:0;padding:0;list-style:none}
.fq5-c .cl-icon-tile{display:grid;font-size:14px;margin-bottom:14px}
.fq5-c{padding:20px;border-radius:var(--radius-m);border:1px solid var(--line);background:var(--surface)}
.fq5-no{background:var(--surface-2)}
.fq5-v .cl-icon{font-size:15px;color:inherit}
.fq5-v{display:inline-flex;align-items:center;gap:5px;margin:0 0 10px;padding:4px 10px;border-radius:var(--radius-pill);font:600 12px/1 var(--font-text)}
.fq5-yes .fq5-v{background:var(--positive-soft);color:var(--positive-ink)}
.fq5-no .fq5-v{background:var(--surface);color:var(--ink-2);border:1px solid var(--line)}
.fq5-c h3{margin:0 0 6px;font:var(--display-weight) 18px/1.25 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.fq5-c p:last-child{margin:0;font-size:14px;color:var(--ink-2)}`
      },
      {
        id: 'fit-qualifier-editorial',
        name: 'Editorial prose',
        note: 'Long-form sales letter: the qualifier as two short paragraphs in the author\'s voice, no icons, a rule between them.',
        tags: ['direct-response', 'editorial', 'long-form'],
        html: `
<section class="fq6" aria-label="Who this book is for">
  <p class="fq6-k">Read this before you buy</p>
  <p class="fq6-p"><strong>This book is for you</strong> if you own a restaurant with 20 to 80 covers, you already know your food cost, and you suspect the problem is the menu, not the kitchen. You will need a spreadsheet and two quiet evenings.</p>
  <span class="cl-rule fq6-hr"><i></i></span>
  <p class="fq6-p"><strong>It is not for you</strong> if you are still planning to open, or if you run a chain with a central purchasing team. The methods assume you can change prices on Monday and see the effect by Friday.</p>
</section>`,
        css: `
.fq6{max-width:620px}
.fq6-k{margin:0 0 14px;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.12em;color:var(--ink-2)}
.fq6-p{margin:0;font:400 19px/1.6 var(--font-display);color:var(--ink)}
.fq6-hr{margin:22px 0}`
      },
      {
        id: 'fit-qualifier-before-price',
        name: 'Qualifier glued to the price',
        note: 'Compact two-list block sitting right above the price and CTA (CTA-012), for a one-page offer.',
        tags: ['landing', 'pricing', 'CTA'],
        html: `
<div class="fq7">
  <div class="fq7-lists">
    <div><p class="fq7-l">{{icon:check-circle}} For you if</p><ul><li>{{icon:check}}You lift 3× a week</li><li>{{icon:check}}You're 40+ and want to keep it up</li><li>{{icon:check}}You'll log every session</li></ul></div>
    <div><p class="fq7-l">{{icon:x-circle}} Not if</p><ul><li>{{icon:x}}You're rehabbing an injury</li><li>{{icon:x}}You want a 30-day shred</li><li>{{icon:x}}You train for a sport season</li></ul></div>
  </div>
  <div class="fq7-buy">
    <p class="fq7-p"><span class="cl-tnum">€19</span>/ month</p>
    <a class="cl-btn fq7-btn" href="#">Start Strong After 40 {{icon:arrow-right:regular}}</a>
    <p class="fq7-m">{{icon:arrow-counter-clockwise}} Cancel from the app in two taps.</p>
  </div>
</div>`,
        css: `
.fq7{display:grid;grid-template-columns:1.6fr 1fr;gap:0;max-width:720px;border:1px solid var(--line);border-radius:var(--radius-l);overflow:hidden;background:var(--surface)}
.fq7-lists{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:20px}
.fq7-l{display:flex;align-items:center;gap:6px;margin:0 0 10px;font-weight:600;font-size:14px;color:var(--ink)}
.fq7-l .cl-icon{font-size:18px}
.fq7-lists div:first-child .cl-icon{color:var(--positive)}
.fq7-lists div:last-child .cl-icon{color:var(--ink-3)}
.fq7-lists ul{display:grid;gap:8px;margin:0;padding:0;list-style:none;font-size:14px;color:var(--ink-2)}
.fq7-lists li{display:flex;gap:6px;align-items:flex-start}
.fq7-lists li .cl-icon{font-size:15px;margin-top:2px}
.fq7-buy{display:grid;align-content:center;gap:10px;padding:20px;background:var(--surface-2);border-left:1px solid var(--line)}
.fq7-p{margin:0;font-size:14px;color:var(--ink-2)}
.fq7-p span{font:var(--display-weight) 36px/1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink);margin-right:4px}
.fq7-btn{display:flex;padding:0 14px;text-decoration:none;text-align:center}
.fq7-m{display:flex;align-items:center;gap:6px;margin:0;font-size:12px;color:var(--ink-2)}
.fq7-m .cl-icon{font-size:14px}
@media (max-width:640px){.fq7{grid-template-columns:1fr}.fq7-buy{border-left:0;border-top:1px solid var(--line)}}
@media (max-width:400px){.fq7-lists{grid-template-columns:1fr}}`
      },
      {
        id: 'fit-qualifier-band-dark',
        name: 'Full-width inverted band',
        note: 'A bold section break on a long landing: inverted band, oversized headings, short lines. Good for agency and creator pages.',
        tags: ['agency', 'section', 'landing'],
        bleed: true,
        html: `
<section class="fq8 cl-glow" aria-label="Who we work with">
  <div class="fq8-in">
    <div><h3 class="fq8-h">We're right for you if</h3><ul><li>{{icon:check}}You're a B2B brand with a product people already pay for</li><li>{{icon:check}}You want 4 videos a month, not one viral hit</li><li>{{icon:check}}Someone on your side can approve scripts in 48 hours</li></ul></div>
    <div><h3 class="fq8-h fq8-hn">We're wrong for you if</h3><ul><li>{{icon:x}}You need a TV commercial</li><li>{{icon:x}}Your budget is under €4,000 a month</li><li>{{icon:x}}You want us to guess your positioning</li></ul></div>
  </div>
</section>`,
        css: `
.fq8{background-color:var(--surface-2);color:var(--ink);border-block:1px solid var(--line);padding:clamp(32px,6vw,72px) clamp(16px,5vw,56px)}
.fq8-in{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,5vw,64px);max-width:1040px;margin:0 auto}
.fq8-h{margin:0 0 18px;font:var(--display-weight) clamp(26px,3.8vw,44px)/1.05 var(--font-display);letter-spacing:var(--display-tracking)}
.fq8-hn{color:var(--ink-2)}
.fq8 ul{display:grid;gap:12px;margin:0;padding:0;list-style:none;font-size:16px}
.fq8 li{display:flex;gap:10px;align-items:flex-start;padding-top:12px;border-top:1px solid var(--hairline)}
.fq8 li .cl-icon{font-size:20px;color:var(--em);margin-top:1px}
.fq8-in>div:last-child li{color:var(--ink-2)}
.fq8-in>div:last-child li .cl-icon{color:var(--ink-3)}
@media (max-width:640px){.fq8-in{grid-template-columns:1fr}}`
      },
      {
        id: 'fit-qualifier-mobile-tabs',
        name: 'Mobile toggle',
        note: 'Narrow screens: a two-option segmented control switches between the lists instead of a long stack. Positive tab selected by default.',
        tags: ['mobile', 'compact', 'interactive'],
        html: `
<div class="fq9">
  <div class="fq9-tabs" role="tablist" aria-label="Fit">
    <button role="tab" id="fq9-t1" aria-controls="fq9-p1" aria-selected="true">{{icon:check-circle}} For you</button>
    <button role="tab" id="fq9-t2" aria-controls="fq9-p2" aria-selected="false" tabindex="-1">{{icon:x-circle}} Not for you</button>
  </div>
  <ul class="fq9-p" id="fq9-p1" role="tabpanel" aria-labelledby="fq9-t1">
    <li>{{icon:check}}You rent out 1–5 apartments on Airbnb or Booking</li>
    <li>{{icon:check}}You manage check-ins yourself or with one helper</li>
    <li>{{icon:check}}You want reviews above 4.8 without answering at midnight</li>
  </ul>
  <ul class="fq9-p" id="fq9-p2" role="tabpanel" aria-labelledby="fq9-t2" hidden>
    <li>{{icon:x}}You run a hotel with a front desk and a PMS</li>
    <li>{{icon:x}}You manage 50+ units for owners</li>
    <li>{{icon:x}}You only rent long-term</li>
  </ul>
</div>`,
        css: `
.fq9{max-width:400px}
.fq9-tabs{display:grid;grid-template-columns:1fr 1fr;padding:4px;border-radius:var(--radius-pill);background:var(--surface-2)}
.fq9-tabs .cl-icon{font-size:18px;color:inherit}
.fq9-tabs button[aria-selected="true"]:first-child .cl-icon{color:var(--positive)}
.fq9-tabs button{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;border:0;border-radius:var(--radius-pill);background:none;color:var(--ink-2);font-weight:600;cursor:pointer}
.fq9-tabs button[aria-selected="true"]{background:var(--surface);color:var(--ink);box-shadow:var(--shadow-1)}
.fq9-tabs button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.fq9-p{display:grid;gap:10px;margin:14px 0 0;padding:0;list-style:none;font-size:15px;color:var(--ink)}
.fq9-p li{display:flex;gap:10px;align-items:flex-start}
.fq9-p li .cl-icon{font-size:17px;margin-top:2px}
#fq9-p1 .cl-icon{color:var(--positive)}
#fq9-p2 .cl-icon{color:var(--ink-3)}
.fq9-p[hidden]{display:none}`,
        js: `
const root = document.querySelector('.fq9');
const tabs = [...root.querySelectorAll('[role=tab]')];
const select = (t) => {
  tabs.forEach(x => {
    const on = x === t;
    x.setAttribute('aria-selected', on);
    x.tabIndex = on ? 0 : -1;
    root.querySelector('#' + x.getAttribute('aria-controls')).hidden = !on;
  });
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => select(t));
  t.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = tabs[(i + 1) % 2]; select(n); n.focus(); }
  });
});`
      },
      {
        id: 'fit-qualifier-confirmshame',
        name: 'Joke disqualifiers',
        note: 'What not to ship: fake-modest "not for you" items that insult the reader into buying.',
        tags: ['anti-pattern'],
        dp: 'Confirmshaming / toying with emotion (DP-026, DP-054): the "not for you" list exists to shame, not to filter; SP-020 lists the fake-modest version as a common error. It erodes trust and can be unfair commercial practice under EU UCPD when it pressures the choice. Fix: list real situations you turn away.',
        html: `
<div class="fq10">
  <h3 class="fq10-h">This is NOT for you if…</h3>
  <ul>
    <li>You're happy staying broke</li>
    <li>You love making excuses</li>
    <li>You'd rather watch Netflix than build an empire</li>
  </ul>
</div>`,
        css: `
.fq10{max-width:440px;padding:20px;border:1px solid var(--danger);color:var(--ink);border-radius:var(--radius-m);background:var(--danger-soft)}
.fq10-h{margin:0 0 10px;font:var(--display-weight) 20px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.fq10 ul{margin:0;padding-left:18px;display:grid;gap:6px;font-size:15px}`
      }
    ]
  });
})();
