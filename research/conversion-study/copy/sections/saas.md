# Copy sezione per sezione · SaaS (homepage e landing di campagna)

Testi per ogni blocco della homepage SaaS definita in [design/blueprints/saas.md](../../design/blueprints/saas.md)
(12 sezioni, obiettivo: trial o demo) e nel playbook `cs.py playbook saas`, più una scheda per la landing di
campagna. La homepage serve a chi ti conosce già e deve validare; la landing serve a chi arriva da un annuncio e
deve ritrovare la promessa dell'annuncio. In entrambi i casi il copy vince con chiarezza di categoria, un risultato
misurabile e il prodotto mostrato, in poche parole facili.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Fascia di parole con la conversione mediana più alta, SaaS | 250–725 parole (mediana 3,8%); 50–140 parole "difficili" (3+ sillabe) | [Unbounce, Conversion Benchmark Report, SaaS](https://unbounce.com/conversion-benchmark-report/saas-conversion-rate/) |
| Conversione per livello di lettura, SaaS | 5ª–7ª classe 12,9% vs livello professionale 2,1% | stessa fonte |
| CMO B2B che iniziano la ricerca in community di pari / da Google | 72% / 9% | [Wynter, *Why your website is the dealbreaker*](https://wynter.com/post/why-your-website-is-the-dealbreaker) |
| Leader marketing che arrivano alla call conoscendo già il fornitore | 88% | stessa fonte |

Nota: il blueprint riporta 11,1% vs 5,3% per lo stesso confronto da un'edizione precedente; la pagina Unbounce
aperta ora riporta 12,9% vs 2,1%. Il senso non cambia: parole semplici, frasi corte.

### SX-024 · Hero SaaS: categoria, risultato, prova, signup
- **Regola.** Eyebrow di prova (rating G2/Capterra con numero recensioni, ≤ 8 parole) o di segmento. Headline 6–12
  parole con il job e un risultato misurabile (tempo, soldi, errori). Sub 15–25 parole: per chi + come + categoria.
  Form inline (email di lavoro) + bottone 2–4 parole; SSO come alternativa. Micro-copy 6–12 parole: durata del
  trial, carta, tempo di setup. Screenshot reale con un callout di 2–4 parole sulla metrica promessa.
- **Perché funziona.** Chiarezza di categoria e risultato (CP-015, CP-090, CP-092 posizionamento); il job-to-be-done
  è il linguaggio del compratore (CP-032); le rassicurazioni "senza carta / disdici quando vuoi" tolgono l'ansia
  della prova (RR-018, RR-020, CP-073). Il prodotto mostrato è prova (IP-042).
- **Come si scrive.** 1) Scrivi il job come verbo + oggetto del cliente ("chiudere il mese", "rispondere ai
  ticket"). 2) Aggiungi il risultato con un numero o un confronto con l'alternativa. 3) Nella sub nomina la
  categoria in parole comuni ("software di contabilità per…"): il lettore deve sapere in che scaffale metterti.
  4) Callout dello screenshot = lo stesso numero della headline.
- **Template.** FX-023 (job-to-be-done), FX-003 (differenziatore contro l'alternativa), FX-007, FX-025, FX-053,
  FX-059 (tempo e sforzo), FX-060 (costo zero), FX-099 (rating). `esempio nostro`:
  1. "Chiudi il mese contabile in 3 giorni invece di 10" + sub "Riconciliazioni e scritture ricorrenti in
     automatico, per studi e uffici amministrativi da 2 a 50 persone."
  2. "Rispondi a metà dei ticket prima che arrivino" + sub "Help center e risposte suggerite per team di supporto
     che usano già [strumento]."
  3. Micro-copy "Gratis 14 giorni · nessuna carta · pronto in 5 minuti".
- **Esempi reali.** Il blueprint riporta misure di HubSpot, Notion, Calendly, Linear (examples/); sono marchi con
  domanda esistente, quindi più minimali di quanto serva a un SaaS che deve convincere.
- **In italiano.** "Inizia gratis" e "Prova gratis" sono naturali; "Get started" lasciato in inglese stona su un
  sito in italiano. "Email di lavoro" è più chiaro di "email aziendale" per un utente giovane. Tu quasi sempre;
  lei solo per software verticali di settori formali (notai, PA).
- **Evidenza.** PRACTITIONER (Unbounce, dataset ampio ma correlazionale); CONVENZIONE (CP-015, CP-090).
- **Errori comuni.** Headline astratta ("La piattaforma per il lavoro moderno"); screenshot illeggibile; tre CTA;
  micro-copy che promette "per sempre gratis" quando non lo è.
- **Collegamenti.** CP-015, CP-090, CP-092, CP-032, CP-073, IP-042, RR-018, RR-020, SP-062; ATF-002, ATF-008,
  ATF-009, CTA-021, CTA-022, FC-020, PS-008; elementi `hero`, `inline-capture`, `primary-button`, `rating-line`,
  `announcement-bar`; HL-004, HL-024, CT-003, CT-011.
- **Fonti.** Unbounce SaaS (link sopra); blueprint SaaS.

### SX-025 · Logo bar + numero clienti
- **Regola.** Etichetta con numero vero e segmento ("Usato da [N] team finanziari", ≤ 8 parole) + 6–8 loghi del
  segmento del visitatore.
- **Perché funziona.** Loghi e numero aggregato riducono il rischio della scelta (SP-037, SP-012 (design)); il
  segmento esplicito attiva il "persone come me" (SP-039).
- **Come si scrive.** Il numero deve contare qualcosa di significativo (team paganti, aziende) e non "utenti
  registrati" gonfiati. Arrotonda per difetto.
- **Template.** FX-100, FX-101. `esempio nostro`:
  1. "Lo usano [N] studi e uffici amministrativi in Italia"
  2. "Scelto da team amministrativi in [settore], [settore], [settore]"
- **Esempi reali.** Notion mette la logo bar sotto il hero (blueprint, examples/).
- **In italiano.** "Oltre [N]" va bene se arrotondi per difetto; "Più di 10.000" con punto delle migliaia.
- **Evidenza.** CONVENZIONE (SP-037); PRACTITIONER sul formato.
- **Errori comuni.** Loghi di clienti in trial; loghi irriconoscibili in Italia; numero di "utenti" contando i
  signup abbandonati.
- **Collegamenti.** SP-037, SP-039, SP-058; SP-011 (design), SP-012 (design); elementi `logo-bar`, `avatar-counter`, `stat-counter`; PF-018.
- **Fonti.** Blueprint SaaS sezione 2.

### SX-026 · Problema → risultato (3 card prima/dopo)
- **Regola.** H2 6–12 parole + 3 card. Ogni card: "Prima" (≤ 12 parole, l'abitudine attuale) → "Dopo" (≤ 12
  parole, con numero o tempo). Le tre card coprono tre job diversi o tre forze del cambiamento (push, pull, ansia).
- **Perché funziona.** Il prima/dopo rende visibile il salto (EM-009 BAB, CP-035); nominare l'alternativa attuale
  (foglio Excel, email, processo manuale) combatte lo status quo bias (FD-011, CP-032 le quattro forze, CP-087 nemico).
- **Come si scrive.** Il "prima" usa le parole del cliente, anche ironiche ("il file finale_v3_definitivo.xlsx").
  Il "dopo" non promette l'impossibile: un tempo e un'azione.
- **Template.** FX-015 (prima e dopo), FX-035 (apertura BAB), FX-051 ("X invece di Y"). `esempio nostro`:
  1. "Prima: estratti conto scaricati a mano e incollati in Excel. Dopo: movimenti importati ogni notte, già abbinati."
  2. "Prima: 40 email per un documento mancante. Dopo: il cliente riceve un link e carica tutto lì."
- **Esempi reali.** Specifica del blueprint, sezione 3.
- **In italiano.** L'ironia leggera sul "prima" funziona in Italia se è riconoscibile; evita il sarcasmo verso il
  lettore.
- **Evidenza.** CONVENZIONE (CP-035, CP-032); FD-011 sullo status quo.
- **Errori comuni.** "Prima" esagerato fino al grottesco; "dopo" senza numero; card che parlano di feature.
- **Collegamenti.** EM-009, CP-035, CP-032, CP-087, FD-011; PS-008, VH-001; elementi `before-after`, `benefit-strip`; BN-001, BN-006, LD-004.
- **Fonti.** Playbook SaaS §4.2.

### SX-027 · Funzionalità come benefici (zigzag)
- **Regola.** 3–5 blocchi. Ogni blocco: H3-beneficio 4–9 parole che regge da solo (layer-cake), riga 15–30 parole
  con la feature e il perché, 2–3 bullet ≤ 8 parole, screenshot reale ritagliato sulla parte che dimostra.
- **Perché funziona.** Chi scansiona legge solo i titoli: ogni H3 deve vendere da solo (CP-068, VH-001). Feature →
  beneficio risponde al "e quindi?" (CP-028, CP-029); la demo visiva riduce il rischio (RR-015).
- **Come si scrive.** Titolo = risultato del job ("Ogni movimento trova la sua fattura"); riga = come lo fa il
  prodotto; bullet = dettagli che un esperto cerca (formati, integrazioni, limiti).
- **Template.** FX-049 (blocco feature SaaS: titolo + riga), FX-039, FX-047 (beneficio + prova). `esempio nostro`:
  1. "Ogni movimento trova la sua fattura · [Prodotto] legge l'estratto conto e propone l'abbinamento. Tu confermi
     con un clic, o lo correggi una volta e impara."
  2. "I documenti arrivano da soli · Un link per cliente, promemoria automatici, tutto ordinato per mese."
- **Esempi reali.** Specifiche visive del blueprint ("Screenshot di prodotto").
- **In italiano.** Termini tecnici italiani del settore (riconciliazione, prima nota, F24) battono gli anglicismi
  per un pubblico amministrativo.
- **Evidenza.** CONVENZIONE (CP-028, CP-068).
- **Errori comuni.** H3 con il nome della feature ("Smart Matching™"); screenshot con dati lorem; 8 blocchi.
- **Collegamenti.** CP-028, CP-029, CP-068, RR-015, AF-039; VH-001, VH-020, IC-001, IC-004; elementi `benefit-strip`; BN-025.
- **Fonti.** Blueprint SaaS sezione 4.

### SX-028 · Caso cliente con video
- **Regola.** Titolo-risultato 6–12 parole con numero; video 60–90 s con poster e durata; 3 numeri (≤ 6 caratteri +
  etichetta ≤ 5 parole); citazione 15–35 parole con nome, ruolo, azienda; link "Leggi il caso".
- **Perché funziona.** Caso specifico con numeri (SP-034, AU-016), con un volto che parla (SP-010 (design)); il
  ROI espresso ancora il prezzo (PR-081, AU-035).
- **Come si scrive.** I 3 numeri coprono tempo, soldi, qualità. Ogni numero ha unità e periodo.
- **Template.** FX-098, FX-107, FX-095, FX-097. `esempio nostro`:
  1. "Studio [Nome]: chiusura mensile da [N] a [N] giorni in [N] mesi" [dato reale da raccogliere]
  2. Numeri "[−N giorni] di chiusura · [N ore] risparmiate al mese · [N] clienti in più senza assumere".
- **Esempi reali.** Specifica del blueprint, sezione 5.
- **In italiano.** Sottotitoli sempre: molti guardano senza audio. Il cliente parla in italiano, non doppiato.
- **Evidenza.** CONVENZIONE (AU-016); PRACTITIONER sul formato video (SP-010 (design)).
- **Errori comuni.** Video corporate senza cliente; numeri senza periodo.
- **Collegamenti.** SP-034, AU-016, AU-035, PR-081, EM-003; SP-010 (design), SP-018 (design), IC-007; elementi
  `video-testimonial`, `case-study`, `stat-counter`; PF-013, PF-015.
- **Fonti.** Blueprint SaaS.

### SX-029 · Integrazioni
- **Regola.** H2 5–10 parole sul risultato del collegamento ("Funziona con quello che usi già"); griglia di loghi con
  nome; riga ≤ 20 parole sulla migrazione (chi la fa, quanto dura, quanto costa).
- **Perché funziona.** L'ansia del cambiamento è una delle quattro forze (CP-032); un servizio di migrazione
  esplicito riduce l'attrito dello switch (FD-011, RR-037).
- **Come si scrive.** Nomina prima le integrazioni che il segmento usa davvero. Se la migrazione è gratuita, dillo
  con numeri ("Importiamo noi i tuoi dati, in 48 ore").
- **Template.** FX-116 (obiezione cambio fornitore), FX-120, FX-045 (bullet "senza"). `esempio nostro`:
  1. "Funziona con la banca e il gestionale che usi già" · "Importiamo noi i dati dal tuo vecchio software, gratis, in 2 giorni lavorativi."
- **Esempi reali.** Specifica del blueprint, sezione 6.
- **In italiano.** Nomina i software italiani del segmento (gestionali, banche, SDI per la fatturazione).
- **Evidenza.** CONVENZIONE (CP-032, RR-037).
- **Errori comuni.** 200 loghi senza ricerca; integrazioni "in arrivo" mescolate a quelle attive.
- **Collegamenti.** CP-032, FD-011, RR-037; elementi `logo-bar`; OB-020.
- **Fonti.** Playbook SaaS §4.2 punto 8.

### SX-030 · Confronto con l'alternativa
- **Regola.** Titolo "[Prodotto] o [alternativa]?" (≤ 8 parole); tabella 5–7 righe con criteri del compratore;
  almeno una riga onesta in cui l'alternativa regge. Chiudi con una riga ≤ 15 parole che dice per chi resta meglio
  l'alternativa.
- **Perché funziona.** Differenziazione esplicita (CP-091) e ammissione che aumenta la fiducia (CP-077, AU-019);
  chi deve giustificare la scelta ai colleghi usa la tabella come argomento (FD-065).
- **Come si scrive.** Scegli l'alternativa che il cliente usa davvero oggi (spesso un foglio di calcolo o un processo manuale). Criteri presi dalle domande delle demo; valori brevi e misurabili; una riga persa scritta senza minimizzarla; chiusura che indica per chi l'alternativa resta sensata.
- **Template.** FX-119, FX-018 (contrasto), FX-118. `esempio nostro`:
  1. "[Prodotto] o un foglio Excel?" · "Costo: [N] €/mese / gratis (vince Excel)" · "Abbinamento movimenti:
     automatico / a mano".
  2. Chiusura "Se gestisci meno di 5 clienti, Excel ti basta. Oltre, il tempo lo paghi tu."
- **Esempi reali.** Formato in SP-019 (design).
- **In italiano.** "Excel" come nemico è chiaro a tutti; nomina un concorrente solo con dati verificabili.
- **Evidenza.** CONVENZIONE (CP-091, AU-019).
- **Errori comuni.** Vincere su tutte le righe; criteri inventati per vincere.
- **Collegamenti.** CP-091, CP-087, CP-077, AU-019, FD-065; SP-019 (design), PT-011; elementi `comparison`; OB-014, OB-020.
- **Fonti.** Blueprint SaaS sezione 7.

### SX-031 · Anteprima prezzi
- **Regola.** H2 4–8 parole; toggle mensile/annuale con risparmio esplicito in euro o mesi; 3 piani con nome (1–2
  parole), per chi (≤ 10 parole), prezzo, metrica (per utente, per cliente), 4–6 righe incluse, CTA per piano legata
  al piano; badge "Il più scelto" solo se vero; micro-copy di rischio sotto ogni CTA; link "Confronta tutti i piani".
- **Perché funziona.** Tre livelli e il centro evidenziato (PR-008, PR-010, SP-040), toggle annuale (PR-024),
  metrica che cresce con il valore (PR-087), microcopy di rischio (RR-029, RR-018, RR-020).
- **Come si scrive.** Nomi per profilo ("Studio", "Team", "Azienda"), non metalli. Il "per chi" aiuta a scegliere
  in un secondo. Le righe incluse partono dalla differenza col piano precedente ("Tutto di Studio, più…").
- **Template.** FX-092, FX-076 (riframe al giorno/per uso), FX-075, FX-055 (CTA per stadio), FX-058. `esempio nostro`:
  1. "Studio · fino a 20 clienti · [N] €/mese · [Prova Studio gratis]" · "Team · fino a 80 clienti · [Il più scelto,
     se vero] · [Prova Team gratis]" · "Azienda · su misura · [Parla con noi]".
  2. Toggle "Annuale: 2 mesi gratis".
- **Esempi reali.** Specifiche in PT-001…PT-018.
- **In italiano.** "IVA esclusa" obbligatoria in B2B; prezzi senza decimali inutili ("29 €", non "29,00 €").
- **Evidenza.** PRACTITIONER (PT-001, PT-008) e CONVENZIONE (PR-010 grado D).
- **Errori comuni.** "Contattaci" su tutti i piani; badge "più scelto" sul piano più caro senza dati; metrica
  incomprensibile ("crediti").
- **Collegamenti.** PR-008, PR-010, PR-024, PR-087, PR-079, SP-040, RR-029; PT-001, PT-002, PT-008, PT-013, PT-016,
  PT-018; elementi `pricing-tiers`, `billing-toggle`, `price-display`; OF-009, OF-016.
- **Fonti.** Playbook SaaS §4.3.

### SX-032 · Sicurezza e compliance
- **Regola.** H2 4–8 parole; 3–5 fatti verificabili (≤ 10 parole ciascuno): dove sono i dati, certificazioni vere,
  backup, uptime misurato, chi accede. Link alla pagina sicurezza.
- **Perché funziona.** Nel B2B la sicurezza è un'obiezione di chi firma (AU-022, AU-014); i fatti specifici
  convincono più dei badge generici (CP-026).
- **Come si scrive.** Elenca solo fatti che un responsabile IT può controllare: paese del datacenter, certificazioni con nome esatto, frequenza dei backup, uptime con periodo di misura. Una riga per fatto, nessun aggettivo. Link a una pagina con i documenti (DPA, sub-responsabili).
- **Template.** FX-120, FX-106. `esempio nostro`:
  1. "Dati su server in UE ([paese]) · Backup ogni notte, conservati 30 giorni · Accesso con autenticazione a due
     fattori · Conforme al GDPR, DPA disponibile."
- **Esempi reali.** Specifica del blueprint, sezione 9.
- **In italiano.** "Server in Italia/UE" è un argomento forte per studi professionali; DPA e GDPR vanno nominati.
- **Evidenza.** CONVENZIONE (AU-022).
- **Errori comuni.** Badge SOC 2 senza certificazione; "sicurezza di livello bancario".
- **Collegamenti.** AU-022, AU-014, AU-023; SP-016 (design); elementi `security-seals`, `badge`; PF-021.
- **Fonti.** Playbook SaaS §4.1 punto 6.

### SX-033 · Testimonianze (wall di 6–9 card)
- **Regola.** Titolo 4–10 parole; 6–9 card con foto, nome, ruolo, azienda e una frase in grassetto (4–10 parole) +
  citazione 15–40 parole. Mescola segmenti e obiezioni (setup, prezzo, assistenza).
- **Perché funziona.** Wall of love come accumulo di prova (SP-054, CP-027); l'assistenza umana citata da un
  cliente è più credibile della promessa (AU-033).
- **Come si scrive.** Raccogli le citazioni con FX-094 e scegli 6–9 frasi che coprono segmenti e obiezioni diverse. Il grassetto è il risultato o il motivo d'acquisto in parole del cliente; la citazione lo spiega. Ordina per segmento del visitatore più frequente.
- **Template.** FX-095, FX-096, FX-105, FX-093. `esempio nostro`:
  1. Grassetto "Pronto in un pomeriggio" + [testimonial reale da raccogliere] — [Nome], [ruolo], [Studio].
  2. Grassetto "Rispondono davvero, in italiano" + [testimonial reale da raccogliere].
- **Esempi reali.** Formato in SP-007 (design).
- **In italiano.** Raccogli le frasi in italiano; evita citazioni tradotte da clienti esteri senza dirlo.
- **Evidenza.** CONVENZIONE (SP-054, CP-027).
- **Errori comuni.** Citazioni anonime; tweet incorporati illeggibili; testimonial senza ruolo.
- **Collegamenti.** SP-054, SP-055, CP-027, CP-074, AU-033; SP-007 (design); elementi `review-wall`, `testimonial-card`; PF-012, PF-030.
- **Fonti.** Blueprint SaaS sezione 10.

### SX-034 · FAQ SaaS (6–8)
- **Regola.** 6–8 domande ≤ 12 parole; risposte 20–60 parole, prima parola = risposta. Temi: cosa succede a fine
  trial, carta, disdetta, migrazione dati, sicurezza, assistenza, cambio piano, fatturazione elettronica.
- **Perché funziona.** Toglie le ansie di fatturazione e di uscita (CP-075, AF-038, RR-020).
- **Come si scrive.** Prendi le domande dalle chat di supporto e dalle call di vendita, soprattutto quelle su fine trial, carta e disdetta. Prima parola = risposta, poi il dettaglio operativo con numeri (giorni, clic, cosa resta salvato).
- **Template.** FX-109, FX-110, FX-112, FX-116, FX-120. `esempio nostro`:
  1. "Cosa succede alla fine dei 14 giorni? — Niente, se non scegli un piano. Il tuo account resta in sola lettura
     per 30 giorni, poi lo cancelliamo."
  2. "Posso disdire quando voglio? — Sì, dalle impostazioni, in due clic. Sul piano annuale ti rimborsiamo i mesi non usati." (solo se vero)
- **Esempi reali.** Playbook SaaS §4.3 punto 7.
- **In italiano.** "Fattura elettronica via SDI" è una domanda certa per il B2B italiano: rispondi.
- **Evidenza.** CONVENZIONE (CP-075).
- **Errori comuni.** Risposte che rimandano al supporto; termini di disdetta nascosti.
- **Collegamenti.** CP-075, CP-074, AF-038, RR-020, RR-018; PT-015; elementi `objection-faq`; OB-006, OB-007.
- **Fonti.** Playbook SaaS.

### SX-035 · CTA finale con un motivo
- **Regola.** H2 5–10 parole che ripete il risultato del hero in forma d'azione; sub ≤ 15 parole; stesso form
  inline del hero; stessa micro-copy.
- **Perché funziona.** Ripetizione della promessa nel punto di decisione (CP-080, CTA-013); coerenza tra hero e
  chiusura rinforza il messaggio unico (CP-012).
- **Come si scrive.** Riprendi la promessa del hero trasformandola in comando al tu, aggiungi una sub che descrive il primo passo concreto (cosa si fa nei primi 5 minuti) e ripeti identici form e micro-copy, così chi ha scorso tutto trova la stessa azione.
- **Template.** FX-129, FX-017 (comando diretto), FX-053, FX-058. `esempio nostro`:
  1. "Chiudi il prossimo mese in 3 giorni" + "Collega la banca, carica un mese, guarda cosa resta da fare."
- **Esempi reali.** Specifica del blueprint, sezione 12.
- **In italiano.** Imperativo al tu, breve.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** Chiusura generica ("Pronto a iniziare?"); CTA diversa dal hero.
- **Collegamenti.** CP-080, CP-012, CP-070; CTA-013, CTA-021; elementi `closing-cta`, `inline-capture`; CT-010.
- **Fonti.** Blueprint SaaS.

### SX-036 · Landing di campagna: message match e form encapsulato
- **Regola.** Headline che ripete le parole dell'annuncio (stessa promessa, stesso numero), 6–12 parole; sub ≤ 20
  parole; 3 bullet (risultato numerico, tempo, obiezione gestita) da 4–10 parole; form card con titolo 3–6 parole,
  2 campi, bottone 2–4 parole, micro-copy ≤ 10 parole; una testimonianza con risultato; rating di terze parti.
  Navigazione rimossa. Sequenza: hero → prova → 3 benefici → come funziona in 3 passi → caso → FAQ → form ripetuto.
  250–725 parole totali.
- **Perché funziona.** Message match: chi clicca un annuncio deve ritrovarne la promessa (PE-001, ATF-011);
  attention ratio 1:1 (VH-012); form incapsulato e corto (VH-011, AF-018).
- **Come si scrive.** Copia letteralmente la promessa dell'annuncio nella headline; se l'annuncio usa DTR,
  allinea anche la sub. Il titolo del form ripete l'offerta ("Inizia la prova gratuita").
- **Template.** FX-002, FX-007, FX-025, FX-054 (CTA in prima persona, da testare), FX-061, FX-065. `esempio nostro`:
  1. Annuncio "Riconciliazione bancaria automatica per studi" → headline "Riconciliazione bancaria automatica, per
     studi che non vogliono più farla a mano".
  2. Form "Inizia la prova gratuita" · campi "Email di lavoro", "Nome dello studio" · bottone "Crea il mio account" ·
     "Nessuna carta · disdici quando vuoi".
- **Esempi reali.** Wireframe "ATF landing di campagna" del blueprint.
- **In italiano.** Gli annunci italiani tendono al tono promozionale ("Scopri…"): la landing deve parlare del job,
  non dell'annuncio.
- **Evidenza.** PRACTITIONER (Unbounce su message match e lunghezza; PS-009).
- **Errori comuni.** Atterrare sulla homepage; headline diversa dall'annuncio; menu di navigazione completo.
- **Collegamenti.** PE-001, PE-002, AF-018, CP-071; ATF-011, VH-011, VH-012, PS-009, FC-001, CTA-008; elementi
  `hero`, `lead-form`, `featured-testimonial`; HL-039, CT-001.
- **Fonti.** Unbounce SaaS; blueprint SaaS.

## Pagina d'esempio completa (esempio nostro)

**Attività inventata**: *Quadra*, software di riconciliazione bancaria e raccolta documenti per studi di
commercialisti italiani. Prezzi, numeri, clienti e rating tra parentesi quadre sono segnaposto. Homepage di circa
750 parole contando le FAQ: con le FAQ chiuse in accordion il testo visibile resta dentro la fascia 250–725.

**Announcement bar**: Nuovo: importazione automatica da [banca] → Vedi come funziona

**1 · Hero**
- Eyebrow: ★ [4,7] su [Capterra] · [N] recensioni
- Headline: Chiudi il mese dei tuoi clienti in 3 giorni invece di 10
- Sub: Quadra abbina estratti conto e fatture da solo e raccoglie i documenti mancanti. Per studi da 2 a 50 persone.
- Form: [email di lavoro] [Inizia gratis] · oppure [Continua con Google]
- Micro-copy: Gratis 14 giorni · nessuna carta · pronto in 5 minuti
- Screenshot con callout: "−7 giorni" [dato da verificare con i clienti]

**2 · Prova**
- Lo usano [N] studi di commercialisti in Italia · [6–8 loghi reali]

**3 · Prima e dopo**
- H2: Quello che oggi ti porta via la settimana
- Prima: estratti conto scaricati a mano e incollati in Excel. → Dopo: movimenti importati ogni notte, già abbinati.
- Prima: 40 email per una fattura mancante. → Dopo: il cliente riceve un link e carica tutto lì.
- Prima: il controllo a fine mese lo fa chi resta in ufficio. → Dopo: una lista di 12 movimenti da guardare, non 400.

**4 · Funzionalità**
- Ogni movimento trova la sua fattura. Quadra legge l'estratto conto e propone l'abbinamento. Confermi con un clic, o lo correggi una volta e impara. · Formati CBI e PDF · Più conti per cliente · Regole per fornitore
- I documenti arrivano da soli. Un link per cliente, promemoria automatici dopo 3 e 7 giorni, tutto ordinato per mese. · Caricamento da telefono · Nessun account per il cliente
- Il mese chiuso, in un colpo d'occhio. Per ogni cliente vedi cosa manca e chi deve muoversi. · Vista per collaboratore · Esportazione verso [gestionale]

**5 · Caso cliente**
- Titolo: Studio [Nome], [città]: chiusura mensile da [N] a [N] giorni [dato reale da raccogliere]
- Video [90 s] con poster e sottotitoli
- [−N giorni] di chiusura · [N] ore risparmiate al mese · [N] clienti in più senza assumere
- Citazione: [testimonial reale da raccogliere] — [Nome], titolare, Studio [Nome]

**6 · Integrazioni**
- H2: Funziona con la banca e il gestionale che usi già
- [loghi: banche, gestionali, SDI]
- Importiamo noi i dati dal tuo vecchio strumento, gratis, in 2 giorni lavorativi.

**7 · Confronto**
- H2: Quadra o un foglio Excel?
- Costo: [N] €/mese / gratis (qui vince Excel)
- Abbinamento dei movimenti: automatico / a mano
- Documenti mancanti: promemoria automatici / email una per una
- Chi ha fatto cosa: storico per ogni movimento / lo sa chi l'ha fatto
- Con 5 clienti: Excel basta / Quadra è comodo
- Con 50 clienti: Quadra ti restituisce giorni / servono giorni
- Chiusura: Se segui meno di 5 clienti, Excel ti basta. Oltre, il tempo lo paghi tu.

**8 · Prezzi**
- H2: Paghi per i clienti che segui, non per le persone
- Toggle: Mensile · Annuale (2 mesi gratis)
- Studio · fino a 20 clienti · [N] €/mese · Tutto il necessario per un piccolo studio · [Prova Studio gratis]
- Team · fino a 80 clienti · [N] €/mese · [Il più scelto, se vero] · Tutto di Studio, più ruoli e vista per collaboratore · [Prova Team gratis]
- Studio grande · oltre 80 clienti · su misura · [Parla con noi]
- Sotto ogni CTA: 14 giorni gratis · nessuna carta · IVA esclusa
- Link: Confronta tutti i piani →

**9 · Sicurezza**
- H2: I dati dei tuoi clienti restano in UE
- Server in [paese UE] · Backup ogni notte, conservati 30 giorni · Accesso con autenticazione a due fattori · Conforme al GDPR, DPA firmabile online

**10 · Testimonianze**
- H2: Cosa dicono gli studi che lo usano
- [6 card: foto, nome, ruolo, studio, frase in grassetto + testimonial reale da raccogliere]; temi: tempo di setup, assistenza, clienti che caricano i documenti, prezzo.

**11 · FAQ**
- Cosa succede alla fine dei 14 giorni? — Niente, se non scegli un piano. L'account resta in sola lettura per 30 giorni, poi lo cancelliamo.
- Serve la carta per provarlo? — No. La chiediamo solo se scegli un piano.
- I miei clienti devono registrarsi? — No. Ricevono un link e caricano i documenti dal telefono o dal computer.
- Emettete fattura elettronica? — Sì, via SDI, ogni mese o ogni anno a seconda del piano.
- Chi mi aiuta a partire? — Una persona del nostro team, in italiano, con una call di 30 minuti inclusa in ogni piano.
- Posso cambiare piano? — Sì, quando vuoi. La differenza si calcola sui giorni.

**12 · CTA finale**
- H2: Chiudi il prossimo mese in 3 giorni
- Sub: Collega un conto, carica un mese, guarda cosa resta da fare.
- [email di lavoro] [Inizia gratis]
- Gratis 14 giorni · nessuna carta · pronto in 5 minuti
