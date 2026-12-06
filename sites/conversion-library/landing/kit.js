/*
  Landing kit: shared behaviour for all landing variants. Plain ES2020, no dependencies.
  Each page styles everything through its own CSS; the kit only adds structure, state and a few
  --k-* variables (see kit.css). Data comes from data.js (window.LP).
*/
(function () {
  const LP = window.LP;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LOC = LP.locale || 'en-GB';
  const num = (n) => n.toLocaleString(LOC);
  const eur = LOC === 'en-GB' ? (n) => '€' + num(n) : (n) => num(n) + '\u00a0€';
  /* UI strings: English defaults, overridden per page by LP.str (see data-it.js). */
  const T = Object.assign({
    rated: (s) => 'Rated ' + s + ' out of 5', reviewsOn: (n, p) => n + ' reviews on ' + p, join: (n) => 'Join <strong>' + n + '</strong> members',
    logosLabel: 'Teams using the library', outOf5: (n) => n + ' out of 5 stars', verified: 'Verified member', starsN: (n) => n + ' stars',
    bonusLead: 'Bonus while seats last:', totalValue: 'Total value', compareLabel: 'Comparison table', feature: 'Feature',
    fitYes: 'This is for you if', fitNo: 'This is not for you if', days: 'days', regularPrice: (p) => 'Regular price ' + p,
    oneOff: 'one payment, lifetime access', installments: (n, x) => 'or ' + n + ' × ' + x + '. About €0.41 a day for a year.',
    cdLabel: 'Founding price ends in', cdUnits: ['d', 'h', 'm', 's'],
    seats: (l, t, b) => '<strong>' + l + ' of ' + t + '</strong> founding seats left. ' + b + ' founder teardowns left, because Jacopo records each one himself.',
    capLabel: 'Email for the free sample', capPh: 'you@company.com', capBtn: 'Send me 3 free elements',
    capWhy: ' We send it because the full library sits behind a login. No spam, unsubscribe in one click.',
    buyBtn: 'Get full access', buyFor: ' for ', buyMicro: '60-day Ship-It Guarantee. Instant access. VAT included.',
    dayN: (d) => d + (d === 1 ? ' day' : ' days'),
    errEmail: 'Check the email: it needs an @ and a domain, like name@company.com.', errEmpty: 'Enter your email to get the free sample.',
    thanks: (v, p) => '<strong>Sent to ' + v + '.</strong> Open the email from Jacopo and click the link: your 3 elements are inside. While you wait, <button type="button" class="k-link" data-checkout>see the full library for ' + p + '</button>.',
    co: { close: 'Close checkout', progress: 'Checkout progress', steps: ['Email', 'Plan', 'Payment'], h1: 'Start with your email',
      p1: 'We create your login with it, because the library sits behind a members area.', email: 'Email', errEmail: 'Enter a valid email, like name@company.com.',
      next: 'Continue', h2: 'Choose your plan', solo: 'Solo', soloSub: '1 person', team: 'Team', teamSub: 'Up to 5 people',
      bump: '<strong>Add the Copy Pack for €29.</strong> 140 headline, CTA and microcopy lines from the study, sorted by element. Most members add it.',
      toPay: 'Continue to payment', h3: 'Payment', lock: 'Secure checkout by Stripe. Card details never touch our server.', card: 'Card number',
      exp: 'Expiry', cvc: 'CVC', expPh: 'MM / YY', pay: 'Pay and get access', guarantee: (g) => g.name + ': ' + g.days + ' days, one email, every euro back.',
      h4: 'You are in.', p4: 'Your login link is on its way to <strong class="k-em"></strong>. Next, in this order:',
      after: ['Open the checklist and pick the page you will fix first.', 'Find its element in the catalog and copy the layout that matches your site.', 'Send Jacopo the URL for your founder teardown.'],
      closeBtn: 'Close', sim: 'Simulated checkout: no payment is taken.', total: (plan, bump, t) => plan + (bump ? ' + Copy Pack' : '') + ': <strong>' + t + '</strong>, VAT included',
      confirming: 'Confirming with your bank…' },
    toastLabel: 'Recent purchases', toast: (a) => '<strong>' + a.name + ' from ' + a.city + '</strong> joined the ' + a.plan + ' plan', toastHide: 'Hide purchase notifications',
    lifetime: 'lifetime', access: 'Get access',
    exitH: 'Take 3 elements with you', exitP: 'The rating line, the guarantee and the CTA cluster, each with 10 layouts and their rules. Free, by email.',
    exitBtn: 'Send them', noThanks: 'No thanks', close: 'Close',
    techShow: (n) => 'Show the ' + n + ' techniques on this page', techHide: 'Hide the techniques', techShowAgain: 'Show the techniques on this page',
    simBadge: 'Simulated proof: replace before launch',
    stickyLead: 'The library, free', stickyBtn: 'Get access', sheetH: '', sheetP: ''
  }, LP.str || {});
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join('');
  const deadline = new Date(LP.offer.deadline);
  const expired = () => Date.now() >= deadline.getTime();
  const sim = (on) => (on && LP.SIMULATED ? ' data-sim' : '');

  /* ---------- small renderers ---------- */
  function stars(score, label) {
    const pct = Math.max(0, Math.min(100, (score / 5) * 100));
    return `<span class="k-stars" role="img" aria-label="${label || T.rated(score)}"><span style="width:${pct}%"></span></span>`;
  }
  function ratingLine() {
    const r = LP.rating;
    return `<a class="k-rating" href="#reviews"${sim(r.sim)}>${stars(r.score)}<strong>${r.score}</strong><span>${T.reviewsOn(num(r.count), r.platform)}</span></a>`;
  }
  function avatars(n) {
    const hues = [18, 200, 140, 330, 45, 260];
    const people = LP.testimonials.slice(0, n || 5);
    return `<span class="k-avatars"${sim(LP.members.sim)}>${people
      .map((p, i) => `<span class="k-av" style="--h:${hues[i % hues.length]}" aria-hidden="true">${initials(p.name)}</span>`)
      .join('')}<span class="k-av-l">${T.join(num(LP.members.count))}</span></span>`;
  }

  const R = {
    rating: ratingLine,
    avatars: () => avatars(5),
    logos: () =>
      `<ul class="k-logos" aria-label="${T.logosLabel}">${LP.logos
        .map((l) => `<li${sim(l.sim)} style="font-family:${l.font};font-weight:${l.weight}">${esc(l.name)}</li>`)
        .join('')}</ul>`,
    stats: () =>
      `<dl class="k-stats">${LP.stats.map((s) => `<div${sim(s.sim)}><dt>${s.n}</dt><dd>${s.l}</dd></div>`).join('')}</dl>`,
    problems: () => `<ul class="k-problems">${LP.problems.map((p) => `<li>${p}</li>`).join('')}</ul>`,
    inside: () => `<ul class="k-inside">${LP.inside.map((p) => `<li>${p}</li>`).join('')}</ul>`,
    testimonials: (el) => {
      const n = +el.dataset.limit || LP.testimonials.length;
      return `<div class="k-quotes">${LP.testimonials
        .slice(0, n)
        .map(
          (t) => `<figure class="k-quote"${sim(t.sim)}>${stars(t.stars || 5, T.outOf5(t.stars || 5))}<blockquote>${esc(t.quote)}</blockquote><p class="k-result">${esc(t.result)}</p><figcaption><span class="k-av" aria-hidden="true" style="--h:${(t.name.length * 37) % 360}">${initials(t.name)}</span><span><strong>${esc(t.name)}</strong>${esc(t.role)}, ${esc(t.company)}</span><span class="k-verified">${T.verified}</span></figcaption></figure>`
        )
        .join('')}</div>`;
    },
    summary: () => {
      const r = LP.rating;
      return `<div class="k-summary"${sim(r.sim)}><div class="k-sum-big"><strong>${r.score}</strong>${stars(r.score)}<span>${T.reviewsOn(num(r.count), r.platform)}</span></div><ul>${r.dist
        .map((p, i) => `<li><span>${T.starsN(5 - i)}</span><i style="--p:${p}%"></i><span>${p}%</span></li>`)
        .join('')}</ul></div>`;
    },
    stack: () => {
      const o = LP.offer;
      const total = o.stack.reduce((a, b) => a + b.value, 0) + o.bonus.value;
      return `<ul class="k-stack">${o.stack.map((s) => `<li><span>${s.name}</span><span>${eur(s.value)}</span></li>`).join('')}<li class="k-stack-bonus" data-founding><span><strong>${T.bonusLead}</strong> ${o.bonus.name}. ${o.bonus.what}</span><span>${eur(o.bonus.value)}</span></li></ul><p class="k-stack-total"><span>${T.totalValue}</span><s>${eur(total)}</s></p>`;
    },
    compare: () => {
      const c = LP.comparison;
      return `<div class="k-table-wrap" tabindex="0" role="region" aria-label="${T.compareLabel}"><table class="k-compare"><thead><tr><th scope="col"><span class="k-sr">${T.feature}</span></th>${c.cols
        .map((h, i) => `<th scope="col"${i === 0 ? ' class="k-us"' : ''}>${h}</th>`)
        .join('')}</tr></thead><tbody>${c.rows
        .map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((v, i) => `<td data-label="${c.cols[i]}"${i === 0 ? ' class="k-us"' : ''}>${v}</td>`).join('')}</tr>`)
        .join('')}</tbody></table></div>`;
    },
    fit: () =>
      `<div class="k-fit"><div><h3>${T.fitYes}</h3><ul>${LP.fit.yes.map((x) => `<li>${x}</li>`).join('')}</ul></div><div><h3>${T.fitNo}</h3><ul>${LP.fit.no
        .map((x) => `<li>${x}</li>`)
        .join('')}</ul></div></div>`,
    faq: () => `<div class="k-faq">${LP.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`,
    gift: () => `<ul class="k-inside k-gift">${LP.offer.stack.map((s) => `<li>${s.name}</li>`).join('')}</ul>`,
    guarantee: () => {
      const g = LP.offer.guarantee;
      return `<div class="k-guarantee"><div class="k-seal" aria-hidden="true"><strong>${g.days}</strong><span>${T.days}</span></div><div><h3>${g.name}</h3><p>${g.promise}</p><p class="k-sign">${g.signer}</p></div></div>`;
    },
    founder: () => {
      const f = LP.founder;
      return `<div class="k-founder"><img src="${f.photo}" alt="${f.name}" width="480" height="480" loading="lazy" /><div><p class="k-why">“${f.why}”</p><p class="k-fname"><strong>${f.name}</strong>${f.role}</p><ul>${f.facts.map((x) => `<li>${x}</li>`).join('')}</ul></div></div>`;
    },
    price: () => {
      const o = LP.offer;
      return `<div class="k-price" data-founding><s aria-label="${T.regularPrice(eur(o.regular))}">${eur(o.regular)}</s><strong>${eur(o.founding)}</strong><span>${T.oneOff}</span><small>${T.installments(o.installments, eur(o.installment))}</small></div><div class="k-price" data-after hidden><strong>${eur(o.regular)}</strong><span>${T.oneOff}</span></div>`;
    },
    countdown: () =>
      `<div class="k-cd" data-founding role="timer" aria-live="off"><span class="k-cd-l">${T.cdLabel}</span><span class="k-cd-t" data-cd><b data-d>00</b><i>${T.cdUnits[0]}</i><b data-h>00</b><i>${T.cdUnits[1]}</i><b data-m>00</b><i>${T.cdUnits[2]}</i><b data-s>00</b><i>${T.cdUnits[3]}</i></span><span class="k-cd-r">${LP.offer.deadlineReason}</span></div>`,
    seats: () => {
      const o = LP.offer;
      const left = o.seatsTotal - o.seatsTaken;
      return `<div class="k-seats" data-founding${sim(o.sim_seats)}><div class="k-bar"><i style="--p:${(o.seatsTaken / o.seatsTotal) * 100}%"></i></div><p>${T.seats(left, o.seatsTotal, o.bonus.capacity - o.bonus.taken)}</p></div>`;
    },
    capture: (el) =>
      `<form class="k-capture" data-capture novalidate><label for="${el.dataset.id || 'em'}">${T.capLabel}</label><div class="k-capture-row"><input id="${el.dataset.id || 'em'}" type="email" name="email" autocomplete="email" inputmode="email" placeholder="${T.capPh}" required aria-describedby="${el.dataset.id || 'em'}-m" /><button type="submit">${el.dataset.label || T.capBtn}</button></div><p class="k-micro" id="${el.dataset.id || 'em'}-m">${LP.offer.freeSample}${T.capWhy}</p></form>`,
    buy: (el) =>
      `<button type="button" class="k-buy" data-checkout>${el.dataset.label || T.buyBtn}<span data-founding>${T.buyFor}${eur(LP.offer.founding)}</span><span data-after hidden>${T.buyFor}${eur(LP.offer.regular)}</span></button><p class="k-micro k-buy-m">${T.buyMicro}</p>`
  };

  function render() {
    $$('[data-render]').forEach((el) => {
      const fn = R[el.dataset.render];
      if (fn) el.innerHTML = fn(el);
    });
    $$('[data-fill]').forEach((el) => {
      const v = el.dataset.fill.split('.').reduce((o, k) => o && o[k], LP);
      if (v != null) el.textContent = typeof v === 'number' ? num(v) : v;
    });
  }

  /* ---------- deadline: real, enforced ---------- */
  function deadlineState() {
    const done = expired();
    $$('[data-founding]').forEach((e) => (e.hidden = done));
    $$('[data-after]').forEach((e) => (e.hidden = !done));
  }
  function tick() {
    const ms = Math.max(0, deadline - Date.now());
    const p = (n) => String(n).padStart(2, '0');
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    $$('[data-cd]').forEach((t) => {
      t.querySelector('[data-d]').textContent = p(d);
      t.querySelector('[data-h]').textContent = p(h);
      t.querySelector('[data-m]').textContent = p(m);
      t.querySelector('[data-s]').textContent = p(s);
    });
    $$('[data-days-left]').forEach((t) => (t.textContent = T.dayN(d)));
    if (!ms) deadlineState();
  }

  /* ---------- email capture ---------- */
  const okEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function bindCapture(form) {
    const input = form.querySelector('input[type=email]');
    const micro = form.querySelector('.k-micro');
    const base = micro.innerHTML;
    const err = (msg) => {
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      micro.innerHTML = msg ? `<span class="k-err">${msg}</span>` : base;
    };
    input.addEventListener('blur', () => input.value && err(okEmail(input.value.trim()) ? '' : T.errEmail));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = input.value.trim();
      if (!okEmail(v)) { err(v ? T.errEmail : T.errEmpty); input.focus(); return; }
      sessionStorage.setItem('lp-email', v);
      form.classList.add('k-done');
      form.innerHTML = `<div class="k-thanks" role="status">${T.thanks(esc(v), eur(expired() ? LP.offer.regular : LP.offer.founding))}</div>`;
      track('lead', { where: form.closest('section,article')?.id || 'page' });
      document.dispatchEvent(new CustomEvent('lp:lead', { detail: { form, email: v } }));
    });
  }

  /* ---------- checkout (simulated, 3 steps) ---------- */
  let dlg;
  function checkout(plan) {
    const o = LP.offer;
    const price = expired() ? o.regular : o.founding;
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'k-dialog';
      dlg.setAttribute('aria-labelledby', 'k-dlg-h');
      document.body.appendChild(dlg);
      dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    }
    const email = sessionStorage.getItem('lp-email') || '';
    const C = Object.assign({}, T.co);
    dlg.innerHTML = `<form method="dialog" class="k-co" novalidate>
      <button class="k-x" value="close" aria-label="${C.close}">×</button>
      <ol class="k-steps" aria-label="${C.progress}"><li aria-current="step">${C.steps[0]}</li><li>${C.steps[1]}</li><li>${C.steps[2]}</li></ol>
      <div class="k-pane" data-step="1">
        <h2 id="k-dlg-h">${C.h1}</h2>
        <p>${C.p1}</p>
        <label for="k-co-em">${C.email}</label><input id="k-co-em" type="email" autocomplete="email" required value="${esc(email)}" placeholder="${T.capPh}" />
        <p class="k-err" hidden>${C.errEmail}</p>
        <button type="button" class="k-next">${C.next}</button>
      </div>
      <div class="k-pane" data-step="2" hidden>
        <h2>${C.h2}</h2>
        <label class="k-plan"><input type="radio" name="plan" value="solo" ${plan !== 'team' ? 'checked' : ''} /><span><strong>${C.solo}</strong>${C.soloSub}</span><b>${eur(price)}</b></label>
        <label class="k-plan"><input type="radio" name="plan" value="team" ${plan === 'team' ? 'checked' : ''} /><span><strong>${C.team}</strong>${C.teamSub}</span><b>${eur(o.team)}</b></label>
        <label class="k-bump"><input type="checkbox" name="bump" /><span>${C.bump}</span></label>
        <button type="button" class="k-next">${C.toPay}</button>
      </div>
      <div class="k-pane" data-step="3" hidden>
        <h2>${C.h3}</h2>
        <p class="k-total"></p>
        <div class="k-card-box"><p class="k-lock">${C.lock}</p><label for="k-cc">${C.card}</label><input id="k-cc" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" /><div class="k-row2"><div><label for="k-exp">${C.exp}</label><input id="k-exp" autocomplete="cc-exp" placeholder="${C.expPh}" /></div><div><label for="k-cvc">${C.cvc}</label><input id="k-cvc" autocomplete="cc-csc" inputmode="numeric" placeholder="123" /></div></div></div>
        <button type="button" class="k-pay">${C.pay}</button>
        <p class="k-micro">${C.guarantee(o.guarantee)}</p>
      </div>
      <div class="k-pane" data-step="4" hidden>
        <h2>${C.h4}</h2>
        <p>${C.p4}</p>
        <ol class="k-next-steps">${C.after.map((x) => `<li>${x}</li>`).join('')}</ol>
        <button value="close" class="k-next">${C.closeBtn}</button>
      </div>
      <p class="k-simnote">${C.sim}</p>
    </form>`;
    const steps = $$('.k-steps li', dlg);
    const go = (n) => {
      $$('.k-pane', dlg).forEach((p) => (p.hidden = +p.dataset.step !== n));
      steps.forEach((s, i) => (i === n - 1 ? s.setAttribute('aria-current', 'step') : s.removeAttribute('aria-current'), s.classList.toggle('k-past', i < n - 1)));
      const f = $(`[data-step="${n}"] input, [data-step="${n}"] button`, dlg);
      f && f.focus();
    };
    const panes = $$('.k-pane', dlg);
    panes[0].querySelector('.k-next').onclick = () => {
      const v = $('#k-co-em', dlg).value.trim();
      const bad = !okEmail(v);
      panes[0].querySelector('.k-err').hidden = !bad;
      $('#k-co-em', dlg).setAttribute('aria-invalid', bad);
      if (bad) return;
      sessionStorage.setItem('lp-email', v);
      go(2);
    };
    panes[1].querySelector('.k-next').onclick = () => {
      const team = $('input[name=plan]:checked', dlg).value === 'team';
      const bump = $('input[name=bump]', dlg).checked;
      const t = (team ? o.team : price) + (bump ? 29 : 0);
      $('.k-total', dlg).innerHTML = C.total(team ? C.team : C.solo, bump, eur(t));
      go(3);
    };
    panes[2].querySelector('.k-pay').onclick = () => {
      const b = panes[2].querySelector('.k-pay');
      b.disabled = true;
      b.textContent = C.confirming;
      setTimeout(() => { $('.k-em', dlg).textContent = sessionStorage.getItem('lp-email'); go(4); track('purchase'); }, 1200);
    };
    dlg.showModal();
    go(email ? 2 : 1);
    track('checkout_open', { plan });
  }

  /* ---------- activity toast (real purchases only: replace data source at launch) ---------- */
  function toasts() {
    if (!LP.activity.length) return;
    const t = document.createElement('aside');
    t.className = 'k-toast';
    t.setAttribute('aria-label', T.toastLabel);
    if (LP.SIMULATED) t.setAttribute('data-sim', '');
    document.body.appendChild(t);
    let i = 0, shown = 0;
    const show = () => {
      if (shown >= 3 || sessionStorage.getItem('lp-toast-off')) return;
      const a = LP.activity[i++ % LP.activity.length];
      t.innerHTML = `<p>${T.toast(a)} <span>${a.ago}</span></p><small>${LP.activityNote}</small><button type="button" aria-label="${T.toastHide}">×</button>`;
      t.querySelector('button').onclick = () => { sessionStorage.setItem('lp-toast-off', 1); t.classList.remove('k-on'); };
      t.classList.add('k-on');
      shown++;
      setTimeout(() => t.classList.remove('k-on'), 6500);
      setTimeout(show, 22000);
    };
    setTimeout(show, 14000);
  }

  /* ---------- sticky mobile CTA, shows after the hero ---------- */
  /* ---------- lead mode: bottom sheet with the email field ---------- */
  let sheetDlg;
  function sheet() {
    if (!sheetDlg) {
      sheetDlg = document.createElement('dialog');
      sheetDlg.className = 'k-dialog k-sheet';
      sheetDlg.setAttribute('aria-labelledby', 'k-sheet-h');
      sheetDlg.innerHTML = `<div class="k-dlg-body"><button type="button" class="k-x" data-close aria-label="${T.close}">×</button><h2 id="k-sheet-h">${T.sheetH || T.exitH}</h2><p>${T.sheetP || T.exitP}</p><div data-render="capture" data-id="sh-em"></div></div>`;
      document.body.appendChild(sheetDlg);
      const c = sheetDlg.querySelector('[data-render]');
      c.innerHTML = R.capture(c);
      bindCapture(c.querySelector('[data-capture]'));
      sheetDlg.addEventListener('click', (ev) => { if (ev.target === sheetDlg || ev.target.closest('[data-close]')) sheetDlg.close(); });
    }
    sheetDlg.showModal();
    setTimeout(() => sheetDlg.querySelector('input')?.focus(), 60);
    track('sheet_open');
  }

  function stickyLead() {
    const bar = document.createElement('div');
    bar.className = 'k-sticky k-sticky-lead';
    bar.innerHTML = `<span>${T.stickyLead}</span><button type="button" data-lead>${T.stickyBtn}</button>`;
    document.body.appendChild(bar);
    const seen = new Set();
    const update = () => bar.classList.toggle('k-on', !seen.size && !sessionStorage.getItem('lp-email') && scrollY > innerHeight * 0.6);
    const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); update(); });
    $$('[data-capture]').forEach((f) => io.observe(f));
    addEventListener('scroll', update, { passive: true });
    document.addEventListener('lp:lead', () => { bar.classList.remove('k-on'); sheetDlg?.open && setTimeout(() => sheetDlg.close(), 2600); });
  }

  function sticky() {
    if (LP.leadOnly) return stickyLead();
    const hero = $('[data-hero]');
    if (!hero) return;
    const bar = document.createElement('div');
    bar.className = 'k-sticky';
    bar.innerHTML = `<span><strong data-founding>${eur(LP.offer.founding)}</strong><strong data-after hidden>${eur(LP.offer.regular)}</strong> ${T.lifetime}</span><button type="button" data-checkout>${T.access}</button>`;
    document.body.appendChild(bar);
    new IntersectionObserver(([e]) => bar.classList.toggle('k-on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(hero);
  }

  /* ---------- exit intent, desktop only, once per session, offers the free sample ---------- */
  function exitIntent() {
    if (matchMedia('(pointer:coarse)').matches) return;
    const fire = (e) => {
      if (e.clientY > 8 || sessionStorage.getItem('lp-exit') || sessionStorage.getItem('lp-email') || (dlg && dlg.open)) return;
      sessionStorage.setItem('lp-exit', 1);
      const d = document.createElement('dialog');
      d.className = 'k-dialog k-exit';
      d.setAttribute('aria-labelledby', 'k-exit-h');
      d.innerHTML = `<div class="k-dlg-body"><button type="button" class="k-x" data-close aria-label="${T.close}">×</button><h2 id="k-exit-h">${T.exitH}</h2><p>${T.exitP}</p><div data-render="capture" data-id="ex-em" data-label="${T.exitBtn}"></div><button type="button" class="k-plain" data-close>${T.noThanks}</button></div>`;
      document.body.appendChild(d);
      d.querySelector('[data-render]').innerHTML = R.capture(d.querySelector('[data-render]'));
      bindCapture(d.querySelector('[data-capture]'));
      d.addEventListener('click', (ev) => { if (ev.target === d || ev.target.closest('[data-close]')) d.close(); });
      d.showModal();
      track('exit_intent');
    };
    setTimeout(() => document.documentElement.addEventListener('mouseout', (e) => !e.relatedTarget && fire(e)), 8000);
  }

  /* ---------- "show the techniques" overlay: the page explains itself ---------- */
  function techniques() {
    const tagged = $$('[data-tech]');
    if (!tagged.length) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'k-tech-toggle';
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = T.techShow(tagged.reduce((n, e) => n + e.dataset.tech.split(';').length, 0));
    document.body.appendChild(b);
    tagged.forEach((el) => {
      const chip = document.createElement('span');
      chip.className = 'k-tech';
      chip.innerHTML = el.dataset.tech.split(';').map((t) => `<span>${t.trim()}</span>`).join('');
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      el.appendChild(chip);
    });
    b.onclick = () => {
      const on = document.documentElement.classList.toggle('k-show-tech');
      b.setAttribute('aria-pressed', on);
      b.textContent = on ? T.techHide : T.techShowAgain;
    };
  }

  /* ---------- simulated-proof badge (development only) ---------- */
  function simBadge() {
    if (!LP.SIMULATED) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'k-sim-badge';
    b.textContent = T.simBadge;
    b.setAttribute('aria-pressed', 'false');
    b.onclick = () => b.setAttribute('aria-pressed', document.documentElement.classList.toggle('k-show-sim'));
    document.body.appendChild(b);
  }

  /* ---------- one reveal per section, via IntersectionObserver ---------- */
  function reveal() {
    const els = $$('.rv');
    if (reduce || !('IntersectionObserver' in window)) return els.forEach((e) => e.classList.add('in'));
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -10% 0px' });
    els.forEach((e) => io.observe(e));
  }

  function track(event, props) {
    (window.dataLayer = window.dataLayer || []).push({ event, ...props });
  }

  function init() {
    render();
    deadlineState();
    tick();
    setInterval(tick, 1000);
    $$('[data-capture]').forEach(bindCapture);
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-checkout]');
      if (b) { e.preventDefault(); checkout(b.dataset.plan); return; }
      if (e.target.closest('[data-lead]')) { e.preventDefault(); sheet(); }
    });
    toasts();
    sticky();
    exitIntent();
    techniques();
    simBadge();
    reveal();
  }
  window.LPK = { stars, eur, R, checkout, expired, sheet };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
