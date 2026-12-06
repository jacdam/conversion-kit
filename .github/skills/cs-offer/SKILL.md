---
name: cs-offer
description: "Build or fix the offer and the price presentation of a site using the workspace conversion study: value equation, offer stack, bonuses, naming, tiers and plan architecture, anchoring, decoy, price format, payment plans, guarantees and risk reversal, real urgency and scarcity. Use when the user works on OFFER.md, pricing, packages, a pricing page, a guarantee, bonuses or deadlines for a site in sites/. Every choice is cited by card ID with its evidence grade. Runs after cs-conversion-strategy; for generic offer theory the 'offers' and 'pricing' skills are secondary references."
---

# Offer and price (evidence-based)

You design **what is sold and how its price is framed**, using the conversion study cards in branches
PR (price/offer), RR (risk reversal), SC (scarcity/urgency), plus FD price biases.

## Tools

```bash
python3 research/conversion-study/tools/cs.py digest --short --grade A,B PR   # compact ID grade name
python3 research/conversion-study/tools/cs.py card --fields when,apply <IDs>   # conditions only, many IDs at once
python3 research/conversion-study/tools/cs.py digest PR RR SC          # all rules, with grades
python3 research/conversion-study/tools/cs.py digest --grade A,B PR    # strongest evidence only
python3 research/conversion-study/tools/cs.py card PR-065 PR-069 RR-003
python3 research/conversion-study/tools/cs.py playbook <site type>     # offer levers per site type
```

## Inputs

`sites/<slug>/strategy/` files and the persuasion plan from `cs-conversion-strategy` if present. Ask only for what is
missing: what is delivered, to whom, outcome and time to outcome, delivery capacity, cost floor and current price,
competitors' prices, real proof, real limits (capacity, dates). Never invent bonuses' value, scarcity or prices.

## Process

1. **Value first** (PR-065 Value Equation): raise dream outcome and perceived likelihood (proof, guarantee),
   cut time delay and effort. List customer obstacles and turn each into an offer component (PR-068).
2. **Structure**: choose packaging by site type:
   - services: productized fixed-price packages (PR-063), DIY/DWY/DFY tiers (PR-077), pilot (PR-061, RR-021),
     retainer vs project (PR-062);
   - SaaS: plan architecture (PR-008, PR-005, PR-007, PR-009, PR-010, PR-085, PR-087), trial model (PR-033–PR-035, RR-018);
   - info product: stack and bonuses (PR-069, PR-071), value ladder (PR-075), tripwire and order bump (PR-076, PR-073);
   - e-commerce: bundles, quantity, promotions (PR-036–PR-041), free-shipping threshold (PR-031).
3. **Name it** (PR-070, CP-086).
4. **Frame the price**: anchor (PR-001, PR-081 cost of inaction), order of plans (PR-012), format (PR-013–PR-021),
   temporal reframing (PR-025), payment plans (PR-047, PR-048), "show price vs contact us" (PR-079), when to reveal
   the price on long pages (PR-080).
5. **Remove risk**: choose the guarantee type from RR-002…RR-009, give it a name (RR-016) and a duration (RR-010),
   and add reassurance microcopy at the CTA (RR-029). Build the buyer-risk matrix (RR-037).
6. **Reason to act now**: only real limits — deadline (SC-016), evergreen per-user deadline (SC-017), fast-action
   bonus (SC-031), capacity (SC-023, SC-025), early bird (SC-033), announced price increase (SC-042/PR-053).
   Check credibility conditions (SC-036, SC-038, SC-040). Each limit needs a stated reason (FD-076, SC-014).
7. Check the conditions of every final choice in one call: `cs.py card --fields when,apply <IDs>`.

## Pressure level

Default: legitimate versions only. If the user asks for maximum pressure, list the DP variants separately
(DP-010, DP-011, DP-016, DP-034, DP-035, DP-037, DP-040…) with the measured effect and backfire from their cards.

## Output → `sites/<slug>/strategy/OFFER.md`

```markdown
## Offer
**Name:** … (PR-070) · **Promise:** outcome + time + for whom (PR-065)
### Components (obstacle → solution)
| Obstacle | Component | Value framing | Card |
### Packages / plans
| Plan | For whom | Includes | Price | Anchor/role (decoy, recommended…) | Cards |
### Price presentation
- Anchor: … (PR-001) · Order: … (PR-012) · Format: … (PR-0xx) · Payment plan: … (PR-048)
### Risk reversal
- Guarantee: name, terms, duration (RR-0xx) · Microcopy at CTA (RR-029)
### Reason to act now
- Real limit + stated reason (SC-0xx)
### To test
| Hypothesis | Variant | Metric | Card |
```
