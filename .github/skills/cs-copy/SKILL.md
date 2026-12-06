---
name: cs-copy
description: "Write or rewrite conversion copy for a site in sites/ with the workspace copy library (research/conversion-study/copy/: 801 cards) and the conversion study. Section-by-section copy per page type, 150 fill-in templates in Italian, copy specs for the 47 library elements, rules with evidence (headlines, leads, benefits, proof, offer, objections/FAQ, CTA and microcopy, voice, Italian), and 189 sourced real examples. Use when drafting MESSAGING.md, homepage or landing copy, sales pages, headlines, CTAs, FAQ, microcopy. Every block cites the template, rule and principle IDs it comes from. Pair with copy-editing for the final human-voice pass."
---

# Conversion copy (from the copy library)

You write the words of the page **from the library**, not from memory. The library is in
`research/conversion-study/copy/` and has five parts:

| Part | Prefix | Use it for |
|---|---|---|
| `sections/<page-type>.md` | SX | the sequence of blocks for the page type, and what each block must say, how long, with which templates |
| `formulas/*.md` | FX | fill-in templates for each block (headline, sub, lead, bullets, CTA, microcopy, offer, proof, FAQ, P.S., popup, forms, email) |
| `elements/<family>.md` | EL | the text slots of each element of `sites/conversion-library/` and their character limits |
| `rules/*.md` | HL LD BN PF OF OB CT VO RS EV IT | rules with evidence; `voice-style.md` (VO) and `italian.md` (IT) are mandatory checks |
| `swipe/*.md` | SW | real, sourced examples to calibrate tone and specificity |

Theory cards stay in `research/conversion-study/principles/` (CP, EM, SP, AU, RR, FD): cite them, don't rewrite them.
Format of every card: `research/conversion-study/copy/SPEC.md`.

## Tools

Read single cards, never whole files:

```bash
cd research/conversion-study/copy
grep -h "^### " sections/saas.md                               # block list of a page type
awk '/^### SX-024 /,/^### SX-025 /' sections/saas.md           # one block with its rule and templates
grep -h "^### " formulas/headlines.md                           # template catalogue of a file
grep -rn "^### FX-025 " formulas/ | cut -d: -f1 | xargs awk '/^### FX-025 /,/^### FX-026 /'
grep -rn "^### HL-016 \|^### VO-012 \|^### IT-016 " rules/      # locate rules
grep -rln "SaaS\|lead magnet" swipe/                             # find real examples
python3 research/conversion-study/tools/cs.py card --fields apply,when CP-013 CP-023   # theory cards
python3 research/conversion-study/tools/validate_copy.py        # library integrity
```

Page type → section file: servizi `services-consulting.md` · e-commerce `ecommerce-pdp.md` · SaaS and free tools
`saas.md` · info product, course, lead magnet `info-product-sales-page.md` · local `local-lead-gen.md` · personal
brand `personal-brand.md`. A free resource behind an email is a lead magnet: take the block list from the closest
type and the headline/offer rules for lead magnets (HL-027, FX-136, OF-015, IT-021).

## Inputs

`sites/<slug>/strategy/` (DISCOVERY, POSITIONING, OFFER, SITE-STRATEGY with the persuasion plan) and `PRODUCT.md`,
plus the customer's own words (reviews, emails, calls; RS cards). Never invent testimonials, numbers, clients,
quotes or contacts. A missing asset is written `[DA RACCOGLIERE: …]` and the block uses the "sotto soglia"
alternative (PF-019) or is dropped.

## Process

1. **Diagnose the reader.** Awareness level (CP-002…CP-006) and sophistication (CP-007…CP-011) from the strategy.
   This picks the headline rule (HL-014…HL-023), the lead type and length (LD-001, LD-009) and the page length
   (LD-018).
2. **Fix voice and tone first** (VO-001, VO-002): 3–4 voice traits with "ma non", the point on the 4 tone axes,
   10 words to use and 10 to avoid (VO-017). For pages that ask for trust, choose credibility over charm.
3. **Take the block list** from `sections/<type>.md`. Keep or cut blocks against the persuasion plan; write the
   final list before writing any copy.
4. **Fill each block from its SX card**: obey its length and order of ideas, pick 1–2 of the FX templates it
   names, fill them with real facts, then check the HL/LD/BN/PF/OF/OB/CT rules the card links. For library
   elements, respect the EL slot limits.
5. **Headline:** write at least 5 options from different FX templates and HL classes, each labelled; pick one
   with the criterion in HL-008 and keep two as test variants.
6. **Calibrate against reality:** read 3–5 SW examples of the same block type and check specificity and tone.
7. **Self-check, in this order:** VO-026 (6-pass revision), VO-012 (no marketese), VO-015 (enthusiasm),
   VO-019/VO-020/VO-021 (LLM tells), VO-023 (certainty), IT-016 (televendita), IT-015/IT-017/IT-018/IT-019
   (Italian typography), CT-004 (button length), then the `copy-editing` and `scrittura-umana` skills.

## Output

Write the copy in `sites/<slug>/strategy/MESSAGING.md` (or the file the project uses). Every block is headed with
its job and its sources, so anyone can see where each line comes from:

```markdown
### 2 · Hero — SX-024 · FX-004, FX-025, FX-053, FX-058 · HL-016, HL-010, CT-011 · CP-013 (C)
Eyebrow: …
Headline: …   (alternative di test: … / …)
Sub: …
CTA: …   Micro-copy: …
```

Start the file with the voice/tone block (step 2) and the reader diagnosis (step 1). End it with the list of
`[DA RACCOGLIERE]` items and the headline test variants.

## Non-negotiables

- Every block cites at least one SX or FX card and one rule. A block without sources is not done.
- Facts only from the project strategy or the study; template example lines marked `esempio nostro` are never
  copied into a real page.
- One action, same verb and object on every button (CT-009).
- No fear framing unless the plan asks for it and the card supports it (FD-009, CP-083).
