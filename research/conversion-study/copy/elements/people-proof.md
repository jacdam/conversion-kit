# Elementi · Prova dalle persone (EL-007…EL-012)

Copy degli elementi della famiglia `people-proof` di `sites/conversion-library/`: testimonial, storie, video, casi
studio, contatori di persone, prima/dopo. Qui il materiale grezzo è del cliente (citazioni, numeri, foto); il copy nostro è
la scelta dell'estratto, il titolo, l'attribuzione, l'etichetta e la riga che lega la prova all'azione. Regole di
layout: `.github/skills/conversion-elements/references/people-proof.md` e `design/rules/social-proof-ui.md`. Segnaposto
copy: PF-007, PF-012 prova, CT-011 CTA, OB-017 obiezioni, RS-002 ricerca VOC, IT-017, IT-029 italiano.

Regola trasversale: **il numero va nel titolo, la persona nell'attribuzione, l'obiezione nella frase di mezzo**
(struttura obiezione → risultato, SP-035). Le citazioni si accorciano con "[…]", non si riscrivono.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Testimonial spostati accanto all'acquisto | +34% acquisti; più in basso nessun effetto rilevabile | riportato da VWO, [WikiJob](https://wingify.com/success-stories/wikijob/) |
| Testimonial con foto ricordati di più | p = 0,0035; fissazione media sul testo 1,06 s | riportato da CXL Institute, [Social proof eye-tracking](https://cxl.com/research-study/social-proof/) |
| "Person Page" con foto grande e citazione (Highrise) | +47% iscrizioni a pagamento; aggiungere informazioni sotto: oltre −22% | riportato da 37signals, [A/B testing part 3](https://signalvnoise.com/posts/2991-behind-the-scenes-ab-testing-part-3-final) |
| Nome del recensore come fattore di fiducia | 35% | riportato da BrightLocal, [Local Consumer Review Survey](https://www.brightlocal.com/research/local-consumer-review-survey/) |
| Non usa un'attività con meno di 20 recensioni | 47% | riportato da BrightLocal (stessa pagina) |
| Rimozione di contatori di condivisione quasi tutti a 0 | +11,9% clic su aggiungi al carrello | riportato da VWO, [Taloon](https://vwo.com/success-stories/taloon/) |
| Testimonial "di origine incerta" | 12 casi su 12 siti (Mathur 2019); 9 siti su 75 (CE 2022) | riportato dal riferimento `people-proof.md` (studio DP-002, DP-005) |

### EL-007 · Testimonial card (`testimonial-card`)
- **Regola.** Slot di testo e limiti:
  - **titolo-risultato** (l'estratto in grassetto): ≤ 60 caratteri, un risultato misurabile con unità e tempo
    (`Da 3 a 11 colloqui in 6 settimane.`). Scritto con le parole del cliente, scelto da noi.
  - **corpo**: 2–3 frasi, 25–50 parole: com'era prima (obiezione o situazione) → cosa ha fatto → cosa è cambiato.
  - **attribuzione**: nome e cognome (o iniziale), ruolo/segmento, città o azienda, ≤ 55 caratteri; eventuale data.
  - **etichetta d'obiezione** (varianti objection, trio): la domanda che il visitatore si fa, ≤ 30 caratteri, tra
    virgolette (`"Vale 490 €?"`) o come etichetta (`Il dubbio` / `Com'è andata`).
  - **selettore di segmento** (variante segment): `La mia pelle è` + opzioni ≤ 12 caratteri.
  - **titolo di riga** (snap-row): ≤ 40 caratteri, chi sono (`Ciclisti ai primi 100 km`).
  - **sotto la CTA** (under-cta): titolo-risultato ≤ 55 caratteri + attribuzione su una riga.
- **Perché funziona.** Nome, foto e ruolo rendono la prova attribuibile (SP-055); il risultato specifico pesa più della
  lode (SP-035, CP-076, CP-026); il segmento visibile attiva la somiglianza (SP-039). La posizione vicino all'azione è dove
  si vede l'effetto (+34% WikiJob; SP-027).
- **Come si scrive.** 1) Raccogli con l'intervista a 5 domande (FX-094): dubbio prima, cosa hai provato, cosa è cambiato, in
  quanto tempo, a chi lo consiglieresti. 2) Estrai la frase con numero + tempo: diventa il titolo (FX-096). 3) Corpo nella
  struttura prima-dopo-risultato (FX-095) o obiezione-risultato (FX-105). 4) Attribuzione FX-097. 5) Per ogni CTA ripetuta
  nella pagina un testimonial diverso che smonta l'obiezione di quel punto: prezzo vicino al prezzo, tempo vicino al
  form, fiducia vicino alla garanzia.
- **Template.**
  - titolo-risultato: `Da [prima] a [dopo] in [tempo].` · `[Risultato] senza [sacrificio temuto].` · `Si è ripagato con il primo [cliente/ordine].` · `[Numero] [unità] in meno ogni [periodo].` (`esempio nostro`)
  - corpo obiezione → risultato: `Temevo che [obiezione nelle sue parole]. Invece [cosa è successo, con un dettaglio]. Oggi [risultato].` (`esempio nostro`)
  - esempio: `Avevo mandato 140 candidature con un CV che nessuno leggeva. L'abbiamo riscritto intorno a due progetti e ho cambiato il modo di presentarmi. In sei settimane: 11 colloqui.` (`esempio nostro`)
  - attribuzione: `Marta Conti · paziente di fisioterapia da marzo` · `Hannah B., copywriter freelance, Bologna` · `Jonas Berg, Head of Growth, Pillo` (`esempio nostro`)
  - etichette trio: `"Vale 490 €?"` · `"Ho poco tempo"` · `"Funziona nel mio settore?"` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: citazione editoriale con il risultato in corsivo, nessun invito.
    - media: card classica risultato + corpo + attribuzione, accanto al prezzo.
    - alta: micro-prova incollata alla CTA (`Tornata a correre 10 km dopo 7 settimane, senza tutore.`) e una card nel
      riepilogo del checkout sopra il totale.
    - `DP` testimonial inventati, volti stock spacciati per clienti, stessa citazione su prodotti diversi, risultato
      eccezionale presentato come tipico. Effetto: sfrutta SP-055 e SP-039; backfire: sono "testimonial di origine
      incerta" censiti da Mathur 2019 e dalla CE 2022 (DP-002, DP-005) e, una volta riconosciuti, abbassano la fiducia in
      tutta la pagina (AU-030).
- **Esempi reali.** WikiJob: gli stessi testimonial spostati accanto all'acquisto, +34% acquisti (riportato da VWO).
- **In italiano.** L'italiano scritto tende alla lode generica ("Professionalità e cortesia"): chiedi sempre il numero e il
  tempo nell'intervista, perché spontaneamente non arriva IT-029, RS-009. Virgolette basse «» nei testi editoriali, alte "" sul
  web vanno bene: scegli una convenzione per sito. Il ruolo in inglese (Head of Growth) resta se è il titolo reale.
- **Evidenza.** PRACTITIONER: +34% (riportato da VWO WikiJob); p = 0,0035 e 1,06 s (riportato da CXL); 35% nome del
  recensore (riportato da BrightLocal 2026). CONVENZIONE sulla struttura obiezione → risultato (SP-035, grado C).
- **Errori comuni.** Titolo "Servizio eccellente!"; attribuzione "Marco, cliente"; testimonial tutti in fondo alla pagina;
  stessa card ripetuta sotto ogni CTA; citazione riscritta in tono di marketing.
- **Collegamenti.** SP-055, SP-035, SP-039, SP-027, SP-043, AU-030, CP-076, CP-026, DP-002, DP-005; design SP-007 (design),
  SP-008 (design), CTA-012; FX-094, FX-095, FX-096, FX-097, FX-105; PF-006, PF-007, PF-012, OB-017, RS-004, IT-017; elementi `featured-testimonial`,
  `pricing-tiers`, `primary-button`, `review-wall`.
- **Fonti.** VWO *WikiJob*; CXL Institute *Social proof*; BrightLocal.

### EL-008 · Featured testimonial (`featured-testimonial`)
- **Regola.** Slot di testo e limiti:
  - **citazione grande**: 15–35 parole (≤ 200 caratteri), una situazione di partenza + un risultato con numero o immagine
    concreta. È la headline della sezione.
  - **numero estratto** (varianti pull-number, before-after-quote, dark-band): ≤ 8 caratteri (`3,4×`, `84.000 €`) + etichetta
    ≤ 30 caratteri (`richieste di demo in 90 giorni`).
  - **attribuzione**: nome completo, età o ruolo, città/azienda, contesto (`trattato per dolore cervicale`), ≤ 70 caratteri.
  - **etichetta di sezione** (editoriale, DR boxed): ≤ 30 caratteri (`Storia di una studentessa`, `Cliente — Casa Rovere, Lago di Como`).
  - **corpo della storia** (DR boxed): 80–180 parole in prima persona.
  - **CTA sotto**: verbo + oggetto (FX-053) + micro-copy (FX-058).
  - **tab di segmento** (segment-rotation): ≤ 18 caratteri ciascuno (`Studio dentistico`).
- **Perché funziona.** Un volto e una storia singola trasportano più dei dati aggregati (EM-001, EM-002, EM-003); il volto
  aumenta la fiducia percepita (SP-043). Il test Highrise mostra che la pagina-persona vince e che aggiungere testo sotto
  la indebolisce: la citazione deve bastare da sola.
- **Come si scrive.** 1) Scegli il cliente più simile al visitatore principale, non il più famoso. 2) Citazione in due tempi:
  prima (dolore concreto) → dopo (risultato con numero). 3) Il numero, se c'è, va staccato e ingrandito. 4) Attribuzione con
  un dettaglio che rende la persona verificabile. 5) Subito sotto la CTA: niente altro testo in mezzo.
- **Template.**
  - citazione: `"Perdevo [N] [cose] a settimana [dove]. Ora [nuovo stato], e l'anno scorso abbiamo chiuso [cifra] in più."` (`esempio nostro`)
  - citazione salute/servizio alla persona: `"Due sedute e ho dormito tutta la notte per la prima volta dall'incidente."` (`esempio nostro`)
  - numero + etichetta: `3,4× · richieste di demo in 90 giorni` · `Settimana 3 · si è ripagato` (`esempio nostro`)
  - attribuzione: `Gareth L., 52 anni · Cardiff · trattato per dolore cervicale` · `Owen Patel, IT manager, Marlow & Finch` (`esempio nostro`)
  - titolo DR boxed: `"Ho venduto le prime 40 stampe in 19 giorni, da un profilo con 600 follower."` (`esempio nostro`; FX-011)
  - Varianti per livello di pressione:
    - bassa: impaginato editoriale, citazione in serif, nessuna CTA nella sezione (brand premium, architettura, hotel).
    - media: Person Page con foto a metà, citazione e CTA sotto (pattern Highrise).
    - alta: box DR con headline-citazione, storia lunga, risultato in grassetto e CTA con scadenza reale (FX-083), o banda
      scura subito prima dei prezzi con "si è ripagato alla settimana 3".
    - `DP` attore pagato o modello stock presentato come cliente; risultato eccezionale senza "risultati non tipici".
      Effetto: stesso meccanismo della persona identificabile (EM-003); backfire: testimonial ingannevole, e se il volto
      viene riconosciuto in una banca immagini la pagina perde credibilità intera (AU-030).
- **Esempi reali.** 37signals, Highrise 2010: la "Person Page" con grande foto del cliente e citazione ha fatto +47%
  iscrizioni a pagamento rispetto alla pagina lunga, che a sua volta aveva vinto del +37,5%; aggiungere informazioni sotto
  ha perso oltre il 22% (riportato da 37signals, Signal v. Noise).
- **In italiano.** La citazione in italiano si allunga: oltre 35 parole spezza in due frasi brevi, non togliere il numero.
  Nei servizi sanitari evita promesse di guarigione in bocca al testimonial; usa il risultato funzionale ("ho ripreso a
  guidare") IT-008. Età e città sono normali in Italia nelle storie di trasformazione; nel B2B si usa ruolo + azienda.
- **Evidenza.** PRACTITIONER: +47% e −22% (riportato da 37signals); p = 0,0035 (riportato da CXL). FORTE sul meccanismo della
  vittima identificabile e del trasporto narrativo (EM-003, EM-001, grado A).
- **Errori comuni.** Citazione lunga e senza numero; cliente famoso ma diverso dal visitatore; testo esplicativo tra
  citazione e CTA; foto stock.
- **Collegamenti.** SP-055, SP-043, EM-003, EM-002, EM-001, AU-030, CP-076; design SP-009 (design), SP-007 (design),
  SP-008 (design); FX-011, FX-053, FX-058, FX-083, FX-095, FX-096, FX-097; PF-010, PF-011, CT-011, IT-017; elementi `hero`, `testimonial-card`,
  `pricing-tiers`, `lead-form`.
- **Fonti.** 37signals *Behind the scenes: A/B testing part 3*; CXL Institute *Social proof*.

### EL-009 · Video testimonial (`video-testimonial`)
- **Regola.** Slot di testo e limiti:
  - **riga-risultato sotto il poster**: ≤ 70 caratteri, la frase più forte del video tra virgolette.
  - **attribuzione**: nome, lavoro o età, città, ≤ 55 caratteri.
  - **durata + sottotitoli**: `0:48 · Sottotitoli`.
  - **titolo del video** (VSL, lazy-player): ≤ 70 caratteri, chi + cosa ha ottenuto (`Guarda come Lucia ha riempito il corso del martedì`).
  - **sotto-titolo** (VSL): ≤ 90 caratteri con il risultato numerico.
  - **capitoli** (montage): nome + risultato ≤ 32 caratteri ciascuno.
  - **trascrizione**: etichetta `Leggi la trascrizione`.
  - **pulsanti**: `Guarda con l'audio · 0:58`, `Pausa`.
  - **intro della striscia** (inline-strip): ≤ 22 caratteri (`Senti i clienti:`).
- **Perché funziona.** Volto e voce rendono la prova difficile da falsificare e trasportano (SP-026, EM-001, SP-043). La
  riga scritta sotto il poster lavora anche per chi non preme play: la maggior parte non lo fa sotto la piega (Wistia).
- **Come si scrive.** 1) Il video si apre sul risultato, non sul nome ("Ho finito di pagare i debiti in 22 mesi…").
  2) La stessa frase va sotto il poster tra virgolette. 3) La durata è sempre visibile e sotto i 90 secondi per i clip.
  4) Sottotitoli sempre, trascrizione per chi legge. 5) Capitoli con il risultato, non con il nome soltanto.
- **Template.**
  - riga-risultato: `"Zero debiti in 22 mesi, senza rinunciare alla palestra né al calcetto dei bambini."` · `"Sento di nuovo mia nipote al telefono."` (`esempio nostro`)
  - titolo VSL: `Guarda come [nome] ha [risultato] in [tempo]` · `[Nome] spiega come è passata da [prima] a [dopo]` (`esempio nostro`)
  - capitoli: `0:00 Giovanni · primo sito da freelance, 1.800 €` · `0:10 Inés · assunta come junior a 38 anni` (`esempio nostro`)
  - inline-strip sotto CTA: `Ascolta i clienti: 0:34 · 0:41 · 0:29` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: griglia di tre clip con riga-risultato, in metà pagina.
    - media: card poster + estratto accanto al form.
    - alta: VSL nel primo schermo con titolo-risultato e CTA subito sotto il player.
    - `DP` montaggio di clienti attori o di risultati non tipici senza indicazione. Effetto e backfire come EL-008.
- **Esempi reali.** Wistia (95.000 pagine): il play rate cala molto sotto la piega e rende meglio tra 401 e 600 px di
  larghezza (riportato dal riferimento `people-proof.md`, che cita Wistia).
- **In italiano.** "Sottotitoli" e non "CC"; i video in inglese per pubblico italiano vanno sottotitolati in italiano IT-022.
  "Guarda il video" è debole: metti chi e cosa nel titolo.
- **Evidenza.** CONVENZIONE: nessun test controllato verificato sui video testimonial (SP-010). Indiretti: p = 0,0035 per le
  foto (riportato da CXL); 73% considera foto e video dei clienti (riportato da PowerReviews 2023).
- **Errori comuni.** Poster con logo invece che volto; nessuna riga scritta; video che parte con 20 secondi di
  presentazione; autoplay con audio.
- **Collegamenti.** SP-026, SP-025, SP-055, EM-001, SP-043; design SP-010 (design), IC-007, IC-008; FX-095, FX-096, FX-097;
  PF-010, PF-027, IT-035; elementi `featured-testimonial`, `photo-reviews`, `hero`.
- **Fonti.** CXL Institute *Social proof*; Wyzowl *Video marketing statistics* (non specifico per testimonial).

### EL-010 · Case study block (`case-study`)
- **Regola.** Slot di testo e limiti:
  - **cliente + contesto**: nome, settore, dimensione, anno, ≤ 55 caratteri (`Brasa Coffee · torrefazione · 38 persone · 2025`).
  - **metrica principale**: ≤ 8 caratteri (`+223%`, `4 → 1,5`) + unità ≤ 28 caratteri + base e periodo ≤ 50 caratteri
    (`da 22 a 71 al mese · gen–giu 2026`).
  - **sfida → soluzione → risultato** (variante csr): un blocco ciascuno, 15–35 parole.
  - **2 righe di contesto** (metric-card): ≤ 160 caratteri.
  - **citazione del referente** (quote-led): ≤ 40 parole + nome, ruolo, azienda.
  - **filtro settore**: ≤ 16 caratteri per voce.
  - **striscia home**: cliente + metrica + periodo, ≤ 45 caratteri per voce.
  - **intestazione tabella**: `Cliente · Metrica · Prima · Dopo · Periodo` + nota `(approvato dai clienti)`.
  - **link**: `Leggi il caso completo` / `Com'è andata, passo per passo`.
- **Perché funziona.** I numeri precisi sono giudicati meno stime e più credibili (AU-013; Schindler & Yalch 2006 riportato
  dal riferimento), la base e il periodo li rendono verificabili (AU-014), il settore filtrabile dà a ogni visitatore un
  caso simile (SP-039). Sfida-soluzione-risultato è un prima-dopo-ponte (EM-009).
- **Come si scrive.** 1) Una metrica, quella che il compratore usa per decidere (lead, ore, euro, giorni). 2) Sempre base
  ("da 22 a 71") e periodo: una percentuale da sola sembra gonfiata. 3) Numeri non tondi se sono veri (`+38%`, non `+40%`).
  4) La sfida con un costo concreto ("46.000 € l'anno in software"). 5) Il risultato con un dettaglio che solo chi c'era
  sa. Formula a 4 blocchi: FX-098; statistica di risultato: FX-107.
- **Template.**
  - metrica: `+223% contatti organici · da 22 a 71 al mese · gen–giu 2026` · `−61% fatture in ritardo in 3 mesi` · `Da 0 a 14.000 € di MRR in 9 mesi` (`esempio nostro`)
  - sfida: `[Costo o sintomo concreto], e nessuno sapeva [cosa].` → soluzione: `Abbiamo [azione 1], [azione 2] e [azione 3] in [tempo].` → risultato: `[Metrica prima → dopo], [beneficio secondario].` (`esempio nostro`)
  - striscia home: `Edilizia Hale · +38% preventivi in 3 mesi` · `Vela Fisio · 81% posti prenotati online` (`esempio nostro`)
  - titolo split: `Un ampliamento di 24 m², finito in 9 settimane e 3.400 € sotto preventivo` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: tabella densa di risultati approvati dai clienti.
    - media: card metrica + contesto + link al caso.
    - alta: caso guidato dalla citazione con metrica in badge e CTA entro 16–32 px (`Chiedi lo stesso audit`).
    - `DP` metrica senza base né periodo, cherry-picking del cliente migliore come "risultato medio", "+300%" su una base di 3.
      Effetto: impressiona chi scansiona; backfire: chi valuta (B2B, alto scrutinio) chiede la base e perde fiducia (AU-014,
      SC-038 sullo scrutinio sotto pressione).
- **Esempi reali.** NN/g raccomanda di mostrare foto del servizio "di tutte le fasi, non solo del risultato finale"
  (riportato dal riferimento, NN/g *Trustworthiness in Web Design*).
- **In italiano.** Separatore delle migliaia con il punto, simbolo € dopo il numero con spazio (`3.400 €`) nei testi
  italiani IT-019, IT-023. "Case study" è accettato nel B2B, "caso cliente" o "com'è andata" più caldo nei servizi locali.
  I mesi abbreviati senza punto: `gen–giu`.
- **Evidenza.** CONVENZIONE: nessun test di conversione verificato sui blocchi case study (SP-018). FORTE/ricerca sui numeri
  precisi più credibili (AU-013, grado B; Schindler & Yalch 2006 riportato dal riferimento).
- **Errori comuni.** Metrica di vanità (follower, visualizzazioni) invece di quella d'acquisto; numero senza base; testo
  "abbiamo implementato una strategia omnicanale"; nessun link al caso completo.
- **Collegamenti.** SP-034, AU-016, AU-013, AU-014, SP-039, EM-009, SC-038; design SP-018 (design), SP-007 (design), CTA-012;
  FX-098, FX-107, FX-015; PF-013, PF-014, PF-015, BN-005, BN-024, IT-022; elementi `before-after`, `stat-counter`, `logo-bar`, `closing-cta`.
- **Fonti.** NN/g *Trustworthiness in Web Design*; Stanford *Guidelines for Web Credibility*.

### EL-011 · Avatar stack counter (`avatar-counter`)
- **Regola.** Slot di testo e limiti:
  - **conteggio**: numero reale in grassetto, arrotondato per difetto a una soglia leggibile (`12.400+`, non `12.437`
    se si aggiorna; numero esatto se è un dato puntuale datato).
  - **chi sono**: sostantivo di categoria ≤ 30 caratteri (`product designer`, `copywriter freelance iscritti`).
  - **verbo/contesto** (prima o dopo il numero): ≤ 22 caratteri (`Usato da`, `Unisciti a`, `già in lista d'attesa`).
  - **riferimento noto** (variante email): ≤ 45 caratteri (`anche team di [azienda nota] e [azienda nota]`), solo se vero.
  - **dinamica** (variante weekly): `+386 questa settimana · aggiornato dom 9:00`.
  - **norma locale** (local-norm): professione + paese/città ≤ 45 caratteri (`2.300 architetti in Italia`).
  - **frase inline**: il contatore dentro una frase ≤ 140 caratteri.
  Riga intera ≤ 60 caratteri, a 8–16 px dal campo o dal bottone.
- **Perché funziona.** Norma descrittiva: "tanti come te lo fanno" (SP-003, grado A), più forte quando è locale e di gruppo
  (SP-004); il segmento nominato aggiunge somiglianza (SP-039). La dinamica "+N questa settimana" è una norma in crescita.
  Sotto un form riduce il rischio percepito dell'iscrizione (SP-038).
- **Come si scrive.** 1) Mostralo solo sopra una soglia credibile per la categoria (SP-031: i numeri bassi respingono;
  il 47% non usa attività con meno di 20 recensioni). 2) Nomina la categoria più stretta che regge il numero
  ("product designer" batte "persone"). 3) Se il numero è piccolo, usa la norma locale o professionale. 4) Data o
  frequenza dell'aggiornamento se dici "questa settimana". Formula: FX-100.
- **Template.**
  - classico: `Usato da 12.400+ product designer` · `6.200+ copywriter freelance iscritti · 4,8 da 1.930 recensioni` (`esempio nostro`)
  - sotto l'email: `Unisciti a 18.600 growth marketer, anche di [azienda nota] e [azienda nota]` (`esempio nostro`)
  - eyebrow: `3.100 studi indipendenti pubblicano con Patchwork →` (`esempio nostro`)
  - dinamico: `4.218 runner in lista d'attesa · +386 questa settimana · aggiornato dom 9:00` (`esempio nostro`)
  - norma locale: `2.300 architetti in Italia lo usano già, da Milano a Napoli` (`esempio nostro`)
  - inline: `Il nostro gestionale lo usano già 840 studi di fisioterapia in Italia, dallo studio con una stanza alle catene con 12 sedi.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: contatore in frase, dentro il testo.
    - media: volti + numero + categoria sotto il campo email.
    - alta: numero grande centrato o "+N questa settimana" accanto al bottone.
    - `DP` contatore "live" casuale: `48.912 persone si sono iscritte oggi!` che riparte a ogni ricarica, con volti
      duplicati. Effetto: imita la norma descrittiva; backfire: Mathur 2019 ha trovato 29 messaggi di attività ingannevoli su
      20 siti con numeri casuali o fissi (riportato dal riferimento; DP-013), e un numero che non cambia o cambia troppo si nota.
- **Esempi reali.** Taloon: togliere bottoni di condivisione che mostravano quasi sempre 0 ha portato +11,9% di clic su
  aggiungi al carrello (riportato da VWO): la prova sociale bassa danneggia. Goldstein, Cialdini & Griskevicius 2008: la
  norma descrittiva batte l'appello standard e rende di più quando è "provinciale" (gli ospiti di questa stanza).
- **In italiano.** Plurali di parole inglesi invariati: `designer`, `runner`, `marketer`, mai `designers` IT-022. "Unisciti a"
  è standard; "Entra tra" è più caldo per community. Con il lei: `Si unisca a…` suona burocratico, preferisci la forma
  impersonale `Già 840 studi lo usano`.
- **Evidenza.** FORTE sulla norma descrittiva (SP-003, grado A); ricerca su norma provinciale (Goldstein et al. 2008, riportato
  dal riferimento; SP-004 nello studio con grado D sulla replicabilità). PRACTITIONER: +11,9% Taloon (riportato da VWO); 47%
  sotto 20 recensioni (riportato da BrightLocal 2026). Nessun A/B pubblico verificato sul formato "Unisciti a X+".
- **Errori comuni.** "Unisciti a migliaia di persone"; numero basso mostrato comunque; categoria troppo larga; avatar stock
  ripetuti; plurale inglese.
- **Collegamenti.** SP-038, SP-031, SP-032, SP-003, SP-004, SP-039, DP-013; design SP-012 (design), CTA-010, CTA-021; FX-100,
  FX-058; PF-018, PF-019, CT-011, IT-019; elementi `inline-capture`, `lead-form`, `popularity-line`, `stat-counter`.
- **Fonti.** Goldstein, Cialdini & Griskevicius 2008 (JCR); NN/g *Social proof in UX*; VWO *Taloon*.

### EL-012 · Before / after comparison (`before-after`)
- **Regola.** Slot di testo e limiti:
  - **etichette**: `Prima` / `Dopo` + data breve (`Prima · mar 2026`), ≤ 18 caratteri, fisse in alto a sinistra.
  - **titolo del risultato**: ≤ 55 caratteri, cosa è cambiato + tempo (`Patio recuperato in 2 giorni`).
  - **nota di metodo**: ≤ 110 caratteri, a 12–13 px sotto il confronto (`Stessa inquadratura, entrambe alle 11:00.`).
  - **attribuzione**: cliente, zona, data, ≤ 50 caratteri.
  - **metrica** (variante metric/dashboard): nome della metrica con base di misura (`LCP mobile, p75`) + valori prima/dopo + fonte del dato.
  - **intervallo tipico** (regulated, timeline): ≤ 120 caratteri (`Risultato tipico: 20–35 kg in più in 12 settimane`).
  - **blocco BAB in parole** (variante bab-copy): Prima 20–35 parole, Dopo 20–35 parole, Ponte 10–25 parole.
  - **galleria**: tipo di lavoro + zona + durata + data per ogni coppia.
- **Perché funziona.** Il prima-dopo è la forma visiva del BAB (EM-009, CP-035); la nota di metodo e l'intervallo tipico
  rendono il messaggio bilaterale, più credibile (AU-019, grado A); il numero preciso con base pesa più del generico
  (AU-013).
- **Come si scrive.** 1) Stessa inquadratura, stessa luce, e dillo. 2) Titolo con risultato + tempo. 3) Per salute, estetica,
  fitness: intervallo tipico e caratteristiche del caso (età, situazione di partenza). 4) Per il blocco BAB scritto: il
  "prima" è una scena con ora e oggetti ("Venerdì, 16:40. Tre fogli Excel aperti"), il "dopo" è la stessa scena cambiata,
  il ponte è il prodotto in una frase. Formula: FX-015, FX-035.
- **Template.**
  - etichette: `Prima · apr 2025` / `Dopo · set 2025` (`esempio nostro`)
  - titolo: `Da prato argilloso a giardino in ghiaia, 5 settimane di cantiere` · `Forno pulito a fondo · 2 h 40 min` (`esempio nostro`)
  - nota di metodo: `Stessa inquadratura, entrambe scattate alle 11:00. Foto della cliente.` (`esempio nostro`)
  - intervallo tipico: `Paziente: Giacomo, 34 anni, affollamento lieve. Durata tipica: 20–32 settimane.` (`esempio nostro`)
  - BAB: Prima `Venerdì, 16:40. Tre fogli Excel aperti, un fornitore in attesa e le buste paga da controllare. Esci alle 19.` → Dopo `Venerdì, 16:40. Le buste paga sono approvate da martedì e il fornitore è già pagato. Esci alle 17.` → Ponte `[Prodotto] fa i controlli mentre lavori.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: galleria di progetti con link al caso.
    - media: slider prima/dopo con titolo e nota di metodo.
    - alta: prima/dopo subito sopra la CTA che vende il risultato (`Chiedi un sopralluogo gratuito`).
    - `DP` foto con luce, angolo o ritocco diversi; risultato eccezionale senza intervallo tipico. Effetto: il salto visivo
      sembra più grande; backfire: chi confronta nota le differenze di luce e la prova si rovescia (AU-019).
- **Esempi reali.** NN/g (studio Singapore) raccomanda foto "di tutte le fasi del servizio, non solo del risultato finale";
  meta-analisi O'Keefe 1999: i messaggi bilaterali con confutazione sono più credibili (riportati dal riferimento).
- **In italiano.** "Prima/Dopo" senza articolo; mesi abbreviati minuscoli senza punto IT-020. Nei settori sanitari italiani la
  nota "i risultati possono variare" è attesa: scrivila con un intervallo, non come formula vuota.
- **Evidenza.** CONVENZIONE: nessun test di conversione verificato sui blocchi prima/dopo (SP-018). FORTE sui messaggi
  bilaterali (AU-019, O'Keefe 1999 riportato dal riferimento); 73% considera foto e video dei clienti (riportato da
  PowerReviews 2023).
- **Errori comuni.** Etichette assenti o al centro; nessuna data; nota in footer; "dopo" fotografato da professionista e
  "prima" con il telefono.
- **Collegamenti.** EM-009, CP-035, SP-034, SP-025, AU-019, AU-013; design SP-018 (design), IC-007; FX-015, FX-035, FX-095,
  FX-107; PF-014, PF-029, IT-019; elementi `case-study`, `photo-reviews`, `closing-cta`.
- **Fonti.** NN/g *Trustworthiness in Web Design*; Stanford *Guidelines for Web Credibility*.

## Miti e citazioni sbagliate

- "I video testimonial convertono X% in più dei testimonial scritti": nessun test controllato verificato (SP-010).
- "Più testimonial metti, meglio è": nel test Highrise aggiungere informazioni sotto la pagina-persona ha perso oltre il 22%
  (riportato da 37signals).
- "Un contatore alto aiuta sempre": un numero basso o a zero danneggia (Taloon +11,9% togliendo contatori a 0, riportato da VWO).
