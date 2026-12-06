# Elementi · CTA (EL-019…EL-023)

Copy degli elementi della famiglia `cta` di `sites/conversion-library/`: bottone primario, blocco CTA con micro-copy e
prova, cattura email in linea, barra sticky, sezione CTA finale. Le regole di design sul testo dei bottoni stanno in
`design/rules/cta-buttons.md` (CTA-007 verbo + oggetto, CTA-008 prima persona, CTA-009 impegno per fase, CTA-010
micro-copy in positivo, CTA-011 parole-stop): qui si citano e si traducono in formule italiane con limiti di lunghezza.
Riferimento: `.github/skills/conversion-elements/references/cta.md`. Segnaposto copy: CT-001, CT-011 CTA e micro-copy, OF-008
offerta, PF-012 prova, OB-022 obiezioni, IT-011, IT-012 italiano.

Misura di base per il bottone in italiano: l'inglese "Start my free trial" (19 caratteri) diventa "Inizia la mia prova
gratuita" (28): +47%. Per questo i limiti sotto sono in caratteri italiani e la prima scelta è sempre il verbo più corto
che regge il significato ("Prova", "Ricevi", "Prenota").

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| "Start **my** free 30 day trial" contro "your" | +90% CTR verso la pagina di pagamento | riportato da Aagaard × Unbounce, citato nel riferimento `cta.md` e in [ContentVerve, 10 CTA case studies (archivio)](http://web.archive.org/web/20150109193437/http://contentverve.com/10-call-to-action-case-studies-examples-from-button-tests/) |
| "We guarantee 100% privacy. Your information will not be shared" | +19,47% iscrizioni (20.257 visite, 96% conf.) | riportato da Aagaard, [Sign-up privacy policy tests (archivio)](https://web.archive.org/web/20141216233440/http://contentverve.com/sign-up-privacy-policy-tests/) |
| "100% privacy – we will never spam you" | −18,70% (16.152 visite) | riportato da Aagaard (stessa pagina) |
| Tutte le CTA della home come ghost button | −20% clic | riportato da Fresh Egg via CXL, citato nel riferimento |
| Sticky mobile che apre un drawer | +5,2% ordini (98% sig.); sticky che scorre all'ATC: nessuna differenza | riportato da Growth Rock, [Sticky add to cart](https://growthrock.co/sticky-add-to-cart-button-example/) |
| Sticky buy box desktop | +7,9% ordini (99% sig.) | riportato da Growth Rock (stessa pagina) |
| Tempo di visione nel primo schermo / nei primi due | 57% / 74% | riportato da NN/g, [Scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/) |
| Confirmshaming | 19,6% contro 14,8% di accettazione; nessun effetto significativo nel lab CE 2022; il 71% lo riconosce | riportato dal riferimento `cta.md` (Luguri & Strahilevitz 2021; CE 2022; Bongard-Blanchy) |

### EL-019 · Primary button (`primary-button`)
- **Regola.** Slot di testo e limiti:
  - **etichetta**: verbo + oggetto, 2–5 parole, ≤ 28 caratteri su mobile (bottone a tutta larghezza a 390 px regge circa 30
    caratteri a 18 px). Verbo di ciò che si riceve, non di ciò che si fa (CTA-007): `Ricevi`, `Prova`, `Prenota`, `Scarica`,
    non `Invia`, `Iscriviti`, `Continua`.
  - **prima persona**: `la mia prova`, `il mio preventivo` come ipotesi da testare (CTA-008).
  - **seconda riga** (bottone a due righe, CTA-019): ≤ 45 caratteri con costo, condizione o tempo (`Paghi solo 7,95 € di spedizione`).
  - **prezzo nell'etichetta** (buy box): `Aggiungi al carrello · 34,90 €`.
  - **secondaria**: impegno più basso, ≤ 24 caratteri (`Guarda la demo di 4 minuti`); **terziaria**: link ≤ 45 caratteri
    (`Non sei pronto? Leggi come funziona`).
  - **stati** (CTA-018): caricamento `Prenoto…`, successo `Tavolo prenotato ✓`, errore con azione.
  - **icona**: solo se aggiunge informazione (calendario per prenotare, download per un PDF).
- **Perché funziona.** Il verbo di valore dice cosa ottieni (CP-070), la prima persona fa leggere il bottone come la voce di
  chi clicca (CP-071, CP-055), l'impegno adeguato alla fase evita di chiedere troppo presto (CTA-009, CP-072). L'isolamento
  visivo fa il resto (AT-001).
- **Come si scrive.** 1) Scrivi l'oggetto: cosa riceve il visitatore? (prova, preventivo, tavolo, guida). 2) Scegli il verbo
  più corto che lo porta (FX-053). 3) Prova la prima persona (FX-054) se il bottone ha un oggetto possessivo naturale.
  4) Adegua l'impegno alla temperatura del traffico (FX-055). 5) Leggi la frase "Voglio…" + etichetta: deve suonare vera
  ("Voglio ricevere il mio preventivo"). 6) Se serve, seconda riga con il costo o il tempo (FX-056). 7) Nessuna parola-stop
  (CTA-011): "acquista", "paga", "iscriviti", "invia" quando non sono necessarie.
- **Template.**
  - SaaS: `Inizia la mia prova gratuita` · `Prova gratis per 30 giorni` · `Crea il mio primo report` (`esempio nostro`)
  - servizi: `Ricevi il mio preventivo` · `Prenota la prima visita` · `Prenota la chiamata di 20 minuti` (`esempio nostro`)
  - e-commerce: `Aggiungi al carrello · 34,90 €` · `Compra ora con la carta salvata` · `Scegli il mio gusto` (`esempio nostro`)
  - contenuti: `Scarica la guida (PDF, 42 pagine)` · `Mandami il numero di martedì` (`esempio nostro`)
  - ospitalità: `Verifica le mie date` · `Prenota il tavolo` (`esempio nostro`)
  - due righe: `Sì, mandami la copia gratuita` / `Paghi solo 7,95 € di spedizione in Italia` (`esempio nostro`)
  - per fase (CTA-009): freddo `Guarda come funziona` → considerazione `Vedi i prezzi` → decisione `Inizia la prova gratuita` → ritorno `Riprendi da dove eri rimasto` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: `Guarda come funziona` / `Vedi i piani`.
    - media: `Inizia la mia prova gratuita`.
    - alta: `Sì, voglio il posto a 249 € prima di domenica` (conferma + prezzo + scadenza reale; FX-083).
    - `DP` falsa gerarchia: il bottone "Accetta" pieno e "Rifiuta" come link grigio, o etichetta che nasconde l'impegno
      (`Continua` che attiva un abbonamento). Effetto: più clic sull'opzione voluta; backfire: DP-027 (visual interference) e
      DP-020 (abbonamento nascosto), chargeback e disdette.
- **Esempi reali.** Aagaard × Unbounce: "Start my free 30 day trial" contro "Start your…" +90% CTR alla pagina di pagamento
  (riportato dal riferimento e da ContentVerve, archivio). Fresh Egg: tutte le CTA della home come ghost button −20% clic
  (riportato da CXL nel riferimento). NN/g 2017 (71 utenti): segnali deboli costano +22% di tempo e +25% di fissazioni
  (riportato da NN/g, *Flat UI elements*).
- **In italiano.** Il bottone italiano preferisce l'infinito o l'imperativo di seconda persona: `Prenota`, `Ricevi`.
  L'infinito ("Prenotare") è burocratico, il lei sui bottoni ("Prenoti") suona strano anche su siti in lei: sui bottoni si
  usa l'imperativo informale o la prima persona anche quando il testo è al lei IT-011, IT-012. "Gratis" (6) è più corto di
  "gratuita" (8) ed è ugualmente corretto. "Scopri di più" è il default italiano più vuoto: sostituiscilo sempre con
  l'oggetto ("Vedi il programma").
- **Evidenza.** PRACTITIONER: +90% "my" (singolo test, riportato da Aagaard × Unbounce); −20% ghost (riportato da CXL); +22%/
  +25% tempo e fissazioni con segnali deboli (riportato da NN/g). CONVENZIONE sul verbo di ricevere (CTA-007, CP-070 grado C).
  La prima persona va trattata come ipotesi (CTA-008), non come regola universale.
- **Errori comuni.** "Invia", "Clicca qui", "Scopri di più"; etichetta che va a capo su mobile; due primarie con lo stesso
  peso; "Inizia ora" senza oggetto; bottone diverso dalla promessa dell'headline.
- **Collegamenti.** CP-070, CP-071, CP-072, CP-055, AT-001, AT-018, DP-020, DP-027; design CTA-001, CTA-002, CTA-005, CTA-006,
  CTA-007, CTA-008, CTA-009, CTA-011, CTA-018, CTA-019, CTA-020, CTA-023, VH-009; FX-053, FX-054, FX-055, FX-056, FX-057, FX-064;
  CT-001, CT-004, CT-005, IT-009, IT-021; elementi `cta-cluster`, `hero`, `sticky-cta`, `closing-cta`.
- **Fonti.** NN/g *Flat UI elements*; ContentVerve *10 CTA case studies* (archivio); NN/g *Button states*.

### EL-020 · CTA cluster (`cta-cluster`)
- **Regola.** Slot di testo e limiti (bottone + micro-copy + prova + garanzia in un solo blocco):
  - **titolo dell'offerta** (sopra, opzionale): ≤ 45 caratteri.
  - **prezzo**: cifra + condizione (`349 € una tantum · o 3 rate da 119 €`).
  - **bottone**: come EL-019.
  - **micro-copy**: 1 riga, ≤ 60 caratteri, 2–3 rassicurazioni separate da `·`, in positivo (CTA-010): costo, tempo, impegno
    (`Nessuna carta · Disdici con 1 clic`).
  - **riga di consegna** (e-commerce): data + soglia oraria (`Arriva mer 19 nov se ordini entro 3 ore`).
  - **prova**: rating line ≤ 50 caratteri o citazione ≤ 90 caratteri + nome.
  - **garanzia**: nome + durata ≤ 40 caratteri (`60 giorni soddisfatti o rimborsati`).
  - **checklist** (variante checklist): 3–4 punti ≤ 50 caratteri ciascuno.
  - **"cosa succede dopo"** (variante health-split): 3 passi ≤ 45 caratteri.
  - **link di rifiuto** (se esiste): neutro, ≤ 25 caratteri (`No, grazie`); evita `Più tardi`, che in GoodUI #57 ha ridotto i clic sui sì del 27,8% (vedi EL-046).
- **Perché funziona.** La micro-copy toglie l'ansia nel punto della decisione (CP-073, RR-029); la garanzia e la sua durata
  spostano il rischio (RR-001, RR-010); la prova vicino alla CTA risponde a "e se non funziona?" (SP-046). Il test Aagaard
  mostra che la stessa promessa detta in positivo vince e detta con la parola temuta ("spam") perde.
- **Come si scrive.** 1) Trova l'ansia principale di quel bottone (costo, impegno, tempo, privacy, venditore aggressivo).
  2) Rispondi con un fatto in positivo (FX-058, FX-059, FX-060): "Nessuna carta" dice il fatto, "Niente costi nascosti"
  evoca il costo. 3) Una prova scelta per quell'ansia. 4) Garanzia con nome e durata (FX-079). 5) Se c'è un rifiuto,
  neutro (FX-134). Ordine di lettura: prova sopra, costo sotto (pattern DotComSecrets) o bottone, micro-copy, prova, garanzia.
- **Template.**
  - SaaS: `Inizia la mia prova di 14 giorni` / `Nessuna carta · Disdici con 1 clic` / `4,6 su G2 · 1.032 recensioni di team finance` (`esempio nostro`)
  - consulenza: `Prenota la chiamata gratuita di 20 minuti` / `Parli con Marta, non con un commerciale · Risposta entro 4 ore` (`esempio nostro`)
  - e-commerce: `Aggiungi al carrello` / `Arriva mer 19 nov se ordini entro 3 ore` / `100 notti per provarlo, reso gratuito` (`esempio nostro`)
  - corso: `349 € una tantum · o 3 × 119 €` / `Iscrivimi all'edizione di marzo` / `Accesso a vita alle 38 lezioni` / `Garanzia 60 giorni` (`esempio nostro`)
  - locale: `Ricevi il preventivo a prezzo fisso` / `02 1234 5678 · rispondiamo 7–21, 7 giorni su 7 · tecnico da te in 2 ore in media` (`esempio nostro`)
  - privacy (pattern Aagaard): `Garantiamo il 100% di privacy. Usiamo la tua email solo per mandarti il listino.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: bottone + una riga di micro-copy.
    - media: bottone + micro-copy + rating.
    - alta: prezzo + bottone + consegna con soglia oraria + garanzia + citazione che smonta l'obiezione prezzo.
    - `DP` confirmshaming nel rifiuto: `No grazie, preferisco pagare di più`. Effetto: 19,6% contro 14,8% (Luguri &
      Strahilevitz 2021, riportato dal riferimento); backfire: nessun effetto significativo nel lab CE 2022, il 71% lo
      riconosce (Bongard-Blanchy), catalogato DP-026 / PO-014; FX-135.
- **Esempi reali.** Aagaard (BettingExpert): "We guarantee 100% privacy. Your information will not be shared" +19,47%
  iscrizioni; "100% privacy – we will never spam you" −18,70% (riportato da ContentVerve, archivio). Unbounce: aggiungere la
  foto dell'autore + "free" accanto alla CTA di un corso ha perso il 14% (riportato da Unbounce, Gardner).
- **In italiano.** "Soddisfatti o rimborsati" è la formula italiana riconosciuta: usala con la durata
  (`30 giorni soddisfatti o rimborsati`) IT-024. "Nessun vincolo" è chiaro in telefonia e servizi; "Disdici quando vuoi" è più
  concreto. Evita "spam", "truffa", "nascosto" nella micro-copy: sono parole-stop (CTA-011).
- **Evidenza.** PRACTITIONER: +19,47% / −18,70% (riportato da Aagaard); −14% (riportato da Unbounce). FORTE sulla durata della
  garanzia (RR-010, grado A). CONVENZIONE sull'ordine dei pezzi.
- **Errori comuni.** Cinque rassicurazioni sotto il bottone; micro-copy in negativo ("Niente spam"); prova generica lontana
  dall'ansia di quel bottone; garanzia in fondo alla pagina invece che nel blocco.
- **Collegamenti.** RR-029, CP-073, RR-001, RR-010, SP-046, DP-026; design CTA-010, CTA-011, CTA-012, VH-019, VH-011, PO-014;
  FX-058, FX-059, FX-060, FX-069, FX-079, FX-134, FX-135; CT-011, CT-012, OF-016, OF-024, IT-021, IT-024; elementi `primary-button`, `guarantee`, `rating-line`,
  `price-display`.
- **Fonti.** ContentVerve *Sign-up privacy policy tests* (archivio); Unbounce, Gardner; GoodUI #57 *Maybe Later*.

### EL-021 · Inline email capture (`inline-capture`)
- **Regola.** Slot di testo e limiti:
  - **titolo** (sopra il campo, se è un blocco): ≤ 45 caratteri, cosa ricevi e quando (`Una lettura di 6 minuti ogni martedì`).
  - **sotto-titolo**: ≤ 110 caratteri, contenuto + frequenza + prova (`Tre percorsi, un consiglio sull'attrezzatura, ogni venerdì. Lo leggono 41.000 escursionisti.`).
  - **label del campo**: visibile, ≤ 24 caratteri (`Email di lavoro`, `La tua email`) (FC-004).
  - **placeholder**: esempio di formato, non istruzione (`nome@azienda.it`) (FX-062).
  - **bottone**: ≤ 22 caratteri (deve stare a destra del campo su desktop): `Ricevi il numero di martedì`, `Entra in lista`, `Inizia gratis`.
  - **micro-copy**: ≤ 70 caratteri, frequenza + uscita (`Ogni martedì · ti disiscrivi con un clic`).
  - **link per chi non è pronto**: ≤ 40 caratteri (`Non ancora? Guarda come funziona`).
  - **SSO**: `Registrati con Google` / `Continua con Microsoft` + `oppure con l'email di lavoro`.
  - **step 2** (two-step): una domanda ≤ 50 caratteri con 3–4 opzioni.
  - **errore**: FX-063 (`Manca la @: controlla l'indirizzo`).
- **Perché funziona.** Chiedere un solo dato è un piccolo sì che apre al successivo (IP-002, foot-in-the-door); meno campi
  meno attrito (AF-013, AF-023); la frequenza e l'uscita dette subito tolgono l'ansia dell'iscrizione (RR-029). Il conteggio
  lettori aggiunge la norma (SP-032).
- **Come si scrive.** 1) Titolo: cosa arriva + ritmo ("ogni martedì") invece di "Iscriviti alla newsletter". 2) Bottone con
  l'oggetto concreto (FX-053) e corto. 3) Micro-copy che dice frequenza e come uscire (FX-065). 4) Per B2B "Email di lavoro"
  qualifica e alza la qualità. 5) Errori inline gentili e precisi (FX-063).
- **Template.**
  - titolo newsletter: `Il margine del martedì` + `Una lettura di 6 minuti sui prezzi per SaaS indipendenti, ogni martedì alle 7.` (`esempio nostro`)
  - bottone: `Mandami il numero di martedì` (28, va sotto su mobile) · `Ricevilo gratis` · `Entra in lista` · `Inizia gratis` (`esempio nostro`)
  - lista d'attesa: `iOS · in arrivo a marzo 2026` / `Dividi l'affitto senza il foglio Excel.` / `Entra in lista` / `2.931 coinquilini prima di te` (`esempio nostro`)
  - lead magnet: `Benchmark prezzi agenzie 2026 · tariffe giornaliere di 212 studi italiani, per disciplina e dimensione. 24 pagine.` / `Mandami il benchmark` (`esempio nostro`; FX-136)
  - e-commerce: `10% sul primo ordine di caffè` / `Più le guide all'estrazione dei nostri tostatori. Codice via email in 1 minuto.` / `Ricevi il codice` (`esempio nostro`)
  - micro-copy: `Gratis per sempre · Funzioni a pagamento quando servono` · `Ogni venerdì · ti disiscrivi con un clic` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: campo + `Iscriviti gratis` + frequenza.
    - media: campo + bottone con oggetto + contatore lettori.
    - alta: incentivo nel titolo (`10% sul primo ordine`) + codice in 1 minuto + scadenza reale del codice (FX-083).
    - `DP` casella di consenso al marketing pre-spuntata, o "iscrivendoti accetti di ricevere offerte dai partner" in grigio.
      Effetto: lista più grande; backfire: DP-016 (preselezione) e DP-019 (informazione nascosta), aperture basse e
      segnalazioni di spam.
- **Esempi reali.** ClickFunnels a 1440 px: email + "Get Started" 140×48 attaccati al campo a Y 510, impilati 330×48 su mobile;
  Calendly: "Sign up with Google" 224×50 + Microsoft 242×50 a Y 453 al posto della CTA (riportati dal riferimento, pattern
  osservati, nessun A/B). Freedman & Fraser 1966: 76% contro 17% di adesione con il piccolo sì iniziale (riportato dal
  riferimento).
- **In italiano.** "Newsletter" è accettato, ma il nome della newsletter vale di più IT-022. "Email" e non "e-mail" o "mail" nei
  label. Il consenso privacy in italiano tende a diventare un paragrafo legale: tienilo in una riga con link (FX-065).
- **Evidenza.** CONVENZIONE: nessun A/B pubblico isola il formato in linea (riportato dal riferimento). FORTE sul
  foot-in-the-door (IP-002, grado A). PRACTITIONER sulla micro-copy di privacy (Aagaard, vedi EL-020).
- **Errori comuni.** Placeholder al posto della label; "Iscriviti" come unico testo; bottone troppo lungo che spezza la riga;
  nessuna frequenza; chiedere nome e cognome nel campo in linea.
- **Collegamenti.** IP-002, AF-013, AF-023, RR-029, SP-032, DP-016, DP-019; design CTA-021, CTA-022, CTA-010, CTA-011, VH-011,
  MO-002, FC-004, FC-011; FX-053, FX-061, FX-062, FX-063, FX-065, FX-136; CT-013, CT-023, IT-011; elementi `avatar-counter`, `lead-form`,
  `popup`, `hero`.
- **Fonti.** NN/g *Touch targets*; ContentVerve *Sign-up privacy policy tests* (archivio).

### EL-022 · Sticky CTA bar (`sticky-cta`)
- **Regola.** Slot di testo e limiti (la barra mobile ha circa 360 px utili, due righe al massimo):
  - **bottone**: ≤ 20 caratteri (`Scegli il gusto`, `Prenota il posto`, `Aggiungi · 68 €`).
  - **riga di contesto** (sinistra): ≤ 28 caratteri, prezzo + unità o scelta corrente (`54 € · 30 porzioni`, `Merino · Taglia M`).
  - **rating** (variante rating): `4,7 (5.214)`.
  - **scadenza** (variante countdown): data e ora reali dell'evento ≤ 30 caratteri + timer.
  - **chiamata** (variante call): `Chiama ora` + `Preventivo gratis` + riga di disponibilità ≤ 40 caratteri (`Rispondiamo ora · 24/7 a Bologna`).
  - **hotel**: date + notti + totale con tasse (`12–15 dic · 3 notti · 486 € tasse incluse`) + `Prenota`.
  - **header desktop**: nome prodotto + categoria ≤ 40 caratteri + bottone.
  - **drawer** aperto dal bottone: titolo con il prodotto + opzioni + bottone finale (`Aggiungi al carrello · 54 €`).
- **Perché funziona.** Il bottone sempre a portata di pollice riduce la distanza (AT-018) e l'attrito (AF-013); il test Growth
  Rock mostra che vince la barra che **agisce sul posto** (apre il drawer), non quella che ti riporta su. Il contesto nella
  barra (taglia scelta, prezzo) evita di dover tornare a controllare.
- **Come si scrive.** 1) Stesso verbo della CTA dell'hero, accorciato (coerenza). 2) A sinistra l'informazione che serve per
  decidere senza scorrere: prezzo, scelta corrente, data dell'evento, disponibilità. 3) Mai un messaggio promozionale
  diverso dalla pagina. 4) Per i servizi locali la chiamata è la primaria. Formula: FX-150.
- **Template.**
  - e-commerce: `54 € · 30 porzioni` + `Scegli il gusto` (`esempio nostro`)
  - abbigliamento: `Merino girocollo · M · 68 € · cambia` + `Aggiungi` (`esempio nostro`)
  - SaaS: `Buste paga da 5 a 50 persone` + `Inizia il mese gratis` (`esempio nostro`)
  - webinar: `In diretta gio 20 nov, 18:00` + `02:14:37` + `Tieni il mio posto` (`esempio nostro`)
  - locale: `Chiama ora` · `Preventivo gratis` / `Rispondiamo ora · 24 ore su 24 a Bologna` (`esempio nostro`)
  - consulenza: `Ines Vidal · chiamata gratuita di 20 minuti` + `Prenota la chiamata` → foglio `Scegli un orario · fuso Europa/Roma` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: header desktop compatto con nome e `Prenota la demo`.
    - media: barra mobile con prezzo e bottone che apre il drawer.
    - alta: barra con countdown all'orario reale dell'evento o con rating + prezzo.
    - `DP` countdown nella barra che riparte a ogni visita (`L'offerta scade tra 09:59`). Effetto e backfire: vedi EL-024
      (DP-010, US-003).
- **Esempi reali.** Growth Rock (integratori, 14 giorni, oltre 3.000 ordini per variante): sticky mobile che apre il drawer
  +5,2% ordini (98% sig.); sticky che scorre all'aggiungi al carrello: nessuna variazione significativa; sticky buy box
  desktop +7,9% ordini (99% sig.) (riportato da Growth Rock). GoodUI #41 *Sticky Call To Action*: 29 test, il pattern di
  bottone più replicato (riportato da GoodUI).
- **In italiano.** "Aggiungi" basta nella barra: "Aggiungi al carrello" (20) è al limite e va a capo con il prezzo IT-009.
  "Prenota" vale per ristoranti, hotel, visite; "Riserva" è un calco da evitare. Orari in formato 24 h (`18:00`).
- **Evidenza.** PRACTITIONER: +5,2% e +7,9% (riportato da Growth Rock); 29 test sul pattern (riportato da GoodUI, effetti per
  membri). CONVENZIONE sulla coerenza dell'etichetta con l'hero.
- **Errori comuni.** Etichetta diversa da quella dell'hero; barra che copre il footer o il chat; testo promozionale nella
  barra; bottone che riporta in cima invece di agire.
- **Collegamenti.** AT-018, AT-013, AT-005, AF-013; design CTA-014, CTA-015, CTA-016, MO-003, MO-014, MO-015, VH-013; FX-150,
  FX-053, FX-083; CT-004, CT-006, CT-009, IT-008; elementi `primary-button`, `countdown`, `rating-line`, `hero`.
- **Fonti.** Growth Rock; GoodUI #41; Speero *Are sticky CTAs really that sticky?*.

### EL-023 · Closing CTA section (`closing-cta`)
- **Regola.** Slot di testo e limiti:
  - **titolo**: ≤ 60 caratteri, il risultato principale ripetuto in forma di azione o di tempo (`Chiudi il mese in due giorni, a partire da questo.`).
  - **sotto-titolo**: ≤ 120 caratteri, una ragione o una scadenza reale (`Le iscrizioni chiudono domenica a mezzanotte. La prossima edizione parte ad aprile.`).
  - **bottone**: stesso dell'hero (EL-019).
  - **micro-copy**: ≤ 70 caratteri, 2–3 rassicurazioni.
  - **pannello decisione** (variante panel): nome offerta + promessa ≤ 50 caratteri + cosa include ≤ 140 + prezzo + bottone + garanzia.
  - **riepilogo del rischio** (risk-recap): titolo ≤ 35 caratteri (`Il rischio è tutto nostro.`) + 3 promesse con numero ≤ 50 caratteri ciascuna.
  - **chiusura del fondatore** (face): titolo in prima persona ≤ 60 caratteri + 2 frasi.
  - **ripetizione a metà pagina** (repeat-mid): una riga di passaggio ≤ 90 caratteri che lega il blocco appena letto all'azione.
  - **FAQ prima del bottone**: titolo `Ci stai ancora pensando?` + 3 domande.
  - **form finale B2B**: titolo + tempo di risposta + cosa ricevi in 2–3 punti.
  - **firma editoriale**: una riga di registro alto ≤ 60 caratteri.
- **Perché funziona.** Chi arriva in fondo è la minoranza motivata (57%/74% del tempo nei primi due schermi, NN/g): ha letto
  e serve un riepilogo, non un altro argomento. Riprendere il rischio (RR-001, RR-032, RR-010) e le obiezioni (RR-030) nel
  punto della decisione; un indizio visivo verso il bottone (AT-003) e il raggruppamento (AT-019) chiudono.
- **Come si scrive.** 1) Titolo: il risultato dell'headline riformulato al presente o con un tempo ("a partire da questo
  mese"). 2) Una sola ragione nuova o la scadenza reale. 3) Lo stesso bottone. 4) Micro-copy o garanzia. 5) Per pagine
  lunghe: una CTA di passaggio ogni 1–2 schermi, con una riga che riprende il blocco precedente (FX-036). Formule:
  FX-129 (sezione CTA finale), FX-126 (due strade), FX-127 (costo dell'inazione), FX-130 (BYAF).
- **Template.**
  - riepilogo: `Chiudi il mese in due giorni, a partire da questo.` / `Inizia la mia prova di 30 giorni` / `Nessuna carta · Disdici con 1 clic · Esporti i tuoi dati quando vuoi` (`esempio nostro`)
  - scadenza reale: `Il tuo primo acquerello da incorniciare, in 21 giorni.` / `Le iscrizioni chiudono domenica a mezzanotte. La prossima edizione parte ad aprile.` (`esempio nostro`; FX-083)
  - rischio: `Il rischio è tutto nostro.` + `90 giorni · rimborso completo con una email` · `I modelli restano tuoi · anche se chiedi il rimborso` · `Prezzo bloccato · finché resti` (`esempio nostro`; FX-081)
  - fondatore: `Mandami la pagina prezzi che non converte.` + `In 30 minuti ti dico le tre modifiche che testerei per prime. Se non ne trovo, la chiamata non la paghi.` (`esempio nostro`)
  - passaggio a metà: `Come Brightwater, quasi tutti i team sono operativi in un pomeriggio. Importiamo noi gli ultimi 12 mesi.` (`esempio nostro`)
  - due strade (FX-126): `Puoi continuare a ricontrollare tre fogli Excel ogni venerdì. Oppure provare per 30 giorni e vedere se il venerdì torna tuo.` (`esempio nostro`)
  - BYAF (FX-130): `Decidi tu: la prova è gratuita e puoi chiuderla quando vuoi.` (`esempio nostro`)
  - editoriale: `Il lago è più tranquillo a marzo. Anche le tariffe.` / `Verifica le mie date` / `Cancellazione gratuita fino a 7 giorni prima` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: firma editoriale + bottone + una riga di condizioni.
    - media: banda di riepilogo con il bottone dell'hero e la garanzia.
    - alta: pannello con prezzo, scadenza reale, riepilogo del rischio e P.S. (FX-121, FX-122).
    - `DP` chiusura con colpa o scadenza inventata: `Se chiudi questa pagina, domani il prezzo raddoppia` (senza aumento reale).
      Effetto: picco di urgenza (SC-013); backfire: urgenza finta (FX-087, DP-011), e chi torna il giorno dopo vede lo stesso
      prezzo.
- **Esempi reali.** Aagaard: togliere una piccola freccia da un bottone B2B −12,29% conversioni (riportato dal riferimento).
  GoodUI #60 *Repeated Bottom Call To Action*: 7 test (effetti per membri; riportato da GoodUI).
- **In italiano.** "Ci stai ancora pensando?" funziona con il tu; con il lei `Ha ancora qualche dubbio?` IT-001, IT-004. Evita "Non
  aspettare oltre!" e "Cosa aspetti?": sono formule da televendita che abbassano il posizionamento. "Il rischio è tutto
  nostro" è naturale; "Zero rischi" suona promozionale.
- **Evidenza.** PRACTITIONER: 57%/74% dell'attenzione nei primi due schermi (riportato da NN/g 2018); −12,29% senza freccia
  (riportato da Aagaard nel riferimento). FORTE sulla durata della garanzia (RR-010). CONVENZIONE sulla struttura riepilogo +
  stesso bottone.
- **Errori comuni.** Titolo "Pronto a iniziare?"; un nuovo argomento mai visto prima; bottone diverso dall'hero; tre CTA in
  fondo; banda colorata senza ragione né rassicurazione.
- **Collegamenti.** RR-001, RR-032, RR-010, RR-030, AT-019, AT-003, SC-013, DP-011, CP-069; design CTA-013, CTA-012, CTA-017,
  VH-010, VH-011, VH-019, CTA-010; FX-036, FX-083, FX-087, FX-121, FX-122, FX-126, FX-127, FX-129, FX-130; CT-010, CT-011, OF-008, OF-024, OB-022, OB-023, IT-016;
  elementi `primary-button`, `guarantee`, `objection-faq`, `founder-block`, `countdown`.
- **Fonti.** NN/g *Scrolling and attention*; CXL *Visual cues*; GoodUI #60.

## Miti e citazioni sbagliate

- "Il rosso converte più del verde": il test del colore non dice nulla sulla tinta, conta il contrasto (CTA-003).
- "La prima persona vince sempre": l'unico +90% pubblico è un singolo test; CTA-008 la tratta come ipotesi da testare.
- "Il confirmshaming funziona": il guadagno misurato è modesto (19,6% contro 14,8%), il lab CE 2022 non ha trovato effetto
  significativo e il 71% lo riconosce (riportato dal riferimento).
