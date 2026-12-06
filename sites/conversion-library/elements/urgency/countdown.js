CL.element({
  id: 'countdown',
  family: 'urgency',
  name: 'Countdown timer',
  summary: 'A ticking timer to a fixed, real deadline, placed right next to the CTA it puts a clock on.',
  what: 'A countdown turns "limited time" into a date the visitor can see run out. Short, named windows accelerate the purchase and cut the search for other offers (Aggarwal & Vaidyanathan 2003). It only works, and is only legal, when the deadline is real and the offer actually ends at zero.',
  use: [
    'There is a **real, fixed deadline**: launch price ending, cart close of a cohort, a sale that stops on a date, early-bird tickets.',
    'Next to the primary CTA and, on long pages, in a sticky bar so the clock stays visible near a button.',
    'Automated funnels with a **per-lead deadline** that is enforced on page and email alike (US-003).'
  ],
  avoid: [
    'The price or offer is not time-limited: a timer on a permanent price is exactly what the Booking.com undertakings forbid (para 21).',
    'Subscriptions and considered B2B purchases: scarcity plus time did not raise acceptance for a subscription (Luguri & Strahilevitz 2021, US-015).',
    'You cannot switch the page to an "offer ended" state at zero. Without that, do not ship a timer.'
  ],
  placement: 'Within **8–24 px** of the CTA, in the same visual block (US-001, US-014). On long pages repeat it in a fixed bar: Marcus Taylor found "fixed position worked best". Never only in the header or footer, far from every button.',
  rules: [
    'State the reason and the **absolute date** above the digits: "Launch price ends Sunday 30 November at 23:59 CET". The timer supports the date, it never replaces it.',
    'Digits **20–32 px** next to the CTA, **14–16 px** in a bar, with `font-variant-numeric: tabular-nums` so the width never jumps; unit labels **10–12 px** under the digits.',
    'Show seconds only in the **last 24 hours**; before that, days : hours : minutes is enough and less noisy.',
    'Name the window in words, not "limited time": "48 hours", "until midnight", "today". On low-emotion topics "today" beat "now" (Taylor: CTR 0.77% control, **3.94%** with "today").',
    'At zero the timer becomes **"Offer ended"** and the offer CTA is disabled or changes destination. The server removes the offer, not only the widget.',
    'Accessibility: the ticking digits are `aria-hidden="true"`; a static text next to them carries the deadline ("Ends 30 November"). No `aria-live` announcing every second; no flip animation under `prefers-reduced-motion`.',
    'Compute the remaining time from a **server deadline**, not from page load, so every device and every reload shows the same end.',
    'One timer per CTA block. Two clocks with different ends on the same page read as fake.'
  ],
  mistakes: [
    'Timer in the footer or the header while the CTA is three screens away.',
    'Timer that reaches zero and the page stays the same, or restarts on reload.',
    '"Limited time only" with no date anywhere (88 instances on 84 sites in Mathur 2019).',
    'Heavy plugin scripts: Taylor recommends a small hand-written script for speed.'
  ],
  dp: 'The line is the deadline. A timer to a **fixed date that really ends the offer** is legitimate. A timer that **restarts on reload or at zero**, or whose offer is **still available after zero**, is a fake countdown: Mathur 2019 found **157** of them on **140** sites, and DP-010 lists it as a catalogued dark pattern. In the EU, falsely stating that an offer is available only for a very limited time to force an immediate decision is on the UCPD Annex I blacklist (point 7): banned in every case, no impact test needed. The UK DMCC Act 2024 keeps the same blacklist and lets the CMA fine directly; the FTC treats it as deception. Booking.com undertakings para 21: no countdown or graphic implying a deadline on a price that is not time-limited. Per-visitor evergreen deadlines (US-003) are defensible only when each person has one deadline, the same in email and page, and the offer disappears for them afterwards.',
  principles: [
    { id: 'SC-016', name: 'Real countdown timer', grade: 'C', note: 'Taylor: CTA with a limited-offer sign and countdown next to it, +147% (single test, no statistics).' },
    { id: 'SC-012', name: 'Short deadlines beat long deadlines (Shu & Gneezy 2010)', grade: 'B', note: 'Long windows invite procrastination and lower total redemption.' },
    { id: 'SC-013', name: 'Deadline effect: the spike before the close', grade: 'B', note: 'Coupon redemptions show a second peak just before expiry (Inman & McAlister 1994).' },
    { id: 'SC-043', name: 'Urgency words in copy ("today", "now")', grade: 'C' },
    { id: 'SC-017', name: 'Per-user evergreen countdown (Deadline Funnel)', grade: 'D' },
    { id: 'DP-010', name: 'Fake or resetting countdown timer', grade: 'B', note: 'Mathur 2019: 157 deceptive timers on 140 sites.' }
  ],
  evidence: 'Marcus Taylor (ConversionXL 2014): fixed-position timers near the CTA worked best; a CTA with a countdown beside it **+147%** (single test). Aggarwal & Vaidyanathan 2003: short promotions accelerate purchase and reduce search for alternatives. Mathur 2019: **393** countdowns on 361 sites, **157** deceptive.',
  designRules: ['US-001', 'US-002', 'US-003', 'US-014', 'US-017'],
  sources: [
    { label: 'Marcus Taylor, How creating a sense of urgency helped me increase sales by 332% (ConversionXL 2014, archive)', url: 'https://web.archive.org/web/20180201191155/https://conversionxl.com/blog/creating-urgency/' },
    { label: 'Aggarwal & Vaidyanathan 2003, Journal of Consumer Behaviour', url: 'https://doi.org/10.1002/cb.116' },
    { label: 'Mathur et al. 2019, Dark Patterns at Scale', url: 'https://arxiv.org/abs/1907.07032' }
  ],
  checklist: [
    '**Deadline is real and fixed server-side; at zero the offer is gone and the timer reads "Offer ended".**',
    'Timer within 24 px of the CTA, absolute date written next to it, tabular digits.',
    'Digits aria-hidden with a static accessible deadline; no flip animation with reduced motion.'
  ],
  variants: [
    {
      id: 'countdown-digit-boxes',
      name: 'Digit boxes above the CTA',
      note: 'The classic launch block: reason + absolute date, three boxes, button 16 px below. Fits SaaS launches and info products.',
      tags: ['SaaS', 'launch', 'CTA block'],
      html: `
<div class="cd1">
  <p class="cd1-why">{{icon:timer}}<span>Founding price ends <strong class="cd1-date">tonight at 23:59</strong></span></p>
  <div class="cd1-clock" aria-hidden="true">
    <div class="cd1-box"><span class="cd1-n cl-tnum" data-u="h">00</span><span class="cd1-l">hours</span></div>
    <span class="cd1-sep">:</span>
    <div class="cd1-box"><span class="cd1-n cl-tnum" data-u="m">00</span><span class="cd1-l">min</span></div>
    <span class="cd1-sep">:</span>
    <div class="cd1-box"><span class="cd1-n cl-tnum" data-u="s">00</span><span class="cd1-l">sec</span></div>
  </div>
  <a class="cl-btn cd1-btn" href="#">Lock in €19/month for life {{icon:arrow-right:regular}}</a>
  <p class="cd1-after">From tomorrow Ledgerly is €29/month. Cancel anytime.</p>
</div>`,
      css: `
.cd1{max-width:420px;display:flex;flex-direction:column;align-items:flex-start;gap:12px}
.cd1-why{display:flex;align-items:center;gap:8px;margin:0;font-size:15px;color:var(--ink-2)}
.cd1-why .cl-icon{font-size:19px}
.cd1-why strong{color:var(--ink)}
.cd1-clock{display:flex;align-items:flex-start;gap:6px}
.cd1-box{display:flex;flex-direction:column;align-items:center;min-width:64px;padding:10px 8px 8px;border-radius:var(--radius-s);background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow-1)}
.cd1-n{font:var(--display-weight) 30px/1 var(--font-display);color:var(--ink)}
.cd1-l{margin-top:6px;font:500 10px/1 var(--font-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--ink-2)}
.cd1-sep{padding-top:10px;font:var(--display-weight) 26px/1 var(--font-display);color:var(--ink-3)}
.cd1-btn{margin-top:4px}
.cd1-btn[aria-disabled="true"]{background:var(--surface-2);color:var(--ink-3);pointer-events:none}
.cd1-after{margin:0;font-size:13px;color:var(--ink-2)}`,
      js: `
(() => {
  document.querySelectorAll('.cd1').forEach((root) => {
    // Demo deadline: today at 23:59:59 local time, so the preview always ticks.
    // Production: a fixed real deadline from the server, e.g. new Date('2026-11-30T23:59:00+01:00').
    const d = new Date(); d.setHours(23, 59, 59, 0);
    const end = d.getTime();
    const pad = (n) => String(n).padStart(2, '0');
    const el = (u) => root.querySelector('[data-u="' + u + '"]');
    const tick = () => {
      const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      el('h').textContent = pad(Math.floor(s / 3600));
      el('m').textContent = pad(Math.floor(s / 60) % 60);
      el('s').textContent = pad(s % 60);
      if (s === 0) {
        clearInterval(t);
        root.querySelector('.cd1-why').textContent = 'Founding price has ended.';
        const b = root.querySelector('.cd1-btn');
        b.textContent = 'See current pricing';
        b.setAttribute('aria-disabled', 'true');
      }
    };
    const t = setInterval(tick, 1000);
    tick();
  });
})();`
    },
    {
      id: 'countdown-inline-text',
      name: 'Inline text under the button',
      note: 'No digit boxes at all: one sentence with the absolute time and a quiet live remainder. Best on PDPs and clean DTC pages.',
      tags: ['e-commerce', 'PDP', 'inline'],
      html: `
<div class="cd2">
  <div class="cd2-price"><s class="cd2-was" aria-label="Was €148">€148</s><span class="cd2-now cl-tnum">€111</span><span class="cd2-chip">−25%</span></div>
  <button class="cl-btn cd2-btn" type="button">{{icon:shopping-bag:regular}} Add to bag</button>
  <p class="cd2-line">
    {{icon:clock}}
    <span>Sale ends tonight at 23:59 <span class="cd2-tz"></span><span class="cd2-left cl-tnum" aria-hidden="true"></span></span>
  </p>
</div>`,
      css: `
.cd2{max-width:360px;display:flex;flex-direction:column;gap:12px}
.cd2-price{display:flex;align-items:baseline;gap:12px}
.cd2-was{font-size:20px;color:var(--ink-2);text-decoration-thickness:1.5px}
.cd2-now{font:var(--display-weight) 24px/1 var(--font-display);color:var(--ink)}
.cd2-chip{padding:3px 8px;border-radius:var(--radius-pill);background:var(--danger-soft);color:var(--danger-ink);font-size:12px;font-weight:700}
.cd2-btn{width:100%;font-size:16px;cursor:pointer}
.cd2-line{display:flex;align-items:center;gap:8px;margin:0;font-size:14px;color:var(--ink)}
.cd2-line .cl-icon{font-size:17px;color:var(--danger-ink)}
.cd2-left{color:var(--ink-2)}`,
      js: `
(() => {
  document.querySelectorAll('.cd2').forEach((root) => {
    // Demo deadline: tonight 23:59 local. Production: fixed sale end from the server.
    const d = new Date(); d.setHours(23, 59, 0, 0);
    const end = d.getTime();
    const tz = new Intl.DateTimeFormat('en-GB', { timeZoneName: 'short' }).formatToParts(d).find((p) => p.type === 'timeZoneName');
    root.querySelector('.cd2-tz').textContent = tz ? tz.value : '';
    const left = root.querySelector('.cd2-left');
    const tick = () => {
      const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60;
      left.textContent = s ? ' · ' + h + 'h ' + String(m).padStart(2, '0') + 'm left' : ' · ended';
      if (!s) clearInterval(t);
    };
    const t = setInterval(tick, 15000);
    tick();
  });
})();`
    },
    {
      id: 'countdown-flip',
      name: 'Flip cards for cart close',
      note: 'Split-flap digits for a cohort or course cart close; the flip only runs when motion is allowed.',
      tags: ['course', 'launch', 'direct response'],
      html: `
<section class="cd3">
  <p class="cd3-eyebrow">{{icon:calendar-blank}}<span>Doors close Friday 21 November, 18:00 GMT</span></p>
  <h3 class="cd3-h">Enrolment for the Spring cohort of <span class="cl-mark">Practical Typography</span></h3>
  <div class="cd3-clock" aria-hidden="true">
    <div class="cd3-unit"><div class="cd3-card cl-tnum" data-u="d">00</div><span>days</span></div>
    <div class="cd3-unit"><div class="cd3-card cl-tnum" data-u="h">00</div><span>hours</span></div>
    <div class="cd3-unit"><div class="cd3-card cl-tnum" data-u="m">00</div><span>minutes</span></div>
  </div>
  <a class="cl-btn cd3-btn" href="#">Enrol before doors close {{icon:arrow-right:regular}}</a>
</section>`,
      css: `
.cd3{max-width:520px;padding:var(--space-6);border-radius:var(--radius-l);background:var(--accent);color:var(--accent-ink);box-shadow:var(--shadow-2)}
.cd3-eyebrow{display:flex;align-items:center;gap:8px;margin:0 0 8px;font:500 12px/1.3 var(--font-mono);letter-spacing:.04em;text-transform:uppercase;opacity:.85}
.cd3-eyebrow .cl-icon{font-size:17px;color:inherit}
.cd3 .cd3-h .cl-mark{color:inherit;background:linear-gradient(currentColor,currentColor) left 94% / 100% 0.09em no-repeat}
.cd3-h{margin:0 0 20px;font:var(--display-weight) clamp(22px,3vw,28px)/1.15 var(--font-display);letter-spacing:var(--display-tracking)}
.cd3-clock{display:flex;gap:12px;margin-bottom:22px}
.cd3-unit{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.85}
.cd3-card{position:relative;width:72px;padding:12px 0;border-radius:var(--radius-s);background:color-mix(in oklch,var(--accent-ink) 12%,var(--accent));box-shadow:inset 0 0 0 1px color-mix(in oklch,var(--accent-ink) 18%,transparent);font:var(--display-weight) 34px/1 var(--font-display);text-align:center;color:var(--accent-ink);transform-origin:50% 50%;perspective:300px}
.cd3-card::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:var(--accent);opacity:.8}
.cd3-card.cd3-flip{animation:cd3-flip .45s var(--ease-out)}
@keyframes cd3-flip{0%{transform:rotateX(0)}45%{transform:rotateX(-90deg)}55%{transform:rotateX(-90deg)}100%{transform:rotateX(0)}}
.cd3 .cd3-btn{background:var(--accent-ink);color:var(--accent);box-shadow:none}
.cd3 .cd3-btn:hover{background:color-mix(in oklch,var(--accent-ink) 88%,var(--accent))}
.cd3 .cd3-btn:focus-visible{outline-color:var(--accent-ink)}
@media (max-width:420px){.cd3{padding:var(--space-5)}.cd3-card{width:60px;font-size:28px}}`,
      js: `
(() => {
  document.querySelectorAll('.cd3').forEach((root) => {
    // Demo deadline: now + 6 days 3 hours. Production: the fixed cart-close date from the server.
    const end = Date.now() + (6 * 24 + 3) * 3600e3 + 41 * 60e3;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pad = (n) => String(n).padStart(2, '0');
    const set = (u, v) => {
      const c = root.querySelector('[data-u="' + u + '"]');
      if (c.textContent === v) return;
      c.textContent = v;
      if (!still) { c.classList.remove('cd3-flip'); void c.offsetWidth; c.classList.add('cd3-flip'); }
    };
    const tick = () => {
      const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      set('d', pad(Math.floor(s / 86400)));
      set('h', pad(Math.floor(s / 3600) % 24));
      set('m', pad(Math.floor(s / 60) % 60));
      if (!s) { clearInterval(t); root.querySelector('.cd3-btn').textContent = 'Join the waitlist for autumn'; }
    };
    const t = setInterval(tick, 1000);
    tick();
  });
})();`
    },
    {
      id: 'countdown-time-bar',
      name: 'Draining time bar',
      note: 'The window as a bar that empties: reads at a glance, good for early-bird tickets with a fixed 72-hour window.',
      tags: ['events', 'tickets', 'card'],
      html: `
<div class="cd4 cl-spot">
  <div class="cd4-top">
    <span class="cd4-tag">{{icon:ticket}}Early bird</span>
    <span class="cd4-price"><strong class="cl-tnum">£89</strong> <span>then £129</span></span>
  </div>
  <p class="cd4-title">{{icon:map-pin}}<span>Frontline Product Conf · Manchester · 12 March</span></p>
  <div class="cd4-bar" aria-hidden="true"><span class="cd4-fill"></span></div>
  <p class="cd4-meta"><span class="cd4-win">{{icon:hourglass-medium}}72-hour early-bird window</span><span class="cd4-left cl-tnum" aria-hidden="true"></span></p>
  <p class="cl-sr">Early-bird price available until Monday 17 November at 09:00 GMT.</p>
  <a class="cl-btn cd4-btn" href="#">Get the £89 ticket {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.cd4{max-width:400px;padding:var(--space-5);border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-1)}
.cd4-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.cd4-tag{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:var(--radius-pill);background:var(--accent-soft);color:var(--ink);font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.cd4-tag .cl-icon{font-size:15px}
.cd4-price strong{font:var(--display-weight) 26px/1 var(--font-display);color:var(--ink)}
.cd4-price span{font-size:14px;color:var(--ink-2)}
.cd4-title{display:flex;align-items:flex-start;gap:8px;margin:14px 0 16px;font-weight:600;color:var(--ink)}
.cd4-title .cl-icon{margin-top:1px;font-size:18px}
.cd4-bar{height:8px;border-radius:var(--radius-pill);background:var(--surface-2);overflow:hidden}
.cd4-fill{display:block;height:100%;width:100%;background:var(--accent);border-radius:inherit;transition:width .6s var(--ease-out)}
.cd4-meta{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:8px 0 18px;font-size:13px;color:var(--ink-2)}
.cd4-win{display:inline-flex;align-items:center;gap:6px}
.cd4-win .cl-icon{font-size:16px}
.cd4-left{font-weight:700;color:var(--ink)}
.cd4-btn{display:flex;width:100%}`,
      js: `
(() => {
  document.querySelectorAll('.cd4').forEach((root) => {
    // Demo: a 72 h window that opened 41 h ago. Production: start and end are fixed dates from the server.
    const total = 72 * 3600e3;
    const end = Date.now() + total - 41 * 3600e3;
    const fill = root.querySelector('.cd4-fill'), left = root.querySelector('.cd4-left');
    const tick = () => {
      const ms = Math.max(0, end - Date.now());
      fill.style.width = (ms / total) * 100 + '%';
      const s = Math.floor(ms / 1000);
      left.textContent = Math.floor(s / 3600) + 'h ' + String(Math.floor(s / 60) % 60).padStart(2, '0') + 'm ' + String(s % 60).padStart(2, '0') + 's left';
      if (!ms) { clearInterval(t); left.textContent = 'Early bird closed'; }
    };
    const t = setInterval(tick, 1000);
    tick();
  });
})();`
    },
    {
      id: 'countdown-pricing-card',
      name: 'Inside a pricing card and button',
      note: 'The timer lives in the second line of the CTA ("Start · launch price ends in 2d 4h"), as US-001 suggests for pricing tables.',
      tags: ['SaaS', 'pricing', 'card'],
      html: `
<div class="cd5 cl-feature">
  <p class="cd5-plan">Studio plan</p>
  <p class="cd5-price"><span class="cd5-amt cl-tnum">€49</span><span class="cd5-per">/month, billed yearly</span></p>
  <p class="cd5-note">Launch price for the first year. Goes to €69 on 1 December.</p>
  <ul class="cd5-list">
    <li>{{icon:check}}Unlimited client portals</li>
    <li>{{icon:check}}Branded invoices and contracts</li>
    <li>{{icon:check}}5 team seats included</li>
  </ul>
  <a class="cl-btn cd5-btn" href="#">
    <span class="cd5-main">Start with Studio</span>
    <span class="cd5-sub">{{icon:timer}}<span>Launch price ends in <span class="cd5-left cl-tnum" aria-hidden="true">…</span><span class="cl-sr">on 1 December</span></span></span>
  </a>
</div>`,
      css: `
.cd5{max-width:340px;padding:var(--space-5);border:1px solid var(--hairline);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-2)}
.cd5-plan{margin:0;font-weight:700;color:var(--ink)}
.cd5-price{display:flex;align-items:baseline;gap:6px;margin:8px 0 4px;flex-wrap:wrap}
.cd5-amt{font:var(--display-weight) 42px/1 var(--font-display);color:var(--ink);letter-spacing:var(--display-tracking)}
.cd5-per{font-size:14px;color:var(--ink-2)}
.cd5-note{margin:0 0 14px;font-size:13px;color:var(--ink-2)}
.cd5-list{margin:0 0 20px;padding:0;list-style:none;display:grid;gap:8px;font-size:14px;color:var(--ink)}
.cd5-list li{display:flex;align-items:flex-start;gap:8px}
.cd5-list .cl-icon{margin-top:1px;font-size:17px}
.cd5-btn{display:flex;width:100%;flex-direction:column;gap:2px;min-height:60px;padding:8px 16px}
.cd5-main{font-weight:700;font-size:16px}
.cd5-sub{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:500}
.cd5-sub .cl-icon{font-size:14px}
.cd5-left{font-weight:700}`,
      js: `
(() => {
  document.querySelectorAll('.cd5').forEach((root) => {
    // Demo: now + 2 d 4 h. Production: the real launch-price end date (1 December) from the server.
    const end = Date.now() + 52 * 3600e3 + 17 * 60e3;
    const left = root.querySelector('.cd5-left');
    const tick = () => {
      const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60;
      left.textContent = d ? d + 'd ' + h + 'h ' + m + 'm' : h + 'h ' + m + 'm ' + (s % 60) + 's';
      if (!s) { clearInterval(t); root.querySelector('.cd5-sub').textContent = 'Now €69/month'; }
    };
    const t = setInterval(tick, 1000);
    tick();
  });
})();`
    },
    {
      id: 'countdown-sale-band',
      name: 'Sale band with inline clock',
      note: 'A full-width band at the top of a listing: discount, absolute end, compact clock and one link (US-010).',
      tags: ['e-commerce', 'listing', 'banner'],
      bleed: true,
      html: `
<div class="cd6 cl-glow">
  <div class="cd6-in">
    <p class="cd6-offer"><strong>Winter sale: 25% off all outerwear</strong><span>{{icon:calendar-blank}}Ends Sunday 23 November, 23:59 CET</span></p>
    <div class="cd6-clock cl-tnum" aria-hidden="true">{{icon:timer}}
      <span><b data-u="d">0</b>d</span><span><b data-u="h">00</b>h</span><span><b data-u="m">00</b>m</span><span><b data-u="s">00</b>s</span>
    </div>
    <a class="cl-btn cd6-link" href="#">Shop outerwear {{icon:arrow-right:regular}}</a>
  </div>
</div>`,
      css: `
.cd6{--cd6-bg:var(--danger);background-color:var(--cd6-bg);color:#fff}
[data-theme="dark"] .cd6{--cd6-bg:color-mix(in oklch,var(--danger) 52%,black)}
.cd6-in{max-width:1120px;margin:0 auto;padding:18px var(--space-5);display:flex;align-items:center;justify-content:space-between;gap:16px 28px;flex-wrap:wrap}
.cd6-offer{margin:0;display:flex;flex-direction:column;gap:2px}
.cd6-offer strong{font:var(--display-weight) clamp(18px,2.4vw,22px)/1.2 var(--font-display)}
.cd6-offer span{display:inline-flex;align-items:center;gap:6px;font-size:14px;opacity:.92}
.cd6-offer .cl-icon{font-size:16px;color:inherit}
.cd6-clock{display:flex;align-items:center;gap:8px}
.cd6-clock > .cl-icon{font-size:22px;color:inherit}
.cd6-clock span{display:flex;align-items:baseline;gap:2px;padding:6px 10px;border-radius:var(--radius-s);background:oklch(0% 0 0 / .22);font-size:12px}
.cd6-clock b{font:var(--display-weight) 22px/1 var(--font-display)}
.cd6 .cd6-link{min-height:48px;padding:0 22px;background:#fff;color:var(--cd6-bg);box-shadow:none}
.cd6 .cd6-link:hover{background:color-mix(in oklch,#fff 88%,var(--danger))}
.cd6 .cd6-link:focus-visible{outline:2px solid #fff;outline-offset:3px}`,
      js: `
(() => {
  document.querySelectorAll('.cd6').forEach((root) => {
    // Demo: now + 1 d 9 h. Production: the fixed sale end (Sunday 23:59 CET) from the server.
    const end = Date.now() + 33 * 3600e3 + 8 * 60e3;
    const pad = (n) => String(n).padStart(2, '0');
    const q = (u) => root.querySelector('[data-u="' + u + '"]');
    const tick = () => {
      const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      q('d').textContent = Math.floor(s / 86400);
      q('h').textContent = pad(Math.floor(s / 3600) % 24);
      q('m').textContent = pad(Math.floor(s / 60) % 60);
      q('s').textContent = pad(s % 60);
      if (!s) { clearInterval(t); root.querySelector('.cd6-offer strong').textContent = 'The winter sale has ended'; }
    };
    const t = setInterval(tick, 1000);
    tick();
  });
})();`
    },
    {
      id: 'countdown-mono',
      name: 'Minimal mono line',
      note: 'One terminal-style line for developer tools and technical audiences who distrust loud timers.',
      tags: ['developer tools', 'B2B', 'minimal'],
      html: `
<div class="cd7">
  <a class="cd7-btn" href="#">{{icon:terminal-window:regular}}Claim 40% off Pro, annual</a>
  <p class="cd7-line">{{icon:clock}}<span class="cd7-k">offer_ends</span> <span class="cd7-v">2026-11-28 17:00 UTC</span> <span class="cd7-t cl-tnum" aria-hidden="true">(—)</span></p>
</div>`,
      css: `
.cd7{display:inline-flex;flex-direction:column;align-items:flex-start;gap:10px}
.cd7-btn{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 22px;border-radius:var(--radius-btn);background:var(--ink);color:var(--paper);font:500 15px/1 var(--font-mono);text-decoration:none;transition:background .2s var(--ease-out)}
.cd7-btn .cl-icon{color:inherit;font-size:18px}
.cd7-btn:hover{background:var(--ink-2)}
.cd7-btn:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.cd7-line{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;margin:0;font:13px/1.4 var(--font-mono);color:var(--ink-2)}
.cd7-line .cl-icon{font-size:15px}
.cd7-k{color:var(--ink-2)}
.cd7-v{color:var(--ink)}
.cd7-t{color:var(--danger-ink)}`,
      js: `
(() => {
  document.querySelectorAll('.cd7').forEach((root) => {
    // Production: one fixed UTC deadline from the server. Demo falls back to now + 13 d 4 h once the printed date has passed.
    const fixed = Date.parse('2026-11-28T17:00:00Z');
    const end = fixed > Date.now() ? fixed : Date.now() + (13 * 24 + 4) * 3600e3;
    const out = root.querySelector('.cd7-t');
    const tick = () => {
      const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60;
      out.textContent = '(T-' + d + 'd ' + String(h).padStart(2, '0') + 'h ' + String(m).padStart(2, '0') + 'm)';
      if (!s) { clearInterval(t); out.textContent = '(expired)'; }
    };
    const t = setInterval(tick, 30000);
    tick();
  });
})();`
    },
    {
      id: 'countdown-date-timezone',
      name: 'Calendar date with local time',
      note: 'For live webinars and global launches: the fixed date as a calendar tile, converted to the visitor time zone, timer secondary.',
      tags: ['webinar', 'B2B', 'events'],
      html: `
<div class="cd8">
  <div class="cd8-cal" aria-hidden="true"><span class="cd8-mon">{{icon:calendar-blank:regular}}Dec</span><span class="cd8-day cl-tnum">04</span><span class="cd8-wd">Thu</span></div>
  <div class="cd8-body">
    <p class="cd8-k">{{icon:video-camera}}Live workshop · registration closes at start</p>
    <p class="cd8-t">Pricing B2B services without hourly rates</p>
    <p class="cd8-when">{{icon:globe}}<span>Thursday 4 December, 16:00 CET <span class="cd8-local"></span></span></p>
    <p class="cd8-left">{{icon:timer}}<span aria-hidden="true">Starts in&nbsp;<span class="cd8-n cl-tnum">…</span></span></p>
    <a class="cl-btn cd8-btn" href="#">Save my seat, free {{icon:arrow-right:regular}}</a>
  </div>
</div>`,
      css: `
.cd8{display:flex;gap:20px;align-items:flex-start;max-width:560px;flex-wrap:wrap}
.cd8-cal{flex:none;display:flex;flex-direction:column;align-items:center;width:84px;border:1px solid var(--hairline);border-radius:var(--radius-m);overflow:hidden;background:var(--surface);box-shadow:var(--shadow-1)}
.cd8-mon{display:flex;align-items:center;justify-content:center;gap:4px;align-self:stretch;padding:5px 0;background:var(--accent);color:var(--accent-ink);font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;text-align:center}
.cd8-mon .cl-icon{font-size:13px;color:inherit}
.cd8-day{font:var(--display-weight) 34px/1.1 var(--font-display);color:var(--ink);padding-top:6px}
.cd8-wd{padding-bottom:8px;font-size:12px;color:var(--ink-2)}
.cd8-body{flex:1 1 260px;min-width:0}
.cd8-k{display:flex;align-items:center;gap:6px;margin:0;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2);font-weight:600}
.cd8-k .cl-icon{font-size:16px}
.cd8-t{margin:4px 0 6px;font:var(--display-weight) 22px/1.2 var(--font-display);color:var(--ink)}
.cd8-when{display:flex;align-items:flex-start;gap:8px;margin:0;font-size:15px;color:var(--ink)}
.cd8-when .cl-icon{margin-top:1px;font-size:18px}
.cd8-local{display:block;font-size:13px;color:var(--ink-2)}
.cd8-left{display:flex;align-items:center;gap:8px;margin:10px 0 14px;font-size:14px;color:var(--ink-2)}
.cd8-left .cl-icon{font-size:18px}
.cd8-n{font:500 15px/1 var(--font-mono);color:var(--ink)}
`,
      js: `
(() => {
  document.querySelectorAll('.cd8').forEach((root) => {
    // Production: the fixed start from the server. Demo falls back to now + 3 d 5 h once the printed date has passed.
    const fixed = new Date('2026-12-04T16:00:00+01:00');
    const start = fixed > Date.now() ? fixed : new Date(Date.now() + 77 * 3600e3);
    const fmt = new Intl.DateTimeFormat('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' });
    root.querySelector('.cd8-local').textContent = 'That is ' + fmt.format(start) + ' where you are';
    const n = root.querySelector('.cd8-n');
    const tick = () => {
      const s = Math.max(0, Math.floor((start - Date.now()) / 1000));
      const d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60;
      n.textContent = d + 'd ' + h + 'h ' + m + 'm';
      if (!s) { clearInterval(t); root.querySelector('.cd8-btn').textContent = 'Watch the recording'; }
    };
    const t = setInterval(tick, 30000);
    tick();
  });
})();`
    },
    {
      id: 'countdown-mobile-sticky',
      name: 'Mobile sticky bar',
      note: 'On mobile the timer rides in the sticky bar with price and button, so the clock and the CTA never separate (US-014).',
      tags: ['mobile', 'sticky', 'e-commerce'],
      height: 460,
      html: `
<div class="cd9">
  <div class="cd9-page" aria-hidden="true">
    <div class="cl-photo cd9-img">{{photo:p-sneaker|Trail Runner 2 running shoe, side view}}</div>
    <i></i><i></i><i class="cd9-short"></i><i></i><i class="cd9-short"></i>
  </div>
  <div class="cd9-bar">
    <div class="cd9-info">
      <span class="cd9-price cl-tnum">€64 <s>€85</s></span>
      <span class="cd9-left">{{icon:timer}}<span aria-hidden="true">Ends in </span><b class="cd9-n cl-tnum" aria-hidden="true">…</b><span class="cl-sr">Offer ends tonight at midnight</span></span>
    </div>
    <a class="cl-btn cd9-btn" href="#">{{icon:shopping-bag:regular}} Add to bag</a>
  </div>
</div>`,
      css: `
.cd9{position:relative;max-width:390px;height:400px;margin:0 auto;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);overflow:hidden}
.cd9-page{padding:16px;display:grid;gap:10px}
.cd9-img{aspect-ratio:auto;height:170px}
.cd9-page i{display:block;height:10px;border-radius:5px;background:var(--surface-2)}
.cd9-page .cd9-short{width:60%}
.cd9-bar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;min-height:72px;padding:10px 14px;background:var(--surface);border-top:1px solid var(--line);box-shadow:0 -6px 20px oklch(0% 0 0 / .08)}
.cd9-info{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
.cd9-price{font:var(--display-weight) 18px/1 var(--font-display);color:var(--ink)}
.cd9-price s{font:400 13px/1 var(--font-text);color:var(--ink-2)}
.cd9-left{display:flex;align-items:center;gap:4px;font-size:12px;color:var(--danger-ink)}
.cd9-left .cl-icon{font-size:14px;color:inherit}
.cd9-btn{flex:none;min-height:48px;padding:0 20px}`,
      js: `
(() => {
  document.querySelectorAll('.cd9').forEach((root) => {
    // Demo: midnight tonight. Production: the fixed promotion end from the server.
    const d = new Date(); d.setHours(24, 0, 0, 0);
    const n = root.querySelector('.cd9-n');
    const pad = (x) => String(x).padStart(2, '0');
    const tick = () => {
      const s = Math.max(0, Math.floor((d - Date.now()) / 1000));
      n.textContent = pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60);
      if (!s) { clearInterval(t); root.querySelector('.cd9-left').textContent = 'Offer ended'; }
    };
    const t = setInterval(tick, 1000);
    tick();
  });
})();`
    },
    {
      id: 'countdown-hero',
      name: 'Big hero clock',
      note: 'The final 48 hours of a launch: the clock is the headline, date and reason under it, one button. Use only on the closing days.',
      tags: ['launch', 'hero', 'direct response'],
      bleed: true,
      html: `
<section class="cd10 cl-glow">
  <p class="cd10-k">{{icon:hourglass-medium}}Last chance · The Bread Lab home course</p>
  <div class="cd10-clock cl-tnum" aria-hidden="true"><span data-u="h">00</span><i>:</i><span data-u="m">00</span><i>:</i><span data-u="s">00</span></div>
  <p class="cd10-sub">Enrolment closes <strong>Sunday 16 November at 20:00 GMT</strong>. The next intake opens in March.</p>
  <a class="cl-btn cd10-btn" href="#">Join for £149 {{icon:arrow-right:regular}}</a>
  <p class="cd10-rr">{{icon:shield-check}}60-day refund if your first loaf is not better than your last.</p>
</section>`,
      css: `
.cd10{padding:clamp(40px,7vw,88px) var(--space-5);text-align:center;background:var(--surface-2)}
.cd10-k{display:flex;justify-content:center;align-items:center;gap:8px;margin:0 0 12px;font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-2)}
.cd10-k .cl-icon{font-size:18px}
.cd10-clock{display:flex;justify-content:center;align-items:baseline;gap:clamp(4px,1vw,12px);font:var(--display-weight) clamp(56px,13vw,148px)/.95 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.cd10-clock i{font-style:normal;color:var(--em);opacity:.7}
.cd10-sub{max-width:520px;margin:20px auto 24px;font-size:17px;color:var(--ink-2)}
.cd10-sub strong{color:var(--ink)}
.cd10-btn{min-height:56px;padding:0 34px;font-size:17px}
.cd10-rr{display:flex;justify-content:center;align-items:center;gap:6px;margin:14px 0 0;font-size:14px;color:var(--ink-2)}
.cd10-rr .cl-icon{font-size:17px}`,
      js: `
(() => {
  document.querySelectorAll('.cd10').forEach((root) => {
    // Demo: now + 21 h 37 m (final day, so seconds show). Production: the fixed close from the server.
    const end = Date.now() + 21 * 3600e3 + 37 * 60e3;
    const pad = (n) => String(n).padStart(2, '0');
    const q = (u) => root.querySelector('[data-u="' + u + '"]');
    const tick = () => {
      const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      q('h').textContent = pad(Math.floor(s / 3600));
      q('m').textContent = pad(Math.floor(s / 60) % 60);
      q('s').textContent = pad(s % 60);
      if (!s) { clearInterval(t); root.querySelector('.cd10-btn').textContent = 'Join the March waitlist'; }
    };
    const t = setInterval(tick, 1000);
    tick();
  });
})();`
    },
    {
      id: 'countdown-evergreen-reset',
      name: 'Evergreen timer that resets (DP)',
      note: 'The catalogued fake: a 15-minute "offer reserved for you" that restarts on every visit and at zero. Shown to recognise it, never to ship.',
      tags: ['dark pattern', 'funnel'],
      dp: 'Fake countdown (US-003, DP-010). The timer starts at page load and restarts on reload or at zero, while the "special price" never changes: one of the 157 deceptive timers Mathur 2019 found on 140 sites. Under UCPD Annex I point 7 and the UK DMCC Act 2024 this false "very limited time" claim is banned outright. Legitimate alternative: a per-lead deadline stored server-side, identical in email and page, after which the offer is gone for that person.',
      html: `
<div class="cd11">
  <p class="cd11-h">{{icon:timer}}Your special price is reserved for</p>
  <p class="cd11-clock cl-tnum" aria-hidden="true">15:00</p>
  <a class="cd11-btn" href="#">Claim €27 price now</a>
  <button class="cd11-reload" type="button">{{icon:arrow-counter-clockwise}}Simulate a page reload</button>
  <p class="cd11-flag">{{icon:warning}}<span>Watch: it restarts at 15:00 on every reload and when it hits zero. The price is always €27.</span></p>
</div>`,
      css: `
.cd11{--cd11-red:var(--danger);max-width:340px;padding:var(--space-5);border:1px dashed var(--danger);border-radius:var(--radius-m);background:var(--surface);text-align:center}
[data-theme="dark"] .cd11{--cd11-red:color-mix(in oklch,var(--danger) 52%,black)}
.cd11-h{display:flex;justify-content:center;align-items:center;gap:6px;margin:0;font-weight:600;color:var(--ink)}
.cd11-h .cl-icon{font-size:19px;color:var(--danger-ink)}
.cd11-clock{margin:6px 0 14px;font:var(--display-weight) 48px/1 var(--font-display);color:var(--danger-ink)}
.cd11-btn{display:flex;justify-content:center;align-items:center;min-height:50px;border-radius:var(--radius-btn);background:var(--cd11-red);color:#fff;font-weight:700;text-decoration:none}
.cd11-btn:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.cd11-reload{display:inline-flex;align-items:center;gap:8px;margin-top:12px;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-btn);background:var(--surface-2);color:var(--ink);cursor:pointer}
.cd11-reload:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.cd11-flag{display:flex;align-items:flex-start;gap:6px;margin:10px 0 0;font-size:12px;color:var(--ink-2);text-align:left}
.cd11-flag .cl-icon{font-size:15px;color:var(--danger-ink)}`,
      js: `
(() => {
  document.querySelectorAll('.cd11').forEach((root) => {
    // DARK PATTERN demo: deadline = page load + 15 min, recreated on reload and at zero.
    let end = Date.now() + 15 * 60e3;
    const c = root.querySelector('.cd11-clock');
    const tick = () => {
      let s = Math.floor((end - Date.now()) / 1000);
      if (s <= 0) { end = Date.now() + 15 * 60e3; s = 900; }
      c.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    };
    root.querySelector('.cd11-reload').addEventListener('click', () => { end = Date.now() + 15 * 60e3; tick(); });
    setInterval(tick, 1000);
    tick();
  });
})();`
    }
  ]
});
