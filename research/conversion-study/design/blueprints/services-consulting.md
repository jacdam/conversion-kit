# Blueprint · Servizi B2B, consulenza, agenzia

**Obiettivo:** call di scoperta prenotata (Calendly/Cal.com incorporato) o form di qualificazione.
**Traffico tipico:** referral, LinkedIn, ricerca del nome, ricerca di categoria ("consulente pricing SaaS"),
campagne a pagamento. **Scrutinio:** alto (ticket da migliaia di euro, rischio reputazionale per chi compra).
**Conseguenze:** pagina lunga, CTA nell'ATF che porta all'ancora del booking, prova quantitativa nel primo
schermo, form/calendario dopo i casi studio, CTA ripetuta ogni 1–2 schermate (ATF-007, ATF-012;
[page-structures.md](../rules/page-structures.md)).

Wynter (sondaggio su 100 CMO B2B SaaS): il **100%** visita il sito del fornitore prima di decidere e "se non riesco a
collegare la loro soluzione al mio problema solo dal sito, salto la demo". Il sito è una pagina di **validazione**
per compratori già informati: chiarezza del problema risolto, differenza, prova, prezzo o almeno logica di prezzo.

## ATF desktop (1440×900, contenuto entro Y 620 per reggere 1366×768)

```
Y 0   ┌──────────────────────────────────────────────────────────────────────────────┐
      │ Top bar 36px: "3 posti per Q1 · prossima disponibilità 12 gennaio"  →        │  (opzionale, US)
Y 36  ├──────────────────────────────────────────────────────────────────────────────┤
      │ LOGO        Metodo  Casi  Prezzi  Chi sono            [■ Prenota la call ■] │  nav 64px
Y 100 ├──────────────────────────────────────────────────────────────────────────────┤
      │                                                                              │
Y 148 │  EYEBROW 13px MAIUSC.: PRICING PER SAAS B2B DA 1 A 20 M€ ARR                 │
Y 176 │  Headline 56px / 1.05, max 2 righe, 14–20 parole        ┌──────────────────┐ │
      │  "Alza l'ARPA del 15–30% senza perdere                   │ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │ │
      │   clienti, in 8 settimane"                               │ ▓ foto vera del ▓ │ │
Y 316 │  Sub 20px / 1.45, 2 righe, 60–70 caratteri per riga      │ ▓ consulente che▓ │ │
      │  "Analisi, nuovi piani e rollout con il tuo team.        │ ▓ guarda verso  ▓ │ │
      │   Lavoro su 4 clienti alla volta."                       │ ▓ la headline   ▓ │ │
Y 392 │  ✓ Diagnosi in 10 giorni   ✓ Test su clienti reali       │ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │ │
      │  ✓ Prezzo fisso, a progetto                              │ ┌──────────────┐ │ │
Y 460 │  [■■ Prenota una call di 30 min ■■]  Vedi i casi →       │ │ +27% ARPA    │ │ │
      │   56px h · min 280px w                                   │ │ Nome, ruolo, │ │ │
Y 524 │  🔒 Gratuita · senza impegno · risposta entro 24h  13px  │ │ logo azienda │ │ │
Y 560 │  ★★★★★ 4,9 su Google (38)   ·  logo logo logo logo logo  │ └──────────────┘ │ │
      │                                                          └──────────────────┘ │
Y 640 │ ────────────────────────────────────────────────────────────────────────────  │
Y 680 │  ⌄ "Il problema: il 70% dei SaaS non ritocca i prezzi da 2 anni"  (peek, ATF-006)│  ← solo se il dato è vero e citato
Y 900 └──────────────────────────────────────────────────────────────────────────────┘
```

| # | Elemento | Posizione | Dimensione / stile | Priorità | Regole |
|---|---|---|---|---|---|
| 1 | Headline con risultato, tempo, nicchia | sinistra, Y 176 | 48–60 px, peso 600–700, 2 righe | 1 | ATF-002, ATF-004, ATF-005 |
| 2 | CTA primaria piena | sotto i bullet, Y ~460 | 56 px h, ≥ 280 px w, colore d'azione esclusivo | 2 | [cta-buttons.md](../rules/cta-buttons.md) |
| 3 | Micro-copy anti-ansia sotto la CTA | 8–12 px sotto | 13–14 px, grigio scuro ≥ 4,5:1 | 3 | cta-buttons.md |
| 4 | Card risultato (numero + persona) sovrapposta alla foto | basso destra del visual | 24–32 px per il numero | 3 | [social-proof-ui.md](../rules/social-proof-ui.md) |
| 5 | Riga di prova (rating + 5 loghi) | Y ~560 | loghi 24 px h, grigio 70% | 4 | ATF-008 |
| 6 | Sub e 3 bullet | sotto la headline | 20 px / 17 px | 4 | ATF-002 |
| 7 | Foto del consulente con sguardo verso la headline | destra, 45% larghezza | ritratto ambientato, non stock | 5 | ATF-009, [visual-hierarchy-attention.md](../rules/visual-hierarchy-attention.md) |
| 8 | Eyebrow di nicchia | sopra la headline | 12–13 px maiuscolo, tracking +6% | 6 | ATF-011 |
| 9 | Top bar di scarsità (posti, disponibilità) | Y 0 | 32–40 px, contrasto pieno | opzionale | [urgency-scarcity-ui.md](../rules/urgency-scarcity-ui.md) |
| 10 | CTA secondaria testuale ("Vedi i casi") | a destra della primaria | link con freccia, peso visivo basso | 7 | cta-buttons.md |

## ATF mobile (390×844, contenuto essenziale entro Y 600)

```
Y 0   ┌────────────────────────────────┐
      │ Top bar 32px: 3 posti per Q1   │
Y 32  │ LOGO                    ☰      │  header 56px (nav nascosta; CTA nel bottom bar)
Y 88  │ EYEBROW 12px                   │
Y 112 │ Headline 34px / 1.08, 3–4 righe│
      │ "Alza l'ARPA del 15–30%        │
      │  senza perdere clienti,        │
      │  in 8 settimane"               │
Y 268 │ Sub 17px, 3 righe              │
Y 352 │ ✓ Diagnosi in 10 giorni        │
      │ ✓ Prezzo fisso                 │
Y 412 │ [■■ Prenota una call ■■] 52px  │  larghezza piena − 32px
Y 472 │ 🔒 Gratuita · risposta in 24h  │
Y 504 │ ★★★★★ 4,9 Google (38)          │
Y 536 │ ┌────────────────────────────┐ │
      │ │ ▓ foto  "+27% ARPA in 9    │ │  card risultato con mini ritratto 56px
      │ │ ▓       settimane" — Nome  │ │
Y 640 │ └────────────────────────────┘ │  ← peek
      │ ...                            │
Y 780 │ ┌──────── bottom bar ────────┐ │  sticky dopo 1 schermata di scroll
      │ │ [■ Prenota la call ■] [☎]  │ │  64px + safe area
      └────────────────────────────────┘
```

Ordine su mobile: eyebrow → headline → sub → bullet (max 2) → CTA → micro-copy → rating → card risultato → foto
(scende sotto, o diventa il mini ritratto della card). Il visual grande non deve precedere la CTA
([mobile.md](../rules/mobile.md)).

## Sequenza della pagina

| # | Sezione | Funzione | Specifiche |
|---|---|---|---|
| 1 | Hero (sopra) | promessa + prova + azione | vedi ATF |
| 2 | Logo bar "Hanno lavorato con me" | autorità rapida | 5–8 loghi, 1 riga, grigio; se pochi clienti noti, sostituire con 3 numeri di risultato |
| 3 | Problema con dati | far riconoscere il costo dell'inazione | 3 colonne "sintomo → costo"; un dato vero con fonte |
| 4 | Metodo in 3–4 passi | ridurre l'incertezza su cosa succede dopo il sì | timeline orizzontale numerata, durata per passo, deliverable per passo |
| 5 | Casi studio (2–3) | prova specifica | card grande: logo, situazione, intervento, **numero prima/dopo**, citazione con foto e ruolo; CTA dopo ogni 2 casi |
| 6 | Per chi è / per chi non è | qualificazione e identità | due colonne, ✓ e ✕, 4–5 righe ciascuna |
| 7 | Offerta e prezzi | ancorare il valore | 2–3 pacchetti a prezzo fisso o "da"; il pacchetto centrale evidenziato; garanzia accanto al prezzo ([pricing-tables.md](../rules/pricing-tables.md)) |
| 8 | Chi sono | simpatia e autorità | foto vera, 120–180 parole, 3 credenziali verificabili, firma |
| 9 | Testimonianze (wall o 6 card) | prova quantitativa | card con foto, nome, ruolo, azienda, risultato in grassetto |
| 10 | FAQ (6–8) | gestire le obiezioni | prezzo, tempi, coinvolgimento del team, garanzia, cosa succede nella call |
| 11 | Booking incorporato | conversione | calendario inline (non link esterno), 3 campi di qualificazione max, micro-copy su cosa succede nella call |
| 12 | Footer con contatti reali | credibilità | indirizzo, P.IVA, email, telefono (Stanford, [first-impression-aesthetics.md](../rules/first-impression-aesthetics.md) FI-005) |

Ritmo: CTA ripetuta dopo le sezioni 4, 5, 7, 9 e nel booking finale. Bottom bar sticky su mobile.

## Componenti chiave

**Card caso studio.** 2 colonne desktop (testo 60% / immagine o grafico 40%), padding 40 px, numero risultato
48–64 px nel colore d'accento secondario (non quello dei bottoni), etichetta "prima → dopo" 14 px,
citazione 18 px corsivo o in serif, ritratto 64 px circolare, nome + ruolo + logo. Un caso per riga, mai carosello.

**Booking.** Container largo 960 px, a sinistra 3 promesse ("30 minuti", "ricevi una diagnosi scritta", "nessuna
proposta se non posso aiutarti"), a destra il calendario incorporato. Prima del calendario al massimo 3 campi
(nome, email aziendale, fatturato o ARR in select). Vedi [forms-checkout.md](../rules/forms-checkout.md).

**Pacchetti.** Card con prezzo "da 6.000 €" 40 px, durata, 5 deliverable, CTA per card. Il pacchetto intermedio è
più alto di 16–24 px, ha bordo 2 px nel colore d'azione e badge "Il più scelto" (solo se vero).

## Prime varianti di test

1. CTA "Prenota una call di 30 min" vs "Ricevi la diagnosi gratuita" (call to value).
2. Card risultato nel hero vs logo bar nel hero.
3. Prezzi visibili vs "su richiesta" (l'obiezione del prezzo emerge comunque nella call).
4. Calendario incorporato in fondo vs calendario in modale da ogni CTA.

## Checklist rapida
Vedi [checklist.md](../checklist.md), sezioni ATF, CTA, prova, form, mobile.
