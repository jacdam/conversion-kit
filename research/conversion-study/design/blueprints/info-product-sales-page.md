# Blueprint · Info product / sales page (long-form e VSL)

**Obiettivo:** acquisto diretto (corso, programma, libro con spedizione) o application/call per high ticket.
**Traffico:** freddo da paid social e YouTube, caldo da email e webinar. **Scrutinio:** basso per front-end sotto
50 € (libro "gratis + spedizione", mini corso), alto per programmi da 500 € in su.

Regole di lunghezza: "più il prodotto è caro, più lunga dev'essere la sales page" (ClickFunnels, convenzione);
Conversion Rate Experts per Moz: pagina **6 volte più lunga** (ricalcata sul pitch di 5 minuti di un venditore)
**+52%** di vendite; per Crazy Egg pagina **20 volte più lunga** **+30%** (test multivariabili). Vedi
[page-structures.md](../rules/page-structures.md).

Esempi misurati ([examples/](../examples/README.md)):
- **DotComSecrets (Brunson):** eyebrow di autorità "International Bestseller With Over 300,000+ Copies" a Y 8;
  headline 105 px "Get This FREE Book"; VSL; rating "4.6 – 2,340 Amazon ratings" a Y 676; bottone **428×123** verde
  a Y 727 con due righe (azione + "You pay only $9.95 for shipping and handling"); **0 link di navigazione**.
- **Acquisition.com (Hormozi):** headline-domanda maiuscola, CTA pill viola 420×55, quattro contatori grandi subito sotto.

## Due varianti di ATF

### A · VSL page (front-end, traffico freddo)

```
Y 0   ┌──────────────────────────────────────────────────────────────────────────────┐
      │      EYEBROW 16px: "Bestseller internazionale · oltre 300.000 copie"         │  prova prima di tutto
Y 40  │      PRE-HEADLINE 22px corsivo: "Per consulenti che vogliono i primi 10 clienti"│
Y 80  │      HEADLINE 56–72px, centrata, max 3 righe, parola chiave evidenziata      │
      │      "Il metodo in 3 passi per riempire l'agenda senza pubblicità"           │
Y 300 │   ┌──────────────────────────────────────────────┐   ┌────────────────────┐   │
      │   │                                              │   │ ▓ mockup prodotto ▓│   │
      │   │        VIDEO 16:9 (720×405)                  │   │ ▓ libro/corso 3D  ▓│   │
      │   │        poster con volto + "▶ Guarda (7 min)" │   │ ★★★★★ 4,6 · 2.340  │   │
      │   │        audio: bottone "Attiva l'audio"       │   │ [■■■■■■■■■■■■■■■■] │   │
      │   │                                              │   │ [■ Voglio la mia  ■] │   │ 88–124px h
      │   └──────────────────────────────────────────────┘   │ [■ copia gratuita ■] │   │ 2 righe
      │                                                       │  Paghi solo 9,95€   │   │
Y 720 │                                                       │  di spedizione      │   │
      │                                                       │ 🔒 VISA MC PayPal   │   │
      │                                                       └────────────────────┘   │
Y 760 │  ⌄ "Ecco cosa scoprirai:" (peek dei bullet)                                   │
Y 900 └──────────────────────────────────────────────────────────────────────────────┘
```

Navigazione assente. Il bottone può comparire dopo un ritardo sincronizzato con il pitch del video (tecnica
diffusa nei funnel VSL; da testare contro il bottone sempre visibile: non abbiamo trovato dati pubblici).

### B · Long-form (programma, traffico caldo o freddo)

```
Y 0   ┌──────────────────────────────────────────────────────────────────────────────┐
      │ ⏱ Iscrizioni chiuse tra 2g 14h 06m · 37 posti rimasti     [■ Iscriviti ■]   │  top bar sticky 48px
Y 48  │ LOGO (nessun menu)                                                           │
Y 112 │  EYEBROW: PROGRAMMA DI 6 SETTIMANE · EDIZIONE GENNAIO                        │
Y 140 │  Headline 56px sinistra: risultato + tempo + obiezione                       │  ┌──────────────┐
      │  "Il tuo primo cliente da 3.000€ in 6 settimane,                             │  │ ▓ foto del   │
      │   anche se non hai ancora un pubblico"                                       │  │ ▓ creatore   │
Y 300 │  Sub 20px: per chi + meccanismo                                              │  │ ▓ con sguardo│
Y 376 │  ✓ 1.200 studenti  ✓ 4,9★ (412)  ✓ Garanzia 30 giorni                        │  │ ▓ verso testo│
Y 432 │  [■■■ Iscriviti a 497€ ■■■]  o 3 rate da 175€                                 │  └──────────────┘
Y 500 │  ┌──────────────────────────────────────────────────────────────┐            │
      │  │ ▓▓ "Ho chiuso 2 clienti alla settimana 4" — foto, Nome, ruolo│            │  testimonianza
Y 580 │  └──────────────────────────────────────────────────────────────┘            │
Y 620 │  Visto su: logo logo logo logo                                               │
Y 900 └──────────────────────────────────────────────────────────────────────────────┘
```

## ATF mobile (VSL)

```
Y 0   │ Bestseller · 300.000+ copie 13px│
Y 28  │ Headline 30px, centrata, 4 righe│
Y 196 │ ┌────────────────────────────┐  │
      │ │ VIDEO 16:9 (358×201)       │  │  poster con volto e durata
      │ └────────────────────────────┘  │
Y 410 │ ★★★★★ 4,6 · 2.340 recensioni    │
Y 440 │ [■■ Voglio la mia copia ■■]     │  72–88px, 2 righe, piena larghezza
      │ [■■ gratuita              ■■]   │
Y 528 │ Paghi solo 9,95€ di spedizione  │
Y 556 │ 🔒 VISA MC PayPal               │
      │ ...                             │
      │ ┌── sticky bottom ───────────┐  │
      │ │ [■ Voglio la mia copia ■]  │  │  dopo il primo scroll
```

## Sequenza della long-form (programma)

Basata sulla struttura del long-form di Ramit Sethi documentata da ClickFunnels (oltre 5.000 parole) e sul
modello Hook–Story–Offer di Brunson; i blocchi "valore" seguono le lezioni di *$100M Offers* (value equation,
bonus, garanzia, scarsità, nome). Vedi page-structures.md per le fonti.

| # | Sezione | Funzione | Specifiche di design |
|---|---|---|---|
| 1 | Hero | hook | sopra |
| 2 | Barra di prova | credibilità | numeri grandi: studenti, rating, anni |
| 3 | "Riconosci questa situazione?" | dolore | lista di 5–7 sintomi in prima persona, icona ✕ rossa |
| 4 | Storia del creatore | story, simpatia | foto vera (prima/dopo se pertinente), 300–600 parole, pull quote grandi ogni 150 parole |
| 5 | Il meccanismo | perché funziona quando il resto no | diagramma in 3 passi con nome proprietario |
| 6 | Testimonianze di risultato | probabilità percepita | 6–12 card con foto, numero in grassetto; 2–3 video |
| 7 | Cosa ottieni (value stack) | valore | elenco moduli + bonus, ogni riga con valore in € allineato a destra, totale barrato, prezzo reale grande ([pricing-tables.md](../rules/pricing-tables.md)) |
| 8 | Garanzia | inversione del rischio | badge/sigillo 120–160 px, titolo, 3 righe di condizioni, firma |
| 9 | Prezzo e piani | chiusura | 1 piano o 2 (unica soluzione vs rate); CTA grande; trust badge di pagamento |
| 10 | Per chi è / per chi non è | qualificazione | due colonne ✓ / ✕ |
| 11 | Scarsità reale | urgenza | countdown e posti residui accanto al prezzo ([urgency-scarcity-ui.md](../rules/urgency-scarcity-ui.md)) |
| 12 | FAQ | obiezioni | 8–12 domande, accordion |
| 13 | CTA finale + P.S. | ultima spinta | riepilogo del value stack in 3 righe, bottone, P.S. con la garanzia |

Ritmo: CTA dopo le sezioni 2, 6, 7, 9, 12, 13; top bar o bottom bar sticky con countdown.

## Componenti chiave

**Value stack.** Card bianca su sfondo del brand, larghezza 720 px; ogni riga: icona ✓, nome del modulo in
grassetto, descrizione 14 px, valore "(valore 297 €)" allineato a destra in grigio; separatore; riga totale
"Valore totale: 2.164 €" barrata; "Oggi: 497 €" 48–64 px nel colore d'azione; CTA subito sotto.

**Bottone a due righe.** Riga 1 = azione e beneficio (20–28 px, 700); riga 2 = costo o rassicurazione (13–16 px,
400, opacità 85%). Altezza 72–124 px, larghezza 100% del contenitore fino a 480 px. Vedi
[cta-buttons.md](../rules/cta-buttons.md).

## Varianti di test prioritarie
1. VSL con autoplay muto + sottotitoli vs poster click-to-play.
2. Bottone visibile subito vs dopo il momento dell'offerta nel video.
3. Prezzo nel bottone ("Iscriviti a 497 €") vs senza.
4. Value stack con valori in € vs solo elenco.
