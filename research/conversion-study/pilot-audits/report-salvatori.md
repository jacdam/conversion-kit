# Audit · salvatorinorcia.com

**Cliente:** Salvatori Norcia — salumificio artigianale familiare, a Norcia dal 1980. E-commerce proprio su WooCommerce. Spedizione gratuita sopra 89 €. Obiettivo della homepage: portare all'acquisto nello shop.
**Base:** rilievo strumentale del 20/11/2026 su mobile (390×664) e desktop (1366×768) + catalogo di tecniche di conversione con evidenza graduata (A–D). Ogni raccomandazione cita la scheda che la sostiene. Dove serve l'occhio umano, è scritto "da verificare a occhio".

## Verdetto

**4/10 — vetrina solida, macchina di vendita assente.** Il sito è veloce (LCP 0,8 s desktop, 1,8 s mobile), ordinato e con un asset raro: 45 anni di storia a Norcia. Ma la prima schermata vende il logo invece del prodotto, la spedizione gratuita non dice la soglia, e in tutta la homepage non c'è una recensione, una stella, un logo di pagamento o un numero che provi che qui si compra con fiducia. Per un e-commerce alimentare la prova sociale è la leva con l'evidenza più solida del catalogo (SP-017, grado A): oggi è a zero.

## Le 3 leve

**1. Rifare la prima schermata: promessa al posto del logo.** Sopra la piega oggi ci sono due loghi (header 133×70 + hero 300×158, tre su desktop per via dello slider) e l'H1 è "Salvatori Norcia" — il nome, non una promessa. Il titolo è addirittura sotto la piega su entrambi i dispositivi (Y 966 su schermo da 664; Y 928 su 768). La scheda ATF-002 chiede un blocco autosufficiente: headline con il risultato ("Salumi di Norcia, dal nostro laboratorio a casa tua in 48 h" — tempi da verificare col titolare), sottotitolo, **una** CTA, un elemento di prova. "A Norcia dal 1980" è il segnale di autorità più forte che avete (AU-008, C) ed è sepolto a 8.000 px su mobile, dodici schermate sotto: va nell'hero. Sostenuto da: CP-015 (chiarezza della promessa), CP-026 (specificità), ATF-003 (il 52% dello spazio sopra la piega in media è sprecato: qui lo occupa un logo), FD-019 (effetto alone: il primo elemento visto decide il giudizio su tutto).

**2. Costruire la prova sociale da zero.** Nessuna recensione, nessuna stella, nessun badge in tutta la pagina. Le prime 5 recensioni per prodotto sono il salto più grande (SP-015, B); numero e media insieme contano più della sola media (SP-017, A); le stelle vanno vicino a titolo, prezzo e pulsante (SP-046, C). Piano concreto: attivare le recensioni WooCommerce con email post-ordine e badge "acquisto verificato" (SP-019), concentrare la raccolta sui bestseller, poi rating aggregato (Google o Trustpilot) accanto alla CTA dell'hero (SP-062). Nel footer e al checkout: ragione sociale, P.IVA, indirizzo del laboratorio (AU-009) e loghi dei metodi di pagamento (AU-024) — fiducia di base che ai piccoli e-commerce rende più che ai grandi (AU-022).

**3. Dire la soglia: "Spedizione gratuita sopra 89 €", ovunque.** La top bar oggi recita solo "SPEDIZIONE GRATUITA": senza soglia è ambigua, e l'ambiguità su costi e condizioni frena (FD-030, B). La spedizione gratuita è l'asset vero del sito: va comunicata come regalo con la soglia esplicita in top bar e pagina prodotto (RE-019), e in carrello con barra di avanzamento "ti mancano X € per la spedizione gratuita" (PR-031; IP-007 goal gradient, B; RR-013, B). Costo quasi nullo, è configurazione WooCommerce.

## Lettura sezione per sezione

**Hero.** Slider a 2 slide con logo bianco e CTA "Scopri i Prodotti" duplicata (Y 497 e Y 550 su desktop). Lo slider raddoppia gli elementi senza aggiungere informazione; con il "VISITA LO SHOP" del header, l'utente ha 3 CTA equivalenti nella prima schermata: Hick-Hyman dice di ridurre le opzioni dove serve velocità (AT-017, B). Un solo hero statico, una sola CTA. Foto di prodotto al posto del logo: per un alimentare l'appetibilità visiva è la prova — da verificare a occhio la qualità delle foto attuali.

**Prova.** Assente (vedi leva 2). Unico segnale: "dal 1980", mal posizionato.

**Offerta / spedizione.** Soglia 89 € mai dichiarata in pagina (vedi leva 3). Nessun riferimento a tempi di consegna o confezionamento refrigerato: per salumi spediti è un'obiezione reale da anticipare (FD-030).

**Categorie / prodotti.** 8 categorie in lista verticale, ognuna con titolo H2 + link identico al titolo: struttura ridondante che su mobile occupa ~3.800 px (Y 3.039 → 6.817). Nessun prodotto, prezzo o bestseller in homepage: il playbook e-commerce mette bestseller e segnali di domanda (SP-028) davanti alle categorie. Mostrare 4–6 prodotti di punta con prezzo e stelle accorcia il percorso all'acquisto.

**CTA.** Testi generici ("Scopri i Prodotti", "Salumi"): nessuna CTA parla di comprare o di cosa succede dopo. I link di categoria su mobile sono alti 37 px, sotto il minimo pratico di 44 px per i bersagli touch (MO-002).

**Form e newsletter.** In fondo convivono un form contatti (3 campi) e la newsletter (email + consenso privacy). La newsletter non offre nulla in cambio: un incentivo (es. ricettario o soglia sconto primo ordine) e una riga di prova ("unisciti a N iscritti" solo sopra soglia, SP-038) sono il minimo. Il consenso non preselezionato è corretto (DP-016). I campi non hanno attributi `autocomplete`: attrito evitabile. A 10.700 px di profondità la vede quasi nessuno: valutare un invito a metà pagina.

**Mobile.** Pagina da 11.167 px (~17 schermate), nessun elemento fisso: niente menu persistente né barra CTA sticky, che su mobile e-commerce ha evidenza di test positiva (MO-003). H1 sotto la piega; la prima schermata contiene telefono, email, "SPEDIZIONE GRATUITA" e due CTA — densa ma senza promessa (ATF-001, ATF-002).

## Appendice: fatti misurati

Rilievo del 20/11/2026, homepage.

| Metrica | Mobile 390×664 | Desktop 1366×768 |
|---|---|---|
| Altezza pagina | 11.167 px (~16,8 schermate) | 7.192 px (~9,4 schermate) |
| Load / LCP | 1.817 ms / 1.836 ms | 1.247 ms / 808 ms |
| H1 "Salvatori Norcia" | Y 966 (sotto la piega) | Y 928 (sotto la piega) |
| Loghi sopra la piega | 2 (65×34 header; 288×152 hero) | 3 (133×70; 2× 300×158, slider) |
| CTA "Scopri i Prodotti" | 1 (Y 595) | 2 duplicate (Y 497, Y 550) |
| CTA totali in pagina | 12 | 21 (8 di menu fisso) |
| Link categorie | 8, altezza 37 px (<44 px touch) | 8, altezza 37 px |
| "A NORCIA DAL 1980" | Y 8.000 | Y 5.032 |
| Form contatti | 3 campi, Y 10.163, senza `autocomplete` | 3 campi, Y 6.615 |
| Newsletter | email + checkbox privacy, Y 10.709, nessun incentivo | Y 6.615 |
| Elementi fissi | 0 | menu di navigazione |
| Recensioni / stelle / trust badge / loghi pagamento | 0 | 0 |
| Soglia spedizione gratuita dichiarata | no (solo "SPEDIZIONE GRATUITA") | no |
| Title / meta description | presenti e sensati | presenti e sensati |

Schede citate: ATF-001, ATF-002, ATF-003, CP-015, CP-026, AT-017, FD-019, FD-030, AU-008, AU-009, AU-022, AU-024, SP-015, SP-017, SP-019, SP-028, SP-038, SP-046, SP-062, RR-013, PR-031, IP-007, RE-019, MO-002, MO-003, DP-016.

## Limiti di questo audit

- Analisi basata su dati strumentali della sola homepage: **non** sono stati esaminati pagine prodotto, carrello e checkout, dove in e-commerce si decide gran parte della conversione (guest checkout, costi totali, wallet: AF-022, AF-041, AF-027). Meritano un audit dedicato.
- Nessun dato di analytics (traffico, tasso di conversione, punti di abbandono): le priorità sono ipotesi fondate sull'evidenza del catalogo, non su misure di questo sito.
- Qualità di foto, colori e resa tipografica: da verificare a occhio.
- Le schede di grado C/D (es. AU-008, SP-046) vanno trattate come test da misurare, non come certezze; nessuna stima di incremento percentuale è possibile né seria senza dati.
