# Formule: popup, form ed email

Template per la cattura e il recupero: popup d'ingresso, exit intent, slide-in, testo del rifiuto (neutro e DP),
titolo del lead magnet, quiz, step dei form, email di benvenuto, oggetto e preheader, carrello abbandonato,
follow-up del lead, promemoria, SMS, lancio e chiusura, win-back, announcement bar e sticky bar mobile. Le regole di
design stanno in PO-001…PO-016, FC-001…FC-020 e US-009; la teoria in RC-, IP-, PC- e PE-009. I template di popup e
urgenza hanno varianti per livello di pressione: **bassa / media / alta / DP**. Tutti i template sono
`esempio nostro` salvo dove indicata una fonte.

## Dati di base

| Dato | Valore | Fonte |
|---|---|---|
| Conversione dei popup: con sconto vs senza | 7,45% vs 4,60% | [Wisepops 2026](https://wisepops.com/blog/popup-stats), dato vendor (in RC-005) |
| Popup con countdown vs senza | 12,84% vs 4,73% | Wisepops 2026, dato vendor (in RC-005) |
| Exit intent vs popup a scroll | 3,94% vs 5,37% | Wisepops 2026, dato vendor (in RC-001) |
| Popup multi-step vs single-step | 5,17% vs 4,62% | Wisepops 2026, dato vendor (in RC-004) |
| Carrello abbandonato: revenue per recipient, email / SMS | $6,77 / $4,48 (top 10%: $13,70 / $8,69) | [Klaviyo 2026](https://www.klaviyo.com/blog/abandoned-cart-benchmarks), >110.000 clienti, verificato |
| Click rate medio carrello abbandonato, email / SMS | 6% / 10,3% | Klaviyo 2026 (verificato) |
| Tasso medio di abbandono del carrello | 70,22% (50 studi, range 55–84%) | [Baymard 2026](https://baymard.com/lists/cart-abandonment-rate) (verificato) |
| Nome nell'oggetto: aperture | da 9,05% a 10,80% (+20%); disiscrizioni −17% | Sahni, Wheeler & Chintagunta 2018, [doi](https://doi.org/10.1287/mksc.2017.1066) (in PE-009) |
| Contatto del lead entro 1 ora vs oltre | quasi 7 volte più probabilità di qualificarlo | Oldroyd et al. 2011, [HBR](https://hbr.org/2011/03/the-short-life-of-online-sales-leads) (in RC-024) |
| SMS di promemoria e presenza agli appuntamenti sanitari | RR 1,14; presenza 67,8% senza promemoria vs 78,6% con SMS | Gurol-Urganci et al. 2013, Cochrane, [doi](https://doi.org/10.1002/14651858.CD007458.pub3) (verificato) |
| Confirmshaming trovato su ~11K siti | 169 istanze su 164 siti | [Mathur et al. 2019](https://webtransparency.cs.princeton.edu/dark-patterns/) (verificato) |

### FX-131 · Popup d'ingresso con incentivo
- **Regola.** Titolo con l'offerta in cifre (≤ 8 parole), una riga che dice cosa succede dopo, un campo (email),
  bottone con verbo di ricevere + oggetto, rifiuto neutro. Appare dopo 11–15 secondi o a una soglia di scroll, mai
  all'arrivo (PO-003).
- **Perché funziona.** Un incentivo nominato alza la conversione (con sconto 7,45% vs 4,60%, RC-005); il dono
  apre la reciprocità (RE-005); un solo campo minimizza l'attrito (AF-018, PO-009).
- **Come si scrive.** Titolo-offerta → riga di condizione → campo → bottone → rifiuto. Testo totale ≤ 30 parole.
- **Template.**
  - **Bassa.** Titolo: `La guida [argomento] in 12 pagine` · Riga: `Te la mandiamo per email, insieme a un consiglio
    a settimana.` · Bottone: `Mandami la guida`
  - **Bassa.** Titolo: `Spedizione gratuita sul primo ordine` · Bottone: `Ricevi il codice`
  - **Media.** Titolo: `−10% sul primo ordine` · Riga: `Il codice arriva subito nella tua email.` · Bottone:
    `Voglio il 10%`
  - **Media.** Titolo: `[Lead magnet] gratis per chi [pubblico]` · Riga: `Lo usano [N] [categoria].`
  - **Alta.** Titolo: `−15% solo per i prossimi [mm:ss]` · Riga: `Il codice vale fino a stasera alle 23:59.` (countdown
    reale, PO-010)
  - **DP.** Popup a schermo intero all'arrivo, X nascosta o ritardata, rifiuto confirmshaming (FX-135).
  - Compilato: "−10% sul primo ordine. Il codice arriva subito nella tua email. [Voglio il 10%] · No, grazie"
    (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Iscriviti alla newsletter" è la formula che converte meno: dì cosa arriva e ogni quanto. Il
  codice sconto va scritto "−10%" con il segno meno vero o "10% di sconto" (IT-019).
- **Evidenza.** PRACTITIONER (Wisepops 2026, OptiMonk 2026, dataset vendor; RC-002, RC-005, PO-010).
- **Errori comuni.** Popup all'atterraggio da Google su mobile (PO-011); titolo "Resta aggiornato"; 4 campi al
  primo passo.
- **Collegamenti.** RC-002, RC-005, RE-005, IP-019, AF-018; PO-003, PO-008, PO-009, PO-010, PO-011; FX-053, FX-134,
  FX-136; CT-024; elementi `popup`, `inline-capture`.
- **Fonti.** Wisepops 2026; PO-010.

### FX-132 · Exit intent
- **Regola.** Si apre quando il cursore va verso la barra o dopo inattività; titolo che riconosce l'uscita senza
  colpevolizzare, offre una cosa diversa da quella della pagina (sconto, salvataggio del carrello, versione breve,
  domanda). Per carrello e checkout, non per la lista (PO-005).
- **Perché funziona.** Ultima occasione di intercettare chi se ne va (RC-001); l'alternativa a bassa soglia
  recupera chi non è pronto all'acquisto (RC-021). Converte meno degli altri trigger (3,94%) ma su traffico che
  altrimenti è perso.
- **Come si scrive.** Riconoscimento (3–6 parole) → offerta alternativa → bottone → rifiuto.
- **Template.**
  - **Bassa.** `Prima di andare: vuoi che ti mandiamo il carrello per email?` · `Salva il carrello`
  - **Bassa.** `Hai una domanda? Rispondiamo su WhatsApp in pochi minuti.` · `Scrivici`
  - **Media.** `Ancora indeciso? Ecco la versione da [N] minuti: [risorsa].` · `Mandamela`
  - **Media.** `Spedizione gratuita se completi l'ordine adesso.` · `Torna al carrello`
  - **Alta.** `Il tuo −10% scade quando chiudi questa pagina.` · `Usa il codice ora` (solo se vero)
  - **DP.** `Aspetta! Stai per perdere questa offerta per sempre.` + rifiuto confirmshaming (FX-135).
  - Compilato: "Prima di andare: ti mandiamo il carrello per email, così lo ritrovi com'è. [Salva il carrello] · No,
    grazie" (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Aspetta!" e "Non andare via!" sono abusati; "Prima di andare" è più sobrio.
- **Evidenza.** PRACTITIONER (Wisepops 2026, in RC-001).
- **Errori comuni.** Stesso popup già visto all'ingresso (PO-015); exit intent su mobile dove il segnale non esiste;
  sconto dato a tutti in uscita (allena ad abbandonare, RC-008).
- **Collegamenti.** RC-001, RC-008, RC-021, RC-028; PO-005, PO-006, PO-015, PO-016; FX-131, FX-134; CT-024, CT-025;
  elementi `popup`.
- **Fonti.** RC-001.

### FX-133 · Slide-in di contenuto
- **Regola.** Card piccola che entra dal lato a fine articolo o al 50–70% di scroll, con una risorsa collegata al
  contenuto che si sta leggendo. Titolo ≤ 10 parole, una riga, un bottone. Si chiude e non torna nella sessione.
- **Perché funziona.** Il trigger su scroll intercetta chi è interessato (scroll 5,37%, RC-002); la pertinenza con
  il contenuto è la leva principale (Sumo: capitolo gratuito su pagina ebook, in PO-010); disturba meno di un modal
  (PO-007).
- **Come si scrive.** `[Risorsa specifica legata all'articolo]` + `[cosa ci fai]` + bottone.
- **Template.**
  - **Bassa.** `Ti è utile? La checklist di questo articolo in PDF.` · `Scarica la checklist`
  - **Bassa.** `Ogni giovedì un caso come questo. [N] iscritti.` · `Iscrivimi`
  - **Media.** `Il template che ho usato per [risultato dell'articolo].` · `Mandamelo`
  - **Media.** `Vuoi che lo controlliamo sul tuo sito? Audit gratuito di 15 minuti.` · `Prenota l'audit`
  - **Alta.** `Webinar su [argomento] giovedì alle 18. Restano [n] posti.` · `Tienimi un posto` (posti reali)
  - Compilato: "Ti è utile? Le 14 domande di questo articolo in un PDF da stampare. [Scarica la checklist]"
    (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** In un blog il tu è quasi sempre giusto, anche se il sito istituzionale usa il lei.
- **Evidenza.** PRACTITIONER (Wisepops 2026; Sumo 2019, in PO-010).
- **Errori comuni.** Slide-in generico identico in tutti gli articoli; slide-in che copre la chat o la sticky bar.
- **Collegamenti.** RC-002, IP-019, RE-005, RE-008; PO-004, PO-007; FX-136; CT-024; elementi `slide-in`.
- **Fonti.** RC-002; PO-010.

### FX-134 · Pulsante di rifiuto neutro
- **Regola.** Link di testo sotto la CTA, 2–5 parole, che dice cosa succede rifiutando senza giudicare chi
  rifiuta. Sempre visibile, leggibile (contrasto ≥ 4,5:1), con la X presente comunque.
- **Perché funziona.** Un rifiuto chiaro riduce la frustrazione e le chiusure rabbiose (DP-052); "Forse più tardi"
  come terza opzione ha perso in un test (GoodUI #57: −14,4% iscrizioni, −27,8% clic sui sì).
- **Come si scrive.** `No, grazie` o la conseguenza neutra (`Continua senza sconto`). Nessuna ironia.
- **Template.**
  - `No, grazie`
  - `Non ora`
  - `Continua senza codice`
  - `Chiudi`
  - `Vai al sito`
  - `Preferisco continuare a guardare`
  - `No, procedi con l'ordine` (upsell, FX-091)
  - Compilato: "[Voglio il 10%] · No, grazie" (`esempio nostro`)
- **Esempi reali.** GoodUI #57 "Maybe Later" (test #251, Jakub Linowski, 2019): modal a 2 scelte contro modal a 3
  con "maybe later"; iscrizioni 4,6% vs 3,9%, clic su "yes" 10,2% vs 7,4%
  ([goodui.org/patterns/57](https://goodui.org/patterns/57/), verificato).
- **In italiano.** "No, grazie" è la formula più naturale; "Rifiuta" è freddo e burocratico (IT-026).
- **Evidenza.** PRACTITIONER (1 test GoodUI, p < 0,0001 sui clic, p = 0,15 sulle iscrizioni; PO-014).
- **Errori comuni.** Rifiuto in grigio chiaro illeggibile; rifiuto che chiude e riapre al refresh; "Forse più tardi".
- **Collegamenti.** DP-026, DP-027, DP-052, CP-056; PO-014, PO-008; FX-135; CT-025; elementi `popup`, `slide-in`.
- **Fonti.** GoodUI #57; PO-014.

### FX-135 · Confirmshaming (DP)
- **Regola.** Tecnica di pressione: il link di rifiuto è scritto in prima persona come un'ammissione che fa
  vergognare ("No, preferisco pagare di più"). Catalogata con le forme ricorrenti, l'effetto misurato e il
  backfire.
- **Perché funziona.** Fa leva sulla coerenza con l'immagine di sé (IP-001) e sull'emozione nel punto di scelta
  (DP-054): per cliccare il rifiuto bisogna "dire" una frase che contraddice i propri interessi.
- **Come si scrive.** Prima persona + rinuncia al beneficio dichiarata come scelta irrazionale. Le forme
  catalogate: denaro, salute, competenza, sicurezza, cura degli altri.
- **Template.**
  - **DP · denaro.** `No grazie, preferisco pagare il prezzo pieno.`
  - **DP · competenza.** `No, so già tutto su [argomento].`
  - **DP · salute.** `Non mi interessa stare meglio.`
  - **DP · sicurezza.** `Accetto il rischio di perdere i miei dati.`
  - **DP · crescita.** `No, il mio business va bene così.`
  - **DP · ironico (più morbido).** `No grazie, mi piace [problema].`
- **Esempi reali.** Mathur et al. 2019: confirmshaming su radioshack.com, rifiuto formulato per far vergognare
  ([Princeton](https://webtransparency.cs.princeton.edu/dark-patterns/), verificato). Casi vincenti mostrati da
  OptinMonster con rifiuti di questo tipo (Wholesale Suite "No, I'm Not Interested in Profit", in PO-014), senza
  test che isoli il rifiuto.
- **In italiano.** In italiano le formule suonano più pesanti che in inglese (manca il registro ironico diffuso
  nell'e-commerce USA): l'effetto di fastidio è più probabile.
- **Evidenza.** FORTE sulla diffusione (Mathur 2019: 169 istanze su 164 siti, terzo pattern per diffusione).
  Effetto: Luguri & Strahilevitz 2021, "I don't care about protecting my data or credit history": 19,6% vs 14,8%
  di adesione (p = 0,008), effetto modesto; nello Studio 1 il confirmshaming finale non converte quasi nessuno
  ([Chicago Unbound](https://chicagounbound.uchicago.edu/law_and_economics/941/), in DP-026). Commissione Europea
  2022: nessun effetto emotivo significativo in laboratorio (abituazione). Backfire: i pattern aggressivi
  aumentano rabbia e intenzione di non tornare (DP-052, DP-003).
- **Errori comuni.** (come tecnica) usarlo in B2B o su pubblico senior, dove il fastidio supera l'effetto; usarlo
  insieme a X nascosta e timer (layering, DP-050: effetti cumulativi anche sul backfire).
- **Collegamenti.** DP-026, DP-003, DP-050, DP-052, DP-054, IP-001; PO-014, US-017; FX-134; CT-025; elementi
  `popup`.
- **Fonti.** Mathur et al. 2019, [arXiv](https://arxiv.org/abs/1907.07032); Luguri & Strahilevitz 2021,
  *Shining a Light on Dark Patterns*, Journal of Legal Analysis 13(1).

### FX-136 · Titolo del lead magnet
- **Regola.** Formato + numero + risultato + pubblico, ≤ 10 parole. Il lettore deve capire cosa riceve, quanto è
  lungo e a cosa serve, prima di dare l'email.
- **Perché funziona.** Un contenuto specifico converte più della newsletter generica (OptiMonk: ebook 7,49% vs
  newsletter 5,10%, in PO-010); il numero e il formato rendono il dono tangibile (CP-021, RE-005).
- **Come si scrive.** Parti dal risultato rapido (≤ 1 giorno). Formati: checklist, template, calcolatore, swipe,
  mini-corso, report di settore.
- **Template.**
  - `[Numero] [elementi] per [risultato] ([formato])`
  - `Il template di [documento] che usiamo con [clienti]`
  - `Checklist: [N] controlli prima di [azione]`
  - `Calcola [metrica] in [N] minuti`
  - `[N] email che [risultato], da copiare`
  - `Report [settore] [anno]: [dato chiave] su [N] [aziende]`
  - `Mini-corso: [risultato] in [N] giorni, una email al giorno`
  - Compilato: "Checklist: 23 controlli prima di lanciare uno shop Shopify" (`esempio nostro`)
  - Compilato: "Il preventivo tipo che usiamo per i bagni chiavi in mano (Word, 2 pagine)" (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Guida definitiva" e "ebook gratuito" sono stanchi; "checklist", "modello", "foglio di calcolo"
  dicono il formato (IT-016).
- **Evidenza.** PRACTITIONER (OptiMonk 2026, in PO-010); CONVENZIONE sul titolo (IP-019: nessuno studio
  indipendente).
- **Errori comuni.** Lead magnet scollegato dall'offerta a pagamento; titolo vago ("I segreti del marketing");
  formato lungo che nessuno apre.
- **Collegamenti.** IP-019, RE-005, RE-006, CP-021; PO-010; FX-040, FX-131, FX-133; HL-027, CT-024; elementi
  `inline-capture`, `lead-form`, `popup`.
- **Fonti.** PO-010.

### FX-137 · Quiz: domande e risultato
- **Regola.** 4–8 domande a scelta, facili prima e personali dopo; ogni domanda in 4–12 parole con 2–5 risposte
  nelle parole del cliente. Email prima del risultato con un motivo; risultato con un nome (profilo), una diagnosi
  in 2–3 frasi e una raccomandazione unica.
- **Perché funziona.** Micro-impegni progressivi (IP-015, IP-016) e breadcrumb (IP-041: dati personali dopo);
  il risultato personalizzato è più rilevante di una pagina generica; il progresso visibile tiene dentro (IP-007,
  IP-009).
- **Come si scrive.** Titolo del quiz → domanda 1 di situazione → domande di obiettivo e ostacolo → domanda di
  budget/tempo → email ("ti mandiamo il risultato") → pagina risultato.
- **Template.**
  - Titolo: `Che tipo di [categoria] sei? [N] domande, 2 minuti.` / `Scopri quale [prodotto] fa per te in 60 secondi.`
  - Domanda: `Da quanto tempo [attività]?` · `Qual è il problema principale adesso?` · `Cosa hai già provato?` ·
    `Quanto tempo puoi dedicarci a settimana?`
  - Risposte: in prima persona (`Ho iniziato da meno di un anno`, `Non trovo clienti nuovi`)
  - Prima del risultato: `Il tuo risultato è pronto. Dove te lo mandiamo?` + `Lo ricevi anche per email, con [extra].`
  - Risultato: `Il tuo profilo: [Nome profilo]. [Diagnosi in 2 frasi]. Per te: [raccomandazione] →`
  - Compilato: "Il tuo profilo: Pelle mista-disidratata. Hai lucidità sulla zona T ma tira sulle guance. Ti serve
    idratazione leggera, non opacizzante: il Gel 02." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Scopri" nei titoli di quiz regge (è un vero scoprire); evita "Fai il test" che suona scolastico.
- **Evidenza.** CONVENZIONE (IP-016: nessuno studio indipendente verificato; quiz 15,2% come formato popup,
  OptiMonk, in PO-010 [dato vendor]).
- **Errori comuni.** Risultato uguale per tutti; email chiesta alla prima domanda; 15 domande.
- **Collegamenti.** IP-015, IP-016, IP-041, IP-007, IP-009, IP-018; PS-016, FC-009, FC-010, PO-013; FX-138; CT-020;
  elementi `multi-step-form`.
- **Fonti.** IP-016; PO-010.

### FX-138 · Form multi-step: titoli degli step
- **Regola.** Ogni step ha un titolo-domanda di 3–8 parole e un solo argomento. Primo step facile e senza dati
  personali; contatti per ultimi, con il motivo. Indicatore di progresso con passi contati.
- **Perché funziona.** Iniziare con una domanda facile sfrutta l'impegno (IP-002, IP-041); i dati sensibili alla
  fine riducono gli abbandoni iniziali (FC-009); il progresso visibile spinge a completare (IP-007).
- **Come si scrive.** Step 1 = cosa ti serve; step 2 = dettagli; step 3 = quando/dove; ultimo = come contattarti.
  Titoli come domande del commesso, non etichette.
- **Template.**
  - Step 1: `Cosa ti serve?` / `Che tipo di [lavoro/prodotto] cerchi?`
  - Step 2: `Quanto è grande [l'ambiente/il progetto]?` / `Hai già [requisito]?`
  - Step 3: `Quando vorresti iniziare?` / `Dove si trova [l'immobile]?`
  - Ultimo: `Dove ti mandiamo il preventivo?` + riga: `Lo usiamo solo per questo preventivo.`
  - Progresso: `Passo [n] di [N]` / `Ancora una domanda`
  - Bottone intermedio: `Avanti` · bottone finale: `Ricevi il preventivo` (FX-053)
  - Compilato: "Passo 1 di 4 · Che lavoro devi fare? [Bagno] [Cucina] [Tutta la casa] [Altro]" (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Avanti" e "Indietro" come etichette dei passi; "Invia" solo se non c'è un oggetto migliore
  (IT-013).
- **Evidenza.** CONVENZIONE/PRACTITIONER (FC-009, FC-010; AF-020 breadcrumb technique; IP-041).
- **Errori comuni.** Email e telefono al primo step; step con 5 campi; progress bar che parte da 0%.
- **Collegamenti.** IP-002, IP-007, IP-041, AF-020; FC-001, FC-009, FC-010, FC-011; FX-061, FX-062, FX-137; CT-001, CT-013;
  elementi `multi-step-form`, `lead-form`.
- **Fonti.** FC-009; IP-041.

### FX-139 · Email di benvenuto
- **Regola.** Arriva entro pochi minuti dall'iscrizione. Contiene: la cosa promessa (link o codice) nelle prime 2
  righe, cosa riceverà e ogni quanto, una sola azione successiva, firma di una persona. 80–200 parole.
- **Perché funziona.** È il flusso con il click rate più alto (6,5% medio, top 10% 13,3%; Klaviyo 2026, in PC-007):
  l'attenzione è massima subito dopo l'iscrizione; mantenere la promessa subito conferma la scelta (PC-026) e fissa
  le aspettative che poi reggono le aperture (Mailchimp, FX-140).
- **Come si scrive.** Consegna → aspettative → chi sono → un passo → firma. Oggetto con la cosa promessa.
- **Template.**
  - Oggetto: `Ecco [lead magnet / codice]` / `Il tuo −10%: [CODICE]`
  - Apertura: `Ciao [Nome], ecco [cosa]: [link/codice]. Vale fino al [data].`
  - Aspettative: `Da qui in avanti ti scrivo [frequenza], di solito il [giorno]. Parlo di [argomento], niente
    altro.`
  - Chi sono: `Sono [Nome], [ruolo]. Faccio [mestiere] da [N] anni.`
  - Un passo: `Se vuoi iniziare subito, [azione unica: leggi questo / rispondi con …].`
  - Domanda di risposta: `Rispondi a questa email con [una parola: il tuo problema principale]. Leggo tutto.`
  - Compilato: "Ciao Giulia, ecco la checklist: [scarica il PDF]. Ti scrivo il giovedì, solo di negozi online.
    Se vuoi, rispondi con il tuo problema principale: leggo tutto io. — Andrea" (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Benvenuto/a nella famiglia" è stucchevole; "Ecco [cosa]" è diretto. Attenzione al genere: usa
  forme neutre ("Ciao Giulia", "Grazie per l'iscrizione") se non conosci il genere (IT-030).
- **Evidenza.** PRACTITIONER (Klaviyo 2026, dato vendor, in PC-007).
- **Errori comuni.** Lead magnet consegnato solo nella seconda email; 5 link; mittente noreply.
- **Collegamenti.** PC-007, PC-026, PC-008, RE-005; FX-066, FX-128, FX-140; CT-027, VO-004; elementi `inline-capture`.
- **Fonti.** Klaviyo 2026, [link](https://www.klaviyo.com/blog/abandoned-cart-benchmarks).

### FX-140 · Oggetto email
- **Regola.** Dice cosa c'è dentro, in 30–50 caratteri (la parte visibile su mobile), con un elemento specifico:
  nome, numero, prodotto, scadenza. Coerente con quello che l'iscritto si aspetta di ricevere.
- **Perché funziona.** Nell'analisi Mailchimp di oltre 40 milioni di email, gli oggetti con le aperture più alte
  (60–87%) descrivevano il contenuto, quelli peggiori (1–14%) suonavano come pubblicità: "the best subject lines
  tell what's inside, and the worst subject lines sell what's inside" (archivio Mailchimp). Il nome del destinatario
  aumenta le aperture del 20% (Sahni et al. 2018, PE-009).
- **Come si scrive.** Scegli il tipo (notizia, consegna, promemoria, offerta, domanda) e scrivilo piano. Una sola
  idea per oggetto.
- **Template.**
  - Consegna: `La tua checklist [argomento]` / `[Nome], il tuo preventivo`
  - Notizia: `[Prodotto] ora fa anche [funzione]`
  - Newsletter: `[Nome newsletter] #[N]: [argomento]`
  - Promemoria: `Domani alle [ora]: [evento]`
  - Offerta: `−[N]% su [categoria], fino a [giorno]`
  - Domanda: `[Nome], com'è andata con [prodotto]?`
  - Carrello: `Hai lasciato [prodotto] nel carrello`
  - Compilato: "Domani alle 18: webinar sui preventivi" (`esempio nostro`)
  - Compilato: "Marco, il tuo preventivo per il bagno" (`esempio nostro`)
- **Esempi reali.** Mailchimp, *Email Marketing Subject Line Comparison*: tra i migliori "[COMPANYNAME] Sales &
  Marketing Newsletter", "Eye on the [COMPANYNAME] Update (Oct 31 - Nov 4)"; tra i peggiori "Last Minute Gift - We
  Have The Answer", "Valentines - Shop Early & Save 10%" ([archive.org](https://web.archive.org/web/20170101075644/https://mailchimp.com/resources/research/email-marketing-subject-line-comparison/),
  verificato).
- **In italiano.** L'italiano allunga: 50 caratteri sono 7–9 parole. Le maiuscole a ogni parola sono un calco
  dall'inglese; maiuscola solo all'inizio (IT-010, IT-015).
- **Evidenza.** FORTE sul nome nell'oggetto (Sahni et al. 2018, esperimenti randomizzati); PRACTITIONER su "tell,
  don't sell" (Mailchimp, confronto dei 20 migliori e peggiori su 40 milioni di email, non un A/B).
- **Errori comuni.** Oggetto da headline pubblicitaria su una newsletter; "RE:" o "FWD:" finti; MAIUSCOLO e punti
  esclamativi; oggetto che non corrisponde al contenuto.
- **Collegamenti.** PE-009, CP-016, CP-017, CP-022, CP-023; FX-141; CT-027, HL-030, EV-007, EV-014; elementi —.
- **Fonti.** Mailchimp (archivio 2017); Sahni, Wheeler & Chintagunta 2018, [doi](https://doi.org/10.1287/mksc.2017.1066).

### FX-141 · Preheader
- **Regola.** 40–90 caratteri che completano l'oggetto con un'informazione nuova (dettaglio, beneficio, scadenza),
  non lo ripetono. Se non lo scrivi, il client mostra la prima riga del corpo (spesso "Visualizza nel browser").
- **Perché funziona.** Nella lista della casella si leggono oggetto e preheader insieme: è la seconda riga della
  headline (CP-016, sub-headline).
- **Come si scrive.** Oggetto = cosa; preheader = perché aprire ora o cosa trovi dentro.
- **Template.**
  - `Dentro: [N] [elementi], [tempo di lettura].`
  - `Vale fino a [giorno] alle [ora].`
  - `[Dettaglio concreto che l'oggetto non dice].`
  - `Ci vogliono [N] minuti. Ti spiego come.`
  - `Più [bonus] per chi [condizione].`
  - Coppia compilata: Oggetto "Il tuo preventivo per il bagno" · Preheader "Tre opzioni, dalla più semplice alla
    chiavi in mano." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** Non iniziare il preheader con "Ciao [Nome]": è già nel corpo.
- **Evidenza.** CONVENZIONE (nessun test verificato in questo studio).
- **Errori comuni.** Preheader che ripete l'oggetto; preheader assente ("Se non visualizzi correttamente…").
- **Collegamenti.** CP-016; FX-140, FX-025; CT-027, HL-030; elementi —.
- **Fonti.** CP-016.

### FX-142 · Carrello abbandonato: email 1
- **Regola.** Entro 2–4 ore (Klaviyo, RC-007). Tono di servizio: ricorda cosa c'è nel carrello (foto, nome,
  variante, prezzo), link diretto al carrello ripristinato, una riga che toglie l'ostacolo più comune (spedizione,
  resi, aiuto). Nessuno sconto. 40–100 parole.
- **Perché funziona.** È il flusso con il revenue per recipient più alto ($6,77 email; Klaviyo 2026, RC-006); chi
  ha messo nel carrello ha intenzione alta; molti abbandoni sono interruzioni, non rifiuti (Ovsiankina: tendenza a
  riprendere i compiti interrotti, RC-028).
- **Come si scrive.** Oggetto con il prodotto → riga di ricordo → foto e dettagli → bottone "Torna al carrello" →
  rassicurazione → contatto.
- **Template.**
  - Oggetto: `Hai lasciato [prodotto] nel carrello` / `[Nome], il tuo [prodotto] ti aspetta`
  - Apertura: `Ciao [Nome], abbiamo tenuto da parte il tuo carrello.`
  - Blocco prodotto: `[Foto] [Prodotto] · [variante] · € [prezzo]`
  - Bottone: `Torna al carrello` / `Completa l'ordine`
  - Rassicurazione: `Spedizione gratuita sopra € [soglia] · Reso gratuito entro [N] giorni.` (FX-120)
  - Aiuto: `Hai un dubbio su [taglia/compatibilità]? Rispondi a questa email.`
  - Compilato: "Ciao Laura, abbiamo tenuto da parte il tuo carrello: Zaino Trekking 28L, verde, 89 €. [Torna al
    carrello] Reso gratuito entro 30 giorni. Dubbi sulla misura? Rispondi qui." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Ti sei dimenticato qualcosa?" è la formula più vista: funziona ma è logora; il nome del
  prodotto nell'oggetto è più specifico.
- **Evidenza.** PRACTITIONER (Klaviyo 2026, >110.000 clienti, RPR $6,77, click rate 6%, verificato; timing 2–4 h
  raccomandazione vendor, RC-007).
- **Errori comuni.** Sconto nella prima email (allena ad abbandonare, RC-008); link alla home invece che al
  carrello; email senza immagine del prodotto.
- **Collegamenti.** RC-006, RC-007, RC-028, RC-030, PE-009; PO-006; FX-120, FX-143, FX-146; CT-027; elementi —.
- **Fonti.** Klaviyo 2026, [link](https://www.klaviyo.com/blog/abandoned-cart-benchmarks); Klaviyo, [best practices](https://www.klaviyo.com/blog/abandoned-cart-email).

### FX-143 · Carrello abbandonato: email 2-3 con incentivo
- **Regola.** Email 2 a 24–48 ore: risponde alle obiezioni (recensioni, spedizione, resi, confronto). Email 3 a 48–72
  ore: incentivo solo se il valore del carrello lo giustifica, con scadenza vera, oppure alternativa o richiesta di
  feedback.
- **Perché funziona.** Le cause di abbandono risolvibili sono costi extra (40%), consegna (20%), fiducia (19%), resi
  (13%) (Baymard): la seconda email le affronta una per una; l'incentivo dato a tutti allena ad aspettare lo sconto
  (Klaviyo, RC-008).
- **Come si scrive.** Email 2: prova + obiezione + carrello. Email 3: incentivo con scadenza o alternativa + uscita.
- **Template.**
  - **Bassa (email 2).** Oggetto: `Cosa dicono di [prodotto]` · Corpo: `★ [media] da [N] recensioni. "[citazione
    breve]" — [Nome]. Il tuo carrello è ancora qui.`
  - **Bassa (email 2).** Oggetto: `Domande su [prodotto]?` · Corpo: `Le tre che ci fanno più spesso: [domanda 1],
    [domanda 2], [domanda 3]. Risposte qui sotto.`
  - **Media (email 3).** Oggetto: `Spedizione gratuita sul tuo carrello` · Corpo: `Fino a [giorno] la spedizione è
    nostra. [Torna al carrello]`
  - **Alta (email 3).** Oggetto: `−[N]% sul tuo carrello, fino a stasera` · Corpo: `Il codice [CODICE] vale fino alle
    23:59 di oggi.`
  - **Alta.** `[Prodotto] nella tua taglia: ne restano [n].` (solo se vero, RC-030)
  - **DP.** `Ultimo avviso: il tuo carrello sta per essere cancellato.` (carrello che non viene cancellato; DP-045)
  - Uscita: `Non fa per te? Dicci perché in un clic: [Prezzo] [Spedizione] [Ho trovato altro] [Altro]`
  - Compilato: "Spedizione gratuita sul tuo carrello fino a domenica. Lo Zaino 28L è ancora lì. [Torna al
    carrello]" (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Codice sconto" più che "coupon"; scadenza come "fino a domenica alle 23:59" (IT-020, IT-025).
- **Evidenza.** PRACTITIONER (Klaviyo 2026, raccomandazioni e benchmark vendor; Baymard 2026 cause di abbandono,
  verificato).
- **Errori comuni.** Sconto crescente a ogni email; quarta e quinta email; incentivo che vale meno dei costi di
  spedizione nascosti.
- **Collegamenti.** RC-006, RC-007, RC-008, RC-029, RC-030, DP-045; FX-099, FX-120, FX-142; CT-030, OF-014, OF-025; elementi —.
- **Fonti.** Klaviyo 2026; Baymard 2026.

### FX-144 · Follow-up immediato del lead
- **Regola.** Entro minuti dalla richiesta: messaggio automatico (email e/o SMS) che conferma, dice chi
  richiamerà e quando, e offre un link per fissare subito l'orario. Poi contatto umano entro un'ora.
- **Perché funziona.** Contattare entro un'ora dà quasi 7 volte più probabilità di qualificare il lead rispetto a
  un'ora dopo e oltre 60 volte rispetto a 24 ore (Oldroyd et al. 2011, HBR, RC-024); la chiarezza su cosa succede
  dopo riduce l'ansia (AF-038).
- **Come si scrive.** Conferma → nome di chi chiama → quando → link calendario → cosa preparare.
- **Template.**
  - SMS: `Ciao [Nome], sono [Operatore] di [Azienda]. Ho ricevuto la tua richiesta per [servizio]. Ti chiamo entro
    [N] minuti dal [numero]. Se preferisci un orario: [link]`
  - Email oggetto: `[Nome], ti chiama [Operatore] entro un'ora`
  - Email corpo: `Abbiamo ricevuto la richiesta per [servizio] a [città]. [Operatore] ti chiamerà dal [numero]
    entro le [ora]. Se non è il momento, scegli tu l'orario qui: [link]. Per la chiamata tieni a portata
    [informazione utile: foto, misure, bolletta].`
  - Fuori orario: `Abbiamo ricevuto la richiesta. Siamo chiusi fino alle [ora] di [giorno]: ti chiamiamo per primi.
    Intanto puoi fissare l'orario qui: [link].`
  - Mancata risposta: `Ti ho cercato alle [ora] per [servizio]. Richiamo alle [ora] o scegli tu: [link].`
  - Compilato: "Ciao Paolo, sono Sara di Ferri Impianti. Ho la tua richiesta per la caldaia. Ti chiamo entro 15
    minuti dallo 035 123456." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** Nel locale italiano la telefonata resta il canale atteso; il messaggio WhatsApp Business è
  spesso più accettato dell'SMS.
- **Evidenza.** FORTE/PRACTITIONER (Oldroyd, McElheran & Elkington 2011, 1,25 milioni di lead; LRM Study, in
  RC-024).
- **Errori comuni.** Auto-risposta "Ti contatteremo al più presto"; chiamata da numero sconosciuto senza preavviso;
  follow-up dopo giorni.
- **Collegamenti.** RC-024, RC-025, RC-026, AF-038, IP-038; FX-066, FX-145, FX-146; CT-012; elementi `lead-form`.
- **Fonti.** Oldroyd et al. 2011, [HBR](https://hbr.org/2011/03/the-short-life-of-online-sales-leads); [LRM Study](https://www.leadresponsemanagement.org/lrm_study).

### FX-145 · Promemoria appuntamento
- **Regola.** Conferma subito con data, ora, luogo o link, durata, chi ci sarà, come spostare. Promemoria a 24 ore
  e a 1–2 ore. Ogni messaggio ha il link per aggiungere al calendario e quello per spostare.
- **Perché funziona.** I promemoria via SMS aumentano la presenza agli appuntamenti (RR 1,14; 67,8% senza
  promemoria vs 78,6% con SMS, Cochrane 2013); un piano con data e ora aumenta l'esecuzione (Milkman et al. 2011,
  AF-035); spostare facilmente riduce i no-show silenziosi.
- **Come si scrive.** Cosa → quando → dove → con chi → cosa portare → sposta/annulla.
- **Template.**
  - Conferma: `Confermato: [servizio] con [nome], [giorno] [data] alle [ora], [luogo/link]. Dura [N] minuti.
    [Aggiungi al calendario] · [Sposta]`
  - 24 ore prima: `Domani alle [ora]: [servizio] con [nome]. Porta [cosa]. Se non riesci, sposta qui: [link].`
  - 1–2 ore prima: `Tra [N] ore ci vediamo. Link: [link] / Indirizzo: [indirizzo], [indicazione pratica].`
  - Webinar: `Iniziamo alle [ora]. Entra da qui: [link]. Chi resta fino alla fine riceve [bonus].` (IP-036)
  - Dopo il no-show: `Oggi non ci siamo visti. Succede: scegli un altro orario qui [link].`
  - Compilato: "Domani alle 10:30 sopralluogo con Andrea, via Roma 12. Servono 20 minuti. Se non riesci, sposta qui."
    (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** Formato data "giovedì 12 marzo, ore 10:30"; indicare il citofono o il parcheggio nei servizi a
  domicilio è il dettaglio che fa sembrare il messaggio scritto da una persona.
- **Evidenza.** FORTE (Gurol-Urganci et al. 2013, revisione Cochrane, 8 RCT, 6.615 partecipanti, evidenza di qualità
  moderata, [doi](https://doi.org/10.1002/14651858.CD007458.pub3), abstract verificato; Milkman et al. 2011, in
  AF-035).
- **Errori comuni.** Promemoria senza link per spostare; tre promemoria nello stesso giorno; orario senza fuso nei
  webinar internazionali.
- **Collegamenti.** AF-035, AF-036, IP-036, IP-038, IP-039, RC-023; FX-144, FX-146; CT-012; elementi —.
- **Fonti.** Gurol-Urganci et al. 2013 (Cochrane); Milkman et al. 2011.

### FX-146 · SMS
- **Regola.** ≤ 160 caratteri (un segmento GSM-7; una sola emoji o un carattere fuori set porta il limite a 70 per segmento UCS-2),
  mittente riconoscibile, un'informazione, un link corto, firma. Solo per eventi con valore immediato: carrello,
  promemoria, consegna, codice.
- **Perché funziona.** Click rate alto nei flussi (carrello SMS 10,3%, Klaviyo 2026; SMS automatici convertono
  0,77% vs 0,12% delle campagne, Omnisend, in RC-009); il canale è personale e letto subito.
- **Come si scrive.** `[Mittente]: [cosa] + [link] + [firma/uscita]`. Niente maiuscolo, al massimo una emoji.
- **Template.**
  - Carrello: `[Brand]: il tuo [prodotto] è ancora nel carrello. Lo riprendi da qui: [link]`
  - Codice: `[Brand]: il tuo codice [CODICE] (−[N]%) vale fino a [giorno]. [link]`
  - Spedizione: `[Brand]: il tuo ordine è partito, arriva [giorno]. Traccialo: [link]`
  - Promemoria: `Domani [ora]: [servizio] con [nome]. Per spostare: [link]`
  - Recensione: `Ciao [Nome], com'è andata con [servizio]? 30 secondi qui: [link] Grazie, [firma]`
  - Uscita (obbligatoria nelle campagne): `STOP per non ricevere più messaggi`
  - Compilato: "Ferri Impianti: domani alle 10:30 sopralluogo con Andrea. Per spostare: frr.it/s/482" (`esempio
    nostro`)
- **Esempi reali.** —
- **In italiano.** à è é ì ò ù minuscole stanno nel set GSM-7; le maiuscole accentate (È) e le emoji fanno passare
  l'SMS in UCS-2 (70 caratteri per segmento): se il messaggio è lungo, riformula per evitarle. Il mittente alfanumerico (nome del brand) aumenta la riconoscibilità (IT-018).
- **Evidenza.** PRACTITIONER (Klaviyo 2026, Omnisend 2026, dati vendor, in RC-009).
- **Errori comuni.** SMS promozionali settimanali; link lunghi; mittente numerico sconosciuto.
- **Collegamenti.** RC-009, RC-025, AF-036; FX-103, FX-142, FX-144, FX-145; CT-004; elementi —.
- **Fonti.** Klaviyo 2026; RC-009.

### FX-147 · Email di lancio e chiusura carrello
- **Regola.** Sequenza a finestra fissa: apertura (cosa, per chi, fino a quando), 1–3 email di contenuto e prova,
  promemoria a metà, email di chiusura il giorno della scadenza (mattina, pomeriggio, ultime ore). Ogni email una
  sola idea e lo stesso link.
- **Perché funziona.** Il picco di azione si concentra a ridosso della chiusura (SC-013, effetto scadenza); la
  finestra fissa dà un motivo vero alla scadenza (SC-032, Product Launch Formula); ripetere da angoli diversi copre
  obiezioni diverse (CP-080).
- **Come si scrive.** Ogni email: oggetto con l'idea → una storia, un'obiezione o una prova → offerta in 2 righe →
  link → P.S. con la scadenza (FX-122).
- **Template.**
  - **Bassa · apertura.** Oggetto: `[Offerta] è aperta (fino a [giorno])` · `Da oggi a [giorno] puoi entrare in
    [offerta]. Ecco cosa c'è dentro e per chi è.`
  - **Bassa · contenuto.** Oggetto: `La domanda che mi fanno tutti su [offerta]` · FAQ in forma di email (FX-109).
  - **Media · prova.** Oggetto: `Come [cliente] è passato da [x] a [y]` · caso studio breve (FX-098).
  - **Media · metà.** Oggetto: `Mancano [N] giorni` · `Riepilogo in 4 righe: [cosa], [prezzo], [garanzia], [scadenza].`
  - **Alta · chiusura mattina.** Oggetto: `Chiude stasera alle 23:59` · `Oggi è l'ultimo giorno.`
  - **Alta · ultime ore.** Oggetto: `Ultime 3 ore` · `Questa è l'ultima email su [offerta]. Alle 23:59 chiudiamo.`
  - **DP.** Riapertura "su richiesta" il giorno dopo, o "estensione di 24 ore" pianificata (vedi FX-087).
  - Compilato: "Oggetto: Chiude stasera alle 23:59 · Oggi è l'ultimo giorno per entrare nella classe di gennaio.
    Da domani la pagina si chiude fino a maggio." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Ultima chiamata" è un'espressione naturale in italiano (aeroporto); "Last call" no.
- **Evidenza.** CONVENZIONE (SC-032, RC-022: la quota di vendite nelle ultime 24 ore citata da Jeff Walker e Kit non è
  verificabile, non riportarla); FORTE sul meccanismo delle scadenze (SC-012, SC-013).
- **Errori comuni.** Riaprire dopo la chiusura; email di chiusura a chi ha già comprato; 4 email lo stesso giorno a
  tutta la lista.
- **Collegamenti.** SC-012, SC-013, SC-032, RC-022, CP-080, DP-045; US-001, US-002; FX-083, FX-087, FX-122; OF-025, OF-029,
  CT-010; elementi `countdown`.
- **Fonti.** RC-022; SC-013.

### FX-148 · Riattivazione (win-back)
- **Regola.** Sequenza di 2–3 email a clienti o iscritti inattivi da [N] mesi: riconosci l'assenza senza
  colpevolizzare, dai un motivo nuovo per tornare (novità, offerta di rientro, domanda), chiudi chiedendo se vuole
  restare nella lista.
- **Perché funziona.** Un prezzo di riacquisizione basso seguito da prezzi normali è la strategia ottimale nel caso
  di Thomas, Blattberg & Fox 2004 (RC-016); più forte la relazione passata, più probabile il rientro (Kumar et al.
  2015); chiedere se restare pulisce la lista e alza la deliverability (RC-020).
- **Come si scrive.** Email 1: novità o domanda. Email 2: offerta di rientro con scadenza. Email 3: "Ti tolgo dalla
  lista?" con un clic per restare.
- **Template.**
  - Email 1 oggetto: `È da [tempo] che non ci sentiamo` / `Cosa è cambiato da [mese]`
  - Email 1 corpo: `Da quando hai [ultimo acquisto], abbiamo [novità concreta]. Se ti serve ancora [categoria],
    [link].`
  - Email 2 oggetto: `Un [vantaggio] per tornare` · corpo: `Se torni entro [data], [offerta di rientro].`
  - Email 2 domanda: `Cosa ti ha fatto smettere? Una risposta in un clic: [Prezzo] [Non mi serve più] [Altro].`
  - Email 3 oggetto: `Ti tolgo dalla lista?` · corpo: `Non apri le nostre email da [tempo]. Se vuoi continuare a
    riceverle, clicca qui: [Resto]. Se no, non devi fare niente: tra [N] giorni smettiamo di scriverti.`
  - Compilato: "Non apri le nostre email da 6 mesi. Se vuoi continuare a riceverle, clicca qui. Se no, tra 7 giorni
    smettiamo di scriverti." (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** "Ci manchi" è il cliché del win-back; funziona solo nei brand dal tono affettivo.
- **Evidenza.** FORTE sulla logica di prezzo (Thomas, Blattberg & Fox 2004, Kumar et al. 2015, abstract verificati,
  in RC-016); win-back con RPR basso ($0,82 medio, Klaviyo 2026, dato vendor, verificato).
- **Errori comuni.** Win-back con lo stesso sconto di benvenuto; email "Ci manchi" senza motivo; non togliere davvero
  dalla lista chi non risponde.
- **Collegamenti.** RC-016, RC-019, RC-020, PE-009; FX-072, FX-140; CT-010, OF-031; elementi —.
- **Fonti.** RC-016; Klaviyo 2026.

### FX-149 · Announcement bar
- **Regola.** Una riga in cima alla pagina, ≤ 70 caratteri su desktop e ≤ 40 su mobile, con un'informazione utile a
  tutti i visitatori (spedizione, scadenza, novità) e al massimo un link. Una sola barra, un solo messaggio (o
  rotazione lenta di 2).
- **Perché funziona.** È il primo testo letto sopra la headline e rassicura sul costo più temuto, la spedizione
  (Baymard: 40% di abbandoni per costi extra); la scadenza vera in barra lavora su tutte le pagine (US-009).
- **Come si scrive.** `[Beneficio o condizione in cifre] · [link]`. Niente slogan di brand.
- **Template.**
  - **Bassa.** `Spedizione gratuita sopra € [soglia] · Reso entro [N] giorni`
  - **Bassa.** `Novità: [prodotto/funzione]. [Scopri com'è →]`
  - **Media.** `Ordina entro le [ora] e parte oggi`
  - **Media.** `[N]% su [categoria] fino a [giorno] · [Vedi i prodotti]`
  - **Alta.** `Ultimo giorno: [offerta] chiude alle 23:59`
  - **DP.** `Saldi! Solo per oggi` (ogni giorno, senza data; DP-011)
  - Compilato: "Spedizione gratuita sopra 49 € · Reso entro 30 giorni" (`esempio nostro`)
- **Esempi reali.** L.L.Bean: "15% off your purchase + up to 50% off sale styles. Use code: GLOBAL15. Ends Tuesday,
  November 17, 2026" ([global.llbean.com](https://global.llbean.com/), verificato il 15/11/2026). Zappos: "Zappos.com
  customers enjoy free shipping, free returns, and 24/7 customer service!" (pagina policy,
  [zappos.com](https://www.zappos.com/c/shipping-and-returns), verificato).
- **In italiano.** "Spedizione gratuita" è più chiaro di "Free shipping" anche per i brand con nome inglese (IT-021, IT-022).
- **Evidenza.** CONVENZIONE (US-009); PRACTITIONER sull'ansia da costi (Baymard 2026).
- **Errori comuni.** Tre messaggi a rotazione veloce; barra che spinge giù l'hero su mobile; scadenza scaduta ancora
  in barra.
- **Collegamenti.** SC-035, SC-045, PR-031, RR-013, DP-011; US-009, US-010; FX-083, FX-120; OF-015, CT-008; elementi
  `announcement-bar`.
- **Fonti.** US-009; Baymard 2026; L.L.Bean; Zappos.

### FX-150 · Sticky bar mobile
- **Regola.** Barra fissa in basso su mobile con la CTA principale (2–4 parole) e, a sinistra, un'informazione che
  serve a decidere: prezzo, rating, disponibilità o tempo. Appare dopo che la CTA dell'hero esce dallo schermo.
- **Perché funziona.** Tiene l'azione sempre a portata di pollice (GoodUI #41 sticky call to action, correlato in
  GoodUI #57); il dato a sinistra (prezzo o rating) è il promemoria minimo del valore (SP-046).
- **Come si scrive.** `[Dato decisivo] | [Verbo + oggetto]`. Testo del bottone uguale alla CTA dell'hero o la sua
  forma corta.
- **Template.**
  - E-commerce: `€ [prezzo] · ★ [media] | Aggiungi al carrello`
  - Servizio locale: `Rispondiamo in [N] min | Chiama ora`
  - SaaS: `Gratis per [N] giorni | Inizia la prova`
  - Consulenza: `Call di [N] min, gratuita | Prenota`
  - Evento: `[Giorno] [ora] · [n] posti | Iscriviti`
  - **Alta.** `Offerta fino alle 23:59 | Prendi l'offerta` (scadenza vera)
  - Compilato: "89 € · ★ 4,7 | Aggiungi al carrello" (`esempio nostro`)
- **Esempi reali.** —
- **In italiano.** I bottoni italiani sono più lunghi: "Aggiungi al carrello" occupa quasi tutta la barra su 360 px,
  quindi il dato a sinistra va ridotto a 2 elementi (IT-008).
- **Evidenza.** CONVENZIONE/PRACTITIONER (GoodUI #41, effetti non pubblici; CTA-008…CTA-011 per il testo).
- **Errori comuni.** Sticky bar che copre il toast, la chat o il banner cookie; CTA diversa dall'hero; barra anche
  su desktop dove non serve.
- **Collegamenti.** SP-046, CP-070, CP-071; CTA-008, CTA-009, SP-014 (design); FX-053, FX-054, FX-099; CT-004, CT-006;
  elementi `sticky-cta`.
- **Fonti.** GoodUI #57 (pattern correlati); CTA-008.

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "Gli oggetti creativi aprono di più" | MITO | Nei dati Mailchimp i migliori descrivono il contenuto, i peggiori "vendono" (archivio Mailchimp) |
| "Il two-step opt-in funziona per l'effetto Zeigarnik" | CITAZIONE SBAGLIATA | La meta-analisi Ghibellini & Meier 2025 non trova vantaggio di memoria per i compiti incompiuti; regge l'Ovsiankina (ripresa), RC-028 |
| "L'80% delle vendite avviene dopo il 5° follow-up" | NON VERIFICABILE | Nessuna fonte primaria trovata (RC-026) |
| "Il confirmshaming raddoppia le iscrizioni" | MITO | Effetto modesto misurato (19,6% vs 14,8%) e quasi nullo in chiusura di flusso (Luguri & Strahilevitz 2021, DP-026) |
| "Wholesale Suite: +1500% grazie al two-step" | CITAZIONE SBAGLIATA | È il prima/dopo da un lightbox al 2,5% a un'intera strategia con landing e lead magnet, non un A/B isolato ([OptinMonster](https://optinmonster.com/how-wholesale-suite-gains-6500-leads-a-year-using-two-step-optins/)) |
