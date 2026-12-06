# Copy sezione per sezione · Product page e-commerce / DTC

Testi per ogni blocco della PDP definita in [design/blueprints/ecommerce-pdp.md](../../design/blueprints/ecommerce-pdp.md)
(11 sezioni, obiettivo: aggiunta al carrello e acquisto) e nel playbook `cs.py playbook ecommerce`. Sulla PDP il copy
lavora in spazi piccoli: titolo, una riga di beneficio, rassicurazioni accanto al bottone, highlights, risposte su
misure e resi. Le parole devono rispondere alle domande che bloccano il carrello (costo totale, consegna, reso,
"mi starà / ci starà?"), non raccontare il brand.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Tasso medio documentato di abbandono del carrello | 70,22% (media di 50 studi, range 55–84%) | [Baymard, *Cart abandonment rate*](https://baymard.com/lists/cart-abandonment-rate) |
| Prima causa di abbandono (esclusi "stavo solo guardando") | costi extra troppo alti, 40%; consegna lenta 20%; sfiducia nella carta 19%; account obbligatorio 18%; reso insoddisfacente 13%; totale non visibile prima 12% | stessa fonte |
| Probabilità di acquisto con 5 recensioni vs nessuna | +270% | [Spiegel Research Center, *How online reviews influence sales*](https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/) |
| Rating con la probabilità d'acquisto più alta | 4,0–4,7 (cala avvicinandosi a 5,0) | stessa fonte |
| Effetto delle recensioni su prodotti a prezzo basso / alto | +190% / +380% di conversione | stessa fonte |
| Fascia di parole con la conversione mediana più alta, e-commerce | 285–930 parole (mediana 4,2%); lettura 5ª–7ª classe mediana 5,6% | [Unbounce, Conversion Benchmark Report, Ecommerce](https://unbounce.com/conversion-benchmark-report/ecommerce-conversion-rate/) |

Conseguenza pratica: metà del lavoro del copy sulla PDP è togliere l'ansia sui costi e sui tempi con frasi brevi e
precise accanto al bottone. L'altra metà è far "sentire" il prodotto con parole concrete dove le foto non bastano.

### SX-013 · Buy box: titolo, beneficio, prezzo, rassicurazioni
- **Regola.** Riga di rating sopra il titolo (stelle + media con virgola + numero recensioni, cliccabile). Titolo
  prodotto 2–6 parole (nome + tipo + variante chiave). Sub di beneficio 6–14 parole, 2–3 fatti separati da punto.
  Prezzo con ancora barrata solo se reale + rate in una riga ≤ 10 parole. Varianti con etichetta e valore visibile.
  CTA con verbo e prezzo (3–6 parole). Sotto il bottone 3 righe di rassicurazione da 4–10 parole: consegna con
  data o orario limite, reso, pagamento. Costo di spedizione o "spedizione gratuita" esplicito vicino al bottone.
- **Perché funziona.** Le cause di abbandono principali (costi extra, consegna, fiducia, reso) si tolgono qui
  (AF-024, AF-041, PR-030, RR-011, AU-024). Il rating vicino a titolo e CTA è la prova più forte dell'e-commerce
  (SP-046, SP-017). Il cut-off di spedizione dà un motivo vero per non rimandare (SC-035).
- **Come si scrive.** Titolo descrittivo e cercabile (il cliente deve ritrovare la parola che ha cercato). La sub
  non ripete il titolo: dà i 2–3 fatti che decidono (capacità, materiale, garanzia). Le rassicurazioni sono fatti
  con numeri ("Reso gratuito entro 60 giorni"), non aggettivi ("Resi facili").
- **Template.** FX-002 (nome + beneficio), FX-099 (riga di rating), FX-075 (ancoraggio), FX-089 (rate), FX-053
  (CTA verbo + oggetto), FX-069 (rassicurazioni in checkout), FX-120 (rassicurazioni operative), FX-086 (stock, solo se vero).
  `esempio nostro`:
  1. "Padella in ferro 28 cm" + "Forgiata a Lumezzane. Va anche in forno. Dura una vita."
  2. CTA "Aggiungi al carrello · 69 €" · "Spedita oggi se ordini entro le 14:00" · "Reso gratuito entro 60 giorni".
  3. "o 3 rate da 23 € senza interessi con [metodo]".
- **Esempi reali.** Il wireframe del blueprint ("Fino a 12 carte. RFID. Garanzia a vita.", "Spedito domani se
  ordini entro 3h 12m") è un esempio di studio, non di un brand.
- **In italiano.** "Aggiungi al carrello" è lo standard atteso; "Acquista ora" per prodotti a decisione rapida.
  Prezzo "69 €" con spazio e simbolo dopo, decimali con la virgola ("23,00 €" o "23 €"). "Spedizione gratuita"
  meglio di "free shipping" anche per brand giovani.
- **Evidenza.** PRACTITIONER (Baymard, dataset ampio sulle cause di abbandono); FORTE per il rating (Spiegel,
  vedi Dati di base; SP-017); PR-002 grado A per il prezzo barrato reale.
- **Errori comuni.** Titolo-slogan senza tipo di prodotto; costo di spedizione scoperto solo al checkout; "Ultimi
  pezzi!" fisso; tre badge sconto diversi; rassicurazioni in fondo alla pagina.
- **Collegamenti.** SP-046, SP-017, PR-002, PR-047, PR-031, SC-035, SC-019, AF-024, AF-041, RR-011, RR-029, AU-024;
  ATF-002, CTA-007, CTA-012, PT-005, PT-007, PT-017, FC-014, US-004, PS-010; elementi `rating-line`, `price-display`,
  `primary-button`, `stock-indicator`, `security-seals`, `sticky-cta`; CT-006, CT-011, OF-013, OF-024.
- **Fonti.** Baymard; Spiegel (link sopra); blueprint e-commerce.

### SX-014 · Highlights: 4 benefici con numero
- **Regola.** 4 highlights, ciascuno = un numero o un fatto misurabile (≤ 4 parole, es. "12 carte", "1,6 kg") +
  una riga di significato (6–12 parole). Ordine: il fatto che decide l'acquisto per primo, la garanzia o la
  durata per ultima.
- **Perché funziona.** La descrizione strutturata per punti è scansionabile (CP-068, VH-020); il numero rende
  concreto il beneficio (CP-026, CP-062); la catena feature → beneficio risponde al "e quindi?" (CP-028, CP-029).
  Il blueprint riporta da Baymard che la maggioranza dei siti non struttura la descrizione per highlights.
- **Come si scrive.** Prima il dato (il cliente lo cerca), poi il significato nella sua vita. Niente icone
  generiche al posto del dato.
- **Template.** FX-048 (benefit strip in 3 parole), FX-039 (feature → beneficio → significato), FX-044 (bullet con
  numero), FX-052 (sensoriale). `esempio nostro`:
  1. "3 mm di spessore · Il calore si distribuisce: la bistecca cuoce uguale al centro e ai bordi."
  2. "1,6 kg · Pesa il giusto per non spostarsi sul fuoco, si solleva con una mano."
  3. "Nessun rivestimento · Niente che si stacca dopo un anno. Più la usi, meno attacca."
- **Esempi reali.** Specifica del blueprint, sezione 2.
- **In italiano.** Unità del sistema metrico con spazio ("28 cm", "1,6 kg"). Evita gli anglicismi di categoria se
  esiste la parola ("antiaderente", non "non-stick").
- **Evidenza.** PRACTITIONER (Baymard via blueprint); CONVENZIONE (CP-028).
- **Errori comuni.** Highlights tutti aggettivi ("Elegante, Resistente, Versatile"); 8 highlights; dati tecnici
  senza significato.
- **Collegamenti.** CP-028, CP-029, CP-026, CP-062, CP-068, EM-026; VH-020, VH-015; elementi `benefit-strip`, `badge`; BN-014, BN-026.
- **Fonti.** Blueprint e-commerce; CP-copywriting.md.

### SX-015 · Social proof visivo (UGC)
- **Regola.** Titolo di sezione 3–8 parole + griglia di foto clienti con stelle e nome (o nome + iniziale e città);
  didascalia per foto ≤ 12 parole presa dalla recensione. "Visto su" solo se vero, con 3–5 testate.
- **Perché funziona.** Le foto dei clienti sono prova di realtà e di uso (SP-025); la popolarità rende la scelta
  meno rischiosa (SP-028). Spiegel: l'impatto delle recensioni cresce con il prezzo del prodotto.
- **Come si scrive.** La didascalia è una frase del cliente, non una tua descrizione. Titolo con il numero vero di
  clienti o di foto, se c'è.
- **Template.** FX-100 (contatore clienti e popolarità), FX-102 (press bar), FX-096 (pull quote). `esempio nostro`:
  1. "Le padelle dei nostri clienti, dopo mesi di uso"
  2. Didascalia "[frase reale dalla recensione]" — [Nome] [iniziale], [città] ★★★★★
  3. "Ne hanno parlato: [testata] · [testata]" (solo se vero).
- **Esempi reali.** Formato in SP-005 (design).
- **In italiano.** Il cliente italiano diffida delle foto troppo perfette: le foto di cucine vere, con un po' di
  disordine, sono più credibili. "Visto su" va bene; "Come visto in TV" suona da televendita.
- **Evidenza.** PRACTITIONER (SP-025; SP-005 (design)); FORTE per le recensioni in generale (Spiegel).
- **Errori comuni.** Foto di influencer presentate come clienti; UGC non legato al prodotto della pagina; press bar
  con testate dove hai solo comprato un redazionale senza dirlo.
- **Collegamenti.** SP-025, SP-028, SP-013, SP-053; SP-005 (design), SP-011 (design); elementi `photo-reviews`,
  `press-bar`, `popularity-line`; PF-027.
- **Fonti.** Spiegel Research Center; blueprint e-commerce sezione 3.

### SX-016 · Come funziona / prova d'uso
- **Regola.** Titolo 4–8 parole; video 30–60 s con poster e didascalia (≤ 10 parole) oppure 3 passi numerati da
  4–12 parole ciascuno con verbo all'imperativo. Ultimo passo = il risultato.
- **Perché funziona.** Simulare l'uso rende il possesso immaginabile (EM-030 simulazione motoria, EM-023 future
  pacing) e toglie la paura del "non saprò usarlo".
- **Come si scrive.** Passi brevi e fisici. Se il prodotto richiede manutenzione, dillo qui con tono semplice: è una
  damaging admission che rassicura (CP-077).
- **Template.** FX-037 (paragrafo "immagina"), FX-049 (titolo + riga), FX-118 (damaging admission). `esempio nostro`:
  1. "1. Scaldala a fuoco medio per 3 minuti. 2. Un filo d'olio. 3. Cuoci. Lavala con acqua calda, asciugala sul fuoco."
  2. "Sì, va asciugata. Sono 30 secondi, e in cambio non la ricompri più."
- **Esempi reali.** Specifica del blueprint, sezione 4.
- **In italiano.** Imperativo con il tu ("Scaldala", "Asciugala"): è il registro delle ricette, naturale.
- **Evidenza.** CONVENZIONE + PRACTITIONER (EM-030 grado B).
- **Errori comuni.** Video promozionale senza uso reale; passi da manuale tecnico; manutenzione nascosta che poi
  esce nelle recensioni negative.
- **Collegamenti.** EM-030, EM-023, CP-077, AF-038; IC-004, IC-007, IC-008; elementi `before-after`; BN-022, OB-016.
- **Fonti.** Blueprint e-commerce.

### SX-017 · Confronto con l'alternativa
- **Regola.** Titolo "[Prodotto] vs [alternativa che il cliente usa oggi]" (≤ 8 parole). Tabella 5–7 righe; ogni
  riga = un criterio che il cliente usa (≤ 4 parole) e due valori brevi (≤ 6 parole). Almeno una riga in cui
  l'alternativa vince o pareggia.
- **Perché funziona.** Il confronto inquadra il prezzo contro il costo dell'alternativa (PR-081, FD-007) e
  differenzia in modo esplicito (CP-091). Ammettere una riga persa rende credibili le altre (CP-077, AU-019 two-sided).
- **Come si scrive.** Confronta con la categoria, non con un concorrente nominato, salvo che il cliente lo cerchi.
  Valori concreti ("1–2 anni", "una vita"), non spunte vuote.
- **Template.** FX-119 (confronto con le alternative in parole), FX-051 (bullet "X invece di Y"), FX-077. `esempio nostro`:
  1. "Ferro vs antiaderente" · "Durata: una vita / 2–3 anni" · "Peso: 1,6 kg / 0,9 kg (qui vince l'antiaderente)".
  2. "Costo su 10 anni: 69 € / [N] € tra 3–4 padelle" (solo con prezzo medio verificabile).
- **Esempi reali.** Formato in SP-019 (design).
- **In italiano.** "vs" è accettato; "contro" o "a confronto" sono più neutri nei settori tradizionali.
- **Evidenza.** CONVENZIONE (CP-091, AU-019); PRACTITIONER sul formato (SP-019 (design)).
- **Errori comuni.** Tabelle in cui vinci su tutto; criteri scelti solo perché vinci tu; concorrente nominato con
  dati non verificati.
- **Collegamenti.** CP-091, CP-077, AU-019, PR-081, FD-007; SP-019 (design), PT-011; elementi `comparison`; OB-014.
- **Fonti.** Blueprint e-commerce sezione 5.

### SX-018 · Dettagli prodotto (sezioni espanse)
- **Regola.** 4–6 sezioni con titolo di 1–3 parole (Misure, Materiali, Compatibilità, Cura, Cosa c'è nella
  scatola, Garanzia). Ogni sezione 30–90 parole, primi caratteri = l'informazione cercata. Misure con riferimento
  umano ("entra in un lavello standard").
- **Perché funziona.** Chi arriva qui sta verificando: titoli che iniziano con la parola cercata e risposte secche
  riducono il dubbio (VH-020, VH-001 layer-cake). Il blueprint riporta da Baymard che le tab orizzontali fanno
  perdere contenuti: niente testo importante dentro tab nascoste.
- **Come si scrive.** Dati prima, frasi dopo. Compatibilità come lista ("Gas, induzione, forno, brace").
- **Template.** FX-120 (rassicurazioni operative), FX-062 (testo d'aiuto). `esempio nostro`:
  1. "Misure · Diametro 28 cm, fondo 21 cm, bordo 4,5 cm. Manico 22 cm. Entra in un lavello standard."
  2. "Compatibilità · Gas, induzione, piastra elettrica, forno fino a 300 °C, brace."
- **Esempi reali.** Specifica del blueprint, sezione 6.
- **In italiano.** Simboli con spazio ("300 °C", "28 cm"); niente maiuscole a ogni parola nei titoli.
- **Evidenza.** PRACTITIONER (Baymard via blueprint).
- **Errori comuni.** Copia della scheda del fornitore; misure solo in pollici; informazioni chiave dentro PDF.
- **Collegamenti.** VH-001, VH-020, CP-068; elementi `objection-faq`; BN-021, BN-022, CT-008.
- **Fonti.** Blueprint e-commerce sezione 6.

### SX-019 · Garanzia e reso
- **Regola.** Titolo con il nome o la durata della garanzia (3–8 parole) + 2 righe di condizioni (≤ 30 parole in
  tutto) + link alla policy completa. Condizioni con numeri (giorni, chi paga il reso, tempi di rimborso).
- **Perché funziona.** La politica di reso indulgente e visibile riduce il rischio percepito (RR-011, RR-012,
  AU-040); il 13% di chi ha abbandonato lo ha fatto per una politica di reso insoddisfacente (Baymard, Dati di base).
  Una garanzia con nome è più memorabile (RR-016).
- **Come si scrive.** Prima la promessa, poi le condizioni, senza "fino a" e senza asterischi. Se il reso è a
  carico del cliente, dillo: scoprirlo dopo genera recensioni negative.
- **Template.** FX-079 (garanzia incondizionata), FX-081 (oltre il rimborso), FX-120. `esempio nostro`:
  1. "Garanzia a vita sul ferro" · "Se si crepa o si deforma, la sostituiamo. Sempre, con lo scontrino o l'ordine."
  2. "60 giorni per cambiare idea · Reso gratuito, rimborso entro 5 giorni dall'arrivo."
- **Esempi reali.** Specifica del blueprint, sezione 7.
- **In italiano.** Il recesso di 14 giorni è un obbligo di legge in UE: presentarlo come vantaggio non convince
  nessuno. Il vantaggio è ciò che va oltre (60 giorni, reso gratuito).
- **Evidenza.** PRACTITIONER (Baymard); CONVENZIONE (RR-016).
- **Errori comuni.** "Soddisfatti o rimborsati*" con asterisco; condizioni lunghe; policy introvabile.
- **Collegamenti.** RR-011, RR-012, RR-002, RR-010, RR-016, AU-040; PT-014, SP-017 (design), US-016; elementi `guarantee`; OF-017, OF-018, OF-024.
- **Fonti.** Baymard (link sopra); blueprint e-commerce.

### SX-020 · Recensioni
- **Regola.** Titolo con media e totale ("4,7 su 5 · [N] recensioni"), distribuzione per stelle, filtri per tema
  (3–6 etichette da 1–2 parole tratte dalle recensioni), recensioni negative visibili, risposte del brand alle
  negative (40–80 parole: riconosci, spiega, cosa hai fatto). Etichetta "Acquisto verificato" solo se vera.
- **Perché funziona.** Volume e valenza contano insieme (SP-017); le negative aumentano la credibilità (SP-020);
  la risposta del brand mostra affidabilità (SP-022); l'acquirente verificato pesa di più (SP-019). La zona
  4,0–4,7 converte meglio del 5,0 (Spiegel; SP-016).
- **Come si scrive.** La risposta alla negativa non si difende: ringrazia, ammette il fatto, dà la soluzione.
  I filtri usano le parole dei clienti ("Induzione", "Peso", "Ruggine").
- **Template.** FX-099 (riga di rating), FX-104 (risposta alle negative), FX-103 (richiesta di recensione dopo
  l'acquisto). `esempio nostro`:
  1. Risposta: "Grazie, [Nome]. La ruggine che vedi viene dall'acqua lasciata sul fondo: si toglie con una spugna e
     un velo d'olio. Ti abbiamo scritto con un video di 40 secondi. Se non passa, la cambiamo."
  2. Filtri: "Induzione · Peso · Prima cottura · Pulizia · Ruggine".
- **Esempi reali.** Formati in SP-002, SP-003, SP-004 (design).
- **In italiano.** "Recensioni verificate" è letto come promessa forte: usalo solo con un sistema terzo o con
  verifica d'ordine reale.
- **Evidenza.** FORTE (Spiegel; SP-017); PRACTITIONER (SP-002 (design)).
- **Errori comuni.** Solo recensioni a 5 stelle; nascondere le negative; risposte copia-incolla; recensioni
  scritte dal brand (vedi DP- nei principi per gli effetti di backfire).
- **Collegamenti.** SP-013, SP-015, SP-016, SP-017, SP-019, SP-020, SP-022, SP-047; SP-001, SP-002, SP-003, SP-004
  (design); elementi `rating-summary`, `review-card`, `review-wall`, `third-party-widget`; PF-016, PF-020, PF-028.
- **Fonti.** Spiegel Research Center (link sopra).

### SX-021 · FAQ prodotto (6–8)
- **Regola.** 6–8 domande ≤ 12 parole; risposte 20–60 parole, prima parola = risposta. Temi: spedizione e tempi,
  costi, reso, misure/compatibilità, materiali e sicurezza, cura, regalo.
- **Perché funziona.** Toglie le ultime ansie operative vicino alla decisione (CP-075, AF-041); le Q&A rispondono
  alle domande che i clienti fanno davvero (SP-047).
- **Come si scrive.** Prendi le domande dall'assistenza clienti e dalle recensioni. Numeri precisi, nessun "di
  solito" se puoi dare un intervallo.
- **Template.** FX-109, FX-110, FX-120, FX-111. `esempio nostro`:
  1. "Va sull'induzione? — Sì. Il fondo è piatto e in ferro pieno: funziona su tutti i piani a induzione."
  2. "Quando arriva? — Se ordini entro le 14:00 parte in giornata. In 24–48 ore in Italia, isole 72 ore."
  3. "Posso regalarla? — Sì. Al checkout scegli "regalo": niente prezzo nel pacco e un biglietto scritto da te."
- **Esempi reali.** Specifica del blueprint, sezione 9.
- **In italiano.** "Isole e zone disagiate" è un'eccezione attesa: dichiararla subito evita reclami.
- **Evidenza.** CONVENZIONE (CP-075); PRACTITIONER (Baymard sulle cause di abbandono).
- **Errori comuni.** FAQ che ripetono la descrizione; risposte che rimandano tutte alla policy.
- **Collegamenti.** CP-075, CP-074, SP-047, AF-041, AF-024; PT-015; elementi `objection-faq`; OB-006, OB-007.
- **Fonti.** Baymard; blueprint e-commerce.

### SX-022 · Cross-sell e bundle
- **Regola.** Titolo 3–6 parole ("Spesso acquistati insieme" o funzionale: "Per iniziare subito"); 2–3 prodotti
  con nome e motivo (≤ 10 parole ciascuno); prezzo del bundle con risparmio in euro o in percentuale (regola del
  100: sotto i 100 € la percentuale, sopra l'importo); CTA "Aggiungi i [N] · [prezzo]".
- **Perché funziona.** Il bundle aumenta il valore percepito e lo scontrino (PR-036); "chi ha comprato questo…"
  è prova sociale contestuale (SP-041); il formato del risparmio cambia la percezione (PR-039 rule of 100).
- **Come si scrive.** Il motivo è funzionale ("serve per la prima cottura"), non commerciale. Un solo bundle
  principale.
- **Template.** FX-090 (order bump), FX-051, FX-076. `esempio nostro`:
  1. "Per iniziare subito: Padella 28 cm + Olio per la prima cottura + Presina in cuoio · 89 € invece di 104 €".
  2. Riga: "L'olio serve per la prima cottura: lo usi una volta e sei pronto."
- **Esempi reali.** Specifica del blueprint, sezione 10; varianti di test bundle a bottoni.
- **In italiano.** Sul kit da 104 € (base sopra i 100) la regola del 100 indica l'importo: "Risparmi 15 €" mostra un
  numero più grande di "−14%". Sotto i 100 € vale il contrario. Evita "Imperdibile".
- **Evidenza.** PRACTITIONER (PR-036, PR-039).
- **Errori comuni.** 6 prodotti suggeriti a caso; bundle con risparmio finto; cross-sell sopra la buy box.
- **Collegamenti.** PR-036, PR-039, SP-041, PC-004, PR-073; elementi `order-bump`, `value-stack`; OF-032.
- **Fonti.** Playbook e-commerce §3.1–3.2.

### SX-023 · CTA finale: buy box compatta
- **Regola.** Ripeti nome, rating, prezzo, variante selezionata, bottone con prezzo, una riga di rassicurazione
  (≤ 12 parole). Facoltativo: una riga di sintesi (≤ 10 parole) con il beneficio principale.
- **Perché funziona.** Chi ha letto fino in fondo è pronto: la CTA va dove finisce la decisione (CTA-013); su
  mobile la sticky che apre un drawer ha dato +5,2% ordini (Growth Rock, riportato in cta-buttons.md).
- **Come si scrive.** Nessun testo nuovo: è una ripetizione. La rassicurazione è quella che toglie la causa di
  abbandono più alta per il tuo prodotto (di solito costo di spedizione o reso).
- **Template.** FX-129, FX-150 (sticky bar mobile), FX-053, FX-058. `esempio nostro`:
  1. "Padella in ferro 28 cm · ★ 4,7 ([N]) · 69 € · [Aggiungi al carrello · 69 €] · Spedizione gratuita, reso 60 giorni".
- **Esempi reali.** Specifica del blueprint, sezione 11.
- **In italiano.** Su mobile il bottone si accorcia: "Aggiungi · 69 €" se lo spazio non basta.
- **Evidenza.** PRACTITIONER (Growth Rock via CTA-014).
- **Errori comuni.** CTA finale con prezzo diverso da quello del carrello; sticky che copre il contenuto.
- **Collegamenti.** CTA-013, CTA-014, MO-003, MO-015; elementi `sticky-cta`, `closing-cta`; CT-010.
- **Fonti.** design/rules/cta-buttons.md.

## Pagina d'esempio completa (esempio nostro)

**Attività inventata**: *Ferro Lento*, piccolo marchio bresciano che vende padelle in ferro battuto. Prodotto:
padella 28 cm a 69 €. Cifre tra parentesi quadre, recensioni e testate sono segnaposto. Circa 650 parole visibili,
dentro la fascia 285–930 dell'e-commerce.

**Top bar**: Spedizione gratuita sopra i 50 € · Reso gratuito 60 giorni

**1 · Buy box**
- Rating: ★★★★★ [4,7] · [N] recensioni
- Titolo: Padella in ferro 28 cm
- Sub: Forgiata a Lumezzane. Va anche in forno. Dura una vita.
- Prezzo: 69 € · o 3 rate da 23 € senza interessi
- Misura: (24 cm) (■ 28 cm) (32 cm) — "La 28 cm è per 2–4 persone"
- Bundle: [ Solo padella ] [■ Kit inizio · 89 € ■]
- CTA: [Aggiungi al carrello · 69 €] · [Paga con Apple Pay]
- ✓ Spedita oggi se ordini entro le 14:00
- ✓ Spedizione gratuita · reso gratuito entro 60 giorni
- ✓ Garanzia a vita sul ferro · pagamento sicuro

**2 · Highlights**
- 3 mm di spessore · Il calore si distribuisce: la bistecca cuoce uguale al centro e ai bordi.
- 1,6 kg · Pesa il giusto per non spostarsi sul fuoco. Si solleva con una mano.
- Nessun rivestimento · Niente che si stacca dopo un anno. Più la usi, meno attacca.
- Da 0 a 300 °C · Gas, induzione, forno, brace. Dal fornello al forno senza cambiare padella.

**3 · Social proof visivo**
- Titolo: Le padelle dei nostri clienti, dopo mesi di uso
- 8 foto con stelle e didascalia: "[frase reale dalla recensione]" — [Nome] [iniziale], [città] [testimonial reale da raccogliere]
- Ne hanno parlato: [testata] · [testata] (solo se vero)

**4 · Come si usa**
- Titolo: Tre gesti, poi cucini
- 1. Scaldala a fuoco medio per 3 minuti.
- 2. Un filo d'olio, e dentro quello che vuoi cuocere.
- 3. Lavala con acqua calda, asciugala sul fuoco per 30 secondi.
- Nota: Sì, va asciugata. Sono 30 secondi, e in cambio non la ricompri più.

**5 · Confronto**
- Titolo: Ferro o antiaderente?
- Durata: una vita / [2–3 anni, dato da verificare]
- Rivestimento: nessuno / strato che si consuma
- Temperatura massima: 300 °C e oltre / [dato del produttore]
- Forno e brace: sì / di solito no
- Peso: 1,6 kg / più leggera (qui vince l'antiaderente)
- Prima cottura: serve una volta / non serve (anche qui vince l'antiaderente)

**6 · Dettagli**
- Misure: diametro 28 cm, fondo 21 cm, bordo 4,5 cm, manico 22 cm. Entra in un lavello standard.
- Materiale: ferro battuto da 3 mm, manico rivettato. Nessun rivestimento, nessuna vernice.
- Compatibilità: gas, induzione, piastra elettrica, forno fino a 300 °C, brace.
- Cura: niente lavastoviglie. Acqua calda, spugna, asciugatura sul fuoco, un velo d'olio ogni tanto.
- Nella scatola: padella, foglio con le istruzioni per la prima cottura.

**7 · Garanzia e reso**
- Garanzia a vita sul ferro: se si crepa o si deforma, la sostituiamo. Ti basta il numero d'ordine.
- 60 giorni per cambiare idea: reso gratuito, rimborso entro 5 giorni dall'arrivo. · Leggi la policy completa →

**8 · Recensioni**
- [4,7] su 5 · [N] recensioni · distribuzione per stelle
- Filtri: Induzione · Peso · Prima cottura · Pulizia · Ruggine
- [recensioni reali, incluse le negative]
- Esempio di risposta del brand a una negativa: Grazie, [Nome]. La ruggine che vedi viene dall'acqua rimasta sul fondo: si toglie con una spugna e un velo d'olio. Ti abbiamo scritto con un video di 40 secondi. Se non passa, la cambiamo.

**9 · FAQ**
- Va sull'induzione? — Sì. Il fondo è piatto e in ferro pieno: funziona su tutti i piani a induzione.
- Quando arriva? — Se ordini entro le 14:00 parte in giornata. In 24–48 ore in Italia, isole 72 ore.
- Cosa succede se arriva graffiata? — Scrivici con una foto entro 7 giorni. Te ne mandiamo un'altra, il ritiro è a carico nostro.
- È sicura per la salute? — È solo ferro: la superficie antiaderente si forma con l'olio di cottura, senza rivestimenti chimici né vernici.
- Quale misura scelgo? — 24 cm per 1–2 persone, 28 cm per 2–4, 32 cm per famiglie o per la brace.
- Posso regalarla? — Sì. Al checkout scegli "regalo": niente prezzo nel pacco e un biglietto scritto da te.

**10 · Bundle**
- Titolo: Per iniziare subito
- Padella 28 cm + Olio per la prima cottura + Presina in cuoio · 89 € invece di 104 €
- L'olio serve per la prima cottura: lo usi una volta e sei pronto.
- CTA: [Aggiungi il kit · 89 €]

**11 · CTA finale (e sticky mobile)**
- Padella in ferro 28 cm · ★ [4,7] ([N]) · 69 €
- [Aggiungi al carrello · 69 €]
- Spedizione gratuita, reso 60 giorni.
