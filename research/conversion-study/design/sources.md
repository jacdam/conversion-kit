# Fonti del design della conversione

Bibliografia specifica per il **design** della conversione: layout, gerarchia, componenti, attenzione, forme e
velocità. Integra (e in parte duplica, di proposito) le fonti generali in [../sources/](../sources/).

Colonne: **Rami** = categorie della mappa (legenda nel [README dello studio](../README.md)) · **P** = priorità di
estrazione (`A` primaria, `B` parti rilevanti, `C` consultazione) · **Stato** (`da verificare` · `verificata` = pagina
aperta e link controllato in questa ricerca, novembre 2026 · `estratta` = schede create in [rules/](./rules/)).

Metodo di verifica: 8 ricerche parallele (sessione del 14 novembre 2026) con apertura reale delle pagine
(web_fetch, Wayback Machine per le pagine morte, API OpenAlex / Semantic Scholar / Open Library per paper e libri
dietro paywall). Una fonte è `verificata` solo se la pagina è stata aperta; `non trovata` se l'URL è morto e non è
stato recuperato. Le fonti marcate `estratta` sono quelle citate nelle schede.

Sezioni: [1. Libri](#1-libri) · [2. Ricerca e istituti](#2-ricerca-e-istituti) · [3. Paper chiave](#3-paper-chiave) ·
[4. Pattern library e framework](#4-pattern-library-e-framework) · [5. Database di test e casi](#5-database-di-test-e-casi) ·
[6. Gallerie](#6-gallerie) · [7. Professionisti](#7-professionisti) · [8. Tool di attenzione e analytics](#8-tool-di-attenzione-e-analytics) ·
[9. Dati di mercato e standard](#9-dati-di-mercato-e-standard) · [10. Appendice: tutte le fonti aperte, per tema](#10-appendice-tutte-le-fonti-aperte-per-tema)

## 1. Libri

| Autore | Titolo | Anno / edizioni | Rami | P | Stato |
|---|---|---|---|---|---|
| Susan Weinschenk | 100 Things Every Designer Needs to Know About People | 2011; 2ª ed. giugno 2020 (Peachpit); seguito *100 MORE Things* 2015 | FD AT AF | A | verificata ([Peachpit](https://www.peachpit.com/store/100-things-every-designer-needs-to-know-about-people-9780136746911)) |
| Susan Weinschenk | Neuro Web Design: What Makes Them Click? | 2009 (New Riders) | FD AT | A | verificata (Open Library) |
| Darren Bridger | Neuro Design: Neuromarketing Insights to Boost Engagement and Profitability | 2017 (Kogan Page), ISBN 9780749479992 | AT FD EM | A | verificata (Kogan Page; recensioni DOI 10.1177/1470785318813748) |
| Darren Bridger | Decoding the Irrational Consumer | 2015 (Kogan Page) | FD | B | verificata (Open Library) |
| Tim Ash, Maura Ginty, Rich Page | Landing Page Optimization | 2008; 2ª ed. 2012 (Sybex/Wiley) | AF AT CP | A | verificata |
| Oli Gardner / Unbounce | The 7 Principles of Conversion-Centered Design (guida online) | aggiornata | AT AF SP | A | verificata ([unbounce.com/conversion-centered-design](https://unbounce.com/conversion-centered-design/)) · estratta |
| Steve Krug | Don't Make Me Think, Revisited | 3ª ed. 2014 (New Riders) | AF AT | A | verificata ([sensible.com](https://sensible.com/dont-make-me-think/)) |
| Jon Yablonski | Laws of UX | 2020; 2ª ed. 2024 (O'Reilly) | AT AF FD | A | verificata ([lawsofux.com/book](https://lawsofux.com/book/)) · estratta |
| Lidwell, Holden, Butler | Universal Principles of Design | 2003; 2010; 3ª ed. maggio 2023 (Rockport/Quarto) | AT FD | A | verificata ([Quarto](https://www.quarto.com/books/9780760375167/universal-principles-of-design-updated-and-expanded-third-edition)) |
| Luke Wroblewski | Web Form Design: Filling in the Blanks | maggio 2008 (Rosenfeld Media) | AF | A | verificata ([lukew.com](https://www.lukew.com/resources/web_form_design.asp)) · estratta |
| Luke Wroblewski | Mobile First | 2011 (A Book Apart) | AF AT | A | verificata ([abookapart.com](https://abookapart.com/products/mobile-first)) |
| Jeff Johnson | Designing with the Mind in Mind | 2010; 2014; 3ª ed. 2020 | FD AT | B | verificata (Open Library) |
| Jakob Nielsen, Kara Pernice | Eyetracking Web Usability | 2010 (New Riders): "1,5 milioni" di sguardi analizzati | AT | A | verificata ([nngroup.com/books](https://www.nngroup.com/books/eyetracking-web-usability/)) |
| Nathalie Nahai | Webs of Influence | 2012; 2ª ed. 2017 (Pearson) | tutti | B | verificata |
| Bryan & Jeffrey Eisenberg | Call to Action | 2005/2006 | CP AF | B | verificata (Open Library) |
| Chris Goward | You Should Test That! | 2012 (Sybex) | AF (LIFT) | B | verificata (Open Library) |
| Roger Dooley | Brainfluence (2011) · Friction (2019) | | FD AF | B | verificata ([rogerdooley.com](https://www.rogerdooley.com/books/)) |
| Nick Kolenda | Methods of Persuasion | 2013 (self-pub.) | FD CP | B | verificata (Open Library) |
| Aarron Walter | Designing for Emotion | 2011; 2ª ed. 2020 (A Book Apart) | EM | B | verificata |
| Donald A. Norman | Emotional Design | 2003/2004 (Basic Books) | EM FD | B | verificata (Open Library) |
| Donald Miller | Building a StoryBrand | 2017 (HarperCollins) | CP EM | B | verificata (Open Library); il wireframe web ufficiale ora è dietro email |
| Alex Hormozi | $100M Offers | 2021 (Acquisition.com) | PR RR | A | verificata |
| Russell Brunson | DotCom Secrets (2015/2020) · Expert Secrets (2017) | | CP PR | A | verificata (Open Library) |
| Dan Saffer | Microinteractions | 2013 (O'Reilly) | AT | B | da verificare (citato da r7) |

## 2. Ricerca e istituti

| Nome | Cosa contiene per il design | URL | Rami | P | Stato |
|---|---|---|---|---|---|
| Nielsen Norman Group: eyetracking (scroll, fold, F, layer-cake, sinistra, banner blindness, flat UI) | i dati di base di quasi tutte le schede di attenzione | [nngroup.com/articles](https://www.nngroup.com/articles/) | AT AF | A | verificata · estratta |
| Baymard Institute | linee guida e-commerce: checkout, PDP, immagini prodotto, carrello (70,22% abbandono medio su 50 studi) | [baymard.com/research](https://baymard.com/research) | AF AU | A | verificata · estratta |
| Stanford Web Credibility Project (B.J. Fogg) | 10 linee guida; studio su 2.684 persone | [credibility.stanford.edu/guidelines](https://credibility.stanford.edu/guidelines/index.html) | AU | A | verificata · estratta |
| MeasuringU (Jeff Sauro) · SUPR-Q | questionario di 8 item su usabilità, credibilità, lealtà, aspetto | [measuringu.com/suprq](https://measuringu.com/suprq/) | AU | B | verificata |
| CXL (Peep Laja) | above the fold, value proposition, visual cues, heatmap, form | [cxl.com/blog](https://cxl.com/blog/) | tutti | A | verificata · estratta |
| MarketingExperiments / MECLABS | test di lunghezza, hero, eye-path, immagini | [marketingexperiments.com](https://marketingexperiments.com/) | AF CP AT | A | verificata · estratta |
| Spiegel Research Center (Northwestern) | effetto delle recensioni sulle vendite | [spiegel.medill.northwestern.edu](https://spiegel.medill.northwestern.edu/) | SP | A | verificata · estratta |
| Princeton WebTAP (Mathur et al. 2019) | dark pattern su 11K siti e-commerce | [webtap.princeton.edu](https://webtap.princeton.edu/) | DP SC SP | A | verificata · estratta |
| Chartbeat | profondità di scroll su 25 M sessioni | [chartbeat.com](https://chartbeat.com/resources/research/scroll-behavior-across-the-web/) | AT | B | verificata · estratta |
| Google / web.dev | Core Web Vitals e casi studio di velocità | [web.dev/case-studies](https://web.dev/case-studies) | AF | A | verificata · estratta |
| Microsoft Research (Huang, White, Buscher) | allineamento sguardo-cursore | [microsoft.com/research](https://www.microsoft.com/en-us/research/publication/user-see-user-point-gaze-and-cursor-alignment-in-web-search/) | AT | B | verificata · estratta |
| UK CMA | indagine su pressure selling nei siti di prenotazione hotel | [gov.uk/cma-cases](https://www.gov.uk/cma-cases/online-hotel-booking) | SC DP | B | verificata · estratta |

## 3. Paper chiave

| Autori | Titolo | Anno | Rami | P | Stato |
|---|---|---|---|---|---|
| Lindgaard, Fernandes, Dudek, Brown | Attention web designers: You have 50 milliseconds to make a good first impression! | 2006 | FD AT | A | verificata · estratta |
| Tuch, Presslaber, Stöcklin, Opwis, Bargas-Avila | The role of visual complexity and prototypicality regarding first impression of websites | 2012 | FD AT | A | verificata · estratta |
| Reinecke, Yeh, Miratrix et al. | Predicting users' first impressions of website aesthetics… | CHI 2013 | FD AT | A | verificata · estratta |
| Kurosu & Kashimura | Apparent usability vs. inherent usability | CHI 1995 | FD | A | verificata · estratta |
| Tractinsky, Katz, Ikar | What is beautiful is usable | 2000 | FD | A | verificata · estratta |
| Hassenzahl & Monk | The inference of perceived usability from beauty | 2010 | FD | B | verificata · estratta |
| Fogg, Soohoo, Danielson et al. | How do people evaluate a web site's credibility? | 2002 | AU | A | verificata · estratta |
| Liu, White, Dumais | Understanding web browsing behaviors through Weibull analysis of dwell time | SIGIR 2010 | AT | A | verificata · estratta |
| Benway & Lane | Banner blindness: web searchers often miss "obvious" links | 1998 | AT | A | verificata · estratta |
| Friesen & Kingstone | The eyes have it! Reflexive orienting is triggered by nonpredictive gaze | 1998 | AT | A | verificata · estratta |
| Driver et al. | Gaze perception triggers reflexive visuospatial orienting | 1999 | AT | B | verificata · estratta |
| Cerf, Frady, Koch | Faces and text attract gaze independent of the task | 2009 | AT | A | verificata · estratta |
| Itti, Koch, Niebur | A model of saliency-based visual attention for rapid scene analysis | 1998 | AT | A | verificata · estratta |
| Rosenholtz, Li, Nakano | Measuring visual clutter | 2007 | AT | A | verificata · estratta |
| Abrams & Christ | Motion onset captures attention | 2003 | AT | A | verificata · estratta |
| Huang, White, Buscher | User see, user point: gaze and cursor alignment in web search | CHI 2012 | AT | B | verificata · estratta |
| Chen, Anderson, Sohn | What can a mouse cursor tell us more? | CHI 2001 | AT | C | verificata |
| Mathur, Acar, Friedman et al. | Dark patterns at scale: findings from a crawl of 11K shopping websites | CSCW 2019 | DP SC SP | A | verificata · estratta |
| Huber, Payne, Puto | Adding asymmetrically dominated alternatives (decoy) | 1982 | PR | A | verificata · estratta |
| Simonson | Choice based on reasons: the case of attraction and compromise effects | 1989 | PR | A | verificata · estratta |
| Anderson & Simester | Effects of $9 price endings on retail sales | 2003 | PR | A | verificata · estratta |
| Thomas & Morwitz | Penny wise and pound foolish: the left-digit effect | 2005 | PR | A | verificata · estratta |
| Song & Schwarz; Reber & Schwarz; Alter & Oppenheimer | Fluidità di elaborazione | 1999–2009 | FD CP | A | verificata · estratta |
| Villar, Callegaro, Yang; Conrad et al. | Progress indicators in web surveys (meta-analisi 32 esperimenti) | 2010–2013 | IP AF | A | verificata · estratta |
| Hoober | How do users really hold mobile devices? (n = 1.333) | 2013 / 2017 | AF | A | verificata · estratta |
| Fitts 1954 · Hick 1952 · Miller 1956 · Cowan 2001 | Leggi classiche | | AT AF | B | verificata (metadati) |

## 4. Pattern library e framework

| Nome | Autore | Cosa contiene | URL | Rami | P | Stato |
|---|---|---|---|---|---|---|
| GoodUI Patterns & Evidence | Jakub Linowski | 141 pattern, 650 test (169 vincenti, 286 positivi non significativi, 152 negativi non significativi); effetti in area a pagamento | [goodui.org/patterns](https://goodui.org/patterns/) | tutti | A | verificata · estratta |
| UI-Patterns (Persuasive design) | Anders Toxboe | libreria di pattern UI e persuasivi | [ui-patterns.com/patterns](https://ui-patterns.com/patterns) | tutti | A | verificata (la vecchia URL `/patterns/persuasive` dà 404) |
| Laws of UX | Jon Yablonski | 30 leggi | [lawsofux.com](https://lawsofux.com/) | AT AF FD | A | verificata · estratta |
| Growth.Design: Psychology | Growth.Design | bias raggruppati per filtro/significato/tempo/memoria, con esempi | [growth.design/psychology](https://growth.design/psychology) | FD | B | verificata |
| Growth.Design: Case studies | Growth.Design | teardown a fumetti | [growth.design/case-studies](https://growth.design/case-studies) | tutti | B | verificata (contenuto caricato via JS) |
| Built for Mars | Peter Ramsey | teardown UX con numeri | [builtformars.com](https://builtformars.com/) | AF | B | verificata |
| Deceptive Design | Harry Brignull | tipologie (es. *Fake social proof*) | [deceptive.design/types](https://deceptive.design/types/) | DP | A | verificata · estratta |
| Conversion-Centered Design | Oli Gardner / Unbounce | 7 principi, attention ratio 1:1 | [unbounce.com](https://unbounce.com/conversion-centered-design/) | AT AF | A | verificata · estratta |
| LIFT Model | Chris Goward (WiderFunnel → Conversion.com) | value prop, rilevanza, chiarezza, urgenza, ansia, distrazione | [conversion.com/blog/the-lift-model](https://www.conversion.com/blog/the-lift-model/) | AF | A | verificata · estratta |
| MECLABS Conversion Sequence Heuristic | Flint McGlaughlin | C = 4m + 3v + 2(i−f) − 2a | [meclabs.com](https://meclabs.com/course/the-meclabs-conversion-sequence-heuristic/) | AF | B | non trovata (pagina vuota JS: formula non verificata su pagina aperta) |
| Wynter 4-layer framework | Peep Laja | struttura homepage/landing B2B | [wynter.com](https://wynter.com/) | CP | B | verificata · estratta |
| Marketing Examples: landing page guide | Harry Dry | guida in 10 passi | [marketingexamples.com/landing-page/guide](https://marketingexamples.com/landing-page/guide) | CP AT | A | verificata · estratta |
| Material Design 3 (stati, motion, touch target) | Google | token di stato, durate, easing | [m3.material.io](https://m3.material.io/) | AT | A | verificata · estratta |
| Apple Human Interface Guidelines | Apple | 44 pt di tocco minimo | [developer.apple.com/design](https://developer.apple.com/design/human-interface-guidelines/) | AT | A | verificata · estratta |

## 5. Database di test e casi

| Nome | Cosa contiene | URL | Rami | P | Stato |
|---|---|---|---|---|---|
| GoodUI Evidence | effetti mediani per pattern (membri) | [goodui.org](https://goodui.org/) | tutti | A | verificata |
| GuessTheTest | archivio test a quiz (pro) | [guessthetest.com](https://guessthetest.com/) | tutti | A | verificata |
| ContentVerve (Michael Aagaard) | test su copy dei bottoni, micro-copy, posizione CTA | archivio Wayback di contentverve.com (dominio morto) | CP AT | A | verificata (archivio) · estratta |
| MarketingExperiments | archivio esperimenti MECLABS | [marketingexperiments.com](https://marketingexperiments.com/) | AF CP | A | verificata · estratta |
| Conversion Rate Experts | casi Moz (+52%) e Crazy Egg (+30%, pagina 20× più lunga) | [conversion-rate-experts.com](https://www.conversion-rate-experts.com/) | AF CP | A | verificata · estratta |
| Unbounce Conversion Benchmark Report 2024 | 41.000 pagine, 57 M conversioni, mediana 6,6% | [unbounce.com/conversion-benchmark-report](https://unbounce.com/conversion-benchmark-report/) | CP | A | verificata · estratta |
| Growth Rock | test sticky add-to-cart (+7,9% desktop) | [growthrock.co](https://growthrock.co/) | AF | B | verificata · estratta |
| Optimizely: campagna Obama 2008 | 310.382 visitatori, 24 combinazioni | [optimizely.com](https://www.optimizely.com/insights/blog/how-obama-raised-60-million-by-running-a-simple-experiment/) | CP AT | A | verificata · estratta |
| HBR / Booking.com experimentation | 25.000 test l'anno, ~10% vincenti | archivio HBR 2020 | tutti | B | verificata · estratta |
| Sumo, Wisepops, OptinMonster, Klaviyo, Omnisend | benchmark di popup e form | vedi appendice | RC | A | verificata · estratta |
| Portent, Deloitte, Akamai, Google/SOASTA | velocità e conversione | vedi appendice | AF | A | verificata · estratta |
| VWO Yuppiechef (rimozione nav) | caso spesso citato | vwo.com (404) | AT | C | non trovata |

## 6. Gallerie

| Nome | Cosa contiene | URL | P | Stato |
|---|---|---|---|---|
| Landingfolio | landing per sezione | [landingfolio.com](https://www.landingfolio.com/) | A | verificata |
| SaaS Landing Page | landing SaaS per sezione | [saaslandingpage.com](https://saaslandingpage.com/) | A | verificata |
| Lapa Ninja | oltre 7.300 landing dal 2015 | [lapa.ninja](https://www.lapa.ninja/) | B | verificata |
| Land-book | landing, pricing, product page, headline | [land-book.com](https://land-book.com/) | B | verificata |
| Godly (ora recent.design) | siti di alto livello visivo | [godly.website](https://godly.website/) | C | verificata (redirect) |
| Mobbin | schermate e flussi app/web | [mobbin.com](https://mobbin.com/) | A | verificata |
| Page Flows | flussi registrati (onboarding, checkout) | [pageflows.com](https://pageflows.com/) | A | verificata |
| Pricing Pages | galleria di pagine prezzi | [pricingpages.design](https://pricingpages.design/) | A | verificata |
| Swipe Files | newsletter e community SaaS | [swipefiles.com](https://www.swipefiles.com/) | B | verificata |
| Esempi misurati in questo studio | 18 pagine a 1440 e 390 | [examples/](./examples/README.md) | A | estratta |

## 7. Professionisti

| Nome | Perché | Dove | Rami | P | Stato |
|---|---|---|---|---|---|
| Jakub Linowski | GoodUI: pattern con evidenza da test | goodui.org | tutti | A | verificata |
| Oli Gardner | conversion-centered design, attention ratio | unbounce.com | AT AF | A | verificata · estratta |
| Peep Laja | CXL, Wynter, formula value proposition | cxl.com, wynter.com | CP AT | A | verificata · estratta |
| Jakob Nielsen, Kara Pernice, Therese Fessenden, Raluca Budiu | NN/g eyetracking | nngroup.com | AT | A | verificata · estratta |
| Luke Wroblewski | form, mobile, inline validation | lukew.com | AF | A | verificata · estratta |
| Michael Aagaard | test sul copy dei bottoni (ContentVerve) | archivio | CP | A | verificata · estratta |
| Nick Kolenda | guide su colore, font, prezzi, e-commerce | nickkolenda.com (429; archivio Wayback 2024) | FD PR | A | verificata (archivio) |
| Harry Dry | Marketing Examples | marketingexamples.com | CP | A | verificata · estratta |
| Nik Sharma | landing DTC, "hook point" | nik.co | PR AT | B | verificata (nessun dato estratto) |
| Steven Hoober | come si tiene davvero lo smartphone | uxmatters.com | AF | A | verificata · estratta |
| Jared Spool | "The $300 million button" (2009) | [articles.centercentre.com](https://articles.centercentre.com/three_hund_million_button/) | AF | A | verificata · estratta |
| Brian Massey | Conversion Sciences | via CXL | AF | B | verificata |
| Joanna Wiebe | Copyhackers, long-form | copyhackers.com | CP | B | verificata |
| Russell Brunson, Alex Hormozi | strutture di sales page e offerte | clickfunnels.com, acquisition.com | PR CP | A | verificata · esempi misurati |

## 8. Tool di attenzione e analytics

| Tool | Cosa dichiara | URL | P | Stato |
|---|---|---|---|---|
| Neurons (Predict → Neurons AI) | "+95% predictive precision"; database di 300.000+ persone | [neuronsinc.com/predict](https://www.neuronsinc.com/predict) | A | verificata · estratta |
| Attention Insight | "90–96% accurate" rispetto a eye tracking | [attentioninsight.com](https://attentioninsight.com/) | A | verificata · estratta |
| EyeQuant | casi Liberty London, Groupon; studio 200 siti 2014 | [eyequant.com](https://www.eyequant.com/) | A | verificata · estratta |
| 3M VAS | "92% accuracy", primi 3–5 s | [vas.3m.com](https://vas.3m.com/) | B | verificata · estratta |
| Dragonfly AI | "89% accuracy" su benchmark MIT | [dragonflyai.co](https://dragonflyai.co/our-science) | B | verificata · estratta |
| Expoze.io | punteggio 0,87 vs 0,92 dell'eye tracking | [expoze.io](https://www.expoze.io/) | B | verificata · estratta |
| MIT/Tübingen Saliency Benchmark | MIT300, CAT2000, COCO-Freeview | [saliency.tuebingen.ai](https://saliency.tuebingen.ai/) | A | verificata · estratta |
| Microsoft Clarity | heatmap e registrazioni gratuite, clic per elemento | [clarity.microsoft.com](https://clarity.microsoft.com/) | A | verificata · estratta |
| Hotjar (Contentsquare) | 6 tipi di heatmap | [hotjar.com](https://www.hotjar.com/) | A | verificata · estratta |
| Crazy Egg | heatmap, scroll map, confetti | [crazyegg.com](https://www.crazyegg.com/heatmaps) | B | verificata · estratta |
| Lyssna (ex UsabilityHub) | five-second test | [lyssna.com](https://www.lyssna.com/guides/five-second-testing-guide/) | A | verificata · estratta |
| Maze | test con utenti | [maze.co](https://maze.co/) | C | verificata |

## 9. Dati di mercato e standard

| Nome | Cosa | URL | P | Stato |
|---|---|---|---|---|
| StatCounter | quota dispositivi e risoluzioni (mondo, Italia, USA) | [gs.statcounter.com](https://gs.statcounter.com/screen-resolution-stats/desktop/worldwide) | A | verificata · estratta |
| Playwright device descriptors | viewport reali dei dispositivi | [github.com/microsoft/playwright](https://raw.githubusercontent.com/microsoft/playwright/main/packages/isomorphic/deviceDescriptorsSource.json) | A | verificata · estratta |
| WCAG 2.2 (2.5.5, 2.5.8, 1.4.3, 1.4.11) | target e contrasto | [w3.org/TR/WCAG22](https://www.w3.org/TR/WCAG22/) | A | verificata · estratta |
| web.dev Core Web Vitals | LCP 2,5 s, INP 200 ms, CLS 0,1 | [web.dev/vitals](https://web.dev/articles/vitals) | A | verificata · estratta |
| Google: intrusive interstitials (2017) | penalità per popup mobile | [developers.google.com/search/blog](https://developers.google.com/search/blog/2016/08/helping-users-easily-access-content-on) | A | verificata · estratta |

## 10. Appendice: tutte le fonti aperte, per tema

Generata dalle tabelle delle 8 ricerche, deduplicata per URL. La colonna P è assegnata in automatico
(`A` per NN/g, Baymard, studi e dataset; `B` per articoli; `C` per le fonti non trovate) e va rifinita a mano.

### Above the fold, scroll, prima impressione, credibilità

| Nome | Autore / Org | Tipo | URL | Rami | P | Stato |
|---|---|---|---|---|---|---|
| Scrolling and Attention (2018) | Therese Fessenden, NN/g | study/article | https://www.nngroup.com/articles/scrolling-and-attention/ | AT AU FD | A | verificata |
| Scrolling and Attention (original 2010) | Jakob Nielsen, NN/g | study/article | https://www.nngroup.com/articles/scrolling-and-attention-original-research/ | AT AU FD | A | verificata |
| The Page Fold Manifesto | Amy Schade, NN/g | article | https://www.nngroup.com/articles/page-fold-manifesto/ | AT AU FD | A | verificata |
| Illusion of Completeness | NN/g | article | https://www.nngroup.com/articles/illusion-of-completeness/ | AT AU FD | A | verificata |
| How Long Do Users Stay on Web Pages? | Jakob Nielsen, NN/g | article | https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/ | AT AU FD | A | verificata |
| Understanding web browsing behaviors through Weibull analysis of dwell time | Liu, White, Dumais (SIGIR 2010) | study | https://dl.acm.org/doi/10.1145/1835449.1835513 | AT AU FD | A | verificata |
| Scroll behavior across the web | Josh Schwartz, Chartbeat | study (dataset) | https://chartbeat.com/resources/research/scroll-behavior-across-the-web/ | AT AU FD | A | verificata |
| What You Think You Know About the Web Is Wrong | Tony Haile, TIME (archived) | article | https://web.archive.org/web/20141230213957/http://time.com/12933/what-you-think-you-know-about-the-web-is-wrong/ | AT AU FD | B | verificata |
| You Won't Finish This Article | Farhad Manjoo, Slate | article | https://slate.com/technology/2013/06/how-people-read-online-why-you-wont-finish-this-article.html | AT AU FD | B | verificata |
| Everybody Scrolls | Huge Inc. (archived) | study | https://web.archive.org/web/20160304015514/http://www.hugeinc.com/ideas/perspective/everybody-scrolls | AT AU FD | A | verificata |
| Above the fold: how important is it? | CXL | article | https://cxl.com/blog/above-the-fold/ | AT AU FD | B | verificata |
| MOVR 2015 Q2 report | ScientiaMobile | report | https://data.wurfl.io/MOVR/pdf/2015_q2/MOVR_2015_q2.pdf | AT AU FD | C | non trovata |
| The Importance of Being Seen | Google | study | https://think.storage.googleapis.com/docs/the-importance-of-being-seen_study.pdf | AT AU FD | C | non trovata |
| Attention web designers: You have 50 ms… | Lindgaard, Fernandes, Dudek, Brown (BIT 2006) | study | https://doi.org/10.1080/01449290500330448 | AT AU FD | A | verificata |
| The role of visual complexity and prototypicality… | Tuch, Presslaber, Stöcklin, Opwis, Bargas-Avila (IJHCS 2012) | study | https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/38315.pdf | AT AU FD | A | verificata |
| Users love simple and familiar designs | Google Research blog | article | https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/ | AT AU FD | B | verificata |
| Predicting users' first impressions of website aesthetics… | Reinecke et al. (CHI 2013) | study | https://www.eecs.harvard.edu/~kgajos/papers/2013/reinecke13aesthetics.pdf | AT AU FD | A | verificata |
| What is beautiful is usable | Tractinsky, Katz, Ikar (IwC 2000) | study | http://www.ise.bgu.ac.il/faculty/noam/papers/00_nt_ask_di_iwc.pdf | AT AU FD | A | verificata |
| Apparent usability vs. inherent usability | Kurosu & Kashimura (CHI 1995) | study | https://api.openalex.org/works/doi:10.1145/223355.223680 | AT AU FD | A | verificata |
| The Inference of Perceived Usability From Beauty | Hassenzahl & Monk (HCI 2010) | study | https://api.openalex.org/works/doi:10.1080/07370024.2010.500139 | AT AU FD | A | verificata |
| How Do People Evaluate a Web Site's Credibility? | Fogg, Soohoo, Danielson et al., Stanford PTL / Consumer WebW | study (report) | https://web.archive.org/web/2010/http://www.consumerwebwatch.org/pdfs/stanfordPTL.pdf | AT AU FD | A | verificata |
| Stanford Guidelines for Web Credibility | B.J. Fogg, Stanford PTL | guideline | https://credibility.stanford.edu/guidelines/index.html | AT AU FD | B | verificata |
| Five second testing guide | Lyssna | tool/guide | https://www.lyssna.com/guides/five-second-testing-guide/ | AT AU FD | B | verificata |
| How moving the CTA below the fold generated a 304% lift | Michael Aagaard, ContentVerve (archived) | A/B test | http://web.archive.org/web/20150220040939/http://contentverve.com/how-moving-the-call-to-action-below-the-fold-generated-a-304-lift/ | AT AU FD | B | verificata |
| How long should a landing page be? | Michael Aagaard, ContentVerve (archived) | article | http://web.archive.org/web/20150217083037/http://contentverve.com/how-long-should-a-landing-page-be-simple-tips/ | AT AU FD | B | verificata |
| Long landing page nets 220% more leads | Daniel Burstein, MarketingExperiments | A/B test | https://marketingexperiments.com/copywriting/web-usability-long-landing-page | AT AU FD | B | verificata |
| Debunking the "above the fold" myth | MarketingExperiments | article | https://marketingexperiments.com/conversion-marketing/debunking-the-above-the-fold-myth | AT AU FD | B | verificata |
| Even Marketing Experts Can Be Wrong (Boston Globe) | Daniel Burstein, MarketingExperiments | A/B test | https://marketingexperiments.com/conversion-marketing/below-the-fold-boston-globe-test | AT AU FD | B | verificata |
| Hero Unit Testing: 72% lift | MarketingExperiments | A/B test | https://marketingexperiments.com/a-b-testing/hero-unit-homepage-changes | AT AU FD | B | verificata |
| Stock images or real people? | MarketingExperiments | A/B test | https://marketingexperiments.com/digital-advertising/stock-images-tested | AT AU FD | B | verificata |
| SAP increases conversion 62% by using images | MarketingExperiments | A/B test | https://marketingexperiments.com/a-b-testing/increase-conversion-images-testing | AT AU FD | B | verificata |
| Images vs. Copy | MECLABS / MarketingExperiments | article | https://marketingexperiments.com/value-proposition/images-vs-copy | AT AU FD | B | verificata |
| Carousel Interaction Stats (Jan 2013) | Erik Runyon, Notre Dame | dataset | https://erikrunyon.com/2013/01/carousel-interaction-stats/ | AT AU FD | A | verificata |
| Carousel Interaction Stats (Jul 2013) | Erik Runyon | dataset | https://erikrunyon.com/2013/07/carousel-interaction-stats/ | AT AU FD | A | verificata |
| Auto-Forwarding Carousels and Accordions Annoy Users | Jakob Nielsen, NN/g | article | https://www.nngroup.com/articles/auto-forwarding/ | AT AU FD | A | verificata |
| Designing Effective Carousels | NN/g | article | https://www.nngroup.com/articles/designing-effective-carousels/ | AT AU FD | A | verificata |
| Should I use a carousel? | shouldiuseacarousel.com | gallery/quote | https://shouldiuseacarousel.com/ | AT AU FD | B | verificata |
| Homepage carousel UX | Baymard Institute | benchmark | https://baymard.com/research-articles/homepage-carousel | AT AU FD | A | verificata |
| Hero image | CXL | article | https://cxl.com/blog/hero-image/ | AT AU FD | B | verificata |
| Image-Focused Design | NN/g | article | https://www.nngroup.com/articles/image-focused-design/ | AT AU FD | A | verificata |
| Value proposition examples & how to create | CXL (Peep Laja original) | article | https://cxl.com/blog/value-proposition-examples-how-to-create/ | AT AU FD | B | verificata |
| Anatomy of a landing page | Unbounce | article | https://unbounce.com/landing-page-articles/the-anatomy-of-a-landing-page/ | AT AU FD | B | verificata |
| Above the Fold (glossary) | Unbounce | article | https://unbounce.com/conversion-glossary/definition/above-the-fold/ | AT AU FD | B | verificata |
| Homepage Real Estate Allocation | Jakob Nielsen, NN/g | study | https://www.nngroup.com/articles/homepage-real-estate-allocation/ | AT AU FD | A | verificata |
| Utilize Available Screen Space | Jakob Nielsen, NN/g | article | https://www.nngroup.com/articles/utilize-available-screen-space/ | AT AU FD | A | verificata |
| Horizontal Attention Leans Left | NN/g | study | https://www.nngroup.com/articles/horizontal-attention-leans-left/ | AT AU FD | A | verificata |
| F-Shaped Pattern (2017 update) | Kara Pernice, NN/g | study | https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/ | AT AU FD | A | verificata |
| F-Shaped Pattern (2006 original) | Jakob Nielsen, NN/g | study | https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/ | AT AU FD | A | verificata |
| Text Scanning Patterns | NN/g | article | https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/ | AT AU FD | A | verificata |
| Layer-Cake Pattern | NN/g | article | https://www.nngroup.com/articles/layer-cake-pattern-scanning/ | AT AU FD | A | verificata |
| Characteristics of Minimalism | NN/g | study | https://www.nngroup.com/articles/characteristics-minimalism/ | AT AU FD | A | verificata |
| Minimize Cognitive Load | NN/g | article | https://www.nngroup.com/articles/minimize-cognitive-load/ | AT AU FD | A | verificata |
| Building a Culture of Experimentation | Stefan Thomke, HBR (archived) | article | https://web.archive.org/web/20201108141423/https://hbr.org/2020/03/building-a-culture-of-experimentation | AT AU FD | B | verificata |
| Busting the attention span myth | BBC More or Less | article | https://www.bbc.com/news/health-38896790 | AT AU FD | B | verificata |
| Desktop/mobile/tablet share | StatCounter | dataset | https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/worldwide | AT AU FD | A | verificata |
| Desktop screen resolution stats | StatCounter | dataset | https://gs.statcounter.com/screen-resolution-stats/desktop/worldwide | AT AU FD | A | verificata |
| Mobile screen resolution stats | StatCounter | dataset | https://gs.statcounter.com/screen-resolution-stats/mobile/worldwide | AT AU FD | A | verificata |
| Common screen resolutions 2026 | BrowserStack | article | https://www.browserstack.com/guide/common-screen-resolutions | AT AU FD | B | verificata |
| Playwright device descriptors | Microsoft Playwright | tool/data | https://raw.githubusercontent.com/microsoft/playwright/main/packages/isomorphic/deviceDescriptorsSource.json | AT AU FD | B | verificata |
| iOS Resolution | ios-resolution.com | reference | https://www.ios-resolution.com/ | AT AU FD | B | verificata |
| URL bar resizing (Chrome 56) | David Bokan, Chrome Developers | article | https://developer.chrome.com/blog/url-bar-resizing | AT AU FD | B | verificata |
| The Large, Small, and Dynamic Viewports | Bramus Van Damme | article | https://www.bram.us/2021/07/08/the-large-small-and-dynamic-viewports/ | AT AU FD | B | verificata |
| Viewport units | web.dev | article | https://web.dev/blog/viewport-units | AT AU FD | B | verificata |
| Nature news "Web users judge sites in the blink of an eye" (2006) | Nature | article | https://www.nature.com/news/2006/060109/full/news060109-13.html | AT AU FD | C | non trovata |

### Gerarchia visiva, attenzione, neuro-design

| Nome | Autore / Org | Tipo | URL | Rami | P | Stato |
|---|---|---|---|---|---|---|
| Zigzag Image–Text Layouts | NN/g | study | https://www.nngroup.com/articles/zigzag-page-layout/ | AT FD | A | verificata |
| Horizontal Attention Leans Left (original 2010) | Jakob Nielsen / NN/g | study | https://www.nngroup.com/articles/horizontal-attention-original-research/ | AT FD | A | verificata |
| Banner Blindness Revisited (2018) | Kara Pernice / NN/g | study | https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/ | AT FD | A | verificata |
| Banner Blindness: Original Eyetracking (2007) | Jakob Nielsen / NN/g | study | https://www.nngroup.com/articles/banner-blindness-original-eyetracking/ | AT FD | A | verificata |
| Banner Blindness: Web Searchers Often Miss "Obvious" Links | Benway & Lane, Rice Univ. | study | https://www.ruf.rice.edu/~lane/papers/banner_blindness.pdf | AT FD | A | verificata |
| Banner blindness (Wikipedia) | Wikipedia | article | https://en.wikipedia.org/wiki/Banner_blindness | AT FD | B | verificata |
| Photos as Web Content | NN/g | study | https://www.nngroup.com/articles/photos-as-web-content/ | AT FD | A | verificata |
| Flat UI Elements Attract Less Attention | NN/g | study | https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/ | AT FD | A | verificata |
| How Users Read on the Web | Jakob Nielsen / NN/g | study | https://www.nngroup.com/articles/how-users-read-on-the-web/ | AT FD | A | verificata |
| Response Times: 3 Important Limits | Jakob Nielsen / NN/g | article | https://www.nngroup.com/articles/response-times-3-important-limits/ | AT FD | A | verificata |
| End of Web Design (Jakob's Law) | Jakob Nielsen / NN/g | article | https://www.nngroup.com/articles/end-of-web-design/ | AT FD | A | verificata |
| Setup of an Eyetracking Study | NN/g | article | https://www.nngroup.com/articles/eyetracking-setup/ | AT FD | A | verificata |
| The eyes have it! (1998) | Friesen & Kingstone | study (peer-reviewed) | https://link.springer.com/article/10.3758/BF03208827 | AT FD | A | verificata |
| Gaze Perception Triggers Reflexive Visuospatial Orienting (1999) | Driver et al., UCL | study (peer-reviewed) | https://doi.org/10.1080/135062899394920 | AT FD | A | verificata |
| Faces and text attract gaze independent of the task (2009) | Cerf, Frady, Koch, Caltech | study (peer-reviewed) | https://doi.org/10.1167/9.12.10 | AT FD | A | verificata |
| You look where they look (2009) | James Breeze, UsableWorld | study (practitioner) | https://usableworld.com.au/2009/03/16/you-look-where-they-look/ | AT FD | A | verificata |
| Visual Cues: The Surprising Ways… | CXL | study/article | https://cxl.com/blog/visual-cues/ | AT FD | A | verificata |
| CXL visual cues research-study page | CXL Institute | study | https://cxl.com/research-study/visual-cues-study/ | AT FD | C | non trovata |
| 3 Most Surprising Insights from a 200-Website Eye-Tracking Study (2014) | EyeQuant | study (vendor) | http://web.archive.org/web/20170204172729/http://blog.eyequant.com/2014/01/15/the-3-most-surprising-insights-from-a-200-website-eye-tracking-study/ | AT FD | A | verificata |
| Laws of UX (home + 6 entries) | Jon Yablonski | gallery/reference | https://lawsofux.com/ | AT FD | B | verificata |
| Von Restorff effect | Wikipedia | article | https://en.wikipedia.org/wiki/Von_Restorff_effect | AT FD | B | verificata |
| Fitts's law | Wikipedia | article | https://en.wikipedia.org/wiki/Fitts%27s_law | AT FD | B | verificata |
| Hick's law | Wikipedia | article | https://en.wikipedia.org/wiki/Hick%27s_law | AT FD | B | verificata |
| Attention Ratio (glossary) | Unbounce / Oli Gardner | article | https://unbounce.com/conversion-glossary/definition/attention-ratio/ | AT FD | B | verificata |
| The 7 Principles of Conversion-Centered Design | Unbounce / Oli Gardner | article | https://unbounce.com/conversion-centered-design/ | AT FD | B | verificata |
| Conversions Are for Closers | Oli Gardner / Unbounce | article + A/B data | https://unbounce.com/conversion-rate-optimization/conversion-design-principles-to-inspire-more-clicks/ | AT FD | B | verificata |
| Yuppiechef navigation case study | VWO | case study | https://vwo.com/success-stories/yuppiechef/ | AT FD | C | non trovata |
| Using F and Z patterns… | 99designs | article | https://99designs.com/blog/tips/visual-hierarchy-landing-page-designs/ | AT FD | B | verificata |
| Gutenberg diagram | Wikipedia / IxDF | article | https://en.wikipedia.org/wiki/Gutenberg_diagram | AT FD | C | non trovata |
| What is Negative Space? | IxDF | article | https://www.interaction-design.org/literature/topics/white-space | AT FD | B | verificata |
| The Power of White Space | IxDF | article | https://www.interaction-design.org/literature/article/the-power-of-white-space | AT FD | B | verificata |
| Lin 2004, older adults' retention in hypertext | D.-Y. M. Lin, Computers in Human Behavior | study | https://doi.org/10.1016/j.chb.2003.10.024 | AT FD | A | verificata |
| Measuring visual clutter (2007) | Rosenholtz, Li, Nakano, MIT | study (peer-reviewed) | https://doi.org/10.1167/7.2.17 | AT FD | A | verificata |
| A model of saliency-based visual attention (1998) | Itti, Koch, Niebur | study (peer-reviewed) | https://ieeexplore.ieee.org/document/730558 | AT FD | A | verificata |
| MIT/Tübingen Saliency Benchmark | Kümmerer, Bylinskii, Judd, Borji, Itti, Durand, Oliva, Torra | benchmark | https://saliency.tuebingen.ai/ | AT FD | A | verificata |
| Neurons Predict / Neurons AI | Neurons Inc | tool | https://www.neuronsinc.com/predict | AT FD | B | verificata |
| Attention Insight (home + FAQ) | Attention Insight | tool | https://attentioninsight.com/ | AT FD | B | verificata |
| EyeQuant | EyeQuant | tool | https://www.eyequant.com/ | AT FD | B | verificata |
| 3M VAS | 3M | tool | https://vas.3m.com/ | AT FD | B | verificata |
| Dragonfly AI – Our science | Dragonfly AI / QMUL | tool | https://dragonflyai.co/our-science | AT FD | B | verificata |
| Neuro Design (2017) | Darren Bridger, Kogan Page | book | https://www.koganpage.com/marketing-communications/neuro-design-9780749479992 | AT FD | B | verificata |
| Heatmaps overview | Microsoft Clarity | tool docs | https://learn.microsoft.com/en-us/clarity/heatmaps/heatmaps-overview | AT FD | B | verificata |
| What Are Heatmaps? | Hotjar | tool docs | https://www.hotjar.com/heatmaps/ | AT FD | B | verificata |
| Crazy Egg Heatmaps | Crazy Egg | tool | https://www.crazyegg.com/heatmaps | AT FD | B | verificata |
| Mouse Tracking and Heat Maps | CXL | article | https://cxl.com/conversion-optimization/mouse-tracking-and-heat-maps/ | AT FD | B | verificata |
| The Complete Guide to Heat Maps | CXL | article | https://cxl.com/blog/heat-maps/ | AT FD | B | verificata |
| What can a mouse cursor tell us more? (2001) | Chen, Anderson, Sohn, CMU | study | https://doi.org/10.1145/634067.634234 | AT FD | A | verificata |
| User See, User Point (2012) | Huang, White, Buscher, Microsoft Research | study (peer-reviewed) | https://www.microsoft.com/en-us/research/publication/user-see-user-point-gaze-and-cursor-alignment-in-web-search/ | AT FD | A | verificata |
| Landing Page Design: Eye-path vs. Thought sequence | MarketingExperiments / MECLABS | article | https://marketingexperiments.com/conversion-marketing/lpo-eyepath-thought-conversion | AT FD | B | verificata |
| Homepage Optimization: 59% increase | MarketingExperiments / MECLABS | A/B test | https://marketingexperiments.com/conversion-marketing/homepage-optimization-tes | AT FD | B | verificata |
| MECLABS Conversion Sequence Heuristic course | MECLABS | course | https://meclabs.com/course/the-meclabs-conversion-sequence-heuristic/ | AT FD | C | non trovata |
| The LIFT Model | Conversion.com (ex-WiderFunnel), Chris Goward | framework | https://www.conversion.com/blog/the-lift-model/ | AT FD | B | verificata |
| 11 A/B Testing Examples (Expoze.io) | HubSpot | article | https://blog.hubspot.com/marketing/a-b-testing-experiments-examples | AT FD | B | verificata |
| Red vs green button test (Performable/HubSpot) | HubSpot | A/B test | https://blog.hubspot.com/blog/tabid/6307/bid/20566/the-button-color-a-b-test-red-beats-green.aspx | AT FD | C | non trovata |

### CTA e bottoni

| Nome | Autore / Org | Tipo | URL | Rami | P | Stato |
|---|---|---|---|---|---|---|
| The Button Color A/B Test: Red Beats Green | Joshua Porter / HubSpot (Performable) | article (A/B) | https://web.archive.org/web/20130101220911/http://blog.hubspot.com/blog/tabid/6307/bid/20566/The-Button-Color-A-B-Test-Red-Beats-Green.aspx | AT AF CP | B | verificata |
| Which color converts the best? | CXL | article | https://cxl.com/blog/which-color-converts-the-best/ | AT AF CP | B | verificata |
| Ghost buttons | CXL (Fresh Egg) | article + A/B | https://cxl.com/blog/ghost-buttons/ | AT AF CP | B | verificata |
| 10 Call-to-Action Case Studies | Michael Aagaard / ContentVerve | article (A/B roundup) | https://web.archive.org/web/20150109193437id_/http://contentverve.com/10-call-to-action-case-studies-examples-from-button-tests/ | AT AF CP | B | verificata |
| How your privacy policy affects sign-ups | Michael Aagaard | article (4 A/B) | https://web.archive.org/web/20151127191601id_/http://contentverve.com/sign-up-privacy-policy-tests/ | AT AF CP | B | verificata |
| How Obama raised $60 million | Dan Siroker / Optimizely | article (MVT) | https://web.archive.org/web/20121116232302/http://blog.optimizely.com/2010/11/29/how-obama-raised-60-million-by-running-a-simple-experiment/ | AT AF CP | B | verificata |
| Beyond Blue Links: clickable elements | NN/g | article | https://www.nngroup.com/articles/clickable-elements/ | AT AF CP | A | verificata |
| Button States: Communicate Interaction | NN/g | article | https://www.nngroup.com/articles/button-states-communicate-interaction/ | AT AF CP | A | verificata |
| Touch Targets on Touchscreens | NN/g | article | https://www.nngroup.com/articles/touch-target-size/ | AT AF CP | A | verificata |
| OK–Cancel or Cancel–OK? | NN/g (Nielsen) | article | https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/ | AT AF CP | A | verificata |
| The Role of Animation and Motion in UX | NN/g | article | https://www.nngroup.com/articles/animation-usability/ | AT AF CP | A | verificata |
| Primary vs secondary buttons | NN/g | article | https://www.nngroup.com/articles/primary-secondary-buttons/ | AT AF CP | C | non trovata |
| Primary & Secondary Actions in Web Forms | Luke Wroblewski / Etre | study | https://www.lukew.com/ff/571/primary-secondary-actions-in-web-forms | AT AF CP | A | verificata |
| WCAG 2.2 SC 2.5.8 Target Size (Minimum) | W3C | standard | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | AT AF CP | B | verificata |
| WCAG 2.2 SC 2.5.5 Target Size (Enhanced) | W3C | standard | https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html | AT AF CP | B | verificata |
| WCAG 2.2 SC 1.4.11 Non-text Contrast | W3C | standard | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html | AT AF CP | B | verificata |
| WCAG 2.2 SC 2.2.2 Pause, Stop, Hide | W3C | standard | https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html | AT AF CP | B | verificata |
| Apple HIG — Accessibility | Apple | guideline | https://developer.apple.com/design/human-interface-guidelines/accessibility | AT AF CP | B | verificata |
| Touch target size | Google Android Accessibility Help | guideline | https://support.google.com/accessibility/android/answer/7101858 | AT AF CP | B | verificata |
| material-web tokens (state, filled button) | Google | code/tokens | https://raw.githubusercontent.com/material-components/material-web/main/tokens/versions/v0_192/_md-sys-state.scss | AT AF CP | B | verificata |
| GoodUI patterns | Jakub Linowski | gallery/meta-analysis | https://goodui.org/patterns/ | AT AF CP | B | verificata |
| GoodUI #18, #41, #49, #60, #77, #141, #107… | Jakub Linowski | gallery | https://goodui.org/patterns/41/ | AT AF CP | B | verificata |
| Sticky add to cart button example | Growth Rock | A/B case study | https://growthrock.co/sticky-add-to-cart-button-example/ | AT AF CP | A | verificata |
| Are sticky CTAs really that sticky? | Speero | article | https://speero.com/post/are-sticky-ctas-really-that-sticky-that-was-the-next-question-tacked-in-our-series-it-depends | AT AF CP | A | verificata |
| Testing button colors | Speero | article | https://speero.com/post/testing-button-colors | AT AF CP | A | verificata |
| Should the CTA be above or below the fold? | MarketingExperiments | article | https://marketingexperiments.com/conversion-marketing/should-the-call-to-action-button-be-above-or-below-the-fold | AT AF CP | B | verificata |
| Simple CTA test yields 956% | MarketingExperiments (VMware) | A/B | https://marketingexperiments.com/a-b-testing/cta-test-simple-changes | AT AF CP | B | verificata |
| CTA copy reduces CTR 26% | MarketingExperiments | A/B/n | https://marketingexperiments.com/copywriting/cta-button-copy-reduce-clickthrough | AT AF CP | B | verificata |
| Simple CTA change +77% (Sophos) | MarketingExperiments | A/B | https://marketingexperiments.com/copywriting/simple-cta-change-web-optimization | AT AF CP | B | verificata |
| Button copy +95% (One Call Now) | MarketingExperiments | A/B | https://marketingexperiments.com/copywriting/cta-optimization-button-copy-test-increases-click-rate-95 | AT AF CP | B | verificata |
| Best text for Buy Now buttons | MarketingExperiments (Usborne) | article | https://marketingexperiments.com/value-proposition/whats-the-best-text-to-use-on-your-buy-now-buttons | AT AF CP | B | verificata |
| The $300 Million Button | Jared Spool / UIE (Center Centre) | case study | https://articles.centercentre.com/three_hund_million_button/ | AT AF CP | A | verificata |
| Grocery Add to Cart buttons | Baymard | research article | https://web.archive.org/web/20231109011008id_/https://baymard.com/blog/grocery-add-to-cart-buttons | AT AF CP | A | verificata |
| Consumables subscriptions CTA | Baymard | research article | https://web.archive.org/web/20250114134159id_/https://baymard.com/blog/consumables-subscriptions-cta | AT AF CP | A | verificata |
| Secondary hover information | Baymard | research article | https://web.archive.org/web/20230117221410id_/https://baymard.com/blog/secondary-hover-information | AT AF CP | A | verificata |
| Add-to-cart button design | Baymard | research article | https://baymard.com/blog/add-to-cart-button-design | AT AF CP | C | non trovata |
| 1-Click | Wikipedia | encyclopedia | https://en.wikipedia.org/wiki/1-Click | AT AF CP | B | verificata |
| Motion Onset Captures Attention | Abrams & Christ, Psychological Science 2003 | peer-reviewed study | https://doi.org/10.1111/1467-9280.01458 | AT AF CP | A | verificata |
| Target size study for one-handed thumb use | Parhi, Karlson, Bederson, MobileHCI 2006 | peer-reviewed study | https://doi.org/10.1145/1152215.1152260 | AT AF CP | A | verificata |
| Information capacity of the human motor system | Fitts, J. Exp. Psychol. 1954 | peer-reviewed study | https://doi.org/10.1037/h0055392 | AT AF CP | A | verificata |
| CTA statistics (personalised CTAs 202%) | HubSpot | vendor stats | https://blog.hubspot.com/marketing/personalized-calls-to-action-convert-better-data | AT AF CP | B | verificata |
| Unbounce CTA guides | Unbounce | article | https://unbounce.com/conversion-rate-optimization/the-call-to-action-button-the-ultimate-guide/ | AT AF CP | C | non trovata |
| Speero sticky ATC test | Speero | — | https://speero.com/post/sticky-add-to-cart | AT AF CP | C | non trovata |

### Social proof, fiducia, urgenza e scarsità

| Nome | Autore / Org | Tipo | URL | Rami | P | Stato |
|---|---|---|---|---|---|---|
| How Online Reviews Influence Sales | Spiegel Research Center (Northwestern) | study | https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/ | SP AU SC DP | A | verificata |
| Local Consumer Review Survey (2026 data) | BrightLocal | study (survey) | https://www.brightlocal.com/research/local-consumer-review-survey/ | SP AU SC DP | A | verificata |
| Local Consumer Review Survey 2024 (archived) | BrightLocal | study (survey) | https://web.archive.org/web/20250101020314/https://www.brightlocal.com/research/local-consumer-review-survey/ | SP AU SC DP | A | verificata |
| Ever-Growing Power of Reviews 2023 | PowerReviews | study (survey) | https://www.powerreviews.com/power-of-reviews-2023/ | SP AU SC DP | A | verificata |
| Dark Patterns at Scale (CSCW 2019) | Mathur, Acar, Friedman, Lucherini, Mayer, Chetty, Narayanan | study (peer-reviewed) | https://arxiv.org/abs/1907.07032 | SP AU SC DP | A | verificata |
| Ratings distribution summary | Baymard Institute | study (usability research) | https://baymard.com/research-articles/user-ratings-distribution-summary | SP AU SC DP | A | verificata |
| User perception of product ratings | Baymard Institute | study | https://baymard.com/research-articles/user-perception-of-product-ratings | SP AU SC DP | A | verificata |
| Respond to negative user reviews | Baymard Institute | study | https://baymard.com/research-articles/respond-to-negative-user-reviews | SP AU SC DP | A | verificata |
| Allow reviewers to upload images | Baymard Institute | study | https://baymard.com/research-articles/allow-reviewers-to-upload-images | SP AU SC DP | A | verificata |
| User reviews on DTC sites | Baymard Institute | study | https://baymard.com/research-articles/user-reviews-dtc | SP AU SC DP | A | verificata |
| Site seal trust (2013) | Baymard Institute | study (survey) | https://baymard.com/research-articles/site-seal-trust | SP AU SC DP | A | verificata |
| Perceived security of payment form (2023 update) | Baymard Institute | study | https://baymard.com/blog/perceived-security-of-payment-form | SP AU SC DP | A | verificata |
| Ways to instill trust | Baymard Institute | article | https://baymard.com/research-articles/ways-to-instill-trust | SP AU SC DP | A | verificata |
| Badge UI | Baymard Institute | article | https://baymard.com/blog/badge-ui | SP AU SC DP | A | verificata |
| Trust or Bust | Jakob Nielsen / NN/g | article | https://www.nngroup.com/articles/communicating-trustworthiness/ | SP AU SC DP | A | verificata |
| Trustworthiness in Web Design: 4 Credibility Factors | NN/g | article/study | https://www.nngroup.com/articles/trustworthy-design/ | SP AU SC DP | A | verificata |
| Social Proof in UX | NN/g | article | https://www.nngroup.com/articles/social-proof-ux/ | SP AU SC DP | A | verificata |
| Scarcity Principle | NN/g | article | https://www.nngroup.com/articles/scarcity-principle-ux/ | SP AU SC DP | A | verificata |
| Comparison Tables | NN/g | article | https://www.nngroup.com/articles/comparison-tables/ | SP AU SC DP | A | verificata |
| FAQs deliver value | NN/g | article | https://www.nngroup.com/articles/faqs-deliver-value/ | SP AU SC DP | A | verificata |
| How Creating Urgency Increased Sales 332% (2014) | Marcus Taylor / ConversionXL | article (case) | https://web.archive.org/web/20180201191155/https://conversionxl.com/blog/creating-urgency/ | SP AU SC DP | B | verificata |
| Creating urgency (2025) | CXL | article | https://cxl.com/blog/creating-urgency/ | SP AU SC DP | B | verificata |
| Trust seals study | CXL Institute | study (survey) | https://cxl.com/research-study/trust-seals/ | SP AU SC DP | A | verificata |
| Checkout trust badges eye-tracking | CXL Institute | study | https://cxl.com/research-study/checkout-optimization/ | SP AU SC DP | A | verificata |
| Social proof eye-tracking & recall | CXL Institute | study | https://cxl.com/research-study/social-proof/ | SP AU SC DP | A | verificata |
| Appeal to authority image | CXL Institute | study | https://cxl.com/research-study/appeal-to-authority-credibility/ | SP AU SC DP | A | verificata |
| Is social proof really that important | CXL | article | https://cxl.com/blog/is-social-proof-really-that-important/ | SP AU SC DP | B | verificata |
| Hotel booking sites to make major changes | UK CMA | regulator | https://www.gov.uk/government/news/hotel-booking-sites-to-make-major-changes-after-cma-probe | SP AU SC DP | B | verificata |
| CMA launches enforcement action | UK CMA | regulator | https://www.gov.uk/government/news/cma-launches-enforcement-action-against-hotel-booking-sites | SP AU SC DP | B | verificata |
| Online hotel booking case page | UK CMA | regulator | https://www.gov.uk/cma-cases/online-hotel-booking | SP AU SC DP | B | verificata |
| Booking.com B.V. undertakings | UK CMA / Booking.com | legal doc | https://assets.publishing.service.gov.uk/media/5c5ab0e140f0b676b3222ab9/Booking.com_B_V_undertakings.pdf | SP AU SC DP | B | verificata |
| Evidence review of Online Choice Architecture | UK CMA | study (lit review) | https://assets.publishing.service.gov.uk/media/6258499fd3bf7f600e76d9de/OCA_Evidence_Review_Paper_14.4.22.pdf | SP AU SC DP | A | verificata |
| Worchel, Lee & Adewole 1975 | JPSP | study (peer-reviewed) | https://doi.org/10.1037/0022-3514.32.5.906 | SP AU SC DP | A | verificata |
| Aggarwal & Vaidyanathan 2003 | J. Consumer Behaviour | study | https://doi.org/10.1002/cb.116 | SP AU SC DP | A | verificata |
| Teubner & Graul 2020 "Only one room left!" | ECRA | study | https://doi.org/10.1016/j.elerap.2019.100910 | SP AU SC DP | A | verificata |
| Luo, Lu & Li 2019 cart targeting | Information Systems Research | study (field exp.) | https://doi.org/10.1287/isre.2019.0859 | SP AU SC DP | A | verificata |
| Wood 2001 return policy leniency | JMR | study | https://doi.org/10.1509/jmkr.38.2.157.18847 | SP AU SC DP | A | verificata |
| Goldstein, Cialdini & Griskevicius 2008 | JCR | study (field exp.) | https://doi.org/10.1086/586910 | SP AU SC DP | A | verificata |
| Cai, Chen & Fang — Observational Learning | NBER w13516 / AER 99(3) | study (field exp.) | https://www.nber.org/papers/w13516 | SP AU SC DP | A | verificata |
| Salganik, Dodds & Watts 2006 | Science | study | https://pubmed.ncbi.nlm.nih.gov/16469928/ | SP AU SC DP | A | verificata |
| Muchnik, Aral & Taylor 2013 | Science | study | https://pubmed.ncbi.nlm.nih.gov/23929980/ | SP AU SC DP | A | verificata |
| Shen & Sood — Social Proof is in the Pudding | arXiv | study (field exp.) | https://arxiv.org/abs/2603.07919 | SP AU SC DP | A | verificata |
| NYX social proof test | Wingify/VWO (AB Tasty) | case study | https://wingify.com/success-stories/nyx-professional-makeup-social-proof/ | SP AU SC DP | A | verificata |
| Decathlon social proof test | Wingify/VWO | case study | https://wingify.com/success-stories/decathlon-social-proof/ | SP AU SC DP | A | verificata |
| Hunter Boots social proof | Wingify/VWO | case study | https://wingify.com/success-stories/hunter-boots-value-social-proof/ | SP AU SC DP | A | verificata |
| WikiJob testimonials | Wingify/VWO | case study | https://wingify.com/success-stories/wikijob/ | SP AU SC DP | A | verificata |
| Express Watches Trustpilot | Wingify/VWO | case study | https://wingify.com/success-stories/express-watches/ | SP AU SC DP | A | verificata |
| Testimonials blog | Wingify/VWO | article | https://wingify.com/blog/testimonials-improve-conversion-rate/ | SP AU SC DP | B | verificata |
| Scarcity & urgency examples | Wingify/VWO | article | https://wingify.com/blog/scarcity-urgency-marketing/ | SP AU SC DP | B | verificata |
| Trust in ecommerce | Wingify/VWO | article | https://wingify.com/blog/trust-in-ecommerce/ | SP AU SC DP | B | verificata |
| Highrise A/B tests part 3 | 37signals (Signal v. Noise) | article (case) | https://signalvnoise.com/posts/2991-behind-the-scenes-ab-testing-part-3-final | SP AU SC DP | B | verificata |
| Cracku countdown case | OptinMonster | case study | https://optinmonster.com/case-study-cracku-increased-conversions-300-countdown-timers/ | SP AU SC DP | A | verificata |
| Deadline Funnel home & case studies | Deadline Funnel | tool | https://www.deadlinefunnel.com/case-studies | SP AU SC DP | B | verificata |
| GoodUI Pattern #42 Countdown Timer | GoodUI | gallery/tests | https://www.goodui.org/patterns/42/tests/668/ | SP AU SC DP | B | verificata |
| Proof (UseProof) | Proof | tool | https://useproof.com | SP AU SC DP | B | verificata |
| ProveSource | ProveSource | tool | https://provesrc.com | SP AU SC DP | B | verificata |
| TrustPulse | OptinMonster/Awesome Motive | tool | https://trustpulse.com | SP AU SC DP | B | verificata |
| Fomo | Fomo | tool | https://fomo.com | SP AU SC DP | B | verificata |
| Hello Bar (archived 2023) | Hello Bar | tool | https://web.archive.org/web/20231231150631/https://www.hellobar.com/ | SP AU SC DP | B | verificata |
| Unbounce social proof | Unbounce | article | https://unbounce.com/landing-pages/social-proof/ | SP AU SC DP | B | verificata |
| Crazy Egg trust badges | Crazy Egg | article | https://www.crazyegg.com/blog/trust-badges/ | SP AU SC DP | B | verificata |
| Wyzowl video marketing statistics | Wyzowl | survey | https://www.wyzowl.com/video-marketing-statistics/ | SP AU SC DP | B | verificata |
| Wyzowl testimonial videos | Wyzowl | article | https://www.wyzowl.com/testimonial-videos/ | SP AU SC DP | C | non trovata |
| Luguri & Strahilevitz 2021 | J. Legal Analysis | study | https://academic.oup.com/jla/article/13/1/43/6180579 | SP AU SC DP | C | non trovata |

### Tabelle prezzi e popup

| Nome | Autore / Org | Tipo | URL | Rami | P | Stato |
|---|---|---|---|---|---|---|
| Adding Asymmetrically Dominated Alternatives | Huber, Payne, Puto (1982) JCR | study | https://doi.org/10.1086/208899 | PR AT RC | A | verificata |
| Are we in control of our own decisions? (transcript) | Dan Ariely / TED | talk | https://www.ted.com/talks/dan_ariely_are_we_in_control_of_our_own_decisions/transcript | PR AT RC | B | verificata |
| Decoy effect | Wikipedia | article | https://en.wikipedia.org/wiki/Decoy_effect | PR AT RC | B | verificata |
| The Limits of Attraction | Frederick, Lee, Baskin (2014) JMR | study | https://doi.org/10.1509/jmr.12.0061 | PR AT RC | A | verificata |
| Tracking the decoy | Kaptein et al. (2016) Palgrave Comms | study | https://doi.org/10.1057/palcomms.2016.82 | PR AT RC | A | verificata |
| Choice Based on Reasons | Simonson (1989) JCR | study | https://doi.org/10.1086/209205 | PR AT RC | A | verificata |
| Reason-based choice | de Clippel & Eliaz (2012) TE | study | https://doi.org/10.3982/te798 | PR AT RC | A | verificata |
| Influence of Price Presentation Order | Suk, Lee, Lichtenstein (2012) JMR | study | https://doi.org/10.1509/jmr.11.0309 | PR AT RC | A | verificata |
| Anchoring principle | NN/g | article | https://www.nngroup.com/articles/anchoring-principle/ | PR AT RC | A | verificata |
| Effects of $9 Price Endings on Retail Sales | Anderson & Simester (2003) QME | study | https://doi.org/10.1023/a:1023581927405 | PR AT RC | A | verificata |
| Role of Price Endings ($49 vs $44) | Anderson & Simester SSRN | working paper | https://doi.org/10.2139/ssrn.232542 | PR AT RC | B | verificata |
| Increased consumer sales response through 99-ending prices | Schindler & Kibarian (1996) J. Retailing | study | https://doi.org/10.1016/s0022-4359(96 | PR AT RC | A | verificata |
| Penny Wise and Pound Foolish | Thomas & Morwitz (2005) JCR | study | https://doi.org/10.1086/429600 | PR AT RC | A | verificata |
| Psychological pricing | Wikipedia | article | https://en.wikipedia.org/wiki/Psychological_pricing | PR AT RC | B | verificata |
| $ or Dollars: menu-price formats | Yang, Kimes, Sessarego (2009) Cornell CHR | study | https://hdl.handle.net/1813/71169 | PR AT RC | A | verificata |
| Menu Price Presentation Influences | Cornell CHR | study | https://hdl.handle.net/1813/72131 | PR AT RC | A | verificata |
| Size Does Matter (font size) | Coulter & Coulter (2005) JCP | study | https://doi.org/10.1207/s15327663jcp1501_9 | PR AT RC | A | verificata |
| Small Sounds, Big Deals | Coulter & Coulter (2010) JCR | study | https://doi.org/10.1086/651241 | PR AT RC | A | verificata |
| Effect of font size in left-digit cognition | Lin & Wang (2011) AJBM | study | https://doi.org/10.5897/ajbm.9000237 | PR AT RC | A | verificata |
| Precision of the Anchor | Janiszewski & Uy (2008) Psych Sci | study | https://doi.org/10.1111/j.1467-9280.2008.02057.x | PR AT RC | A | verificata |
| Pennies-a-Day | Gourville (1998) JCR | study | https://doi.org/10.1086/209517 | PR AT RC | A | verificata |
| Category-specific temporal frame | Chung & Sheinin (2024) JCB | study | https://doi.org/10.1002/cb.2395 | PR AT RC | A | verificata |
| Temporal reframing of prices | Jaber (2010) LSU | dissertation | https://doi.org/10.31390/gradschool_dissertations.2217 | PR AT RC | B | verificata |
| Zero as a Special Price | Shampanier, Mazar, Ariely (2007) Mkt Sci | study | http://www.bostonfed.org/economic/wp/wp2006/wp0616.pdf | PR AT RC | A | verificata |
| Mind Your Pricing Cues | Anderson & Simester (2003) HBR | article | https://hbr.org/2003/09/mind-your-pricing-cues | PR AT RC | B | verificata |
| Employee discount pricing | Busse, Simester, Zettelmeyer (2007) NBER | study | https://doi.org/10.3386/w13140 | PR AT RC | A | verificata |
| Disadvantages of red | Kim & Jang (2022) Front. Psych. | study | https://doi.org/10.3389/fpsyg.2022.1019163 | PR AT RC | A | verificata |
| Annual vs monthly billing | Paddle/ProfitWell | article | https://www.paddle.com/blog/annual-vs-monthly-billing | PR AT RC | B | verificata |
| Annual plans | Paddle | article | https://www.paddle.com/resources/annual-plans | PR AT RC | B | verificata |
| SaaS discounting strategy | Paddle/ProfitWell | article | https://www.paddle.com/blog/saas-discounting-strategy | PR AT RC | B | verificata |
| Psychological pricing | Paddle | article | https://www.paddle.com/blog/psychological-pricing | PR AT RC | B | verificata |
| Odd-even pricing | Paddle | article | https://www.paddle.com/blog/odd-even-pricing | PR AT RC | B | verificata |
| Best SaaS pricing pages | Paddle | article | https://www.paddle.com/blog/best-saas-pricing-pages | PR AT RC | B | verificata |
| Pricing page (old URL) | Paddle | article | https://www.paddle.com/resources/pricing-page | PR AT RC | C | non trovata |
| PricingPages.design | — | gallery | https://www.pricingpages.design/ | PR AT RC | B | verificata |
| saaspricingpage.com | — | gallery | https://www.saaspricingpage.com/ | PR AT RC | C | non trovata |
| GoodUI #57 Maybe Later | GoodUI | test | https://goodui.org/patterns/57/ | PR AT RC | B | verificata |
| GoodUI #113/#114/#115/#119/#128/#134/#87/#112 | GoodUI | tests | https://goodui.org/patterns/113/ | PR AT RC | B | verificata |
| GoodUI +58,782% annoying modal | GoodUI | test | https://goodui.org/blog/a-58782-more-annoying-modal-popup/ | PR AT RC | B | verificata |
| GoodUI Evidence #69 anchors vs modals | GoodUI | test | https://goodui.org/blog/evidence-69-anchors-vs-modals/ | PR AT RC | B | verificata |
| GoodUI Maybe Later contest | GoodUI | article | https://goodui.org/blog/lets-test-this-a-better-modal-popup-oli-gardners-maybe-later-pattern/ | PR AT RC | B | verificata |
| Pop-up Statistics (2B popups) | Sumo (Sean Bestor, 2019) | dataset/article | https://web.archive.org/web/20191219210322/https://sumo.com/stories/pop-up-statistics | PR AT RC | A | verificata |
| Popup statistics 2026 | Wisepops | dataset | https://wisepops.com/blog/popup-stats | PR AT RC | A | verificata |
| Multi-step popups | Wisepops | article | https://wisepops.com/blog/multistep-popups | PR AT RC | B | verificata |
| Popup timing | Wisepops | article | https://wisepops.com/blog/popup-timing | PR AT RC | B | verificata |
| Spin-to-win best practices | Wisepops | article | https://wisepops.com/blog/best-practices-for-spin-to-win-popups | PR AT RC | B | verificata |
| Full-screen popup | Wisepops | article | https://wisepops.com/blog/full-screen-popup | PR AT RC | B | verificata |
| Exit-intent popup | Wisepops | article | https://wisepops.com/blog/how-to-create-the-best-exit-intent-popup-that-instantly-converts | PR AT RC | B | verificata |
| Popup statistics 2026 | OptiMonk | dataset | https://www.optimonk.com/popup-statistics/ | PR AT RC | A | verificata |
| Benchmark popup performance | Hello Bar | article | https://www.hellobar.com/blog/benchmark-popup-performance/ | PR AT RC | A | verificata |
| Does exit intent work on mobile | Privy | article | https://www.privy.com/blog/does-exit-intent-work-on-mobile | PR AT RC | B | verificata |
| Spin to win | Privy | article | https://www.privy.com/blog/spintowin | PR AT RC | B | verificata |
| Wholesale Suite two-step | OptinMonster | case study | https://optinmonster.com/how-wholesale-suite-gains-6500-leads-a-year-using-two-step-optins/ | PR AT RC | A | verificata |
| Crossrope exit-intent | OptinMonster | case study | https://optinmonster.com/case-study-crossrope-grew-list-900-percent-exit-intent-optins/ | PR AT RC | A | verificata |
| InternetSuccesGids Yes/No | OptinMonster | case study | https://optinmonster.com/internetsuccesgids-increased-subscribers-450-yes-no-optins/ | PR AT RC | A | verificata |
| Ryan Robinson exit-intent | OptinMonster | case study | https://optinmonster.com/ryan-robinson-increased-subscribers-500-exit-intent-popup/ | PR AT RC | A | verificata |
| Welcome mat popup | OptinMonster | article/cases | https://optinmonster.com/welcome-mat-popup/ | PR AT RC | B | verificata |
| Google mobile-friendly popup rules | OptinMonster | article | https://optinmonster.com/the-new-google-mobile-friendly-rules-for-popups/ | PR AT RC | B | verificata |
| Mobile popups best practices | Wisepops | article | https://wisepops.com/blog/mobile-popups-best-practices | PR AT RC | B | verificata |
| SEO-friendly popups | Wisepops | article | https://wisepops.com/blog/SEO-friendly-popups | PR AT RC | B | verificata |
| Email popup best practices | OptinMonster | article | https://optinmonster.com/email-popup-best-practices/ | PR AT RC | B | verificata |
| OptinMonster popup statistics | OptinMonster | dataset | https://optinmonster.com/popup-statistics/ | PR AT RC | C | non trovata |
| Klaviyo signup form benchmarks | Klaviyo | dataset | https://www.klaviyo.com/marketing-resources/signup-form-benchmarks | PR AT RC | C | non trovata |
| Omnisend popup conversion rate | Omnisend | dataset | https://www.omnisend.com/blog/popup-conversion-rate/ | PR AT RC | C | non trovata |
| Justuno popup conversion rates | Justuno | dataset | https://www.justuno.com/blog/popup-conversion-rates/ | PR AT RC | C | non trovata |
| Helping users easily access content on mobile | Google Search Central (2016) | official | https://developers.google.com/search/blog/2016/08/helping-users-easily-access-content-on | PR AT RC | B | verificata |
| Popups: 10 Problematic Trends | NN/g (Kaley 2019) | article | https://www.nngroup.com/articles/popups/ | PR AT RC | A | verificata |
| Exit-intent can be good UX | NN/g (2019) | article | https://www.nngroup.com/articles/exit-intent-good-ux/ | PR AT RC | A | verificata |
| Overlay Overload | NN/g (2021) | article | https://www.nngroup.com/articles/overlay-overload/ | PR AT RC | A | verificata |
| Overuse of Overlays | NN/g (2015) | article | https://www.nngroup.com/articles/overuse-of-overlays/ | PR AT RC | A | verificata |
| Accidental Overlay Dismissal | NN/g (2022) | article | https://www.nngroup.com/articles/accidental-overlay-dismissal/ | PR AT RC | A | verificata |
| Modal & Nonmodal Dialogs | NN/g (2017) | article | https://www.nngroup.com/articles/modal-nonmodal-dialog/ | PR AT RC | A | verificata |

### Form, checkout, mobile, velocità

| Nome | Autore / Org | Tipo | URL | Rami | P | Stato |
|---|---|---|---|---|---|---|
| Cart Abandonment Rate (50 studies) | Baymard Institute | article/meta-list | https://baymard.com/blog/cart-abandonment-rate | AF RC | A | verificata |
| Checkout flow average form fields | Baymard | article | https://baymard.com/blog/checkout-flow-average-form-fields | AF RC | A | verificata |
| Inline form validation | Baymard | article | https://baymard.com/blog/inline-form-validation | AF RC | A | verificata |
| Automatic address lookup | Baymard | article | https://baymard.com/blog/automatic-address-lookup | AF RC | A | verificata |
| Explain phone number field | Baymard | article | https://baymard.com/blog/explain-phone-number-field | AF RC | A | verificata |
| Delayed account creation | Baymard | article | https://baymard.com/blog/delayed-account-creation | AF RC | A | verificata |
| Make guest checkout prominent | Baymard | article | https://baymard.com/blog/make-guest-checkout-prominent | AF RC | A | verificata |
| Required/optional fields | Baymard | article | https://baymard.com/blog/required-optional-form-fields | AF RC | A | verificata |
| Mobile label position | Baymard | article | https://baymard.com/blog/mobile-form-usability-label-position | AF RC | A | verificata |
| Password requirements | Baymard | article | https://baymard.com/blog/password-requirements-and-password-reset | AF RC | A | verificata |
| Sticky add-to-cart | Baymard | article | https://baymard.com/blog/sticky-add-to-cart | AF RC | C | non trovata |
| Inline Validation in Web Forms | Luke Wroblewski / Etre | study/article | https://alistapart.com/article/inline-validation-in-web-forms/ | AF RC | A | verificata |
| Top, right or left aligned labels | Luke Wroblewski | article | https://www.lukew.com/ff/entry.asp?504 | AF RC | B | verificata |
| Label Placement in Forms | Matteo Penzo / UXmatters | study | https://www.uxmatters.com/mt/archives/2006/07/label-placement-in-forms.php | AF RC | A | verificata |
| Placeholders in form fields are harmful | NN/g | article | https://www.nngroup.com/articles/form-design-placeholders/ | AF RC | A | verificata |
| Website Forms Usability: Top 10 | NN/g | article | https://www.nngroup.com/articles/web-form-design/ | AF RC | A | verificata |
| Mobile input checklist | NN/g | article | https://www.nngroup.com/articles/mobile-input-checklist/ | AF RC | A | verificata |
| Single vs multi-column forms | Speero/CXL (Ben Labay) | study | https://cxl.com/research-study/form-field-usability/ | AF RC | A | verificata |
| Expedia one field $12m | ZDNet | article | https://www.zdnet.com/article/expedia-on-how-one-extra-data-field-can-cost-12m/ | AF RC | B | verificata |
| How to optimize contact forms (QuickSprout infographic) | Unbounce / Oli Gardner | article | https://unbounce.com/conversion-rate-optimization/how-to-optimize-contact-forms/ | AF RC | B | verificata |
| Which form fields lower conversions | HubSpot / Dan Zarrella | data analysis | https://blog.hubspot.com/blog/tabid/6307/bid/6746/Which-Types-of-Form-Fields-Lower-Landing-Page-Conversions.aspx | AF RC | B | verificata |
| Multi-step lead forms | Venture Harbour / Marcus Taylor | article | https://ventureharbour.com/multi-step-lead-forms-get-300-conversions/ | AF RC | B | verificata |
| Zuko benchmarking (about, form types) | Zuko / Formisimo | dataset | https://www.zuko.io/benchmarking/about-the-data | AF RC | A | verificata |
| Impact of progress indicators (Conrad et al. 2010) | Conrad, Couper, Tourangeau, Peytchev | peer-reviewed | https://pmc.ncbi.nlm.nih.gov/articles/PMC2910434/ | AF RC | A | verificata |
| Where Am I? meta-analysis (2013) | Villar, Callegaro, Yang | peer-reviewed meta-analysis | https://doi.org/10.1177/0894439313497468 | AF RC | A | verificata |
| How Good are Humans at Solving CAPTCHAs? | Bursztein et al., Stanford | peer-reviewed | https://web.stanford.edu/~jurafsky/burszstein_2010_captcha.pdf | AF RC | A | verificata |
| CAPTCHAs' effect on conversion | Moz (Casey Henry) | practitioner test | https://moz.com/blog/captchas-affect-on-conversion-rates | AF RC | B | verificata |
| How Do Users Really Hold Mobile Devices? | Steven Hoober / UXmatters | observational study | https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php | AF RC | A | verificata |
| Design for Fingers, Touch, and People Pt 1 | Steven Hoober / UXmatters | study/article | https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php | AF RC | A | verificata |
| Android make apps more accessible | Google | guideline | https://developer.android.com/guide/topics/ui/accessibility/apps | AF RC | B | verificata |
| Hamburger menus (hidden nav) | NN/g | quant study | https://www.nngroup.com/articles/hamburger-menus/ | AF RC | A | verificata |
| Find navigation on mobile | NN/g | quant study | https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/ | AF RC | A | verificata |
| Reading content on mobile (2016) | NN/g | study | https://www.nngroup.com/articles/mobile-content/ | AF RC | A | verificata |
| Mobile content twice as difficult (2011) | NN/g / Singh et al. | article | https://www.nngroup.com/articles/mobile-content-is-twice-as-difficult-2011/ | AF RC | A | verificata |
| Conversion rate benchmarks | Dynamic Yield | vendor benchmark | https://web.archive.org/web/20241209104448/https://marketing.dynamicyield.com/benchmarks/conversion-rate/ | AF RC | A | verificata |
| Ecommerce conversion rate 2026 | Littledata | vendor benchmark | https://www.littledata.io/ecommerce-conversion-rate | AF RC | A | verificata |
| Online shopper conversion rate | Statista | statistic | https://www.statista.com/statistics/439576/online-shopper-conversion-rate-worldwide/ | AF RC | B | verificata |
| IRP Commerce market data | IRP Commerce | dataset | https://www.irpcommerce.com/en/gb/ecommercemarketdata.aspx?Market=1 | AF RC | C | non trovata |
| Page load time statistics (Google/SOASTA) | Think with Google | stat | https://web.archive.org/web/2022/https://www.thinkwithgoogle.com/marketing-strategies/app-and-mobile/page-load-time-statistics/ | AF RC | B | verificata |
| Mobile page speed new industry benchmarks | Think with Google | article | https://web.archive.org/web/20231231141644/https://www.thinkwithgoogle.com/marketing-strategies/app-and-mobile/mobile-page-speed-new-industry-benchmarks/ | AF RC | A | verificata |
| Milliseconds Make Millions | Deloitte / Google / 55 | study | https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html | AF RC | A | verificata |
| Site speed is hurting everyone's revenue | Portent | data analysis | https://www.portent.com/blog/analytics/research-site-speed-hurting-everyones-revenue.htm | AF RC | B | verificata |
| State of Online Retail Performance 2017 | Akamai / SOASTA | press release | https://web.archive.org/web/2019/https://www.akamai.com/newsroom/press-release/akamai-releases-spring-2017-state-of-online-retail-performance-report | AF RC | B | verificata |
| Marissa Mayer at Web 2.0 | Greg Linden | blog | https://glinden.blogspot.com/2006/11/marissa-mayer-at-web-20.html | AF RC | B | verificata |
| Online Experiments: Lessons Learned | Kohavi & Longbotham (IEEE Computer 2007) | paper | https://exp-platform.com/Documents/IEEEComputer2007OnlineExperiments.pdf | AF RC | B | verificata |
| Online Controlled Experiments at Large Scale | Kohavi et al. (KDD 2013) | peer-reviewed | https://exp-platform.com/Documents/2013%20controlledExperimentsAtScale.pdf | AF RC | A | verificata |
| Linden Stanford slides 2006 | Greg Linden | slides | http://glinden.blogspot.com/2006/12/slides-from-my-talk-at-stanford.html | AF RC | C | non trovata |
| Web Vitals | web.dev (Philip Walton) | standard | https://web.dev/articles/vitals | AF RC | B | verificata |
| Vodafone case study | web.dev | case study | https://web.dev/case-studies/vodafone | AF RC | A | verificata |
| Renault case study | web.dev | case study | https://web.dev/case-studies/renault | AF RC | A | verificata |
| Swappie case study | web.dev | case study | https://web.dev/case-studies/swappie | AF RC | A | verificata |
| Economic Times case study | web.dev | case study | https://web.dev/case-studies/economic-times-cwv | AF RC | A | verificata |
| Yahoo! JAPAN News case study | web.dev | case study | https://web.dev/case-studies/yahoo-japan-news | AF RC | A | verificata |
| redBus INP case study | web.dev | case study | https://web.dev/case-studies/redbus-inp | AF RC | A | verificata |
| Contentsquare Digital Experience Benchmark 2026 | Contentsquare | vendor benchmark | https://contentsquare.com/insights/digital-experience-benchmark/ | AF RC | A | verificata |

### Immagini, colore, tipografia, motion

| Nome | Autore / Org | Tipo | URL | Rami | P | Stato |
|---|---|---|---|---|---|---|
| Highrise A/B testing part 1 | 37signals (Signal v. Noise) | article/A-B test | https://signalvnoise.com/posts/2977-behind-the-scenes-highrise-marketing-site-ab-testing-part-1 | AT EM FD | B | verificata |
| Highrise A/B testing part 2 | 37signals | article | https://signalvnoise.com/posts/2983-behind-the-scenes-ab-testing-part-2-how-we-test | AT EM FD | B | verificata |
| You look where they look | James Breeze / Usable World | article (eyetracking) | https://www.usableworld.com.au/2009/03/16/you-look-where-they-look/ | AT EM FD | B | verificata |
| Hero Shot (glossary) | Unbounce / Oli Gardner | article | https://unbounce.com/conversion-glossary/definition/hero-shot/ | AT EM FD | B | verificata |
| In-Scale Product Images | Baymard Institute | study/article | https://baymard.com/research-articles/in-scale-product-images | AT EM FD | A | verificata |
| Image Resolution and Zoom | Baymard Institute | study/article | https://baymard.com/research-articles/ensure-sufficient-image-resolution-and-zoom | AT EM FD | A | verificata |
| Product Page Videos | Baymard Institute | study/article | https://baymard.com/blog/embedding-product-page-videos | AT EM FD | A | verificata |
| Baymard in-use / image types / count | Baymard | article | https://baymard.com/blog/in-use-product-images | AT EM FD | C | non trovata |
| Line length readability | Baymard | article | https://baymard.com/research-articles/line-length-readability | AT EM FD | A | verificata |
| 3D ecommerce | Shopify | article/case studies | https://www.shopify.com/blog/3d-ecommerce | AT EM FD | B | verificata |
| Shop adds 3D and AR | Shopify changelog | vendor claim | https://changelog.shopify.com/posts/shop-adds-3d-and-augmented-reality-ar-previews | AT EM FD | B | verificata |
| AR ecommerce shopping | Shopify Enterprise | article | https://www.shopify.com/enterprise/blog/augmented-reality-ecommerce-shopping | AT EM FD | B | verificata |
| 94% higher conversions with 3D | WebKing | agency blog | https://www.webking.com/lab/94-higher-conversions-with-3d-what-shopify-merchants-are-actually | AT EM FD | B | verificata |
| EyeView White Paper: Making Video Accountable | EyeView | vendor white paper (PDF) | https://ducttapemarketing.com/wp-content/uploads/2012/09/EyeView-White-Paper-Making-Video-Accountable.pdf | AT EM FD | B | verificata |
| Video position and size | Wistia | data study | https://wistia.com/blog/video-position-and-size | AT EM FD | A | verificata |
| How to use video on landing pages | Wistia | article | https://wistia.com/learn/marketing/how-to-use-video-on-landing-pages | AT EM FD | B | verificata |
| Using video CTAs | Wistia | data study | https://wistia.com/blog/using-video-ctas | AT EM FD | A | verificata |
| Autoplay policy | Google Chrome Developers | docs | https://developer.chrome.com/blog/autoplay | AT EM FD | B | verificata |
| New video policies for iOS | WebKit | docs | https://webkit.org/blog/6784/new-video-policies-for-ios/ | AT EM FD | B | verificata |
| Exciting red and competent blue | Labrecque & Milne (JAMS 2012) | study | https://link.springer.com/article/10.1007/s11747-010-0245-y | AT EM FD | A | verificata |
| Color Psychology (Annual Review) | Elliot & Maier 2014 | review | https://www.annualreviews.org/doi/10.1146/annurev-psych-010213-115035 | AT EM FD | B | verificata |
| Color and psychological functioning | Elliot 2015, Frontiers | review | https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2015.00368/full | AT EM FD | B | verificata |
| Blue or Red? | Mehta & Zhu 2009, Science | study | https://doi.org/10.1126/science.1169144 | AT EM FD | A | verificata |
| Failure to replicate Mehta & Zhu | K. M. Steele, PB&R | study | https://doi.org/10.3758/s13423-013-0548-3 | AT EM FD | A | verificata |
| Impact of color on marketing | S. Singh 2006, Mgmt Decision | review | https://doi.org/10.1108/00251740610673332 | AT EM FD | B | verificata |
| KISSmetrics color infographic (archived) | KISSmetrics 2010 | infographic | http://web.archive.org/web/20150322180937/https://blog.kissmetrics.com/color-psychology/ | AT EM FD | B | verificata |
| Psychology of color | Help Scout | article | https://www.helpscout.com/blog/psychology-of-color/ | AT EM FD | B | verificata |
| Understanding SC 1.4.3 | W3C WAI | standard | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html | AT EM FD | B | verificata |
| Understanding SC 2.3.3 | W3C WAI | standard | https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html | AT EM FD | B | verificata |
| APCA in a Nutshell | Andrew Somers / Myndex | standard draft | https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell | AT EM FD | B | verificata |
| Why APCA | Andrew Somers | article | https://git.apcacontrast.com/documentation/WhyAPCA | AT EM FD | B | verificata |
| Realities and myths of contrast | Smashing Magazine / Somers | article | https://www.smashingmagazine.com/2022/09/realities-myths-contrast-color/ | AT EM FD | B | verificata |
| Effects of perceptual fluency on judgments of truth | Reber & Schwarz 1999 | study | https://doi.org/10.1006/ccog.1999.0386 | AT EM FD | A | verificata |
| Uniting the Tribes of Fluency | Alter & Oppenheimer 2009 | review | https://doi.org/10.1177/1088868309341564 | AT EM FD | B | verificata |
| If it's hard to read, it's hard to do | Song & Schwarz 2008 | study | https://pubmed.ncbi.nlm.nih.gov/19000208 | AT EM FD | A | verificata |
| Reading time explanation | Sanchez & Jaeger 2014 | study | https://doi.org/10.3758/s13423-014-0658-6 | AT EM FD | A | verificata |
| Disfluent fonts don't help | Meyer, Frederick et al. 2015 | replication study | https://doi.org/10.1037/xge0000049 | AT EM FD | A | verificata |
| The Aesthetics of Reading | Larson & Picard 2005 | study (PDF) | http://web.archive.org/web/20230524161040/https://affect.media.mit.edu/pdfs/05.larson-picard.pdf | AT EM FD | A | verificata |
| Towards Individuated Reading Experiences | Wallace et al. 2022, ACM TOCHI | study | https://research.adobe.com/publication/towards-individuated-reading-experiences-different-fonts-increase-reading-speed-for-different-individuals/ | AT EM FD | A | verificata |
| Make It Big! | Rello, Pielot, Marcos 2016 CHI | study | https://doi.org/10.1145/2858036.2858204 | AT EM FD | A | verificata |
| Size matters (spacing not) | Rello et al. 2013 | study | https://doi.org/10.1145/2461121.2461125 | AT EM FD | A | verificata |
| How physical text layout affects reading from screen | Mary Dyson 2004 | review | https://doi.org/10.1080/01449290410001715714 | AT EM FD | B | verificata |
| Choose a comfortable measure | Bringhurst / webtypography.net | book/article | http://webtypography.net/2.1.2 | AT EM FD | B | verificata |
| Letter case and text legibility | Arditi & Cho 2007 | study | https://pubmed.ncbi.nlm.nih.gov/17675131 | AT EM FD | A | verificata |
| Serifs and font legibility | Arditi & Cho 2005 | study | https://pubmed.ncbi.nlm.nih.gov/16099015 | AT EM FD | A | verificata |
| Hear, All Ye People (Baskerville) | Errol Morris, NYT | article/experiment | https://archive.nytimes.com/opinionator.blogs.nytimes.com/2012/08/08/hear-all-ye-people-hearken-o-earth/ | AT EM FD | B | verificata |
| Doherty Threshold | Laws of UX (Jon Yablonski) | article | https://lawsofux.com/doherty-threshold/ | AT EM FD | B | verificata |
| Animation Duration | NN/g | article | https://www.nngroup.com/articles/animation-duration/ | AT EM FD | A | verificata |
| Animation purpose / feedback | NN/g | article | https://www.nngroup.com/articles/animation-purpose-ux/ | AT EM FD | A | verificata |
| Material 3 motion tokens | Google material-web | tool/spec | https://raw.githubusercontent.com/material-components/material-web/main/tokens/versions/v0_192/_md-sys-motion.scss | AT EM FD | B | verificata |
| Material Design 2: Speed | Google | spec | https://m2.material.io/design/motion/speed.html | AT EM FD | B | verificata |
| Material 3 easing and duration page | Google | spec | https://m3.material.io/styles/motion/easing-and-duration/tokens-specs | AT EM FD | C | non trovata |
| Skeleton Screens 101 | NN/g | article | https://www.nngroup.com/articles/skeleton-screens/ | AT EM FD | A | verificata |
| A Bone to Pick with Skeleton Screens | Viget | A/B test | https://www.viget.com/articles/a-bone-to-pick-with-skeleton-screens | AT EM FD | B | verificata |
| Microinteractions | NN/g (cites Saffer 2014) | article | https://www.nngroup.com/articles/microinteractions/ | AT EM FD | A | verificata |
| Microinteractions (book site) | Dan Saffer | book | https://microinteractions.com/ | AT EM FD | C | non trovata |
| Effects of parallax scrolling on UX | Frederick et al. 2015, JUS | study | https://doi.org/10.5555/2817315.2817318 | AT EM FD | A | verificata |
| Novel UX study of parallax (eye tracking) | Mahardika et al. 2018 | study | https://doi.org/10.18517/ijaseit.8.4.6500 | AT EM FD | A | verificata |
| Parallax Usability | NN/g | article/usability test | https://www.nngroup.com/articles/parallax-usability/ | AT EM FD | A | verificata |
| Scroll-Triggered Text Animations | NN/g | article | https://www.nngroup.com/articles/scroll-animations/ | AT EM FD | A | verificata |
| Scrolljacking 101 | NN/g | article/usability test | https://www.nngroup.com/articles/scrolljacking-101/ | AT EM FD | A | verificata |
| Disorders of balance and vestibular function in US adults | Agrawal et al. 2009, Arch Intern Med | study (NHANES) | https://pubmed.ncbi.nlm.nih.gov/19468085 | AT EM FD | A | verificata |
| Numerical Error erratum | Arch Intern Med 2009 | erratum | https://doi.org/10.1001/archinternmed.2009.199 | AT EM FD | B | verificata |
| VWO Medalia Art faces test | VWO | case study | https://vwo.com/success-stories/medalia-art/ | AT EM FD | C | non trovata |
| CXL human photos / faces | CXL | article | https://cxl.com/blog/the-importance-of-faces-in-web-design/ | AT EM FD | C | non trovata |
| Song & Schwarz PDF (USC) | USC Dornsife | PDF | https://dornsife.usc.edu/assets/sites/780/docs/08_ps_song_schwarz_effort.pdf | AT EM FD | C | non trovata |

### Strutture di pagina e bibliografia

| Nome | Autore / Org | Tipo | URL | Rami | P | Stato |
|---|---|---|---|---|---|---|
| 100 Things Every Designer Needs to Know About People | Susan Weinschenk | 1st 2011; **2nd ed. published  | https://www.peachpit.com/store/100-things-every-designer-needs-to-know-about-people-9780136746911 | CP AF | B | verificata |
| Neuro Web Design: What Makes Them Click? | Susan Weinschenk | OL years 2008/2009 (commonly d | https://openlibrary.org/search.json?title=Neuro+Web+Design | CP AF | B | verificata |
| Neuro Design | Darren Bridger | 2017 | https://www.darrenbridger.net/ | CP AF | B | verificata |
| Landing Page Optimization | Tim Ash (2nd ed. with Maura Ginty & Rich Page) | 2008; 2nd ed. 2012 | https://timash.com/ | CP AF | B | verificata |
| Don't Make Me Think, Revisited | Steve Krug | "New Riders / **2014** / 3rd e | https://sensible.com/dont-make-me-think/ | CP AF | B | verificata |
| Laws of UX | Jon Yablonski | 1st 2020; **2nd edition** (OL  | https://lawsofux.com/book/ | CP AF | B | verificata |
| Universal Principles of Design | William Lidwell, Kritina Holden, Jill Butler | 2003; rev. 2010; **3rd ed. May | https://www.quarto.com/books/9780760375167/universal-principles-of-design-updated-and-expanded-third-edition | CP AF | B | verificata |
| Web Form Design: Filling in the Blanks | Luke Wroblewski | "**May 2008** (Rosenfeld Media | https://www.lukew.com/resources/web_form_design.asp | CP AF | B | verificata |
| Mobile First | Luke Wroblewski | 2011 | https://abookapart.com/products/mobile-first | CP AF | B | verificata |
| Webs of Influence: The Psychology of Online Persuasion | Nathalie Nahai | 2012; 2nd ed. 2017 | https://www.nathalienahai.com/ | CP AF | B | verificata |
| Brainfluence | Roger Dooley | 2011 (Wiley) | https://www.rogerdooley.com/books/ | CP AF | B | verificata |
| nickkolenda.com guides | Nick Kolenda | guides page (Advertising, Bran | http://web.archive.org/web/20240117021657/https://www.nickkolenda.com/guides | CP AF | B | verificata |
| Eyetracking Web Usability | Jakob Nielsen & Kara Pernice | 2010 (OL also shows a 2007/200 | https://www.nngroup.com/books/eyetracking-web-usability/ | CP AF | B | verificata |
| Designing for Emotion | Aarron Walter | 1st 2011; **2nd edition** 2020 | https://abookapart.com/products/designing-for-emotion | CP AF | B | verificata |
| $100M Offers | Alex Hormozi | 2021 | https://www.acquisition.com/training/offers | CP AF | B | verificata |
| Landingfolio | Gallery | https://www.landingfolio.com/ | https://www.landingfolio.com/ | CP AF | B | verificata |
| SaaS Landing Page | Gallery | https://saaslandingpage.com/ | https://saaslandingpage.com/ | CP AF | B | verificata |
| Mobbin | Gallery (app/web UI) | https://mobbin.com/ | https://mobbin.com/ | CP AF | B | verificata |
| Page Flows | Gallery (user flows) | https://pageflows.com/ | https://pageflows.com/ | CP AF | B | verificata |
| pricingpages.design | Gallery (pricing) | https://pricingpages.design/ | https://pricingpages.design/ | CP AF | B | verificata |
| Lapa Ninja | Gallery | https://www.lapa.ninja/ | https://www.lapa.ninja/ | CP AF | B | verificata |
| Land-book | Gallery | https://land-book.com/ | https://land-book.com/ | CP AF | B | verificata |
| Godly | Gallery | https://godly.website/ | https://godly.website/ | CP AF | B | verificata |
| Swipe Files | Newsletter/community | https://www.swipefiles.com/ | https://www.swipefiles.com/ | CP AF | B | verificata |
| GuessTheTest | A/B test library | https://guessthetest.com/ | https://guessthetest.com/ | CP AF | B | verificata |
| Conversion.com | CRO agency | https://www.conversion.com/ | https://www.conversion.com/ | CP AF | B | verificata |
| Dragonfly AI | Predictive attention AI | https://dragonflyai.co/ | https://dragonflyai.co/ | CP AF | B | verificata |
| Expoze.io | Predictive attention AI | https://www.expoze.io/ | https://www.expoze.io/ | CP AF | B | verificata |
| Microsoft Clarity | Heatmaps/recordings (free) | https://clarity.microsoft.com/ | https://clarity.microsoft.com/ | CP AF | B | verificata |
| Hotjar | Heatmaps/surveys | https://www.hotjar.com/ | https://www.hotjar.com/ | CP AF | B | verificata |
| Lyssna (ex-UsabilityHub) | User research / 5-second tests | https://www.lyssna.com/ | https://www.lyssna.com/ | CP AF | B | verificata |
| Maze | User research | https://maze.co/ | https://maze.co/ | CP AF | B | verificata |
| Moz case study | Conversion Rate Experts | case study | https://conversion-rate-experts.com/moz-case-study/ | CP AF | A | verificata |
| Crazy Egg case study | Conversion Rate Experts | case study | https://conversion-rate-experts.com/crazy-egg-case-study/ | CP AF | A | verificata |
| Long copy vs short copy matrix | MarketingExperiments (D. Burstein / B. Kemper) | article | https://marketingexperiments.com/copywriting/long-copy-vs-short-copy | CP AF | B | verificata |
| Conversion Benchmark Report 2024 | Unbounce | benchmark | https://unbounce.com/conversion-benchmark-report/ | CP AF | A | verificata |
| Methodology | Unbounce | benchmark | https://unbounce.com/conversion-benchmark-report/methodology/ | CP AF | A | verificata |
| SaaS / Prof. services / Ecommerce / Legal / Education / Entertainment / Healthcare / Travel / Finance pages | Unbounce | benchmark | https://unbounce.com/conversion-benchmark-report/*-conversion-rate/ | CP AF | A | verificata |
| Average conversion rates for landing pages | Unbounce (Paul Park) | article | https://unbounce.com/average-conversion-rates-landing-pages/ | CP AF | B | verificata |
| Landing page guide | Harry Dry | article | https://marketingexamples.com/landing-page/guide | CP AF | B | verificata |
| Rows homepage test | Harry Dry | article | https://marketingexamples.com/landing-page/rows | CP AF | B | verificata |
| How to write landing pages that convert | Wynter (guest) | article | https://wynter.com/post/how-to-write-landing-pages-that-convert | CP AF | B | verificata |
| Why your website is the dealbreaker | Wynter | survey | https://wynter.com/post/why-your-website-is-the-dealbreaker | CP AF | B | verificata |
| Website messaging framework | Wynter | article | https://wynter.com/post/website-messaging | CP AF | B | verificata |
| GiveDirectly experimentation | Lenny's Newsletter (guest) | case study | https://www.lennysnewsletter.com/p/how-givedirectly-increased-donations | CP AF | A | verificata |
| Make a sales page that converts | ClickFunnels | article | https://www.clickfunnels.com/blog/make-a-sales-page-that-converts/ | CP AF | B | verificata |
| Hook, Story, Offer | ClickFunnels | article | https://www.clickfunnels.com/blog/hook-story-offer/ | CP AF | B | verificata |
| DNA of a high-converting VSL | ClickFunnels | article | https://www.clickfunnels.com/blog/the-dna-of-a-high-converting-vsl/ | CP AF | B | verificata |
| Long-form sales pages | Copyhackers (J. Wiebe) | video/transcript | https://copyhackers.com/optimize-your-business-online-training/long-form-sales-pages/ | CP AF | B | verificata |
| Ultimate Website Template | StoryBrand / Business Made Simple | template | https://businessmadesimple.com/ultimate-website-template/ | CP AF | B | verificata |
| StoryBrand website wireframe page | StoryBrand | page | https://storybrand.com/website-wireframe/ | CP AF | C | non trovata |
| Product page research | Baymard Institute | research | https://baymard.com/research/product-page | CP AF | A | verificata |
| Product Page UX 2026 | Baymard | research | https://baymard.com/research-articles/current-state-ecommerce-product-page-ux | CP AF | A | verificata |
| Avoid horizontal tabs | Baymard | research | https://baymard.com/research-articles/avoid-horizontal-tabs | CP AF | A | verificata |
| Checkout UX 2026 | Baymard | research | https://baymard.com/research-articles/current-state-of-checkout-ux | CP AF | A | verificata |
| Quiz Conversion Rate Report 2026 | Interact | benchmark | https://www.tryinteract.com/blog/quiz-conversion-rate-report/ | CP AF | A | verificata |
| Stanford Web Credibility Guidelines | Stanford PTL (Fogg) | research | https://credibility.stanford.edu/guidelines/ | CP AF | B | verificata |
| SUPR-Q | MeasuringU | instrument | https://measuringu.com/suprq/ | CP AF | B | verificata |
| CXL long vs short copy | CXL | article | https://cxl.com/blog/long-copy-or-short-copy/ | CP AF | C | non trovata |
| nickkolenda.com | Nick Kolenda | guides | https://www.nickkolenda.com/ | CP AF | B | verificata |