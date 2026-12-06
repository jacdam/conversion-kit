CL.element({
  id: 'limited-seats',
  family: 'urgency',
  name: 'Limited seats and slots',
  summary: 'Seats left, the start date and the enrolment close for a cohort, workshop, webinar or consulting calendar, placed right next to the sign-up CTA.',
  what: 'Capacity is the most honest scarcity there is: a room, a cohort size, a consultant’s calendar. Showing seats left plus the close date turns "spaces are limited" into a fact with a structural reason, the case where quantity scarcity triggers competition between buyers (Aggarwal, Jun & Huh 2011). For experiences, supply-based scarcity is clearly stronger than demand-based (Barton 2022: δ 0.60 vs 0.21).',
  use: [
    'Live cohorts, workshops, classes, retreats, events: anything with a **real capacity**.',
    'Consulting and done-for-you services with a fixed number of client slots per month or quarter.',
    'Live webinars with a seat cap set by the platform or by the format (Q&A, hot seats).'
  ],
  avoid: [
    'Recorded or on-demand webinars: "limited seats" on a replay is a fake (US-011 common mistake).',
    'Subscriptions: scarcity plus time did not raise acceptance (Luguri & Strahilevitz 2021).',
    'You cannot say why the number is limited. Without a reason, the claim reads as a tactic.'
  ],
  placement: 'In the enrolment block next to the CTA (8–24 px, US-014): event date block, seats counter, then the button. Quantity is the main signal, the close date secondary (US-011). Repeat in the mobile sticky bar.',
  rules: [
    'Write seats **and** the total and the close: "January cohort · 14 of 30 seats left · enrolment until 9 December".',
    'State **why** the number is limited: "one-to-one feedback on every assignment", "16 benches in the studio", "I take 4 new clients per quarter".',
    'Counter **16–20 px** tabular-nums with a bar; the event block shows day, time **with time zone** and duration.',
    'Use states: "Open", "Last 5 seats" (urgency colour), "Sold out · join the waitlist" with the CTA turning into an email form.',
    'For multi-session webinars, a **session picker** with seats per session; disable full sessions instead of hiding them.',
    'The counter is **server-side and live**; it must reach zero and close. A counter that never runs out is the classic tell.',
    'High-ticket: "Apply" instead of "Buy", with stated criteria and a reply time ("We reply within 2 working days").'
  ],
  mistakes: [
    '"Limited spots" with no number, no total and no date.',
    'Counter stuck at "3 seats left" for every launch.',
    'Capacity scarcity on an evergreen recorded course.',
    'Full sessions hidden so the page always looks available.'
  ],
  dp: 'Real capacity vs invented capacity. A seat counter that is not tied to an actual limit, that refills, or that sits on an on-demand replay falsely claims very limited availability, which the EU UCPD Annex I point 7 bans in all cases and the UK DMCC Act 2024 keeps on its blacklist (CMA can fine directly). "Application only" is fine when you really screen and reject; a form that accepts everyone after a pressure call is bait. Waitlists must lead somewhere: say when the next intake opens.',
  principles: [
    { id: 'SC-023', name: 'Limited seats and cohorts', grade: 'B', note: 'Barton 2022: for experiences supply scarcity (δ = 0.60) beats demand scarcity (δ = 0.21).' },
    { id: 'SC-025', name: 'Limited client slots for services and consulting', grade: 'C' },
    { id: 'SC-007', name: 'Limited quantity vs limited time (Aggarwal, Jun, Huh 2011)', grade: 'B' },
    { id: 'SC-028', name: 'Waitlist and invite-only', grade: 'C' },
    { id: 'SC-029', name: 'Application-only offers', grade: 'D' },
    { id: 'SC-040', name: 'When scarcity backfires: B2B, low trust, high risk', grade: 'C' }
  ],
  evidence: 'Aggarwal, Jun & Huh 2011: quantity scarcity beats time scarcity on purchase intent, via competition. Barton et al. 2022 meta-analysis: supply-based scarcity δ = **0.60** vs demand-based **0.21** for experiences. Marcus Taylor 2014: the winning test combined time ("100 hours only") and quantity ("only 5,000 packages"). Null result for subscriptions (Luguri & Strahilevitz 2021).',
  designRules: ['US-011', 'US-005', 'US-014', 'US-015'],
  sources: [
    { label: 'Aggarwal, Jun & Huh 2011, Journal of Advertising 40(3)', url: 'https://doi.org/10.2753/JOA0091-3367400302' },
    { label: 'NN/g, Scarcity principle', url: 'https://www.nngroup.com/articles/scarcity-principle-ux/' },
    { label: 'CMA, Evidence review of Online Choice Architecture (2022)', url: 'https://assets.publishing.service.gov.uk/media/6258499fd3bf7f600e76d9de/OCA_Evidence_Review_Paper_14.4.22.pdf' }
  ],
  checklist: [
    '**Seat count is a real capacity, live from the server, with total and close date; it reaches zero and closes.**',
    'The reason for the limit is written next to the counter.',
    'Full state offers a waitlist with the next intake date.'
  ],
  variants: [
    {
      id: 'limited-seats-cohort',
      name: 'Cohort enrolment block',
      note: 'The full US-011 block: start date, seats of total with a bar, close date, reason for the cap, CTA.',
      tags: ['course', 'cohort', 'education'],
      html: `
<div class="ls1">
  <div class="ls1-when">
    <span class="cl-icon-tile">{{icon:calendar-check}}</span>
    <div>
      <p class="ls1-k">January cohort</p>
      <p class="ls1-d">Starts Monday 12 January · 6 weeks · Tuesdays 18:30 CET</p>
    </div>
  </div>
  <div class="ls1-seats">
    <p class="ls1-n">{{icon:users-three}}<span><strong class="cl-tnum">14</strong> of 30 seats left</span></p>
    <div class="ls1-bar" role="img" aria-label="16 of 30 seats taken"><span style="width:53%"></span></div>
    <div class="ls1-why"><span class="ls1-av"><span class="cl-avatar" style="--size:32px">{{photo:f-woman-4|Mentor Clara Vidal}}</span><span class="cl-avatar" style="--size:32px">{{photo:f-man-3|Mentor Jonas Berg}}</span></span><p>Capped at 30 so every portfolio gets written feedback from both mentors.</p></div>
  </div>
  <a class="cl-btn ls1-btn" href="#">Enrol for €690 {{icon:arrow-right:regular}}</a>
  <p class="ls1-close">{{icon:clock}} Enrolment closes 9 December or when seats run out.</p>
</div>`,
      css: `
.ls1{max-width:440px;padding:var(--space-5);border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-1)}
.ls1-when{display:flex;gap:14px;align-items:flex-start}
.ls1-k{margin:0;font:var(--display-weight) 22px/1.2 var(--font-display);color:var(--ink)}
.ls1-d{margin:4px 0 18px;font-size:14px;color:var(--ink-2)}
.ls1-n{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:16px;color:var(--ink-2)}
.ls1-n .cl-icon{font-size:20px}
.ls1-n strong{font:var(--display-weight) 20px/1 var(--font-display);color:var(--ink);font-variant-numeric:tabular-nums}
.ls1-bar{height:8px;border-radius:var(--radius-pill);background:var(--surface-2);overflow:hidden}
.ls1-bar span{display:block;height:100%;background:var(--accent)}
.ls1-why{display:flex;align-items:center;gap:10px;margin:12px 0 18px;font-size:13px;color:var(--ink-2)}
.ls1-why p{margin:0}
.ls1-av{display:flex;flex:none}
.ls1-av .cl-avatar+.cl-avatar{margin-left:-8px;box-shadow:0 0 0 2px var(--surface)}
.ls1-btn{display:flex;width:100%}
.ls1-close{display:flex;align-items:center;justify-content:center;gap:6px;margin:10px 0 0;font-size:13px;color:var(--ink-2);text-align:center}`
    },
    {
      id: 'limited-seats-seat-map',
      name: 'Seat grid for a workshop',
      note: 'A tiny room map for in-person classes: each dot is a real bench. Seeing 4 empty out of 16 says more than a number.',
      tags: ['workshop', 'local', 'in person'],
      html: `
<div class="ls2">
  <p class="ls2-h">Weekend knife-making class · Sheffield</p>
  <p class="ls2-d">{{icon:calendar-blank}} Sat 6 – Sun 7 December · 09:30–17:00</p>
  <div class="cl-photo ls2-ph" data-label="Bench room, Kelham Island">{{photo:s-workshop|The bench room of the Sheffield knife-making workshop}}</div>
  <div class="ls2-grid" role="img" aria-label="12 of 16 benches booked, 4 free">
    <i></i><i></i><i></i><i></i><i></i><i class="ls2-free"></i><i></i><i></i>
    <i></i><i></i><i class="ls2-free"></i><i></i><i></i><i class="ls2-free"></i><i></i><i class="ls2-free"></i>
  </div>
  <p class="ls2-legend"><span class="ls2-k ls2-kb"></span>Booked <span class="ls2-k ls2-kf"></span>Free · <strong>4 benches left</strong></p>
  <a class="cl-btn" href="#">Book a bench, £245 {{icon:arrow-right:regular}}</a>
</div>`,
      css: `
.ls2{max-width:380px}
.ls2-h{margin:0;font:var(--display-weight) 19px/1.25 var(--font-display);color:var(--ink)}
.ls2-d{display:flex;align-items:center;gap:6px;margin:4px 0 14px;font-size:14px;color:var(--ink-2)}
.ls2-ph{aspect-ratio:16/7;margin-bottom:12px}
.ls2-grid{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;padding:14px;border-radius:var(--radius-m);background:var(--surface-2)}
.ls2-grid i{aspect-ratio:1;border-radius:var(--radius-s);background:var(--ink-3)}
.ls2-grid .ls2-free{background:var(--surface);border:2px solid var(--accent)}
.ls2-legend{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:10px 0 16px;font-size:13px;color:var(--ink-2)}
.ls2-legend strong{color:var(--ink)}
.ls2-k{display:inline-block;width:12px;height:12px;border-radius:var(--radius-s)}
.ls2-kb{background:var(--ink-3)}
.ls2-kf{margin-left:8px;background:var(--surface);border:2px solid var(--accent)}
`
    },
    {
      id: 'limited-seats-webinar-sessions',
      name: 'Webinar session picker',
      note: 'Multi-session live webinar: seats per session, the full one disabled but visible, the CTA names the chosen session.',
      tags: ['webinar', 'B2B', 'JS'],
      html: `
<form class="ls3">
  <fieldset class="ls3-fs">
    <legend class="ls3-lg">Pick a live session · 45 min + Q&A, max 100 attendees</legend>
    <label class="ls3-opt"><input type="radio" name="ls3" value="Tue 2 Dec, 10:00 CET" data-left="31" checked><span class="ls3-d">Tue 2 Dec<b>10:00 CET</b></span><span class="ls3-s">{{icon:users}} 31 seats left</span></label>
    <label class="ls3-opt"><input type="radio" name="ls3" value="Tue 2 Dec, 17:00 CET" data-left="6"><span class="ls3-d">Tue 2 Dec<b>17:00 CET</b></span><span class="ls3-s ls3-low">{{icon:hourglass-medium}} 6 seats left</span></label>
    <label class="ls3-opt ls3-full"><input type="radio" name="ls3" value="Thu 4 Dec, 12:00 CET" disabled><span class="ls3-d">Thu 4 Dec<b>12:00 CET</b></span><span class="ls3-s">{{icon:lock-simple}} Full</span></label>
  </fieldset>
  <button class="cl-btn ls3-btn" type="submit">{{icon:video-camera:regular}}<span>Register for <span class="ls3-pick">Tue 2 Dec, 10:00 CET</span></span></button>
  <p class="ls3-msg" role="status" aria-live="polite"></p>
</form>`,
      css: `
.ls3{max-width:460px}
.ls3-fs{margin:0;padding:0;border:0;display:grid;gap:8px}
.ls3-lg{margin-bottom:8px;padding:0;font-size:14px;font-weight:600;color:var(--ink)}
.ls3-opt{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px;min-height:56px;padding:8px 14px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);cursor:pointer}
.ls3-opt:has(input:checked){border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);background:var(--accent-soft)}
.ls3-opt:focus-within{outline:3px solid var(--ink);outline-offset:2px}
.ls3-opt input{width:20px;height:20px;margin:0;accent-color:var(--accent)}
.ls3-d{display:flex;flex-direction:column;font-size:13px;color:var(--ink-2)}
.ls3-d b{font-size:15px;color:var(--ink)}
.ls3-s{display:inline-flex;align-items:center;gap:5px;font-size:13px;font-weight:600;color:var(--ink-2);font-variant-numeric:tabular-nums}
.ls3-s .cl-icon{font-size:16px;color:var(--ink-3)}
.ls3-low{color:var(--danger-ink)}
.ls3-low .cl-icon{color:var(--danger-ink)}
.ls3-full{opacity:.6;cursor:not-allowed;background:var(--surface-2)}
.ls3-btn{width:100%;margin-top:12px;font-size:15px;cursor:pointer}
.ls3-msg{min-height:18px;margin:8px 0 0;font-size:13px;color:var(--ink-2)}`,
      js: `
(() => {
  document.querySelectorAll('.ls3').forEach((form) => {
    const pick = form.querySelector('.ls3-pick'), msg = form.querySelector('.ls3-msg');
    form.addEventListener('change', (e) => { if (e.target.name === 'ls3') pick.textContent = e.target.value; });
    form.addEventListener('submit', (e) => { e.preventDefault(); msg.textContent = 'Seat held for ' + pick.textContent + '. Next step: your email.'; });
  });
})();`
    },
    {
      id: 'limited-seats-consulting-calendar',
      name: 'Consulting availability calendar',
      note: 'For consultants and studios: months as slots, taken ones greyed, the earliest free start named (SC-025: show earliest availability, not "contact us").',
      tags: ['consulting', 'agency', 'services'],
      html: `
<div class="ls4">
  <div class="ls4-top">
    <span class="cl-avatar" style="--size:52px">{{photo:f-woman-6|Ines Okafor, identity designer}}</span>
    <p class="ls4-h">I take on <span class="cl-mark">2 brand projects</span> per month</p>
  </div>
  <ol class="ls4-months">
    <li class="ls4-m ls4-taken"><span>Dec</span><i></i><i></i></li>
    <li class="ls4-m ls4-taken"><span>Jan</span><i></i><i></i></li>
    <li class="ls4-m"><span>Feb</span><i></i><i class="ls4-open"></i></li>
    <li class="ls4-m"><span>Mar</span><i class="ls4-open"></i><i class="ls4-open"></i></li>
  </ol>
  <p class="ls4-next">{{icon:calendar-check}} Earliest start: <strong>February</strong>, one slot left.</p>
  <a class="cl-btn ls4-btn" href="#">{{icon:phone-call:regular}} Book a 20-minute intro call</a>
  <p class="ls4-sig">Ines Okafor · identity design for food and drink brands</p>
</div>`,
      css: `
.ls4{max-width:420px;padding:var(--space-5);border-radius:var(--radius-l);background:var(--surface-2)}
.ls4-top{display:flex;align-items:center;gap:14px;margin:0 0 16px}
.ls4-h{margin:0;font:var(--display-weight) 20px/1.25 var(--font-display);color:var(--ink)}
.ls4-months{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 14px;padding:0;list-style:none}
.ls4-m{display:grid;gap:4px;padding:10px 8px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);text-align:center}
.ls4-m span{font-size:13px;font-weight:700;color:var(--ink)}
.ls4-m i{display:block;height:10px;border-radius:var(--radius-s);background:var(--ink-3)}
.ls4-m .ls4-open{background:var(--positive)}
.ls4-taken span{color:var(--ink-2)}
.ls4-next{display:flex;align-items:center;gap:8px;margin:0 0 14px;font-size:15px;color:var(--ink-2)}
.ls4-next strong{color:var(--ink)}
.ls4-btn{display:flex;width:100%}
.ls4-sig{margin:12px 0 0;font-size:13px;color:var(--ink-2)}`
    },
    {
      id: 'limited-seats-time-slots',
      name: 'Bookable time slots',
      note: 'Local services (physio, salon, tutoring): real slots for the next days, taken ones struck, pick one and the CTA confirms it.',
      tags: ['local', 'health', 'booking', 'JS'],
      html: `
<div class="ls5">
  <div class="ls5-top">
    <span class="cl-avatar" style="--size:48px">{{photo:f-man-5|Tom Hale, physiotherapist}}</span>
    <p class="ls5-h">First assessment with Tom Hale, MCSP · 45 min · £65</p>
  </div>
  <div class="ls5-days">
    <div class="ls5-day"><p class="ls5-dn">Mon 17</p>
      <button class="ls5-s" type="button" disabled aria-label="08:00 taken">08:00</button>
      <button class="ls5-s" type="button">12:30</button>
      <button class="ls5-s" type="button" disabled aria-label="17:15 taken">17:15</button>
    </div>
    <div class="ls5-day"><p class="ls5-dn">Tue 18</p>
      <button class="ls5-s" type="button" disabled aria-label="08:00 taken">08:00</button>
      <button class="ls5-s" type="button" disabled aria-label="12:30 taken">12:30</button>
      <button class="ls5-s" type="button">17:15</button>
    </div>
    <div class="ls5-day"><p class="ls5-dn">Wed 19</p>
      <button class="ls5-s" type="button">08:00</button>
      <button class="ls5-s" type="button">12:30</button>
      <button class="ls5-s" type="button" disabled aria-label="17:15 taken">17:15</button>
    </div>
  </div>
  <a class="cl-btn ls5-btn" href="#" aria-disabled="true">{{icon:calendar-check:regular}}<span class="ls5-bt">Choose a time</span></a>
</div>`,
      css: `
.ls5{max-width:440px}
.ls5-top{display:flex;align-items:center;gap:12px;margin:0 0 14px}
.ls5-h{margin:0;font-weight:700;color:var(--ink)}
.ls5-days{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px}
.ls5-day{display:grid;gap:6px}
.ls5-dn{margin:0 0 2px;font-size:13px;font-weight:700;color:var(--ink-2);text-align:center}
.ls5-s{min-height:44px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font:600 14px/1 var(--font-text);font-variant-numeric:tabular-nums;cursor:pointer}
.ls5-s:hover:not(:disabled){border-color:var(--accent)}
.ls5-s:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ls5-s:disabled{background:var(--surface-2);color:var(--ink-3);text-decoration:line-through;cursor:not-allowed}
.ls5-s[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
.ls5-btn{display:flex;width:100%}
.ls5-btn[aria-disabled="true"]{background:var(--surface-2);color:var(--ink-2);box-shadow:none;pointer-events:none}`,
      js: `
(() => {
  document.querySelectorAll('.ls5').forEach((root) => {
    const btn = root.querySelector('.ls5-btn');
    root.querySelectorAll('.ls5-s:not(:disabled)').forEach((s) => {
      s.setAttribute('aria-pressed', 'false');
      s.addEventListener('click', () => {
        root.querySelectorAll('.ls5-s[aria-pressed]').forEach((o) => o.setAttribute('aria-pressed', 'false'));
        s.setAttribute('aria-pressed', 'true');
        const day = s.parentElement.querySelector('.ls5-dn').textContent;
        btn.querySelector('.ls5-bt').textContent = 'Book ' + day + ' at ' + s.textContent;
        btn.removeAttribute('aria-disabled');
      });
    });
  });
})();`
    },
    {
      id: 'limited-seats-last-few',
      name: '"Last 5 seats" state',
      note: 'The urgency state of the counter: switches colour only under 5, with the date it closes and an honest next-intake line.',
      tags: ['course', 'retreat', 'state'],
      html: `
<div class="ls6">
  <p class="ls6-state">{{icon:hourglass-medium}}Last 3 places</p>
  <div class="ls6-body">
    <div class="cl-photo ls6-ph">{{photo:s-yoga|Morning practice on the Algarve retreat deck}}</div>
    <div>
      <p class="ls6-h">Yoga teacher training · Algarve · 4–24 April</p>
      <p class="ls6-p">Group of 18, one lead teacher and two assistants. Booking closes 15 January.</p>
    </div>
  </div>
  <div class="ls6-row">
    <a class="cl-btn" href="#">Reserve with a €400 deposit {{icon:arrow-right:regular}}</a>
    <span class="ls6-rr">{{icon:arrow-counter-clockwise}} Deposit refundable until 1 March</span>
  </div>
</div>`,
      css: `
.ls6{max-width:520px;padding:20px 22px;border:1px solid color-mix(in oklch,var(--danger) 35%,var(--line));background:var(--danger-soft);border-radius:var(--radius-m)}
.ls6-state{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--danger-ink)}
.ls6-state .cl-icon{font-size:18px;color:inherit}
.ls6-body{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;margin:0 0 16px}
.ls6-body>div:last-child{flex:1 1 220px}
.ls6-ph{flex:0 0 120px;aspect-ratio:1}
.ls6-h{margin:0 0 6px;font:var(--display-weight) 20px/1.25 var(--font-display);color:var(--ink)}
.ls6-p{margin:0;font-size:14px;color:var(--ink-2)}
.ls6-row{display:flex;align-items:center;gap:10px 16px;flex-wrap:wrap}
.ls6-rr{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--ink-2)}`
    },
    {
      id: 'limited-seats-sold-out-waitlist',
      name: 'Sold out → waitlist',
      note: 'At zero the CTA becomes an email form with the next intake date. Try it: the block confirms and gives the position.',
      tags: ['course', 'sold out', 'JS'],
      html: `
<form class="ls7" novalidate>
  <div class="ls7-top"><span class="ls7-pill">{{icon:lock-simple}}Sold out</span><span class="ls7-c">30 of 30 seats taken</span></div>
  <p class="ls7-h">The March cohort of Data Storytelling is full</p>
  <p class="ls7-p">{{icon:calendar-blank}}<span>The next cohort opens for enrolment on 2 February. Waitlist members get 48 hours of early access before public launch.</span></p>
  <label class="ls7-lbl" for="ls7-in">Email for the waitlist</label>
  <div class="ls7-row">
    <span class="ls7-f">{{icon:envelope-simple}}<input class="ls7-in" id="ls7-in" type="email" autocomplete="email" required placeholder="you@company.com"></span>
    <button class="cl-btn ls7-btn" type="submit">Join the waitlist</button>
  </div>
  <p class="ls7-msg" role="status" aria-live="polite"></p>
</form>`,
      css: `
.ls7{max-width:460px;padding:var(--space-5);border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.ls7-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.ls7-pill{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:var(--radius-pill);background:var(--ink);color:var(--paper);font-size:12px;font-weight:700}
.ls7-pill .cl-icon{color:inherit;font-size:13px}
.ls7-c{font-size:13px;color:var(--ink-2)}
.ls7-h{margin:12px 0 6px;font:var(--display-weight) 20px/1.25 var(--font-display);color:var(--ink)}
.ls7-p{display:flex;gap:8px;margin:0 0 14px;font-size:14px;color:var(--ink-2)}
.ls7-p .cl-icon{margin-top:1px}
.ls7-lbl{display:block;margin-bottom:6px;font-size:13px;font-weight:600;color:var(--ink)}
.ls7-row{display:flex;gap:8px;flex-wrap:wrap}
.ls7-f{position:relative;flex:1 1 200px;display:flex}
.ls7-f .cl-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-3);pointer-events:none}
.ls7-in{width:100%;min-height:52px;padding:0 12px 0 40px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font:inherit}
.ls7-in:focus-visible{outline:3px solid var(--accent);outline-offset:1px}
.ls7-in[aria-invalid="true"]{border-color:var(--danger)}
.ls7-btn{cursor:pointer}
.ls7-msg{min-height:18px;margin:10px 0 0;font-size:13px;color:var(--ink)}`,
      js: `
(() => {
  document.querySelectorAll('.ls7').forEach((form) => {
    const input = form.querySelector('.ls7-in'), msg = form.querySelector('.ls7-msg');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!input.checkValidity()) { input.setAttribute('aria-invalid', 'true'); msg.textContent = 'Enter a valid work email.'; input.focus(); return; }
      input.removeAttribute('aria-invalid');
      msg.textContent = 'You are on the list. We will email you on 2 February, 48 hours before public enrolment.';
    });
  });
})();`
    },
    {
      id: 'limited-seats-application',
      name: 'Application-only programme',
      note: 'High-ticket mastermind: "Apply" not "Buy", criteria stated, places per intake and the reply time. Fits B2B coaching.',
      tags: ['high-ticket', 'B2B', 'coaching'],
      html: `
<div class="ls8">
  <p class="ls8-k">By application · 12 founders per intake</p>
  <p class="ls8-h">Operator Circle, spring 2027</p>
  <ul class="ls8-crit">
    <li>{{icon:chart-line-up}}Bootstrapped B2B company, €500k–€5M annual revenue</li>
    <li>{{icon:calendar-check}}You can attend 10 monthly calls on Thursdays, 16:00 CET</li>
    <li>{{icon:handshake}}One founder per industry, so no direct competitors in the room</li>
  </ul>
  <p class="ls8-state"><strong class="cl-tnum">5 of 12 places offered</strong> · applications close 31 January</p>
  <a class="cl-btn ls8-btn" href="#">Apply in 6 minutes {{icon:arrow-right:regular}}</a>
  <p class="ls8-reply">We reply to every application within 3 working days, yes or no.</p>
</div>`,
      css: `
.ls8{max-width:500px;padding:var(--space-6);border-radius:var(--radius-l);background:var(--ink);color:var(--paper)}
.ls8-k{margin:0 0 8px;font:500 12px/1.3 var(--font-mono);letter-spacing:.08em;text-transform:uppercase;opacity:.75}
.ls8-h{margin:0 0 16px;font:var(--display-weight) clamp(24px,3.4vw,30px)/1.1 var(--font-display);letter-spacing:-.01em}
.ls8-crit{margin:0 0 18px;padding:0;list-style:none;display:grid;gap:10px;font-size:15px}
.ls8-crit li{display:flex;gap:10px;align-items:flex-start;opacity:.92}
.ls8-crit .cl-icon{margin-top:1px;color:inherit;opacity:.85}
.ls8-state{margin:0 0 16px;font-size:14px;opacity:.9}
.ls8-btn{background:var(--paper);color:var(--ink)}
.ls8-btn:hover{background:var(--surface-2)}
.ls8-btn:focus-visible{outline-color:var(--paper)}
.ls8-reply{margin:12px 0 0;font-size:13px;opacity:.75}
@media (max-width:420px){.ls8{padding:var(--space-5)}}`
    },
    {
      id: 'limited-seats-inline-cta',
      name: 'Seats inside the button',
      note: 'Compact form for event cards and sticky bars: the remaining seats as the second line of the CTA.',
      tags: ['events', 'compact', 'mobile'],
      html: `
<div class="ls9">
  <div class="ls9-card">
    <div class="ls9-date" aria-hidden="true"><b>28</b><span>Nov</span></div>
    <div class="ls9-txt"><p class="ls9-t">Natural wine tasting, six Loire producers</p><p class="ls9-m">{{icon:map-pin}} Fri 19:00 · Cave Lumière, Lyon · €38</p></div>
    <div class="cl-photo ls9-ph">{{photo:s-restaurant|The cellar room at Cave Lumière}}</div>
  </div>
  <a class="cl-btn ls9-btn" href="#"><span class="ls9-a">Book a place {{icon:arrow-right:regular}}</span><span class="ls9-b">9 of 24 places left</span></a>
</div>`,
      css: `
.ls9{max-width:400px;display:grid;gap:12px}
.ls9-card{display:flex;gap:14px;align-items:center}
.ls9-date{flex:none;display:grid;place-items:center;width:58px;height:58px;border-radius:var(--radius-m);background:var(--accent-soft);color:var(--ink);text-align:center;line-height:1}
.ls9-date b{font:var(--display-weight) 22px/1 var(--font-display)}
.ls9-date span{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em}
.ls9-txt{flex:1}
.ls9-ph{flex:0 0 72px;aspect-ratio:1;border-radius:var(--radius-s)}
.ls9-t{margin:0;font-weight:700;color:var(--ink)}
.ls9-m{display:flex;align-items:center;gap:4px;margin:2px 0 0;font-size:13px;color:var(--ink-2)}
.ls9-btn{display:flex;flex-direction:column;gap:2px;min-height:58px;padding-block:8px}
.ls9-a{display:inline-flex;align-items:center;gap:8px}
.ls9-a .cl-icon{color:inherit}
.ls9-b{font-size:12px;font-weight:500;opacity:.85;font-variant-numeric:tabular-nums}`
    },
    {
      id: 'limited-seats-replay-fake',
      name: '"Limited seats" on a replay (DP)',
      note: 'The catalogued mismatch: an on-demand recording sold as a live event with a seat counter that never runs out.',
      tags: ['dark pattern', 'webinar'],
      dp: 'Fake capacity (US-011 common mistake, DP-012 family). A recorded webinar has no seats; the counter is set by hand and the "starts in 15 minutes" restarts for every visitor. That is a false claim of very limited availability (UCPD Annex I point 7, UK DMCC Act 2024 blacklist) and a misleading claim that the event is live. Honest alternative: "Watch the recording now", or a real live session with the platform seat cap.',
      html: `
<div class="ls10">
  <p class="ls10-live">{{icon:video-camera}}LIVE in 15 minutes</p>
  <p class="ls10-h">Free masterclass: 7-figure Amazon FBA in 90 days</p>
  <p class="ls10-seats">{{icon:fire}} Only <strong>3 seats</strong> left of 100</p>
  <a class="ls10-btn" href="#">Grab my seat</a>
  <p class="ls10-flag">{{icon:warning}}<span>Flag: it is a recording, the 15 minutes restart for every visitor and the 3 seats are typed in.</span></p>
</div>`,
      css: `
.ls10{max-width:340px;padding:var(--space-5);border:1px dashed var(--danger);border-radius:var(--radius-m);background:var(--surface)}
.ls10-live{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--danger-ink)}
.ls10-live .cl-icon{color:inherit;font-size:16px}
.ls10-h{margin:0 0 8px;font:var(--display-weight) 19px/1.25 var(--font-display);color:var(--ink)}
.ls10-seats{display:flex;align-items:center;gap:6px;margin:0 0 14px;font-size:14px;color:var(--ink)}
.ls10-seats .cl-icon{color:var(--danger-ink)}
.ls10-btn{display:flex;justify-content:center;align-items:center;min-height:48px;border-radius:var(--radius-btn);background:var(--danger);color:#fff;font-weight:700;text-decoration:none}
.ls10-btn:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.ls10-flag{display:flex;gap:6px;margin:10px 0 0;font-size:12px;color:var(--ink-2)}
.ls10-flag .cl-icon{color:var(--danger-ink);font-size:16px}`
    }
  ]
});
