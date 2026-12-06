CL.element({
  id: 'pressure-stack',
  family: 'urgency',
  name: 'Booking-style pressure stack',
  summary: 'The cluster of scarcity and popularity lines around a price on booking and ticketing sites, written in the qualified form the CMA obtained in 2019.',
  what: 'Marketplaces with dated inventory (hotels, flights, tickets) stack several signals next to the price: rooms left, people viewing, recent bookings, a reservation timer, free cancellation. Scarcity works on two routes, urgency and perceived value, and raised booking intent on B2C platforms like Booking but not on C2C like Airbnb (Teubner & Graul 2020). The CMA investigated exactly this stack; since 2019 the industry kept the components and changed the wording.',
  use: [
    'Inventory that is **really per date, per seat or per price level**: hotel rooms, flights, event tickets, rental slots.',
    'In the price block of a result card or a detail page, as one scarcity line + one popularity line + one risk-reversal line.',
    'Checkout of **reserved inventory** (seats, tickets) with a hold timer that releases the stock when it ends.'
  ],
  avoid: [
    'SaaS, subscriptions, digital goods, C2C marketplaces: copying the Booking stack there is the mistake US-015 names.',
    'Shoppers already in checkout of unlimited goods: at full cart a discount was **11.4×** more effective than scarcity (Luo, Lu & Li 2019).',
    'Any line you cannot substantiate with live data for the same item, dates and price.'
  ],
  placement: 'Inside the price block, in this order: (1) price and total with taxes, (2) one scarcity line, (3) one timestamped popularity line, (4) the risk benefit ("Free cancellation"), then the CTA (US-008, US-014). On mobile the scarcity line rides in the sticky bar.',
  rules: [
    'Use the **qualified wording** of the Booking.com undertakings: "Only 2 rooms left **on our site**" (18c), "Only 1 room left **at this price**" (18d), "12 people are looking at hotels in Rome **for your dates**" (18b), "Booked 14 times **in the last 24 hours**" (18a).',
    'Non-real-time numbers carry their **time window in the same format and prominence** as the number (para 18a).',
    '**Maximum 2 red messages per card**; the rest in neutral text. Six red lines and none stands out (US-008).',
    'The headline price includes **all mandatory fees** (CMA). A struck rate compares the same room, same dates.',
    'Viewer counts: dot **8 px**, pulse 2 s stopped under `prefers-reduced-motion`; the number changes **at most once every 30–60 s**.',
    'Hold timers only on **really reserved** stock: 36–44 px bar, 14 px text, neutral until 2 minutes left, then urgency colour; at 1 minute an accessible dialog offers more time; at zero keep the selections (US-013).',
    'Every strong scarcity line is paired with a **risk reversal with a date** in the same block: "Free cancellation until 3 December" (US-016).',
    'Never insert sold-out properties at fixed positions in results to create pressure (para 23).'
  ],
  mistakes: [
    'Six red messages on one card.',
    '"Only 1 room left!" without saying it is at this price or on this site.',
    'Viewer counts for other dates presented as competition for yours.',
    'A 15-minute cart timer on an ebook, or a timer that wipes the form at zero.'
  ],
  dp: 'This is the family the UK CMA took enforcement action on (2017–2019). On 6 February 2019 Booking.com, Expedia, Hotels.com, Agoda, ebookers and trivago committed to: no viewer counts for other dates presented as the same search; scarcity qualified by site and price; popularity with its time window; time-limited prices that really expire; **no countdown on prices that are not time-limited** (para 21); no sold-out hotels placed at set positions (para 23); headline prices including mandatory fees. Another 25 sites signed in September 2019. In the EU the same practices fall under the UCPD (false limited availability is Annex I point 7, banned outright) and drip pricing under the price-indication rules; the UK DMCC Act 2024 lets the CMA fine up to 10% of global turnover. Mathur 2019 found **29** deceptive activity notifications on 20 sites (random viewer numbers, hard-coded notices).',
  principles: [
    { id: 'SC-022', name: 'Scarcity in bookings (Booking.com pattern)', grade: 'D', note: 'No published Booking.com A/B data; the evidence is the regulator file.' },
    { id: 'SC-021', name: '"X people are looking" (concurrent viewers)', grade: 'D' },
    { id: 'SC-020', name: 'High-demand messages ("Selling fast", "Sold N times today")', grade: 'B' },
    { id: 'SC-018', name: 'Cart reservation timer', grade: 'D' },
    { id: 'DP-050', name: 'Layering: combined patterns are cumulative', grade: 'A', note: 'Luguri & Strahilevitz: mild 25.8% → aggressive 41.9% acceptance, with more anger and drop-out.' },
    { id: 'DP-013', name: 'Fake activity notification', grade: 'B' }
  ],
  evidence: 'Teubner & Graul 2020: scarcity raised booking intent on B2C platforms, not on C2C, and is strongest with generous cancellation. Luo, Lu & Li 2019 (ISR field experiment): before the cart scarcity is ~**2.3×** more effective than a discount; at full cart the discount is **11.4×** more effective. CMA: commitments from 6 sites in Feb 2019, 25 more in Sep 2019; no conversion figures published.',
  designRules: ['US-008', 'US-006', 'US-007', 'US-013', 'US-014', 'US-016', 'US-018'],
  sources: [
    { label: 'Booking.com B.V. undertakings to the CMA (2019)', url: 'https://assets.publishing.service.gov.uk/media/5c5ab0e140f0b676b3222ab9/Booking.com_B_V_undertakings.pdf' },
    { label: 'CMA, Hotel booking sites to make major changes', url: 'https://www.gov.uk/government/news/hotel-booking-sites-to-make-major-changes-after-cma-probe' },
    { label: 'Teubner & Graul 2020, Electronic Commerce Research and Applications', url: 'https://doi.org/10.1016/j.elerap.2019.100910' }
  ],
  checklist: [
    '**Every line is live data qualified by scope, dates, price level or time window, as in the Booking.com undertakings.**',
    'At most 2 red lines per card; headline price includes mandatory fees.',
    'Scarcity paired with dated free cancellation; hold timers only on reserved stock and never wipe the form.'
  ],
  variants: [
    {
      id: 'pressure-stack-qualified-card',
      name: 'Qualified hotel card (post-CMA)',
      note: 'The US-008 hierarchy: total with taxes, one red scarcity line "at this price on our site", a timestamped popularity line, free cancellation.',
      tags: ['travel', 'hotel', 'booking'],
      html: `
<article class="ps1">
  <div class="cl-photo ps1-img" data-label="Superior double">{{photo:s-hotel|Superior double room at Albergo Santa Chiara, Rome}}</div>
  <div class="ps1-body">
    <p class="ps1-name">Albergo Santa Chiara</p>
    <p class="ps1-meta">{{icon:map-pin}} Centro Storico, Rome · 350 m from the Pantheon</p>
    <p class="ps1-score"><span class="ps1-badge">8.9</span> Excellent · 2,416 reviews</p>
    <div class="ps1-price">
      <p class="ps1-dates">3 nights, 2 adults · 12–15 March</p>
      <p class="ps1-total"><span class="cl-tnum ps1-amt">€612</span> <span>total incl. taxes and fees</span></p>
      <p class="ps1-scar">{{icon:warning}}Only 2 rooms left at this price on our site</p>
      <p class="ps1-pop">{{icon:calendar-check}}Booked 14 times in the last 24 hours</p>
      <p class="ps1-rr">{{icon:check-circle}}Free cancellation until 9 March</p>
      <a class="cl-btn ps1-btn" href="#">See availability {{icon:arrow-right:regular}}</a>
    </div>
  </div>
</article>`,
      css: `
.ps1{display:grid;grid-template-columns:minmax(0,220px) 1fr;gap:18px;max-width:720px;padding:14px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.ps1-img{aspect-ratio:3/4;height:100%;max-height:300px}
.ps1-body{display:grid;grid-template-columns:1fr auto;gap:12px 20px;align-content:start}
.ps1-name{grid-column:1/-1;margin:0;font:var(--display-weight) 20px/1.2 var(--font-display);color:var(--ink)}
.ps1-meta{grid-column:1/-1;display:flex;align-items:center;gap:4px;margin:-8px 0 0;font-size:13px;color:var(--ink-2)}
.ps1-score{grid-column:1/-1;display:flex;align-items:center;gap:8px;margin:0;font-size:13px;color:var(--ink-2)}
.ps1-badge{display:inline-grid;place-items:center;min-width:32px;height:28px;border-radius:var(--radius-s) var(--radius-s) var(--radius-s) 0;background:var(--accent);color:var(--accent-ink);font-weight:700}
.ps1-price{grid-column:1/-1;display:grid;gap:6px;padding-top:12px;border-top:1px solid var(--line)}
.ps1-dates{margin:0;font-size:13px;color:var(--ink-2)}
.ps1-total{margin:0;color:var(--ink)}
.ps1-amt{font:var(--display-weight) 26px/1.1 var(--font-display)}
.ps1-total span:not(.ps1-amt){font:400 12px/1 var(--font-text);color:var(--ink-2)}
.ps1-scar{display:flex;align-items:center;gap:6px;margin:0;font-size:14px;font-weight:700;color:var(--danger-ink)}
.ps1-scar .cl-icon,.ps1-rr .cl-icon{color:inherit;font-size:16px}
.ps1-pop,.ps1-rr{display:flex;align-items:center;gap:6px;margin:0;font-size:14px;color:var(--ink)}
.ps1-pop .cl-icon{font-size:16px;color:var(--ink-2)}
.ps1-rr{color:var(--positive-ink);font-weight:600}
.ps1-btn{justify-self:start;margin-top:6px}
@media (max-width:540px){.ps1{grid-template-columns:1fr}.ps1-img{aspect-ratio:16/9;max-height:200px}}`
    },
    {
      id: 'pressure-stack-viewers-scoped',
      name: 'Scoped viewers line',
      note: 'US-006 with the para 18b qualifier: viewers of hotels in this city for your dates, slow-changing number, pulse off with reduced motion.',
      tags: ['travel', 'live', 'JS'],
      html: `
<div class="ps2">
  <p class="ps2-line" role="status" aria-live="off"><span class="ps2-dot" aria-hidden="true"></span>{{icon:eye}}<span><b class="ps2-n">12</b> people are looking at hotels in Lisbon for your dates</span></p>
  <p class="ps2-sub">Count of active searches for Lisbon, 6–9 May, updated every minute.</p>
</div>`,
      css: `
.ps2{max-width:440px;padding:14px 16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2)}
.ps2-line{display:flex;align-items:center;gap:10px;margin:0;font-size:14px;color:var(--ink)}
.ps2-n{font-variant-numeric:tabular-nums}
.ps2-line .cl-icon{font-size:18px;color:var(--ink-2)}
.ps2-dot{position:relative;flex:none;width:8px;height:8px;border-radius:50%;background:var(--warn)}
.ps2-dot::after{content:"";position:absolute;inset:0;border-radius:50%;background:var(--warn);animation:ps2-pulse 2s var(--ease-out) infinite}
@keyframes ps2-pulse{from{transform:scale(1);opacity:.7}to{transform:scale(2.8);opacity:0}}
@media (prefers-reduced-motion:reduce){.ps2-dot::after{animation:none;display:none}}
.ps2-sub{margin:6px 0 0 44px;font-size:12px;color:var(--ink-2)}`,
      js: `
(() => {
  document.querySelectorAll('.ps2').forEach((root) => {
    // Demo only: production reads the count of active searches for this city and these dates from the server,
    // refreshed at most once a minute (US-006). Never generate it randomly.
    const n = root.querySelector('.ps2-n');
    const series = [12, 13, 11, 12];
    let i = 0;
    setInterval(() => { i = (i + 1) % series.length; n.textContent = series[i]; }, 60000);
  });
})();`
    },
    {
      id: 'pressure-stack-results-list',
      name: 'Results list, two signals max',
      note: 'Dense search results: each row gets at most one scarcity and one popularity line, most rows get none. Calm lists make the real signals readable.',
      tags: ['travel', 'listing', 'dense'],
      html: `
<ul class="ps3">
  <li class="ps3-row">
    <div class="cl-photo ps3-ph">{{photo:s-living|Living room of a Casa do Mar apartment in Alfama}}</div>
    <div class="ps3-main"><p class="ps3-n">Casa do Mar Apartments</p><p class="ps3-m">Alfama · 9.1 Superb · 812 reviews</p></div>
    <div class="ps3-side"><p class="ps3-p">€486 <span>3 nights incl. taxes</span></p><p class="ps3-red">{{icon:warning}}Only 1 left at this price</p></div>
  </li>
  <li class="ps3-row">
    <div class="cl-photo ps3-ph">{{photo:s-hotel|Double room at Hotel Baixa Oito}}</div>
    <div class="ps3-main"><p class="ps3-n">Hotel Baixa Oito</p><p class="ps3-m">Baixa · 8.4 Very good · 3,102 reviews</p></div>
    <div class="ps3-side"><p class="ps3-p">€531 <span>3 nights incl. taxes</span></p><p class="ps3-ok">{{icon:check-circle}}Free cancellation</p></div>
  </li>
  <li class="ps3-row">
    <div class="cl-photo ps3-ph">{{photo:s-architecture|Facade of Lumen Rooms in Príncipe Real}}</div>
    <div class="ps3-main"><p class="ps3-n">Lumen Rooms Príncipe Real</p><p class="ps3-m">Príncipe Real · 9.4 Exceptional · 264 reviews</p></div>
    <div class="ps3-side"><p class="ps3-p">€702 <span>3 nights incl. taxes</span></p><p class="ps3-neu">{{icon:calendar-check}}Booked 6 times today</p></div>
  </li>
</ul>`,
      css: `
.ps3{max-width:660px;margin:0;padding:0;list-style:none;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.ps3-row{display:flex;justify-content:space-between;align-items:flex-start;gap:12px 24px;flex-wrap:wrap;padding:14px 16px}
.ps3-row+.ps3-row{border-top:1px solid var(--line)}
.ps3-ph{flex:0 0 84px;aspect-ratio:1;border-radius:var(--radius-s)}
.ps3-main{min-width:0;flex:1 1 180px}
.ps3-n{margin:0;font-weight:700;color:var(--ink)}
.ps3-m{margin:2px 0 0;font-size:13px;color:var(--ink-2)}
.ps3-side{text-align:right}
.ps3-p{margin:0;font:var(--display-weight) 19px/1.2 var(--font-display);color:var(--ink)}
.ps3-p span{display:block;font:400 12px/1.3 var(--font-text);color:var(--ink-2)}
.ps3-red,.ps3-ok,.ps3-neu{display:flex;align-items:center;justify-content:flex-end;gap:5px;margin:4px 0 0;font-size:13px;font-weight:600}
.ps3-side .cl-icon{font-size:15px;color:inherit}
.ps3-red{color:var(--danger-ink)}
.ps3-ok{color:var(--positive-ink)}
.ps3-neu{color:var(--ink-2)}
@media (max-width:480px){.ps3-side{text-align:left;flex-basis:100%}.ps3-red,.ps3-ok,.ps3-neu{justify-content:flex-start}}`
    },
    {
      id: 'pressure-stack-ticket-hold',
      name: 'Ticket hold timer with extension',
      note: 'US-013 on reserved seats: thin neutral bar, urgency colour under 2 minutes, an accessible "need more time?" dialog at 1:00, selections kept at zero.',
      tags: ['tickets', 'checkout', 'JS'],
      height: 460,
      html: `
<div class="ps4">
  <div class="ps4-bar" role="timer" aria-live="off">{{icon:timer}}<span>Your 2 seats in Row F are held for</span> <b class="ps4-t">02:15</b></div>
  <div class="ps4-page">
    <p class="ps4-h">Checkout · Hamlet, Royal Exchange Theatre</p>
    <p class="ps4-sel">{{icon:ticket}} Sat 29 Nov, 19:30 · Row F, seats 11–12 · £84 total</p>
    <label class="ps4-lbl" for="ps4-mail">Email for your tickets</label>
    <span class="ps4-f">{{icon:envelope-simple}}<input class="ps4-in" id="ps4-mail" type="email" autocomplete="email" value="sam.okoro@example.com"></span>
    <button class="cl-btn ps4-pay" type="button">{{icon:lock-simple:regular}} Pay £84</button>
    <button class="ps4-skip" type="button">Demo: jump to 1:00 left</button>
  </div>
  <div class="ps4-dlg" role="alertdialog" aria-modal="true" aria-labelledby="ps4-dh" aria-describedby="ps4-dp" hidden>
    <p class="ps4-dh" id="ps4-dh">Need more time?</p>
    <p class="ps4-dp" id="ps4-dp">Your seats are held for 1 more minute. Your details are saved either way.</p>
    <div class="ps4-acts"><button class="cl-btn ps4-ext" type="button">{{icon:plus:regular}} Add 5 minutes</button><button class="cl-btn is-ghost ps4-no" type="button">I am fine</button></div>
  </div>
</div>`,
      css: `
.ps4{position:relative;max-width:560px;min-height:400px;margin:0 auto;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);overflow:hidden}
.ps4-bar{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;min-height:40px;padding:4px 12px;background:var(--surface-2);color:var(--ink);font-size:14px;border-bottom:1px solid var(--line);transition:background .3s}
.ps4-bar .cl-icon{font-size:17px;color:var(--ink-2)}
.ps4-bar.ps4-urgent .cl-icon{color:var(--danger-ink)}
.ps4-t{font:600 14px/1 var(--font-mono);font-variant-numeric:tabular-nums}
.ps4-bar.ps4-urgent{background:var(--danger-soft);color:var(--ink)}
.ps4-bar.ps4-urgent .ps4-t{color:var(--danger-ink)}
.ps4-page{padding:20px;display:grid;gap:8px}
.ps4-h{margin:0;font:var(--display-weight) 18px/1.25 var(--font-display);color:var(--ink)}
.ps4-sel{display:flex;align-items:center;gap:6px;margin:0 0 8px;font-size:14px;color:var(--ink-2)}
.ps4-lbl{font-size:13px;font-weight:600;color:var(--ink)}
.ps4-f{position:relative;display:flex}
.ps4-f .cl-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-3);pointer-events:none}
.ps4-in{width:100%;min-height:48px;padding:0 12px 0 40px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font:inherit}
.ps4-in:focus-visible{outline:3px solid var(--accent);outline-offset:1px}
.ps4-pay{margin-top:6px;cursor:pointer}
.ps4-skip:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.ps4-skip{justify-self:start;min-height:44px;padding:0 12px;border:1px dashed var(--line);border-radius:var(--radius-s);background:none;color:var(--ink-2);font-size:13px;cursor:pointer}
.ps4-dlg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(340px,calc(100% - 32px));padding:20px;border-radius:var(--radius-m);background:var(--surface);box-shadow:var(--shadow-2);border:1px solid var(--line)}
.ps4-dh{margin:0 0 6px;font:var(--display-weight) 18px/1.2 var(--font-display);color:var(--ink)}
.ps4-dp{margin:0 0 14px;font-size:14px;color:var(--ink-2)}
.ps4-acts{display:flex;gap:8px;flex-wrap:wrap}
.ps4-ext,.ps4-no{min-height:46px;padding:0 18px;cursor:pointer}`,
      js: `
(() => {
  document.querySelectorAll('.ps4').forEach((root) => {
    // Demo: hold ends now + 2:15. Production: the hold expiry comes from the ticketing system that reserved the seats.
    let end = Date.now() + 135e3, asked = false, lastFocus = null;
    const bar = root.querySelector('.ps4-bar'), t = root.querySelector('.ps4-t'), dlg = root.querySelector('.ps4-dlg');
    const pad = (n) => String(n).padStart(2, '0');
    const close = () => { dlg.hidden = true; if (lastFocus) lastFocus.focus(); };
    const open = () => { asked = true; lastFocus = document.activeElement; dlg.hidden = false; dlg.querySelector('.ps4-ext').focus(); };
    const tick = () => {
      const s = Math.max(0, Math.round((end - Date.now()) / 1000));
      t.textContent = pad(Math.floor(s / 60)) + ':' + pad(s % 60);
      bar.classList.toggle('ps4-urgent', s <= 120);
      if (s <= 60 && !asked) open();
      if (!s) { clearInterval(iv); close(); bar.querySelector('span').textContent = 'Your hold ended. Your details are saved:'; t.textContent = 'choose seats again'; }
    };
    root.querySelector('.ps4-ext').addEventListener('click', () => { end += 5 * 60e3; asked = false; close(); tick(); });
    root.querySelector('.ps4-no').addEventListener('click', close);
    dlg.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    root.querySelector('.ps4-skip').addEventListener('click', () => { end = Date.now() + 61e3; tick(); });
    const iv = setInterval(tick, 1000);
    tick();
  });
})();`
    },
    {
      id: 'pressure-stack-mobile-sticky',
      name: 'Mobile sticky price bar',
      note: 'US-014 on mobile: total, one scarcity line and the button in a sticky bar; free cancellation stays visible next to the price.',
      tags: ['mobile', 'travel', 'sticky'],
      height: 460,
      html: `
<div class="ps5">
  <div class="ps5-page"><div class="cl-photo ps5-img">{{photo:s-hotel|Sea-view double room in the Porto guesthouse}}</div><i aria-hidden="true"></i><i aria-hidden="true"></i><i class="ps5-s" aria-hidden="true"></i><i aria-hidden="true"></i><i class="ps5-s" aria-hidden="true"></i></div>
  <div class="ps5-bar">
    <div class="ps5-info">
      <span class="ps5-p"><span class="cl-tnum">€384</span> <small>2 nights, incl. taxes</small></span>
      <span class="ps5-scar">{{icon:warning}}2 rooms left at this price</span>
      <span class="ps5-rr">{{icon:check-circle}}Free cancellation until 1 June</span>
    </div>
    <a class="cl-btn ps5-btn" href="#">Reserve</a>
  </div>
</div>`,
      css: `
.ps5{position:relative;max-width:390px;height:420px;margin:0 auto;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);overflow:hidden}
.ps5-page{padding:16px;display:grid;gap:10px}
.ps5-img{height:170px;aspect-ratio:auto}
.ps5-page i{display:block;height:10px;border-radius:var(--radius-s);background:var(--surface-2)}
.ps5-page .ps5-s{width:58%}
.ps5-bar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:12px;padding:10px 14px;background:var(--surface);border-top:1px solid var(--line);box-shadow:var(--shadow-2)}
.ps5-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;font-size:12px}
.ps5-p{font:var(--display-weight) 18px/1.15 var(--font-display);color:var(--ink)}
.ps5-p small{font:400 11px/1 var(--font-text);color:var(--ink-2)}
.ps5-scar,.ps5-rr{display:flex;align-items:center;gap:4px}
.ps5-scar .cl-icon,.ps5-rr .cl-icon{font-size:13px;color:inherit}
.ps5-scar{font-weight:700;color:var(--danger-ink)}
.ps5-rr{color:var(--positive-ink)}
.ps5-btn{flex:none;min-height:48px;padding:0 20px}`
    },
    {
      id: 'pressure-stack-recent-booking',
      name: 'Last booking timestamp',
      note: 'The quiet popularity form: "Last booked 12 minutes ago" plus a local norm (SP-012), neutral colour because availability is wide.',
      tags: ['travel', 'social proof', 'inline'],
      html: `
<div class="ps6">
  <p class="ps6-l">{{icon:clock}}<span>Last booked <strong>12 minutes ago</strong></span></p>
  <p class="ps6-l">{{icon:users}}<span>Booked <strong>3 times today</strong> by travellers from Italy</span></p>
</div>`,
      css: `
.ps6{display:grid;gap:8px;max-width:420px}
.ps6-l{display:flex;align-items:center;gap:8px;margin:0;font-size:14px;color:var(--ink-2)}
.ps6-l .cl-icon{font-size:18px;color:var(--ink-3)}
.ps6-l strong{color:var(--ink)}`
    },
    {
      id: 'pressure-stack-flight-fare',
      name: 'Flight fare level',
      note: 'Airline fare card: seats left are "at this fare", the next fare is named, and the fare conditions sit with the price.',
      tags: ['travel', 'airline', 'pricing'],
      html: `
<div class="ps7">
  <div class="ps7-route">
    <p class="ps7-t"><b>07:10</b> MXP <span class="ps7-pl" aria-label="to">{{icon:airplane-tilt}}</span> <b>09:05</b> LHR</p>
    <p class="ps7-d">{{icon:clock}} Direct · 1 h 55 min · Wed 10 Dec</p>
  </div>
  <div class="ps7-fare">
    <p class="ps7-name">Light fare</p>
    <p class="ps7-p"><span class="cl-tnum ps7-amt">€74</span> <span>per adult, all fees included</span></p>
    <p class="ps7-scar">{{icon:warning}}3 seats left at this fare · next fare €96</p>
    <ul class="ps7-cond"><li>{{icon:briefcase}}Cabin bag 10 kg</li><li>{{icon:arrow-counter-clockwise}}Change for €45</li><li>{{icon:x-circle}}Not refundable</li></ul>
    <button class="cl-btn ps7-btn" type="button">Select Light, €74</button>
  </div>
</div>`,
      css: `
.ps7{display:flex;flex-wrap:wrap;gap:16px 28px;max-width:640px;padding:18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.ps7-route{flex:1 1 200px}
.ps7-t{margin:0;font-size:16px;color:var(--ink-2)}
.ps7-t b{font:var(--display-weight) 22px/1 var(--font-display);color:var(--ink);font-variant-numeric:tabular-nums}
.ps7-pl .cl-icon{font-size:18px;vertical-align:-0.25em}
.ps7-d{display:flex;align-items:center;gap:5px;margin:6px 0 0;font-size:13px;color:var(--ink-2)}
.ps7-fare{flex:1 1 240px;padding-left:20px;border-left:1px solid var(--line)}
.ps7-name{margin:0;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}
.ps7-p{margin:4px 0;color:var(--ink)}
.ps7-amt{font:var(--display-weight) 28px/1.1 var(--font-display)}
.ps7-p span:not(.ps7-amt){font:400 12px/1 var(--font-text);color:var(--ink-2)}
.ps7-scar{display:flex;align-items:center;gap:5px;margin:0 0 8px;font-size:13px;font-weight:700;color:var(--danger-ink)}
.ps7-scar .cl-icon{color:inherit;font-size:15px}
.ps7-cond{display:flex;flex-wrap:wrap;gap:4px 12px;margin:0 0 12px;padding:0;list-style:none;font-size:12px;color:var(--ink-2)}
.ps7-cond li{display:inline-flex;align-items:center;gap:4px}
.ps7-cond .cl-icon{font-size:14px}
.ps7-btn{min-height:48px;padding:0 20px;cursor:pointer}
@media (max-width:520px){.ps7-fare{padding-left:0;border-left:0;padding-top:14px;border-top:1px solid var(--line)}}`
    },
    {
      id: 'pressure-stack-event-section',
      name: 'Event ticket sections',
      note: 'Ticketing: availability per section and price level, sold-out sections visible but not used as pressure, all-in prices.',
      tags: ['tickets', 'events', 'dense'],
      html: `
<div class="ps8">
  <div class="ps8-top"><div class="cl-photo ps8-ph">{{photo:s-restaurant|The main hall at O2 Academy Glasgow}}</div><p class="ps8-h">Arctic Lanes · O2 Academy Glasgow · Fri 6 Feb</p></div>
  <table class="ps8-t">
    <caption class="cl-sr">Ticket sections with price including fees and availability</caption>
    <thead><tr><th scope="col">Section</th><th scope="col">Price incl. fees</th><th scope="col">Availability</th></tr></thead>
    <tbody>
      <tr><th scope="row">Standing</th><td>£42.50</td><td><span class="ps8-ok">{{icon:check-circle}}Available</span></td></tr>
      <tr><th scope="row">Balcony front</th><td>£58.00</td><td><span class="ps8-low">{{icon:hourglass-medium}}8 left at this price</span></td></tr>
      <tr><th scope="row">Balcony rear</th><td>£48.00</td><td><span class="ps8-out">{{icon:lock-simple}}Sold out</span></td></tr>
    </tbody>
  </table>
  <p class="ps8-note">{{icon:info}} Max 6 tickets per order. Resale only through the official exchange at face value.</p>
</div>`,
      css: `
.ps8{max-width:560px}
.ps8-top{display:flex;align-items:center;gap:14px;margin:0 0 12px}
.ps8-ph{flex:0 0 84px;aspect-ratio:3/2;border-radius:var(--radius-s)}
.ps8-h{margin:0;font:var(--display-weight) 18px/1.25 var(--font-display);color:var(--ink)}
.ps8-t{width:100%;border-collapse:collapse;font-size:14px;background:var(--surface);border:1px solid var(--line)}
.ps8-t th,.ps8-t td{padding:12px;text-align:left;border-bottom:1px solid var(--line);color:var(--ink)}
.ps8-t thead th{font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--ink-2);background:var(--surface-2)}
.ps8-t tbody th{font-weight:600}
.ps8-t td:nth-child(2){font-variant-numeric:tabular-nums;font-weight:700}
.ps8-ok,.ps8-low,.ps8-out{display:inline-flex;align-items:center;gap:5px}
.ps8-t td .cl-icon{font-size:15px;color:inherit}
.ps8-ok{color:var(--positive-ink);font-weight:600}
.ps8-low{color:var(--danger-ink);font-weight:700}
.ps8-out{color:var(--ink-2)}
.ps8-note{display:flex;align-items:center;gap:6px;margin:10px 0 0;font-size:13px;color:var(--ink-2)}
@media (max-width:420px){.ps8-t th,.ps8-t td{padding:10px 6px;font-size:13px}}`
    },
    {
      id: 'pressure-stack-pre-2019',
      name: 'Pre-2019 aggressive stack (DP)',
      note: 'What the CMA found on hotel sites before the 2019 undertakings: six red claims, unscoped viewers, a countdown on an ordinary rate, an irrelevant struck price.',
      tags: ['dark pattern', 'travel', 'JS'],
      dp: 'The stack the CMA acted against (US-008, US-018). Unqualified "Only 1 room left!" (para 18c/d), viewers for any dates shown as competition (18b), "In high demand" with no time window (18a), a countdown on a price that is not time-limited (forbidden by para 21), a struck rate that is a different room or date, and a price without mandatory fees. Layered together they cumulate (DP-050). In the EU these are misleading actions under the UCPD, false limited availability is Annex I point 7; in the UK the DMCC Act 2024 lets the CMA fine directly.',
      html: `
<div class="ps9">
  <p class="ps9-r ps9-big">{{icon:fire}}In high demand! 37 people are looking right now</p>
  <p class="ps9-r">Only 1 room left!</p>
  <p class="ps9-r">Booked 9 times today</p>
  <p class="ps9-price"><s>€389</s> <strong>€204</strong> <span>per night</span></p>
  <p class="ps9-r">{{icon:timer}}Deal ends in <b class="ps9-c">09:59</b></p>
  <p class="ps9-r">You just missed it! Hotel Roma Nord sold out</p>
  <a class="ps9-btn" href="#">Book now before it is gone</a>
  <p class="ps9-flag">{{icon:warning}} Flag: no scope, no window, the deal timer restarts, €389 is a suite in August, city tax added at checkout.</p>
</div>`,
      css: `
.ps9{max-width:360px;padding:var(--space-5);border:1px dashed var(--danger);border-radius:var(--radius-m);background:var(--surface);display:grid;gap:6px}
.ps9-r{display:flex;align-items:center;gap:6px;margin:0;font-size:13px;font-weight:700;color:var(--danger-ink)}
.ps9 .cl-icon{color:var(--danger-ink)}
.ps9-big{font-size:15px}
.ps9-c{font-variant-numeric:tabular-nums}
.ps9-price{margin:4px 0}
.ps9-price s{color:var(--ink-2)}
.ps9-price strong{font:var(--display-weight) 30px/1 var(--font-display);color:var(--ink)}
.ps9-price span{font-size:12px;color:var(--ink-2)}
.ps9-btn{display:flex;justify-content:center;align-items:center;min-height:48px;margin-top:6px;border-radius:var(--radius-btn);background:var(--danger);color:#fff;font-weight:700;text-decoration:none}
.ps9-btn:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.ps9-flag{margin:6px 0 0;font-size:12px;color:var(--ink-2)}`,
      js: `
(() => {
  document.querySelectorAll('.ps9').forEach((root) => {
    // DARK PATTERN demo: a 10-minute "deal" timer created at page load that restarts at zero.
    let end = Date.now() + 600e3;
    const c = root.querySelector('.ps9-c');
    setInterval(() => {
      let s = Math.round((end - Date.now()) / 1000);
      if (s <= 0) { end = Date.now() + 600e3; s = 600; }
      c.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    }, 1000);
  });
})();`
    },
    {
      id: 'pressure-stack-random-viewers',
      name: 'Random viewers + sold-out inserts (DP)',
      note: 'Two catalogued tricks: a viewer count from a random generator and sold-out cards inserted at fixed positions in the results.',
      tags: ['dark pattern', 'listing', 'JS'],
      dp: 'Fake activity (DP-013, US-006) and strategic sold-out placement (US-008, Booking.com para 23). The viewer number is Math.random, like the deceptive "currently viewing" counters in Mathur 2019 (29 deceptive activity messages on 20 sites); the "You missed it" cards are injected at positions 2 and 5 of every search. Both are on the CMA list; false limited availability is UCPD Annex I point 7. Fix: live counts scoped to the search, and sold-out properties only where the ranking puts them, or filtered out.',
      html: `
<div class="ps10">
  <p class="ps10-v">{{icon:eye}}<b class="ps10-n">23</b> people are viewing this right now</p>
  <ul class="ps10-list">
    <li class="ps10-card"><span>Hotel Lago Azzurro</span><span>€142</span></li>
    <li class="ps10-card ps10-gone"><span>Villa Ortensia</span><span>{{icon:x-circle}} You just missed it! Sold out</span></li>
    <li class="ps10-card"><span>B&amp;B Il Glicine</span><span>€118</span></li>
  </ul>
  <p class="ps10-flag">{{icon:warning}} Flag: the number is random every 3 s; the sold-out card is inserted at slot 2 of every search.</p>
</div>`,
      css: `
.ps10{max-width:380px;padding:var(--space-5);border:1px dashed var(--danger);border-radius:var(--radius-m);background:var(--surface)}
.ps10-v{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:14px;font-weight:700;color:var(--danger-ink)}
.ps10 .cl-icon{color:var(--danger-ink)}
.ps10-n{font-variant-numeric:tabular-nums}
.ps10-list{margin:0;padding:0;list-style:none;display:grid;gap:6px}
.ps10-card{display:flex;justify-content:space-between;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:var(--radius-s);font-size:14px;color:var(--ink)}
.ps10-gone{background:var(--danger-soft);color:var(--danger-ink);font-weight:600}
.ps10-gone .cl-icon{font-size:15px}
.ps10-flag{margin:10px 0 0;font-size:12px;color:var(--ink-2)}`,
      js: `
(() => {
  document.querySelectorAll('.ps10').forEach((root) => {
    // DARK PATTERN demo: the viewer count is random, not measured.
    const n = root.querySelector('.ps10-n');
    setInterval(() => { n.textContent = 14 + Math.floor(Math.random() * 30); }, 3000);
  });
})();`
    }
  ]
});
