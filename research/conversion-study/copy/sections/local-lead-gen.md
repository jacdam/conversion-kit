# Copy sezione per sezione · Lead gen locale (servizio sul territorio)

Testi per ogni blocco della pagina locale definita in [design/blueprints/local-lead-gen.md](../../design/blueprints/local-lead-gen.md)
(10 sezioni, obiettivo: telefonata o richiesta di preventivo) e nel playbook `cs.py playbook locale`. Chi arriva
cerca *chi*, non *se*: ha già deciso che gli serve un idraulico, un dentista, un avvocato. Il copy deve dire in tre
secondi servizio, zona, disponibilità e prezzo o almeno logica di prezzo, poi provare che sei vero e vicino.
Pagina corta, mobile-first, frasi brevi.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Traffico mobile sulle landing del settore legale | 88%; conversione mobile 21% vs desktop 15,9% | [Unbounce, Conversion Benchmark Report, Legal](https://unbounce.com/conversion-benchmark-report/legal-conversion-rate/) |
| Lunghezza consigliata per landing legali | ~600 parole, la seconda più alta tra i settori | stessa fonte |
| Consumatori che non leggono "mai" le recensioni di attività locali | 4% | [BrightLocal, *Local Consumer Review Survey 2025* (archivio)](https://web.archive.org/web/20260101023109/https://www.brightlocal.com/research/local-consumer-review-survey/) |
| Consumatori che perderebbero fiducia vedendo recensioni scritte per lo più negative | 63% | stessa fonte |
| Consumatori che non si aspettano una risposta alle recensioni | 7% | stessa fonte |
| Consumatori che usano due o più siti per leggere recensioni prima di scegliere | 74% | stessa fonte |

Conseguenza pratica: le recensioni Google sono il testo più letto della pagina dopo la headline. Il copy della
pagina deve rimandare a quelle (stelle e numero nel primo schermo) e la risposta del titolare alle recensioni è a
sua volta copy di vendita.

### SX-050 · Hero locale: servizio, zona, tempo, chiama
- **Regola.** Barra di stato ≤ 8 parole, dinamica e vera ("Aperti ora · arriviamo in 60'"). Riga Google (stelle +
  media + numero recensioni). Headline 6–12 parole: servizio + zona + tempo o prezzo. 3 garanzie operative da 3–7
  parole. CTA primaria "Chiama ora" con numero visibile su desktop; secondaria "Richiedi preventivo" (2–3 parole).
  Micro-copy di risposta ≤ 10 parole con orari. Foto vera del titolare o del tecnico con nome e anni (≤ 8 parole).
- **Perché funziona.** Il message match con la ricerca "[servizio] + [città]" conferma di essere nel posto giusto
  (PE-001, ATF-011); le stelle Google sono la prova attesa (SP-062, SP-046); prezzo, tempi e garanzia tolgono le tre
  ansie del servizio urgente (AF-041, RR-034, AU-008). Foto vera e nome = prova di realtà (AU-030, AU-037).
- **Come si scrive.** Usa il nome della zona come lo dicono i clienti ("Roma Nord", "Monza e Brianza"), non il CAP.
  Il tempo solo se lo garantisci davvero nella fascia oraria indicata. "Prezzo fisso" o "preventivo prima di
  iniziare" sono più credibili di "prezzi bassi".
- **Template.** FX-024 (servizio + luogo + tempo), FX-019, FX-082 (garanzia di servizio), FX-053, FX-059, FX-149
  (announcement bar), FX-150 (sticky bar). `esempio nostro`:
  1. "Idraulico a Bologna, da te entro 90 minuti, prezzo detto prima"
  2. "Dentista a Lecce: prima visita e preventivo scritto in 40 minuti"
  3. Garanzie: "✓ Preventivo prima di iniziare · ✓ Nessun costo di uscita in città · ✓ Garanzia 2 anni sul lavoro".
- **Esempi reali.** Wireframe del blueprint ("Idraulico a Roma Nord, in 60 minuti, prezzo fisso", esempio di studio).
- **In italiano.** "Chiama ora" è chiaro; "Chiamaci" più caldo. Per studi medici e legali lei o forma impersonale
  ("Prenoti la prima visita"); per artigiani il tu è ormai accettato, ma testa. "Pronto intervento" è il termine che
  la gente cerca.
- **Evidenza.** PRACTITIONER (Unbounce Legal su mobile; MO-014 click-to-call); CONVENZIONE (PE-001).
- **Errori comuni.** Headline con il nome della ditta; "24/7" non vero; numero di telefono solo in footer; stato
  "aperti ora" statico.
- **Collegamenti.** PE-001, PE-023, SP-062, SP-046, AF-041, RR-034, AU-008, AU-030, AU-037, RC-024; ATF-002, ATF-011,
  MO-004, MO-014, CTA-014, PS-012; elementi `hero`, `rating-line`, `third-party-widget`, `primary-button`,
  `sticky-cta`, `announcement-bar`; HL-028, CT-006, CT-012, IT-020.
- **Fonti.** Blueprint locale; Unbounce Legal (link sopra).

### SX-051 · Servizi con prezzo "da"
- **Regola.** 4–6 card. Ogni card: nome del servizio come lo cerca il cliente (1–4 parole), cosa include (≤ 12
  parole), prezzo "da [€]" o fascia, link "Chiedi un preventivo". Una riga sotto (≤ 20 parole) su cosa fa variare il
  prezzo.
- **Perché funziona.** Il prezzo indicativo riduce l'ansia e qualifica la chiamata (PR-079, PR-063, AF-041); i nomi
  dei servizi nelle parole del cliente aiutano anche il SEO locale.
- **Come si scrive.** "Perdita sotto il lavello", non "Interventi idraulici residenziali". Se il prezzo dipende dal
  lavoro, dai la logica e un esempio.
- **Template.** FX-075, FX-120, FX-049. `esempio nostro`:
  1. "Sblocco scarico · lavandino, doccia, WC · da [79 €]"
  2. "Sostituzione rubinetto · manodopera e smontaggio del vecchio · da [N] €, rubinetto escluso"
  3. Riga "Il prezzo cambia con il pezzo da sostituire e l'orario. Te lo diciamo al telefono, prima di partire."
- **Esempi reali.** Specifica del blueprint, sezione 2.
- **In italiano.** "IVA inclusa" per privati; scrivi se il prezzo festivo o notturno cambia.
- **Evidenza.** CONVENZIONE (PR-079); PRACTITIONER da testare (variante 2 del blueprint: prezzi visibili vs nascosti).
- **Errori comuni.** "Prezzi competitivi"; prezzo "da" irrealistico che poi triplica; 15 servizi.
- **Collegamenti.** PR-079, PR-063, PR-019, AF-041; PT-005; elementi `price-display`, `benefit-strip`; OF-009, OF-011.
- **Fonti.** Playbook locale §7.1 punto 6.

### SX-052 · Come funziona in 3 passi
- **Regola.** 3 passi da 4–14 parole ciascuno: contatto → preventivo → intervento, ciascuno con un tempo. Ultimo
  passo include la garanzia o il pagamento.
- **Perché funziona.** Sapere cosa succede dopo la chiamata riduce l'esitazione (AF-038); il tempo per passo rende
  la promessa verificabile (CP-026).
- **Come si scrive.** Tre verbi che il cliente fa o subisce (chiami, ricevi il prezzo, paghi), ognuno con un tempo vero. Nel passo del prezzo dì quando e come lo saprà; nell'ultimo, modalità di pagamento e garanzia.
- **Template.** FX-049, FX-120, FX-066. `esempio nostro`:
  1. "1. Chiami o scrivi: ti rispondiamo entro 10 minuti, dalle 8 alle 20."
  2. "2. Ti diciamo il prezzo al telefono, o dopo una foto su WhatsApp."
  3. "3. Arriviamo, facciamo il lavoro, paghi a fine intervento anche con carta."
- **Esempi reali.** Specifica del blueprint, sezione 3.
- **In italiano.** "Paghi anche con carta o bancomat" è una rassicurazione utile nel mercato italiano.
- **Evidenza.** CONVENZIONE (AF-038).
- **Errori comuni.** Passi vaghi ("Ti contattiamo"); passi che nascondono un sopralluogo a pagamento.
- **Collegamenti.** AF-038, CP-026, RC-024; elementi `benefit-strip`; CT-012.
- **Fonti.** Blueprint locale.

### SX-053 · Recensioni Google
- **Regola.** Titolo con media e totale ("4,9 su Google · [N] recensioni"); 6 recensioni vere con nome, data,
  stelle, quartiere o servizio se presente; link al profilo; una risposta del titolare visibile (30–60 parole).
- **Perché funziona.** Recensioni locali e recenti (SP-023, SP-049 benchmark BrightLocal), con risposte del titolare
  (SP-022); quasi tutti le leggono (BrightLocal, Dati di base). Le recensioni miste aumentano la credibilità (SP-020).
- **Come si scrive.** Non riscrivere le recensioni: citale com'erano, eventualmente accorciate con "[…]". La
  risposta del titolare ringrazia per nome e cita il lavoro fatto.
- **Template.** FX-099, FX-104, FX-103 (richiesta di recensione), FX-146 (SMS). `esempio nostro`:
  1. Risposta: "Grazie, Paola. Lo scarico della cucina era chiuso da un tappo di grasso vecchio: ora con il getto
     una volta l'anno non dovrebbe ripresentarsi. A presto, Marco."
  2. SMS di richiesta: "Ciao [Nome], sono Marco di [Ditta]. Se il lavoro di oggi ti ha soddisfatto, una recensione ci
     aiuta molto: [link]. Grazie!"
- **Esempi reali.** BrightLocal sul peso delle recensioni (Dati di base).
- **In italiano.** La firma col nome del titolare rende la risposta personale; evita "Gentile cliente".
- **Evidenza.** PRACTITIONER (BrightLocal, survey annuale); SP-014 Yelp (vedi principi).
- **Errori comuni.** Recensioni copiate senza link; solo 5 stelle; recensioni vecchie di anni; nessuna risposta.
- **Collegamenti.** SP-014, SP-022, SP-023, SP-049, SP-062, SP-020, PC-018; SP-006 (design), SP-004 (design);
  elementi `third-party-widget`, `review-card`, `rating-summary`; PF-016, PF-023.
- **Fonti.** BrightLocal (link sopra).

### SX-054 · Zone servite
- **Regola.** Titolo 3–6 parole; elenco di quartieri e comuni come li chiamano i clienti (10–30 nomi); una riga
  sui tempi per fascia di distanza (≤ 20 parole); mappa statica.
- **Perché funziona.** Pertinenza geografica (PE-023, PE-001) e chiarezza su "venite anche da me?"; i nomi delle
  zone servono anche alla ricerca locale.
- **Come si scrive.** Elenca quartieri e comuni nell'ordine in cui arrivano più chiamate, con i nomi usati dagli abitanti. Aggiungi i tempi per fascia di distanza e una via d'uscita per chi è fuori elenco ('chiamaci e ti diciamo').
- **Template.** FX-024, FX-120. `esempio nostro`:
  1. "Dove arriviamo · Bologna città, San Lazzaro, Casalecchio, Zola Predosa, Castel Maggiore, [altri comuni]"
  2. "In città entro 90 minuti. Nei comuni della prima cintura entro 2 ore. Oltre, chiamaci e ti diciamo."
- **Esempi reali.** Specifica del blueprint, sezione 5.
- **In italiano.** Nomi locali e frazioni contano più del CAP.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** "Tutta la regione" senza tempi; elenco di 200 comuni copiato per SEO.
- **Collegamenti.** PE-001, PE-023; elementi `benefit-strip`.
- **Fonti.** Blueprint locale.

### SX-055 · Prima/dopo dei lavori
- **Regola.** 3–6 coppie di foto reali con didascalia ≤ 15 parole: luogo generico, problema, tempo di lavoro.
- **Perché funziona.** Il prima/dopo è la prova visiva più diretta (EM-009, AU-030); il dettaglio del tempo rende
  concreto il servizio (CP-026).
- **Come si scrive.** Scatta prima e dopo dallo stesso punto e con la stessa luce. Didascalia: zona generica, problema, tempo di lavoro, un dettaglio di valore ('piastrelle salvate'). Niente indirizzi né volti dei clienti senza consenso.
- **Template.** FX-015, FX-095. `esempio nostro`:
  1. "Bagno in via [zona], perdita sotto il piatto doccia. 3 ore, piastrelle salvate."
  2. "Caldaia di 18 anni sostituita in giornata, Casalecchio."
- **Esempi reali.** Specifica del blueprint, sezione 6.
- **In italiano.** Niente indirizzi precisi dei clienti; quartiere o comune basta.
- **Evidenza.** CONVENZIONE (AU-030).
- **Errori comuni.** Foto stock; foto di altri artigiani prese dal web.
- **Collegamenti.** EM-009, AU-030, SP-025, CP-026; IC-001; elementi `before-after`, `photo-reviews`; PF-014.
- **Fonti.** Playbook locale §7.2 punto 5.

### SX-056 · Chi siamo
- **Regola.** 60–120 parole, foto del team vero con nomi; anni di attività, certificazioni e iscrizioni verificabili
  (albo, abilitazioni), una frase su come lavorate. Firma del titolare.
- **Perché funziona.** Anni di attività, volto, dati verificabili (AU-008, AU-006, AU-004, AU-009); l'uniforme e il
  furgone sono segni di ruolo (AU-037).
- **Come si scrive.** Apri con chi siete e da quando, poi le abilitazioni verificabili, poi una frase su come lavorate che risolve un timore (chi viene a casa, chi risponde). Firma del titolare con nome.
- **Template.** FX-106, FX-128. `esempio nostro`:
  1. "Siamo Marco e Luca, idraulici a Bologna dal 2006. [Abilitazione/iscrizione verificabile]. Lavoriamo in due,
     sempre noi: chi ti risponde al telefono è chi viene a casa tua."
- **Esempi reali.** Specifica del blueprint, sezione 7.
- **In italiano.** La parola "artigiano" è un valore in Italia: usala se è vera.
- **Evidenza.** CONVENZIONE (AU-008, AU-030).
- **Errori comuni.** "Professionalità e cortesia"; foto di gruppo stock.
- **Collegamenti.** AU-004, AU-006, AU-008, AU-009, AU-030, AU-037; IC-002; elementi `founder-block`, `badge`; PF-024, VO-004.
- **Fonti.** Blueprint locale.

### SX-057 · FAQ locali
- **Regola.** 5–7 domande ≤ 12 parole; risposte 15–50 parole, prima parola = risposta. Temi: prezzo dell'uscita,
  tempi, garanzia, pagamento, fattura e detrazioni, festivi e notte, cosa fare nell'attesa.
- **Perché funziona.** Toglie le ansie operative del servizio urgente (CP-075, AF-041); "cosa fare nell'attesa" è
  utilità immediata che crea fiducia (RE-008).
- **Come si scrive.** Ascolta le prime domande al telefono per una settimana e scrivile come le dicono i clienti. Risposta con cifra o tempo; aggiungi una FAQ utile anche a chi non chiama (cosa fare nell'attesa).
- **Template.** FX-109, FX-110, FX-111, FX-114 (fiducia), FX-120. `esempio nostro`:
  1. "Quanto costa l'uscita? — In città niente, se facciamo il lavoro. Se decidi di non farlo, [N] €."
  2. "Nel frattempo cosa faccio? — Chiudi il rubinetto generale, di solito vicino al contatore. Se non lo trovi,
     chiamaci e ti guidiamo."
- **Esempi reali.** Specifica del blueprint, sezione 8.
- **In italiano.** Fattura e detrazioni fiscali sono domande ricorrenti: rispondi con precisione, senza promettere
  detrazioni che non dipendono da te.
- **Evidenza.** CONVENZIONE (CP-075).
- **Errori comuni.** Risposte che rimandano al telefono per tutto.
- **Collegamenti.** CP-075, AF-041, RE-008, RR-034; elementi `objection-faq`; OB-006, OB-007.
- **Fonti.** Blueprint locale.

### SX-058 · CTA finale: chiama + form in 2 passi
- **Regola.** H2 4–8 parole con l'azione e il tempo; bottone chiama con numero; form in 2 passi: passo 1 domanda a
  tile (titolo ≤ 6 parole, 3–5 opzioni da 1–2 parole) + CAP; passo 2 nome e telefono con label e motivo; bottone che
  dice cosa ricevi; micro-copy ≤ 10 parole. Fuori orario: messaggio con l'ora del richiamo.
- **Perché funziona.** Primo passo facile (foot-in-the-door, IP-041, AF-020, FC-009); telefono come unico campo
  sensibile, chiesto per ultimo (AF-021); velocità di risposta promessa e mantenuta (RC-024, RC-025).
- **Come si scrive.** Titolo con azione e tempo. Il passo 1 chiede una cosa che il cliente sa rispondere senza pensare (tipo di problema) con opzioni a tap; il passo 2 chiede nome e telefono spiegando perché. Il bottone dice cosa ricevi; scrivi in anticipo il messaggio di conferma e quello fuori orario.
- **Template.** FX-138 (titoli degli step), FX-061, FX-063 (errori inline), FX-064, FX-066, FX-144 (follow-up
  immediato), FX-146. `esempio nostro`:
  1. Passo 1 "Che problema hai?" · (Perdita) (Scarico) (Caldaia) (Altro) · "CAP" · [Continua →]
  2. Passo 2 "Dove ti richiamiamo?" · "Nome" · "Telefono (solo per il preventivo)" · [Ricevi il preventivo]
  3. Fuori orario: "Siamo chiusi, ma il messaggio ci arriva. Ti richiamiamo domattina alle 8."
- **Esempi reali.** Componente "Form multi-step" e "Click-to-call" del blueprint.
- **In italiano.** Errore telefono: "Manca una cifra: controlla il numero" (non "Formato non valido").
- **Evidenza.** PRACTITIONER (FC-009, MO-014); CONVENZIONE (RC-024).
- **Errori comuni.** Form con email obbligatoria; promessa di richiamata che non si rispetta.
- **Collegamenti.** IP-041, AF-020, AF-021, RC-024, RC-025, PC-028; FC-009, FC-012, MO-012, MO-014, PS-011, PS-012;
  elementi `multi-step-form`, `closing-cta`, `sticky-cta`; CT-010, CT-012.
- **Fonti.** Blueprint locale.

### SX-059 · Footer NAP
- **Regola.** Nome, indirizzo, telefono identici al profilo Google; P.IVA; orari; email. Nessuno slogan.
- **Perché funziona.** Coerenza dei dati aziendali = fiducia e segnale di realtà (AU-009, AU-010); dati identici al
  profilo aiutano anche la ricerca locale.
- **Come si scrive.** Copia i dati esattamente come compaiono nel profilo Google (stessa grafia, stesso numero). Aggiungi P.IVA, orari reali e un'email; telefono cliccabile.
- **Template.** FX-070, FX-120. `esempio nostro`:
  1. "[Ditta] di Marco [Cognome] · Via [indirizzo], Bologna · 051 [numero] · P.IVA [numero] · Lun–Sab 8–20, urgenze anche la domenica"
- **Esempi reali.** Specifica del blueprint, sezione 10.
- **In italiano.** Numero di rete fissa con prefisso: in alcuni settori è percepito più affidabile del cellulare.
- **Evidenza.** CONVENZIONE (AU-009).
- **Errori comuni.** Indirizzo diverso dal profilo Google; solo cellulare senza nome.
- **Collegamenti.** AU-009, AU-010; FI-005.
- **Fonti.** Blueprint locale.

## Pagina d'esempio completa (esempio nostro)

**Attività inventata**: *Idraulica Bolognina*, due idraulici a Bologna (persone inventate: Marco e Luca). Prezzi,
rating, numero di recensioni, telefono e abilitazioni tra parentesi quadre sono segnaposto. Circa 600 parole,
pagina corta e mobile-first.

**Barra di stato**: 🟢 Aperti ora · in città entro 90 minuti (dinamica: fuori orario "Chiusi · ti richiamiamo alle 8")

**1 · Hero**
- Header: Idraulica Bolognina · ☎ 051 [numero]
- Rating: ★★★★★ [4,9] su Google · [N] recensioni
- Headline: Idraulico a Bologna, da te entro 90 minuti, prezzo detto prima
- ✓ Prezzo al telefono, prima di partire
- ✓ Nessun costo di uscita in città se facciamo il lavoro
- ✓ Garanzia 2 anni sul lavoro
- CTA: [☎ Chiama ora] · [Richiedi preventivo]
- Micro-copy: Rispondiamo entro 10 minuti, dalle 8 alle 20
- Foto: Marco, idraulico dal 2006 [anno reale]
- Sticky mobile: [☎ Chiama] [WhatsApp]

**2 · Servizi**
- Sblocco scarico · lavandino, doccia, WC · da [79 €]
- Perdite d'acqua · ricerca e riparazione · da [N] €
- Rubinetti e sanitari · sostituzione e montaggio · da [N] €, pezzo escluso
- Caldaie · manutenzione e sostituzione · da [N] €
- Scaldabagno · sostituzione in giornata · da [N] €
- Bagno completo · rifacimento impianto · preventivo dopo sopralluogo gratuito
- Il prezzo cambia con il pezzo da sostituire e l'orario. Te lo diciamo al telefono, prima di partire.

**3 · Come funziona**
- 1. Chiami o scrivi su WhatsApp: rispondiamo entro 10 minuti.
- 2. Ti diciamo il prezzo al telefono, o dopo una foto del problema.
- 3. Arriviamo, facciamo il lavoro, paghi alla fine anche con carta o bancomat.

**4 · Recensioni**
- Titolo: [4,9] su Google · [N] recensioni
- [6 recensioni reali con nome, data, stelle, link al profilo]
- Esempio di risposta: Grazie, Paola. Lo scarico della cucina era chiuso da un tappo di grasso vecchio: con un lavaggio una volta l'anno non dovrebbe ripresentarsi. A presto, Marco.
- Link: Leggi tutte le recensioni su Google →

**5 · Zone**
- Dove arriviamo: Bologna città (Bolognina, Navile, San Donato, Santo Stefano, Saragozza, Porto, Savena), San Lazzaro, Casalecchio, Castel Maggiore, Granarolo, Zola Predosa.
- In città entro 90 minuti. Nei comuni della prima cintura entro 2 ore. Oltre, chiamaci e ti diciamo.

**6 · Prima e dopo**
- Bagno in Bolognina, perdita sotto il piatto doccia. 3 ore, piastrelle salvate. [foto reali]
- Scaldabagno di 15 anni sostituito in giornata, San Lazzaro. [foto reali]
- Scarico della cucina sbloccato senza rompere il muro, Navile. [foto reali]

**7 · Chi siamo**
- Siamo Marco e Luca, idraulici a Bologna dal [anno]. [abilitazione/iscrizione verificabile]. Lavoriamo in due, sempre noi: chi ti risponde al telefono è chi viene a casa tua. Il furgone bianco con la scritta blu è il nostro.
- Firma: Marco [Cognome], titolare

**8 · FAQ**
- Quanto costa l'uscita? — In città niente, se facciamo il lavoro. Se decidi di non farlo, [N] €.
- Venite anche la domenica? — Per le urgenze sì, con una maggiorazione di [N] € che ti diciamo al telefono.
- Nel frattempo cosa faccio? — Chiudi il rubinetto generale, di solito vicino al contatore. Se non lo trovi, chiamaci e ti guidiamo.
- Fate fattura? — Sempre. Se il lavoro rientra in un bonus edilizio, ti diamo la documentazione che serve al tuo commercialista.
- Che garanzia date? — 2 anni sul lavoro. I pezzi hanno la garanzia del produttore, di solito [N] anni.
- Come si paga? — A fine lavoro: contanti, carta, bancomat o bonifico.

**9 · CTA finale**
- H2: Chiamaci adesso, ti diciamo il prezzo subito
- [☎ Chiama 051 [numero]]
- oppure il form: Che problema hai? (Perdita) (Scarico) (Caldaia) (Altro) · CAP [ ] · [Continua →]
- Passo 2: Dove ti richiamiamo? · Nome · Telefono (solo per il preventivo) · [Ricevi il preventivo]
- Micro-copy: Nessuno spam. Ti chiamiamo solo per il preventivo.
- Conferma: Ricevuto. Ti chiamiamo entro 10 minuti dal numero 051 [numero]. Se è un'urgenza, chiudi il rubinetto generale.

**10 · Footer**
- Idraulica Bolognina di Marco [Cognome] · Via [indirizzo], Bologna · 051 [numero] · P.IVA [numero]
- Lun–Sab 8–20 · urgenze anche la domenica · [email]
