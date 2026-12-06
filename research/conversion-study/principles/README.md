# Principi, tecniche e framework: indice

Catalogo delle schede estratte dalle fonti in [../sources/](../sources/). Ogni scheda ha la forma: **Nome · ID · Tipo · Meccanismo · Come si applica · Varianti · Esempi reali · Evidenza · Quando funziona / quando no · Tipi di sito · Tecniche collegate · Fonti**.

- Digest compatto (una riga per scheda con regola ed evidenza A–D), da cui partono le skill `cs-*`: [DIGEST.md](./DIGEST.md). Ricerca da terminale: `python3 research/conversion-study/tools/cs.py`
- Framework e modelli completi: [frameworks.md](./frameworks.md)
- Playbook per tipo di sito: [by-site-type.md](./by-site-type.md)
- Corrispondenza con le librerie GoodUI e UI-Patterns: [pattern-crosswalk.md](./pattern-crosswalk.md)
- Il design visivo (layout, gerarchia, bottoni, popup come UI) è nello studio parallelo `design/`: le schede rimandano con "design: vedi design/".

## Regole di lettura

- Ogni numero ha una fonte con link. "riportato da X" = dato di seconda mano; "dato vendor" = pubblicato da chi vende lo strumento (spesso senza controllo); "(verificato)" = la fonte primaria è stata letta.
- Lo stato di replicazione è indicato nel campo *Quando funziona / quando no*. Effetti con replicazione fallita o contestata: ego depletion (FD-053), priming comportamentale (FD-054), Zeigarnik come effetto di memoria (FD-038), choice overload in media (FD-081, AF-006), vantaggio del framing di perdita nei messaggi (FD-009), nudge dopo correzione per publication bias (vedi AF), "be a voter" (IP, CP), ossitocina e storie (EM), decoy con stimoli realistici (PR-005, FD-066). Studi ritrattati: Ariely & Wertenbroch 2002 (FD-027, SC-011), Shu et al. 2012; numerosi lavori di Guéguen sono stati ritrattati (vedi CP-056).
- Gli ID sono stabili: nuove schede vanno in coda al ramo. Alcune schede sono "gemelle" in due rami (principio in FD, tecnica nel ramo applicativo) e si citano a vicenda.

## Conteggi

| Ramo | File | Schede | Principi | Tecniche | Framework |
|---|---|---|---|---|---|
| `FD` Fondamenti e bias | [FD-foundations-biases.md](./FD-foundations-biases.md) | 84 | 78 | 1 | 5 |
| `AT` Attenzione (principi) | [AT-attention.md](./AT-attention.md) | 22 | 22 | 0 | 0 |
| `SP` Social proof | [SP-social-proof.md](./SP-social-proof.md) | 63 | 24 | 34 | 5 |
| `AU` Autorità e fiducia | [AU-authority-trust.md](./AU-authority-trust.md) | 45 | 14 | 28 | 3 |
| `SC` Scarsità e urgenza | [SC-scarcity-urgency.md](./SC-scarcity-urgency.md) | 50 | 23 | 21 | 6 |
| `PR` Prezzo e offerta | [PR-pricing-offer.md](./PR-pricing-offer.md) | 88 | 24 | 47 | 17 |
| `RR` Inversione del rischio | [RR-risk-reversal.md](./RR-risk-reversal.md) | 37 | 6 | 29 | 2 |
| `AF` Attrito e architettura della scelta | [AF-friction-choice-architecture.md](./AF-friction-choice-architecture.md) | 44 | 16 | 21 | 7 |
| `IP` Impegno progressivo | [IP-progressive-commitment.md](./IP-progressive-commitment.md) | 43 | 8 | 33 | 2 |
| `EM` Emozione e narrativa | [EM-emotion-narrative.md](./EM-emotion-narrative.md) | 38 | 19 | 9 | 10 |
| `RE` Reciprocità | [RE-reciprocity.md](./RE-reciprocity.md) | 20 | 5 | 12 | 3 |
| `PE` Pertinenza e personalizzazione | [PE-relevance-personalization.md](./PE-relevance-personalization.md) | 25 | 9 | 15 | 1 |
| `RC` Recupero | [RC-recovery.md](./RC-recovery.md) | 31 | 9 | 20 | 2 |
| `PC` Dopo la conversione | [PC-post-conversion.md](./PC-post-conversion.md) | 30 | 6 | 17 | 7 |
| `CP` Copywriting | [CP-copywriting.md](./CP-copywriting.md) | 96 | 28 | 40 | 28 |
| `DP` Dark pattern | [DP-dark-patterns.md](./DP-dark-patterns.md) | 54 | 8 | 34 | 12 |
| `FW` Framework | [frameworks.md](./frameworks.md) | 52 | | | 52 |
| **Totale** | | **822** | 299 | 361 | 162 |

Il campo *Tipo* è quello assegnato nella scheda; alcune schede-ombrello di un ramo sono marcate "framework" anche se non stanno in frameworks.md.

**Copertura per tipo di sito** (numero di schede che lo indicano come pertinente): servizi/consulenza 442 · e-commerce 516 · SaaS 500 · info product 508 · personal brand 245 · lead gen locale 245.

## Categorie nuove proposte

Emerse durante l'estrazione e non presenti nella legenda attuale. Proposta per la chat di coordinamento (map.md non è stato modificato):

| Sigla proposta | Nome | Perché | Schede che la popolerebbero oggi |
|---|---|---|---|
| `OF` | Costruzione dell'offerta | PR mescola psicologia del prezzo (cifre, ancore) e architettura dell'offerta (value equation, stack, bonus, naming, value ladder, order bump, productized services): sono decisioni diverse, prese da persone diverse | sezione "Costruzione dell'offerta" di PR, PC-003/PR-073 |
| `NC` | Cognizione numerica | formato dei numeri, precisione, left-digit, prezzo per unità, percentuali vs assoluti, numeri nei claim: trasversale a PR, CP, SP, AU | sezione "Cifre, formato e cognizione numerica" di PR, schede di specificità in CP e AU |
| `ID` | Identità e appartenenza | unity, labeling, linguaggio identitario, tribù, "persone come te": oggi sparso tra FD, SP, EM, IP | FD-048, SP-060, EM-032, labeling in IP |
| `GM` | Gamification e loop di abitudine | streak, punti, livelli, ricompense variabili, Octalysis, Hooked: oggi tra IP, PC e DP | schede di gamification in IP, PC, DP (sezione giochi) |
| `RS` | Ricerca e misurazione | VOC, message mining, JTBD interview, prioritizzazione dei test, metanalisi dei test: non sono tecniche persuasive ma determinano quale tecnica scegliere | schede "Ricerca sul linguaggio" in CP, framework FW di ricerca e prioritizzazione |
| `TM` | Timing e momento | fresh start, momento del prompt, speed-to-lead, timing di email e popup, kairos: oggi diviso tra SC, AF, RC | SC-015, schede di timing in RC e AF |

## Resoconto del blocco 1 (novembre 2026)

**Fonti.** Tutti i file di [../sources/](../sources/) sono stati verificati con ricerche reali (Crossref, Open Library, DOI, siti ufficiali, archive.org). Sono stati corretti titoli, anni, DOI e affiliazioni sbagliati; le voci inesistenti sono finite nella sezione "Rimosse" del rispettivo file. Le fonti nuove trovate durante l'estrazione sono state aggiunte: in `08-papers.md` e `07-test-databases-and-case-studies.md`, sezione "Aggiunti in fase di estrazione", e nei singoli file per libri, persone, strumenti e istituti. Una fonte è `estratta` quando almeno una scheda la cita.

| File | Estratte | Verificate (non ancora citate) | Da verificare | Rimosse |
|---|---|---|---|---|
| [01-books.md](../sources/01-books.md) | 64 | 130 | 3 | 1 |
| [02-researchers.md](../sources/02-researchers.md) | 69 | 86 | 1 | 0 |
| [03-practitioners.md](../sources/03-practitioners.md) | 13 | 108 | 19 | 1 |
| [04-institutes-and-research.md](../sources/04-institutes-and-research.md) | 18 | 56 | 1 | 1 |
| [05-pattern-libraries.md](../sources/05-pattern-libraries.md) | 21 | 36 | 1 | 5 |
| [06-galleries-and-swipe-files.md](../sources/06-galleries-and-swipe-files.md) | 2 | 35 | 2 | 1 |
| [07-test-databases-and-case-studies.md](../sources/07-test-databases-and-case-studies.md) | 60 | 26 | 0 | 3 |
| [08-papers.md](../sources/08-papers.md) | 303 | 24 | 0 | 1 |
| [09-courses-newsletters-podcasts.md](../sources/09-courses-newsletters-podcasts.md) | 10 | 57 | 1 | 1 |
| [10-tools.md](../sources/10-tools.md) | 11 | 18 | 0 | 6 |
| **Totale** | **571** | **576** | **28** | |

**Schede.** 822 schede in 16 rami più [frameworks.md](./frameworks.md), [by-site-type.md](./by-site-type.md) (playbook per i 6 tipi di sito) e [pattern-crosswalk.md](./pattern-crosswalk.md) (GoodUI e UI-Patterns mappati sulle schede). I rimandi incrociati usano solo ID esistenti, controllati con uno script.

**Correzioni di rilievo emerse.** Ghibellini & Meier sullo Zeigarnik è del 2025, non del 2023. Ariely & Wertenbroch 2002 risulta ritrattato su Crossref. La formula MECLABS dell'email è eme = rv(of + i) − (f + a), non "eme = rv(of)". Il dato del 46,1% sul "design look" viene da Fogg et al. **2002**. Wood 2001 sulle politiche di reso è su *JMR*, non su *J. Marketing*. Barton et al. 2022 è sul *Journal of Retailing*. Il bonus-vs-sconto è di Mishra & Mishra 2011; la distanza tra i prezzi è di Coulter & Norberg 2009. L'articolo di Bohner & Schlüter 2014 è e104086 (e106606 è la correzione). Il 270% di Spiegel viene da Askalidis & Malthouse.

**Limiti noti.**
- Gli effetti mediani di GoodUI e i report di Baymard sono a pagamento o bloccano l'accesso automatico. Per GoodUI riportiamo il numero di test per pattern; da Baymard solo dati pubblici citati negli articoli aperti.
- Alcuni contenuti di Hormozi (tipi di garanzia, MAGIC, Core Four), StoryBrand, Perfect Webinar e PLF sono verificati solo su sintesi secondarie o sugli indici ufficiali: le schede lo dichiarano.
- Numeri popolari non verificati e quindi esclusi: "80% delle vendite dopo il 5° follow-up", Facebook "7 amici in 10 giorni", prezzi che finiscono in 7, "small $5 fee", Outbrain sulle headline negative, Regan 1971 "il doppio dei biglietti".

**Cosa resta (blocco 2).**
1. Leggere per intero le fonti A ancora "verificate" ma non citate (vedi tabella), soprattutto libri di professionisti (Kolenda, Weinschenk, Whitman, Kennedy, Brunson) e i talk di CXL, Wynter e Online Dialogue.
2. Esempi reali osservati dal vivo (Booking, Amazon, Temu, Duolingo, Noom, sales page di Hormozi/Brunson) tramite le gallerie di `06` e la Wayback Machine, da aggiungere nel campo *Esempi reali*.
3. Dati di A/B test aggiuntivi: GuessTheTest, Datastories di GoodUI, archivio MarketingExperiments, casi VWO e Optimizely, report Conversion.com.
4. Le 20 voci "da verificare" di `03-practitioners.md` (professionisti senza sito o profilo pubblico chiaro).
5. Riordino: deduplicare le schede gemelle segnate "(scheda gemella)" se la chat di coordinamento sceglie un solo ramo.

## Indice completo delle schede

### FD · Fondamenti e bias (84)

- `FD-001` [Doppio processo (Sistema 1 / Sistema 2)](./FD-foundations-biases.md) · principio
- `FD-002` [Elaboration Likelihood Model (ELM)](./FD-foundations-biases.md) · framework
- `FD-003` [Heuristic-Systematic Model (HSM)](./FD-foundations-biases.md) · framework
- `FD-004` [Prospect theory](./FD-foundations-biases.md) · framework
- `FD-005` [Loss aversion (avversione alla perdita)](./FD-foundations-biases.md) · principio
- `FD-006` [Dipendenza dal punto di riferimento](./FD-foundations-biases.md) · principio
- `FD-007` [Ancoraggio](./FD-foundations-biases.md) · principio
- `FD-008` [Framing (effetto cornice)](./FD-foundations-biases.md) · principio
- `FD-009` [Messaggi di guadagno vs di perdita (gain/loss framing persuasivo)](./FD-foundations-biases.md) · principio
- `FD-010` [Effetto dotazione (endowment effect)](./FD-foundations-biases.md) · principio
- `FD-011` [Bias dello status quo](./FD-foundations-biases.md) · principio
- `FD-012` [Effetto default (principio)](./FD-foundations-biases.md) · principio
- `FD-013` [Euristica della disponibilità](./FD-foundations-biases.md) · principio
- `FD-014` [Euristica della rappresentatività](./FD-foundations-biases.md) · principio
- `FD-015` [Effetto mera esposizione](./FD-foundations-biases.md) · principio
- `FD-016` [Fluidità di elaborazione (processing fluency)](./FD-foundations-biases.md) · principio
- `FD-017` [Rima come ragione (rhyme-as-reason)](./FD-foundations-biases.md) · principio
- `FD-018` [Euristica dell'affetto](./FD-foundations-biases.md) · principio
- `FD-019` [Effetto alone (halo effect)](./FD-foundations-biases.md) · principio
- `FD-020` [Effetto carrozzone (bandwagon)](./FD-foundations-biases.md) · principio
- `FD-021` [Bias di conferma](./FD-foundations-biases.md) · principio
- `FD-022` [Bias a favore della scelta fatta (choice-supportive bias)](./FD-foundations-biases.md) · principio
- `FD-023` [Costo irrecuperabile (sunk cost)](./FD-foundations-biases.md) · principio
- `FD-024` [Effetto IKEA](./FD-foundations-biases.md) · principio
- `FD-025` [Contabilità mentale (mental accounting)](./FD-foundations-biases.md) · principio
- `FD-026` [Dolore del pagare (pain of paying)](./FD-foundations-biases.md) · principio
- `FD-027` [Sconto iperbolico e present bias](./FD-foundations-biases.md) · principio
- `FD-028` [Distanza psicologica e livello di costrutto (CLT)](./FD-foundations-biases.md) · principio
- `FD-029` [Avversione al rimpianto (regret aversion)](./FD-foundations-biases.md) · principio
- `FD-030` [Avversione all'ambiguità](./FD-foundations-biases.md) · principio
- `FD-031` [Effetto incertezza (uncertainty effect)](./FD-foundations-biases.md) · principio
- `FD-032` [Bias di omissione](./FD-foundations-biases.md) · principio
- `FD-033` [Bias del rischio zero](./FD-foundations-biases.md) · principio
- `FD-034` [Effetto certezza](./FD-foundations-biases.md) · principio
- `FD-035` [Pseudo-certezza](./FD-foundations-biases.md) · principio
- `FD-036` [Regola picco-fine (peak-end)](./FD-foundations-biases.md) · principio
- `FD-037` [Effetto posizione seriale (primacy e recency)](./FD-foundations-biases.md) · principio
- `FD-038` [Effetto Zeigarnik ed effetto Ovsiankina](./FD-foundations-biases.md) · principio
- `FD-039` [Curiosità e information gap](./FD-foundations-biases.md) · principio
- `FD-040` [Effetto teasing ed effetto Pandora](./FD-foundations-biases.md) · principio
- `FD-041` [Dissonanza cognitiva](./FD-foundations-biases.md) · principio
- `FD-042` [Impegno e coerenza](./FD-foundations-biases.md) · principio
- `FD-043` [Piede nella porta (principio)](./FD-foundations-biases.md) · principio
- `FD-044` [Effetto Ben Franklin](./FD-foundations-biases.md) · principio
- `FD-045` [Reattanza psicologica](./FD-foundations-biases.md) · principio
- `FD-046` ["Ma sei libero di…" (But You Are Free)](./FD-foundations-biases.md) · tecnica
- `FD-047` [Simpatia e somiglianza (liking)](./FD-foundations-biases.md) · principio
- `FD-048` [Unità (unity)](./FD-foundations-biases.md) · principio
- `FD-049` [I sette principi di Cialdini (panoramica)](./FD-foundations-biases.md) · framework
- `FD-050` [Fogg Behavior Model](./FD-foundations-biases.md) · framework
- `FD-051` [Satisficing (razionalità limitata)](./FD-foundations-biases.md) · principio
- `FD-052` [Maximizers e satisficers](./FD-foundations-biases.md) · principio
- `FD-053` [Affaticamento decisionale ed ego depletion](./FD-foundations-biases.md) · principio
- `FD-054` [Priming (comportamentale vs semantico)](./FD-foundations-biases.md) · principio
- `FD-055` [Confronto sociale](./FD-foundations-biases.md) · principio
- `FD-056` [Effetto riflettore (spotlight effect)](./FD-foundations-biases.md) · principio
- `FD-057` [Effetto taglio (denomination effect)](./FD-foundations-biases.md) · principio
- `FD-058` [Effetto prezzo zero (gratis)](./FD-foundations-biases.md) · principio
- `FD-059` [Illusione di controllo](./FD-foundations-biases.md) · principio
- `FD-060` [Bias ottimistico](./FD-foundations-biases.md) · principio
- `FD-061` [Mentalità della scarsità (tunneling)](./FD-foundations-biases.md) · principio
- `FD-062` [Valutabilità (evaluability) e less-is-better](./FD-foundations-biases.md) · principio
- `FD-063` [Marcatori somatici](./FD-foundations-biases.md) · principio
- `FD-064` [Segnalazione costosa (costly signaling)](./FD-foundations-biases.md) · principio
- `FD-065` [Bias di distinzione (distinction bias)](./FD-foundations-biases.md) · principio
- `FD-066` [Effetto contrasto](./FD-foundations-biases.md) · principio
- `FD-067` [Effetto placebo del marketing (prezzo e aspettative)](./FD-foundations-biases.md) · principio
- `FD-068` [Marca e preferenza nel cervello (Coca-Cola vs Pepsi)](./FD-foundations-biases.md) · principio
- `FD-069` [Dopamina, errore di previsione e ricompensa variabile](./FD-foundations-biases.md) · principio
- `FD-070` [Euristica dello sforzo](./FD-foundations-biases.md) · principio
- `FD-071` [Illusione del lavoro e trasparenza operativa (labor illusion)](./FD-foundations-biases.md) · principio
- `FD-072` [Validità predittiva del neuromarketing](./FD-foundations-biases.md) · principio
- `FD-073` [Divario di empatia caldo-freddo (hot-cold empathy gap)](./FD-foundations-biases.md) · principio
- `FD-074` [Bias di proiezione](./FD-foundations-biases.md) · principio
- `FD-075` [Diversificazione ingenua](./FD-foundations-biases.md) · principio
- `FD-076` [Effetto "perché" (informazione placebo)](./FD-foundations-biases.md) · principio
- `FD-077` [Bias di autorità (principio)](./FD-foundations-biases.md) · principio
- `FD-078` [Effetto Barnum (Forer)](./FD-foundations-biases.md) · principio
- `FD-079` [Effetto struzzo ed evitamento delle informazioni](./FD-foundations-biases.md) · principio
- `FD-080` [Effetto house money e break-even](./FD-foundations-biases.md) · principio
- `FD-081` [Sovraccarico di scelta (choice overload)](./FD-foundations-biases.md) · principio
- `FD-082` [Rinvio della decisione sotto conflitto](./FD-foundations-biases.md) · principio
- `FD-083` [Gradiente dell'obiettivo e progresso regalato (principio)](./FD-foundations-biases.md) · principio
- `FD-084` [Avversione all'ozio e bisogno di giustificazione](./FD-foundations-biases.md) · principio

### AT · Attenzione (principi) (22)

- `AT-001` [Effetto isolamento (von Restorff)](./AT-attention.md) · principio
- `AT-002` [Cattura attentiva e salienza (bottom-up)](./AT-attention.md) · principio
- `AT-003` [Gaze cueing (lo sguardo guida lo sguardo)](./AT-attention.md) · principio
- `AT-004` [Cecità da disattenzione (inattentional blindness)](./AT-attention.md) · principio
- `AT-005` [Banner blindness](./AT-attention.md) · principio
- `AT-006` [Prima impressione in 50 ms](./AT-attention.md) · principio
- `AT-007` [Effetto estetica-usabilità](./AT-attention.md) · principio
- `AT-008` [Complessità visiva e prototipicità](./AT-attention.md) · principio
- `AT-009` [Lettura a scansione e F-pattern](./AT-attention.md) · principio
- `AT-010` [Attenzione selettiva, cocktail party e auto-rilevanza](./AT-attention.md) · principio
- `AT-011` [Novità](./AT-attention.md) · principio
- `AT-012` [I volti (e il testo) catturano lo sguardo](./AT-attention.md) · principio
- `AT-013` [Movimento e comparsa improvvisa](./AT-attention.md) · principio
- `AT-014` [Carico cognitivo](./AT-attention.md) · principio
- `AT-015` [Limiti della memoria di lavoro (7±2, 4±1)](./AT-attention.md) · principio
- `AT-016` [Chunking](./AT-attention.md) · principio
- `AT-017` [Legge di Hick-Hyman](./AT-attention.md) · principio
- `AT-018` [Legge di Fitts (principio)](./AT-attention.md) · principio
- `AT-019` [Principi della Gestalt (raggruppamento percettivo)](./AT-attention.md) · principio
- `AT-020` [Superiorità delle immagini](./AT-attention.md) · principio
- `AT-021` [Effetto bizzarria](./AT-attention.md) · principio
- `AT-022` [Effetto concretezza](./AT-attention.md) · principio

### SP · Social proof (63)

- `SP-001` [Social proof: principio generale (Cialdini)](./SP-social-proof.md) · principio
- `SP-002` [Conformità di Asch e meta-analisi Bond & Smith](./SP-social-proof.md) · principio
- `SP-003` [Norme descrittive vs ingiuntive (focus theory)](./SP-social-proof.md) · principio
- `SP-004` [Norme provinciali e asciugamani in hotel (Goldstein, Cialdini & Griskevicius 2008)](./SP-social-proof.md) · tecnica
- `SP-005` [Replica Bohner & Schlüter: lezione metodologica](./SP-social-proof.md) · framework
- `SP-006` [Effetto boomerang e correttivo ingiuntivo (Schultz et al. 2007)](./SP-social-proof.md) · principio
- `SP-007` [Norme dinamiche: "sempre più persone…" (Sparkman & Walton 2017)](./SP-social-proof.md) · tecnica
- `SP-008` [MusicLab: la popolarità visibile crea disuguaglianza e imprevedibilità](./SP-social-proof.md) · principio
- `SP-009` [Social influence bias e herding asimmetrico (Muchnik, Aral & Taylor 2013)](./SP-social-proof.md) · principio
- `SP-010` [Lettere fiscali con norma sociale: "9 su 10 pagano" (Hallsworth et al. 2017, BIT/HMRC)](./SP-social-proof.md) · tecnica
- `SP-011` [Confronto con i vicini (Opower Home Energy Reports, Allcott 2011)](./SP-social-proof.md) · tecnica
- `SP-012` [Contesto emotivo: paura potenzia la social proof, il romanticismo la indebolisce (Griskevicius et al. 2009)](./SP-social-proof.md) · principio
- `SP-013` [Recensioni e vendite: l'impatto asimmetrico delle 1 stella (Chevalier & Mayzlin 2006)](./SP-social-proof.md) · principio
- `SP-014` [Rating e fatturato: +1 stella Yelp = +5-9% ricavi (Luca 2011/2016)](./SP-social-proof.md) · principio
- `SP-015` [Le prime 5 recensioni: +270% di probabilità di acquisto (Spiegel / Askalidis & Malthouse)](./SP-social-proof.md) · tecnica
- `SP-016` [Rating ottimale sotto il 5: "too good to be true" (Maslowska et al. 2017)](./SP-social-proof.md) · principio
- `SP-017` [Volume vs valenza delle recensioni (meta-analisi)](./SP-social-proof.md) · principio
- `SP-018` [Le recensioni pesano di più su prodotti costosi e rischiosi](./SP-social-proof.md) · principio
- `SP-019` [Badge "acquirente verificato"](./SP-social-proof.md) · tecnica
- `SP-020` [Le recensioni negative aumentano la credibilità](./SP-social-proof.md) · tecnica
- `SP-021` [Pubblicità negativa che aiuta i prodotti sconosciuti (Berger, Sorensen & Rasmussen 2010)](./SP-social-proof.md) · principio
- `SP-022` [Risposte del titolare alle recensioni (Proserpio & Zervas 2017)](./SP-social-proof.md) · tecnica
- `SP-023` [Recency: recensioni recenti](./SP-social-proof.md) · tecnica
- `SP-024` [Coerenza del sentiment e gestione del dissenso](./SP-social-proof.md) · principio
- `SP-025` [Foto e video dei clienti (UGC visivo)](./SP-social-proof.md) · tecnica
- `SP-026` [Video testimonianze](./SP-social-proof.md) · tecnica
- `SP-027` [Testimonianze sulla landing e nel funnel](./SP-social-proof.md) · tecnica
- `SP-028` [Badge "Bestseller" / "Più venduto" / "Il più popolare"](./SP-social-proof.md) · tecnica
- `SP-029` ["Trending", classifiche di popolarità e ordinamento per popolarità](./SP-social-proof.md) · tecnica
- `SP-030` [La popolarità favorisce la nicchia (Tucker & Zhang 2011)](./SP-social-proof.md) · principio
- `SP-031` [Backfire dei numeri bassi (negative social proof)](./SP-social-proof.md) · principio
- `SP-032` [Contatori sociali ("social counts"): "X clienti", "X persone hanno acquistato"](./SP-social-proof.md) · tecnica
- `SP-033` [Notifiche di attività live ("Marco da Milano ha appena acquistato")](./SP-social-proof.md) · tecnica
- `SP-034` [Casi studio con numeri](./SP-social-proof.md) · tecnica
- `SP-035` [Specificità della testimonianza (obiezione → risultato)](./SP-social-proof.md) · tecnica
- `SP-036` [Crescita degli utenti e milestone ("da 0 a 10.000 in 12 mesi")](./SP-social-proof.md) · tecnica
- `SP-037` [Loghi dei clienti ("Scelto da…")](./SP-social-proof.md) · tecnica
- `SP-038` ["Unisciti a 10.000+ iscritti": prova nella newsletter e nei lead magnet](./SP-social-proof.md) · tecnica
- `SP-039` [Somiglianza: "persone come te"](./SP-social-proof.md) · principio
- `SP-040` ["Piano più scelto" / "Most popular" nel pricing](./SP-social-proof.md) · tecnica
- `SP-041` ["Chi ha comprato questo ha comprato anche…"](./SP-social-proof.md) · tecnica
- `SP-042` [Prova degli esperti vs prova dei pari](./SP-social-proof.md) · framework
- `SP-043` [Volto e affidabilità percepita: foto dell'host (Ert, Fleischer & Magen 2016)](./SP-social-proof.md) · principio
- `SP-044` [Saggezza degli amici: cue sociali dai legami forti (Bakshy et al. 2012)](./SP-social-proof.md) · principio
- `SP-045` [Saggezza della folla minata dall'influenza sociale (Lorenz et al. 2011)](./SP-social-proof.md) · principio
- `SP-046` [Stelle e rating vicino a CTA, titolo e annunci](./SP-social-proof.md) · tecnica
- `SP-047` [Sezione Domande & Risposte (Q&A della community)](./SP-social-proof.md) · tecnica
- `SP-048` [Menzioni sui media ("Come visto su…")](./SP-social-proof.md) · tecnica
- `SP-049` [Benchmark recensioni locali (BrightLocal Local Consumer Review Survey 2026)](./SP-social-proof.md) · framework
- `SP-050` [Il passaparola è il formato più fidato (Nielsen Trust in Advertising)](./SP-social-proof.md) · principio
- `SP-051` [Ratings & reviews come primo fattore dichiarato d'acquisto (PowerReviews 2023)](./SP-social-proof.md) · framework
- `SP-052` [Endorsement di celebrità (meta-analisi Knoll & Matthes 2017)](./SP-social-proof.md) · tecnica
- `SP-053` [Influencer marketing e ads UGC (Leung et al. 2022)](./SP-social-proof.md) · tecnica
- `SP-054` ["Wall of love" (muro di testimonianze)](./SP-social-proof.md) · tecnica
- `SP-055` [Testimonianza con nome, foto e ruolo](./SP-social-proof.md) · tecnica
- `SP-056` [Messaggi di popolarità stile Booking.com ("X persone stanno guardando questa struttura")](./SP-social-proof.md) · tecnica
- `SP-057` [Contatore della waitlist ("Sei il n. 4.218 in lista")](./SP-social-proof.md) · tecnica
- `SP-058` [Dimensione della community](./SP-social-proof.md) · tecnica
- `SP-059` [Autenticità contro prova falsa: segnali che rendono credibile la social proof](./SP-social-proof.md) · framework
- `SP-060` [Unità / prova di tribù ("una di noi")](./SP-social-proof.md) · principio
- `SP-061` [La folla visibile attira la folla (code, persone che guardano)](./SP-social-proof.md) · principio
- `SP-062` [Rating aggregati di terze parti (Trustpilot, Google, widget)](./SP-social-proof.md) · tecnica
- `SP-063` [Herding nelle scelte online frenato dai commenti negativi (Huang & Chen 2006)](./SP-social-proof.md) · principio

### AU · Autorità e fiducia (45)

- `AU-001` [Principio di autorità](./AU-authority-trust.md) · principio
- `AU-002` [Credenziali e titoli espliciti](./AU-authority-trust.md) · tecnica
- `AU-003` ["Come visto su" / loghi media](./AU-authority-trust.md) · tecnica
- `AU-004` [Premi e certificazioni](./AU-authority-trust.md) · tecnica
- `AU-005` [Endorsement di esperti](./AU-authority-trust.md) · tecnica
- `AU-006` [Volto e storia del fondatore](./AU-authority-trust.md) · tecnica
- `AU-007` [Firma autografa](./AU-authority-trust.md) · tecnica
- `AU-008` [Anni di attività ("dal 19xx")](./AU-authority-trust.md) · tecnica
- `AU-009` [Indirizzo fisico e dati aziendali](./AU-authority-trust.md) · tecnica
- `AU-010` [Contatti visibili (telefono, email)](./AU-authority-trust.md) · tecnica
- `AU-011` [Linee guida Stanford sulla credibilità web](./AU-authority-trust.md) · framework
- `AU-012` ["Design look": il giudizio di credibilità passa dall'aspetto](./AU-authority-trust.md) · principio
- `AU-013` [Specificità e precisione dei numeri](./AU-authority-trust.md) · tecnica
- `AU-014` [Verificabilità e terze parti](./AU-authority-trust.md) · tecnica
- `AU-015` [Ricerca originale e dati proprietari](./AU-authority-trust.md) · tecnica
- `AU-016` [Case study strutturati](./AU-authority-trust.md) · tecnica
- `AU-017` [Effetto pratfall (l'errore umanizza i competenti)](./AU-authority-trust.md) · principio
- `AU-018` [Blemishing effect (una piccola dose di negativo)](./AU-authority-trust.md) · principio
- `AU-019` [Messaggi two-sided (ammettere i limiti)](./AU-authority-trust.md) · tecnica
- `AU-020` [Segnali costosi (costly signals)](./AU-authority-trust.md) · principio
- `AU-021` [Trasparenza operativa e labor illusion](./AU-authority-trust.md) · principio
- `AU-022` [Trust seal e sigilli di sicurezza](./AU-authority-trust.md) · tecnica
- `AU-023` [Sicurezza percepita al checkout](./AU-authority-trust.md) · principio
- `AU-024` [Loghi dei metodi di pagamento](./AU-authority-trust.md) · tecnica
- `AU-025` [Certezza della fonte (expert incerto, non-expert sicuro)](./AU-authority-trust.md) · principio
- `AU-026` [Preferenza per il potenziale](./AU-authority-trust.md) · principio
- `AU-027` [Aggiornamento e assenza di errori](./AU-authority-trust.md) · tecnica
- `AU-028` [Messenger effect: "hard" e "soft"](./AU-authority-trust.md) · framework
- `AU-029` [Contenuti come prova di expertise (They Ask, You Answer)](./AU-authority-trust.md) · framework
- `AU-030` [Foto di persone reali, non stock](./AU-authority-trust.md) · tecnica
- `AU-031` [Calore e competenza (warmth/competence)](./AU-authority-trust.md) · principio
- `AU-032` ["Professionale" o "ugly converts"](./AU-authority-trust.md) · principio
- `AU-033` [Live chat e assistenza umana visibile](./AU-authority-trust.md) · tecnica
- `AU-034` [Numero di clienti e volumi](./AU-authority-trust.md) · tecnica
- `AU-035` [Benchmark e dati comparativi](./AU-authority-trust.md) · tecnica
- `AU-036` [Similarità e simpatia (liking)](./AU-authority-trust.md) · principio
- `AU-037` [Abbigliamento, uniforme e segni di ruolo](./AU-authority-trust.md) · tecnica
- `AU-038` [Effetto alone dell'attrattività](./AU-authority-trust.md) · principio
- `AU-039` [Rassicurazione privacy vicino al form ("niente spam")](./AU-authority-trust.md) · tecnica
- `AU-040` [Politica di reso visibile](./AU-authority-trust.md) · tecnica
- `AU-041` [Campione gratuito di competenza](./AU-authority-trust.md) · tecnica
- `AU-042` [Libri, talk e pubblicazioni](./AU-authority-trust.md) · tecnica
- `AU-043` [Badge "verificato" e identità confermata](./AU-authority-trust.md) · tecnica
- `AU-044` [Sigillo della garanzia](./AU-authority-trust.md) · tecnica
- `AU-045` [Fonte certa ed effetto sleeper](./AU-authority-trust.md) · principio

### SC · Scarsità e urgenza (50)

- `SC-001` [Principio di scarsità (Cialdini)](./SC-scarcity-urgency.md) · principio
- `SC-002` [Commodity theory (Brock 1968)](./SC-scarcity-urgency.md) · principio
- `SC-003` [Meta-analisi Lynn (1991)](./SC-scarcity-urgency.md) · principio
- `SC-004` [Meta-analisi Barton, Zlatevska, Oppewal (2022): quale scarsità per quale prodotto](./SC-scarcity-urgency.md) · framework
- `SC-005` [Esperimento dei biscotti (Worchel, Lee, Adewole 1975)](./SC-scarcity-urgency.md) · principio
- `SC-006` [Scarsità da domanda vs da offerta](./SC-scarcity-urgency.md) · principio
- `SC-007` [Quantità limitata vs tempo limitato (Aggarwal, Jun, Huh 2011)](./SC-scarcity-urgency.md) · principio
- `SC-008` [Reattanza psicologica (Brehm 1966)](./SC-scarcity-urgency.md) · principio
- `SC-009` [FOMO (Fear of Missing Out)](./SC-scarcity-urgency.md) · principio
- `SC-010` [Octalysis: Core Drive 6 (Scarcity & Impatience) e 8 (Loss & Avoidance)](./SC-scarcity-urgency.md) · framework
- `SC-011` [Scadenze e procrastinazione (Ariely & Wertenbroch 2002)](./SC-scarcity-urgency.md) · principio
- `SC-012` [Scadenze brevi battono scadenze lunghe (Shu & Gneezy 2010)](./SC-scarcity-urgency.md) · principio
- `SC-013` [Effetto scadenza: il picco prima della chiusura](./SC-scarcity-urgency.md) · principio
- `SC-014` [Le restrizioni segnalano un buon affare](./SC-scarcity-urgency.md) · principio
- `SC-015` [Fresh start effect e urgenza da calendario](./SC-scarcity-urgency.md) · principio
- `SC-016` [Countdown timer reale](./SC-scarcity-urgency.md) · tecnica
- `SC-017` [Countdown evergreen per utente (Deadline Funnel)](./SC-scarcity-urgency.md) · tecnica
- `SC-018` [Timer di prenotazione del carrello](./SC-scarcity-urgency.md) · tecnica
- `SC-019` [Indicatore di stock basso ("Solo 3 rimasti")](./SC-scarcity-urgency.md) · tecnica
- `SC-020` [Messaggi di alta domanda ("Molto richiesto", "Venduto N volte oggi")](./SC-scarcity-urgency.md) · tecnica
- `SC-021` ["X persone stanno guardando" (visitatori concorrenti)](./SC-scarcity-urgency.md) · tecnica
- `SC-022` [Scarsità nelle prenotazioni (pattern Booking.com)](./SC-scarcity-urgency.md) · framework
- `SC-023` [Posti limitati e cohort](./SC-scarcity-urgency.md) · tecnica
- `SC-024` [Limite per cliente ("Max 2 a persona")](./SC-scarcity-urgency.md) · tecnica
- `SC-025` [Slot cliente limitati per servizi e consulenza](./SC-scarcity-urgency.md) · tecnica
- `SC-026` [Edizioni limitate e drop (modello Supreme)](./SC-scarcity-urgency.md) · tecnica
- `SC-027` [Flash sale](./SC-scarcity-urgency.md) · tecnica
- `SC-028` [Waitlist e invite-only](./SC-scarcity-urgency.md) · tecnica
- `SC-029` [Offerte su candidatura (application-only)](./SC-scarcity-urgency.md) · tecnica
- `SC-030` [Esclusività e accesso riservato](./SC-scarcity-urgency.md) · tecnica
- `SC-031` [Bonus a scadenza (fast action bonus)](./SC-scarcity-urgency.md) · tecnica
- `SC-032` [Lancio con apertura/chiusura del carrello (Product Launch Formula)](./SC-scarcity-urgency.md) · framework
- `SC-033` [Early-bird pricing](./SC-scarcity-urgency.md) · tecnica
- `SC-034` [Effetto sold-out e prodotti esauriti adiacenti](./SC-scarcity-urgency.md) · principio
- `SC-035` [Cut-off di spedizione ("Ordina entro 2 h per riceverlo domani")](./SC-scarcity-urgency.md) · tecnica
- `SC-036` [Scarsità artificiale: efficacia vs credibilità](./SC-scarcity-urgency.md) · principio
- `SC-037` [Aspettativa di scarsità come moderatore (Mukherjee & Lee 2016)](./SC-scarcity-urgency.md) · principio
- `SC-038` [La scarsità aumenta lo scrutinio, non solo l'impulso](./SC-scarcity-urgency.md) · principio
- `SC-039` [Costo di UX e fiducia dei cue di scarsità (Tuncer et al. 2023)](./SC-scarcity-urgency.md) · principio
- `SC-040` [Quando la scarsità si ritorce: B2B, bassa fiducia, alto rischio](./SC-scarcity-urgency.md) · principio
- `SC-041` [Emozione di contesto: paura vs desiderio romantico (Griskevicius 2009)](./SC-scarcity-urgency.md) · principio
- `SC-042` [Annuncio di aumento di prezzo](./SC-scarcity-urgency.md) · tecnica
- `SC-043` [Urgenza nel copy ("oggi", "ora", "subito")](./SC-scarcity-urgency.md) · tecnica
- `SC-044` [Codici sconto a scadenza](./SC-scarcity-urgency.md) · tecnica
- `SC-045` [Urgenza stagionale e di calendario](./SC-scarcity-urgency.md) · tecnica
- `SC-046` [Differenze culturali e individuali nella sensibilità alla scarsità](./SC-scarcity-urgency.md) · principio
- `SC-047` [Effetto "terza persona" negli appelli di scarsità (Eisend 2008)](./SC-scarcity-urgency.md) · principio
- `SC-048` [Evidenza A/B su urgenza e scarsità: cosa sappiamo davvero](./SC-scarcity-urgency.md) · framework
- `SC-049` [Stock-out che respingono (Fitzsimons 2000)](./SC-scarcity-urgency.md) · principio
- `SC-050` [Stack di urgenza credibile per landing (checklist operativa)](./SC-scarcity-urgency.md) · framework

### PR · Prezzo e offerta (88)

- `PR-001` [Ancoraggio di prezzo (ancora alta per prima)](./PR-pricing-offer.md) · principio
- `PR-002` [Prezzo di riferimento barrato ("era / ora")](./PR-pricing-offer.md) · tecnica
- `PR-003` [Ancore incidentali (prezzi non correlati vicini)](./PR-pricing-offer.md) · principio
- `PR-004` [Prezzo di riferimento: come si forma](./PR-pricing-offer.md) · principio
- `PR-005` [Decoy / dominanza asimmetrica](./PR-pricing-offer.md) · principio
- `PR-006` [Decoy a prezzo identico (caso The Economist)](./PR-pricing-offer.md) · tecnica
- `PR-007` [Effetto compromesso ed extremeness aversion](./PR-pricing-offer.md) · principio
- `PR-008` [Good-better-best (tre livelli)](./PR-pricing-offer.md) · framework
- `PR-009` [Effetto center-stage](./PR-pricing-offer.md) · principio
- `PR-010` [Piano consigliato / "più scelto"](./PR-pricing-offer.md) · tecnica
- `PR-011` [Opzione "non scegliere" e scelta dei piani](./PR-pricing-offer.md) · principio
- `PR-012` [Ordine dei prezzi: dal più caro al più economico](./PR-pricing-offer.md) · tecnica
- `PR-013` [Prezzi che finiscono in 9 (charm pricing)](./PR-pricing-offer.md) · tecnica
- `PR-014` [Left-digit effect](./PR-pricing-offer.md) · principio
- `PR-015` [Right-digit effect negli sconti](./PR-pricing-offer.md) · tecnica
- `PR-016` [Facilità di calcolo della differenza](./PR-pricing-offer.md) · principio
- `PR-017` [Distanza fisica tra prezzo pieno e scontato](./PR-pricing-offer.md) · tecnica
- `PR-018` [Congruenza visiva: prezzo scontato più piccolo](./PR-pricing-offer.md) · tecnica
- `PR-019` [Prezzi tondi vs prezzi precisi](./PR-pricing-offer.md) · principio
- `PR-020` [Prezzi "corti" a voce: niente virgole e centesimi](./PR-pricing-offer.md) · tecnica
- `PR-021` [Rimozione del simbolo di valuta](./PR-pricing-offer.md) · tecnica
- `PR-022` [Ordine prezzo/quantità nei pacchetti](./PR-pricing-offer.md) · tecnica
- `PR-023` [Valutabilità: "less is better"](./PR-pricing-offer.md) · principio
- `PR-024` [Toggle mensile/annuale con risparmio esplicito](./PR-pricing-offer.md) · tecnica
- `PR-025` [Pennies-a-day (riformulazione temporale)](./PR-pricing-offer.md) · tecnica
- `PR-026` [Tempistica del pagamento e consumo](./PR-pricing-offer.md) · principio
- `PR-027` [Prezzo partizionato](./PR-pricing-offer.md) · tecnica
- `PR-028` [Partizionare per far notare i benefici](./PR-pricing-offer.md) · tecnica
- `PR-029` [Drip pricing (costi rivelati durante il funnel)](./PR-pricing-offer.md) · tecnica
- `PR-030` [Costi extra e totale visibile (abbandono)](./PR-pricing-offer.md) · principio
- `PR-031` [Soglia di spedizione gratuita](./PR-pricing-offer.md) · tecnica
- `PR-032` [Effetto prezzo zero ("gratis")](./PR-pricing-offer.md) · principio
- `PR-033` [Freemium](./PR-pricing-offer.md) · framework
- `PR-034` [Free trial](./PR-pricing-offer.md) · framework
- `PR-035` [Reverse trial](./PR-pricing-offer.md) · framework
- `PR-036` [Price bundling](./PR-pricing-offer.md) · tecnica
- `PR-037` [Bundling e consumo (transaction decoupling)](./PR-pricing-offer.md) · principio
- `PR-038` [Unbundling (scomporre per abbassare l'ingresso)](./PR-pricing-offer.md) · tecnica
- `PR-039` [Sconto percentuale vs assoluto (rule of 100)](./PR-pricing-offer.md) · tecnica
- `PR-040` [Bonus (più prodotto) vs sconto (meno prezzo)](./PR-pricing-offer.md) · tecnica
- `PR-041` [BOGO e sconti di quantità](./PR-pricing-offer.md) · tecnica
- `PR-042` [Parola "saldo/offerta" accanto al prezzo](./PR-pricing-offer.md) · tecnica
- `PR-043` [Garanzia del prezzo più basso (price matching)](./PR-pricing-offer.md) · tecnica
- `PR-044` [Dolore di pagare (pain of paying)](./PR-pricing-offer.md) · principio
- `PR-045` ["Una piccola commissione": minimizzare a parole](./PR-pricing-offer.md) · tecnica
- `PR-046` [Metodo di pagamento: carta e strumenti "disaccoppiati"](./PR-pricing-offer.md) · principio
- `PR-047` [Rate e Buy Now Pay Later](./PR-pricing-offer.md) · tecnica
- `PR-048` [Piano di pagamento interno con sovrapprezzo](./PR-pricing-offer.md) · tecnica
- `PR-049` [Contabilità mentale e valore di transazione](./PR-pricing-offer.md) · principio
- `PR-050` [Sunk cost e prepagato](./PR-pricing-offer.md) · principio
- `PR-051` [Prezzo come segnale di qualità](./PR-pricing-offer.md) · principio
- `PR-052` [Prestige pricing e prezzi tondi nel lusso](./PR-pricing-offer.md) · tecnica
- `PR-053` [Aumento di prezzo annunciato](./PR-pricing-offer.md) · tecnica
- `PR-054` [Equità percepita del prezzo](./PR-pricing-offer.md) · principio
- `PR-055` [Pay what you want (PWYW)](./PR-pricing-offer.md) · tecnica
- `PR-056` [Abbonamento vs acquisto una tantum](./PR-pricing-offer.md) · framework
- `PR-057` [Pricing basato sul valore](./PR-pricing-offer.md) · framework
- `PR-058` [WTP prima di costruire (Monetizing Innovation)](./PR-pricing-offer.md) · framework
- `PR-059` [Van Westendorp Price Sensitivity Meter](./PR-pricing-offer.md) · framework
- `PR-060` [Localizzazione del prezzo e PPP](./PR-pricing-offer.md) · tecnica
- `PR-061` [Pricing a pilota (pilot pricing)](./PR-pricing-offer.md) · tecnica
- `PR-062` [Retainer vs progetto](./PR-pricing-offer.md) · framework
- `PR-063` [Servizi "productized" a prezzo fisso](./PR-pricing-offer.md) · framework
- `PR-064` [Loyalty pricing e prezzo per clienti esistenti](./PR-pricing-offer.md) · tecnica
- `PR-065` [Value Equation (Hormozi)](./PR-pricing-offer.md) · framework
- `PR-066` [Grand Slam Offer](./PR-pricing-offer.md) · framework
- `PR-067` [Prezzo premium per scelta ("Charge what it's worth")](./PR-pricing-offer.md) · principio
- `PR-068` [Lista ostacoli → soluzioni come struttura dell'offerta](./PR-pricing-offer.md) · tecnica
- `PR-069` [Value stack ("la pila")](./PR-pricing-offer.md) · tecnica
- `PR-070` [Naming dell'offerta (MAGIC)](./PR-pricing-offer.md) · tecnica
- `PR-071` [Bonus](./PR-pricing-offer.md) · tecnica
- `PR-072` [Irresistible Offer (Joyner)](./PR-pricing-offer.md) · framework
- `PR-073` [Order bump](./PR-pricing-offer.md) · tecnica
- `PR-074` [Upsell, downsell, cross-sell: logica di prezzo](./PR-pricing-offer.md) · framework
- `PR-075` [Value ladder](./PR-pricing-offer.md) · framework
- `PR-076` [Tripwire / offerta low-ticket di ingresso](./PR-pricing-offer.md) · tecnica
- `PR-077` [Livelli DIY / DWY / DFY](./PR-pricing-offer.md) · framework
- `PR-078` [Godfather Offer (Suby)](./PR-pricing-offer.md) · framework
- `PR-079` [Mostrare il prezzo vs "contattaci"](./PR-pricing-offer.md) · principio
- `PR-080` [Tempistica del prezzo in sales page e VSL](./PR-pricing-offer.md) · tecnica
- `PR-081` [Ancora del costo dell'inazione e ROI](./PR-pricing-offer.md) · tecnica
- `PR-082` [Garanzia come componente dell'offerta](./PR-pricing-offer.md) · tecnica
- `PR-083` [Scarsità e urgenza dentro l'offerta](./PR-pricing-offer.md) · tecnica
- `PR-084` [Framing con "solo" e importi minimizzati](./PR-pricing-offer.md) · tecnica
- `PR-085` [Numero di piani e choice overload](./PR-pricing-offer.md) · principio
- `PR-086` [Prezzi che finiscono in 7](./PR-pricing-offer.md) · tecnica
- `PR-087` [Prezzo per unità e metrica di prezzo](./PR-pricing-offer.md) · tecnica
- `PR-088` [Assortimento con taglia grande aggiunta (alzare il default)](./PR-pricing-offer.md) · tecnica

### RR · Inversione del rischio (37)

- `RR-001` [Principio di inversione del rischio](./RR-risk-reversal.md) · principio
- `RR-002` [Garanzia "soddisfatti o rimborsati" incondizionata](./RR-risk-reversal.md) · tecnica
- `RR-003` [Garanzia condizionata](./RR-risk-reversal.md) · tecnica
- `RR-004` [Garanzia di risultato (performance guarantee)](./RR-risk-reversal.md) · tecnica
- `RR-005` [Garanzia "meglio del rimborso"](./RR-risk-reversal.md) · tecnica
- `RR-006` [Rimborso doppio (double-your-money-back)](./RR-risk-reversal.md) · tecnica
- `RR-007` [Anti-garanzia ("tutte le vendite sono definitive")](./RR-risk-reversal.md) · tecnica
- `RR-008` [Garanzia implicita](./RR-risk-reversal.md) · tecnica
- `RR-009` [Tassonomia delle garanzie di Hormozi](./RR-risk-reversal.md) · framework
- `RR-010` [Durata della garanzia](./RR-risk-reversal.md) · principio
- `RR-011` [Leniency della politica di reso](./RR-risk-reversal.md) · principio
- `RR-012` [Reso gratuito](./RR-risk-reversal.md) · tecnica
- `RR-013` [Spedizione gratuita e l'effetto zero](./RR-risk-reversal.md) · principio
- `RR-014` [Prova prima di comprare (try before you buy)](./RR-risk-reversal.md) · tecnica
- `RR-015` [Campioni e dimostrazioni](./RR-risk-reversal.md) · tecnica
- `RR-016` [Garanzia con nome proprio](./RR-risk-reversal.md) · tecnica
- `RR-017` [Garanzie e warranty come segnale di qualità](./RR-risk-reversal.md) · principio
- `RR-018` [Free trial con carta (opt-out) o senza carta (opt-in)](./RR-risk-reversal.md) · tecnica
- `RR-019` [Freemium](./RR-risk-reversal.md) · tecnica
- `RR-020` ["Disdici quando vuoi" e nessun vincolo](./RR-risk-reversal.md) · tecnica
- `RR-021` [Pilota o progetto di prova](./RR-risk-reversal.md) · tecnica
- `RR-022` [Consulenza o call gratuita](./RR-risk-reversal.md) · tecnica
- `RR-023` [Demo del prodotto](./RR-risk-reversal.md) · tecnica
- `RR-024` [Blocco del prezzo (price-lock)](./RR-risk-reversal.md) · tecnica
- `RR-025` [Paga dopo i risultati](./RR-risk-reversal.md) · tecnica
- `RR-026` [Deposito o acconto rimborsabile](./RR-risk-reversal.md) · tecnica
- `RR-027` [Escrow e pagamento protetto da terzi](./RR-risk-reversal.md) · tecnica
- `RR-028` [Testimonianze che smontano un'obiezione](./RR-risk-reversal.md) · tecnica
- `RR-029` [Microcopy di rassicurazione vicino alla CTA](./RR-risk-reversal.md) · tecnica
- `RR-030` [FAQ come gestione delle obiezioni](./RR-risk-reversal.md) · tecnica
- `RR-031` ["Per chi è / per chi non è"](./RR-risk-reversal.md) · tecnica
- `RR-032` [Framing "senza rischio" nel copy](./RR-risk-reversal.md) · tecnica
- `RR-033` [Riduzione del rischio sociale](./RR-risk-reversal.md) · principio
- `RR-034` [Garanzia di servizio ("lavoriamo finché")](./RR-risk-reversal.md) · tecnica
- `RR-035` [Garanzia di prezzo (price match / rimborso differenza)](./RR-risk-reversal.md) · tecnica
- `RR-036` [Rassicurazione post-acquisto e survey di soddisfazione](./RR-risk-reversal.md) · tecnica
- `RR-037` [Matrice dei rischi del buyer](./RR-risk-reversal.md) · framework

### AF · Attrito e architettura della scelta (44)

- `AF-001` [Architettura della scelta (choice architecture)](./AF-friction-choice-architecture.md) · framework
- `AF-002` [Effetto default](./AF-friction-choice-architecture.md) · principio
- `AF-003` [Opt-out vs opt-in (iscrizione automatica)](./AF-friction-choice-architecture.md) · tecnica
- `AF-004` [Add-on e opzioni preselezionate](./AF-friction-choice-architecture.md) · tecnica
- `AF-005` [Default intelligenti (smart defaults)](./AF-friction-choice-architecture.md) · tecnica
- `AF-006` [Sovraccarico di scelta (choice overload)](./AF-friction-choice-architecture.md) · principio
- `AF-007` [Ridurre e curare le opzioni](./AF-friction-choice-architecture.md) · tecnica
- `AF-008` [Legge di Hick (Hick–Hyman)](./AF-friction-choice-architecture.md) · principio
- `AF-009` [Partizionare le opzioni (partition dependence)](./AF-friction-choice-architecture.md) · tecnica
- `AF-010` [Scelta sequenziale (restringere per passi)](./AF-friction-choice-architecture.md) · tecnica
- `AF-011` [Decision aids e tabelle di confronto](./AF-friction-choice-architecture.md) · tecnica
- `AF-012` [Raccomandazioni che riducono lo sforzo](./AF-friction-choice-architecture.md) · tecnica
- `AF-013` [Attrito come killer della conversione](./AF-friction-choice-architecture.md) · principio
- `AF-014` [Sludge e sludge audit](./AF-friction-choice-architecture.md) · framework
- `AF-015` [Attrito buono: qualificazione e valore percepito](./AF-friction-choice-architecture.md) · principio
- `AF-016` [Labor illusion ed effort heuristic](./AF-friction-choice-architecture.md) · principio
- `AF-017` [EAST (Easy, Attractive, Social, Timely)](./AF-friction-choice-architecture.md) · framework
- `AF-018` [Numero di campi del form](./AF-friction-choice-architecture.md) · principio
- `AF-019` [Il campo che confonde: caso Expedia "Company"](./AF-friction-choice-architecture.md) · tecnica
- `AF-020` [Form multi-step (breadcrumb technique)](./AF-friction-choice-architecture.md) · tecnica
- `AF-021` [Campi sensibili (telefono, dati personali)](./AF-friction-choice-architecture.md) · principio
- `AF-022` [Guest checkout: il "pulsante da 300 milioni"](./AF-friction-choice-architecture.md) · tecnica
- `AF-023` [Account forzato e password come attrito](./AF-friction-choice-architecture.md) · principio
- `AF-024` [Abbandono del carrello e le sue cause](./AF-friction-choice-architecture.md) · principio
- `AF-025` [Velocità della pagina e conversione](./AF-friction-choice-architecture.md) · principio
- `AF-026` [One-click e dati salvati](./AF-friction-choice-architecture.md) · tecnica
- `AF-027` [Checkout accelerati e wallet (Shop Pay, Apple Pay, Google Pay, PayPal)](./AF-friction-choice-architecture.md) · tecnica
- `AF-028` [Costo dei CAPTCHA](./AF-friction-choice-architecture.md) · principio
- `AF-029` [Social login e registrazione delegata](./AF-friction-choice-architecture.md) · tecnica
- `AF-030` [Digital nudging](./AF-friction-choice-architecture.md) · framework
- `AF-031` [23 Ways to Nudge (Caraban et al.)](./AF-friction-choice-architecture.md) · framework
- `AF-032` [Design with Intent (lenti)](./AF-friction-choice-architecture.md) · framework
- `AF-033` [Fogg Behavior Model (B = MAP)](./AF-friction-choice-architecture.md) · framework
- `AF-034` [Quanto funzionano davvero i nudge (Mertens 2022 vs Maier 2022)](./AF-friction-choice-architecture.md) · principio
- `AF-035` [Implementation intentions (piano "quando e dove")](./AF-friction-choice-architecture.md) · tecnica
- `AF-036` [Prompt e promemoria tempestivi (Timely)](./AF-friction-choice-architecture.md) · tecnica
- `AF-037` [Autofill e dati precompilati](./AF-friction-choice-architecture.md) · tecnica
- `AF-038` [Chiarezza su "cosa succede dopo"](./AF-friction-choice-architecture.md) · principio
- `AF-039` [Trasparenza del processo e stato del sistema](./AF-friction-choice-architecture.md) · principio
- `AF-040` [Paralisi decisionale e rinvio (deferral)](./AF-friction-choice-architecture.md) · principio
- `AF-041` [Costo totale visibile in anticipo](./AF-friction-choice-architecture.md) · tecnica
- `AF-042` [Metodi di pagamento attesi e pagamenti mobile](./AF-friction-choice-architecture.md) · tecnica
- `AF-043` [Attrito asimmetrico (facile entrare, difficile uscire)](./AF-friction-choice-architecture.md) · tecnica
- `AF-044` [Scelta attiva (forced choice) vs default](./AF-friction-choice-architecture.md) · tecnica

### IP · Impegno progressivo (43)

- `IP-001` [Impegno e coerenza (commitment & consistency)](./IP-progressive-commitment.md) · principio
- `IP-002` [Foot-in-the-door (piede nella porta)](./IP-progressive-commitment.md) · tecnica
- `IP-003` [Door-in-the-face (porta in faccia)](./IP-progressive-commitment.md) · tecnica
- `IP-004` [Low-ball (impegno, poi costo)](./IP-progressive-commitment.md) · tecnica
- `IP-005` [That's-not-all ("e non è finita")](./IP-progressive-commitment.md) · tecnica
- `IP-006` [Labeling (etichettare l'identità)](./IP-progressive-commitment.md) · tecnica
- `IP-007` [Goal gradient (gradiente dell'obiettivo)](./IP-progressive-commitment.md) · principio
- `IP-008` [Endowed progress (progresso regalato)](./IP-progressive-commitment.md) · tecnica
- `IP-009` [Barre di progresso nei funnel](./IP-progressive-commitment.md) · tecnica
- `IP-010` [Effetto IKEA](./IP-progressive-commitment.md) · principio
- `IP-011` [Effort justification](./IP-progressive-commitment.md) · principio
- `IP-012` [Costi irrecuperabili nel funnel (sunk cost)](./IP-progressive-commitment.md) · principio
- `IP-013` [Open loop (effetto Zeigarnik / Ovsiankina)](./IP-progressive-commitment.md) · principio
- `IP-014` [Disrupt-then-reframe](./IP-progressive-commitment.md) · tecnica
- `IP-015` [Micro-impegni e yes-ladder](./IP-progressive-commitment.md) · tecnica
- `IP-016` [Quiz funnel (Ask Method e simili)](./IP-progressive-commitment.md) · tecnica
- `IP-017` [Calcolatori e configuratori](./IP-progressive-commitment.md) · tecnica
- `IP-018` [Scorecard e self-assessment](./IP-progressive-commitment.md) · tecnica
- `IP-019` [Lead magnet](./IP-progressive-commitment.md) · tecnica
- `IP-020` [Tripwire (prima piccola transazione)](./IP-progressive-commitment.md) · tecnica
- `IP-021` [Free tool (strumento gratuito)](./IP-progressive-commitment.md) · tecnica
- `IP-022` [Freemium come impegno](./IP-progressive-commitment.md) · tecnica
- `IP-023` [Attivazione e "aha moment"](./IP-progressive-commitment.md) · principio
- `IP-024` [Streak (serie di giorni consecutivi)](./IP-progressive-commitment.md) · tecnica
- `IP-025` [Gamification (evidenza e framework)](./IP-progressive-commitment.md) · framework
- `IP-026` [Punti, soglie e programmi fedeltà](./IP-progressive-commitment.md) · tecnica
- `IP-027` [Badge, livelli e status](./IP-progressive-commitment.md) · tecnica
- `IP-028` [Fase "Investment" del modello Hooked](./IP-progressive-commitment.md) · framework
- `IP-029` [Valore memorizzato (stored value)](./IP-progressive-commitment.md) · principio
- `IP-030` [Personalizzazione fatta dall'utente (customization)](./IP-progressive-commitment.md) · tecnica
- `IP-031` [Impegno pubblico](./IP-progressive-commitment.md) · tecnica
- `IP-032` [Impegno scritto e commitment contract](./IP-progressive-commitment.md) · tecnica
- `IP-033` [Etichette d'identità ("diventa un…" vs "fai…")](./IP-progressive-commitment.md) · tecnica
- `IP-034` [Pre-commitment (impegnarsi oggi per domani)](./IP-progressive-commitment.md) · tecnica
- `IP-035` [Scegliere presto un'opzione (impegno precoce sulla scelta)](./IP-progressive-commitment.md) · tecnica
- `IP-036` [Funnel webinar: registrazione → presenza → offerta](./IP-progressive-commitment.md) · tecnica
- `IP-037` [Application funnel (candidatura per l'high-ticket)](./IP-progressive-commitment.md) · tecnica
- `IP-038` [Prenotare una call come impegno](./IP-progressive-commitment.md) · tecnica
- `IP-039` [Depositi e acconti](./IP-progressive-commitment.md) · tecnica
- `IP-040` [Two-step opt-in (clic prima del form)](./IP-progressive-commitment.md) · tecnica
- `IP-041` [Breadcrumb technique (domande facili prima, dati personali dopo)](./IP-progressive-commitment.md) · tecnica
- `IP-042` [Prova del prodotto prima della registrazione ("shift left")](./IP-progressive-commitment.md) · tecnica
- `IP-043` [Checklist di onboarding](./IP-progressive-commitment.md) · tecnica

### EM · Emozione e narrativa (38)

- `EM-001` [Trasporto narrativo](./EM-emotion-narrative.md) · principio
- `EM-002` [Storie vs statistiche](./EM-emotion-narrative.md) · principio
- `EM-003` [Effetto vittima identificabile (il singolo batte la massa)](./EM-emotion-narrative.md) · principio
- `EM-004` [Storytelling e ossitocina (Zak)](./EM-emotion-narrative.md) · principio
- `EM-005` [Accoppiamento neurale narratore–ascoltatore](./EM-emotion-narrative.md) · principio
- `EM-006` [StoryBrand SB7: il cliente è l'eroe](./EM-emotion-narrative.md) · framework
- `EM-007` [Viaggio dell'eroe (struttura narrativa)](./EM-emotion-narrative.md) · framework
- `EM-008` [Storia del fondatore / origin story](./EM-emotion-narrative.md) · tecnica
- `EM-009` [Before–After–Bridge](./EM-emotion-narrative.md) · framework
- `EM-010` [Problema–Agitazione–Soluzione (PAS) come meccanismo emotivo](./EM-emotion-narrative.md) · framework
- `EM-011` [Appelli alla paura con efficacia (EPPM)](./EM-emotion-narrative.md) · principio
- `EM-012` [Appelli alla colpa (e loro inversione)](./EM-emotion-narrative.md) · tecnica
- `EM-013` [Umorismo](./EM-emotion-narrative.md) · principio
- `EM-014` [Nostalgia](./EM-emotion-narrative.md) · principio
- `EM-015` [Meraviglia (awe)](./EM-emotion-narrative.md) · principio
- `EM-016` [Emozioni ad alta attivazione e viralità](./EM-emotion-narrative.md) · principio
- `EM-017` [Emotional targeting (metodo GetUplift)](./EM-emotion-narrative.md) · framework
- `EM-018` [Emozione vs razionalità: brand building di lungo periodo (Binet & Field)](./EM-emotion-narrative.md) · principio
- `EM-019` [Emisfero destro e "Lemon" (Orlando Wood)](./EM-emotion-narrative.md) · framework
- `EM-020` [Star Rating System1 (misura dell'emozione)](./EM-emotion-narrative.md) · framework
- `EM-021` [Affetto positivo e umore (Isen)](./EM-emotion-narrative.md) · principio
- `EM-022` [Desiderio aspirazionale e identità](./EM-emotion-narrative.md) · principio
- `EM-023` [Future pacing e simulazione mentale del "dopo"](./EM-emotion-narrative.md) · tecnica
- `EM-024` [Life-Force 8 (Cashvertising, Whitman)](./EM-emotion-narrative.md) · framework
- `EM-025` [One Sentence Persuasion (Blair Warren)](./EM-emotion-narrative.md) · framework
- `EM-026` [Linguaggio sensoriale e multisensoriale](./EM-emotion-narrative.md) · tecnica
- `EM-027` [Framing del "nemico"](./EM-emotion-narrative.md) · tecnica
- `EM-028` [Framing della trasformazione](./EM-emotion-narrative.md) · tecnica
- `EM-029` [Rimpianto anticipato](./EM-emotion-narrative.md) · principio
- `EM-030` [Simulazione motoria dalla raffigurazione del prodotto](./EM-emotion-narrative.md) · principio
- `EM-031` [Orgoglio e autostima del cliente](./EM-emotion-narrative.md) · tecnica
- `EM-032` [Appartenenza e unità ("noi")](./EM-emotion-narrative.md) · principio
- `EM-033` [Momenti di picco (Power of Moments)](./EM-emotion-narrative.md) · framework
- `EM-034` [Sorpresa e delight](./EM-emotion-narrative.md) · tecnica
- `EM-035` [Empatia esplicita (rispecchiare la situazione)](./EM-emotion-narrative.md) · tecnica
- `EM-036` [Immagini vivide e concretezza](./EM-emotion-narrative.md) · principio
- `EM-037` [Musica (cenno)](./EM-emotion-narrative.md) · principio
- `EM-038` [Emozione del colore (cenno)](./EM-emotion-narrative.md) · principio

### RE · Reciprocità (20)

- `RE-001` [Norma di reciprocità](./RE-reciprocity.md) · principio
- `RE-002` [Dono inatteso e personalizzato (studio delle caramelle)](./RE-reciprocity.md) · principio
- `RE-003` [Incentivi prepagati (incondizionati) vs promessi (condizionati)](./RE-reciprocity.md) · principio
- `RE-004` [Nota scritta a mano / messaggio personale](./RE-reciprocity.md) · tecnica
- `RE-005` [Lead magnet come dono](./RE-reciprocity.md) · tecnica
- `RE-006` ["Regala i segreti, vendi l'implementazione" (Hormozi)](./RE-reciprocity.md) · framework
- `RE-007` [Jab, Jab, Jab, Right Hook (Gary Vaynerchuk)](./RE-reciprocity.md) · framework
- `RE-008` [Content marketing "give first"](./RE-reciprocity.md) · principio
- `RE-009` [Strumenti gratuiti (free tools)](./RE-reciprocity.md) · tecnica
- `RE-010` [Audit / analisi gratuita](./RE-reciprocity.md) · tecnica
- `RE-011` [Campioni gratuiti](./RE-reciprocity.md) · tecnica
- `RE-012` [Free trial come dono (non solo come riduzione del rischio)](./RE-reciprocity.md) · tecnica
- `RE-013` [Concessioni reciproche (door-in-the-face)](./RE-reciprocity.md) · tecnica
- `RE-014` ["That's-not-all" (aggiungere prima che decida)](./RE-reciprocity.md) · tecnica
- `RE-015` [Bonus a sorpresa dopo l'acquisto](./RE-reciprocity.md) · tecnica
- `RE-016` [Doni non richiesti per posta (B2B / hospitality)](./RE-reciprocity.md) · tecnica
- `RE-017` [Webinar "value-first"](./RE-reciprocity.md) · tecnica
- `RE-018` [Limiti della reciprocità: quando il dono sembra un'esca](./RE-reciprocity.md) · principio
- `RE-019` [Spedizione gratuita come dono](./RE-reciprocity.md) · tecnica
- `RE-020` [Intent-based branding (Frank Kern)](./RE-reciprocity.md) · framework

### PE · Pertinenza e personalizzazione (25)

- `PE-001` [Message match (annuncio ↔ headline)](./PE-relevance-personalization.md) · principio
- `PE-002` [Dynamic Text Replacement (DTR)](./PE-relevance-personalization.md) · tecnica
- `PE-003` [Segmentazione per sorgente di traffico](./PE-relevance-personalization.md) · tecnica
- `PE-004` [Persuasion profiling (Kaptein)](./PE-relevance-personalization.md) · principio
- `PE-005` [CTA personalizzate (HubSpot smart CTA)](./PE-relevance-personalization.md) · tecnica
- `PE-006` [Targeting psicologico (tratti di personalità)](./PE-relevance-personalization.md) · principio
- `PE-007` [Messaggi su misura (tailoring): quanto vale davvero](./PE-relevance-personalization.md) · principio
- `PE-008` [Effetto di autoreferenza](./PE-relevance-personalization.md) · principio
- `PE-009` [Nome nell'oggetto email (e personalizzazione "non informativa")](./PE-relevance-personalization.md) · tecnica
- `PE-010` [Riconoscimento del visitatore di ritorno](./PE-relevance-personalization.md) · tecnica
- `PE-011` [Targeting per livello di consapevolezza (Schwartz)](./PE-relevance-personalization.md) · framework
- `PE-012` [Pertinenza e coinvolgimento (ELM)](./PE-relevance-personalization.md) · principio
- `PE-013` [Effetto cocktail party](./PE-relevance-personalization.md) · principio
- `PE-014` [Linguaggio "per te" e focus sul lettore](./PE-relevance-personalization.md) · tecnica
- `PE-015` [Raccomandazioni personalizzate](./PE-relevance-personalization.md) · tecnica
- `PE-016` [Auto-segmentazione in home ("Sono un…")](./PE-relevance-personalization.md) · tecnica
- `PE-017` [Landing per persona (lookalike pages)](./PE-relevance-personalization.md) · tecnica
- `PE-018` [Personalizzazione via quiz](./PE-relevance-personalization.md) · tecnica
- `PE-019` [Paradosso privacy–personalizzazione ("creepy")](./PE-relevance-personalization.md) · principio
- `PE-020` [Adattamento culturale e localizzazione](./PE-relevance-personalization.md) · principio
- `PE-021` [Pagine ABM (account-based)](./PE-relevance-personalization.md) · tecnica
- `PE-022` [Video personalizzati](./PE-relevance-personalization.md) · tecnica
- `PE-023` [Personalizzazione contestuale (tempo, meteo, luogo, dispositivo)](./PE-relevance-personalization.md) · tecnica
- `PE-024` [Personalizzazione del momento d'invio](./PE-relevance-personalization.md) · tecnica
- `PE-025` [Prezzi personalizzati e dinamici](./PE-relevance-personalization.md) · tecnica

### RC · Recupero (31)

- `RC-001` [Exit-intent offer](./RC-recovery.md) · tecnica
- `RC-002` [Timing dei popup: ritardo e pagine viste](./RC-recovery.md) · principio
- `RC-003` [Spin-to-win e popup gamificati](./RC-recovery.md) · tecnica
- `RC-004` [Popup a due step (yes/no, click-to-open)](./RC-recovery.md) · tecnica
- `RC-005` [Popup: incentivo, countdown e segmentazione del pubblico](./RC-recovery.md) · tecnica
- `RC-006` [Email di carrello abbandonato](./RC-recovery.md) · tecnica
- `RC-007` [Timing della sequenza di carrello abbandonato](./RC-recovery.md) · tecnica
- `RC-008` [Incentivo nel recupero vs "allenare ad abbandonare"](./RC-recovery.md) · principio
- `RC-009` [SMS di carrello abbandonato](./RC-recovery.md) · tecnica
- `RC-010` [Browse abandonment](./RC-recovery.md) · tecnica
- `RC-011` [Retargeting: generico vs dinamico (stadio della decisione)](./RC-recovery.md) · principio
- `RC-012` [Retargeting: effetto causale, frequenza e tempismo](./RC-recovery.md) · principio
- `RC-013` [Back-in-stock (avvisami quando torna disponibile)](./RC-recovery.md) · tecnica
- `RC-014` [Avviso di calo prezzo](./RC-recovery.md) · tecnica
- `RC-015` [Promemoria wishlist e "salvati per dopo"](./RC-recovery.md) · tecnica
- `RC-016` [Winback dei clienti persi](./RC-recovery.md) · tecnica
- `RC-017` [Flusso di cancellazione con offerte di salvataggio (save flow)](./RC-recovery.md) · tecnica
- `RC-018` [Dunning e churn involontario](./RC-recovery.md) · tecnica
- `RC-019` [Targeting delle azioni di retention per sensibilità, non per rischio](./RC-recovery.md) · principio
- `RC-020` [Re-engagement degli iscritti inattivi](./RC-recovery.md) · tecnica
- `RC-021` [Downsell dopo un'obiezione](./RC-recovery.md) · framework
- `RC-022` [Sequenza di urgenza a scadenza (chiusura lancio)](./RC-recovery.md) · tecnica
- `RC-023` [Replay del webinar con scadenza](./RC-recovery.md) · tecnica
- `RC-024` [Speed-to-lead (tempo di risposta ai lead)](./RC-recovery.md) · principio
- `RC-025` [Missed-call text back (richiamata via SMS automatica)](./RC-recovery.md) · tecnica
- `RC-026` [Numero e cadenza dei follow-up](./RC-recovery.md) · principio
- `RC-027` [Lead nurturing (sequenze drip)](./RC-recovery.md) · framework
- `RC-028` [Promemoria "lasciato a metà" (Zeigarnik vs Ovsiankina)](./RC-recovery.md) · principio
- `RC-029` [Promemoria in framing di perdita](./RC-recovery.md) · principio
- `RC-030` [Promemoria con social proof e scarsità](./RC-recovery.md) · tecnica
- `RC-031` [Push notification e chat proattiva](./RC-recovery.md) · tecnica

### PC · Dopo la conversione (30)

- `PC-001` [Thank-you page con un solo prossimo passo](./PC-post-conversion.md) · tecnica
- `PC-002` [Upsell one-click post-acquisto](./PC-post-conversion.md) · tecnica
- `PC-003` [Order bump (pre-acquisto, nel checkout)](./PC-post-conversion.md) · tecnica
- `PC-004` [Cross-sell post-acquisto e email di riacquisto](./PC-post-conversion.md) · tecnica
- `PC-005` [Riduzione del rimorso dell'acquirente (dissonanza post-acquisto)](./PC-post-conversion.md) · principio
- `PC-006` [Scelte reversibili e soddisfazione](./PC-post-conversion.md) · principio
- `PC-007` [Welcome sequence](./PC-post-conversion.md) · tecnica
- `PC-008` [Onboarding verso il primo valore (time to value)](./PC-post-conversion.md) · framework
- `PC-009` [Peak-end rule nell'esperienza cliente](./PC-post-conversion.md) · principio
- `PC-010` [Momenti memorabili (Power of Moments: elevation, insight, pride, connection)](./PC-post-conversion.md) · framework
- `PC-011` [Unboxing experience](./PC-post-conversion.md) · tecnica
- `PC-012` [Surprise & delight e talk trigger](./PC-post-conversion.md) · tecnica
- `PC-013` [Programma referral: struttura e casi (Dropbox, PayPal)](./PC-post-conversion.md) · tecnica
- `PC-014` [Valore dei clienti referenziati](./PC-post-conversion.md) · principio
- `PC-015` [Dimensione e destinatario del premio referral](./PC-post-conversion.md) · principio
- `PC-016` [Passaparola progettato (STEPPS, Contagious)](./PC-post-conversion.md) · framework
- `PC-017` [UGC e programma ambassador](./PC-post-conversion.md) · tecnica
- `PC-018` [Richiesta di recensioni: tempistica](./PC-post-conversion.md) · tecnica
- `PC-019` [NPS (Net Promoter Score) e i suoi limiti](./PC-post-conversion.md) · framework
- `PC-020` [Programmi fedeltà: endowed progress e goal gradient](./PC-post-conversion.md) · tecnica
- `PC-021` [Status a livelli (tier)](./PC-post-conversion.md) · tecnica
- `PC-022` [IKEA effect nell'onboarding](./PC-post-conversion.md) · principio
- `PC-023` [Community e membership](./PC-post-conversion.md) · tecnica
- `PC-024` [Habit loop (Hooked)](./PC-post-conversion.md) · framework
- `PC-025` [Conversione degli acquirenti in abbonati (continuity)](./PC-post-conversion.md) · tecnica
- `PC-026` [Affermazione della scelta ("hai fatto un'ottima scelta")](./PC-post-conversion.md) · tecnica
- `PC-027` [Retention, espansione e check-in di customer success](./PC-post-conversion.md) · framework
- `PC-028` [Email di rassicurazione e "cosa succede ora"](./PC-post-conversion.md) · tecnica
- `PC-029` [Sondaggio post-acquisto "Come ci hai conosciuto?"](./PC-post-conversion.md) · tecnica
- `PC-030` [Funnel LTV-first (Money Models di Hormozi)](./PC-post-conversion.md) · framework

### CP · Copywriting (96)

- `CP-001` [Canalizzare il desiderio di massa](./CP-copywriting.md) · principio
- `CP-002` [Consapevolezza 1 — Most aware](./CP-copywriting.md) · framework
- `CP-003` [Consapevolezza 2 — Product aware](./CP-copywriting.md) · framework
- `CP-004` [Consapevolezza 3 — Solution aware](./CP-copywriting.md) · framework
- `CP-005` [Consapevolezza 4 — Problem aware](./CP-copywriting.md) · framework
- `CP-006` [Consapevolezza 5 — Unaware](./CP-copywriting.md) · framework
- `CP-007` [Sofisticazione 1 — Primo nel mercato](./CP-copywriting.md) · framework
- `CP-008` [Sofisticazione 2 — Promessa ampliata](./CP-copywriting.md) · framework
- `CP-009` [Sofisticazione 3 — Nuovo meccanismo](./CP-copywriting.md) · framework
- `CP-010` [Sofisticazione 4 — Meccanismo ampliato](./CP-copywriting.md) · framework
- `CP-011` [Sofisticazione 5 — Identificazione](./CP-copywriting.md) · framework
- `CP-012` [Big Idea e Regola dell'Uno](./CP-copywriting.md) · principio
- `CP-013` [Unique mechanism (meccanismo del problema e della soluzione)](./CP-copywriting.md) · tecnica
- `CP-014` [USP — Unique Selling Proposition (Reeves)](./CP-copywriting.md) · principio
- `CP-015` [Value proposition in una riga (chiarezza prima di tutto)](./CP-copywriting.md) · principio
- `CP-016` [Primato della headline](./CP-copywriting.md) · principio
- `CP-017` [Tre classi di headline di Caples (self-interest > news > curiosità)](./CP-copywriting.md) · framework
- `CP-018` [Headline di notizia (news, "nuovo", "finalmente")](./CP-copywriting.md) · tecnica
- `CP-019` [4U (urgente, unico, ultra-specifico, utile)](./CP-copywriting.md) · framework
- `CP-020` [Headline "Come…" (how-to)](./CP-copywriting.md) · tecnica
- `CP-021` [Numeri nelle headline](./CP-copywriting.md) · tecnica
- `CP-022` [Headline a domanda](./CP-copywriting.md) · tecnica
- `CP-023` [Curiosity gap (Loewenstein)](./CP-copywriting.md) · principio
- `CP-024` [Parole negative nelle headline](./CP-copywriting.md) · tecnica
- `CP-025` [Limiti del clickbait (curiosità senza beneficio)](./CP-copywriting.md) · principio
- `CP-026` [Specificità](./CP-copywriting.md) · principio
- `CP-027` [Proof stacking (accumulo di prove)](./CP-copywriting.md) · tecnica
- `CP-028` [Features → advantages → benefits (FAB)](./CP-copywriting.md) · framework
- `CP-029` [Test "E quindi?" (so what?)](./CP-copywriting.md) · tecnica
- `CP-030` [Voice of customer e message mining](./CP-copywriting.md) · tecnica
- `CP-031` [Review mining](./CP-copywriting.md) · tecnica
- `CP-032` [Jobs to be Done e le 4 forze del cambiamento](./CP-copywriting.md) · framework
- `CP-033` [AIDA](./CP-copywriting.md) · framework
- `CP-034` [PAS (Problem–Agitate–Solve)](./CP-copywriting.md) · framework
- `CP-035` [BAB (Before–After–Bridge)](./CP-copywriting.md) · framework
- `CP-036` [QUEST (Michel Fortin)](./CP-copywriting.md) · framework
- `CP-037` [ACCA / DAGMAR](./CP-copywriting.md) · framework
- `CP-038` [4P (Promise–Picture–Proof–Push)](./CP-copywriting.md) · framework
- `CP-039` [PASTOR (Ray Edwards)](./CP-copywriting.md) · framework
- `CP-040` [Star–Story–Solution](./CP-copywriting.md) · framework
- `CP-041` [StoryBrand SB7](./CP-copywriting.md) · framework
- `CP-042` [16-word sales letter (Albuquerque)](./CP-copywriting.md) · framework
- `CP-043` [RMBC (Research, Mechanism, Brief, Copy — Stefan Georgi)](./CP-copywriting.md) · framework
- `CP-044` [I sei tipi di lead (Masterson & Forde)](./CP-copywriting.md) · framework
- `CP-045` [Headline-storia di Caples ("They laughed when I sat down at the piano")](./CP-copywriting.md) · tecnica
- `CP-046` [Slippery slide e prima frase (Sugarman)](./CP-copywriting.md) · principio
- `CP-047` [Seeds of curiosity](./CP-copywriting.md) · tecnica
- `CP-048` [Open loops](./CP-copywriting.md) · tecnica
- `CP-049` [Fascination bullets](./CP-copywriting.md) · tecnica
- `CP-050` [Trigger psicologici di Sugarman](./CP-copywriting.md) · framework
- `CP-051` [Starving crowd (Halbert)](./CP-copywriting.md) · principio
- `CP-052` [Reason-why e salesmanship in print (Hopkins)](./CP-copywriting.md) · principio
- `CP-053` [Test con risposta tracciata, campioni e "Free" (Hopkins, Caples)](./CP-copywriting.md) · tecnica
- `CP-054` ["Perché" — la giustificazione (Langer 1978)](./CP-copywriting.md) · principio
- `CP-055` [Pronomi: "tu" e "io" nel copy](./CP-copywriting.md) · principio
- `CP-056` ["Ma sei libero di…" (BYAF)](./CP-copywriting.md) · tecnica
- `CP-057` ["Ti consiglio" vs "mi è piaciuto" (endorsement esplicito)](./CP-copywriting.md) · principio
- `CP-058` [Nomi invece di verbi (identità: "essere un…")](./CP-copywriting.md) · tecnica
- `CP-059` [Linguaggio di certezza](./CP-copywriting.md) · principio
- `CP-060` [Linguaggio che tiene l'attenzione (facilità + emozioni ad alto arousal)](./CP-copywriting.md) · principio
- `CP-061` [Domande nel copy e nella conversazione](./CP-copywriting.md) · tecnica
- `CP-062` [Concretezza linguistica](./CP-copywriting.md) · principio
- `CP-063` [Luntz: parole che funzionano (framing lessicale)](./CP-copywriting.md) · principio
- `CP-064` [Power words (con cautela)](./CP-copywriting.md) · tecnica
- `CP-065` [Leggibilità e livello di lettura](./CP-copywriting.md) · principio
- `CP-066` [Copy lungo vs corto](./CP-copywriting.md) · principio
- `CP-067` [Contro il "marketese": linguaggio oggettivo e conciso](./CP-copywriting.md) · principio
- `CP-068` [Sottotitoli per chi scansiona](./CP-copywriting.md) · tecnica
- `CP-069` [Il P.S.](./CP-copywriting.md) · tecnica
- `CP-070` [CTA che comunica valore (non compito)](./CP-copywriting.md) · tecnica
- `CP-071` [CTA in prima persona ("Inizia la **mia** prova")](./CP-copywriting.md) · tecnica
- `CP-072` ["Scopri di più" vs "Iscriviti" (Obama 2008)](./CP-copywriting.md) · tecnica
- `CP-073` [Microcopy vicino alla CTA (anxiety reducers)](./CP-copywriting.md) · tecnica
- `CP-074` [Copy per gestire le obiezioni](./CP-copywriting.md) · tecnica
- `CP-075` [FAQ come copy di vendita](./CP-copywriting.md) · tecnica
- `CP-076` [Testimonial: editing per risultati specifici](./CP-copywriting.md) · tecnica
- `CP-077` [Damaging admission (ammettere un difetto)](./CP-copywriting.md) · tecnica
- `CP-078` [Pre-headline / eyebrow](./CP-copywriting.md) · tecnica
- `CP-079` ["Per chi è / per chi non è"](./CP-copywriting.md) · tecnica
- `CP-080` [Ripetizione e illusory truth effect](./CP-copywriting.md) · principio
- `CP-081` [Rima come ragione (rhyme-as-reason) e figure retoriche](./CP-copywriting.md) · principio
- `CP-082` [Metafore e analogie](./CP-copywriting.md) · tecnica
- `CP-083` [Loss frame nel copy](./CP-copywriting.md) · tecnica
- `CP-084` [Copy di urgenza](./CP-copywriting.md) · tecnica
- `CP-085` [Reframing (Sutherland)](./CP-copywriting.md) · principio
- `CP-086` [Nominare l'offerta e il metodo](./CP-copywriting.md) · tecnica
- `CP-087` [Nemico / villain framing](./CP-copywriting.md) · tecnica
- `CP-088` [Umorismo](./CP-copywriting.md) · tecnica
- `CP-089` [Tono conversazionale](./CP-copywriting.md) · principio
- `CP-090` [Outcome / jobs messaging (vendere la situazione e il risultato)](./CP-copywriting.md) · principio
- `CP-091` [Differenziazione esplicita (B2B messaging, Wynter/Laja)](./CP-copywriting.md) · principio
- `CP-092` [Posizionamento (April Dunford, 5 componenti)](./CP-copywriting.md) · framework
- `CP-093` [Category design](./CP-copywriting.md) · principio
- `CP-094` ["Only statement" (Neumeier, *Zag*)](./CP-copywriting.md) · tecnica
- `CP-095` [Riscritture concrete prima/dopo (Marketing Examples)](./CP-copywriting.md) · tecnica
- `CP-096` [Microcopy dei form (reason-why per ogni campo)](./CP-copywriting.md) · tecnica

### DP · Dark pattern (54)

- `DP-001` [Tassonomia Brignull / deceptive.design](./DP-dark-patterns.md) · framework
- `DP-002` [Tassonomia Mathur et al. 2019: 15 tipi in 7 categorie, misurati su 11K siti](./DP-dark-patterns.md) · framework
- `DP-003` [Effetto dose-risposta: dark pattern "mild" vs "aggressive" (Luguri & Strahilevitz)](./DP-dark-patterns.md) · principio
- `DP-004` [Classifica di efficacia per singolo pattern (Luguri & Strahilevitz Studio 2)](./DP-dark-patterns.md) · principio
- `DP-005` [Studio Commissione Europea 2022: prevalenza (97%) ed esperimento su 7.430 consumatori](./DP-dark-patterns.md) · framework
- `DP-006` [OECD 2022: tassonomia "dark commercial patterns" e sintesi di efficacia](./DP-dark-patterns.md) · framework
- `DP-007` [Gray et al. 2018: 5 strategie (nagging, obstruction, sneaking, interface interference, forced action)](./DP-dark-patterns.md) · framework
- `DP-008` [Attributi di un dark pattern (Mathur, Mayer, Kshirsagar 2021)](./DP-dark-patterns.md) · framework
- `DP-009` [Prevalenza nelle app mobile e "cecità" degli utenti (Di Geronimo 2020; Gunawan 2021)](./DP-dark-patterns.md) · principio
- `DP-010` [Countdown timer falso / che si resetta](./DP-dark-patterns.md) · tecnica
- `DP-011` ["Limited time" senza scadenza e "solo per oggi"](./DP-dark-patterns.md) · tecnica
- `DP-012` [Fake low stock / high demand](./DP-dark-patterns.md) · tecnica
- `DP-013` [Activity notification falsa ("Maria da Milano ha appena comprato")](./DP-dark-patterns.md) · tecnica
- `DP-014` [Recensioni false acquistate (mercato delle fake reviews)](./DP-dark-patterns.md) · tecnica
- `DP-015` [Review fraud sulle piattaforme locali (Yelp)](./DP-dark-patterns.md) · tecnica
- `DP-016` [Preselection (opzione favorevole all'azienda già selezionata)](./DP-dark-patterns.md) · tecnica
- `DP-017` [Sneak into basket](./DP-dark-patterns.md) · tecnica
- `DP-018` [Drip pricing / hidden costs (StubHub)](./DP-dark-patterns.md) · tecnica
- `DP-019` [Hidden information (condizioni o prezzo in piccolo e in grigio)](./DP-dark-patterns.md) · tecnica
- `DP-020` [Hidden subscription / forced continuity (trial gratuito che diventa pagamento)](./DP-dark-patterns.md) · tecnica
- `DP-021` [Hard to cancel / roach motel ("Iliad" di Amazon Prime)](./DP-dark-patterns.md) · tecnica
- `DP-022` [Sfruttare l'inattenzione sui rinnovi (sludge passivo)](./DP-dark-patterns.md) · principio
- `DP-023` [Auto-renew come default: effetto netto può essere negativo](./DP-dark-patterns.md) · principio
- `DP-024` [Obstruction generale (sforzo asimmetrico tra opzioni)](./DP-dark-patterns.md) · tecnica
- `DP-025` [Trick question / trick wording (doppia negazione, conferma ambigua)](./DP-dark-patterns.md) · tecnica
- `DP-026` [Confirmshaming (rifiuto formulato per far vergognare)](./DP-dark-patterns.md) · tecnica
- `DP-027` [Visual interference / false hierarchy](./DP-dark-patterns.md) · tecnica
- `DP-028` [Cookie consent con dark pattern (Nouwens et al. 2020)](./DP-dark-patterns.md) · tecnica
- `DP-029` [Nagging (richieste ripetute) e permission prompt insistenti](./DP-dark-patterns.md) · tecnica
- `DP-030` [Forced action / forced registration](./DP-dark-patterns.md) · tecnica
- `DP-031` [Friend spam / address book leeching (LinkedIn)](./DP-dark-patterns.md) · tecnica
- `DP-032` [Privacy dark strategies (Bösch et al. 2016) e privacy zuckering](./DP-dark-patterns.md) · framework
- `DP-033` [Disguised ads (pubblicità travestita da contenuto o da UI)](./DP-dark-patterns.md) · tecnica
- `DP-034` [Reference price fittizio ("prima €199, ora €99")](./DP-dark-patterns.md) · tecnica
- `DP-035` [Saldo permanente (sconto che non finisce mai)](./DP-dark-patterns.md) · tecnica
- `DP-036` [Comparison prevention](./DP-dark-patterns.md) · tecnica
- `DP-037` [Decoy come dark pattern (opzione esca)](./DP-dark-patterns.md) · tecnica
- `DP-038` [Bait and switch](./DP-dark-patterns.md) · tecnica
- `DP-039` [Currency confusion / valuta intermedia](./DP-dark-patterns.md) · tecnica
- `DP-040` [BNPL (buy now, pay later) come spinta all'acquisto](./DP-dark-patterns.md) · tecnica
- `DP-041` [Dark game design patterns (Zagal, Björk, Lewis 2013)](./DP-dark-patterns.md) · framework
- `DP-042` [Loot box e ricompense casuali a pagamento](./DP-dark-patterns.md) · tecnica
- `DP-043` [Infinite scroll e autoplay](./DP-dark-patterns.md) · tecnica
- `DP-044` [Streak (serie giornaliera) e ansia da perdita](./DP-dark-patterns.md) · tecnica
- `DP-045` [FOMO notification ed email di urgenza falsa ("ultimo avviso")](./DP-dark-patterns.md) · tecnica
- `DP-046` [Origini dei dark pattern: retail, nudging, growth hacking (Narayanan et al. 2020)](./DP-dark-patterns.md) · framework
- `DP-047` [Evil by Design: pattern per peccato capitale (Nodder 2013)](./DP-dark-patterns.md) · framework
- `DP-048` [Machiavellian Lens (Design with Intent, Lockton et al.)](./DP-dark-patterns.md) · framework
- `DP-049` [Malicious interface design (Conti & Sobiesk 2010)](./DP-dark-patterns.md) · framework
- `DP-050` [Layering: i pattern combinati sono cumulativi](./DP-dark-patterns.md) · principio
- `DP-051` [Suscettibilità differenziale (istruzione, età, pressione temporale, dispositivo)](./DP-dark-patterns.md) · principio
- `DP-052` [Backfire: fiducia, rabbia e disimpegno (sintesi delle misure)](./DP-dark-patterns.md) · principio
- `DP-053` ["All-in pricing" e junk fees nei biglietti e negli hotel (contesto per DP-018)](./DP-dark-patterns.md) · tecnica
- `DP-054` [Toying with emotion (leva emotiva nel flusso di scelta)](./DP-dark-patterns.md) · tecnica

### FW · Framework (52)

- `FW-001` [MECLABS Conversion Sequence Heuristic (Conversion Index)](./frameworks.md)
- `FW-002` [MECLABS: altre euristiche (Email, Net Value Force, Incentive, Friction, Optimization Sequence, Ad, Testing)](./frameworks.md)
- `FW-003` [LIFT Model (WiderFunnel / Conversion)](./frameworks.md)
- `FW-004` [Conversion.com Levers Framework](./frameworks.md)
- `FW-005` [Fogg Behavior Model (B = MAP)](./frameworks.md)
- `FW-006` [Fogg Behavior Grid](./frameworks.md)
- `FW-007` [Tiny Habits (ABC: Anchor · Behavior · Celebration)](./frameworks.md)
- `FW-008` [Persuasive Systems Design (PSD)](./frameworks.md)
- `FW-009` [Cialdini: 7 principi della persuasione](./frameworks.md)
- `FW-010` [EAST (Behavioural Insights Team)](./frameworks.md)
- `FW-011` [MINDSPACE](./frameworks.md)
- `FW-012` [COM-B e Behaviour Change Wheel](./frameworks.md)
- `FW-013` [Octalysis](./frameworks.md)
- `FW-014` [Hooked Model (Trigger · Action · Variable Reward · Investment)](./frameworks.md)
- `FW-015` [Hormozi Value Equation](./frameworks.md)
- `FW-016` [Hormozi Grand Slam Offer + MAGIC naming + enhancers](./frameworks.md)
- `FW-017` [Hormozi $100M Leads: Core Four + Lead Getters](./frameworks.md)
- `FW-018` [Hormozi $100M Money Models](./frameworks.md)
- `FW-019` [Schwartz: 5 livelli di consapevolezza + 5 stadi di sofisticazione](./frameworks.md)
- `FW-020` [Formule di copy sequenziali: AIDA (+AIDCA, AIDAS, IDCA, AIDPPC)](./frameworks.md)
- `FW-021` [Formule di copy problema-centriche: PAS, PASTOR, PAPA, ACCA, QUEST, 4P](./frameworks.md)
- `FW-022` [Formule di copy beneficio-centriche: BAB, FAB, 4U](./frameworks.md)
- `FW-023` [StoryBrand SB7 Framework](./frameworks.md)
- `FW-024` [Perfect Webinar (Russell Brunson)](./frameworks.md)
- `FW-025` [Value Ladder (Brunson)](./frameworks.md)
- `FW-026` [Product Launch Formula (Jeff Walker)](./frameworks.md)
- `FW-027` [JTBD Four Forces of Progress (Moesta/Spiek)](./frameworks.md)
- `FW-028` [Value Proposition Canvas (Strategyzer)](./frameworks.md)
- `FW-029` [April Dunford: Positioning (5 + 1 componenti)](./frameworks.md)
- `FW-030` [Jobs-to-be-Done / Outcome-Driven Innovation (Ulwick)](./frameworks.md)
- `FW-031` [Customer Value Journey (DigitalMarketer)](./frameworks.md)
- `FW-032` [CXL ResearchXL](./frameworks.md)
- `FW-033` [CXL PXL prioritization](./frameworks.md)
- `FW-034` [ICE, PIE, RICE scoring](./frameworks.md)
- `FW-035` [GoodUI evidence method](./frameworks.md)
- `FW-036` [Think-Feel-Do (FCB Grid / Hierarchy of effects)](./frameworks.md)
- `FW-037` [ELM (Elaboration Likelihood Model) come framework per copy lungo vs corto](./frameworks.md)
- `FW-038` [Kahneman System 1 / System 2 come lente d'audit](./frameworks.md)
- `FW-039` [Ask Method (Ryan Levesque)](./frameworks.md)
- `FW-040` [Pirate Metrics AARRR (Dave McClure)](./frameworks.md)
- `FW-041` [STEPPS (Jonah Berger)](./frameworks.md)
- `FW-042` [SUCCESs (Made to Stick, Heath & Heath)](./frameworks.md)
- `FW-043` [Life Force 8 (Drew Eric Whitman)](./frameworks.md)
- `FW-044` [7-Ebenen-Modell / 7 livelli di conversione (André Morys, konversionsKRAFT)](./frameworks.md)
- `FW-045` [Online Dialogue: Shopper Mindset (e approccio "Behavioral analysis")](./frameworks.md)
- `FW-046` [Nielsen: 10 Usability Heuristics (breve)](./frameworks.md)
- `FW-047` [Tassonomie dei dark pattern: Brignull e Mathur et al. (breve)](./frameworks.md)
- `FW-048` [Reforge Growth Loops](./frameworks.md)
- `FW-049` [Kano model (per le feature dell'offerta)](./frameworks.md)
- `FW-050` [Van Westendorp Price Sensitivity Meter](./frameworks.md)
- `FW-051` [Gabor–Granger](./frameworks.md)
- `FW-052` [Sean Ellis PMF Survey (test del 40%)](./frameworks.md)
