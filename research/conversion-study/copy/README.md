# Studio sul copy (`copy/`)

Terzo strato dello studio sulla conversione, dopo [principles/](../principles/) (822 schede: cosa funziona) e
[design/](../design/) (243 regole: dove e come sta nella pagina). Qui si decide **quali parole, esattamente**: chi
scrive una landing in italiano apre un file e compila ogni blocco (headline, sub, bullet, CTA, micro-copy,
testimonial, FAQ, garanzia, P.S., popup, errori dei form, email).

Formato, prefissi e regole di evidenza: [SPEC.md](./SPEC.md). Controllo automatico:
`python3 research/conversion-study/tools/validate_copy.py` (stato attuale: **801 schede in 40 file, 0 ID duplicati,
0 problemi**). Evidenza: FORTE · PRACTITIONER · CONVENZIONE · MITO. Le righe scritte da noi sono marcate
`esempio nostro`; le tecniche di pressione e i dark pattern sono marcati `DP`.

## Come si usa

1. Tipo di pagina → [sections/](./sections/): la sequenza di sezioni, cosa dire in ognuna, quanto, con quali template.
2. Blocco → [formulas/](./formulas/): i template FX da compilare.
3. Componente della libreria (`sites/conversion-library/`) → [elements/](./elements/): cosa scrivere in ogni slot di testo.
4. Dubbio su una scelta → [rules/](./rules/) (regole con evidenza) e [rules/italian.md](./rules/italian.md) per la resa in italiano.
5. Ispirazione verificata → [swipe/](./swipe/).

## Indice

### Regole (`rules/`, 346 schede)

Indice dettagliato in [rules/README.md](./rules/README.md).

| File | Prefisso | Schede |
|---|---|---|
| [headlines.md](./rules/headlines.md) | HL | 45 |
| [leads-body.md](./rules/leads-body.md) | LD | 28 |
| [benefits-bullets.md](./rules/benefits-bullets.md) | BN | 30 |
| [proof-copy.md](./rules/proof-copy.md) | PF | 30 |
| [offer-price-copy.md](./rules/offer-price-copy.md) | OF | 34 |
| [objections-faq.md](./rules/objections-faq.md) | OB | 24 |
| [cta-microcopy.md](./rules/cta-microcopy.md) | CT | 33 |
| [voice-style.md](./rules/voice-style.md) | VO | 30 |
| [research-voc.md](./rules/research-voc.md) | RS | 19 |
| [evidence-on-words.md](./rules/evidence-on-words.md) | EV | 38 |
| [italian.md](./rules/italian.md) | IT | 35: tu, voi e Lei per settore, espansione dell'italiano, CTA, resa delle formule americane, tipografia e formati, prezzi e IVA, burocratese, Gulpease, recensioni, linguaggio inclusivo, autori italiani |

### Formule (`formulas/`, 150 template FX-001…FX-150)

| File | ID | Schede |
|---|---|---|
| [headlines.md](./formulas/headlines.md) | FX-001…024 | 24: per livello di consapevolezza, classi classiche, eyebrow, SaaS, locale |
| [subheads-leads.md](./formulas/subheads-leads.md) | FX-025…038 | 14: sub, i sei lead, PAS, BAB, transizioni, future pacing |
| [bullets-benefits.md](./formulas/bullets-benefits.md) | FX-039…052 | 14: da feature a beneficio, fascination, bullet "senza", per chi, sensoriali |
| [cta-microcopy.md](./formulas/cta-microcopy.md) | FX-053…072 | 20: verbi e oggetti, prima persona, stadi, micro-copy, label, errori, stati, thank-you |
| [offer-guarantee-urgency.md](./formulas/offer-guarantee-urgency.md) | FX-073…092 | 20: nome dell'offerta, stack, prezzo, bonus, garanzie, scadenze, scarsità, DP, rate, bump, upsell |
| [proof-testimonials.md](./formulas/proof-testimonials.md) | FX-093…108 | 16: richiesta e intervista testimonial, casi studio, rating, contatori, loghi, stampa, recensioni |
| [faq-objections.md](./formulas/faq-objections.md) | FX-109…120 | 12: risposta FAQ, obiezioni tipiche, per chi è, damaging admission |
| [ps-closing.md](./formulas/ps-closing.md) | FX-121…130 | 10: P.S., P.P.S., chiusure, CTA finale, BYAF |
| [popups-forms-email.md](./formulas/popups-forms-email.md) | FX-131…150 | 20: popup, exit intent, rifiuto e confirmshaming (DP), lead magnet, quiz, multi-step, email, SMS, barre |

### Sezioni per tipo di pagina (`sections/`, 69 schede SX)

Ogni file segue la sequenza del blueprint in [design/blueprints/](../design/blueprints/) e chiude con una **pagina
d'esempio completa** in italiano (attività inventata, dati reali da inserire nei `[segnaposto]`).

| File | ID | Esempio |
|---|---|---|
| [services-consulting.md](./sections/services-consulting.md) | SX-001…012 | studio di controllo di gestione |
| [ecommerce-pdp.md](./sections/ecommerce-pdp.md) | SX-013…023 | padella in ferro |
| [saas.md](./sections/saas.md) | SX-024…036 | software per commercialisti |
| [info-product-sales-page.md](./sections/info-product-sales-page.md) | SX-037…049 | programma per traduttori |
| [local-lead-gen.md](./sections/local-lead-gen.md) | SX-050…059 | idraulico a Bologna |
| [personal-brand.md](./sections/personal-brand.md) | SX-060…069 | consulente prezzi per studi tecnici |

### Elementi della libreria (`elements/`, 47 schede EL, una per elemento di `elements/manifest.js`)

Per ogni elemento: gli slot di testo con il limite in caratteri pensato per l'italiano, le formule per ogni slot, le
varianti per livello di pressione (bassa, media, alta) e la versione `DP` con effetto e backfire.

| File | ID |
|---|---|
| [reviews.md](./elements/reviews.md) | EL-001…006 |
| [people-proof.md](./elements/people-proof.md) | EL-007…012 |
| [signals.md](./elements/signals.md) | EL-013…018 |
| [cta.md](./elements/cta.md) | EL-019…023 |
| [urgency.md](./elements/urgency.md) | EL-024…030 |
| [trust.md](./elements/trust.md) | EL-031…037 |
| [offer.md](./elements/offer.md) | EL-038…042 |
| [capture.md](./elements/capture.md) | EL-043…047 |

### Swipe file (`swipe/`, 189 voci SW, 36 italiane)

Testo verbatim (≤ 60 parole), fonte aperta (pagina viva, Wayback con data, archivio), regole che mostra.

| File | ID | Voci |
|---|---|---|
| [headlines.md](./swipe/headlines.md) | SW-001…049 | 49 |
| [leads.md](./swipe/leads.md) | SW-050…078 | 29 |
| [guarantees.md](./swipe/guarantees.md) | SW-079…108 | 30 |
| [ctas.md](./swipe/ctas.md) | SW-109…139 | 31 |
| [ps.md](./swipe/ps.md) | SW-140…154 | 15 |
| [pages.md](./swipe/pages.md) | SW-155…189 | 35 |

### Fonti (`sources/`)

- [rules.md](./sources/rules.md): fonti delle regole HL…EV (314 uniche).
- [applied.md](./sources/applied.md): fonti di italiano, formule, sezioni, elementi e swipe (315 uniche, 268
  verificate aprendo la pagina; le altre sono riportate da fonti dello studio o segnate "non trovata").

## Conteggi

| Gruppo | Schede |
|---|---|
| Regole (HL…EV + IT) | 346 |
| Formule FX | 150 |
| Sezioni SX | 69 |
| Elementi EL | 47 |
| Swipe SW | 189 |
| **Totale** | **801** |

## Resoconto (parte applicativa)

- Il catalogo FX è stato fissato prima della scrittura, così sezioni ed elementi citano gli stessi template. Tutti
  gli ID citati in `formulas/`, `sections/`, `elements/`, `swipe/` e `italian.md` esistono. Le regole HL…EV sono
  collegate per ID reale: 625 segnaposto sostituiti scheda per scheda.
- Ogni numero ha una fonte con link aperto o libro e capitolo. Nelle schede EL i numeri vengono dai riferimenti
  della libreria, già verificati, e sono marcati "riportato da".
- Le differenze trovate rispetto a `design/` sono segnalate nelle schede SX e non sono state corrette lì:
  - Unbounce SaaS: oggi la pagina dà 12,9% contro 2,1%; il blueprint riporta 11,1% contro 5,3%.
  - Baymard sulle product page: 49%; il blueprint riporta 48% desktop e 38% mobile.
- Correzione rispetto ai riferimenti: GoodUI #57 ("Maybe later") fa perdere il 27,8% dei clic sui sì; il −14,4%
  sulle iscrizioni non è significativo.
- Lacune note:
  - Non abbiamo trovato test A/B italiani su tu/Lei, imperativo/infinito, anglicismi o schwa: le schede IT relative
    sono CONVENZIONE.
  - Nessun P.S. italiano verificabile.
  - Pasquale Barbella è citato solo per bibliografia.
  - Pagine non leggibili: Trustpilot, Booking, Decathlon, Unieuro, Bombas.
