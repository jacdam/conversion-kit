# Esempi reali: misure above the fold

Rilevazione del 14 novembre 2026 (sessione del periodo Black Friday: molte pagine mostrano offerte stagionali).
Strumento: Playwright (Chromium). Desktop 1440×900 (viewport intero, senza chrome del browser). Mobile 390×844 con
user agent iPhone/Safari, `isMobile`, DPR 2. Cookie banner accettati o rimossi via script prima dello scatto, dove
possibile (AG1 mobile resta coperto dal banner: è un dato anche questo). Le pagine geolocalizzate mostrano la
versione IT/EU (Booking, Shopify, Airbnb, AG1, Amazon con avviso "non spedibile in Italia").

Misure automatiche per ogni pagina (script in sessione, non nel repo):
- **Schermate**: altezza documento / altezza viewport.
- **Copertura media**: % del viewport occupata da img/video/svg/canvas ≥ 60 px (sovrapposizioni contate più volte, tetto 100%).
- **Parole ATF**: parole visibili nel primo viewport.
- **Posizione Y**: distanza dal bordo superiore del viewport, in px CSS.

Le misure sono **osservazioni** di una singola visita, non dati di performance. Non sappiamo il tasso di conversione
di nessuna di queste pagine: valgono come anatomia di aziende che testano molto (Booking, Amazon, HubSpot, Shopify)
o di funnel noti (ClickFunnels, Brunson, Noom, Hormozi), non come prova di efficacia.

## Tabella riassuntiva

| Pagina | Tipo | Vista | Schermate | Media % | Parole ATF | H1 (size, Y) | CTA primaria (dimensioni, Y, colore) | Prova sociale ATF |
|---|---|---|---|---|---|---|---|---|
| Booking.com home | marketplace, task | 1440 | 5,2 | 3 | 135 | 48 px, Y 188 | Search box a Y 392; bottone "Cerca" blu pieno | "Oltre 300 milioni di recensioni", "2 milioni di strutture" a Y 651 |
| Booking.com home | | 390 | 4,9 | 7 | 90 | 24 px, Y 140 | form a 3 campi da Y 228, "Cerca" a Y 398 | 4 benefit (paga in struttura, cancellazione gratuita) da Y 515 |
| Amazon PDP (AirPods Pro 2) | e-commerce | 1440 | 15,3 | 14 | 269 | titolo 24 px, Y 281 | buy box a destra | ★ 4.6 (47.177) a Y 432 |
| Amazon PDP | | 390 | 12,5 | 20 | 44 | titolo 14 px, Y 295 | sotto la galleria (fuori ATF) | ★ 4.6 (47.177) a Y 378, sopra l'immagine |
| AG1 home | DTC | 1440 | 14,6 | 100 | 136 | offerta 72 px, Y 378 | "Shop Now" 141×60, Y 615, verde #46DE46, pill | top bar verde 34 px con offerta |
| AG1 home | | 390 | 16,1 | 100 | 170 | 32 px, Y 419 | "Shop Now" 342×44 (full width), Y 594 | — (banner cookie copre metà schermo) |
| AG1 shop | DTC | 1440 | 3,5 | 20 | 141 | 96 px "All Products" | card prodotto, prezzo "From €87 /mo" a Y 882 (al limite della fold) | — |
| Ridge home | DTC | 1440 | 5,9 | 100 | 104 | 66 px condensato, Y 431 | "UP TO 49% OFF" 180×42, Y 577 | top bar: "99-DAY RISK-FREE TRIAL", "LIFETIME GUARANTEE" |
| Ridge home | | 390 | 7,2 | 100 | 59 | 52 px, Y 368 | 180×42, Y 576 | top bar con offerta e prova |
| Gymshark home | DTC | 1440 | 7,4 | 86 | 253 | 48 px/800, Y 176 | bottoni bianchi rettangolari (r 0) su foto | rating "star" nel footer di card |
| HubSpot home | SaaS | 1440 | 7,4 | 43 | 15 | 65 px serif light, Y 254 | "Get started free" 220×68, Y 538, arancio #FF4800 + "Get a demo" ghost | nessuna |
| HubSpot home | | 390 | 11,5 | 0 | 6 | 40 px, Y 158 | "Get a demo" 294×68 Y 645 + secondaria Y 729 (al limite) | nessuna |
| Notion home | SaaS | 1440 | 5,3 | 55 | 43 | 96 px, Y 188 | "Get Notion free" 156×38, Y 458, blu #0075DE + "Request a demo" tinta chiara | logo bar "The most ambitious companies run on Notion" (mobile Y 557) |
| Notion home | | 390 | 4,7 | 0 | 44 | 42 px, Y 176 | 280×38 Y 401 (sotto i 44 px consigliati) | logo bar Y 557 |
| Shopify home (IT) | SaaS | 1440 | 11,6 | 100 | 59 | 96 px, Y 296 | "Inizia gratis" 150×56 pill bianca, Y 661 + "Vedi piani" | nessuna ATF |
| Linear home | SaaS | 1440 | 11,1 | 45 | 99 | 64 px, Y 242 | nessuna CTA piena nel hero, solo "Sign up" 73×32 in nav | UI di prodotto come visual |
| Calendly home | SaaS PLG | 1440 | 12,6 | 100 | 143 | 72 px, Y 188 | "Sign up with Google" 224×50 + "Microsoft" 242×50, Y 453 | — |
| Calendly home | | 390 | 21,6 | 89 | 135 | 40 px, Y 112 | SSO Google Y 370, Microsoft Y 432 | — |
| ClickFunnels home | SaaS info | 1440 | 1* | 8 | 28 | 80 px, Y 237 | campo email + "Get Started" 140×48 arancio #FEB95F, Y 510 | — |
| ClickFunnels home | | 390 | 1* | 0 | 26 | 24,8 px, Y 196 | email Y 359 + bottone full width 330×48 Y 403 | — |
| Acquisition.com (Hormozi) | servizi/info | 1440 | 3,8 | 19 | 60 | 50 px maiuscolo, Y 221 | "I'M READY TO SCALE" 420×55, Y 457, viola #6F00FF, pill | 4 contatori a Y 639: 10,000 Businesses Advised · 81 NPS · 97.1% Retention · 12,000 Participants |
| Acquisition.com | | 390 | 5,9 | 26 | 31 | 50 px, Y 188 | 360×50 full width, Y 551 | contatori sotto la fold |
| Acquisition.com/training | lead magnet | 1440 | 2,8 | 12 | 170 | "FREE ADVANCED TRAINING" 46 px | 5 card corso 220×522, Y 389 | — |
| DotComSecrets (Brunson) | info, libro gratis + S&H | 1440 | 1* | 76 | 32 | "Get This FREE Book" 105 px, Y 107 | "Get Your Free Copy Now" **428×123**, Y 727, verde #00B00A, con sub "You pay only $9.95 for shipping" | "International Bestseller With Over 300,000+ Copies" (Y 8) + "4.6 – 2,340 Amazon ratings" (Y 676) |
| DotComSecrets | | 390 | 1* | 19 | 18 | headline 32 px, Y 252 | VSL sopra al bottone | rating Y 490 |
| Noom | quiz funnel | 1440 | 1* | 41 | 21 | — | "Continue" 476×60, Y 534, corallo #FB513B, pill | — |
| Noom | | 390 | 1* | 64 | 12 | — | "Continue" 340×60, Y 456 | — |
| Liquid Death | DTC brand | 1440 | 4,4 | 79 | 40 | 60 px, Y 442 | — | "43 M" (follower) |
| Airbnb home | marketplace | 1440 | 2,7 | 43 | 213 | — | search pill | — |

\* `1` schermata = la pagina carica i contenuti successivi in modo lazy o via SPA/VSL; l'altezza reale è maggiore.

## Pattern osservati

### 1. Le aziende che testano di più hanno ATF densi e funzionali
- **Booking** (≈ 25.000 test/anno secondo HBR 2020) a 1440 mette in 900 px: nav di prodotto, H1, sub, form di ricerca
  completo (destinazione, date, ospiti, "Cerca"), checkbox "Viaggio per lavoro", 4 blocchi benefit/prova
  (**paga in struttura**, **cancellazione gratuita**, **300 milioni di recensioni**, **assistenza**) e l'inizio
  della sezione offerte. Il visual è quasi assente (3% di copertura): **il form è l'hero**. Su mobile il form
  inizia a Y 228 e il bottone è a Y 398, cioè nella metà alta.
- **Amazon PDP** mobile mette **il rating sopra la foto** (Y 378) e il titolo a 14 px: la prova sociale precede
  il prodotto. Sono 12–15 schermate di pagina.
- **Acquisition.com** (Hormozi): domanda-headline in maiuscolo, una riga di autorità con un numero
  ("portfolio over $250m+"), CTA pill viola 420×55 centrata, poi **4 contatori grandi (40 px)** subito sotto
  (Y 639 a 1440): businesses advised, NPS, retention, partecipanti. Prova quantitativa nella prima schermata.

### 2. I funnel di direct response massimizzano il bottone
- **DotComSecrets**: il bottone è 428×123 px (circa 5 volte un bottone SaaS), verde, con due righe: azione
  ("Get Your Free Copy Now") + micro-copy di costo ("You pay only $9.95 for shipping and handling"). La prova
  ("300,000+ copies", "4.6 – 2,340 Amazon ratings") sta sopra e attorno. Nessuna navigazione (0 link nav).
- **ClickFunnels**: email inline + bottone attaccato al campo (radius solo a destra: `0 8px 8px 0`), micro-copy
  "Start for free today." sopra, "Not ready to get started? Learn More" sotto come uscita secondaria a bassa
  enfasi. Form a un campo nel primo viewport anche su mobile (Y 359).
- **Noom**: zero navigazione, zero parole superflue (12 parole su mobile), un solo bottone "Continue" largo
  340×60. Il primo passo del quiz è l'hero.

### 3. Il SaaS "brand" sacrifica densità e prova
- **HubSpot** mobile: 6 parole nel primo viewport, nessuna immagine, nessuna prova; CTA a Y 645 e la secondaria a
  Y 729 (sul fondo). **Notion** mobile: bottoni alti 38 px (sotto la soglia di 44 px); logo bar a Y 557.
  **Linear**: nessuna CTA piena nel hero, solo "Sign up" 73×32 in nav. Sono marchi con domanda già esistente
  (traffico che arriva cercando il nome): **non sono un modello per chi deve convincere uno sconosciuto**.
- Pattern ricorrente: **coppia di CTA** primaria piena + secondaria "demo" ghost o tinta (HubSpot, Notion,
  Shopify "Vedi piani"). Calendly sostituisce la CTA con **due bottoni SSO** (Google/Microsoft): la registrazione
  è l'azione stessa.

### 4. DTC: offerta e rischio invertito nella top bar
- **Ridge**: top bar con offerta ("UP TO 49% OFF") + inversione del rischio ("99-DAY RISK-FREE TRIAL",
  "LIFETIME GUARANTEE"). Headline condensata 66 px su foto a tutto schermo; CTA piccola (180×42).
- **AG1**: top bar verde piena (offerta) + headline-offerta 72 px ("3 months of AG1 for €168") + CTA pill verde
  60 px dello stesso colore della top bar. Colore del brand = colore dell'azione.
- **Gymshark**: foto a tutto campo (86%), bottoni bianchi rettangolari sopra la foto: alto contrasto per
  inversione (bianco su scuro), non per colore.

### 5. Problemi visti (da non copiare)
- **Banner cookie** che coprono il 50% del primo viewport mobile (AG1): il primo impatto è privacy, non offerta.
- **Bottoni sotto i 44 px** su mobile (Notion 38 px, Ridge 42 px).
- **CTA secondaria al bordo della fold** (HubSpot mobile Y 729 su 844): visibile a metà, invita a scrollare via.
- **Hero a tutta altezza senza "peek"** della sezione successiva (Shopify, Ridge): rischio di falso fondo
  (NN/g, *Illusion of completeness*).

## File
Ogni pagina ha due PNG: `<slug>-1440.png` e `<slug>-390.png`. Elenco: acquisition, ag1, ag1-pdp, airbnb,
amazon-pdp, booking, brunson-dcs, calendly, clickfunnels, gymshark, hormozi-100m, hubspot, linear, liquiddeath,
noom, notion, ridge, shopify.
