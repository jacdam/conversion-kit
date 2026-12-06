CL.element({
  id: 'video-testimonial',
  family: 'people-proof',
  name: 'Video testimonial',
  summary: 'A poster with the customer\'s face, a play button, the duration and a written excerpt with name and result, so the proof works even if nobody presses play.',
  what: 'A 30–90 second clip of a customer telling the problem, the choice and the result, always paired with a written quote. The card has to sell without the click: a face in the poster, the bold excerpt, name and role, the duration. Only the poster loads with the page; the player arrives on demand.',
  use: [
    'You have real customers willing to be filmed, and a story that gains from voice and face (coaching, health services, B2B with a champion).',
    'Mid-page, near the form or the main CTA, as a complement to written testimonials.',
    'Vertical clips for mobile-heavy traffic from social ads.'
  ],
  avoid: [
    'As the only proof: without the written excerpt most visitors never see the content.',
    'A heavy YouTube embed above the fold that slows the LCP.',
    'Poorly lit, unscripted clips with no result: a weak video does more harm than none.'
  ],
  placement: 'Mid-page or next to the form/CTA. For a sales video use the first viewport, **401–600 px** wide in a column (Wistia play-rate sweet spot). Poster in **16:9 or 4:5**, the face in the upper third; the written excerpt directly under the poster.',
  rules: [
    'Poster with the **face in the upper third**, in **16:9 or 4:5** (9:16 for vertical); play button **56–72 px** centred (≥ 64 px on a sales video), with an accessible label naming the person.',
    'Show the **duration badge** ("0:48"); aim for **30–90 s**.',
    'Put the **bold written excerpt + name + role** under the poster, so the card works without play.',
    '**Captions on by default** (many watch muted) and an expandable transcript.',
    '**Lazy-load** the player: only the poster enters the first render; load the iframe on click.',
    'No autoplay with sound. Muted autoplay only with a visible pause control **≥ 44 px**, and a static poster under `prefers-reduced-motion`.',
    'Put the name and role on the video itself as a lower third too.'
  ],
  mistakes: [
    'Heavy embed above the fold, blocking LCP.',
    'Video with no name and role on screen or under it.',
    'No written excerpt: proof hidden behind a click.',
    'Quoting "video increases conversion by 80%": it is a vendor best case, not a typical result.'
  ],
  principles: [
    { id: 'SP-026', name: 'Video testimonials', grade: 'C', note: '30–90 s clips; captions and a written quote next to it; lazy-load.' },
    { id: 'SP-025', name: 'Customer photos and videos (visual UGC)', grade: 'C', note: 'PowerReviews 2023: 73% consider customer photos and videos.' },
    { id: 'SP-055', name: 'Testimonial with name, photo and role', grade: 'C' },
    { id: 'EM-001', name: 'Narrative transportation', grade: 'A', note: 'A told story lowers counter-arguing; the clip should follow problem → choice → result.' },
    { id: 'SP-043', name: 'Face and perceived trustworthiness (Airbnb host photos)', grade: 'B' }
  ],
  evidence: 'No controlled test verified on video testimonials (SP-010: convention). Indirect: photos make testimonials memorable (CXL, **p = 0.0035**); **73%** of shoppers consider customer photos and videos (PowerReviews 2023). Wistia (95,000 pages): play rate drops sharply below the fold, best at **401–600 px** wide.',
  designRules: ['SP-010', 'IC-007', 'IC-008'],
  sources: [
    { label: 'CXL Institute, Social proof (eye-tracking study)', url: 'https://cxl.com/research-study/social-proof/' },
    { label: 'Wyzowl, Video marketing statistics (not testimonial-specific)', url: 'https://www.wyzowl.com/video-marketing-statistics/' }
  ],
  checklist: [
    '**Every video card has a face poster, duration, and a written excerpt with name and role under it.**',
    'Captions on by default; player lazy-loaded on click.',
    'No sound autoplay; muted autoplay has a pause button and respects reduced motion.'
  ],
  variants: [
    {
      id: 'video-testimonial-card',
      name: 'Poster + excerpt card',
      note: 'The SP-010 anatomy: 16:9 face poster, 64 px play, duration, captions badge, bold excerpt and name below.',
      tags: ['services', 'coaching', 'card'],
      html: `
<figure class="vt1">
  <button type="button" class="vt1-poster" aria-label="Play 0:48 video: Daniel Okafor on paying off £14,000 of debt">
    <span class="cl-photo vt1-ph" aria-hidden="true">{{photo:f-man-3}}</span>
    <span class="vt1-play" aria-hidden="true">{{icon:play:fill}}</span>
    <span class="vt1-dur">0:48</span>
    <span class="vt1-cc">{{icon:closed-captioning:regular}}CC</span>
  </button>
  <figcaption class="vt1-cap">
    <strong>"Debt-free in 22 months, without giving up the gym or the kids' football."</strong>
    <span>Daniel Okafor · Bus driver, Birmingham · money coaching client</span>
  </figcaption>
</figure>`,
      css: `
.vt1{margin:0;max-width:520px;display:grid;gap:var(--space-3)}
.vt1-poster{position:relative;display:block;width:100%;padding:0;border:0;border-radius:var(--radius-m);overflow:hidden;cursor:pointer;background:none}
.vt1-ph{display:block;aspect-ratio:16/9;border-radius:0}
.vt1-ph > img{object-position:50% 22%}
.vt1-poster::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,oklch(15% 0.02 258 / .55),transparent 45%);pointer-events:none}
.vt1-play{position:absolute;left:50%;top:50%;z-index:1;display:grid;place-items:center;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:var(--surface);box-shadow:var(--shadow-2);transition:transform .2s var(--ease-out)}
.vt1-play .cl-icon{font-size:22px;margin-left:3px;color:var(--ink)}
.vt1-poster:hover .vt1-play{transform:scale(1.06)}
.vt1-poster:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.vt1-dur,.vt1-cc{position:absolute;bottom:10px;z-index:1;display:inline-flex;align-items:center;gap:4px;padding:3px 7px;border-radius:4px;background:oklch(0% 0 0 / .72);color:#fff;font:600 12px/1 var(--font-mono)}
.vt1-cc .cl-icon{color:#fff;font-size:14px}
.vt1-dur{right:10px}
.vt1-cc{right:58px}
.vt1-cap{display:grid;gap:4px}
.vt1-cap strong{font:var(--display-weight) 19px/1.3 var(--font-display);color:var(--ink)}
.vt1-cap span{font-size:13px;color:var(--ink-2)}`
    },
    {
      id: 'video-testimonial-grid',
      name: 'Three-up grid',
      note: 'Three clips, three segments, each with its own result line. B2B pages where buyers look for their own role.',
      tags: ['B2B', 'SaaS', 'section'],
      html: `
<section class="vt2" aria-label="Customer videos">
  <figure class="vt2-c cl-spot">
    <button type="button" class="vt2-p" aria-label="Play 1:12 video: Ana Ruiz, operations"><span class="cl-photo" aria-hidden="true">{{photo:f-woman-2}}</span><span class="vt2-play" aria-hidden="true">{{icon:play:fill}}</span><span class="vt2-d">1:12</span></button>
    <figcaption><span class="vt2-r">{{icon:clock}}Operations</span><strong>Rota planning from 6 hours to 40 minutes a week</strong><span>Ana Ruiz · Ops manager, 3 care homes</span></figcaption>
  </figure>
  <figure class="vt2-c cl-spot">
    <button type="button" class="vt2-p" aria-label="Play 0:54 video: Kwame Asante, finance"><span class="cl-photo" aria-hidden="true">{{photo:f-man-4}}</span><span class="vt2-play" aria-hidden="true">{{icon:play:fill}}</span><span class="vt2-d">0:54</span></button>
    <figcaption><span class="vt2-r">{{icon:chart-line-up}}Finance</span><strong>Agency spend down £21k in the first quarter</strong><span>Kwame Asante · Finance director</span></figcaption>
  </figure>
  <figure class="vt2-c cl-spot">
    <button type="button" class="vt2-p" aria-label="Play 0:39 video: Beth Harper, carer"><span class="cl-photo" aria-hidden="true">{{photo:f-woman-6}}</span><span class="vt2-play" aria-hidden="true">{{icon:play:fill}}</span><span class="vt2-d">0:39</span></button>
    <figcaption><span class="vt2-r">{{icon:hand-heart}}Care staff</span><strong>"I swap shifts from my phone on the bus."</strong><span>Beth Harper · Senior carer, night shifts</span></figcaption>
  </figure>
</section>`,
      css: `
.vt2{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:var(--space-5);max-width:1000px}
.vt2-c{margin:0;display:grid;gap:var(--space-3);align-content:start;border-radius:var(--radius-m)}
.vt2-p{position:relative;display:block;padding:0;border:0;background:none;cursor:pointer;border-radius:var(--radius-m);overflow:hidden}
.vt2-p .cl-photo{display:block;aspect-ratio:16/10;border-radius:0}
.vt2-p .cl-photo > img{object-position:50% 22%}
.vt2-play{position:absolute;left:50%;top:50%;display:grid;place-items:center;width:56px;height:56px;transform:translate(-50%,-50%);border-radius:50%;background:var(--accent);box-shadow:var(--shadow-2);transition:background-color .2s,transform .3s var(--ease-out)}
.vt2-play .cl-icon{font-size:20px;margin-left:3px;color:var(--accent-ink)}
.vt2-p:hover .vt2-play{background:var(--accent-hover);transform:translate(-50%,-50%) scale(1.06)}
.vt2-p:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.vt2-d{position:absolute;right:8px;bottom:8px;padding:3px 6px;border-radius:4px;background:oklch(0% 0 0 / .72);color:#fff;font:600 12px/1 var(--font-mono)}
.vt2-c figcaption{display:grid;gap:4px}
.vt2-r{display:inline-flex;align-items:center;gap:6px;font:500 12px/1.2 var(--font-mono);text-transform:uppercase;letter-spacing:.06em}
.vt2-r .cl-icon{font-size:16px}
.vt2-c strong{font:var(--display-weight) 17px/1.3 var(--font-display);color:var(--ink)}
.vt2-c figcaption span{font-size:13px;color:var(--ink-2)}`
    },
    {
      id: 'video-testimonial-lazy-player',
      name: 'Click-to-load player',
      note: 'Only the poster renders; clicking swaps in the player frame (here a mock with captions). The LCP-safe way to embed.',
      tags: ['performance', 'landing', 'interactive'],
      html: `
<figure class="vt3">
  <div class="vt3-frame">
    <button type="button" class="vt3-poster" aria-label="Play 1:05 video with captions: Nadia Rahman on her first marathon">
      <span class="cl-photo vt3-ph" aria-hidden="true">{{photo:f-woman-3}}</span>
      <span class="vt3-play" aria-hidden="true">{{icon:play:fill}}</span>
      <span class="vt3-low"><b>Nadia Rahman</b>{{icon:person-simple-run:regular}} First marathon at 41</span>
      <span class="vt3-d">1:05</span>
    </button>
    <div class="vt3-player" hidden>
      <span class="cl-photo vt3-ph" aria-hidden="true">{{photo:f-woman-3}}</span>
      <p class="vt3-sub" role="status" aria-live="polite">"I couldn't run for a bus in January."</p>
      <div class="vt3-bar"><span class="vt3-prog"></span></div>
    </div>
  </div>
  <figcaption class="vt3-cap"><strong>Couch to 42.2 km in 30 weeks, with the 3-run-a-week plan.</strong> {{icon:closed-captioning}} Captions on by default · <a href="#transcript">Read the transcript</a></figcaption>
</figure>`,
      css: `
.vt3{margin:0;max-width:560px;display:grid;gap:var(--space-3)}
.vt3-frame{position:relative;border-radius:var(--radius-m);overflow:hidden;background:oklch(0% 0 0)}
.vt3-poster{position:relative;display:block;width:100%;padding:0;border:0;background:none;cursor:pointer}
.vt3-poster::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,oklch(15% 0.02 258 / .75),transparent 60%);pointer-events:none}
.vt3-ph{display:block;aspect-ratio:16/9;border-radius:0}
.vt3-ph > img{object-position:50% 25%}
.vt3-play{position:absolute;left:50%;top:42%;z-index:1;display:grid;place-items:center;width:72px;height:72px;transform:translate(-50%,-50%);border-radius:50%;background:oklch(100% 0 0 / .94);box-shadow:var(--shadow-2);transition:transform .3s var(--ease-out)}
.vt3-play .cl-icon{font-size:26px;margin-left:4px;color:oklch(20% 0 0)}
.vt3-poster:hover .vt3-play{transform:translate(-50%,-50%) scale(1.06)}
.vt3-poster:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
.vt3-low{position:absolute;left:14px;bottom:12px;z-index:1;display:grid;justify-items:start;color:#fff;font-size:13px;text-align:left}
.vt3-low b{font:var(--display-weight) 18px/1.2 var(--font-display)}
.vt3-low .cl-icon{color:#fff;font-size:15px}
.vt3-d{position:absolute;right:12px;bottom:12px;z-index:1;padding:3px 7px;border-radius:4px;background:oklch(0% 0 0 / .72);color:#fff;font:600 12px/1 var(--font-mono)}
.vt3-player{position:relative}
.vt3-player[hidden]{display:none}
.vt3-sub{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);margin:0;width:max-content;max-width:90%;padding:4px 10px;background:oklch(0% 0 0 / .8);color:#fff;font-size:15px;text-align:center}
.vt3-bar{position:absolute;left:0;right:0;bottom:0;height:4px;background:oklch(100% 0 0 / .3)}
.vt3-prog{display:block;height:100%;width:8%;background:var(--accent);transition:width .9s linear}
.vt3-cap{font-size:13px;color:var(--ink-2)}
.vt3-cap .cl-icon{font-size:16px}
.vt3-cap strong{display:block;font:var(--display-weight) 18px/1.3 var(--font-display);color:var(--ink);margin-bottom:4px}
.vt3-cap a{color:var(--ink);text-underline-offset:3px}`,
      js: `
// Demo: in production this click injects the real iframe/video (lazy). Here a mock plays captions.
const root = document.querySelector('.vt3');
if (root) {
  const poster = root.querySelector('.vt3-poster');
  const player = root.querySelector('.vt3-player');
  const sub = root.querySelector('.vt3-sub');
  const prog = root.querySelector('.vt3-prog');
  const lines = ["\\"I couldn't run for a bus in January.\\"", '"Three runs a week, never more than 50 minutes."', '"Mile 20 hurt. I finished in 4:51."'];
  poster.addEventListener('click', () => {
    poster.hidden = true; player.hidden = false;
    let i = 0;
    const t = setInterval(() => {
      i++;
      if (i >= lines.length) { clearInterval(t); prog.style.width = '100%'; return; }
      sub.textContent = lines[i]; prog.style.width = (i + 1) * 30 + '%';
    }, 1800);
  });
}`
    },
    {
      id: 'video-testimonial-shorts',
      name: 'Vertical shorts rail',
      note: 'The 9:16 Reels/TikTok format for mobile traffic: snap rail of vertical clips, name and result burned in as a lower third.',
      tags: ['mobile', 'DTC', 'social ads'],
      html: `
<section class="vt4" aria-labelledby="vt4-h">
  <h3 class="vt4-h" id="vt4-h">Real customers, first week with the pan</h3>
  <ul class="vt4-rail" tabindex="0" aria-label="Customer clips, scroll sideways">
    <li><button type="button" class="vt4-c" aria-label="Play 0:31 clip: Chloe, eggs without oil"><span class="cl-photo" aria-hidden="true">{{photo:f-woman-1}}</span><span class="vt4-play" aria-hidden="true">{{icon:play:fill}}</span><span class="vt4-d">0:31</span><span class="vt4-low"><b>Eggs slide off, zero oil</b>Chloe · Leeds</span></button></li>
    <li><button type="button" class="vt4-c" aria-label="Play 0:44 clip: Arjun, steak sear"><span class="cl-photo" aria-hidden="true">{{photo:f-man-8}}</span><span class="vt4-play" aria-hidden="true">{{icon:play:fill}}</span><span class="vt4-d">0:44</span><span class="vt4-low"><b>Restaurant sear on induction</b>Arjun · Slough</span></button></li>
    <li><button type="button" class="vt4-c" aria-label="Play 0:27 clip: Maeve, dishwasher test"><span class="cl-photo" aria-hidden="true">{{photo:f-woman-5}}</span><span class="vt4-play" aria-hidden="true">{{icon:play:fill}}</span><span class="vt4-d">0:27</span><span class="vt4-low"><b>40 dishwasher runs, still non-stick</b>Maeve · Cork</span></button></li>
    <li><button type="button" class="vt4-c" aria-label="Play 0:36 clip: Tom, pancakes"><span class="cl-photo" aria-hidden="true">{{photo:f-man-2}}</span><span class="vt4-play" aria-hidden="true">{{icon:play:fill}}</span><span class="vt4-d">0:36</span><span class="vt4-low"><b>Pancake flip, first attempt</b>Tom · Brighton</span></button></li>
  </ul>
</section>`,
      css: `
.vt4{max-width:720px}
.vt4-h{margin:0 0 var(--space-3);font:var(--display-weight) 20px/1.2 var(--font-display);color:var(--ink)}
.vt4-rail{list-style:none;margin:0;padding:0 0 var(--space-3);display:flex;gap:var(--space-3);overflow-x:auto;scroll-snap-type:x mandatory}
.vt4-rail:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
.vt4-rail li{flex:0 0 clamp(150px,42%,200px);scroll-snap-align:start}
.vt4-c{position:relative;display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;border-radius:var(--radius-m);overflow:hidden;text-align:left}
.vt4-c .cl-photo{display:block;aspect-ratio:9/16;border-radius:0}
.vt4-c:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.vt4-play{position:absolute;left:50%;top:40%;display:grid;place-items:center;width:56px;height:56px;transform:translate(-50%,-50%);border-radius:50%;background:oklch(100% 0 0 / .9);transition:transform .3s var(--ease-out)}
.vt4-play .cl-icon{font-size:20px;margin-left:3px;color:oklch(20% 0 0)}
.vt4-c:hover .vt4-play{transform:translate(-50%,-50%) scale(1.06)}
.vt4-d{position:absolute;top:8px;right:8px;padding:3px 6px;border-radius:4px;background:oklch(0% 0 0 / .72);color:#fff;font:600 12px/1 var(--font-mono)}
.vt4-low{position:absolute;left:0;right:0;bottom:0;display:grid;gap:2px;padding:40px 10px 10px;background:linear-gradient(0deg,oklch(15% 0.02 258 / .85) 40%,transparent);color:#fff;font-size:12px}
.vt4-low b{font-size:14px;line-height:1.25}`
    },
    {
      id: 'video-testimonial-hero-vsl',
      name: 'VSL column above the fold',
      note: 'Sales-video layout per IC-007: player 401–600 px in the first viewport, CTA right beside it, written proof under it.',
      tags: ['direct response', 'VSL', 'above the fold'],
      bleed: true,
      html: `
<section class="vt5 cl-glow">
  <div class="vt5-copy">
    <h2 class="vt5-h">Watch Lucy explain how she filled her yoga studio's <span class="cl-mark">Tuesday classes</span></h2>
    <p class="vt5-sub">From 4 people a class to a 12-person waitlist in one term, using the intro-offer email sequence.</p>
    <a class="cl-btn vt5-btn" href="#">Get the studio playbook, £49 {{icon:arrow-right:regular}}</a>
    <p class="vt5-micro">{{icon:download-simple}}Instant download · {{icon:shield-check}}14-day refund</p>
  </div>
  <figure class="vt5-vid">
    <div class="cl-frame">
      <button type="button" class="vt5-p" aria-label="Play 1:48 video: Lucy Brennan, studio owner">
        <span class="cl-photo" aria-hidden="true">{{photo:s-yoga}}</span>
        <span class="vt5-play" aria-hidden="true">{{icon:play:fill}}</span>
        <span class="vt5-d">1:48 · CC</span>
      </button>
    </div>
    <figcaption><strong>Lucy Brennan</strong>, owner of Still Point Yoga, Dublin</figcaption>
  </figure>
</section>`,
      css: `
.vt5{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:clamp(24px,5vw,56px);align-items:center;padding:clamp(24px,5vw,56px);background-color:var(--surface-2)}
.vt5-copy{display:grid;gap:var(--space-3);justify-items:start}
.vt5-h{margin:0;font:var(--display-weight) clamp(26px,3.4vw,40px)/1.1 var(--font-display);letter-spacing:var(--display-tracking);color:var(--ink)}
.vt5-sub{margin:0;font-size:17px;color:var(--ink-2);max-width:42ch}
.vt5-btn{margin-top:var(--space-2);min-height:56px;font-size:17px}
.vt5-micro{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0;font-size:13px;color:var(--ink-2)}
.vt5-micro .cl-icon{font-size:16px}
.vt5-vid{margin:0;width:100%;max-width:600px;justify-self:center;display:grid;gap:var(--space-2)}
.vt5-p{position:relative;display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;border-radius:var(--radius-m);overflow:hidden;box-shadow:var(--shadow-2)}
.vt5-p .cl-photo{display:block;aspect-ratio:16/9;border-radius:0}
.vt5-p:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.vt5-play{position:absolute;left:50%;top:50%;display:grid;place-items:center;width:76px;height:76px;transform:translate(-50%,-50%);border-radius:50%;background:var(--accent);box-shadow:var(--shadow-accent);transition:transform .3s var(--ease-out)}
.vt5-play .cl-icon{font-size:28px;margin-left:4px;color:var(--accent-ink)}
.vt5-p:hover .vt5-play{transform:translate(-50%,-50%) scale(1.06)}
.vt5-d{position:absolute;right:10px;bottom:10px;padding:3px 7px;border-radius:4px;background:oklch(0% 0 0 / .72);color:#fff;font:600 12px/1 var(--font-mono)}
.vt5-vid figcaption{font-size:14px;color:var(--ink-2)}
.vt5-vid strong{color:var(--ink)}`
    },
    {
      id: 'video-testimonial-transcript',
      name: 'With expandable transcript',
      note: 'Native details/summary transcript under the clip: readable without play, indexable for SEO, accessible for deaf users.',
      tags: ['SEO', 'accessibility', 'health services'],
      html: `
<figure class="vt6">
  <div class="vt6-row">
    <button type="button" class="vt6-p" aria-label="Play 1:20 video: Margaret Doyle on her hearing aids">
      <span class="cl-photo" aria-hidden="true">{{photo:f-woman-7}}</span>
      <span class="vt6-play" aria-hidden="true">{{icon:play:fill}}</span>
      <span class="vt6-d">1:20</span>
    </button>
    <figcaption class="vt6-cap">
      <span class="vt6-qi">{{icon:quotes:fill}}</span>
      <strong>"I hear my granddaughter on the phone again."</strong>
      <span>Margaret Doyle, 74 · fitted at our Harrogate clinic, May 2026</span>
    </figcaption>
  </div>
  <details class="vt6-tr">
    <summary>{{icon:file-text}}Read the full transcript (1 min read){{icon:caret-down}}</summary>
    <p>For two years I nodded along at family dinners. The fitting took an hour, and the audiologist set up a quieter programme for restaurants. The first call with my granddaughter, I didn't have to ask her to repeat anything. I wear them from breakfast to bedtime now.</p>
  </details>
</figure>`,
      css: `
.vt6{margin:0;max-width:640px;padding:var(--space-4);background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-m);display:grid;gap:var(--space-3)}
.vt6-row{display:grid;grid-template-columns:minmax(160px,240px) 1fr;gap:var(--space-4);align-items:center}
.vt6-p{position:relative;display:block;padding:0;border:0;background:none;cursor:pointer;border-radius:var(--radius-s);overflow:hidden}
.vt6-p .cl-photo{display:block;aspect-ratio:4/5;border-radius:0}
.vt6-p:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.vt6-play{position:absolute;left:50%;top:50%;display:grid;place-items:center;width:56px;height:56px;transform:translate(-50%,-50%);border-radius:50%;background:var(--surface);box-shadow:var(--shadow-2);transition:transform .3s var(--ease-out)}
.vt6-play .cl-icon{font-size:20px;margin-left:3px;color:var(--ink)}
.vt6-p:hover .vt6-play{transform:translate(-50%,-50%) scale(1.06)}
.vt6-d{position:absolute;right:6px;bottom:6px;padding:3px 6px;border-radius:4px;background:oklch(0% 0 0 / .72);color:#fff;font:600 12px/1 var(--font-mono)}
.vt6-cap{display:grid;gap:6px;justify-items:start}
.vt6-qi .cl-icon{font-size:28px;color:var(--em)}
.vt6-cap strong{font:var(--display-weight) clamp(19px,2.4vw,24px)/1.25 var(--font-display);color:var(--ink)}
.vt6-cap span{font-size:13px;color:var(--ink-2)}
.vt6-tr{border-top:1px solid var(--line);padding-top:var(--space-2)}
.vt6-tr summary{min-height:44px;display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600;color:var(--ink);font-size:14px;list-style:none}
.vt6-tr summary::-webkit-details-marker{display:none}
.vt6-tr summary .cl-icon{font-size:18px}
.vt6-tr summary .cl-icon:last-child{margin-left:auto;transition:transform .3s var(--ease-out)}
.vt6-tr[open] summary .cl-icon:last-child{transform:rotate(180deg)}
.vt6-tr summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.vt6-tr p{margin:0 0 var(--space-2);font-size:15px;line-height:1.6;color:var(--ink-2)}
@media (max-width:480px){.vt6-row{grid-template-columns:1fr}.vt6-p .cl-photo{aspect-ratio:16/9}.vt6-p .cl-photo > img{object-position:50% 25%}}`
    },
    {
      id: 'video-testimonial-montage',
      name: 'Montage reel + chapters',
      note: 'One 50-second montage of five customers, with chapter chips that name each person and their result.',
      tags: ['course', 'section', 'montage'],
      html: `
<section class="vt7">
  <button type="button" class="vt7-p" aria-label="Play 0:52 montage of five students">
    <span class="cl-photo" aria-hidden="true">{{photo:s-laptop}}</span>
    <span class="vt7-play" aria-hidden="true">{{icon:play:fill}}</span>
    <span class="vt7-d">0:52 · 5 students · CC</span>
  </button>
  <ol class="vt7-ch" aria-label="Chapters">
    <li><span class="vt7-t">0:00</span><span class="cl-avatar" style="--size:32px" aria-hidden="true">{{photo:f-man-7}}</span><span><b>Joe</b> first freelance site, £1,800</span></li>
    <li><span class="vt7-t">0:10</span><span class="cl-avatar" style="--size:32px" aria-hidden="true">{{photo:f-woman-4}}</span><span><b>Inés</b> junior dev job at 38</span></li>
    <li><span class="vt7-t">0:21</span><span class="cl-avatar" style="--size:32px" aria-hidden="true">{{photo:f-man-6}}</span><span><b>Ravi</b> automated his shop's stock sheet</span></li>
    <li><span class="vt7-t">0:31</span><span class="cl-avatar" style="--size:32px" aria-hidden="true">{{photo:f-woman-8}}</span><span><b>Holly</b> promoted to team lead</span></li>
    <li><span class="vt7-t">0:42</span><span class="cl-avatar" style="--size:32px" aria-hidden="true">{{photo:f-man-1}}</span><span><b>Femi</b> shipped his app to 2,000 users</span></li>
  </ol>
</section>`,
      css: `
.vt7{max-width:820px;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:var(--space-5);align-items:center}
.vt7-p{position:relative;display:block;padding:0;border:0;background:none;cursor:pointer;border-radius:var(--radius-m);overflow:hidden}
.vt7-p .cl-photo{display:block;aspect-ratio:16/9;border-radius:0}
.vt7-p:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.vt7-play{position:absolute;left:50%;top:50%;display:grid;place-items:center;width:64px;height:64px;transform:translate(-50%,-50%);border-radius:var(--radius-btn);background:var(--accent);box-shadow:var(--shadow-2);transition:transform .3s var(--ease-out)}
.vt7-play .cl-icon{font-size:24px;margin-left:3px;color:var(--accent-ink)}
.vt7-p:hover .vt7-play{transform:translate(-50%,-50%) scale(1.06)}
.vt7-d{position:absolute;left:10px;bottom:10px;padding:3px 7px;border-radius:4px;background:oklch(0% 0 0 / .72);color:#fff;font:600 12px/1 var(--font-mono)}
.vt7-ch{list-style:none;margin:0;padding:0;display:grid;gap:2px}
.vt7-ch li{display:flex;gap:var(--space-3);align-items:center;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px;color:var(--ink-2)}
.vt7-ch b{color:var(--ink);font-weight:700}
.vt7-t{font:500 12px var(--font-mono);color:var(--ink-2);min-width:34px}`
    },
    {
      id: 'video-testimonial-muted-loop',
      name: 'Muted loop with pause',
      note: 'IC-008 done right: muted autoplay clip with a 44 px pause button bottom-left; static poster under reduced motion.',
      tags: ['hero', 'accessibility', 'local services'],
      html: `
<figure class="vt8">
  <div class="vt8-stage">
    <span class="cl-photo vt8-ph" aria-hidden="true">{{photo:s-garden}}</span>
    <span class="vt8-anim" aria-hidden="true"></span>
    <p class="vt8-sub">"We had a garden we couldn't use. Now we eat out there every night."</p>
    <button type="button" class="vt8-pause" aria-pressed="false" aria-label="Pause video"><span class="vt8-i-pause" aria-hidden="true">{{icon:pause:fill}}</span><span class="vt8-i-play" aria-hidden="true">{{icon:play:fill}}</span></button>
    <a class="vt8-full" href="#">{{icon:speaker-high}}Watch with sound · 0:58</a>
  </div>
  <figcaption class="vt8-cap"><strong>Kate &amp; Imran Shah</strong> · garden redesign, Bristol · built in 4 weeks</figcaption>
</figure>`,
      css: `
.vt8{margin:0;max-width:600px;display:grid;gap:var(--space-2)}
.vt8-stage{position:relative;border-radius:var(--radius-m);overflow:hidden}
.vt8-ph{display:block;aspect-ratio:16/9;border-radius:0}
.vt8-ph > img{animation:vt8-zoom 14s ease-in-out infinite alternate}
.vt8-anim{position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,oklch(100% 0 0 / .18) 50%,transparent 70%);background-size:250% 100%;animation:vt8-pan 6s linear infinite}
.vt8-stage.vt8-paused .vt8-anim,.vt8-stage.vt8-paused .vt8-ph > img{animation-play-state:paused}
@keyframes vt8-pan{from{background-position:120% 0}to{background-position:-120% 0}}
@keyframes vt8-zoom{from{transform:scale(1)}to{transform:scale(1.08)}}
.vt8-sub{position:absolute;left:50%;bottom:64px;transform:translateX(-50%);margin:0;width:max-content;max-width:88%;padding:4px 10px;background:oklch(0% 0 0 / .8);color:#fff;font-size:14px;text-align:center}
.vt8-pause{position:absolute;left:10px;bottom:10px;width:44px;height:44px;border:0;border-radius:50%;background:oklch(0% 0 0 / .7);cursor:pointer;display:grid;place-items:center}
.vt8-pause .cl-icon{color:#fff;font-size:18px}
.vt8-i-play{display:none}
.vt8-i-play .cl-icon{margin-left:2px}
.vt8-pause[aria-pressed="true"] .vt8-i-pause{display:none}
.vt8-pause[aria-pressed="true"] .vt8-i-play{display:block}
.vt8-pause:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.vt8-full{position:absolute;right:10px;bottom:10px;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border-radius:var(--radius-btn);background:var(--surface);color:var(--ink);font-weight:600;font-size:14px;text-decoration:none}
.vt8-full .cl-icon{font-size:18px}
.vt8-full:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.vt8-cap{font-size:14px;color:var(--ink-2)}
.vt8-cap strong{color:var(--ink)}
@media (prefers-reduced-motion:reduce){.vt8-anim{display:none}.vt8-ph > img{animation:none}}`,
      js: `
const root = document.querySelector('.vt8');
if (root) {
  const stage = root.querySelector('.vt8-stage');
  const btn = root.querySelector('.vt8-pause');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const set = (paused) => {
    stage.classList.toggle('vt8-paused', paused);
    btn.setAttribute('aria-pressed', String(paused));
    btn.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
  };
  set(reduce);
  btn.addEventListener('click', () => set(btn.getAttribute('aria-pressed') !== 'true'));
}`
    },
    {
      id: 'video-testimonial-inline-strip',
      name: 'Inline strip under the CTA',
      note: 'Three tiny round video faces with durations next to the button: "Hear from them". Compact micro-proof for forms.',
      tags: ['CTA', 'lead gen', 'compact'],
      html: `
<div class="vt9">
  <a class="cl-btn vt9-btn" href="#">Get my free mortgage review {{icon:arrow-right:regular}}</a>
  <div class="vt9-row">
    <span class="vt9-lbl">{{icon:video-camera}}Hear from clients:</span>
    <button type="button" class="vt9-f" aria-label="Play 0:34 video: Sam and Jo, first-time buyers"><span class="cl-avatar" style="--size:44px" aria-hidden="true">{{photo:f-woman-1}}</span><span class="vt9-pi" aria-hidden="true">{{icon:play:fill}}</span><span class="vt9-d">0:34</span></button>
    <button type="button" class="vt9-f" aria-label="Play 0:41 video: Victor, remortgage saved £212 a month"><span class="cl-avatar" style="--size:44px" aria-hidden="true">{{photo:f-man-5}}</span><span class="vt9-pi" aria-hidden="true">{{icon:play:fill}}</span><span class="vt9-d">0:41</span></button>
    <button type="button" class="vt9-f" aria-label="Play 0:29 video: Priti, self-employed approval"><span class="cl-avatar" style="--size:44px" aria-hidden="true">{{photo:f-woman-5}}</span><span class="vt9-pi" aria-hidden="true">{{icon:play:fill}}</span><span class="vt9-d">0:29</span></button>
  </div>
  <p class="vt9-q"><strong>"Remortgaged and saved £212 a month."</strong> Victor Mendes, Reading</p>
</div>`,
      css: `
.vt9{display:inline-grid;gap:var(--space-3);max-width:440px}
.vt9-btn{width:100%}
.vt9-row{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-2)}
.vt9-lbl{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--ink-2);margin-right:4px}
.vt9-lbl .cl-icon{font-size:17px}
.vt9-f{position:relative;padding:0;border:0;background:none;cursor:pointer;border-radius:50%}
.vt9-f .cl-avatar{box-shadow:0 0 0 2px var(--surface),0 0 0 4px var(--accent)}
.vt9-pi{position:absolute;inset:0;display:grid;place-items:center;border-radius:50%;background:oklch(15% 0.02 258 / .35)}
.vt9-pi .cl-icon{color:#fff;font-size:15px;margin-left:2px}
.vt9-f:hover .vt9-pi{background:oklch(15% 0.02 258 / .55)}
.vt9-f:focus-visible{outline:3px solid var(--ink);outline-offset:4px}
.vt9-d{position:absolute;bottom:-8px;left:50%;transform:translateX(-50%);padding:1px 5px;border-radius:4px;background:var(--ink);color:var(--paper);font:600 10px/1.2 var(--font-mono)}
.vt9-q{margin:var(--space-1) 0 0;font-size:13px;color:var(--ink-2)}
.vt9-q strong{color:var(--ink);font-size:14px}`
    },
    {
      id: 'video-testimonial-featured-split',
      name: 'Big single + side quotes',
      note: 'One large flagship video with two text-only pull quotes from the same clip beside it. The written proof stands alone.',
      tags: ['SaaS', 'B2B', 'section'],
      bleed: true,
      html: `
<section class="vt10">
  <figure class="vt10-main">
    <button type="button" class="vt10-p" aria-label="Play 2:10 case video: Hollis Freight">
      <span class="cl-photo" data-label="Customer interview, Hollis Freight" aria-hidden="true">{{photo:f-woman-2}}</span>
      <span class="vt10-play" aria-hidden="true">{{icon:play:fill}}</span>
      <span class="vt10-d">{{icon:closed-captioning:regular}}2:10 · Captions</span>
    </button>
    <figcaption><strong>Jade Okonkwo</strong>, COO, Hollis Freight (140 trucks)</figcaption>
  </figure>
  <div class="vt10-side">
    <blockquote class="vt10-q"><span class="vt10-t">{{icon:play-circle}}0:22</span>"Fuel claims used to take my team two days at month-end. Now it's a 15-minute review."</blockquote>
    <blockquote class="vt10-q"><span class="vt10-t">{{icon:play-circle}}1:37</span>"We caught <span class="cl-mark">£38,000 of duplicate toll charges</span> in the first audit."</blockquote>
    <a class="vt10-link" href="#">Read the Hollis Freight case study {{icon:arrow-right:regular}}</a>
  </div>
</section>`,
      css: `
.vt10{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:clamp(20px,4vw,48px);align-items:center;padding:clamp(20px,5vw,56px);background:var(--paper)}
.vt10-main{margin:0;display:grid;gap:var(--space-2)}
.vt10-p{position:relative;display:block;padding:0;border:0;background:none;cursor:pointer;border-radius:var(--radius-l);overflow:hidden}
.vt10-p .cl-photo{display:block;aspect-ratio:16/9;border-radius:0}
.vt10-p .cl-photo > img{object-position:50% 22%}
.vt10-p:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.vt10-play{position:absolute;left:50%;top:50%;display:grid;place-items:center;width:72px;height:72px;transform:translate(-50%,-50%);border-radius:50%;background:oklch(100% 0 0 / .94);box-shadow:var(--shadow-2);transition:transform .3s var(--ease-out)}
.vt10-play .cl-icon{font-size:26px;margin-left:4px;color:oklch(20% 0 0)}
.vt10-p:hover .vt10-play{transform:translate(-50%,-50%) scale(1.06)}
.vt10-d{position:absolute;right:12px;top:12px;display:inline-flex;align-items:center;gap:4px;padding:3px 7px;border-radius:4px;background:oklch(0% 0 0 / .72);color:#fff;font:600 12px/1 var(--font-mono)}
.vt10-d .cl-icon{color:#fff;font-size:14px}
.vt10-main figcaption{font-size:14px;color:var(--ink-2)}
.vt10-main strong{color:var(--ink)}
.vt10-side{display:grid;gap:var(--space-5)}
.vt10-q{margin:0;padding-left:var(--space-4);border-left:2px solid var(--em);font:var(--display-weight) clamp(18px,2vw,22px)/1.3 var(--font-display);color:var(--ink)}
.vt10-t{display:flex;align-items:center;gap:6px;margin-bottom:6px;font:500 12px var(--font-mono);color:var(--ink-2)}
.vt10-t .cl-icon{font-size:16px}
.vt10-link{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-weight:600;color:var(--ink);text-underline-offset:4px}
.vt10-link .cl-icon{transition:transform .3s var(--ease-out)}
.vt10-link:hover .cl-icon{transform:translateX(3px)}
.vt10-link:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:720px){.vt10{grid-template-columns:1fr}}`
    }
  ]
});
