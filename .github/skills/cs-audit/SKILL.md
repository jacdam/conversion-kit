---
name: cs-audit
description: "Evidence-based conversion audit of an existing landing page, site or funnel (a URL, a page in sites/, screenshots or pasted copy), using the workspace conversion study and its frameworks (MECLABS, LIFT, Fogg, Value Equation). Use when the user asks to audit, review, critique or score a page for conversion, find why it does not convert, compare with a competitor, or prepare a CRO report for a client. Produces a prioritized fix list where every finding cites card IDs and evidence grades, plus a test plan. Visual/UI issues are flagged and routed to design skills."
---

# Conversion audit (evidence-based)

You audit a page the way a CRO consultant would, but every finding is backed by a card of the conversion study.
The output is a client-ready report.

## Tools

```bash
python3 research/conversion-study/tools/cs.py digest --short --grade A,B PR   # compact ID grade name
python3 research/conversion-study/tools/cs.py card --fields when,apply <IDs>   # conditions only, many IDs at once
python3 research/conversion-study/tools/cs.py digest FW                 # frameworks for the diagnosis
python3 research/conversion-study/tools/cs.py playbook <site type>      # what a strong page of this type does
python3 research/conversion-study/tools/cs.py digest --grade A,B SP AU RR PR AF
python3 research/conversion-study/tools/cs.py card <IDs>
```

## Inputs

A URL (open it with the browser tools: screenshots at 1440×900 and 390×844, plus the page text), or a local page,
or copy/screenshots. Ask for: site type, the page's single goal, traffic source, and analytics if available
(conversion rate, drop-off points). Without data, findings are hypotheses: say so.

## Process

1. **Context**: identify site type, goal, traffic awareness (CP-002…CP-006).
2. **Framework pass**: score the page with MECLABS C = 4m + 3v + 2(i − f) − 2a (FW-001) and LIFT (value
   proposition, relevance, clarity, anxiety, distraction, urgency). For each factor 1–5 with one-line evidence
   from the page.
3. **Playbook pass**: compare the page with the site-type playbook (`cs.py playbook <type>`), section by section:
   what is present, missing, weak, out of order.
4. **Branch checklist**: for each relevant branch pull the digest (A/B first) and check each rule against the page.
   Typical high-yield checks:
   - relevance and message match (PE-001…PE-003);
   - clarity of the promise (CP-015, CP-026);
   - proof near the claim (SP-046, SP-034, SP-035, AU-013);
   - offer strength (PR-065) and price framing (PR-001, PR-008, PR-010, PR-079);
   - risk reversal at the CTA (RR-002…RR-010, RR-029);
   - friction (AF-013, AF-018, AF-021, AF-022, AF-041);
   - credible reason to act now (SC-036 credibility, SC-016/SC-017);
   - recovery and after-click (RC-001, RC-006, PC-001).
5. **Dark pattern scan**: list any DP techniques in use (DP-010…DP-045) with the measured backfire from their cards
   (DP-052), neutrally, as information for the client.
6. **Prioritize**: Impact (H/M/L, from the factor weight in MECLABS and the evidence grade) × Effort (H/M/L).
   A/B-graded findings with low effort first. Grade-C findings become tests, not mandates.
7. **Test plan**: top 5 tests with hypothesis, variant, metric, and expected direction (never invent expected lift %).

## Output → `sites/<slug>/audit/AUDIT-<date>.md` (or a file the user names)

```markdown
# Audit di conversione · <page> · <date>
## Sintesi (5 righe)
## Punteggi
| Fattore (MECLABS/LIFT) | Voto 1–5 | Evidenza dalla pagina |
## Problemi e correzioni (ordinati per priorità)
| # | Problema | Correzione | Schede (ID · evidenza) | Impatto | Sforzo |
## Cosa funziona già
## Dark pattern rilevati
## Piano di test
| Ipotesi | Variante | Metrica | Schede |
## Note di design → da passare a design/ (layout, gerarchia, bottoni)
```

Write in the user's language (Italian by default). Be specific: quote the page's actual headline, CTA, numbers.
