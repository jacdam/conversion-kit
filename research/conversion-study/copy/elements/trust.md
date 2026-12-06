# Elementi · Fiducia e obiezioni (EL-031…EL-037)

Copy degli elementi della famiglia `trust` di `sites/conversion-library/`: garanzia, sigilli di sicurezza nei campi di
pagamento, striscia di rassicurazioni, blocco del fondatore, "per chi è / per chi non è", FAQ sulle obiezioni, confronto
con le alternative. Qui il copy lavora sul rischio percepito: ogni slot risponde a "e se va male?" con un fatto, una
condizione chiara o una persona con nome. Riferimento: `.github/skills/conversion-elements/references/trust.md`,
`design/rules/social-proof-ui.md` (SP-016…SP-020 design), `design/rules/forms-checkout.md` (FC-016),
`design/rules/pricing-tables.md` (PT-014, PT-015). Segnaposto: OF-017, OF-024 offerta e garanzia, OB-004, OB-006 obiezioni e FAQ,
PF-021 prova, CT-031 micro-copy, IT-024 italiano.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Meta-analisi sulla politica di reso (21 articoli) | la leniency aumenta gli acquisti più dei resi; quella sui **tempi** riduce i resi | riportato da Janakiraman, Syrdal & Freling 2016, [J. Retailing](https://ideas.repec.org/a/eee/jouret/v92y2016i2p226-235.html) |
| Abbandoni per mancanza di fiducia nei dati della carta (adulti USA, ultimi 3 mesi) | 19% | riportato da Baymard, [Perceived security of payment form](https://baymard.com/blog/perceived-security-of-payment-form) |
| Cause di abbandono: costi extra / consegna lenta / politica di reso | 40% / 20% / 13% | riportato da Baymard, [Cart abandonment rate statistics](https://baymard.com/lists/cart-abandonment-rate) |
| Resi a pagamento e spesa successiva | −75–100% di spesa entro due anni per chi paga il reso | riportato da Bower & Maxham 2012, [J. Marketing](https://doi.org/10.1509/jm.10.0419) |
| Quota Hershey's a prezzo zero | dal 27% al 69% | riportato da Shampanier, Mazar & Ariely 2007, [Zero as a Special Price](https://web.mit.edu/ariely/www/MIT/Papers/zero.pdf) |
| Foto del fondatore al posto della stock "signora con cuffie" | +35% richieste di consulenza | riportato dal riferimento `trust.md` (MarketingExperiments, ATF-009) |
| Condizioni nascoste in piccolo | 30,1% contro 14,8% di accettazione | riportato dal riferimento (Luguri & Strahilevitz; DP-019) |

### EL-031 · Guarantee badge and block (`guarantee`)
- **Regola.** Slot di testo e limiti:
  - **riga sotto il bottone**: ≤ 55 caratteri, durata + tipo + condizione minima (`30 giorni soddisfatti o rimborsati · Condizioni`).
  - **sigillo**: numero ≤ 3 cifre + unità (`60 giorni`) + 2–3 parole (`rimborso completo`).
  - **riga accanto al sigillo**: ≤ 70 caratteri, come si attiva (`Rimborso completo entro 60 giorni con una email all'assistenza.`).
  - **nome della garanzia** (named-conditional): ≤ 35 caratteri, con il risultato dentro (`La garanzia dei primi 10 clienti`).
  - **promessa condizionata**: formula "Se non [risultato] entro [tempo], [rimedio]" ≤ 140 caratteri + condizione di accesso
    ≤ 100 caratteri.
  - **paga a risultato**: titolo ≤ 60 caratteri + passi numerati ≤ 60 caratteri ciascuno.
  - **doppia garanzia**: titolo + incondizionata breve + condizionata lunga, ≤ 50 parole per blocco.
  - **SaaS**: 3 voci ≤ 35 caratteri (`Nessuna carta`, `Disdici in 2 clic dalle Impostazioni`, `Esporti i dati quando vuoi`).
  - **timeline di prova** (100 notti): tappe ≤ 40 caratteri.
  - **garanzia di servizio**: ≤ 160 caratteri con cosa copre e per quanto.
  - **sezione con termini**: promessa ≤ 100 caratteri + `Come funziona` in 3 passi + termini in chiaro (stesso corpo del testo).
- **Perché funziona.** Sposta il rischio sul venditore (RR-001), e la durata lunga aumenta gli acquisti più di quanto
  aumenti i resi (RR-010, RR-011, meta-analisi). Una garanzia con nome si ricorda e diventa parte dell'offerta (RR-016,
  PR-082); quella condizionata sul risultato regge prezzi alti (RR-003, RR-004; tassonomia RR-009). Le condizioni dette
  chiaramente sono ciò che la rende credibile.
- **Come si scrive.** 1) Scegli il tipo (FX-079 incondizionata, FX-080 condizionata, FX-081 oltre il rimborso, FX-082 di
  servizio). 2) Durata in numero. 3) Come si attiva in una frase ("una email", "dalle Impostazioni"). 4) Cosa resta al
  cliente anche se chiede il rimborso (FX-081). 5) Condizioni nello stesso corpo del testo, a un clic. 6) Nome solo se la
  garanzia è distintiva; "Garanzia ferrea" e simili sono vuoti.
- **Template.**
  - sotto il bottone: `30 giorni soddisfatti o rimborsati, senza domande · Condizioni` · `Rimborso completo entro 60 giorni` (`esempio nostro`)
  - accanto al prezzo: `60 giorni · rimborso completo` + `Basta una email all'assistenza. Rimborsiamo entro 5 giorni lavorativi.` (`esempio nostro`)
  - condizionata con nome: `La garanzia dei primi 10 clienti: se non firmi 10 nuovi clienti paganti entro 90 giorni, ti rimborsiamo 1.400 € e continuiamo a lavorare con te gratis. Vale se hai completato i 6 moduli e inviato almeno 40 proposte.` (`esempio nostro`)
  - paga a risultato: `Paghi 0 € finché il costo per contatto non scende sotto i 40 €.` + `Settimane 1–4: rifacciamo l'account Google Ads, senza compenso.` (`esempio nostro`)
  - doppia: `Due garanzie, il rischio è nostro.` / `Incondizionata · 14 giorni: guarda i primi due moduli. Non fa per te? Scrivici e ti rimborsiamo tutto.` / `Sul risultato · 90 giorni: …` (`esempio nostro`)
  - servizio: `Garanzia 12 mesi senza perdite: se lo stesso tubo perde di nuovo entro un anno, torniamo e lo ripariamo gratis, pezzi e manodopera.` (`esempio nostro`)
  - oltre il rimborso: `I modelli restano tuoi, anche se chiedi il rimborso.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: riga sotto il bottone con link alle condizioni.
    - media: sigillo con durata accanto al prezzo + come si attiva.
    - alta: garanzia con nome e condizione sul risultato + "oltre il rimborso", ripetuta nel P.S. (FX-123) e nella CTA finale.
    - `DP` "Garantito al 100%*" con condizioni in 10 px grigio (solo flaconi sigillati, entro 7 giorni, reso a carico del
      cliente, rimborso in buono). Effetto: 30,1% contro 14,8% di accettazione con informazione nascosta (riportato dal
      riferimento; DP-019); backfire: richieste di rimborso negate diventano recensioni negative e chargeback. Lo stesso per
      "disdici quando vuoi" se serve una telefonata (DP-021).
- **Esempi reali.** Wood 2001 (JMR, 3 esperimenti): resi indulgenti riducono il rischio percepito negli acquisti a distanza;
  Suwelack, Hogreve & Hoyer 2011 (2 esperimenti): la garanzia soddisfatti o rimborsati aumenta l'intenzione d'acquisto e la
  disponibilità a pagare un sovrapprezzo (riportati dal riferimento). Nessun A/B pubblico verificato sulla UI del badge.
- **In italiano.** "Soddisfatti o rimborsati" è la formula riconosciuta in Italia; va sempre con la durata IT-024. Il diritto
  di recesso di 14 giorni è già un obbligo per le vendite online B2C in UE: una "garanzia di 14 giorni" non è un vantaggio
  percepito, quindi la garanzia che vende parte da 30 giorni o aggiunge qualcosa (reso gratuito, rimborso senza reso).
  "Senza domande" è più naturale di "senza fare domande".
- **Evidenza.** FORTE (meta-analisi): leniency e durata (Janakiraman et al. 2016; RR-010 e RR-011 grado A). Ricerca:
  Wood 2001; Suwelack et al. 2011. CONVENZIONE sulle garanzie con nome (RR-016, grado C).
- **Errori comuni.** "Garanzia di qualità" senza contenuto; durata assente; termini solo nelle condizioni generali; 14 giorni
  presentati come vantaggio; garanzia lontana dal prezzo.
- **Collegamenti.** RR-001, RR-002, RR-010, RR-011, RR-003, RR-004, RR-009, RR-016, PR-082, DP-019, DP-021; design SP-017 (design),
  PT-014, CTA-010, CTA-012; FX-079, FX-080, FX-081, FX-082, FX-123; OF-017, OF-018, OF-024, CT-011, CT-031, IT-024; elementi `cta-cluster`, `price-display`,
  `closing-cta`, `objection-faq`.
- **Fonti.** Wood 2001; Janakiraman et al. 2016; Suwelack, Hogreve & Hoyer 2011.

### EL-032 · Security seals on payment fields (`security-seals`)
- **Regola.** Slot di testo e limiti:
  - **titolo del blocco carta**: ≤ 22 caratteri (`Pagamento sicuro`, `Dati della carta · cifrati`).
  - **riga di cifratura**: ≤ 60 caratteri, cosa succede ai dati (`Cifrato dall'inizio alla fine. Non salviamo il numero della carta.`).
  - **processore**: `Pagamenti gestiti da Stripe` / `oppure paga con carta, protetto da Stripe`.
  - **bottone di pagamento**: lucchetto + verbo + totale (`Completa l'ordine · 197,00 €`).
  - **due sigilli** (two-seals): nome + una riga ≤ 70 caratteri ciascuno (`PCI-DSS livello 1. La tua carta non passa dai nostri server.`).
  - **B2B**: `Carta · gestita da Stripe, 3-D Secure` / `Bonifico SEPA · fattura con IBAN, paghi entro 30 giorni`.
  - **donazioni**: lucchetto + ente + numero di registrazione.
  - **spiegazione al focus**: ≤ 160 caratteri che compare quando si entra nel campo carta.
  - **riga accanto al bottone**: politica di reso + data di consegna (FC-016).
- **Perché funziona.** La sicurezza percepita al checkout è una causa diretta di abbandono (AU-023, AF-024); i marchi di
  pagamento noti sono notati di più dei sigilli generici (AU-024, AU-022). Il testo che spiega cosa succede ai dati
  sostituisce la vaghezza di "100% sicuro".
- **Come si scrive.** 1) Un'etichetta breve sopra il blocco. 2) Una frase che dice un fatto tecnico comprensibile (chi
  gestisce il pagamento, cosa non salvate). 3) Massimo 1–2 marchi riconoscibili. 4) Totale nel bottone. 5) Niente
  superlativi ("ultra-sicuro", "100% safe"). Formula: FX-069 (rassicurazioni in checkout).
- **Template.**
  - titolo + riga: `Pagamento sicuro` / `Cifrato dall'inizio alla fine. Il numero della carta va direttamente a Stripe, noi non lo vediamo.` (`esempio nostro`)
  - bottone: `Completa l'ordine · 197,00 €` · `Paga 42,50 €` · `Dona 10 € al mese` (`esempio nostro`)
  - sotto il bottone: `Cifratura a 256 bit · Visa · Mastercard` (`esempio nostro`)
  - B2B: `Bonifico SEPA · ricevi la fattura con IBAN e paghi entro 30 giorni` (`esempio nostro`)
  - al focus: `Pagamento sicuro. La carta arriva al nostro processore su connessione cifrata. Fieldnote non vede né salva il numero completo.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: marchi nel campo carta (stile Stripe Checkout) e lucchetto nel bottone.
    - media: blocco carta incapsulato con titolo, riga di cifratura, due marchi.
    - alta: due sigilli con nome e spiegazione + protezione acquirente (`Articolo non arrivato o diverso? Rimborso completo.`) per negozi poco noti.
    - `DP` muro di otto badge generici in footer (`SSL SECURE · 100% SAFE · VERIFIED · TRUSTED STORE`) senza ente. Effetto:
      nessun dato di uplift; backfire: lontani dai campi non agiscono (SP-016 design, CTA-010) e badge senza ente sembrano
      disegnati in casa.
- **Esempi reali.** CXL eye-tracking sul checkout Brooklinen (340 partecipanti): PayPal notato dal 67% contro McAfee 54%
  (p = 0,045), il 62% ha dichiarato preoccupazioni di sicurezza (riportato da CXL Institute, *Trust seals*). Siti senza
  enfasi sul campo carta scesi dall'89% (2012) al 66% (2016) (riportato da Baymard).
- **In italiano.** "Pagamento sicuro" è lo standard; "transazione protetta" è burocratico IT-026. Nomina i metodi che il
  pubblico italiano riconosce (PayPal, Satispay, bonifico, contrassegno dove offerto) come rassicurazione in sé.
  "3-D Secure" resta in inglese.
- **Evidenza.** PRACTITIONER: 19% abbandoni per fiducia nei dati carta (riportato da Baymard); 67% contro 54%, p = 0,045
  (riportato da CXL). AU-022/AU-023/AU-024 grado C.
- **Errori comuni.** "Sito sicuro al 100%"; sigilli in footer; lucchetto senza testo; bottone "Invia" senza totale.
- **Collegamenti.** AU-023, AU-022, AU-024, AU-044, AF-024; design SP-016 (design), FC-016, FC-017, CTA-010; FX-069, FX-064;
  CT-029, CT-031, IT-026; elementi `benefit-strip`, `guarantee`, `third-party-widget`.
- **Fonti.** Baymard *Perceived security of payment form*; Baymard *Site seal trust*; CXL Institute *Trust seals*.

### EL-033 · Benefit and reassurance strip (`benefit-strip`)
- **Regola.** Slot di testo e limiti:
  - **voce**: 3–4 per striscia, ciascuna ≤ 32 caratteri, parola chiave in grassetto + condizione (`Spedizione gratuita sopra i 60 €`).
  - **barra in alto**: un messaggio ≤ 45 caratteri (o rotazione di 2).
  - **banda a colonne**: promessa in grassetto ≤ 24 caratteri + riga ≤ 45 caratteri (`Rimborso in 90 giorni` / `Anche a confezione finita`).
  - **progresso carrello**: `Ti mancano 12,00 € per la spedizione gratuita` → `Spedizione gratuita`.
  - **pill** in listing: ≤ 18 caratteri (`Consegna gratuita`, `Fatto a Faenza`).
  - **registro editoriale**: etichetta ≤ 14 caratteri + affermazione ≤ 50 caratteri (`Consegna · Gratuita, 2–3 giorni lavorativi`).
  - **rate**: `o 3 rate senza interessi da 430,00 € · Come funziona`, sempre accanto al prezzo pieno.
  - **SaaS**: numero + etichetta (`1 h 52 min · tempo mediano di prima risposta, lun–ven`).
  - **numeri grandi**: cifra ≤ 4 caratteri + riga ≤ 35 caratteri (`100 · notti per provarlo a casa`).
  - **servizio locale**: 3 voci ≤ 35 caratteri (`Da te entro 2 ore a Roma`, `Prezzo fisso prima di iniziare`, `Assicurati, RC 2 milioni €`).
- **Perché funziona.** Toglie le tre cause principali di abbandono dette prima che si presentino: costi extra, consegna,
  resi (RR-012, RR-013, AU-040). "Gratis" ha un effetto sproporzionato (prezzo zero, Shampanier et al.); la leniency sul
  reso aumenta gli acquisti (RR-011). Le garanzie sono anche segnali di qualità (RR-017).
- **Come si scrive.** 1) Una voce per ognuna delle obiezioni operative della categoria (costo spedizione, tempi, reso,
  pagamento, assistenza). 2) La parola chiave all'inizio, la condizione dopo. 3) Numeri reali: soglia, giorni, ore. 4) Non
  mettere qui benefici del prodotto: questa striscia parla di rischio e logistica. Formule: FX-048 (benefit strip in 3
  parole), FX-120 (rassicurazioni operative), FX-089 (rate).
- **Template.**
  - PDP: `Spedizione gratuita sopra i 60 €` · `Reso gratuito in 30 giorni` · `Consegna in 2–3 giorni` · `Paghi anche con PayPal` (`esempio nostro`)
  - banda: `Consegna gratuita · in tutta l'UE con l'abbonamento` · `Rimborso in 90 giorni · anche a confezione finita` · `Salti o metti in pausa · quando vuoi dall'account` (`esempio nostro`)
  - editoriale: `Prodotto a · Biella, dal Lanificio Sella` / `Consegna · gratuita, 2–3 giorni lavorativi` / `Resi · entro 30 giorni, ritiro a domicilio` (`esempio nostro`)
  - SaaS: `1 h 52 min · prima risposta mediana, lun–ven` · `Mensile · disdici dalle Impostazioni` · `CSV + API · esporti tutti i dati, con ogni piano` (`esempio nostro`)
  - locale: `Da te entro 2 ore a Roma · Prezzo fisso prima di iniziare · Assicurati, RC 2 milioni €` (`esempio nostro`)
  - numeri: `100 notti per provarlo · 10 anni di garanzia sul telaio · 48 h spedito dal laboratorio di Treviso · 0 € per restituirlo` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: registro editoriale senza icone.
    - media: 4 voci sotto il bottone.
    - alta: progresso verso la spedizione gratuita nel carrello con l'importo esatto mancante e un prodotto suggerito
      (`Aggiungi i calzini, 12 €`).
    - `DP` rate al posto del prezzo pieno (`Solo 3 × 430 €` in grande, 1.290 € nascosto) o BNPL come spinta all'acquisto
      d'impulso. Effetto: abbassa il dolore di pagare (PR-047); backfire: DP-040 (BNPL come nudge) e prezzo percepito
      nascosto (DP-019).
- **Esempi reali.** Bower & Maxham 2012 (J. Marketing, dati sul campo di 4 anni): chi ha pagato il reso ha ridotto la spesa
  successiva del 75–100% in due anni; con reso gratuito la spesa è aumentata (riportato dal riferimento). Shampanier, Mazar &
  Ariely 2007: Hershey's dal 27% al 69% a prezzo zero (riportato dal riferimento).
- **In italiano.** "Reso gratuito" e "spedizione gratuita" sono le forme più cercate e riconosciute; "free" mai IT-021. Il
  "Made in Italy" va scritto in forma concreta (città, laboratorio): "Fatto a Faenza" è più credibile di "100% Made in
  Italy". IVA: `IVA inclusa` accanto al prezzo per il B2C.
- **Evidenza.** FORTE su leniency del reso (RR-011 grado A) e prezzo zero (Shampanier et al. 2007). Ricerca sul campo: Bower &
  Maxham 2012. PRACTITIONER: cause di abbandono 40/20/13% (riportato da Baymard).
- **Errori comuni.** Benefici del prodotto mischiati alle rassicurazioni; "Qualità garantita"; condizioni mancanti
  ("Spedizione gratuita*"); cinque voci che vanno a capo su mobile.
- **Collegamenti.** RR-012, RR-013, RR-011, RR-017, AU-040, PR-047, DP-040, DP-019; design US-009, SP-017 (design), FC-016, CTA-010;
  FX-048, FX-089, FX-120, FX-060; OF-015, OF-024, CT-011, IT-021, IT-022; elementi `announcement-bar`, `guarantee`, `price-display`, `cta-cluster`.
- **Fonti.** Baymard *Cart abandonment*; Bower & Maxham 2012; Shampanier, Mazar & Ariely 2007.

### EL-034 · Founder and authority block (`founder-block`)
- **Regola.** Slot di testo e limiti:
  - **eyebrow**: ≤ 30 caratteri, chi incontrerai (`Con chi lavorerai`, `Chi la fa`, `Fatto da`).
  - **nome**: nome e cognome.
  - **ruolo**: ≤ 50 caratteri, specializzazione + per chi (`Consulente prezzi per SaaS indipendenti`).
  - **credenziali**: 3–4 righe ≤ 70 caratteri, ognuna con un numero o un nome riconoscibile (`9 anni a fissare i prezzi in due aziende software`).
  - **citazione o metodo**: ≤ 35 parole in prima persona.
  - **firma** (letter): nome scritto + ruolo.
  - **contatto diretto**: email o LinkedIn con verbo (`Scrivimi: marta@…`).
  - **lettera del fondatore**: titolo ≤ 50 caratteri (`Perché facciamo un solo coltello`) + 150–300 parole.
  - **autorità per numeri** (B2B senza volto): 3 cifre + etichetta ≤ 40 caratteri.
  - **timeline**: anno + ruolo ≤ 50 caratteri.
  - **limite onesto** (two-sided): `In cosa sono brava` / `Cosa non faccio` + 2–3 voci ciascuno.
  - **team strip**: nome + ruolo + anni ≤ 55 caratteri a persona.
  - **card mobile**: `Fatto da` + nome + una riga sulla produzione ≤ 80 caratteri + `Leggi la storia di Giulia →`.
- **Perché funziona.** Un volto reale e credenziali concrete costruiscono competenza e calore (AU-006, AU-002, AU-031); il
  contatto visibile dice "c'è qualcuno" (AU-010); ammettere un limite rende credibili le competenze (AU-019, AU-017). Nei
  servizi personali chi vende è il prodotto.
- **Come si scrive.** 1) Ruolo per chi, non "esperta di marketing". 2) Credenziali verificabili: anni, numeri, aziende,
  albi e numeri d'iscrizione. 3) Citazione di metodo, non di valori ("Non tratto il ginocchio: capisco perché fa il lavoro
  dell'anca"). 4) Un limite onesto se il pubblico è scettico. 5) Contatto diretto. Formule: FX-106 (credenziali in una
  frase), FX-128 (firma), FX-033 (lead storia per la lettera), FX-118 (damaging admission).
- **Template.**
  - split: `Con chi lavorerai` / `Marta Colombo` / `Consulente prezzi per SaaS indipendenti` / `9 anni a fissare i prezzi in due aziende software` · `62 pagine prezzi riscritte dal 2021` · `Docente a [corso/ente reale]` (`esempio nostro`)
  - lettera: `Perché facciamo un solo coltello` + `Nel 2017 ho comprato undici coltelli da chef in un anno e ne ho restituiti nove. Erano belli e morbidi, oppure duri e fragili.` (`esempio nostro`; FX-033)
  - metodo: `"Non tratto il ginocchio. Capisco perché il ginocchio sta facendo il lavoro dell'anca, e lo sistemiamo in sei sedute o meno." — Dott.ssa Elena Bassi, fisioterapista` (`esempio nostro`)
  - B2B per numeri: `Northbeam Advisory, dal 2012 · 140+ migrazioni ERP mid-market · 2,1 mld € di fatturato dei clienti sui nostri sistemi · 0 avvii falliti dal 2016` (`esempio nostro`)
  - due lati: `Roberta Aimi, commercialista per freelance · iscritta ODCEC Milano dal 2011` / `In cosa sono brava: forfettario, partita IVA, contributi INPS` / `Cosa non faccio: società, bilanci, contenzioso` (`esempio nostro`)
  - card mobile: `Fatto da Giulia Marino, ceramista · ogni tazza tornita a mano nel suo laboratorio di Grottaglie, 22 al giorno · Leggi la storia di Giulia →` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: card compatta con avatar, ruolo e testate.
    - media: foto + credenziali + citazione + contatto prima dell'offerta.
    - alta: fondatore nell'hero con la promessa in prima persona e la CTA (`Prenota il controllo gratuito della corsa`).
    - `DP` credenziali gonfiate ("esperta riconosciuta a livello internazionale"), foto stock come fondatore, "come visto su"
      non reale (AU-003). Effetto: autorità apparente; backfire: credenziali non verificabili sono le prime che lo scettico
      controlla (AU-014).
- **Esempi reali.** MarketingExperiments: foto del fondatore al posto della stock "signora con cuffie" +35% richieste di
  consulenza (riportato dal riferimento, ATF-009). Controprova CXL (445 partecipanti, 8 home di agenzie): la versione senza
  foto dell'autorità è stata giudicata più professionale in 3 siti su 8 (riportato da CXL, *Appeal to authority*). Linee
  guida Stanford (oltre 4.500 persone): mostrare persone oneste dietro il sito e rendere facile il contatto; l'identità
  dell'operatore compare nell'8,8% dei commenti sulla credibilità (Fogg et al. 2002, riportato dal riferimento).
- **In italiano.** Titoli professionali italiani hanno peso reale: "Dott.", iscrizione all'albo con numero, "abilitato"
  IT-005. Il tu nella lettera del fondatore funziona per brand consumer; per professioni regolamentate meglio il lei o il
  noi. "CEO & Founder" su un'impresa artigiana suona fuori registro: "titolare", "fondatrice".
- **Evidenza.** PRACTITIONER: +35% (riportato dal riferimento); CXL 445 partecipanti in direzione contraria su 3 siti su 8.
  CONVENZIONE: linee guida Stanford. AU-031 calore e competenza grado B.
- **Errori comuni.** "Appassionata di…" come prima credenziale; biografia di 400 parole; foto in posa da banca immagini;
  nessun contatto; credenziali senza numeri.
- **Collegamenti.** AU-006, AU-002, AU-031, AU-010, AU-003, AU-007, AU-019, AU-017, AU-014, EM-008; design SP-020 (design), ATF-009;
  FX-033, FX-106, FX-118, FX-128; PF-021, PF-024, VO-001, VO-004, IT-004, IT-005; elementi `hero`, `press-bar`, `closing-cta`, `featured-testimonial`.
- **Fonti.** Stanford *Guidelines for Web Credibility*; CXL Institute *Appeal to authority*; NN/g *Photos as web content*.

### EL-035 · Fit qualifier (`fit-qualifier`)
- **Regola.** Slot di testo e limiti:
  - **titoli**: `Fa per te se…` / `Non fa per te se…` (o al lei `È adatto a lei se…`), ≤ 28 caratteri.
  - **voci**: 4–6 per lato, ciascuna ≤ 80 caratteri, situazione concreta con numeri (`Hai un negozio Shopify che fa tra 3.000 e 30.000 € al mese`).
  - **righe accoppiate**: sì e no speculari, ≤ 40 caratteri ciascuno (`10–200 dipendenti` / `Freelance o oltre 1.000`).
  - **autoverifica**: istruzione `Spunta quello che è vero per te` + 4 voci + riga che cambia a 3 su 4 (`Sembra proprio il tuo caso`).
  - **alternativa** (with-alternative): per ogni "no", un link a cosa usare invece ≤ 40 caratteri (`Ti basta Ledgerly Free →`).
  - **card persona**: nome della situazione ≤ 28 caratteri + riga ≤ 90 caratteri.
  - **prosa editoriale**: due paragrafi da 40–70 parole (`Questo libro è per te se…`).
  - **attaccato al prezzo**: 3 voci per lato ≤ 35 caratteri.
- **Perché funziona.** Un messaggio bilaterale che confuta è più credibile e persuasivo (AU-019, grado A); la
  qualificazione aggiunge valore percepito (AF-015) e toglie l'indecisione di chi non sa se è il caso suo (FD-082). Il
  "non fa per te" onesto è una damaging admission controllata (CP-077, CP-079, RR-031).
- **Come si scrive.** 1) "Fa per te" con situazioni misurabili (fatturato, dimensione, frequenza, strumenti già usati).
  2) "Non fa per te" con casi reali che vuoi escludere, non insulti. 3) Quando puoi, indica l'alternativa: chi non è
  in target ti ringrazia e il target si sente riconosciuto. 4) Subito dopo, l'offerta o la CTA. Formula: FX-117, FX-046.
- **Template.**
  - per te: `Hai un negozio Shopify che fa tra 3.000 e 30.000 € al mese` · `Scrivi da solo le email ai clienti e vuoi che vendano` · `Puoi dedicarci 2 ore a settimana per 6 settimane` (`esempio nostro`)
  - non per te: `Cerchi qualcuno che scriva al posto tuo` · `Il negozio non ha ancora venduto` · `Vuoi risultati in 7 giorni` (`esempio nostro`)
  - accoppiate: `Usi già HubSpot o Pipedrive` / `I contatti vivono in un foglio Excel` (`esempio nostro`)
  - alternativa: `Fatturi a meno di 5 clienti al mese? Ti basta Ledgerly Free →` (`esempio nostro`)
  - editoriale: `Questo libro è per te se hai un ristorante da 20 a 80 coperti, conosci già il tuo food cost e sospetti che il problema sia altrove. Non è per te se stai aprendo adesso: prima leggi [titolo].` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: card persona ("Lo studio con una stanza", "Il centro con due sedi").
    - media: due colonne 50/50 prima del prezzo.
    - alta: autoverifica interattiva che a 3 su 4 cambia la CTA in `Sì, è il mio caso: iscrivimi`.
    - `DP` falsi squalificanti che insultano: `NON fa per te se: ti piace restare al verde · ami le scuse · preferisci Netflix
      a costruire un impero`. Effetto: provocazione e identità (un parente del confirmshaming, DP-026); backfire: non
      squalifica nessuno, quindi non dà credibilità (AU-019 richiede un vero lato opposto) e abbassa il registro.
- **Esempi reali.** O'Keefe 1999 (meta-analisi, Communication Yearbook 22): fuori dalla pubblicità di consumo i messaggi
  bilaterali con confutazione sono più credibili e più persuasivi; quelli bilaterali senza confutazione lo sono meno
  (riportato dal riferimento).
- **In italiano.** "Fa per te se…" è naturale e corto; "È per te se…" va bene; "Questo prodotto è indicato per" è da foglietto
  illustrativo IT-026. Con il lei: `È adatto a lei se…` / `Non è adatto a lei se…`.
- **Evidenza.** FORTE sul principio (AU-019, O'Keefe 1999). CONVENZIONE sulla sezione: nessun A/B pubblico verificato
  (SP-020 design).
- **Errori comuni.** Voci generiche ("Vuoi crescere"); "non per te" che sono solo complimenti al target; sezione lontana dal
  prezzo; liste da 10 voci.
- **Collegamenti.** RR-031, AU-019, AF-015, CP-074, CP-077, CP-079, FD-082, DP-026; design SP-020 (design), CTA-012; FX-117, FX-046,
  FX-118; OB-010, OB-011, IT-004; elementi `limited-seats`, `objection-faq`, `pricing-tiers`, `comparison`.
- **Fonti.** O'Keefe 1999; Stanford *Guidelines for Web Credibility*.

### EL-036 · Objection FAQ (`objection-faq`)
- **Regola.** Slot di testo e limiti:
  - **titolo di sezione**: ≤ 40 caratteri (`Domande prima di iscriverti`, `Risposte dirette su prova, fatturazione e disdetta`).
  - **domanda**: ≤ 70 caratteri, nelle parole del cliente, spesso con il numero dentro (`390 € sono tanti. Ne vale la pena?`).
  - **risposta**: 2–4 righe, 25–60 parole: **sì/no** nella prima parola → perché → prova o dettaglio operativo (FX-109).
  - **gruppi**: etichetta ≤ 20 caratteri (`Prima di comprare` / `Dopo l'acquisto`).
  - **fallback umano**: nome + canale + tempo di risposta (`Scrivi a Sofia, lun–ven 9–18, risposta mediana 11 minuti`).
  - **card obiezione**: obiezione tra virgolette ≤ 45 caratteri + risposta ≤ 90 caratteri + link.
  - **chat**: domanda come bolla del visitatore, risposta con nome di chi risponde.
  - **ricerca**: `Filtra le domande` + `7 domande`.
  - **CTA** sotto la FAQ.
- **Perché funziona.** Ogni obiezione non risolta è una causa di abbandono (RR-030, CP-074); rispondere in modo diretto,
  anche ammettendo un limite, è più credibile (AU-019); i contenuti di risposta sono prova di competenza (AU-029). La
  testimonianza dentro la risposta smonta l'obiezione con la voce di un pari (RR-028).
- **Come si scrive.** 1) Prendi le domande da vendite, assistenza, recensioni (CP-030, CP-031, RS-011); non inventarle (NN/g).
  2) Formula la domanda come la direbbe il cliente (FX-110). 3) Prima parola: sì, no, o il numero. 4) Perché in una frase.
  5) Una prova: dato, citazione, politica. 6) Ordine: prezzo, tempo, "funziona per me", fiducia, cambio fornitore
  (FX-111…FX-116). 7) La prima aperta.
- **Template.**
  - prezzo: `390 € sono tanti. Ne vale la pena?` → `Per la maggior parte degli studenti sì: alzano la tariffa di un cliente di almeno 400 € nel primo mese. Se non succede entro 60 giorni, ti rimborsiamo.` (`esempio nostro`; FX-111)
  - tempo: `Quanto tempo mi serve a settimana?` → `Due ore. Ogni lezione dura 20 minuti, il resto è il compito sul tuo progetto.` (`esempio nostro`; FX-112)
  - "funziona per me": `Funziona sui capelli ricci?` → `Sì. Il 38% dei nostri clienti ha ricci di tipo 3 o 4: usa la temperatura bassa e il diffusore incluso.` (`esempio nostro`; FX-113)
  - fiducia: `Ho già provato due coach. Perché questo dovrebbe essere diverso?` → `Di solito il coaching fallisce tra una chiamata e l'altra. Qui hai un controllo scritto ogni lunedì. "[citazione cliente]"` (`esempio nostro`; FX-114)
  - cambio: `Non abbiamo tempo per migrare.` → `Spostiamo noi le vostre board in meno di una settimana. Gratis con ogni piano annuale.` (`esempio nostro`; FX-116)
  - reso: `Che taglia prendo?` → `La stessa delle tue sneakers. Se sei tra due, prendi la più grande: il 78% dei resi che riceviamo è "troppo piccola".` (`esempio nostro`)
  - fallback: `Hai un'altra domanda? Scrivi a Sofia in chat, lun–ven 9–18, di solito risponde in 11 minuti.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: FAQ editoriale numerata, tutte aperte, tono di lettera.
    - media: accordion con la prima aperta e CTA sotto.
    - alta: banda finale "Ultime domande" con 4 obiezioni e la CTA con scadenza (FX-129).
    - `DP` FAQ che risponde a domande facili e nasconde quelle difficili (rinnovo automatico, costi di disdetta) o risposte
      che eludono ("Contattaci per i dettagli"). Effetto: pagina più "pulita"; backfire: l'informazione nascosta è DP-019 e la
      domanda elusa diventa la recensione negativa.
- **Esempi reali.** CP-074: una pagina di Crazy Egg ricostruita sulle obiezioni, +30% (riportato dal riferimento). Baymard:
  12% abbandona perché non vede il costo totale prima, 13% per la politica di reso, 19% per la fiducia nei dati carta
  (riportato da Baymard). NN/g: le FAQ rispondono alle domande pre-acquisto e mostrano che l'azienda ascolta; raggrupparle
  per tema e non inventarle (riportato da NN/g, *FAQs still deliver value*).
- **In italiano.** "Domande frequenti" è lo standard; "FAQ" è ormai capito ma suona tecnico su siti consumer IT-022. La
  risposta italiana tende a partire da lontano ("Ottima domanda! Il nostro corso…"): parti con sì/no. Se il sito è al lei,
  anche le domande sono formulate dal punto di vista del cliente in prima persona (`Posso disdire quando voglio?`).
- **Evidenza.** PRACTITIONER: +30% (riportato dal riferimento, CP-074); cause d'abbandono (riportato da Baymard). FORTE sul
  messaggio bilaterale (AU-019). CONVENZIONE: NN/g; RR-030 grado C.
- **Errori comuni.** Domande inventate e compiacenti ("Perché siete così bravi?"); risposte da 150 parole; "Dipende";
  nessuna CTA dopo; JSON-LD `FAQPage` con risposte non visibili.
- **Collegamenti.** RR-030, CP-074, CP-030, CP-031, AU-029, RR-028, AU-019, DP-019; design SP-020 (design), PT-015, CTA-012; FX-109,
  FX-110, FX-111, FX-112, FX-113, FX-114, FX-115, FX-116, FX-120, FX-129; OB-006, OB-007, OB-009, RS-001, IT-026; elementi `closing-cta`, `pricing-tiers`,
  `guarantee`, `testimonial-card`.
- **Fonti.** NN/g *FAQs still deliver value*; Baymard *Cart abandonment*; PricingPages.design.

### EL-037 · Comparison vs alternatives (`comparison`)
- **Regola.** Slot di testo e limiti:
  - **titolo**: ≤ 55 caratteri, cosa si confronta e per chi (`Quanto costa davvero un anno di contabilità per uno studio di 3 persone`).
  - **intestazioni di colonna**: nomi delle alternative ≤ 18 caratteri, la tua per prima o evidenziata.
  - **attributi**: 5–9 righe, ≤ 32 caratteri, quelli su cui il compratore decide (prezzo per 10 utenti/anno, tempo di avvio, migrazione, assistenza).
  - **celle**: valore concreto ≤ 28 caratteri (`960 €`, `2 settimane`, `In italiano, entro 2 ore`), non solo spunte.
  - **nota di verifica**: `Prezzi e funzioni verificati il 3 novembre 2026 sui siti pubblici` ≤ 80 caratteri.
  - **DIY / agenzia / noi**: per card, costo + tempo + rischio + per chi, ≤ 40 caratteri a voce.
  - **vecchio modo / nuovo modo**: righe accoppiate ≤ 60 caratteri.
  - **costo del non fare** (do-nothing): titolo-domanda + due cifre a 12 mesi + base del calcolo.
  - **migrazione** (switch): cosa resta / cosa cambia, ≤ 60 caratteri a riga.
  - **mobile**: `Confronta con:` + selettore; `Scorri per confrontare →`.
- **Perché funziona.** Le tabelle supportano decisioni compensatorie fra poche alternative (AF-011) e riducono lo sforzo
  (Häubl & Trifts 2000); mettere lo status quo come concorrente rende visibile il costo dell'inazione (FD-011, PR-081). Le
  righe dove non vinci rendono credibili le altre (AU-019); la data di verifica rende il confronto controllabile (AU-014).
- **Come si scrive.** 1) Scegli le alternative che il compratore valuta davvero (il foglio Excel, il commercialista, il
  concorrente più citato, il non fare nulla). 2) Attributi decisivi, inclusi uno o due dove non vinci. 3) Valori, non
  spunte. 4) Data di verifica. 5) Per i servizi: fai da te / agenzia / noi con costo, tempo e rischio. Formule: FX-119
  (confronto in parole), FX-051 (bullet "X invece di Y"), FX-077 (alternativa costosa), FX-127 (costo dell'inazione).
- **Template.**
  - titolo: `Kanbo a confronto con due alternative` · `Cosa costa davvero un anno di contabilità per uno studio di 3 persone` · `Impianto fotovoltaico da 6 kW a Bologna: adesso o tra un anno?` (`esempio nostro`)
  - righe SaaS: `Prezzo, 10 utenti / anno · 960 € · 1.440 € · 1.320 €` / `Avvio · 1 giorno · 2 settimane · 1 settimana` / `Assistenza in italiano · Sì, entro 2 ore · Solo email · No` / `Integrazioni · 40 · 200+ · 120` (l'ultima riga è dove non vinci) (`esempio nostro`)
  - DIY/agenzia/noi: `Fai da te · 0 € + 60 ore · online in 2–4 mesi · impari Google Ads con il tuo budget` / `Agenzia · 1.500 €/mese + 12 mesi di contratto` / `Noi · 900 €/mese, disdici con 30 giorni di preavviso` (`esempio nostro`)
  - vecchio/nuovo: `Domenica sera a rifare i turni della settimana` / `Turni pronti dalle disponibilità in 4 minuti` (`esempio nostro`)
  - non fare: `Aspetti 12 mesi · 1.740 € pagati in bollette` / `Inizi adesso · 1.740 € che restano a te, meno la rata` (`esempio nostro`)
  - nota: `Prezzi e funzioni verificati il 3 novembre 2026 sui siti pubblici dei concorrenti.` (`esempio nostro`)
  - Varianti per livello di pressione:
    - bassa: vecchio modo / nuovo modo, nessun concorrente nominato.
    - media: tabella con 2 concorrenti, valori e data di verifica.
    - alta: costo a 12 mesi a barre + costo del non fare + CTA `Calcola il tuo risparmio`.
    - `DP` checklist truccata: righe scelte solo dove vinci (`Fatto con amore · Sì / No`), crocette per funzioni che i
      concorrenti hanno, nessuna data. Effetto: sembra una vittoria netta; backfire: chi conosce l'alternativa trova
      l'errore e scarta tutta la pagina (AU-014, AU-019); confronto ingannevole verificabile.
- **Esempi reali.** NN/g: le tabelle di confronto supportano decisioni "tra un piccolo insieme di alternative (di solito
  meno di 5–7)" e servono anche a confrontare i prodotti di un'azienda con quelli di un concorrente (riportato da NN/g,
  *Comparison tables*). Häubl & Trifts 2000 (Marketing Science): le matrici interattive riducono lo sforzo e migliorano la
  qualità della scelta (riportato dal riferimento).
- **In italiano.** In Italia la pubblicità comparativa è ammessa se verificabile e su caratteristiche essenziali: la data di
  verifica e i valori concreti sono anche la forma che regge. "Noi vs loro" suona aggressivo: `A confronto` o `Come
  si confronta con…`. Le spunte senza testo non sono accessibili né chiare: scrivi `Sì`/`No` o il valore.
- **Evidenza.** Ricerca: Häubl & Trifts 2000; O'Keefe 1999 per il bilaterale (AU-019 grado A); AF-011 grado B. CONVENZIONE/
  PRACTITIONER: nessun test di conversione verificato sulle tabelle con concorrenti (SP-019 design).
- **Errori comuni.** Dieci colonne; solo spunte; nessuna riga dove perdi; concorrenti con prezzi vecchi; tabella senza CTA
  dopo.
- **Collegamenti.** AF-011, FD-011, PR-081, AU-019, AU-014; design SP-019 (design), PT-011, PT-015, CTA-012; FX-051, FX-077, FX-119,
  FX-127; OB-014, OF-012, IT-016; elementi `pricing-tiers`, `objection-faq`, `fit-qualifier`, `before-after`.
- **Fonti.** NN/g *Comparison tables*; Häubl & Trifts 2000.

## Miti e citazioni sbagliate

- "Più sigilli metti, più ti fidano": Ozpolat et al. (vedi EL-014) trovano che un sigillo aiuta e troppi abbassano il
  completamento; i badge in footer non agiscono sui campi (SP-016 design).
- "Una garanzia lunga fa aumentare i resi": la meta-analisi Janakiraman et al. 2016 trova che la leniency sui tempi li
  riduce (riportato dal riferimento).
- "La foto del fondatore aumenta sempre la fiducia": in CXL (445 partecipanti) la versione senza foto è risultata più
  professionale su 3 siti su 8 (riportato da CXL).
