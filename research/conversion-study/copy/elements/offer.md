# Elementi · Offerta e prezzo (EL-038…EL-042)

Copy degli elementi della famiglia `offer` di `sites/conversion-library/`: tabella dei piani, visualizzazione del prezzo,
value stack, toggle mensile/annuale, order bump e upsell. Il copy qui ha due lavori: far capire **cosa si compra** in una
riga per piano e rendere il prezzo **facile da valutare** (àncora, unità, condizione di fatturazione). Riferimento:
`.github/skills/conversion-elements/references/offer.md`, `design/rules/pricing-tables.md` (PT-001…PT-018).
Segnaposto: OF-004, OF-009 offerta e prezzo, BN-029 benefici, CT-006 CTA, OB-015 obiezioni, IT-023 italiano.

Formato prezzi in italiano (vale per tutta la famiglia): `49 €` o `€ 49` (scegline uno per sito; nei listini italiani
è comune `€ 49`, nei testi `49 €`), decimali con virgola `34,90 €`, migliaia con punto `1.990 €`, `/mese` e non `/mo`,
`IVA inclusa` o `IVA esclusa` sempre detto (B2C inclusa per legge, B2B di solito esclusa).

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Decoy "solo stampa" (dimostrazione Economist, ipotetica, n = 100 per condizione) | combo scelta dall'84% con il decoy, dal 32% senza | riportato da Ariely, [TED transcript](https://www.ted.com/talks/dan_ariely_are_we_in_control_of_our_own_decisions/transcript) |
| Prezzo da 44 $ a 49 $ (3 test sul campo) | domanda fino a +30% | riportato da HBR, [Mind Your Pricing Cues](https://hbr.org/2003/09/mind-your-pricing-cues) (Anderson & Simester 2003) |
| Clienti che sanno il prezzo appena pagato | meno della metà; oltre il 20% non prova nemmeno a indovinare | riportato da HBR, stessa pagina (Dickson & Sawyer) |
| Menu senza "$" | +1,87 $ a persona (8,15%), non significativo nel modello completo | riportato da Yang, Kimes & Sessarego 2009, [Cornell CHR](https://hdl.handle.net/1813/71169) |
| Sconto annuale tipicamente necessario per convertire all'annuale | 15–20% | riportato da Paddle, [Annual vs monthly billing](https://www.paddle.com/blog/annual-vs-monthly-billing) |
| Coorti scontate | LTV giù di oltre il 30% | riportato dal riferimento `offer.md` (ProfitWell, via Paddle) |
| Link secondario "View Bundle" accanto ad "Add To Basket" | +17,18% vendite | riportato dal riferimento (Aagaard) |

### EL-038 · Pricing tiers (`pricing-tiers`)
- **Regola.** Slot di testo e limiti:
  - **titolo della sezione**: ≤ 55 caratteri, chi sceglie e cosa (`Piani per ogni dimensione di studio`, `Scegli il ritmo di pubblicazione che riesci a sostenere`).
  - **nome del piano**: 1–2 parole, ≤ 14 caratteri, che descrivono chi o quanto (`Solo`, `Studio`, `Agenzia`), non metalli o pianeti (FX-092).
  - **profilo del piano**: una riga ≤ 50 caratteri, per chi è (`Per studi con oltre 40 clienti in contabilità`).
  - **prezzo + riga di fatturazione**: vedi EL-039.
  - **CTA per piano**: legata al piano, ≤ 24 caratteri (`Scegli Studio`, `Prova Business gratis`, `Prenota una call per Brand system`) (PT-013).
  - **micro-copy sotto la CTA**: ≤ 40 caratteri (`14 giorni, nessuna carta`).
  - **feature**: 4–7 righe, ≤ 45 caratteri, numeri invece di spunte (`Fino a 5 utenti`, `200 fatture l'anno`); nei piani superiori `Tutto di Studio, più:`.
  - **badge**: un solo `Più scelto` (+ dato se disponibile), vedi EL-018.
  - **Enterprise**: banda con `Per oltre 100 persone` + `Parla con noi` + cosa succede (`Risposta entro 1 giorno lavorativo`) (PT-016).
  - **servizio productized**: durata + cosa è incluso (`Dentro:`) e cosa no (`Fuori:`) ≤ 120 caratteri ciascuno.
  - **pacchetti di sedute** (righe): quantità per prima + per chi ≤ 40 caratteri + prezzo per seduta.
  - **VIP limitato**: `6 posti per edizione` + cosa aggiunge.
- **Perché funziona.** Tre piani con il target al centro sfruttano effetto compromesso e center-stage (PR-007, PR-009);
  l'ordine dal più caro sposta le scelte verso l'alto (PR-012); un decoy dominato su attributi numerici orienta (PR-005).
  Nomi e profili che descrivono il cliente fanno scegliere per identità invece che per confronto di funzioni; troppi piani
  bloccano (PR-085).
- **Come si scrive.** 1) Nomina i piani per chi sono o per quantità. 2) Una riga di profilo che permette di
  autoselezionarsi. 3) Feature con numeri e solo quelle che cambiano tra i piani; "Tutto di X, più:" per non ripetere.
  4) CTA con il nome del piano. 5) Nel decoy, la differenza deve essere numerica e leggibile (Frederick et al.: sparisce se
  un attributo è percettivo). 6) Garanzia attaccata alla tabella (PT-014), FAQ sotto (PT-015). Formule: FX-092, FX-073,
  FX-049, FX-074.
- **Template.**
  - nomi + profili: `Solo · per chi lavora da solo, fino a 200 fatture l'anno` / `Studio · fino a 5 persone, clienti illimitati` / `Agenzia · per studi con oltre 40 clienti in contabilità` (`esempio nostro`)
  - feature dei piani alti: `Tutto di Studio, più:` · `Portali clienti illimitati` · `Assistenza telefonica in italiano` (`esempio nostro`)
  - CTA: `Scegli Studio` · `Prova Business gratis 14 giorni` · `Prenota un'introduzione a Brand system` (`esempio nostro`)
  - productized: `Brand system · 8 settimane · 9.500 €` / `Dentro: workshop di strategia, logo, sistema tipografico, linee guida` / `Fuori: sito web, fotografia` (`esempio nostro`)
  - pacchetti: `12 sedute · riabilitazione post-operatoria · 55 € a seduta` / `6 sedute · dolore lombare o cervicale · 60 € a seduta` / `1 seduta · valutazione · 65 €` (`esempio nostro`)
  - editoriale con decoy: `Digitale 59 € l'anno` / `Carta 125 € l'anno` / `Carta + digitale 125 € l'anno` (struttura Economist; `esempio nostro`)
  - Enterprise: `Per oltre 100 persone o requisiti di sicurezza dedicati · Parla con noi · rispondiamo entro un giorno lavorativo` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: righe di pacchetti con quantità e prezzo per unità (clinica, servizi).
    - media: tre card in ordine decrescente con target al centro e `Più scelto`.
    - alta: corso con due livelli + VIP a posti limitati (`6 posti per edizione`) e scadenza dell'edizione (EL-028).
    - `DP` decoy irrealistico o piano "Base" mutilato (senza una funzione essenziale) solo per spingere il centrale; "Più
      scelto" senza dati. Effetto: l'asimmetria orienta (PR-005, grado D nello studio); backfire: se il piano base è
      percepito come trappola cala la fiducia sull'intera tabella e il badge falso è claim di popolarità falso (EL-018).
- **Esempi reali.** Dimostrazione Economist di Ariely (ipotetica, n = 100 per condizione): con il decoy "solo stampa" a 125 $
  la combo è scelta dall'84%, senza dal 32% (riportato da TED transcript). Suk, Lee & Lichtenstein 2012 (JMR): l'ordine
  decrescente porta a scelte più care; Frederick, Lee & Baskin 2014: il decoy sparisce appena un attributo è percettivo
  (riportati dal riferimento).
- **In italiano.** I nomi dei piani in inglese (Pro, Business, Enterprise) sono accettati nel SaaS; per servizi locali e
  professionisti usa nomi italiani descrittivi IT-022. "Più scelto" o "Il più scelto" meglio di "Consigliato". "Contattaci"
  da solo è freddo: `Parla con noi` + tempo di risposta.
- **Evidenza.** Ricerca: PR-007 e PR-009 (grado B), PR-012 (grado B, Suk et al. 2012), PR-085 (grado B). PRACTITIONER/
  dimostrazione: Economist (ipotetico). Il decoy ha limiti documentati (Frederick et al. 2014).
- **Errori comuni.** Nomi Bronze/Silver/Gold; feature identiche ripetute in tutte le card; CTA uguale per tutti ("Inizia");
  cinque piani; spunte senza numeri; "Contattaci" come unico prezzo per tutti.
- **Collegamenti.** PR-007, PR-009, PR-012, PR-005, PR-085, PR-010, PR-063, PR-077; design PT-001, PT-002, PT-003, PT-004, PT-011,
  PT-013, PT-014, PT-016, PT-018; FX-049, FX-073, FX-074, FX-092; OF-009, OF-011, BN-029, CT-006, CT-008, IT-013, IT-023; elementi `badge`, `price-display`,
  `billing-toggle`, `guarantee`, `objection-faq`.
- **Fonti.** Paddle *Best SaaS pricing pages*; Ariely TED transcript; PricingPages.design.

### EL-039 · Price display (`price-display`)
- **Regola.** Slot di testo e limiti:
  - **cifra**: grande; valuta piccola accanto; decimali solo se servono (`49`, `34,90`).
  - **unità**: `/mese`, `/settimana`, `a persona`, `a notte`, ≤ 14 caratteri.
  - **riga di fatturazione**: ≤ 60 caratteri, base + condizione (`per workspace, fatturato mensilmente · IVA esclusa`).
  - **prezzo barrato**: `Prezzo di listino 1.488 €` barrato + `ora 1.190 €` + `Risparmi 298 €` + `Prezzo più basso degli ultimi 30 giorni: 1.349 €` + scadenza.
  - **riformulazione** (per giorno/porzione): seconda riga ≤ 40 caratteri (`6,50 € a porzione`).
  - **gratis**: la parola `Gratis` a piena dimensione nel piano gratuito; negli extra `Gratis` + nome dell'extra (`Gratis · chiamata di configurazione con un esperto`).
  - **rate**: numero di rate per primo (`3 rate da 349 €`) + totale (`1.047 € in tutto`) + risparmio del pagamento unico (`Risparmi 50 € pagando in un'unica soluzione`).
  - **equivalente annuale**: `733 €/mese` + `fatturato annualmente a 8.800 €` + `invece di 10.560 €`.
  - **prezzo nel bottone**: `Mandami la copia gratuita` + `Paghi solo 7,95 € di spedizione nell'UE`.
  - **prezzo per unità** (pacchetti): quantità prima del prezzo + prezzo per unità (`3 flaconi · 78 € · 26,00 € / 50 ml`).
- **Perché funziona.** Il 9 che abbassa la cifra di sinistra aumenta la domanda (PR-013, PR-014); il riferimento barrato
  aumenta il risparmio percepito (PR-002); il prezzo scontato più piccolo è congruente con "meno" (PR-018); la
  riformulazione per giorno rende il prezzo più piccolo (PR-025); "gratis" ha un effetto sproporzionato (PR-032); le rate
  abbassano il dolore di pagare (PR-047). La differenza facile da calcolare aiuta (PR-016).
- **Come si scrive.** 1) Una cifra principale, le altre informazioni in riga secondaria entro 8 px. 2) Il 9 solo dove fa
  scendere la cifra di sinistra (49 invece di 50, 1.990 invece di 2.000); prezzi tondi per lusso e servizi premium
  (PR-052). 3) Risparmio in euro sopra i 100 €, in percentuale sotto (PR-039). 4) Riferimento barrato solo se praticato,
  con il prezzo più basso degli ultimi 30 giorni. 5) Rate con il totale. Formule: FX-075, FX-076, FX-089, FX-060.
- **Template.**
  - SaaS: `€ 49 /mese` + `per workspace, fatturato mensilmente · IVA esclusa` (`esempio nostro`)
  - barrato: `Prezzo di listino 1.488 € → ora 1.190 € · Risparmi 298 €` + `Prezzo più basso degli ultimi 30 giorni: 1.349 € · L'offerta finisce il 1° dicembre alle 23:59` (`esempio nostro`)
  - per porzione: `52 € /settimana` + `4 cene per 2 · 6,50 € a porzione · consegna gratuita` (`esempio nostro`)
  - rate: `Un pagamento · 997 € · risparmi 50 €` / `3 rate mensili · 3 × 349 € · 1.047 € in tutto` (`esempio nostro`)
  - annuale: `733 €/mese · fatturato annualmente a 8.800 € invece di 10.560 €` (`esempio nostro`)
  - gratis + spedizione: `Il libro è gratis. Paghi solo 7,95 € di spedizione nell'UE. Copertina rigida, 248 pagine, spedito in 2 giorni lavorativi.` (`esempio nostro`)
  - per unità: `1 flacone · 29 € · 29,00 €/50 ml` / `3 flaconi · 78 € · 26,00 €/50 ml` / `6 flaconi · 144 € · 24,00 €/50 ml` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: prezzo tondo, nessuna riformulazione (lusso, servizi premium).
    - media: prezzo + riga di fatturazione + riformulazione per porzione o per giorno.
    - alta: barrato con risparmio in euro + scadenza + rate senza interessi.
    - `DP` `Era 299 € · 79 € · −74% SOLO OGGI` con un "era" mai praticato e tondo; prezzo ricorrente o totale delle rate in
      grigio piccolo. Effetto: risparmio percepito alto (PR-002); backfire: DP-034 (riferimento fittizio, grado A) e DP-019
      (informazione nascosta); i clienti abituati al saldo permanente non comprano a prezzo pieno.
- **Esempi reali.** Anderson & Simester 2003: da 44 $ a 49 $ domanda fino a +30% in 3 test sul campo, effetto più debole quando
  molti prezzi finiscono già in 9 (riportato da HBR). Shampanier, Mazar & Ariely 2007: Hershey's dal 27% al 69% passando da 1
  centesimo a 0 (riportato dal riferimento). Yang, Kimes & Sessarego 2009 (Cornell, 201 conti, un ristorante): menu senza "$"
  +1,87 $ a persona (8,15%), non significativo nel modello completo (riportato da Cornell CHR).
- **In italiano.** "/mo" e "/yr" non si usano: `/mese`, `/anno` IT-023. "Rate senza interessi" è la formula attesa; "TAN 0%
  TAEG 0%" va scritto se si promuove un finanziamento. "Gratis" e "gratuito" sono equivalenti; "free" mai. Il punto delle
  migliaia evita letture sbagliate di `1,990`.
- **Evidenza.** FORTE: PR-013 charm pricing (grado A), PR-002 riferimento barrato (grado A). Ricerca sul campo: Anderson &
  Simester 2003; Shampanier et al. 2007. PRACTITIONER debole: Yang et al. 2009 (non significativo nel modello completo).
- **Errori comuni.** Formato inglese; IVA non detta; rate senza totale; 9 su prezzi premium; "a partire da" senza dire da
  cosa dipende.
- **Collegamenti.** PR-013, PR-014, PR-002, PR-018, PR-025, PR-032, PR-047, PR-016, PR-039, PR-052, DP-034, DP-019; design PT-005,
  PT-006, PT-007, PT-009, PT-010, PT-017; FX-060, FX-075, FX-076, FX-089; OF-011, OF-013, OF-030, IT-019; elementi `pricing-tiers`, `limited-offer`,
  `billing-toggle`, `cta-cluster`.
- **Fonti.** Paddle *Psychological pricing*; HBR *Mind Your Pricing Cues*; Yang, Kimes & Sessarego 2009.

### EL-040 · Value stack (`value-stack`)
- **Regola.** Slot di testo e limiti:
  - **titolo**: ≤ 60 caratteri, `Tutto quello che ricevi con [nome offerta]` o `Cosa c'è nel [nome]`.
  - **componente**: nome ≤ 45 caratteri + riga ≤ 70 caratteri con quantità o formato (`32 lezioni dal primo cliente a 20 contratti ricorrenti`) + valore allineato a destra.
  - **valore**: prezzo reale a cui il componente è venduto da solo, preciso (`497 €`, non `500 €`), o `incluso`.
  - **bonus**: `Bonus 1` + nome proprio ≤ 40 caratteri + perché ti serve ≤ 80 caratteri + valore (FX-078).
  - **totale**: `Valore totale 1.486 €`.
  - **prezzo**: subito dopo il totale, più grande (`Oggi 390 €`).
  - **base del valore** (B2B): ≤ 90 caratteri (`Ogni parte è nel nostro listino pubblico; lo sprint le unisce in 4 settimane.`).
  - **scontrino** (DTC): `PREZZO DEI SINGOLI ARTICOLI` + righe + totale + `Prezzo del kit`.
  - **mobile**: `6 parti incluse · valore 486 €` sempre visibile, dettagli nell'accordion.
  - **CTA + garanzia** entro 24 px.
- **Perché funziona.** Un'àncora precisa produce meno aggiustamento di una tonda (PR-001, PR-019; Janiszewski & Uy 2008
  riportato dal riferimento); i clienti spesso non sanno i prezzi, quindi il riferimento stampato diventa il loro
  (Dickson & Sawyer). La pila rende visibile ogni parte dell'equazione del valore (PR-065, PR-069) e i bonus aggiungono
  senza abbassare il prezzo (PR-071, PR-040).
- **Come si scrive.** 1) Ogni componente ha un nome che dice il risultato, non il formato ("La sequenza delle richieste" e
  non "Bonus PDF"). 2) Una riga con quantità e formato. 3) Valori reali: prezzi di listino dei singoli pezzi, o prezzi di
  mercato documentabili. 4) Totale, poi prezzo, poi CTA, poi garanzia. 5) Ripeti la pila prima di ogni CTA nelle pagine
  lunghe (PS-005, PS-006). Formule: FX-074, FX-078, FX-073, FX-121.
- **Template.**
  - riga: `Corso Avvio dello studio · 32 lezioni dal primo cliente a 20 contratti ricorrenti · 497 €` (`esempio nostro`)
  - bonus: `Bonus 1 · La sequenza delle richieste · le 5 email che trasformano un preventivo in un sì entro 10 giorni · 90 €` (`esempio nostro`)
  - totale + prezzo: `Valore totale 1.486 € · Oggi 390 € · o 3 rate da 135 €` (`esempio nostro`)
  - B2B: `Conversion Sprint per i flussi di iscrizione SaaS. Ogni parte è nel nostro listino pubblico; lo sprint le unisce in 4 settimane.` (`esempio nostro`)
  - scontrino: `IL KIT ESPRESSO DI CASA · PREZZO DEI SINGOLI ARTICOLI · Macinino manuale, macine 38 mm 129,00 € · Portafiltro senza fondo 58 mm 49,00 € · … · Prezzo del kit 189,00 €` (`esempio nostro`)
  - editoriale: `Tre notti nelle Langhe · Il weekend della vendemmia · Tre notti, suite sul giardino 840 € · Passeggiata per tartufi con Beppe e il suo cane 180 €` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: menu editoriale centrato con valori discreti.
    - media: card classica con righe, totale, prezzo, CTA, garanzia.
    - alta: totale progressivo che si accumula riga per riga (webinar, VSL) + bonus a scadenza (EL-025) + rate.
    - `DP` valori gonfiati e identici: `Mindset Mastery Vault · valore 2.997 €` × 5, totale "14.985 €" per un prodotto a 47 €.
      Effetto: l'àncora alta sposta la percezione (PR-001); backfire: valori tondi e uguali che nessuno paga sono letti come
      inventati e funzionano da prezzo di riferimento fittizio (DP-034).
- **Esempi reali.** Nessuno studio controllato verifica il value stack in sé (PT-012, convenzione). Dickson & Sawyer (via HBR
  2003): meno della metà dei clienti conosce il prezzo appena pagato e oltre il 20% non prova nemmeno a indovinarlo
  (riportato da HBR).
- **In italiano.** "Valore" va bene; "del valore di" è più lungo e più da televendita IT-016. Evita "INCREDIBILE", "PAZZESCO"
  nel titolo della pila. Gli importi allineati a destra e incolonnati con la virgola rendono la somma leggibile.
- **Evidenza.** CONVENZIONE: nessun test sul formato (PT-012; PR-069 grado C). Ricerca sul meccanismo: àncore precise
  (Janiszewski & Uy 2008, riportato dal riferimento); conoscenza dei prezzi (Dickson & Sawyer, riportato da HBR).
- **Errori comuni.** Componenti con nomi di formato ("Video", "PDF", "Community"); valori tondi; prezzo prima del totale;
  pila senza CTA sotto; bonus più numerosi delle parti centrali.
- **Collegamenti.** PR-069, PR-001, PR-019, PR-071, PR-040, PR-065, PR-082, DP-034; design PT-012, PT-007, PT-014, PS-005, PS-006;
  FX-073, FX-074, FX-078, FX-121; OF-004, OF-005, OF-006, BN-005, IT-019, IT-023; elementi `limited-offer`, `guarantee`, `cta-cluster`, `price-display`.
- **Fonti.** HBR *Mind Your Pricing Cues*; Acquisition.com *Offers* (Hormozi).

### EL-041 · Billing toggle (`billing-toggle`)
- **Regola.** Slot di testo e limiti:
  - **opzioni**: `Annuale` / `Mensile` (≤ 10 caratteri ciascuna), annuale per prima.
  - **badge di risparmio**: ≤ 16 caratteri, attaccato all'opzione annuale (`Risparmi 17%`, `2 mesi gratis`, `Risparmi 576 € l'anno`).
  - **etichetta del gruppo** (radio native): `Fatturazione`.
  - **riga sotto il prezzo**: con annuale `120 € fatturati annualmente`; con mensile `fatturato ogni mese, disdici quando vuoi`.
  - **più periodi** (tabs): `Mensile` / `12 mesi −17%` / `24 mesi −25%`.
  - **pagamento unico vs rate**: `Paga in un'unica soluzione · Risparmi 90 €` / `3 rate`.
  - **rinnovo**: prezzo di rinnovo detto con la stessa evidenza del primo anno.
- **Perché funziona.** Il risparmio esplicito rende confrontabili le due opzioni (PR-024) e la differenza facile da
  calcolare decide (PR-016); l'opzione mostrata per prima tende a fare da default (AF-002). L'abbonamento annuale riduce il
  dolore di pagare ripetuto (PR-056). Il rinnovo automatico come default può avere effetto netto negativo se nascosto (DP-023).
- **Come si scrive.** 1) Risparmio in percentuale sotto i 100 € l'anno, in euro sopra (PR-039; nel B2B quasi sempre euro).
  2) "2 mesi gratis" è un'alternativa che trasforma lo sconto in prodotto (PR-040). 3) Con annuale selezionato, mostra
  l'equivalente mensile grande e il totale annuo sotto. 4) Il rinnovo detto chiaro. Formula: FX-076.
- **Template.**
  - toggle: `Annuale · Risparmi 17%` / `Mensile` · `Annuale · 2 mesi gratis` / `Mensile` (`esempio nostro`)
  - B2B: `Annuale · Risparmi 576 € l'anno` (`esempio nostro`)
  - riga: `8,25 €/mese · 99 € fatturati una volta l'anno` / `10 €/mese · fatturato ogni mese, disdici quando vuoi` (`esempio nostro`)
  - museo/associazione: `Annuale · risparmi 36 € · 180 € una volta l'anno` / `Mensile · 15 €/mese` (`esempio nostro`)
  - corso: `Paga in un'unica soluzione · 1.200 € · risparmi 90 €` / `3 rate · 3 × 430 €` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: radio native con risparmio in euro, mensile selezionato.
    - media: controllo segmentato con annuale per primo e `Risparmi 17%`.
    - alta: annuale preselezionato con `2 mesi gratis` e toggle sticky su mobile.
    - `DP` prezzo "primo anno" grande e rinnovo in piccolo: `2,99 €/mese` con `*35,88 € oggi per i primi 12 mesi, si rinnova
      automaticamente a 95,88 €/anno salvo disdetta 30 giorni prima`. Effetto: conversione iniziale alta; backfire: DP-019
      (informazione nascosta) e DP-022/DP-023 (rinnovo su inattenzione), disdette e rimborsi al rinnovo.
- **Esempi reali.** La pagina di GoodUI: "Annual | SAVE 17% | Monthly", annuale per primo, "$733 / month, billed yearly at
  $8,800" (riportato dal riferimento). Se l'annuale debba essere il default **non è verificato** (risultati GoodUI #87 e
  #119 a pagamento, riportato dal riferimento).
- **In italiano.** "Annuale/Mensile" e non "Annuo/Mensile" nei toggle (più comune nei SaaS italiani); "fatturato
  annualmente" o "addebitato una volta l'anno" IT-023. "Risparmi" con il tu, "Risparmia" è imperativo e suona da
  volantino.
- **Evidenza.** PRACTITIONER: 15–20% di sconto necessario (riportato da Paddle); LTV −30% nelle coorti scontate (riportato dal
  riferimento, ProfitWell). Ricerca: PR-024 grado B, AF-002 default grado A. Default annuale non verificato.
- **Errori comuni.** Risparmio solo nel toggle e non vicino al prezzo; "Save 20%" in inglese; prezzo annuale mostrato come
  totale grande che spaventa; rinnovo nascosto.
- **Collegamenti.** PR-024, PR-016, PR-039, PR-040, PR-056, AF-002, DP-019, DP-022, DP-023; design PT-008, PT-018, PT-005; FX-076,
  FX-089; OF-010, OF-014, IT-016; elementi `pricing-tiers`, `price-display`.
- **Fonti.** Paddle *Annual vs monthly billing*; Paddle *SaaS discounting strategy*; GoodUI patterns.

### EL-042 · Order bump and upsell (`order-bump`)
- **Regola.** Slot di testo e limiti:
  - **casella del bump**: `Sì, aggiungi [nome] a [prezzo]` ≤ 55 caratteri, in prima persona di conferma.
  - **descrizione del bump**: ≤ 30 parole, cosa è + perché completa l'acquisto appena fatto (`Il planner del modulo 3, già pronto: lo duplichi e lo usi stasera.`).
  - **riga nel riepilogo** (summary-row): nome ≤ 30 caratteri + una riga d'uso ≤ 45 caratteri + `Aggiungi`.
  - **protezione**: copertura + durata + condizioni chiave ≤ 120 caratteri (`2 sinistri, nessuna franchigia`).
  - **extra di prenotazione**: nome + orari + prezzo per persona per notte + quantità.
  - **comprati insieme**: `Spesso comprati insieme` + totale + `Aggiungi tutti e 3 al carrello`.
  - **upsell one-click**: conferma per prima (`Pagamento ricevuto: corso di lievito madre, 49 €`) + titolo `Un'ultima cosa` + offerta ≤ 50 parole + `Sì, aggiungilo al mio ordine` + rifiuto neutro `No, vai alla ricevuta`.
  - **downsell**: offerta più leggera dopo il rifiuto, ≤ 40 parole.
  - **cross-sell in thank-you**: ricevuta prima, poi una card con il momento d'uso (`Finisce in circa 8 settimane · Ricevi la ricarica`).
  - **upgrade mobile**: `Passa entrambi alle file A–C a 8 € l'uno`.
- **Perché funziona.** Un'aggiunta piccola e pertinente nel momento in cui il cliente ha già deciso (PR-073, PC-003), con la
  logica di prezzo di upsell e cross-sell (PR-074) e il bundle (PR-036). La conferma di pagamento prima dell'upsell riduce
  l'ansia; il prezzo piccolo rispetto all'ordine rende il sì facile.
- **Come si scrive.** 1) Un solo bump, pertinente all'acquisto (completa, protegge, velocizza). 2) Casella in prima persona
  con nome e prezzo. 3) Descrizione: cosa è + quando lo userai. 4) Mai preselezionato. 5) Nell'upsell post-acquisto la
  conferma viene prima e il rifiuto è neutro (FX-134). Formule: FX-090 (order bump), FX-091 (upsell one-click), FX-068
  (pagina dopo l'acquisto), FX-057 (uscita).
- **Template.**
  - bump: `Sì, aggiungi il Planner Notion già pronto a 17 €` + `È il planner del modulo 3, già costruito: lo duplichi e lo usi stasera.` (`esempio nostro`)
  - riepilogo: `Detersivo per lino, 500 ml · mantiene morbido il set per circa 40 lavaggi · 12 € · Aggiungi` (`esempio nostro`)
  - protezione: `Aggiungi la copertura danni accidentali di 3 anni · 39 € · cadute, liquidi e schermi rotti sul tuo Aero 14. 2 sinistri, nessuna franchigia.` (`esempio nostro`)
  - hotel: `Colazione nella sala sul giardino · 7–10:30, forno del paese, uova al momento · 14 € a persona a notte` (`esempio nostro`)
  - upsell: `Pagamento ricevuto: corso di lievito madre, 49 €. La ricevuta sta arrivando.` / `Un'ultima cosa` / `Aggiungi il kit lievito madre: barattolo, termometro e 50 g di lievito attivo, spedito domani. 19 € invece di 27 €, solo da questa pagina.` / `Sì, aggiungilo al mio ordine` / `No, vai alla ricevuta` (`esempio nostro`)
  - thank-you: `Grazie Laura, l'ordine n. 20417 è confermato. Siero vitamina C 30 ml, arriva martedì 18 novembre.` + `Finisce in circa 8 settimane · Ricevi la ricarica a 24 € quando serve` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: riga "Aggiungi" nel riepilogo ordine.
    - media: casella bump sopra il bottone di pagamento.
    - alta: upsell one-click post-pagamento con prezzo riservato a quella pagina + downsell al rifiuto.
    - `DP` casella preselezionata (`Includi 12 mesi di assistenza VIP (29 €)` già spuntata) o articolo aggiunto senza azione; rifiuto
      che fa vergognare (`No, preferisco che il mio pane venga male`). Effetto: AOV più alto; backfire: DP-017 (sneak into
      basket, trovato dalla CE 2022 su 3 siti su 75, riportato dal riferimento), rimborsi e chargeback; DP-026 per il rifiuto.
- **Esempi reali.** Nessun test indipendente su order bump o upsell one-click verificato (PR-073, PC-002, PC-003 sono framework di
  practitioner: Brunson, Hormozi). Il numero misurato più vicino: Aagaard, link secondario "View Bundle" accanto ad "Add To
  Basket" +17,18% vendite (riportato dal riferimento). Baymard: checkout lungo o complicato = 17% degli abbandoni, quindi un
  solo bump (riportato da Baymard).
- **In italiano.** "Sì, aggiungi…" funziona bene in italiano perché conferma; "Aggiungi al mio ordine" è più chiaro di
  "Aggiungi all'ordine" quando l'ordine è già pagato IT-012. "Upsell", "bump" non vanno mai a schermo.
- **Evidenza.** CONVENZIONE/PRACTITIONER: framework di practitioner (PR-073 grado C, PC-002/PC-003 grado D); +17,18% Aagaard
  (riportato dal riferimento); 17% abbandoni per checkout complicato (riportato da Baymard).
- **Errori comuni.** Tre bump; bump non pertinente; prezzo nascosto nella descrizione; upsell prima della conferma di
  pagamento; rifiuto piccolo e grigio.
- **Collegamenti.** PR-073, PC-003, PC-002, PR-074, PR-036, DP-017, DP-026; design CTA-020, CTA-006, FC-014; FX-057, FX-068, FX-090,
  FX-091, FX-134, FX-135; OF-032, OF-033, OF-034, CT-030, IT-022; elementi `security-seals`, `price-display`, `value-stack`.
- **Fonti.** Baymard *Cart abandonment rate*; Acquisition.com *$100M Money Models*.

## Miti e citazioni sbagliate

- "Il decoy funziona sempre": la dimostrazione Economist è ipotetica e il decoy sparisce quando un attributo è percettivo
  (Frederick, Lee & Baskin 2014, riportato dal riferimento).
- "Togliere il simbolo € aumenta la spesa": l'8,15% di Yang et al. 2009 non è significativo nel modello completo (riportato da
  Cornell CHR).
- "Mostrare l'annuale come default aumenta sempre il fatturato": non verificato (risultati GoodUI a pagamento) e gli sconti
  profondi abbassano l'LTV (riportato dal riferimento).
