# Audit · start2impact.it

**Pagina:** home di https://www.start2impact.it · **Tipo:** info-product (Master digitali) · **Obiettivo dichiarato:** iscrizione a un Master o richiesta di consulenza/info.
**Base dei fatti:** rilevazione automatica del 20/11/2026 su mobile 390×664 e desktop 1366×768 (title, meta, heading, CTA con posizione e dimensioni, campi form, testo dei primi 3 schermi, immagini above the fold, altezza pagina, tempi di caricamento). Non sono stati analizzati screenshot: dove serve il giudizio visivo lo segnalo come "da verificare a occhio". Ogni raccomandazione cita le schede dello studio di conversione (ID · grado di evidenza A–D).

## Verdetto

**Voto: B.** La pagina fa bene la cosa più difficile — la prova — e sbaglia la più banale: **su mobile non c'è nessuna azione raggiungibile**. La CTA primaria "Scopri i Master" sta a y=692 su un viewport di 664 px: fuori dal primo schermo. L'unico elemento fisso è il bottone "Menu". La pagina è lunga 11.964 px (~18 schermate) e tra la CTA "Ricevi una consulenza immediata" (y=5.780) e la successiva CTA utile (y=10.219) ci sono **~4.400 px senza alcuna chiamata all'azione**. Su una pagina di questa lunghezza, senza barra sticky, l'utente mobile motivato deve *cercare* dove agire. Le regole di progetto dicono CTA entro y≈450–600 su mobile (MO-004) e CTA ripetuta ogni 1–2 schermate con sticky bar per offerte complesse (ATF-007). Su desktop il problema non esiste: CTA fissa in header (y=21) e CTA hero a y=458, dentro la fold.

Il resto regge: prova sociale quantitativa nel primo schermo ("3.500+ studenti assunti", ATF-008 rispettata), sei storie di trasformazione con nome, percorso e azienda ("Dall'Autogrill a Content Creator · Caffeina" — esattamente il formato di SP-035 · B), logo bar di aziende note, garanzia Money Back presente. LCP mobile 2.228 ms, sotto la soglia di 2,5 s (ATF-013).

## Le 3 leve

**1. Barra CTA sticky su mobile + CTA dentro il primo schermo.**
*Cosa:* barra fissa in basso, tutta larghezza, bottone ≥48 px, "Scopri i Master" (o "Parla con noi"), che compare quando la CTA dell'hero esce dalla vista e apre l'azione sul posto. In parallelo, portare la CTA hero sopra y≈600 (oggi 692).
*Perché:* MO-003 (PRACTITIONER): sticky bar che apre un drawer = +5,2% ordini nel test GrowthRock (>3.000 ordini/variante); GoodUI #41 è il pattern di bottone più replicato (29 test). ATF-007 e MO-004 fissano i limiti di posizione. Risolve anche il deserto di 4.400 px.
*Dove:* tutta la pagina mobile; si nasconde quando una CTA nativa è visibile.

**2. Headline e title che qualificano, non ispirano.**
*Cosa:* "Diventa un professionista digitale e crea un impatto positivo" è una promessa di categoria, non di meccanismo: non dice *come* né *in quanto tempo* né *per chi*. L'asset più forte è già in pagina: metodo + 3.500 assunti + garanzia. Portarlo nella H1 (es. struttura promessa + meccanismo + prova). Il `<title>` è solo "start2impact": una riga di valore sprecata in SERP.
*Perché:* CP-015 (B): chiarezza prima di tutto, "cos'è, per chi, perché diverso" — i buyer non valutano il valore finché non capiscono l'offerta. CP-016 (A): la headline decide chi legge il resto; cambiarla da sola produce le differenze più grandi (Ogilvy, Hopkins, Caples).
*Dove:* H1 hero (mobile e desktop), tag `<title>`.

**3. Togliere ambiguità su prezzo e condizioni della garanzia.**
*Cosa:* in 11.964 px di home il prezzo non compare mai, e la garanzia viaggia con un asterisco ("Ricevi rimborso se non trovi lavoro*") senza condizioni visibili. Aggiungere almeno "a partire da €X/mese" nelle card dei Master o vicino alla CTA, e un link "come funziona la garanzia" con le condizioni in chiaro.
*Perché:* PR-079 (B, NN/g): il prezzo è la prima informazione cercata; chi non lo trova esce verso chi lo mostra. FD-030 (B, Ellsberg/Fox & Tversky): l'ambiguità su prezzo e condizioni fa preferire l'alternativa chiara. RR-003 (B): la garanzia condizionata funziona solo con condizioni chiare e verificabili; nascoste dietro un asterisco si legge "garanzia finta".
*Dove:* card Master ("Scegli il tuo percorso"), sezione garanzia, footer.

## Lettura sezione per sezione

**Hero.** H1 generica ma leggibile (y=167 mobile, 3 righe circa). Sub "Acquisisci le competenze più richieste dalle aziende" è un altro claim di categoria. Prova "3.500+ studenti assunti" presente nel primo schermo: bene (ATF-008). Su mobile il primo schermo è occupato dal carosello di 6 foto-testimonianza (228×289 px ciascuna) che spinge la CTA a y=692: è l'inversione dell'ordine corretto headline → sub → CTA → prova → visual (MO-004). Qualità visiva del carosello: da verificare a occhio.

**Prova.** Il punto più forte della pagina. Storie "da X a Y · azienda" (SP-035), logo bar con Meta, Accenture, IKEA, Deloitte, PwC (nota: 6 loghi duplicati hanno `alt` vuoto). "Non studi mai da solo" a y=6.697 e carosello storie a y~10.139. Manca un rating aggregato con numero di recensioni vicino a una CTA (SP-046 · B): c'è un link "Recensioni" solo nel footer.

**Offerta.** 8 card Master + 3 filtri (Tutti/Universitari/Professionalizzanti): la segmentazione aiuta la scelta (AF-006 · D), ma le card non mostrano prezzo, durata o sbocco — solo titolo e "Scopri il Master →". Nessun value stack, nessuna ancora di valore (PR-069/PR-001 restano per le pagine Master, ma la home non dà nemmeno una fascia: vedi leva 3).

**Obiezioni.** La sezione "Un metodo che funziona" (5 H3: on demand, progetti reali, correzioni 1:1, Career Service, Money Back) copre le obiezioni principali in ordine sensato. "Scopri cosa ci rende diversi" con confronto Master vs aula vs corsi online è un buon uso del confronto guidato (FD-065). FAQ solo come link nel footer: su una pagina da 12.000 px una FAQ in pagina prima del footer costerebbe poco.

**CTA.** Due obiettivi in competizione: "Scopri i Master" e consulenza (WhatsApp / "Prenota una consulenza" / "Ricevi una consulenza immediata"). Per un acquisto complesso la doppia uscita è legittima (ATF-007: richiesta dura dopo l'argomentazione), ma la gerarchia tra le due va resa esplicita; i testi sono tre diversi per la stessa azione di contatto.

**Form.** Nessun campo input in pagina (mobile e desktop): la conversione è interamente delegata a pagine successive o a WhatsApp. Coerente con AF-013 (meno attrito in home), ma significa che la home vive o muore sui clic di CTA — il che rende la leva 1 ancora più pesante.

**Mobile.** Vedi verdetto: CTA fuori fold, nessuno sticky, deserto di CTA di ~4.400 px, pagina da 18 schermate. LCP 2.228 ms ok. Tap target ok (bottoni 44–48 px). Il carosello hero su 390 px: da verificare a occhio (scorrevolezza, contrasto testo su foto).

## Appendice: fatti misurati

| Fatto | Mobile 390×664 | Desktop 1366×768 |
|---|---|---|
| Title | "start2impact" | idem |
| Meta description | "Master online in Digital Marketing… Ricevi rimborso se non trovi lavoro*." | idem |
| H1 | "Diventa un professionista digitale e crea un impatto positivo." (y=167) | idem (y=211) |
| CTA primaria hero | "Scopri i Master" y=692, 342×44, non fissa | y=458, 164×48; in header fissa y=21 |
| Elementi fissi | solo "Menu" (48×48) | "Scopri i Master" in header |
| Altezza pagina | 11.964 px (~18 viewport) | 11.202 px (~14,6 viewport) |
| Gap senza CTA | y=5.824 → y=10.139 (~4.300 px) | analogo tra y=5.655 e y=9.004 |
| Campi form | 0 | 0 |
| Prezzo in pagina | assente | assente |
| Prova ATF | "3.500+ studenti assunti" + 6 storie con nome e azienda | idem + logo bar (6 loghi con alt vuoto) |
| Load / LCP | 2.761 ms / 2.228 ms | 2.299 ms / 676 ms |
| Sezioni (H2) | Metodo, Differenze, Percorsi, Community, Cosa include, Da zero al lavoro, WhatsApp | idem |

## Limiti di questo audit

- Basato su dati strutturali estratti automaticamente, **senza screenshot**: gerarchia visiva, contrasto, qualità di foto e caroselli, stati hover/focus sono "da verificare a occhio".
- Nessun dato analytics (tasso di conversione, scroll depth, sorgenti di traffico): i problemi indicati sono ipotesi fondate su evidenza di letteratura e test di terzi, non su misure di questo sito. I numeri citati (es. +5,2% GrowthRock) descrivono i test delle fonti, non previsioni per start2impact.
- Audit limitato alla home: le pagine Master, dove presumibilmente vivono prezzo, stack e garanzia estesa, non sono state analizzate.
- Rilevazione puntuale (20/11/2026): A/B test o personalizzazioni attive possono mostrare varianti diverse.
