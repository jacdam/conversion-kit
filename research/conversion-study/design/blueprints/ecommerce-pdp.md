# Blueprint · Product page e-commerce / DTC

**Obiettivo:** aggiunta al carrello → acquisto. **Traffico:** paid social (freddo), ricerca (caldo), email (molto
caldo). **Scrutinio:** basso-medio sotto i 100 €, medio-alto sopra. **Base di evidenza:** Baymard (4.400+ sessioni
di test, 344 siti, 110+ linee guida PDP). Solo il **48%** dei siti desktop e il **38%** dei mobile ha una UX di
product page "decente" o "buona" (Baymard 2026).

Dati che guidano il layout:
- il **56%** degli utenti, arrivato su una PDP, inizia esplorando le immagini; il **42%** cerca di capire la
  dimensione del prodotto dalle immagini (Baymard);
- carrello abbandonato in media al **70,22%** (50 studi); prima causa: **costi extra troppo alti, 40%**; poi
  consegna lenta 20%, sfiducia nella carta 19%, account obbligatorio 18%, costo totale non visibile prima 12%
  (Baymard);
- tab orizzontali per le sezioni: da evitare (usate dal 29% dei siti, i contenuti vengono persi); meglio sezioni
  espanse con indice sticky su desktop e sezioni collassate verticali su mobile (Baymard);
- sticky add-to-cart: +7,9% ordini su desktop; su mobile +5,2% se apre un drawer, nessun effetto significativo
  se fa solo scorrere (Growth Rock, vedi [cta-buttons.md](../rules/cta-buttons.md)).

## ATF desktop (1440×900, buy box entro Y 640)

```
Y 0   ┌──────────────────────────────────────────────────────────────────────────────┐
      │ Top bar 36px: Spedizione gratuita sopra 50€ · Reso 60 giorni · 4,8★ 12.400  │  (RR, SP)
Y 36  │ LOGO   Shop  Bestseller  Come funziona  Recensioni        🔍  👤  🛒(2)      │  nav 64
Y 100 │ Home › Portafogli › Slim                                    breadcrumb 13px  │
Y 128 ├──────────────────────────────────┬───────────────────────────────────────────┤
      │ ┌──┐ ┌────────────────────────┐  │ ★★★★★ 4,8 · 12.400 recensioni  (link)    │ Y 136
      │ │▓▓│ │                        │  │ Portafoglio Slim in alluminio  32px       │ Y 164
      │ ├──┤ │   ▓▓▓▓ IMMAGINE ▓▓▓▓   │  │ "Fino a 12 carte. RFID. Garanzia a vita." │ Y 210 sub 17px
      │ │▓▓│ │   PRINCIPALE 1:1       │  │ 79 €   ~~99 €~~  −20%                     │ Y 250 prezzo 28px
      │ ├──┤ │   (in scala, in mano)  │  │ o 3 rate da 26,33 € senza interessi 13px  │
      │ │▓▓│ │                        │  │ Colore:  (●)(○)(○)(○)  swatch 40px        │ Y 312
      │ ├──┤ │   ◀ 1/8 ▶   ⤢ zoom    │  │ Bundle: [ 1 ] [■ 2 −15% ■] [ 3 −25% ]     │ Y 372  bottoni, non select
      │ │▶ │ │                        │  │ [■■■■■ Aggiungi al carrello – 79 € ■■■■■] │ Y 440  56–60px h, 100% colonna
      │ └──┘ └────────────────────────┘  │ [  Paga con  Apple Pay  ]                │ Y 508  express
      │  thumb 72px, il 5° è un video   │ ✓ Spedito domani se ordini entro 3h 12m   │ Y 572  (SC)
      │                                  │ ✓ Reso gratuito 60 giorni · Garanzia a vita│ Y 596  (RR)
      │                                  │ 🔒 Pagamento sicuro  VISA MC AMEX PP       │ Y 620
Y 660 ├──────────────────────────────────┴───────────────────────────────────────────┤
      │ ⌄ Highlights: 4 icone con beneficio misurabile (peek)                         │
Y 900 └──────────────────────────────────────────────────────────────────────────────┘
```

Griglia: galleria 7 colonne (≈ 56%), buy box 5 colonne (≈ 44%), gap 48 px. La buy box resta sticky mentre la
galleria scorre (desktop).

| # | Elemento | Specifica | Regole |
|---|---|---|---|
| 1 | Galleria con immagine in scala e immagine indossata/in mano | 6–10 immagini, la prima con il prodotto in mano o in contesto, zoom, almeno un video breve | [imagery-color-type.md](../rules/imagery-color-type.md) |
| 2 | Rating sopra il titolo, cliccabile alle recensioni | stelle 16–18 px, numero recensioni sempre visibile | [social-proof-ui.md](../rules/social-proof-ui.md) |
| 3 | Prezzo con ancora barrata e rate | prezzo 26–32 px, ancora 16 px grigia barrata, badge sconto | [pricing-tables.md](../rules/pricing-tables.md) |
| 4 | Varianti come bottoni/swatch | mai `<select>` per taglia e colore (il 57% dei siti non usa bottoni per le taglie, Baymard) | [forms-checkout.md](../rules/forms-checkout.md) |
| 5 | Add to cart con prezzo nel testo | larghezza piena della colonna, 56–60 px, colore d'azione esclusivo | cta-buttons.md |
| 6 | Pagamento express | sotto l'add to cart, peso secondario | forms-checkout.md |
| 7 | Consegna con orario limite, reso, garanzia | 3 righe con spunta, 14 px | [urgency-scarcity-ui.md](../rules/urgency-scarcity-ui.md) |
| 8 | Costo totale stimato vicino al bottone | "Spedizione gratuita" o costo esatto; il 67% dei siti non lo mostra (Baymard) | forms-checkout.md |

## ATF mobile (390×844)

```
Y 0   ┌────────────────────────────────┐
      │ Spedizione gratuita · Reso 60gg│ 32
Y 32  │ ☰  LOGO              🔍  🛒(2) │ 56
Y 88  │ ┌────────────────────────────┐ │
      │ │                            │ │
      │ │  IMMAGINE 1:1 swipe        │ │  390×390, indicatore ● ○ ○ ○ ○
      │ │  (prodotto in mano)        │ │
      │ └────────────────────────────┘ │
Y 486 │ ★★★★★ 4,8 · 12.400 recensioni  │
Y 512 │ Portafoglio Slim alluminio 22px│
Y 544 │ 79 €  ~~99 €~~  −20%  · 3 rate │
Y 584 │ (●)(○)(○)(○)  colore           │
Y 632 │ [■■ Aggiungi al carrello ■■]   │ 52px  ← entro la viewport utile 664
Y 696 │ ✓ Spedito domani · reso 60 gg  │
      │ ...                            │
      │ ┌──── sticky bar (dopo il ───┐ │  appare quando il bottone principale esce dal viewport
      │ │ 79 € ★4,8 [■ Aggiungi ■]   │ │  64px, apre drawer varianti se non scelte
      └────────────────────────────────┘
```

Su mobile l'immagine va ridotta a 1:1 (non 4:5) per far stare prezzo e bottone nel viewport utile di 664 px.

## Sequenza della pagina

| # | Sezione | Specifiche |
|---|---|---|
| 1 | Buy box + galleria | ATF |
| 2 | Highlights (4 benefici) | icone semplici + numero ("12 carte", "6 mm", "RFID"); Baymard: strutturare la descrizione per highlights (il 78% dei siti non lo fa) |
| 3 | Social proof visivo | UGC: griglia foto clienti 2×4 con stelle; "Visto su" se vero |
| 4 | Come funziona / prova d'uso | video 30–60 s con poster, o sequenza 3 passi |
| 5 | Confronto | "Noi vs portafoglio tradizionale" o vs concorrente: tabella 5–7 righe, colonna propria evidenziata |
| 6 | Dettagli prodotto | sezioni espanse (desktop) con indice sticky; collassate (mobile); no tab orizzontali |
| 7 | Garanzia e reso | badge grande + 2 righe di condizioni; link alla policy (il 15% ha abbandonato un ordine nell'ultimo trimestre per una policy di reso insoddisfacente, Baymard, n = 1.026) |
| 8 | Recensioni | distribuzione per stelle, filtri, foto, recensioni negative visibili ([social-proof-ui.md](../rules/social-proof-ui.md)) |
| 9 | FAQ | 6–8 domande, spedizione, misure, materiali |
| 10 | Cross-sell / bundle | "Spesso acquistati insieme", con prezzo del bundle |
| 11 | CTA finale | ripetizione della buy box compatta |

## Varianti di test prioritarie
1. Sticky add to cart mobile che apre un drawer.
2. Bundle come bottoni con sconto progressivo vs solo quantità.
3. Prima immagine in mano/in contesto vs packshot su fondo bianco.
4. Data di consegna con countdown dell'orario limite vs solo "spedizione rapida".
