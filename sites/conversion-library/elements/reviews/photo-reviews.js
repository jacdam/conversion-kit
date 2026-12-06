CL.element({
  id: 'photo-reviews',
  family: 'reviews',
  name: 'Photo reviews (UGC gallery)',
  summary: 'Customer photos and videos pulled out of the reviews and shown first: a thumbnail strip, a grid, a lightbox with the linked review, or "shop the look".',
  what: 'Customer photos show the product in real light, on real bodies and in real rooms, which is what studio shots cannot prove. Shoppers treat them as more "true" than the brand\'s photos, and PowerReviews found 73% weigh customer photos and videos when they decide. Putting them at the top of the reviews means the proof is seen before the text.',
  use: [
    'Products where look, size, colour or finish matter: fashion, beauty, furniture, food, gear.',
    'Services with visible results: before/after work, students\' projects, renovations.',
    'As the last image slot of the main product gallery ("Customer photos").'
  ],
  avoid: [
    'You only have retouched, catalogue-style photos: they lose the "real" value.',
    'Fewer than about 4 photos: show them inline inside each review instead of a strip.',
    'Videos that autoplay with sound or load before the main image (protect the LCP).'
  ],
  placement: 'At the **top of the reviews section**, under the rating summary, plus a thumbnail in the main product gallery. Strip of **6–10 square thumbnails**, **72–96 px** on desktop, **64–72 px** on mobile, last tile "+48 photos".',
  rules: [
    'Show a gallery of **6–10 square thumbnails** at the top of the reviews; the last one reads **"+48 photos"** and opens the full set.',
    'Thumbnails **72–96 px** on desktop, **64–72 px** on mobile, horizontal scroll with **scroll-snap** on small screens.',
    'Tapping a photo opens a lightbox with the **linked review** (stars, name, date, text), not the image alone.',
    'Video tiles carry a **play icon and duration**; static poster, **no autoplay with sound**.',
    'Keep UGC unretouched; a visible handle or name and date on each photo.',
    'Ask for photos in the post-purchase review email and allow upload in the review form (34% of sites do not, per Baymard).',
    'Lazy-load the gallery below the fold with explicit sizes so it causes no layout shift.'
  ],
  mistakes: [
    'Gallery buried at the bottom of the reviews.',
    'Retouched catalogue photos passed off as customer photos.',
    'Photos that open alone, without the review that explains them.',
    'Video that autoplays with sound.'
  ],
  principles: [
    { id: 'SP-025', name: 'Customer photos and videos (visual UGC)', grade: 'C', note: 'PowerReviews 2023: 73% weigh customer photos and videos; 77% trust user-generated images.' },
    { id: 'SP-053', name: 'Influencer marketing and UGC ads (Leung et al. 2022)', grade: 'B', note: 'Original creators with a good audience fit perform best; keep it real, not extreme.' },
    { id: 'SP-059', name: 'Authenticity against fake proof', grade: 'B', note: 'Dates, full names, real photos, links to profiles make proof credible.' },
    { id: 'SP-039', name: 'Similarity: "people like you"', grade: 'B', note: 'Photos on people who look like the buyer answer "will it work for me?"' }
  ],
  evidence: 'PowerReviews 2023 (8,153 US shoppers): **73%** consider customer photos and videos when buying, **77%** trust user-generated images, **60%** use them for products they never bought before. Baymard: **34%** of sites do not allow image upload in reviews. BrightLocal 2026: an attached photo or video is a trust factor for **36%**. No verified public A/B test isolates the gallery effect.',
  designRules: ['SP-005'],
  sources: [
    { label: 'Baymard, Allow reviewers to upload images', url: 'https://baymard.com/research-articles/allow-reviewers-to-upload-images' },
    { label: 'PowerReviews, The Ever-Growing Power of Reviews 2023', url: 'https://www.powerreviews.com/power-of-reviews-2023/' }
  ],
  checklist: [
    '**Customer photo strip at the top of the reviews, each photo opening its linked review.**',
    'Video tiles show play icon and duration, no autoplay with sound.',
    'Thumbnails sized explicitly, lazy-loaded, scroll-snap on mobile.'
  ],
  variants: [
    {
      id: 'photo-reviews-strip',
      name: 'Thumbnail strip above reviews',
      note: 'The Amazon pattern: "Reviews with images" as a row of square thumbs at the top of the reviews, the last tile "+48".',
      tags: ['e-commerce', 'PDP'],
      html: `
<section class="pr1" aria-labelledby="pr1-h">
  <div class="pr1-h"><h3 id="pr1-h">Reviews with photos</h3><a href="#all-photos">{{icon:images}}See all 56 photos</a></div>
  <ul class="pr1-s">
    <li><button type="button" aria-label="Photo by Lucy, 5 stars"><span class="cl-photo">{{photo:s-living|Lucy's living room with the rug in place}}</span></button></li>
    <li><button type="button" aria-label="Photo by Arjun, 4 stars"><span class="cl-photo">{{photo:f-man-4|Arjun holding the product at home}}</span></button></li>
    <li><button type="button" aria-label="Photo by Kemi, 5 stars"><span class="cl-photo">{{photo:s-kitchen-after|Kemi's kitchen after the delivery}}</span></button></li>
    <li><button type="button" aria-label="Video by Ross, 0:24"><span class="cl-photo">{{photo:f-man-5|Ross filming his video review}}</span><span class="pr1-play" aria-hidden="true">{{icon:play:fill}}0:24</span></button></li>
    <li><button type="button" aria-label="Photo by Mei, 3 stars"><span class="cl-photo">{{photo:s-hotel|Mei's bedroom with the product}}</span></button></li>
    <li><button type="button" aria-label="Photo by Ola, 5 stars"><span class="cl-photo">{{photo:f-woman-2|Ola at home}}</span></button></li>
    <li><button type="button" aria-label="Photo by Sam, 4 stars"><span class="cl-photo">{{photo:s-desk|Sam's desk corner}}</span></button></li>
    <li><a href="#all-photos" class="pr1-more"><span class="cl-photo">{{photo:s-garden}}</span><span class="pr1-plus">+48</span></a></li>
  </ul>
</section>`,
      css: `
.pr1{max-width:860px;color:var(--ink)}
.pr1-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:12px}
.pr1-h h3{margin:0;font:var(--display-weight) 19px/1.3 var(--font-display);letter-spacing:var(--display-tracking)}
.pr1-h a{color:var(--ink);font-size:14px;font-weight:600;text-underline-offset:3px;display:inline-flex;align-items:center;gap:6px;min-height:44px}
.pr1-h a .cl-icon{font-size:17px}
.pr1-s{display:flex;gap:8px;list-style:none;margin:0;padding:0 0 4px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin}
.pr1-s li{flex:none;scroll-snap-align:start}
.pr1-s button,.pr1-more{position:relative;display:block;width:88px;padding:0;border:0;background:none;border-radius:var(--radius-s);cursor:zoom-in}
.pr1-s .cl-photo{display:block;width:88px;aspect-ratio:1;border-radius:var(--radius-s)}
.pr1-s .cl-photo > img{transition:transform .4s var(--ease-out)}
.pr1-s button:hover .cl-photo > img{transform:scale(1.06)}
.pr1-s button:focus-visible,.pr1-more:focus-visible,.pr1-h a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.pr1-play{position:absolute;left:6px;bottom:6px;display:inline-flex;align-items:center;gap:4px;padding:2px 6px;border-radius:var(--radius-pill);background:oklch(15% 0.02 258 / .7);color:#fff;font:600 11px/1.4 var(--font-mono)}
.pr1-play .cl-icon{color:#fff;font-size:11px}
.pr1-plus{position:absolute;inset:0;display:grid;place-items:center;border-radius:var(--radius-s);background:oklch(15% 0.02 258 / .6);color:#fff;font:var(--display-weight) 18px/1 var(--font-display)}
@media (max-width:480px){.pr1-s button,.pr1-more,.pr1-s .cl-photo{width:68px}}`
    },
    {
      id: 'photo-reviews-lightbox',
      name: 'Lightbox with linked review',
      note: 'Tap a thumbnail and the photo opens next to its review (stars, name, date, text). Try the thumbnails and the arrows.',
      tags: ['e-commerce', 'interactive'],
      html: `
<section class="pr2" aria-label="Customer photos">
  <div class="pr2-stage">
    <div class="pr2-img cl-frame"><span class="cl-photo" data-label="Customer photo 1 of 4">{{photo:s-living|Terracotta rug against a grey sofa, photo by Lucy Grant}}</span></div>
    <div class="pr2-rev" role="status" aria-live="polite">
      <span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5 stars"></span>
      <p class="pr2-t">Colour is exactly like the photo</p>
      <p class="pr2-b">Terracotta, not orange. Looks great against our grey sofa in evening light.</p>
      <p class="pr2-m">{{icon:seal-check}}<span class="pr2-mt">Lucy Grant · <time>4 Nov 2026</time> · Verified purchase</span></p>
    </div>
    <div class="pr2-nav"><button type="button" class="pr2-prev" aria-label="Previous photo">{{icon:caret-left:regular}}</button><button type="button" class="pr2-next" aria-label="Next photo">{{icon:caret-right:regular}}</button></div>
  </div>
  <div class="pr2-thumbs" role="tablist" aria-label="Choose photo">
    <button type="button" role="tab" aria-selected="true" aria-label="Photo 1"><span class="cl-photo">{{photo:s-living|Terracotta rug against a grey sofa, photo by Lucy Grant}}</span></button>
    <button type="button" role="tab" aria-selected="false" aria-label="Photo 2"><span class="cl-photo">{{photo:s-architecture|The 240 cm rug filling Arjun Mehta's living room}}</span></button>
    <button type="button" role="tab" aria-selected="false" aria-label="Photo 3"><span class="cl-photo">{{photo:s-kitchen-after|Rug with flat edges in Kemi Adebayo's family room}}</span></button>
    <button type="button" role="tab" aria-selected="false" aria-label="Photo 4"><span class="cl-photo">{{photo:s-hotel|Rug airing near the balcony, photo by Mei Tanaka}}</span></button>
  </div>
</section>`,
      css: `
.pr2{max-width:820px;padding:16px;border-radius:var(--radius-l);background:var(--ink);color:var(--paper)}
.pr2-stage{position:relative;display:grid;grid-template-columns:1.3fr 1fr;gap:20px;align-items:center}
.pr2-img .cl-photo{display:block;width:100%;aspect-ratio:4/3;border-radius:var(--radius-m)}
.pr2-img.cl-frame{box-shadow:inset 0 0 0 1px oklch(100% 0 0 / .12)}
.pr2-rev p{margin:0}
.pr2 .cl-stars{--star-size:17px;--star-off:oklch(50% 0 0)}
.pr2-t{margin-top:10px!important;font:var(--display-weight) 19px/1.3 var(--font-display);letter-spacing:var(--display-tracking)}
.pr2-b{margin-top:6px!important;font-size:15px;line-height:1.55;opacity:.85}
.pr2-m{display:flex;align-items:center;gap:6px;margin-top:12px!important;font-size:13px}
.pr2-m .cl-icon{color:inherit;font-size:16px}
.pr2-mt{opacity:.75}
.pr2-nav{position:absolute;left:0;right:0;top:50%;display:flex;justify-content:space-between;pointer-events:none;width:calc(56.5% - 10px);transform:translateY(-50%);padding:0 8px}
.pr2-nav button{pointer-events:auto;width:44px;height:44px;border:0;border-radius:50%;display:grid;place-items:center;background:oklch(100% 0 0 / .88);color:oklch(15% 0.02 258);cursor:pointer;box-shadow:var(--shadow-1)}
.pr2-nav .cl-icon{color:inherit;font-size:20px}
.pr2-thumbs{display:flex;gap:8px;margin-top:14px;overflow-x:auto}
.pr2-thumbs button{flex:none;padding:0;border:2px solid transparent;border-radius:var(--radius-s);background:none;cursor:pointer;opacity:.6}
.pr2-thumbs button[aria-selected="true"]{border-color:var(--paper);opacity:1}
.pr2-thumbs .cl-photo{display:block;width:64px;aspect-ratio:1;border-radius:calc(var(--radius-s) - 2px)}
.pr2 button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:620px){.pr2-stage{grid-template-columns:1fr}.pr2-nav{width:100%;top:calc((100vw - 72px) * .375)}}`,
      js: `
const r=document.querySelector('.pr2');
const data=[
{s:5,t:'Colour is exactly like the photo',b:'Terracotta, not orange. Looks great against our grey sofa in evening light.',m:'Lucy Grant · 4 Nov 2026 · Verified purchase'},
{s:4,t:'Bigger than I expected',b:'Measure first: at 240 cm it covers most of our living room. Pile is soft, no shedding after a month.',m:'Arjun Mehta · 29 Oct 2026 · Verified purchase'},
{s:5,t:'Survived a toddler and a dog',b:'Juice and muddy paws came out with warm water and dish soap. Edges still flat.',m:'Kemi Adebayo · 21 Oct 2026 · Verified purchase'},
{s:3,t:'Nice rug, strong smell at first',b:'It smelled of rubber for about five days. Aired it on the balcony and it went away.',m:'Mei Tanaka · 17 Oct 2026 · Verified purchase'}];
let i=0;const ph=r.querySelector('.pr2-img .cl-photo');const tabs=[...r.querySelectorAll('.pr2-thumbs button')];
const st=r.querySelector('.pr2-rev .cl-stars');
function show(n){i=(n+data.length)%data.length;const d=data[i];const im=ph.querySelector('img'),src=tabs[i].querySelector('img');if(im&&src){im.src=src.currentSrc||src.src;im.removeAttribute('srcset');im.alt=src.alt;}ph.dataset.label='Customer photo '+(i+1)+' of '+data.length;st.style.setProperty('--rating',d.s);st.setAttribute('aria-label',d.s+' out of 5 stars');r.querySelector('.pr2-t').textContent=d.t;r.querySelector('.pr2-b').textContent=d.b;r.querySelector('.pr2-m').textContent=d.m;tabs.forEach((t,k)=>t.setAttribute('aria-selected',k===i));}
tabs.forEach((t,k)=>t.addEventListener('click',()=>show(k)));
r.querySelector('.pr2-prev').addEventListener('click',()=>show(i-1));r.querySelector('.pr2-next').addEventListener('click',()=>show(i+1));`
    },
    {
      id: 'photo-reviews-grid',
      name: 'Mixed-size UGC grid',
      note: 'A section grid where one photo leads big and the rest tile around it, each with a name and star chip. For fashion and beauty brands with lots of UGC.',
      tags: ['fashion', 'beauty', 'section'],
      html: `
<section class="pr3" aria-labelledby="pr3-h">
  <h3 id="pr3-h" class="pr3-h">Worn by <span class="cl-mark">1,200+ customers</span> <span class="pr3-n">· 214 photos</span></h3>
  <ul class="pr3-g">
    <li class="pr3-big cl-feature"><a href="#p1"><span class="cl-photo">{{photo:f-woman-5|Naomi wearing the dress in size 10}}</span><span class="pr3-cap"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span>Naomi, wearing size 10</span></a></li>
    <li><a href="#p2"><span class="cl-photo">{{photo:f-woman-7|Fatima wearing size 14}}</span><span class="pr3-cap"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span>Fatima, size 14</span></a></li>
    <li><a href="#p3"><span class="cl-photo">{{photo:f-woman-3|Clare wearing size 8}}</span><span class="pr3-cap"><span class="cl-stars" style="--rating:4" role="img" aria-label="4 out of 5"></span>Clare, size 8</span></a></li>
    <li><a href="#p4"><span class="cl-photo">{{photo:f-woman-8|Rosa wearing size 12}}</span><span class="pr3-cap"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span>Rosa, size 12</span></a></li>
    <li><a href="#p5"><span class="cl-photo">{{photo:f-woman-2|June wearing size 16}}</span><span class="pr3-cap"><span class="cl-stars" style="--rating:4" role="img" aria-label="4 out of 5"></span>June, size 16</span></a></li>
  </ul>
</section>`,
      css: `
.pr3{max-width:900px;color:var(--ink)}
.pr3-h{margin:0 0 14px;font:var(--display-weight) clamp(20px,3vw,26px)/1.2 var(--font-display);letter-spacing:-.01em}
.pr3-n{font-weight:400;color:var(--ink-2);font-size:.7em}
.pr3-g{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:8px;list-style:none;margin:0;padding:0}
.pr3-g li{aspect-ratio:3/4}
.pr3-g .pr3-big{grid-column:span 2;grid-row:span 2;aspect-ratio:auto;border-radius:var(--radius-m)}
.pr3-g a{position:relative;display:block;height:100%;border-radius:var(--radius-m);overflow:hidden;color:#fff;text-decoration:none}
.pr3-g .cl-photo{position:absolute;inset:0;aspect-ratio:auto;border-radius:0}
.pr3-g .cl-photo > img{transition:transform .6s var(--ease-out)}
.pr3-g a:hover .cl-photo > img{transform:scale(1.04)}
.pr3-cap{position:absolute;left:0;right:0;bottom:0;display:grid;gap:2px;padding:28px 10px 8px;background:linear-gradient(0deg,oklch(15% 0.02 258 / .8),transparent);color:#fff;font-size:12px;font-weight:600}
.pr3-cap .cl-stars{--star-size:11px;--star-off:oklch(100% 0 0 / .35)}
.pr3-g a:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
@media (max-width:560px){.pr3-g{grid-template-columns:repeat(2,1fr)}}`
    },
    {
      id: 'photo-reviews-pdp-slot',
      name: 'Last slot of the product gallery',
      note: 'Main PDP gallery with the customer photos as the final thumbnail ("Customer photos 56"), as SP-005 asks. Echoes Glossier and Allbirds.',
      tags: ['e-commerce', 'PDP'],
      html: `
<div class="pr4">
  <div class="pr4-main"><div class="cl-product">{{photo:p-serum|Daily Glow serum bottle, front view}}</div></div>
  <ul class="pr4-th" aria-label="Product images">
    <li><button type="button" aria-current="true" aria-label="Studio image 1"><span class="cl-product">{{photo:p-serum}}</span></button></li>
    <li><button type="button" aria-label="Studio image 2"><span class="cl-product">{{photo:p-skincare-set}}</span></button></li>
    <li><button type="button" aria-label="Studio image 3"><span class="cl-product pr4-zoom">{{photo:p-serum}}</span></button></li>
    <li><a href="#customer-photos" class="pr4-ugc"><span class="cl-photo">{{photo:f-woman-4}}</span><span class="pr4-lab">{{icon:camera}}Customer photos<strong>56</strong></span></a></li>
  </ul>
</div>`,
      css: `
.pr4{display:grid;grid-template-columns:84px 1fr;gap:12px;max-width:520px}
.pr4-main{grid-column:2;grid-row:1}
.pr4-main .cl-product{width:100%}
.pr4-th{grid-column:1;grid-row:1;display:grid;align-content:start;gap:8px;list-style:none;margin:0;padding:0}
.pr4-th button,.pr4-ugc{position:relative;display:block;width:84px;padding:0;border:2px solid transparent;border-radius:var(--radius-m);background:none;cursor:pointer;overflow:hidden}
.pr4-th button[aria-current="true"]{border-color:var(--hairline)}
.pr4-zoom > img{transform:scale(1.6)}
.pr4-th .cl-product,.pr4-th .cl-photo{display:block;width:100%;aspect-ratio:1;border-radius:calc(var(--radius-m) - 2px)}
.pr4-lab{position:absolute;inset:0;display:grid;place-content:center;text-align:center;gap:2px;justify-items:center;background:oklch(15% 0.02 258 / .58);color:#fff;font:600 10px/1.15 var(--font-text)}
.pr4-lab .cl-icon{color:#fff;font-size:16px}
.pr4-lab strong{font:var(--display-weight) 16px/1 var(--font-display)}
.pr4 button:focus-visible,.pr4-ugc:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
@media (max-width:420px){.pr4{grid-template-columns:1fr}.pr4-th{grid-row:2;grid-column:1;grid-auto-flow:column;justify-content:start}.pr4-main{grid-column:1}.pr4-th button,.pr4-ugc{width:68px}}`
    },
    {
      id: 'photo-reviews-shop-look',
      name: 'Shop the look',
      note: 'A customer photo with tagged products and an add-to-bag list. For home décor and fashion brands that turn UGC into a shoppable set.',
      tags: ['home', 'fashion', 'shoppable'],
      html: `
<section class="pr5" aria-label="Shop this customer look">
  <div class="pr5-ph">
    <span class="cl-photo" data-label="@thehollowayflat">{{photo:s-living|Emma's living room in Bristol with the floor lamp, cushion and side table}}</span>
    <span class="pr5-pin" style="--x:28%;--y:62%" aria-hidden="true">1</span>
    <span class="pr5-pin" style="--x:66%;--y:38%" aria-hidden="true">2</span>
    <span class="pr5-pin" style="--x:74%;--y:76%" aria-hidden="true">3</span>
  </div>
  <div class="pr5-side">
    <p class="pr5-k">{{icon:shopping-bag}}Shop the look</p>
    <p class="pr5-q">"Took me a year to find <span class="cl-mark">a lamp this warm</span>." <span class="pr5-by">Emma H., Bristol · <span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span></span></p>
    <ol class="pr5-list">
      <li><span class="cl-product pr5-c1">{{photo:s-living|Bower floor lamp}}</span><span><strong>Bower floor lamp</strong>£189</span><button type="button" aria-label="Add Bower floor lamp to bag" class="cl-btn">{{icon:plus:regular}}Add</button></li>
      <li><span class="cl-product pr5-c2">{{photo:s-living|Linen cushion in rust}}</span><span><strong>Linen cushion, rust</strong>£34</span><button type="button" aria-label="Add Linen cushion to bag" class="cl-btn">{{icon:plus:regular}}Add</button></li>
      <li><span class="cl-product pr5-c3">{{photo:s-living|Tern side table}}</span><span><strong>Tern side table</strong>£120</span><button type="button" aria-label="Add Tern side table to bag" class="cl-btn">{{icon:plus:regular}}Add</button></li>
    </ol>
  </div>
</section>`,
      css: `
.pr5{display:grid;grid-template-columns:1.1fr 1fr;gap:24px;max-width:860px;color:var(--ink)}
.pr5-ph{position:relative}
.pr5-ph .cl-photo{display:block;width:100%;aspect-ratio:4/5;border-radius:var(--radius-m)}
.pr5-c1 > img{object-position:15% 50%;transform:scale(2.2)}
.pr5-c2 > img{object-position:50% 70%;transform:scale(2.4)}
.pr5-c3 > img{object-position:85% 80%;transform:scale(2.2)}
.pr5-pin{position:absolute;left:var(--x);top:var(--y);display:grid;place-items:center;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;background:#fff;color:oklch(15% 0.02 258);font:600 13px/1 var(--font-text);box-shadow:0 0 0 4px oklch(100% 0 0 / .35),var(--shadow-2)}
.pr5-side{align-self:center}
.pr5 p{margin:0}
.pr5-k{display:flex;align-items:center;gap:6px;font:600 11px/1 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--ink-2)}
.pr5-k .cl-icon{font-size:16px}
.pr5-q{margin-top:10px!important;font:var(--display-weight) 20px/1.3 var(--font-display);letter-spacing:var(--display-tracking)}
.pr5-q>.pr5-by{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px;font:400 13px/1.3 var(--font-text);color:var(--ink-2)}
.pr5 .cl-stars{--star-size:13px}
.pr5-list{list-style:none;counter-reset:pr5;margin:18px 0 0;padding:0;display:grid;gap:10px}
.pr5-list li{counter-increment:pr5;display:grid;grid-template-columns:auto 56px 1fr auto;gap:12px;align-items:center;padding:8px 0;border-top:1px solid var(--line)}
.pr5-list li::before{content:counter(pr5);font:600 13px/1 var(--font-mono);color:var(--ink-2);width:14px}
.pr5-list .cl-product{width:56px;border-radius:var(--radius-s)}
.pr5-list li>span:not(.cl-product){display:grid;font-size:14px;color:var(--ink-2)}
.pr5-list strong{color:var(--ink);font-weight:600}
.pr5-list .cl-btn{min-height:44px;padding:0 16px;gap:6px;font-size:14px}
@media (max-width:640px){.pr5{grid-template-columns:1fr}}`
    },
    {
      id: 'photo-reviews-video',
      name: 'Vertical video reviews',
      note: 'TikTok-style 9:16 customer clips in a snap row, each with duration, captions badge and the reviewer. Poster first, play on tap, never autoplay with sound.',
      tags: ['DTC', 'beauty', 'mobile'],
      html: `
<section class="pr6" aria-labelledby="pr6-h">
  <h3 id="pr6-h" class="pr6-h">Real customers, <span class="cl-mark">unedited</span></h3>
  <ul class="pr6-row">
    <li><button type="button" aria-label="Play 0:38 video review by Chloe, captions available"><span class="cl-photo">{{photo:f-woman-6|Chloe filming her review after 8 weeks}}</span><span class="pr6-ui"><span class="pr6-d">0:38 · {{icon:closed-captioning}}</span><span class="pr6-p" aria-hidden="true">{{icon:play:fill}}</span><span class="pr6-n">Chloe · 8 weeks of use</span></span></button></li>
    <li><button type="button" aria-label="Play 0:52 video review by Imran, captions available"><span class="cl-photo">{{photo:f-man-6|Imran talking about his oily skin}}</span><span class="pr6-ui"><span class="pr6-d">0:52 · {{icon:closed-captioning}}</span><span class="pr6-p" aria-hidden="true">{{icon:play:fill}}</span><span class="pr6-n">Imran · oily skin</span></span></button></li>
    <li><button type="button" aria-label="Play 1:04 video review by Bea, captions available"><span class="cl-photo">{{photo:f-woman-1|Bea talking about her rosacea}}</span><span class="pr6-ui"><span class="pr6-d">1:04 · {{icon:closed-captioning}}</span><span class="pr6-p" aria-hidden="true">{{icon:play:fill}}</span><span class="pr6-n">Bea · rosacea</span></span></button></li>
    <li><button type="button" aria-label="Play 0:29 video review by Tunde, captions available"><span class="cl-photo">{{photo:f-man-7|Tunde after his first week}}</span><span class="pr6-ui"><span class="pr6-d">0:29 · {{icon:closed-captioning}}</span><span class="pr6-p" aria-hidden="true">{{icon:play:fill}}</span><span class="pr6-n">Tunde · first week</span></span></button></li>
  </ul>
</section>`,
      css: `
.pr6{max-width:900px;color:var(--ink)}
.pr6-h{margin:0 0 12px;font:var(--display-weight) 22px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.pr6-row{display:flex;gap:10px;list-style:none;margin:0;padding:0 0 6px;overflow-x:auto;scroll-snap-type:x mandatory}
.pr6-row li{flex:0 0 clamp(140px,22%,190px);scroll-snap-align:start}
.pr6-row button{position:relative;display:block;width:100%;padding:0;border:0;background:none;border-radius:var(--radius-m);overflow:hidden;cursor:pointer;color:#fff;text-align:left}
.pr6-row .cl-photo{display:block;width:100%;aspect-ratio:9/16;border-radius:0}
.pr6-ui{position:absolute;inset:0;display:grid;grid-template-rows:auto 1fr auto;padding:8px;background:linear-gradient(0deg,oklch(15% 0.02 258 / .8),transparent 55%);color:#fff}
.pr6-d{justify-self:end;display:inline-flex;align-items:center;gap:4px;padding:2px 6px;border-radius:var(--radius-pill);background:oklch(15% 0.02 258 / .6);font:600 11px/1.4 var(--font-mono)}
.pr6-d .cl-icon{color:#fff;font-size:14px}
.pr6-p{place-self:center;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:oklch(100% 0 0 / .9);color:oklch(15% 0.02 258);box-shadow:var(--shadow-2);transition:transform .3s var(--ease-out)}
.pr6-p .cl-icon{color:inherit;font-size:20px;margin-left:2px}
.pr6-row button:hover .pr6-p{transform:scale(1.08)}
.pr6-n{font-size:13px;font-weight:600}
.pr6-row button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}`
    },
    {
      id: 'photo-reviews-before-after',
      name: 'Before / after results',
      note: 'For services with visible outcomes (renovation, dental, landscaping): paired customer photos with the job, time and the review line.',
      tags: ['local services', 'renovation'],
      html: `
<ul class="pr7" aria-label="Customer before and after photos">
  <li class="pr7-c cl-spot">
    <div class="pr7-pair"><figure><span class="cl-photo" data-label="Before">{{photo:s-plumber|Rachel's bathroom in Harrogate before the refit, pipework exposed}}</span></figure><figure><span class="cl-photo" data-label="After">{{photo:s-hotel|Rachel's bathroom after the refit, tiled to the ceiling}}</span></figure></div>
    <p class="pr7-j">{{icon:wrench}}Bathroom refit · {{icon:calendar-check}}9 working days</p>
    <p class="pr7-q"><span class="cl-stars" style="--rating:5" role="img" aria-label="5 out of 5"></span> "Tiled to the ceiling, grout lines dead straight." <span>Rachel P., Harrogate · Oct 2026</span></p>
  </li>
  <li class="pr7-c cl-spot">
    <div class="pr7-pair"><figure><span class="cl-photo" data-label="Before">{{photo:s-kitchen-before|Dev's kitchen in York before the new floor}}</span></figure><figure><span class="cl-photo" data-label="After">{{photo:s-kitchen-after|Dev's kitchen with the engineered oak floor laid}}</span></figure></div>
    <p class="pr7-j">{{icon:wrench}}Kitchen floor, engineered oak · {{icon:calendar-check}}3 days</p>
    <p class="pr7-q"><span class="cl-stars" style="--rating:4" role="img" aria-label="4 out of 5"></span> "Lovely finish, one day over schedule." <span>Dev S., York · Sep 2026</span></p>
  </li>
</ul>`,
      css: `
.pr7{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;max-width:900px;list-style:none;margin:0;padding:0;color:var(--ink)}
.pr7-pair{display:grid;grid-template-columns:1fr 1fr;gap:4px}
.pr7-pair figure{margin:0}
.pr7-pair .cl-photo{display:block;width:100%;aspect-ratio:1}
.pr7-pair figure:first-child .cl-photo{border-radius:var(--radius-m) 0 0 var(--radius-m)}
.pr7-pair figure:last-child .cl-photo{border-radius:0 var(--radius-m) var(--radius-m) 0}
.pr7-c p{margin:0}
.pr7-j{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;margin-top:12px!important;font:var(--display-weight) 16px/1.3 var(--font-display);letter-spacing:var(--display-tracking)}
.pr7-j .cl-icon{font-size:17px}
.pr7-q{margin-top:6px!important;font-size:14px;line-height:1.5}
.pr7-q .cl-stars{--star-size:13px;display:inline-block;vertical-align:-1px;margin-right:4px}
.pr7-q>span:last-child{display:block;margin-top:2px;font-size:13px;color:var(--ink-2)}`
    },
    {
      id: 'photo-reviews-social',
      name: 'Instagram-style handle grid',
      note: 'A 3×2 grid of tagged posts with the handle and like count, linked to the original post. For brands whose UGC lives on Instagram or TikTok.',
      tags: ['DTC', 'social', 'food'],
      html: `
<section class="pr8" aria-labelledby="pr8-h">
  <div class="pr8-h"><h3 id="pr8-h">#BakedWithFlourhouse</h3><a href="#ig">{{icon:instagram-logo}}Tag us to be featured</a></div>
  <ul class="pr8-g">
    <li><a href="#post1"><span class="cl-photo">{{photo:s-bakery|Sourdough loaves on a bakery counter, posted by @sundaycrumb}}</span><span class="pr8-m"><span>@sundaycrumb</span><span>{{icon:heart:fill}}412 likes</span></span></a></li>
    <li><a href="#post2"><span class="cl-photo">{{photo:s-kitchen-after|Bright home kitchen with a proving loaf, posted by @leavenandlight}}</span><span class="pr8-m"><span>@leavenandlight</span><span>{{icon:heart:fill}}1,086 likes</span></span></a></li>
    <li><a href="#post3"><span class="cl-photo">{{photo:f-woman-7|Amina with her first focaccia}}</span><span class="pr8-m"><span>@amina.bakes</span><span>{{icon:heart:fill}}238 likes</span></span></a></li>
    <li><a href="#post4"><span class="cl-photo">{{photo:s-restaurant|Dinner table with homemade bread, posted by @kitchenonthe4th}}</span><span class="pr8-m"><span>@kitchenonthe4th</span><span>{{icon:heart:fill}}95 likes</span></span></a></li>
    <li><a href="#post5"><span class="cl-photo">{{photo:f-man-8|@doughdad_ holding a fresh boule}}</span><span class="pr8-m"><span>@doughdad_</span><span>{{icon:heart:fill}}3,210 likes</span></span></a></li>
    <li><a href="#post6"><span class="cl-photo">{{photo:p-coffee|Rye toast and coffee, posted by @rye.and.co}}</span><span class="pr8-m"><span>@rye.and.co</span><span>{{icon:heart:fill}}177 likes</span></span></a></li>
  </ul>
</section>`,
      css: `
.pr8{max-width:760px;color:var(--ink)}
.pr8-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:12px}
.pr8-h h3{margin:0;font:var(--display-weight) 22px/1.2 var(--font-display);letter-spacing:var(--display-tracking)}
.pr8-h a{display:inline-flex;align-items:center;gap:6px;min-height:44px;font-size:14px;color:var(--ink-2);text-underline-offset:3px}
.pr8-h a .cl-icon{font-size:18px}
.pr8-g{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;list-style:none;margin:0;padding:0}
.pr8-g a{position:relative;display:block;color:#fff;text-decoration:none}
.pr8-g .cl-photo{display:block;width:100%;aspect-ratio:1;border-radius:0}
.pr8-m{position:absolute;left:0;right:0;bottom:0;display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 8px;padding:22px 8px 6px;background:linear-gradient(0deg,oklch(15% 0.02 258 / .78),transparent);color:#fff;font-size:12px;font-weight:600}
.pr8-m span:last-child{display:inline-flex;align-items:center;gap:3px;font-weight:400}
.pr8-m .cl-icon{color:#fff;font-size:12px}
.pr8-g .cl-photo > img{transition:transform .5s var(--ease-out)}
.pr8-g a:hover .cl-photo > img{transform:scale(1.05)}
.pr8-g a:focus-visible,.pr8-h a:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
@media (max-width:420px){.pr8-m span:last-child{display:none}}`
    },
    {
      id: 'photo-reviews-filter',
      name: '"With photos" filter chip',
      note: 'Inside the review list: a toggle "Only reviews with photos (56)" and a mini preview of the photos it reveals, for shoppers who want proof first.',
      tags: ['e-commerce', 'filter'],
      html: `
<div class="pr9">
  <button type="button" class="pr9-t" aria-pressed="false">
    <span class="pr9-stack" aria-hidden="true"><span class="cl-photo">{{photo:s-living}}</span><span class="cl-photo">{{photo:f-woman-3}}</span><span class="cl-photo">{{photo:s-kitchen-after}}</span></span>
    {{icon:camera}}<span>Only reviews with photos <strong class="cl-tnum">(56)</strong></span>
  </button>
  <p class="pr9-s" role="status" aria-live="polite">Showing all 742 reviews</p>
</div>`,
      css: `
.pr9{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;color:var(--ink)}
.pr9-t{display:inline-flex;align-items:center;gap:12px;min-height:48px;padding:0 18px 0 8px;border:1px solid var(--line);border-radius:var(--radius-pill);background:var(--surface);color:var(--ink);font-size:14px;cursor:pointer;transition:background-color .2s,border-color .2s}
.pr9-t > .cl-icon{font-size:18px;margin-right:-4px}
.pr9-t:hover{border-color:var(--hairline)}
.pr9-t[aria-pressed="true"]{border-color:var(--accent);background:var(--accent);color:var(--accent-ink)}
.pr9-t[aria-pressed="true"] > .cl-icon{color:inherit}
.pr9-t:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.pr9-stack{display:flex}
.pr9-stack .cl-photo{width:32px;aspect-ratio:1;border-radius:50%;border:2px solid var(--surface)}
.pr9-stack .cl-photo+.cl-photo{margin-left:-12px}
.pr9-s{margin:0;font-size:14px;color:var(--ink-2)}`,
      js: `
const r=document.querySelector('.pr9');const b=r.querySelector('.pr9-t');const s=r.querySelector('.pr9-s');
b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);s.textContent=on?'Showing 56 reviews with photos':'Showing all 742 reviews';});`
    },
    {
      id: 'photo-reviews-band',
      name: 'Full-width photo band with count',
      note: 'A bleed band of customer photos between PDP sections with a short headline and the count, linking into the review gallery. For outdoor and travel gear.',
      tags: ['outdoor', 'section', 'DTC'],
      bleed: true,
      html: `
<section class="pr10 cl-glow" aria-labelledby="pr10-h">
  <div class="pr10-txt">
    <h3 id="pr10-h">Taken out there by <span class="cl-mark">people who bought it</span></h3>
    <p>{{icon:seal-check}}1,940 customer photos from 63 countries, all from verified orders.</p>
    <a href="#gallery" class="cl-btn">Browse the customer gallery{{icon:arrow-right:regular}}</a>
  </div>
  <ul class="pr10-row">
    <li><span class="cl-photo" data-label="Dolomites · Anna">{{photo:s-architecture|Anna's photo from the Dolomites}}</span></li>
    <li><span class="cl-photo" data-label="Skye · Calum">{{photo:f-man-1|Calum on the Isle of Skye}}</span></li>
    <li><span class="cl-photo" data-label="Atacama · Diego">{{photo:s-garden|Diego's camp in the Atacama}}</span></li>
    <li><span class="cl-photo" data-label="Lofoten · Ingrid">{{photo:f-woman-8|Ingrid in Lofoten}}</span></li>
    <li><span class="cl-photo" data-label="Wadi Rum · Yara">{{photo:s-yoga|Yara at sunrise in Wadi Rum}}</span></li>
  </ul>
</section>`,
      css: `
.pr10{display:grid;grid-template-columns:minmax(240px,340px) 1fr;gap:28px;align-items:center;padding:clamp(28px,5vw,56px) 0 clamp(28px,5vw,56px) clamp(20px,5vw,56px);background:var(--surface-2);color:var(--ink);overflow:hidden}
.pr10-txt h3{margin:0;font:var(--display-weight) clamp(24px,3.4vw,34px)/1.1 var(--font-display);letter-spacing:-.02em}
.pr10-txt p{display:flex;align-items:flex-start;gap:8px;margin:12px 0 0;font-size:15px;line-height:1.5;color:var(--ink-2)}
.pr10-txt p .cl-icon{font-size:18px;margin-top:1px}
.pr10-txt .cl-btn{margin-top:18px}
.pr10-row{display:flex;gap:10px;list-style:none;margin:0;padding:0 clamp(20px,5vw,56px) 4px 0;overflow-x:auto;scroll-snap-type:x mandatory}
.pr10-row li{flex:0 0 clamp(160px,24vw,240px);scroll-snap-align:start}
.pr10-row .cl-photo{display:block;width:100%;aspect-ratio:3/4;border-radius:var(--radius-m)}
@media (max-width:720px){.pr10{grid-template-columns:1fr;padding-right:0}.pr10-txt{padding-right:20px}}`
    }
  ]
});
