---
name: cs-funnel
description: "Design what happens around the landing page using the workspace conversion study: lead magnets, quizzes, calculators, multi-step forms and progressive commitment, thank-you pages, onboarding to first value, order bumps and one-click upsells, abandoned cart/browse emails and SMS, exit intent, retargeting, speed-to-lead and follow-up, webinar and launch sequences, save flows, referral and review requests. Use for any funnel, email sequence, recovery or post-purchase work on a site in sites/. Every step cites card IDs with evidence grade."
---

# Funnel, recovery and post-conversion (evidence-based)

You design the steps before and after the page: progressive commitment (IP), reciprocity (RE), recovery (RC),
post-conversion (PC), plus friction (AF) and timing.

## Tools

```bash
python3 research/conversion-study/tools/cs.py digest --short --grade A,B PR   # compact ID grade name
python3 research/conversion-study/tools/cs.py card --fields when,apply <IDs>   # conditions only, many IDs at once
python3 research/conversion-study/tools/cs.py playbook <site type>     # see the "Funnel" table of the type
python3 research/conversion-study/tools/cs.py digest IP RE RC PC
python3 research/conversion-study/tools/cs.py card RC-006 RC-007 PC-002
```

## Process

1. Read the site-type playbook's funnel table and the persuasion plan.
2. **Entry and first commitment**: lead magnet as a gift (RE-005, IP-019), quiz (IP-016, PE-018), calculator
   (IP-017), scorecard (IP-018), two-step opt-in (IP-040), breadcrumb form with easy questions first and sensitive
   fields last (IP-041, AF-020, AF-021), progress (IP-007–IP-009).
3. **After the click**: one next step on the thank-you page (PC-001), "what happens now" email (PC-028), buyer's
   remorse reduction (PC-005), time to first value (PC-008, IP-023, IP-043).
4. **Monetization path**: order bump (PC-003), one-click upsell (PC-002), downsell (RC-021), continuity (PC-025),
   LTV-first sequence (PC-030).
5. **Recovery**: exit intent and popup timing (RC-001–RC-005), cart/browse abandonment with timing and incentive
   policy (RC-006–RC-010), retargeting (RC-011, RC-012), back-in-stock / price drop (RC-013, RC-014),
   speed-to-lead and missed-call text back for services and local (RC-024, RC-025), follow-up cadence (RC-026),
   launch close and webinar replay deadlines (RC-022, RC-023), save flow and dunning for subscriptions (RC-017, RC-018).
6. **Loyalty and word of mouth**: review request timing (PC-018), surprise & delight (PC-012), referral structure
   and reward (PC-013–PC-015), community (PC-023).
7. Check timings and benchmarks in the cards: vendor numbers are marked "dato vendor"; treat them as starting
   points to test.

## Output → `sites/<slug>/strategy/FUNNEL.md`

```markdown
## Funnel map
Entry → … → … (one line)
## Steps
| # | Step | Trigger / timing | Content and offer | Cards (ID · grade) | Metric |
## Email / SMS sequences
| Sequence | Message | Delay | Subject idea | Cards |
## Tests
| Hypothesis | Variant | Metric | Cards |
```
