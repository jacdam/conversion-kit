(() => {
  // Builds the per-variant validation script: on blur only, clears as soon as the value becomes valid (FC-006/FC-007).
  const formJs = (p, extra) => `
const root = document.querySelector('.${p}');
if (!root) return;
const form = root.querySelector('form');
const done = root.querySelector('.${p}-done');
const fields = [...form.querySelectorAll('[data-v]')];
const msg = (el) => {
  const v = el.value.trim();
  if (el.required && !v) return el.dataset.req || 'This field is needed to reply to you.';
  if (!v) return '';
  if (el.type === 'email' && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v)) return el.dataset.bad;
  if (el.type === 'tel' && v.replace(/[^0-9]/g, '').length < 9) return el.dataset.bad;
  if (el.type === 'url' && !/^(https?:\\/\\/)?[^\\s.]+\\.[^\\s]{2,}/.test(v)) return el.dataset.bad;
  return '';
};
const show = (el, m) => {
  const wrap = el.closest('.${p}-f');
  const err = root.querySelector('#' + el.id + '-err');
  el.setAttribute('aria-invalid', m ? 'true' : 'false');
  wrap.classList.toggle('${p}-bad', !!m);
  wrap.classList.toggle('${p}-good', !m && 'ok' in el.dataset && !!el.value.trim());
  if (err) err.textContent = m;
};
fields.forEach((el) => {
  el.addEventListener('blur', () => { if (el.value.trim() || el.dataset.touched) show(el, msg(el)); el.dataset.touched = 1; });
  el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true' && !msg(el)) show(el, ''); });
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const bad = fields.filter((el) => { const m = msg(el); show(el, m); return m; });
  const sum = root.querySelector('.${p}-sum');
  if (sum) {
    sum.hidden = bad.length < 3;
    sum.innerHTML = bad.length < 3 ? '' : '<p>Fix ' + bad.length + ' fields to continue:</p><ul>' + bad.map((el) => '<li><a href="#' + el.id + '">' + form.querySelector('label[for="' + el.id + '"]').firstChild.textContent.trim() + '</a></li>').join('') + '</ul>';
  }
  if (bad.length) { bad[0].focus(); return; }
  const btn = form.querySelector('[type="submit"]');
  const label = btn.innerHTML;
  btn.disabled = true;
  btn.textContent = 'Sending…';
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = label;
    form.hidden = true;
    done.hidden = false;
    done.focus();
  }, 650);
});
root.querySelectorAll('[data-reset]').forEach((b) => b.addEventListener('click', () => {
  form.reset();
  fields.forEach((el) => { delete el.dataset.touched; show(el, ''); });
  done.hidden = true;
  form.hidden = false;
}));
${extra || ''}`;

  // Field chrome shared by every variant: icon inside the input (accent on focus), "Looks good" and error rows with icons.
  const OK = (p) => `<p class="${p}-ok">{{icon:check-circle:fill}}Looks good</p>`;
  const ERR = (p, id) => `<div class="${p}-msg">{{icon:warning-circle}}<p class="${p}-err" id="${id}-err" aria-live="polite"></p></div>`;
  const fieldCss = (p, h = 52) => `
.${p}-in{position:relative}
.${p}-in>input{width:100%;min-height:${h}px;padding:0 14px 0 44px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);font:400 16px/1.2 var(--font-text);transition:border-color .2s,box-shadow .2s}
.${p}-in>input:hover{border-color:var(--ink-3)}
.${p}-in>input:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}
.${p}-in>.cl-icon{position:absolute;left:14px;top:50%;width:20px;height:20px;transform:translateY(-50%);color:var(--ink-3);pointer-events:none;transition:color .2s}
.${p}-in:focus-within>.cl-icon{color:var(--accent)}
.${p}-bad .${p}-in>input{border-color:var(--danger);box-shadow:0 0 0 1px var(--danger)}
.${p}-bad .${p}-in>.cl-icon{color:var(--danger-ink)}
.${p}-good .${p}-in>input{border-color:var(--positive)}
.${p}-ok{display:none;align-items:center;gap:6px;margin:0;font-size:13px;font-weight:500;color:var(--positive-ink)}
.${p}-good .${p}-ok{display:flex}
.${p}-msg{display:flex;align-items:flex-start;gap:6px;color:var(--danger-ink)}
.${p}-msg:has(.${p}-err:empty){display:none}
.${p}-ok>.cl-icon,.${p}-msg>.cl-icon{width:16px;height:16px;color:inherit}
.${p}-msg>.cl-icon{margin-top:2px}
.${p}-err{margin:0;font-size:14px;font-weight:500;color:var(--danger-ink)}`;

  CL.element({
    id: 'lead-form',
    family: 'capture',
    name: 'Lead form (single step)',
    summary: 'A one-screen form of 3–5 fields with labels above, required and optional both marked, inline validation on blur and a button that names what the visitor gets.',
    what: 'The lead form is where interest becomes a contact, so every field, label and error message is a cost or a reassurance. Forms that follow usability guidelines get 78% error-free first submissions against 42% (Seckler et al., CHI 2014), and the type of field matters more than the raw count: textareas and selects depress conversion, short text fields cost little.',
    use: [
      'Free or low-commitment offers: quote request, callback, lead magnet, demo, newsletter with a named benefit.',
      'When you need **3–5 pieces of information** and none of them is sensitive enough to scare a cold visitor.',
      'When the next step is a call: swap the form for an **inline booking embed** after 1–3 qualifying questions (FC-019).'
    ],
    avoid: [
      'You need more than 5 fields or a budget/phone up front: split it into a multi-step form with the easy question first.',
      'High-ticket offer to cold traffic: put the full form after the proof and anchor to it from the hero.',
      'A "Download" button that opens a popup with the form: one step more than an inline form (PS-011).'
    ],
    placement: 'In the hero when the action is simple (FC-020), otherwise after the proof with an anchor from the hero CTA. One column **320–480 px** wide on desktop, full width on mobile; fields **48–56 px** tall; label **4–8 px** above the field.',
    rules: [
      '**3–5 fields**, single-line text where possible. No required textarea; an optional one shows 2–3 lines and an example below it.',
      'One field per row in a single column. Only short related fields share a row (postcode + city; expiry + CVC). One **"Full name"** field, never first/last split.',
      'Label **above** the field, regular weight, **14–16 px**, always visible. Placeholder only for a format example, never instead of the label.',
      'Mark required fields with an asterisk **and** write "(optional)" next to optional ones. No "all fields are required" banner.',
      'Validate **on blur**, never while typing; remove the error **as soon as** the value becomes valid. Green check only on hard fields (email, phone, VAT, card).',
      'Error text **under the field**, 14 px, icon + text (never colour alone), saying **what to do**: "Add the full email, like name@company.com". Keep everything typed after an error.',
      'Correct `type`, `inputmode` and `autocomplete` on every field (`name`, `email`, `tel`, `organization`, `url`, `postal-code`); `autocorrect="off"` and `spellcheck="false"` on email and names.',
      'Submit = receive verb + specific object, 2–5 words ("Get my quote in 24 h"), **48–56 px**, full form width, always enabled. One line of positive reassurance below, ≤ 10 words, without naming spam.',
      'Phone optional, or explain why next to the label ("Only to arrange the survey"). The exception is local services where the call is the product.'
    ],
    mistakes: [
      'Placeholder-only "minimal" forms in light grey: users lose the label as soon as they type.',
      'Red error on focus or at the first keystroke ("yelling at me").',
      'Submit button disabled until the form is valid, hiding why it is blocked.',
      '"Submit" or "Send" as the button label; "We never spam you" under it (−18.70% in the BettingExpert test).',
      'Phone required with no reason: 14% of shoppers would never give it (Baymard).'
    ],
    principles: [
      { id: 'AF-018', name: 'Number of form fields', grade: 'C', note: 'Ask only what this step needs; textareas and multiple selects cost most.' },
      { id: 'AF-021', name: 'Sensitive fields (phone, personal data)', grade: 'C', note: 'Phone optional or explained, asked after email, except local lead gen.' },
      { id: 'AF-037', name: 'Autofill and prefilled data', grade: 'C' },
      { id: 'CP-096', name: 'Form microcopy (reason-why for each field)', grade: 'C', note: 'Explain why you ask and what happens next.' },
      { id: 'CP-070', name: 'CTA that communicates value, not a task', grade: 'C' },
      { id: 'IP-038', name: 'Booking a call as commitment', grade: 'B', note: 'An embedded calendar turns the conversion into a scheduled commitment.' }
    ],
    evidence: 'Seckler et al. (CHI 2014): guideline-compliant forms **78%** error-free first submissions vs **42%**. Wroblewski/Etre (2009, n = 22): inline validation on blur **+22%** success, **−22%** errors, **−42%** completion time. Penzo (2006): label above → field in **50 ms** vs ~**500 ms** with left-aligned labels. Baymard (n = 1,026): **14%** would never give their phone number.',
    designRules: ['FC-001', 'FC-002', 'FC-003', 'FC-004', 'FC-005', 'FC-006', 'FC-007', 'FC-008', 'FC-011', 'FC-012', 'FC-019', 'MO-012', 'MO-013', 'PS-011'],
    sources: [
      { label: 'A List Apart, Wroblewski, Inline validation in web forms', url: 'https://alistapart.com/article/inline-validation-in-web-forms/' },
      { label: 'Baymard, Required and optional form fields', url: 'https://baymard.com/blog/required-optional-form-fields' },
      { label: 'Baymard, Inline form validation', url: 'https://baymard.com/blog/inline-form-validation' }
    ],
    checklist: [
      '**3–5 fields, labels above, required and optional both marked, validation on blur with errors that say what to do.**',
      'Every field has the right type, inputmode and autocomplete; submit says what you get and stays enabled.',
      'If the next step is a call, use an inline booking embed instead of a generic form.'
    ],
    variants: [
      {
        id: 'lead-form-quote-card',
        name: 'Quote request card',
        note: 'The baseline for agencies and studios: 4 fields in one column, optional website marked, reassurance line under a button that names the deliverable.',
        tags: ['agency', 'B2B', 'services'],
        html: `
<div class="lf1">
  <form class="lf1-card cl-spot" novalidate aria-labelledby="lf1-t">
    <span class="cl-icon-tile lf1-tile">{{icon:storefront}}</span>
    <h2 id="lf1-t">Get a fixed-price quote for your Shopify store</h2>
    <p class="lf1-lead">Tell us about the project. A developer, not a salesperson, replies within one working day.</p>
    <div class="lf1-f">
      <label for="lf1-n">Full name <span class="lf1-req" aria-hidden="true">*</span></label>
      <div class="lf1-in"><input id="lf1-n" data-v required autocomplete="name" autocapitalize="words" spellcheck="false" aria-describedby="lf1-n-err" data-req="Add your name so we know who to reply to.">{{icon:user}}</div>
      ${ERR('lf1', 'lf1-n')}
    </div>
    <div class="lf1-f">
      <label for="lf1-e">Work email <span class="lf1-req" aria-hidden="true">*</span></label>
      <div class="lf1-in"><input id="lf1-e" data-v data-ok type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" aria-describedby="lf1-e-err" data-req="Add your email: the quote is sent there." data-bad="Add the full email, like name@company.com.">{{icon:envelope-simple}}</div>
      ${OK('lf1')}${ERR('lf1', 'lf1-e')}
    </div>
    <div class="lf1-f">
      <label for="lf1-u">Current store URL <span class="lf1-opt">(optional)</span></label>
      <div class="lf1-in"><input id="lf1-u" data-v type="url" autocomplete="url" inputmode="url" spellcheck="false" autocapitalize="off" aria-describedby="lf1-u-help lf1-u-err" data-bad="Check the address, like yourstore.com.">{{icon:globe}}</div>
      <p class="lf1-help" id="lf1-u-help">Skip it if you're starting from scratch.</p>
      ${ERR('lf1', 'lf1-u')}
    </div>
    <div class="lf1-f">
      <label for="lf1-m">What do you need? <span class="lf1-req" aria-hidden="true">*</span></label>
      <div class="lf1-in"><input id="lf1-m" data-v required aria-describedby="lf1-m-help lf1-m-err" data-req="One line is enough, like “migrate from WooCommerce”.">{{icon:note-pencil}}</div>
      <p class="lf1-help" id="lf1-m-help">E.g. "migrate 400 products from WooCommerce by March"</p>
      ${ERR('lf1', 'lf1-m')}
    </div>
    <button class="cl-btn lf1-go" type="submit">Get my quote in 24 h {{icon:arrow-right:regular}}</button>
    <p class="lf1-micro">{{icon:receipt}}Fixed price in writing · no call needed unless you want one</p>
    <p class="lf1-key"><span aria-hidden="true">*</span> required</p>
  </form>
  <div class="lf1-done lf1-card" hidden tabindex="-1" role="status">
    <span class="cl-icon-tile is-solid lf1-badge">{{icon:check:bold}}</span>
    <h2>Got it. Your quote is on its way.</h2>
    <p>Expect an email from Tomás at Brightcart before 18:00 tomorrow, with a fixed price and a timeline.</p>
    <button class="cl-btn is-ghost lf1-again" type="button" data-reset>Send another request</button>
  </div>
</div>`,
        css: `
.lf1 [hidden]{display:none!important}
.lf1{max-width:460px}
.lf1-card{display:grid;gap:4px;padding:28px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-1)}
.lf1-tile{margin-bottom:10px}
.lf1-card h2{margin:0;font:var(--display-weight) 24px/1.15 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.lf1-lead{margin:6px 0 10px;font-size:15px;color:var(--ink-2)}
.lf1-f{display:grid;gap:6px;margin-top:10px}
.lf1-f label{font-size:15px;color:var(--ink)}
.lf1-req{color:var(--danger-ink)}
.lf1-opt{font-size:14px;color:var(--ink-2)}
${fieldCss('lf1', 50)}
.lf1-help{margin:0;font-size:13px;color:var(--ink-2)}
.lf1-go{width:100%;min-height:54px;margin-top:18px}
.lf1-micro{display:flex;align-items:center;justify-content:center;gap:6px;margin:8px 0 0;font-size:13px;color:var(--ink-2);text-align:center}
.lf1-micro .cl-icon{width:16px;height:16px}
.lf1-key{margin:4px 0 0;font-size:13px;color:var(--ink-2)}
.lf1-key span{color:var(--danger-ink)}
.lf1-badge{margin-bottom:10px}
.lf1-done p{margin:8px 0 12px;color:var(--ink-2)}
.lf1-again{justify-self:start;min-height:44px;font-size:15px}
.lf1-done:focus{outline:none}`,
        js: formJs('lf1')
      },
      {
        id: 'lead-form-inline-pair',
        name: 'Two fields on one line',
        note: 'ClickFunnels-style lead magnet capture: first name + email + attached button on desktop, stacked full width on mobile, value stated above.',
        tags: ['lead magnet', 'info product', 'inline'],
        html: `
<section class="lf2">
  <div class="lf2-top">
    <div class="cl-product lf2-cover">{{photo:s-desk|The printed pricing page checklist on a designer's desk}}</div>
    <div>
      <p class="lf2-kicker">{{icon:file-text}}Free 9-page PDF</p>
      <h2 class="lf2-h">The pricing page checklist we use on <span class="cl-mark">every client launch</span></h2>
    </div>
  </div>
  <form class="lf2-form" novalidate aria-label="Get the checklist">
    <div class="lf2-f">
      <label for="lf2-n">First name <span aria-hidden="true">*</span></label>
      <div class="lf2-in"><input id="lf2-n" data-v required autocomplete="given-name" autocapitalize="words" spellcheck="false" aria-describedby="lf2-n-err" data-req="Add your first name.">{{icon:user}}</div>
      ${ERR('lf2', 'lf2-n')}
    </div>
    <div class="lf2-f lf2-wide">
      <label for="lf2-e">Email <span aria-hidden="true">*</span></label>
      <div class="lf2-in"><input id="lf2-e" data-v data-ok type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" aria-describedby="lf2-e-err" data-req="Add your email: the PDF goes there." data-bad="Add the full email, like sam@studio.com.">{{icon:envelope-simple}}</div>
      ${OK('lf2')}${ERR('lf2', 'lf2-e')}
    </div>
    <button class="cl-btn lf2-go" type="submit">Email me the checklist {{icon:arrow-right:regular}}</button>
  </form>
  <p class="lf2-micro">{{icon:clock}}Arrives in under a minute. One tip a week after that, unsubscribe in one click.</p>
  <div class="lf2-done" hidden tabindex="-1" role="status"><span class="cl-icon-tile is-solid">{{icon:check:bold}}</span><p><strong>Check your inbox.</strong> The checklist is on its way to you.</p><button type="button" data-reset>Use another email</button></div>
</section>`,
        css: `
.lf2 [hidden]{display:none!important}
.lf2{max-width:760px;padding:28px 0;border-top:1px solid var(--hairline);color:var(--ink)}
.lf2-top{display:grid;grid-template-columns:96px 1fr;gap:20px;align-items:center}
.lf2-cover{box-shadow:var(--shadow-2)}
.lf2-kicker{display:flex;align-items:center;gap:6px;margin:0;font:500 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--em)}
.lf2-kicker .cl-icon{width:16px;height:16px;color:inherit}
.lf2-h{margin:10px 0 0;font:var(--display-weight) clamp(24px,3vw,32px)/1.12 var(--font-display);letter-spacing:var(--display-tracking)}
.lf2-form{display:grid;grid-template-columns:1fr 1.4fr auto;align-items:start;gap:0;margin-top:22px}
.lf2-f{display:grid;gap:6px}
.lf2-f label{font-size:14px}
.lf2-f label span{color:var(--danger-ink)}
${fieldCss('lf2', 54)}
.lf2-in>input{border-radius:0;border-right-width:0}
.lf2-f:first-child .lf2-in>input{border-radius:var(--radius-s) 0 0 var(--radius-s)}
.lf2-ok,.lf2-msg{padding-right:8px}
.lf2-go{align-self:start;margin-top:27px;min-height:54px;padding:0 22px;border-radius:0 var(--radius-btn) var(--radius-btn) 0;white-space:nowrap}
.lf2-micro{display:flex;align-items:center;gap:6px;margin:10px 0 0;font-size:14px;color:var(--ink-2)}
.lf2-micro .cl-icon{width:16px;height:16px}
.lf2-done{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:20px;padding:16px 18px;border-radius:var(--radius-m);background:var(--positive-soft);color:var(--ink)}
.lf2-done p{margin:0;flex:1 1 220px}
.lf2-done button{min-height:44px;border:0;background:none;color:var(--ink);text-decoration:underline;cursor:pointer;font:inherit}
.lf2-done:focus{outline:none}
@media (max-width:620px){.lf2-top{grid-template-columns:72px 1fr;gap:14px}.lf2-form{grid-template-columns:1fr;gap:12px}.lf2-in>input,.lf2-f:first-child .lf2-in>input{border-right-width:1px;border-radius:var(--radius-s)}.lf2-go{margin-top:0;width:100%;border-radius:var(--radius-btn)}}`,
        js: formJs('lf2')
      },
      {
        id: 'lead-form-what-next',
        name: 'Form beside "what happens next"',
        note: 'For clinics and consultancies: the 3 numbered steps after the click sit next to the form, replacing anxiety with a plan (FC-014 lead variant, AF-038).',
        tags: ['healthcare', 'services', 'section'],
        html: `
<section class="lf3">
  <div class="lf3-side">
    <h2>Book a free 20-minute <span class="cl-mark">knee assessment</span></h2>
    <div class="cl-photo lf3-photo">{{photo:s-physio|A senior physio examining a patient's knee at the Hackney clinic}}<span class="lf3-loc">{{icon:map-pin}}Hackney · Islington</span></div>
    <ol class="lf3-steps">
      <li>{{icon:phone-call}}<b>We call you within 2 working hours</b><span>to pick a time at our Hackney or Islington clinic.</span></li>
      <li>{{icon:stethoscope}}<b>20 minutes with a senior physio</b><span>movement tests, no machines, no referral needed.</span></li>
      <li>{{icon:file-text}}<b>A written plan the same day</b><span>with the number of sessions and the price, before you commit.</span></li>
    </ol>
    <p class="lf3-proof">{{icon:google-logo:bold}}<span class="cl-stars" style="--rating:4.8" role="img" aria-label="Rated 4.8 out of 5"></span> <strong>4.8</strong> · 1,140 Google reviews</p>
  </div>
  <div class="lf3-col">
  <form class="lf3-form cl-spot" novalidate aria-label="Request your assessment">
    <p class="lf3-head"><span>{{icon:stethoscope}}Assessment request</span><span>3 fields</span></p>
    <div class="lf3-f"><label for="lf3-n">Full name <span aria-hidden="true">*</span></label><div class="lf3-in"><input id="lf3-n" data-v required autocomplete="name" autocapitalize="words" spellcheck="false" aria-describedby="lf3-n-err" data-req="Add your name for the booking.">{{icon:user}}</div>${ERR('lf3', 'lf3-n')}</div>
    <div class="lf3-f"><label for="lf3-p">Mobile <span aria-hidden="true">*</span></label><p class="lf3-why" id="lf3-p-why">Only to agree the appointment time with you.</p><div class="lf3-in"><input id="lf3-p" data-v data-ok type="tel" required autocomplete="tel" inputmode="tel" aria-describedby="lf3-p-why lf3-p-err" data-req="Add a number so we can call you about the time." data-bad="That number looks short. Include the full mobile, like 07700 900123.">{{icon:phone}}</div>${OK('lf3')}${ERR('lf3', 'lf3-p')}</div>
    <div class="lf3-f"><label for="lf3-e">Email <span class="lf3-opt">(optional)</span></label><div class="lf3-in"><input id="lf3-e" data-v data-ok type="email" autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" aria-describedby="lf3-e-err" data-bad="Add the full email, like ana@mail.com.">{{icon:envelope-simple}}</div>${OK('lf3')}${ERR('lf3', 'lf3-e')}</div>
    <button class="cl-btn lf3-go" type="submit">Request my free assessment {{icon:arrow-right:regular}}</button>
    <p class="lf3-micro">{{icon:lock-simple}}No payment details · cancel by text anytime</p>
  </form>
  <div class="lf3-done" hidden tabindex="-1" role="status"><span class="cl-icon-tile is-solid">{{icon:check:bold}}</span><h3>Request received</h3><p>Expect a call from <b>020 7946 0458</b> within 2 working hours.</p><button class="cl-btn is-ghost lf3-again" type="button" data-reset>Change details</button></div>
  </div>
</section>`,
        css: `
.lf3 [hidden]{display:none!important}
.lf3{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,400px);gap:clamp(24px,4vw,48px);max-width:900px;color:var(--ink)}
.lf3-side h2{margin:0;max-width:18ch;font:var(--display-weight) clamp(26px,3.2vw,36px)/1.08 var(--font-display);letter-spacing:var(--display-tracking)}
.lf3-photo{aspect-ratio:16/9;margin-top:22px}
.lf3-loc{position:absolute;left:0;top:0;display:flex;align-items:center;gap:6px;padding:8px 12px;background:var(--surface);color:var(--ink);font-size:13px;font-weight:500}
.lf3-loc .cl-icon{width:16px;height:16px}
.lf3-steps{margin:8px 0 0;padding:0;list-style:none;display:grid}
.lf3-steps li{display:grid;grid-template-columns:40px 1fr;row-gap:2px;padding:14px 0;border-top:1px solid var(--line);font-size:15px}
.lf3-steps li:first-child{border-top-color:var(--hairline)}
.lf3-steps .cl-icon{grid-row:span 2;width:26px;height:26px}
.lf3-steps b{font-weight:600}
.lf3-steps span{color:var(--ink-2)}
.lf3-proof{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0 0;font-size:14px;color:var(--ink-2)}
.lf3-proof strong{color:var(--ink)}
.lf3-proof>.cl-icon{width:16px;height:16px;color:var(--ink)}
.lf3 .cl-stars{--star-size:15px}
.lf3-col{align-self:start}
.lf3-form,.lf3-done{display:grid;gap:2px;padding:24px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-2)}
.lf3-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0 0 14px;padding-bottom:14px;border-bottom:1px solid var(--line);font-size:13px;color:var(--ink-2)}
.lf3-head span{display:flex;align-items:center;gap:8px}
.lf3-head .cl-icon{width:20px;height:20px;color:var(--ink)}
.lf3-f{display:grid;gap:6px;margin-bottom:12px}
.lf3-f label{font-size:15px;font-weight:500}
.lf3-f label span[aria-hidden]{color:var(--danger-ink)}
.lf3-opt{font-size:14px;font-weight:400;color:var(--ink-2)}
.lf3-why{margin:-2px 0 2px;font-size:13px;color:var(--ink-2)}
${fieldCss('lf3')}
.lf3-go{width:100%;min-height:56px;margin-top:6px}
.lf3-micro{display:flex;align-items:center;justify-content:center;gap:6px;margin:8px 0 0;font-size:13px;color:var(--ink-2);text-align:center}
.lf3-micro .cl-icon{width:16px;height:16px}
.lf3-done{justify-items:start;gap:8px}
.lf3-done:focus{outline:none}
.lf3-done h3{margin:4px 0 0;font:var(--display-weight) 24px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.lf3-done p{margin:0 0 6px;color:var(--ink-2)}
.lf3-done b{color:var(--ink)}
.lf3-again{min-height:44px;font-size:15px}
@media (max-width:720px){.lf3{grid-template-columns:1fr}}`,
        js: formJs('lf3')
      },
      {
        id: 'lead-form-report-split',
        name: 'Gated report with cover preview',
        note: 'B2B content download: the real cover and table of contents on the left show what you get; 3 fields with the company field justified by what it is used for.',
        tags: ['B2B', 'lead magnet', 'SaaS'],
        html: `
<section class="lf4">
  <div class="lf4-media" aria-hidden="true">
    <div class="lf4-cover"><div class="cl-photo lf4-img">{{photo:s-workshop}}</div><small>2026 benchmark · 38 pages</small><strong>Warehouse picking speed in 412 European DCs</strong><i>Stockpath Research</i></div>
    <ul class="lf4-toc"><li>{{icon:chart-bar}}p. 4 · Picks per hour by sector</li><li>{{icon:trophy}}p. 11 · What the top 10% do differently</li><li>{{icon:receipt}}p. 23 · Cost of a mis-pick, by order value</li></ul>
  </div>
  <form class="lf4-form" novalidate aria-labelledby="lf4-t">
    <h2 id="lf4-t">Get the full benchmark</h2>
    <div class="lf4-f"><label for="lf4-n">Full name <span aria-hidden="true">*</span></label><div class="lf4-in"><input id="lf4-n" data-v required autocomplete="name" autocapitalize="words" spellcheck="false" aria-describedby="lf4-n-err" data-req="Add your name.">{{icon:user}}</div>${ERR('lf4', 'lf4-n')}</div>
    <div class="lf4-f"><label for="lf4-e">Work email <span aria-hidden="true">*</span></label><div class="lf4-in"><input id="lf4-e" data-v data-ok type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" aria-describedby="lf4-e-err" data-req="Add your work email: the PDF link goes there." data-bad="Add the full email, like j.berg@company.eu.">{{icon:envelope-simple}}</div>${OK('lf4')}${ERR('lf4', 'lf4-e')}</div>
    <div class="lf4-f"><label for="lf4-c">Company <span class="lf4-opt">(optional)</span></label><div class="lf4-in"><input id="lf4-c" data-v autocomplete="organization" aria-describedby="lf4-c-help">{{icon:buildings}}</div><p class="lf4-help" id="lf4-c-help">Add it and we'll include your sector's numbers on page 1.</p></div>
    <button class="cl-btn lf4-go" type="submit">Send me the 38-page PDF {{icon:download-simple:regular}}</button>
    <p class="lf4-micro">{{icon:lightning}}Instant download link · we email at most twice a month</p>
  </form>
  <div class="lf4-done" hidden tabindex="-1" role="status"><span class="cl-icon-tile is-solid">{{icon:check:bold}}</span><h2>Your download is ready</h2><p>We've also emailed the link, valid for 30 days.</p><a class="cl-btn" href="#">{{icon:download-simple:regular}}Download PDF · 4.2 MB</a> <button type="button" data-reset>Back</button></div>
</section>`,
        css: `
.lf4 [hidden]{display:none!important}
.lf4{display:grid;grid-template-columns:minmax(0,.9fr) minmax(280px,1.1fr);gap:clamp(20px,4vw,40px);max-width:860px;padding:clamp(20px,3vw,32px);border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink)}
.lf4-cover{display:flex;flex-direction:column;gap:10px;aspect-ratio:3/4;max-width:240px;padding:16px 18px 18px;border-radius:2px var(--radius-s) var(--radius-s) 2px;background:var(--accent);color:var(--accent-ink);box-shadow:var(--shadow-2)}
.lf4-img{aspect-ratio:16/10;border-radius:2px}
.lf4-cover small{font:500 11px/1.3 var(--font-mono);opacity:.8;text-transform:uppercase;letter-spacing:.06em}
.lf4-cover strong{font:var(--display-weight) 20px/1.15 var(--font-display);letter-spacing:var(--display-tracking)}
.lf4-cover i{margin-top:auto;font-style:normal;font-size:12px;opacity:.75}
.lf4-toc{margin:16px 0 0;padding:0;list-style:none;display:grid;gap:8px;font-size:14px;color:var(--ink-2)}
.lf4-toc li{display:flex;align-items:center;gap:8px}
.lf4-toc .cl-icon{width:18px;height:18px}
.lf4-form h2,.lf4-done h2{margin:0 0 6px;font:var(--display-weight) 24px/1.15 var(--font-display);letter-spacing:var(--display-tracking)}
.lf4-f{display:grid;gap:6px;margin-top:12px}
.lf4-f label{font-size:15px}
.lf4-f label span[aria-hidden]{color:var(--danger-ink)}
.lf4-opt{font-size:14px;color:var(--ink-2)}
${fieldCss('lf4', 48)}
.lf4-in>input{background:var(--surface-2);border-width:0 0 1px;border-color:var(--hairline);border-radius:0}
.lf4-in>input:focus{background:var(--accent-soft);box-shadow:inset 0 -2px 0 var(--accent)}
.lf4-bad .lf4-in>input{background:var(--danger-soft);box-shadow:inset 0 -2px 0 var(--danger)}
.lf4-help{margin:0;font-size:13px;color:var(--ink-2)}
.lf4-go{width:100%;margin-top:20px}
.lf4-micro{display:flex;align-items:center;gap:6px;margin:8px 0 0;font-size:13px;color:var(--ink-2)}
.lf4-micro .cl-icon{width:16px;height:16px}
.lf4-done{display:grid;justify-items:start;align-content:start;gap:8px}
.lf4-done:focus{outline:none}
.lf4-done p{margin:0 0 6px;color:var(--ink-2)}
.lf4-done button{min-height:44px;border:0;background:none;color:var(--ink-2);text-decoration:underline;cursor:pointer;font:inherit}
@media (max-width:640px){.lf4{grid-template-columns:1fr}.lf4-cover{max-width:none;aspect-ratio:auto;min-height:150px;flex-direction:row;flex-wrap:wrap;align-items:flex-end}.lf4-img{display:none}.lf4-toc{display:none}}`,
        js: formJs('lf4')
      },
      {
        id: 'lead-form-local-phone',
        name: 'Local trade, phone required and explained',
        note: 'Roofers, electricians, removals: the call is the product, so phone is required but its reason is printed under the label and a postcode field uses the numeric-friendly keyboard rules.',
        tags: ['local services', 'trades', 'lead gen'],
        html: `
<section class="lf5">
  <header class="lf5-head">
    <div class="cl-photo lf5-photo">{{photo:s-architecture|Slate roofs on terraced houses in Greater Manchester}}</div>
    <div class="lf5-copy">
      <h2>Free roof survey in Greater Manchester</h2>
      <p>A surveyor visits within 3 days, photographs the roof and gives you a written price on the spot.</p>
    </div>
  </header>
  <form class="lf5-form" novalidate aria-label="Request a roof survey">
    <div class="lf5-f"><label for="lf5-n">Full name <span aria-hidden="true">*</span></label><div class="lf5-in"><input id="lf5-n" data-v required autocomplete="name" autocapitalize="words" spellcheck="false" aria-describedby="lf5-n-err" data-req="Add your name for the visit.">{{icon:user}}</div>${ERR('lf5', 'lf5-n')}</div>
    <div class="lf5-row">
      <div class="lf5-f"><label for="lf5-p">Phone <span aria-hidden="true">*</span></label><div class="lf5-in"><input id="lf5-p" data-v data-ok type="tel" required autocomplete="tel" inputmode="tel" aria-describedby="lf5-p-why lf5-p-err" data-req="Add a number so the surveyor can confirm the visit." data-bad="That number looks short. Include the area code.">{{icon:phone}}</div><p class="lf5-why" id="lf5-p-why">{{icon:shield-check}}Only to book the visit. Never passed on.</p>${OK('lf5')}${ERR('lf5', 'lf5-p')}</div>
      <div class="lf5-f lf5-pc"><label for="lf5-z">Postcode <span aria-hidden="true">*</span></label><div class="lf5-in"><input id="lf5-z" data-v required autocomplete="postal-code" autocapitalize="characters" spellcheck="false" aria-describedby="lf5-z-err" data-req="Add the postcode so we send the nearest surveyor.">{{icon:map-pin}}</div>${ERR('lf5', 'lf5-z')}</div>
    </div>
    <fieldset class="lf5-chips"><legend>What's the issue? <span>(optional)</span></legend>
      <label><input type="checkbox">{{icon:drop}} Leak</label><label><input type="checkbox">{{icon:squares-four}} Missing tiles</label><label><input type="checkbox">{{icon:house-line}} Flat roof</label><label><input type="checkbox">{{icon:cloud-rain}} Guttering</label>
    </fieldset>
    <button class="cl-btn lf5-go" type="submit">Book my free survey {{icon:arrow-right:regular}}</button>
    <p class="lf5-micro">{{icon:receipt}}No obligation · price in writing before any work</p>
  </form>
  <div class="lf5-done" hidden tabindex="-1" role="status"><span class="cl-icon-tile is-solid">{{icon:check:bold}}</span><p><b>Thanks, the survey team will call you today before 6 pm.</b></p><button type="button" data-reset>Edit</button></div>
</section>`,
        css: `
.lf5 [hidden]{display:none!important}
.lf5{max-width:560px;border-radius:var(--radius-m);overflow:hidden;border:1px solid var(--hairline);background:var(--surface);color:var(--ink);box-shadow:var(--shadow-2)}
.lf5-head{position:relative;display:grid;min-height:180px;color:#fff}
.lf5-photo,.lf5-copy{grid-area:1/1}
.lf5-photo{aspect-ratio:auto;height:100%;border-radius:0}
.lf5-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,oklch(15% 0.02 258 / .82),oklch(15% 0.02 258 / .2) 85%)}
.lf5-copy{position:relative;align-self:end;padding:20px 24px}
.lf5-head h2{margin:0;font:var(--display-weight) 26px/1.12 var(--font-display);letter-spacing:var(--display-tracking)}
.lf5-head p{margin:8px 0 0;font-size:15px;opacity:.92}
.lf5-form,.lf5-done{padding:20px 24px 24px}
.lf5-row{display:grid;grid-template-columns:1fr 150px;gap:12px}
.lf5-f{display:grid;gap:6px;margin-bottom:14px;align-content:start}
.lf5-f label{font-size:15px;font-weight:600}
.lf5-f label span{color:var(--danger-ink)}
${fieldCss('lf5')}
.lf5-in>input{font-size:17px}
.lf5-why{display:flex;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.lf5-why .cl-icon{width:16px;height:16px}
.lf5-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 4px;padding:0;border:0}
.lf5-chips legend{margin-bottom:8px;font-size:15px;font-weight:600}
.lf5-chips legend span{font-weight:400;color:var(--ink-2);font-size:14px}
.lf5-chips label{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-pill);font-size:15px;cursor:pointer;transition:border-color .2s,background-color .2s}
.lf5-chips label:has(input:checked){border-color:var(--accent);background:var(--accent-soft)}
.lf5-chips label:has(input:focus-visible){outline:2px solid var(--accent);outline-offset:2px}
.lf5-chips input{width:18px;height:18px;margin:0;accent-color:var(--accent)}
.lf5-chips .cl-icon{width:18px;height:18px}
.lf5-go{width:100%;min-height:56px;margin-top:16px;font-size:17px}
.lf5-micro{display:flex;align-items:center;justify-content:center;gap:6px;margin:8px 0 0;font-size:13px;text-align:center;color:var(--ink-2)}
.lf5-micro .cl-icon{width:16px;height:16px}
.lf5-done{display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.lf5-done:focus{outline:none}
.lf5-done p{margin:0;flex:1 1 220px}
.lf5-done button{min-height:44px;border:1px solid var(--line);border-radius:var(--radius-btn);background:none;color:var(--ink);cursor:pointer;padding:0 16px;font:inherit}
.lf5-done button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:480px){.lf5-row{grid-template-columns:1fr;gap:0}}`,
        js: formJs('lf5')
      },
      {
        id: 'lead-form-booking-embed',
        name: 'Booking embed instead of a form',
        note: 'FC-019: when the conversion is a call, ask 2 qualifying questions, show the calendar inline with time zone and duration, and only then name + email. Never a link out to a generic booking page.',
        tags: ['consulting', 'B2B', 'booking'],
        html: `
<section class="lf6">
  <header class="lf6-head"><span class="cl-avatar lf6-av" style="--size:56px">{{photo:f-man-3|Jonas Weber, growth lead}}</span><div><h2>Book your 20-minute growth audit call</h2><p><span>{{icon:clock}}20 min</span><span>{{icon:video-camera}}Google Meet</span><span>{{icon:globe}}Times in CET (Berlin)</span></p></div></header>
  <form class="lf6-form" novalidate aria-label="Book a call">
    <fieldset class="lf6-q"><legend>1. Monthly ad spend</legend>
      <label><input type="radio" name="lf6-s" checked> Under €5k</label><label><input type="radio" name="lf6-s"> €5k–€30k</label><label><input type="radio" name="lf6-s"> €30k+</label>
    </fieldset>
    <fieldset class="lf6-slots"><legend>2. Pick a time</legend>
      <div class="lf6-days" role="group" aria-label="Day">
        <button type="button" aria-pressed="true" data-d="Tue 17 Nov">Tue<b>17</b></button><button type="button" aria-pressed="false" data-d="Wed 18 Nov">Wed<b>18</b></button><button type="button" aria-pressed="false" data-d="Thu 19 Nov">Thu<b>19</b></button><button type="button" aria-pressed="false" data-d="Fri 20 Nov">Fri<b>20</b></button>
      </div>
      <div class="lf6-times" role="group" aria-label="Time">
        <button type="button" aria-pressed="false">09:30</button><button type="button" aria-pressed="false">11:00</button><button type="button" aria-pressed="false">14:30</button><button type="button" aria-pressed="false">16:00</button>
      </div>
      <p class="lf6-row">{{icon:calendar-check}}<span class="lf6-pick" role="status" aria-live="polite">First free slot: Tue 17 Nov, within 48 hours.</span></p>
    </fieldset>
    <div class="lf6-who">
      <div class="lf6-f"><label for="lf6-n">Full name <span aria-hidden="true">*</span></label><div class="lf6-in"><input id="lf6-n" data-v required autocomplete="name" autocapitalize="words" spellcheck="false" aria-describedby="lf6-n-err" data-req="Add your name for the invite.">{{icon:user}}</div>${ERR('lf6', 'lf6-n')}</div>
      <div class="lf6-f"><label for="lf6-e">Work email <span aria-hidden="true">*</span></label><div class="lf6-in"><input id="lf6-e" data-v data-ok type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" aria-describedby="lf6-e-err" data-req="Add your email: the calendar invite goes there." data-bad="Add the full email, like lena@brand.de.">{{icon:envelope-simple}}</div>${OK('lf6')}${ERR('lf6', 'lf6-e')}</div>
    </div>
    <button class="cl-btn lf6-go" type="submit">Confirm my call {{icon:arrow-right:regular}}</button>
  </form>
  <div class="lf6-done" hidden tabindex="-1" role="status"><span class="cl-icon-tile is-solid">{{icon:check:bold}}</span><h3>You're booked</h3><p class="lf6-when"></p><p>A calendar invite with the Meet link is in your inbox.</p><button class="cl-btn is-ghost lf6-again" type="button" data-reset>Pick another time</button></div>
</section>`,
        css: `
.lf6 [hidden]{display:none!important}
.lf6{max-width:620px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);color:var(--ink);overflow:hidden;min-height:560px}
.lf6-head{display:flex;gap:16px;align-items:center;padding:20px 24px;border-bottom:1px solid var(--line)}
.lf6-head h2{margin:0;font:var(--display-weight) 22px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.lf6-head p{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}
.lf6-head p span{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:var(--radius-pill);background:var(--surface-2);font-size:13px;color:var(--ink-2)}
.lf6-head p .cl-icon{width:15px;height:15px}
.lf6-form,.lf6-done{padding:20px 24px 24px}
.lf6-form fieldset{margin:0 0 18px;padding:0;border:0}
.lf6-form legend{margin-bottom:10px;font-weight:600;font-size:15px}
.lf6-q{display:flex;flex-wrap:wrap;gap:8px}
.lf6-q label{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:var(--radius-s);font-size:15px;cursor:pointer}
.lf6-q label:has(input:checked){border-color:var(--accent);background:var(--accent-soft)}
.lf6-q input{accent-color:var(--accent)}
.lf6-days,.lf6-times{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.lf6-times{margin-top:8px}
.lf6-slots button{min-height:48px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--paper);color:var(--ink);font:500 15px/1 var(--font-text);cursor:pointer;transition:border-color .2s}
.lf6-slots button:hover{border-color:var(--ink-3)}
.lf6-days button{display:grid;place-items:center;align-content:center;gap:4px;min-height:60px;font-size:13px;color:var(--ink-2)}
.lf6-days b{font:var(--display-weight) 20px/1 var(--font-display);color:var(--ink)}
.lf6-slots button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent);color:var(--accent-ink)}
.lf6-slots button[aria-pressed="true"] b{color:var(--accent-ink)}
.lf6 button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.lf6-row{display:flex;align-items:center;gap:8px;margin:10px 0 0;font-size:14px;color:var(--ink-2)}
.lf6-row .cl-icon{width:18px;height:18px}
.lf6-who{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.lf6-f{display:grid;gap:6px;align-content:start}
.lf6-f label{font-size:14px}
.lf6-f label span{color:var(--danger-ink)}
${fieldCss('lf6', 48)}
.lf6-go{width:100%;min-height:54px;margin-top:16px}
.lf6-done{display:grid;justify-items:start;gap:6px}
.lf6-done:focus{outline:none}
.lf6-done h3{margin:6px 0 0;font:var(--display-weight) 22px/1.2 var(--font-display)}
.lf6-when{font-weight:600}
.lf6-done p{margin:0;color:var(--ink-2)}
.lf6-done .lf6-when{color:var(--ink)}
.lf6-again{min-height:44px;margin-top:8px;font-size:15px}
@media (max-width:520px){.lf6-who{grid-template-columns:1fr}.lf6-times{grid-template-columns:repeat(2,1fr)}.lf6-av{display:none}}`,
        js: formJs('lf6', `
let day = 'Tue 17 Nov', time = '';
const pick = root.querySelector('.lf6-pick');
const when = root.querySelector('.lf6-when');
const group = (sel, cb) => root.querySelectorAll(sel + ' button').forEach((b, i, all) => b.addEventListener('click', () => {
  all.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
  cb(b);
  pick.textContent = time ? 'Selected: ' + day + ' at ' + time + ' CET (20 min).' : 'Day selected: ' + day + '. Now pick a time.';
  when.textContent = day + ' at ' + (time || '09:30') + ' CET';
}));
group('.lf6-days', (b) => { day = b.dataset.d; });
group('.lf6-times', (b) => { time = b.textContent; });`)
      },
      {
        id: 'lead-form-demo-dark',
        name: 'Demo request on a dark closing band',
        note: 'The repeated form at the bottom of a long SaaS page (PS-011 step 5). With 3+ errors on submit a linked error summary appears at the top, focus goes to the first field.',
        tags: ['SaaS', 'B2B', 'closing section'],
        html: `
<section class="lf7">
  <div class="lf7-copy">
    <h2>See Shiftbase on your own rota</h2>
    <p>A 30-minute demo with your locations and shift patterns loaded in. Used by 1,800 restaurants and care homes to cut scheduling time by half.</p>
    <ul><li>{{icon:rocket-launch}}Live in 2 weeks, data migrated for you</li><li>{{icon:tag}}From €4 per employee a month</li></ul>
    <div class="cl-photo lf7-photo">{{photo:s-restaurant|A restaurant team at the pass during Friday service}}</div>
  </div>
  <form class="lf7-form cl-spot" novalidate aria-label="Request a demo">
    <div class="lf7-sum" hidden role="alert" tabindex="-1"></div>
    <div class="lf7-f"><label for="lf7-n">Full name <span aria-hidden="true">*</span></label><div class="lf7-in"><input id="lf7-n" data-v required autocomplete="name" autocapitalize="words" spellcheck="false" aria-describedby="lf7-n-err" data-req="Add your name.">{{icon:user}}</div>${ERR('lf7', 'lf7-n')}</div>
    <div class="lf7-f"><label for="lf7-e">Work email <span aria-hidden="true">*</span></label><div class="lf7-in"><input id="lf7-e" data-v data-ok type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" aria-describedby="lf7-e-err" data-req="Add your work email for the invite." data-bad="Add the full email, like noor@bistro.nl.">{{icon:envelope-simple}}</div>${OK('lf7')}${ERR('lf7', 'lf7-e')}</div>
    <div class="lf7-f"><label for="lf7-c">Company <span aria-hidden="true">*</span></label><div class="lf7-in"><input id="lf7-c" data-v required autocomplete="organization" aria-describedby="lf7-c-err" data-req="Add the company so we can load your locations.">{{icon:buildings}}</div>${ERR('lf7', 'lf7-c')}</div>
    <div class="lf7-f"><label for="lf7-s">Number of staff <span aria-hidden="true">*</span></label><div class="lf7-in"><input id="lf7-s" data-v required inputmode="numeric" autocomplete="off" aria-describedby="lf7-s-err" data-req="Add a rough number, like 40.">{{icon:users-three}}</div>${ERR('lf7', 'lf7-s')}</div>
    <button class="cl-btn lf7-go" type="submit">Book my 30-min demo {{icon:arrow-right:regular}}</button>
    <p class="lf7-micro">{{icon:calendar-blank}}Pick a time on the next screen · no slides, just your rota</p>
  </form>
  <div class="lf7-done" hidden tabindex="-1" role="status"><span class="cl-icon-tile is-solid">{{icon:check:bold}}</span><h3>Thanks. Choose your demo time</h3><p>The calendar opens here in production. We'll prepare a rota with your staff count.</p><button class="cl-btn is-ghost lf7-again" type="button" data-reset>Edit details</button></div>
</section>`,
        css: `
.lf7 [hidden]{display:none!important}
.lf7{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,420px);gap:clamp(24px,4vw,56px);padding:clamp(24px,4vw,48px);border-radius:var(--radius-l);background:var(--ink);color:var(--paper)}
.lf7-copy h2{margin:0;font:var(--display-weight) clamp(26px,3.4vw,40px)/1.08 var(--font-display);letter-spacing:var(--display-tracking)}
.lf7-copy p{margin:14px 0 0;font-size:17px;opacity:.85;max-width:46ch}
.lf7-copy ul{margin:18px 0 0;padding:0;list-style:none;display:grid;gap:10px;font-size:15px}
.lf7-copy li{display:flex;align-items:center;gap:10px}
.lf7-copy li .cl-icon{width:22px;height:22px;color:inherit;opacity:.8}
.lf7-photo{aspect-ratio:16/9;margin-top:24px;max-width:460px}
.lf7-form,.lf7-done{align-self:start;padding:24px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);box-shadow:var(--shadow-2)}
.lf7-sum{margin-bottom:12px;padding:12px 14px;border-radius:var(--radius-s);background:var(--danger-soft);border:1px solid var(--danger);font-size:14px}
.lf7-sum p{margin:0 0 4px;font-weight:600}
.lf7-sum ul{margin:0;padding-left:18px}
.lf7-sum a{color:var(--ink)}
.lf7-f{display:grid;gap:6px;margin-bottom:12px}
.lf7-f label{font-size:14px;font-weight:500}
.lf7-f label span{color:var(--danger-ink)}
${fieldCss('lf7', 48)}
.lf7-go{width:100%;margin-top:6px}
.lf7 a:focus-visible,.lf7-sum:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.lf7-micro{display:flex;align-items:center;justify-content:center;gap:6px;margin:8px 0 0;font-size:13px;color:var(--ink-2);text-align:center}
.lf7-micro .cl-icon{width:16px;height:16px}
.lf7-done{display:grid;justify-items:start;gap:8px}
.lf7-done:focus{outline:none}
.lf7-done h3{margin:0;font:var(--display-weight) 20px/1.2 var(--font-display)}
.lf7-done p{margin:0;color:var(--ink-2)}
.lf7-again{min-height:44px;font-size:15px}
@media (max-width:760px){.lf7{grid-template-columns:1fr}.lf7-photo{display:none}}`,
        js: formJs('lf7')
      },
      {
        id: 'lead-form-mobile-thumb',
        name: 'Thumb-first mobile enquiry',
        note: 'MO-013 at 390 px: full-width 56 px fields, enterkeyhint next/send, date as three quick chips instead of selects, guests as a stepper. A restaurant private-dining enquiry.',
        tags: ['mobile', 'hospitality', 'restaurant'],
        html: `
<div class="lf8">
  <form class="lf8-form" novalidate aria-labelledby="lf8-t">
    <div class="cl-photo lf8-photo" data-label="The cellar room · up to 24 guests">{{photo:s-restaurant|The candlelit cellar dining room set for a private dinner}}</div>
    <h2 id="lf8-t">Private dining enquiry</h2>
    <p class="lf8-sub">Up to 24 guests in the cellar room. We reply with a set menu and price within 4 hours.</p>
    <fieldset class="lf8-date"><legend>When?</legend>
      <label><input type="radio" name="lf8-d" checked><span>This week</span></label>
      <label><input type="radio" name="lf8-d"><span>Next week</span></label>
      <label><input type="radio" name="lf8-d"><span>{{icon:calendar-blank}}Pick a date</span></label>
    </fieldset>
    <div class="lf8-g"><span id="lf8-gl">{{icon:users-three}}Guests</span><div class="lf8-step" role="group" aria-labelledby="lf8-gl"><button type="button" aria-label="Fewer guests">{{icon:minus:regular}}</button><output class="cl-tnum" aria-live="polite">12</output><button type="button" aria-label="More guests">{{icon:plus:regular}}</button></div></div>
    <div class="lf8-f"><label for="lf8-n">Your name <span aria-hidden="true">*</span></label><div class="lf8-in"><input id="lf8-n" data-v required autocomplete="name" autocapitalize="words" spellcheck="false" enterkeyhint="next" aria-describedby="lf8-n-err" data-req="Add your name for the booking.">{{icon:user}}</div>${ERR('lf8', 'lf8-n')}</div>
    <div class="lf8-f"><label for="lf8-e">Email <span aria-hidden="true">*</span></label><div class="lf8-in"><input id="lf8-e" data-v data-ok type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" enterkeyhint="send" aria-describedby="lf8-e-err" data-req="Add your email: the menu goes there." data-bad="Add the full email, like kim@mail.com.">{{icon:envelope-simple}}</div>${OK('lf8')}${ERR('lf8', 'lf8-e')}</div>
    <button class="cl-btn lf8-go" type="submit">Get the set menu and price {{icon:arrow-right:regular}}</button>
    <p class="lf8-micro">{{icon:credit-card}}No deposit until you confirm the date</p>
  </form>
  <div class="lf8-done" hidden tabindex="-1" role="status"><span class="cl-icon-tile is-solid">{{icon:check:bold}}</span><h3>Enquiry sent</h3><p>Chef Aurelio's set menus will be in your inbox within 4 hours.</p><button class="cl-btn is-ghost lf8-again" type="button" data-reset>New enquiry</button></div>
</div>`,
        css: `
.lf8 [hidden]{display:none!important}
.lf8{max-width:390px;margin:0 auto;padding:12px 16px 20px;border-radius:var(--radius-l);background:var(--surface);border:1px solid var(--line);color:var(--ink)}
.lf8-photo{aspect-ratio:16/9;margin:0 -4px 16px}
.lf8-form h2,.lf8-done h3{margin:0;font:var(--display-weight) 26px/1.1 var(--font-display);letter-spacing:var(--display-tracking)}
.lf8-sub{margin:8px 0 16px;font-size:15px;color:var(--ink-2)}
.lf8-date{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 14px;padding:0;border:0}
.lf8-date legend,.lf8-g>span{margin-bottom:8px;font-size:15px;font-weight:600}
.lf8-date label{position:relative}
.lf8-date input{position:absolute;opacity:0;inset:0}
.lf8-date span{display:flex;align-items:center;justify-content:center;gap:6px;min-height:56px;padding:0 6px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--paper);font-size:14px;text-align:center;cursor:pointer}
.lf8-date .cl-icon{width:16px;height:16px}
.lf8-date input:checked+span{border-color:var(--accent);background:var(--accent-soft);box-shadow:inset 0 0 0 1px var(--accent);font-weight:600}
.lf8-date input:focus-visible+span{outline:2px solid var(--accent);outline-offset:2px}
.lf8-g{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.lf8-g>span{display:flex;align-items:center;gap:8px;margin:0}
.lf8-g>span .cl-icon{width:20px;height:20px}
.lf8-step{display:flex;align-items:center;gap:4px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--paper)}
.lf8-step button{display:grid;place-items:center;width:48px;height:48px;border:0;border-radius:50%;background:none;color:var(--ink);cursor:pointer}
.lf8-step .cl-icon{width:18px;height:18px;color:inherit}
.lf8-step output{min-width:32px;text-align:center;font-weight:600;font-size:17px}
.lf8-f{display:grid;gap:6px;margin-bottom:12px}
.lf8-f label{font-size:15px}
.lf8-f label span{color:var(--danger-ink)}
${fieldCss('lf8', 56)}
.lf8-in>input{font-size:17px}
.lf8-go{width:100%;min-height:56px;margin-top:4px;font-size:17px}
.lf8 button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.lf8-micro{display:flex;align-items:center;justify-content:center;gap:6px;margin:8px 0 0;font-size:13px;text-align:center;color:var(--ink-2)}
.lf8-micro .cl-icon{width:16px;height:16px}
.lf8-done{display:grid;justify-items:start;gap:8px;padding-top:8px}
.lf8-done:focus{outline:none}
.lf8-done p{margin:0 0 6px;color:var(--ink-2)}
.lf8-again{width:100%;min-height:48px}`,
        js: formJs('lf8', `
const out = root.querySelector('.lf8-step output');
const [minus, plus] = root.querySelectorAll('.lf8-step button');
minus.addEventListener('click', () => { out.value = out.textContent = Math.max(6, +out.textContent - 1); });
plus.addEventListener('click', () => { out.value = out.textContent = Math.min(24, +out.textContent + 1); });`)
      },
      {
        id: 'lead-form-editorial-textarea',
        name: 'Editorial brief with an optional textarea',
        note: 'Architects, translators, photographers: a quiet serif layout where the only long field is optional, shows 3 lines and an example, as FC-001 allows.',
        tags: ['editorial', 'creative services', 'portfolio'],
        html: `
<section class="lf9">
  <div class="lf9-intro">
    <p class="lf9-num">{{icon:calendar-check}}Commissions open for spring 2027</p>
    <h2>Tell me about <span class="cl-mark">your home</span></h2>
    <p>I design two or three kitchen and loft conversions a season in Copenhagen and Malmö. I'll reply personally, usually the same week.</p>
    <div class="cl-frame lf9-frame"><div class="cl-photo lf9-photo">{{photo:s-kitchen-after|A finished open kitchen by Ida Holm in a Frederiksberg flat}}</div></div>
    <p class="lf9-sign"><span class="cl-avatar" style="--size:44px">{{photo:f-woman-6|Ida Holm, architect}}</span>Ida Holm, architect MAA</p>
  </div>
  <form class="lf9-form" novalidate aria-label="Project enquiry">
    <div class="lf9-f"><label for="lf9-n">Full name <span aria-hidden="true">*</span></label><div class="lf9-in"><input id="lf9-n" data-v required autocomplete="name" autocapitalize="words" spellcheck="false" aria-describedby="lf9-n-err" data-req="Please add your name.">{{icon:user}}</div>${ERR('lf9', 'lf9-n')}</div>
    <div class="lf9-f"><label for="lf9-e">Email <span aria-hidden="true">*</span></label><div class="lf9-in"><input id="lf9-e" data-v data-ok type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" aria-describedby="lf9-e-err" data-req="Please add an email so I can reply." data-bad="Add the full email, like anna@post.dk.">{{icon:envelope-simple}}</div>${OK('lf9')}${ERR('lf9', 'lf9-e')}</div>
    <div class="lf9-f"><label for="lf9-c">City or postcode <span aria-hidden="true">*</span></label><div class="lf9-in"><input id="lf9-c" data-v required autocomplete="address-level2" autocapitalize="words" aria-describedby="lf9-c-err" data-req="Add the city: I only take projects within 40 km.">{{icon:map-pin}}</div>${ERR('lf9', 'lf9-c')}</div>
    <div class="lf9-f"><label for="lf9-m">The project <span class="lf9-opt">(optional)</span></label><div class="lf9-in lf9-ta"><textarea id="lf9-m" rows="3" aria-describedby="lf9-m-help"></textarea>{{icon:pencil-simple-line}}</div><p class="lf9-help" id="lf9-m-help">E.g. "1930s flat in Frederiksberg, open the kitchen to the living room, budget around 600k DKK"</p></div>
    <button class="cl-btn lf9-go" type="submit">Send my project to Ida {{icon:arrow-right:regular}}</button>
  </form>
  <div class="lf9-done" hidden tabindex="-1" role="status"><span class="cl-icon-tile is-solid">{{icon:check:bold}}</span><p>Thank you. I read every message myself and will reply before Friday.</p><button type="button" data-reset>Write another</button></div>
</section>`,
        css: `
.lf9 [hidden]{display:none!important}
.lf9{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(24px,5vw,64px);max-width:900px;padding:clamp(24px,4vw,40px) 0;border-top:1px solid var(--hairline);color:var(--ink)}
.lf9-num{display:flex;align-items:center;gap:8px;margin:0;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2)}
.lf9-num .cl-icon{width:18px;height:18px}
.lf9-intro h2{margin:8px 0 0;font:var(--display-weight) clamp(30px,4vw,44px)/1.05 var(--font-display);letter-spacing:var(--display-tracking)}
.lf9-intro>p{color:var(--ink-2);font-size:16px}
.lf9-frame{margin-top:18px}
.lf9-photo{aspect-ratio:3/2}
.lf9-sign{display:flex;align-items:center;gap:12px;margin:16px 0 0;font-style:italic;color:var(--ink)}
.lf9-f{display:grid;gap:4px;margin-bottom:18px}
.lf9-f label{font-size:15px}
.lf9-f label span[aria-hidden]{color:var(--danger-ink)}
.lf9-opt{color:var(--ink-2);font-size:14px}
${fieldCss('lf9', 48)}
.lf9-in>input,.lf9-in>textarea{border-width:0 0 1px;border-color:var(--hairline);border-radius:0;background:transparent;padding-left:32px;font-size:17px}
.lf9-in>.cl-icon{left:2px}
.lf9-in>input:focus,.lf9-in>textarea:focus{outline:none;border-color:var(--accent);box-shadow:inset 0 -1px 0 var(--accent)}
.lf9-ta>textarea{width:100%;min-height:88px;padding-top:10px;color:var(--ink);font:400 17px/1.5 var(--font-text);resize:vertical;transition:border-color .2s,box-shadow .2s}
.lf9-ta>.cl-icon{top:22px}
.lf9-help{margin:4px 0 0;font-size:13px;color:var(--ink-2)}
.lf9-go{padding:0 28px}
.lf9-done{display:grid;justify-items:start;gap:10px}
.lf9-done:focus{outline:none}
.lf9-done p{margin:0;font:var(--display-weight) 22px/1.3 var(--font-display);letter-spacing:var(--display-tracking)}
.lf9-done button{min-height:44px;border:0;background:none;color:var(--ink-2);text-decoration:underline;cursor:pointer;font:inherit}
.lf9-done button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:700px){.lf9{grid-template-columns:1fr}.lf9-go{width:100%}}`,
        js: formJs('lf9')
      },
      {
        id: 'lead-form-trial-sso',
        name: 'Trial signup: SSO first, email as fallback',
        note: 'Calendly pattern (FC-001 SaaS variant): two SSO buttons are the CTA, then a single work-email field with a first-person button. Registration is the action.',
        tags: ['SaaS', 'PLG', 'signup'],
        html: `
<div class="lf10">
  <h2 class="lf10-h">Start your free <span class="cl-mark">14-day</span> Quillnote trial</h2>
  <p class="lf10-sub">Meeting notes that write themselves. No card needed.</p>
  <div class="lf10-sso">
    <button type="button" class="cl-btn lf10-g">{{icon:google-logo:bold}}Sign up with Google</button>
    <button type="button" class="cl-btn is-ghost lf10-m">{{icon:windows-logo:bold}}Sign up with Microsoft</button>
  </div>
  <p class="lf10-or"><span>or with your work email</span></p>
  <form class="lf10-form" novalidate aria-label="Sign up with email">
    <div class="lf10-f"><label for="lf10-e">Work email <span aria-hidden="true">*</span></label><div class="lf10-in"><input id="lf10-e" data-v data-ok type="email" required autocomplete="email" inputmode="email" spellcheck="false" autocapitalize="off" enterkeyhint="go" aria-describedby="lf10-e-err" data-req="Add your work email to create the trial." data-bad="Add the full email, like dev@company.io.">{{icon:envelope-simple}}</div>${OK('lf10')}${ERR('lf10', 'lf10-e')}</div>
    <button class="lf10-go" type="submit">Start my free trial {{icon:arrow-right:regular}}</button>
  </form>
  <p class="lf10-micro">{{icon:credit-card}}Free for 14 days, then €8/user a month. Cancel in two clicks.</p>
  <div class="lf10-done" hidden tabindex="-1" role="status">{{icon:envelope-simple}}<p><b>Check your inbox</b> for a sign-in link. It expires in 15 minutes.</p><button type="button" data-reset>Use another email</button></div>
</div>`,
        css: `
.lf10 [hidden]{display:none!important}
.lf10{max-width:420px;padding:28px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-2);color:var(--ink);text-align:left}
.lf10-h{margin:0;font:var(--display-weight) 26px/1.12 var(--font-display);letter-spacing:var(--display-tracking)}
.lf10-sub{margin:8px 0 20px;color:var(--ink-2)}
.lf10-sso{display:grid;gap:10px}
.lf10-sso .cl-btn{width:100%}
.lf10-sso .cl-icon{width:20px;height:20px}
.lf10-or{display:flex;align-items:center;gap:10px;margin:18px 0 6px;font-size:13px;color:var(--ink-2)}
.lf10-or::before,.lf10-or::after{content:"";flex:1;height:1px;background:var(--line)}
.lf10-f{display:grid;gap:6px}
.lf10-f label{font-size:14px}
.lf10-f label span{color:var(--danger-ink)}
${fieldCss('lf10', 50)}
.lf10-go{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:52px;margin-top:12px;border:1px solid var(--hairline);border-radius:var(--radius-btn);background:var(--paper);color:var(--ink);font:600 16px/1 var(--font-text);cursor:pointer;transition:background-color .2s}
.lf10-go:hover{background:var(--surface-2)}
.lf10-go .cl-icon{color:inherit}
.lf10-go:disabled{opacity:.7;cursor:progress}
.lf10 button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.lf10-micro{display:flex;align-items:center;gap:6px;margin:12px 0 0;font-size:13px;color:var(--ink-2)}
.lf10-micro .cl-icon{width:16px;height:16px}
.lf10-done{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:14px;padding:14px;border-radius:var(--radius-m);background:var(--positive-soft)}
.lf10-done:focus{outline:none}
.lf10-done>.cl-icon{width:24px;height:24px;color:var(--positive-ink)}
.lf10-done p{margin:0;flex:1 1 200px}
.lf10-done button{min-height:44px;border:0;background:none;color:var(--ink);text-decoration:underline;cursor:pointer;font:inherit}`,
        js: formJs('lf10')
      }
    ]
  });
})();
