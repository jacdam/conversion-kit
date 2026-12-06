# Design della conversione

Ramo dello [studio sulla conversione](../README.md) dedicato al **design**: come gli elementi di persuasione vanno
messi nella pagina (posizione, gerarchia, peso visivo, dimensioni, stati, comportamento responsive) per ottenere
pagine dense, distintive e ad alta conversione. I principi psicologici, l'offerta e il copy sono trattati in
parallelo in [../principles/](../principles/).

Stato al 14 novembre 2026: **prima stesura completa**. Ogni numero nelle schede ha una fonte aperta durante la
ricerca; le specifiche di progetto senza fonte sono dichiarate come scelte di questo studio.

## Come usarlo

| Se stai… | Parti da |
|---|---|
| progettando una pagina nuova | il [blueprint](./blueprints/README.md) del tipo di sito, poi le regole citate |
| facendo una review o un audit | la [checklist](./checklist.md) (con rimandi agli ID) |
| decidendo un singolo componente | il file di regole del tema |
| cercando una fonte | [sources.md](./sources.md) |
| cercando un esempio reale | [examples/](./examples/README.md) (screenshot e misure ATF di 18 pagine) |

Nel workspace: le schede si citano per ID in `DESIGN.md` (es. "CTA primaria secondo CTA-001, CTA-005, CTA-010") e
nelle critiche (`impeccable critique`, `cro`). La precedenza resta quella di `.github/copilot-instructions.md`:
`DESIGN.md` del progetto > `impeccable` > altre skill; questo catalogo fornisce le evidenze e le specifiche.

## Legenda

**Forza dell'evidenza** (in ogni scheda): **FORTE** studi peer-reviewed, replicati o dataset molto grandi ·
**PRACTITIONER** singolo A/B test, dati di agenzia o vendor · **CONVENZIONE** opinione esperta, standard, framework ·
**MITO** smentito. Le varianti di dark pattern sono catalogate come tecniche con il ramo `DP`.

**Rami, priorità, stato:** come nel [README dello studio](../README.md).

**Struttura di ogni scheda:** Nome · ID · Regola · Perché funziona · Come si progetta · Varianti · Esempi reali ·
Evidenza · Errori comuni · Rami · Fonti. Ogni file apre con una tabella "Dati di base" e chiude con "Miti e
citazioni sbagliate".

## Indice

### Regole ([rules/](./rules/)) · 243 schede

| File | Prefisso | Schede | Contenuto |
|---|---|---|---|
| [above-the-fold.md](./rules/above-the-fold.md) | ATF | 14 | fold reale per dispositivo, blocco value proposition, densità, metà alta, allineamento, falso fondo, CTA e scrutinio, prova ATF, visual, caroselli, message match, velocità, test dei 5 secondi |
| [first-impression-aesthetics.md](./rules/first-impression-aesthetics.md) | FI | 8 | 50 ms, prototipicità vs distintività, complessità, estetica-usabilità, credibilità Stanford, fluidità |
| [visual-hierarchy-attention.md](./rules/visual-hierarchy-attention.md) | VH | 20 | layer-cake, F come errore, Z e Gutenberg come convenzioni, sinistra, banner blindness, isolamento, segnificanti, volti e sguardo, indizi direzionali, encapsulation, attention ratio, Fitts, Hick, Miller, densità |
| [cta-buttons.md](./rules/cta-buttons.md) | CTA | 23 | dimensioni, colore come contrasto, forma, pieno vs ghost, gerarchia, copy, prima persona, micro-copy, parole-stop, posizione e ripetizione, sticky, animazioni, frecce, stati, bottone a due righe, 1-click, email inline, SSO, accessibilità |
| [social-proof-ui.md](./rules/social-proof-ui.md) | SP | 20 | logo bar, card testimonianza, video, rating e recensioni, contatori, notifiche live, badge "più scelto", sigilli, garanzia, stampa, casi studio, prima/dopo, confronti, per chi è, FAQ, fondatore, UGC |
| [urgency-scarcity-ui.md](./rules/urgency-scarcity-ui.md) | US | 18 | countdown fissi ed evergreen, stock basso, persone che guardano, prenotazioni recenti, stack di pressione Booking, top bar, posti limitati, aumento prezzo, timer del carrello, Mathur 2019, impegni CMA |
| [pricing-tables.md](./rules/pricing-tables.md) | PT | 18 | numero di piani, piano evidenziato, decoy, compromesso, ordine, toggle annuale, framing per giorno, tipografia del prezzo, ancora barrata, tabelle di confronto, value stack, free/trial, garanzia, enterprise, rate, mobile |
| [popups-overlays.md](./rules/popups-overlays.md) | PO | 16 | benchmark, trigger, formati, specifiche, offerte, mobile e interstitial Google, frequenza, carrello, spin-to-win, due passi |
| [forms-checkout.md](./rules/forms-checkout.md) | FC | 20 | numero di campi, colonna singola, label, validazione inline, autofill, multi-step, progress bar, errori, telefono e CAPTCHA, guest checkout, costi, coupon, fiducia, express, riepilogo, booking |
| [page-structures.md](./rules/page-structures.md) | PS | 20 | lunga vs corta, ritmo, leggibilità, 16 sequenze di pagina (sales page, VSL, SaaS, PDP, lead gen, servizi, personal brand, booking, quiz, webinar, StoryBrand, Gardner, Harry Dry…) |
| [mobile.md](./rules/mobile.md) | MO | 15 | presa e zona del pollice corretta, target, bottom bar sticky, ordine ATF, divario mobile-desktop, hamburger, lettura, velocità e Core Web Vitals, tastiere, click-to-call |
| [imagery-color-type.md](./rules/imagery-color-type.md) | IC | 20 | persone vere, sguardo, hero shot, immagini prodotto, video e autoplay, 3D/AR, illustrazione, colore (provato vs mito), contrasto WCAG/APCA, dark mode, fluidità, corpo, misura, maiuscolo, numeri |
| [motion-microinteractions.md](./rules/motion-microinteractions.md) | MM | 16 | inizio del movimento, durate, easing, Doherty, feedback, skeleton, progress, caroselli, parallax e scroll-jacking, CTA animate, momento hero, reduced motion, delight, performance |
| [neuro-design.md](./rules/neuro-design.md) | ND | 15 | modelli di salienza, limiti dei benchmark, tool di previsione e come leggere "X% accurato", eye tracking, heatmap, mouse ≠ sguardo, studio EyeQuant, Bridger, tempi di risposta, test dei 5 secondi |

### Blueprint ([blueprints/](./blueprints/README.md)) · 6

[Servizi e consulenza](./blueprints/services-consulting.md) · [E-commerce PDP](./blueprints/ecommerce-pdp.md) ·
[SaaS](./blueprints/saas.md) · [Info product / sales page](./blueprints/info-product-sales-page.md) ·
[Lead gen locale](./blueprints/local-lead-gen.md) · [Personal brand](./blueprints/personal-brand.md).
Ognuno con ATF desktop e mobile in ASCII (posizioni Y in px), tabella degli elementi, sequenza della pagina,
componenti chiave e prime varianti di test.

### Altro

- [checklist.md](./checklist.md): 15 sezioni (0–14), 99 voci, bloccanti in grassetto.
- [sources.md](./sources.md): bibliografia curata in 9 sezioni + appendice di **478** fonti aperte deduplicate
  (≈ 445 verificate, ≈ 33 non trovate).
- [examples/](./examples/README.md): 36 screenshot (18 pagine × 1440 e 390) con misure ATF.

## Resoconto dei blocchi di lavoro

1. **Ricerca (8 filoni paralleli).** ATF e prima impressione; attenzione e neuro-design; CTA; social proof e
   urgenza; prezzi e popup; form, mobile e velocità; immagini, colore, tipo e motion; strutture e bibliografia.
   Ogni numero letto su pagina aperta (web, Wayback, API OpenAlex/Semantic Scholar/Open Library per i paywall).
2. **Esempi reali.** Booking, Amazon PDP, AG1, Ridge, Gymshark, HubSpot, Notion, Shopify, Linear, Calendly,
   ClickFunnels, Acquisition.com (home e training), DotComSecrets, Noom, Liquid Death, Airbnb: screenshot e misure
   automatiche (posizione H1 e CTA, dimensioni e colori dei bottoni, parole ATF, copertura media, prova ATF).
3. **Regole.** 14 file, 243 schede. ATF e prima impressione scritti direttamente; gli altri 12 scritti da
   sottoagenti su un modello unico e rivisti (link interni: 0 rotti; ID: 0 duplicati, 0 riferimenti orfani).
4. **Blueprint, checklist, fonti, indice.**

## Correzioni importanti emerse (da tenere a mente in tutto lo studio)

- **Attenzione a sinistra:** 69% nel 2010 (1024 px), **80% nel 2017** (1920 px). Spesso citato al contrario.
- **Fold:** 80,3% è il dato 2010; nel 2018 è **57%** (74% nelle prime due schermate).
- **"66% dell'attenzione sotto la fold":** Tony Haile (Chartbeat) su TIME 2014, pagine di articoli media.
- **"+304% con la CTA sotto la fold":** redesign multivariabile, ~100 conversioni, offerta complessa.
- **Rosso vs verde +21% (Performable/HubSpot):** circa 2.000 visite, nessuna statistica; il verde era il colore del brand.
- **F-pattern:** NN/g lo descrive come modalità di fallimento; il target è il layer-cake.
- **Thumb zone classica:** Hoober (2017) la considera sbagliata; le persone preferiscono il centro dello schermo.
- **"85% compra per il colore", "62–90% del giudizio dipende dal colore":** nessun dato tracciabile.
- **"Whitespace +20% di comprensione":** risale a un blogger; lo studio di solito citato (Lin 2004) riguarda adulti anziani e non è stato letto.
- **Bounce +90% da 1 a 5 s (Google):** non trovato nelle pagine archiviate; il +32% da 1 a 3 s è verificato.
- **Amazon "100 ms = 1%":** mai pubblicato con dati; Bing (Kohavi 2013) misura 0,6% di ricavi per 100 ms.
- **Urgenza "+332%":** prima/dopo di una campagna intera; il test isolato era "quasi 3x" senza campione dichiarato.
- **Popup "fewer fields":** Wisepops 2026 trova 3 campi (7,86%) meglio di 1 (4,87%).
- **Highrise +102,5%:** somma di due redesign successivi (+37,5% e +47%).

## Note per il coordinamento

Correzioni e verifiche trovate che riguardano file fuori da `design/` (non modificati da questa chat):

**`sources/05-pattern-libraries.md`**
- *UI-Patterns: Persuasive Patterns*: l'URL `ui-patterns.com/patterns/persuasive` dà **404**; la libreria attuale è
  `https://ui-patterns.com/patterns` (verificata). Stato → `verificata` con URL corretto.
- *MECLABS Conversion Sequence Heuristic*: la pagina corso `meclabs.com/course/the-meclabs-conversion-sequence-heuristic/`
  carica una shell JS vuota; la formula **non è verificata** su pagina aperta.
- *GoodUI*: verificata; dati attuali "141 patterns, 650 tests" (169 vincenti, 286 positivi non significativi, 152
  negativi non significativi). Effetti per pattern riservati ai membri.
- *Growth.Design psychology* e *case studies*: verificate (`growth.design/psychology`, `growth.design/case-studies`).
- *Deceptive Design*: verificata, tipologie su `deceptive.design/types/`.
- *Laws of UX*: verificata, 30 leggi.

**`sources/07-test-databases-and-case-studies.md`**
- *GoodUI Evidence* (`goodui.org/evidence`): il catalogo pubblico è `goodui.org/patterns/`.
- *GuessTheTest*: verificata; archivio dei test riservato ai membri pro.
- *Highrise / Basecamp tests*: il "+102,5%" spesso citato è la somma di due test (+37,5% e +47%) con redesign completo.
- *Obama campaign*: verificato su Optimizely (310.382 visitatori, 24 combinazioni, "Learn More" + foto di famiglia
  +40,6%); il "+18,6% del solo bottone" non è nel testo leggibile.
- *VWO Yuppiechef* (se aggiunto): pagina 404, non archiviata.

**`sources/08-papers.md`**
- *Spiegel Research Center*: verificato "5 recensioni → +270% di probabilità d'acquisto" rispetto a zero, picco tra
  4,0 e 4,7 stelle. La sintesi attuale "×3,7 circa" è coerente (270% in più ≈ ×3,7).

**`sources/02-researchers.md`, `03-practitioners.md`, `04-institutes-and-research.md`**
- Stanford Web Credibility Project: verificato (linee guida, "oltre 4.500 persone"); studio 2002 su 2.684 persone.
- Tim Ash, Weinschenk, Yablonski, Krug, Toxboe, Spiegel, MECLABS: verificati in [sources.md](./sources.md) §1–§4
  (MECLABS: sito sì, formula no).
- StoryBrand: il vecchio wireframe (`storybrand.com/website-wireframe`) reindirizza; il template attuale "The
  Ultimate Website Template" (7 sezioni) è dietro email.
- Nick Kolenda: il sito risponde HTTP 429; verificato via Wayback (gennaio 2024).

**`map.md`**
- Il ramo "Attenzione & gerarchia" potrebbe ricevere, come foglie, i prefissi di questo catalogo (ATF, VH, CTA, ND)
  e "Social proof" / "Scarsità" i prefissi SP e US, per collegare la mappa alle schede di design.

## Prossimi passi possibili

- Rifinire a mano la colonna P dell'appendice di [sources.md](./sources.md).
- Aggiungere esempi misurati di pagine prezzi (pricingpages.design), checkout (Baymard benchmark) e quiz completi.
- Collegare questo catalogo alle skill del workspace (`cro`, `impeccable`) con un riferimento a
  `research/conversion-study/design/checklist.md`.
