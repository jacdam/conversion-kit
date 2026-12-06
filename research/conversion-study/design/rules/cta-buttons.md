# Bottoni e call to action (CTA)

Come si disegna, si scrive, si posiziona e si anima il bottone che chiede l'azione: dimensioni, colore, forma,
gerarchia primaria/secondaria, copy e micro-copy, ripetizione e sticky, segnali direzionali, animazioni di richiamo,
stati, varianti speciali (email inline, SSO, bottone a due righe, acquisto in un clic) e CTA per fase del funnel.
Prefisso ID: `CTA`.

Legenda forza dell'evidenza: **FORTE** (studi peer-reviewed, replicati o dataset molto grandi) · **PRACTITIONER**
(singolo A/B test, dati di agenzia o vendor) · **CONVENZIONE** (opinione esperta, standard, framework) · **MITO** (smentito).
Rami: vedi [README dello studio](../../README.md).

## Dati di base da tenere a mente

| Dato | Valore | Fonte | Forza |
|---|---|---|---|
| Target touch minimo WCAG 2.2 AA (2.5.8) | **24×24 px CSS** | W3C | CONVENZIONE (standard) |
| Target touch WCAG 2.2 AAA (2.5.5) | **44×44 px CSS** | W3C | CONVENZIONE (standard) |
| Apple HIG iOS/iPadOS | default **44×44 pt**, minimo 28×28 pt | Apple | CONVENZIONE |
| Android / Material | **48×48 dp** (~9 mm), distanza **≥ 8 dp** | Google | CONVENZIONE |
| Target minimo fisico | **1 cm × 1 cm**; polpastrello 1,6–2 cm, impronta pollice ~2,5 cm | NN/g (Parhi et al. 2006; MIT Touch Lab) | FORTE |
| Contrasto componente vs sfondo | **≥ 3:1** (WCAG 1.4.11); testo del label **≥ 4,5:1** (1.4.3) | W3C | CONVENZIONE (standard) |
| Segnificanti deboli (bottoni piatti) | **+22%** di tempo, **+25%** di fissazioni per trovare il target | NN/g 2017, 71 utenti, p < 0,05 | FORTE |
| Tutti i CTA in ghost | **−20%** di clic | Fresh Egg via CXL, 10.000+ visite | PRACTITIONER |
| "Start **my** free 30 day trial" vs "your" | **+90%** CTR verso la pagina di pagamento | Aagaard × Unbounce | PRACTITIONER |
| Micro-copy "we will never spam you" | **−18,70%** iscrizioni (16.152 visite, 96% conf.) | Aagaard 2013 | PRACTITIONER |
| Bottone sticky mobile che apre un drawer | **+5,2%** ordini; sticky che scrolla al bottone: ordini n.s. | Growth Rock, > 3.000 ordini/variante | PRACTITIONER |
| Pattern "Sticky Call To Action" | **29 test**, 88,9% della potenza obiettivo | GoodUI | PRACTITIONER (meta) |
| Solo l'*inizio* del movimento cattura l'attenzione | movimento continuo: nessun vantaggio | Abrams & Christ 2003, *Psychological Science* | FORTE |
| Feedback alla pressione | entro **100–150 ms**; animazione causa-effetto entro **0,1 s** | NN/g | CONVENZIONE |
| Motion automatica > 5 s | richiede pausa/stop (WCAG 2.2.2, livello A) | W3C | CONVENZIONE (standard) |

---

### CTA-001 · Dimensioni: altezza, larghezza, area di tocco

- **Regola.** Bottone primario **48–56 px** di altezza su mobile, **a tutta larghezza** sotto i 480 px di viewport,
  **≥ 8 px** da qualsiasi altro target. Su desktop **44–52 px** di altezza (56–64 px su landing a obiettivo unico),
  padding orizzontale circa **1,5–2× l'altezza**. Mai sotto i 44 px su mobile.
- **Perché funziona.** Legge di Fitts: il tempo per raggiungere un target cresce con la distanza e cala con la
  dimensione. Oltre la soglia "facile da colpire" il guadagno svanisce, mentre il peso visivo continua a crescere.
  Le soglie convergono: WCAG AAA 44 px, Apple 44 pt, Material 48 dp (~9 mm), NN/g 1 cm.
- **Come si progetta.**
  - Label 16–18 px su mobile (16 px minimo per leggibilità), 16–20 px su desktop, peso 600–700.
  - L'area cliccabile può superare quella disegnata (padding o pseudo-elemento), mai il contrario.
  - Su desktop non allargare a tutta colonna: larghezza = contenuto + padding, o fissa 200–420 px su landing.
- **Varianti.** Direct response con bottone gigante (vedi CTA-019); quiz funnel con bottone largo e unico.
- **Esempi reali.** Mobile: Acquisition.com 360×50, ClickFunnels 330×48, Noom 340×60, AG1 342×44 a tutta larghezza.
  Sotto soglia: Notion 280×38, Ridge 180×42. Desktop: HubSpot "Get started free" 220×68, Acquisition.com 420×55,
  Noom 476×60, Notion 156×38 (vedi [examples/](../examples/README.md)).
- **Evidenza.** FORTE (Fitts 1954; Parhi, Karlson & Bederson 2006) + CONVENZIONE (standard). Le misure in px di
  progetto sono una specifica derivata dagli standard.
- **Errori comuni.** Pensare che più grande sia sempre meglio: su WriteWork.com un bottone ingrandito con lo stesso
  copy ha **ridotto le vendite del 10,56%** (Aagaard). Bottoni a 38–42 px su mobile.
- **Rami.** AT, AF.
- **Fonti.** W3C *Understanding SC 2.5.8* e *2.5.5*; Apple HIG *Accessibility*; Google *Touch target size*
  (Android Accessibility Help); NN/g *Touch Targets on Touchscreens*; Fitts 1954; Parhi et al. 2006;
  ContentVerve *10 Call-to-Action Case Studies* (archivio).

### CTA-002 · Il colore è contrasto e isolamento, non tinta

- **Regola.** Il colore della CTA primaria è **l'accento più contrastato della pagina e non usato altrove** (né
  per decorazione, né per titoli, né per icone). Bottone vs sfondo **≥ 3:1**, label vs bottone **≥ 4,5:1**.
  La tinta specifica (rosso, verde, arancio) non conta.
- **Perché funziona.** Effetto Von Restorff: l'elemento isolato in un insieme di simili spicca. Rosenholtz et al.
  (2007): un elemento può "attirare" solo se lo spazio delle caratteristiche attorno (colore, contrasto,
  orientamento) non è congestionato. CXL: "No single color is better than another. Ultimately, what matters is how
  much a button color contrasts with the area around it." Aagaard: "if you have a mostly green website, a green
  button is most likely going to be very difficult to spot."
- **Come si progetta.**
  - Definisci un token `--color-action` riservato agli elementi interattivi primari.
  - Verifica con il "squint test" (sfoca lo screenshot): la CTA deve essere la prima macchia che emerge.
  - Il contrasto può venire dall'inversione: bottone bianco su foto scura (Gymshark), nero su fondo chiaro.
  - Non affidare la distinzione solo al colore (daltonismo): forma piena, peso, posizione.
- **Varianti.** Colore del brand = colore dell'azione, se il brand usa quel colore solo per l'azione (AG1: verde
  #46DE46 di top bar e CTA). Su siti multicolore, un accento fuori palette.
- **Esempi reali.** HubSpot arancio #FF4800, Acquisition.com viola #6F00FF, DotComSecrets verde #00B00A, Noom
  corallo #FB513B, ClickFunnels arancio #FEB95F: tinte diverse, tutte l'unico colore saturo del primo viewport.
- **Evidenza.** FORTE sul meccanismo (Von Restorff; Rosenholtz 2007); CONVENZIONE sull'applicazione (CXL). "Il
  colore X converte meglio" = MITO.
- **Errori comuni.** Cambiare tinta per "far risaltare" e perdere contrasto del label: Aagaard, label da nero a
  giallo su bottone verde = **−18,01%**. Usare il colore dell'azione anche per badge e titoli.
- **Rami.** AT.
- **Fonti.** CXL *Which color converts the best?*; ContentVerve *10 Call-to-Action Case Studies* (archivio);
  Rosenholtz, Li & Nakano 2007, *Measuring visual clutter*; Laws of UX *Von Restorff Effect*; W3C *SC 1.4.11*.

### CTA-003 · Il test "rosso batte verde" non dice niente sulla tinta

- **Regola.** Non scegliere né testare la tinta isolata dal contrasto. Ordine dei test: offerta, copy, contrasto,
  poi (forse) tinta.
- **Perché funziona.** Il caso HubSpot/Performable (+21% per il rosso, circa 2.000 visite, pochi giorni, nessuna
  significatività pubblicata) ammette nel post originale che "green was also in Performable's color scheme".
  Monetate (via CXL): i bottoni arancio "were almost always tested against a control of no button at all". RIPT
  Apparel: l'originale non aveva un bottone visibile. Il fattore vincente è sempre la visibilità.
- **Come si progetta.** Se devi testare il colore, confronta due varianti con **lo stesso contrasto** misurato.
- **Esempi reali.** Aagaard porcellana dipinta: **+35,81%** di vendite cambiando colore, ma con la sua stessa
  conclusione: "there are no set rules for which colors work".
- **Evidenza.** MITO come generalizzazione; PRACTITIONER debole il test originale.
- **Errori comuni.** Citare "rosso +21%", "arancio vince sempre", "41 tonalità di blu di Google" come prova.
- **Rami.** AT.
- **Fonti.** HubSpot *The Button Color A/B Test: Red Beats Green* (archivio 2013); CXL *Which color converts the
  best?*; Speero *Testing button colors*.

### CTA-004 · Forma: deve sembrare un bottone

- **Regola.** La CTA è un **rettangolo pieno riconoscibile** (raggio moderato 4–12 px o pill), mai solo testo o
  icona su pagine dense. Gli elementi non cliccabili non devono avere la forma del bottone.
- **Perché funziona.** NN/g 2017 (71 utenti, 9 siti): con segnificanti deboli **+22%** di tempo e **+25%** di
  fissazioni; Brilliant Earth: 86% seguiva il percorso titolo→link con segnificanti forti, 50% con deboli
  (p < 0,005). NN/g: "Retain the rectangular shape (preferably with rounded corners) if you renounce the 3-D effect."
- **Come si progetta.**
  - Raggio coerente con il mondo del brand (DESIGN.md): r 0 per brutalista/editoriale (Gymshark), pill per DTC.
    Ciò che conta è la coerenza: un solo raggio per i bottoni, diverso da quello di card e input se serve distinguerli.
  - Ombra leggera opzionale (elevazione 1–2 px) per dare affordance su fondi piatti.
  - Il flat va bene con bassa densità, layout tradizionale e target molto contrastati (NN/g).
- **Varianti.** Sharp vs pill come scelta di identità: GoodUI #141 *Square or Rounded Buttons* ha 5 test (uno su
  9.171.836 visitatori), ma direzione ed effetto sono riservati ai membri.
- **Esempi reali.** Pill: AG1, Acquisition.com, Noom, Shopify. Rettangolo r 0: Gymshark. Attaccato al campo
  (`0 8px 8px 0`): ClickFunnels.
- **Evidenza.** FORTE sui segnificanti (NN/g); "angoli arrotondati convertono di più" = NON VERIFICATO (Bar & Neta
  2006 è un dato di preferenza, non di clic).
- **Errori comuni.** CTA come link sottolineato nel hero; card intere colorate che sembrano bottoni.
- **Rami.** AT.
- **Fonti.** NN/g *Flat UI Elements Attract Less Attention and Cause Uncertainty*; NN/g *Beyond Blue Links*;
  GoodUI pattern #141.

### CTA-005 · La primaria è sempre piena: il ghost serve a declassare

- **Regola.** La CTA primaria ha **riempimento pieno**. Ghost/outline solo per azioni secondarie che vuoi
  deliberatamente indebolire.
- **Perché funziona.** Fresh Egg (Google Optimize 360, 10.000+ visite): tutti i CTA della homepage in ghost =
  **−20%** di clic, significativo. Nei click test i ghost hanno avuto più errori e circa **1 s** in più per il clic;
  EyeQuant: interest score **60%** per il pieno contro **38%** per il ghost. Angie Schottmuller: "Ghosted buttons
  have ghost conversions".
- **Come si progetta.** Ghost secondario: bordo 1,5–2 px a ≥ 3:1 sullo sfondo, stessa altezza della primaria, label
  dello stesso colore del bordo. Su foto: ghost bianco solo se il contrasto regge in ogni punto dell'immagine.
- **Esempi reali.** HubSpot: "Get started free" pieno arancio + "Get a demo" ghost. Contro: NN/g su Southwest,
  "Book now" solo outline su foto a tutto campo, molti utenti non lo vedevano.
- **Evidenza.** PRACTITIONER (un A/B + click test + modello predittivo) + FORTE indiretta (NN/g segnificanti).
  GoodUI #77 *Filled Or Ghost Buttons*: 7 test, effetto riservato.
- **Errori comuni.** Ghost come primaria "perché più elegante" su hero fotografico.
- **Rami.** AT.
- **Fonti.** CXL *Ghost buttons* (Fresh Egg); NN/g *Flat UI Elements…*; GoodUI pattern #77.

### CTA-006 · Gerarchia primaria / secondaria / terziaria

- **Regola.** **Una sola azione primaria per vista.** Al massimo una secondaria, visivamente più debole (ghost, tinta
  chiara o link). Terziarie come link testuali. Primaria a sinistra o sopra, nell'ordine di lettura.
- **Perché funziona.** NN/g: primaria piena, secondaria outline, terziaria testo. Wroblewski/Etre (23 utenti): con
  due bottoni uguali si clicca facilmente quello sbagliato; con posizionamento cattivo **6 persone** hanno cliccato
  "Cancel" per errore. Un'alternativa a minore impegno però può aiutare: GoodUI #18 *Single Or Alternative Buttons*,
  6 test, **+6,25%** su tutte le metriche, "Almost Certainly Better" per la versione B (con alternativa); Aagaard,
  link secondario "View Bundle" accanto a "Add To Basket" = **+17,18%** di vendite.
- **Come si progetta.**
  - Stessa altezza per primaria e secondaria affiancate; gap 12–16 px; su mobile impilate, primaria sopra.
  - La secondaria offre un impegno minore verso lo **stesso obiettivo** ("Vedi come funziona", "Vedi piani"), così
    il rapporto di attenzione resta 1:1 (Unbounce).
  - Le uscite ("Not ready? Learn more") vanno sotto, in testo 14 px.
- **Varianti.** Coppia "Inizia gratis" + "Richiedi una demo" per SaaS con due ICP; "Acquista" + "Aggiungi al
  carrello" in e-commerce (CTA-020).
- **Esempi reali.** Notion "Get Notion free" pieno blu #0075DE + "Request a demo" tinta chiara; Shopify "Inizia
  gratis" + "Vedi piani"; ClickFunnels "Not ready to get started? Learn More" come uscita a bassa enfasi.
- **Evidenza.** CONVENZIONE (NN/g) + PRACTITIONER (Wroblewski, GoodUI #18, Aagaard).
- **Errori comuni.** Due bottoni pieni di colori diversi; secondaria al bordo della fold che invita a scrollare via
  (HubSpot mobile Y 729 su 844).
- **Rami.** AT, AF.
- **Fonti.** NN/g *Button States: Communicate Interaction*; Luke Wroblewski *Primary & Secondary Actions in Web
  Forms*; GoodUI pattern #18; ContentVerve (archivio); Unbounce *Attention ratio*.

### CTA-007 · Copy: verbo di ciò che si riceve + oggetto specifico

- **Regola.** Label di **2–5 parole**: verbo di ricezione ("Ottieni", "Inizia", "Trova", "Scopri") + oggetto
  specifico ("il mio piano", "i prezzi", "la tua palestra"). Evita verbi di costo ("Ordina", "Acquista", "Invia",
  "Richiedi un preventivo") e label generiche ("Continua", "Avanti", "Invia").
- **Perché funziona.** MatchOffice: "Order Information and Prices" → "Get information and Prices" = **+14,79%**,
  replicato sul sito danese **+38,26%** ("'Order' emphasizes what you have to do"). Fitness World: "Get Membership"
  → "Find Your Gym & Get Membership" = **+213,16%** di CTR. Sophos e One Call Now: "Request a quote" → "Request
  pricing" = **+77%** e **+95%** (dati nel titolo dei casi). MECLABS: "Try Now" **−26%** rispetto a "Start Free
  Trial". NN/g: "name a button to explain what it does".
- **Come si progetta.** Il label è "la coda della headline" (MECLABS): riprende il beneficio promesso sopra. Testa 2–3
  varianti di copy prima di qualunque variante visiva.
- **Varianti.** Label in maiuscolo con voce forte (Acquisition.com "I'M READY TO SCALE"); label di autoidentificazione.
- **Esempi reali.** "Get started free" (HubSpot), "Get Notion free", "Get Your Free Copy Now" (DotComSecrets).
- **Evidenza.** PRACTITIONER (test singoli, n spesso non dichiarato). GoodUI #85 *Benefit Button* e #88 *Action
  Button* (5 test ciascuno) raggiungono solo il 25,8% e il 28,7% della potenza obiettivo: gli effetti del copy sono
  più piccoli e rumorosi di quanto dicano i titoli dei blog.
- **Errori comuni.** "Invia" sotto un form di contatto; "Scopri di più" ovunque con significati diversi.
- **Rami.** CP.
- **Fonti.** ContentVerve *10 Call-to-Action Case Studies* (archivio); MarketingExperiments *CTA button copy
  reduces clickthrough*, *Simple CTA change* (Sophos), *Button copy test increases click rate 95%*, *What's the best
  text to use on your Buy Now buttons*; NN/g *OK–Cancel or Cancel–OK?*; GoodUI #85, #88.

### CTA-008 · Prima persona come ipotesi da testare

- **Regola.** Prova la formulazione in prima persona ("Inizia **la mia** prova gratuita") contro la seconda
  ("Inizia **la tua**…"). Usala come prima ipotesi, non come legge.
- **Perché funziona.** Aagaard × Unbounce, 3 settimane: "Start my free 30 day trial" = **+90%** di CTR verso la pagina
  di pagamento. Su un forum, da "My" a "Your" = **−24,91%**. Il label diventa la voce dell'utente che conferma una
  scelta.
- **Come si progetta.** Funziona meglio con oggetti posseduti ("il mio piano", "la mia copia"). In italiano verifica
  la naturalezza: "Voglio il mio piano" è spesso più fluido di "Ottieni il mio piano".
- **Evidenza.** PRACTITIONER (metrica intermedia, n non dichiarato; Aagaard riporta altri lift su più siti senza dati
  pubblici). La generalizzazione "la prima persona dà sempre +90%" è sbagliata.
- **Errori comuni.** Mescolare "tu" nella headline e "io" nel bottone senza che la frase regga.
- **Rami.** CP, IP.
- **Fonti.** ContentVerve *10 Call-to-Action Case Studies* (archivio).

### CTA-009 · Impegno del copy adeguato alla fase del funnel

- **Regola.** Traffico freddo / inizio funnel: CTA a **basso impegno** ("Scopri come funziona", "Vedi il piano",
  "Fai il quiz"). Traffico caldo / fondo funnel: CTA esplicita sull'azione e sul costo ("Prenota la call",
  "Acquista a 49 €"). Il passo successivo deve mantenere esattamente ciò che il label promette.
- **Perché funziona.** Obama 2008 (MVT, **310.382** visitatori, ~13.000 per variante): "Learn More" + foto "Family"
  ha portato le iscrizioni da 8,26% a **11,6%** (**+40,6%**, bottone e immagine combinati) contro "Sign Up", con
  la stessa azione dietro. MECLABS: "Low risk = short copy. High risk = long copy." Baymard: CTA generici "Get
  Started" che aprono subito un form di dati personali producono clic su "Indietro" e abbandoni.
- **Come si progetta.**

  | Fase | Esempi di label | Pagina successiva |
  |---|---|---|
  | Scoperta (ads freddi, social) | "Scopri come funziona", "Fai il test (2 min)" | contenuto, quiz, demo |
  | Considerazione | "Vedi prezzi", "Scarica il caso studio" | prezzi, lead magnet |
  | Decisione | "Inizia la prova gratuita", "Prenota la call" | form corto, calendario |
  | Acquisto | "Acquista ora · 49 €", "Paga e ricevi l'accesso" | checkout |
  | Post-acquisto | "Aggiungi X a 19 €", "Invita un amico" | upsell un clic, referral |

- **Varianti.** Quiz funnel: il bottone è "Continue" perché la pagina è già il primo passo (Noom).
- **Esempi reali.** Spool, *$300 Million Button*: "Register" sostituito da "Continue" + "You do not need to create an
  account to make purchases" = acquirenti **+45%**, "$15 million the first month" (caso aneddotico, rivenditore non
  nominato).
- **Evidenza.** PRACTITIONER (Obama ha un n grande, gli altri sono casi singoli) + CONVENZIONE (MECLABS).
- **Errori comuni.** "Inizia ora" che porta a un form di 9 campi; "Learn more" usato in fondo funnel, dove serve
  chiedere l'acquisto.
- **Rami.** IP, CP, AF.
- **Fonti.** Optimizely *How Obama raised $60 million by running a simple experiment* (archivio); Baymard
  *Consumables subscriptions CTA* (archivio); Center Centre, Spool *The $300 Million Button*; MarketingExperiments.
  Vedi [page-structures.md](./page-structures.md).

### CTA-010 · Micro-copy sotto il bottone: rassicurazione in positivo

- **Regola.** Una riga di **≤ 8–10 parole**, 12–14 px, **8–12 px sotto** il bottone, che risponde al dubbio del
  momento: costo ("Nessuna carta richiesta"), tempo ("2 minuti", "Risposta entro 4 ore"), rischio ("Disdici quando
  vuoi"), privacy ("Garantiamo il 100% di privacy"). Formula in positivo, come garanzia.
- **Perché funziona.** Aagaard (BettingExpert, 4 test in sequenza): "We guarantee 100% privacy. Your information will
  not be shared" = **+19,47%** (20.257 visite, 96% conf.); varianti neutre senza differenza significativa. La
  credibilità viene da chiarezza, autorità e garanzia esplicita.
- **Come si progetta.**
  - Colore testo secondario a ≥ 4,5:1, icona piccola opzionale (lucchetto, spunta) 14–16 px.
  - Separatore "·" per 2–3 elementi: "Gratis 14 giorni · Nessuna carta · Disdici in 1 clic".
  - Sopra il bottone può stare una riga di invito ("Start for free today." in ClickFunnels).
- **Varianti.** GoodUI #15 *Bulleted Reassurances* (18 test) e #11 *Gradual Reassurance* (15 test): pattern molto
  testati, effetti riservati ai membri.
- **Esempi reali.** DotComSecrets: costo dentro il bottone ("You pay only $9.95 for shipping and handling").
  Unbounce: "We'll respond to your request within four hours".
- **Evidenza.** PRACTITIONER (~300 conversioni per test, 96% di confidenza: rischio di falso positivo). Il segno
  dell'effetto dipende dalla formulazione.
- **Errori comuni.** Muri di 5 sigilli di fiducia accatastati ("can sometimes come across as desperate", Unbounce).
- **Rami.** RR, AU, AF.
- **Fonti.** ContentVerve *Sign-up privacy policy tests* (archivio); Unbounce (Gardner) sul closing; GoodUI #15, #11.

### CTA-011 · Parole-stop accanto alla CTA

- **Regola.** Non nominare la paura vicino al bottone: niente "spam", "costi nascosti", "nessuna fregatura",
  "non ti truffiamo". Valuta con un test anche "gratis" in contesti lead-gen.
- **Perché funziona.** Aagaard: "100% privacy – we will never spam you" = **−18,70%** iscrizioni (16.152 visite, 297
  conversioni, 96% conf.); "We guarantee 100% privacy. We will never spam you!" = nessuna differenza significativa.
  Ipotesi: "the word spam itself give rise to anxiety". Unbounce: le parole-stop "plant a negative inference… right at
  the point of conversion". Unbounce, analisi di **20.000 landing** lead-gen: CTA **senza** "free" in media
  **+16,8%** (correlazione, non test); su un corso, foto dell'autore + "free" vicino alla CTA ha perso del **14%**.
- **Come si progetta.** Riscrivi ogni rassicurazione eliminando il termine negativo: "Niente spam" → "Una email a
  settimana, disiscrizione in 1 clic".
- **Evidenza.** PRACTITIONER (test singoli e dato correlazionale).
- **Errori comuni.** Copiare "No spam, promesso" sotto ogni form newsletter.
- **Rami.** CP, RR.
- **Fonti.** ContentVerve *Sign-up privacy policy tests* (archivio); Unbounce (Gardner), testo sul closing e sulle
  parole-stop.

### CTA-012 · CTA accanto a prezzo, prova e ultimo beneficio

- **Regola.** Ogni CTA dopo il hero sta **subito dopo** l'elemento che risolve l'ultimo dubbio: prezzo, garanzia,
  testimonianza, contatori. Distanza tra la prova e il bottone **16–32 px**; prezzo e bottone nello stesso blocco
  visivo.
- **Perché funziona.** Legge di Fitts applicata alla decisione: la CTA deve essere vicina al punto in cui la
  decisione matura. L'incapsulamento (riquadrare form e CTA) evidenzia l'area (CXL, Silverman/Pagewiz).
- **Come si progetta.**
  - Blocco "decision box": prezzo (grande) → cosa include (3 bullet) → CTA → micro-copy di rischio → stelle/loghi.
  - Su desktop il blocco ha uno sfondo o un bordo che lo separa dal resto (encapsulation).
- **Esempi reali.** Acquisition.com: CTA a Y 457 e 4 contatori subito sotto (Y 639). DotComSecrets: rating "4.6 –
  2,340 Amazon ratings" a Y 676 appena sopra il bottone (Y 727). Amazon: buy box a destra con prezzo e bottoni.
- **Evidenza.** CONVENZIONE (Fitts, CCD) + osservazione di esempi.
- **Errori comuni.** Prezzo in una sezione e bottone due schermate dopo; prova sociale lontana dall'azione.
- **Rami.** AT, SP, PR, RR.
- **Fonti.** Laws of UX *Fitts's Law*; CXL *Visual cues*; esempi in [examples/](../examples/README.md). Vedi
  [pricing-tables.md](./pricing-tables.md) e [social-proof-ui.md](./social-proof-ui.md).

### CTA-013 · Posizionamento e ripetizione

- **Regola.** CTA primaria nel **primo viewport** (o un'ancora al form), poi ripetuta **dopo ogni blocco
  persuasivo** (indicativamente ogni 1–2 schermate su pagine lunghe) e **in fondo alla pagina**. Per offerte
  complesse la richiesta "dura" (form completo) arriva dopo l'argomentazione.
- **Perché funziona.** NN/g 2018: **57%** del tempo nella prima schermata, **74%** nelle prime due. Ma il visitatore
  motivato converte comunque (Boston Globe: nessuna differenza significativa con il bottone sotto la fold) e l'offerta
  complessa ha bisogno dell'argomento prima (Aagaard: "a correlation between the complexity of the product/offer and
  the optimal placement of the CTA"). GoodUI: #49 *Above The Fold Call To Action* 12 test, #60 *Repeated Bottom Call
  To Action* 7 test (effetti riservati).
- **Come si progetta.** Ogni ripetizione usa lo stesso label (o la stessa azione) e lo stesso stile; varia la
  micro-copy per rispondere al dubbio della sezione precedente. Sul desktop allinea la CTA al bordo sinistro del testo
  (80% delle fissazioni nella metà sinistra, NN/g 2017).
- **Esempi reali.** VMware SMB: CTA "buried in the links at the bottom" spostata above the fold (con ritocchi al
  copy) = **+956%** di clickthrough (test confuso con il copy).
- **Evidenza.** FORTE sull'attenzione (NN/g) + PRACTITIONER confusi sui test di posizione. Dettaglio in
  [above-the-fold.md](./above-the-fold.md), ATF-007.
- **Errori comuni.** Citare "CTA sotto la fold = +304%" (Aagaard stesso: "several other things going on in the
  treatment"); 8 CTA verso 8 obiettivi diversi.
- **Rami.** AT, AF.
- **Fonti.** NN/g *Scrolling and Attention*; MarketingExperiments *Boston Globe test*, *Simple CTA test* (VMware),
  *Should the CTA be above or below the fold?*; ContentVerve (archivio); GoodUI #49, #60.

### CTA-014 · CTA sticky su mobile: barra in basso che agisce sul posto

- **Regola.** Su pagine lunghe, PDP e landing mobile: barra sticky in basso, **a tutta larghezza**, bottone **≥ 48 px**
  + `env(safe-area-inset-bottom)`. Il tocco **apre l'azione sul posto** (drawer/bottom sheet con opzioni o form),
  non fa scrollare fino al bottone originale.
- **Perché funziona.** Growth Rock (integratori, 14 giorni, > 3.000 ordini per variante): sticky che apre un drawer =
  **+5,2%** ordini (98% sig.), +11,8% clic su ATC; sticky che scrolla all'area ATC = +6% clic ma **nessun cambiamento
  significativo negli ordini**. GoodUI #41 *Sticky Call To Action*: **29 test**, il pattern di bottone più replicato.
- **Come si progetta.**
  - Compare dopo che la CTA del hero è uscita dal viewport (IntersectionObserver), sparisce quando la CTA finale o il
    footer sono visibili.
  - Altezza totale della barra 64–80 px; può contenere prezzo + bottone (prezzo a sinistra, bottone 60–70% a destra).
  - Ingresso con slide dal basso 200–250 ms (un solo inizio di movimento, vedi CTA-016).
  - Non sommarla a header fisso + chat + banner cookie: Speero avverte che si finisce a usare "only… two-thirds of your
    space".
- **Varianti.** Sticky con prezzo e variante selezionata (e-commerce); sticky "Prenota la call" (servizi).
- **Evidenza.** PRACTITIONER (test ben dimensionati) + meta GoodUI. Growth Rock stesso: "not all instances of making
  add to cart controls sticky have increased conversion rate".
- **Errori comuni.** Sticky che copre contenuti o il bottone "Accetta" dei cookie; CTA sticky di business ("schedule a
  demo") che non è il passo che l'utente vuole fare, con effetto banner blindness (Speero).
- **Rami.** AF, AT.
- **Fonti.** Growth Rock *Sticky add to cart button example*; GoodUI #41; Speero *Are sticky CTAs really that
  sticky?*. Vedi [mobile.md](./mobile.md).

### CTA-015 · CTA sticky su desktop

- **Regola.** Su pagine prodotto o di vendita lunghe: **buy box o colonna laterale sticky** (prezzo + opzioni + CTA) o
  **header compatto** che, dopo lo scroll del hero, mostra la CTA a destra. Altezza header sticky 56–64 px.
- **Perché funziona.** Growth Rock desktop: buy box fissa a destra durante lo scroll = **+7,9%** ordini completati
  (99% sig.), +8,6% add-to-cart; circa 2.000 ordini per variante in 14 giorni. CXL suggerisce CTA sticky/laterali
  per le offerte complesse (caso Salesforce Interaction Studio).
- **Come si progetta.** Colonna sticky larga 320–400 px con `position: sticky; top: 80px`; su landing
  editoriale, header sticky con il solo bottone primario (stesso stile del hero, 40–44 px di altezza).
- **Evidenza.** PRACTITIONER.
- **Errori comuni.** Header sticky alto 100+ px con menu completo che ruba viewport.
- **Rami.** AF, AT.
- **Fonti.** Growth Rock *Sticky add to cart button example*; CXL *Above the fold*.

### CTA-016 · Animazioni di richiamo: un solo inizio di movimento, nel momento giusto

- **Regola.** Niente pulse, shimmer o wiggle in loop. Al massimo **un nudge breve** (≤ 1 s, 1–3 ripetizioni, totale
  **< 5 s**) attivato da un evento: l'utente arriva al blocco della decisione (CTA entra nel viewport e lo scroll si
  ferma), oppure resta inattivo sul blocco per alcuni secondi. Disattivato con `prefers-reduced-motion`.
- **Perché funziona.** Abrams & Christ (2003, 3 esperimenti): "motion per se does not automatically attract attention…
  the onset of motion does indeed attract attention"; nessun vantaggio per gli oggetti che si muovono già, vantaggio
  per quelli che *hanno appena iniziato* a muoversi; dopo un ritardo l'inibizione di ritorno rallenta le risposte
  all'oggetto. NN/g: gli elementi che si spostano attirano prima di quelli che sfumano; le animazioni ripetute
  diventano fastidiose. WCAG 2.2.2: oltre 5 s di movimento automatico serve un controllo per fermarlo.
- **Come si progetta.**
  - Trigger: IntersectionObserver sulla CTA + fine dello scroll (nessun evento `scroll` per ~600–800 ms) oppure
    inattività sul blocco (es. 4–6 s): sono valori di progetto, da testare.
  - Movimento: piccola traslazione (2–4 px) o scala 1 → 1,04 → 1, easing `cubic-bezier(.2,.8,.2,1)`, 300–500 ms; non
    ripetere nella stessa sessione dopo il primo clic o dopo 2 attivazioni.
  - Preferisci spostamenti (transform) a cambi di colore o shimmer continuo; solo `transform` e `opacity`.
  - L'ingresso della barra sticky (CTA-014) è già un inizio di movimento: non aggiungere altro.
- **Esempi reali.** Nessun esempio misurato in questo studio.
- **Evidenza.** FORTE sul meccanismo (Abrams & Christ). **Nessun A/B test pubblico verificabile** su pulse/shake: ogni
  "bottone animato +X%" è NON VERIFICATO. GoodUI #56 *Hover Button* (2 test, uno su 2.594.182 visitatori): effetto
  riservato. NN/g sconsiglia animazioni sulle offerte chiave perché sembrano pubblicità.
- **Errori comuni.** Pulse infinito dal caricamento (perde attrattiva e somiglia a un banner); shimmer che abbassa il
  contrasto del label.
- **Rami.** AT, DP (se usato come pressione).
- **Fonti.** Abrams & Christ 2003, *Motion Onset Captures Attention*, Psychological Science 14(5); NN/g *The Role
  of Animation and Motion in UX*; W3C *Understanding SC 2.2.2*; GoodUI #56. Vedi
  [motion-microinteractions.md](./motion-microinteractions.md).

### CTA-017 · Frecce e indizi direzionali verso la CTA

- **Regola.** Usa **un** indizio esplicito che termina **sul** bottone: freccia disegnata a mano la cui punta tocca il
  contenitore, chevron "→" dentro il label, o volto/sguardo rivolto alla CTA. Mai volti che guardano fuori dalla
  pagina vicino alla CTA.
- **Perché funziona.** Aagaard: togliere una piccola freccia verde da un bottone B2B arancio = **−12,29%** di
  conversioni. CXL Institute (eyetracking, 6 varianti di una landing di studio legale): "test hand-drawn directional
  objects (e.g. an arrow)"; "The human looking away was the worst in terms of fixation time." Il gaze cueing è
  riflesso ma breve: effetto a 105–600 ms, sparito a 1.005 ms (Friesen & Kingstone 1998).
- **Come si progetta.** Freccia 32–64 px, colore dell'azione o del testo; chevron nel label 16–20 px con
  `translateX(2–4px)` al hover. Volto a sinistra della CTA con sguardo che finisce sul bottone (vedi
  [visual-hierarchy-attention.md](./visual-hierarchy-attention.md)).
- **Varianti.** Incapsulamento (riquadro attorno a form e CTA) come indizio implicito.
- **Evidenza.** PRACTITIONER (Aagaard, CXL; i numeri CXL sono in grafici non leggibili) + FORTE sul gaze cueing in
  laboratorio. EyeQuant 2014: volti e sguardi meno potenti di quanto si creda su pagine task-driven.
- **Errori comuni.** Tre frecce, un volto e un badge che puntano a cose diverse.
- **Rami.** AT.
- **Fonti.** ContentVerve (archivio); CXL *Visual cues*; Friesen & Kingstone 1998; EyeQuant 200-site study (archivio).

### CTA-018 · Stati: hover, pressed, focus, loading, disabled, successo

- **Regola.** Ogni CTA ha 6 stati progettati. Feedback alla pressione entro **100–150 ms**, azione percepita come
  immediata sotto **0,1 s**, risposta del sistema sotto **400 ms** o con indicatore di caricamento.
- **Perché funziona.** NN/g: senza feedback rapido l'utente preme due volte. Doherty threshold (400 ms) e limiti di
  Nielsen (0,1 s / 1 s / 10 s).
- **Come si progetta.**

  | Stato | Specifica |
  |---|---|
  | Default | contrasto alto sul resto della pagina, label leggibile (≥ 4,5:1) |
  | Hover | leggero scurimento: overlay ~**8%** (state layer Material 0,08), cursore mano, ritardo **150–200 ms** per evitare flicker (NN/g) |
  | Pressed | overlay **12%**, scala 0,98 o −1 px di Y, visibile entro **100–150 ms** |
  | Focus (tastiera) | anello 2–3 px a **≥ 3:1**, offset 2 px, compare entro 100–150 ms; mai solo colore |
  | Loading | spinner a sinistra del label, label che cambia ("Invio…"), larghezza bloccata, doppio invio disattivato |
  | Successo | spunta che sostituisce lo spinner + label ("Fatto"), poi passaggio alla pagina o al messaggio di conferma |
  | Disabled | Material: contenitore opacità **0,12**, label **0,38**; `aria-disabled="true"` per restare focalizzabile |

- **Varianti.** Material 3 filled button: altezza 40 px, forma pill, label 14 px medium (default di sistema, da
  ingrandire per le CTA di marketing).
- **Evidenza.** CONVENZIONE (NN/g, Material token v0_192, WCAG 1.4.11).
- **Errori comuni.** Bottone di invio disabilitato finché il form non è valido: nasconde il *perché* non si procede.
  Meglio bottone sempre attivo + errori inline (convenzione NN/g, non testata qui).
- **Rami.** AF.
- **Fonti.** NN/g *Button States: Communicate Interaction*; NN/g *The Role of Animation and Motion in UX*;
  material-web tokens `_md-sys-state.scss`, `_md-comp-filled-button.scss`; W3C *SC 1.4.11*; Laws of UX *Doherty
  Threshold*; NN/g *Response Times: The 3 Important Limits*. Vedi [forms-checkout.md](./forms-checkout.md).

### CTA-019 · Bottone a due righe stile direct response

- **Regola.** Su pagine a obiettivo unico (libro gratis + spedizione, webinar, offerta) usa un bottone **grande a due
  righe**: riga 1 = azione in prima persona (20–28 px, bold), riga 2 = micro-copy di costo o rischio (13–16 px,
  regular, opacità 85–90%).
- **Perché funziona.** Mette l'azione e la risposta al dubbio principale in un unico target, sotto un'unica area di
  attenzione. I funnel di direct response massimizzano il bottone perché è l'unico elemento cliccabile della pagina.
- **Come si progetta.** Altezza 88–124 px desktop, 72–96 px mobile; larghezza 380–440 px desktop, piena su mobile;
  raggio coerente; ombra o bordo inferiore scuro per affordance; contrasto del sub ≥ 4,5:1 anche a opacità ridotta.
- **Esempi reali.** DotComSecrets (Brunson): "Get Your Free Copy Now" **428×123 px** a Y 727, verde #00B00A, con sub
  "You pay only $9.95 for shipping and handling"; circa 5 volte un bottone SaaS; nessuna navigazione; prova sopra
  ("International Bestseller With Over 300,000+ Copies", "4.6 – 2,340 Amazon ratings").
- **Evidenza.** Osservazione di un funnel noto; nessun test pubblico sul formato a due righe. Ricorda il −10,56% di
  WriteWork: la grandezza deve servire la gerarchia, non sostituirla.
- **Errori comuni.** Bottone gigante su pagine con altre 10 azioni; sub illeggibile a 11 px.
- **Rami.** CP, PR, RR, AT.
- **Fonti.** Misure in [examples/](../examples/README.md); ContentVerve (archivio) per il caso WriteWork.

### CTA-020 · Acquisto in un clic e "Compra ora"

- **Regola.** Per utenti con pagamento e indirizzo salvati (o wallet: Apple Pay, Google Pay, Shop Pay) offri un
  bottone **"Compra ora"** che salta il carrello, accanto ad **"Aggiungi al carrello"**. I due bottoni si distinguono
  per tonalità, entrambi pieni, impilati con 8–12 px di distanza.
- **Perché funziona.** Elimina passaggi tra intenzione e acquisto (attrito). Il brevetto USA di Amazon 1-Click è
  scaduto l'**11 settembre 2017**: il pattern è copiabile. Il "$300 Million Button" di Spool mostra quanto pesi il
  togliere la registrazione forzata.
- **Come si progetta.** "Aggiungi al carrello" e "Compra ora" alti 48–52 px, a tutta larghezza della buy box; wallet
  button con lo stile ufficiale della piattaforma; in grocery trasforma "Aggiungi" in **selettore di quantità** dopo il
  primo tocco, con campo numerico modificabile (Baymard: i badge "4 nel carrello" vengono ignorati, soprattutto su
  mobile).
- **Varianti.** Upsell post-acquisto in un clic ("Aggiungi a 19 €" senza reinserire la carta).
- **Esempi reali.** Amazon: "Add to Cart" giallo + "Buy Now" arancio. Nota NN/g: il bottone "Add to Cart" di Amazon
  misurava 160×27 px (dato citato nell'articolo *Utilize available screen space*).
- **Evidenza.** Nessun dato pubblico di lift per 1-Click: ogni "1-Click +X%" è NON VERIFICATO. PRACTITIONER Baymard
  (test qualitativi) per il selettore di quantità.
- **Errori comuni.** Bottoni ATC in ogni card di listing generica ("often unnecessary", Baymard).
- **Rami.** AF, PC.
- **Fonti.** Wikipedia *1-Click*; Baymard *Grocery add to cart buttons* (archivio); Baymard *Secondary hover
  information* (archivio); Center Centre *The $300 Million Button*. Vedi [forms-checkout.md](./forms-checkout.md).

### CTA-021 · Campo email + bottone in linea

- **Regola.** Per lead e trial a basso attrito: **un campo email unito al bottone** nel hero, stessa altezza (48–56 px),
  bottone attaccato a destra su desktop; su mobile campo e bottone impilati a tutta larghezza, 8 px di distanza.
- **Perché funziona.** Il primo passo del form è l'hero stesso: l'azione è visibile e richiede un solo gesto. Riduce
  l'attrito tra intenzione e inizio (impegno progressivo: il resto dei dati dopo).
- **Come si progetta.** Label visibile o placeholder + `aria-label`; `type="email"`, `autocomplete="email"`,
  `inputmode="email"`; bordo campo ≥ 3:1; raggio solo sui lati esterni (campo `8px 0 0 8px`, bottone `0 8px 8px 0`);
  errore inline sotto, non in alert; micro-copy sopra o sotto (CTA-010).
- **Esempi reali.** ClickFunnels 1440: email + "Get Started" 140×48 arancio #FEB95F a Y 510, micro-copy "Start for free
  today." sopra e uscita "Not ready to get started? Learn More" sotto; mobile: email Y 359, bottone 330×48 a Y 403.
- **Evidenza.** Osservazione di esempi; nessun test pubblico verificato in questo studio sul formato inline.
- **Errori comuni.** Campo alto 40 px e bottone 48 px; bottone che dice "Invia".
- **Rami.** AF, IP.
- **Fonti.** Misure in [examples/](../examples/README.md). Vedi [forms-checkout.md](./forms-checkout.md).

### CTA-022 · Bottoni SSO come CTA primaria

- **Regola.** In SaaS self-serve, se la registrazione *è* l'azione, la CTA può essere **"Registrati con Google"** (e
  Microsoft/Apple per il pubblico B2B o iOS) al posto del bottone generico. Massimo 2–3 provider; l'opzione email come
  link sotto.
- **Perché funziona.** Toglie il form: un tocco e l'utente è dentro. Calendly sostituisce la CTA classica con due
  bottoni SSO già nel primo viewport.
- **Come si progetta.** Rispetta le linee guida di marca dei provider (logo ufficiale, label "Continua con Google");
  stessa altezza (48–52 px) e larghezza per tutti; il provider principale per il tuo pubblico in alto; micro-copy "Gratis,
  nessuna carta".
- **Esempi reali.** Calendly 1440: "Sign up with Google" 224×50 + "Microsoft" 242×50 a Y 453; mobile: Google a Y 370,
  Microsoft a Y 432.
- **Evidenza.** Osservazione di esempi; nessun test pubblico verificato in questo studio.
- **Errori comuni.** 6 provider in griglia (scelta e rumore visivo); SSO su traffico freddo che non ha ancora capito
  il prodotto.
- **Rami.** AF, IP.
- **Fonti.** Misure in [examples/](../examples/README.md).

### CTA-023 · Accessibilità del bottone come requisito di conversione

- **Regola.** CTA = `<button>` o `<a>` reale (mai `div`), nome accessibile uguale al label visibile, target ≥ 24 px
  (AA) e ≥ 44 px dove possibile (AAA), focus visibile, raggiungibile da tastiera nell'ordine di lettura.
- **Perché funziona.** Gli standard coincidono con le soglie di usabilità: WCAG 2.5.5 raccomanda target più grandi se
  il controllo è frequente, difficile da annullare, vicino al bordo dello schermo o parte di un processo sequenziale,
  cioè proprio la CTA.
- **Come si progetta.** Link se porta a un'altra pagina, button se esegue un'azione; icone decorative `aria-hidden`;
  label in testo HTML, non nell'immagine.
- **Evidenza.** CONVENZIONE (standard W3C).
- **Errori comuni.** Bottone disegnato dentro un'immagine hero; target piccolo vicino al bordo inferiore su mobile.
- **Rami.** AF.
- **Fonti.** W3C *Understanding SC 2.5.5*, *2.5.8*, *1.4.11*. Vedi [mobile.md](./mobile.md).

## Miti e citazioni sbagliate

| Affermazione | Stato | Correzione |
|---|---|---|
| "I bottoni rossi convertono di più" (HubSpot +21%) | MITO | Il post originale ammette che il verde era il colore del sito; conta il contrasto (CXL) |
| "L'arancio vince sempre" | MITO | Monetate (via CXL): l'arancio era testato contro nessun bottone |
| "Google ha testato 41 tonalità di blu" come prova che la tinta conta | NON VERIFICATO | Aneddoto senza fonte primaria; Bing "$80M" citato da terzi |
| "Più grande è il bottone, più clic" | FALSO come regola | WriteWork: bottone più grande = −10,56% vendite |
| "Il ghost è moderno e non costa nulla" | FALSO per la primaria | −20% di clic con tutti i CTA ghost (Fresh Egg/CXL) |
| "Gli angoli arrotondati convertono di più" | NON VERIFICATO | Dato di preferenza (Bar & Neta 2006), non di clic; GoodUI #141 riservato |
| "'Niente spam' rassicura sempre" | FALSO | "we will never spam you" = −18,70% (Aagaard) |
| "La prima persona dà sempre +90%" | GENERALIZZATO | Un test Unbounce su metrica intermedia |
| "La CTA deve stare sempre sopra la fold" | MITO come assoluto | Boston Globe: nessuna differenza; offerte complesse chiedono dopo |
| "CTA sotto la fold = +304%" | CITAZIONE SBAGLIATA | Redesign multivariabile, ammesso dall'autore |
| "Obama, 'Learn More' +18,6%" | NON VERIFICATO nel testo | Il testo leggibile riporta +40,6% per bottone + immagine |
| "Un bottone che pulsa aumenta la conversione del X%" | NON VERIFICATO | Nessun test pubblico; la scienza dice che attira solo l'inizio del movimento |
| "1-Click ha aumentato le vendite di Amazon del X%" | NON VERIFICATO | Nessun dato pubblico trovato |
| "Le CTA personalizzate convertono il 202% in più" (HubSpot) | DATO VENDOR OSSERVAZIONALE | Analisi di 330.000 CTA in 6 mesi, non un A/B test |
| "Il 90% del giudizio su un prodotto dipende dal colore" | NON VERIFICABILE | Statistica riciclata senza metodo |
