# Audit · fattureincloud.it

**Pagina:** home di https://www.fattureincloud.it · **Prodotto:** SaaS di fatturazione elettronica, leader di categoria in Italia · **Obiettivo di conversione:** avvio della prova gratuita · **Base dati:** rilevazione automatica del 20/11/2026, viewport mobile 390×664 e desktop 1366×768 (title, meta, heading, CTA, testi dei primi 3 schermi, immagini ATF, altezza pagina, tempi di caricamento). Nessuno screenshot: dove serve il giudizio visivo lo segnalo come "da verificare a occhio". Metodo: cs-audit, schede dello studio di conversione (ID citati), regole design/rules.

## Verdetto

**Voto: B.** La pagina fa bene le cose difficili: la value proposition è chiara al primo schermo (categoria + risultato + evoluzione: "semplice ora, potente quando cresci", CP-015, evidenza B), l'obiezione di migrazione è gestita già nell'hero ("Arrivi da un altro gestionale? Trasferisci fatture e anagrafiche, senza stress", FD-011, B), la FAQ finale è vero copy di vendita (CP-075) e la velocità è dentro le soglie (LCP mobile 1,9 s < 2,5 s, soglia Core Web Vitals in MO/mobile.md).

**Il problema n.1 è la distribuzione della CTA su mobile.** La pagina mobile è alta 16.182 px (~24 schermate) ma le CTA di prova sono solo due: "PROVALO GRATIS" a y 516 e "PROVA GRATIS" a y 12.847. In mezzo ci sono ~12.300 px — circa 18 schermate — senza una sola richiesta di conversione, e nessun elemento è fisso (tutti i bottoni risultano `fixed: false`). Le CTA intermedie sono navigazionali ("Scopri tutte le funzionalità", "Guarda le testimonianze"): portano via dalla pagina invece di chiudere. La regola CTA-013 chiede la CTA primaria ripetuta dopo ogni blocco persuasivo: qui chi si convince a metà pagina non ha dove cliccare.

## Le 3 leve

**1. Barra CTA sticky su mobile + ripetizione della CTA primaria.** Barra fissa in basso ("Prova gratis") quando la CTA dell'hero esce dalla vista, 64–72 px, bottone ≥ 48 px (MO-003, PRACTITIONER: drawer sticky +5,2% ordini, GrowthRock >3.000 ordini/variante; GoodUI #41, 29 test). In più, ripetere "Prova gratis" dopo i blocchi persuasivi forti — dopo i numeri (y 4.255) e dopo le testimonianze (y 9.673) — invece dei soli link "Scopri" (CTA-013). Vale anche su desktop: 9.073 px con ~6.600 px tra le due CTA di prova. *Dove:* tutta la pagina, mobile prima.

**2. Microcopy anti-ansia accanto alla CTA e asterisco da sciogliere.** Il primo schermo chiude con "Registrati gratis\*": l'asterisco introduce una condizione non spiegata nel punto di massima esitazione — ambiguità esattamente dove non deve esserci (FD-030, evidenza B, Ellsberg/Fox & Tversky; CP-073, caso Conversion Rate Experts). Le risposte esistono già nella FAQ a y 13.109 ("Cosa succede dopo la prova gratuita?", "Cosa è incluso nel piano da 4 €/mese?"): vanno portate in una riga sotto il bottone, p.es. "Senza carta di credito" o "Dopo la prova decidi tu" (RR-029, con la cautela ContentVerve: formulazioni che nominano il rischio possono peggiorare, testare). *Dove:* sotto ogni CTA di prova, a partire dall'hero.

**3. Prova sociale compatta vicino all'hero.** I numeri (Partite IVA, valutazione clienti, commercialisti) stanno a y 4.255 su mobile, ~7 schermate sotto; le testimonianze a y 9.673. Per traffico freddo i segnali periferici vanno sopra, gli argomenti in profondità (FD-002 ELM, evidenza B). Una riga compatta sotto la CTA dell'hero — rating + numero di Partite IVA — sfrutta SP-062 (rating di terze parti vicino alla CTA; Google Ads: +2% CTR medio con store ratings) e SP-037 (CXL: segnali ad alto richiamo e basso carico cognitivo). Il link "sondaggio di qualità" suggerisce che il rating sia interno: se esiste un rating terzo pubblico (store, Trustpilot), usare quello. *Dove:* hero, sotto la CTA.

## Lettura sezione per sezione

**Hero.** Forte. H1 di categoria con promessa evolutiva (CP-015), sub con i tre job (fattura, preventivi, scadenze/pagamenti), obiezione di migrazione in evidenza (FD-011). CTA mobile a y 516: dentro la fold di 664 px, entro il budget di 600 px di ATF-001. Su desktop la CTA a y 585 sfora di poco il budget di 550 px per 1366×768 (ATF-001), ma resta visibile. Manca la prova sociale ATF (leva 3) e il microcopy (leva 2). Gerarchia visiva e immagine prodotto (screenshot 555×555 su desktop): da verificare a occhio.

**Prova.** Numeri a metà pagina ("Dati concreti": Partite IVA, valutazione, commercialisti — FD-020) e testimonianze a y 9.673 con CTA "Guarda le testimonianze". Struttura giusta, posizione tardiva (leva 3). I valori effettivi non sono nel rilevamento: da verificare.

**Offerta.** La prova gratuita è il perno; il prezzo d'ingresso compare come "da 4 €/mese" nella card Forfettari (buona anticipazione, PR-079 nel playbook SaaS). Cosa include la prova e cosa succede dopo è relegato alla FAQ: va anticipato vicino alla CTA.

**Obiezioni.** Il punto più maturo della pagina: migrazione nell'hero, commercialista connesso ripetuto tre volte, FAQ con le obiezioni vere (import dati, dopo la prova, conservazione, costo per il commercialista, assistenza, multi-dispositivo) — CP-075 da manuale, copre più rischi della matrice RR-037.

**CTA.** Label "Provalo gratis" corretta (valore + gratis, CP-070), ma frequenza insufficiente (leva 1) e nessun microcopy (leva 2).

**Form.** Nessun form in pagina su mobile (`inputs: []`); su desktop solo la ricerca interna. La conversione è demandata alla pagina di registrazione: scelta pulita (pagina leggera), ma il form di signup andrebbe auditato a parte — è fuori da questo rilevamento.

**Mobile.** Veloce (load 1,5 s, LCP 1,9 s). Pagina molto lunga (16.182 px vs 9.073 desktop): legittima per un prodotto complesso, ma senza CTA sticky né ripetizioni diventa un corridoio senza porte (leva 1). Touch target: bottoni rilevati ≥ 58 px di altezza, sopra le soglie (CTA-001).

## Appendice: fatti misurati

| Dato | Mobile 390×664 | Desktop 1366×768 |
|---|---|---|
| Title | Fattura elettronica e fatturazione online \| Fatture in Cloud | idem |
| Meta description | "Prova Gratis Fatture in Cloud: il software di fatturazione elettronica online e su APP…" | idem |
| H1 | "Il software di fatturazione elettronica semplice ora, potente quando cresci" (y 126) | idem (y 248) |
| Altezza pagina | 16.182 px (~24 schermate) | 9.073 px (~12 schermate) |
| CTA di prova | "PROVALO GRATIS" y 516 · "PROVA GRATIS" y 12.847 | "PROVALO GRATIS" y 585 · "PROVA GRATIS" y 7.161 |
| Gap tra CTA di prova | ~12.331 px | ~6.576 px |
| Elementi fissi/sticky | nessuno (`fixed: false` su tutte le CTA) | nessuno |
| CTA intermedie | Scopri tutte le funzionalità (y 9.544), Guarda le testimonianze (y 11.201), Tutte le integrazioni (y 12.174) | analoghe + 8 link "Scopri/Vai a…" |
| Campi form in pagina | 0 | 1 (ricerca sito) |
| Testo hero (screen 1) | H1 + "Fattura elettronica, preventivi, scadenze e pagamenti. Tutto in un unico programma" + "Connesso con il tuo commercialista in tempo reale" + "Arrivi da un altro gestionale? Trasferisci fatture e anagrafiche, senza stress" + "Registrati gratis*" | idem |
| Immagini ATF | logo 120×40 | logo 109×36 + screenshot prodotto 555×555 |
| Sezione numeri | y 4.255 (Partite IVA, Valutazione dei clienti, Commercialisti) | y ~2.900 |
| Testimonianze | y 9.673 | y ~5.900 |
| FAQ | y 13.109, 8+ domande (import, dopo la prova, piano 4 €, conservazione, commercialista, assistenza, dispositivi) | presente |
| Load / LCP | 1.518 ms / 1.916 ms | 1.240 ms / 812 ms |
| Lang / slug | it / fattureincloud | — |

## Limiti di questo audit

- **Nessuno screenshot:** gerarchia visiva, contrasto, qualità dell'immagine prodotto, resa dei numeri e delle testimonianze sono da verificare a occhio.
- **Solo la home:** pagina prezzi, pagina di registrazione e form di signup (dove avviene la conversione vera) non sono stati rilevati.
- **Nessun dato di traffico o conversione reale:** le priorità sono basate su evidenza esterna (schede citate con grado A–D / FORTE–PRACTITIONER), non su analytics del sito; ogni leva va validata con A/B test.
- **Rilevazione puntuale** (20/11/2026): la pagina potrebbe variare per test in corso o personalizzazioni.
- I valori numerici della sezione "Dati concreti" (quante Partite IVA, quale rating) non sono stati catturati dal rilevamento.
