# Audit · velasca.com

**Oggetto:** home dello storefront US (lang `en-US`) di Velasca, e-commerce DTC di scarpe e abbigliamento artigianale made in Italy. **Obiettivo della pagina:** portare il visitatore nel catalogo e verso l'acquisto. **Base:** fatti misurati il 20/11/2026 su mobile 390×664 e desktop 1366×768 (vedi appendice) + schede del conversion study (ID · voto evidenza A–D). Non ho visto gli screenshot: dove serve l'occhio lo dichiaro.

Premessa di metodo: Velasca è un brand con estetica forte. Hero fotografico senza testo, niente sconti in home, palette sobria sono scelte di brand legittime e non le tratto come errori. L'audit separa queste scelte dalle occasioni di conversione perse, che sono di altra natura.

## Verdetto

**Problema n.1: la home non contiene una sola prova.** In tutti i dati estratti — heading, CTA, testo dei primi 3 schermi, su entrambi i viewport — non compaiono recensioni, stelle, rating di terze parti, numeri di clienti, menzioni stampa. Per un e-commerce la social proof quantitativa è la leva con l'evidenza più solida del catalogo (playbook e-commerce §3.1; SP-017 · A). Un first-time visitor US che non conosce il brand deve fidarsi solo delle foto.

Aggravante misurabile: l'unica value proposition testuale della pagina, l'H1 **"ARTISANAL CRAFTMANSHIP Made in Italy"**, (a) sta a y≈3962 su mobile, cioè alla **sesta schermata** su dieci, e (b) contiene un refuso ("CRAFT~~S~~MANSHIP"), presente identico su mobile e desktop. Un refuso nell'unico claim di qualità artigianale è un effetto corno da manuale (FD-019 · B).

**Voto: C.** Fondamenta solide — LCP sotto i 2 s, CTA primaria sopra la fold su entrambi i device, percorsi di catalogo chiari, barra "Duties are on us!" che disinnesca subito l'obiezione dazi per il mercato US. Ma la pagina chiede fiducia senza darne prova, seppellisce la propria ragion d'essere a metà pagina e spreca la cattura email. Non è una D perché nulla ostacola attivamente chi è già convinto; non è una B perché per il traffico freddo mancano due dei tre pilastri (prova e promessa visibile).

## Le 3 leve

1. **Mettere una prova quantitativa in home, vicino alla CTA dell'hero.** Widget Trustpilot/Google con media + numero recensioni accanto a "DISCOVER ALL PRODUCTS" e ripetuto nel blocco "Let's keep in touch". Perché: SP-046 · C (stelle vicino a titolo e CTA), SP-062 · C (rating aggregati di terze parti), sorretti da SP-017 · A (meta-analisi: il volume di recensioni conta quanto la media). Per un brand premium, il rating di terze parti è prova senza sembrare promozione (compatibile con FD-020 · C: per il lusso meglio segnali di qualità che di popolarità). Dove: hero (entrambi i viewport) e sezione newsletter.

2. **Portare la value proposition nella prima schermata e correggere il refuso.** Oggi screen 1 mobile contiene solo: barra USP, voci di menu, "DISCOVER ALL PRODUCTS". Nessuna headline. La regola ATF-002 (design/above-the-fold, evidenza FORTE: NN/g, 57% del tempo di visione nella prima schermata) chiede un blocco value proposition autosufficiente sopra la fold; CP-015 · C chiede una riga che dica cos'è, per chi, perché diverso. Non serve rinunciare all'hero fotografico: una riga sovrapposta o immediatamente sotto ("Artisanal craftsmanship. Made in Italy." — scritto giusto) basta. Il refuso va corretto oggi, a costo zero (FD-019 · B). Dove: hero mobile e desktop + sezione H1 a y≈3900.

3. **Dare un motivo alla newsletter.** Il form (1 campo email, y≈5621 mobile) ha come promessa solo "Let's keep in touch": nessun incentivo o beneficio esplicito nei testi estratti (se esiste un micro-testo sotto, da verificare a occhio). RC-005 · C: la cattura del primo contatto funziona con un incentivo chiaro (sconto primo ordine o, più coerente col brand, accesso anticipato a drop e collezioni — la pagina già spinge "FALL/WINTER", "ARCHIVE"); RE-019 · D in alternativa (spedizione come dono). Igiene tecnica dal rule-set forms-checkout FC-004: oggi il campo ha `label` vuota, solo placeholder "Enter your email", e `autocomplete` nullo — aggiungere label visibile e `autocomplete="email"`. Dove: sezione "Let's keep in touch" (entrambi i viewport) ed eventuale popup, con timing ≥ 6–15 s (RC-002 · C).

## Lettura sezione per sezione

**Hero.** CTA "DISCOVER ALL PRODUCTS" a y457 mobile (fold 664) e y625 desktop (fold 768): dentro il budget ATF-001 mobile, al limite su desktop. Immagine hero mobile con `alt=""`. Manca qualunque testo di promessa (leva 2). La barra "Duties are on us! No extra charges at delivery" è un ottimo pre-emption dell'obiezione costi per il mercato US (AF-041 · C) — da tenere.

**Prova.** Assente in tutta la pagina (leva 1). La storia del brand ("ARTISANAL CRAFTMANSHIP Made in Italy", poi "COME VISIT US / In store") è prova qualitativa giusta per un DTC (EM-008 · D: gli store fisici sono un segnale di solidità raro online) ma arriva tardi e senza numeri.

**Offerta.** Coerente col posizionamento: nessun prezzo né sconto in home. Scelta di brand legittima, non un difetto: il playbook e-commerce colloca prezzo/ancora sulla pagina prodotto, non in home. Il carosello collezioni però espone 9 CTA alla stessa y con duplicati ("FALL/WINTER '25" ×2, "F/W '26 IN TUSCANY" ×2): rumore senza gerarchia, da verificare a occhio se il carosello li renda distinguibili.

**Obiezioni.** Dazi: gestiti (barra). Reso/spedizione: nessuna menzione nei dati estratti della home — per scarpe comprate online il reso è l'obiezione principe (RR-011 · A: leniency della politica di reso; AU-040 · C: policy visibile). Una riga "Free returns within X days" nella barra o nel footer alto costerebbe poco. Taglie/fit: non affrontato in home (accettabile, è materia da PDP).

**CTA.** Gerarchia chiara: una primaria per schermata, tile di categoria grandi (502–581 px di altezza, ottimi target touch). Su mobile manca una CTA fissa (`fixed: false` ovunque) su una pagina di 6672 px: chi è in fondo deve risalire ~10 schermate. Su desktop la nav fissa compensa.

**Form newsletter.** Vedi leva 3: headline generica, campo senza label né autocomplete, nessun incentivo nei testi estratti, posizione a ~84% della pagina.

**Mobile.** Pagina più lunga del desktop (6672 vs 6590 px) con viewport un quinto: ~10 schermate di scroll. LCP 1908 ms: buono. Heading structure invertita (H3 a y1101, H1 a y3962): irrilevante per l'utente, non ottimale per SEO/accessibilità. Nessun elemento fisso di supporto allo scroll.

## Appendice: fatti misurati

| Fatto | Mobile 390×664 | Desktop 1366×768 |
|---|---|---|
| Title | "Velasca \| Italian style, made to last" | idem |
| Meta description | "Men's shoes and clothing, artisanal quality and timeless style. Online and in store." | idem |
| Lang | en-US | en-US |
| Altezza pagina | 6672 px (~10,0 schermate) | 6590 px (~8,6 schermate) |
| Load / LCP | 2717 ms / 1908 ms | 2699 ms / 1772 ms |
| CTA primaria hero | "DISCOVER ALL PRODUCTS", y457, 300×38 | y625, 300×38 |
| H1 | "ARTISANAL CRAFTMANSHIP Made in Italy", y3962 | y3884 |
| Primo heading della pagina | H3 "SHOES", y1101 | H3 "SHOES", y1388 |
| Testo screen 1 | skip-link, widget accessibilità, barra "Duties are on us! No extra charges at delivery", voci nav, "DISCOVER ALL PRODUCTS" | come mobile + nav completa, "United States", "Join the community", telefono/WhatsApp |
| Screen 2–3 | "SHOES" / "CLOTHING" | "SHOES \| CLOTHING \| ACCESSORIES" / carosello 9 collezioni + "Get inspired" |
| Immagini ATF | 390×570 `alt=""`; 366×458 alt descrittivo (loafers) | 1366×753 `alt=""` |
| Form | 1 campo: `type=email`, label vuota, placeholder "Enter your email", `autocomplete` nullo, y5621 | idem, y5958 |
| CTA fisse | nessuna | 7 voci nav fisse a y142 |
| Carosello collezioni | 9 CTA a y2434, con "FALL/WINTER '25" e "F/W '26 IN TUSCANY" duplicate | 9 CTA a y1782, stessi duplicati |
| Occorrenze di recensioni/stelle/prezzi nei dati estratti | 0 | 0 |

## Limiti di questo audit

- **Solo home, solo fatti estratti.** Non ho visto screenshot né navigato PDP, carrello o checkout: l'assenza di un elemento nei dati (es. micro-copy sotto il form, badge grafici, contenuto del carosello) non ne prova l'assenza visiva — i punti segnalati come "da verificare a occhio" vanno controllati.
- **Nessun dato di analytics.** Senza conversion rate, sorgenti di traffico e drop-off, i problemi individuati sono ipotesi ordinate per evidenza delle schede, non diagnosi confermate. Le leve 1–3 andrebbero validate con A/B test (mai con lift attesi dichiarati a priori).
- **Storefront US in inglese**: il sito italiano può differire.
- **Schede a evidenza C/D** (SP-046, SP-062, RC-005, RE-019, EM-008) sono best practice o dati practitioner, non studi replicati: trattarle come test prioritari, non come certezze.
