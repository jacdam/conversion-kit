CL.element({
  id: 'inline-capture',
  family: 'cta',
  name: 'Inline email capture',
  summary: 'An email field fused to the button in the hero, or one-tap SSO buttons, so the first step of sign-up happens on the landing itself.',
  what: 'When the conversion is a low-friction lead or trial, the hero can be step one of the form: one field and one button at the same height, attached like a single control. If sign-up itself is the action, SSO buttons ("Continue with Google") replace the form entirely. The rest of the data comes after, once the visitor has already started.',
  use: [
    'Trials, waitlists, newsletters, lead magnets: anything where an email is enough to start.',
    'Self-serve SaaS where registration *is* the action: SSO as the primary (Calendly pattern).',
    'Repeated at the end of a long page, same field and same label as the hero.'
  ],
  avoid: [
    'High-consideration offers (agency retainer, enterprise) where cold traffic has not yet understood the product.',
    'SSO on cold traffic that does not know what it is signing up for.',
    'Six SSO providers in a grid: choice and visual noise. Keep **2–3**.'
  ],
  placement: 'In the hero, right under the subheadline, **48–56 px** tall. Desktop: button attached to the right of the field. Mobile: field and button **stacked, full width, 8 px apart**. Microcopy above or below (8–12 px).',
  rules: [
    'Field and button **the same height (48–56 px)**; button attached on desktop, radius only on the outer sides (field `8px 0 0 8px`, button `0 8px 8px 0`).',
    'Below **480 px** stack them full width with **8 px** gap; never shrink the field to fit the button.',
    'Always a label: visible, or visually hidden + `aria-label`; never placeholder-only. `type="email"`, `autocomplete="email"`, `inputmode="email"`.',
    'Field border **≥ 3:1** against the background; inline error under the field, not an alert.',
    'Button label names what arrives ("Get my free plan", "Join the waitlist"), never "Submit".',
    'SSO: official provider marks and labels ("Continue with Google"), same width and height (**48–52 px**) for all, the main provider for your audience on top, email as a link below.',
    'One reassurance line ≤ 10 words in the positive, e.g. "Free for 14 days, no card"; a small avatar counter only with a real number.'
  ],
  mistakes: [
    'Field 40 px tall next to a 48 px button.',
    'Button that says "Submit" or "Send".',
    'Placeholder as the only label: it disappears on focus and fails accessibility.',
    '"No spam, ever" under the field: it names the fear (−18.70% in Aagaard).'
  ],
  principles: [
    { id: 'IP-002', name: 'Foot-in-the-door', grade: 'A', note: 'A tiny first request on the same topic makes the larger one more likely.' },
    { id: 'AF-013', name: 'Friction as a conversion killer', grade: 'C' },
    { id: 'AF-023', name: 'Forced account and password as friction', grade: 'C', note: 'SSO removes the password step.' },
    { id: 'RR-029', name: 'Reassurance microcopy near the CTA', grade: 'C' },
    { id: 'SP-032', name: 'Social counts ("X customers")', grade: 'C', note: 'Only above a credible threshold.' }
  ],
  evidence: 'Observed patterns, no public A/B test isolates the inline format: ClickFunnels 1440 has email + "Get Started" **140×48** attached to the field at Y 510, stacked **330×48** on mobile. Calendly 1440 replaces the CTA with "Sign up with Google" **224×50** + Microsoft **242×50** at Y 453. Foot-in-the-door: Freedman & Fraser 1966, **76%** vs 17% compliance.',
  designRules: ['CTA-021', 'CTA-022', 'CTA-010', 'CTA-011', 'VH-011', 'MO-002'],
  sources: [
    { label: 'NN/g, Touch targets on touchscreens', url: 'https://www.nngroup.com/articles/touch-target-size/' },
    { label: 'ContentVerve (Aagaard), Sign-up privacy policy tests (archive)', url: 'https://web.archive.org/web/20141216233440/http://contentverve.com/sign-up-privacy-policy-tests/' }
  ],
  checklist: [
    '**Field and button the same height (≥ 48 px), stacked full width below 480 px, real label on the field.**',
    '`type="email"` + `autocomplete="email"`, inline error, button label names what arrives.',
    'SSO: max 2–3 providers, same size, email option as a link.'
  ],
  variants: [
    {
      id: 'inline-capture-fused',
      name: 'Fused field + button',
      note: 'ClickFunnels pattern: one pill-like control, radius only on the outer sides, invite line above and an exit link below. Try submitting empty or invalid.',
      tags: ['SaaS', 'hero', 'trial'],
      html: `
<form class="icp1" novalidate>
  <p class="icp1-inv">Start for free today.</p>
  <div class="icp1-ctl">
    <label class="cl-sr" for="icp1-e">Work email</label>
    {{icon:envelope-simple}}
    <input class="icp1-in" id="icp1-e" type="email" inputmode="email" autocomplete="email" placeholder="you@company.com" aria-describedby="icp1-err">
    <button class="cl-btn icp1-btn" type="submit">Get started {{icon:arrow-right:regular}}</button>
  </div>
  <p class="icp1-err" id="icp1-err" role="status" aria-live="polite"></p>
  <a class="icp1-exit" href="#how">Not ready to sign up? See how it works</a>
</form>`,
      css: `
.icp1{display:grid;gap:8px;max-width:520px}
.icp1-inv{margin:0;font:600 15px/1.2 var(--font-text);color:var(--ink)}
.icp1-ctl{position:relative;display:flex}
.icp1-ctl > .cl-icon{position:absolute;left:16px;top:27px;transform:translateY(-50%);font-size:19px;pointer-events:none;z-index:1}
.icp1-in{flex:1;min-width:0;height:54px;padding:0 16px 0 46px;border:1px solid var(--hairline);border-right:0;border-radius:var(--radius-btn) 0 0 var(--radius-btn);background:var(--surface);color:var(--ink);font:inherit}
.icp1-in:focus-visible{outline:3px solid var(--accent);outline-offset:-1px}
.icp1-in[aria-invalid="true"]{border-color:var(--danger)}
.icp1-btn{flex:none;height:54px;padding:0 26px;border-radius:0 var(--radius-btn) var(--radius-btn) 0}
.icp1-err{margin:0;min-height:18px;font-size:13px;color:var(--danger-ink)}
.icp1-exit{justify-self:start;display:inline-flex;align-items:center;min-height:44px;font-size:14px;color:var(--ink-2);text-decoration:underline;text-underline-offset:3px}
@media (max-width:480px){.icp1-ctl{flex-direction:column;gap:8px}.icp1-in{flex:none;border-right:1px solid var(--hairline);border-radius:var(--radius-btn)}.icp1-btn{border-radius:var(--radius-btn)}}`,
      js: `
var f = document.querySelector('.icp1');
if (!f) return;
var input = f.querySelector('.icp1-in');
var err = f.querySelector('.icp1-err');
f.addEventListener('submit', function (e) {
  e.preventDefault();
  var ok = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(input.value.trim());
  input.setAttribute('aria-invalid', ok ? 'false' : 'true');
  err.style.color = ok ? 'var(--positive)' : '';
  err.textContent = ok ? 'Check your inbox: your workspace link is on its way.' : 'Enter an email like name@company.com';
  if (!ok) input.focus();
});
input.addEventListener('input', function () { input.removeAttribute('aria-invalid'); err.textContent = ''; });`
    },
    {
      id: 'inline-capture-sso',
      name: 'SSO as the primary',
      note: 'Calendly pattern: Google and Microsoft at the same width and height, email as a link under them, cost reassurance last.',
      tags: ['SaaS', 'PLG', 'B2B'],
      html: `
<div class="icp2">
  <a class="cl-btn icp2-btn icp2-g" href="#google">
    {{icon:google-logo:bold}}
    Sign up with Google
  </a>
  <a class="cl-btn is-ghost icp2-btn icp2-m" href="#microsoft">
    {{icon:windows-logo:fill}}
    Sign up with Microsoft
  </a>
  <p class="icp2-or">Or <a href="#email">{{icon:envelope-simple}} sign up with your work email</a></p>
  <p class="icp2-micro">{{icon:check-circle}}Free plan forever · Paid features 14 days free</p>
</div>`,
      css: `
.icp2{display:grid;gap:10px;max-width:340px}
.icp2-btn{display:flex;gap:12px;min-height:50px;padding:0 18px}
.icp2-btn .cl-icon{font-size:19px}
.icp2-m{background:var(--surface)}
.icp2-or{margin:4px 0 0;font-size:14px;color:var(--ink-2);text-align:center}
.icp2-or a{display:inline-block;padding:12px 0;color:var(--ink);text-underline-offset:3px}
.icp2-or .cl-icon{font-size:16px}
.icp2-micro{display:flex;justify-content:center;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2);text-align:center}
.icp2-micro .cl-icon{font-size:15px;color:var(--positive)}`
    },
    {
      id: 'inline-capture-avatars',
      name: 'With avatar counter',
      note: 'Newsletter hero: fused control, then a row of overlapping avatars and a real subscriber count as the proof right under it.',
      tags: ['newsletter', 'creator', 'media'],
      html: `
<form class="icp3" onsubmit="return false">
  <h3 class="icp3-h">The Tuesday <span class="cl-mark">Margin</span></h3>
  <p class="icp3-sub">One 6-minute read on pricing for indie SaaS, every Tuesday at 7 am.</p>
  <div class="icp3-ctl">
    <label class="cl-sr" for="icp3-e">Email address</label>
    {{icon:envelope-simple}}
    <input class="icp3-in" id="icp3-e" type="email" inputmode="email" autocomplete="email" placeholder="Your email">
    <button class="cl-btn icp3-btn" type="submit">Send me Tuesday's issue</button>
  </div>
  <div class="icp3-proof">
    <span class="icp3-faces" aria-hidden="true"><span class="cl-avatar">{{photo:f-woman-3}}</span><span class="cl-avatar">{{photo:f-man-2}}</span><span class="cl-avatar">{{photo:f-woman-7}}</span><span class="cl-avatar">{{photo:f-man-5}}</span></span>
    <span>Read by <b>18,400</b> founders · unsubscribe in 1 click</span>
  </div>
</form>`,
      css: `
.icp3{display:grid;gap:12px;max-width:540px}
.icp3-h{margin:0;font:var(--display-weight) clamp(26px,4vw,36px)/1.05 var(--font-display);letter-spacing:-.02em;color:var(--ink)}
.icp3-sub{margin:0;font-size:16px;color:var(--ink-2)}
.icp3-ctl{position:relative;display:flex;padding:4px;border:1px solid var(--hairline);border-radius:var(--radius-btn);background:var(--surface)}
.icp3-ctl > .cl-icon{position:absolute;left:18px;top:28px;transform:translateY(-50%);font-size:19px;pointer-events:none;z-index:1}
.icp3-ctl:focus-within{outline:3px solid var(--accent);outline-offset:2px}
.icp3-in{flex:1;min-width:0;height:48px;padding:0 16px 0 44px;border:0;background:transparent;color:var(--ink);font:inherit;outline:0}
.icp3-btn{flex:none;min-height:48px;height:48px;padding:0 22px;font-size:15px}
.icp3-proof{display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:14px;color:var(--ink-2)}
.icp3-proof b{color:var(--ink)}
.icp3-faces{display:flex}
.icp3-faces .cl-avatar{--size:30px;margin-left:-8px;box-shadow:0 0 0 2px var(--paper)}
.icp3-faces .cl-avatar:first-child{margin-left:0}
@media (max-width:480px){.icp3-ctl{flex-direction:column;gap:8px;padding:0;border:0;background:none}.icp3-ctl > .cl-icon{top:26px;left:16px}.icp3-in{flex:none;height:52px;border:1px solid var(--hairline);border-radius:var(--radius-btn);background:var(--surface)}.icp3-btn{height:52px}.icp3-ctl:focus-within{outline:0}.icp3-in:focus-visible{outline:3px solid var(--accent);outline-offset:1px}}`
    },
    {
      id: 'inline-capture-stacked-mobile',
      name: 'Mobile-first stacked',
      note: 'What the fused control becomes under 480 px: visible label, field and button full width, 8 px apart, 52 px tall, always stacked.',
      tags: ['mobile', 'waitlist', 'app'],
      html: `
<form class="icp4 cl-spot" onsubmit="return false">
  <p class="icp4-k">iOS · launching March 2026</p>
  <h3 class="icp4-h">Split rent without the spreadsheet.</h3>
  <label class="icp4-l" for="icp4-e">Email for early access</label>
  <span class="icp4-field">{{icon:envelope-simple}}<input class="icp4-in" id="icp4-e" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"></span>
  <button class="cl-btn icp4-btn" type="submit">Join the waitlist</button>
  <p class="icp4-micro">{{icon:users-three}}2,931 flatmates ahead of you · first 5,000 get 1 year free</p>
</form>`,
      css: `
.icp4{display:grid;gap:8px;max-width:360px;padding:22px 18px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.icp4-k{margin:0;font:600 11px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.1em;color:var(--ink-2)}
.icp4-h{margin:4px 0 8px;font:var(--display-weight) 26px/1.08 var(--font-display);letter-spacing:-.02em;color:var(--ink)}
.icp4-l{font:600 14px/1.2 var(--font-text);color:var(--ink)}
.icp4-field{position:relative;display:grid}
.icp4-field .cl-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:19px;pointer-events:none}
.icp4-in{height:52px;padding:0 14px 0 44px;border:1px solid var(--hairline);border-radius:var(--radius-btn);background:var(--paper);color:var(--ink);font:inherit}
.icp4-in:focus-visible{outline:3px solid var(--accent);outline-offset:1px}
.icp4-btn{width:100%;font-size:17px}
.icp4-micro{display:flex;gap:6px;margin:4px 0 0;font-size:13px;color:var(--ink-2)}
.icp4-micro .cl-icon{font-size:16px}`
    },
    {
      id: 'inline-capture-hero-split',
      name: 'Hero split with product shot',
      note: 'B2B SaaS hero: headline and fused capture on the left half where 80% of fixations go, product screenshot on the right.',
      tags: ['SaaS', 'hero', 'desktop'],
      bleed: true,
      html: `
<section class="icp5 cl-glow">
  <div class="icp5-copy">
    <h2 class="icp5-h">Invoices chased for you, politely, <span class="cl-mark">until they are paid.</span></h2>
    <p class="icp5-sub">Duecap sends the reminders, logs the replies and tells you who will pay late. Teams cut overdue invoices by a third in the first quarter.</p>
    <form class="icp5-form" onsubmit="return false">
      <label class="cl-sr" for="icp5-e">Work email</label>
      {{icon:envelope-simple}}
      <input class="icp5-in" id="icp5-e" type="email" inputmode="email" autocomplete="email" placeholder="Work email">
      <button class="cl-btn icp5-btn" type="submit">Start my free trial {{icon:arrow-right:regular}}</button>
    </form>
    <p class="icp5-micro">{{icon:lightning}}14 days free · Connects to Xero and QuickBooks in 2 minutes</p>
  </div>
  <div class="cl-frame icp5-frame"><div class="cl-photo icp5-shot" data-label="Duecap overdue-invoice dashboard">{{photo:s-dashboard|Duecap dashboard listing overdue invoices and reminder status}}</div></div>
</section>`,
      css: `
.icp5{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:32px;align-items:center;padding:clamp(28px,5vw,64px) clamp(18px,4vw,48px);background:var(--surface-2)}
.icp5-copy{display:grid;gap:14px}
.icp5-h{margin:0;font:var(--display-weight) clamp(28px,3.8vw,44px)/1.05 var(--font-display);letter-spacing:-.025em;color:var(--ink)}
.icp5-sub{margin:0;max-width:52ch;font-size:16px;color:var(--ink-2)}
.icp5-form{position:relative;display:flex;max-width:480px;margin-top:6px}
.icp5-form > .cl-icon{position:absolute;left:15px;top:26px;transform:translateY(-50%);font-size:19px;pointer-events:none;z-index:1}
.icp5-in{flex:1;min-width:0;height:52px;padding:0 14px 0 44px;border:1px solid var(--hairline);border-right:0;border-radius:var(--radius-btn) 0 0 var(--radius-btn);background:var(--surface);color:var(--ink);font:inherit}
.icp5-in:focus-visible{outline:3px solid var(--accent);outline-offset:-1px}
.icp5-btn{flex:none;height:52px;padding:0 22px;border-radius:0 var(--radius-btn) var(--radius-btn) 0}
.icp5-micro{display:flex;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.icp5-micro .cl-icon{font-size:16px}
.icp5-frame{box-shadow:var(--shadow-2)}
.icp5-shot{aspect-ratio:16/11}
@media (max-width:480px){.icp5-form{flex-direction:column;gap:8px}.icp5-in{flex:none;border-right:1px solid var(--hairline);border-radius:var(--radius-btn)}.icp5-btn{border-radius:var(--radius-btn)}}`
    },
    {
      id: 'inline-capture-centered-band',
      name: 'Centred dark band',
      note: 'Repeat of the hero capture at the end of a long page, inverted band, same label. Content-led brands and blogs.',
      tags: ['content', 'newsletter', 'end of page'],
      bleed: true,
      html: `
<section class="icp6 cl-glow">
  <h3 class="icp6-h">Get the weekly field guide</h3>
  <p class="icp6-sub">Three trail routes, one gear fix, every Friday. <span class="icp6-n">{{icon:users-three}}41,000 hikers read it.</span></p>
  <form class="icp6-form" onsubmit="return false">
    <label class="cl-sr" for="icp6-e">Email address</label>
    <span class="icp6-field">{{icon:envelope-simple}}<input class="icp6-in" id="icp6-e" type="email" inputmode="email" autocomplete="email" placeholder="Email address"></span>
    <button class="cl-btn icp6-btn" type="submit">Send me Friday's guide {{icon:arrow-right:regular}}</button>
  </form>
</section>`,
      css: `
.icp6{display:grid;justify-items:center;gap:10px;padding:clamp(32px,6vw,64px) 18px;background:var(--ink);color:var(--paper);text-align:center}
.icp6-h{margin:0;font:var(--display-weight) clamp(24px,3.4vw,34px)/1.1 var(--font-display);letter-spacing:-.02em;color:var(--paper)}
.icp6-sub{margin:0;max-width:46ch;font-size:15px;color:color-mix(in oklch,var(--paper) 82%,transparent)}
.icp6-form{display:flex;gap:8px;width:100%;max-width:520px;margin-top:10px}
.icp6-n{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.icp6-n .cl-icon,.icp6-field .cl-icon{color:color-mix(in oklch,var(--paper) 80%,transparent)}
.icp6-field{position:relative;display:flex;flex:1 1 auto;min-width:0}
.icp6-field .cl-icon{position:absolute;left:16px;top:50%;transform:translateY(-50%);font-size:19px;pointer-events:none}
.icp6-in{flex:1 1 auto;min-width:0;height:52px;padding:0 16px 0 46px;border:1px solid color-mix(in oklch,var(--paper) 45%,transparent);border-radius:var(--radius-btn);background:transparent;color:var(--paper);font:inherit}
.icp6-in::placeholder{color:color-mix(in oklch,var(--paper) 70%,transparent)}
.icp6-in:focus-visible{outline:3px solid var(--paper);outline-offset:1px}
.icp6-btn{flex:none;padding:0 22px;background:var(--paper);color:var(--ink);box-shadow:none}
.icp6-btn:hover{background:var(--surface-2)}
.icp6-btn:focus-visible{outline:3px solid var(--paper);outline-offset:3px}
@media (max-width:480px){.icp6-form{flex-direction:column}.icp6-field{flex:none}}`
    },
    {
      id: 'inline-capture-lead-magnet',
      name: 'Lead magnet card',
      note: 'Encapsulated area beside an article: cover placeholder, what is inside, field + button, positive privacy line. Agencies and B2B content.',
      tags: ['lead magnet', 'B2B', 'blog'],
      html: `
<aside class="icp7" aria-labelledby="icp7-h">
  <div class="cl-frame icp7-frame"><div class="cl-photo icp7-cover" data-label="PDF · 24 pp">{{photo:s-meeting|Studio team reviewing day rates around a table, cover of the benchmark report}}</div></div>
  <div class="icp7-body">
    <h3 class="icp7-h" id="icp7-h">The 2026 Agency Pricing Benchmark</h3>
    <p class="icp7-sub">Day rates from 212 UK studios, by discipline and team size. 24 pages.</p>
    <form class="icp7-form" onsubmit="return false">
      <label class="icp7-l" for="icp7-e">Work email</label>
      <div class="icp7-ctl">
        <span class="icp7-field">{{icon:envelope-simple}}<input class="icp7-in" id="icp7-e" type="email" inputmode="email" autocomplete="email" placeholder="name@studio.com"></span>
        <button class="cl-btn icp7-btn" type="submit">{{icon:download-simple}}Email me the report</button>
      </div>
    </form>
    <p class="icp7-micro">{{icon:lock-simple}}We use your email only to send the report and one follow-up.</p>
  </div>
</aside>`,
      css: `
.icp7{display:grid;grid-template-columns:120px 1fr;gap:20px;max-width:620px;padding:20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.icp7-frame{align-self:start}
.icp7-cover{aspect-ratio:3/4;border-radius:var(--radius-s)}
.icp7-body{display:grid;gap:8px;min-width:0}
.icp7-h{margin:0;font:var(--display-weight) 19px/1.2 var(--font-display);color:var(--ink)}
.icp7-sub{margin:0;font-size:14px;color:var(--ink-2)}
.icp7-form{display:grid;gap:6px;margin-top:4px}
.icp7-l{font:600 13px/1.2 var(--font-text);color:var(--ink)}
.icp7-ctl{display:flex;flex-wrap:wrap;gap:8px}
.icp7-field{position:relative;display:flex;flex:1 1 180px;min-width:0}
.icp7-field .cl-icon{position:absolute;left:13px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none}
.icp7-in{flex:1;min-width:0;height:48px;padding:0 12px 0 40px;border:1px solid var(--hairline);border-radius:var(--radius-btn);background:var(--paper);color:var(--ink);font:inherit}
.icp7-in:focus-visible{outline:3px solid var(--accent);outline-offset:1px}
.icp7-btn{flex:1 0 auto;min-height:48px;height:48px;padding:0 18px;font-size:15px}
.icp7-micro{display:flex;align-items:center;gap:6px;margin:0;font-size:12px;color:var(--ink-2)}
.icp7-micro .cl-icon{font-size:14px;color:var(--positive)}
@media (max-width:480px){.icp7{grid-template-columns:1fr}.icp7-frame{width:120px}}`
    },
    {
      id: 'inline-capture-sso-plus-email',
      name: 'SSO + email split',
      note: 'For mixed audiences: one SSO button and the fused email control under an "or" rule, both 50 px, inside one panel.',
      tags: ['SaaS', 'design tool', 'sign-up'],
      html: `
<div class="icp8 cl-spot">
  <h3 class="icp8-h">Create your free board</h3>
  <a class="cl-btn icp8-sso" href="#google">
    {{icon:google-logo:bold}}
    Continue with Google
  </a>
  <p class="icp8-or"><span class="cl-rule"><i></i></span><span>or</span><span class="cl-rule"><i></i></span></p>
  <form class="icp8-ctl" onsubmit="return false">
    <label class="cl-sr" for="icp8-e">Email</label>
    {{icon:envelope-simple}}
    <input class="icp8-in" id="icp8-e" type="email" inputmode="email" autocomplete="email" placeholder="name@work.com">
    <button class="icp8-btn" type="submit">Continue</button>
  </form>
  <p class="icp8-micro">{{icon:credit-card}}Free for up to 3 boards · no card</p>
</div>`,
      css: `
.icp8{display:grid;gap:12px;max-width:400px;padding:24px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-1)}
.icp8-h{margin:0 0 4px;font:var(--display-weight) 21px/1.2 var(--font-display);color:var(--ink)}
.icp8-sso{display:flex;gap:12px;min-height:50px}
.icp8-sso .cl-icon{font-size:19px}
.icp8-or{display:flex;align-items:center;gap:10px;margin:0;font-size:13px;color:var(--ink-2)}
.icp8-or .cl-rule{flex:1;color:var(--line)}
.icp8-or .cl-rule:last-child{transform:scaleX(-1)}
.icp8-ctl{position:relative;display:flex}
.icp8-ctl > .cl-icon{position:absolute;left:14px;top:25px;transform:translateY(-50%);font-size:19px;pointer-events:none;z-index:1}
.icp8-in{flex:1;min-width:0;height:50px;padding:0 12px 0 42px;border:1px solid var(--hairline);border-right:0;border-radius:var(--radius-btn) 0 0 var(--radius-btn);background:var(--paper);color:var(--ink);font:inherit}
.icp8-in:focus-visible{outline:3px solid var(--accent);outline-offset:-1px}
.icp8-btn{flex:none;height:50px;padding:0 18px;border:1px solid var(--hairline);border-radius:0 var(--radius-btn) var(--radius-btn) 0;background:var(--surface-2);color:var(--ink);font:600 15px/1 var(--font-text);cursor:pointer}
.icp8-btn:hover{background:var(--line)}
.icp8-btn:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.icp8-micro{display:flex;justify-content:center;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2);text-align:center}
.icp8-micro .cl-icon{font-size:15px}
@media (max-width:380px){.icp8-ctl{flex-direction:column;gap:8px}.icp8-in{flex:none;border-right:1px solid var(--hairline);border-radius:var(--radius-btn)}.icp8-btn{border-radius:var(--radius-btn)}}`
    },
    {
      id: 'inline-capture-two-step',
      name: 'Two-step: email then one question',
      note: 'Foot-in-the-door: the hero asks only for the email, then the same control asks one qualifying question in place. Click through it.',
      tags: ['course', 'quiz', 'progressive'],
      html: `
<form class="icp9" novalidate>
  <p class="icp9-step" aria-live="polite">Step <b class="icp9-n">1</b> of 2</p>
  <div class="icp9-s1">
    <label class="icp9-l" for="icp9-e">Where should we send your 7-day Spanish plan?</label>
    <div class="icp9-ctl">
      {{icon:envelope-simple}}
      <input class="icp9-in" id="icp9-e" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" required>
      <button class="cl-btn icp9-btn" type="submit">Build my plan {{icon:arrow-right:regular}}</button>
    </div>
  </div>
  <fieldset class="icp9-s2" hidden>
    <legend class="icp9-l">How much time do you have each day?</legend>
    <div class="icp9-opts">
      <button type="button" class="icp9-opt">{{icon:timer}}<span>10 min</span></button>
      <button type="button" class="icp9-opt">{{icon:timer}}<span>20 min</span></button>
      <button type="button" class="icp9-opt">{{icon:hourglass-medium}}<span>30+ min</span></button>
    </div>
  </fieldset>
  <p class="icp9-done" role="status" aria-live="polite"></p>
</form>`,
      css: `
.icp9{display:grid;gap:10px;max-width:520px;padding:22px;border-radius:var(--radius-l);background:var(--accent-soft)}
.icp9-step{margin:0;font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}
.icp9-s1{display:grid;gap:10px}
.icp9-l{padding:0;font:var(--display-weight) 18px/1.25 var(--font-display);color:var(--ink)}
.icp9-s2{display:grid;gap:10px;margin:0;padding:0;border:0}
.icp9-s2[hidden]{display:none}
.icp9-ctl{position:relative;display:flex}
.icp9-ctl > .cl-icon{position:absolute;left:15px;top:26px;transform:translateY(-50%);font-size:19px;pointer-events:none;z-index:1}
.icp9-in{flex:1;min-width:0;height:52px;padding:0 14px 0 44px;border:1px solid var(--hairline);border-right:0;border-radius:var(--radius-btn) 0 0 var(--radius-btn);background:var(--surface);color:var(--ink);font:inherit}
.icp9-in:focus-visible{outline:3px solid var(--accent);outline-offset:-1px}
.icp9-btn{flex:none;height:52px;padding:0 22px;border-radius:0 var(--radius-btn) var(--radius-btn) 0}
.icp9-opts{display:flex;flex-wrap:wrap;gap:8px}
.icp9-opt{display:inline-flex;align-items:center;justify-content:center;gap:8px;flex:1 1 100px;min-height:52px;border:1px solid var(--hairline);border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);font:600 16px/1 var(--font-text);cursor:pointer}
.icp9-opt:hover{background:var(--surface-2)}
.icp9-opt:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.icp9-done{margin:0;min-height:18px;font-size:14px;color:var(--ink)}
@media (max-width:480px){.icp9-ctl{flex-direction:column;gap:8px}.icp9-in{flex:none;border-right:1px solid var(--hairline);border-radius:var(--radius-btn)}.icp9-btn{border-radius:var(--radius-btn)}}`,
      js: `
var f = document.querySelector('.icp9');
if (!f) return;
var s1 = f.querySelector('.icp9-s1'), s2 = f.querySelector('.icp9-s2'), n = f.querySelector('.icp9-n'), done = f.querySelector('.icp9-done');
var input = f.querySelector('.icp9-in');
f.addEventListener('submit', function (e) {
  e.preventDefault();
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(input.value.trim())) { done.textContent = 'Enter an email like name@example.com'; input.focus(); return; }
  done.textContent = '';
  s1.hidden = true; s2.hidden = false; n.textContent = '2';
  s2.querySelector('.icp9-opt').focus();
});
f.querySelectorAll('.icp9-opt').forEach(function (b) {
  b.addEventListener('click', function () {
    done.textContent = 'Your ' + b.textContent.trim() + ' plan is on its way. Lesson 1 arrives in 2 minutes.';
    setTimeout(function () { s2.hidden = true; s1.hidden = false; n.textContent = '1'; input.value = ''; done.textContent = ''; }, 4000);
  });
});`
    },
    {
      id: 'inline-capture-dense-footer',
      name: 'Compact e-commerce strip',
      note: 'Dense DTC footer or cart-drawer strip: offer in the label, small field, still 48 px tall, discount terms in one line.',
      tags: ['e-commerce', 'DTC', 'footer'],
      html: `
<form class="icp10" onsubmit="return false">
  <span class="cl-icon-tile icp10-tile">{{icon:coffee}}</span>
  <div class="icp10-txt">
    <p class="icp10-h">10% off your first order of beans</p>
    <p class="icp10-sub">Plus brew guides from our roasters in Bristol. Code by email in 1 minute.</p>
  </div>
  <div class="icp10-ctl">
    <label class="cl-sr" for="icp10-e">Email address</label>
    {{icon:envelope-simple}}
    <input class="icp10-in" id="icp10-e" type="email" inputmode="email" autocomplete="email" placeholder="Email">
    <button class="cl-btn icp10-btn" type="submit">{{icon:tag}}Get my 10%</button>
  </div>
</form>`,
      css: `
.icp10{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 20px;max-width:900px;padding:16px 18px;border-top:1px solid var(--hairline);border-bottom:1px solid var(--line)}
.icp10-txt{flex:1 1 220px}
.icp10-h{margin:0;font:var(--display-weight) 17px/1.2 var(--font-display);color:var(--ink)}
.icp10-sub{margin:2px 0 0;font-size:13px;color:var(--ink-2)}
.icp10-ctl{position:relative;display:flex;flex:1 1 320px;max-width:420px}
.icp10-ctl > .cl-icon{position:absolute;left:13px;top:24px;transform:translateY(-50%);font-size:18px;pointer-events:none;z-index:1}
.icp10-in{flex:1;min-width:0;height:48px;padding:0 12px 0 40px;border:1px solid var(--hairline);border-right:0;border-radius:var(--radius-btn) 0 0 var(--radius-btn);background:var(--surface);color:var(--ink);font:inherit}
.icp10-in:focus-visible{outline:3px solid var(--accent);outline-offset:-1px}
.icp10-btn{flex:none;min-height:48px;height:48px;padding:0 18px;font-size:15px;border-radius:0 var(--radius-btn) var(--radius-btn) 0}
@media (max-width:480px){.icp10-ctl{flex-direction:column;gap:8px;max-width:none}.icp10-in{flex:none;border-right:1px solid var(--hairline);border-radius:var(--radius-btn)}.icp10-btn{border-radius:var(--radius-btn)}}`
    }
  ]
});
