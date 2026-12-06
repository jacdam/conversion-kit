# 01 · Audience · Chi legge il report v2

Ruolo: ricercatore di audience. Metodo: skill `customer-research`, modo 2 (ricerca nei luoghi dove il target parla
da solo, senza domande), più lettura del report v1 (`research/conversion-study/report/index.html`, `window.R`) e di
`MESSAGING.md`. Schede usate: CP-001, CP-002…CP-006 (consapevolezza), CP-007…CP-011 (sofisticazione), CP-012, CP-013.

**Fonti raccolte il 20/11/2026:** 29 thread Reddit (r/marketing, r/PPC, r/SaaS, r/web_design, r/webdev,
r/copywriting, r/Entrepreneur, r/startups, r/freelance, r/DigitalMarketing, r/graphic_design, r/UXDesign,
r/ItalyInformatica), 5 thread Indie Hackers, circa 40 commenti Hacker News (API Algolia), 4 pagine di agenzie italiane.
Ogni frase della §4 è stata ricontrollata carattere per carattere sul testo scaricato.

**Limiti, da dire subito:**
- Reddit e Hacker News pendono verso pubblico tecnico e scettico (bias segnalato dalla skill). Va bene, perché il
  nostro target è proprio questo, ma i founder non tecnici sono sottorappresentati.
- **La voce italiana spontanea è scarsa.** Sui sub italiani quasi non ci sono thread su landing e conversione. Le
  frasi italiane trovate vengono da pagine di agenzie e freelance (scrivono per vendere, ma riportano le parole dei
  clienti). Sono segnate come tali. Serve una piccola ricerca primaria: vedi §6, domanda al direttore.
- Nessuna intervista, nessun utente della libreria: non esiste ancora. Tutti i profili sono ipotesi costruite da
  segnali pubblici, con livello di confidenza.

---

## 1 · Segmenti

Quattro segmenti. Il quinto ipotizzato nel report v1 ("copywriter e designer") qui è diviso: i copywriter hanno un
profilo a sé (S4), i designer di landing sono quasi sempre freelance e stanno in S1.

### S1 · Freelance e piccole agenzie che fanno landing per clienti

- **Chi:** web designer, sviluppatori front-end, piccole agenzie (1–10 persone). Costruiscono la pagina, il cliente
  porta il traffico, o non lo porta. Sempre più spesso lavorano con un agente AI (Claude Code, Cursor, Copilot).
- **JTBD funzionale:** consegnare una pagina che porta contatti, senza rifarla tre volte.
- **JTBD sociale:** smettere di essere "l'esecutore" e diventare quello che sa perché una scelta funziona. Poter
  rispondere al cliente quando chiede conto dei risultati, e alzare il prezzo.
- **JTBD emotivo:** non sentirsi colpevole quando la pagina non rende, e non dover difendere le scelte "a gusto".
- **Trigger:** il cliente che torna e chiede perché non arrivano contatti; il cliente che stravolge il design;
  la richiesta di un preventivo "con risultati"; il primo progetto fatto con un agente AI che esce uguale a tutti.
- **Il dolore nelle sue parole:**
  - "why get a website, when it won't do anything for me" (il cliente, riportato da un dev, r/webdev)
  - "I've always just been an executioner that's why I couldn't charge premium rates" (r/PPC)
  - "I want to give results to my clients" (r/PPC)
  - "my initial design mockups that the client agreed on become horrible by the time they're launched" (r/web_design)
  - "How to justify the ROI" (domanda del cliente, r/graphic_design)
- **Cosa ha già provato:** checklist da thread ("96-point checklist"), gallerie di landing per ispirazione, corsi CRO
  (CXL, ConvertWise: "surface-level"), template e UI kit, il proprio gusto, e ora l'agente AI con skill di design
  generiche.
- **Obiezioni:** "è l'ennesima checklist"; "una best practice non vale per il mio cliente"; "non ho tempo di leggere
  ricerche"; "il problema è il traffico, non la pagina" (lo dicono loro stessi per difendersi); "se lo usano tutti,
  le pagine si somigliano".
- **Cosa lo convince:** un argomento da mostrare al cliente ("questa regola ha voto A, ecco lo studio"); pezzi
  pronti in HTML e CSS che entrano nel suo flusso; misure in px che chiudono una discussione; template in italiano.
  La frase che lo descrive meglio è una richiesta: "I wish there were accompanying websites as examples for each
  point" (r/SaaS).
- **Confidenza:** alta su trigger e dolore (più di 5 fonti indipendenti, tra Reddit e agenzie italiane), media sul
  bisogno di alzare il prezzo (2 fonti).

### S2 · Founder, indie maker e marketer di piccole aziende

- **Chi:** chi ha un prodotto o un servizio e paga il traffico, spesso con annunci. Fa la pagina da solo con un
  builder o se la fa fare.
- **JTBD:** capire perché la pagina non converte e sistemarla senza un'agenzia CRO e senza bruciare budget.
- **Trigger:** campagna accesa, clic che arrivano, zero iscrizioni. Il conto degli annunci che sale.
- **Il dolore nelle sue parole:**
  - "Absolutely no Idea why our landingpage is not converting." (r/marketing)
  - "out of 600 page views, I got 2 conversions, so something has to be wrong" (r/marketing)
  - "Out of 180 views, I got ZERO sign-ups" (r/Entrepreneur)
  - "They generated very good click-through rates, but essentially no signups" (Hacker News)
  - "I'm not sure of anything anymore!" (Indie Hackers)
- **Cosa ha già provato:** chiedere un parere nei thread ("roast my landing page"), checklist, PageSpeed, tool AI
  che promettono di "ottimizzare" la pagina, A/B test senza traffico sufficiente.
- **Obiezioni:** "non ho traffico per fare test" (vero, e lo sa: "simply don't have the traffic or data available to
  optimize like crazy", HN); "mi serve una soluzione per la mia pagina, non una libreria"; "non so programmare".
- **Cosa lo convince:** una diagnosi rapida (la checklist di 99 punti con gli 8 bloccanti); i miti smontati che gli
  fanno capire dove ha perso tempo; da quale regola partire quando non può testare.
- **Confidenza:** alta sul dolore (più di 10 thread), bassa su quanto sia disposto a lavorare su una libreria invece
  che su una pagina finita.

### S3 · Sviluppatori e designer che costruiscono pagine con agenti AI

- **Chi:** sviluppatori, design engineer, indie hacker che usano Claude Code, Cursor, Copilot o Codex per fare
  landing (per sé o per clienti). Si sovrappone in parte a S1 e S2: è più un *modo di lavorare* che un mestiere.
- **JTBD:** far uscire dall'agente una pagina che non sembri fatta da un agente e che regga davanti a un visitatore
  scettico.
- **Trigger:** il commento "vibe coded" sotto il proprio lancio; la pagina uguale a quella di tutti gli altri; il
  momento in cui scopre che le skill e i file di istruzioni cambiano l'output.
- **Il dolore nelle sue parole (tutte da Hacker News, 2025–2026):**
  - "It's seems like all vibe coded landing pages looks the same"
  - "These clearly vibe coded landing pages take away the trust for me"
  - "Vibe-coded landing pages are an instant “no thanks” for me."
  - "We did use Claude Code to help build the landing page, which I believe is why it has that “template-ish” feel."
  - "But on the styling, there's just no good solution"
- **Cosa ha già provato:** la skill `frontend-design` di Anthropic ("I haven't yet had it give me something I
  actually like"), skill "anti-slop", file CLAUDE.md con liste di pattern vietati ("The fix wasn't a better model,
  it was explicit instructions"), gallerie di stili da incollare nel prompt.
- **Obiezioni:** "un'altra skill di gusto"; "anche questa farà uscire pagine tutte uguali" ("everyone is building the
  same tools slop with Claude frontend-design skill", HN); "il gusto non si mette in un prompt".
- **Cosa lo convince:** la differenza di meccanismo. Le skill di oggi correggono lo *stile*; queste scelgono
  struttura e parole in base alle prove e citano la scheda. Lo convince vedere l'agente che scrive "CTA sopra la
  fold perché ATF-…, voto B". È un pubblico che apre i file: vuole vedere la skill, non una descrizione.
- **Confidenza:** alta sul dolore (più di 15 commenti HN indipendenti, quasi tutti del 2026), media sulla disponibilità
  a lasciare l'email (vedi obiezione al form in §5).

### S4 · Copywriter (e chi scrive le pagine)

- **Chi:** copywriter freelance, content marketer, chi scrive landing e pagine di vendita. Conosce i classici.
- **JTBD:** scrivere una pagina che converte partendo da qualcosa che ha funzionato, non da zero, e senza suonare
  come l'AI.
- **Trigger:** il cliente che chiede "copy che converte"; il testo generato che suona vuoto; uno swipe file che non
  dice se l'annuncio ha venduto.
- **Il dolore nelle sue parole:**
  - "What's the point of a swipe file if you don't know that sales statistics behind it" (r/copywriting, titolo)
  - "The issue with swipe files is everyone uses them, so they become generic" (r/SaaS)
  - "It sounds like the most generic, promise vomit, overused copy I've ever heard." (sul copy AI, r/copywriting)
- **Cosa ha già provato:** swipe file, i classici (Schwartz, Hopkins, Caples, Ogilvy, Sugarman: la lista torna
  identica nei thread di r/copywriting), template, ChatGPT come primo abbozzo.
- **Obiezioni:** "conosco già Schwartz"; "le formule rendono tutto uguale"; "i test A/B dei blog sono aneddoti".
- **Cosa lo convince:** lo swipe file con la prova accanto. 189 esempi reali con fonte e 346 regole con voto
  rispondono esattamente al titolo del thread sopra. I 150 template in italiano sono rari.
- **Confidenza:** media (6 fonti, quasi tutte r/copywriting, in inglese).

---

## 2 · Consapevolezza (CP-002…CP-006) e sofisticazione (CP-007…CP-011)

| Segmento | Consapevolezza | Sofisticazione | Conseguenza sul copy |
|---|---|---|---|
| S1 Freelance/agenzie | **Solution aware** (CP-004): sa che esistono checklist, corsi CRO, template; non conosce la libreria | **4 → 5** (CP-010, CP-011): ha visto "+300% conversioni" e "checklist da 96 punti" in ogni forma, e ci crede poco | Headline = risultato + meccanismo con nome (CP-013): la regola con la prova e il voto. Subito dopo, identificazione: "quando il cliente chiede perché non arrivano contatti". Nessuna promessa numerica |
| S2 Founder/marketer | **Problem aware** (CP-005): sa che la pagina non converte, non sa perché | **3–4** (CP-009, CP-010) | Nominare il problema con le sue parole ("la pagina riceve visite, ma nessuno lascia l'email"), agitazione corta, poi il meccanismo. Il blocco miti lavora bene qui: spiega dove ha perso tempo |
| S3 Dev con agenti AI | **Solution aware** sulle skill (CP-004), problem aware sullo "slop" | **5** (CP-011): conosce `frontend-design`, skill "anti-slop", liste di pattern vietati | Il nuovo meccanismo va detto in una riga e dimostrato: "la skill sceglie in base alle prove e cita la scheda". Mostrare un file o un output reale. Mai "pagine che non sembrano AI": lo promettono tutti |
| S4 Copywriter | **Solution aware** (CP-004), quasi product aware sui classici | **5** (CP-011) | Identificazione e strumenti concreti: "lo swipe file con la prova accanto". Citare per nome Schwartz o Caples funziona, ma come fonte, non come autorità che vende |

**Conclusione per tutta la pagina:** il mercato del "più conversioni" è alla fase 4–5. Una nuova promessa non
basta: serve il meccanismo, cioè ogni regola con la sua prova e il suo voto, e serve che il lettore si riconosca.
Coerente con la diagnosi di `MESSAGING.md` §1 e con la Regola dell'Uno (CP-012): una sola idea per tutta la pagina.

---

## 3 · Segmento primario: S1, freelance e piccole agenzie

**Su S1 si scrive la pagina.** S3 è il segmento secondario e l'angolo di attualità; S2 e S4 si servono con blocchi
dedicati (miti per S2, template ed esempi per S4).

Motivi:
1. **Il dolore è ricorrente.** A un founder la pagina serve una volta, a un freelance in ogni progetto. Chi usa la
   libreria ogni mese è anche chi la consiglia ai colleghi.
2. **Il prodotto entra nel suo flusso così com'è.** 471 varianti in HTML e CSS, misure in px, template in italiano,
   skill per l'agente: è materiale da lavoro, non da lettura. Per S2 è materiale da tradurre.
3. **Il meccanismo risolve il suo problema sociale.** Il voto della prova è l'argomento che oggi gli manca davanti al
   cliente ("How to justify the ROI"). A S2 il voto interessa meno, gli basta sapere cosa cambiare.
4. **Comprende già S3.** Una parte crescente di S1 lavora con agenti AI. L'angolo "il tuo agente scrive con le
   stesse regole e cita da dove vengono" parla a tutti e due senza cambiare pagina.
5. **È italiano.** La pagina è in italiano. S3 e S4, nelle fonti raccolte, parlano soprattutto inglese, mentre le
   agenzie e i freelance italiani sono un pubblico raggiungibile (vedi le pagine "perché il sito non converte" di
   decine di agenzie).

Rischio da tenere presente: S1 è il segmento più sofisticato (fase 4–5). Ogni frase che suona come marketing
lo perde. Tono di `MESSAGING.md` §2, senza eccezioni.

---

## 4 · Banca delle parole (44 frasi)

Le frasi sono **verbatim**, nella lingua originale. La colonna "lettura" è una traduzione di lavoro per il
copywriter: non va messa tra virgolette in pagina come citazione. Le frasi italiane vengono da pagine di agenzie
(scrivono per vendere) e riportano spesso le parole dei loro clienti.

### 4.1 Il problema: "non converte"

| # | Frase | Lettura | Fonte |
|---|---|---|---|
| 1 | "Absolutely no Idea why our landingpage is not converting." | Non ho idea del perché | https://www.reddit.com/r/marketing/comments/krx4o9/absolutely_no_idea_why_our_landingpage_is_not/ |
| 2 | "out of 600 page views, I got 2 conversions, so something has to be wrong" | 600 visite, 2 contatti | stessa |
| 3 | "I wanted to know if there is some obvious problem with the whole site that I am missing" | C'è un errore evidente che non vedo? | stessa |
| 4 | "Of 86 link clicks I have had 0 responses." | 86 clic, zero richieste | https://www.reddit.com/r/web_design/comments/1alnhgq/my_landing_page_is_not_converting/ |
| 5 | "it’s already spent £100 without any conversions" | Soldi spesi, nessun contatto | https://www.reddit.com/r/PPC/comments/13ypm1t/my_landing_page_is_not_converting/ |
| 6 | "we have been getting a good number of visitors to our website, but the conversion rate is quite low" | Le visite ci sono, i contatti no | https://www.reddit.com/r/SaaS/comments/owb5rw/what_are_the_possible_reasons_for_the_low/ |
| 7 | "Out of 180 views, I got ZERO sign-ups." | Zero iscrizioni | https://www.reddit.com/r/Entrepreneur/comments/yhwchy/8k_views_0_signups_fitness_app_landing_page/ |
| 8 | "They generated very good click-through rates, but essentially no signups" | Clic sì, iscrizioni no | https://news.ycombinator.com/item?id=49508133 |
| 9 | "I don't seem to be getting any conversions (ConvertKit signups)." | Nessuno lascia l'email | https://www.indiehackers.com/post/why-is-my-landing-page-not-converting-b139613e66 |
| 10 | "Despite seeing traffic, my conversion rates aren't great." | Traffico sì, conversioni no | https://www.indiehackers.com/post/why-is-my-landing-page-not-converting-34930d8ffe |
| 11 | "I'm not sure of anything anymore!" | Non sono più sicuro di niente | https://www.indiehackers.com/post/why-is-my-landing-page-not-converting-4eca42c30e |
| 12 | "Hai un sito web, magari da qualche anno, ma di contatti ne arrivano pochi o nessuno." | (agenzia IT) | https://luciovacchi.it/perche-il-sito-non-mi-porta-clienti/ |
| 13 | "Ti chiedi se valga ancora la pena tenerlo, o se sia solo un costo senza ritorno." | (agenzia IT) | stessa |
| 14 | "«Non converte» è una frase che nasconde tre situazioni molto diverse" | (agenzia IT) | https://www.tready.it/problemi-che-risolviamo/il-mio-sito-web-non-converte/ |

### 4.2 Il cliente e il freelance

| # | Frase | Lettura | Fonte |
|---|---|---|---|
| 15 | "What's the best response when a client says \"How come the website didn't generate any new leads?\"" | Il cliente chiede perché non arrivano contatti | https://www.reddit.com/r/webdev/comments/1cfki5i/whats_the_best_response_when_a_client_says_how/ |
| 16 | "why get a website, when it won't do anything for me" | "A cosa mi serve il sito" (cliente) | stessa |
| 17 | "If the site has traffic and doesn’t convert, that’s another issue." | Traffico e pagina sono due problemi | stessa |
| 18 | "There are many reasons why the ROI isn't there, from pricing to wrong button shape & color." | Le cause sono tante | stessa |
| 19 | "I've always just been an executioner that's why I couldn't charge premium rates." | Ero solo un esecutore | https://www.reddit.com/r/PPC/comments/12jh1xl/is_cxl_course_cro_course_recommended/ |
| 20 | "I want to give results to my clients" | Voglio dare risultati | stessa |
| 21 | "my initial design mockups that the client agreed on become horrible by the time they're launched" | Il cliente stravolge il progetto | https://www.reddit.com/r/web_design/comments/50o27g/what_do_you_guys_do_when_your_clients_insist_on/ |
| 22 | "The client asks: \"How to justify the ROI\"" | Giustificare l'investimento | https://www.reddit.com/r/graphic_design/comments/47m56a/client_question_how_to_justify_roi/ |
| 23 | "“Let’s test them” can’t be your response to every disagreement." | "Testiamo" non chiude ogni discussione | https://www.reddit.com/r/UXDesign/comments/10hemzy/i_struggle_to_explain_design_decisions/ |
| 24 | "la domanda non è mai solo “come lo facciamo vedere meglio?”. La domanda giusta è “come lo facciamo funzionare meglio?”" | (freelance IT) | https://riccardowebdesign.it/perche-il-sito-non-converte/ |
| 25 | "Quando mi dicono “la gente non mi trova su Google”, bisogna capire di cosa stiamo parlando." | (freelance IT, riporta il cliente) | https://luciovacchi.it/perche-il-sito-non-mi-porta-clienti/ |

### 4.3 Consigli, checklist, swipe file e corsi già provati

| # | Frase | Lettura | Fonte |
|---|---|---|---|
| 26 | "I wish there were accompanying websites as examples for each point. I struggle a lot with the copywriting!" | Vorrei un esempio per ogni punto | https://www.reddit.com/r/SaaS/comments/10l191c/heres_my_monster_96point_landing_page/ |
| 27 | "Don't expect free advice on the internet that will help you solve this problem." | Il consiglio gratis non basta | https://www.reddit.com/r/marketing/comments/krx4o9/absolutely_no_idea_why_our_landingpage_is_not/ |
| 28 | "Then I thought it would be useless, because i don't know how well the various ads have done." | Lo swipe file non dice cosa ha venduto | https://www.reddit.com/r/copywriting/comments/blc4hl/whats_the_point_of_a_swipe_file_if_you_dont_know/ |
| 29 | "what's the point of even having a swipe file?" | A cosa serve, allora | stessa |
| 30 | "The issue with swipe files is everyone uses them, so they become generic" | Lo usano tutti, diventa generico | https://www.reddit.com/r/SaaS/comments/19505td/saas_marketers_do_you_use_swipefiles_which_ones/ |
| 31 | "I found them to be surface-level (this is as a semi-beginner) - their value wasn't worth the price." | Corsi CRO superficiali | https://www.reddit.com/r/DigitalMarketing/comments/10su1hl/any_courses_on_landing_page_optimization_cro_type/ |
| 32 | "It’s quite simple to A/B test this and know the true answer to your question. Let the data be your guide." | "Fai un test" come risposta standard | https://www.reddit.com/r/marketing/comments/ba3nb3/what_i_dont_understand_about_landing_pages/ |
| 33 | "A lot of newer startups simply don't have the traffic or data available to optimize like crazy." | Non ho traffico per testare | https://news.ycombinator.com/item?id=5836539 |
| 34 | "I’m seeing a lot of anecdotes, not a lot of research." | Tanti aneddoti, poca ricerca | https://news.ycombinator.com/item?id=35067972 |
| 35 | "Frasi come “soluzioni innovative”, “qualità al servizio del cliente” o “esperienza e professionalità” non aiutano l’utente a capire il valore concreto dell’offerta." | (freelance IT) | https://riccardowebdesign.it/perche-il-sito-non-converte/ |

### 4.4 Pagine tutte uguali, AI e "slop"

| # | Frase | Lettura | Fonte |
|---|---|---|---|
| 36 | "It's seems like all vibe coded landing pages looks the same" | Le pagine fatte con l'AI si somigliano tutte | https://news.ycombinator.com/item?id=47358907 |
| 37 | "These clearly vibe coded landing pages take away the trust for me" | Mi tolgono fiducia | https://news.ycombinator.com/item?id=50264218 |
| 38 | "Vibe-coded landing pages are an instant “no thanks” for me." | Chiudo subito | https://news.ycombinator.com/item?id=49834622 |
| 39 | "The overuse of blue and purple gradient fills on the landing page is a telltale sign of AI slop." | Il gradiente viola tradisce l'AI | https://news.ycombinator.com/item?id=48749396 |
| 40 | "We did use Claude Code to help build the landing page, which I believe is why it has that “template-ish” feel." | Fatta con l'agente, sa di template | https://news.ycombinator.com/item?id=44583472 |
| 41 | "The fix wasn't a better model, it was explicit instructions." | Servono istruzioni, non un modello migliore | https://news.ycombinator.com/item?id=49808555 |
| 42 | "But on the styling, there's just no good solution" | Sullo stile non c'è soluzione | https://news.ycombinator.com/item?id=49867397 |
| 43 | "Why do all new websites look the same?" | Perché si somigliano tutti | https://www.reddit.com/r/webdev/comments/17clmce/why_do_all_new_websites_look_the_same/ |
| 44 | "It sounds like the most generic, promise vomit, overused copy I've ever heard." | Il copy AI è generico | https://www.reddit.com/r/copywriting/comments/15g3gcz/ai_copy_sucks/ |

### 4.5 Frasi di riserva sull'obiezione al form email

Non contate nelle 44, ma utili per la FAQ:
- "the \"enter your email to download\" thing gives me weird marketing stuff vibes" — https://news.ycombinator.com/item?id=29624767
- "One click download to the full PDF - no 'enter your email' BS" — https://news.ycombinator.com/item?id=29893128

### 4.6 Temi, frequenza e intensità

| Tema | Frequenza | Intensità | Confidenza | Cosa implica |
|---|---|---|---|---|
| "Traffico sì, contatti no" (non so perché) | 14 frasi in banca, ricorre in quasi tutti i thread di richiesta d'aiuto | alta (numeri, "zero", "no idea") | alta | L'apertura parla di questo, con numeri in stile loro ("600 visite, 2 contatti") |
| Consigli generici e senza prova (checklist, swipe, corsi, "fai un test") | 10 frasi in banca | media | alta | Il meccanismo "ogni regola con la sua prova e il suo voto" risponde qui |
| Pagine tutte uguali e fatte con l'AI | 9 frasi in banca su oltre 15 commenti trovati, quasi tutti del 2026 | alta ("instant no thanks", "take away the trust") | alta | Angolo di attualità per S1 e S3 |
| Giustificare le scelte al cliente | 8 frasi in banca | media | media | Il voto come argomento da mostrare al cliente |
| Non ho traffico per testare | 2 frasi più l'obiezione in S2 | media | media | Il voto dice da quale regola partire quando non puoi testare |
| Diffidenza verso il form email | 2 frasi (riserva) | bassa | bassa | FAQ e micro-copy, non headline |

**Contraddizione da tenere presente:** il target chiede "data" e test ("Let the data be your guide"), ma la
maggior parte non ha traffico per testare. È lo spazio esatto della libreria: dove non puoi misurare, parti dalla
prova più forte che esiste. Va detto senza promettere che la regola vinca sulla pagina del lettore (AU-019).

---

## 5 · Cosa il target vuole vedere della ricerca

### 5.1 Cosa lo colpisce (in ordine)

1. **I miti smontati, con il numero originale.** Il bottone rosso, "gli utenti non scorrono", "niente spam", le 5
   stelle. Parlano alla frase 32 ("fai un test") e alla 34 ("aneddoti, poca ricerca"). È il blocco che tutti e
   quattro i segmenti leggono. Va in alto, subito dopo l'hero o al posto del "dato che apre".
2. **"Una tecnica su sette, nello studio, non ha una prova che regga"** (120 su 822). È la risposta diretta alla
   diffidenza verso i consigli. Formula esatta dal traduttore (BOARD).
3. **Un esempio vivo per ogni regola.** La richiesta esplicita della frase 26. La demo di un elemento con regola,
   prova e voto accanto vale più di qualsiasi numero.
4. **Dati piccoli e controintuitivi che può usare domani:** 4,5 stelle meglio di 5,0; "niente spam" −18,7% in un
   test; 57% del tempo nella prima schermata. Servono a S1 come argomento col cliente.
5. **Per S3: la skill che cita la scheda.** Un estratto reale di output dell'agente con gli ID. Il numero "6 skill"
   non lo colpisce, la prova sì.
6. **Per S4: i template in italiano e gli esempi reali con fonte** (150 e 189). Il numero conta meno di uno
   template aperto.

Numeri che contano: **1.935 fonti** (dà la scala in un colpo), **822 tecniche con voto**, **120 senza prova**,
**471 layout da copiare**, **47 elementi**. Bastano questi cinque. Il resto va nelle sezioni, non nei box.

### 5.2 Cosa lo annoia o lo allontana (dal report v1)

- **"Come è stato prodotto":** agenti in parallelo, validatori, Crossref, OpenAlex, Wayback. A S3 interessa una riga,
  agli altri niente. Tenerne una frase sola ("ogni dato ha la sua fonte, e chi non ce l'ha è segnato").
- **Costo e giorni di calcolo:** già esclusi dal direttore. Per S1 e S2 "fatto in 3 giorni con l'AI" sarebbe anche un
  argomento contro, visto quanto il target diffida del lavoro fatto con l'AI (frasi 36–40).
- **Codici interni:** FD, SP, ATF-… nei titoli, priorità di estrazione, stato delle fonti. Gli ID vanno nei link,
  non nel testo.
- **La sezione "Per il marketing"** del v1 (cosa possiamo dire, pubblici, asset): è interna, va tolta.
- **Il grafico rami × voti** completo: interessa a chi fa ricerca. Per il target basta la barra A/B/C/D con una riga
  di spiegazione per voto.
- **Le descrizioni delle skill in inglese copiate dai file:** illeggibili per S1 e S2. Riscriverle in una riga
  ciascuna.

### 5.3 Giudizio sulla lista delle fonti

**Lista consultabile: sì, ma secondaria e fuori dal percorso principale.**

- Perché sì: il target diffida dei consigli senza fonte (frasi 28, 34). La lista è la prova che le fonti esistono.
  Chi la apre è S3 o S4, e spesso è chi poi parla della libreria.
- Perché secondaria: nessuno dei thread chiede di leggere bibliografie. Chiedono esempi e risposte. 1.935 righe in
  mezzo alla pagina sono attrito prima del form.

**Forma consigliata** (d'accordo con la proposta del traduttore, 02-PROOF §4.3):
- **In pagina:** riga di nomi noti in testo (non loghi), contatore "1.935 fonti, 1.852 verificate", campo di ricerca
  con placeholder concreto ("Cerca un autore o un tema: Cialdini, checkout, headline") che mostra le prime 5 righe e
  il link "Vedi tutte le fonti".
- **Pagina fonti collegata:** ricerca, filtro Tipo (in parole semplici), filtro Area (persuasione, design, copy),
  cinque campi per riga (titolo, autore, anno, tipo, link), solo verificate di default.
- **I nomi da mettere in vetrina dipendono dal segmento** (risposta al traduttore in BOARD):
  - S4 riconosce i classici: Schwartz, Hopkins, Caples, Ogilvy, Sugarman, Halbert. Tornano identici nei thread di
    r/copywriting (https://www.reddit.com/r/copywriting/comments/ln05sw/what_copywriting_book_or_books_do_you_recommend/).
  - S2 e S3 riconoscono Cialdini (*Influence*, letto dai founder: https://news.ycombinator.com/item?id=42585565),
    Nielsen Norman Group e Baymard (citati come riferimento UX su HN: https://news.ycombinator.com/item?id=46203951,
    https://news.ycombinator.com/item?id=42574670), Kahneman.
  - S1 sta in mezzo: NN/g, Baymard, Cialdini, CXL (il corso CRO di riferimento nei thread).
  - Hormozi: non ho trovato prove di riconoscimento nelle fonti raccolte. Lo lascerei in seconda riga.
  - **Ordine consigliato per S1:** Cialdini, Nielsen Norman Group, Baymard, Kahneman, CXL, poi i classici del copy.

---

## 6 · Domande e note per gli altri ruoli

Scritte anche sulla bacheca.

- **[audience → copywriter]** Le tre risposte che hai chiesto:
  1. Il problema si chiama "non converte" (anche in italiano, nelle agenzie: "il sito non converte", "non arrivano
     contatti"). Il target non dice "tasso di conversione" quando parla di sé: dice numeri ("600 visite, 2
     contatti", "zero iscrizioni") e "non ho idea del perché".
  2. Le fonti di consigli le chiama checklist, swipe file, corsi CRO, "best practice", e il consiglio standard è
     "fai un test A/B". Le giudica generiche ("everyone uses them, so they become generic") e senza dati ("i don't
     know how well the various ads have done").
  3. Obiezione n. 1 al form email: "l'ennesima risorsa generica che non apro" (diffidenza verso il contenuto), prima
     ancora del timore per l'email. La diffidenza verso il form in sé è un segnale debole (2 fonti, HN).
- **[audience → architetto]** Obiezioni in ordine di frequenza per la FAQ: (1) "è l'ennesima checklist o swipe file
  generico"; (2) "una regola che ha vinto altrove non vale per la mia pagina, devo testare"; (3) "non ho traffico per
  testare"; (4) "il problema è il traffico o l'offerta, non la pagina"; (5) "le pagine verranno tutte uguali, o
  sembreranno fatte con l'AI"; (6) "cosa fai con la mia email"; (7) "devo saper programmare?". Il segmento agenti AI
  è **secondario** (il primario è S1, freelance e agenzie), ma la sezione skill pesa molto: metà del primario usa già
  un agente, e il dolore "pagine vibe coded" è il più intenso e il più recente della ricerca.
- **[audience → traduttore]** Nomi riconosciuti: vedi §5.3. Per una pagina scritta su S1: Cialdini, NN/g, Baymard,
  Kahneman, CXL in prima riga, i classici del copy (Schwartz, Hopkins, Caples, Ogilvy) in seconda. Hormozi senza prove.
- **[audience → copy chief]** In pagina posso suggerire l'angolo "pagine che non sembrano fatte con l'AI"? Il report
  v1 lo usa per S3 ("Pagine che non sembrano generate"). Io lo sconsiglio come promessa (fase 5, lo promettono tutte
  le skill concorrenti): meglio il meccanismo, "l'agente sceglie in base alle prove e cita la scheda". Confermi?
- **[audience → direttore]** La voce italiana spontanea è scarsa (vedi "Limiti" in testa al file). Jacopo ha accesso a gruppi o community
  italiane di freelance e agenzie (Facebook, Slack, Telegram, clienti) dove fare 5 domande o 5 brevi chiamate?
  `[DA RACCOGLIERE: 5–10 frasi di freelance e agenzie italiane su "landing che non converte", modo 3 della skill
  customer-research]`. Servirebbe anche a raccogliere le prime testimonianze.

STATO: FINITO
