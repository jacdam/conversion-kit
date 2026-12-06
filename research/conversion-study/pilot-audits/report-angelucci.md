# Audit · agricolaangelucci.it

**Cliente:** Società Agricola F.lli Angelucci / Agriturismo Terrantica — Cannara (PG), vista su Assisi.
**Obiettivo dichiarato:** richieste di prenotazione via telefono o email. Niente booking online.
**Base dati:** rilevazione del 20/11/2026, mobile 390×664 e desktop 1366×768 (vedi Appendice). Dove il dato non basta, è segnalato "da verificare a occhio".
**Metodo:** conversion study interno (822 schede con grado di evidenza A–D), playbook "Lead generation locale", regole di design ATF/MO.

## Verdetto

**Voto: D** (scala A–E: A = pronto a convertire, E = attivamente dannoso).

Il problema n.1: **la home non chiede mai la prenotazione.** Sulla pagina non esiste alcun form (`inputs: []` su entrambi i dispositivi), nessuna CTA "prenota" o "richiedi disponibilità", nessun elemento fisso con il telefono. La prima CTA in assoluto su mobile è un generico "SCOPRI DI PIÙ" a 2.475 px, quasi 4 schermate sotto la fold — contro la regola che vuole una CTA primaria sempre nel primo viewport (ATF-007) e un blocco value proposition completo above the fold (ATF-002).

Il secondo strato del problema è l'uso del posizionamento. "Siamo una fattoria vera, non un albergo di campagna" è un **asset**: qualifica il cliente giusto e scoraggia quello sbagliato, esattamente il meccanismo di CP-079/RR-031 ("per chi è / per chi non è", che aumenta credibilità e appartenenza). Ma oggi è formulato come **avvertimento legale**: due H3 in maiuscolo (504 px + 216 px su mobile, con il refuso "REGOLARMENENTE"), piazzati prima di qualsiasi promessa. Chi arriva vede il disclaimer prima del motivo per restare. CP-079 prescrive l'ordine opposto: prima la promessa, poi l'auto-selezione, con frasi concrete nelle parole del cliente — non il maiuscolo da cartello di cantiere. Non è un difetto di posizionamento: è un difetto di esecuzione.

Perché D e non E: i contatti sono nel primo schermo (AU-010), le certificazioni bio/DOP sono reali e verificabili (segnali costosi, FD-064), il copy delle sezioni è concreto e onesto, LCP ≈ 2,3 s entro soglia. Le fondamenta ci sono; manca il meccanismo di conversione.

## Le 3 leve

**1. Hero che vende e chiede l'azione.** Oggi l'H1 è la ragione sociale e il sottotitolo una citazione di La Rochefoucauld: zero value proposition (CP-015: il visitatore decide in pochi secondi se la pagina è per lui; CP-016: la headline decide chi legge il resto). Riscrivere il primo schermo: headline con il risultato ("Vacanza in una fattoria vera, con vista su Assisi"), sub di qualificazione, CTA "Richiedi disponibilità" + telefono cliccabile, un segnale di prova — tutto entro 600 px su mobile (ATF-001, ATF-002). Su mobile aggiungere la barra sticky "Chiama" con `tel:` (MO-014: quando la conversione è una telefonata, il bottone sticky con orari di risposta è la specifica standard).

**2. Il disclaimer diventa "È per voi / Non è per voi".** Stesso contenuto, forma da scheda CP-079/RR-031: dopo la promessa, due liste brevi — "È per voi se cercate animali veri, orto, silenzio…" / "Non è per voi se cercate piscina, room service, un albergo di campagna". Tono da invito, non da liberatoria; correggere il refuso (un errore ortografico nel punto più visibile abbassa il giudizio su tutto, FD-019). L'esclusione esplicita e sincera è una delle poche cose che questo sito può fare meglio dei competitor.

**3. Prova sociale e offerta visibile.** Sul sito non compare una sola recensione, né rating, né prezzo. Per un'attività locale il rating con numero di recensioni è il filtro d'ingresso (SP-014: per le attività locali il rating sposta il fatturato; SP-049: soglie operative ≥20 recensioni, ≥4,5, recenti, tutte con risposta; SP-062: widget Google vicino alla CTA). E la camera senza prezzo né fascia crea ambiguità che fa perdere contro qualsiasi concorrente chiaro (FD-030): servono pagina camere con fasce indicative e un form di richiesta a 2 campi.

## Lettura sezione per sezione

**Hero.** Mobile: il primo schermo (664 px) contiene barra contatti, logo e l'H1 "Società Agricola f.lli Angelucci" che inizia a 549 px — il nome entra, la promessa no. Desktop: l'H1 è a 801 px, sotto la fold di 768 px; il primo schermo è nav (11 voci) + immagine, contenuto "da verificare a occhio". In entrambi i casi manca tutto il blocco ATF-002: niente sub, niente CTA, niente prova. La citazione letteraria occupa lo spazio della value proposition.

**Prova.** Le uniche prove sono le certificazioni (CCPB bio, DOP Umbria Colli Martani) a 6.327–7.033 px su mobile: reali, ma in fondo e senza gerarchia. Zero recensioni, zero foto di ospiti o della famiglia segnalate nei dati (AU-030: le foto vere di persone e lavoro sono prova, non decorazione — presenza "da verificare a occhio"). Nessun segnale quantitativo above the fold (ATF-008).

**Offerta / camere.** La home descrive 6 attività (agriturismo, fattoria didattica, terra, fattoria, truffle hunt, osteria) con 12 card "SCOPRI DI PIÙ" tutte identiche: nessuna gerarchia tra "vieni a dormire" (l'obiettivo) e il resto. Nessun prezzo, nessuna fascia, nessuna indicazione di disponibilità (FD-030). L'unico prezzo in pagina è il minimo d'ordine dello shop (50 €), nel footer: confonde il percorso ospite col percorso e-commerce.

**Obiezioni.** Il disclaimer fa da gestione-obiezioni al contrario: risponde a "sarà rumoroso/rustico?" spaventando anche il cliente giusto. Nessuna FAQ, nessuna rassicurazione operativa (orari, check-in, cosa aspettarsi) — il playbook locale le mette al punto 4 dell'ordine di pagina.

**CTA / contatto.** Telefoni ed email in header (bene, AU-010), ma nessun form, nessuna CTA di contatto nel corpo pagina, nessun elemento fisso (`fixed: false` su tutti i 16 CTA mobile). "SCOPRI DI PIÙ" ripetuto 12 volte non è una call to action, è navigazione.

**Mobile.** Pagina di 8.547 px: le schermate 2 e 3 sono interamente occupate dal disclaimer; prima CTA a schermata 4. Clickability dei numeri in header "da verificare a occhio" (link `tel:`?). LCP 2.272 ms: entro soglia (≤2,5 s), non un'emergenza. Heading duplicati (carosello) e tre H1 distinti in pagina: da sistemare per pulizia semantica.

## Appendice: fatti misurati

| Fatto | Mobile (390×664) | Desktop (1366×768) |
|---|---|---|
| Altezza pagina | 8.547 px | 4.329 px |
| H1 hero (ragione sociale) | y 549 | y 801 (sotto fold) |
| Disclaimer 1 (H3 maiuscolo) | y 1.017, h 504 | y 1.181, h 144 |
| Disclaimer 2 (H3 maiuscolo) | y 1.546, h 216 | y 1.350, h 72 |
| Prima CTA ("SCOPRI DI PIÙ") | y 2.475 | y 2.044 |
| CTA totali rilevate | 16 (12 "scopri di più") | 29 (incl. 11 voci nav) |
| CTA fisse/sticky | 0 | 0 |
| Form / input | 0 | 0 |
| Prezzi visibili | solo "min. ordine 50 €" (footer, y 8.455) | idem (y 4.265) |
| Recensioni / rating | assenti | assenti |
| Contatti in header | 2 telefoni + email (y≈0) | idem |
| H1 in pagina | 3 | 3 |
| Refuso | "REGOLARMENENTE" nel disclaimer | idem |
| LCP / load | 2.272 ms / 2.497 ms | 2.248 ms / 2.513 ms |
| Title | "Società Agricola F.lli Angelucci Srl \| Società Agricola a Cannara \| Agriturismo" | idem |
| Meta description | agriturismo + olio extravergine; nessuna menzione di Terrantica o prenotazione | idem |

## Limiti di questo audit

- Analisi basata solo sui dati strutturati (heading, CTA, posizioni, testi, timing): **nessuna valutazione visiva** di foto, colori, contrasto, qualità delle immagini — segnalata come "da verificare a occhio".
- Solo homepage: le pagine interne (L'Agriturismo, Contatti, Shop) non sono state rilevate; eventuali form o prezzi lì presenti non risultano.
- Nessun dato di traffico, sorgenti o conversioni reali: le priorità seguono il peso dei fattori nel metodo e il grado di evidenza delle schede, non misure sul campo di questo sito.
- Le schede citate con grado C/D sono raccomandazioni da verificare (idealmente con test), non garanzie; nessuna stima numerica di impatto è possibile né fornita.
