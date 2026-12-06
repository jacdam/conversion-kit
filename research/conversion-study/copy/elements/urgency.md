# Elementi · Urgenza e scarsità (EL-024…EL-030)

Copy degli elementi della famiglia `urgency` di `sites/conversion-library/`: countdown, offerta a tempo, barra di annuncio,
stock, posti limitati, aumento di prezzo, stack di pressione stile Booking. Il copy qui decide tutto: lo stesso timer è
una scadenza credibile o un trucco a seconda di **motivo, data assoluta e cosa succede dopo**. Regola trasversale di
questa famiglia (US-002): ogni messaggio di urgenza dice **cosa** finisce, **quando** (data e ora assolute, con fuso se il
pubblico è internazionale), **perché** e **cosa succede dopo**. Le versioni `DP` sono catalogate con effetto e backfire.
Riferimento: `.github/skills/conversion-elements/references/urgency.md`, `design/rules/urgency-scarcity-ui.md`.
Segnaposto: OF-025, OF-026, OF-027 offerta, urgenza e scarsità in parole; CT-006 CTA; IT-025 italiano.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| CTA con countdown accanto | +147% (test singolo) | riportato da Marcus Taylor, [ConversionXL 2014 (archivio)](https://web.archive.org/web/20180201191155/https://conversionxl.com/blog/creating-urgency/) |
| Countdown su ~11.000 shop | 393 su 361 siti, 157 ingannevoli su 140 | riportato da Mathur et al., [Dark Patterns at Scale](https://arxiv.org/abs/1907.07032) |
| Stock basso: tecnica di pressione più diffusa | 632 casi su 581 siti, 17 ingannevoli (16 con decremento programmato) | riportato da Mathur et al. (stessa fonte) |
| Scarsità da offerta vs da domanda (esperienze) | δ = 0,60 contro 0,21 | riportato dal riferimento `urgency.md` (Barton et al. 2022, meta-analisi; SC-004) |
| Scarsità prima del carrello vs sconto | ~2,3× più efficace; a carrello pieno lo sconto è 11,4× più efficace | riportato dal riferimento (Luo, Lu & Li 2019, esperimento sul campo ISR) |
| Impegni CMA delle piattaforme di prenotazione | 6 siti a febbraio 2019, altri 25 a settembre 2019 | riportato da CMA, [Hotel booking sites to make major changes](https://www.gov.uk/government/news/hotel-booking-sites-to-make-major-changes-after-cma-probe) |

## Formule di tempo in italiano (valide per tutta la famiglia)

- Data assoluta: `domenica 30 novembre alle 23:59` (giorno della settimana minuscolo, ora 24 h, niente "pm").
- Fuso: `23:59 (ora italiana)` per pubblico italiano; `23:59 CET` per pubblico europeo misto.
- "Stasera a mezzanotte" è ambiguo (fine di oggi o di domani?): scrivi `oggi alle 23:59`.
- Unità del timer: `giorni · ore · min · sec`; etichette brevi `g · h · m · s` solo sotto 360 px.

### EL-024 · Countdown timer (`countdown`)
- **Regola.** Slot di testo e limiti:
  - **motivo + scadenza** (sopra il timer): ≤ 60 caratteri, cosa finisce + data assoluta (`Il prezzo fondatori finisce oggi alle 23:59`).
  - **etichette delle cifre**: `ore`, `min`, `sec` (o `giorni`).
  - **conseguenza** (sotto): ≤ 90 caratteri, cosa succede dopo (`Blocca 19 €/mese per sempre. Da domani 29 €.`).
  - **riga in linea** (inline-text): una frase ≤ 45 caratteri sotto il bottone (`I saldi finiscono oggi alle 23:59`).
  - **chiusura iscrizioni** (flip, hero): ≤ 70 caratteri con data e prossima edizione (`Le iscrizioni chiudono venerdì 21 novembre alle 18:00. La prossima edizione apre a maggio.`).
  - **finestra a barra** (time-bar): nome della finestra ≤ 28 caratteri + prezzo ora/poi.
  - **nel bottone** (pricing-card): seconda riga ≤ 35 caratteri (`Prezzo di lancio fino al 1° dicembre`).
  - **mono** (dev tool): `offerta_scade 2026-11-28 17:00 UTC`.
  - **stato a zero**: testo che sostituisce il timer (`Offerta chiusa. Il prezzo è ora 29 €/mese.`).
- **Perché funziona.** Una scadenza vera e breve accelera l'acquisto e riduce la ricerca di alternative (SC-012, SC-016);
  le decisioni si concentrano prima della chiusura (SC-013). Il motivo rende la scadenza credibile (CP-054, reason-why);
  la conseguenza trasforma il tempo in perdita concreta (CP-083).
- **Come si scrive.** 1) Nomina cosa finisce (prezzo, bonus, iscrizioni), non "l'offerta". 2) Data e ora assolute anche se
  c'è il timer: il timer da solo sembra un widget. 3) Il motivo in una frase (lancio, edizione, lotto, evento). 4) La
  conseguenza con il prezzo o la data successivi. 5) Prepara il testo dello stato a zero: è la prova che la scadenza era
  vera. Formule: FX-083 (scadenza reale con motivo), FX-122 (P.S. scadenza), FX-147 (email di chiusura).
- **Template.**
  - motivo + scadenza: `Il prezzo fondatori finisce oggi alle 23:59` · `Le iscrizioni all'edizione di primavera chiudono venerdì 21 novembre alle 18:00` · `Early bird: 72 ore, fino a giovedì alle 12:00` (`esempio nostro`)
  - conseguenza: `Blocca 19 €/mese per sempre. Da domani 29 €.` · `Poi 129 €. Stesso corso, stessi bonus esclusi.` · `La prossima edizione parte ad aprile.` (`esempio nostro`)
  - in linea: `I saldi finiscono oggi alle 23:59` · `Prezzo valido fino a domenica 23 novembre, 23:59` (`esempio nostro`)
  - webinar: `Giovedì 4 dicembre, 18:00 (ora italiana) · le iscrizioni chiudono all'inizio` (`esempio nostro`)
  - stato a zero: `Iscrizioni chiuse. Lascia l'email per la prossima edizione di aprile.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: riga di testo sotto il bottone, nessuna cifra.
    - media: blocco a cifre sopra la CTA con motivo e conseguenza.
    - alta: orologio grande come headline nelle ultime 48 ore di un lancio, ripetuto nella barra sticky (FX-150) e nel
      P.S. (FX-122).
    - `DP` timer evergreen che riparte: `Il tuo prezzo speciale è riservato per 15:00` che ricomincia a ogni ricarica, o
      offerta ancora attiva dopo lo zero. Effetto: sfrutta SC-013; backfire: 157 timer ingannevoli trovati da Mathur 2019
      (DP-010, US-003), chi ricarica lo vede ripartire e la credibilità di ogni scadenza futura cala (SC-036). Il countdown
      evergreen per singolo visitatore (SC-017, grado D) regge solo se la scadenza è una per persona, uguale in email e
      pagina, e dopo l'offerta sparisce davvero.
- **Esempi reali.** Marcus Taylor (ConversionXL 2014): timer in posizione fissa vicino alla CTA "worked best"; CTA con
  countdown accanto +147% in un singolo test; il test vincente univa tempo ("100 hours only") e quantità ("only 5,000
  packages") (riportato da ConversionXL, archivio).
- **In italiano.** "Ultime ore!" e "Affrettati!" sono da volantino; "Ultimo giorno" con la data regge IT-025. "Scade" per
  prezzi e codici, "chiudono" per iscrizioni. Il timer va accompagnato da "ore/min/sec" in italiano, non "hrs".
- **Evidenza.** PRACTITIONER: +147% (singolo test, riportato da Marcus Taylor); ricerca: le promozioni brevi accelerano
  l'acquisto (Aggarwal & Vaidyanathan 2003, riportato dal riferimento; SC-012 grado B). FORTE sulla diffusione dei falsi
  (Mathur 2019).
- **Errori comuni.** Timer senza data né motivo; timer lontano dal bottone; "Offerta a tempo limitato" senza tempo; nessun
  testo per lo stato a zero; "mezzanotte" ambigua.
- **Collegamenti.** SC-016, SC-012, SC-013, SC-043, SC-017, SC-036, DP-010, CP-054, CP-083, CP-084; design US-001, US-002, US-003,
  US-014, US-017; FX-083, FX-087, FX-122, FX-147, FX-150; OF-025, OF-026, CT-006, IT-020, IT-025; elementi `sticky-cta`, `limited-offer`,
  `price-increase`, `closing-cta`.
- **Fonti.** Marcus Taylor (ConversionXL 2014, archivio); Aggarwal & Vaidyanathan 2003; Mathur et al. 2019.

### EL-025 · Limited-time offer box (`limited-offer`)
- **Regola.** Slot di testo e limiti:
  - **occasione** (eyebrow): ≤ 20 caratteri (`Black Friday`, `Settimana di lancio`, `Bonus delle prime 72 ore`).
  - **offerta**: ≤ 50 caratteri, sconto o vantaggio + su cosa (`30% su tutte le coperte di lana Halden`).
  - **scadenza**: `Fino a domenica 30 novembre, 23:59`.
  - **prezzo di riferimento** (strike-card): `Prima 489 €, ora 389 €` + `Prezzo più basso degli ultimi 30 giorni: 489 €` + risparmio `Risparmi 100 €`.
  - **coupon**: valore + oggetto + codice monospazio + `Copia codice` + validità (`Valido fino al 7 dicembre, uno per cliente`).
  - **bonus a scadenza**: nome del bonus + cosa contiene ≤ 120 caratteri + valore + condizione di tempo (FX-078, SC-031).
  - **prezzo di lancio** (SaaS): prezzo ora / prezzo dal giorno X + `Iscriviti questa settimana e tieni 12 $ finché resti`.
  - **sconto a scaglioni**: `−30% fino a ven 21 nov · −20% dal 22 al 28 · −10% fino al 5 dic`, scaglione attivo marcato `Ora`.
  - **nota editoriale** (servizi premium): paragrafo di 30–50 parole con la finestra e il bonus.
  - **bundle**: riga del pacchetto con prezzo pieno barrato e nome della finestra.
  - **garanzia** sotto la CTA (US-016).
- **Perché funziona.** Il prezzo di riferimento barrato aumenta il risparmio percepito anche con sconti poco plausibili
  (PR-002, grado A; meta-analisi Krishna et al. 2002 riportata dal riferimento); la finestra breve accelera (SC-012); i
  codici e i bonus a scadenza aggiungono perdita (SC-044, SC-031). Scarsità + garanzia nello stesso blocco riduce lo
  scrutinio che la pressione provoca (US-016, SC-038).
- **Come si scrive.** Ordine: offerta → prezzo (riferimento + attuale) → scadenza → CTA → garanzia. 1) Il riferimento è un
  prezzo realmente praticato e lo dici ("prezzo più basso degli ultimi 30 giorni"). 2) Risparmio in euro sopra i 100 €, in
  percentuale sotto (regola del 100, PR-039). 3) La scadenza con motivo. 4) Il bonus ha un nome e un valore
  (FX-078). Formule: FX-075 (ancoraggio), FX-083, FX-078, FX-073 (nome dell'offerta).
- **Template.**
  - box stagionale: `Black Friday` / `30% su tutte le coperte di lana Halden` / `Fino a domenica 30 novembre, 23:59` / `Vedi le coperte` / `Reso gratuito entro 60 giorni` (`esempio nostro`)
  - prezzo barrato: `Prima 489 €, ora 389 € · Risparmi 100 € · Prezzo più basso degli ultimi 30 giorni: 489 € · L'offerta finisce lunedì 1 dicembre` (`esempio nostro`)
  - coupon: `15% sul primo ordine di tè sfuso` / `STEEP15` / `Copia codice` / `Valido fino al 7 dicembre, uno per cliente` (`esempio nostro`)
  - bonus: `Bonus per le prime 72 ore: due revisioni del portfolio dal vivo con Dana Ruiz. Due chiamate da 30 minuti su un tuo caso reale. Valore 300 €. Chiude giovedì alle 12:00.` (`esempio nostro`)
  - lancio SaaS: `Settimana di lancio · fino a venerdì 28 novembre` / `12 € a utente al mese · dal 29 novembre 18 €` / `Iscriviti questa settimana e tieni 12 € finché resti.` (`esempio nostro`)
  - editoriale: `Le famiglie che prenotano un ritratto di primavera entro il 15 dicembre ricevono l'album stampato in lino, di solito 240 €.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: nota editoriale con finestra e bonus.
    - media: box con offerta, scadenza, CTA e garanzia.
    - alta: sconto a scaglioni con lo scaglione attivo in evidenza + countdown + bonus a scadenza.
    - `DP` saldo permanente con riferimento mai praticato: `Solo oggi! −70% · 299 € 89 € · Compralo prima che finisca`, nessuna
      data, banner presente ogni giorno. Effetto: il riferimento gonfiato aumenta il risparmio percepito (PR-002);
      backfire: DP-034 (prezzo di riferimento fittizio, grado A) e DP-035 (saldo permanente); i clienti abituali imparano che
      il prezzo "pieno" non esiste e non comprano mai fuori saldo.
- **Esempi reali.** Inman & McAlister 1994 (dati coupon Nielsen): i riscatti hanno un secondo picco poco prima della
  scadenza (riportato dal riferimento). Impegni Booking.com alla CMA, par. 19–22: i prezzi a tempo devono scadere davvero e
  non tornare come la stessa offerta (riportato da CMA).
- **In italiano.** "Saldi" in Italia è un periodo stagionale definito; per promozioni fuori stagione usa "offerta" o
  "promozione" IT-025. "Prima/ora" è più naturale di "Era/Adesso". "Solo per oggi" va riservato a ciò che finisce oggi.
- **Evidenza.** FORTE sul prezzo di riferimento (PR-002, grado A; Krishna et al. 2002 riportato dal riferimento). Ricerca:
  promozioni brevi (Aggarwal & Vaidyanathan 2003); picco prima della scadenza (Inman & McAlister 1994). PRACTITIONER sui
  bonus a scadenza (SC-031, grado C).
- **Errori comuni.** "Offerta imperdibile" senza data; percentuale su prezzi bassi dove l'euro è più convincente o il
  contrario; bonus senza nome; due scadenze diverse sulla stessa pagina.
- **Collegamenti.** PR-002, PR-018, PR-039, SC-012, SC-044, SC-031, SC-038, DP-034, DP-035, CP-054; design US-010, US-016, US-002, US-014,
  PT-007; FX-073, FX-075, FX-078, FX-083, FX-087; OF-013, OF-025, OF-031, IT-023; elementi `countdown`, `price-display`, `guarantee`, `value-stack`.
- **Fonti.** Aggarwal & Vaidyanathan 2003; HBR *Mind Your Pricing Cues*; CMA *Hotel booking sites*.

### EL-026 · Announcement bar (`announcement-bar`)
- **Regola.** Slot di testo e limiti (una riga, 32–44 px):
  - **messaggio**: ≤ 70 caratteri su desktop, ≤ 45 su mobile; un'informazione sola.
  - **data**: dentro il messaggio o dopo `·`.
  - **link**: ≤ 20 caratteri, verbo + oggetto (`Vedi i saldi`, `Confronta i piani`, `Come funziona`).
  - **progresso spedizione**: importo esatto mancante (`Ti mancano 12 € per la spedizione gratuita`) e stato raggiunto
    (`La spedizione è gratuita`).
  - **taglio orario di consegna**: `Ordina entro 2 h 14 min per riceverlo domani con BRT`.
  - **evento**: `In diretta, 3 dic, 17:00:` + tema ≤ 50 caratteri + `Iscriviti gratis`.
  - **rotazione**: massimo 3 messaggi, ognuno autonomo.
  - **etichetta** (dismissible): `Novità` + messaggio + `Chiudi`.
  - **due parti** (offerta + garanzia): sinistra offerta, destra rassicurazione ≤ 35 caratteri ciascuna.
- **Perché funziona.** È lo spazio letto per primo ma soggetto a banner blindness (AT-005): funziona quando porta
  un'informazione utile e datata, la soglia di spedizione gratuita (RR-013, effetto prezzo zero), il taglio orario di
  consegna (SC-035) o un'urgenza di calendario (SC-045).
- **Come si scrive.** 1) Una cosa sola: offerta, spedizione, consegna, evento o garanzia. 2) Un numero o una data concreti.
  3) Link con oggetto. 4) Se ruota, ogni messaggio deve stare in piedi da solo. 5) Per la soglia di spedizione, l'importo
  esatto che manca, calcolato sul carrello. Formula: FX-149.
- **Template.**
  - offerta: `Black Friday: 25% su tutto fino a lunedì 1 dicembre · Vedi i saldi` (`esempio nostro`)
  - spedizione: `Ti mancano 12 € per la spedizione gratuita` → `La spedizione è gratuita` (`esempio nostro`)
  - consegna: `Ordina entro 2 h 14 min per riceverlo domani` (`esempio nostro`)
  - SaaS: `Novità · I piani annuali hanno 2 mesi gratis fino al 31 dicembre · Confronta i piani` (`esempio nostro`)
  - due parti: `Fino al 35% sui trolley · fino al 2 dicembre` | `Prova di 100 giorni · garanzia a vita` (`esempio nostro`)
  - premium: `Consegna express gratuita sopra i 150 € — Dettagli` (`esempio nostro`)
  - evento: `In diretta il 3 dicembre alle 17:00: come Ostra ha dimezzato l'onboarding · Iscriviti gratis` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: rassicurazione permanente (`Reso gratuito entro 30 giorni · Come funziona`).
    - media: offerta con data e link.
    - alta: offerta con countdown in linea (`Cyber Monday: 200 € su ogni materasso · finisce oggi alle 23:59 · 03:12:45`).
    - `DP` "I saldi finiscono stanotte" ogni notte, o countdown nella barra che riparte. Effetto: urgenza apparente; backfire:
      il visitatore di ritorno vede lo stesso messaggio, DP-010/DP-011.
- **Esempi reali.** Ridge e AG1 usano la barra in alto per offerta e inversione del rischio; la barra AG1 è alta 34 px nel
  colore della CTA (riportato dal riferimento, da `design/examples`). I numeri in homepage di Hello Bar ("83% more
  conversions", fino al 63% in meno di abbandoni) sono claim di vendor senza metodo (riportato dal riferimento, archivio Hello
  Bar dic 2023): non usarli come evidenza.
- **In italiano.** I corrieri italiani si nominano (BRT, GLS, Poste) come prova operativa IT-022. "Free shipping" non va mai
  lasciato in inglese. Simbolo € dopo la cifra.
- **Evidenza.** CONVENZIONE: nessun A/B verificato sulla barra in sé (US-009). Ricerca sul prezzo zero della spedizione (RR-013,
  grado B) e sull'urgenza di calendario (SC-045, grado B).
- **Errori comuni.** Tre informazioni in una riga; rotazione veloce senza pausa; messaggio uguale tutto l'anno ("Saldi!");
  link "Clicca qui".
- **Collegamenti.** AT-005, SC-012, RR-013, SC-035, SC-045, DP-010, DP-011; design US-009, US-001, US-010, ATF-004; FX-149, FX-083,
  FX-120; OF-015, OF-025, CT-008, IT-021; elementi `countdown`, `price-increase`, `benefit-strip`.
- **Fonti.** Hello Bar (archivio dic 2023); Aggarwal & Vaidyanathan 2003.

### EL-027 · Stock indicator (`stock-indicator`)
- **Regola.** Slot di testo e limiti:
  - **riga di stock** sopra il bottone: ≤ 30 caratteri, numero esatto sotto soglia (`Solo 3 disponibili`), nessun numero
    sopra soglia (`Disponibile`).
  - **badge su card**: ≤ 14 caratteri (`Ultimi 2`).
  - **stock + domanda** (demand): `4 rimasti di questa tostatura · 23 sacchetti venduti nelle ultime 24 ore`.
  - **lotto** (batch-bar): `41 su 200 tazze rimaste · 80% venduto` + motivo ≤ 100 caratteri (`Ogni lotto è una cottura in forno. Il lotto 08 è previsto per gennaio.`).
  - **per taglia**: `2 rimasti` / `Esaurito` sotto la taglia.
  - **a questo prezzo**: `Solo 3 a questo prezzo. I prossimi costano 509 €.`
  - **esaurito + avviso**: `Esaurito · riassortimento previsto la settimana dell'8 dicembre` + campo email + `Avvisami`.
  - **negozi**: nome negozio + distanza + `Disponibile` / `2 rimasti` / `Non disponibile`.
  - **riga operativa** sotto il bottone: spedizione e reso.
- **Perché funziona.** La scarsità di quantità batte quella di tempo sull'intenzione d'acquisto (SC-007), perché attiva la
  competizione; la scarsità da domanda dice anche "piace" (SC-006, esperimento dei biscotti SC-005). Il motivo della
  scarsità (lotto, cottura, stagione) la rende credibile e aggiunge valore percepito (SC-002).
- **Come si scrive.** 1) Soglia: mostra il numero solo sotto una soglia reale (es. ≤ 5). 2) Unità e variante precise
  ("in avena / M"). 3) Il motivo quando la scarsità è strutturale (piccola produzione). 4) Stato "esaurito" con data di
  riassortimento e avviso: trasforma il no in una lista. Formula: FX-086.
- **Template.**
  - PDP: `Solo 3 disponibili` · `Ultimi 2 in taglia 41` · `Solo 3 in Avena / M` (`esempio nostro`)
  - con domanda: `4 rimasti di questa tostatura · 23 sacchetti venduti nelle ultime 24 ore. Lotto unico Etiopia Guji, tostato lunedì. Il prossimo parte il 2 dicembre.` (`esempio nostro`)
  - lotto: `Lotto 07 · gres tornito a mano · 41 su 200 tazze rimaste` (`esempio nostro`)
  - prezzo: `Solo 3 a questo prezzo. I prossimi in grado A costano 509 €.` (`esempio nostro`)
  - esaurito: `Esaurito in quattro giorni nella 43. Riassortimento previsto la settimana dell'8 dicembre. Lascia l'email e ti scriviamo una volta sola.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: livello di disponibilità senza numero (`Disponibile` / `Pochi pezzi`).
    - media: numero esatto sotto soglia sopra il bottone.
    - alta: numero + domanda nelle ultime 24 ore + barra sticky mobile con `Solo 3 in Avena / M`.
    - `DP` decremento programmato: `Affrettati! Solo 9 rimasti` che scende ogni minuto e riparte a ogni ricarica (plugin
      Hurrify/Booster), o "Solo X rimasti" su quasi tutto il catalogo (caso 6pm.com). Effetto: CMA (Drossos et al. 2019,
      esperimento sul campo con oltre 1.000 utenti) ha misurato più clic su aggiungi al carrello con messaggi di bassa
      disponibilità e alta domanda (riportato dal riferimento); backfire: 16 dei 17 messaggi falsi di Mathur scendevano a
      orario fisso, si scoprono con una ricarica (DP-012) e lo stock-out percepito come falso respinge (SC-049).
- **Esempi reali.** Mathur 2019 (~53.000 schede, ~11.000 negozi): lo stock basso è la tecnica di pressione più comune, 632
  casi su 581 siti, 17 ingannevoli; 49 casi di "quantità limitate" senza numero (riportato da Mathur et al. e dal riferimento).
- **In italiano.** "Disponibili" concorda con il prodotto: `Solo 1 disponibile` / `Solo 3 disponibili` IT-025. "Ultimi pezzi"
  è comune nel retail fisico italiano e suona naturale; "Scorte limitate" senza numero sembra un trucco.
- **Evidenza.** Ricerca: quantità > tempo (Aggarwal, Jun & Huh 2011, SC-007 grado B); esperimento CMA (riportato dal
  riferimento). PRACTITIONER su soglie. FORTE sulla diffusione e i meccanismi dei falsi (Mathur 2019).
- **Errori comuni.** "Solo 3 rimasti!" con 300 a magazzino; numero su ogni prodotto; rosso su tutta la card; nessun avviso di
  riassortimento all'esaurimento.
- **Collegamenti.** SC-019, SC-007, SC-006, SC-005, SC-020, SC-002, SC-049, DP-012; design US-004, US-005, US-014, US-017; FX-086,
  FX-084; OF-027, IT-019; elementi `popularity-line`, `sticky-cta`, `limited-seats`, `pressure-stack`.
- **Fonti.** Mathur et al. 2019; Baymard *Badge UI*; Worchel, Lee & Adewole 1975.

### EL-028 · Limited seats and slots (`limited-seats`)
- **Regola.** Slot di testo e limiti:
  - **edizione + data**: ≤ 70 caratteri (`Edizione di gennaio · da lunedì 12 gennaio · 6 settimane · martedì 18:30`).
  - **contatore**: `14 posti su 30 rimasti` (numero + totale).
  - **motivo del limite**: ≤ 100 caratteri (`Massimo 30, così ogni progetto riceve un feedback scritto`).
  - **chiusura** secondaria: `Le iscrizioni chiudono il 9 gennaio`.
  - **sessioni webinar**: data + ora + `31 posti` / `Al completo`.
  - **calendario consulenze**: titolo con la capacità (`Prendo 2 progetti di brand al mese`) + `Primo inizio possibile: febbraio`.
  - **slot orari**: nome del professionista + durata + prezzo + orari.
  - **ultimi posti**: `Ultimi 3 posti` (solo sotto soglia).
  - **esaurito + lista d'attesa**: `Al completo · 30 posti su 30` + data della prossima apertura + `Entra in lista d'attesa`.
  - **su candidatura**: criteri espliciti (fatturato, ruolo) + `Candidati` + cosa succede dopo (`Rispondiamo entro 5 giorni`).
  - **nel bottone**: `Prenota un posto · 9 su 24 rimasti`.
- **Perché funziona.** La scarsità da offerta pesa più di quella da domanda per le esperienze (SC-004, δ 0,60 contro 0,21) e
  la quantità batte il tempo (SC-007). Il motivo del limite (qualità, attenzione individuale) trasforma la scarsità in
  promessa di servizio (SC-023, SC-025). Per offerte su candidatura, i criteri sono essi stessi qualificazione (SC-029,
  CP-079).
- **Come si scrive.** 1) Numero rimasto e totale. 2) Il motivo del limite in una frase che è anche un beneficio. 3) Data di
  inizio prima di quella di chiusura (la quantità è il segnale principale, US-011). 4) A zero: lista d'attesa con la data
  della prossima apertura. 5) Nei B2B e nei servizi ad alto rischio preferisci la capacità mensile al contatore (SC-040).
  Formula: FX-084.
- **Template.**
  - coorte: `Edizione di gennaio · da lunedì 12 gennaio · 6 settimane` / `14 posti su 30 rimasti` / `Massimo 30, così ogni progetto riceve un feedback scritto da me.` (`esempio nostro`)
  - capacità del consulente: `Prendo 2 progetti di brand al mese. Primo inizio possibile: febbraio.` (`esempio nostro`)
  - slot: `Prima valutazione con Tommaso Riva, fisioterapista · 45 min · 65 €` + `lun 17 · 8:00 · 12:30 · 17:15` (`esempio nostro`)
  - ultimi posti: `Ultimi 3 posti · formazione insegnanti yoga · Algarve · 4–24 aprile · gruppo di 18` (`esempio nostro`)
  - esaurito: `Al completo · 30 su 30. La prossima edizione apre le iscrizioni il 2 febbraio. Chi è in lista le riceve 48 ore prima.` (`esempio nostro`)
  - candidatura: `Su candidatura · 12 founder per edizione. Per aziende B2B senza investitori, fatturato tra 500.000 e 5 milioni €. Rispondiamo entro 5 giorni lavorativi.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: capacità mensile e primo inizio possibile.
    - media: contatore posti su totale con motivo.
    - alta: `Ultimi 3 posti` + chiusura a data + posti nel bottone e nella barra sticky.
    - `DP` "posti limitati" su una registrazione on demand: `IN DIRETTA tra 15 minuti · Solo 3 posti su 100`, contatore che si
      ricarica. Effetto: sfrutta SC-023; backfire: chi torna trova la stessa "diretta", e nelle sottoscrizioni l'effetto della
      scarsità è risultato nullo (Luguri & Strahilevitz 2021, riportato dal riferimento).
- **Esempi reali.** Marcus Taylor 2014: il test vincente univa tempo ("100 hours only") e quantità ("only 5,000 packages")
  (riportato da ConversionXL, archivio).
- **In italiano.** "Posti" per corsi ed eventi, "slot" accettato per agende digitali, "disponibilità" per consulenze
  IT-022. "Al completo" è più elegante di "Sold out" per pubblico italiano. "Candidati" (imperativo) va bene; "Applica" è un
  calco errato di "apply".
- **Evidenza.** FORTE (meta-analisi): δ 0,60 contro 0,21 (Barton et al. 2022, riportato dal riferimento; SC-004 grado A). Ricerca:
  quantità > tempo (SC-007). PRACTITIONER: test Marcus Taylor. Nullo per abbonamenti (Luguri & Strahilevitz 2021).
- **Errori comuni.** "Posti limitati" senza numero; limite senza motivo; nessuna lista d'attesa a zero; "Applica ora".
- **Collegamenti.** SC-023, SC-025, SC-007, SC-004, SC-028, SC-029, SC-040, CP-079; design US-011, US-005, US-014, US-015; FX-084,
  FX-117, FX-083; OF-027, OB-010, IT-022, IT-025; elementi `fit-qualifier`, `countdown`, `multi-step-form`, `sticky-cta`.
- **Fonti.** Aggarwal, Jun & Huh 2011; NN/g *Scarcity principle*; CMA *Online Choice Architecture* (2022).

### EL-029 · Price increase notice (`price-increase`)
- **Regola.** Slot di testo e limiti:
  - **prezzo ora / prezzo da**: `Oggi 297 €` + `Dal 1° dicembre 397 €`.
  - **motivo**: ≤ 110 caratteri, cosa cambia (`Il prezzo sale quando escono i due nuovi moduli sui preventivi.`).
  - **fasi** (timeline): nome fase ≤ 16 caratteri + prezzo + stato (`Chiuso il 31 ott`, `Fino al 12 dic`, `Ora`).
  - **prezzo fondatori**: prezzo + `bloccato finché resti` + prezzo normale + contatore `188 su 500 posti fondatori`.
  - **per lotti/quantità**: `Posti 1–50 · 297 € · 11 rimasti a questo prezzo` / `Posti 51–120 · 397 €`.
  - **barra**: `Il piano Team passa da 24 € a 32 € a utente il 1° febbraio. Abbonati prima e tieni 24 €.`
  - **clienti esistenti**: `Il tuo prezzo resta 14 €/mese` + cosa cambia per i nuovi + motivo.
  - **B2B**: `Tariffa bloccata fino al 14 dicembre` su preventivo con riferimento.
- **Perché funziona.** Un aumento annunciato è una perdita futura certa (CP-083) con scadenza (SC-012, SC-013); il prezzo
  fondatori e il blocco del prezzo premiano chi entra prima (SC-033, RR-024). Il motivo rende l'aumento legittimo e
  credibile (CP-054).
- **Come si scrive.** 1) I due prezzi, il presente più grande. 2) La data esatta. 3) Il motivo (nuovi moduli, costi,
  fine lancio). 4) Cosa si tiene chi compra prima ("finché resti"). 5) Il prezzo futuro non va barrato come se fosse stato
  praticato. Formula: FX-085.
- **Template.**
  - base: `Oggi 297 € · dal 1° dicembre 397 €. Il prezzo sale quando escono i due nuovi moduli sui preventivi.` (`esempio nostro`)
  - fondatori: `Membri fondatori · 9 €/mese bloccati finché resti · prezzo normale dal lancio 19 €/mese · 188 su 500 posti presi` (`esempio nostro`)
  - lotti: `Lotto 2 di 4 · 89 € · il lotto 3 costa 109 € · il lotto 2 chiude domenica 23 novembre alle 23:59` (`esempio nostro`)
  - clienti esistenti: `Il tuo prezzo resta 14 €/mese. Dal 1° marzo il piano Solo costa 19 €/mese per i nuovi clienti, per coprire la nuova integrazione con le banche.` (`esempio nostro`)
  - B2B: `Proposta per Halden Logistica · rif. Q-2611 · tariffa bloccata fino al 14 dicembre` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: tariffa bloccata nel preventivo B2B, senza countdown.
    - media: due prezzi con data e motivo nel blocco prezzo.
    - alta: timeline delle fasi con fase attiva + barra in alto + countdown al cambio di lotto.
    - `DP` aumento che non arriva mai: `Il prezzo sale venerdì!` ogni settimana, con "997 €" barrato mai praticato. Effetto:
      urgenza apparente (SC-042, grado D); backfire: DP-034 per il barrato, e chi torna lunedì vede lo stesso banner.
- **Esempi reali.** Nessun test UI verificato sull'avviso di aumento (US-012, convenzione). Il riferimento segnala come **non
  verificato** sul testo primario il risultato attribuito a Inman, Peter & Raghubir 1997 sulle restrizioni che aumentano il
  valore percepito.
- **In italiano.** "1° dicembre" con l'ordinale per il primo giorno del mese, gli altri giorni con il cardinale IT-020.
  "Prezzo bloccato" è chiaro; "price lock" no. "Early bird" è entrato nell'uso per eventi e conferenze.
- **Evidenza.** CONVENZIONE: nessun test sull'avviso in sé (US-012; PR-053 e SC-042 grado D). Indiretti: Aggarwal &
  Vaidyanathan 2003; Inman & McAlister 1994; Shu & Gneezy 2010 sulle finestre lunghe che invitano a rimandare (riportati dal
  riferimento).
- **Errori comuni.** Aumento senza data; prezzo futuro barrato; nessun motivo; aumento annunciato solo via email e non nella
  pagina.
- **Collegamenti.** PR-053, SC-042, SC-033, SC-012, SC-013, RR-024, CP-054, CP-083, DP-034; design US-012, US-009, US-002; FX-085,
  FX-083, FX-076; OF-029, IT-025; elementi `price-display`, `announcement-bar`, `countdown`, `pricing-tiers`.
- **Fonti.** Aggarwal & Vaidyanathan 2003; Inman, Peter & Raghubir 1997 (solo metadati).

### EL-030 · Booking-style pressure stack (`pressure-stack`)
- **Regola.** Slot di testo e limiti (ordine fisso: prezzo totale → una riga di scarsità → una riga di popolarità datata →
  beneficio di rischio → CTA, US-008):
  - **totale**: `486 € · 3 notti, tasse incluse`.
  - **scarsità qualificata**: ≤ 40 caratteri con ambito (`Solo 1 rimasta a questo prezzo sul nostro sito`).
  - **popolarità con finestra**: ≤ 45 caratteri (`Prenotato 3 volte oggi da viaggiatori italiani`, `Ultima prenotazione 12 minuti fa`).
  - **visitatori con ambito**: ≤ 70 caratteri + nota di metodo (`12 persone cercano hotel a Lisbona per le tue date` + `Ricerche attive per Lisbona, 6–9 maggio, aggiornate ogni minuto.`).
  - **beneficio di rischio**: `Cancellazione gratuita fino al 1° giugno`.
  - **timer di riserva**: `I tuoi 2 posti in fila F sono riservati per 02:15` + `Aggiungi 5 minuti`.
  - **tariffa** (voli): `3 posti a questa tariffa · la prossima costa 96 €`.
  - **settori** (biglietti): prezzo con commissioni + `Disponibile` / `Pochi posti` / `Esaurito`.
- **Perché funziona.** Ogni riga risponde a una domanda diversa (quanto costa davvero, ne restano, altri lo scelgono, e se
  cambio idea): insieme formano lo stack che le piattaforme di prenotazione hanno ottimizzato (SC-022, SC-020). Gli effetti
  si sommano (DP-050, layering, grado A); la cancellazione gratuita rende la scarsità più efficace (Teubner & Graul 2020,
  riportato dal riferimento).
- **Come si scrive.** 1) Una sola riga per tipo: una scarsità, una popolarità. 2) Ogni riga qualificata: ambito (questo sito,
  questo prezzo, queste date) e finestra temporale. 3) Il beneficio di rischio subito prima della CTA (US-016). 4) Il timer di
  riserva solo quando c'è una riserva vera, con estensione. Formule: FX-084, FX-086, FX-100.
- **Template.**
  - card qualificata: `Albergo Santa Chiara · 8,9 Eccellente · 2.416 recensioni` / `3 notti, 2 adulti · 12–15 marzo · 642 € tasse incluse` / `Solo 1 camera a questo prezzo sul nostro sito` / `Prenotato 4 volte nelle ultime 24 ore` / `Cancellazione gratuita fino al 9 marzo` / `Prenota` (`esempio nostro`)
  - visitatori con ambito: `12 persone stanno cercando hotel a Lisbona per le tue date. Conteggio delle ricerche attive, aggiornato ogni minuto.` (`esempio nostro`)
  - ultima prenotazione: `Ultima prenotazione 12 minuti fa · prenotato 3 volte oggi da viaggiatori italiani` (`esempio nostro`)
  - riserva: `I tuoi 2 posti in fila F sono riservati per 02:15 · Aggiungi 5 minuti` (`esempio nostro`)
  - volo: `Light · 74 € a persona, tutto incluso · 3 posti a questa tariffa · la tariffa successiva è 96 €` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: solo totale + cancellazione gratuita + ultima prenotazione.
    - media: card qualificata post-CMA (una scarsità, una popolarità, rischio).
    - alta: barra sticky mobile con totale, `2 camere a questo prezzo`, cancellazione gratuita e bottone; timer di riserva nel
      checkout.
    - `DP` stack pre-2019: `Molto richiesto! 37 persone stanno guardando ora · Solo 1 camera rimasta! · Prenotata 9 volte oggi ·
      389 € 204 € · L'offerta finisce tra 00:14:59`, visitatori da generatore casuale, hotel esauriti inseriti a posizioni
      fisse ("L'hai appena perso!"). Effetto: layering cumulativo (DP-050); backfire: è la famiglia di formulazioni che la
      CMA ha fatto cambiare a 6 piattaforme nel 2019 (impegni: visitatori di altre date non presentati come la stessa
      ricerca, scarsità qualificata per sito e prezzo, popolarità con finestra, nessun countdown su prezzi non a tempo,
      par. 21; nessun esaurito a posizioni fisse, par. 23), e i 29 messaggi di attività falsi di Mathur 2019 (DP-013).
- **Esempi reali.** Impegni Booking.com B.V. alla CMA (2019) e annuncio CMA del 6 febbraio 2019: Booking.com, Expedia,
  Hotels.com, Agoda, ebookers e trivago; altri 25 siti a settembre 2019; nessun dato di conversione pubblicato (riportato da
  CMA). Luo, Lu & Li 2019: prima del carrello la scarsità è ~2,3× più efficace dello sconto, a carrello pieno lo sconto è
  11,4× più efficace (riportato dal riferimento).
- **In italiano.** "Camera" non "stanza" negli hotel; "tasse incluse" o "tasse e oneri inclusi"; "cancellazione gratuita"
  è la formula di Booking.it e il pubblico la riconosce IT-019, IT-021. Voto su 10 con la virgola: `8,9`.
- **Evidenza.** FORTE sul cumulo degli effetti (DP-050, grado A). Ricerca: Teubner & Graul 2020 (B2C sì, C2C no, più forte con
  cancellazione generosa); Luo, Lu & Li 2019 (esperimento sul campo). SC-022 e SC-021 grado D sul singolo pattern.
- **Errori comuni.** Tre righe rosse insieme; visitatori senza ambito; prezzo per notte senza totale; timer di riserva senza
  estensione; esauriti usati come esca.
- **Collegamenti.** SC-022, SC-021, SC-020, SC-018, DP-050, DP-013, SC-038; design US-008, US-006, US-007, US-013, US-014, US-016,
  US-018; FX-084, FX-086, FX-100, FX-120; OF-025, OF-027, IT-025; elementi `stock-indicator`, `popularity-line`, `sticky-cta`, `rating-line`.
- **Fonti.** Impegni Booking.com B.V. alla CMA (2019); CMA *Hotel booking sites*; Teubner & Graul 2020.

## Miti e citazioni sbagliate

- "Un countdown aumenta le vendite del 332%": è il titolo dell'articolo di Marcus Taylor sull'insieme delle sue modifiche;
  il dato del timer accanto alla CTA è +147% in un singolo test (riportato da ConversionXL, archivio).
- "Hello Bar converte l'83% in più": claim di vendor senza metodo (riportato dal riferimento).
- "La scarsità funziona sempre": nulla negli abbonamenti (Luguri & Strahilevitz 2021) e a carrello pieno lo sconto batte la
  scarsità di 11,4× (Luo, Lu & Li 2019), entrambi riportati dal riferimento; nel B2B ad alto rischio si ritorce (SC-040).
- Inman, Peter & Raghubir 1997 sulle restrizioni che aumentano il valore percepito: citato spesso, non verificato sul testo
  primario (riportato dal riferimento).
