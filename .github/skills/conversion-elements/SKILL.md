---
name: conversion-elements
description: "Practical catalogue of high-conversion page elements (reviews, rating lines, Trustpilot-style widgets, customer photos, testimonials, avatar counters, logo bars, CTAs and microcopy, sticky bars, countdowns, limited offers, stock and seats, announcement bars, guarantees, security seals, pricing tiers, value stacks, order bumps, heroes, lead forms, popups). Each element has its explanation, placement, measurable rules, principles with evidence grade A-D, dark-pattern line, and about 10 visual variants in sites/conversion-library. Use when building or reviewing a page that must sell or capture leads and you need to pick, place and spec persuasion elements, or when the user asks for 'social proof', 'review box', 'CTA', 'urgency', 'timer', 'trust badges', 'conversion checklist'. For strategy and message hierarchy use cs-conversion-strategy first; for copy cs-copy; for full audits cs-audit."
---

# Conversion elements (operational layer)

The short, practical layer on top of the conversion study. The study (`research/conversion-study/`, 822 principle
cards + 243 design rules) stays the source of truth and is never edited from here. This skill keeps only what you
can put on a page: **which element, where, with which rules, and why**.

## Files

| File | Use it for |
|---|---|
| [CHECKLIST.md](CHECKLIST.md) | The pre-ship checklist, element by element. Start here for reviews. |
| `references/<family>.md` | Full entry for each element: what, use/skip, placement, rules, mistakes, DP line, evidence, principle IDs, variant list. Open only the family you need. |
| `sites/conversion-library/` | The visual library: ~10 live variants per element, code to copy, a composer to stack blocks into a page. Run `python3 -m http.server 4173` in that folder, open `http://localhost:4173`. |

<!-- catalog:start -->
| Family | Elements |
|---|---|
| [Reviews & ratings](references/reviews.md) | `rating-line` `review-card` `rating-summary` `photo-reviews` `third-party-widget` `review-wall` |
| [People & results](references/people-proof.md) | `testimonial-card` `featured-testimonial` `video-testimonial` `case-study` `avatar-counter` `before-after` |
| [Proof signals](references/signals.md) | `logo-bar` `press-bar` `stat-counter` `popularity-line` `activity-toast` `badge` |
| [Calls to action](references/cta.md) | `primary-button` `cta-cluster` `inline-capture` `sticky-cta` `closing-cta` |
| [Urgency & scarcity](references/urgency.md) | `countdown` `limited-offer` `announcement-bar` `stock-indicator` `limited-seats` `price-increase` `pressure-stack` |
| [Trust & risk reversal](references/trust.md) | `guarantee` `security-seals` `benefit-strip` `founder-block` `fit-qualifier` `objection-faq` `comparison` |
| [Price & offer](references/offer.md) | `pricing-tiers` `price-display` `value-stack` `billing-toggle` `order-bump` |
| [Hero, forms & overlays](references/capture.md) | `hero` `lead-form` `multi-step-form` `popup` `slide-in` |
<!-- catalog:end -->

## How to use

**Building a page**
1. Strategy first: if `sites/<slug>/strategy/SITE-STRATEGY.md` does not exist, run `cs-conversion-strategy`. It
   decides the section sequence; this skill fills each section with elements.
2. For each section, pick the elements from the catalog above. Open `references/<family>.md` and read only those
   entries. Respect their **placement** and **rules**: they carry the measures (distances from the CTA, sizes,
   counts).
3. Pick a variant in the library that fits the site type and the DESIGN.md world, then **re-skin it** to the project
   tokens. Variants are structure, not final style: the project's DESIGN.md wins on look.
4. Write the chosen elements and variant IDs into the project's DESIGN.md or SITE-STRATEGY.md (e.g. "Hero proof:
   `rating-line` / `rating-line-eyebrow`, rules 1-4").
5. Before shipping, run the relevant sections of [CHECKLIST.md](CHECKLIST.md).

**Reviewing a page**: go through [CHECKLIST.md](CHECKLIST.md) for the elements present, mark ✅ / ⚠️ / ❌, and cite
the element ID and rule number for each finding. For a full scored audit use `cs-audit`.

## Non-negotiables

- **Real data only.** Never invent reviews, ratings, counts, logos, stock levels, deadlines or viewers. If the
  client has no proof yet, use the element's "skip or change when" alternative.
- **Dark patterns are labelled, not hidden.** Variants marked `DP` exist because the study catalogues them. Using
  one is the client's call, written in the brief, with the legal risk stated (EU UCPD and Omnibus, DSA art. 25, UK
  DMCC/CMA, FTC). Default to the non-DP variant.
- **Evidence order.** Build on A and B principles; treat C as hypotheses to test; D only as unproven practice.
- **Proof sits next to the decision.** Rating, testimonial, guarantee and urgency go next to the CTA or the price,
  not in a separate band at the bottom.

## Going deeper

When an entry is not enough (edge case, client asks "why", need the original numbers):

```bash
python3 research/conversion-study/tools/cs.py card SP-015            # full principle card
python3 research/conversion-study/tools/cs.py search countdown       # digest lines with a word
```

Design rule IDs (`SP-001`, `CTA-010`, `US-004`, `PT-002`...) are sections of
`research/conversion-study/design/rules/*.md`.

## Maintenance

The element files in `sites/conversion-library/elements/` are the single source. After editing them:

```bash
cd sites/conversion-library
node tools/validate.mjs        # schema, real IDs and grades, scoped CSS
node tools/build-skill.mjs     # regenerates references/ and CHECKLIST.md
```
