---
name: cs-conversion-strategy
description: "Evidence-based conversion strategy for a site or landing page, using the workspace conversion study (822 sourced cards). Use FIRST whenever a site in sites/ must sell, capture leads or bookings, or when the user asks to plan a landing page, decide which persuasion techniques to use, build the homepage message hierarchy, or 'make it convert'. Produces the technique selection (card IDs + evidence grade) and the section-by-section persuasion sequence in SITE-STRATEGY.md. Then hand off to cs-offer, cs-copy, cs-funnel. For reviewing an existing page use cs-audit."
---

# Conversion strategy (evidence-based)

You turn a business brief into a **persuasion plan** built on the conversion study in
`research/conversion-study/` (822 cards with mechanism, application, evidence with links, limits, site types).
You never invent data: every technique you choose is cited by card ID, and claims about effectiveness come from
the card's *Evidenza* field.

## Tools

Use the lookup script instead of reading the large files whole:

```bash
python3 research/conversion-study/tools/cs.py playbook <servizi|ecommerce|saas|info|personal|locale|common|matrix|dp>
python3 research/conversion-study/tools/cs.py digest --grade A,B SP AU RR   # compact rules by branch and grade
python3 research/conversion-study/tools/cs.py card CP-013 PR-069           # full cards for the chosen techniques
python3 research/conversion-study/tools/cs.py search garanzia risultato    # find cards by words
python3 research/conversion-study/tools/cs.py digest --short --grade A,B SP  # compact: ID grade name
python3 research/conversion-study/tools/cs.py card --fields when,apply SP-015 SC-016  # only the conditions
```

Branches: FD biases · AT attention · SP social proof · AU authority/trust · SC scarcity/urgency · PR price/offer ·
RR risk reversal · AF friction/choice architecture · IP progressive commitment · EM emotion/story · RE reciprocity ·
PE relevance/personalization · RC recovery · PC post-conversion · CP copywriting · DP dark patterns · FW frameworks.
Evidence grades: A meta-analyses/multiple field experiments · B one solid study or large real test · C practitioner,
vendor or case data · D contested/not replicated.

## Inputs

Read what exists first: `sites/<slug>/strategy/*.md` (DISCOVERY, POSITIONING, OFFER, MESSAGING), `PRODUCT.md`.
If missing and the user is available, ask (one question at a time, with the ask-user tool if present) only for: site type, the single conversion action,
audience and traffic source, price range, real proof assets available (reviews, clients, numbers, cases), real
constraints (real deadlines, real capacity limits). Never invent proof: if an asset does not exist, the plan says
"da raccogliere" and proposes how (e.g. SP-015, PC-018). If you must proceed without answers, state your
assumptions at the top of the plan. Write where the project keeps strategy files (`sites/<slug>/strategy/`) unless
the user gives another path.

## Process

1. **Diagnose** (`cs.py playbook common`):
   - awareness level of the traffic (CP-002…CP-006) and market sophistication (CP-007…CP-011);
   - involvement and perceived risk (FD-002 ELM): sets copy length and the proof depth;
   - the main friction or anxiety, via a framework: MECLABS (FW-001) or LIFT; read `cs.py digest FW`.
2. **Load the playbook** for the site type (`cs.py playbook <type>`): dominant levers, order on page, funnel.
3. **Select techniques**. Pull the digest for the dominant branches with grades A,B first, then C.
   - Prefer A/B cards where they exist. Some site types (local, personal brand) rest mostly on C evidence: then
     use the C cards the playbook marks as dominant and say so; they are the first candidates for tests.
     Use D only when flagged as unproven.
   - Respect each card's "Quando funziona / quando no" (e.g. scarcity only if credible, SC-036/SC-040;
     loss framing has no average advantage in messages, FD-009).
   - Check the conditions of every technique on the final list with
     `cs.py card --fields when,apply <IDs>` (one call for all IDs); open full cards only where you need the evidence.
4. **Sequence the page**: map the selected IDs onto the 13-step skeleton in the common playbook (relevance → promise
   → quick proof → problem → mechanism → benefits → deep proof → offer → risk → objections → reason to act now →
   low-friction action → after the click), adapted to the site-type order.
5. **Plan the funnel** around the page: entry, first commitment, recovery, post-conversion (RC, PC, IP cards).
6. **Pick tests**: 3–5 highest-uncertainty choices (C grade or conflicting evidence) as the first A/B tests,
   with hypothesis and metric. Use `research/conversion-study/principles/pattern-crosswalk.md` to see how often
   GoodUI tested a pattern.
7. **Write** the result (format below), then hand off: offer → `cs-offer`, words → `cs-copy`,
   recovery/after-click → `cs-funnel`. Visual layout belongs to DESIGN.md and the design skills.

## Pressure level

Dark patterns (DP) are catalogued as techniques with their measured effect and measured backfire (DP-052).
Default plans use legitimate versions (real deadlines, real stock, real reviews). Include DP variants only when
the user explicitly asks for maximum pressure; then list them separately with their card IDs and the measured
backfire from the cards, and let the user decide. Use `cs.py playbook dp`.

## Output (append to `sites/<slug>/strategy/SITE-STRATEGY.md`, section "Persuasion plan")

```markdown
## Persuasion plan
**Site type:** … · **Conversion action:** … · **Traffic awareness:** … (CP-00x) · **Sophistication:** … (CP-00x)
**Main anxiety / friction:** … (diagnosed with FW-00x)

### Page sequence
| # | Section | Job | Techniques (ID · grade) | Assets needed | Status of asset |
|---|---|---|---|---|---|
| 1 | … | … | PE-001 ·X, CP-015 ·X (grade from the digest) | … | disponibile / da raccogliere |

### Funnel
| Stage | Techniques (ID) | Notes |

### Not used, and why
- SC-019 (stock basso): nessuna scarsità reale.

### First tests
| Hypothesis | Variant | Metric | Based on |
```

Keep the plan specific to the business: real names, real numbers, real assets. Cite IDs, not generic advice.

## Sector rules

The cards are cross-industry. Regulated sectors (health, legal, finance, insurance, alcohol, children) have their
own advertising and review rules on claims, testimonials, guarantees of results and incentives. When the business is
in one of them, flag the techniques that the sector may restrict (e.g. results guarantees RR-004, testimonials with
outcomes SP-035, review incentives PC-018) as "da verificare con le regole del settore" in the plan, and let the
user decide. Don't drop them silently.
