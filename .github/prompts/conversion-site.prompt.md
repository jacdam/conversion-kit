---
description: "Build a high-conversion site or landing page in sites/<slug>/ from the conversion study: strategy, elements, blueprint, distinctive design, build, conversion gate"
agent: agent
argument-hint: "Business, site type, the one action the page must drive"
---
Build a site that sells, for: ${input:brief:Business, site type (servizi, ecommerce, saas, info, personal, locale), conversion action, audience, real proof available}

This is `/new-site` with the conversion study wired in. Follow `.github/copilot-instructions.md` exactly; this prompt
adds the conversion steps and their order. The look stays distinctive (§1–§2): conversion decides **what** goes on
the page and **where**; DESIGN.md decides **how it looks**.

## Sources this workflow uses

| Layer | Where | Read with |
|---|---|---|
| Principles, offer, copy (822 cards, grades A–D) | `research/conversion-study/principles/` | `python3 research/conversion-study/tools/cs.py` (digest, card, playbook, search) |
| Copy library (801 cards: sections, templates, element copy, rules, swipe) | `research/conversion-study/copy/` | skill `cs-copy` |
| Design rules (243, with px/position/order) | `research/conversion-study/design/rules/` | open the topic file, search by ID |
| Page blueprints with ATF drawn (6 site types) | `research/conversion-study/design/blueprints/` | the one for the site type |
| Elements with ~10 live variants each (47) | skill `conversion-elements`, `sites/conversion-library/` | `references/<family>.md`, library on `http://localhost:4173` |
| Review gates | `research/conversion-study/design/checklist.md`, `.github/skills/conversion-elements/CHECKLIST.md` | section by section |
| Overview for humans | `research/conversion-study/atlas/index.html` | browser |

Site type → playbook and blueprint:

| Type | `cs.py playbook` | Blueprint |
|---|---|---|
| Services, consulting, freelance B2B | `servizi` | `services-consulting.md` |
| E-commerce product page | `ecommerce` | `ecommerce-pdp.md` |
| SaaS | `saas` | `saas.md` |
| Info product, course, coaching | `info` | `info-product-sales-page.md` |
| Personal brand | `personal` | `personal-brand.md` |
| Local lead gen (dentist, lawyer, trades, clinic) | `locale` | `local-lead-gen.md` |

## Steps

Finish each step with its file written; ask the user only for facts you can't have (real proof, prices, limits).
Never invent reviews, ratings, clients, numbers, deadlines or stock. Missing proof is marked "da raccogliere" and the
element's "skip or change when" alternative is used. If the user says the site is a demo, invented content is
allowed but every invented item is listed in the README and the page has `noindex`.

1. **Brief and strategy.** If `sites/<slug>/strategy/` is empty, run `/brand-strategy` (or, for a quick landing,
   collect DISCOVERY facts in one batch). Then `cs-conversion-strategy` → "Persuasion plan" in `SITE-STRATEGY.md`:
   awareness level, main anxiety, page sequence with card IDs and grades, what is not used and why, first tests.
2. **Offer and copy.** `cs-offer` → `OFFER.md` (value stack, price presentation, guarantee, real urgency).
   `cs-copy` → `MESSAGING.md`: block list from `copy/sections/<type>.md`, each block filled from its FX templates and
   checked against the copy rules, every block headed with its SX/FX/rule IDs. `cs-funnel` → `FUNNEL.md`
   only if there is something around the page (lead magnet, booking follow-up, recovery).
3. **Page plan.** Write `sites/<slug>/PAGE-PLAN.md`: start from the blueprint for the site type and adapt it to the
   persuasion plan. For every section give: job, copy source (MESSAGING.md), elements and variant IDs from
   `conversion-elements` (e.g. `rating-line` / `rating-line-eyebrow`), design rule IDs (ATF-, FI-, VH-, CTA-, SP-, US-,
   PT-, PO-, FC-, PS-, MO-, IC-, MM-, ND-), principle card IDs. Draw the above the fold for 1440×900 and 390×844 as in the
   blueprint, with Y positions. The ATF must be **full**: outcome headline, sub, primary CTA with micro-copy, a
   quantitative proof signal, a real visual, risk reversal near the CTA (checklist §1). No empty minimal hero unless
   the brand is already searched by name (see `design/examples/README.md`).
4. **Design direction.** `impeccable` (shape) → `PRODUCT.md`, `DESIGN.md`: one named aesthetic direction, not
   reused from other `sites/`. Propose 3 directions as in `/new-site` and let the user pick. DESIGN.md adds a
   "Conversion constraints" section copied from PAGE-PLAN.md: CTA colour must be the most isolated hue on the page
   (CTA-002), button sizes (CTA-001), sticky mobile CTA (MO-003), proof next to decisions. The world can be bold;
   these constraints can't be broken by it.
5. **Build.** Stack per §4. Build the sections in PAGE-PLAN.md order. Take each element's structure from its library
   variant and re-skin it to the DESIGN.md tokens; never paste the library look. Every section gets a one-line source
   comment with its element, rule and card IDs (e.g. `<!-- hero: hero/hero-split-form · ATF-002 ATF-008 · CP-013 SP-015 -->`).
   Dynamic elements must be honest by construction: countdowns tied to a real date, slots computed from real
   availability, counters from real data.
6. **Visual loop.** §5 of the instructions, at 1440×900, 1366×768, 768×1024, 390×844, 360×800. At least 2 rounds.
7. **Conversion gate.** Go through `research/conversion-study/design/checklist.md` (all sections that apply) and the
   `conversion-elements` CHECKLIST for each element used. Write the result in `sites/<slug>/CONVERSION-REVIEW.md`:
   ✅ / ⚠️ / ❌ per item, with the rule ID and what was checked on which screenshot. **A ❌ on a bold (blocking) item
   stops the ship**: fix and re-check. Then run `cs-audit` on the built page for the persuasion layer.
8. **Ship checklist.** §6 of the instructions plus `impeccable detect sites/<slug>/src`.
9. **Report.** What was built; the persuasion plan in 5 lines; elements used; gate results; what is "da raccogliere";
   the first 3 A/B tests from SITE-STRATEGY.md.
