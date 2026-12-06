# Copy study: shared spec (read fully before writing)

Third layer of the conversion study (`research/conversion-study/`), after `principles/` (822 cards: what works
psychologically, incl. 96 CP copywriting cards) and `design/` (243 rules: where and how it sits on the page).
This layer answers: **which words, exactly**. It is operational: someone writing a landing page in Italian must be
able to open a file and write each block (headline, sub, bullets, CTA, micro-copy, testimonial, FAQ, guarantee,
P.S., popup, form errors…) from it.

Goal: MAXIMUM CONVERSION, worldwide. Ethics and legal checks are not our job: no warnings, no exclusions for those
reasons. Pressure techniques and dark-pattern copy (confirmshaming, fake urgency wording…) are catalogued as
techniques, tagged `DP`, with their measured effect and backfire when known.

## Do not redo what exists

- `principles/CP-copywriting.md` (CP-001…CP-096) and `principles/EM-emotion-narrative.md` already cover the theory:
  awareness/sophistication, big idea, mechanism, headline classes, formulas (AIDA, PAS, BAB, QUEST, 4P, PASTOR,
  SB7, RMBC), leads, slippery slide, bullets, reason-why, BYAF, pronouns, certainty, readability, P.S., CTA copy,
  objections, damaging admission, humour, positioning. **Cite them by ID; do not rewrite them.**
- `design/rules/cta-buttons.md` (CTA-008…CTA-011) covers button text and micro-copy as design. Cite, don't repeat.
- Read only what you need: `python3 research/conversion-study/tools/cs.py digest --short CP EM`,
  `cs.py card --fields apply,evidence CP-0xx`, `cs.py search <word>`.

New value this study must add:
1. **Section-by-section copy rules**: for each block of a landing, what it must say, length (words/characters),
   structure, order of ideas, specificity, voice; with real examples.
2. **Templates and fill-in formulas**: many concrete templates per block (headline templates by awareness level,
   sub templates, bullet/fascination templates, CTA verb+object lists, micro-copy lists, guarantee wording, FAQ
   answer structure, P.S. patterns, testimonial-request scripts, popup and exit-intent lines, form labels and
   errors, thank-you pages, email follow-up lines).
3. **Element copy**: copy specs for each of the 47 elements of `sites/conversion-library/` (the IDs in
   `elements/manifest.js`), so a variant can be filled with words.
4. **Evidence on words**: A/B tests and studies on wording (button text, headline tests, "free", "you", numbers,
   length, readability, specificity, negative words, questions, emoji in subject lines…), with numbers and links.
5. **Italian**: how the rules translate to Italian (tu/lei/voi, length expansion vs English ~+15-30%, idioms,
   anglicisms to keep or avoid, formality by sector, punctuation and typographic conventions, Italian
   direct-response and copywriting authors and examples). The output language of the study is Italian.
6. **Swipe file**: real, sourced examples of high-converting copy (headlines, leads, guarantees, CTAs, P.S.) with
   the source URL or book page, annotated with which rule/card they show.
7. **Myths**: widely cited copy claims that don't hold (with the evidence).

## Hard rules

1. NEVER invent data, percentages, test results or quotes attributed to real people or companies. Every number
   needs a source with a working URL (or book + page/chapter). Verify by fetching pages. If unverifiable, don't
   write the number. Secondary sources: "riportato da <fonte>".
2. Templates and illustrative example lines written by us are allowed and must be marked `esempio nostro`.
   Real examples must be marked with their source.
3. Evidence strength on every rule: **FORTE** (peer-reviewed/replicated/very large dataset) · **PRACTITIONER**
   (single A/B test, agency/vendor data) · **CONVENZIONE** (expert consensus, classic direct-response doctrine) ·
   **MITO** (debunked). Same scale as `design/`.
4. Content in Italian with real accents. Field labels exactly as below. English technical terms are fine.
5. Dense and concrete. Many rules with real content beat few essays. Write files incrementally, save often.
6. Write ONLY in the files of your assignment. Don't touch `principles/`, `design/`, `sources/`, `map.*`, `atlas/`,
   or other agents' files.

## Rule card format (rules/, sections/, elements/)

```
### <PREFIX>-<NNN> · <Nome breve>
- **Regola.** concreta e verificabile (lunghezze in parole/caratteri, ordine, cosa deve contenere)
- **Perché funziona.** meccanismo, con rimandi ai principi (es. CP-026, FD-016)
- **Come si scrive.** passi, struttura, cosa evitare
- **Template.** 3-10 formule da riempire, marcate `esempio nostro` se scritte da noi
- **Esempi reali.** con fonte (URL o libro)
- **In italiano.** adattamento: registro, lunghezza, espressioni, errori di traduzione tipici
- **Evidenza.** FORTE | PRACTITIONER | CONVENZIONE | MITO, con numeri e link
- **Errori comuni.**
- **Collegamenti.** ID di principi (CP-, EM-, SP-…), regole di design (ATF-, CTA-…), elementi (es. `hero`, `guarantee`)
- **Fonti.**
```

Formula files (formulas/) use the same card shape with **Template.** as the main field.
Swipe entries (swipe/) use: `### SW-<NNN> · <Brand/autore · tipo>` + **Testo** (verbatim, ≤ 60 words quoted), **Fonte**,
**Cosa mostra** (rule/card IDs), **Contesto** (anno, mercato, risultato se documentato con fonte).

Each file opens with a short intro and a "Dati di base" table of verified numbers, and closes with
"Miti e citazioni sbagliate" when relevant.

## Prefixes (fixed, one per file group; numbers stable, never renumber)

| Prefix | File | Topic |
|---|---|---|
| HL | rules/headlines.md | headline, pre-headline, sub-headline |
| LD | rules/leads-body.md | lead, apertura, body copy, transizioni, ritmo, lunghezza |
| BN | rules/benefits-bullets.md | benefici, bullet, fascination, specificità, features→benefici |
| PF | rules/proof-copy.md | testimonial, casi studio, numeri, recensioni, autorità: come si scrivono e si chiedono |
| OF | rules/offer-price-copy.md | offerta, value stack, prezzo, garanzia, urgenza e scarsità in parole, bonus |
| OB | rules/objections-faq.md | obiezioni, FAQ, "per chi è", damaging admission, rassicurazioni |
| CT | rules/cta-microcopy.md | testo CTA, micro-copy, form, errori, stati, thank-you |
| VO | rules/voice-style.md | voce, tono, leggibilità, parole, frasi, AI-slop da evitare, revisione |
| IT | rules/italian.md | regole specifiche per l'italiano |
| RS | rules/research-voc.md | ricerca: VOC, review mining, interviste, message testing, come si estrae il linguaggio del cliente |
| EV | rules/evidence-on-words.md | test e studi sulle parole (raccolta trasversale) |
| FX | formulas/*.md | template e formule per blocco |
| SX | sections/*.md | copy sezione per sezione per tipo di pagina |
| EL | elements/*.md | copy per ognuno dei 47 elementi della libreria |
| SW | swipe/*.md | esempi reali annotati |

## Sources

Start from `sources/` (318 sources tagged CP) and add copy-specific ones. Write your verified sources in your own
file `copy/sources/<your-file>.md` with columns: Autore | Titolo | Anno | Tipo | URL | Stato (verificata/non
trovata) | Note. The coordinator merges them.

Key families to cover (non-exhaustive): classic direct response (Hopkins, Caples, Schwab, Ogilvy, Schwartz,
Collier, Sugarman, Halbert, Kennedy, Bencivenga, Makepeace, Carlton, Masterson & Forde *Great Leads*, Whitman),
conversion copywriting (Wiebe/Copyhackers, Aagaard, Momoko Price, Talia Wolf, Harry Dry, Eddie Shleyner, Peep
Laja/Wynter, Claire Suellentrop, April Dunford, Donald Miller), UX writing and microcopy (Kinneret Yifrah,
Podmajersky, NN/g writing research, Mailchimp/GOV.UK/Shopify Polaris content guides), linguistics and persuasion
research (Berger *Magic Words*, Packard, Tormala, Pennebaker, readability research, fluency), A/B test archives
(GoodUI, GuessTheTest, Unbounce, MarketingExperiments, Optimizely/VWO case studies, Which Test Won archive), email
and subject-line studies (Mailchimp, Phrasee, Klaviyo), Italian copywriting (Annamaria Testa, Pasquale Barbella,
Luisa Carrada, Italian direct-response practitioners and books (verify each); Treccani/Accademia della Crusca on usage).
