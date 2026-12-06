/*
  Shared demo builder for the rotating toasts below. Each variant passes its own class prefix and events,
  so the generated JS is still scoped to that variant's root.
*/
(function () {
const toastJs = (p, events, opts = {}) => `
const root = document.querySelector('.${p}');
if (!root) return;
const toast = root.querySelector('.${p}-toast');
const msg = root.querySelector('.${p}-msg');
const close = root.querySelector('.${p}-x');
const replay = root.querySelector('.${p}-replay');
// Demo timings are shortened. Production: events come from real orders/sign-ups, first toast after 5-10 s on page,
// each shown 4-8 s, at most 3-5 per session, and closing is remembered for the session.
// Events are <template> nodes in the markup (so photos and icons render per skin); the array is a fallback.
const tpl = [...root.querySelectorAll('template.${p}-ev')].map((t) => t.innerHTML);
const events = tpl.length ? tpl : ${JSON.stringify(events)};
const FIRST = ${opts.first || 1200}, SHOW = ${opts.show || 6000}, GAP = ${opts.gap || 4000}, CAP = ${opts.cap || 4};
let shown = 0, timer = 0, closed = false;
const show = () => {
  if (closed || shown >= CAP) { if (replay) replay.hidden = false; return; }
  msg.innerHTML = events[shown % events.length];
  toast.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('${p}-on')));
  shown++;
  timer = setTimeout(hide, SHOW);
};
const hide = () => {
  toast.classList.remove('${p}-on');
  timer = setTimeout(() => { toast.hidden = true; timer = setTimeout(show, GAP); }, 320);
};
close.addEventListener('click', () => {
  closed = true;
  clearTimeout(timer);
  toast.classList.remove('${p}-on');
  toast.hidden = true;
  if (replay) replay.hidden = false;
});
if (replay) replay.addEventListener('click', () => {
  closed = false; shown = 0; replay.hidden = true; clearTimeout(timer); show();
});
timer = setTimeout(show, FIRST);`;

const closeSvg = '{{icon:x:regular}}';

CL.element({
  id: 'activity-toast',
  family: 'signals',
  name: 'Live activity toast',
  summary: 'A small card in a bottom corner that rotates real recent events: "Marta from Turin bought the Starter Kit · 2 hours ago".',
  what: 'An activity toast shows that real people are acting on the page right now, so the visitor is not the first to trust it. It is one of the most widespread proof widgets (Mathur et al. found 313 activity messages on 264 sites, the third most common technique) but also one of the most faked, and its effect data comes almost only from vendors. Build it only on real events, keep it rare, and never let it cover the CTA.',
  use: [
    'Stores, courses, webinars and booking pages with **steady real volume** (several events per hour).',
    'Lesser-known brands where "other people are buying here" removes the first doubt.',
    'As a **static in-page feed** when you want the proof without a popup.'
  ],
  avoid: [
    'Checkout and payment steps: it distracts at the worst moment.',
    'Low volume: the same three names or "3 days ago" reads as fake. Use an aggregate ("27 people booked today") or nothing.',
    'Mobile pages with a sticky bottom CTA or chat widget: move it to the top or switch it off.'
  ],
  placement: 'Card **280–340 × 64–80 px**, bottom-left on desktop, **16–24 px** from the edges; never over the CTA, a form or the chat bubble. On mobile at the top, or off when a sticky bottom CTA exists.',
  rules: [
    'Each toast shows **name (first name) + city + product + relative time**, and links to the product or the proof.',
    'First toast after **5–10 s** on the page, visible **4–8 s**, then a pause; **3–5 per session** maximum.',
    'A close button with a **44 px** tap area; remember the dismissal for the session.',
    'Enter with an **8–12 px** translate + opacity in **200–300 ms**; with `prefers-reduced-motion`, fade only.',
    'Use `role="status"` with `aria-live="polite"`, never `assertive`.',
    'Only **real events** from orders/sign-ups, with consent for names; below a volume threshold, show an aggregate or hide it.',
    'Thumbnail **40–48 px**, text **13–14 px**, contrast AA on the card.'
  ],
  mistakes: [
    'Toast over the mobile sticky bar, the chat widget or the form.',
    'One toast every 5 seconds.',
    'The same names repeating, or events from weeks ago.',
    'Hard-coded or randomly generated events (catalogued dark pattern).'
  ],
  dp: 'Fake or randomly generated notifications are a catalogued dark pattern (Mathur et al. 2019: 29 deceptive instances on 20 sites; a WooCommerce plugin that "will create fake orders of the selected products"). Fake consumer activity is misleading under EU UCPD, the UK DMCC Act bans fake social proof, and the FTC 2024 rule targets fake reviews and testimonials.',
  principles: [
    { id: 'SP-033', name: 'Live activity notifications ("Marco from Milan just bought")', grade: 'C', note: 'Effect data is vendor-only (TrustPulse "up to 15%", no linked study).' },
    { id: 'DP-013', name: 'Fake activity notification', grade: 'B', note: 'Mathur: 313 activity messages on 264 sites, 29 deceptive on 20.' },
    { id: 'SP-059', name: 'Authenticity vs fake proof', grade: 'B' },
    { id: 'SP-039', name: 'Similarity: "people like you"', grade: 'B', note: 'Same city or region strengthens the review–sales link (Forman et al. 2008).' },
    { id: 'SP-001', name: 'Social proof, general principle (Cialdini)', grade: 'B' }
  ],
  evidence: 'Mathur et al. 2019 (~53,000 product pages, ~11,000 shops): **313** activity messages on **264** sites; **29** deceptive on **20**; 22 third-party vendors. Vendor claims only: Proof "+15% in under 15 minutes", ProveSource "83% more conversions" among interacting users (selection bias). The integrated, controlled form (Decathlon widget) measured **+1.5–3.3%**.',
  designRules: ['SP-014', 'PO-015', 'MM-003'],
  sources: [
    { label: 'Mathur et al., Dark Patterns at Scale, CSCW 2019', url: 'https://arxiv.org/abs/1907.07032' },
    { label: 'Proof', url: 'https://useproof.com' },
    { label: 'TrustPulse', url: 'https://trustpulse.com' }
  ],
  checklist: [
    '**Only real events; never over the CTA, form, sticky bar or chat.**',
    'First after 5–10 s, 4–8 s on screen, max 3–5 per session, close button 44 px and remembered.',
    '`role="status"` + `aria-live="polite"`; reduced motion = fade only.'
  ],
  variants: [
    {
      id: 'activity-toast-bottom-left',
      name: 'Bottom-left purchase toast',
      note: 'The standard pattern (tkmaxx, thredup in Mathur fig. 6): avatar, name + city + product + time, close button, capped rotation.',
      tags: ['e-commerce', 'desktop', 'JS'],
      height: 420,
      html: `
<div class="at1">
  <div class="at1-page" aria-hidden="true"><i></i><i></i><i></i><i></i><b>Add to basket</b></div>
  <div class="at1-live" role="status" aria-live="polite">
    <div class="at1-toast" hidden>
      <div class="at1-msg"></div>
      <button class="at1-x" type="button" aria-label="Close notification">${closeSvg}</button>
    </div>
  </div>
  <template class="at1-ev"><a href="#starter-kit"><span class="at1-media"><span class="cl-avatar" style="--size:44px">{{photo:f-woman-5}}</span><span class="at1-badge">{{icon:shopping-bag}}</span></span><span><strong>Marta from Turin</strong> bought the Starter Kit<small>2 hours ago</small></span></a></template>
  <template class="at1-ev"><a href="#refill"><span class="at1-media"><span class="cl-avatar" style="--size:44px">{{photo:f-man-2}}</span><span class="at1-badge">{{icon:shopping-bag}}</span></span><span><strong>James from Leeds</strong> bought 3 refill pouches<small>3 hours ago</small></span></a></template>
  <template class="at1-ev"><a href="#starter-kit"><span class="at1-media"><span class="cl-avatar" style="--size:44px">{{photo:f-woman-3}}</span><span class="at1-badge">{{icon:shopping-bag}}</span></span><span><strong>Aisha from Lyon</strong> bought the Starter Kit<small>5 hours ago</small></span></a></template>
  <button class="at1-replay" type="button" hidden>Replay demo</button>
</div>`,
      css: `
.at1{position:relative;height:360px;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--paper)}
.at1-page{display:grid;gap:12px;padding:28px 32px}
.at1-page i{display:block;height:12px;border-radius:6px;background:var(--surface-2)}
.at1-page i:nth-child(1){width:55%;height:22px}
.at1-page i:nth-child(2){width:80%}
.at1-page i:nth-child(3){width:70%}
.at1-page i:nth-child(4){width:40%}
.at1-page b{justify-self:start;margin-top:8px;padding:14px 26px;border-radius:var(--radius-btn);background:var(--accent);color:var(--accent-ink);font-size:14px}
.at1-toast{position:absolute;left:20px;bottom:20px;display:flex;align-items:center;width:min(330px,calc(100% - 40px));min-height:72px;padding:12px 4px 12px 12px;border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-2);opacity:0;transform:translateY(10px);transition:opacity .26s var(--ease-out),transform .26s var(--ease-out)}
.at1-toast.at1-on{opacity:1;transform:none}
.at1-msg{flex:1;min-width:0}
.at1-msg a{display:flex;align-items:center;gap:12px;color:var(--ink);text-decoration:none;font-size:13px;line-height:1.35}
.at1-msg a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.at1-msg small{display:block;color:var(--ink-2);font-size:12px}
.at1-media{position:relative;flex:none;line-height:0}
.at1-badge{position:absolute;right:-4px;bottom:-4px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 2px var(--surface)}
.at1-badge .cl-icon{font-size:12px;color:var(--accent-ink)}
.at1-x{flex:none;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:var(--ink-2);cursor:pointer}
.at1-x:hover{color:var(--ink);background:var(--surface-2)}
.at1-x .cl-icon{color:inherit;font-size:16px}
.at1-x:focus-visible{outline:2px solid var(--accent);outline-offset:-4px}
.at1-replay{position:absolute;right:16px;top:16px;min-height:36px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);font-size:12px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.at1-toast{transform:none}}`,
      js: toastJs('at1', [])
    },
    {
      id: 'activity-toast-aggregate',
      name: 'Aggregate count toast',
      note: 'For pages with fewer events or privacy limits: one daily total instead of names. Shown once, then gone.',
      tags: ['services', 'booking', 'privacy'],
      height: 420,
      html: `
<div class="at2">
  <div class="at2-page" aria-hidden="true"><i></i><i></i><i></i><b>Book a table</b></div>
  <div class="at2-live" role="status" aria-live="polite">
    <div class="at2-toast" hidden>
      <span class="at2-media" aria-hidden="true"><span class="cl-product at2-ph">{{photo:s-restaurant}}</span><span class="at2-badge">{{icon:calendar-check}}</span></span>
      <div class="at2-msg"></div>
      <button class="at2-x" type="button" aria-label="Close notification">${closeSvg}</button>
    </div>
  </div>
  <button class="at2-replay" type="button" hidden>Replay demo</button>
</div>`,
      css: `
.at2{position:relative;height:360px;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--paper)}
.at2-page{display:grid;gap:12px;padding:28px 32px}
.at2-page i{display:block;height:12px;border-radius:6px;background:var(--surface-2)}
.at2-page i:nth-child(1){width:60%;height:22px}
.at2-page i:nth-child(2){width:75%}
.at2-page i:nth-child(3){width:50%}
.at2-page b{justify-self:start;margin-top:8px;padding:14px 26px;border-radius:var(--radius-btn);background:var(--accent);color:var(--accent-ink);font-size:14px}
.at2-toast{position:absolute;left:20px;bottom:20px;display:flex;align-items:center;gap:12px;width:min(320px,calc(100% - 40px));min-height:64px;padding:10px 4px 10px 12px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-2);opacity:0;transform:translateY(10px);transition:opacity .26s var(--ease-out),transform .26s var(--ease-out)}
.at2-toast.at2-on{opacity:1;transform:none}
.at2-ph{width:44px;border-radius:var(--radius-s)}
.at2-media{position:relative;flex:none;line-height:0}
.at2-badge{position:absolute;right:-4px;bottom:-4px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--positive);box-shadow:0 0 0 2px var(--surface)}
.at2-badge .cl-icon{font-size:12px;color:#fff}
.at2-msg{flex:1;font-size:14px;line-height:1.35;color:var(--ink-2)}
.at2-msg strong{display:block;font:var(--display-weight) 20px/1.1 var(--font-display);color:var(--ink)}
.at2-x{flex:none;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:var(--ink-2);cursor:pointer}
.at2-x:hover{background:var(--surface-2);color:var(--ink)}
.at2-x .cl-icon{color:inherit;font-size:16px}
.at2-x:focus-visible{outline:2px solid var(--accent);outline-offset:-4px}
.at2-replay{position:absolute;right:16px;top:16px;min-height:36px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);font-size:12px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.at2-toast{transform:none}}`,
      js: toastJs('at2', ['<strong class="cl-tnum">27 people</strong> booked a table at Osteria Nove today'], { cap: 1, show: 8000 })
    },
    {
      id: 'activity-toast-verified',
      name: 'With "verified" source tag',
      note: 'Proof/ProveSource style: a small tag says where the event comes from, so the toast is checkable. Name the real data source.',
      tags: ['SaaS', 'e-commerce', 'trust'],
      height: 420,
      html: `
<div class="at3">
  <div class="at3-page" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="at3-live" role="status" aria-live="polite">
    <div class="at3-toast" hidden>
      <div class="at3-msg"></div>
      <button class="at3-x" type="button" aria-label="Close notification">${closeSvg}</button>
    </div>
  </div>
  <template class="at3-ev"><span class="at3-media"><span class="cl-avatar" style="--size:40px">{{photo:f-man-1}}</span><span class="at3-badge">{{icon:rocket-launch}}</span></span><span class="at3-body"><p><strong>Daniel, accountant in Bristol</strong> started a free trial of Ledgerly <span>· 14 min ago</span></p><small>{{icon:seal-check}}Verified from sign-up records</small></span></template>
  <template class="at3-ev"><span class="at3-media"><span class="cl-avatar" style="--size:40px">{{photo:f-woman-7}}</span><span class="at3-badge">{{icon:crown-simple}}</span></span><span class="at3-body"><p><strong>Chiara, studio owner in Bologna</strong> upgraded to the Team plan <span>· 41 min ago</span></p><small>{{icon:seal-check}}Verified from sign-up records</small></span></template>
  <button class="at3-replay" type="button" hidden>Replay demo</button>
</div>`,
      css: `
.at3{position:relative;height:360px;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--paper)}
.at3-page{display:grid;gap:12px;padding:28px 32px}
.at3-page i{display:block;height:12px;border-radius:6px;background:var(--surface-2)}
.at3-page i:nth-child(1){width:50%;height:22px}
.at3-page i:nth-child(2){width:85%}
.at3-page i:nth-child(3){width:65%}
.at3-page i:nth-child(4){width:35%}
.at3-toast{position:absolute;left:20px;bottom:20px;display:flex;align-items:flex-start;width:min(340px,calc(100% - 40px));padding:14px 4px 12px 16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-1);opacity:0;transform:translateY(10px);transition:opacity .26s var(--ease-out),transform .26s var(--ease-out)}
.at3-toast.at3-on{opacity:1;transform:none}
.at3-msg{flex:1;display:flex;align-items:flex-start;gap:12px;font-size:13px;line-height:1.4;color:var(--ink)}
.at3-body{display:grid;gap:6px}
.at3-body p{margin:0}
.at3-body small{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--ink-2);font-weight:600}
.at3-body small .cl-icon{font-size:15px;color:var(--positive-ink)}
.at3-body p span{color:var(--ink-2)}
.at3-media{position:relative;flex:none;line-height:0}
.at3-badge{position:absolute;right:-4px;bottom:-4px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 2px var(--surface)}
.at3-badge .cl-icon{font-size:12px;color:var(--accent-ink)}
.at3-x{flex:none;display:grid;place-items:center;width:44px;height:44px;margin-top:-10px;border:0;border-radius:50%;background:transparent;color:var(--ink-2);cursor:pointer}
.at3-x:hover{background:var(--surface-2);color:var(--ink)}
.at3-x .cl-icon{color:inherit;font-size:16px}
.at3-x:focus-visible{outline:2px solid var(--accent);outline-offset:-4px}
.at3-replay{position:absolute;right:16px;top:16px;min-height:36px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);font-size:12px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.at3-toast{transform:none}}`,
      js: toastJs('at3', [])
    },
    {
      id: 'activity-toast-webinar',
      name: 'Webinar sign-up toast',
      note: 'For a registration page: role + city of the latest registrant and the running total for that session.',
      tags: ['webinar', 'B2B', 'lead gen'],
      height: 420,
      html: `
<div class="at4">
  <div class="at4-page" aria-hidden="true"><i></i><i></i><i></i><b>Save my seat</b></div>
  <div class="at4-live" role="status" aria-live="polite">
    <div class="at4-toast" hidden>
      <span class="at4-media" aria-hidden="true"><span class="cl-product at4-ph">{{photo:s-laptop}}</span><span class="at4-badge">{{icon:video-camera}}</span></span>
      <div class="at4-msg"></div>
      <button class="at4-x" type="button" aria-label="Close notification">${closeSvg}</button>
    </div>
  </div>
  <button class="at4-replay" type="button" hidden>Replay demo</button>
</div>`,
      css: `
.at4{position:relative;height:360px;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--paper)}
.at4-page{display:grid;gap:12px;padding:28px 32px}
.at4-page i{display:block;height:12px;border-radius:6px;background:var(--surface-2)}
.at4-page i:nth-child(1){width:65%;height:22px}
.at4-page i:nth-child(2){width:80%}
.at4-page i:nth-child(3){width:45%}
.at4-page b{justify-self:start;margin-top:8px;padding:14px 26px;border-radius:var(--radius-btn);background:var(--accent);color:var(--accent-ink);font-size:14px}
.at4-toast{position:absolute;left:20px;bottom:20px;display:flex;align-items:center;gap:12px;width:min(340px,calc(100% - 40px));min-height:72px;padding:12px 4px 12px 12px;border-radius:var(--radius-m);background:var(--ink);color:var(--paper);box-shadow:var(--shadow-2);opacity:0;transform:translateY(10px);transition:opacity .26s var(--ease-out),transform .26s var(--ease-out)}
.at4-toast.at4-on{opacity:1;transform:none}
.at4-ph{width:44px;border-radius:var(--radius-s)}
.at4-media{position:relative;flex:none;line-height:0}
.at4-badge{position:absolute;right:-4px;bottom:-4px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 2px var(--ink)}
.at4-badge .cl-icon{font-size:12px;color:var(--accent-ink)}
.at4-msg{flex:1;font-size:13px;line-height:1.4}
.at4-msg small{display:block;font-size:12px;color:color-mix(in oklch,var(--paper) 75%,transparent)}
.at4-x{flex:none;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:var(--paper);cursor:pointer}
.at4-x:hover{background:color-mix(in oklch,var(--paper) 14%,transparent)}
.at4-x .cl-icon{color:inherit;font-size:16px}
.at4-x:focus-visible{outline:2px solid var(--paper);outline-offset:-4px}
.at4-replay{position:absolute;right:16px;top:16px;min-height:36px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);font-size:12px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.at4-toast{transform:none}}`,
      js: toastJs('at4', [
        '<strong>A HR manager from Dublin</strong> registered for Thursday\'s session<small>342 registered so far · 6 min ago</small>',
        '<strong>A payroll lead from Utrecht</strong> registered for Thursday\'s session<small>343 registered so far · 2 min ago</small>'
      ])
    },
    {
      id: 'activity-toast-static-feed',
      name: 'Static in-page feed',
      note: 'The non-popup version: a short list of recent real orders inside the page, refreshed server-side. No interruption, same proof.',
      tags: ['e-commerce', 'DTC', 'no popup'],
      html: `
<section class="at5 cl-spot" aria-labelledby="at5-h">
  <div class="at5-head"><h3 id="at5-h">Recent orders</h3><span>{{icon:clock}} Updated 10:42 today</span></div>
  <ul class="at5-list">
    <li><span class="at5-media"><span class="cl-avatar" style="--size:40px">{{photo:f-woman-4}}</span><span class="at5-badge">{{icon:package}}</span></span><p><strong>Elena, Valencia</strong> ordered the Hand Thrown Mug Set</p><time>18 min ago</time></li>
    <li><span class="at5-media"><span class="cl-avatar" style="--size:40px">{{photo:f-man-7}}</span><span class="at5-badge">{{icon:package}}</span></span><p><strong>Oskar, Malmö</strong> ordered the Stoneware Bowl, ash</p><time>42 min ago</time></li>
    <li><span class="at5-media"><span class="cl-avatar" style="--size:40px">{{photo:f-woman-2}}</span><span class="at5-badge">{{icon:gift}}</span></span><p><strong>Fiona, Glasgow</strong> ordered a gift card</p><time>1 h ago</time></li>
    <li><span class="at5-media"><span class="cl-avatar" style="--size:40px">{{photo:f-man-5}}</span><span class="at5-badge">{{icon:package}}</span></span><p><strong>Theo, Ghent</strong> ordered the Hand Thrown Mug Set</p><time>2 h ago</time></li>
  </ul>
</section>`,
      css: `
.at5{max-width:440px;padding:20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.at5-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:8px}
.at5-head h3{margin:0;font:var(--display-weight) 18px/1.3 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.at5-head span{display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--ink-2)}
.at5-head .cl-icon{font-size:14px}
.at5-list{list-style:none;margin:0;padding:0}
.at5-list li{display:grid;grid-template-columns:40px 1fr auto;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--line)}
.at5-media{position:relative;flex:none;line-height:0}
.at5-badge{position:absolute;right:-4px;bottom:-4px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 2px var(--surface)}
.at5-badge .cl-icon{font-size:12px;color:var(--accent-ink)}
.at5-list p{margin:0;font-size:13px;line-height:1.35;color:var(--ink-2)}
.at5-list strong{color:var(--ink)}
.at5-list time{font-size:12px;color:var(--ink-2);white-space:nowrap}`
    },
    {
      id: 'activity-toast-mobile-top',
      name: 'Mobile, top of screen',
      note: 'On mobile with a sticky bottom CTA the toast moves to the top, full width minus 12 px, so it never covers the button.',
      tags: ['mobile', 'e-commerce', 'JS'],
      height: 560,
      html: `
<div class="at6">
  <div class="at6-phone">
    <div class="at6-bar" aria-hidden="true"><span></span></div>
    <div class="at6-page" aria-hidden="true"><div class="cl-photo at6-hero">{{photo:f-woman-6|Model wearing the dress}}</div><i></i><i></i><i></i></div>
    <div class="at6-live" role="status" aria-live="polite">
      <div class="at6-toast" hidden>
        <div class="at6-msg"></div>
        <button class="at6-x" type="button" aria-label="Close notification">${closeSvg}</button>
      </div>
    </div>
    <div class="at6-sticky"><span class="cl-tnum">€42</span><a class="cl-btn" href="#buy">{{icon:shopping-bag}} Add to bag</a></div>
  </div>
  <template class="at6-ev"><span class="at6-media"><span class="cl-avatar" style="--size:36px">{{photo:f-woman-8}}</span><span class="at6-badge">{{icon:shopping-bag}}</span></span><span><strong>Lucía from Seville</strong> bought this dress <span>· 1 h ago</span></span></template>
  <template class="at6-ev"><span class="at6-media"><span class="cl-avatar" style="--size:36px">{{photo:f-woman-1}}</span><span class="at6-badge">{{icon:shopping-bag}}</span></span><span><strong>Noor from Rotterdam</strong> bought this dress <span>· 3 h ago</span></span></template>
  <button class="at6-replay" type="button" hidden>Replay demo</button>
</div>`,
      css: `
.at6{position:relative;display:flex;justify-content:center}
.at6-phone{position:relative;width:min(320px,100%);height:500px;overflow:hidden;border:1px solid var(--line);border-radius:28px;background:var(--paper)}
.at6-bar{height:28px;display:grid;place-items:center}
.at6-bar span{width:80px;height:6px;border-radius:3px;background:var(--line)}
.at6-page{display:grid;gap:10px;padding:8px 16px}
.at6-page i{display:block;height:10px;border-radius:5px;background:var(--surface-2)}
.at6-page i:nth-of-type(1){width:70%;height:16px}
.at6-page i:nth-of-type(3){width:50%}
.at6-toast{position:absolute;left:12px;right:12px;top:36px;display:flex;align-items:center;min-height:56px;padding:6px 2px 6px 14px;border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-2);opacity:0;transform:translateY(-10px);transition:opacity .26s var(--ease-out),transform .26s var(--ease-out)}
.at6-toast.at6-on{opacity:1;transform:none}
.at6-msg{flex:1;display:flex;align-items:center;gap:12px;font-size:13px;line-height:1.35;color:var(--ink)}
.at6-msg span span{color:var(--ink-2)}
.at6-hero{aspect-ratio:4/3;border-radius:var(--radius-s)}
.at6-hero > img{object-position:50% 25%}
.at6-media{position:relative;flex:none;line-height:0}
.at6-badge{position:absolute;right:-4px;bottom:-4px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 2px var(--surface)}
.at6-badge .cl-icon{font-size:12px;color:var(--accent-ink)}
.at6-x{flex:none;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:var(--ink-2);cursor:pointer}
.at6-x .cl-icon{color:inherit;font-size:16px}
.at6-x:focus-visible{outline:2px solid var(--accent);outline-offset:-4px}
.at6-sticky{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px 18px;background:var(--surface);border-top:1px solid var(--line)}
.at6-sticky > span{font:var(--display-weight) 20px/1 var(--font-display);color:var(--ink)}
.at6-sticky .cl-btn{flex:1;min-height:48px;padding:0 16px}
.at6-replay{position:absolute;right:0;top:0;min-height:36px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);font-size:12px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.at6-toast{transform:none}}`,
      js: toastJs('at6', [], { cap: 3 })
    },
    {
      id: 'activity-toast-product-thumb',
      name: 'With product thumbnail',
      note: 'Fashion/DTC: the thumbnail (40–48 px) shows which product, the whole card links to it. Bottom-left, under 340 px wide.',
      tags: ['e-commerce', 'fashion', 'JS'],
      height: 420,
      html: `
<div class="at7">
  <div class="at7-page" aria-hidden="true"><div class="at7-grid"><i></i><i></i><i></i></div></div>
  <div class="at7-live" role="status" aria-live="polite">
    <div class="at7-toast" hidden>
      <div class="at7-msg"></div>
      <button class="at7-x" type="button" aria-label="Close notification">${closeSvg}</button>
    </div>
  </div>
  <template class="at7-ev"><a href="#merino-crew"><span class="at7-media"><span class="cl-product">{{photo:f-man-4|Model wearing the Merino Crew jumper in navy}}</span><span class="at7-badge">{{icon:shopping-bag}}</span></span><span>Someone in <strong>Copenhagen</strong> bought the <strong>Merino Crew, navy</strong><small>25 min ago</small></span></a></template>
  <template class="at7-ev"><a href="#field-jacket"><span class="at7-media"><span class="cl-product">{{photo:f-man-8|Model wearing the olive Field Jacket}}</span><span class="at7-badge">{{icon:shopping-bag}}</span></span><span>Someone in <strong>Hamburg</strong> bought the <strong>Field Jacket, olive</strong><small>1 h ago</small></span></a></template>
  <button class="at7-replay" type="button" hidden>Replay demo</button>
</div>`,
      css: `
.at7{position:relative;height:360px;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--paper)}
.at7-page{padding:24px}
.at7-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.at7-grid i{display:block;aspect-ratio:3/4;border-radius:var(--radius-s);background:var(--surface-2)}
.at7-toast{position:absolute;left:20px;bottom:20px;display:flex;align-items:center;width:min(330px,calc(100% - 40px));padding:8px 4px 8px 8px;border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-2);opacity:0;transform:translateY(10px);transition:opacity .26s var(--ease-out),transform .26s var(--ease-out)}
.at7-toast.at7-on{opacity:1;transform:none}
.at7-msg{flex:1;min-width:0}
.at7-msg a{display:grid;grid-template-columns:48px 1fr;align-items:center;gap:12px;color:var(--ink);text-decoration:none;font-size:13px;line-height:1.35}
.at7-msg a:hover strong{text-decoration:underline}
.at7-msg a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.at7-msg .cl-product{width:48px;border-radius:var(--radius-s)}
.at7-msg .cl-product > img{object-position:50% 20%}
.at7-media{position:relative;flex:none;line-height:0}
.at7-badge{position:absolute;right:-4px;bottom:-4px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 2px var(--surface)}
.at7-badge .cl-icon{font-size:12px;color:var(--accent-ink)}
.at7-msg small{display:block;color:var(--ink-2);font-size:12px}
.at7-x{flex:none;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:var(--ink-2);cursor:pointer}
.at7-x:hover{background:var(--surface-2);color:var(--ink)}
.at7-x .cl-icon{color:inherit;font-size:16px}
.at7-x:focus-visible{outline:2px solid var(--accent);outline-offset:-4px}
.at7-replay{position:absolute;right:16px;top:16px;min-height:36px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);font-size:12px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.at7-toast{transform:none}}`,
      js: toastJs('at7', [])
    },
    {
      id: 'activity-toast-minimal',
      name: 'Minimal one-line pill',
      note: 'Quiet version for editorial or premium brands: one line, no avatar, small pill, still closable and capped at 2.',
      tags: ['premium', 'editorial', 'JS'],
      height: 360,
      html: `
<div class="at8">
  <div class="at8-page" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="at8-live" role="status" aria-live="polite">
    <div class="at8-toast" hidden>
      {{icon:envelope-simple}}
      <div class="at8-msg"></div>
      <button class="at8-x" type="button" aria-label="Close notification">${closeSvg}</button>
    </div>
  </div>
  <button class="at8-replay" type="button" hidden>Replay demo</button>
</div>`,
      css: `
.at8{position:relative;height:300px;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--paper)}
.at8-page{display:grid;gap:14px;padding:32px}
.at8-page i{display:block;height:12px;border-radius:6px;background:var(--surface-2)}
.at8-page i:nth-child(1){width:45%;height:26px}
.at8-page i:nth-child(2){width:70%}
.at8-page i:nth-child(3){width:60%}
.at8-toast{position:absolute;left:20px;bottom:20px;display:flex;align-items:center;gap:8px;max-width:calc(100% - 40px);min-height:44px;padding:0 0 0 16px;border-radius:var(--radius-pill);background:var(--surface);border:1px solid var(--line);opacity:0;transition:opacity .3s var(--ease-out)}
.at8-toast.at8-on{opacity:1}
.at8-toast > .cl-icon{font-size:17px;color:var(--em)}
.at8-msg{font-size:13px;color:var(--ink-2)}
.at8-msg strong{color:var(--ink);font-weight:600}
.at8-x{flex:none;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:var(--ink-2);cursor:pointer}
.at8-x .cl-icon{color:inherit;font-size:16px}
.at8-x:focus-visible{outline:2px solid var(--accent);outline-offset:-4px}
.at8-replay{position:absolute;right:16px;top:16px;min-height:36px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);font-size:12px;cursor:pointer}`,
      js: toastJs('at8', [
        '<strong>A reader in Edinburgh</strong> just subscribed · 4 min ago',
        '<strong>A reader in Porto</strong> just subscribed · 11 min ago'
      ], { cap: 2 })
    },
    {
      id: 'activity-toast-review',
      name: 'New review toast',
      note: 'Rotates fresh verified reviews instead of purchases: stars, a 6-word excerpt, name and city. Links to the review.',
      tags: ['local services', 'reviews', 'JS'],
      height: 420,
      html: `
<div class="at9">
  <div class="at9-page" aria-hidden="true"><i></i><i></i><i></i><b>Get a quote</b></div>
  <div class="at9-live" role="status" aria-live="polite">
    <div class="at9-toast" hidden>
      <div class="at9-msg"></div>
      <button class="at9-x" type="button" aria-label="Close notification">${closeSvg}</button>
    </div>
  </div>
  <template class="at9-ev"><a href="#review-1"><span class="at9-media"><span class="cl-avatar" style="--size:40px">{{photo:f-woman-2}}</span><span class="at9-badge">{{icon:google-logo:bold}}</span></span><span class="at9-body"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span><q>Fixed the boiler before school pickup.</q><small>Rachel, Harrogate · Google review, yesterday</small></span></a></template>
  <template class="at9-ev"><a href="#review-2"><span class="at9-media"><span class="cl-avatar" style="--size:40px">{{photo:f-man-3}}</span><span class="at9-badge">{{icon:google-logo:bold}}</span></span><span class="at9-body"><span class="cl-stars" style="--rating:4" role="img" aria-label="4 out of 5"></span><q>Fair price, a bit late but called ahead.</q><small>Imran, Knaresborough · Google review, 2 days ago</small></span></a></template>
  <button class="at9-replay" type="button" hidden>Replay demo</button>
</div>`,
      css: `
.at9{position:relative;height:360px;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--paper)}
.at9-page{display:grid;gap:12px;padding:28px 32px}
.at9-page i{display:block;height:12px;border-radius:6px;background:var(--surface-2)}
.at9-page i:nth-child(1){width:58%;height:22px}
.at9-page i:nth-child(2){width:78%}
.at9-page i:nth-child(3){width:46%}
.at9-page b{justify-self:start;margin-top:8px;padding:14px 26px;border-radius:var(--radius-btn);background:var(--accent);color:var(--accent-ink);font-size:14px}
.at9-toast{position:absolute;left:20px;bottom:20px;display:flex;align-items:flex-start;width:min(330px,calc(100% - 40px));padding:12px 4px 12px 16px;border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-2);opacity:0;transform:translateY(10px);transition:opacity .26s var(--ease-out),transform .26s var(--ease-out)}
.at9-toast.at9-on{opacity:1;transform:none}
.at9-msg{flex:1}
.at9-msg a{display:flex;align-items:flex-start;gap:12px;color:var(--ink);text-decoration:none;font-size:13px;line-height:1.35}
.at9-body{display:grid;gap:4px}
.at9-media{position:relative;flex:none;line-height:0}
.at9-badge{position:absolute;right:-4px;bottom:-4px;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--surface);box-shadow:0 0 0 2px var(--surface)}
.at9-badge .cl-icon{font-size:12px;color:var(--ink)}
.at9-msg a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.at9-msg .cl-stars{--star-size:14px}
.at9-msg q{font-weight:600}
.at9-msg small{color:var(--ink-2);font-size:12px}
.at9-x{flex:none;display:grid;place-items:center;width:44px;height:44px;margin-top:-8px;border:0;border-radius:50%;background:transparent;color:var(--ink-2);cursor:pointer}
.at9-x:hover{background:var(--surface-2);color:var(--ink)}
.at9-x .cl-icon{color:inherit;font-size:16px}
.at9-x:focus-visible{outline:2px solid var(--accent);outline-offset:-4px}
.at9-replay{position:absolute;right:16px;top:16px;min-height:36px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);font-size:12px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.at9-toast{transform:none}}`,
      js: toastJs('at9', [])
    },
    {
      id: 'activity-toast-fake-dp',
      name: 'Hard-coded random fake (DP)',
      note: 'What Mathur et al. found: a list of invented names and cities picked at random, with a random "x minutes ago", every 5 seconds, no cap, no close button.',
      tags: ['dark pattern'],
      dp: 'Catalogued dark pattern (Mathur et al. 2019: 29 deceptive activity notifications on 20 sites, hard-coded or from random-number generators). Fake consumer activity is banned under the UK DMCC Act fake-review rules, misleading under EU UCPD, and targeted by the FTC 2024 rule on fake reviews and testimonials.',
      height: 420,
      html: `
<div class="at10">
  <div class="at10-page" aria-hidden="true"><i></i><i></i><i></i><b>Buy now</b></div>
  <div class="at10-toast" role="status" aria-live="polite">{{icon:shopping-cart}}<span class="at10-msg">Someone just bought this</span></div>
  <code class="at10-code">names[rand()] + " from " + cities[rand()] + " bought " + rand(1,59) + " min ago"</code>
</div>`,
      css: `
.at10{position:relative;height:360px;overflow:hidden;border:1px solid var(--danger);border-radius:var(--radius-m);background:var(--paper)}
.at10-page{display:grid;gap:12px;padding:28px 32px}
.at10-page i{display:block;height:12px;border-radius:6px;background:var(--surface-2)}
.at10-page i:nth-child(1){width:58%;height:22px}
.at10-page i:nth-child(2){width:78%}
.at10-page i:nth-child(3){width:46%}
.at10-page b{justify-self:start;margin-top:8px;padding:14px 26px;border-radius:var(--radius-btn);background:var(--accent);color:var(--accent-ink);font-size:14px}
.at10-toast{position:absolute;left:20px;bottom:56px;display:flex;align-items:center;gap:10px;width:min(320px,calc(100% - 40px));padding:14px 16px;border-radius:var(--radius-m);background:var(--danger-soft);color:var(--ink);font-size:13px;box-shadow:var(--shadow-2)}
.at10-toast .cl-icon{font-size:18px;color:var(--danger-ink)}
.at10-code{position:absolute;left:20px;right:20px;bottom:16px;font:500 11px/1.3 var(--font-mono);color:var(--danger-ink);overflow-wrap:anywhere}`,
      js: `
const m = document.querySelector('.at10-msg');
if (!m) return;
// the dark pattern: invented people, random times, no data source, no cap
const names = ['Sarah', 'Mike', 'Emma', 'John', 'Laura'];
const cities = ['London', 'New York', 'Paris', 'Sydney', 'Berlin'];
const r = (a) => a[Math.floor(Math.random() * a.length)];
const tick = () => { m.textContent = r(names) + ' from ' + r(cities) + ' bought this ' + (1 + Math.floor(Math.random() * 59)) + ' min ago'; };
tick();
setInterval(tick, 5000);`
    }
  ]
});
})();
