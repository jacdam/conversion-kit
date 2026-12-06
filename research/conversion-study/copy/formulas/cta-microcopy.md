# Formule · CTA e micro-copy (FX-053 – FX-072)

Template per il testo dei bottoni, le righe sotto la CTA, i form (etichette, aiuti, errori), gli stati, le pagine di
conferma e i testi di servizio. Il design del bottone e la posizione del micro-copy sono in `design/rules/`
(CTA-007…CTA-011 per il testo, CTA-018 per gli stati, FC-004…FC-011 per i form): qui si citano e si danno le
parole. La teoria è in CP-070…CP-073 e CP-096. Regole del blocco in CT-001, CT-011. Righe compilate: `esempio nostro`,
salvo fonte indicata.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| "Start your" → "Start my free 30 day trial" (Unbounce) | +90% di click verso la pagina di pagamento, 3 settimane | Aagaard, ContentVerve 2013 — [archive.org](http://web.archive.org/web/20150109193437/http://contentverve.com/10-call-to-action-case-studies-examples-from-button-tests/) |
| "My" → "Your" su un forum | −24,91% di conversione | idem |
| "Order Information and Prices" → "Get information and Prices" | +14,79%; sul sito danese gemello +38,26% | idem |
| "Get Membership" → "Find Your Gym & Get Membership" | +213,16% di click verso il pagamento | idem |
| Aggiunta di "Get started" al bottone (WriteWork) | +31,03% di conversione; bottone solo più grande −10,56% | idem |
| Link testuale "View Bundle" accanto ad "Add to basket" | +17,18% di vendite | idem |
| Privacy sotto il form: "We guarantee 100% privacy. Your information will not be shared" | +19,47%; con "we will never spam you" −18,70% | Aagaard, riportato in CTA-010 e CTA-011 |
| "Learn More" + immagine famiglia (Obama 2008) | sign-up 11,6% vs 8,26% = +40,6% | Siroker/Optimizely, riportato in CP-072 — [optimizely.com](https://www.optimizely.com/insights/blog/how-obama-raised-60-million-by-running-a-simple-experiment/) |
| Form con linee guida di usabilità | 78% invii senza errori al primo tentativo contro 42% | Seckler et al. 2014, riportato in FC-007 |

Avvertenza su questi numeri: sono test singoli di consulenti, spesso senza n né significatività pubblicati; GoodUI
stima che i pattern sul testo dei bottoni abbiano effetti più piccoli e rumorosi dei titoli dei blog (CTA-007). Vanno
usati come ipotesi da testare, non come resa garantita.

## Lunghezze di riferimento

- Bottone: **2–5 parole**, **12–28 caratteri** in italiano (CTA-007). Oltre 30 caratteri valutare il bottone a due
  righe (FX-056).
- Micro-copy sotto la CTA: **≤ 8–10 parole** (CTA-010).
- Etichetta di campo: **1–4 parole**. Testo d'aiuto: **≤ 12 parole**. Errore: **4–14 parole**.
- Toast: **≤ 8 parole** + azione opzionale.

### FX-053 · CTA verbo di ricevere + oggetto
- **Regola.** Verbo di ciò che si **ottiene** + oggetto specifico, **2–5 parole**. L'oggetto riprende la promessa
  dell'H1 (CTA-007: il bottone è "la coda della headline").
- **Perché funziona.** CP-070: Aagaard, "'Order' emphasizes what you have to do – instead of what you're going to
  get. Whereas, 'Get' conveys value" (+14,79%, +38,26%). Fitness World: oggetto più pertinente al passo dopo
  (+213,16%).
- **Come si scrive.** 1) cosa riceve l'utente subito dopo il clic; 2) verbo che lo nomina (Ricevi, Scarica, Trova,
  Prova, Calcola, Prenota, Vedi); 3) oggetto con la parola del beneficio. Vietati da soli: Invia, Continua, Clicca
  qui, Scopri di più (vedi FX-057 per i casi in cui servono).
- **Template.**
  - `Ricevi [oggetto]` · `Scarica [la guida/il modello]` · `Trova [la tua cosa] vicino a te`
  - `Calcola [il risparmio/la rata]` · `Vedi [i prezzi/le date disponibili]` · `Prenota [la visita/la call]`
  - `Prova [prodotto] gratis` · `Inizia [la prova/il corso]` · `Ottieni [preventivo/accesso]`
  - Per settore:
    - Servizi: `Ricevi il preventivo in 24 h` · `Prenota la call di 20 minuti`
    - E-commerce: `Aggiungi al carrello` · `Compra ora` (convenzione attesa: non sostituire, vedi CTA-020) ·
      `Scegli la taglia`
    - SaaS: `Prova gratis 14 giorni` · `Crea il tuo primo [oggetto]`
    - Infoprodotto: `Voglio il corso` · `Accedi alla lezione gratuita`
    - Locale: `Chiama ora` · `Prenota un appuntamento` · `Trova l'orario libero`
    - Personal brand: `Scrivimi` · `Prenota una chiacchierata di 20 minuti`
  - Righe compilate (`esempio nostro`): "Ricevi il preventivo" · "Trova la palestra più vicina" · "Calcola quanto
    risparmi"
- **Esempi reali.** Notion: "Get Notion free" ([notion.com](https://www.notion.com/), 2026). Fatture in Cloud:
  "Provalo gratis" ([fattureincloud.it](https://www.fattureincloud.it/), 2026). ProntoPro: "Ottieni preventivi"
  ([prontopro.it](https://prontopro.it/), 2026). Satispay: "Scarica l'app e ottieni 5€".
- **In italiano.** "Ottieni" suona burocratico se ripetuto: preferire "Ricevi" per cose che arrivano e "Vedi" per
  informazioni. L'imperativo con "tu" ("Ricevi") va bene anche in siti che usano il lei nel testo, se il bottone
  usa l'infinito ("Ricevere il preventivo" è innaturale: in quel caso "Richiedi il preventivo" è accettabile).
  Vedi IT-011.
- **Evidenza.** PRACTITIONER (test singoli, CTA-007).
- **Errori comuni.** "Invia" sotto un form di preventivo; "Inizia" senza oggetto; label diverse per la stessa azione
  nella pagina.
- **Collegamenti.** CP-070, CTA-007, CTA-009, FC-011, FX-054, FX-055, `primary-button`, `cta-cluster`, CT-001, CT-002.
- **Fonti.** Aagaard 2013 (archivio); pagine Notion, Fatture in Cloud, ProntoPro, Satispay (2026).

### FX-054 · CTA in prima persona
- **Regola.** Il bottone parla con la voce dell'utente: "il mio", "la mia", "Voglio", "Sì, …", **2–6 parole**. Da
  usare come prima ipotesi di test, non come legge (CTA-008).
- **Perché funziona.** CP-071: "Start my free 30 day trial" +90% di CTR verso il pagamento; il passaggio inverso
  "My" → "Your" −24,91% (Aagaard). Il bottone diventa la conferma di una scelta.
- **Come si scrive.** Funziona con oggetti posseduti (il mio piano, la mia copia, il mio posto). La headline può
  restare al "tu": il bottone risponde.
- **Template.**
  - `Voglio [oggetto]` · `Sì, voglio [risultato]` · `Inizia la mia prova gratuita`
  - `Prenota il mio posto` · `Mandami la guida` · `Scarica la mia copia`
  - `Crea il mio [piano/sito/preventivo]` · `Blocca il mio prezzo`
  - Per settore:
    - SaaS: `Inizia la mia prova di 14 giorni`
    - Infoprodotto: `Sì, voglio entrare` · `Riserva il mio posto al webinar`
    - E-commerce (quiz/configuratore): `Mostrami il mio abbinamento`
    - Servizi: `Voglio il mio preventivo`
  - Righe compilate (`esempio nostro`): "Voglio il mio piano alimentare" · "Riserva il mio posto per giovedì"
- **Esempi reali.** Aagaard × Unbounce: "Start my free 30 day trial" (ContentVerve 2013, archivio).
- **In italiano.** "Voglio il mio piano" è più fluido di "Ottieni il mio piano" (CTA-008). "Mandami" è informale:
  bene con il tu, stonato con il lei.
- **Evidenza.** PRACTITIONER (metrica intermedia, n non dichiarato; la generalizzazione "+90% sempre" è sbagliata,
  CTA-008).
- **Errori comuni.** Frase che non regge ("Inizia la mia" sotto una headline in terza persona aziendale); "Sì, voglio
  smettere di perdere soldi" (troppo lungo, sfiora il confirmshaming se il no è "No, preferisco perdere soldi",
  FX-135 DP).
- **Collegamenti.** CP-055, CP-071, CTA-008, FX-053, FX-056, FX-135, `primary-button`, CT-005.
- **Fonti.** Aagaard 2013 (archivio); CTA-008.

### FX-055 · CTA per stadio del funnel
- **Regola.** L'impegno chiesto dal bottone corrisponde alla temperatura del visitatore: freddo → informazione,
  tiepido → prova o strumento, caldo → acquisto o prenotazione (CTA-009). Stessa label per la stessa azione in tutta
  la pagina.
- **Perché funziona.** CP-072: per traffico freddo "Learn More" ha battuto "Sign Up" (Obama 2008, +40,6% insieme
  all'immagine); Aagaard, link "View Bundle" accanto a "Add To Basket" +17,18% ("Ask for the right action at the
  right time").
- **Come si scrive.** Definire lo stadio dalla fonte del traffico; scegliere il verbo dalla colonna giusta; il
  micro-copy (FX-058) abbassa l'impegno percepito se la CTA è già "calda".
- **Template.**
  - Freddo (scoperta): `Vedi come funziona` · `Guarda la demo di 2 minuti` · `Leggi [N] casi reali` ·
    `Fai il test di [N] domande`
  - Tiepido (valutazione): `Calcola il tuo prezzo` · `Prova gratis` · `Scarica il confronto` · `Vedi i piani`
  - Caldo (decisione): `Compra ora` · `Prenota la data` · `Attiva il piano [nome]` · `Paga [importo]`
  - Dopo la conversione: `Completa il profilo` · `Invita il tuo team` · `Aggiungi [prodotto correlato]`
  - Righe compilate (`esempio nostro`): annuncio freddo su Meta → "Fai il test: quanto ti costa Booking?"; pagina
    prezzi → "Attiva il piano Studio"; email di carrello → "Completa l'ordine"
- **Esempi reali.** Notion affianca "Get Notion free" (tiepido, self-serve) e "Request a demo" (B2B, valutazione
  assistita) ([notion.com](https://www.notion.com/), 2026). Basecamp: "Try Basecamp free" _or_ "Check out more
  example projects" ([basecamp.com](https://basecamp.com/), 2026).
- **In italiano.** "Scopri di più" è il default più abusato del web italiano: sostituirlo con cosa si scopre
  ("Vedi i 3 piani").
- **Evidenza.** PRACTITIONER (Obama con n grande; gli altri casi singoli) + CONVENZIONE (MECLABS, CTA-009).
- **Errori comuni.** "Acquista ora" nell'hero di una pagina per traffico freddo da contenuto; "Prenota una demo" come
  unica opzione per un prodotto self-serve.
- **Collegamenti.** CP-002…CP-006, CP-072, CTA-009, ATF-007, ATF-012, FX-057, `cta-cluster`, CT-003.
- **Fonti.** Siroker/Optimizely (via CP-072); Aagaard 2013 (archivio); pagine Notion, Basecamp.

### FX-056 · CTA a due righe
- **Regola.** Riga 1 = azione (2–5 parole, corpo pieno); riga 2 = beneficio o condizione (4–10 parole, corpo minore,
  opacità o peso ridotti). Per sales page, checkout di infoprodotti, offerte con condizione da dire subito.
- **Perché funziona.** Mette la rassicurazione dentro l'area di clic (CTA-019); stile classico del direct response.
- **Come si scrive.** Riga 2 risponde al dubbio del momento: prezzo, tempo d'accesso, garanzia, cosa succede dopo.
  Attenzione alla dimensione: Aagaard ha misurato −10,56% ingrandendo il bottone a parità di testo (CTA-019).
- **Template.**
  - `[Azione]` / `[Beneficio immediato]`
  - `Sì, voglio [prodotto]` / `Accesso immediato · [prezzo] una volta sola`
  - `Prenota la call` / `20 minuti, gratis, scegli tu l'orario`
  - `Inizia la prova` / `14 giorni gratis, nessuna carta`
  - `Aggiungi al carrello` / `Consegna giovedì [data] se ordini entro [ora]`
  - `Ricevi il preventivo` / `Risposta entro 24 h lavorative`
  - Righe compilate (`esempio nostro`): "Voglio il corso" / "Accesso subito · Rimborso entro 30 giorni"
- **Esempi reali.** DotComSecrets: costo dentro il bottone, "You pay only $9.95 for shipping and handling" (riportato
  in CTA-010).
- **In italiano.** La riga 2 si allunga facilmente oltre 40 caratteri: usare "·" invece di congiunzioni.
- **Evidenza.** CONVENZIONE (nessun test pubblico sul formato, CTA-019).
- **Errori comuni.** Riga 2 che ripete la riga 1; tre righe; testo della riga 2 sotto il contrasto minimo.
- **Collegamenti.** CTA-019, CTA-010, FX-058, FX-059, FX-060, `primary-button`, CT-004, CT-006.
- **Fonti.** CTA-019, CTA-010.

### FX-057 · CTA secondaria e di uscita
- **Regola.** La secondaria offre un passo **più leggero** verso lo stesso obiettivo (vedere, provare, parlare), non
  un'alternativa concorrente. Stile ghost o link (CTA-005, CTA-006), **2–6 parole**.
- **Perché funziona.** Cattura chi non è pronto senza rubare clic alla primaria; Aagaard: link "View Bundle" accanto
  al bottone +17,18% di vendite.
- **Come si scrive.** Verbo di esplorazione + oggetto concreto. Il link di uscita (chiudi, salta, non ora) è neutro:
  vedi FX-134 per il rifiuto neutro e FX-135 (DP) per il confirmshaming.
- **Template.**
  - `Guarda come funziona (2 min)` · `Vedi un esempio` · `Leggi i casi studio`
  - `Parla con [nome/un consulente]` · `Chiamaci: [numero]` · `Scrivici su WhatsApp`
  - `Vedi tutti i piani` · `Confronta i modelli` · `Scarica la scheda tecnica (PDF, 2 MB)`
  - Uscita neutra: `Non ora` · `Salta` · `Continua senza [cosa]` · `Chiudi`
  - B2B: `Prenota una demo` accanto a `Prova gratis`
  - Righe compilate (`esempio nostro`): primaria "Prova gratis 14 giorni" + secondaria "Guarda la demo di 3 minuti"
- **Esempi reali.** Notion: "Get Notion free" + "Request a demo"; Stripe IT: "Inizia ora" + "Registrati con Google"
  ([stripe.com/it](https://stripe.com/it), 2026); Basecamp: "Try Basecamp free _or_ Check out more example
  projects".
- **In italiano.** Indicare formato e peso dei file nel link ("PDF, 2 MB"). Mailchimp: link descrittivi, evitare
  "click here" e "learn more" ([styleguide.mailchimp.com](https://styleguide.mailchimp.com/writing-for-accessibility/)).
- **Evidenza.** PRACTITIONER (Aagaard, caso singolo) + CONVENZIONE.
- **Errori comuni.** Due bottoni pieni dello stesso peso; secondaria che porta fuori dal funnel ("Visita il blog").
- **Collegamenti.** CTA-005, CTA-006, FX-055, FX-134, FX-135, `cta-cluster`, CT-008.
- **Fonti.** Aagaard 2013 (archivio); pagine Notion, Stripe, Basecamp; Mailchimp Content Style Guide.

### FX-058 · Micro-copy anti-ansia sotto la CTA
- **Regola.** Una riga di **≤ 8–10 parole** sotto il bottone che risponde al dubbio del momento, scritta **in
  positivo** (cosa succede, cosa è garantito), senza nominare la paura (CTA-010, CTA-011).
- **Perché funziona.** CP-073: risposte alle obiezioni vicino alla decisione (CRE: +116% iscrizioni, più modifiche).
  Aagaard: "We guarantee 100% privacy. Your information will not be shared" +19,47%; la versione con "spam" −18,70%.
- **Come si scrive.** Individuare il dubbio (costo, rischio, impegno, privacy, tempo); scegliere **una o due** voci;
  separatore "·".
- **Template.**
  - Rischio: `Disdici quando vuoi, in 1 clic` · `Rimborso entro [N] giorni, senza domande` · `Paghi solo se [condizione]`
  - Impegno: `Nessun contratto` · `Nessun obbligo d'acquisto` · `Puoi cambiare piano in ogni momento`
  - Privacy: `I tuoi dati restano a noi, non li cediamo` · `Usiamo l'email solo per mandarti [cosa]`
  - Cosa succede dopo: `Ti richiamiamo entro 2 h lavorative` · `Ricevi il PDF subito via email`
  - Per settore:
    - SaaS: `14 giorni gratis · Nessuna carta · Disdici in 1 clic`
    - E-commerce: `Reso gratuito 30 giorni · Pagamento sicuro`
    - Servizi: `Il preventivo è gratuito e non ti impegna`
    - Locale: `Rispondiamo anche il sabato`
    - Infoprodotto: `Accesso immediato · Garanzia 30 giorni`
  - Righe compilate (`esempio nostro`): "Il preventivo è gratuito e non ti impegna" · "Una email a settimana, ti
    disiscrivi con un clic" (riscrittura di "Niente spam", CTA-011)
- **Esempi reali.** Fatture in Cloud: "Registrati gratis* senza obbligo d'acquisto" sotto "Provalo gratis"
  ([fattureincloud.it](https://www.fattureincloud.it/), 2026). Unbounce: "We'll respond to your request within four
  hours" (riportato in CTA-010).
- **In italiano.** "Nessun impegno" è generico: dire quale ("Non ti chiediamo la carta").
- **Evidenza.** PRACTITIONER (~300 conversioni per test, 96% conf., CTA-010); il segno dipende dalla formulazione.
- **Errori comuni.** "No spam!", "Nessuna fregatura", "100% sicuro" (CTA-011); cinque rassicurazioni in fila.
- **Collegamenti.** CP-073, CTA-010, CTA-011, FX-059, FX-060, FX-065, FX-048, `cta-cluster`, `security-seals`,
  CT-011, OB-022.
- **Fonti.** Aagaard (via CTA-010/011); CRE (via CP-073); Fatture in Cloud homepage.

### FX-059 · Micro-copy di tempo e sforzo
- **Regola.** Dice **quanto tempo** o **quanti passi** costa l'azione, con numero, **3–8 parole**. Va sopra o sotto
  il bottone, o nel titolo del form.
- **Perché funziona.** Riduce il costo percepito dell'azione (Fogg, ramo AF); il numero rende la stima credibile
  (CP-026). GOV.UK lo fa anche per il feedback: "(takes 30 seconds)".
- **Come si scrive.** Misurare il tempo reale (mediana dei test utente o analytics) e arrotondare per eccesso.
- **Template.**
  - `Ci vogliono [N] minuti` · `[N] domande, [N] minuti` · `3 passaggi, nessun documento`
  - `Bastano email e CAP` · `Ti serve solo [documento]` · `Completa dopo, salviamo noi i dati`
  - `Risposta in [N] h` · `Attivo in [N] minuti` · `Consegna in [N] giorni lavorativi`
  - Quiz: `7 domande · 2 minuti · risultato subito`
  - Multi-step: `Passo [N] di [M] · manca meno di un minuto`
  - Righe compilate (`esempio nostro`): "5 domande, 90 secondi" · "Ti serve solo l'ultima bolletta"
- **Esempi reali.** GOV.UK Design System, pagina di conferma: "What did you think of this service? (takes 30
  seconds)" ([design-system.service.gov.uk](https://design-system.service.gov.uk/patterns/confirmation-pages/)).
- **In italiano.** "Solo 2 minuti" suona da venditore; "2 minuti" basta.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Sottostimare il tempo (tradisce la fiducia al passo 2); "Veloce e facile" senza numero.
- **Collegamenti.** CP-026, CP-073, FC-009, FC-010, FX-056, FX-138, `multi-step-form`, `lead-form`, CT-011, CT-012.
- **Fonti.** GOV.UK Confirmation pages.

### FX-060 · Micro-copy sul costo zero
- **Regola.** Specifica **cosa** è gratis, **per quanto** e **cosa succede dopo**, in **3–10 parole**. "Gratis" da solo
  non basta e va testato in lead-gen (CTA-011).
- **Perché funziona.** Hopkins e Caples su "Free" e campioni (CP-053); ma Unbounce, su 20.000 landing lead-gen, CTA
  senza "free" in media +16,8% (correlazione, CTA-011): "gratis" può suonare come valore basso o trappola.
- **Come si scrive.** Gratis + durata + condizione d'uscita; oppure prezzo zero esplicito ("0 €") se l'offerta è un
  piano free permanente.
- **Template.**
  - `Gratis per [N] giorni, poi [prezzo]/mese` · `Gratis per sempre fino a [limite]`
  - `Nessuna carta richiesta` · `Non ti addebitiamo nulla prima del [giorno]`
  - `0 € di attivazione` · `Spedizione gratuita sopra [importo]`
  - `La prima consulenza è gratuita (30 minuti)` · `Sopralluogo gratuito a [zona]`
  - `Ti avvisiamo 3 giorni prima della fine della prova`
  - Righe compilate (`esempio nostro`): "Gratis per 14 giorni, poi 19 €/mese. Ti avvisiamo 3 giorni prima."
- **Esempi reali.** Satispay: "Gratuito per i privati — zero costi di iscrizione e gestione"
  ([satispay.com](https://www.satispay.com/it-it/privati/), 2026). Caples cap. 5 formula 13: "FREE TRIAL LESSON",
  "FREE CONSULTATION".
- **In italiano.** "Gratis" (avverbio, informale) e "gratuito/a" (aggettivo, più formale): "Prova gratis", "prova
  gratuita". Evitare "free" nei siti in italiano salvo marchi.
- **Evidenza.** PRACTITIONER contrastata (classici a favore; dato correlazionale Unbounce contro in lead-gen).
- **Errori comuni.** "Gratis*" con asterisco che rimanda a condizioni nascoste; gratis senza dire cosa succede dopo.
- **Collegamenti.** CP-053, CTA-011, FX-058, FX-076, `price-display`, CT-011, OF-015, OF-016.
- **Fonti.** Caples 1997 cap. 5; Satispay homepage; CTA-011.

### FX-061 · Etichette dei campi
- **Regola.** Etichetta **sopra** il campo, sempre visibile (FC-004), **1–4 parole**, nome del dato come lo chiama
  l'utente. Segnare sia obbligatori sia facoltativi (FC-005).
- **Perché funziona.** NN/g: il placeholder al posto della label pesa sulla memoria a breve termine e sulla
  correzione degli errori ([nngroup.com](https://www.nngroup.com/articles/form-design-placeholders/)). Etichette
  chiare abbassano gli errori (Seckler 2014, FC-007).
- **Come si scrive.** Sostantivo semplice; domanda solo se il dato è ambiguo; "(facoltativo)" in chiaro.
- **Template.**
  - `Nome` · `Cognome` · `Email` · `Telefono (facoltativo)` · `CAP` · `Città`
  - `Nome dell'azienda` · `Partita IVA` · `Codice destinatario SDI (facoltativo)`
  - `Quando vuoi iniziare?` (scelta) · `Quanti dipendenti avete?` (scelta a intervalli)
  - `Cosa ti serve?` (area di testo, servizi) · `Indirizzo di consegna` · `Note per il corriere (facoltativo)`
  - B2B: `Email di lavoro` · `Ruolo`
  - Righe compilate (`esempio nostro`): "Email" / "Telefono (facoltativo)" / "Quando vuoi il sopralluogo?"
- **Esempi reali.** GOV.UK Design System, Email addresses: label "Email address"
  ([design-system.service.gov.uk](https://design-system.service.gov.uk/patterns/email-addresses/)).
- **In italiano.** "Email" (non "E-mail", ormai minoritario); "Cellulare" se serve solo il mobile. Nei form B2B
  italiani "Ragione sociale" è atteso al posto di "Nome dell'azienda".
- **Evidenza.** FORTE qualitativo (NN/g, Baymard) + PRACTITIONER (FC-004).
- **Errori comuni.** Label dentro il campo; asterischi senza legenda; "Inserisci il tuo indirizzo email qui" come
  label.
- **Collegamenti.** CP-096, FC-001, FC-002, FC-004, FC-005, FC-008, FX-062, `lead-form`, CT-013.
- **Fonti.** NN/g, *Placeholders in Form Fields Are Harmful* (2014); GOV.UK Email addresses; FC-004.

### FX-062 · Placeholder e testo d'aiuto
- **Regola.** Il testo d'aiuto sta **sotto la label, fuori dal campo**, **≤ 12 parole**, e dice formato, esempio o
  **perché** chiedi il dato. Il placeholder, se usato, è solo un esempio di formato, mai un'istruzione necessaria.
- **Perché funziona.** CP-096: reason-why per ogni campo (Langer, CP-054). GOV.UK: dire perché si chiede l'email fa
  sentire sicuri che "you're not going to abuse it".
- **Come si scrive.** Per ogni campo sensibile: "Ti serve per…" / "Lo usiamo solo per…". Per i formati: "Per
  esempio, …".
- **Template.**
  - Perché: `Lo usiamo solo per mandarti [cosa]` · `Ti chiamiamo solo per fissare l'appuntamento`
  - Perché: `Ci serve per calcolare [costo/tempo] di [cosa]` · `Serve per la fattura`
  - Formato: `Per esempio, 20121` · `Per esempio, 333 123 4567` · `Come compare sul documento`
  - Dove trovarlo: `Lo trovi in alto a destra sulla bolletta` · `È sul retro della tessera sanitaria`
  - Limiti: `Massimo 500 caratteri` · `JPG o PDF, fino a 10 MB`
  - Righe compilate (`esempio nostro`): sotto "Telefono (facoltativo)" → "Solo per fissare il sopralluogo, niente
    chiamate commerciali" · sotto "Codice POD" → "Lo trovi nella prima pagina della bolletta, inizia con IT"
- **Esempi reali.** GOV.UK: hint "We'll only use this to send you a receipt" sotto "Email address"; hint del National
  Insurance number "It's on your National Insurance card, benefit letter, payslip or P60 – for example, 'QQ 12 34 56
  C'" ([design-system.service.gov.uk](https://design-system.service.gov.uk/components/error-message/)).
- **In italiano.** "Per esempio" o "Es.:"; evitare "ad es." negli aiuti (sa di modulo ministeriale).
- **Evidenza.** FORTE qualitativo (NN/g) + CONVENZIONE (GOV.UK); nessun test numerico sul reason-why per campo
  (CP-096).
- **Errori comuni.** Placeholder grigio chiaro con istruzioni che spariscono; aiuto più lungo del campo.
- **Collegamenti.** CP-054, CP-096, FC-004, FC-012, FX-061, FX-063, FX-065, `lead-form`, CT-014, CT-015.
- **Fonti.** GOV.UK Email addresses, Error message; NN/g 2014.

### FX-063 · Messaggi di errore inline
- **Regola.** Sotto il campo, **4–14 parole**, che dicono **cosa fare** in linguaggio umano, riprendendo le parole
  della label. Mai solo "Campo obbligatorio" o "Formato non valido" (FC-007). Si mostra all'uscita dal campo, non
  mentre si scrive (FC-006). Il form conserva i dati (FC-007).
- **Perché funziona.** Seckler 2014: 78% vs 42% invii senza errori (FC-007). NN/g: "Concisely and precisely describe
  the issue… Offer constructive advice… don't blame the user" ([nngroup.com](https://www.nngroup.com/articles/error-message-guidelines/)).
  GOV.UK: messaggi specifici per vuoto, troppo lungo, formato.
- **Come si scrive.** Vuoto → istruzione ("Inserisci…"). Formato → istruzione + esempio, se l'esempio non c'è già
  nell'aiuto. Limite → descrizione ("Il messaggio deve avere al massimo 500 caratteri"). Niente "per favore",
  "spiacenti", "oops", "non valido" (GOV.UK).
- **Template.**
  - Vuoto: `Inserisci [il tuo nome]` · `Scegli [una data]` · `Indica [quante persone]`
  - Formato email: `Inserisci un'email completa, come nome@esempio.it`
  - Refuso di dominio: `Forse intendevi [nome]@gmail.com?` (avviso, lascia proseguire)
  - Telefono: `Inserisci il numero con il prefisso, come 333 123 4567`
  - Lunghezza: `[Campo] deve avere al massimo [N] caratteri`
  - Data: `La data di [evento] deve essere dopo il [data]`
  - CAP fuori zona: `Per ora non serviamo il CAP [CAP]. Lasciaci l'email e ti avvisiamo` (problema del servizio,
    non dell'utente: GOV.UK suggerisce una pagina o un messaggio che spiega, non un errore rosso)
  - Pagamento: `La carta è stata rifiutata dalla banca. Prova con un'altra carta o con PayPal` (FC-007)
  - Riepilogo in cima (≥ 3 errori): `Controlla [N] campi prima di continuare` + link a ciascun campo
  - Righe compilate (`esempio nostro`): "Inserisci il numero civico" · "Inserisci un'email completa, come
    nome@esempio.it"
- **Esempi reali.** GOV.UK: "Enter how many hours you work a week" per la label "How many hours do you work a week?";
  "Enter an email address in the correct format, like name@example.com"; "The date your passport was issued must be
  in the past" ([design-system.service.gov.uk](https://design-system.service.gov.uk/components/error-message/)).
- **In italiano.** "Inserisci" è il verbo standard; "Digita" va bene su mobile; evitare "È necessario compilare il
  campo" (impersonale e lungo).
- **Evidenza.** FORTE (Seckler, via FC-007) + CONVENZIONE (GOV.UK, NN/g; GOV.UK riporta test con utenti in servizi
  reali, senza numeri pubblicati in pagina).
- **Errori comuni.** Codici tecnici; svuotare il form; errore mostrato appena si entra nel campo; umorismo
  sull'errore.
- **Collegamenti.** CP-096, FC-006, FC-007, FX-061, FX-062, FX-069, `lead-form`, `multi-step-form`, CT-016, CT-017, CT-018.
- **Fonti.** GOV.UK Error message, Email addresses; NN/g *Error-Message Guidelines* (2023); FC-007.

### FX-064 · Stati del bottone (caricamento, successo)
- **Regola.** Ogni stato ha il suo testo: **caricamento** al gerundio o con verbo in corso (1–3 parole), **successo**
  con il risultato al passato (1–4 parole), **errore** con l'azione di recupero (2–6 parole). La larghezza del
  bottone non cambia (CTA-018).
- **Perché funziona.** Visibilità dello stato del sistema (euristica NN/g, CTA-018): evita il doppio clic e il dubbio
  "è partito?".
- **Come si scrive.** Riprendere il verbo della label: "Ricevi il preventivo" → "Invio in corso…" → "Richiesta
  inviata". Disabilitato: spiegare perché vicino al bottone, non solo grigio.
- **Template.**
  - Riposo → caricamento → successo: `Ricevi il preventivo` → `Invio…` → `Inviato ✓`
  - `Prenota` → `Controllo disponibilità…` → `Prenotato per [giorno] alle [ora]`
  - `Paga [importo]` → `Pagamento in corso…` → `Pagato`
  - `Salva` → `Salvataggio…` → `Salvato`
  - `Aggiungi al carrello` → `Aggiunto · Vai al carrello`
  - Errore: `Non inviato · Riprova` · `Connessione assente · Riprova`
  - Disabilitato (testo accanto): `Compila email e CAP per continuare`
  - Righe compilate (`esempio nostro`): "Iscriviti al webinar" → "Ti stiamo iscrivendo…" → "Fatto: controlla
    l'email"
- **Esempi reali.** GOV.UK Design System, Button: "Save and continue" quando il servizio salva i dati, "Continue"
  quando non li salva ([design-system.service.gov.uk](https://design-system.service.gov.uk/components/button/)).
- **In italiano.** Puntini di sospensione tipografici (…), non tre punti. Il segno di spunta è ammesso come simbolo
  di stato, non come emoji decorativa.
- **Evidenza.** CONVENZIONE (NN/g, Material, WCAG 1.4.11: CTA-018).
- **Errori comuni.** Spinner senza testo; "Successo!"; bottone che cambia larghezza.
- **Collegamenti.** CTA-018, FX-071, FX-066, `primary-button`, CT-019, CT-020.
- **Fonti.** CTA-018; GOV.UK Button.

### FX-065 · Consenso e privacy in una riga
- **Regola.** Sotto il form, **1 riga, ≤ 20 parole**, che dice cosa fai con i dati e linka l'informativa. Consensi
  facoltativi (marketing, terze parti) in checkbox separate, non preselezionate, con frase concreta.
- **Perché funziona.** Aagaard: la garanzia di privacy in positivo ha aumentato le iscrizioni (+19,47%); la parola
  "spam" le ha ridotte (−18,70%) (CTA-010, CTA-011).
- **Come si scrive.** Cosa ricevi + frequenza + come esci + link. La checkbox marketing dice il contenuto ("offerte
  e novità, circa 2 email al mese").
- **Template.**
  - `Usiamo i tuoi dati solo per [scopo]. [Informativa privacy].`
  - `Inviando accetti l'[informativa privacy]. Nessuna cessione a terzi.`
  - `Ti scriviamo [frequenza]. Ti disiscrivi con un clic da ogni email.`
  - Checkbox: `☐ Voglio ricevere [contenuto] ([frequenza]). Facoltativo.`
  - Checkbox B2B: `☐ Potete contattarmi per una demo personalizzata`
  - Righe compilate (`esempio nostro`): "Ti scriviamo il martedì, una email con 3 ricette. Esci quando vuoi.
    Informativa privacy." · "☐ Voglio ricevere le offerte di stagione (circa 2 email al mese)."
- **Esempi reali.** Aagaard: "We guarantee 100% privacy. Your information will not be shared" (BettingExpert,
  riportato in CTA-010).
- **In italiano.** "Informativa privacy" è il termine atteso; "Privacy policy" è accettato. "Acconsento al
  trattamento dei dati ai sensi del…" come unica riga visibile spaventa: tenerlo nel link.
- **Evidenza.** PRACTITIONER (CTA-010, CTA-011).
- **Errori comuni.** "Niente spam, promesso!"; checkbox marketing obbligatoria; paragrafo legale sopra il bottone.
- **Collegamenti.** CTA-010, CTA-011, FX-058, FX-072, `lead-form`, `inline-capture`, `popup`, CT-023.
- **Fonti.** Aagaard (via CTA-010/011).

### FX-066 · Thank-you page: conferma + prossimo passo
- **Regola.** Titolo che conferma cosa è successo (**2–6 parole**), riga con riferimento o dettaglio, blocco "Cosa
  succede adesso" con **2–4 passi datati**, un'unica azione successiva. La pagina è un passo del funnel, non un
  vicolo cieco (`cs-funnel`).
- **Perché funziona.** GOV.UK: la pagina di conferma deve dare "a reference number… details of what happens next and
  when… contact details… links to information or services that users are likely to need next". Il momento dopo il
  sì ha attenzione alta (coerenza, ramo PC).
- **Come si scrive.** 1) conferma; 2) dove arriva la prova (email, SMS); 3) prossimi passi con tempi; 4) una CTA
  (aggiungi al calendario, completa il profilo, guarda il video, condividi); 5) contatto.
- **Template.**
  - Titolo: `Richiesta ricevuta` · `Sei iscritto` · `Ordine confermato` · `Appuntamento fissato`
  - Dettaglio: `Numero di richiesta: [codice]` · `Ti abbiamo mandato la conferma a [email]`
  - Cosa succede adesso: `1. Entro [tempo] [chi] ti [azione]. 2. [Passo]. 3. [Passo].`
  - Servizi: `Ti chiama [nome] entro le [ora] di domani da [numero]. Salvalo in rubrica.`
  - Webinar: `Giovedì [data] alle [ora]. Aggiungi al calendario. Il link arriva anche 1 ora prima.`
  - Lead magnet: `La guida è nella tua email. Non c'è? Controlla Promozioni. Intanto: [video di 3 minuti].`
  - SaaS: `Il tuo spazio è pronto. Primo passo: [azione che porta al primo valore].`
  - Locale: `Ti aspettiamo [giorno] alle [ora] in [indirizzo]. Parcheggio in [via].`
  - Contatto: `Domande? Scrivi a [email] o chiama [numero], [orari].`
  - Righe compilate (`esempio nostro`): "Richiesta ricevuta. Ti chiama Marco entro le 12 di domani dal 02 1234 567.
    Intanto prepara 3 foto del bagno: ti servono per il preventivo."
- **Esempi reali.** GOV.UK Design System, Confirmation pages: "Application complete", "Your reference number",
  "What happens next", "We've sent your application to Hackney Electoral Register Office. They will contact you…"
  ([design-system.service.gov.uk](https://design-system.service.gov.uk/patterns/confirmation-pages/)).
- **In italiano.** "Grazie!" da solo non è un titolo: "Grazie, richiesta ricevuta".
- **Evidenza.** CONVENZIONE (GOV.UK; nessun test numerico verificato).
- **Errori comuni.** Pagina vuota con "Grazie per averci contattato"; rimando alla homepage; tempi non dichiarati.
- **Collegamenti.** CP-096, FX-068, FX-139, FX-144, FC-019, `lead-form`, CT-026, CT-028.
- **Fonti.** GOV.UK Confirmation pages.

### FX-067 · Stati vuoti
- **Regola.** Uno stato vuoto dice **cosa ci sarà qui**, **perché è vuoto** (se non è ovvio) e **come riempirlo**,
  con una sola azione. Titolo **2–6 parole**, riga **≤ 20 parole**, bottone FX-053.
- **Perché funziona.** NN/g: gli stati vuoti servono a "Communicate system status… increase learnability… deliver
  direct pathways for key tasks" ([nngroup.com](https://www.nngroup.com/articles/empty-state-interface-design/)).
  Nel SaaS sono il primo contatto con il valore (onboarding, `cs-funnel`).
- **Come si scrive.** Distinguere: primo uso (insegna), nessun risultato da ricerca/filtro (suggerisci cosa
  cambiare), contenuto eliminato (conferma e annulla).
- **Template.**
  - Primo uso: `Qui vedrai [oggetti]` / `[Cosa fanno per te]. Crea il primo in [tempo].` / `Crea [oggetto]`
  - Primo uso con esempio: `Nessuna fattura ancora` / `Prova con una fattura di esempio, poi la cancelli.` / `Crea
    una fattura di prova`
  - Nessun risultato: `Nessun risultato per "[query]"` / `Prova con meno filtri o un'altra parola.` / `Togli i filtri`
  - Carrello vuoto: `Il carrello è vuoto` / `[Categoria più venduta] e [categoria].` / `Vedi i più venduti`
  - Tutto fatto: `Hai risposto a tutti` / `Le nuove richieste arrivano qui.`
  - Errore di caricamento: `Non riusciamo a caricare [oggetti]` / `Controlla la connessione.` / `Riprova`
  - Righe compilate (`esempio nostro`): "Qui vedrai i turni della settimana" / "Aggiungi i dipendenti e Turnio
    prepara la prima bozza in un minuto." / "Aggiungi dipendenti"
- **Esempi reali.** NN/g, *Designing Empty States in Complex Applications* (2021): l'esempio negativo della tabella di
  log vuota senza feedback, in cui l'utente non sa se il sistema sta ancora elaborando o se c'è un errore.
- **In italiano.** Evitare le battute ("Qui c'è il deserto!"): NN/g sconsiglia l'umorismo nei messaggi ripetuti.
- **Evidenza.** CONVENZIONE (NN/g).
- **Errori comuni.** Schermata bianca; illustrazione grande senza azione; più bottoni.
- **Collegamenti.** FX-053, FX-063, FX-071, CT-021.
- **Fonti.** NN/g 2021 (Kaplan); NN/g 2023 (Neusesser, Sunwall).

### FX-068 · Pagina dopo l'acquisto
- **Regola.** Conferma d'ordine con **riepilogo** (cosa, quanto, consegna), **prossimo passo d'uso** e **una sola
  offerta** coerente (upsell one-click FX-091, invito, referral). Titolo 2–5 parole.
- **Perché funziona.** Riduce il rimorso d'acquisto confermando la scelta; momento di massima disponibilità per il
  passo successivo (coerenza, ramo PC; funnel, `cs-funnel`). Stessi elementi minimi della conferma GOV.UK (FX-066).
- **Come si scrive.** 1) "Ordine confermato" + numero; 2) data di consegna o accesso; 3) cosa fare per primo;
  4) offerta o invito; 5) contatto e politica resi in una riga.
- **Template.**
  - `Ordine n. [codice] confermato` / `Arriva [giorno] [data] con [corriere]. Ti mandiamo il tracking.`
  - Infoprodotto: `Sei dentro` / `Il primo modulo dura [N] minuti: guardalo oggi, così [beneficio].` / `Inizia il
    modulo 1`
  - SaaS (dopo upgrade): `Piano [nome] attivo` / `Ora puoi [cosa ora puoi fare]. Prova subito con [azione].`
  - E-commerce + offerta: `Aggiungi [prodotto complementare] a questo ordine a [prezzo], stessa spedizione`
  - Referral: `Regala [sconto] a un amico: tu ricevi [premio] quando ordina`
  - Servizi: `Abbiamo ricevuto il pagamento. [Nome] ti scrive entro [tempo] per fissare il primo incontro.`
  - Righe compilate (`esempio nostro`): "Ordine n. 4821 confermato. Arriva giovedì 20 novembre con BRT. Vuoi
    aggiungere il filtro di ricambio a 9 €? Parte nello stesso pacco."
- **Esempi reali.** —
- **In italiano.** "Sei dentro!" va bene per community e corsi con tono informale; per acquisti costosi "Benvenuto in
  [programma]".
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Tre offerte diverse; nessuna data; chiedere subito una recensione prima dell'uso (FX-103 ha i
  tempi giusti).
- **Collegamenti.** FX-066, FX-090, FX-091, FX-103, FX-139, `order-bump`, CT-026, OF-033.
- **Fonti.** GOV.UK Confirmation pages (struttura); `cs-funnel`.

### FX-069 · Rassicurazioni in checkout
- **Regola.** Accanto ai campi di pagamento e al totale (FC-014, FC-016): **1–3 righe da ≤ 8 parole** su sicurezza,
  costi finali, reso e assistenza. Dire il totale definitivo prima del clic finale.
- **Perché funziona.** Baymard: costi extra inattesi e sfiducia nei pagamenti sono tra le prime cause di abbandono
  (FC-016, ramo RC). La rassicurazione vicino al campo agisce nel momento del dubbio.
- **Come si scrive.** Frasi fattuali, niente superlativi: "Pagamento gestito da [provider]" batte "100% sicuro".
- **Template.**
  - `Pagamento gestito da [Stripe/PayPal/banca]. Non salviamo i dati della carta.`
  - `Il totale è definitivo: IVA e spedizione incluse.`
  - `Reso gratuito entro [N] giorni` · `Cambio taglia gratuito`
  - `Addebito solo alla spedizione` · `Paghi in [N] rate con [provider]`
  - `Problemi con il pagamento? Chiama [numero], [orari]`
  - Bottone finale: `Paga [importo]` · `Conferma l'ordine · [importo]`
  - Righe compilate (`esempio nostro`): "Il totale è definitivo: IVA e spedizione incluse." · "Paga 84,90 €"
- **Esempi reali.** GOV.UK Design System, Button: "Pay" per un pagamento ([design-system.service.gov.uk](https://design-system.service.gov.uk/components/button/)).
- **In italiano.** "IVA inclusa" deve comparire sui prezzi al consumatore; scriverlo accanto al totale chiude il
  dubbio.
- **Evidenza.** FORTE sulle cause di abbandono (Baymard, via FC-016); CONVENZIONE sul testo.
- **Errori comuni.** Sigilli in fondo alla pagina; "Transazione sicura al 100%"; totale che cambia all'ultimo passo.
- **Collegamenti.** FC-014, FC-015, FC-016, FC-017, FX-063, FX-120, `security-seals`, `price-display`, CT-029, CT-031.
- **Fonti.** FC-016; GOV.UK Button.

### FX-070 · Accedi, navigazione, link di servizio
- **Regola.** Testi di navigazione e servizio **brevi (1–3 parole), prevedibili, descrittivi**. Si usano le parole
  che l'utente si aspetta, anche se poco originali ("Accedi", "Prezzi", "Contatti").
- **Perché funziona.** La navigazione non deve persuadere ma orientare; link descrittivi aiutano tutti, inclusi gli
  screen reader (Mailchimp: "Links should provide information on the associated action or destination. Try to
  avoid 'click here' or 'learn more.'").
- **Come si scrive.** Un concetto per voce; verbi solo per azioni (Accedi, Esci); sostantivi per sezioni.
- **Template.**
  - Account: `Accedi` · `Esci` · `Crea un account` · `Password dimenticata?` · `Il mio account` · `I miei ordini`
  - Menu: `Come funziona` · `Prezzi` · `Clienti` · `Chi siamo` · `Contatti` · `Blog` · `Assistenza`
  - Servizio: `Spedizioni e resi` · `Metodi di pagamento` · `Domande frequenti` · `Traccia l'ordine`
  - Legale: `Informativa privacy` · `Cookie` · `Termini e condizioni` · `P. IVA [numero]`
  - Link nel testo: `Leggi il caso di [cliente]` · `Vedi il listino completo (PDF)` invece di "Clicca qui"
  - Righe compilate (`esempio nostro`): menu di uno studio: "Servizi · Prezzi · Casi · Chi siamo · Contatti" + CTA
    "Prenota una call"
- **Esempi reali.** GOV.UK Design System, Button: "Sign in" per un account già creato, "Sign out" quando si è dentro.
  Mailchimp Content Style Guide, Writing for Accessibility ([styleguide.mailchimp.com](https://styleguide.mailchimp.com/writing-for-accessibility/)).
- **In italiano.** "Accedi" (non "Login" né "Entra"); "Registrati" o "Crea un account"; "Esci" (non "Logout"). La
  P. IVA nel footer è obbligatoria per le imprese italiane e rassicura.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Voci creative ("Il nostro mondo", "Parliamone"); "Clicca qui"; "Scopri di più" ripetuto con
  destinazioni diverse.
- **Collegamenti.** FX-057, CP-067, CT-008, CT-022, IT-013.
- **Fonti.** GOV.UK Button; Mailchimp Content Style Guide.

### FX-071 · Notifiche e toast
- **Regola.** **≤ 8 parole**, al passato per le azioni completate, con **una** azione opzionale (Annulla, Vedi).
  Durata sufficiente per leggere; gli errori bloccanti non vanno in toast.
- **Perché funziona.** NN/g: messaggi proporzionati alla gravità: "toast notifications, or banners can be used for
  issues needing minimal user interaction, whereas modal dialogs… should be reserved for severe errors"
  ([nngroup.com](https://www.nngroup.com/articles/error-message-guidelines/)).
- **Come si scrive.** Oggetto + esito; azione di annullamento per operazioni distruttive.
- **Template.**
  - `[Oggetto] salvato` · `[Oggetto] eliminato · Annulla` · `Aggiunto al carrello · Vedi`
  - `Link copiato` · `Email inviata a [indirizzo]` · `Modifiche salvate alle [ora]`
  - Avviso non bloccante: `Sei offline. Salviamo appena torni connesso.`
  - Promemoria: `La prova finisce tra 3 giorni · Vedi i piani`
  - Activity toast (prova sociale): vedi FX-108.
  - Righe compilate (`esempio nostro`): "Turno spostato a giovedì · Annulla"
- **Esempi reali.** NN/g 2023: Kohl's, messaggio non rosso sui possibili ritardi di spedizione come esempio di
  avviso proporzionato.
- **In italiano.** Participio concordato con l'oggetto ("Fattura salvata", "Ordini esportati").
- **Evidenza.** CONVENZIONE (NN/g).
- **Errori comuni.** "Operazione completata con successo!"; toast per errori che richiedono un'azione; emoji.
- **Collegamenti.** FX-064, FX-067, FX-108, `activity-toast`, CT-020.
- **Fonti.** NN/g 2023.

### FX-072 · Disiscrizione e rinuncia
- **Regola.** La disiscrizione e la cancellazione sono **chiare, raggiungibili in 1–2 clic**, con conferma esplicita.
  Prima della conferma si può offrire **una** alternativa (meno email, pausa, piano più piccolo), in tono neutro.
  Testo del bottone di conferma: l'azione stessa.
- **Perché funziona.** Un'uscita facile riduce i reclami spam e lascia aperto il ritorno (win-back, FX-148). Le
  alternative di "save" funzionano se offrono un valore reale (`cs-funnel`). Il rifiuto neutro è FX-134; la versione
  colpevolizzante è FX-135 (DP).
- **Come si scrive.** 1) conferma di cosa si sta lasciando; 2) alternativa opzionale; 3) bottone con l'azione;
  4) messaggio finale con la via del ritorno.
- **Template.**
  - Email footer: `Non vuoi più ricevere queste email? Disiscriviti` · `Ricevi meno email`
  - Pagina preferenze: `Preferisci 1 email al mese invece di 4?` / `Sì, solo il riepilogo mensile` / `Disiscrivimi
    da tutto`
  - Cancellazione abbonamento: `Prima di andare: puoi mettere in pausa per [N] mesi senza pagare.` / `Metti in
    pausa` / `Cancella l'abbonamento`
  - Downgrade: `Il piano [nome] costa [prezzo] e tiene [cosa importante].` / `Passa a [piano]`
  - Conferma finale: `Abbonamento cancellato. Resta attivo fino al [data]. Puoi riattivarlo da [percorso].`
  - Motivo (facoltativo): `Ci dici perché? (facoltativo)` + 4–6 opzioni + "Altro"
  - Righe compilate (`esempio nostro`): "Sei stato disiscritto. Se cambi idea, la newsletter è qui." · "Cancella
    l'abbonamento" (bottone), con accanto "Metti in pausa 2 mesi"
- **Esempi reali.** —
- **In italiano.** "Disiscriviti" è comune ma non elegante; "Annulla l'iscrizione" è più formale. Mai "Mi dispiace
  vederti andare via" come unico testo.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Percorso di cancellazione nascosto (dark pattern di tipo roach motel, ramo DP); bottoni
  invertiti per far cliccare la retention; motivo obbligatorio.
- **Collegamenti.** DP-, FX-134, FX-135, FX-148, FX-065, CT-025.
- **Fonti.** `cs-funnel`; FX-134/FX-135 del catalogo.

## Miti e citazioni sbagliate

- **"La prima persona dà +90%"**: è un singolo test su CTR intermedio (Unbounce/Aagaard), con un secondo caso a
  −24,91% nel verso opposto; è un'ipotesi da testare (CTA-008).
- **"'Submit' fa perdere il 3%"**: cifra da infografica QuickSprout senza metodo, non verificabile (FC-011).
- **"Il colore giusto del bottone è il rosso/verde"**: Aagaard stesso, nello stesso articolo: "there are no set rules
  for which colors work" (CTA-003).
- **"'Gratis' aumenta sempre le conversioni"**: in lead-gen il dato correlazionale di Unbounce va nel senso opposto
  (CTA-011).
- **"Scrivi 'No spam' per rassicurare"**: Aagaard ha misurato −18,70% con "we will never spam you" (CTA-011).
