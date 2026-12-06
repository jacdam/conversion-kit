CL.element({
  id: 'third-party-widget',
  family: 'reviews',
  name: 'Third-party review widget',
  summary: 'The score, review count and platform mark from Trustpilot, Google, G2 or Capterra, shown as a visible widget near the CTA and the price, linking to the public profile.',
  what: 'On a brand\'s own site, buyers are sceptical of reviews the brand hosts itself and go looking for an outside source. A platform widget brings that outside source onto the page: the score is checkable, the count is public, and the logo says the brand does not control it. Express Watches replaced a small Trustpilot badge with a bigger widget and saw purchases rise 58.29%.',
  use: [
    'DTC brands, info products, SaaS and services whose own reviews are few or not trusted.',
    'Under the hero CTA and again next to the price, cart or checkout total.',
    'B2B software: G2 or Capterra badges and scores on pricing and demo pages.'
  ],
  avoid: [
    'You do not have a real, active profile on the platform: never draw a lookalike.',
    'The platform score is far below your on-site average: fix the gap, do not hide the platform.',
    'Loading a heavy widget script before the main content: load it after the LCP.'
  ],
  placement: 'Under the CTA in the first viewport and again beside the price or cart. Desktop widget **64–96 px** tall; mobile compact version **48–56 px** on one line. Never only as a **24 px** footer badge.',
  rules: [
    'In production, embed the **official widget** (Trustpilot TrustBox, Google reviews via an approved partner, G2 or Capterra badges). These demos are layout studies, **never ship a replica**.',
    'Show **platform logo + platform stars + score + "1,932 reviews"** and a link **"Read all reviews on Trustpilot"** to the public profile.',
    'Size: **64–96 px** tall on desktop, **48–56 px** on one line on mobile. A 24 px footer badge does not count.',
    'Place it **under the hero CTA** and repeat it **next to the price / cart**.',
    'Use the platform\'s own trust word and colours as they provide them ("Excellent", Trustpilot green via `--trustpilot`).',
    'Load the widget script **after the LCP** (lazy or on idle) and reserve its height to avoid layout shift.',
    'Rotating excerpts: 2–3 at most, pausable, no autoplay under `prefers-reduced-motion`.'
  ],
  mistakes: [
    'A tiny badge in the footer that nobody sees.',
    'A widget that loads 400 KB of JS and delays the first render.',
    'A hand-drawn copy of a platform widget with a score that does not match the public profile.',
    'No link to the platform, so the score cannot be checked.'
  ],
  dp: 'A fake replica of a platform widget, or a score that does not match the live public profile, is a misleading trust claim and fake social proof (study DP-014, DP-015). It also breaches the platforms\' brand terms. Fake or misleading reviews are banned under the EU UCPD (Omnibus Directive), the UK DMCC Act and the FTC rule on fake reviews.',
  principles: [
    { id: 'SP-062', name: 'Third-party aggregate ratings (Trustpilot, Google, widgets)', grade: 'C', note: 'Embed the official widget with average, count and link to the public page; near the hero CTA and in checkout.' },
    { id: 'AU-014', name: 'Verifiability and third parties', grade: 'C', note: 'Stanford: even if people do not follow the link, it shows confidence.' },
    { id: 'SP-059', name: 'Authenticity against fake proof', grade: 'B', note: 'Embedded platforms beat in-house testimonials; ~16% of Yelp restaurant reviews are filtered as suspicious.' },
    { id: 'SP-046', name: 'Stars and rating near CTA, title and ads', grade: 'C' },
    { id: 'AU-004', name: 'Awards and certifications', grade: 'B', note: 'The basis for G2/Capterra "Leader" badges on B2B pages.' }
  ],
  evidence: 'Express Watches (VWO): a larger Trustpilot widget instead of the small badge on all PDPs, **+58.29%** purchases at **99%** significance over 2 months. Google Ads Help: seller ratings on text ads add about **+2% CTR**. Baymard: DTC shoppers are "extremely sceptical" of on-site reviews and "almost always" look for external ones.',
  designRules: ['SP-006', 'SP-001'],
  sources: [
    { label: 'VWO, Express Watches case study', url: 'https://wingify.com/success-stories/express-watches/' },
    { label: 'Baymard, User reviews on DTC sites', url: 'https://baymard.com/research-articles/user-reviews-dtc' },
    { label: 'NN/g, Trustworthiness in Web Design', url: 'https://www.nngroup.com/articles/trustworthy-design/' }
  ],
  checklist: [
    '**Official platform widget, not a replica: logo, platform stars, score, count, link to the public profile.**',
    'Visible under the hero CTA and next to price or cart, 64–96 px desktop, 48–56 px mobile.',
    'Script loaded after the LCP with reserved height.'
  ],
  variants: [
    {
      id: 'third-party-widget-micro',
      name: 'Micro TrustBox under the CTA',
      note: 'The one-line Trustpilot "micro" format: trust word, platform stars, count, logo. Sits 12–16 px under the hero button. Use the official TrustBox in production.',
      tags: ['DTC', 'hero', 'Trustpilot'],
      html: `
<div class="tp1">
  <a class="cl-btn tp1-btn" href="#">Start my 30-night trial {{icon:arrow-right:regular}}</a>
  <a class="tp1-w" href="#trustpilot" aria-label="Excellent, rated 4.7 out of 5 from 2,019 reviews on Trustpilot">
    <strong>Excellent</strong>
    <span class="tp1-st" aria-hidden="true"><i></i><i></i><i></i><i></i><i style="--f:70%"></i></span>
    <span class="tp1-n"><strong>2,019</strong> reviews on</span>
    <span class="tp1-logo" aria-hidden="true">{{icon:star:fill}}Trustpilot</span>
  </a>
</div>`,
      css: `
.tp1{display:inline-flex;flex-direction:column;align-items:flex-start;gap:14px}
.tp1-w{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px 10px;min-height:44px;color:var(--ink);text-decoration:none;font-size:14px}
.tp1-w:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.tp1-st{display:inline-flex;gap:2px}
.tp1-st i{--f:100%;display:block;width:20px;height:20px;background:linear-gradient(90deg,var(--trustpilot) var(--f),var(--star-off) 0);clip-path:polygon(50% 8%,61% 38%,93% 38%,67% 57%,77% 89%,50% 70%,23% 89%,33% 57%,7% 38%,39% 38%)}
.tp1-n{color:var(--ink-2)}
.tp1-n strong{color:var(--ink);font-weight:600}
.tp1-logo{display:inline-flex;align-items:center;gap:3px;font-weight:700;letter-spacing:-.01em}
.tp1-logo .cl-icon{color:var(--trustpilot);font-size:15px}`
    },
    {
      id: 'third-party-widget-big-badge',
      name: 'Big score badge (Express Watches pattern)',
      note: 'The widget that beat the small badge by 58.29%: platform logo, large platform stars, score, count and a link, beside the price on every PDP.',
      tags: ['e-commerce', 'PDP', 'Trustpilot'],
      html: `
<aside class="tp2 cl-spot" aria-label="Trustpilot rating">
  <p class="tp2-logo">{{icon:star:fill}}Trustpilot</p>
  <div class="tp2-st" role="img" aria-label="4.8 out of 5"><i></i><i></i><i></i><i></i><i style="--f:80%"></i></div>
  <p class="tp2-s"><strong>TrustScore 4.8</strong> · <span class="cl-tnum">1,932</span> reviews</p>
  <a href="#trustpilot" class="tp2-a">Read all reviews on Trustpilot {{icon:arrow-up-right:regular}}</a>
</aside>`,
      css: `
.tp2{display:grid;justify-items:start;gap:8px;max-width:340px;padding:18px 20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);box-shadow:var(--shadow-1)}
.tp2 p{margin:0}
.tp2-logo{display:flex;align-items:center;gap:4px;font:700 20px/1 var(--font-text);letter-spacing:-.02em}
.tp2-logo .cl-icon{color:var(--trustpilot);font-size:20px}
.tp2-st{display:flex;gap:3px}
.tp2-st i{--f:100%;display:grid;width:36px;height:36px;background:linear-gradient(90deg,var(--trustpilot) var(--f),var(--star-off) 0)}
.tp2-st i::after{content:"";margin:6px;background:#fff;clip-path:polygon(50% 4%,62% 37%,97% 37%,69% 58%,79% 92%,50% 72%,21% 92%,31% 58%,3% 37%,38% 37%)}
.tp2-s{font-size:14px;color:var(--ink-2)}
.tp2-s strong{color:var(--ink)}
.tp2-a{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--ink);font-size:14px;font-weight:600;text-underline-offset:3px}
.tp2-a .cl-icon{font-size:15px;color:inherit}
.tp2-a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'third-party-widget-excellent-line',
      name: '"Excellent" line in a header bar',
      note: 'The thin top-of-page strip many UK retailers run: trust word, stars, score and count on a band above the nav. Mobile collapses to one line.',
      tags: ['e-commerce', 'header', 'bar'],
      bleed: true,
      html: `
<div class="tp3">
  <a href="#trustpilot" class="tp3-a">
    <span class="tp3-w">Our customers say <strong>Excellent</strong></span>
    <span class="tp3-st" role="img" aria-label="4.6 out of 5"><i></i><i></i><i></i><i></i><i style="--f:60%"></i></span>
    <span class="tp3-s">4.6 out of 5 based on <strong class="cl-tnum">8,410</strong> reviews</span>
    <span class="tp3-l" aria-hidden="true">{{icon:star:fill}}Trustpilot</span>
  </a>
</div>`,
      css: `
.tp3{background:var(--surface-2);border-bottom:1px solid var(--line);color:var(--ink);font-size:13px}
.tp3-a{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 12px;min-height:44px;padding:6px 16px;color:inherit;text-decoration:none}
.tp3-a:focus-visible{outline:2px solid var(--accent);outline-offset:-3px}
.tp3-st{display:inline-flex;gap:2px}
.tp3-st i{--f:100%;width:16px;height:16px;background:linear-gradient(90deg,var(--trustpilot) var(--f),var(--star-off) 0)}
.tp3-s{color:var(--ink-2)}
.tp3-s strong{color:var(--ink)}
.tp3-l{display:inline-flex;align-items:center;gap:2px;font-weight:700}
.tp3-l .cl-icon{color:var(--trustpilot);font-size:13px}
@media (max-width:560px){.tp3-w,.tp3-s{display:none}.tp3-a::after{content:"4.6 · 8,410 reviews";color:var(--ink-2)}}`
    },
    {
      id: 'third-party-widget-slider',
      name: 'Review slider with platform score',
      note: 'Score block on the left, 3 platform review excerpts on the right with prev/next and a pause. No autoplay under reduced motion.',
      tags: ['DTC', 'section', 'Trustpilot'],
      html: `
<section class="tp4 cl-spot" aria-label="Trustpilot reviews">
  <div class="tp4-score">
    <p class="tp4-w">Excellent</p>
    <div class="tp4-st" role="img" aria-label="4.7 out of 5"><i></i><i></i><i></i><i></i><i style="--f:70%"></i></div>
    <p class="tp4-n">Based on <a href="#trustpilot"><strong>3,204 reviews</strong></a></p>
    <p class="tp4-l">{{icon:star:fill}}Trustpilot</p>
  </div>
  <div class="tp4-rail">
    <ul class="tp4-track" aria-live="polite">
      <li><div class="tp4-st tp4-sm" role="img" aria-label="5 out of 5"><i></i><i></i><i></i><i></i><i></i></div><p class="tp4-t">Arrived next day, fits perfectly</p><p class="tp4-b">Ordered the 42 mm strap at 9 pm, it was here by lunch. Swapped in under a minute.</p><p class="tp4-m">James K. · 2 days ago</p></li>
      <li><div class="tp4-st tp4-sm" role="img" aria-label="4 out of 5"><i></i><i></i><i></i><i></i><i style="--f:0%"></i></div><p class="tp4-t">Good service after a mix-up</p><p class="tp4-b">Wrong colour sent, they emailed a returns label within an hour and sent the right one.</p><p class="tp4-m">Nadia F. · 5 days ago</p></li>
      <li><div class="tp4-st tp4-sm" role="img" aria-label="5 out of 5"><i></i><i></i><i></i><i></i><i></i></div><p class="tp4-t">Third order, still impressed</p><p class="tp4-b">Packaging is tidy, the leather smells right and the price beat the high street by £40.</p><p class="tp4-m">Oliver B. · 1 week ago</p></li>
    </ul>
    <div class="tp4-ctl"><button type="button" class="tp4-prev" aria-label="Previous review">{{icon:caret-left:regular}}</button><button type="button" class="tp4-next" aria-label="Next review">{{icon:caret-right:regular}}</button></div>
  </div>
</section>`,
      css: `
.tp4{display:grid;grid-template-columns:200px 1fr;gap:24px;max-width:900px;padding:20px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink)}
.tp4 p{margin:0}
.tp4-score{display:grid;justify-items:center;align-content:center;gap:8px;text-align:center}
.tp4-w{font:var(--display-weight) 26px/1 var(--font-display);letter-spacing:var(--display-tracking)}
.tp4-st{display:flex;gap:2px}
.tp4-st i{--f:100%;width:28px;height:28px;background:linear-gradient(90deg,var(--trustpilot) var(--f),var(--star-off) 0)}
.tp4-sm i{width:16px;height:16px}
.tp4-n{font-size:13px;color:var(--ink-2)}
.tp4-n a{color:var(--ink);text-underline-offset:3px}
.tp4-l{display:flex;align-items:center;gap:3px;font-weight:700}
.tp4-l .cl-icon{color:var(--trustpilot);font-size:15px}
.tp4-rail{position:relative;overflow:hidden}
.tp4-track{display:flex;gap:16px;list-style:none;margin:0;padding:0;transition:transform .5s var(--ease-out)}
.tp4-track li{flex:0 0 calc(50% - 8px);display:grid;gap:6px;align-content:start;padding-right:8px;border-right:1px solid var(--line)}
.tp4-t{font-weight:700;font-size:15px}
.tp4-b{font-size:14px;line-height:1.5;color:var(--ink-2)}
.tp4-m{font-size:12px;color:var(--ink-3)}
.tp4-ctl{display:flex;gap:8px;margin-top:12px}
.tp4-ctl button{display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);color:var(--ink);cursor:pointer}
.tp4-ctl button:hover{border-color:var(--hairline)}
.tp4-ctl .cl-icon{font-size:16px;color:inherit}
.tp4 button:focus-visible,.tp4 a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:620px){.tp4{grid-template-columns:1fr}.tp4-track li{flex-basis:100%;border:0}}`,
      js: `
const r=document.querySelector('.tp4');const tr=r.querySelector('.tp4-track');const n=tr.children.length;let i=0;
function go(k){const per=matchMedia('(max-width:620px)').matches?1:2;const max=n-per;i=Math.max(0,Math.min(max,k));const w=tr.children[0].getBoundingClientRect().width+16;tr.style.transform='translateX('+(-i*w)+'px)';}
r.querySelector('.tp4-prev').addEventListener('click',()=>go(i-1));r.querySelector('.tp4-next').addEventListener('click',()=>go(i+1));
addEventListener('resize',()=>go(i));`
    },
    {
      id: 'third-party-widget-google',
      name: 'Google rating card for local services',
      note: '"4.9 on Google (212)" with the G mark, last-review recency and a link to the Maps profile. For dentists, physios, trades. Use an approved Google reviews embed in production.',
      tags: ['local services', 'Google'],
      html: `
<a class="tp5 cl-spot" href="#google-profile">
  <span class="tp5-g" aria-hidden="true">{{icon:google-logo:bold}}</span>
  <span class="tp5-b">
    <span class="tp5-t">Google Reviews</span>
    <span class="tp5-r"><strong class="cl-tnum">4.9</strong><span class="cl-stars" style="--rating:4.9" role="img" aria-label="4.9 out of 5"></span><span>(212)</span></span>
    <span class="tp5-m">{{icon:clock}}Latest review 2 days ago · Read on Google Maps</span>
  </span>
</a>`,
      css: `
.tp5{display:inline-flex;align-items:center;gap:14px;min-height:72px;padding:12px 20px 12px 14px;border:1px solid var(--line);border-radius:var(--radius-m);background:var(--surface);color:var(--ink);text-decoration:none;box-shadow:var(--shadow-1)}
.tp5:hover{border-color:var(--hairline)}
.tp5:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.tp5-g{display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:50%;background:var(--surface-2);border:1px solid var(--line)}
.tp5-g .cl-icon{font-size:19px;color:var(--ink)}
.tp5-b{display:grid;gap:2px}
.tp5-t{font-weight:700;font-size:15px}
.tp5-r{display:flex;align-items:center;gap:6px;font-size:14px;color:var(--ink-2)}
.tp5-r strong{color:var(--ink);font-size:16px}
.tp5 .cl-stars{--star-size:16px}
.tp5-m{display:flex;align-items:center;gap:5px;font-size:12px;color:var(--ink-2)}
.tp5-m .cl-icon{font-size:13px}`
    },
    {
      id: 'third-party-widget-g2-badges',
      name: 'G2 / Capterra badge row',
      note: 'For B2B SaaS pricing and demo pages: seasonal award badges plus the platform scores with counts. Use the official badge files from G2 and Capterra.',
      tags: ['SaaS', 'B2B', 'G2'],
      html: `
<div class="tp6">
  <ul class="tp6-b" aria-label="Awards">
    <li class="tp6-shield tp6-lead"><span class="tp6-p">G2</span>{{icon:trophy}}<strong>Leader</strong><span>Fall 2026</span><span class="tp6-c">Mid-Market</span></li>
    <li class="tp6-shield"><span class="tp6-p">G2</span><strong>Easiest Setup</strong><span>Fall 2026</span><span class="tp6-c">Small Business</span></li>
    <li class="tp6-shield"><span class="tp6-p">G2</span><strong>Best Support</strong><span>Fall 2026</span><span class="tp6-c">Mid-Market</span></li>
  </ul>
  <ul class="tp6-s" aria-label="Platform ratings">
    <li><a href="#g2"><span class="tp6-src">{{icon:seal-check}}G2</span><span class="cl-stars" style="--rating:4.6" role="img" aria-label="4.6 out of 5"></span><strong>4.6</strong><span>612 reviews</span></a></li>
    <li><a href="#capterra"><span class="tp6-src">{{icon:seal-check}}Capterra</span><span class="cl-stars" style="--rating:4.7" role="img" aria-label="4.7 out of 5"></span><strong>4.7</strong><span>1,048 reviews</span></a></li>
  </ul>
</div>`,
      css: `
.tp6{display:flex;flex-wrap:wrap;align-items:center;gap:20px 32px;max-width:900px;color:var(--ink)}
.tp6-b{display:flex;flex-wrap:wrap;gap:10px;list-style:none;margin:0;padding:0}
.tp6-shield{display:grid;justify-items:center;gap:1px;width:92px;padding:10px 6px 18px;background:var(--surface);border:1px solid var(--line);clip-path:polygon(0 0,100% 0,100% 82%,50% 100%,0 82%);text-align:center;font-size:11px;line-height:1.25;color:var(--ink-2)}
.tp6-p{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:oklch(54% 0.2 30);color:#fff;font:700 11px/1 var(--font-text);margin-bottom:4px}
.tp6-shield strong{color:var(--ink);font-size:12px}
.tp6-shield .cl-icon{font-size:14px;color:var(--em)}
.tp6-lead{border-color:var(--hairline);background:var(--raise)}
.tp6-c{margin-top:3px;padding:1px 4px;background:var(--surface-2);font-weight:600}
.tp6-s{display:grid;gap:4px;list-style:none;margin:0;padding:0}
.tp6-s a{display:grid;grid-template-columns:96px auto auto 1fr;align-items:center;gap:8px;min-height:44px;color:var(--ink-2);text-decoration:none;font-size:13px}
.tp6-s a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.tp6-s a:hover span:last-child{text-decoration:underline}
.tp6-src{display:flex;align-items:center;gap:5px;font-weight:700;color:var(--ink)}
.tp6-src .cl-icon{font-size:15px}
.tp6-s strong{color:var(--ink);font-size:15px}
.tp6 .cl-stars{--star-size:15px}`
    },
    {
      id: 'third-party-widget-multi-strip',
      name: 'Multi-platform carousel strip',
      note: 'A bleed strip with the score on each platform the brand is listed on, each linking out. For brands with presence on 3–4 platforms. Scroll on mobile.',
      tags: ['DTC', 'band', 'multi-platform'],
      bleed: true,
      html: `
<section class="tp7 cl-glow" aria-label="Ratings on review platforms">
  <ul class="tp7-row">
    <li><a href="#tp"><span class="tp7-l"><span class="tp7-tp" aria-hidden="true">{{icon:star:fill}}</span>Trustpilot</span><span class="tp7-v"><strong>4.7</strong> · 3,204 reviews</span></a></li>
    <li><a href="#google"><span class="tp7-l"><span class="tp7-gg" aria-hidden="true">{{icon:google-logo:bold}}</span>Google</span><span class="tp7-v"><strong>4.8</strong> · 618 reviews</span></a></li>
    <li><a href="#feefo"><span class="tp7-l"><span class="tp7-ff" aria-hidden="true">f</span>Feefo</span><span class="tp7-v"><strong>4.6</strong> · 1,120 reviews</span></a></li>
    <li><a href="#reviewsio"><span class="tp7-l"><span class="tp7-rv" aria-hidden="true">R</span>Reviews.io</span><span class="tp7-v"><strong>4.7</strong> · 902 reviews</span></a></li>
  </ul>
</section>`,
      css: `
.tp7{background:var(--surface);border-top:1px solid var(--line);border-bottom:1px solid var(--line);color:var(--ink)}
.tp7-row{display:grid;grid-template-columns:repeat(4,1fr);list-style:none;margin:0 auto;padding:0;max-width:1100px}
.tp7-row li+li{border-left:1px solid var(--line)}
.tp7-row a{display:grid;justify-items:center;gap:4px;min-height:84px;padding:16px 12px;color:inherit;text-decoration:none;text-align:center}
.tp7-row a:hover{background:var(--surface-2)}
.tp7-row a:focus-visible{outline:2px solid var(--accent);outline-offset:-3px}
.tp7-l{display:flex;align-items:center;gap:6px;font-weight:700;font-size:15px}
.tp7-l>span{display:grid;place-items:center;width:22px;height:22px;border-radius:4px;color:#fff;font:700 13px/1 var(--font-text)}
.tp7-l .cl-icon{font-size:13px;color:inherit}
.tp7-tp{background:var(--trustpilot)}
.tp7-gg{background:var(--surface-2);color:var(--ink)!important;border:1px solid var(--line);border-radius:50%!important}
.tp7-ff{background:oklch(70% 0.16 85)}
.tp7-rv{background:oklch(32% 0.03 260)}
.tp7-v{font-size:13px;color:var(--ink-2)}
.tp7-v strong{color:var(--ink);font-size:16px}
@media (max-width:640px){.tp7-row{display:flex;overflow-x:auto;scroll-snap-type:x mandatory}.tp7-row li{flex:0 0 46%;scroll-snap-align:start}}`
    },
    {
      id: 'third-party-widget-cart',
      name: 'Beside the cart total',
      note: 'The repeat placement SP-006 asks for: a compact 48–56 px platform line in the order summary, above the checkout button.',
      tags: ['checkout', 'e-commerce'],
      html: `
<aside class="tp8" aria-label="Order summary">
  <dl class="tp8-dl">
    <div><dt>Subtotal</dt><dd>£148.00</dd></div>
    <div><dt>Delivery</dt><dd>Free</dd></div>
    <div class="tp8-tot"><dt>Total</dt><dd>£148.00</dd></div>
  </dl>
  <a href="#trustpilot" class="tp8-w" aria-label="Rated 4.8 out of 5 on Trustpilot from 12,450 reviews">
    <span class="tp8-st" aria-hidden="true"><i></i><i></i><i></i><i></i><i style="--f:80%"></i></span>
    <span><strong>4.8</strong> · 12,450 reviews on <strong class="tp8-tp">{{icon:star:fill}}Trustpilot</strong></span>
  </a>
  <button type="button" class="cl-btn tp8-btn">{{icon:lock-simple:regular}}Checkout securely</button>
</aside>`,
      css: `
.tp8{max-width:360px;padding:20px;border-radius:var(--radius-m);background:var(--surface-2);color:var(--ink)}
.tp8-dl{margin:0;display:grid;gap:8px;font-size:14px}
.tp8-dl div{display:flex;justify-content:space-between}
.tp8-dl dt{color:var(--ink-2)}
.tp8-dl dd{margin:0}
.tp8-tot{padding-top:10px;border-top:1px solid var(--hairline);font-weight:700;font-size:16px}
.tp8-tot dd{font:var(--display-weight) 20px/1 var(--font-display);font-variant-numeric:tabular-nums}
.tp8-tot dt{color:var(--ink)!important}
.tp8-w{display:flex;align-items:center;gap:10px;min-height:52px;margin:16px 0 12px;padding:0 12px;border:1px solid var(--line);border-radius:var(--radius-s);background:var(--surface);color:var(--ink-2);font-size:13px;text-decoration:none}
.tp8-w strong{color:var(--ink)}
.tp8-st{display:inline-flex;gap:2px;flex:none}
.tp8-st i{--f:100%;width:16px;height:16px;background:linear-gradient(90deg,var(--trustpilot) var(--f),var(--star-off) 0)}
.tp8-btn{width:100%;font-size:16px}
.tp8-tp{white-space:nowrap}
.tp8-tp .cl-icon{margin-right:2px;color:var(--trustpilot);font-size:12px}
.tp8 a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'third-party-widget-footer',
      name: 'Footer badge, sized to be seen',
      note: 'The footer repeat, done right: a 64 px platform tile with score and count next to payment and contact info, not a 24 px icon. It never replaces the one under the CTA.',
      tags: ['footer', 'site-wide'],
      bleed: true,
      html: `
<footer class="tp9 cl-glow">
  <div class="tp9-in">
    <div class="tp9-c"><p class="tp9-k">{{icon:headset}}Help</p><p>Mon–Fri 8:00–18:00<br>0161 555 0142</p></div>
    <div class="tp9-c"><p class="tp9-k">{{icon:truck}}Delivery</p><p>Free UK delivery over £50<br>Returns within 60 days</p></div>
    <a href="#trustpilot" class="tp9-w">
      <span class="tp9-l">{{icon:star:fill}}Trustpilot</span>
      <span class="tp9-st" role="img" aria-label="4.5 out of 5"><i></i><i></i><i></i><i></i><i style="--f:50%"></i></span>
      <span class="tp9-s">TrustScore <strong>4.5</strong> | <strong class="cl-tnum">5,876</strong> reviews</span>
    </a>
  </div>
</footer>`,
      css: `
.tp9{background:var(--ink);color:var(--paper);padding:32px clamp(20px,5vw,56px)}
.tp9-in{display:flex;flex-wrap:wrap;gap:24px 48px;align-items:center;max-width:1100px;margin:0 auto}
.tp9-c p{margin:0;font-size:14px;line-height:1.55;opacity:.8}
.tp9-c .tp9-k{display:flex;align-items:center;gap:6px;font:600 11px/1 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;opacity:.7;margin-bottom:8px}
.tp9-k .cl-icon{font-size:15px;color:inherit}
.tp9-w{display:grid;gap:4px;margin-left:auto;padding:12px 16px;border-radius:var(--radius-s);background:#fff;color:oklch(20% 0.02 260);text-decoration:none;min-height:64px}
.tp9-w:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.tp9-l{display:flex;align-items:center;gap:3px;font-weight:700;font-size:15px}
.tp9-l .cl-icon{color:var(--trustpilot);font-size:14px}
.tp9-st{display:flex;gap:2px}
.tp9-st i{--f:100%;width:20px;height:20px;background:linear-gradient(90deg,var(--trustpilot) var(--f),var(--star-off) 0)}
.tp9-s{font-size:12px;color:oklch(40% 0.02 260)}
.tp9-s strong{color:oklch(20% 0.02 260)}
@media (max-width:640px){.tp9-w{margin-left:0}}`
    },
    {
      id: 'third-party-widget-replica',
      name: 'Hand-drawn replica with an unmatched score',
      note: 'The anti-pattern: a lookalike platform badge with a rounded-up score and no link to the public profile. Shown so it can be recognised.',
      tags: ['anti-pattern'],
      dp: 'Do not ship this. A home-made copy of a review platform badge that shows "5.0 Excellent" with no count and no link cannot be verified and usually does not match the live profile. It is a misleading trust claim (fake social proof, study DP-014/DP-015), breaches the platform\'s brand terms and is banned as fake or misleading reviews under the EU UCPD (Omnibus), the UK DMCC Act and the FTC rule.',
      html: `
<div class="tp10">
  <span class="tp10-l">{{icon:star:fill}}Rated Excellent</span>
  <span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span>
  <strong>5.0</strong>
  <span class="tp10-x">{{icon:warning}}no count · no link · no platform profile</span>
</div>`,
      css: `
.tp10{display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:12px 16px;border:2px dashed var(--danger);border-radius:var(--radius-m);background:var(--danger-soft);color:var(--ink);font-size:14px}
.tp10-l{display:inline-flex;align-items:center;gap:4px;font-weight:700}
.tp10-l .cl-icon{color:var(--trustpilot);font-size:15px}
.tp10 .cl-stars{--star-size:18px}
.tp10-x{display:flex;align-items:center;gap:6px;flex-basis:100%;font:600 11px/1.3 var(--font-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--danger-ink)}
.tp10-x .cl-icon{font-size:15px;color:inherit}`
    }
  ]
});
