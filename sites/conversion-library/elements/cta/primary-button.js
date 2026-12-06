CL.element({
  id: 'primary-button',
  family: 'cta',
  name: 'Primary button',
  summary: 'The one filled, high-contrast button per view that asks for the action, labelled with what the visitor gets.',
  what: 'The primary button is the target the whole page points at. It has to be found without effort (filled shape, the only saturated colour, enough size to hit), understood without thinking (verb + specific object, ideally in the visitor\'s own voice) and it has to answer every press with feedback. Most button "tests" that went viral were really visibility tests: the winner was the button people could see.',
  use: [
    'Every page or view that asks for one action: sign-up, booking, purchase, download, quote.',
    'Hero, after each persuasive block and at the end of the page, always the **same label and style**.',
    'Inside cards, buy boxes and forms where the action happens.'
  ],
  avoid: [
    'Two filled buttons of different colours side by side: make one secondary (ghost, light tint or link).',
    'A giant button on a page with ten other actions: size serves hierarchy, it does not replace it (WriteWork: same copy, bigger button, **−10.56%** sales).',
    'Generic labels ("Submit", "Continue", "Learn more") at the bottom of the funnel, where you need to ask for the purchase.'
  ],
  placement: 'In the first viewport, aligned to the left edge of the text on desktop, **16–32 px** below the last argument that justifies it. Mobile: **full width** below 480 px, **48–56 px** tall, **≥ 8 px** from any other target.',
  rules: [
    'Height **48–56 px** on mobile (never below **44 px**), **44–52 px** on desktop (56–64 px on single-goal landings); horizontal padding about **1.5–2×** the height; label **16–20 px**, weight 600–700.',
    'Always **filled**. The action colour is reserved for interactive primaries: button vs background **≥ 3:1**, label vs button **≥ 4.5:1**. The hue itself does not matter.',
    'Label of **2–5 words**: a verb of receiving + a specific object ("Get my quote", "Find my gym"). Avoid cost verbs ("Order", "Submit", "Request a quote") and generic ones ("Continue").',
    'Test the first person as the first hypothesis: "Start **my** free trial" beat "your" by **+90%** CTR to the payment page (Aagaard × Unbounce).',
    '**One primary per view.** At most one secondary at the same height, weaker (ghost or light tint), 12–16 px away; exits as 14 px text links below. On mobile stack them, primary on top.',
    'Design 6 states: hover (~**8%** overlay, 150–200 ms), pressed (**12%** overlay, scale 0.98, visible within **100–150 ms**), focus ring 2–3 px with 2 px offset, loading (spinner + new label, width locked, no double submit), success (check + label), disabled (`aria-disabled`, container 0.12 / label 0.38).',
    'A chevron or arrow inside the label (16–20 px) that moves `translateX(2–4px)` on hover is the cheapest directional cue. One cue per view.',
    'Real `<button>` for actions and `<a>` for navigation, accessible name equal to the visible label, decorative icons `aria-hidden`.',
    'No looping pulse or shimmer. At most one short nudge (≤ 1 s, total < 5 s) triggered by an event, off under `prefers-reduced-motion`.'
  ],
  mistakes: [
    'Ghost button as the primary "because it looks more elegant", especially on a hero photo.',
    'The action colour reused for badges, headings and icons, so the button no longer stands out.',
    'Changing the label colour for "pop" and losing contrast (Aagaard: black to yellow label on a green button, **−18.01%**).',
    'Mobile buttons at 38–42 px (Notion 280×38, Ridge 180×42).',
    'Submit button disabled until the form is valid: it hides why the user cannot proceed. Keep it active and show inline errors.'
  ],
  principles: [
    { id: 'AT-001', name: 'Isolation effect (von Restorff)', grade: 'B', note: 'Make one element per screen distinct on one strong dimension: the primary CTA.' },
    { id: 'AT-018', name: "Fitts's law (principle)", grade: 'B', note: 'Big enough and close to where attention and thumb already are.' },
    { id: 'CP-070', name: 'CTA that communicates value, not a task', grade: 'C', note: 'MatchOffice "Order" → "Get information and Prices" +14.79%.' },
    { id: 'CP-071', name: 'First-person CTA ("Start my trial")', grade: 'C', note: 'Single test, CTR to payment page, not final conversion.' },
    { id: 'AT-013', name: 'Motion and sudden onset', grade: 'B', note: 'Only the onset of motion captures attention; looping motion does not.' }
  ],
  evidence: 'NN/g 2017 (71 users): weak signifiers cost **+22%** time and **+25%** fixations to find the target. Fresh Egg via CXL: all homepage CTAs as ghost buttons = **−20%** clicks. Aagaard × Unbounce: "Start my free 30 day trial" vs "your" = **+90%** CTR to the payment page.',
  designRules: ['CTA-001', 'CTA-002', 'CTA-004', 'CTA-005', 'CTA-006', 'CTA-007', 'CTA-008', 'CTA-009', 'CTA-016', 'CTA-017', 'CTA-018', 'CTA-019', 'CTA-020', 'CTA-023', 'VH-009', 'VH-013', 'MO-002'],
  sources: [
    { label: 'NN/g, Flat UI elements attract less attention and cause uncertainty', url: 'https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/' },
    { label: 'ContentVerve (Aagaard), 10 Call-to-Action Case Studies (archive)', url: 'http://web.archive.org/web/20150109193437/http://contentverve.com/10-call-to-action-case-studies-examples-from-button-tests/' },
    { label: 'NN/g, Button states: communicate interaction', url: 'https://www.nngroup.com/articles/button-states-communicate-interaction/' }
  ],
  checklist: [
    '**One filled primary per view, ≥ 48 px tall on mobile and full width below 480 px, label ≥ 4.5:1 and button ≥ 3:1 on its background.**',
    'Label = verb of receiving + specific object, same label every time the CTA repeats.',
    'Hover, pressed, focus, loading, success and disabled states designed; real button or link element.'
  ],
  variants: [
    {
      id: 'primary-button-anatomy',
      name: 'Anatomy: verb, object, arrow',
      note: 'The default SaaS hero button: filled, first person, specific object, a chevron that nudges on hover. The label finishes the headline.',
      tags: ['SaaS', 'hero', 'landing'],
      html: `
<div class="pbt1">
  <p class="pbt1-h">Close your books in <span class="cl-mark">2 days instead of 9</span>.</p>
  <a class="cl-btn pbt1-btn" href="#trial">
    <span>Start my free 30-day trial</span>
    {{icon:arrow-right:regular}}
  </a>
  <ul class="pbt1-spec" aria-label="Measures">
    <li><b>56 px</b> tall</li><li><b>18 px</b> label, 700</li><li>padding <b>1.6×</b> height</li><li>only saturated colour in view</li>
  </ul>
</div>`,
      css: `
.pbt1{display:grid;gap:18px;justify-items:start;max-width:560px}
.pbt1-h{margin:0;font:var(--display-weight) clamp(24px,3.4vw,34px)/1.12 var(--font-display);letter-spacing:-.02em;color:var(--ink)}
.pbt1-btn{min-height:56px;padding:0 30px;font-size:18px}
.pbt1-btn:active{transform:scale(.98)}
.pbt1-spec{display:flex;flex-wrap:wrap;gap:6px 14px;margin:0;padding:0;list-style:none;font:500 12px/1.4 var(--font-mono);color:var(--ink-2)}
.pbt1-spec b{color:var(--ink)}
@media (max-width:480px){.pbt1-btn{width:100%;justify-content:center;padding:0 20px}}`
    },
    {
      id: 'primary-button-states',
      name: 'All six states side by side',
      note: 'The spec sheet a developer needs: default, hover, pressed, focus, loading, success, disabled. The last tile is live: hover, tab and press it.',
      tags: ['design system', 'spec'],
      html: `
<div class="pbt2">
  <figure class="pbt2-cell"><span class="pbt2-btn">Get my quote</span><figcaption>Default</figcaption></figure>
  <figure class="pbt2-cell"><span class="pbt2-btn is-hover">Get my quote</span><figcaption>Hover · 8% overlay</figcaption></figure>
  <figure class="pbt2-cell"><span class="pbt2-btn is-pressed">Get my quote</span><figcaption>Pressed · 12%, 0.98</figcaption></figure>
  <figure class="pbt2-cell"><span class="pbt2-btn is-focus">Get my quote</span><figcaption>Focus · 3 px ring</figcaption></figure>
  <figure class="pbt2-cell"><span class="pbt2-btn is-loading"><span class="pbt2-spin" aria-hidden="true"></span>Sending…</span><figcaption>Loading · width locked</figcaption></figure>
  <figure class="pbt2-cell"><span class="pbt2-btn is-success">{{icon:check:bold}}Quote sent</span><figcaption>Success</figcaption></figure>
  <figure class="pbt2-cell"><span class="pbt2-btn is-disabled">Get my quote</span><figcaption>Disabled · 0.12 / 0.38</figcaption></figure>
  <figure class="pbt2-cell pbt2-live"><button class="pbt2-btn pbt2-real" type="button">Get my quote</button><figcaption>Live: try it</figcaption></figure>
</div>`,
      css: `
.pbt2{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;max-width:860px}
.pbt2-cell{display:grid;gap:10px;justify-items:center;margin:0;padding:18px 10px 12px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.pbt2-cell figcaption{font:500 11px/1.3 var(--font-mono);color:var(--ink-2);text-transform:uppercase;letter-spacing:.05em;text-align:center}
.pbt2-live{border-style:dashed;border-color:var(--ink-3)}
.pbt2-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:150px;min-height:48px;padding:0 16px;border:0;border-radius:var(--radius-btn);background:var(--accent);color:var(--accent-ink);font:600 15px/1 var(--font-text);box-shadow:var(--shadow-accent);cursor:default;transition:background-image .18s,transform .12s var(--ease-out)}
.pbt2-btn .cl-icon{color:inherit}
.pbt2-btn.is-hover,.pbt2-real:hover{background-image:linear-gradient(oklch(0% 0 0 / .08),oklch(0% 0 0 / .08))}
.pbt2-btn.is-pressed,.pbt2-real:active{background-image:linear-gradient(oklch(0% 0 0 / .12),oklch(0% 0 0 / .12));transform:scale(.98)}
.pbt2-btn.is-focus,.pbt2-real:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.pbt2-btn.is-success{background:var(--positive);color:var(--paper)}
.pbt2-btn.is-disabled{background:color-mix(in oklch,var(--ink) 12%,transparent);color:color-mix(in oklch,var(--ink) 38%,transparent);box-shadow:none}
.pbt2-real{cursor:pointer}
.pbt2-spin{width:16px;height:16px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:pbt2-rot .7s linear infinite}
@keyframes pbt2-rot{to{transform:rotate(360deg)}}`
    },
    {
      id: 'primary-button-loading-success',
      name: 'Loading to success (live)',
      note: 'Press it: width locks, spinner and new label within 100 ms, double submit blocked, then a check and a confirmation read out to screen readers.',
      tags: ['restaurant', 'booking', 'interaction'],
      html: `
<div class="pbt3">
  <div class="pbt3-slot"><span class="cl-icon-tile">{{icon:calendar-check}}</span><span class="pbt3-day">Fri 21 Nov</span><span class="pbt3-time">8:00 pm · 2 guests · Osteria Lume</span></div>
  <button class="cl-btn pbt3-btn" type="button" data-state="idle">
    <span class="pbt3-ico" aria-hidden="true"></span>
    <span class="pbt3-ok">{{icon:check:bold}}</span>
    <span class="pbt3-label">Reserve my table</span>
  </button>
  <p class="pbt3-status" role="status" aria-live="polite"></p>
</div>`,
      css: `
.pbt3{display:grid;gap:14px;justify-items:start;max-width:420px;padding:20px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.pbt3-slot{display:grid;grid-template-columns:auto 1fr;column-gap:14px;row-gap:2px;align-items:center}
.pbt3-slot .cl-icon-tile{grid-row:span 2}
.pbt3-day{font:var(--display-weight) 20px/1.2 var(--font-display);color:var(--ink)}
.pbt3-time{font-size:14px;color:var(--ink-2)}
.pbt3-btn{padding:0 28px}
.pbt3-btn:active{transform:scale(.98)}
.pbt3-ico,.pbt3-ok{display:none;width:18px;height:18px}
.pbt3-ok .cl-icon{color:inherit;width:18px;height:18px}
.pbt3-btn[data-state="loading"]{cursor:progress}
.pbt3-btn[data-state="loading"] .pbt3-ico{display:block;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:pbt3-rot .7s linear infinite}
.pbt3-btn[data-state="success"]{background:var(--positive);color:#fff}
.pbt3-btn[data-state="success"]:hover{background:var(--positive)}
.pbt3-btn[data-state="success"] .pbt3-ok{display:block}
.pbt3-status{margin:0;min-height:20px;font-size:14px;color:var(--ink-2)}
@keyframes pbt3-rot{to{transform:rotate(360deg)}}
@media (max-width:480px){.pbt3-btn{width:100%}}`,
      js: `
var root = document.querySelector('.pbt3');
if (!root) return;
var btn = root.querySelector('.pbt3-btn');
var label = root.querySelector('.pbt3-label');
var status = root.querySelector('.pbt3-status');
function reset() {
  btn.dataset.state = 'idle';
  btn.removeAttribute('aria-disabled');
  btn.style.width = '';
  label.textContent = 'Reserve my table';
  status.textContent = '';
}
btn.addEventListener('click', function () {
  if (btn.dataset.state !== 'idle') return;
  btn.style.width = btn.offsetWidth + 'px';
  btn.dataset.state = 'loading';
  btn.setAttribute('aria-disabled', 'true');
  label.textContent = 'Reserving…';
  status.textContent = 'Reserving your table…';
  setTimeout(function () {
    btn.dataset.state = 'success';
    label.textContent = 'Reserved';
    status.textContent = 'Table for 2 reserved, Friday 21 November at 8:00 pm. Confirmation sent by email.';
    setTimeout(reset, 3500);
  }, 1400);
});`
    },
    {
      id: 'primary-button-hierarchy',
      name: 'Primary, secondary, tertiary',
      note: 'The HubSpot / Notion pattern: one filled primary, a lighter secondary toward the same goal, an exit as a text link. Stacks on mobile, primary on top.',
      tags: ['SaaS', 'B2B', 'hero'],
      html: `
<div class="pbt4">
  <div class="pbt4-row">
    <a class="cl-btn pbt4-p" href="#signup">Get started free {{icon:arrow-right:regular}}</a>
    <a class="cl-btn is-ghost pbt4-s" href="#demo">{{icon:play-circle}} See a 4-min demo</a>
  </div>
  <a class="pbt4-t" href="#tour">Not ready yet? Read how Ledgerly works</a>
  <dl class="pbt4-key">
    <div><dt>Primary</dt><dd>filled, action colour</dd></div>
    <div><dt>Secondary</dt><dd>same height, 1 px border</dd></div>
    <div><dt>Tertiary</dt><dd>14 px text link</dd></div>
  </dl>
</div>`,
      css: `
.pbt4{display:grid;gap:14px;justify-items:start;max-width:600px}
.pbt4-row{display:flex;flex-wrap:wrap;gap:12px}
.pbt4-s .cl-icon{color:inherit}
.pbt4-t:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.pbt4-t{display:inline-flex;align-items:center;min-height:44px;font-size:14px;color:var(--ink-2);text-decoration:underline;text-underline-offset:3px}
.pbt4-t:hover{color:var(--ink)}
.pbt4-key{display:flex;flex-wrap:wrap;gap:8px 22px;margin:6px 0 0;padding-top:12px;border-top:1px solid var(--line)}
.pbt4-key div{display:grid;gap:2px}
.pbt4-key dt{font:600 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-3)}
.pbt4-key dd{margin:0;font-size:13px;color:var(--ink-2)}
@media (max-width:480px){.pbt4-row{flex-direction:column;width:100%}.pbt4-p,.pbt4-s{width:100%}}`
    },
    {
      id: 'primary-button-two-line',
      name: 'Two-line direct response',
      note: 'DotComSecrets-style free-plus-shipping button: line 1 the action in first person, line 2 the cost. Proof right above, no other link on the page.',
      tags: ['direct response', 'info product', 'book funnel'],
      html: `
<div class="pbt5">
  <a class="pbt5-proof" href="#reviews">{{icon:book-open}}<span class="cl-stars" style="--rating:4.7" role="img" aria-label="Rated 4.7 out of 5"></span><span><b>4.7</b> · 1,912 Amazon ratings</span></a>
  <a class="pbt5-btn" href="#order">
    <span class="pbt5-l1">Yes! Send my free copy</span>
    <span class="pbt5-l2">You only cover $7.95 shipping, anywhere in the US</span>
  </a>
  <p class="pbt5-note"><span>{{icon:truck}}Ships in 2 business days</span><span>{{icon:arrow-counter-clockwise}}30-day refund on shipping</span></p>
</div>`,
      css: `
.pbt5{display:grid;gap:12px;justify-items:center;max-width:460px;margin-inline:auto;text-align:center}
.pbt5-proof{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-size:14px;color:var(--ink-2);text-decoration:none}
.pbt5-proof b{color:var(--ink)}
.pbt5 .cl-stars{--star-size:16px}
.pbt5-btn{display:grid;gap:6px;align-content:center;width:100%;min-height:104px;padding:16px 28px;border-radius:var(--radius-btn);background:var(--accent);color:var(--accent-ink);text-decoration:none;box-shadow:inset 0 -4px 0 oklch(0% 0 0 / .18),var(--shadow-accent);transition:background-color .2s,transform .12s var(--ease-out),box-shadow .12s}
.pbt5-btn:hover{background:var(--accent-hover)}
.pbt5-btn:active{transform:translateY(2px);box-shadow:inset 0 -1px 0 oklch(0% 0 0 / .18)}
.pbt5-btn:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.pbt5-proof .cl-icon{font-size:18px}
.pbt5-l1{font:var(--display-weight) clamp(21px,3.2vw,26px)/1.1 var(--font-display);letter-spacing:-.01em}
.pbt5-l2{font:500 15px/1.3 var(--font-text);opacity:.92}
.pbt5-note{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 16px;margin:0;font-size:13px;color:var(--ink-2)}
.pbt5-note span{display:inline-flex;align-items:center;gap:6px}
.pbt5-note .cl-icon{font-size:16px}`
    },
    {
      id: 'primary-button-icon',
      name: 'Leading icon + specific object',
      note: 'Two separate pages shown together: the icon only when it adds meaning (calendar = booking, arrow-down = download), with time or file size under the button.',
      tags: ['consulting', 'lead magnet', 'B2B'],
      html: `
<div class="pbt6">
  <div class="pbt6-item">
    <a class="cl-btn pbt6-btn" href="#book">
      {{icon:calendar-check}}
      Book my 20-min strategy call
    </a>
    <span class="pbt6-meta">{{icon:clock}}Pick a slot · Tue to Thu this week</span>
  </div>
  <div class="pbt6-item">
    <a class="cl-btn pbt6-btn" href="#guide" download>
      {{icon:download-simple}}
      Download the pricing playbook
    </a>
    <span class="pbt6-meta">{{icon:file-text}}PDF · 42 pages · 3.1 MB</span>
  </div>
</div>`,
      css: `
.pbt6{display:flex;flex-wrap:wrap;gap:28px 40px}
.pbt6-item{display:grid;gap:8px;justify-items:start}
.pbt6-btn{gap:10px;padding:0 24px 0 20px}
.pbt6-btn .cl-icon{font-size:20px}
.pbt6-meta{display:inline-flex;align-items:center;gap:6px;font:500 12px/1.3 var(--font-mono);color:var(--ink-2)}
.pbt6-meta .cl-icon{font-size:15px}
@media (max-width:480px){.pbt6-item,.pbt6-btn{width:100%}.pbt6-btn{justify-content:center}}`
    },
    {
      id: 'primary-button-on-photo',
      name: 'Inverted on a dark photo',
      note: 'Gymshark-style contrast by inversion: a solid light button on a darkened image, never a white outline that disappears on busy areas.',
      tags: ['DTC', 'fitness', 'hero'],
      bleed: true,
      html: `
<section class="pbt7 cl-glow">
  <div class="cl-photo pbt7-bg">{{photo:s-yoga|Athlete stretching in a dim studio before an early training session}}</div>
  <div class="pbt7-in">
    <p class="pbt7-eyebrow">Winter Training Drop</p>
    <h2 class="pbt7-h">Built for <span class="cl-mark">6 am in January.</span></h2>
    <a class="cl-btn pbt7-btn" href="#shop">Shop the drop {{icon:arrow-right:regular}}</a>
  </div>
</section>`,
      css: `
.pbt7{position:relative;display:grid;min-height:380px;overflow:hidden;isolation:isolate}
.pbt7-bg{position:absolute;inset:0;aspect-ratio:auto;border-radius:0;z-index:-2}
.pbt7::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,oklch(15% 0.02 258 / .75),transparent 60%),linear-gradient(90deg,oklch(15% 0.02 258 / .7),oklch(15% 0.02 258 / .3) 70%,oklch(15% 0.02 258 / .1))}
.pbt7 .cl-mark{color:#fff;background-image:linear-gradient(#fff,#fff)}
.pbt7-in{align-self:end;display:grid;gap:14px;justify-items:start;padding:clamp(24px,5vw,56px);max-width:620px}
.pbt7-eyebrow{margin:0;font:600 12px/1 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:oklch(92% 0 0)}
.pbt7-h{margin:0;font:var(--display-weight) clamp(32px,5vw,54px)/1 var(--font-display);letter-spacing:-.03em;color:#fff}
.pbt7-btn{min-height:54px;padding:0 34px;background:#fff;color:oklch(18% 0.02 258);letter-spacing:.04em;box-shadow:0 18px 40px -18px oklch(0% 0 0 / .6)}
.pbt7-btn:hover{background:oklch(92% 0.005 258)}
.pbt7-btn:focus-visible{outline:2px solid #fff;outline-offset:3px}
@media (max-width:480px){.pbt7-btn{width:100%;justify-content:center}}`
    },
    {
      id: 'primary-button-buy-box',
      name: 'Add to bag + Buy now',
      note: 'Amazon-style pair for shoppers with saved payment: two filled buttons that differ in tone, stacked 10 px apart, full width of the buy box, price in the label.',
      tags: ['e-commerce', 'PDP', 'mobile'],
      html: `
<div class="pbt8">
  <div class="pbt8-top">
    <div class="cl-product pbt8-img">{{photo:p-serum|Hydra Barrier Serum 30 ml dropper bottle}}</div>
    <div>
      <p class="pbt8-name">Hydra Barrier Serum, 30 ml</p>
      <p class="pbt8-price">€34.90</p>
      <p class="pbt8-ship">{{icon:truck}}Arrives Thu 20 Nov · free over €40</p>
    </div>
  </div>
  <button class="cl-btn pbt8-add" type="button">{{icon:shopping-bag}}Add to bag · €34.90</button>
  <button class="pbt8-buy" type="button">{{icon:lock-simple}}Buy now with saved card</button>
</div>`,
      css: `
.pbt8{display:grid;gap:10px;max-width:380px;padding:16px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.pbt8-top{display:grid;grid-template-columns:88px 1fr;gap:14px;align-items:center;margin-bottom:6px}
.pbt8-img{width:88px}
.pbt8-name{margin:0;font:600 15px/1.3 var(--font-text);color:var(--ink)}
.pbt8-price{margin:4px 0 0;font:var(--display-weight) 22px/1 var(--font-display);color:var(--ink)}
.pbt8-ship{display:flex;align-items:center;gap:6px;margin:6px 0 0;font-size:13px;color:var(--ink-2)}
.pbt8-ship .cl-icon{font-size:16px}
.pbt8-add{width:100%}
.pbt8-buy{display:inline-flex;align-items:center;justify-content:center;gap:.6em;width:100%;min-height:52px;border:0;border-radius:var(--radius-btn);background:var(--ink);color:var(--paper);font:600 16px/1 var(--font-text);cursor:pointer;transition:background-color .18s var(--ease-out),transform .12s var(--ease-out)}
.pbt8-buy .cl-icon{color:inherit}
.pbt8-buy:hover{background:var(--ink-2)}
.pbt8-add:active,.pbt8-buy:active{transform:scale(.98)}
.pbt8-buy:focus-visible{outline:2px solid var(--ink);outline-offset:3px}`
    },
    {
      id: 'primary-button-funnel-stage',
      name: 'Label by funnel stage',
      note: 'Same button, four commitments: the label matches the traffic temperature and the next page keeps exactly what it promises.',
      tags: ['strategy', 'SaaS', 'course'],
      html: `
<ol class="pbt9">
  <li class="pbt9-step"><span class="pbt9-k">{{icon:play-circle}}Discovery · cold ads</span><a class="cl-btn pbt9-btn" href="#how">See how it works</a><span class="pbt9-next">{{icon:arrow-right:regular}}2-min product tour</span></li>
  <li class="pbt9-step"><span class="pbt9-k">{{icon:tag}}Consideration</span><a class="cl-btn pbt9-btn" href="#pricing">See pricing</a><span class="pbt9-next">{{icon:arrow-right:regular}}pricing page</span></li>
  <li class="pbt9-step"><span class="pbt9-k">{{icon:rocket-launch}}Decision</span><a class="cl-btn pbt9-btn" href="#trial">Start my free trial</a><span class="pbt9-next">{{icon:arrow-right:regular}}2-field sign-up</span></li>
  <li class="pbt9-step"><span class="pbt9-k">{{icon:credit-card}}Purchase</span><a class="cl-btn pbt9-btn" href="#checkout">Buy now · $49</a><span class="pbt9-next">{{icon:arrow-right:regular}}checkout</span></li>
</ol>`,
      css: `
.pbt9{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:0;margin:0;padding:0;list-style:none;max-width:900px;border:1px solid var(--line);border-radius:var(--radius-m);overflow:hidden;background:var(--surface)}
.pbt9-step{display:grid;gap:10px;align-content:start;padding:18px;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}
.pbt9-k{display:flex;align-items:center;gap:8px;font:600 11px/1.2 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-3)}
.pbt9-k .cl-icon{font-size:18px}
.pbt9-btn{min-height:48px;padding:0 16px;font-size:15px;text-align:center}
.pbt9-next{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--ink-2)}
.pbt9-next .cl-icon{font-size:14px;color:var(--ink-3)}`
    },
    {
      id: 'primary-button-editorial',
      name: 'Editorial square button',
      note: 'Quiet-luxury hotel: radius 0 to match the brand world, still filled and the only dark mass on the page, with the dates in the object.',
      tags: ['hospitality', 'editorial', 'luxury'],
      html: `
<div class="pbt10">
  <p class="pbt10-k">Casa Ardesia · Lake Como</p>
  <div class="pbt10-media cl-frame"><div class="cl-photo">{{photo:s-hotel|Lake-view room at Casa Ardesia on Lake Como}}</div></div>
  <p class="pbt10-h">Twelve rooms, <span class="cl-mark">one lake</span>, no lobby.</p>
  <div class="pbt10-row">
    <a class="pbt10-btn" href="#availability">{{icon:calendar-blank}}Check my dates {{icon:arrow-right:regular}}</a>
    <span class="pbt10-meta">From €410 a night · best rate when booking direct</span>
  </div>
</div>`,
      css: `
.pbt10{display:grid;gap:14px;max-width:640px;padding:clamp(20px,4vw,40px) 0;border-top:1px solid var(--ink)}
.pbt10-k{margin:0;font:500 12px/1 var(--font-mono);letter-spacing:.14em;text-transform:uppercase;color:var(--ink-2)}
.pbt10-h{margin:0;font:var(--display-weight) clamp(28px,4.4vw,46px)/1.05 var(--font-display);letter-spacing:-.02em;color:var(--ink)}
.pbt10-row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin-top:6px}
.pbt10-media .cl-photo{aspect-ratio:21/9}
.pbt10-btn{display:inline-flex;align-items:center;gap:12px;min-height:52px;padding:0 28px;border-radius:var(--radius-btn);background:var(--ink);color:var(--paper);font:600 15px/1 var(--font-text);letter-spacing:.04em;text-decoration:none;box-shadow:var(--shadow-2);transition:gap .22s var(--ease-out),background-color .18s}
.pbt10-btn .cl-icon{color:inherit}
.pbt10-btn:hover{gap:18px;background:var(--ink-2)}
.pbt10-btn:focus-visible{outline:2px solid var(--ink);outline-offset:4px}
.pbt10-meta{font-size:14px;color:var(--ink-2)}
@media (max-width:480px){.pbt10-btn{width:100%;justify-content:center}}`
    }
  ]
});
