(() => {

  CL.element({
    id: 'objection-faq',
    family: 'trust',
    name: 'Objection FAQ',
    summary: 'An accordion of the 6–8 real reasons people hesitate (price, time, "will it work for me", cancelling, refunds), answered plainly right before the last CTA.',
    what: 'A FAQ that answers objections is the last salesperson on the page: it handles the doubts a buyer would otherwise take to support, to a competitor or to "later". It works when the questions come from sales calls, refund reasons and support tickets, are ordered by frequency, and every answer is short, direct and backed by a link or a number.',
    use: [
      'Any sales, pricing or landing page, **right before the final CTA** (SP-020) or right after the pricing table (PT-015).',
      'Subscriptions and trials: what happens at the end of the trial, how to cancel, changing plans, invoices and VAT.',
      'High-ticket and services: price, time needed, "does it work in my case", what if it doesn\'t.'
    ],
    avoid: [
      'Marketing questions nobody asks ("Why are we the best?") (PT-015, SP-020).',
      'Answers that only say "see our terms": answer in 2–4 lines, then link.',
      'More than 10 questions on a sales page: move the rest to a help centre and link it.'
    ],
    placement: 'Immediately before the closing CTA, or right after the pricing table. `<details>`/`<summary>` accordion, **first item open**, questions **16–18 px bold**, answers **15–16 px**, 2–4 lines, measure **60–70 characters**. CTA repeated under the accordion, and a direct contact for anything not covered (PT-015). `FAQPage` JSON-LD only when the answers are visible.',
    rules: [
      '**6–10 real objections**, collected from sales calls, refund reasons and support tickets, ordered by frequency (RR-030).',
      'The top 3 are almost always **price, time, and "will it work for me?"**: put them first (SP-020).',
      'Use native `<details>`/`<summary>` (or buttons with `aria-expanded`); **first item open** by default; whole row clickable, **≥ 44 px** tall.',
      'Answer in the first sentence, then the proof: a number, a policy, a customer quote, a link.',
      'Answers **2–4 lines**, measure **60–70 characters**, no "please refer to our terms".',
      'Group by theme when you pass ~8 questions ("Before you buy" / "After you buy").',
      'Repeat the **CTA right under** the FAQ and give a human fallback (email, chat, phone with hours).',
      'Mark up `FAQPage` JSON-LD only for questions whose answers are visible on the page.'
    ],
    mistakes: [
      'Rhetorical or marketing questions.',
      'All items collapsed, including the most important one.',
      'Accordions built with `div`s and click handlers: not keyboard or screen-reader accessible.',
      'No CTA after the FAQ, so the answered visitor has to scroll back up.'
    ],
    principles: [
      { id: 'RR-030', name: 'FAQ as objection handling', grade: 'C', note: 'Baymard: unclear costs (12%), returns (13%) and trust (19%) are resolvable abandonment causes.' },
      { id: 'CP-074', name: 'Copy to handle objections', grade: 'C', note: 'Crazy Egg page built on objections: +30%.' },
      { id: 'AU-029', name: 'Content as proof of expertise (They Ask, You Answer)', grade: 'C' },
      { id: 'RR-028', name: 'Testimonials that defuse an objection', grade: 'C' },
      { id: 'AU-019', name: 'Two-sided messages (admitting limits)', grade: 'A' }
    ],
    evidence: 'Baymard abandonment causes that a FAQ can resolve: could not see the total cost up front **12%**, returns policy **13%**, did not trust the site with card details **19%**. CP-074: a Crazy Egg page rebuilt around objections, **+30%**. NN/g: FAQs answer pre-purchase questions and show the company listens; group them by theme and never invent them.',
    designRules: ['SP-020', 'PT-015', 'CTA-012'],
    sources: [
      { label: 'NN/g, FAQs still deliver value', url: 'https://www.nngroup.com/articles/faqs-deliver-value/' },
      { label: 'Baymard, Cart abandonment rate statistics', url: 'https://baymard.com/lists/cart-abandonment-rate' },
      { label: 'PricingPages.design', url: 'https://www.pricingpages.design/' }
    ],
    checklist: [
      '**6–10 real objections, price/time/fit first, first item open, CTA repeated right under the FAQ.**',
      'Native `<details>`/`<summary>` or `aria-expanded` buttons, rows ≥ 44 px.',
      'Human contact fallback visible; FAQPage JSON-LD only for visible answers.'
    ],
    variants: [
      {
        id: 'objection-faq-accordion',
        name: 'Classic accordion + CTA',
        note: 'The default from SP-020 and PT-015: native details/summary, first open, price/time/fit first, CTA under the list.',
        tags: ['course', 'landing', 'section'],
        html: `
<section class="of1" aria-labelledby="of1-h">
  <h2 class="of1-h" id="of1-h">Questions <span class="cl-mark">before you join</span></h2>
  <div class="of1-list">
    <details class="of1-d" open><summary>€390 is a lot. Is it worth it?{{icon:plus}}</summary><p>Most students raise one client's fee by at least €400 in the first month. If you finish the 6 modules and don't, email us within 60 days for a full refund.</p></details>
    <details class="of1-d"><summary>I work full time. How much time does it take?{{icon:plus}}</summary><p>About 3 hours a week for 6 weeks. Lessons are 12–20 minutes and the weekly call is recorded.</p></details>
    <details class="of1-d"><summary>Will it work if I only have two clients?{{icon:plus}}</summary><p>Yes, 41% of the last cohort had three clients or fewer. The pricing method works per client, not per portfolio.</p></details>
    <details class="of1-d"><summary>What if I fall behind?{{icon:plus}}</summary><p>You keep access for 2 years and can join the next cohort's live calls for free.</p></details>
    <details class="of1-d"><summary>Can I get an invoice for my business?{{icon:plus}}</summary><p>Yes. Add your VAT number at checkout and the invoice arrives by email, reverse-charged for EU businesses.</p></details>
    <details class="of1-d"><summary>How do refunds work?{{icon:plus}}</summary><p>One email to help@rateclass.eu within 60 days. Money back in 3–5 business days, no form.</p></details>
  </div>
  <a class="cl-btn of1-btn" href="#">Join the January cohort {{icon:arrow-right:regular}}</a>
</section>`,
        css: `
.of1{max-width:720px}
.of1-h{margin:0 0 18px;font:var(--display-weight) clamp(26px,3.6vw,38px)/1.08 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.of1-list{border-top:1px solid var(--line)}
.of1-d{border-bottom:1px solid var(--line)}
.of1-d summary{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:56px;padding:12px 0;font:700 17px/1.35 var(--font-text);color:var(--ink);cursor:pointer;list-style:none}
.of1-d summary::-webkit-details-marker{display:none}
.of1-d summary:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.of1-d summary>.cl-icon{font-size:20px;color:var(--ink-2);transition:transform .25s var(--ease-out)}
.of1-d[open] summary>.cl-icon{transform:rotate(45deg);color:var(--em)}
.of1-d p{margin:0 0 16px;max-width:65ch;font-size:16px;line-height:1.55;color:var(--ink-2)}
.of1-btn{margin-top:24px;text-decoration:none}`
      },
      {
        id: 'objection-faq-two-column',
        name: 'Two-column with sticky intro',
        note: 'Desktop layout: heading, short promise and contact fallback stick on the left, accordion on the right. Collapses to one column.',
        tags: ['SaaS', 'pricing', 'section'],
        html: `
<section class="of2" aria-labelledby="of2-h">
  <div class="of2-side">
    <h2 class="of2-h" id="of2-h">Pricing questions</h2>
    <p>Straight answers about trials, billing and cancelling.</p>
    <p class="of2-c"><span class="cl-avatar" style="--size:40px">{{photo:f-woman-1|Sofia, customer support}}</span><span>Something else? <a href="#">{{icon:chat-circle-text}}Chat with Sofia</a>, Mon–Fri 9–18 CET, median reply 6 min.</span></p>
  </div>
  <div class="of2-list">
    <details class="of2-d" open><summary><span>What happens when the 14-day trial ends?</span>{{icon:plus}}</summary><p>Nothing is charged. We email you on day 12; if you don't pick a plan, the workspace goes read-only and your data stays for 90 days.</p></details>
    <details class="of2-d"><summary><span>Can I cancel any time?</span>{{icon:plus}}</summary><p>Yes, from Settings › Billing, two clicks. Monthly plans stop at the end of the period; annual plans are refunded pro rata in the first 30 days.</p></details>
    <details class="of2-d"><summary><span>Can I switch plans later?</span>{{icon:plus}}</summary><p>Upgrade or downgrade whenever you like. We prorate to the day.</p></details>
    <details class="of2-d"><summary><span>Do prices include VAT?</span>{{icon:plus}}</summary><p>Prices exclude VAT. EU businesses with a valid VAT ID are reverse-charged; we issue invoices automatically.</p></details>
    <details class="of2-d"><summary><span>Which payment methods do you take?</span>{{icon:plus}}</summary><p>Visa, Mastercard, Amex, SEPA Direct Debit, and bank transfer on annual plans over €1,000.</p></details>
  </div>
</section>`,
        css: `
.of2{display:grid;grid-template-columns:minmax(220px,1fr) 2fr;gap:clamp(20px,4vw,56px);max-width:960px;align-items:start}
.of2-side{position:sticky;top:16px}
.of2-h{margin:0 0 8px;font:var(--display-weight) 30px/1.1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.of2-side p{margin:0 0 10px;font-size:15px;color:var(--ink-2)}
.of2-c{display:flex;gap:12px;align-items:flex-start;padding-top:14px;border-top:1px solid var(--line)}
.of2-c a .cl-icon{font-size:16px;margin-right:4px}
.of2-c a{color:var(--ink);font-weight:600;text-underline-offset:3px}
.of2-c a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.of2-list{display:grid;gap:8px}
.of2-d{border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface)}
.of2-d[open]{border-color:var(--hairline)}
.of2-d summary{list-style:none}
.of2-d summary::-webkit-details-marker{display:none}
.of2-d summary>.cl-icon{margin-left:auto;font-size:20px;color:var(--ink-2);transition:transform .25s var(--ease-out)}
.of2-d[open] summary>.cl-icon{transform:rotate(45deg);color:var(--em)}
.of2-d summary{display:flex;align-items:center;gap:12px;min-height:52px;padding:12px 16px;font-weight:700;font-size:16px;color:var(--ink);cursor:pointer}
.of2-d summary:focus-visible{outline:2px solid var(--ink);outline-offset:2px;border-radius:var(--radius-m)}
.of2-d p{margin:0;padding:0 16px 16px;font-size:15px;line-height:1.55;color:var(--ink-2);max-width:65ch}
@media (max-width:700px){.of2{grid-template-columns:1fr}.of2-side{position:static}}`
      },
      {
        id: 'objection-faq-grouped',
        name: 'Grouped: before / after you buy',
        note: 'NN/g grouping for longer FAQs: two themed groups with small headings, so the visitor skips to their stage.',
        tags: ['e-commerce', 'DTC', 'grouped'],
        html: `
<section class="of3" aria-labelledby="of3-h">
  <h2 class="of3-h" id="of3-h">Good to know</h2>
  <div class="of3-g">
    <div>
      <h3 class="of3-gh">{{icon:shopping-bag}} Before you buy</h3>
      <details class="of3-d" open><summary><span>Which size should I pick?</span>{{icon:caret-down}}</summary><p>Same as your sneakers. Between sizes, go up: 78% of returns we get are "too small".</p></details>
      <details class="of3-d"><summary><span>Are they really waterproof?</span>{{icon:caret-down}}</summary><p>Yes: tested to 2 hours in 5 cm of water (EN ISO 20344). Not made for wading.</p></details>
      <details class="of3-d"><summary><span>When will they arrive?</span>{{icon:caret-down}}</summary><p>Orders before 2pm leave the same day. Italy 1–2 days, EU 2–4 days.</p></details>
    </div>
    <div>
      <h3 class="of3-gh">{{icon:package}} After you buy</h3>
      <details class="of3-d"><summary><span>How do I return them?</span>{{icon:caret-down}}</summary><p>Print the label from your order email, drop at any InPost locker. Free, within 30 days, even if worn indoors.</p></details>
      <details class="of3-d"><summary><span>What does the 2-year warranty cover?</span>{{icon:caret-down}}</summary><p>Sole separation and seam failure in normal use. We replace the pair, you keep the old one.</p></details>
    </div>
  </div>
</section>`,
        css: `
.of3{max-width:900px}
.of3-h{margin:0 0 18px;font:var(--display-weight) 30px/1.1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.of3-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px 32px}
.of3-gh .cl-icon{font-size:16px}
.of3-gh{display:flex;align-items:center;gap:8px;margin:0 0 4px;padding-bottom:10px;border-bottom:1px solid var(--hairline);font:600 12px/1 var(--font-mono);text-transform:uppercase;letter-spacing:.1em;color:var(--ink)}
.of3-d{border-bottom:1px solid var(--line)}
.of3-d summary{display:flex;align-items:center;gap:12px;min-height:48px;padding:10px 0;font-weight:700;font-size:16px;color:var(--ink);cursor:pointer}
.of3-d summary{list-style:none}
.of3-d summary::-webkit-details-marker{display:none}
.of3-d summary>.cl-icon{margin-left:auto;font-size:20px;color:var(--ink-2);transition:transform .25s var(--ease-out)}
.of3-d[open] summary>.cl-icon{transform:rotate(180deg);color:var(--em)}
.of3-d summary:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.of3-d p{margin:0 0 14px;font-size:15px;line-height:1.55;color:var(--ink-2)}`
      },
      {
        id: 'objection-faq-proof-answers',
        name: 'Answers with proof',
        note: 'Each answer carries its evidence: a customer quote that defuses the objection (RR-028) or a link to the policy.',
        tags: ['coaching', 'high ticket', 'services'],
        html: `
<div class="of4">
  <details class="of4-d" open>
    <summary><span>I've tried two coaches already. Why would this be different?</span>{{icon:caret-down}}</summary>
    <div class="of4-a">
      <p>Previous coaching usually fails on accountability between calls. Here you send a 2-minute voice update every weekday and get a reply the same day.</p>
      <figure class="of4-q">{{icon:quotes:fill}}<blockquote>"I'd quit two programmes. The daily voice notes are the only reason I finished this one, and I'm down 9 kg."</blockquote><figcaption><span class="cl-avatar" style="--size:36px">{{photo:f-man-4|Paolo L., coaching client}}</span> Paolo L., client since March 2025</figcaption></figure>
    </div>
  </details>
  <details class="of4-d">
    <summary><span>What if I travel for work?</span>{{icon:caret-down}}</summary>
    <div class="of4-a"><p>Every plan has a hotel-gym and a no-equipment version. Clients on the road average 4.1 sessions a week. <a href="#">{{icon:calendar-blank}}See a sample travel week</a></p></div>
  </details>
  <details class="of4-d">
    <summary><span>Can I pause?</span>{{icon:caret-down}}</summary>
    <div class="of4-a"><p>Up to 4 weeks a year, no charge. One message in the app.</p></div>
  </details>
</div>`,
        css: `
.of4{max-width:660px;display:grid;gap:10px}
.of4-d{padding:0 18px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface-2)}
.of4-d summary{display:flex;align-items:center;gap:12px;min-height:56px;padding:14px 0;font:700 17px/1.35 var(--font-text);color:var(--ink);cursor:pointer}
.of4-d summary{list-style:none}
.of4-d summary::-webkit-details-marker{display:none}
.of4-d summary>.cl-icon{margin-left:auto;font-size:20px;color:var(--ink-2);transition:transform .25s var(--ease-out)}
.of4-d[open] summary>.cl-icon{transform:rotate(180deg);color:var(--em)}
.of4-d summary:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.of4-a{padding-bottom:18px}
.of4-a p{margin:0;font-size:15px;line-height:1.55;color:var(--ink-2);max-width:65ch}
.of4-a a .cl-icon{font-size:16px;margin-right:4px}
.of4-a a{color:var(--ink);font-weight:600;text-underline-offset:3px}
.of4-a a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.of4-q>.cl-icon{font-size:22px;color:var(--em);margin-bottom:4px}
.of4-q{margin:14px 0 0;padding:16px 18px;border:1px solid var(--line);background:var(--surface);border-radius:var(--radius-s)}
.of4-q blockquote{margin:0 0 10px;font:var(--display-weight) 17px/1.4 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.of4-q figcaption{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink-2)}`
      },
      {
        id: 'objection-faq-contact-fallback',
        name: 'With human fallback card',
        note: 'Accordion followed by a "still unsure?" card with a named person, a phone number with hours and the CTA. Good for local and high-consideration services.',
        tags: ['local service', 'clinic', 'mobile'],
        html: `
<section class="of5" aria-labelledby="of5-h">
  <h2 class="of5-h" id="of5-h">Before your first visit</h2>
  <details class="of5-d" open><summary><span>Do I need a doctor's referral?</span>{{icon:plus}}</summary><p>No. You can book directly. If you have a referral, bring it for your insurer.</p></details>
  <details class="of5-d"><summary><span>How much does a session cost?</span>{{icon:plus}}</summary><p>€65 for 50 minutes. Most supplementary insurance plans refund 50–80%; we give you the invoice the same day.</p></details>
  <details class="of5-d"><summary><span>How many sessions will I need?</span>{{icon:plus}}</summary><p>For back pain, the median is 5. We tell you our estimate at the end of the first visit.</p></details>
  <div class="of5-help cl-spot">
    <span class="cl-avatar" style="--size:56px">{{photo:f-woman-5|Chiara, clinic receptionist}}</span>
    <p><strong>Still unsure? Call Chiara at reception.</strong><span>Mon–Sat 8:00–19:30, she knows every therapist's agenda.</span></p>
    <a class="cl-btn is-ghost of5-tel" href="tel:+390112223344">{{icon:phone:regular}} 011 222 3344</a>
    <a class="cl-btn of5-btn" href="#">{{icon:calendar-check:regular}} Book online</a>
  </div>
</section>`,
        css: `
.of5{max-width:640px}
.of5-h{margin:0 0 12px;font:var(--display-weight) 28px/1.15 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.of5-d{border-bottom:1px solid var(--line)}
.of5-d summary{display:flex;align-items:center;gap:12px;min-height:52px;padding:10px 0;font-weight:700;font-size:16px;color:var(--ink);cursor:pointer}
.of5-d summary{list-style:none}
.of5-d summary::-webkit-details-marker{display:none}
.of5-d summary>.cl-icon{margin-left:auto;font-size:20px;color:var(--ink-2);transition:transform .25s var(--ease-out)}
.of5-d[open] summary>.cl-icon{transform:rotate(45deg);color:var(--em)}
.of5-d summary:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.of5-d p{margin:0 0 14px;font-size:15px;line-height:1.55;color:var(--ink-2)}
.of5-help{display:flex;flex-wrap:wrap;align-items:center;gap:12px 14px;margin-top:20px;padding:18px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.of5-help p{flex:1 1 220px;margin:0;display:grid;gap:2px;font-size:13px;color:var(--ink-2)}
.of5-help strong{font-size:15px;color:var(--ink)}
.of5-tel,.of5-btn{min-height:48px;padding:0 18px;text-decoration:none}`
      },
      {
        id: 'objection-faq-numbered-editorial',
        name: 'Numbered, all open',
        note: 'Editorial long-form: no accordion, 6 numbered objections fully visible in two columns. Best when every answer matters and fits in 2 lines.',
        tags: ['editorial', 'direct-response', 'long-form'],
        html: `
<section class="of6" aria-labelledby="of6-h">
  <h2 class="of6-h" id="of6-h">Six <span class="cl-mark">honest</span> answers</h2>
  <ol class="of6-l">
    <li>{{icon:tag}}<h3>Is the price fair?</h3><p>€24 a month is what two takeaway dinners cost. The box feeds two people four nights.</p></li>
    <li>{{icon:calendar-blank}}<h3>Do I have to cook every night?</h3><p>No. Pick 2, 3 or 4 recipes a week, skip any week before Thursday.</p></li>
    <li>{{icon:leaf}}<h3>I'm vegetarian. Will I get bored?</h3><p>We publish 14 vegetarian recipes every week, never repeated within 8 weeks.</p></li>
    <li>{{icon:package}}<h3>How much packaging is there?</h3><p>One paper box, paper bags, one ice pack you can return to the driver.</p></li>
    <li>{{icon:clock}}<h3>What if I'm not home?</h3><p>Boxes stay cold for 12 hours. Choose a safe spot or a neighbour.</p></li>
    <li>{{icon:arrow-counter-clockwise}}<h3>How do I stop?</h3><p>In the app, Account › Pause or cancel. No call, no email.</p></li>
  </ol>
</section>`,
        css: `
.of6{max-width:900px}
.of6-h{margin:0 0 24px;font:var(--display-weight) clamp(28px,3.8vw,42px)/1.05 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.of6-l{counter-reset:of6;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:22px 36px;margin:0;padding:0;list-style:none}
.of6-l li{counter-increment:of6;position:relative;padding:14px 0 0 44px;border-top:1px solid var(--hairline)}
.of6-l li::before{content:counter(of6,decimal-leading-zero);position:absolute;left:0;top:16px;font:500 13px/1.6 var(--font-mono);color:var(--em)}
.of6-l li>.cl-icon{position:absolute;right:0;top:16px;font-size:20px}
.of6-l h3{margin:0 0 4px;padding-right:28px;font:var(--display-weight) 18px/1.3 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.of6-l p{margin:0;font-size:15px;line-height:1.55;color:var(--ink-2)}`
      },
      {
        id: 'objection-faq-search',
        name: 'Filterable FAQ',
        note: 'For 10+ questions on a pricing or help page: a filter field narrows the list as you type, with a live result count.',
        tags: ['SaaS', 'help', 'interactive'],
        html: `
<section class="of7" aria-labelledby="of7-h">
  <h2 class="of7-h" id="of7-h">Billing and account</h2>
  <label class="of7-s"><span class="cl-sr">Filter questions</span>{{icon:magnifying-glass}}<input type="search" placeholder="Filter: refund, VAT, seats…"></label>
  <p class="of7-n" role="status" aria-live="polite">7 questions</p>
  <div class="of7-list">
    <details class="of7-d" open><summary><span>Do you offer refunds?</span>{{icon:caret-down}}</summary><p>Annual plans: full refund within 30 days. Monthly plans: cancel any time, no refund for the current month.</p></details>
    <details class="of7-d"><summary><span>How is VAT handled?</span>{{icon:caret-down}}</summary><p>We charge VAT for consumers in their country; EU businesses with a valid VAT ID are reverse-charged.</p></details>
    <details class="of7-d"><summary><span>How do seats work?</span>{{icon:caret-down}}</summary><p>You pay for active members only. Removing someone frees the seat on the next invoice.</p></details>
    <details class="of7-d"><summary><span>Can I pay by bank transfer?</span>{{icon:caret-down}}</summary><p>Yes, on annual plans over €1,000. Ask billing@kanbo.io for an invoice.</p></details>
    <details class="of7-d"><summary><span>What happens to my data if I cancel?</span>{{icon:caret-down}}</summary><p>Read-only for 90 days, export any time as CSV or JSON, then permanently deleted.</p></details>
    <details class="of7-d"><summary><span>Is there a discount for non-profits?</span>{{icon:caret-down}}</summary><p>50% on any plan with a registered charity number.</p></details>
    <details class="of7-d"><summary><span>Can I change the billing email?</span>{{icon:caret-down}}</summary><p>Settings › Billing › Invoice recipient. Changes apply from the next invoice.</p></details>
  </div>
</section>`,
        css: `
.of7{max-width:640px}
.of7-h{margin:0 0 14px;font:var(--display-weight) 26px/1.15 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.of7-s{position:relative;display:block}
.of7-s>.cl-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none}
.of7-s input{width:100%;min-height:48px;padding:0 14px 0 42px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);font-size:15px}
.of7-s input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.of7-n{margin:8px 0 4px;font-size:13px;color:var(--ink-2)}
.of7-d{border-bottom:1px solid var(--line)}
.of7-d[hidden]{display:none}
.of7-d summary{display:flex;align-items:center;gap:12px;min-height:48px;padding:10px 0;font-weight:700;font-size:16px;color:var(--ink);cursor:pointer}
.of7-d summary{list-style:none}
.of7-d summary::-webkit-details-marker{display:none}
.of7-d summary>.cl-icon{margin-left:auto;font-size:20px;color:var(--ink-2);transition:transform .25s var(--ease-out)}
.of7-d[open] summary>.cl-icon{transform:rotate(180deg);color:var(--em)}
.of7-d summary:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.of7-d p{margin:0 0 14px;font-size:15px;line-height:1.55;color:var(--ink-2)}`,
        js: `
const root = document.querySelector('.of7');
const input = root.querySelector('input');
const items = [...root.querySelectorAll('.of7-d')];
const count = root.querySelector('.of7-n');
input.addEventListener('input', () => {
  const q = input.value.trim().toLowerCase();
  let n = 0;
  items.forEach(d => { const hit = !q || d.textContent.toLowerCase().includes(q); d.hidden = !hit; if (hit) n++; });
  count.textContent = n ? n + (n === 1 ? ' question' : ' questions') : 'No match. Email billing@kanbo.io and we reply within 4 hours.';
});`
      },
      {
        id: 'objection-faq-cards-grid',
        name: 'Objection cards',
        note: 'The three biggest objections as large cards with a one-line answer and a "proof" link, before a full accordion. For homepages.',
        tags: ['homepage', 'SaaS', 'cards'],
        html: `
<section class="of8" aria-label="Common doubts">
  <article class="of8-c cl-spot"><span class="cl-icon-tile">{{icon:clock}}</span><p class="of8-q">"We don't have time to migrate."</p><p class="of8-a">We move your boards for you in under a week. Free on every annual plan.</p><a href="#">How migration works {{icon:arrow-right:regular}}</a></article>
  <article class="of8-c cl-spot"><span class="cl-icon-tile">{{icon:users-three}}</span><p class="of8-q">"Our team won't use another tool."</p><p class="of8-a">Median team activation is 83% in week two, because tasks come in from Slack and email.</p><a href="#">See the activation report {{icon:arrow-right:regular}}</a></article>
  <article class="of8-c cl-spot"><span class="cl-icon-tile">{{icon:tag}}</span><p class="of8-q">"It's more expensive than Trello."</p><p class="of8-a">It is, by €3 a seat. It replaces your time tracker and your client portal too.</p><a href="#">Compare the totals {{icon:arrow-right:regular}}</a></article>
</section>`,
        css: `
.of8{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;max-width:960px}
.of8-c{display:grid;gap:10px;align-content:start;padding:22px;border:1px solid var(--line);border-radius:var(--radius-l);background:var(--surface)}
.of8-c .cl-icon-tile{font-size:14px;margin-bottom:4px}
.of8-q{margin:0;font:var(--display-weight) 21px/1.25 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.of8-a{margin:0;font-size:15px;line-height:1.5;color:var(--ink-2)}
.of8-c a .cl-icon{font-size:15px;color:inherit;transition:transform .3s var(--ease-out)}
.of8-c a:hover .cl-icon{transform:translateX(3px)}
.of8-c a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--ink);font-weight:600;text-underline-offset:3px}
.of8-c a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}`
      },
      {
        id: 'objection-faq-chat',
        name: 'Chat-style Q&A',
        note: 'Conversational format: the question as the visitor\'s bubble, the answer from a named team member. Fits mobile and friendly brands.',
        tags: ['mobile', 'DTC', 'conversational'],
        html: `
<section class="of9" aria-label="Questions we get every day">
  <div class="of9-pair">
    <p class="of9-q">Will it work on curly hair?</p>
    <div class="of9-a"><span class="cl-avatar" style="--size:36px">{{photo:f-woman-3|Nadia, hair stylist on the team}}</span><p>Yes. 38% of our customers have type 3 or 4 curls; use the low heat setting and the diffuser in the box. <span class="of9-by">Nadia, hair stylist on our team</span></p></div>
  </div>
  <div class="of9-pair">
    <p class="of9-q">What if I don't like it?</p>
    <div class="of9-a"><span class="cl-avatar" style="--size:36px">{{photo:f-woman-3|Nadia}}</span><p>Send it back within 60 days, even used, and we refund the full €149. Return label is in your account. <span class="of9-by">Nadia</span></p></div>
  </div>
  <a class="cl-btn of9-btn" href="#">{{icon:shopping-bag:regular}} Add to bag · €149</a>
</section>`,
        css: `
.of9{max-width:420px;display:grid;gap:16px}
.of9-pair{display:grid;gap:8px}
.of9-q{justify-self:end;max-width:80%;margin:0;padding:10px 14px;border-radius:var(--radius-l) var(--radius-l) var(--radius-s) var(--radius-l);background:var(--accent);color:var(--accent-ink);font-weight:600;font-size:15px}
.of9-a{display:flex;gap:8px;align-items:flex-end;max-width:90%}
.of9-a p{margin:0;padding:10px 14px;border-radius:var(--radius-l) var(--radius-l) var(--radius-l) var(--radius-s);border:1px solid var(--line);background:var(--surface-2);font-size:15px;line-height:1.45;color:var(--ink)}
.of9-by{display:block;margin-top:4px;font-size:12px;color:var(--ink-2)}
.of9-btn{display:flex;text-decoration:none}`
      },
      {
        id: 'objection-faq-closing-band',
        name: 'Closing band: FAQ + final CTA',
        note: 'Full-width last section: four short objections in a compact accordion beside the final offer box, so the answer and the button sit together (CTA-012).',
        tags: ['landing', 'closing', 'section'],
        bleed: true,
        html: `
<section class="of10 cl-glow" aria-labelledby="of10-h">
  <div class="of10-in">
    <div class="of10-faq">
      <h2 class="of10-h" id="of10-h">Last questions</h2>
      <details class="of10-d" open><summary><span>Do I need any experience?</span>{{icon:plus}}</summary><p>No. Week one starts from opening the camera app.</p></details>
      <details class="of10-d"><summary><span>Which phone do I need?</span>{{icon:plus}}</summary><p>Any iPhone from the 11 or Android from 2020 on. No extra gear.</p></details>
      <details class="of10-d"><summary><span>Is it live or recorded?</span>{{icon:plus}}</summary><p>Recorded lessons plus one live critique every Thursday at 19:00 CET.</p></details>
      <details class="of10-d"><summary><span>What if it's not for me?</span>{{icon:plus}}</summary><p>Full refund within 30 days, one email.</p></details>
    </div>
    <div class="of10-box cl-feature">
      <p class="of10-t">Phone Photo School</p>
      <p class="of10-p"><span class="cl-tnum">€79</span> one-off</p>
      <a class="cl-btn of10-btn" href="#">Start learning today {{icon:arrow-right:regular}}</a>
      <p class="of10-m"><span>{{icon:shield-check}} 30-day refund</span><span>{{icon:infinity}} Lifetime access</span></p>
    </div>
  </div>
</section>`,
        css: `
.of10{padding:clamp(32px,6vw,64px) clamp(16px,5vw,48px);background-color:var(--surface-2)}
.of10-in{display:grid;grid-template-columns:1.5fr 1fr;gap:clamp(20px,4vw,48px);max-width:1000px;margin:0 auto;align-items:start}
.of10-h{margin:0 0 10px;font:var(--display-weight) 30px/1.1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.of10-d{border-bottom:1px solid var(--line)}
.of10-d summary{display:flex;align-items:center;gap:12px;min-height:48px;padding:10px 0;font-weight:700;font-size:16px;color:var(--ink);cursor:pointer}
.of10-d summary{list-style:none}
.of10-d summary::-webkit-details-marker{display:none}
.of10-d summary>.cl-icon{margin-left:auto;font-size:20px;color:var(--ink-2);transition:transform .25s var(--ease-out)}
.of10-d[open] summary>.cl-icon{transform:rotate(45deg);color:var(--em)}
.of10-d summary:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.of10-d p{margin:0 0 12px;font-size:15px;color:var(--ink-2)}
.of10-box{display:grid;gap:10px;padding:24px;border-radius:var(--radius-l);background:var(--surface);box-shadow:var(--shadow-2)}
.of10-t{margin:0;font-weight:600;color:var(--ink)}
.of10-p{margin:0;font-size:14px;color:var(--ink-2)}
.of10-p span{font:var(--display-weight) 44px/1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink);margin-right:4px}
.of10-btn{display:flex;text-decoration:none}
.of10-m{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin:0;font-size:13px;color:var(--ink-2)}
.of10-m span{display:inline-flex;align-items:center;gap:5px}
.of10-m .cl-icon{font-size:15px}
@media (max-width:720px){.of10-in{grid-template-columns:1fr}}`
      }
    ]
  });
})();
