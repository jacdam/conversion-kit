CL.element({
  id: 'sticky-cta',
  family: 'cta',
  name: 'Sticky CTA bar',
  summary: 'A bar fixed to the bottom of the mobile screen (or a compact header / buy box on desktop) that keeps the primary action one tap away and opens it in place.',
  what: 'On long pages and product pages the hero button scrolls away long before the visitor is convinced. A sticky bar brings it back once the original CTA leaves the viewport, and, crucially, acts on the spot: it opens a drawer or bottom sheet with the options, instead of scrolling back up. In the Growth Rock test only the drawer version moved orders.',
  use: [
    'Mobile PDPs and long landing or sales pages where the CTA leaves the viewport after the hero.',
    'Desktop product and sales pages: sticky buy box beside the content, or a compact header with the CTA on the right.',
    'Local and urgent services where the conversion is a phone call (Call + Quote bar).'
  ],
  avoid: [
    'Short pages where the CTA is always visible: a second CTA on the same screen is noise.',
    'A business CTA that is not the visitor\'s next step ("Schedule a demo" on a blog post): it reads as a banner and gets ignored.',
    'When header + chat + cookie banner already take a quarter of the screen: remove something first.'
  ],
  placement: 'Mobile: bottom edge, **full width**, **64–80 px** total with `env(safe-area-inset-bottom)`, button **≥ 48 px**, appears when the hero CTA leaves the viewport, hides when the final CTA or footer is visible. Desktop: buy box **320–400 px** wide with `position: sticky; top: 80px`, or a header **56–64 px** tall with a **40–44 px** button.',
  rules: [
    'The tap **opens the action in place** (drawer / bottom sheet with options or form), it does not scroll to the original button: drawer **+5.2%** orders, scroll-to-button no significant change (Growth Rock).',
    'Show it only after the hero CTA has left the viewport (IntersectionObserver); hide it when the in-page CTA, the final CTA, the footer or the keyboard is visible.',
    'Total bar height **64–80 px**; button **≥ 48 px**; add `padding-bottom: env(safe-area-inset-bottom)`; solid background or a 1 px top border, no heavy blur.',
    'Content: price (16–18 px bold) on the left + button taking **60–70%** of the width on the right, or a full-width button with the price in the label ("Add · €34.90").',
    'Enter with one slide from the bottom in **200–250 ms**. That onset is the only motion: no pulse on top of it.',
    'All fixed elements together (header, bar, chat, cookie banner) stay under **25%** of the mobile viewport height.',
    'Same label and style as the hero CTA, so it reads as the same action.'
  ],
  mistakes: [
    'Bar visible from the first viewport on top of the hero CTA (two identical CTAs).',
    'Bar covering content or the cookie banner\'s Accept button.',
    'A 100+ px desktop sticky header with the full menu that eats the viewport.',
    'Sticky button that jumps back to the top of the page instead of opening the choice.'
  ],
  principles: [
    { id: 'AT-018', name: "Fitts's law (principle)", grade: 'B', note: 'Keep the target where the thumb already is.' },
    { id: 'AT-013', name: 'Motion and sudden onset', grade: 'B', note: 'The bar appearing at the right moment is the attention cue.' },
    { id: 'AT-005', name: 'Banner blindness', grade: 'B', note: 'A sticky with the wrong ask looks like an ad.' },
    { id: 'AF-013', name: 'Friction as a conversion killer', grade: 'C', note: 'Opening the choice in place removes the trip back up.' }
  ],
  evidence: 'Growth Rock (supplements, 14 days, > 3,000 orders per variant): mobile sticky that opens a drawer = **+5.2%** orders (98% sig.), sticky that scrolls to ATC = no significant change in orders; desktop sticky buy box = **+7.9%** orders (99% sig.). GoodUI #41 *Sticky Call To Action*: **29 tests**, the most replicated button pattern.',
  designRules: ['CTA-014', 'CTA-015', 'CTA-016', 'MO-003', 'MO-014', 'MO-015', 'VH-013'],
  sources: [
    { label: 'Growth Rock, Sticky add to cart button example', url: 'https://growthrock.co/sticky-add-to-cart-button-example/' },
    { label: 'GoodUI pattern #41, Sticky Call To Action', url: 'https://goodui.org/patterns/41/' },
    { label: 'Speero, Are sticky CTAs really that sticky?', url: 'https://speero.com/post/are-sticky-ctas-really-that-sticky-that-was-the-next-question-tacked-in-our-series-it-depends' }
  ],
  checklist: [
    '**Sticky tap opens a drawer or sheet in place; bar 64–80 px with safe-area, button ≥ 48 px.**',
    'Appears only after the hero CTA leaves the viewport, hides at the final CTA / footer / keyboard.',
    'All fixed elements together under 25% of the mobile viewport.'
  ],
  variants: [
    {
      id: 'sticky-cta-drawer',
      name: 'Mobile bar that opens a drawer',
      note: 'The Growth Rock winner: price + button in the bar, tap opens a bottom sheet with flavour and quantity, add to cart without leaving the spot.',
      tags: ['e-commerce', 'mobile', 'supplement'],
      height: 600,
      html: `
<div class="stc1">
  <div class="stc1-page" aria-hidden="true">
    <div class="cl-photo stc1-hero">{{photo:s-kitchen-after|Bright kitchen counter where the morning Daily Greens shake is mixed}}</div>
    <i></i><i></i><i class="stc1-s"></i><i></i><i></i><i class="stc1-s"></i><i></i>
  </div>
  <div class="stc1-bar">
    <div class="stc1-price"><b>$54</b><span>30 servings</span></div>
    <button class="cl-btn stc1-btn" type="button" aria-expanded="false" aria-controls="stc1-sheet">Choose my flavour {{icon:caret-right:regular}}</button>
  </div>
  <div class="stc1-scrim" hidden></div>
  <div class="stc1-sheet" id="stc1-sheet" role="dialog" aria-modal="true" aria-labelledby="stc1-t" hidden>
    <div class="stc1-head"><p id="stc1-t">Daily Greens · 30 servings</p><button class="stc1-x" type="button" aria-label="Close">{{icon:x:regular}}</button></div>
    <fieldset class="stc1-opts"><legend class="cl-sr">Flavour</legend>
      <label><input type="radio" name="stc1f" checked> Original</label>
      <label><input type="radio" name="stc1f"> Mint</label>
      <label><input type="radio" name="stc1f"> Berry</label>
    </fieldset>
    <button class="cl-btn stc1-add" type="button">{{icon:shopping-cart}}<span>Add to cart · $54</span></button>
    <p class="stc1-micro"><span>{{icon:truck}}Free US shipping</span><span>{{icon:shield-check}}60-day money-back</span></p>
  </div>
</div>`,
      css: `
.stc1{position:relative;max-width:390px;height:560px;margin-inline:auto;overflow:hidden;border:1px solid var(--line);border-radius:28px;background:var(--paper)}
.stc1-page{display:grid;gap:10px;padding:16px 16px 100px}
.stc1-hero{aspect-ratio:4/3;border-radius:var(--radius-m)}
.stc1-page i{display:block;height:10px;border-radius:5px;background:var(--surface-2)}
.stc1-page i.stc1-s{width:60%}
.stc1-bar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:var(--surface)}
.stc1-price{display:grid;flex:1;line-height:1.15}
.stc1-price b{font:var(--display-weight) 18px/1.1 var(--font-display);color:var(--ink)}
.stc1-price span{font-size:12px;color:var(--ink-2)}
.stc1-btn{flex:0 0 64%;min-height:50px;padding:0 16px}
.stc1-x:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.stc1-scrim{position:absolute;inset:0;background:oklch(15% 0.02 260 / .45)}
.stc1-sheet{position:absolute;left:0;right:0;bottom:0;display:grid;gap:12px;padding:12px 16px calc(16px + env(safe-area-inset-bottom));border-radius:20px 20px 0 0;background:var(--surface);box-shadow:var(--shadow-2);animation:stc1-up .24s var(--ease-out)}
.stc1-sheet[hidden],.stc1-scrim[hidden]{display:none}
.stc1-head{display:flex;align-items:center;justify-content:space-between}
.stc1-head p{margin:0;font:var(--display-weight) 16px/1.2 var(--font-display);color:var(--ink)}
.stc1-x{display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:var(--surface-2);color:var(--ink);cursor:pointer}
.stc1-x .cl-icon{font-size:18px;color:inherit}
.stc1-opts{display:grid;gap:8px;margin:0;padding:0;border:0}
.stc1-opts label{display:flex;align-items:center;gap:10px;min-height:48px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-m);font-size:15px;color:var(--ink);cursor:pointer}
.stc1-opts label:has(input:checked){border-color:var(--hairline);box-shadow:inset 0 0 0 1px var(--hairline);background:var(--accent-soft)}
.stc1-opts input{accent-color:var(--accent);width:18px;height:18px}
.stc1-add{width:100%}
.stc1-micro{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin:0;font-size:13px;color:var(--ink-2);text-align:center}
.stc1-micro span{display:inline-flex;align-items:center;gap:6px}
.stc1-micro .cl-icon{font-size:15px}
@keyframes stc1-up{from{transform:translateY(100%)}to{transform:none}}`,
      js: `
var r = document.querySelector('.stc1');
if (!r) return;
var btn = r.querySelector('.stc1-btn'), sheet = r.querySelector('.stc1-sheet'), scrim = r.querySelector('.stc1-scrim');
function open() { sheet.hidden = false; scrim.hidden = false; btn.setAttribute('aria-expanded', 'true'); r.querySelector('.stc1-opts input:checked').focus(); }
function close() { sheet.hidden = true; scrim.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
btn.addEventListener('click', open);
r.querySelector('.stc1-x').addEventListener('click', close);
scrim.addEventListener('click', close);
sheet.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
r.querySelector('.stc1-add').addEventListener('click', function (e) { e.currentTarget.querySelector('span').textContent = 'Added · view cart'; });`
    },
    {
      id: 'sticky-cta-after-hero',
      name: 'Appears after the hero CTA',
      note: 'Scroll inside the phone: the bar slides in once the hero button leaves the view and hides again when the final CTA shows up.',
      tags: ['landing', 'mobile', 'SaaS'],
      height: 600,
      html: `
<div class="stc2">
  <div class="stc2-scroll" tabindex="0" aria-label="Demo page, scroll me">
    <header class="stc2-hero">
      <p class="stc2-h">Payroll for 5 to 50 people, done in <span class="cl-mark">10 minutes a month.</span></p>
      <a class="cl-btn stc2-cta stc2-top" href="#trial">Start my free month {{icon:arrow-right:regular}}</a>
      <p class="stc2-hint">Scroll down {{icon:arrow-down:regular}}</p>
    </header>
    <div class="stc2-body" aria-hidden="true"><i></i><i></i><i class="stc2-s"></i><i></i><i></i><i class="stc2-s"></i><i></i><i></i><i class="stc2-s"></i><i></i><i></i><i class="stc2-s"></i><i></i><i></i><i class="stc2-s"></i><i></i><i></i><i class="stc2-s"></i><i></i><i></i><i class="stc2-s"></i><i></i><i></i><i class="stc2-s"></i><i></i><i></i><i class="stc2-s"></i><i></i><i></i><i class="stc2-s"></i><i></i><i></i><i class="stc2-s"></i><i></i><i></i><i class="stc2-s"></i></div>
    <footer class="stc2-end">
      <p>Ready when you are.</p>
      <a class="cl-btn stc2-cta stc2-final" href="#trial">Start my free month {{icon:arrow-right:regular}}</a>
    </footer>
  </div>
  <div class="stc2-bar" aria-hidden="true">
    <a class="cl-btn stc2-cta" href="#trial" tabindex="-1">Start my free month {{icon:arrow-right:regular}}</a>
  </div>
</div>`,
      css: `
.stc2{position:relative;max-width:390px;height:560px;margin-inline:auto;overflow:hidden;border:1px solid var(--line);border-radius:28px;background:var(--paper)}
.stc2-scroll{height:100%;overflow-y:auto;overscroll-behavior:contain}
.stc2-scroll:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
.stc2-hero{display:grid;gap:14px;padding:28px 16px 20px;background:var(--surface-2)}
.stc2-h{margin:0;font:var(--display-weight) 26px/1.08 var(--font-display);letter-spacing:-.02em;color:var(--ink)}
.stc2-hint{display:flex;align-items:center;gap:6px;margin:0;font:500 12px/1 var(--font-mono);color:var(--ink-2)}
.stc2-hint .cl-icon{font-size:14px}
.stc2-cta{display:flex;width:100%}
.stc2-body{display:grid;gap:12px;padding:20px 16px}
.stc2-body i{display:block;height:10px;border-radius:5px;background:var(--surface-2)}
.stc2-body i.stc2-s{width:55%;margin-bottom:14px}
.stc2-end{display:grid;gap:12px;padding:24px 16px 40px;border-top:1px solid var(--line)}
.stc2-end p{margin:0;font:var(--display-weight) 20px/1.2 var(--font-display);color:var(--ink)}
.stc2-bar{position:absolute;left:0;right:0;bottom:0;padding:10px 14px calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:var(--surface);transform:translateY(110%);transition:transform .22s var(--ease-out)}
.stc2-bar.stc2-on{transform:none}`,
      js: `
var r = document.querySelector('.stc2');
if (!r || !('IntersectionObserver' in window)) return;
var sc = r.querySelector('.stc2-scroll'), bar = r.querySelector('.stc2-bar'), barLink = bar.querySelector('a');
var topOut = false, finalIn = false;
function upd() {
  var on = topOut && !finalIn;
  bar.classList.toggle('stc2-on', on);
  bar.setAttribute('aria-hidden', on ? 'false' : 'true');
  barLink.tabIndex = on ? 0 : -1;
}
new IntersectionObserver(function (es) { topOut = !es[0].isIntersecting; upd(); }, { root: sc }).observe(r.querySelector('.stc2-top'));
new IntersectionObserver(function (es) { finalIn = es[0].isIntersecting; upd(); }, { root: sc }).observe(r.querySelector('.stc2-final'));`
    },
    {
      id: 'sticky-cta-pdp-variant',
      name: 'PDP: selected size + price',
      note: 'Fashion PDP on mobile: the bar repeats the chosen size and the price, so the visitor confirms what goes in the bag without scrolling up.',
      tags: ['e-commerce', 'fashion', 'mobile'],
      height: 520,
      html: `
<div class="stc3">
  <div class="stc3-page" aria-hidden="true">
    <div class="cl-photo stc3-img">{{photo:f-man-7|Model wearing the merino crew jumper in grey}}</div>
    <i></i><i class="stc3-s"></i><i></i>
  </div>
  <div class="stc3-bar">
    <div class="stc3-sel">
      <span class="cl-avatar stc3-thumb">{{photo:f-man-7}}</span>
      <span><b>Merino crew · Size M</b><span class="stc3-p">£68 · <a href="#size">change</a></span></span>
    </div>
    <button class="cl-btn stc3-btn" type="button">{{icon:shopping-bag}}Add to bag</button>
  </div>
</div>`,
      css: `
.stc3{position:relative;max-width:390px;height:480px;margin-inline:auto;overflow:hidden;border:1px solid var(--line);border-radius:28px;background:var(--paper)}
.stc3-page{display:grid;gap:10px;padding:0 0 100px}
.stc3-img{aspect-ratio:4/5;border-radius:0}
.stc3-page i{display:block;height:10px;margin:0 16px;border-radius:5px;background:var(--surface-2)}
.stc3-page i.stc3-s{width:50%}
.stc3-bar{position:absolute;left:0;right:0;bottom:0;display:grid;gap:10px;padding:10px 14px calc(12px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:var(--surface)}
.stc3-sel{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--ink)}
.stc3-sel>span:last-child{display:grid;line-height:1.3}
.stc3-thumb{--size:40px;border-radius:var(--radius-s)}
.stc3-p{color:var(--ink-2)}
.stc3-p a{display:inline-flex;align-items:center;min-height:44px;margin:-10px 0;padding:0 6px;color:var(--ink);text-underline-offset:3px}
.stc3-btn{width:100%;min-height:50px;letter-spacing:.04em}`
    },
    {
      id: 'sticky-cta-rating',
      name: 'Bar with rating',
      note: 'For DTC landings where the proof is the strongest argument: stars and count on the left, button on the right, still within 72 px.',
      tags: ['DTC', 'mobile', 'skincare'],
      height: 460,
      html: `
<div class="stc4">
  <div class="stc4-page" aria-hidden="true"><div class="cl-product stc4-img">{{photo:p-serum|Facial serum bottle}}</div><i></i><i></i><i class="stc4-s"></i><i></i><i></i><i class="stc4-s"></i><i></i><i></i></div>
  <div class="stc4-bar">
    <a class="stc4-proof" href="#reviews"><span class="cl-stars" style="--rating:4.7" role="img" aria-label="Rated 4.7 out of 5"></span><span><b>4.7</b> (5,214)</span></a>
    <a class="cl-btn stc4-btn" href="#buy">Get mine · €29 {{icon:arrow-right:regular}}</a>
  </div>
</div>`,
      css: `
.stc4{position:relative;max-width:390px;height:420px;margin-inline:auto;overflow:hidden;border:1px solid var(--line);border-radius:28px;background:var(--paper)}
.stc4-page{display:grid;gap:12px;padding:20px 16px 100px}
.stc4-img{aspect-ratio:16/10;margin-bottom:6px}
.stc4-page i{display:block;height:10px;border-radius:5px;background:var(--surface-2)}
.stc4-page i.stc4-s{width:60%;margin-bottom:12px}
.stc4-bar{position:absolute;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:10px;padding:8px 8px 8px 14px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);box-shadow:var(--shadow-2)}
.stc4-proof{display:grid;flex:1;gap:2px;min-height:44px;align-content:center;font-size:13px;color:var(--ink-2);text-decoration:none}
.stc4-proof b{color:var(--ink)}
.stc4 .cl-stars{--star-size:14px}
.stc4-btn{flex:0 0 58%;min-height:50px;padding:0 14px}
.stc4-proof:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'sticky-cta-countdown',
      name: 'Bar with real deadline',
      note: 'Live workshop: the countdown runs to the actual start time and the bar says when it is, not just "hurry". Seats come from the real registration count.',
      tags: ['webinar', 'course', 'mobile'],
      height: 460,
      html: `
<div class="stc5">
  <div class="stc5-page" aria-hidden="true"><i></i><i class="stc5-s"></i><i></i><i></i><i class="stc5-s"></i><i></i><i></i></div>
  <div class="stc5-bar cl-glow">
    <div class="stc5-time" role="timer" aria-live="off">
      <span class="stc5-k">{{icon:video-camera}}<span class="stc5-kt">Live Thu 20 Nov, 6 pm GMT</span></span>
      <span class="stc5-c cl-tnum" aria-label="Starts in">--:--:--</span>
    </div>
    <a class="cl-btn stc5-btn" href="#register">{{icon:calendar-check}}<span>Save my seat</span></a>
  </div>
</div>`,
      css: `
.stc5{position:relative;max-width:390px;height:420px;margin-inline:auto;overflow:hidden;border:1px solid var(--line);border-radius:28px;background:var(--paper)}
.stc5-page{display:grid;gap:12px;padding:20px 16px 100px}
.stc5-page i{display:block;height:10px;border-radius:5px;background:var(--surface-2)}
.stc5-page i.stc5-s{width:55%;margin-bottom:12px}
.stc5-bar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:var(--ink);color:var(--paper)}
.stc5-time{display:grid;flex:1;gap:2px}
.stc5-k{display:flex;align-items:center;gap:6px;font-size:12px;color:color-mix(in oklch,var(--paper) 80%,transparent)}
.stc5-k .cl-icon{font-size:15px;color:inherit}
.stc5-c{font:600 20px/1 var(--font-mono);color:var(--paper)}
.stc5-btn{flex:0 0 54%;min-height:50px;padding:0 14px;background:var(--paper);color:var(--ink);box-shadow:none}
.stc5-btn:hover{background:var(--surface-2)}
.stc5-btn:focus-visible{outline:2px solid var(--paper);outline-offset:2px}`,
      js: `
var r = document.querySelector('.stc5');
if (!r) return;
var el = r.querySelector('.stc5-c');
// Demo: deadline relative to now. Production uses the fixed real start time of the event.
var end = Date.now() + (26 * 3600 + 14 * 60 + 9) * 1000;
function pad(n) { return String(n).padStart(2, '0'); }
function tick() {
  var s = Math.max(0, Math.floor((end - Date.now()) / 1000));
  el.textContent = pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60);
  if (s === 0) { r.querySelector('.stc5-kt').textContent = 'Live now'; r.querySelector('.stc5-btn span').textContent = 'Join the workshop'; return; }
  setTimeout(tick, 1000);
}
tick();`
    },
    {
      id: 'sticky-cta-call',
      name: 'Local: Call + Quote',
      note: 'Emergency plumber: two half-width buttons, call as the filled primary because the phone is the goal, answer hours under the bar.',
      tags: ['local', 'trades', 'mobile'],
      height: 460,
      html: `
<div class="stc6">
  <div class="stc6-page" aria-hidden="true"><div class="cl-photo stc6-img">{{photo:s-plumber|Plumber repairing a pipe under a sink}}</div><i></i><i class="stc6-s"></i><i></i><i></i><i class="stc6-s"></i><i></i></div>
  <div class="stc6-bar">
    <div class="stc6-row">
      <a class="cl-btn stc6-call" href="tel:+441134960321">{{icon:phone-call}}Call now</a>
      <a class="cl-btn is-ghost stc6-quote" href="#quote">{{icon:file-text}}Free quote</a>
    </div>
    <p class="stc6-hours"><span class="cl-live" aria-hidden="true"></span>Answering now · 24/7 across Leeds</p>
  </div>
</div>`,
      css: `
.stc6{position:relative;max-width:390px;height:420px;margin-inline:auto;overflow:hidden;border:1px solid var(--line);border-radius:28px;background:var(--paper)}
.stc6-page{display:grid;gap:12px;padding:20px 16px 120px}
.stc6-img{aspect-ratio:16/10;margin-bottom:6px}
.stc6-page i{display:block;height:10px;border-radius:5px;background:var(--surface-2)}
.stc6-page i.stc6-s{width:55%;margin-bottom:12px}
.stc6-bar{position:absolute;left:0;right:0;bottom:0;display:grid;gap:6px;padding:10px 12px calc(8px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:var(--surface)}
.stc6-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.stc6-call,.stc6-quote{min-height:50px;padding:0 12px}
.stc6-quote .cl-icon{color:inherit}
.stc6-hours{display:flex;align-items:center;justify-content:center;gap:6px;margin:0;font-size:12px;color:var(--ink-2)}`
    },
    {
      id: 'sticky-cta-desktop-header',
      name: 'Desktop compact header',
      note: 'Editorial sales page: after the hero, a 56 px header slides down with only the product name and the primary button on the right. Scroll the frame.',
      tags: ['desktop', 'sales page', 'SaaS'],
      height: 520,
      html: `
<div class="stc7">
  <div class="stc7-bar" aria-hidden="true">
    <span class="stc7-name"><span class="cl-icon-tile is-solid stc7-mk">{{icon:calendar-blank}}</span>Fieldbook <span>· Field-service scheduling</span></span>
    <a class="cl-btn stc7-btn" href="#demo" tabindex="-1">Book my demo {{icon:arrow-right:regular}}</a>
  </div>
  <div class="stc7-scroll" tabindex="0" aria-label="Demo page, scroll me">
    <header class="stc7-hero">
      <p class="stc7-h">Every technician, every job, <span class="cl-mark">one screen.</span></p>
      <a class="cl-btn stc7-btn stc7-top" href="#demo">{{icon:calendar-check}}Book my demo {{icon:arrow-right:regular}}</a>
      <p class="stc7-hint">Scroll inside this frame {{icon:arrow-down:regular}}</p>
    </header>
    <div class="stc7-body" aria-hidden="true"><i></i><i></i><i class="stc7-s"></i><i></i><i></i><i></i><i class="stc7-s"></i><i></i><i></i><i></i><i class="stc7-s"></i><i></i><i></i><i></i><i class="stc7-s"></i></div>
  </div>
</div>`,
      css: `
.stc7{position:relative;height:480px;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--paper)}
.stc7-scroll{height:100%;overflow-y:auto;overscroll-behavior:contain}
.stc7-scroll:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
.stc7-hero{display:grid;gap:16px;justify-items:start;padding:clamp(28px,5vw,56px) clamp(16px,4vw,48px);background:var(--surface-2)}
.stc7-h{margin:0;max-width:18ch;font:var(--display-weight) clamp(28px,4vw,46px)/1.02 var(--font-display);letter-spacing:-.03em;color:var(--ink)}
.stc7-hint{display:flex;align-items:center;gap:6px;margin:0;font:500 12px/1 var(--font-mono);color:var(--ink-2)}
.stc7-hint .cl-icon{font-size:14px}
.stc7-btn{min-height:44px;padding:0 20px;font-size:15px;white-space:nowrap}
.stc7-top{min-height:52px;padding:0 28px;font-size:16px}
.stc7-body{display:grid;gap:12px;max-width:720px;padding:28px clamp(16px,4vw,48px)}
.stc7-body i{display:block;height:10px;border-radius:5px;background:var(--surface-2)}
.stc7-body i.stc7-s{width:50%;margin-bottom:16px}
.stc7-bar{position:absolute;z-index:1;top:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;gap:12px;height:60px;padding:0 clamp(12px,3vw,32px);border-bottom:1px solid var(--line);background:var(--surface);transform:translateY(-105%);transition:transform .22s var(--ease-out)}
.stc7-bar.stc7-on{transform:none}
.stc7-mk{width:32px;height:32px;margin-right:10px;vertical-align:middle;font-size:12px}
.stc7-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:var(--display-weight) 15px/1 var(--font-display);color:var(--ink)}
.stc7-name > span:last-child{font:400 14px/1 var(--font-text);color:var(--ink-2)}
@media (max-width:520px){.stc7-name > span:last-child{display:none}}`,
      js: `
var r = document.querySelector('.stc7');
if (!r || !('IntersectionObserver' in window)) return;
var bar = r.querySelector('.stc7-bar'), link = bar.querySelector('a');
new IntersectionObserver(function (es) {
  var on = !es[0].isIntersecting;
  bar.classList.toggle('stc7-on', on);
  bar.setAttribute('aria-hidden', on ? 'false' : 'true');
  link.tabIndex = on ? 0 : -1;
}, { root: r.querySelector('.stc7-scroll') }).observe(r.querySelector('.stc7-top'));`
    },
    {
      id: 'sticky-cta-buy-box',
      name: 'Desktop sticky buy box',
      note: 'Growth Rock desktop winner: the buy box stays beside the long description (position: sticky; top) while the left column scrolls. Scroll the frame.',
      tags: ['desktop', 'e-commerce', 'PDP'],
      height: 540,
      html: `
<div class="stc8">
  <div class="stc8-scroll" tabindex="0" aria-label="Demo product page, scroll me">
    <div class="stc8-grid">
      <div class="stc8-main" aria-hidden="true">
        <div class="cl-photo stc8-img">{{photo:p-coffee|Ceramic pour-over set brewing coffee}}</div>
        <i></i><i></i><i class="stc8-s"></i><i></i><i></i><i class="stc8-s"></i><i></i><i></i><i></i><i class="stc8-s"></i><i></i><i></i><i class="stc8-s"></i><i></i><i></i>
      </div>
      <aside class="stc8-box cl-spot" aria-label="Buy box">
        <p class="stc8-name">Ceramic pour-over set</p>
        <p class="stc8-rate"><span class="cl-stars" style="--rating:4.6" role="img" aria-label="Rated 4.6 out of 5"></span> 4.6 (812)</p>
        <p class="stc8-price">€72</p>
        <label class="stc8-l" for="stc8-c">Glaze</label>
        <select class="stc8-sel" id="stc8-c"><option>Sand</option><option>Moss</option><option>Charcoal</option></select>
        <button class="cl-btn stc8-btn" type="button">{{icon:shopping-cart}}Add to cart</button>
        <p class="stc8-micro"><span>{{icon:truck}}Ships Monday</span><span>{{icon:arrow-counter-clockwise}}30-day returns</span></p>
      </aside>
    </div>
  </div>
</div>`,
      css: `
.stc8{height:500px;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--paper)}
.stc8-scroll{height:100%;overflow-y:auto;overscroll-behavior:contain}
.stc8-scroll:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
.stc8-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,340px);gap:28px;align-items:start;padding:20px}
.stc8-main{display:grid;gap:12px}
.stc8-img{aspect-ratio:4/3}
.stc8-main i{display:block;height:10px;border-radius:5px;background:var(--surface-2)}
.stc8-main i.stc8-s{width:55%;margin-bottom:12px}
.stc8-box{position:sticky;top:16px;display:grid;gap:8px;padding:18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.stc8-name{margin:0;font:var(--display-weight) 18px/1.2 var(--font-display);color:var(--ink)}
.stc8-rate{display:flex;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.stc8 .cl-stars{--star-size:14px}
.stc8-price{margin:4px 0;font:var(--display-weight) 26px/1 var(--font-display);color:var(--ink)}
.stc8-l{font:600 13px/1 var(--font-text);color:var(--ink)}
.stc8-sel{min-height:46px;padding:0 10px;border:1px solid var(--hairline);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);font:inherit}
.stc8-btn{width:100%;min-height:50px;margin-top:6px}
.stc8-sel:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.stc8-micro{display:flex;flex-wrap:wrap;gap:4px 14px;margin:0;font-size:13px;color:var(--ink-2)}
.stc8-micro span{display:inline-flex;align-items:center;gap:6px}
.stc8-micro .cl-icon{font-size:15px}
@media (max-width:640px){.stc8-grid{grid-template-columns:1fr}.stc8-box{position:static}}`
    },
    {
      id: 'sticky-cta-booking-sheet',
      name: 'Service: book the call in a sheet',
      note: 'B2B consulting on mobile: "Book my call" opens a calendar sheet with the next free slots, so the booking happens without leaving the case study.',
      tags: ['consulting', 'B2B', 'mobile'],
      height: 600,
      html: `
<div class="stc9">
  <div class="stc9-page" aria-hidden="true"><div class="cl-photo stc9-img">{{photo:s-meeting|Workshop session from the case study}}</div><i></i><i></i><i class="stc9-s"></i><i></i><i></i><i class="stc9-s"></i><i></i><i></i><i class="stc9-s"></i></div>
  <div class="stc9-bar">
    <span class="cl-avatar stc9-av">{{photo:f-woman-6|Ines Vidal, consultant}}</span>
    <span class="stc9-who"><b>Ines Vidal</b><span>{{icon:clock}} Free 20-min call</span></span>
    <button class="cl-btn stc9-btn" type="button" aria-expanded="false" aria-controls="stc9-sheet">{{icon:calendar-check}}Book my call</button>
  </div>
  <div class="stc9-sheet" id="stc9-sheet" role="dialog" aria-modal="true" aria-labelledby="stc9-t" hidden>
    <div class="stc9-head"><p id="stc9-t">Pick a time · Europe/Madrid</p><button class="stc9-x" type="button" aria-label="Close">{{icon:x:regular}}</button></div>
    <div class="stc9-slots">
      <button type="button">Tue 18 · 10:00</button><button type="button">Tue 18 · 15:30</button>
      <button type="button">Wed 19 · 09:00</button><button type="button">Thu 20 · 12:00</button>
    </div>
    <p class="stc9-done" role="status" aria-live="polite"></p>
  </div>
</div>`,
      css: `
.stc9{position:relative;max-width:390px;height:560px;margin-inline:auto;overflow:hidden;border:1px solid var(--line);border-radius:28px;background:var(--paper)}
.stc9-page{display:grid;gap:12px;padding:20px 16px 100px}
.stc9-img{aspect-ratio:16/10;margin-bottom:6px}
.stc9-page i{display:block;height:10px;border-radius:5px;background:var(--surface-2)}
.stc9-page i.stc9-s{width:55%;margin-bottom:12px}
.stc9-bar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:var(--surface)}
.stc9-who{display:grid;flex:1;min-width:0;font-size:12px;line-height:1.25;color:var(--ink-2)}
.stc9-av{--size:44px}
.stc9-who b{font-size:14px;color:var(--ink)}
.stc9-who .cl-icon{font-size:13px}
.stc9-btn{flex:0 0 auto;min-height:50px;padding:0 18px}
.stc9-x:focus-visible,.stc9-slots button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.stc9-sheet{position:absolute;left:0;right:0;bottom:0;display:grid;gap:12px;padding:12px 16px calc(16px + env(safe-area-inset-bottom));border-radius:20px 20px 0 0;background:var(--surface);box-shadow:var(--shadow-2);animation:stc9-up .24s var(--ease-out)}
.stc9-sheet[hidden]{display:none}
.stc9-head{display:flex;align-items:center;justify-content:space-between}
.stc9-head p{margin:0;font:var(--display-weight) 16px/1.2 var(--font-display);color:var(--ink)}
.stc9-x{display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:var(--surface-2);color:var(--ink);cursor:pointer}
.stc9-x .cl-icon{font-size:18px;color:inherit}
.stc9-slots{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.stc9-slots button{min-height:48px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--paper);color:var(--ink);font:600 14px/1 var(--font-text);cursor:pointer}
.stc9-slots button:hover{border-color:var(--hairline);background:var(--accent-soft)}
.stc9-done{margin:0;min-height:18px;font-size:14px;color:var(--ink)}
@keyframes stc9-up{from{transform:translateY(100%)}to{transform:none}}`,
      js: `
var r = document.querySelector('.stc9');
if (!r) return;
var btn = r.querySelector('.stc9-btn'), sheet = r.querySelector('.stc9-sheet'), done = r.querySelector('.stc9-done');
function close() { sheet.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
btn.addEventListener('click', function () { sheet.hidden = false; done.textContent = ''; btn.setAttribute('aria-expanded', 'true'); r.querySelector('.stc9-slots button').focus(); });
r.querySelector('.stc9-x').addEventListener('click', close);
sheet.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
r.querySelectorAll('.stc9-slots button').forEach(function (b) {
  b.addEventListener('click', function () { done.textContent = 'Booked: ' + b.textContent + '. Invite sent to your email.'; });
});`
    },
    {
      id: 'sticky-cta-hotel',
      name: 'Hotel: dates + nightly rate',
      note: 'Direct-booking hotel on mobile: the bar carries the chosen dates and total, the button opens availability. Rate shown with taxes included.',
      tags: ['hospitality', 'mobile', 'booking'],
      height: 460,
      html: `
<div class="stc10">
  <div class="stc10-page" aria-hidden="true">
    <div class="cl-photo stc10-img" data-label="Lake-view double">{{photo:s-hotel|Lake-view double room with linen bedding}}</div>
    <i></i><i class="stc10-s"></i><i></i>
  </div>
  <div class="stc10-bar">
    <a class="stc10-dates" href="#dates">{{icon:calendar-blank}}<span><b>12–15 Dec · 3 nights</b><span>€486 total, taxes incl.</span></span></a>
    <a class="cl-btn stc10-btn" href="#availability">Reserve {{icon:arrow-right:regular}}</a>
  </div>
</div>`,
      css: `
.stc10{position:relative;max-width:390px;height:420px;margin-inline:auto;overflow:hidden;border:1px solid var(--line);border-radius:28px;background:var(--paper)}
.stc10-page{display:grid;gap:10px;padding:0 0 100px}
.stc10-img{aspect-ratio:4/3;border-radius:0}
.stc10-page i{display:block;height:10px;margin:0 16px;border-radius:5px;background:var(--surface-2)}
.stc10-page i.stc10-s{width:50%}
.stc10-bar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--line);background:var(--surface)}
.stc10-dates{display:flex;align-items:center;gap:10px;flex:1;min-width:0;min-height:44px;font-size:13px;line-height:1.3;color:var(--ink-2);text-decoration:none}
.stc10-dates > span{display:grid;min-width:0}
.stc10-dates > .cl-icon{font-size:22px}
.stc10-dates b{font-size:14px;color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.stc10-btn{flex:0 0 40%;min-height:50px;padding:0 14px}
.stc10-dates:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    }
  ]
});
