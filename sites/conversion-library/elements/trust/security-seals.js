(() => {
  /* Generic drawn payment marks: text badges, never real logos. Replace with the official SVG marks in production. */
  const MARKS = (p) => `<span class="${p}-m ${p}-visa" aria-hidden="true">VISA</span><span class="${p}-m ${p}-mc" aria-hidden="true"><i></i><i></i></span><span class="${p}-m ${p}-amex" aria-hidden="true">AMEX</span><span class="${p}-m ${p}-pp" aria-hidden="true">PayPal</span>`;
  const MARKS_CSS = (p, h = 24) => `
.${p}-m{display:inline-grid;place-items:center;height:${h}px;min-width:${Math.round(h * 1.55)}px;padding:0 6px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--raise);color:var(--ink);font:700 ${Math.round(h * 0.42)}px/1 var(--font-text);letter-spacing:.02em}
.${p}-visa{font-style:italic}
.${p}-amex{background:var(--ink);color:var(--surface);border-color:var(--ink);font-size:${Math.round(h * 0.36)}px}
.${p}-pp{font-style:italic;font-weight:600}
.${p}-mc{display:inline-flex;align-items:center;justify-content:center}
.${p}-mc i{width:${Math.round(h * 0.5)}px;height:${Math.round(h * 0.5)}px;border-radius:50%;background:var(--danger)}
.${p}-mc i+i{background:var(--warn);margin-left:-${Math.round(h * 0.2)}px;opacity:.9}`;

  CL.element({
    id: 'security-seals',
    family: 'trust',
    name: 'Security seals on payment fields',
    summary: 'A lock, "Secure checkout" microcopy and 1–2 recognisable marks inside the box that wraps the card fields.',
    what: 'Perceived security is local: the worry starts when the visitor reaches the card number, not on the address step. A visually encapsulated card block with a lock, a short encryption line and one or two familiar marks answers that worry where it appears. Which seal you use matters less than having a clear visual signal there.',
    use: [
      'Every checkout or payment step, especially on small or unknown brands (SP-016: mandatory there).',
      'Any form that asks for card details: donations, deposits, trial-with-card signups.',
      'Express payment buttons (Apple Pay, Google Pay, PayPal) above the card form.'
    ],
    avoid: [
      'Wall of 6–10 badges in the footer or header: far from the anxiety and reads as desperate (CTA-010, FC-016).',
      'Technical SSL seals nobody recognises as your only signal (SP-016).',
      'Lead forms without payment: use a privacy line, not a security seal.'
    ],
    placement: 'Inside the card block: lock **14–16 px** next to "Secure payment" at the top, **1–2 marks 20–24 px** high (payment networks, PayPal or Norton), microcopy **13 px**. Card block with 1 px border, slightly tinted background, padding **16–24 px**. Pay button with a lock and the total; return policy and delivery date in one line beside it (FC-016).',
    rules: [
      'Wrap the card fields in a **distinct block** (1 px border + tinted background, 16–24 px padding) and put the trust signals **inside** it.',
      'Lock icon **14–16 px** beside the label "Secure payment" or "Encrypted connection", microcopy **13 px**: "Encrypted. We never store your card."',
      'Show **1–2 seals max** near the card fields, **20–24 px** tall; accepted card networks **24–32 px** beside the card number field.',
      'Prefer marks people know: card networks, PayPal, Norton. PayPal was noticed by **67%** vs McAfee **54%** in CXL eye-tracking.',
      'Put the **lock and the exact total** in the pay button ("Pay €84.00").',
      'One line under the pay button with returns and delivery from real store data: "Free returns for 30 days · Arrives Thu 19".',
      'Test the seal on your own audience: a home-made seal beat almost every real SSL seal in Baymard tests.'
    ],
    mistakes: [
      'Ten badges in a row under the footer.',
      'SSL vendor seals as the only reassurance, far from the card fields.',
      'Card fields that look different from the rest of the form with no explanation (iframe styling mismatch reads as phishing).',
      'Repeating "we won\'t spam you" next to the pay button.'
    ],
    principles: [
      { id: 'AU-023', name: 'Perceived security at checkout', grade: 'C', note: 'Baymard: 19% abandoned a checkout because they did not trust the site with card details.' },
      { id: 'AU-022', name: 'Trust seals and security seals', grade: 'C', note: 'Norton ~36%, McAfee ~23% (Baymard 2013, 2,510 adults); a home-made seal beat most SSL seals.' },
      { id: 'AU-024', name: 'Payment method logos', grade: 'C', note: 'Visa/Mastercard and PayPal among the most trusted marks (CXL).' },
      { id: 'AU-044', name: 'Guarantee seal', grade: 'C' },
      { id: 'AF-024', name: 'Cart abandonment and its causes', grade: 'C' }
    ],
    evidence: 'Baymard: **19%** of US adults abandoned a checkout in the last 3 months because they did not trust the site with card details; sites without card-field emphasis fell from **89%** (2012) to **66%** (2016). CXL eye-tracking on the Brooklinen checkout (**340** participants): PayPal noticed by **67%** vs McAfee **54%** (p = 0.045), **62%** declared security worries.',
    designRules: ['SP-016', 'FC-016', 'CTA-010'],
    sources: [
      { label: 'Baymard, Perceived security of payment form', url: 'https://baymard.com/blog/perceived-security-of-payment-form' },
      { label: 'Baymard, Site seal trust', url: 'https://baymard.com/research-articles/site-seal-trust' },
      { label: 'CXL Institute, Trust seals', url: 'https://cxl.com/research-study/trust-seals/' }
    ],
    checklist: [
      '**Card fields in a bordered, tinted block with lock + "Secure payment" + 1–2 marks inside it.**',
      'Pay button shows the lock and the exact total.',
      'No badge wall in the footer.'
    ],
    variants: [
      {
        id: 'security-seals-card-block',
        name: 'Encapsulated card block',
        note: 'The Baymard pattern used by Sephora, Etsy and Nike: the card fields sit in a tinted box with the lock and marks inside.',
        tags: ['e-commerce', 'checkout'],
        html: `
<form class="ss1" onsubmit="return false">
  <fieldset class="ss1-box">
    <legend class="ss1-lg"><span class="cl-icon-tile ss1-tile">{{icon:lock-simple}}</span> Secure payment</legend>
    <div class="ss1-marks">${MARKS('ss1')}</div>
    <label class="ss1-f"><span>Card number</span><span class="ss1-iw">{{icon:credit-card}}<input inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456"></span></label>
    <div class="ss1-row">
      <label class="ss1-f"><span>Expiry</span><span class="ss1-iw">{{icon:calendar-blank}}<input autocomplete="cc-exp" placeholder="MM / YY"></span></label>
      <label class="ss1-f"><span>CVC</span><span class="ss1-iw">{{icon:password}}<input inputmode="numeric" autocomplete="cc-csc" placeholder="123"></span></label>
    </div>
    <p class="ss1-micro">{{icon:shield-check}} Encrypted end to end. We never store your card number.</p>
  </fieldset>
  <button class="cl-btn ss1-btn" type="submit">{{icon:lock-simple}} Pay €84.00</button>
  <p class="ss1-after"><span>{{icon:arrow-counter-clockwise}} Free returns for 30 days</span> <span>{{icon:truck}} Arrives Thursday 19 November</span></p>
</form>`,
        css: `
.ss1{max-width:420px}
.ss1-box{min-width:0;margin:0;padding:18px 20px 16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2);display:grid;gap:12px}
.ss1-lg{display:flex;align-items:center;gap:6px;padding:0 6px;font-weight:700;font-size:15px;color:var(--ink)}
.ss1-tile{width:2.2em;height:2.2em;background:var(--positive-soft);color:var(--positive-ink)}
.ss1-marks{display:flex;flex-wrap:wrap;gap:6px}
.ss1-f{display:grid;gap:4px;font-size:13px;font-weight:600;color:var(--ink-2)}
.ss1-iw{position:relative;display:block}
.ss1-iw .cl-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-3);pointer-events:none}
.ss1-f input{width:100%;min-width:0;min-height:46px;padding:0 12px 0 40px;font-family:inherit;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font-size:15px}
.ss1-f input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.ss1-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ss1-micro{display:flex;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.ss1-micro .cl-icon{color:var(--positive-ink)}
.ss1-btn{display:flex;width:100%;margin-top:14px;font-size:16px;cursor:pointer}
.ss1-after{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin:10px 0 0;font-size:13px;color:var(--ink-2)}
.ss1-after span{display:inline-flex;align-items:center;gap:5px}
${MARKS_CSS('ss1', 24)}`
      },
      {
        id: 'security-seals-inline-field',
        name: 'Marks inside the card field',
        note: 'Stripe Checkout style: the accepted networks sit at the right edge of the card input, the lock on the label.',
        tags: ['SaaS', 'checkout', 'compact'],
        html: `
<div class="ss2">
  <label class="ss2-l" for="ss2-cc">{{icon:lock-simple}} Card information <span>{{icon:shield-check}}Encrypted</span></label>
  <div class="ss2-wrap">
    <input id="ss2-cc" class="ss2-in" inputmode="numeric" autocomplete="cc-number" placeholder="1234 1234 1234 1234">
    <span class="ss2-marks">${MARKS('ss2').split('<span class="ss2-m ss2-amex"')[0]}</span>
  </div>
  <div class="ss2-split">
    <label class="cl-sr" for="ss2-exp">Expiry</label><input id="ss2-exp" class="ss2-in" placeholder="MM / YY" autocomplete="cc-exp">
    <label class="cl-sr" for="ss2-cvc">CVC</label><input id="ss2-cvc" class="ss2-in" placeholder="CVC" inputmode="numeric" autocomplete="cc-csc">
  </div>
</div>`,
        css: `
.ss2{max-width:400px}
.ss2-l{display:flex;align-items:center;gap:6px;margin-bottom:6px;font-size:14px;font-weight:600;color:var(--ink)}
.ss2-l>.cl-icon{color:var(--positive-ink)}
.ss2-l span{display:inline-flex;align-items:center;gap:4px;margin-left:auto;font:500 12px var(--font-mono);color:var(--ink-2)}
.ss2-l span .cl-icon{font-size:14px;color:var(--positive-ink)}
.ss2-wrap{position:relative}
.ss2-in{width:100%;min-height:46px;padding:0 12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:15px}
.ss2-wrap .ss2-in{padding-right:96px;border-radius:var(--radius-s) var(--radius-s) 0 0}
.ss2-in:focus-visible{outline:2px solid var(--accent);outline-offset:-1px;position:relative;z-index:1}
.ss2-marks{position:absolute;right:10px;top:50%;transform:translateY(-50%);display:flex;gap:4px}
.ss2-split{display:grid;grid-template-columns:1fr 1fr}
.ss2-split .ss2-in{border-top:0;border-radius:0 0 0 var(--radius-s)}
.ss2-split .ss2-in+label+.ss2-in{border-left:0;border-radius:0 0 var(--radius-s) 0}
${MARKS_CSS('ss2', 20)}`
      },
      {
        id: 'security-seals-express-first',
        name: 'Express pay above the form',
        note: 'Express wallet buttons first, then the card form with a lock divider. Wallets carry their own trust (SP-016 variant).',
        tags: ['DTC', 'mobile', 'checkout'],
        html: `
<div class="ss3">
  <p class="ss3-k">{{icon:lightning}} Express checkout</p>
  <div class="ss3-ex">
    <button type="button" class="ss3-w ss3-ap">{{icon:wallet:regular}} Wallet Pay</button>
    <button type="button" class="ss3-w ss3-pp">{{icon:paypal-logo:bold}}<span>Pay</span><b>Pal</b></button>
  </div>
  <p class="ss3-or"><span>{{icon:lock-simple}} or pay by card, secured by Stripe</span></p>
  <label class="ss3-f"><span>Card number</span><span class="ss3-iw">{{icon:credit-card}}<input inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456"></span></label>
</div>`,
        css: `
.ss3{max-width:400px}
.ss3-k{display:flex;align-items:center;justify-content:center;gap:5px;margin:0 0 8px;font-size:13px;font-weight:600;color:var(--ink-2);text-align:center}
.ss3-ex{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ss3-w{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:48px;border:0;border-radius:var(--radius-btn);font:inherit;font-weight:700;font-size:15px;cursor:pointer}
.ss3-w .cl-icon{color:inherit}
.ss3-w:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.ss3-ap{background:var(--ink);color:var(--surface)}
.ss3-pp{background:oklch(84% 0.16 85);color:oklch(28% 0.09 255);font-style:italic;font-size:17px}
.ss3-pp span{margin-left:-2px}
.ss3-or{display:flex;align-items:center;gap:10px;margin:18px 0 12px;font-size:13px;color:var(--ink-2)}
.ss3-or::before,.ss3-or::after{content:"";flex:1;height:1px;background:var(--line)}
.ss3-or span{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
.ss3-or .cl-icon{color:var(--positive-ink)}
.ss3-f{display:grid;gap:4px;font-size:13px;font-weight:600;color:var(--ink-2)}
.ss3-iw{position:relative;display:block}
.ss3-iw .cl-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-3);pointer-events:none}
.ss3-f input{width:100%;min-height:46px;padding:0 12px 0 40px;font-family:inherit;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font-size:15px}
.ss3-f input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}`
      },
      {
        id: 'security-seals-pay-button',
        name: 'Seal row under the pay button',
        note: 'Minimal: lock + total in the button, one line of 2 marks and the encryption note right under it.',
        tags: ['course', 'info product', 'one-page checkout'],
        html: `
<div class="ss4">
  <button class="cl-btn ss4-btn" type="button">{{icon:lock-simple}} Complete order · <span class="cl-tnum">€197.00</span></button>
  <div class="ss4-row">
    <span class="ss4-n">{{icon:shield-check}} 256-bit encrypted</span>
    <span class="ss4-marks">${MARKS('ss4').split('<span class="ss4-m ss4-amex"')[0]}</span>
  </div>
</div>`,
        css: `
.ss4{max-width:440px}
.ss4-btn{display:flex;width:100%;min-height:56px;font-size:17px;cursor:pointer}
.ss4-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 14px;margin-top:10px}
.ss4-n{display:inline-flex;align-items:center;gap:5px;font-size:13px;color:var(--ink-2)}
.ss4-n .cl-icon{color:var(--positive-ink)}
.ss4-marks{display:flex;gap:4px}
${MARKS_CSS('ss4', 20)}`
      },
      {
        id: 'security-seals-two-seals',
        name: 'Two named seals in the block',
        note: 'For unknown shops: exactly two recognisable seals (a payment processor and a verified-buyer scheme) with a one-line explanation each.',
        tags: ['e-commerce', 'small brand'],
        html: `
<div class="ss5">
  <div class="ss5-s">
    <span class="cl-icon-tile ss5-ic">{{icon:lock-key}}</span>
    <p><strong>Payments by Stripe</strong><span>PCI-DSS Level 1. Your card never touches our servers.</span></p>
  </div>
  <div class="ss5-s">
    <span class="cl-icon-tile ss5-ic">{{icon:shield-check}}</span>
    <p><strong>Buyer protection</strong><span>Item not as described? Refund within 14 days via your card issuer.</span></p>
  </div>
</div>`,
        css: `
.ss5{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1px;max-width:560px;border:1px solid var(--line);border-radius:var(--radius-m);overflow:hidden;background:var(--line)}
.ss5-s{display:flex;gap:12px;align-items:flex-start;padding:16px;background:var(--surface-2)}
.ss5-ic{background:var(--positive-soft);color:var(--positive-ink)}
.ss5-s p{margin:0;display:grid;gap:2px;font-size:13px;color:var(--ink-2)}
.ss5-s strong{font-size:14px;color:var(--ink)}`
      },
      {
        id: 'security-seals-mobile-sheet',
        name: 'Mobile checkout sheet',
        note: 'A bottom-sheet pay step on 390 px: encrypted label in the sheet header, marks next to the field, sticky pay button.',
        tags: ['mobile', 'DTC', 'app-like'],
        height: 620,
        html: `
<div class="ss6">
  <div class="ss6-page"><div class="ss6-prod"><div class="cl-product ss6-pi">{{photo:p-coffee|Kilnworks Roasters single-origin coffee bag}}</div><div aria-hidden="true"><i></i><i></i></div></div><i aria-hidden="true"></i><i aria-hidden="true"></i></div>
  <section class="ss6-sheet" aria-label="Payment">
    <span class="ss6-grab" aria-hidden="true"></span>
    <header class="ss6-h"><strong class="cl-tnum">Pay €42.50</strong><span>{{icon:lock-simple}} Encrypted</span></header>
    <div class="ss6-box">
      <label class="ss6-f"><span>Card number</span><span class="ss6-iw">{{icon:credit-card}}<input inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456"><span class="ss6-marks">${MARKS('ss6').split('<span class="ss6-m ss6-amex"')[0]}</span></span></label>
      <div class="ss6-r"><label class="ss6-f"><span>Expiry</span><input placeholder="MM / YY" autocomplete="cc-exp"></label><label class="ss6-f"><span>CVC</span><input placeholder="123" inputmode="numeric" autocomplete="cc-csc"></label></div>
    </div>
    <button class="cl-btn ss6-btn" type="button">{{icon:lock-simple}} Pay €42.50</button>
    <p class="ss6-n">Two coffees a month, Kilnworks Roasters. Pause or cancel from your account.</p>
  </section>
</div>`,
        css: `
.ss6{position:relative;min-height:556px;max-width:390px;margin:0 auto;overflow:hidden;border-radius:var(--radius-l);background:var(--paper);border:1px solid var(--line)}
.ss6-page{display:grid;gap:10px;padding:24px}
.ss6-page i{display:block;height:14px;border-radius:var(--radius-s);background:var(--surface-2)}
.ss6-page>i:last-child{width:50%}
.ss6-prod{display:flex;gap:14px;align-items:center}
.ss6-pi{flex:0 0 96px}
.ss6-prod>div:last-child{flex:1;display:grid;gap:10px}
.ss6-prod>div:last-child i:last-child{width:60%}
.ss6-sheet{position:absolute;left:0;right:0;bottom:0;padding:10px 18px 18px;border-radius:var(--radius-l) var(--radius-l) 0 0;background:var(--surface);box-shadow:var(--shadow-2)}
.ss6-grab{display:block;width:40px;height:4px;margin:0 auto 12px;border-radius:var(--radius-pill);background:var(--line)}
.ss6-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;font-size:17px}
.ss6-h strong{font:var(--display-weight) 20px/1.1 var(--font-display)}
.ss6-h span{display:inline-flex;align-items:center;gap:4px;font-size:13px;color:var(--ink-2)}
.ss6-h .cl-icon{color:var(--positive-ink)}
.ss6-box{display:grid;gap:10px;padding:14px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2)}
.ss6-f{display:grid;gap:4px;font-size:12px;font-weight:600;color:var(--ink-2)}
.ss6-f input{width:100%;min-height:44px;padding:0 10px;font-family:inherit;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font-size:15px}
.ss6-f input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.ss6-iw{position:relative;display:block}
.ss6-iw>.cl-icon{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--ink-3);pointer-events:none}
.ss6-iw input{padding-left:36px;padding-right:84px}
.ss6-marks{position:absolute;right:8px;top:50%;transform:translateY(-50%);display:flex;gap:3px}
.ss6-r{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ss6-btn{display:flex;width:100%;margin-top:12px;font-size:16px;cursor:pointer}
.ss6-n{margin:8px 0 0;text-align:center;font-size:12px;color:var(--ink-2)}
${MARKS_CSS('ss6', 18)}`
      },
      {
        id: 'security-seals-b2b-invoice',
        name: 'B2B: bank transfer and processor',
        note: 'For B2B checkouts: the processor and the bank-transfer option with IBAN details, VAT line, no consumer badges (SP-016 variant).',
        tags: ['B2B', 'SaaS', 'invoice'],
        html: `
<fieldset class="ss7">
  <legend class="ss7-lg">Payment method</legend>
  <label class="ss7-o"><input type="radio" name="ss7" checked>{{icon:credit-card}}<span><strong>Card</strong><small>{{icon:lock-simple}} Processed by Stripe, 3-D Secure</small></span></label>
  <label class="ss7-o"><input type="radio" name="ss7">{{icon:bank}}<span><strong>SEPA bank transfer</strong><small>{{icon:file-text}} Invoice with IBAN, pay within 30 days</small></span></label>
  <p class="ss7-foot">{{icon:receipt}} Ledgerly S.r.l. · VAT IT 04821930962 · Invoices issued via SdI</p>
</fieldset>`,
        css: `
.ss7{max-width:440px;margin:0;padding:16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2);display:grid;gap:8px}
.ss7-lg{padding:0 6px;font-weight:700;font-size:15px}
.ss7-o{display:flex;gap:12px;align-items:center;min-height:56px;padding:10px 14px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);cursor:pointer}
.ss7-o:has(input:checked){border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.ss7-o input{width:18px;height:18px;accent-color:var(--accent);flex:none}
.ss7-o input:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.ss7-o>.cl-icon{font-size:24px}
.ss7-o span{display:grid;gap:2px}
.ss7-o small{display:inline-flex;align-items:center;gap:4px;font-size:13px;color:var(--ink-2)}
.ss7-o small .cl-icon{font-size:14px;color:var(--ink-3)}
.ss7-o small .cl-icon:first-child{color:var(--positive-ink)}
.ss7-foot{display:flex;align-items:center;gap:6px;margin:4px 0 0;font:500 12px/1.4 var(--font-mono);color:var(--ink-2)}`
      },
      {
        id: 'security-seals-donation',
        name: 'Donation form trust line',
        note: 'Non-profit giving form: lock on the amount step plus the registered-charity number as the second signal.',
        tags: ['non-profit', 'donation'],
        html: `
<form class="ss8" onsubmit="return false">
  <div class="cl-photo ss8-ph" data-label="Saturday sorting shift">{{photo:s-team|Lakeside Food Bank volunteers sorting donated groceries}}</div>
  <p class="ss8-h">Give monthly to <span class="cl-mark">Lakeside Food Bank</span></p>
  <div class="ss8-amts" role="radiogroup" aria-label="Amount">
    <label><input type="radio" name="ss8" checked><span>€10</span></label>
    <label><input type="radio" name="ss8"><span>€25</span></label>
    <label><input type="radio" name="ss8"><span>€50</span></label>
  </div>
  <button class="cl-btn ss8-btn" type="submit">{{icon:lock-simple}} Donate €10 / month</button>
  <p class="ss8-t"><span>{{icon:lock-simple}} Secure, encrypted payment</span><span>{{icon:certificate}} Registered charity no. 1187243</span></p>
</form>`,
        css: `
.ss8{max-width:380px;padding:20px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.ss8-ph{aspect-ratio:16/8;margin:0 0 14px}
.ss8-h{margin:0 0 12px;font:var(--display-weight) 19px/1.25 var(--font-display)}
.ss8-amts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.ss8-amts label{position:relative}
.ss8-amts input{position:absolute;opacity:0;inset:0}
.ss8-amts span{display:grid;place-items:center;min-height:48px;border:1px solid var(--line);border-radius:var(--radius-s);font-weight:700;font-variant-numeric:tabular-nums;cursor:pointer}
.ss8-amts input:checked+span{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);background:var(--accent-soft);color:var(--ink)}
.ss8-amts input:focus-visible+span{outline:2px solid var(--ink);outline-offset:2px}
.ss8-btn{display:flex;width:100%;margin-top:14px;font-size:16px;cursor:pointer}
.ss8-t{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px;margin:10px 0 0;font-size:12px;color:var(--ink-2)}
.ss8-t span{display:inline-flex;align-items:center;gap:4px}
.ss8-t .cl-icon{font-size:15px;color:var(--positive-ink)}`
      },
      {
        id: 'security-seals-focus-reveal',
        name: 'Reassurance on card focus',
        note: 'The lock line grows into a short explanation the moment the card field gets focus, exactly when the worry appears. CSS only (`:focus-within`).',
        tags: ['checkout', 'progressive', 'SaaS'],
        html: `
<div class="ss10">
  <label class="ss10-f" for="ss10-cc"><span>Card number</span>
    <span class="ss10-iw">{{icon:credit-card}}<input id="ss10-cc" inputmode="numeric" autocomplete="cc-number" placeholder="Click here to see the reassurance"></span>
  </label>
  <p class="ss10-r" id="ss10-r"><span class="cl-icon-tile ss10-tile">{{icon:lock-simple}}</span><span><strong>Secure payment.</strong> <span class="ss10-more">Your card goes straight to our processor over TLS. Fieldnote never sees or stores the full number.</span></span></p>
</div>`,
        css: `
.ss10{max-width:420px;padding:16px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2)}
.ss10-f{display:grid;gap:4px;font-size:13px;font-weight:600;color:var(--ink-2)}
.ss10-iw{position:relative;display:block}
.ss10-iw .cl-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--ink-3);pointer-events:none}
.ss10-f input{width:100%;min-height:46px;padding:0 12px 0 40px;font-family:inherit;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);color:var(--ink);font-size:15px}
.ss10-f input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.ss10-r{display:flex;gap:10px;align-items:flex-start;margin:12px 0 0;font-size:13px;color:var(--ink-2)}
.ss10-tile{width:2.3em;height:2.3em;background:var(--positive-soft);color:var(--positive-ink)}
.ss10-r>span:last-child{padding-top:6px}
.ss10-r strong{color:var(--ink)}
.ss10-more{display:inline-block;max-height:0;overflow:hidden;opacity:0;transition:max-height .3s var(--ease-out),opacity .3s var(--ease-out);vertical-align:top}
.ss10:focus-within .ss10-more{max-height:80px;opacity:1}`
      },
      {
        id: 'security-seals-footer-wall',
        name: 'Badge wall in the footer',
        note: 'The mistake SP-016 and CTA-010 describe: eight seals far from the card fields. Shown for comparison, not a dark pattern.',
        tags: ['anti-pattern', 'comparison'],
        html: `
<div class="ss9">
  <p class="ss9-lbl">{{icon:x-circle}} Don't: 8 seals in the footer, 1,200 px below the card fields</p>
  <div class="ss9-wall" aria-label="Footer badge wall example">
    <span>SSL SECURE</span><span>100% SAFE</span><span>VERIFIED</span><span>TRUSTED STORE</span><span>SAFE SITE</span><span>SECURE PAY</span><span>SCANNED DAILY</span><span>GUARANTEED</span>
  </div>
  <p class="ss9-do">{{icon:check-circle}}<span><strong>Do:</strong> move one or two of them into the card block and delete the rest.</span></p>
</div>`,
        css: `
.ss9{max-width:620px}
.ss9-lbl{display:inline-flex;align-items:center;gap:6px;margin:0 0 10px;padding:5px 8px;border-radius:var(--radius-s);background:var(--danger-soft);font:600 12px/1.3 var(--font-mono);text-transform:uppercase;letter-spacing:.06em;color:var(--ink)}
.ss9-wall{display:flex;flex-wrap:wrap;gap:6px;padding:14px;background:var(--surface-2);border-radius:var(--radius-s)}
.ss9-wall span{padding:6px 8px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);font:700 10px/1 var(--font-mono);color:var(--ink-2)}
.ss9-lbl .cl-icon{font-size:15px;color:var(--danger-ink)}
.ss9-do{display:flex;align-items:center;gap:8px;margin:12px 0 0;font-size:14px;color:var(--ink-2)}
.ss9-do .cl-icon{color:var(--positive-ink)}
.ss9-do strong{color:var(--ink)}`
      }
    ]
  });
})();
