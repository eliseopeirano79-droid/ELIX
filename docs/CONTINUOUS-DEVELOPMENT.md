# Sviluppo continuativo ELIX

Un solo integratore e pubblicatore: questa chat. Nessun incarico ad altre chat, vecchio checkout riattivato o nuova automazione.

## Priorità dell’utente

Dal 30 novembre 2026: aggiornamenti sostanziali nell’app intera, collegando farmaci, animazioni, teoria e news in consegne utilizzabili. Nessuna versione per piccoli intervalli di lettura. Home con novità comprensibili e accessi diretti. Distinguere identità, nuove sintesi, ampliamenti di sintesi, profili PK, bersagli, capitoli e strumenti. L’unico flusso continuativo è `segui-lo-sviluppo-di-pharma`; l’aggiornatore separato delle news resta sospeso.

## Ultima pubblicazione verificata

0.157.0, lotto `renal-loop`, commit 018054d9475594cb6965f6ecba658e36d59faf35, PR 152. Ricevuta post-deploy del 3 dicembre 2026 alle 01:36 UTC: CI e deploy completati, 384 file online verificati, desktop/mobile, aggiornamento pubblico 156→157, offline e accessi storici verificati. La ricevuta `../../outputs/ELIX-latest-verification.json` prevale sui documenti preparatori del medesimo lotto/versione.

Totali pubblicati: 4.226 identità, 143 sintesi, 92 contesti PK, 552 campi, 42 bersagli, 67 capitoli (29 estesi/38 brevi), 15 notizie e 10 scenari cinema.

## Lotto in corso: gastric-secretion

Candidata 0.158.0, branch `codex/gastric-secretion`, base 0.157. Una nuova sintesi per famotidina CHEMBL902; un ampliamento di omeprazolo CHEMBL1503. La verifica del registro completo ha corretto l’ipotesi iniziale di due sintesi nuove: omeprazolo aveva già sintesi USA e PK, entrambe conservate. L’addendum Sandoz UK resta distinto. Nessuna nuova identità o PK; esomeprazolo non è deduplicato come sinonimo di omeprazolo.

Due nuovi profili: HRH2 e pompa gastrica ATP4A/ATP4B. Un cinema originale con sei fasi e tre contesti confronta circuito senza blocco, antagonismo H₂ e inibizione della pompa. Con famotidina si attenua il ramo cAMP e resta visibile il calcio; con omeprazolo sono presenti i segnali a monte ma cambia l’effettore. Assorbimento, distribuzione e attivazione canalicolare distinti. Nessun pH, dose, occupazione o efficacia comparativa numerica.

Dieci sezioni originali e sei autoverifiche ampliano `acidita-gastrica`; le quattro sintesi precedenti restano. Home, ricerca, schede, bersagli e teoria collegati. Totali candidati: 144 sintesi, 44 bersagli, 11 scenari, 30 capitoli estesi/37 brevi. Identità, 92 PK, 67 capitoli e 15 notizie invariati; 83 documenti importati restano senza sintesi. Nessun secondo lotto nel ciclo.

## Fonti e limiti

Registri `data/gastric-secretion-reading.json` e `data/gastric-secretion-review.json`. Originali verificati con SHA-256 e invariati. Nuova lettura completa del testo estratto di Katzung PDF 1250–1257 (stampa 1230–1237), Rang & Dale PDF 576–583 (stampa non mappata), Serpe I PDF 306,307,315,319–323 (slide 304,305,313,317–321): 24 pagine dopo deduplicazione. Controllo visivo: Katzung1251,1256; Rang576,578; Serpe306,319,320, per 7 pagine. Nessuna lettura di libri o corsi interi. La figura Katzung ripetuta nel frontespizio non è conteggiata due volte.

Serpe: docente confermata nel frontespizio; anno 2025–2026 attribuito dal nome del file autorizzato. La figura Goodman & Gilman nella slide non equivale a lettura diretta di quel libro. Collino I/II: inventario automatico mirato senza nuova pagina letta; nessuna lettura attribuita a D’Avolio o sbobine.

RCP Famotidine Amdipharm HPRA luglio 2026; Omeprazole Sandoz emc pagina 04/11/2026, revisione testo 02/06/2026. Sezioni selezionate tracciate. NICE CG184: pagina aggiornata 18/10/2019, raccomandazioni 1.4.2,1.5.1,1.6.2–1.6.9 lette con date proprie. Nessuna disponibilità italiana verificata né revisione clinica indipendente. IUPHAR restituisce login; NCBI accesso diretto con verifica browser, soli metadati identificativi dai risultati primari indicizzati.

Conflitti esplicitati: sulfonamide/sulfenamide, canalicoli erroneamente chiamati biliari, contributo diretto della gastrina, percentuali storiche divergenti, interazioni e formulazioni, indicazioni datate. Nessun PDF, figura o trascrizione originale pubblicato.

## Verifica e prosecuzione

Prove private in `../../outputs/ELIX-gastric-secretion-2026-12-03/`. Controlli dati, conservazione strutturale, desktop/mobile, ricerca, collegamenti, tastiera, movimento effettivo, riduzione delle animazioni, arresto in pausa/cambio contesto/uscita, offline e aggiornamento reale 157→158. Le verifiche eseguite e quelle ancora pendenti sono distinte nel checkpoint.

Prima di dichiarare la pubblicazione: commit, CI sul commit esatto, deploy concluso, file e comportamento online e aggiornamento pubblico 157→158. Ricevuta ancora 0.157 fino alla verifica completa. Se incompleto riprendere questo lotto. Nel ciclo successivo scegliere un solo percorso ancora sintetico, delimitando e deduplicando prima l’intervallo di lettura. News: 15 conservate, ultima rassegna 1 dicembre 2026, prossima 8 dicembre. La home distingue la consegna dell’app dalla rassegna delle notizie.

## Vincoli

Conservare ELIX, stile Isoelettrica, testata centrata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, sources/, originali o sincronizzati. Separare inventario, estrazione, lettura, figure e revisione. Pubblicare solo sintesi e visualizzazioni originali. Fonti ufficiali aggiornate per affermazioni cliniche; lacune e conflitti espliciti. Ricevuta soltanto dopo deploy verificato.
