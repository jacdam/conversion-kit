# Playbook per tipo di sito

Come combinare le schede in [principles/](./README.md) per ciascun tipo di sito: **quali tecniche**, **in che ordine sulla
pagina** e **in che ordine nel funnel**. I playbook sono una sintesi editoriale: le evidenze (studi, test, numeri e link)
stanno nelle schede citate per ID. Dove un'evidenza è debole o non replicata, la scheda lo dice; qui la tecnica compare
comunque se è prassi diffusa, con una nota.

Il design visivo (ordine dei blocchi come layout, above the fold, gerarchia, bottoni, popup come UI) è nello studio
parallelo `design/`. Qui "ordine sulla pagina" indica la **sequenza degli argomenti persuasivi**, non il layout.

## Indice

1. [Fondamenta comuni a tutti i siti](#1-fondamenta-comuni-a-tutti-i-siti)
2. [Servizi e consulenza](#2-servizi-e-consulenza)
3. [E-commerce](#3-e-commerce)
4. [SaaS](#4-saas)
5. [Info product (corsi, coaching, membership)](#5-info-product-corsi-coaching-membership)
6. [Personal brand](#6-personal-brand)
7. [Lead generation locale](#7-lead-generation-locale)
8. [Matrice tecniche × tipo di sito](#8-matrice-tecniche--tipo-di-sito)
9. [Varianti "massima pressione"](#9-varianti-massima-pressione)

---

## 1. Fondamenta comuni a tutti i siti

### 1.1 La diagnosi prima delle tattiche

1. **Livello di consapevolezza del traffico** (CP-002…CP-006, PE-011). Decide la lunghezza, l'apertura e l'ordine degli argomenti.
   Traffico *most/product aware* (brand, retargeting): offerta e prezzo subito. Traffico *problem/unaware* (social a freddo):
   prima il problema, la storia o il meccanismo, poi l'offerta.
2. **Sofisticazione del mercato** (CP-007…CP-011). Nei mercati saturi la promessa da sola non basta: serve un *meccanismo
   unico* (CP-013) o l'identificazione (CP-011, EM-022).
3. **Coinvolgimento e rischio percepito** (FD-002 ELM, PE-012). Acquisti costosi o rischiosi: via centrale, quindi prove,
   dettagli e copy lungo (CP-066). Acquisti d'impulso: via periferica, quindi segnali rapidi (stelle, badge, prezzo, urgenza).
4. **Una diagnosi strutturata con un framework**: MECLABS (FW-001), LIFT, Fogg (FD-050/AF-033), Value Equation (PR-065).
   Vedi [frameworks.md](./frameworks.md).
5. **Ricerca sul linguaggio del cliente** prima di scrivere: VOC e message mining (CP-030), review mining (CP-031),
   JTBD e le quattro forze (CP-032).

### 1.2 Lo scheletro persuasivo di qualunque landing

| # | Funzione | Schede principali |
|---|---|---|
| 1 | **Pertinenza immediata**: il visitatore riconosce che è il posto giusto | PE-001 message match, PE-002 DTR, PE-003 per sorgente, CP-078 eyebrow |
| 2 | **Promessa chiara e specifica** | CP-015 value proposition, CP-016 headline, CP-026 specificità, CP-014 USP, CP-094 only statement |
| 3 | **Prova rapida** a ridosso della promessa | SP-046 stelle vicino al titolo, SP-037 loghi, SP-032 contatori, AU-003 media |
| 4 | **Problema e costo dell'inazione** | CP-034 PAS, EM-010, PR-081 costo dell'inazione, FD-005 loss aversion, FD-009 (attenzione: il framing di perdita nei messaggi non ha vantaggio medio) |
| 5 | **Meccanismo / come funziona** | CP-013 unique mechanism, AF-038 cosa succede dopo, AF-039 trasparenza del processo, FD-071 labor illusion |
| 6 | **Benefici e trasformazione** | CP-028 FAB, CP-029 "e quindi?", EM-028 trasformazione, EM-023 future pacing, CP-090 outcome |
| 7 | **Prove profonde** | SP-034 casi con numeri, SP-035 testimonianze specifiche, SP-026 video, AU-016 case study, CP-027 proof stacking |
| 8 | **Offerta e prezzo** | PR-001 ancora, PR-008 tre livelli, PR-010 piano consigliato, PR-069 value stack, PR-071 bonus |
| 9 | **Rischio rimosso** | RR-001, RR-002/003 garanzie, RR-029 microcopy vicino alla CTA, RR-037 matrice dei rischi |
| 10 | **Obiezioni** | CP-074, CP-075/RR-030 FAQ, RR-028 testimonianze anti-obiezione, CP-079/RR-031 per chi è / per chi non è |
| 11 | **Motivo per agire ora** | SC-016 countdown reale, SC-031 bonus a scadenza, SC-023 posti limitati, SC-050 stack di urgenza credibile |
| 12 | **Azione a basso attrito** | AF-013, AF-018 campi, IP-041 breadcrumb, CP-070/071 CTA, CP-073 microcopy, FD-046 BYAF |
| 13 | **Dopo il clic** | PC-001 thank-you page, PC-028 "cosa succede ora", PC-005 rimorso |

Regole trasversali:

- **Un obiettivo per pagina.** Ogni opzione in più ha un costo (AF-007, AF-008, FD-081). Quanto costi davvero dipende dal contesto (AF-006).
- **La credibilità prima della pressione.** Urgenza e scarsità funzionano quando sono credibili (SC-036, SC-039, SC-040).
  Su visitatori a bassa fiducia, l'urgenza aumenta lo scrutinio (SC-038) e la reattanza (FD-045).
- **Un motivo per ogni richiesta**: un "perché" accanto a ogni campo, prezzo, scadenza e limite (FD-076, CP-054, CP-096, SC-014).
- **Specificità ovunque**: numeri precisi, nomi, date, situazioni (AU-013, CP-026, AT-022).
- **Testa sempre.** Molte "best practice" falliscono in test reali. Le schede segnalano dove l'evidenza è debole
  (AF-034 sui nudge, SC-048 su urgenza e scarsità).

### 1.3 Il funnel comune

```
Attenzione  → Pertinenza → Fiducia → Desiderio → Decisione → Azione → Conferma → Espansione → Passaparola
(AT, CP-016)  (PE)         (AU, SP)   (EM, CP)     (PR, RR, SC) (AF, IP)  (PC-001/005) (PC-002/025) (PC-013/016)
                                                         ↘ abbandono → RC (RC-001…RC-031)
```

---

## 2. Servizi e consulenza

**Contesto.** Acquisto ad alto rischio e alto valore. Il buyer compra *la persona o il team* e il *risultato*, non un
oggetto. Il nemico principale è l'incertezza sulla competenza e sull'esito. L'azione tipica è una call, una richiesta di
proposta o una candidatura. Visite ripetute, decisione lenta, spesso più decisori.

### 2.1 Leve dominanti

1. **Autorità specifica e verificabile**: AU-016 case study, AU-013 numeri precisi, AU-014 terze parti, AU-015 ricerca
   proprietaria, AU-029 contenuti come prova di expertise, AU-041 campione gratuito di competenza, AU-042 libri e talk.
2. **Social proof di pari simili**: SP-039 "persone come te", SP-037 loghi dei clienti, SP-034 casi con numeri, SP-055 testimonianze con nome, foto e ruolo.
3. **Inversione del rischio per servizi**: RR-004 garanzia di risultato, RR-021 progetto pilota, RR-022 call gratuita,
   RR-025 paga dopo i risultati, RR-034 "lavoriamo finché", PR-061 pilot pricing.
4. **Offerta productizzata**: PR-063 servizi a prezzo fisso, PR-077 livelli DIY/DWY/DFY, PR-062 retainer o progetto,
   PR-070 naming (MAGIC), PR-066 Grand Slam Offer, PR-068 lista ostacoli → soluzioni.
5. **Qualificazione e attrito buono**: AF-015, IP-037 application funnel, SC-029 offerte su candidatura,
   SC-025 slot limitati, CP-079 per chi è / per chi non è.
6. **Calore + competenza**: AU-031, AU-006 volto e storia del fondatore, AU-036 similarità, AU-017 pratfall (solo per chi è già percepito competente), AU-019 messaggi two-sided.

### 2.2 Ordine sulla pagina (homepage o landing di servizio)

1. **Eyebrow + headline orientata al risultato** per un pubblico preciso (CP-078, CP-090, CP-015). Formula utile: risultato + per chi + in quanto tempo/come (PR-065: dream outcome, tempo, sforzo).
2. **Prova rapida**: loghi clienti o un numero di risultato verificabile (SP-037, AU-034).
3. **CTA primaria a basso impegno** con microcopy (CP-072, CP-073, RR-029). Esempi: "Prenota una call di 20 minuti", "Ricevi l'audit".
4. **Problema nel linguaggio del cliente** (CP-030, CP-034, EM-035 empatia esplicita) e **costo dell'inazione** (PR-081).
5. **Metodo con nome e fasi** (CP-086, CP-013, AF-039, FD-071): mostra il lavoro per rendere visibile il valore.
6. **Case study strutturati**: situazione, ostacolo, intervento, risultato con numeri (AU-016, SP-034, SP-035).
7. **Offerta**: pacchetti productizzati, con il piano centrale consigliato (PR-063, PR-008, PR-007, PR-010). Il prezzo
   va mostrato o almeno ancorato (PR-079 "mostrare il prezzo vs contattaci"; PR-001, PR-081).
8. **Garanzia con nome** (RR-016, RR-004, RR-034) e **rischi del buyer** smontati uno per uno (RR-037).
9. **Chi c'è dietro**: fondatore o team con foto reali e credenziali (AU-006, AU-030, AU-002, AU-042).
10. **Per chi è / per chi non è** (CP-079): qualifica e aumenta la desiderabilità (AF-015).
11. **FAQ come copy di vendita** (CP-075): tempi, prezzi, cosa succede dopo la call, cosa serve dal cliente.
12. **Scarsità reale di capacità** (SC-025 slot al mese, SC-023 cohort) + CTA finale (CP-070).

### 2.3 Funnel

| Fase | Tecniche |
|---|---|
| Ingresso freddo | RE-008 content "give first", RE-006 "regala i segreti, vendi l'implementazione", IP-018 scorecard, RE-010 audit gratuito, IP-019 lead magnet |
| Primo impegno | IP-040 two-step opt-in, IP-041 breadcrumb (prima le domande facili), AF-020 multi-step, AF-021 campi sensibili per ultimi |
| Qualificazione | IP-037 candidatura, AF-015 attrito buono, IP-035 scelta precoce |
| Prenotazione | IP-038 la call come impegno, AF-038 chiarezza sul dopo, AF-036 promemoria, AF-035 implementation intentions ("martedì alle 15, link qui") |
| Prima della call | RC-024 speed-to-lead, PC-028 email "cosa succede ora", AU-016 case study inviati prima, RE-004 messaggio personale, PE-022 video personalizzato |
| Proposta | IP-003 door-in-the-face (pacchetto alto, poi quello giusto), PR-001 ancora, PR-077 livelli, RR-021 pilota, PR-048 rate con sovrapprezzo |
| Recupero | RC-026 follow-up, RC-027 nurturing, RC-021 downsell (pacchetto DIY, workshop), RC-016 winback |
| Dopo la firma | PC-005 riduzione del rimorso, PC-008 time to value, PC-009 peak-end, PC-010 momenti memorabili, PC-014/PC-013 referral |

### 2.4 Errori tipici

- Headline sull'azienda ("Siamo un'agenzia…") invece che sul risultato del cliente (CP-090, CP-029).
- Prove generiche ("clienti soddisfatti") invece di casi specifici (CP-026, SP-035).
- Nessun prezzo né ancora: il visitatore si ancora da solo, spesso in basso (FD-007, PR-079).
- Form lungo senza motivazioni (AF-018, CP-096); telefono obbligatorio all'inizio (AF-021).

---

## 3. E-commerce

**Contesto.** Molti prodotti, decisioni ripetute e spesso rapide. La pagina prodotto e il carrello sono il campo di
battaglia. Il visitatore confronta e abbandona facilmente. La social proof quantitativa (recensioni) ha l'evidenza più
solida del catalogo.

### 3.1 Leve dominanti

1. **Recensioni e UGC**: SP-013, SP-015 (le prime recensioni contano molto), SP-016 (meglio un rating sotto il 5), SP-017 volume e valenza, SP-019 acquirente verificato, SP-020 (le recensioni negative aumentano la credibilità), SP-025 foto clienti, SP-047 Q&A, SP-046 stelle vicino a titolo e CTA, SP-062 rating di terze parti.
2. **Popolarità e domanda**: SP-028 bestseller, SP-029 trending, SP-041 "chi ha comprato questo…", SC-020 alta domanda, SC-019 stock basso, SC-034 sold-out adiacenti.
3. **Prezzo e promozioni**: PR-002 prezzo barrato, PR-039 percentuale o assoluto (rule of 100), PR-040 bonus o sconto, PR-041 BOGO, PR-036 bundle, PR-031 soglia di spedizione gratuita, PR-013/PR-014 terminazioni e left digit, PR-087 prezzo per unità, PR-047 BNPL.
4. **Rischio**: RR-011 politica di reso indulgente, RR-012 reso gratuito, RR-013 spedizione gratuita, RR-002 garanzia, RR-010 durata della garanzia, AU-040 politica di reso visibile.
5. **Attrito nel checkout**: AF-022 guest checkout, AF-023 account forzato, AF-024 cause di abbandono, AF-027 wallet, AF-041 costo totale visibile in anticipo, AF-042 metodi di pagamento attesi, PR-030 costi extra.
6. **Fiducia nel pagamento**: AU-022 trust seal, AU-023 sicurezza percepita, AU-024 loghi dei pagamenti, AU-009 dati aziendali.
7. **Urgenza logistica**: SC-035 cut-off di spedizione, SC-018 timer del carrello, SC-027 flash sale, SC-026 drop.

### 3.2 Ordine sulla pagina prodotto (sequenza persuasiva)

1. **Nome + beneficio principale** (CP-028, CP-090) e **stelle con numero di recensioni** (SP-046, SP-017).
2. **Prezzo con ancora e formato** (PR-002, PR-017, PR-018, PR-020) + rate (PR-047) + soglia di spedizione gratuita (PR-031).
3. **Segnali di domanda e disponibilità** (SC-019, SC-020, SP-028) e **cut-off di consegna** (SC-035).
4. **Varianti con default intelligente** (AF-005, PR-088 aggiungere una taglia grande per alzare la scelta).
5. **CTA + rassicurazioni accanto**: reso, spedizione, garanzia, pagamento sicuro (RR-029, RR-011, AU-024).
6. **Bullet di benefici concreti e sensoriali** (EM-026, AT-022, CP-062), con simulazione d'uso (EM-030, design: vedi design/).
7. **Recensioni con foto, filtri e risposte del brand** (SP-025, SP-022, SP-020).
8. **Q&A** (SP-047) e **FAQ su taglie, spedizione e resi** (CP-075).
9. **Bundle e cross-sell** (PR-036, SP-041, PC-004).
10. **Storia del brand e del fondatore** per i DTC (EM-008, AU-006).

### 3.3 Funnel

| Fase | Tecniche |
|---|---|
| Atterraggio da ads | PE-001 message match, PE-003 per sorgente, SP-053 UGC ads coerenti con la pagina |
| Cattura del primo contatto | RC-002 timing dei popup, RC-003 spin-to-win, RC-004 popup a due step, RC-005 incentivo e segmentazione, RE-019 spedizione gratuita come dono |
| Navigazione | AF-012 raccomandazioni, PE-015 personalizzate, IP-016/PE-018 quiz di prodotto, AF-010 scelta sequenziale, AF-007 meno opzioni |
| Carrello | IP-007 goal gradient verso la soglia, PR-031 spedizione gratuita, PC-003/PR-073 order bump, SC-018 timer, PR-030 costi visibili |
| Checkout | AF-022, AF-026 one-click, AF-027 wallet, AU-023, AF-041 |
| Abbandono | RC-006/RC-007 email di carrello e timing, RC-008 incentivo o no, RC-009 SMS, RC-010 browse abandonment, RC-011/RC-012 retargeting, RC-013 back-in-stock, RC-014 calo di prezzo, RC-015 wishlist |
| Dopo l'acquisto | PC-002 upsell one-click, PC-011 unboxing, PC-012 surprise & delight, PC-018 tempi della richiesta di recensione, PC-025 da acquisto ad abbonamento, PC-020 fedeltà, PC-013 referral, PC-029 "come ci hai conosciuto" |

### 3.4 Note

- Il numero di recensioni conta quanto la media: con pochi dati il visitatore diffida (SP-017, SP-031 backfire dei numeri bassi).
- Gli sconti abituali addestrano ad aspettare la promozione (RC-008; DP-035 il saldo permanente).
- La personalizzazione troppo visibile diventa inquietante (PE-019).

---

## 4. SaaS

**Contesto.** Il prodotto si prova prima di comprarlo. La conversione si gioca in più tappe: visita, signup, attivazione,
pagamento, espansione. La pricing page è la pagina di decisione. Nel B2B decidono in più persone e serve chiarezza
sulla categoria.

### 4.1 Leve dominanti

1. **Chiarezza di posizionamento**: CP-015, CP-091 differenziazione esplicita, CP-092 posizionamento (Dunford), CP-093 category design, CP-087 il nemico, CP-032 JTBD.
2. **Prova del prodotto**: IP-042 prova prima della registrazione, RR-023 demo, RR-015 dimostrazioni, AF-016 labor illusion, AU-021 trasparenza operativa.
3. **Modello di prova**: PR-033/RR-019 freemium, PR-034 free trial, PR-035 reverse trial, RR-018 trial con o senza carta, RE-012 trial come dono, FD-010 endowment.
4. **Architettura dei piani**: PR-008 tre livelli, PR-005 decoy, PR-007 compromesso, PR-009 center-stage, PR-010/SP-040 piano più scelto, PR-012 ordine dei prezzi, PR-024 toggle annuale, PR-085 numero di piani, PR-087 metrica di prezzo, PR-060 localizzazione.
5. **Attivazione**: IP-023 aha moment, IP-043 checklist di onboarding, IP-008 progresso regalato, IP-009 barre di progresso, IP-028 investment (Hooked), IP-029 valore memorizzato, PC-008 time to value, PC-022 IKEA effect.
6. **Fiducia B2B**: SP-037 loghi, AU-016 case study, AU-035 benchmark, AU-022 sicurezza e conformità, AU-033 supporto umano visibile, RR-020 disdici quando vuoi.
7. **Retention e recupero**: RC-017 save flow, RC-018 dunning, RC-019 retention mirata per sensibilità, PC-027 customer success, AF-043 attrito asimmetrico, DP-021/DP-023 (vedi le misure di backfire in DP-052).

### 4.2 Ordine sulla homepage/landing SaaS

1. **Headline di categoria + risultato** (CP-015, CP-090) con eyebrow per il segmento (CP-078, PE-016).
2. **CTA di prova + microcopy anti-ansia**, per esempio "senza carta" o "disdici quando vuoi" (CP-071, CP-073, RR-029, RR-020).
3. **Loghi clienti e rating di terze parti** (SP-037, SP-062).
4. **Il prodotto in azione** (IP-042, RR-023, AF-039). Design: vedi design/.
5. **Problema e alternativa attuale** (CP-032 le quattro forze: push, pull, ansia, abitudine; FD-011 status quo bias; CP-087 il nemico).
6. **3-5 casi d'uso per job** (CP-090, PE-017 pagine per persona).
7. **Prove profonde**: case study con numeri, ROI (SP-034, AU-035, PR-081).
8. **Integrazioni e "servizio di migrazione"** come riduzione dell'attrito di cambiamento (FD-011, RR-037).
9. **Sicurezza e conformità** per il B2B (AU-022, AU-014).
10. **Prezzi o anteprima prezzi** (PR-079), FAQ (CP-075), CTA finale.

### 4.3 Pricing page

1. Toggle mensile/annuale con risparmio esplicito, annuale preselezionato (PR-024, AF-002).
2. Tre o quattro piani; il centrale è evidenziato come "più scelto" e il più caro sta a sinistra o in alto (PR-008, PR-010, SP-040, PR-012, PR-009). Design: vedi design/.
3. Piano enterprise come ancora (PR-001, FD-007).
4. Metrica di prezzo che cresce con il valore (PR-087, PR-057).
5. Tabella di confronto per chi deve giustificare la scelta (AF-011, FD-065).
6. Microcopy di rischio sotto ogni CTA (RR-029, RR-018, RR-020).
7. FAQ di fatturazione e cambio piano (CP-075, AF-038).
8. Prezzi in cifre "corte", senza decimali inutili (PR-020).

### 4.4 Funnel

| Fase | Tecniche |
|---|---|
| Visita | PE-002 DTR, PE-021 pagine ABM, PE-010 visitatore di ritorno, RE-009 free tool come ingresso |
| Signup | AF-029 social login, AF-018 pochi campi, IP-040 two-step, AF-044 scelta attiva sul piano |
| Attivazione | IP-023, IP-043, IP-008, IP-030 personalizzazione, PC-007 welcome sequence, AF-036 prompt tempestivi |
| Trial → pagamento | FD-010 endowment, PR-035 reverse trial, SC-042 annuncio di aumento di prezzo, SC-044 codici a scadenza, RC-029 promemoria in perdita ("perderai i tuoi progetti") |
| Espansione | PC-027, PR-064 loyalty pricing, PR-074 upsell |
| Abbandono / churn | RC-016 winback, RC-017 save flow (pausa, sconto, downgrade), RC-018 dunning |
| Passaparola | PC-013 referral (caso Dropbox), PC-015 premio e destinatario, PC-016 STEPPS |

---

## 5. Info product (corsi, coaching, membership)

**Contesto.** Il valore è intangibile e la promessa di trasformazione è centrale. Il mercato è molto sofisticato: le
promesse sono già state fatte tutte. Lo strumentario direct response classico (sales page lunga, VSL, lanci, value
stack, bonus, scadenze) nasce qui. È il tipo di sito con più tecniche ad alta pressione nel catalogo.

### 5.1 Leve dominanti

1. **Big idea, meccanismo unico, sofisticazione**: CP-012, CP-013, CP-009/CP-010, CP-001 canalizzare il desiderio di massa, CP-051 starving crowd.
2. **Trasformazione e identità**: EM-028, EM-022, EM-023 future pacing, EM-009 BAB, EM-032 appartenenza, IP-006 labeling, IP-033 etichette d'identità.
3. **Storia**: EM-001 trasporto narrativo, EM-008 origin story, EM-007 viaggio dell'eroe, CP-045 headline-storia, CP-044 i sei tipi di lead, CP-046 slippery slide, CP-047/CP-048 curiosità e open loop.
4. **Costruzione dell'offerta**: PR-065 Value Equation, PR-066 Grand Slam Offer, PR-069 value stack, PR-071 bonus, PR-070 naming, PR-072 irresistible offer, PR-077 DIY/DWY/DFY, PR-075 value ladder.
5. **Garanzie aggressive**: RR-003 condizionata, RR-005 meglio del rimborso, RR-006 rimborso doppio, RR-007 anti-garanzia, RR-009 tassonomia di Hormozi, RR-016 garanzia con nome.
6. **Urgenza strutturata**: SC-032 lancio con apertura e chiusura del carrello, SC-017 countdown evergreen per utente, SC-031 fast action bonus, SC-033 early bird, SC-023 posti limitati, SC-013 picco prima della chiusura, RC-022 sequenza di chiusura, RC-023 replay a scadenza.
7. **Prezzo**: PR-080 quando rivelare il prezzo, PR-001 ancora (valore totale dello stack), PR-025 prezzo al giorno, PR-048 rate con sovrapprezzo, PR-076 tripwire, PR-073/PC-003 order bump, PC-002 upsell one-click.

### 5.2 Ordine della sales page (lunga)

1. **Pre-headline di qualificazione** (CP-078) + **headline con promessa, meccanismo e tempo** (CP-016, CP-019 4U, CP-013).
2. **Lead**: storia, segreto, problema o promessa a seconda della consapevolezza (CP-044, CP-002…CP-006).
3. **Storia di origine e scoperta del meccanismo** (EM-008, CP-045, EM-001).
4. **Agitazione del problema e falsi rimedi**: perché le soluzioni provate non funzionano (CP-034, EM-027, CP-087 il nemico).
5. **Meccanismo unico spiegato** (CP-013) e prove che funziona (CP-027).
6. **Fascination bullets** su cosa si impara (CP-049, CP-047).
7. **Testimonianze di trasformazione**, specifiche e simili al lettore (SP-035, SP-039, SP-026).
8. **Presentazione dell'offerta**: ogni componente col suo valore, stack, poi bonus (PR-069, PR-071, PR-068, IP-005/RE-014 "e non è finita").
9. **Ancora di prezzo** (valore dello stack, costo dell'alternativa, costo dell'inazione) poi **prezzo** (PR-001, PR-081, PR-025, PR-080).
10. **Garanzia con nome** (RR-016, RR-003/RR-005).
11. **Scarsità e scadenza** con un motivo (SC-031, SC-023, SC-017, FD-076).
12. **Per chi è / per chi non è** (CP-079), **FAQ** (CP-075), **riepilogo stack + CTA**, **P.S.** (CP-069).

### 5.3 Funnel

| Modello | Sequenza |
|---|---|
| Lancio (PLF) | contenuti di pre-lancio gratuiti (RE-017, RE-008) → apertura del carrello → bonus a scadenza (SC-031) → chiusura con sequenza di urgenza (SC-032, RC-022, SC-013) |
| Webinar | registrazione (IP-036) → promemoria (AF-036, AF-035) → webinar value-first (RE-017, FW Perfect Webinar in [frameworks.md](./frameworks.md)) → offerta con stack (PR-069) → replay a scadenza (RC-023) |
| Evergreen | lead magnet (IP-019) → tripwire (IP-020, PR-076) → order bump (PC-003) → upsell one-click (PC-002) → downsell (RC-021) → offerta core con countdown per utente (SC-017) |
| Quiz | quiz (IP-016, PE-018) → risultato personalizzato (FD-078 effetto Barnum) → offerta consigliata (PR-010) |
| High ticket | contenuto → candidatura (IP-037, SC-029) → call (IP-038) → deposito (IP-039) |
| Retention | PC-023 community, IP-024 streak, IP-027 badge e livelli, PC-024 habit loop, RC-017 save flow |

---

## 6. Personal brand

**Contesto.** Il prodotto è la persona: le idee, il punto di vista, la fiducia accumulata. Il sito converte quasi sempre
verso un **primo impegno** (newsletter, lead magnet, call, prenotazione di un talk) più che verso un acquisto. La
relazione si costruisce nel tempo. Mere exposure e reciprocità contano più dell'urgenza.

### 6.1 Leve dominanti

1. **Punto di vista e differenziazione**: CP-094 only statement, CP-087 il nemico, CP-085 reframing, CP-011 identificazione, EM-027.
2. **Simpatia, somiglianza, unità**: FD-047, AU-036, FD-048/SP-060/EM-032, AU-031 calore e competenza, AU-017 pratfall, AU-019 two-sided.
3. **Autorità visibile**: AU-003 media, AU-042 libri e talk, AU-002 credenziali, AU-025/AU-026 certezza e potenziale, AU-028 messenger effect.
4. **Reciprocità e contenuto**: RE-008, RE-006, RE-007, RE-020 intent-based branding, RE-005 lead magnet come dono.
5. **Esposizione ripetuta**: FD-015 mere exposure, CP-080 illusory truth, PC-007 welcome sequence, RC-027 nurturing.
6. **Social proof di community**: SP-038 "unisciti a X iscritti", SP-058 dimensione della community, SP-054 wall of love, SP-061 la folla attira la folla.

### 6.2 Ordine sulla homepage

1. **Chi sei per chi + la promessa del tuo punto di vista** (CP-094, CP-015, CP-078).
2. **Foto reale con sguardo verso il contenuto** (AU-030, AT-012, AT-003; design: vedi design/) e **segni di autorità** (AU-003).
3. **CTA di primo impegno**: newsletter o lead magnet con il valore esplicitato (IP-019, RE-005, SP-038, CP-070, AU-039).
4. **La tua storia in breve**, con difetto ammesso (EM-008, AU-017, CP-077).
5. **Le idee chiave** (3-5 pilastri) con link ai contenuti migliori (RE-008, AU-029).
6. **Prove**: risultati di clienti o lettori, wall of love (SP-054, SP-035).
7. **Come lavorare con te**: scala di offerte dalla gratuita alla premium (PR-075, PR-077, AU-041).
8. **CTA finale** + P.S. personale (CP-069, CP-055).

### 6.3 Funnel

Contenuto gratuito (RE-008) → iscrizione (IP-040, SP-038) → welcome sequence con storia e pilastri (PC-007, EM-001) →
micro-impegni come rispondere a una mail o un sondaggio (IP-015, FD-044 effetto Ben Franklin) → offerta d'ingresso
(PR-076) → offerta principale (lancio, SC-032; oppure candidatura, IP-037) → community (PC-023) → referral (PC-013).

---

## 7. Lead generation locale

**Contesto.** Idraulici, dentisti, studi legali, palestre, ristoranti, artigiani. Il bisogno è spesso urgente o già
deciso: il visitatore cerca *chi*, non *se*. Contano la vicinanza, la disponibilità, la fiducia nelle recensioni locali e
la velocità di risposta. Molto traffico è mobile e arriva da Google o dalle mappe. L'azione è chiamare, scrivere su
WhatsApp, prenotare o chiedere un preventivo.

### 7.1 Leve dominanti

1. **Recensioni locali**: SP-014 rating e fatturato (Yelp), SP-049 benchmark BrightLocal, SP-022 risposte del titolare, SP-023 recensioni recenti, SP-062 rating Google, SP-016 rating ottimale, PC-018 tempi della richiesta.
2. **Prova di realtà locale**: AU-009 indirizzo e dati aziendali, AU-010 contatti visibili, AU-008 anni di attività, AU-030 foto reali del team e dei lavori, AU-037 uniforme e segni di ruolo, AU-043 badge verificato.
3. **Pertinenza geografica e contestuale**: PE-023 tempo, meteo, luogo, PE-001 message match ("idraulico a Monza"), GoodUI "Local Headline" (vedi PE e [../sources/05-pattern-libraries.md](../sources/05-pattern-libraries.md)).
4. **Velocità e disponibilità**: RC-024 speed-to-lead, RC-025 missed-call text back, SC-022 scarsità nelle prenotazioni, SC-045 urgenza stagionale, AF-036 promemoria.
5. **Rischio**: RR-008 garanzia implicita, RR-017 warranty come segnale, RR-034 "lavoriamo finché", RR-026 acconto rimborsabile, PR-078 Godfather Offer, PR-043 prezzo più basso garantito.
6. **Prezzo**: PR-019 tondo o preciso, PR-021 togliere il simbolo di valuta (contesti tipo menu), PR-063 pacchetti a prezzo fisso, AF-041 costo totale in anticipo, PR-027 prezzo partizionato (con cautela).

### 7.2 Ordine sulla pagina

1. **Servizio + zona + disponibilità** nella headline (PE-001, CP-078, CP-026).
2. **Stelle Google con numero di recensioni** (SP-046, SP-062).
3. **Azione immediata**: chiama, WhatsApp, prenota; più un'alternativa a basso impegno, il preventivo in 2 passi (AF-020, IP-041). Design: vedi design/.
4. **Rassicurazioni operative**: tempi di intervento, prezzo trasparente, garanzia sul lavoro (AF-041, RR-034, AU-008).
5. **Foto reali di lavori e team** (AU-030, SP-025 foto dei clienti, EM-009 prima/dopo).
6. **Recensioni con nome, quartiere e servizio** (SP-039, SP-055, SP-023).
7. **Prezzi o fasce indicative** (PR-079, PR-063) o un **calcolatore di preventivo** (IP-017).
8. **Zona servita, orari, indirizzo, P.IVA, certificazioni** (AU-009, AU-004).
9. **FAQ** (CP-075) e CTA ripetuta.

### 7.3 Funnel

Ricerca o mappe (PE-001) → chiamata o form (AF-018, AF-021 telefono come unico campo sensibile) → **risposta entro minuti**
(RC-024, RC-025) → conferma con "cosa succede ora" (PC-028) → promemoria dell'appuntamento (AF-036) → lavoro →
richiesta di recensione al momento giusto (PC-018) → sorpresa (PC-012) → richiamo stagionale (SC-045, RC-016) → referral
locale (PC-013, PC-015).

---

## 8. Matrice tecniche × tipo di sito

Peso relativo delle leve per tipo di sito: ●●● dominante · ●● importante · ● utile · — marginale. È una sintesi
editoriale delle sezioni precedenti, non un dato misurato.

| Leva | Servizi | E-commerce | SaaS | Info product | Personal brand | Locale |
|---|---|---|---|---|---|---|
| Recensioni quantitative (SP-013…SP-023) | ● | ●●● | ●● | ● | ● | ●●● |
| Case study / testimonianze specifiche (SP-034, SP-035) | ●●● | ● | ●●● | ●●● | ●● | ●● |
| Loghi clienti (SP-037) | ●●● | — | ●●● | ● | ●● | ● |
| Autorità e credenziali (AU-001…AU-005) | ●●● | ● | ●● | ●● | ●●● | ●● |
| Dati di realtà locale (AU-008…AU-010) | ●● | ●● | ● | ● | ● | ●●● |
| Scarsità di stock e domanda (SC-019…SC-022) | — | ●●● | — | ● | — | ●● |
| Scadenze e lanci (SC-016, SC-017, SC-031, SC-032) | ● | ●● | ● | ●●● | ●● | ● |
| Capacità limitata (SC-023, SC-025, SC-029) | ●●● | — | ● | ●● | ●● | ●● |
| Architettura dei piani (PR-005…PR-012) | ●● | ● | ●●● | ●● | ● | ● |
| Value stack e bonus (PR-069, PR-071) | ●● | ● | ● | ●●● | ●● | ●● |
| Psicologia delle cifre (PR-013…PR-021) | ● | ●●● | ●● | ●● | ● | ●● |
| Promozioni e bundle (PR-036…PR-041) | ● | ●●● | ● | ●● | ● | ●● |
| Garanzie (RR-002…RR-009) | ●● | ●● | ● | ●●● | ●● | ●● |
| Trial, freemium, demo (RR-018…RR-023) | ●● | ● | ●●● | ● | ● | ● |
| Resi e spedizione (RR-011…RR-013) | — | ●●● | — | — | — | ● |
| Riduzione dell'attrito nel checkout/form (AF-018…AF-027) | ●● | ●●● | ●● | ●● | ● | ●●● |
| Quiz, calcolatori, scorecard (IP-016…IP-018) | ●● | ●● | ●● | ●●● | ●● | ●● |
| Attivazione e onboarding (IP-023, IP-043) | ● | ● | ●●● | ●● | ● | — |
| Storia e trasformazione (EM-001, EM-008, EM-028) | ●● | ●● | ● | ●●● | ●●● | ● |
| Reciprocità e contenuto (RE-005…RE-010) | ●●● | ● | ●● | ●●● | ●●● | ●● |
| Personalizzazione per sorgente/segmento (PE-001…PE-003, PE-016) | ●● | ●● | ●●● | ●● | ● | ●●● |
| Recupero dell'abbandono (RC-006…RC-015) | ● | ●●● | ●● | ●● | ● | ● |
| Speed-to-lead e follow-up (RC-024…RC-026) | ●●● | — | ●● | ● | ● | ●●● |
| Upsell e order bump (PC-002, PC-003) | ● | ●●● | ●● | ●●● | ● | ● |
| Referral (PC-013…PC-015) | ●● | ●● | ●●● | ●● | ●● | ●● |

---

## 9. Varianti "massima pressione"

Le tecniche del ramo DP sono catalogate per completezza. Ecco dove si innestano in ciascun playbook e con quale
effetto misurato. Prima di usarle, leggi in ogni scheda il campo *Quando funziona / quando no*: molte hanno effetti di
backfire misurati su fiducia, abbandono o resi (DP-052).

| Tipo di sito | Varianti DP tipiche | Schede | Note sull'effetto |
|---|---|---|---|
| E-commerce | stock e attività falsi, timer che si resettano, prezzo di riferimento fittizio, preselezioni, sneak into basket, drip pricing | DP-010, DP-012, DP-013, DP-034, DP-016, DP-017, DP-018 | drip pricing con effetto misurato sul campo (DP-018); dark pattern lievi e aggressivi con effetto dose-risposta (DP-003, DP-004) |
| SaaS | trial che diventa a pagamento, disdetta difficile, auto-renew di default, confirmshaming, nagging | DP-020, DP-021, DP-023, DP-026, DP-029 | per l'auto-renew di default l'effetto netto può essere negativo (DP-023) |
| Info product | countdown evergreen non dichiarato, "solo per oggi" permanente, social proof gonfiata, rate che nascondono il totale | DP-010, DP-011, DP-035, DP-013, DP-040 | i cue di scarsità hanno un costo di fiducia misurato (SC-039) |
| Lead gen locale | recensioni acquistate o filtrate, bait and switch sul prezzo | DP-014, DP-015, DP-038 | i filtri delle piattaforme rimuovono una quota misurata di recensioni (DP-015) |
| Tutti | cookie consent orientato, gerarchia visiva falsa, trick wording, layering di più pattern | DP-028, DP-027, DP-025, DP-050 | i pattern combinati sono cumulativi (DP-050); la suscettibilità varia per istruzione, età e pressione temporale (DP-051) |
