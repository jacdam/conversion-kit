# Authoring an element

One file per element in `elements/<family>/<element-id>.js`, registered in [elements/manifest.js](./elements/manifest.js).
These files are the **single source of truth**: the visual library renders them, and
`node tools/build-skill.mjs` generates the skill reference files in `.github/skills/conversion-elements/references/`
from the same data. Never edit the generated markdown by hand.

The reference implementation is [elements/reviews/rating-line.js](./elements/reviews/rating-line.js). Match its
depth and tone.

## Source of the content

Everything comes from the conversion study, which stays untouched:

- Design rules (placement, measures, states): `research/conversion-study/design/rules/*.md` (IDs like `SP-001`,
  `CTA-010`, `US-004`, `PT-002`, `FC-006`, `PO-008`, `ATF-008`, `VH-019`, `MO-003`, `MM-001`).
- Principles with evidence grades A–D: `python3 research/conversion-study/tools/cs.py digest --short SP`,
  `cs.py card --fields apply,when,evidence SP-015`, `cs.py search <words>`.
- Note the namespace clash: design rules `SP-001…SP-020` (social-proof UI) are not principle cards `SP-001…SP-063`.
  In `designRules` use the design rule ID; in `principles` use the principle card ID. Never invent an ID or a grade:
  copy them from the files.
- Numbers only with their source. No invented stats. Keep it practical: what to do on the page, not the theory.

## Schema

```js
CL.element({
  id: 'kebab-id',            // = filename
  family: 'reviews',         // reviews | people-proof | signals | cta | urgency | trust | offer | capture
  name: 'Title case name',
  thumb: 'variant-id',       // optional: variant used as catalog thumbnail (default: first non-bleed, non-DP)
  summary: 'One sentence, what it is and where it sits.',
  what: '2-3 sentences: what it does for the visitor and why pages use it.',
  use: ['when to use', ...],                // 2-4 items
  avoid: ['when to skip or change', ...],   // 2-4 items
  placement: 'Where on the page, with measures.',
  rules: ['Operational rule with **numbers**', ...],   // 5-9 items, imperative, measurable
  mistakes: ['...', ...],                   // 2-5 items
  dp: 'Optional. Where this element becomes a dark pattern and the legal risk (EU UCPD/DSA, UK CMA/DMCC, FTC).',
  principles: [{ id: 'SP-015', name: '...', grade: 'B', note: 'optional one-liner' }],  // 3-6, real IDs+grades
  evidence: 'The 1-3 strongest numbers, each with its source name.',
  designRules: ['SP-001', 'ATF-008'],       // design rule IDs used
  sources: [{ label: '...', url: '...' }],  // 1-3, copied from the rule files
  checklist: ['**Blocking item in bold**', 'other item'],   // 1-3 items for the operational checklist
  variants: [ /* 10 */ ]
});
```

Markdown allowed in text fields: `**bold**` and `` `code` `` only.

### Variant

```js
{
  id: 'element-id-short-name',   // globally unique, prefixed with the element id
  name: 'Short layout name',
  note: 'One sentence: when to pick this layout, which site it fits, or the real site it echoes.',
  tags: ['e-commerce', 'mobile'],   // site types or context
  html: `...`,
  css: `...`,
  js: `...`,          // optional, plain ES2020, runs once in the preview, no globals leak (wrapped in an IIFE)
  bleed: true,        // optional: full-width block, no stage padding (sections, bars, heroes)
  height: 520,        // optional: fixed preview height for fixed/overlay elements (sticky bars, toasts, popups)
  dp: true            // optional: dark-pattern variant -> red DP badge and warning; or a string with a custom warning
}
```

## Variant rules (strict)

1. **About 10 variants per element** that are *genuinely different layouts*, not colour swaps: different structure,
   density, alignment, media, context (hero vs inline vs card vs section vs mobile). Name the real-world pattern when
   there is one ("Booking-style stack", "Amazon PDP", "Hormozi value stack", "Basecamp-style guarantee").
2. **Every variant must obey the element rules** (count with rating, CTA filled, real deadline...). Rule-breaking
   versions only as `dp` variants, and only when the study catalogues them (fake timers, resetting countdowns,
   confirmshaming, fake activity). At most 2 DP variants per element, never the first one.
3. **Three skins, one markup.** Every variant renders in three skins, switched with `data-theme` on its wrapper:
   `light` (Swiss institutional: Switzer, cobalt, hairlines, square corners), `dark` (Midnight advisory: Satoshi,
   night navy, champagne, soft radii, pill buttons) and `elegant` (Private bank: Boska serif + General Sans, ivory,
   forest, bronze, engraved frames). The visitor picks the skin per variant. So: **tokens only** from
   `assets/tokens.css` (`--paper`, `--surface`, `--surface-2`, `--raise`, `--ink`, `--ink-2`, `--ink-3`, `--line`,
   `--hairline`, `--accent`, `--accent-hover`, `--accent-ink`, `--accent-soft`, `--em`, `--icon`, `--icon-soft`,
   `--star`, `--positive(-soft/-ink)`, `--warn(-soft/-ink)`, `--danger(-soft/-ink)`, `--trustpilot`,
   `--radius-s/m/l/btn/pill`, `--shadow-1/2/accent`, `--space-1..8`, `--font-display/text/mono`,
   `--display-weight`, `--display-tracking`, `--display-leading`, `--ease-out`). Headings and big numbers use
   `font:var(--display-weight) <size>/<lh> var(--font-display)` or the `cl-display` class: never a fixed 700/800/900
   and never a named font family. No hard-coded colours except `#fff` on a coloured fill or a platform brand mark.
   Check every variant in all three skins.
4. **Scoped CSS.** Prefix every class with a short unique element code + variant number (`rl1`, `rl2`, `cd4-...`).
   No bare element selectors (`h3 {}`), no `body`/`html` rules. Variants of the same element never share classes.
5. **Real imagery and icons, never empty placeholders.**
   - Photos: `{{photo:name}}` or `{{photo:name|alt text}}` inside a `.cl-photo` (any aspect-ratio, `data-label` for a
     caption chip), `.cl-avatar` (`--size`) or `.cl-product` wrapper. Names are listed in `assets/photos/list.txt`:
     `f-woman-1..8`, `f-man-1..8` (portraits 4:5), `s-*` scenes (3:2: workshop, physio, team, meeting, dashboard,
     laptop, hotel, plumber, dental, yoga, kitchen-before, kitchen-after, living, garden, bakery, restaurant,
     architecture, desk), `p-*` products (1:1: serum, skincare-set, sneaker, coffee, headphones, watch). Give alt text
     that describes the person or scene in the variant's story. Wrap a photo in `.cl-frame` for the skin's frame.
     Avatars with initials stay fine for dense lists. Video posters use a scene photo plus a play button.
   - Icons: `{{icon:name}}` inserts a Phosphor icon (https://phosphoricons.com, MIT) whose weight follows the skin
     (light / duotone / thin). Force a weight with `{{icon:name:fill}}` / `:bold` / `:regular` only for brand marks
     and solid stars. Size with `font-size` on the `.cl-icon` (it is 1.25em square), colour with `color`
     (default `var(--icon)`). Put an icon in a tile with `<span class="cl-icon-tile">{{icon:name}}</span>`
     (`.is-solid` for the filled version). Dose them: one per list item, term, condition, step or field, the
     platform mark next to a rating, the arrow in a primary button. Not on every heading, never decorative rows of icons.
     No Unicode glyphs (★ ✓ → ×) and no emoji as icons. Run `npm run icons` after using a new icon name.
   - Stars: `.cl-stars` (`style="--rating:4.6"`, `--star-size`, `role="img"` + `aria-label`). Logos: `.cl-logo`
     (`data-style="1".."8"`, fictional names).
   - Shared skin-aware pieces: `.cl-btn` (primary; `.is-ghost` secondary; the skin decides square/pill and the
     hover shine), `.cl-mark` on the key phrase (cobalt bar / champagne / bronze italic), `.cl-feature` on the
     recommended card or the one element to highlight (crop marks / travelling light / engraved inner frame),
     `.cl-rule` (`<span class="cl-rule"><i></i></span>`) as a divider, `.cl-live` dot for real-time states,
     `.cl-glow` on a dark bleed section, `.cl-spot` for pointer-tracked light on dark cards, `.cl-tnum`, `.cl-sr`.
     Use these instead of re-implementing buttons, highlights and dividers per variant.
6. **Realistic, specific copy in English.** Plausible names, numbers, products, dates. No lorem ipsum, no
   "Revolutionize", "Seamless", "Unlock", "Elevate". Vary the business (physio, SaaS, DTC skincare, course, agency,
   hotel, local plumber...).
7. **Responsive.** Each variant must work from 320 px to 1200 px wide (the preview has a mobile 390 switch). Use
   flex-wrap / grid auto-fit / clamp. No horizontal scroll.
8. **Accessible.** Real `<a>`/`<button>`, labels on inputs, `aria-label` on star ratings, `role="status"`
   + `aria-live="polite"` on live/updating elements, visible focus (`:focus-visible`), tap targets ≥ 44 px on
   primary controls, contrast AA. Respect `prefers-reduced-motion` (tokens.css already shortens animations; any JS
   animation must check `matchMedia('(prefers-reduced-motion: reduce)')`).
9. **JS** only when the behaviour is the point (countdown ticking, toggle, multi-step, toast rotation, popup open).
   Query inside the variant's own root class (`document.querySelector('.cd3')`), never `document.body` wide
   handlers that would clash in the composer. Countdowns compute a deadline relative to `Date.now()` so the demo
   always runs; in the code comment say that production uses a fixed real deadline.
10. **Fixed/overlay elements** (sticky bars, toasts, popups, slide-ins, exit modals): render them inside a
    positioned demo frame (`position:relative; min-height:...`) and use `position:absolute` in the demo, or set
    `height` so the iframe is tall enough and use `position:fixed`. Show a fake page behind (a few grey lines) so
    the placement reads. Popups must have a visible close button ≥ 44 px and an open/re-open trigger.
11. `bleed: true` for full-width sections (announcement bars, heroes, closing CTAs, logo bars on a band).

## Done means

- `npm run validate` passes with no warnings for the element (icons collected, photo names valid).

- The element page renders with no console errors (`http://localhost:4173/#/el/<id>`).
- 10 variants (8 minimum if the element is narrow), all distinct, all rule-compliant except DP ones.
- Every `principles[].id` and grade exists in DIGEST.md; every `designRules` ID exists in design/rules.
