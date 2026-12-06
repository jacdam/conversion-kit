> **Update 15 Nov 2026 (evening).** The homepage carried forward is now `landing/home.html` (built from
> `home.src.html` by `landing/build-home.py`, which inlines the real rule cards). It replaces `l3-letter-it.html`.
> Focus: conversion rate and page success; no fear, no legal or fines talk. One action: email for free access.
> Headline: "Ho valutato 822 studi sulla conversione. Solo 61 reggono a ogni prova." (HL-005, CP-023).
> Rules applied are listed on the page itself (editor's notes and index): HL-009, HL-005, CP-023, HL-010, IP-002,
> CT-011, ATF-008, PF-024, AU-019, CP-013, AT-020, CP-049, OB-010, OB-018, OB-006, CT-009, CP-069, MO-003.
> Open items before launch: connect `data-endpoint` on `<body>` to the email provider (without it the form runs in
> demo mode and sends nothing); test the hero pins vs inline notes on mobile.

# Site strategy: Conversion Library landing

> **Update 15 Nov 2026.** The page carried forward is `landing/l3-letter-it.html` (Italian, mobile first).
> The library is now the **free lead magnet**: nothing is sold on the page. Conversion action = email only.
> The price, stack, countdown, seats, guarantee and checkout sections below apply to the earlier variants only.
>
> ### Lead-gen plan for l3-letter-it
> | # | Section | Techniques (ID · grade) |
> |---|---|---|
> | 1 | "Gratis" chip + qualifying line | CP-078 · C, PR-032 · B |
> | 2 | Headline + mechanism | CP-016 · C, CP-013 · C |
> | 3 | One-field capture card above the fold on phones (button bottom ≈ 620 px at 390×844) | IP-002 · A, AF-018 · C, FD-076 · B, AU-039 · C |
> | 4 | Rating + "join N members" under the field | SP-017 · A, SP-038 · C |
> | 5 | "What is inside" swipe strip (real counts) | RE-005 · C, AU-013 · B |
> | 6 | The letter: story, false remedies, two-sided admission, mechanism, live layout | CP-044, CP-034 · C, AU-019 · A, AT-020 · B |
> | 7 | Mid-letter capture ("want the other 470?") | IP-002 · A, RE-018 · C |
> | 8 | Reviews swipe + stats | SP-035 · C, SP-059 · B, AU-018 · B, AU-013 · B |
> | 9 | Comparison as stacked cards on phones ("Gratis" vs €3–10k audit) | AF-011 · B, PR-001 · B |
> | 10 | For / not for, FAQ with "where is the catch" first | CP-079 · C, CP-075 · D, RE-018 · C |
> | 11 | Final capture + "early members keep free access" | IP-002 · A, SC-030 · B (exclusivity) |
> | 12 | P.S.: founder video review, real capacity 50 | CP-069 · C, SC-023 · B |
> | — | Sticky bottom bar after the hero, hidden while a form is on screen or after the lead; opens a bottom sheet | IP-040 · D (two-step), test vs inline |
> | — | Thank-you: one next step (reply with your landing URL) | PC-001 · C |
>
> Removed from this page: price, value stack with euro values, countdown, seats bar, guarantee, checkout,
> purchase toast. "Early members keep free access" must be honoured if the library becomes paid.

Status: v0.1, built for six design explorations in `landing/`. Assumptions are stated because no discovery
round was run yet.

## Assumptions (to confirm)
- **Product:** the Conversion Library (47 elements, 471 layouts, 822 graded cards) behind a login.
- **Conversion actions:** primary = email for a free sample (3 elements + checklist); secondary = direct purchase.
- **Offer:** €149 founding price until the beta ends (1 Dec 2026), then €299. Team plan €449 for up to 5. Lifetime.
- **Traffic:** LinkedIn, X, newsletters, communities of founders/marketers/designers. Problem-aware to
  solution-aware (CP-003/CP-004). Market sophistication high: everyone has seen "CRO tips" (CP-009/CP-010),
  so the lead is the **mechanism** (layout + rule + evidence grade), not a bigger promise.
- **Main anxiety (FW-001 MECLABS):** "another swipe file I will never open" and "is the evidence real?".

## Persuasion plan
**Site type:** info product with a SaaS-like delivery · **Conversion action:** email for free sample, then buy ·
**Traffic awareness:** problem/solution aware (CP-003, CP-004) · **Sophistication:** stage 3–4 (CP-009, CP-010)

### Page sequence (shared by all six variants)
| # | Section | Job | Techniques (ID · grade) | Asset | Status |
|---|---|---|---|---|---|
| 1 | Pre-headline / announcement | Qualify, state the real deadline | CP-078 · C, AT-005 · B, SC-050 · B | Real beta end date | to confirm |
| 2 | Hero | Promise + mechanism + first small step | CP-016 · C, CP-013 · C, AU-013 · B, IP-002 · A, FD-076 · B | — | ready |
| 3 | Quick proof under the CTA | Rating with count, people like you | SP-017 · A, SP-039 · B, SP-016 · B | Trustpilot score, member count | **simulated** |
| 4 | Product shot (live) | Show the real thing, try before buying | AT-020 · B, RR-014 · B | Live layouts | ready |
| 5 | Logos | Category proof | SP-001 · B | Customer logos with permission | **simulated** |
| 6 | Problem | Name the false remedies, admit limits | EM-009 · C, AU-019 · A, CP-087 · D | — | ready |
| 7 | Mechanism | Layout · rule · evidence | CP-013 · C, AU-021 · A | Real counts | ready |
| 8 | Fascinations | Curiosity on what is learned | CP-049 · C | — | ready |
| 9 | Numbers | Specific, dated | AU-013 · B, SP-007 · B | Activation time, reported lift, members | **simulated** |
| 10 | Reviews + distribution | Objection → result, one flaw | SP-035 · C, SP-059 · B, AU-018 · B | 6 named testimonials, distribution | **simulated** |
| 11 | Founder | Authority with a face | AU-001 · B, SP-043 · B, EM-008 · D | Jacopo facts and photo | ready |
| 12 | Comparison | Anchor against agency audit | AF-011 · B, PR-001 · B | Agency price range | to verify |
| 13 | Offer | Stack, then price | PR-080 · B, PR-069 · C, PR-071 · C, IP-005 · B | Component values | to confirm |
| 14 | Price | Anchor, charm, per day, instalments | PR-001 · B, PR-013 · A, PR-025 · B, PR-047 · B | — | ready |
| 15 | Urgency | Real deadline + capacity + reason | SC-050 · B, SC-012 · B, SC-023 · B, SC-031 · C | Seats count, teardown capacity | **simulated counts** |
| 16 | Guarantee | Named, 60 days, near CTA | RR-010 · A, RR-016 · C | — | ready |
| 17 | Fit | For / not for | CP-079 · C | — | ready |
| 18 | FAQ | Answer the real objections | CP-075 · D | — | ready |
| 19 | Close + P.S. | Repeat the small step, restate the deadline | IP-002 · A, CP-069 · C | — | ready |

### Funnel (built in `landing/kit.js`, simulated end to end)
| Stage | Techniques (ID) | Notes |
|---|---|---|
| Email capture with reason | IP-002, FD-076 | Inline validation on blur, error says how to fix it |
| Quiz entry (L4) | IP-016, PE-016, PE-018 | 3 tap-only questions, result before the email |
| Checkout, 3 steps | IP-002, AF-010 | Email first, plan, payment; progress shown |
| Order bump (Copy Pack €29) | PC-003 · D | One bump, not pre-ticked |
| Thank-you page | PC (next steps) | Three ordered next actions, teardown request |
| Sticky mobile CTA | CTA rules | Appears after the hero |
| Exit intent (desktop, once) | RC | Offers the free sample, plain-text decline, no confirmshaming |
| Purchase toast | SP-001 | Max 3 per session, closable, **must be fed by real purchases** |
| Deadline enforcement | SC-050 step 7 | After 1 Dec the countdown and founding price disappear automatically |

### Simulated, to replace before launch
Everything with `sim: true` in `landing/data.js` is outlined by the yellow badge on each page:
rating 4.8 / 312 on Trustpilot and its distribution, 2,140 members and the growth line, the three stats,
six testimonials (names, roles, companies, results), six customer logos, seat counter (212/300),
teardowns taken (37/50), the purchase toast feed. Set `SIMULATED: false` only when each item is real.

### Not used, and why
- Evergreen per-user countdown (SC-017 · D): the deadline is real and global instead.
- Fake activity, resetting timers, confirmshaming (DP branch): catalogued as dark patterns; they would contradict
  the product's own "dark-pattern line".
- Stock indicator (SC-019): a digital library has no stock; capacity is real only for the founder teardowns.

### First tests
| Hypothesis | Variant | Metric | Based on |
|---|---|---|---|
| A quiz hero beats a static hero for cold social traffic | L4 vs L1 | email rate | IP-016 · C |
| The long letter converts better for buyers than the short page | L3 vs L2 | purchase rate | FD-002 ELM, PR-080 · B |
| Showing the price in the hero lowers email rate but raises buyer quality | price chip vs none | purchase per visitor | PR-080 · B |
| Named guarantee beats plain "60-day refund" | RR-016 vs plain | checkout start | RR-016 · C |
| Bump at €29 vs €19 | price | bump take rate × AOV | PC-003 · D |
