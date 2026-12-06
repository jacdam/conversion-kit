# 02 · Le prove, tradotte

Ruolo: traduttore della ricerca. Questo file trasforma il report v1 e lo studio in prove che chi costruisce landing
di mestiere legge in pochi secondi, senza perdere esattezza. Ogni numero ha il file di origine. Ogni dato in pagina
ha la scheda e la fonte primaria, che ho letto nella scheda completa (`cs.py card`) o nel file di regole, mai nel
riassunto.

Legenda del rischio di fraintendimento: **basso** = si può dire così com'è · **medio** = serve la precisazione
indicata · **alto** = da non usare in headline, solo con contesto.

Origini abbreviate:
- `R` = `window.R` in `research/conversion-study/report/index.html` (calcolato da `tools/build_report.py`)
- `DIG` = `research/conversion-study/principles/DIGEST.md`
- `ATF`, `FC`, `CTA`, `SPUI`, `VH` = file in `research/conversion-study/design/rules/` (above-the-fold, forms-checkout,
  cta-buttons, social-proof-ui, visual-hierarchy-attention)
- `EV` = `research/conversion-study/copy/rules/evidence-on-words.md`

---

## 1 · Inventario dei numeri

### 1.1 Fonti

| Numero | Traduzione per il target | Origine | Rischio |
|---|---|---|---|
| 1.935 fonti uniche | "Quasi duemila fonti, dai libri di pubblicità del 1923 ai test A/B pubblicati l'anno scorso." | `R.counts.total` | medio: "fonti" comprende anche pagine, glossari e profili di persone. Mai "1.935 studi" né "1.935 libri letti". |
| 1.852 verificate | "Di 1.852 abbiamo controllato che esistano e che il link porti dove deve." | `R.counts.verified` | **alto**: "verificata" vuol dire *esiste, link controllato* (legenda in `research/conversion-study/README.md`). Non vuol dire "letta per intero". Nelle schede, 157 verifiche su 964 sono dichiarate "sull'abstract" e 88 "sul titolo". |
| 83 non verificate (55 "non trovata", 44 "da verificare" nelle righe grezze, con doppioni tra liste) | "Le fonti che non abbiamo trovato le segnaliamo come tali, non le nascondiamo." | `R.general/design/copy[].s` | basso, ed è una prova di serietà da usare (vedi AU-019, messaggi che ammettono i limiti). |
| 276 paper scientifici | "276 articoli di ricerca pubblicati." | `R.general[].g` | medio: solo nella lista generale; design e copy hanno altri paper (26 "paper chiave" design, 133 "paper e meta-analisi" copy) con sovrapposizioni. Non sommarli. |
| 197 libri | "Quasi duecento libri in bibliografia." | `R.general[].g` | **alto**: vietato "ho letto 197 libri" (BRIEF). Si dice "in bibliografia". |
| 154 ricercatori, 130 professionisti | "Gli autori, accademici e praticanti, schedati uno per uno." | `R.general[].g` | basso. |
| 77 database di A/B test | "77 archivi di test A/B reali consultati." | `R.general[].g` | basso. |
| 62 istituti, 53 pattern library, 51 corsi/newsletter/podcast, 37 gallerie, 25 strumenti | Solo nella lista filtrabile, non in pagina. | `R.general[].g` | basso. |
| 550 fonti design, 502 fonti copy | "Due bibliografie dedicate: una per il layout, una per le parole." | `R.counts.design/copy` | basso. |
| 1923, la fonte più vecchia | "La fonte più vecchia è del 1923: *Scientific Advertising* di Claude Hopkins." | `R.counts.year_min`, `sources/01-books.md` | basso. Ottimo per il blocco fonti. |
| Anno presente solo su 935 righe su 2.114 | Non è un numero da pagina. Serve a chi progetta la lista: niente filtro per anno. | `R.*[].y` | — |

### 1.2 Principi (le 822 schede)

| Numero | Traduzione per il target | Origine | Rischio |
|---|---|---|---|
| 822 schede | "822 tecniche di persuasione, ciascuna con la regola pratica e la prova." | `R.counts.cards`, `DIG` | basso. |
| 17 rami (16 tematici + 52 framework) | "Divise in 16 temi, da social proof a prezzo, più 52 modelli completi (MECLABS, LIFT, Fogg…)." | `R.branches` | medio: il BRIEF dice 16, ma le 822 includono `FW` (52). Vedi la correzione del copy chief in bacheca. |
| A 61 | "61 tecniche hanno la prova più forte che esista: meta-analisi o esperimenti replicati." | `R.counts.A`, `DIG` riga 5 | medio: A misura la prova, non il risultato sulla pagina del lettore. 11 delle 61 sono nel ramo dark pattern (misurano quanto funzionano tecniche scorrette): se si dice "61 tecniche da usare" è falso. **Usabili in positivo: 50.** |
| B 260 | "260 hanno almeno uno studio solido o un grande test reale." | `R.counts.B` | basso. |
| A + B = 321 | "Una tecnica su tre (321 su 822) poggia su studi solidi." | calcolo da `R.counts` (39%) | basso. È il numero più onesto per "la parte provata". |
| C 381 | "381 vengono da test di professionisti, dati di chi vende lo strumento o consenso degli esperti: sono ipotesi da testare." | `R.counts.C` | basso. Utile: quasi metà di ciò che circola è "prassi", e lo diciamo. |
| D 120 | "Dei consigli raccolti nello studio, uno su sette non ha una prova che regga." | `R.counts.D` (14,6%) | medio: vale per le 822 schede dello studio, non "per tutti i consigli di conversione del mondo". Formula sicura: "Nello studio, una tecnica su sette ha voto D". |
| Studi ritrattati segnalati (es. Ariely & Wertenbroch 2002) | "Quando uno studio famoso è stato ritirato, la scheda lo dice." | `principles/README.md` riga 14, `SC-011` | basso, ma non nominare l'autore in pagina (tono serio, niente polemica). |
| 6 playbook per tipo di sito | "Sei percorsi pronti: e-commerce, SaaS, servizi, info product, personal brand, attività locale." | `principles/by-site-type.md` | basso. |

### 1.3 Design

| Numero | Traduzione per il target | Origine | Rischio |
|---|---|---|---|
| 243 regole | "243 regole con la misura: pixel, posizione, ordine." | `R.counts.design_rules` | basso. |
| 96 regole FORTE su 243 | "Due regole su cinque poggiano su studi pubblicati o dataset molto grandi." | somma `R.design_rules[].ev` (FORTE 96, PRACTITIONER 74, CONVENZIONE 65, MITO 1) | basso. Attenzione: la scala del design (FORTE/PRACTITIONER/CONVENZIONE/MITO) non è la scala A–D dei principi. Non scrivere "96 regole con voto A". |
| 6 blueprint | "Sei pagine tipo con la prima schermata già disegnata." | `R.blueprints` | basso. |
| 36 screenshot | "36 pagine reali misurate al pixel." | `R.counts.shots` | basso. |
| Checklist di 99 punti, 8 bloccanti | "Una checklist di 99 controlli. Se una delle 8 voci bloccanti manca, la pagina non va online." | `design/checklist.md` | basso. |
| 135 miti di design | "Oltre cento miti di design controllati alla fonte." | `R.design_myths` | **alto** per il numero esatto: 135 sono righe, e lo stesso mito torna in più capitoli (i "bottoni rossi" compaiono 4 volte, il "pesce rosso" 3, il "+304%" 3). Le affermazioni distinte sono circa 115–120. Usare "oltre cento". Inoltre solo 35 sono etichettati MITO/FALSO: gli altri sono "non verificato", "esagerato", "citazione sbagliata", "datato". |

### 1.4 Libreria visiva e copy

| Numero | Traduzione per il target | Origine | Rischio |
|---|---|---|---|
| 47 elementi, 471 varianti | "47 elementi che fanno convertire, in 471 versioni da copiare." | `R.counts.elements/variants` | basso. È il cuore dell'offerta: è quello che il lettore riceve. |
| 801 schede copy | "801 schede per scrivere: regole, template, esempi." | `R.counts` (346+150+69+47+189) | basso. |
| 346 regole di copy, 91 FORTE | "346 regole di scrittura, un quarto con prova forte." | somma `R.copy_rules[].ev` (FORTE 91, PRACTITIONER 72, CONVENZIONE 171, MITO 10) | medio: metà delle regole di copy è CONVENZIONE. Non scrivere "regole di copy provate". |
| 150 template in italiano | "150 frasi da completare, in italiano." | `R.counts.formulas` | basso. Distintivo: quasi nessuna risorsa CRO è in italiano. |
| 69 schede di sezione | "La pagina sezione per sezione, per tipo di sito." | `R.counts.sections` | basso. |
| 189 esempi reali con fonte | "189 esempi di copy vero, ognuno con la fonte." | `R.counts.swipe` | basso. |
| 9 miti di copy | Non usarlo come numero. | `R.copy_myths` | **alto**: le 9 righe sono le ultime schede di `evidence-on-words.md` (EV-030…EV-038) e non tutte sono miti (EV-030 è un effetto vero ma limitato). I miti di copy veri e propri sono EV-033…EV-038 e le righe MITO delle regole (10). |
| 6 skill | "Sei skill per agenti AI che leggono le schede e citano l'ID di ogni scelta." | `R.skills` | basso. |

### 1.5 Lavoro

| Numero | Rischio |
|---|---|
| "Circa 3 giorni", "circa 1.290 $" | **alto**: non compaiono in nessun file dello studio. Consiglio di ometterli. Se servono: `[DA CONFERMARE: Jacopo]`. |

---

## 2 · I 15 dati più forti da mostrare in pagina

Criteri di scelta: valore pratico immediato per chi fa landing, prova forte, e almeno un numero che si capisce senza
statistica. Quattro sono miti smontati, perché il target ha già sentito il contrario e il mito è il gancio.

La colonna "forza" usa la scala del file da cui viene il dato (A–D per le schede dei principi, FORTE/PRACTITIONER per
le regole di design e di copy).

| # | Titolo umano (una riga) | La prova (una riga) | Scheda | Forza |
|---|---|---|---|---|
| 1 | La prima schermata conta ancora, e parecchio. | Il 57% del tempo di visione cade nella prima schermata, il 74% nelle prime due (NN/g, Fessenden 2018, 120 utenti, 130.000 fissazioni). | `above-the-fold.md`, tabella "Dati di base" (non dentro ATF-001) | FORTE |
| 2 | "Niente spam" sotto il form fa perdere iscrizioni. | "We will never spam you" −18,70% di iscrizioni (16.152 visite); "garantiamo la privacy, i dati non vengono condivisi" +19,47% (20.257 visite) (Michael Aagaard, ContentVerve 2013). | design `FC-011`, `CTA-010` | PRACTITIONER: un test per frase, dirlo |
| 3 | Un 4,5 vende più di un 5,0. | La probabilità d'acquisto sale fino a circa 4,2–4,5 stelle e poi cala (Maslowska, Malthouse & Bernritter 2017, dati di vendita di tre e-commerce); picco tra 4,0 e 4,7 (Spiegel Research Center 2017). | principio `SP-016`; regola di design `SP-002` in `social-proof-ui.md` | B / FORTE |
| 4 | Accanto alla media delle stelle va il numero delle recensioni. | Meta-analisi di 51 studi: sulle vendite pesano sia quante recensioni ci sono sia quanto sono buone (You, Vadakkepatt & Joshi 2015); su 96 studi il volume pesa più della media (Babić Rosario et al. 2016). | `SP-017` | A |
| 5 | L'opzione già selezionata è quella che la gente sceglie. | Meta-analisi di 58 studi su 73.675 persone, effetto d = 0,68 (Jachimowicz et al. 2019); nel caso classico 82% di consensi con opt-out contro 42% con opt-in (Johnson & Goldstein 2003, *Science*), replicato nel 2023. | `AF-002` | A |
| 6 | Una barra di avanzamento sbagliata fa abbandonare il form. | Barra lenta all'inizio: 21,8% di abbandoni contro 12,7% senza barra (Conrad et al. 2010, 3.179 persone); su 32 esperimenti la barra lineare non aiuta (Villar, Callegaro & Yang 2013). | design `FC-010` | FORTE |
| 7 | Un form fatto secondo le regole si compila giusto quasi il doppio delle volte. | 78% di invii senza errori al primo tentativo contro 42% (Seckler et al., CHI 2014, Google Research). | design `FC-007` | FORTE |
| 8 | Tre benefici convincono, il quarto insospettisce. | Quando il lettore sa che lo stai convincendo, l'impressione migliora fino alla terza affermazione e peggiora alla quarta (Shu & Carlson 2014, *Journal of Marketing*, 4 esperimenti). | copy `EV-027` | FORTE |
| 9 | Le headline con parole semplici prendono più clic. | Su oltre 30.000 test di headline di Washington Post e Upworthy, parole comuni e frasi lineari si associano a più clic; in esperimento le headline complesse sono scelte meno (22,2% contro 27,7%) (Shulman, Markowitz & Rogers 2024, *Science Advances*). | copy `EV-008` | FORTE |
| 10 | Nella headline, "3" funziona meglio di "tre". | Una cifra nella headline: +3,6% e +5,2% di clic nei test di Washington Post e Upworthy; in esperimento preregistrato (765 persone) le cifre battono anche il numero scritto in lettere (Peters et al. 2026, *Scientific Reports*). | copy `EV-009` | FORTE |
| 11 | Una garanzia più lunga fa comprare di più e non fa rendere di più. | Meta-analisi di 21 articoli: una politica di reso più generosa aumenta gli acquisti più dei resi, e le finestre di tempo più lunghe i resi li riducono (Janakiraman, Syrdal & Freling 2016). | `RR-010` | A |
| 12 | La scarsità funziona, ma il tipo giusto dipende dal prodotto. | Meta-analisi di 131 studi: per prodotti utili e funzionali funziona solo "molto richiesto"; per esperienze e prodotti di piacere funziona "posti o pezzi limitati" (Barton, Zlatevska & Oppewal 2022). | `SC-004` | A |
| 13 | Mito: "il bottone rosso converte di più". | Conta il contrasto con quello che c'è intorno, non la tinta: il famoso +21% del rosso aveva circa 2.000 visite e il verde era il colore del sito (HubSpot 2013, rianalisi CXL). | design `CTA-002`, `CTA-003` | MITO smontato |
| 14 | Mito: "gli utenti non scorrono". | Quasi tutti scorrono, qualunque indizio ci sia (Huge 2014, 48 partecipanti); metà dei visitatori arriva a 1.000–1.500 px (Chartbeat). La prima schermata decide, poi si legge (vedi dato 1). | design `ATF-006`, miti di `above-the-fold.md` | MITO smontato |
| 15 | Mito: "abbiamo 8 secondi di attenzione, meno di un pesce rosso". | Il dato non viene da Microsoft ma da un sito di statistiche senza fonte, come ha ricostruito la BBC (*More or Less*, 2017). | copy `leads-body.md`; design `neuro-design.md`, `visual-hierarchy-attention.md` | MITO smontato |

Riserve, se serve sostituire un dato:
- **Ammettere un limite aumenta la credibilità.** Meta-analisi: fuori dalla pubblicità, i messaggi che ammettono un
  limite e lo confutano sono più credibili e più persuasivi (O'Keefe 1999). `AU-019`, A. Precisazione obbligatoria:
  nella pubblicità di consumo alzano la credibilità, la persuasione no.
- **Prezzi che finiscono in 9.** Un vestito da 34 $ a 39 $: domanda +1/3 circa; a 44 $ nessuna differenza
  (Anderson & Simester 2003). `PR-013`, A. Precisazione: funziona solo se cambia la cifra di sinistra.
- **Mostrare il lavoro fa sembrare il servizio migliore.** Le persone preferiscono un'attesa più lunga se vedono lo
  sforzo (Buell & Norton 2011, 5 esperimenti). `AU-021`, A.
- **Mito: "le recensioni aumentano la conversione del 270%".** È la probabilità d'acquisto con 5 recensioni contro 0
  (Spiegel), non il tasso di conversione di una landing. Righe miti di `social-proof-ui.md`.

Regole d'uso per il copywriter:
- Ogni dato in pagina porta autore e anno in chiaro. L'ID della scheda va nel tooltip o nel link "vedi la scheda".
- Mai la forma "usa X e avrai +Y%". La forma giusta: "in uno studio / in un test, X ha fatto Y".
- I dati PRACTITIONER (n. 2) si presentano come "un test", mai come "la ricerca dimostra".

---

## 3 · I voti A–D spiegati in 4 righe

> **A**: lo hanno misurato molti studi indipendenti e il risultato torna (meta-analisi, esperimenti replicati).
> **B**: c'è almeno uno studio serio o un grande test reale.
> **C**: lo dicono i test dei professionisti, i dati di chi vende lo strumento o gli esperti: è un'ipotesi da testare.
> **D**: la prova non regge, perché manca, non si replica o lo studio è stato ritirato.

Riga di avvertenza, da mettere sotto (obbligatoria): "Il voto dice quanto è solida la prova, non quanto crescerà
la tua pagina."

Nota per l'architetto: le regole di design e di copy usano una scala parallela a parole (FORTE, PRACTITIONER,
CONVENZIONE, MITO). In pagina conviene una sola scala visibile. Proposta: le quattro lettere per tutto, con la
corrispondenza FORTE ≈ A/B, PRACTITIONER ≈ C, CONVENZIONE ≈ C, MITO ≈ D scritta nella pagina fonti. Da decidere con il
copy chief, vedi domande.

---

## 4 · Le fonti in forma presentabile

### 4.1 I 20 nomi che si riconoscono

Verificati tutti in `window.R` e nei file sorgente. Colonna "dove": `S` = `research/conversion-study/sources/`,
`D` = `design/sources.md`, `C` = `copy/sources/`. Tutte le voci elencate hanno stato "verificata".

| # | Nome | Cosa c'è nello studio | Dove |
|---|---|---|---|
| 1 | Claude Hopkins | *Scientific Advertising* (1923), la fonte più vecchia | S (01-books), C |
| 2 | John Caples | *Tested Advertising Methods* (1932, 5ª ed. 1997) | S, C |
| 3 | David Ogilvy | *Confessions of an Advertising Man* (1963), *Ogilvy on Advertising* (1983) | S, C |
| 4 | Eugene Schwartz | *Breakthrough Advertising* (1966) | S, C |
| 5 | Joseph Sugarman | *Triggers* (1999), *The Adweek Copywriting Handbook* (2006) | S, C |
| 6 | Gary Halbert | *The Boron Letters* (1984) | S, C |
| 7 | Robert Cialdini | *Influence* (1984, ed. ampliata 2021), *Pre-Suasion* (2016) | S, D, C |
| 8 | Daniel Kahneman e Amos Tversky | Prospect theory (*Econometrica* 1979), *Thinking, Fast and Slow* (2011) | S |
| 9 | Richard Thaler e Cass Sunstein | *Nudge* (2008, ed. finale 2021) | S |
| 10 | B. J. Fogg | *Persuasive Technology* (2003), Stanford Web Credibility Project | S, D |
| 11 | Steve Krug | *Don't Make Me Think* (2000, rev. 2014) | S, D |
| 12 | Jakob Nielsen / Nielsen Norman Group | studi su scroll, prima schermata, lettura a F | S, D, C |
| 13 | Baymard Institute | ricerca UX su checkout e e-commerce, benchmark sull'abbandono del carrello | S, D, C |
| 14 | CXL (Peep Laja) | studi su colore dei bottoni, sigilli di fiducia, checkout | S, D, C |
| 15 | Luke Wroblewski | *Web Form Design* (2008) | S, D, C |
| 16 | Ronny Kohavi | *Trustworthy Online Controlled Experiments* (2020), esperimenti Microsoft/Bing | S, D |
| 17 | GoodUI (Jakub Linowski) | pattern di interfaccia con esiti di test A/B | S, D, C |
| 18 | Michael Aagaard (ContentVerve) | test su CTA e microcopy | S, D, C |
| 19 | Joanna Wiebe (Copyhackers) | conversion copywriting | S, D, C |
| 20 | Alex Hormozi | *$100M Offers* (2021), *$100M Leads* (2023) | S, D, C |

Riserve: Spiegel Research Center (Northwestern, recensioni), Behavioural Insights Team (*EAST*, 2014).
Da non mettere in vetrina: Dan Ariely. È in bibliografia, ma un suo articolo citato spesso risulta ritrattato
(`principles/README.md`), e in una pagina che vende rigore il nome attira l'obiezione sbagliata.

Proposta di forma: due righe di nomi in testo (non loghi, i loghi suggeriscono un'affiliazione che non c'è),
raggruppati "Chi ha inventato la pubblicità che si misura" (1–6), "Chi ha studiato come decidiamo" (7–10),
"Chi misura le pagine oggi" (11–20). Sotto: "e altre 1.900 fonti, tutte consultabili".

### 4.2 Le categorie con i conteggi

Bibliografia generale (1.062, `R.general`):

| Categoria | Fonti |
|---|---|
| Paper scientifici | 276 |
| Libri | 197 |
| Ricercatori | 154 |
| Professionisti | 130 |
| Database di A/B test | 77 |
| Istituti e ricerca | 62 |
| Pattern library | 53 |
| Corsi, newsletter, podcast | 51 |
| Gallerie e swipe file | 37 |
| Strumenti | 25 |

Bibliografia design (550, `R.design`), per tema: tabelle prezzi e popup 71 · immagini, colore, tipografia, motion 66 ·
social proof, fiducia, urgenza 63 · above the fold, scroll, prima impressione 59 · gerarchia visiva e attenzione 49 ·
form, checkout, mobile, velocità 48 · CTA e bottoni 41 · strutture di pagina 39 · paper chiave 26 · libri 24 ·
professionisti 14 · pattern library 13 · istituti 12 · database di test 11 · gallerie 10 · dati di mercato 4.

Bibliografia copy (502, `R.copy`): articoli, pagine e dati 226 · paper e meta-analisi 133 · swipe file e archivi 68 ·
ricerca UX e guide 48 · libri 27.

Avvertenza: le tre liste si sovrappongono (2.114 righe, 1.935 fonti uniche). Non sommare le categorie tra liste.

### 4.3 Proposta per la lista completa consultabile

Il v1 ha: ricerca libera, filtro per gruppo, filtro per stato, tre tab separate (generali, design, copy). Per un
pubblico che fa landing e non scrive paper:

**Tenere**
- Ricerca libera con placeholder concreto: "Cerca un autore o un tema: Cialdini, checkout, headline".
- Un solo filtro "Tipo", con categorie fuse tra le tre liste e in linguaggio semplice: Libri · Ricerca scientifica
  (paper e meta-analisi) · Test A/B e casi · Esperti e professionisti · Istituti · Pattern e gallerie · Articoli e
  dati · Corsi e strumenti.
- Un filtro "Area": Persuasione e offerta · Design · Copy (sono le tre liste attuali).
- Per ogni riga: titolo, autore, anno se c'è, tipo, link "apri". Cinque campi, una riga per fonte.

**Togliere o nascondere**
- Il filtro "Stato": mostrare di default solo le 1.852 verificate, con una riga sotto il contatore "83 fonti non
  ancora verificate: [mostrale]". Si mantiene l'onestà senza mettere il dubbio in primo piano.
- I codici dei rami (FD, SP…) e la priorità di estrazione A/B/C delle fonti: sono interni, e la priorità A/B/C si
  confonde con i voti A–D.
- Il filtro per anno: l'anno manca in più di metà delle righe (1.179 su 2.114).
- Le tre tab: diventano il filtro "Area", con i doppioni fusi in una riga.

**Aggiungere**
- Chip "Nomi noti" sopra la lista (i 20 del §4.1): un clic filtra.
- Contatore che cambia con i filtri ("312 fonti").
- Ordinamento di default per tipo (libri e ricerca prima), non alfabetico.
- Prime 20 righe visibili, poi "mostra tutte". La lista intera dentro la pagina di vendita pesa e distrae: metterla
  in fondo o in una pagina fonti collegata. Da decidere con l'architetto.

Fattibilità: i campi `t`, `a`, `y`, `g`, `u`, `s` esistono già in `window.R`. La fusione dei tipi è una tabella di
corrispondenza di circa 30 voci; la deduplica si fa su titolo normalizzato più autore.

---

## 5 · Il metodo in 5 passi

1. **Raccogliere tutto quello che esiste.** Una bibliografia volutamente ampia: libri di pubblicità dal 1923, paper,
   archivi di test A/B, pattern library, esperti. Quasi duemila fonti, di cui 1.852 con esistenza e link controllati.
2. **Ridurre ogni idea a una scheda.** 822 tecniche, ognuna con la regola pratica ("cosa fare sulla pagina"),
   quando funziona e quando no, la fonte primaria e un voto da A a D sulla forza della prova.
3. **Togliere quello che non regge.** Ogni numero famoso è stato riportato alla fonte. Se la fonte non c'è, se il dato
   è citato male o se lo studio è stato ritirato, la scheda lo dice. Oltre cento miti di design e di copy sono finiti
   in una lista a parte.
4. **Tradurre in pagina.** Le prove sono diventate 243 regole di design con le misure, 6 pagine tipo, una checklist di
   99 controlli, 801 schede di copy con 150 template in italiano, e 47 elementi in 471 varianti da copiare.
5. **Metterlo in mano agli agenti AI.** Sei skill leggono le schede, scelgono le tecniche e scrivono accanto a ogni
   scelta l'ID della scheda e il voto. Chi costruisce la pagina vede perché c'è ogni elemento.

---

## 6 · Cosa NON dire

| Frase che sembra vera | Perché i dati non la reggono | Formula corretta |
|---|---|---|
| "1.852 fonti lette" / "abbiamo letto 197 libri" | "Verificata" = esiste e il link funziona. Molte verifiche sono sull'abstract o sul titolo. | "1.852 fonti verificate, cioè trovate e controllate." |
| "61 tecniche provate da usare" | 11 delle 61 A sono dark pattern: il voto A misura quanto funziona una tecnica scorretta. | "50 tecniche con la prova più forte, utilizzabili in modo pulito." |
| "Le tecniche A fanno crescere la conversione" | Il voto misura la prova in generale, non l'effetto sulla pagina del lettore, che dipende da traffico, offerta, settore. | "Le tecniche A sono quelle su cui la ricerca concorda di più." |
| "Uno su sette dei consigli di conversione che leggi è falso" | 120 su 822 è la quota dentro lo studio. D comprende "senza prova" e "contestata", non solo "falso". | "Nello studio, una tecnica su sette non ha una prova che regga." |
| "135 miti smontati" | Righe con ripetizioni tra capitoli (~115–120 distinte); solo 35 sono etichettati falsi, gli altri sono non verificati, esagerati, citati male. | "Oltre cento miti e numeri famosi controllati alla fonte." |
| "822 schede in 16 rami" | I rami sono 17: c'è anche FW, 52 framework. | "16 temi più 52 modelli completi." |
| "243 regole di design provate" | 96 FORTE, 74 PRACTITIONER, 65 CONVENZIONE. | "243 regole con misura; per ognuna è scritto quanto è solida la prova." |
| "Regole di copy scientifiche" | Metà delle 346 regole è CONVENZIONE. | "Regole di copy, ognuna con il livello della sua prova." |
| "La fold non conta" oppure "tutto deve stare sopra la fold" | Entrambe false: il 57% del tempo sta nella prima schermata (NN/g 2018), ma quasi tutti scorrono (Huge 2014). Anche "la CTA deve stare sempre sopra la fold" è un mito come assoluto (Boston Globe, nessuna differenza). | "La prima schermata decide se si resta; il resto della pagina viene letto." |
| "−18,7% con 'niente spam': toglilo e guadagni il 18,7%" | Un test, un sito (BettingExpert), una frase. | "In un test di Aagaard, 'niente spam' ha abbassato le iscrizioni del 18,7%." |
| "Le recensioni aumentano la conversione del 270%" | Probabilità d'acquisto con 5 recensioni contro 0 (Spiegel), non conversione di landing. | Non usarlo. |
| "Più corto è il form, meglio converte" | Mito come regola: pesano il tipo e la sensibilità del campo; i multi-step con più domande possono convertire di più (`FC-001`, miti di `forms-checkout.md`). | "Conta quali campi chiedi, non solo quanti." |
| "La scarsità funziona sempre" | Su abbonamenti nessun effetto; il tipo giusto dipende dal prodotto (`SC-004`, miti di `urgency-scarcity-ui.md`). | "La scarsità funziona se è vera e del tipo giusto per il prodotto." |
| "Lo studio dimostra che…" su dati PRACTITIONER o C | Test singoli o dati vendor non dimostrano. | "In un test…", "secondo i dati di…". |
| "Ricerca durata anni", "migliaia di ore-macchina" | Non verificato, vietato dal BRIEF. | Omettere. |
| "In 3 giorni con 1.290 $" | Non presente in nessun file. | Omettere o `[DA CONFERMARE: Jacopo]`. |
| Qualunque numero di iscritti, utenti, aziende che usano la libreria | Non esiste ancora. | `[DA RACCOGLIERE: …]` |

---

## 7 · Domande per gli altri ruoli

Scritte anche in `BOARD.md`.

1. **→ architetto.** Una sola scala di voto visibile in pagina (A–D per tutto, con la corrispondenza per design e copy
   nella pagina fonti) o due scale? Io propongo una.
2. **→ architetto.** La lista completa delle fonti: dentro la pagina (in fondo, 20 righe e "mostra tutte") o in una
   pagina fonti collegata? Per la conversione propongo la seconda, con la ricerca e i chip "nomi noti" visibili nella
   pagina principale.
3. **→ copywriter.** I miti funzionano come gancio. Propongo un modulo "Hai sentito dire / La fonte dice" con 3 miti
   (dati 13, 14, 15) e uno vero che sorprende (dato 2). Ti torna con la sezione curiosità/mito?
4. **→ copy chief.** Confermi che "50 tecniche A utilizzabili" (61 meno 11 del ramo dark pattern) è la cifra da usare
   al posto di 61, quando la frase implica "da usare"?
5. **→ audience.** Il target conosce Hopkins, Caples, Schwartz o solo Cialdini, NN/g, Baymard, Hormozi? Mi serve per
   l'ordine dei gruppi di nomi del §4.1.

STATO: FINITO
