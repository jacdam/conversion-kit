# Elementi · Cattura (EL-043…EL-047)

Copy degli elementi della famiglia `capture` di `sites/conversion-library/`: hero, form a passo unico, form multi-step,
popup, slide-in e overlay comportamentali. Sono gli elementi dove il copy pesa di più per carattere: l'hero decide se il
visitatore resta, il form decide se lascia i dati, il popup decide se viene ignorato o chiuso con fastidio. Le formule di
headline, sub e lead stanno nei file FX (FX-001…FX-038); qui si definiscono gli slot, i limiti e come si combinano.
Riferimento: `.github/skills/conversion-elements/references/capture.md`, `design/rules/above-the-fold.md` (ATF-),
`design/rules/forms-checkout.md` (FC-), `design/rules/popups-overlays.md` (PO-). Segnaposto: HL-001, HL-010 headline, LD-001, LD-026 lead,
CT-001, CT-011 CTA e micro-copy, OF-001 offerta, PF-018 prova, IT-008, IT-011 italiano.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Tempo di visione nel primo schermo; nella metà alta | 57%; oltre il 65% di quel tempo | riportato da NN/g, [Scrolling and Attention (2018)](https://www.nngroup.com/articles/scrolling-and-attention/) |
| Form conformi alle linee guida | 78% di primi invii senza errori contro 42% | riportato dal riferimento `capture.md` (Seckler et al., CHI 2014) |
| Validazione inline all'uscita dal campo | +22% successo, −22% errori, −42% tempo | riportato da Wroblewski, [Inline validation in web forms](https://alistapart.com/article/inline-validation-in-web-forms/) |
| Non darebbe mai il numero di telefono | 14% (n = 1.026) | riportato dal riferimento (Baymard) |
| Form di consulenza passato a multi-step | da 0,96% a 8,1% di lead | riportato da Venture Harbour, [Multi-step lead forms](https://ventureharbour.com/multi-step-lead-forms-get-300-conversions/) |
| Popup on-click vs all'arrivo; ritardo migliore 11–15 s | 54,42% vs 4,72%; 6,45% | riportato da Wisepops, [Popup statistics 2026](https://wisepops.com/blog/popup-stats) |
| Rifiuto "Maybe later" (1 test, ~3.900 visitatori per variante) | −27,8% clic sui "sì" (p < 0,0001); −14,4% iscrizioni (p = 0,149, non significativo) | verificato su GoodUI, [#57 Maybe later](https://goodui.org/patterns/57/) |
| Exit intent per iscrizioni generiche | 3,94% (trigger più basso) | riportato da Wisepops (stessa pagina) |

### EL-043 · Hero (`hero`)
- **Regola.** Slot di testo e limiti (tutto entro 550 px su un portatile 1366×768 e 600 px su iPhone 390, ATF-001):
  - **eyebrow**: ≤ 60 caratteri, qualifica il pubblico o porta una prova (`Contabilità fornitori per team finance da 5 a 200 persone`) (CP-078, FX-022).
  - **headline (H1)**: 6–12 parole, ≤ 70 caratteri, ≤ 3 righe su mobile; risultato + per chi o + come (FX-001…FX-024 per livello
    di consapevolezza).
  - **sub**: 15–30 parole, ≤ 170 caratteri, ≤ 2 righe su mobile; come funziona o l'obiezione principale tolta (FX-025, FX-026, FX-027).
  - **chip di beneficio** (DTC): 3 voci ≤ 22 caratteri (FX-048).
  - **riga di rischio** (sopra o sotto): ≤ 70 caratteri (`Prova 60 notti · consegna gratuita sopra i 30 € · prodotto a Bologna`).
  - **CTA**: EL-019; **micro-copy**: EL-020.
  - **prova**: rating line EL-001 o logo bar EL-013 o contatore EL-011, una sola nel primo schermo.
  - **identità** (servizi con volto): nome + titolo + anni ≤ 60 caratteri.
  - **webinar**: data + ora con fuso + durata ≤ 70 caratteri.
  - **ricerca** (marketplace): H1 con prezzo minimo ≤ 55 caratteri + sub con volume e condizione.
  - **quiz**: la prima domanda è l'H1 (≤ 45 caratteri) + `Check gratuito · 8 domande · 2 minuti`.
  - **locale**: zona + disponibilità nell'eyebrow, tempo di intervento nell'H1, telefono come CTA.
- **Perché funziona.** Il giudizio arriva in 50 ms (AT-006) e la maggior parte dell'attenzione resta nel primo schermo: la
  value proposition in una riga è il lavoro principale della pagina (CP-015, CP-016). L'eyebrow seleziona il pubblico
  (CP-078), il volto orienta lo sguardo (AT-012, AT-003), una prima domanda facile apre il quiz (IP-002).
- **Come si scrive.** 1) Stabilisci il livello di consapevolezza del traffico (CP-002…CP-006). 2) Scegli la formula
  dell'headline per quel livello (FX-001…FX-006) e verifica con il test "E quindi?" (CP-029). 3) Sub: per chi + come
  (FX-025) o l'obiezione tolta (FX-026). 4) CTA coerente con l'headline. 5) Una prova, la più forte per quel pubblico.
  6) Controlla che headline + CTA siano leggibili nella metà alta. Ordine mobile (MO-004): headline ≤ 3 righe, sub ≤ 2,
  CTA a tutta larghezza, prova.
- **Template.**
  - SaaS: eyebrow `Contabilità fornitori per team finance da 5 a 200 persone` / H1 `Paga ogni fattura fornitore in due clic, non in due giorni` / sub `Ledgerline legge le fatture dalla tua casella, le abbina agli ordini e le prepara per l'approvazione.` (`esempio nostro`; FX-023, FX-025)
  - servizi con volto: `Marta Lindqvist, consulente fiscale dal 2009 · 4,9 su Google, 214 recensioni` / `La dichiarazione da freelance, fatta e spiegata in una chiamata` (`esempio nostro`)
  - DTC: `Prova 60 notti · consegna gratuita sopra i 30 € · prodotto a Bologna` / `4,6 (3.118 recensioni)` / `Siero alla vitamina C 15% che non irrita le pelli sensibili` (`esempio nostro`)
  - locale: `Bologna e provincia · aperti 24 ore su 24` / `Idraulico d'urgenza a casa tua in 60 minuti` / `Tubi rotti, perdite, niente acqua calda, scarichi intasati. Prezzo fisso prima di iniziare.` / `Chiama 051 123 4567` (`esempio nostro`; FX-024)
  - direct response: `Oltre 41.000 copie spedite a negozianti in 23 paesi` / `Ricevi gratis questo libro e trasforma chi compra una volta in cliente abituale` (`esempio nostro`; FX-001)
  - webinar: `Workshop gratuito in diretta · giovedì 3 dicembre 2026 · 17:00 (ora italiana) · 50 minuti` / `Prezza il tuo retainer di design in modo che il cliente dica sì al primo incontro` (`esempio nostro`)
  - personal brand: `Priya Raman · fondatrice di due SaaS bootstrapped, entrambi in utile` / `Aiuto i founder bootstrapped a trovare i primi 100 clienti senza pubblicità.` (`esempio nostro`)
  - quiz: `Check del sonno gratuito · 8 domande · 2 minuti` / `Cosa ti tiene sveglio la notte?` (`esempio nostro`; FX-137)
  - Varianti per livello di pressione:
    - bassa: editoriale con affermazione in prima persona e CTA morbida (`Leggi come lavoro`).
    - media: headline di risultato + sub + CTA + rating.
    - alta: direct response con prova di volume nell'eyebrow, offerta gratuita nell'H1, CTA a due righe con il costo
      (FX-056) e scadenza reale.
    - `DP` headline di risultato non tipico come promessa ("Guadagna 10.000 € al mese in 30 giorni") o carosello di
      promesse diverse. Effetto: curiosità e click; backfire: il carosello è cliccato dall'1,07% e l'89,1% dei clic va alla
      prima slide (riportato dal riferimento, Notre Dame), le promesse non tipiche aumentano i rimborsi.
- **Esempi reali.** NN/g 2018 (120 utenti, 130.000 fissazioni): 57% del tempo nel primo schermo, oltre il 65% nella metà alta;
  i 100 px sopra la piega ricevono +102% di visione (riportato da NN/g). MECLABS: foto del fondatore al posto della stock
  +35% richieste di consulenza (riportato dal riferimento).
- **In italiano.** L'H1 italiano si allunga del 20–30%: se supera 3 righe su mobile taglia gli aggettivi, non il risultato
  IT-008, IT-015. Evita le maiuscole a ogni parola (Title Case) nelle headline italiane: solo l'iniziale. Il tu è il default per
  consumer e SaaS; lei per professioni regolamentate e pubblico senior, ma l'H1 spesso non ha bisogno di pronome
  (forma nominale: `Idraulico d'urgenza a casa tua in 60 minuti`).
- **Evidenza.** PRACTITIONER/ricerca su attenzione: 57%, 65%, +102% (riportato da NN/g); 1,07% e 89,1% sul carosello (riportato
  dal riferimento). CONVENZIONE sulla struttura eyebrow-H1-sub-CTA (CP-015, CP-078). FORTE su foot-in-the-door per il quiz
  (IP-002).
- **Errori comuni.** H1 con il nome dell'azienda; sub che ripete l'H1; due CTA uguali; tre prove nel primo schermo;
  "Benvenuti"; claim generico ("La soluzione completa per la tua azienda").
- **Collegamenti.** CP-015, CP-016, CP-029, CP-078, CP-002, CP-006, AT-006, AT-012, AT-003, IP-002; design ATF-001, ATF-002, ATF-004,
  ATF-005, ATF-006, ATF-008, ATF-009, ATF-010, ATF-012, FC-020, MO-004, IC-003, PS-016; FX-001…FX-027, FX-048, FX-056, FX-137;
  HL-001, HL-003, HL-010, LD-026, CT-001, CT-011, IT-001, IT-009; elementi `primary-button`, `rating-line`, `logo-bar`, `founder-block`, `multi-step-form`.
- **Fonti.** NN/g *Scrolling and Attention*; NN/g *The Illusion of Completeness*; CXL *Above the fold*.

### EL-044 · Lead form (`lead-form`)
- **Regola.** Slot di testo e limiti (3–5 campi, FC-001):
  - **titolo**: ≤ 55 caratteri, cosa ricevi (`Ricevi un preventivo a prezzo fisso per il tuo negozio Shopify`).
  - **sotto-titolo**: ≤ 120 caratteri, chi risponde e quando (`Risponde uno sviluppatore, non un commerciale, entro un giorno lavorativo.`).
  - **label**: sopra il campo, ≤ 24 caratteri, sostantivo semplice (`Nome`, `Email di lavoro`, `Telefono`) (FC-004, FX-061).
  - **facoltativo/obbligatorio**: `(facoltativo)` accanto alla label dei facoltativi (FC-005).
  - **aiuto sotto il campo**: ≤ 70 caratteri, perché chiedi il dato (CP-096) (`Ti chiamiamo solo per fissare il sopralluogo.`).
  - **placeholder**: esempio di formato (FX-062).
  - **errore**: ≤ 60 caratteri, cosa correggere (FX-063, FC-007).
  - **bottone**: cosa ricevi (FC-011) ≤ 28 caratteri.
  - **micro-copy**: privacy + tempo (FX-065).
  - **"cosa succede dopo"**: 3 passi ≤ 55 caratteri.
  - **textarea** (editoriale): domanda aperta ≤ 60 caratteri + aiuto `Due righe bastano`.
  - **prenotazione**: 2 domande di qualificazione + calendario.
  - **stati**: invio `Invio…`, successo con prossimo passo (FX-064, FX-066).
- **Perché funziona.** Meno campi meno attrito (AF-018), i campi sensibili costano (AF-021: il 14% non darebbe mai il
  telefono), e il perché accanto a ogni campo li rende accettabili (CP-096). Il bottone di valore (CP-070) e la prenotazione
  come impegno (IP-038) chiudono. La validazione inline all'uscita dal campo aiuta.
- **Come si scrive.** 1) Taglia ogni campo che non serve al passo successivo (FC-002). 2) Titolo con l'oggetto ricevuto.
  3) Sotto il titolo, chi risponde e in quanto tempo. 4) Se chiedi il telefono, di' perché. 5) Bottone con l'oggetto.
  6) Errori che dicono come correggere, senza colpa. 7) Dopo l'invio: conferma + cosa succede + quando. Formule: FX-061…FX-066.
- **Template.**
  - preventivo: `Ricevi un preventivo a prezzo fisso per il tuo negozio Shopify` / `Raccontaci il progetto. Risponde uno sviluppatore, non un commerciale, entro un giorno lavorativo.` / bottone `Ricevi il mio preventivo` (`esempio nostro`)
  - telefono spiegato: label `Telefono` + aiuto `Il geometra ti chiama per fissare il sopralluogo. Niente chiamate commerciali.` (`esempio nostro`)
  - clinica: `Prenota una valutazione gratuita del ginocchio di 20 minuti` + `1. Ti chiamiamo entro 2 ore lavorative · 2. Scegli l'orario nella sede di Navigli o Isola · 3. Porti la risonanza se ce l'hai` (`esempio nostro`)
  - report B2B: `Benchmark 2026 · 38 pagine · velocità di prelievo in 412 magazzini europei` / bottone `Scarica il report` / micro-copy `Usiamo l'email solo per mandarti il report e i prossimi due aggiornamenti.` (`esempio nostro`)
  - errori: `Manca la @: controlla l'indirizzo` · `Il numero deve avere almeno 9 cifre` · `Scegli una data da domani in poi` (`esempio nostro`; FX-063)
  - editoriale: `Raccontami la tua casa` + aiuto `Due righe bastano: quante stanze, cosa vorresti cambiare, entro quando.` (`esempio nostro`)
  - successo: `Ricevuto, Luca. Ti chiamiamo entro le 16:00 da un numero che inizia per 051.` (`esempio nostro`; FX-066)
  - Varianti per livello di pressione:
    - bassa: brief editoriale con textarea facoltativa, nessuna scadenza.
    - media: card con 4 campi, chi risponde e quando, "cosa succede dopo".
    - alta: form nell'hero con telefono come primo canale, `Ti richiamiamo in 15 minuti` e slot limitati del giorno (EL-028).
    - `DP` consenso marketing preselezionato o campo telefono obbligatorio senza motivo per rivendere il lead; "Invia" che
      iscrive a una lista di partner. Effetto: lista più grande; backfire: DP-016 (preselezione), DP-019 e lead di bassa
      qualità che non rispondono.
- **Esempi reali.** Seckler et al. (CHI 2014): form conformi alle linee guida 78% di primi invii senza errori contro 42%;
  Penzo 2006: label sopra il campo → occhio sul campo in 50 ms contro ~500 ms con label a sinistra (riportati dal
  riferimento). Wroblewski/Etre 2009 (n = 22): validazione inline +22% successo, −22% errori, −42% tempo (riportato da A List
  Apart).
- **In italiano.** "Nome e cognome" in un solo campo è accettato e riduce i campi; "Ragione sociale" solo se serve davvero
  la fattura IT-026. "Cellulare" è più chiaro di "Telefono" se chiamerete un mobile. L'informativa privacy in una riga con
  link (FX-065); il paragrafo legale intero sotto il bottone abbassa la leggibilità.
- **Evidenza.** Ricerca: Seckler et al. 2014; Wroblewski 2009; Penzo 2006 (tutti riportati dal riferimento o da A List Apart).
  PRACTITIONER: 14% non darebbe il telefono (riportato da Baymard). CONVENZIONE: CP-096 reason-why per campo.
- **Errori comuni.** Placeholder al posto della label; "Invia"; telefono obbligatorio senza perché; errore "Campo non
  valido"; nessuna conferma di cosa succede dopo.
- **Collegamenti.** AF-018, AF-021, AF-037, CP-096, CP-070, IP-038, DP-016, DP-019; design FC-001, FC-002, FC-003, FC-004, FC-005,
  FC-006, FC-007, FC-008, FC-011, FC-012, FC-019, MO-012, MO-013, PS-011; FX-061, FX-062, FX-063, FX-064, FX-065, FX-066, FX-144;
  CT-013, CT-014, CT-016, IT-007; elementi `inline-capture`, `multi-step-form`, `cta-cluster`, `featured-testimonial`.
- **Fonti.** A List Apart, Wroblewski; Baymard *Required and optional form fields*; Baymard *Inline form validation*.

### EL-045 · Multi-step form (`multi-step-form`)
- **Regola.** Slot di testo e limiti:
  - **titolo del form**: ≤ 50 caratteri + promessa di tempo (`Check gratuito del risparmio solare · 40 secondi`).
  - **titolo di ogni step**: una domanda ≤ 50 caratteri, nelle parole del cliente (`Di cosa hai bisogno?`, `Dove corri di più?`) (FX-138).
  - **opzioni**: 3–6 card con titolo ≤ 22 caratteri + riga ≤ 35 caratteri (`Sito nuovo · dal brief al lancio`).
  - **stepper con nomi**: `Il tuo animale · Dove vivi · Il tuo preventivo`, ≤ 16 caratteri a step.
  - **barra di progresso**: `Domanda 1 di 8` o percentuale reale (`40% fatto`).
  - **bottone avanti**: `Avanti: quanto spesso` (dice cosa viene dopo) o `Continua`; **indietro**: freccia + `Indietro`.
  - **prezzo live** (configuratore): `Il tuo prezzo: 68 € a pulizia`.
  - **step dati personali** (ultimo): titolo che lega i dati al risultato (`A chi mandiamo il preventivo?`) + perché.
  - **sì/no**: due bottoni uguali (`Sì, è mia`, `No, sono in affitto`) con ramo per il no.
  - **candidatura**: criteri + domande aperte ≤ 60 caratteri + `Rispondiamo entro 5 giorni lavorativi`.
  - **risultato del quiz**: titolo personalizzato + raccomandazione + perché in 2 righe + CTA (FX-137).
- **Perché funziona.** Domande facili prima e dati personali per ultimi (IP-041, AF-020); ogni risposta è un piccolo sì che
  porta al successivo (IP-002) e l'investimento fatto spinge a finire. Una barra che parte veloce riduce gli abbandoni (IP-009;
  Conrad et al. 2010); il progresso dotato funziona quando è reale (IP-008). Il quiz trasforma il form in diagnosi (IP-016).
- **Come si scrive.** 1) Primo step: la domanda più facile e più interessante per il visitatore (cosa vuole), non per te.
  2) Una domanda per schermata su mobile. 3) Opzioni nelle parole del cliente. 4) Il bottone dice cosa viene dopo. 5) Dati di
  contatto alla fine, con il perché legato al risultato. 6) Risultato del quiz specifico e spiegato. Formule: FX-137, FX-138,
  FX-061…FX-065.
- **Template.**
  - B2B: step 1 `Di cosa hai bisogno?` (`Sito nuovo · dal brief al lancio` / `Restyling · stesso dominio, nuovo design` / `Solo e-commerce`) → step 2 `Budget e tempi` → step 3 `A chi mandiamo la proposta?` (`esempio nostro`)
  - quiz scarpe: `Domanda 1 di 6 · Dove corri di più?` (`Strada e marciapiede` / `Sentieri e sterrato` / `Tapis roulant` / `Un po' di tutto`) (`esempio nostro`)
  - sì/no: `Check gratuito del risparmio solare · 40 secondi` / `La casa in cui vivi è tua?` / `Sì, è mia` · `No, sono in affitto` (`esempio nostro`)
  - configuratore: `Quante camere?` → `Ogni quanto?` (`Ogni settimana · stessa persona ogni volta`) → `Il tuo prezzo: 68 € a pulizia` (`esempio nostro`)
  - mutuo: `Posso avere un mutuo?` / `Prima casa?` (`Sì, prima casa` / `No, cambio casa` / `Surroga`) / `40% fatto` (`esempio nostro`)
  - ultimo step: `A chi mandiamo il preventivo? Lo ricevi in 2 minuti, senza chiamate se non le chiedi.` (`esempio nostro`)
  - risultato: `La tua routine: pelle mista, tendenza a lucidarsi entro mezzogiorno. Ti consigliamo il gel detergente e il siero niacinamide: riducono la lucidità senza seccare le guance.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: stepper con nomi e indietro sempre visibile.
    - media: una domanda per schermata con barra "Domanda N di M".
    - alta: candidatura con criteri espliciti, posti per edizione e tempo di risposta; o quiz con risultato e offerta a
      scadenza sul risultato.
    - `DP` barra già al 30% prima di qualsiasi risposta, "Stiamo analizzando le tue risposte…" che nasconde un risultato fisso,
      quiz che raccomanda sempre il piano più caro. Effetto: progresso dotato apparente (IP-008); backfire: catalogato in
      FC-010 come variante DP, e il risultato fisso si scopre quando due persone confrontano.
- **Esempi reali.** Venture Harbour: form di consulenza da 0,96% a 8,1% di lead passando a multi-step; un sito B2C di finanza
  da 11% a 46% (riportato da Venture Harbour). Conrad et al. 2010 (n = 3.179): abbandono 12,7% senza indicatore, 21,8% con
  barra lenta-poi-veloce, 11,3% veloce-poi-lenta; confermato dalla meta-analisi Villar et al. 2013 su 32 esperimenti
  (riportati dal riferimento). Interact 2026: 40,1% da inizio quiz a lead, 65% da inizio a fine (riportato da Interact).
- **In italiano.** Le domande col tu sono naturali anche su siti al lei se sono brevi, ma resta coerente con il resto della
  pagina IT-007. "Avanti" più naturale di "Successivo"; "Indietro" sempre presente. "Surroga" è il termine che il cliente
  italiano usa per "remortgage".
- **Evidenza.** PRACTITIONER: 0,96%→8,1% e 11%→46% (riportato da Venture Harbour); 40,1%/65% (riportato da Interact). Ricerca:
  Conrad et al. 2010 e Villar et al. 2013 (riportati dal riferimento). FORTE su foot-in-the-door (IP-002, grado A).
- **Errori comuni.** Email al primo step; domande nel linguaggio interno ("Seleziona la categoria di servizio"); barra che
  rallenta alla fine; risultato del quiz generico; nessun indietro.
- **Collegamenti.** IP-002, IP-041, AF-020, IP-009, IP-016, IP-008; design FC-009, FC-010, FC-012, FC-019, FC-020, PS-016, PO-013,
  MO-013; FX-137, FX-138, FX-061, FX-063, FX-065, FX-066; CT-013, CT-016, CT-020, IT-001, IT-011; elementi `hero`, `lead-form`, `popup`, `limited-seats`.
- **Fonti.** Venture Harbour; Interact *Quiz conversion rate report*; Wisepops *Multi-step popups*.

### EL-046 · Popup (`popup`)
- **Regola.** Slot di testo e limiti (PO-008):
  - **titolo**: ≤ 45 caratteri, l'incentivo o il contenuto (`15% sul primo ordine`, `Il calendario dei contenuti di un trimestre`) (FX-131, FX-136).
  - **sotto-titolo**: ≤ 100 caratteri, cosa ricevi esattamente e quando (`Il codice arriva via email in 1 minuto. Vale su tutto per 7 giorni.`).
  - **campo**: email (un solo campo al primo passo, PO-009), label o placeholder-esempio.
  - **bottone**: ≤ 24 caratteri, verbo + oggetto (`Ricevi il mio codice`, `Mandami il modello`).
  - **rifiuto**: neutro, ≤ 22 caratteri (`No, grazie`, `No, grazie, vai al negozio`) (FX-134, PO-014). Non `Più tardi`.
  - **due passi sì/no** (PO-013): domanda ≤ 50 caratteri + `Sì, voglio [oggetto]` / `No, grazie`.
  - **chip d'interesse**: domanda ≤ 40 caratteri + 3–5 chip ≤ 18 caratteri.
  - **countdown**: legato al codice, `Il codice scade tra 14:59` (PO-010).
  - **B2B**: contenuto invece di sconto (`Benchmark prezzi 2026 per API a consumo`).
  - **mini-quiz**: 3 domande + risultato.
  - **successo**: codice visibile + `Copia codice` + dove si applica.
- **Perché funziona.** Il popup richiesto (on-click) converte di gran lunga di più di quello imposto (RC-004, PO-002); il
  ritardo e il pubblico giusto contano (RC-002, PO-003); incentivo e countdown reale alzano il tasso (RC-005, PO-010). Il
  primo clic su "Sì" è un piccolo impegno che porta al form (IP-040). Il rifiuto neutro rispetta l'autonomia.
- **Come si scrive.** 1) Titolo con l'oggetto concreto; per B2B un contenuto utile al posto dello sconto. 2) Sotto-titolo con
  quanto, come e fino a quando. 3) Un solo campo. 4) Bottone in prima persona con l'oggetto. 5) Rifiuto neutro, stessa
  leggibilità. 6) Se c'è un countdown, che sia la scadenza del codice. Formule: FX-131, FX-134, FX-135 (DP), FX-136, FX-137,
  FX-083.
- **Template.**
  - sconto di benvenuto: `15% sul primo ordine` / `Pelletteria fatta per essere riparata, non sostituita. Il codice arriva via email in 1 minuto.` / `Ricevi il mio codice` / `No, grazie` (`esempio nostro`)
  - on-click lead magnet: `Il modello di calendario dei contenuti` / `Come pianifichiamo un trimestre di contenuti in un pomeriggio. Un file, 4 schede.` / `Mandami il modello` (`esempio nostro`)
  - sì/no: `Vuoi il caffè tostato martedì a casa tua giovedì, con la spedizione gratis?` / `Sì, mandami il codice` · `No, grazie` (`esempio nostro`)
  - chip: `Cosa ti sveglia di notte?` (`Troppo caldo` / `Mal di schiena` / `Partner che si muove` / `Rumore`) → `Ricevi i consigli per me` (`esempio nostro`)
  - countdown: `Spedizione gratuita sulla tenda · codice valido 15 minuti · 14:59` (`esempio nostro`)
  - B2B: `Benchmark 2026 dei prezzi a consumo per API` / `Prezzi e metriche di 140 aziende API, per fascia di fatturato.` / `Mandami il benchmark` (`esempio nostro`)
  - successo: `Fatto. Il tuo codice è LUMEN15: si applica da solo al checkout. L'abbiamo mandato anche alla tua email.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: popup on-click aperto da un link "Ricevi il modello" nel testo.
    - media: popup di benvenuto dopo 11–15 secondi con sconto e rifiuto neutro.
    - alta: popup con countdown legato al codice, o ruota della fortuna (`Gira la ruota`, PO-012).
    - `DP` confirmshaming: `No, preferisco pagare a prezzo pieno` / `No, non mi piace risparmiare` (FX-135). Effetto: lieve
      aumento (vedi EL-020: 19,6% contro 14,8%); backfire: DP-026 (grado B), il 71% lo riconosce, nessun effetto significativo
      nel lab CE 2022. `DP` ruota truccata o premio che scade prima del dichiarato: RC-003, PO-012.
- **Esempi reali.** Wisepops 2026 (1 miliardo di visualizzazioni): on-click 54,42% contro 4,72% all'arrivo; ritardo migliore
  11–15 s con 6,45%; con sconto 7,45% contro 4,60%; con countdown 12,84% contro 4,73%; multi-step 5,17% contro 4,62%; modal
  centrato 6,84% contro 2,65–2,88% agli angoli (riportato da Wisepops). OptinMonster, Wholesale Suite: opt-in in due passi
  dal 2,5% al 40,19% (riportato da OptinMonster). GoodUI #57 (test 251, 2019): rifiuto "Maybe later" −27,8% clic sui sì (p < 0,0001) e −14,4% iscrizioni (p = 0,149) (verificato su GoodUI).
- **In italiano.** "No, grazie" è il rifiuto neutro standard; "Chiudi" va bene come aria-label della X IT-014. "Iscriviti alla
  newsletter" come titolo non dice cosa ricevi. I codici sconto in maiuscolo senza spazi e senza lettere ambigue (O/0).
- **Evidenza.** PRACTITIONER (vendor su grandi volumi): Wisepops 2026; OptinMonster; GoodUI #57. RC-002/RC-004/RC-005 grado C.
- **Errori comuni.** Popup all'arrivo su mobile da organico (PO-011); due popup in sequenza (PO-015); titolo "Non andare via!";
  campi nome+cognome+telefono al primo passo; X minuscola.
- **Collegamenti.** RC-004, RC-002, RC-005, RC-003, IP-040, DP-026; design PO-002, PO-003, PO-007, PO-008, PO-009, PO-010, PO-011,
  PO-012, PO-013, PO-014, PO-015, MO-011; FX-083, FX-131, FX-134, FX-135, FX-136, FX-137, FX-139; CT-023, CT-024, CT-025, OF-015, OF-025, IT-014, IT-025; elementi
  `slide-in`, `inline-capture`, `limited-offer`, `multi-step-form`.
- **Fonti.** Wisepops *Popup statistics 2026*; OptinMonster *Wholesale Suite*; GoodUI #57.

### EL-047 · Slide-in, bars and behavioural overlays (`slide-in`)
- **Regola.** Slot di testo e limiti:
  - **slide-in di contenuto**: titolo ≤ 50 caratteri legato all'articolo appena letto + riga ≤ 80 caratteri + bottone ≤ 22 + chiudi (FX-133).
  - **barra in alto/basso**: un messaggio ≤ 45 caratteri + campo + bottone ≤ 16 (`Consegna gratuita sul primo ordine · Ricevi il codice`).
  - **barra mobile**: ≤ 32 caratteri + freccia che apre il foglio (`10% sulla prima cassetta ↑`).
  - **welcome mat** (2ª pagina vista): titolo ≤ 45 caratteri + offerta + `No, grazie, vai al negozio ↓`.
  - **linguetta teaser** dopo la chiusura: ≤ 20 caratteri (`10% sul primo ordine`).
  - **exit intent carrello** (PO-005, PO-006): `Il tuo carrello è salvato` + incentivo o rassicurazione ≤ 70 caratteri + `Torna al carrello` (FX-132).
  - **aiuto per inattività** (checkout, PO-016): ≤ 80 caratteri, offerta di aiuto con persona e canale (`Serve una mano con il pagamento? Scrivi a Luca in chat, risponde in 2 minuti.`).
  - **slide-in di confronto** (pricing, 50% scroll): titolo ≤ 50 caratteri + link al confronto.
  - **salva il carrello via email**: `Salva il mio carrello` + email + `Ti mandiamo il link, valido 7 giorni`.
- **Perché funziona.** Le forme non modali disturbano meno e restano visibili (AT-005, AT-013); l'exit intent recupera chi
  stava per uscire dal carrello (RC-001, AF-024); il timing per scroll o inattività arriva quando l'interesse è dimostrato
  (RC-002). Un'offerta coerente con ciò che si sta leggendo è un passo successivo, non un'interruzione.
- **Come si scrive.** 1) Legare il messaggio al contesto: fine articolo → contenuto correlato; pricing → confronto; carrello →
  carrello salvato. 2) Una frase, un'azione. 3) Nell'exit intent, prima la rassicurazione ("salvato"), poi l'incentivo se
  serve. 4) Nell'inattività, aiuto umano invece di sconto. 5) Il "Indietro" del browser torna sempre indietro (MO-011).
  Formule: FX-132, FX-133, FX-134, FX-142, FX-149, FX-150.
- **Template.**
  - fine articolo: `Ti è servito? C'è il modello pronto per le interviste ai clienti` / `Le 12 domande e lo script di apertura, in un documento.` / `Mandamelo` (`esempio nostro`)
  - barra: `Consegna gratuita sul primo ordine · nessun minimo` + email + `Ricevi il codice` → `Codice PRIMOFREE applicato al checkout` (`esempio nostro`)
  - welcome mat: `Strati in merino per le mattine fredde` / `10% sul primo ordine e la guida alle taglie` / `Ricevi il codice` / `No, grazie, vai al negozio ↓` (`esempio nostro`)
  - exit carrello: `Il tuo carrello è salvato, e la spedizione è offerta da noi` / `Hai 3 articoli per 126 €. Ordina entro oggi e la spedizione è gratuita.` / `Torna al carrello` (`esempio nostro`)
  - inattività: `Serve una mano con il pagamento? Scrivi a Luca in chat, di solito risponde in 2 minuti.` (`esempio nostro`)
  - pricing: `Indeciso tra Team e Business? Ecco le 4 differenze che contano.` / `Confronta i piani` (`esempio nostro`)
  - salva carrello: `Salva il mio carrello · ti mandiamo il link, valido 7 giorni` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: slide-in di contenuto a fine articolo, chiudibile, che diventa linguetta.
    - media: barra con codice o slide-in di confronto sul pricing.
    - alta: exit intent sul carrello con incentivo e scadenza reale, o welcome mat alla seconda pagina.
    - `DP` overlay di "uscita" su mobile che dirotta il tasto Indietro o scatta a uno scroll veloce verso l'alto
      (`Aspetta! Prima di andare…`). Effetto: trattiene una parte di chi esce; backfire: catalogato in MO-011 come tecnica DP
      (nagging/obstruction, DP-029), e il visitatore che non riesce a tornare indietro non torna più.
- **Esempi reali.** Wisepops 2026: exit intent 3,94% (trigger più basso) per iscrizioni generiche (riportato da Wisepops).
  OptiMonk 2026: overlay di carrello abbandonato 17,12% (riportato dal riferimento). OptinMonster, Crossrope: lightbox exit
  sì/no ha convertito il 13,71% di chi stava uscendo e recuperato il 7,65% degli acquirenti in abbandono (riportato da
  OptinMonster). GoodUI: modal ritardato 72% di chiusure contro ~0,1% per un controllo fisso in fondo (riportato dal
  riferimento). Pattern MarkManson.net citato da NN/g: slide-in non modale a fine articolo (riportato da NN/g, *Popups: 10
  problematic trends*).
- **In italiano.** "Aspetta!" e "Non andartene!" sono le aperture più usate e più fastidiose; nel carrello funziona la
  rassicurazione concreta (`è salvato`) IT-016. Su mobile i testi della barra devono stare in una riga a 360 px: niente
  "Iscriviti alla nostra newsletter per ricevere…".
- **Evidenza.** PRACTITIONER (vendor): 3,94% exit generico, 17,12% carrello, 13,71%/7,65% Crossrope, 72% chiusure. RC-001/RC-002
  grado C; AT-005 e AT-013 grado B.
- **Errori comuni.** Exit intent con lo stesso sconto del popup d'ingresso; slide-in sopra la barra sticky CTA (MO-015);
  barra con tre informazioni; messaggio scollegato dalla pagina.
- **Collegamenti.** RC-001, RC-002, AF-024, AT-005, AT-013, DP-029; design PO-004, PO-005, PO-006, PO-007, PO-008, PO-011, PO-015, PO-016,
  MO-011, MO-015; FX-132, FX-133, FX-134, FX-142, FX-149, FX-150; CT-024, CT-025, OF-025, OF-026, IT-008, IT-016; elementi `popup`, `announcement-bar`, `sticky-cta`,
  `objection-faq`.
- **Fonti.** NN/g *Popups: 10 problematic trends*; OptinMonster *Crossrope*; Wisepops *Popup statistics 2026*.

## Miti e citazioni sbagliate

- "I popup exit-intent sono i più efficaci": per iscrizioni generiche sono il trigger più basso (3,94%, riportato da
  Wisepops); rendono sul carrello.
- "'Più tardi' è un rifiuto gentile che tiene la porta aperta": in GoodUI #57 ha ridotto i clic sui sì del 27,8% (p < 0,0001) e le iscrizioni del 14,4% (p = 0,149, non significativo) (verificato su GoodUI).
- "Multi-step aumenta sempre le conversioni del 300%": è il titolo dell'articolo di Venture Harbour; i casi documentati sono
  0,96%→8,1% e 11%→46%, non una media (riportato da Venture Harbour).
