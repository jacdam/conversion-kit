CL.element({
  id: 'announcement-bar',
  family: 'urgency',
  name: 'Announcement bar',
  summary: 'A thin full-width bar above the navigation carrying one message: an offer with a date, a free-shipping threshold or a risk reversal.',
  what: 'The announcement bar is the first line of every page, so it carries the one message that should follow the visitor across the site: the current offer and its end, the free-shipping threshold, or the guarantee. DTC brands use it for offer plus risk reversal (Ridge: "UP TO 49% OFF" with "99-DAY RISK-FREE TRIAL"; AG1: a 34 px green bar in the same green as the CTA).',
  use: [
    'A site-wide offer with a **real end date**, or a seasonal campaign that applies to every page.',
    'A **free-shipping threshold** you want visible from the home to the cart.',
    'A risk reversal that removes the main objection (trial length, free returns, guarantee), or a targeted message for a campaign, country or returning visitors.'
  ],
  avoid: [
    'Mobile pages where bar + cookie banner + double nav would push the headline below **Y 300** (ATF-004).',
    'Rotating five messages at once: the bar becomes noise that people stop reading (banner blindness).',
    'A message without an action or a fact ("Welcome to our store").'
  ],
  placement: 'Above the main nav, full width, **32–44 px** tall, one line. Hello Bar describes bars that persist in header or footer and follow the visitor. On mobile keep a single line; a bottom bar is an alternative when the top is crowded.',
  rules: [
    '**One message per bar.** If you rotate, at most 2–3 messages, each shown **≥ 5 s**, paused on hover, focus and tap, with a visible pause control.',
    'Height **32–44 px**, text **13–14 px**, contrast **≥ 4.5:1** against the fill. Use the brand or action colour (AG1 uses the CTA green).',
    'Offers carry their **absolute end**: "Black Friday: 25% off sitewide until Monday 1 Dec". An inline timer is optional, **14 px** tabular digits.',
    'Make it actionable: an inline link or a short CTA, with a tap area of **44 px** even if the bar looks thinner.',
    'If it closes, the close button has a **44 × 44 px** target and an `aria-label`, and the choice is remembered for the session.',
    'Free-shipping bars show the **exact remaining amount** from the real cart ("You are €12 away from free shipping") and switch to a confirmation when reached.',
    'Target by campaign, geo or returning visitors when the message differs (Hello Bar targeting); never show a code that does not work in the visitor country.'
  ],
  mistakes: [
    'Bar, cookie banner and sticky nav filling half the mobile viewport.',
    'Auto-rotation every 2 s with no way to stop it (fails WCAG 2.2.2 pause, stop, hide).',
    'An offer bar still live after the offer ended.',
    'Low-contrast text on a pastel brand colour.'
  ],
  dp: 'The bar itself is neutral; its message is not. A "sale ends tonight" bar that shows every night, or a countdown in the bar that restarts, is the fake-deadline pattern (Mathur 2019: 157 deceptive timers; DP-010, DP-011) and in the EU a UCPD Annex I point 7 practice, banned outright; the UK DMCC Act 2024 keeps it on the blacklist. A "−50%" bar must refer to a real prior price, the lowest in the last 30 days under the EU Omnibus rules. Hello Bar headline numbers ("Convert 83% more visitors") are vendor claims with no method: do not repeat them as evidence.',
  principles: [
    { id: 'AT-005', name: 'Banner blindness', grade: 'B', note: 'Bars that look like ads get skipped: keep it one message, brand-styled, actionable.' },
    { id: 'SC-012', name: 'Short deadlines beat long deadlines (Shu & Gneezy 2010)', grade: 'B' },
    { id: 'RR-013', name: 'Free shipping and the zero-price effect', grade: 'B' },
    { id: 'SC-035', name: 'Shipping cut-off ("Order within 2 h for delivery tomorrow")', grade: 'C' },
    { id: 'SC-045', name: 'Seasonal and calendar urgency', grade: 'B' }
  ],
  evidence: 'No verified A/B data on the bar itself: Hello Bar figures (83% more conversions, up to 63% less cart abandonment) are vendor claims without method (US-009). Observed practice: Ridge and AG1 both use the top bar for offer and risk reversal; AG1 bar is 34 px in the CTA colour (design/examples).',
  designRules: ['US-009', 'US-001', 'US-010', 'ATF-004'],
  sources: [
    { label: 'Hello Bar homepage (archive, Dec 2023)', url: 'https://web.archive.org/web/20231231150631/https://www.hellobar.com/' },
    { label: 'Aggarwal & Vaidyanathan 2003, Journal of Consumer Behaviour', url: 'https://doi.org/10.1002/cb.116' }
  ],
  checklist: [
    '**One message, 32–44 px, ≥ 4.5:1 contrast; any offer in it has a real end date and is removed when it ends.**',
    'Rotation ≥ 5 s with pause; close button 44 px with aria-label.',
    'On mobile the headline still starts above Y 300.'
  ],
  variants: [
    {
      id: 'announcement-bar-offer',
      name: 'Offer with date and link',
      note: 'The default: one sentence, the end date, an underlined link. AG1-style, the bar uses the CTA colour.',
      tags: ['DTC', 'e-commerce'],
      bleed: true,
      html: `
<div class="ab1" role="region" aria-label="Current offer">
  <p class="ab1-t">{{icon:tag}}<span><strong>Black Friday: 25% off sitewide</strong> until Monday 1 December</span> <a class="ab1-a" href="#">Shop the sale {{icon:arrow-right:regular}}</a></p>
</div>
<div class="ab1-nav" aria-hidden="true"><span class="cl-logo" data-style="4">Fjordline</span><i></i><i></i><i></i></div>`,
      css: `
.ab1{display:flex;justify-content:center;align-items:center;min-height:38px;padding:4px 16px;background:var(--accent);color:var(--accent-ink);text-align:center}
.ab1-t{margin:0;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;column-gap:10px;font-size:14px;line-height:1.35}
.ab1-t > .cl-icon,.ab1-a .cl-icon{font-size:16px;color:inherit}
.ab1-a{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:-3px 0;color:inherit;font-weight:700;text-underline-offset:3px}
.ab1-a:focus-visible{outline:2px solid currentColor;outline-offset:2px}
.ab1-nav{display:flex;align-items:center;gap:18px;padding:16px 24px;border-bottom:1px solid var(--line);background:var(--surface)}
.ab1-nav i{width:56px;height:8px;border-radius:var(--radius-pill);background:var(--surface-2)}
.ab1-nav i:first-of-type{margin-left:auto}`
    },
    {
      id: 'announcement-bar-shipping-progress',
      name: 'Free-shipping progress',
      note: 'Cart-aware bar: exact amount left, a thin progress line, and a confirmation state when reached. Try the buttons.',
      tags: ['e-commerce', 'cart', 'JS'],
      bleed: true,
      html: `
<div class="ab2">
  <p class="ab2-t" role="status" aria-live="polite">{{icon:truck}}<span class="ab2-msg"></span></p>
  <div class="ab2-track" aria-hidden="true"><span class="ab2-fill"></span></div>
</div>
<div class="ab2-demo">
  <span class="ab2-cart">{{icon:shopping-bag}}Cart: <b class="ab2-sum cl-tnum">€38.00</b></span>
  <button class="ab2-add" type="button">{{icon:plus}}Add socks (€12)</button>
  <button class="ab2-reset" type="button">{{icon:arrow-counter-clockwise}}Reset</button>
</div>`,
      css: `
.ab2{background:var(--ink);color:var(--paper)}
.ab2-t{margin:0;min-height:38px;display:flex;align-items:center;justify-content:center;gap:8px;padding:4px 16px;font-size:14px;text-align:center}
.ab2-t > .cl-icon{font-size:18px;color:inherit}
.ab2-t[data-done] > .cl-icon{color:var(--positive)}
.ab2-t b{font-variant-numeric:tabular-nums;font-weight:700}
.ab2-track{height:4px;background:color-mix(in oklch,var(--paper) 18%,var(--ink))}
.ab2-fill{display:block;height:100%;width:0;background:var(--positive);transition:width .5s var(--ease-out)}
.ab2-demo{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:16px 24px;font-size:14px;color:var(--ink-2)}
.ab2-cart{display:inline-flex;align-items:center;gap:6px}
.ab2-cart .cl-icon{font-size:17px}
.ab2-cart b{color:var(--ink)}
.ab2-add,.ab2-reset{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);cursor:pointer}
.ab2-add .cl-icon,.ab2-reset .cl-icon{font-size:16px}
.ab2-add:focus-visible,.ab2-reset:focus-visible{outline:3px solid var(--accent);outline-offset:2px}`,
      js: `
(() => {
  const bar = document.querySelector('.ab2');
  if (!bar) return;
  const demo = bar.nextElementSibling;
  const goal = 60;
  let cart = 38;
  const t = bar.querySelector('.ab2-msg'), p = bar.querySelector('.ab2-t'), fill = bar.querySelector('.ab2-fill'), sum = demo.querySelector('.ab2-sum');
  const eur = (n) => '€' + n.toFixed(2);
  const render = () => {
    const left = Math.max(0, goal - cart);
    t.innerHTML = left > 0 ? 'You are <b>' + eur(left) + '</b> away from free UK shipping' : 'You have free UK shipping on this order';
    p.toggleAttribute('data-done', left === 0);
    fill.style.width = Math.min(100, (cart / goal) * 100) + '%';
    sum.textContent = eur(cart);
  };
  demo.querySelector('.ab2-add').addEventListener('click', () => { cart += 12; render(); });
  demo.querySelector('.ab2-reset').addEventListener('click', () => { cart = 38; render(); });
  render();
})();`
    },
    {
      id: 'announcement-bar-countdown',
      name: 'Sale bar with inline countdown',
      note: 'Mattress Firm-style flash-sale header: offer, absolute end and a 14 px tabular timer in one line.',
      tags: ['e-commerce', 'sale', 'JS'],
      bleed: true,
      html: `
<div class="ab3 cl-glow">
  <p class="ab3-t">{{icon:lightning}}<strong>Cyber Monday: €200 off every Nordbed mattress</strong><span class="ab3-sep" aria-hidden="true">·</span><span>Ends tonight 23:59 CET</span><span class="ab3-clock" aria-hidden="true">{{icon:timer}}<span class="ab3-n cl-tnum">00:00:00</span></span><a class="ab3-a" href="#">See mattresses {{icon:arrow-right:regular}}</a></p>
</div>`,
      css: `
.ab3{background-color:var(--danger);color:#fff}
[data-theme="dark"] .ab3{background-color:color-mix(in oklch,var(--danger) 52%,black)}
.ab3-t > .cl-icon,.ab3-a .cl-icon{font-size:16px;color:inherit}
.ab3-t{margin:0;display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:40px;padding:4px 16px;font-size:14px;text-align:center}
.ab3-sep{opacity:.9}
.ab3-clock{display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:var(--radius-s);background:oklch(0% 0 0 / .25);font:var(--display-weight) 15px/1.4 var(--font-display)}
.ab3-clock .cl-icon{font-size:15px;color:inherit}
.ab3-a{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:-6px 0;color:#fff;font-weight:700;text-underline-offset:3px}
.ab3-a:focus-visible{outline:2px solid #fff;outline-offset:2px}
@media (max-width:560px){.ab3-sep{display:none}}`,
      js: `
(() => {
  document.querySelectorAll('.ab3').forEach((root) => {
    // Demo: tonight 23:59 local. Production: the fixed sale end from the server; remove the bar at zero.
    const d = new Date(); d.setHours(23, 59, 0, 0);
    const c = root.querySelector('.ab3-n');
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      const s = Math.max(0, Math.floor((d - Date.now()) / 1000));
      c.textContent = pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60);
      if (!s) { clearInterval(t); root.hidden = true; }
    };
    const t = setInterval(tick, 1000);
    tick();
  });
})();`
    },
    {
      id: 'announcement-bar-rotating',
      name: 'Rotating messages with pause',
      note: 'Three messages, 6 s each, paused on hover and focus, with a real pause button (WCAG 2.2.2). The Ridge pattern on mobile.',
      tags: ['DTC', 'mobile', 'JS'],
      bleed: true,
      html: `
<div class="ab4" role="region" aria-label="Store announcements">
  <button class="ab4-prev" type="button" aria-label="Previous message">{{icon:caret-left}}</button>
  <ul class="ab4-list">
    <li class="ab4-msg ab4-on">{{icon:tag}}Up to 40% off wallets until 1 December</li>
    <li class="ab4-msg">{{icon:shield-check}}99-day risk-free trial on every order</li>
    <li class="ab4-msg">{{icon:truck}}Free shipping over $50 in the US and Canada</li>
  </ul>
  <button class="ab4-next" type="button" aria-label="Next message">{{icon:caret-right}}</button>
  <button class="ab4-pause" type="button" aria-pressed="false" aria-label="Pause rotation"><span class="ab4-ip">{{icon:pause:fill}}</span><span class="ab4-iy">{{icon:play:fill}}</span></button>
</div>`,
      css: `
.ab4{display:flex;align-items:center;justify-content:center;gap:4px;min-height:40px;padding:0 8px;background:var(--surface-2);color:var(--ink);border-bottom:1px solid var(--line)}
.ab4-list{position:relative;flex:0 1 460px;min-width:0;height:40px;margin:0;padding:0;list-style:none}
.ab4-msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;font-size:13px;font-weight:600;letter-spacing:.02em;text-align:center;opacity:0;transform:translateY(6px);transition:opacity .4s var(--ease-out),transform .4s var(--ease-out);pointer-events:none}
.ab4-msg .cl-icon{font-size:16px}
.ab4-on{opacity:1;transform:none;pointer-events:auto}
.ab4-prev,.ab4-next,.ab4-pause{flex:none;display:grid;place-items:center;width:44px;height:44px;margin:-2px 0;border:0;background:none;color:var(--ink-2);cursor:pointer;border-radius:var(--radius-s)}
.ab4-prev:hover,.ab4-next:hover,.ab4-pause:hover{color:var(--ink)}
.ab4-prev:focus-visible,.ab4-next:focus-visible,.ab4-pause:focus-visible{outline:2px solid var(--accent);outline-offset:-4px}
.ab4-prev .cl-icon,.ab4-next .cl-icon{font-size:16px;color:inherit}
.ab4-ip,.ab4-iy{display:grid;font-size:12px}
.ab4-ip .cl-icon,.ab4-iy .cl-icon{color:inherit}
.ab4-iy{display:none}
.ab4-pause[aria-pressed="true"] .ab4-ip{display:none}
.ab4-pause[aria-pressed="true"] .ab4-iy{display:grid}`,
      js: `
(() => {
  document.querySelectorAll('.ab4').forEach((root) => {
    const msgs = [...root.querySelectorAll('.ab4-msg')];
    const pauseBtn = root.querySelector('.ab4-pause');
    let i = 0, timer = null, userPaused = matchMedia('(prefers-reduced-motion: reduce)').matches, hover = false;
    const show = (n) => { msgs[i].classList.remove('ab4-on'); i = (n + msgs.length) % msgs.length; msgs[i].classList.add('ab4-on'); };
    const sync = () => {
      clearInterval(timer);
      pauseBtn.setAttribute('aria-pressed', String(userPaused));
      pauseBtn.setAttribute('aria-label', userPaused ? 'Resume rotation' : 'Pause rotation');
      if (!userPaused && !hover) timer = setInterval(() => show(i + 1), 6000);
    };
    root.addEventListener('mouseenter', () => { hover = true; sync(); });
    root.addEventListener('mouseleave', () => { hover = false; sync(); });
    root.addEventListener('focusin', () => { hover = true; sync(); });
    root.addEventListener('focusout', () => { hover = false; sync(); });
    root.querySelector('.ab4-prev').addEventListener('click', () => show(i - 1));
    root.querySelector('.ab4-next').addEventListener('click', () => show(i + 1));
    pauseBtn.addEventListener('click', () => { userPaused = !userPaused; sync(); });
    sync();
  });
})();`
    },
    {
      id: 'announcement-bar-dismissible',
      name: 'Dismissible with 44 px close',
      note: 'For SaaS sites: a product or pricing announcement the visitor can close; the close target is 44 px and the bar collapses.',
      tags: ['SaaS', 'B2B', 'JS'],
      bleed: true,
      html: `
<div class="ab5" role="region" aria-label="Announcement">
  <p class="ab5-t"><span class="ab5-new">{{icon:sparkle:fill}}New</span>Annual plans are 2 months free until 31 December. <a class="ab5-a" href="#">Compare plans {{icon:arrow-right:regular}}</a></p>
  <button class="ab5-x" type="button" aria-label="Dismiss announcement">{{icon:x}}</button>
</div>
<p class="ab5-gone" hidden>Bar dismissed for this session. <button class="ab5-back" type="button">Show it again</button></p>`,
      css: `
.ab5{position:relative;display:flex;align-items:center;justify-content:center;min-height:42px;padding:2px 52px;background:var(--accent-soft);color:var(--ink);border-bottom:1px solid var(--line)}
.ab5-t{margin:0;font-size:14px;text-align:center}
.ab5-new{display:inline-flex;align-items:center;gap:4px;margin-right:8px;padding:1px 7px;border-radius:var(--radius-pill);background:var(--accent);color:var(--accent-ink);font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;vertical-align:1px}
.ab5-new .cl-icon{font-size:11px;color:inherit}
.ab5-a .cl-icon{font-size:15px}
.ab5-x .cl-icon{font-size:18px;color:inherit}
.ab5-a{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:-8px 0;color:var(--ink);font-weight:700;text-underline-offset:3px}
.ab5-a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.ab5-x{position:absolute;right:2px;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:var(--radius-s);background:none;color:var(--ink-2);cursor:pointer}
.ab5-x:hover{color:var(--ink)}
.ab5-x:focus-visible{outline:2px solid var(--ink);outline-offset:-4px}
.ab5-gone{margin:0;padding:12px 24px;font-size:13px;color:var(--ink-2)}
.ab5-back{min-height:44px;padding:0 12px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);cursor:pointer}`,
      js: `
(() => {
  const bar = document.querySelector('.ab5');
  if (!bar) return;
  const gone = bar.nextElementSibling;
  // Production: remember the choice in sessionStorage so the bar stays closed while browsing.
  bar.querySelector('.ab5-x').addEventListener('click', () => { bar.hidden = true; gone.hidden = false; gone.querySelector('.ab5-back').focus(); });
  gone.querySelector('.ab5-back').addEventListener('click', () => { bar.hidden = false; gone.hidden = true; bar.querySelector('.ab5-x').focus(); });
})();`
    },
    {
      id: 'announcement-bar-dark-mono',
      name: 'Dark mono strip',
      note: 'A quiet black strip with small caps mono text, for premium fashion and design brands where a coloured bar would shout.',
      tags: ['fashion', 'premium', 'minimal'],
      bleed: true,
      html: `
<div class="ab6">
  <p class="ab6-t">{{icon:package}}Complimentary express delivery on orders over £150 <span class="ab6-rule" aria-hidden="true"></span> <a class="ab6-a" href="#">Details</a></p>
</div>`,
      css: `
.ab6{background:var(--ink);color:var(--paper)}
[data-theme="dark"] .ab6{background:color-mix(in oklch,var(--paper) 60%,black);color:var(--ink);border-bottom:1px solid var(--line)}
.ab6-t .cl-icon{font-size:15px;color:inherit;opacity:.85}
.ab6-rule{width:18px;height:1px;background:currentColor;opacity:.6}
.ab6-t{margin:0;display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;min-height:34px;padding:2px 16px;font:500 11.5px/1.4 var(--font-mono);letter-spacing:.14em;text-transform:uppercase;text-align:center}
.ab6-a{display:inline-flex;align-items:center;min-height:44px;margin:-6px 0;color:inherit;text-underline-offset:3px}
.ab6-a:focus-visible{outline:1px solid currentColor;outline-offset:2px}`
    },
    {
      id: 'announcement-bar-two-part',
      name: 'Two-part: offer + guarantee',
      note: 'Ridge pattern on desktop: the offer on the left, the risk reversal on the right, split by a rule; stacks on mobile.',
      tags: ['DTC', 'risk reversal'],
      bleed: true,
      html: `
<div class="ab7">
  <p class="ab7-l">{{icon:tag}}<span><strong>Up to 35% off</strong> carry-on luggage · until 2 December</span></p>
  <p class="ab7-r">{{icon:shield-check}}100-day trial · lifetime warranty</p>
</div>`,
      css: `
.ab7{display:grid;grid-template-columns:1fr 1fr;background:var(--ink);color:var(--paper)}
.ab7-l,.ab7-r{margin:0;display:flex;align-items:center;gap:8px;min-height:38px;padding:4px 20px;font-size:13.5px}
.ab7 .cl-icon{font-size:17px;color:inherit}
.ab7-l{justify-content:flex-end;border-right:1px solid color-mix(in oklch,var(--paper) 25%,var(--ink))}
.ab7-r{justify-content:flex-start;color:color-mix(in oklch,var(--paper) 85%,var(--ink))}
@media (max-width:620px){.ab7{grid-template-columns:1fr}.ab7-l,.ab7-r{justify-content:center;min-height:32px}.ab7-l{border-right:0;border-bottom:1px solid color-mix(in oklch,var(--paper) 25%,var(--ink))}}`
    },
    {
      id: 'announcement-bar-shipping-cutoff',
      name: 'Delivery cut-off',
      note: 'Calendar urgency without a sale: the order-by time for next-day or Christmas delivery, computed live (SC-035).',
      tags: ['e-commerce', 'seasonal', 'JS'],
      bleed: true,
      html: `
<div class="ab8">
  <span class="ab8-i">{{icon:truck}}</span>
  <p class="ab8-t">Order in the next <b class="ab8-n cl-tnum">…</b> for delivery <span class="ab8-day">tomorrow</span> with DPD Next Day</p>
</div>`,
      css: `
.ab8{display:flex;align-items:center;justify-content:center;gap:10px;min-height:40px;padding:4px 16px;background:var(--positive-soft);color:var(--ink);border-bottom:1px solid var(--line)}
.ab8-i{display:grid;flex:none;font-size:20px}
.ab8-i .cl-icon{color:var(--positive-ink)}
.ab8-t{margin:0;font-size:14px;text-align:center}
.ab8-n{font-weight:700}`,
      js: `
(() => {
  document.querySelectorAll('.ab8').forEach((root) => {
    // Cut-off at 15:00 local each weekday. Production: the carrier cut-off and working days from the server.
    const n = root.querySelector('.ab8-n'), day = root.querySelector('.ab8-day');
    const tick = () => {
      const now = new Date(), cut = new Date(now); cut.setHours(15, 0, 0, 0);
      if (now >= cut) { cut.setDate(cut.getDate() + 1); day.textContent = 'the day after tomorrow'; } else day.textContent = 'tomorrow';
      const m = Math.floor((cut - now) / 60000);
      n.textContent = Math.floor(m / 60) + ' h ' + (m % 60) + ' min';
    };
    setInterval(tick, 30000);
    tick();
  });
})();`
    },
    {
      id: 'announcement-bar-event',
      name: 'Event registration bar',
      note: 'For B2B and SaaS: a dated live event with a short CTA button inside the bar instead of a text link.',
      tags: ['B2B', 'webinar', 'SaaS'],
      bleed: true,
      html: `
<div class="ab9">
  <p class="ab9-t"><span class="cl-live ab9-dot" aria-hidden="true"></span>{{icon:video-camera}}<strong>Live, 3 Dec, 17:00 CET:</strong> how Ostra cut onboarding time by half with Fieldnote</p>
  <a class="cl-btn ab9-btn" href="#">Register free {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.ab9{display:flex;align-items:center;justify-content:center;gap:8px 16px;flex-wrap:wrap;min-height:44px;padding:4px 16px;background:var(--surface);color:var(--ink);border-bottom:1px solid var(--line)}
.ab9-t{margin:0;display:flex;align-items:center;gap:8px;font-size:14px;text-align:center}
.ab9-dot{background:var(--danger)}
.ab9-t > .cl-icon{font-size:17px}
.ab9-btn{min-height:44px;margin:-2px 0;padding:0 16px;font-size:13px}`
    },
    {
      id: 'announcement-bar-mobile-bottom',
      name: 'Bottom bar on mobile',
      note: 'When the top of the mobile viewport is already full (nav + search), the offer moves to a fixed bar at the bottom.',
      tags: ['mobile', 'e-commerce'],
      height: 440,
      html: `
<div class="ab10">
  <div class="ab10-nav" aria-hidden="true"><span class="cl-logo" data-style="8">loomhaus</span><i></i></div>
  <div class="ab10-page" aria-hidden="true"><div class="cl-photo ab10-hero">{{photo:s-living|Loomhaus wool throw on a sofa in a bright living room}}</div><i></i><i></i><i class="ab10-s"></i></div>
  <p class="ab10-bar">{{icon:arrow-counter-clockwise}}Free returns for 30 days <span aria-hidden="true">·</span> <a class="ab10-a" href="#">How it works {{icon:arrow-right:regular}}</a></p>
</div>`,
      css: `
.ab10{position:relative;max-width:390px;height:400px;margin:0 auto;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);overflow:hidden}
.ab10-nav{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid var(--line)}
.ab10-nav i{width:24px;height:14px;border-top:2px solid var(--ink-3);border-bottom:2px solid var(--ink-3)}
.ab10-page{padding:16px;display:grid;gap:10px}
.ab10-hero{aspect-ratio:auto;height:180px}
.ab10-page i{display:block;height:10px;border-radius:var(--radius-pill);background:var(--surface-2)}
.ab10-page .ab10-s{width:55%}
.ab10-bar{position:absolute;left:0;right:0;bottom:0;margin:0;display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:0 12px;background:var(--ink);color:var(--paper);font-size:13.5px}
.ab10-bar .cl-icon{font-size:16px;color:inherit}
.ab10-a{display:inline-flex;align-items:center;gap:4px;min-height:44px;color:inherit;font-weight:700;text-underline-offset:3px}
.ab10-a:focus-visible{outline:2px solid currentColor;outline-offset:2px}`
    }
  ]
});
