# Pricing tables e presentazione del prezzo

Come costruire la tabella prezzi e come scrivere il singolo prezzo: numero di piani, piano evidenziato, decoy,
ordine, toggle annuale/mensile, tipografia del numero, prezzi barrati, value stack, tier gratuito, CTA per piano,
garanzia, FAQ, enterprise, rate e layout mobile. Prefisso ID: `PT`.

Legenda forza dell'evidenza: **FORTE** (studi peer-reviewed, replicati o dataset molto grandi) · **PRACTITIONER**
(singolo A/B test, dati di agenzia o vendor) · **CONVENZIONE** (opinione esperta, framework) · **MITO** (smentito).
Rami: vedi [README dello studio](../../README.md).

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Decoy Economist (online $59 / print $125 / both $125) | **16% / 0% / 84%**; senza il decoy **68% / 32%** | Ariely, TED + *Predictably Irrational* (via Wikipedia), n = 100 studenti per condizione, scelta ipotetica | PRACTITIONER (demo) |
| Limite del decoy | sparisce quando anche **un solo attributo è percettivo** (es. foto) invece che numerico | Frederick, Lee & Baskin 2014, JMR | FORTE |
| Ordine dei prezzi | in **ordine decrescente** si scelgono opzioni più care, in crescente più economiche | Suk, Lee & Lichtenstein 2012, JMR | FORTE |
| Prezzo da $44 a $49 | domanda **fino a +30%** (3 test randomizzati su cataloghi); effetto minore se troppi prezzi finiscono in 9 | Anderson & Simester 2003 | FORTE |
| Left-digit | il 9 finale funziona **solo se cambia la cifra di sinistra** ($2,99 vs $3,00) | Thomas & Morwitz 2005, 5 esperimenti | FORTE |
| Prezzi che finiscono in 9 (studio 1997) | **60,7%** (in 5: 28,6%; in 0: 7,5%) | Wikipedia *Psychological pricing* (fonte secondaria) | PRACTITIONER |
| Menu senza "$" | **+$5,55** a conto (numerale vs "$" o "dollars"); **+$1,87 a persona (8,15%)**; non significativo nel modello completo | Yang, Kimes & Sessarego 2009, Cornell, 201 conti, un ristorante | PRACTITIONER |
| Gratis vs quasi gratis | Hershey's dal **27% al 69%** quando passa da 1¢ a 0¢; Lindt dal **73% al 31%** | Shampanier, Mazar & Ariely 2007 | FORTE |
| Sconto annuale consigliato | **15–20%** | Paddle/ProfitWell | CONVENZIONE |
| Effetto degli sconti sul LTV | LTV **ridotto di oltre il 30%** nelle coorti scontate | ProfitWell (dati clienti, campione non dichiarato) | PRACTITIONER |
| Clienti che conoscono il prezzo appena pagato | **meno della metà**; oltre il **20%** non tenta neanche una stima | Dickson & Sawyer, citati in HBR *Mind Your Pricing Cues* 2003 | FORTE |

---

### PT-001 · Tre o quattro piani, con il target al centro

- **Regola.** Mostra **3 piani** (4 se uno è enterprise "contattaci"). Il piano che vuoi vendere va nella
  **posizione centrale**; sopra di lui metti un piano premium che serve da àncora. Mai 2 piani se uno dei due è il
  target: manca il "centro".
- **Perché funziona.** Effetto compromesso: le persone tendono a scegliere l'opzione intermedia di un set
  (Simonson 1989; definito da de Clippel & Eliaz 2012 tra le violazioni della razionalità "più importanti e
  robuste"). Aggiungere un premium sopra il target lo sposta al centro.
- **Come si progetta.**
  - Desktop: 3 colonne di larghezza uguale, 280–360 px ciascuna, gap 16–24 px; il target può essere più largo
    di 16–24 px o rialzato (vedi PT-002).
  - Nome del piano in 2 parole al massimo e orientato al profilo ("Freelance", "Studio", "Agenzia"), non al
    metallo ("Silver/Gold").
  - Differenze tra piani **molto nette** e su poche righe: 4–6 differenziatori per card, il resto in tabella
    (PT-011). Paddle: chi compra "non si interessa dell'80% delle feature" mentre decide.
- **Varianti.** 4 piani con Free a sinistra (PLG); 2 piani + "contattaci" per servizi con un solo pacchetto vero.
- **Evidenza.** FORTE per l'effetto compromesso. "3 piani è il numero ottimale" è **CONVENZIONE**: nessuno studio
  peer-reviewed fissa un numero per il SaaS. GoodUI #113 *More Or Fewer Plans* esiste (5+5 test) ma i risultati
  sono a pagamento.
- **Errori comuni.** 5–6 piani che si differenziano per una sola riga; target messo a sinistra come piano più
  economico; nomi di piano intercambiabili.
- **Rami.** FD, PR, AF.
- **Fonti.** Simonson 1989 *Choice Based on Reasons* (JCR, doi:10.1086/209205); de Clippel & Eliaz 2012
  *Reason-based choice* (doi:10.3982/te798); [Paddle *Best SaaS pricing pages*](https://www.paddle.com/blog/best-saas-pricing-pages);
  [GoodUI #113](https://goodui.org/patterns/113/).

### PT-002 · Il piano evidenziato: badge, scala, colore, elevazione

- **Regola.** Un solo piano evidenziato, sempre il target. Usa **due segnali al massimo** tra: badge, bordo/fondo
  in colore anchor, scala o rialzo, CTA piena. Gli altri piani hanno CTA outline.
- **Perché funziona.** È una raccomandazione esplicita: riduce lo sforzo di scelta e rinforza l'effetto
  compromesso. Una sola emergenza visiva per gruppo (vedi [visual-hierarchy-attention.md](./visual-hierarchy-attention.md)).
- **Come si progetta.**
  - Badge: sopra la card, centrato o allineato a sinistra, 24–28 px di altezza, testo 12–13 px maiuscoletto,
    tracking +4–6%. Testo specifico ("Scelto dagli studi da 3–10 persone") invece di "Most popular" generico,
    se hai il dato vero.
  - Elevazione: card target alta 24–32 px in più (padding superiore) oppure `translateY(-12px)`; evita
    `scale(1.05)` che sfoca il testo su alcuni rendering.
  - Colore: fondo pieno in colore anchor con testo chiaro (contrasto ≥ 4,5:1) **oppure** bordo 2 px anchor su
    fondo neutro. Non entrambi più un'ombra pesante.
  - CTA piena solo sul target; sugli altri outline o tinta chiara, stessa dimensione (non nascondere le
    alternative: servono da confronto).
- **Varianti.** Raccomandazione "sicura" (badge "Consigliato") vs "opzionale" (toggle "Aiutami a scegliere"):
  GoodUI #134 confronta le due, risultati a pagamento.
- **Evidenza.** CONVENZIONE: nessuno studio isola l'effetto del piano evidenziato.
- **Errori comuni.** Badge su due piani; piano evidenziato che non è il centrale; card target in un colore che
  non compare altrove nella pagina.
- **Rami.** AT, AF, FD.
- **Fonti.** [GoodUI #134 *Optional or Confident Recommendation*](https://goodui.org/patterns/134/);
  [PricingPages.design](https://www.pricingpages.design/).

### PT-003 · Decoy: dominato su attributi numerici

- **Regola.** Se usi un decoy, deve essere **dominato dal target su ogni dimensione numerica**: stesso prezzo o
  quasi, meno seat/GB/ore/progetti. Il confronto deve essere leggibile in numeri affiancati, riga per riga.
- **Perché funziona.** Aggiungere un'alternativa asimmetricamente dominata aumenta la probabilità di scegliere
  quella che la domina (Huber, Payne & Puto 1982). Nella demo Economist il "print" a $125 non lo sceglie nessuno
  (0%) ma sposta l'84% sul combo da $125; tolto il decoy, il combo scende al 32%.
- **Come si progetta.**
  - Decoy accanto al target, con le stesse righe e gli stessi numeri allineati in colonna (tabular nums), così il
  confronto avviene in un'occhiata.
  - Nessuna foto o illustrazione diversa per piano: basta un attributo percettivo per far sparire l'effetto.
  - Esempio: Base €49 (3 progetti) · Pro €79 (10 progetti) · Pro+ €89 (10 progetti + supporto prioritario) dove
    Pro è il decoy di Pro+; oppure "solo online €59 / solo print €125 / entrambi €125".
- **Varianti.** Decoy di quantità (pacchetto 1 / 3 / 6 con il 3 conveniente per unità); decoy nel checkout
  (taglia M a €2 in meno della L).
- **Evidenza.** FORTE per l'esistenza dell'effetto; FORTE anche la critica: Frederick, Lee & Baskin 2014 e Yang &
  Lynn 2014 lo trovano limitato a rappresentazioni stilizzate. Kaptein et al. 2016: funziona se calibrato. La demo
  Ariely è ipotetica, senza denaro in gioco.
- **Errori comuni.** Decoy che vince su una dimensione (lo rende un'opzione vera); decoy illustrato in modo
  diverso; aspettarsi lo stesso effetto su prodotti esperienziali.
- **Rami.** FD, PR, DP.
- **Fonti.** Huber, Payne & Puto 1982 (JCR, doi:10.1086/208899); [Ariely, TED transcript](https://www.ted.com/talks/dan_ariely_are_we_in_control_of_our_own_decisions/transcript);
  [Wikipedia *Decoy effect*](https://en.wikipedia.org/wiki/Decoy_effect); Frederick, Lee & Baskin 2014 *The Limits
  of Attraction* (doi:10.1509/jmr.12.0061); Kaptein, van Emden & Iannuzzi 2016 (doi:10.1057/palcomms.2016.82).

### PT-004 · Ordine: dal più caro al più economico per spingere l'upsell

- **Regola.** Se l'obiettivo è il ticket medio, metti il piano **più caro a sinistra** (desktop) o **in alto**
  (mobile) e scendi. Se l'obiettivo è il volume di ingresso, l'ordine crescente classico.
- **Perché funziona.** Effetto ordine del prezzo: con opzioni presentate in ordine decrescente si scelgono opzioni
  più care, in crescente più economiche (Suk, Lee & Lichtenstein 2012), moderato dalle credenze prezzo-qualità.
  Il primo prezzo letto fa da àncora (Tversky & Kahneman 1974, ripreso da NN/g).
- **Come si progetta.** L'ordine decrescente funziona solo se il premium è credibile: deve avere un nome, un
  profilo e una CTA vera. Il target resta centrale (PT-001), quindi l'ordine diventa premium · target · base.
- **Varianti.** Ordine crescente con àncora esterna: una riga sopra la tabella ("Un'agenzia ti chiede in media
  €X per questo lavoro") solo se il dato esiste.
- **Evidenza.** FORTE (studio peer-reviewed). La maggior parte del SaaS fa il contrario, quindi è terreno da
  testare.
- **Errori comuni.** Premium finto, senza CTA, solo per "àncorare": viene ignorato.
- **Rami.** FD, PR.
- **Fonti.** Suk, Lee & Lichtenstein 2012 *The Influence of Price Presentation Order on Consumer Choice*
  (doi:10.1509/jmr.11.0309); [NN/g *Anchoring principle*](https://www.nngroup.com/articles/anchoring-principle/).

### PT-005 · Tipografia del prezzo: cifra, valuta, decimali

- **Regola.** Cifra intera grande, **simbolo di valuta piccolo** (40–50% della cifra) o assente, **niente ",00"**
  sui prezzi tondi, centesimi in apice o a corpo ridotto. Periodo ("/mese") a corpo testo, colore secondario.
- **Perché funziona.** Al ristorante della Cornell il menu col solo numerale ha portato +$1,87 a persona (8,15%)
  rispetto a "$20.00" e "twenty dollars"; uno studio gemello in un ristorante di fascia alta ha trovato meno spesa
  con "$" o "dollars". Paddle consiglia di togliere il simbolo e il ".00" e di ridurre il ".99".
- **Come si progetta.**
  - Prezzo target: 40–56 px desktop, 36–44 px mobile, peso 600–700, `font-variant-numeric: tabular-nums lining-nums`.
  - Valuta: 0,45em, allineata in alto (`vertical-align: 0.6em`) o in baseline con 2 px di spazio.
  - Centesimi: 0,45em in apice, senza virgola visibile, oppure niente decimali.
  - "/mese" 14–16 px, colore testo secondario, sulla stessa baseline.
  - Nella card l'ordine verticale è nome piano → frase profilo → prezzo → riga di fatturazione → CTA → feature.
- **Varianti.** Formato "superscript" vs standard: GoodUI #128 (risultati a pagamento). Senza valuta solo dove il
  contesto la rende ovvia (pagina monovaluta).
- **Esempi reali.** GoodUI pricing: "$733 / month", "Billed yearly at $8800" (cifra piena, fatturazione piccola).
- **Evidenza.** PRACTITIONER per il simbolo di valuta (un ristorante, 201 conti, non significativo nel modello
  completo); CONVENZIONE per i decimali piccoli.
- **Errori comuni.** "€49,00" con valuta a corpo pieno; prezzi in font diversi tra card; numeri proporzionali che
  non si allineano in tabella.
- **Rami.** PR, AT.
- **Fonti.** [Yang, Kimes & Sessarego 2009, Cornell CHR](https://hdl.handle.net/1813/71169); [Cornell CHR
  hdl 1813/72131](https://hdl.handle.net/1813/72131); [Paddle *Psychological pricing*](https://www.paddle.com/blog/psychological-pricing);
  [GoodUI #128](https://goodui.org/patterns/128/).

### PT-006 · Charm pricing e cifra di sinistra; lo 0 per il prestigio

- **Regola.** Usa la terminazione in 9 **solo quando abbassa la cifra di sinistra** (€49 invece di €50, €1.990
  invece di €2.000). €47 invece di €48 non serve. Sul piano premium o su un marchio di lusso usa prezzi tondi.
  Non mettere il 9 su tutti i prezzi della pagina.
- **Perché funziona.** Portare un prezzo da $44 a $49 ha aumentato la domanda fino al 30% in 3 test sul campo,
  con effetto più debole quando molti prezzi finiscono in 9 (Anderson & Simester). I prezzi in 99 hanno aumentato
  gli acquisti in direct mail (Schindler & Kibarian 1996). Il left-digit vale solo se cambia la cifra di sinistra
  e più i prezzi sono vicini (Thomas & Morwitz 2005).
- **Come si progetta.** Il 9 sul piano che deve sembrare conveniente (base o target); lo 0 sul premium ("€190",
  "€2.000") per segnalare qualità. Paddle: €99 meglio di €100.
- **Evidenza.** FORTE (esperimenti sul campo). Il "prezzo tondo = prestigio" è CONVENZIONE (Paddle).
- **Errori comuni.** €39,99 / €59,99 / €99,99 su tutte le card: il segnale si consuma; charm su prezzi enterprise
  da €12.000.
- **Rami.** FD, PR.
- **Fonti.** Anderson & Simester 2003 (doi:10.1023/a:1023581927405) e working paper [SSRN 232542](https://doi.org/10.2139/ssrn.232542);
  Schindler & Kibarian 1996 (doi:10.1016/s0022-4359(96)90013-5); Thomas & Morwitz 2005 *Penny Wise and Pound
  Foolish* (doi:10.1086/429600); [Paddle *Odd-even pricing*](https://www.paddle.com/blog/odd-even-pricing).

### PT-007 · Prezzo barrato: àncora precisa, prezzo scontato non enorme

- **Regola.** Il prezzo di riferimento barrato va **prima** del prezzo attuale, in un numero **preciso** (€1.488,
  non €1.500). Il prezzo scontato **non deve essere molto più grande** del barrato: stessa dimensione o al massimo
  1,25×. Il rosso solo per sconti profondi.
- **Perché funziona.** Gran parte di chi compra non conosce i prezzi (Dickson & Sawyer: meno della metà ricorda il
  prezzo appena pagato), quindi l'àncora che fornisci diventa il riferimento. Un'àncora precisa produce meno
  aggiustamento di una tonda (Janiszewski & Uy 2008). Un prezzo basso scritto più piccolo è giudicato più
  conveniente (Coulter & Coulter 2005, congruenza di grandezza). Il cartellino rosso aiuta solo con sconti
  profondi e danneggia il valore percepito con sconti leggeri (Kim & Jang 2022). Le promozioni "employee
  discount" del 2005 sulle auto hanno fatto record di vendite anche se molti clienti hanno pagato di più (Busse,
  Simester & Zettelmeyer 2007): il segnale di sconto conta più del numero.
- **Come si progetta.**
  - Disposizione orizzontale: barrato 60–70% della cifra attuale, colore secondario, `text-decoration-thickness:
    1.5px`, a sinistra; prezzo attuale a destra. Lin & Wang (2011, rivista debole) indicano che impilare in
    verticale riduce lo sconto percepito.
  - Badge di risparmio in valore assoluto per importi alti ("Risparmi €300"), in percentuale per importi bassi.
  - `<s>` con testo accessibile ("Prezzo di listino €1.488, ora €1.190").
- **Varianti.** "Valore" invece di "listino" quando non esiste un prezzo pieno praticato (vedi PT-012).
- **Esempi reali.** Ridge: "UP TO 49% OFF" nella CTA del hero; GoodUI pricing: equivalente mensile barrato
  "$10560 / $880" accanto al prezzo annuale.
- **Evidenza.** FORTE per àncora precisa e congruenza di grandezza (esperimenti peer-reviewed); Kim & Jang 2022
  FORTE-medio (2 studi). La regola "prezzo scontato piccolo" contraddice la pratica comune: testala.
- **Errori comuni.** Prezzo nuovo gigante e barrato minuscolo illeggibile; àncora tonda; badge rosso "-5%".
- **Rami.** FD, PR, DP.
- **Fonti.** [HBR *Mind Your Pricing Cues*](https://hbr.org/2003/09/mind-your-pricing-cues); Janiszewski & Uy 2008
  *Precision of the Anchor* (doi:10.1111/j.1467-9280.2008.02057.x); Coulter & Coulter 2005 *Size Does Matter*
  (doi:10.1207/s15327663jcp1501_9); Coulter & Coulter 2010 *Small Sounds, Big Deals* (doi:10.1086/651241); Kim &
  Jang 2022 (doi:10.3389/fpsyg.2022.1019163); [Busse, Simester & Zettelmeyer, NBER w13140](https://doi.org/10.3386/w13140);
  Lin & Wang 2011 (doi:10.5897/ajbm.9000237).

### PT-008 · Toggle annuale/mensile

- **Regola.** Toggle segmentato **sopra la tabella**, centrato o allineato alla prima colonna, con l'opzione
  annuale per prima e un badge "Risparmi 17%" (o il valore vero) **attaccato all'opzione annuale**. In vista
  annuale: **equivalente mensile grande**, "fatturati €X l'anno" piccolo sotto. Sconto annuale nell'intervallo
  15–20%.
- **Perché funziona.** Paddle indica che serve tipicamente uno sconto del 15–20% per convertire all'annuale e che
  anche il 10–20% dei clienti sull'annuale riduce il churn complessivo (modello illustrativo: 15% su annuale →
  25% di clienti persi in un anno invece del 30% a churn mensile del 3%). L'equivalente mensile tiene il numero
  confrontabile con la vista mensile.
- **Come si progetta.**
  - Controllo: 2 segmenti, altezza 40–44 px, `role="radiogroup"` o due `button` con `aria-pressed`; il cambio
    aggiorna tutte le card insieme, senza layout shift (larghezza del prezzo riservata con tabular nums).
  - Badge risparmio: pill 20–24 px, colore anchor o verde, testo "−17%" o "2 mesi gratis".
  - Transizione del numero 150–200 ms (crossfade o rolling digit), disattivata con `prefers-reduced-motion`.
- **Varianti.** Tab sopra i piani (Onepager); toggle a destra che cambia tutti i piani (Wistia); prezzo annuale
  mostrato come totale per offerte una tantum.
- **Esempi reali.** GoodUI: "Annual | SAVE 17% | Monthly", annual per primo, "$733 / month, Billed yearly at $8800".
- **Evidenza.** CONVENZIONE/PRACTITIONER (Paddle). **Default annuale vs mensile: NON VERIFICATO.** Nessun test
  pubblico controllato; GoodUI #87 *No Commitment Default* e #119 *Unselected Or Selected Defaults* hanno i risultati
  a pagamento. La letteratura sui default in generale è forte ma non specifica per i toggle prezzo.
- **Errori comuni.** Badge di risparmio lontano dal toggle; vista annuale che mostra il totale annuo grande (sembra
  12 volte più caro); sconti oltre il necessario (ProfitWell: coorti scontate con LTV ridotto di oltre il 30%).
- **Rami.** PR, AF, FD.
- **Fonti.** [Paddle *Annual vs monthly billing*](https://www.paddle.com/blog/annual-vs-monthly-billing);
  [Paddle *Annual plans*](https://www.paddle.com/resources/annual-plans); [Paddle *SaaS discounting
  strategy*](https://www.paddle.com/blog/saas-discounting-strategy); [GoodUI patterns](https://goodui.org/patterns/).

### PT-009 · Riformulazione temporale: al giorno, al mese

- **Regola.** "€1,60 al giorno" solo come **riga secondaria** sotto il prezzo principale, e solo per importi
  piccoli, ricorrenti o donazioni. Per B2B ad alto valore mostra il prezzo nella cadenza abituale della categoria
  (mensile, annuale, a progetto).
- **Perché funziona.** Esprimere il costo come piccola spesa continua lo rende più accettabile (Gourville 1998,
  *Pennies-a-Day*). Quando la cadenza si allontana da quella abituale della categoria, il reframing può sembrare
  manipolativo, soprattutto a prezzi alti (Chung & Sheinin 2024); Jaber 2010 lo conferma per le donazioni ma non
  per i prodotti di consumo.
- **Come si progetta.** Riga 13–14 px, colore secondario, con un confronto concreto solo se vero ("meno di un
  caffè al giorno"). Su prodotti in abbonamento fisico (AG1 "From €87 /mo") la cadenza mensile è già la norma.
- **Varianti.** Prezzo per unità (per seat, per pasto, per lezione): GoodUI #125 *Unit Prices* e #112 *Lower Price
  Frames* (8 test), risultati a pagamento.
- **Evidenza.** FORTE per il meccanismo, FORTE anche il limite (Chung & Sheinin 2024).
- **Errori comuni.** Headline "solo €0,33 al giorno" per un software da €1.200/anno.
- **Rami.** FD, PR, CP.
- **Fonti.** Gourville 1998 (doi:10.1086/209517); Chung & Sheinin 2024 (doi:10.1002/cb.2395); Jaber 2010, LSU
  (doi:10.31390/gradschool_dissertations.2217); [GoodUI #112](https://goodui.org/patterns/112/), [#125](https://goodui.org/patterns/125/).

### PT-010 · Gratis, prova gratuita e "gratis" negli extra

- **Regola.** Se hai un tier o una prova a €0, scrivi **"Gratis"** in parola, alla stessa dimensione dei prezzi.
  Una prova a €1 non vale una prova a €0. Gli extra a costo zero ("onboarding gratuito", "spedizione gratuita")
  vanno nominati con la parola "gratis" vicino al prezzo.
- **Perché funziona.** Lo zero non riduce solo il costo, aggiunge valore percepito: con Lindt a 14¢ e Hershey's a
  0¢ la quota di Hershey's sale dal 27% al 69%; nella versione in mensa dal 21% al 71% (Shampanier, Mazar &
  Ariely 2007).
- **Come si progetta.**
  - Card Free a sinistra, CTA "Inizia gratis" outline; target al centro con "Prova 14 giorni gratis" come CTA
    piena se la prova esiste.
  - Sotto la CTA della prova: micro-copy sulle condizioni ("Nessuna carta richiesta" solo se vero).
  - Un free tier tende a rubare clic al target: limitane il valore su attributi numerici (progetti, seat).
- **Esempi reali.** Shopify IT "Inizia gratis" + "Vedi piani"; Notion "Get Notion free"; DotComSecrets "Get This
  FREE Book" con "You pay only $9.95 for shipping" sotto il bottone (vedi [examples/](../examples/README.md)).
- **Evidenza.** FORTE (esperimenti in laboratorio e sul campo).
- **Errori comuni.** "€0,00" invece di "Gratis"; prova da €1 per "qualificare" senza testare il calo.
- **Rami.** FD, PR, RE.
- **Fonti.** [Shampanier, Mazar & Ariely 2007, working paper](http://www.bostonfed.org/economic/wp/wp2006/wp0616.pdf)
  (Marketing Science, doi:10.1287/mksc.1060.0254).

### PT-011 · Tabella di confronto delle feature

- **Regola.** Nelle card solo i **4–6 differenziatori**; il confronto completo in una tabella **sotto** le card,
  aperta da un link "Confronta tutte le funzioni". Righe raggruppate per categoria, colonne nello stesso ordine
  delle card, intestazione con nome, prezzo e CTA **sticky**.
- **Perché funziona.** Le differenze devono essere "eccezionalmente distinte" e la lista completa dietro un link
  (Paddle). Numeri affiancati in colonna rendono leggibile anche il decoy (PT-003).
- **Come si progetta.**
  - Riga 44–48 px, prima colonna 30–40% della larghezza, etichette a sinistra, valori centrati.
  - Valori numerici scritti ("10 progetti", "5 GB") meglio delle spunte; spunta + "—" per il sì/no, mai una X rossa.
  - Colonna target con fondo tinta 4–6% del colore anchor per tutta l'altezza.
  - Header sticky (`position: sticky; top: 0`) con mini-CTA per piano.
  - Tooltip solo per termini tecnici, attivabili anche da tastiera.
  - Mobile: una colonna di valori per volta con selettore di piano in alto (tab), oppure 2 piani affiancati.
- **Varianti.** Tabella sempre aperta per acquisti complessi B2B; accordion per categoria.
- **Evidenza.** CONVENZIONE (Paddle); GoodUI #115 *Pricing Comparison Table* esiste con risultati a pagamento.
- **Errori comuni.** 60 righe tutte spuntate; ordine delle colonne diverso dalle card; header che scompare dopo
  10 righe.
- **Rami.** AF, AT.
- **Fonti.** [Paddle *Best SaaS pricing pages*](https://www.paddle.com/blog/best-saas-pricing-pages);
  [GoodUI #115](https://goodui.org/patterns/115/); [PricingPages.design](https://www.pricingpages.design/).

### PT-012 · Value stack: componenti con valore, totale, poi il prezzo

- **Regola.** Per offerte di servizi, corsi e info-prodotti: elenca 4–7 componenti, ognuno con il suo **valore
  preciso** allineato a destra, poi una riga **"Valore totale €4.988"**, poi il prezzo reale molto sotto, poi la
  CTA. Il prezzo arriva solo dopo il totale.
- **Perché funziona.** Il totale fa da àncora interna; numeri precisi spostano di più la stima (Janiszewski & Uy
  2008); chi non ha un prezzo di riferimento adotta quello fornito (HBR 2003).
- **Come si progetta.**
  - Blocco largo 560–680 px, una riga per componente: nome in grassetto + una riga di beneficio a sinistra,
    valore a destra in tabular nums, separatori 1 px.
  - Riga totale con filetto superiore 2 px, valore barrato o a corpo medio; poi "Oggi: €997" a 1,25× del totale e
    CTA piena subito sotto.
  - Bonus marcati con etichetta "Bonus" e valore proprio; garanzia subito sotto la CTA (PT-014).
- **Varianti.** Stack verticale in una sola card (funnel); stack a fianco della CTA su desktop.
- **Evidenza.** CONVENZIONE: nessuno studio controllato sul value stack. Il meccanismo è quello dell'àncora
  precisa (FORTE).
- **Errori comuni.** Valori tondi tutti uguali ("€500" × 6); valori che nessuno pagherebbe; prezzo mostrato prima
  dello stack.
- **Rami.** PR, FD, RE, DP.
- **Fonti.** Janiszewski & Uy 2008; [HBR *Mind Your Pricing Cues*](https://hbr.org/2003/09/mind-your-pricing-cues).
  Per offerte e bonus vedi la skill `offers`.

### PT-013 · Una CTA per piano, testo legato al piano

- **Regola.** Ogni card ha **una** CTA, nella stessa posizione verticale in tutte le card (allineate in riga),
  subito sotto il prezzo e la riga di fatturazione. Testo con verbo + piano o risultato ("Inizia con Studio",
  "Prova Studio gratis"); per enterprise "Parla con noi".
- **Perché funziona.** Allineamento orizzontale = confronto immediato; la CTA sopra la lista feature non costringe
  a scorrere la card. Dettagli in [cta-buttons.md](./cta-buttons.md).
- **Come si progetta.** Altezza 48–52 px, larghezza piena della card; target pieno, altri outline; micro-copy sotto
  di 12–13 px ("Nessuna carta", "Disdici quando vuoi") solo se vero. Ripeti la CTA in fondo alla card solo se la
  lista supera le 8 righe. Usa subgrid (`grid-template-rows: subgrid`) per allineare prezzo, CTA e feature tra le card.
- **Esempi reali.** DotComSecrets: bottone a due righe con il costo nel bottone ("You pay only $9.95 for shipping").
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** CTA a altezze diverse perché le descrizioni hanno lunghezze diverse; "Buy now" uguale su tutte.
- **Rami.** CP, AT, AF.
- **Fonti.** Vedi [cta-buttons.md](./cta-buttons.md).

### PT-014 · Garanzia attaccata al prezzo

- **Regola.** La garanzia (rimborso, prova, risultato) sta **entro 24 px dalla CTA** del target o sotto l'intera
  tabella in una riga centrata, con durata e condizione in cifre ("Rimborso entro 30 giorni, senza domande").
- **Perché funziona.** Il rischio percepito è massimo nel momento in cui si legge il numero; spostare il rischio
  lì è inversione del rischio nel punto di decisione. Vedi anche [social-proof-ui.md](./social-proof-ui.md) e
  [urgency-scarcity-ui.md](./urgency-scarcity-ui.md).
- **Come si progetta.** Icona sigillo o scudo 20–24 px + testo 14 px; versione estesa in un blocco dedicato dopo la
  tabella o nelle FAQ. Non usare un sigillo "100% garantito" senza condizioni.
- **Esempi reali.** Ridge: "99-DAY RISK-FREE TRIAL" e "LIFETIME GUARANTEE" già nella top bar (vedi
  [examples/](../examples/README.md)).
- **Evidenza.** CONVENZIONE (nessun dato specifico nelle note su posizione della garanzia).
- **Errori comuni.** Garanzia solo nel footer o nei termini; durata vaga ("soddisfatti o rimborsati").
- **Rami.** RR, AU.
- **Fonti.** Nessuna fonte quantitativa verificata in questo studio.

### PT-015 · FAQ sotto la tabella

- **Regola.** Subito dopo la tabella (o dopo il confronto), 5–8 domande sulle **obiezioni di acquisto**: cosa
  succede alla fine della prova, come si disdice, si può cambiare piano, metodi di pagamento, fatture e IVA,
  rimborsi. In fondo, contatto diretto.
- **Perché funziona.** Le obiezioni sul prezzo nascono lì; rispondere prima della CTA finale evita l'uscita verso
  il supporto. "FAQs" è uno dei tag standard nelle gallerie di pricing page (PricingPages.design).
- **Come si progetta.** Accordion `<details>`/`<summary>`, una domanda aperta di default, domande 16–18 px, risposte
  2–4 righe, measure 60–70 caratteri. JSON-LD `FAQPage` solo se le risposte sono visibili. Ripeti una CTA dopo le FAQ.
- **Evidenza.** CONVENZIONE.
- **Errori comuni.** FAQ di marketing ("Perché siamo i migliori?"); risposte che rimandano ai termini.
- **Rami.** AF, AU, CP.
- **Fonti.** [PricingPages.design](https://www.pricingpages.design/).

### PT-016 · Enterprise "Contattaci" e prezzo su richiesta

- **Regola.** Il piano enterprise è l'ultima colonna o una **fascia orizzontale sotto le card**, con prezzo "Su
  misura" o "Da €X" (preciso se lo mostri), 3–4 motivi concreti (SSO, SLA, fatturazione, onboarding) e una CTA
  "Parla con noi" outline che apre un form breve o un calendario.
- **Perché funziona.** Fa da àncora alta senza un numero (PT-004) e separa chi deve negoziare. Un "Da" preciso
  regge meglio alle controproposte (Janiszewski & Uy 2008). "Contact Sales option" ed "Enterprise pricing" sono tag
  ricorrenti nelle gallerie (PricingPages.design).
- **Come si progetta.** Fascia a tutta larghezza, altezza 120–160 px desktop, fondo neutro scuro o tinta, CTA a
  destra. Form: 3–4 campi (vedi [forms-checkout.md](./forms-checkout.md)).
- **Evidenza.** CONVENZIONE; FORTE per l'àncora precisa.
- **Errori comuni.** Enterprise evidenziato come target; "Contattaci" che porta a un form da 12 campi.
- **Rami.** PR, AF, AU.
- **Fonti.** [PricingPages.design](https://www.pricingpages.design/); Janiszewski & Uy 2008.

### PT-017 · Rate e piani di pagamento

- **Regola.** Per importi una tantum alti, mostra **due opzioni affiancate**: pagamento unico (con il vantaggio
  scritto: "Risparmi €200") e rate ("3 × €349"). La rata va scritta con il numero di rate prima dell'importo.
- **Perché funziona.** La rata riformula il prezzo in una cadenza più piccola (stesso meccanismo di PT-009);
  l'opzione unica scontata fa da àncora di convenienza.
- **Come si progetta.** Radio card 2 colonne (o impilate su mobile), totale delle rate visibile in piccolo ("Totale
  €1.047"), CTA unica che cambia testo col piano scelto. Loghi di pagamento a rate solo se attivi.
- **Varianti.** Toggle "Unico / 3 rate / 6 rate"; rata in evidenza per info-prodotti, unico in evidenza per B2B.
- **Evidenza.** CONVENZIONE; il limite di Chung & Sheinin 2024 vale anche qui (cadenze insolite a prezzi alti).
- **Errori comuni.** Rata grande senza totale; sovrapprezzo delle rate nascosto.
- **Rami.** PR, AF, DP.
- **Fonti.** Gourville 1998; Chung & Sheinin 2024.

### PT-018 · Layout mobile: target per primo, toggle sticky

- **Regola.** Su mobile **card impilate** (non carosello), con il **target per primo** o nell'ordine decrescente
  di PT-004, ciascuna compressa a nome + prezzo + CTA + 3 differenziatori, il resto in "Mostra funzioni". Il
  toggle annuale/mensile resta **sticky** sotto l'header finché le card sono nel viewport.
- **Perché funziona.** In un carosello orizzontale le card fuori schermo non vengono confrontate e il piano a
  destra rischia di non essere visto. Impilate, il primo prezzo letto fa da àncora (Suk et al. 2012).
- **Come si progetta.**
  - Card a tutta larghezza meno 16–20 px di margine, padding 20 px, prezzo 36–44 px, CTA 48 px piena.
  - Prima card (target) entro la prima schermata: prezzo e CTA sopra Y 600 su 390×844 (vedi
    [above-the-fold.md](./above-the-fold.md), ATF-001).
  - Toggle sticky alto 44 px, `top: 0` o sotto la nav; scompare quando inizia la tabella di confronto.
  - In alternativa al carosello: selettore a segmenti dei piani sopra un'unica card.
  - Verifica a 320 px: il prezzo più lungo ("€1.990") non deve andare a capo.
- **Varianti.** Carosello con snap solo se i piani sono 4+ e con indicatore di posizione e card successiva visibile
  per 24–32 px.
- **Esempi reali.** AG1 shop a 1440: il prezzo "From €87 /mo" cade a Y 882, al limite della fold: il prezzo è
  sotto la prima schermata (vedi [examples/](../examples/README.md)).
- **Evidenza.** CONVENZIONE (nessun test verificato carosello vs impilato nelle note).
- **Errori comuni.** Tabella desktop ridotta in scroll orizzontale; card lunghe 3 schermate ciascuna; toggle
  rimasto in cima alla pagina e non più raggiungibile. Vedi [mobile.md](./mobile.md).
- **Rami.** AT, AF, FD.
- **Fonti.** Suk, Lee & Lichtenstein 2012.

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "Il decoy fa sempre crescere il piano target" | ESAGERATO | Limitato a confronti numerici stilizzati (Frederick, Lee & Baskin 2014) |
| "Togliere il simbolo $ aumenta la spesa dell'8%" | ESAGERATO | Un ristorante, pranzo, 201 conti; non significativo nel modello completo (Yang et al. 2009) |
| "Il prezzo scontato va scritto enorme" | CONTRADDETTO | Un prezzo basso in carattere più piccolo è percepito più conveniente (Coulter & Coulter 2005) |
| "Il charm pricing funziona sempre" | CONDIZIONATO | Solo se cambia la cifra di sinistra (Thomas & Morwitz 2005); si indebolisce se tutti i prezzi finiscono in 9 |
| "Il prezzo al giorno riduce sempre il dolore del pagamento" | CONDIZIONATO | Sembra manipolativo a prezzi alti o con cadenze insolite (Chung & Sheinin 2024) |
| "Il toggle deve partire su annuale" | NON VERIFICATO | Nessun test pubblico controllato; GoodUI #87/#119 a pagamento |
| "3 piani è il numero ottimale" | CONVENZIONE | Nessuno studio diretto; si deduce dall'effetto compromesso |
| "BOGO batte il 50% su due pezzi" | NON VERIFICATO | Paddle cita uno studio senza nominarlo |
| "La demo Economist dimostra il decoy sul mercato" | ESAGERATO | 100 studenti per condizione, scelta ipotetica senza denaro |
