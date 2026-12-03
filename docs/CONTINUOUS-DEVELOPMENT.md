# Sviluppo continuativo ELIX

Un solo integratore e pubblicatore: questa chat. Nessun incarico ad altre chat, vecchio checkout riattivato o nuova automazione.

## Priorità dell’utente

Dal 30 novembre 2026: aggiornamenti sostanziali nell’app intera, collegando farmaci, animazioni, teoria e news in consegne utilizzabili. Nessuna versione per piccoli intervalli di lettura. Home con novità comprensibili e accessi diretti. Distinguere identità, sintesi, profili PK, capitoli e strumenti. L’unico flusso continuativo è `segui-lo-sviluppo-di-pharma`; l’aggiornatore separato delle news resta sospeso.

## Ultima pubblicazione verificata

0.156.0, lotto `katp-secretagogues`, commit dcbaf6de35167daf9f4ad1d73be0f43056dbdc7a, PR 151. Ricevuta post-deploy del 3 dicembre 2026 alle 00:26 UTC: CI e deploy completati, 376 file online verificati, desktop/mobile, aggiornamento pubblico 155→156, offline e accessi storici verificati. La ricevuta `../../outputs/ELIX-latest-verification.json` prevale sui documenti preparatori del medesimo lotto/versione.

Totali pubblicati: 4.226 identità, 141 sintesi, 92 contesti PK, 552 campi, 42 bersagli, 67 capitoli (28 estesi/39 brevi), 15 notizie e 9 scenari cinema.

## Lotto in corso: renal-loop

Candidata 0.157.0, branch `codex/renal-loop`, base 0.156. Due nuove sintesi di bumetanide e torasemide per identità già esistenti, nessun nuovo PK. Torasemide e torsemide rimandano allo stesso record; la segnalazione veterinaria storica non indica esclusività e il documento umano HPRA resta identificato.

Un cinema originale di NKCC2 collega lume, cellula e interstizio. Sei fasi narrative e due contesti: trasporto conservato o blocco. Na⁺/K⁺-ATPasi basolaterale, stechiometria NKCC2, riciclo ROMK e via paracellulare Ca/Mg distinti. La barriera all’acqua del tratto ascendente spesso rimane invariata. Nessuna dose, previsione di diuresi o occupazione quantitativa.

Dieci sezioni originali e sei autoverifiche ampliano `diuretici-elettroliti`; le quattro sintesi precedenti sono conservate. Home, ricerca, schede, bersaglio e teoria sono collegati. Totali candidati: 143 sintesi, 10 scenari, 29 capitoli estesi/38 brevi. Identità, 92 PK, 42 bersagli, 67 capitoli e 15 notizie invariati; 84 fonti importate restano senza sintesi. La furosemide conserva la propria scheda e il proprio contesto PK. Nessun secondo lotto nel ciclo.

## Fonti e limiti

Registri `data/renal-loop-reading.json` e `data/renal-loop-review.json`. Originali verificati con SHA-256 e invariati. Nuova lettura completa del testo estratto di Katzung PDF 299–303 e 308–310 (stampa 279–283, 288–290) e Rang & Dale PDF 559–562 e 565–567: 15 pagine nuove dopo deduplicazione. Figure controllate su Katzung 300,302,303 e Rang 560,561,566: 6 pagine. Piccoli valori e curve storiche non validati né usati. Nessun libro intero dichiarato letto.

Collino I 2025–2026, Collino II 2026–2027 e Serpe I 2025–2026: inventario automatico mirato senza nuova pagina letta. Nessuna nuova lettura attribuita a D’Avolio. Le lacune dei corsi restano aperte; l’assenza di risultati nella ricerca automatica non prova l’assenza dell’argomento.

RCP umani HPRA: Burinex 1 mg, documento 05/01/2026 e revisione del testo dicembre 2024; Torasemide Azure 10 mg, documento 11/10/2024, autorizzato ma non commercializzato in Irlanda. Disponibilità italiana non verificata. Sezioni selezionate tracciate. NICE NG106: raccomandazione 1.9.1 datata 2003, sulla pagina aggiornata 03/09/2025; confronto mirato sul sollievo della congestione. Non lettura dell’intera linea guida né revisione clinica indipendente. ESC 2026 incontrata nella ricerca ma non accessibile, non dichiarata letta.

Conflitti esplicitati: frazione libera/filtrazione/secrezione, durata e potenza storiche, ototossicità, indicazioni storiche, date dei documenti e uso umano/veterinario. Nessun PDF, figura o trascrizione originale pubblicato.

## Verifica e prosecuzione

Prove private in `../../outputs/ELIX-renal-loop-2026-12-03/`. Verifica locale: 74 script dati; 96 stati del nuovo cinema su 8 configurazioni e 16 configurazioni delle schede; 288 stati del precedente KATP; 16 configurazioni del marchio. Verificati ricerca, sinonimi, collegamenti, tastiera, movimento effettivo, riduzione delle animazioni, arresto in pausa/cambio contesto/uscita, offline e aggiornamento reale 156→157 con preferiti, progressi e tema conservati. Confronto strutturale: 141 sintesi precedenti, 92 PK, tutti i bersagli, 66 altri capitoli, catalogo e news conservati.

Prima di dichiarare la pubblicazione: commit, CI sul commit esatto, deploy concluso, file e comportamento online e aggiornamento pubblico 156→157. Ricevuta ancora 0.156 fino alla verifica completa. Se incompleto riprendere questo lotto. Nel ciclo successivo scegliere un solo meccanismo ancora sintetico collegato a schede mancanti; intervalli di lettura da delimitare e deduplicare prima di iniziare. Visualizzazioni, altre sintesi e profili restano nel backlog.

News: 15 conservate, ultima rassegna 1 dicembre 2026, prossima 8 dicembre. La home distingue la nuova consegna dell’app dalla rassegna delle notizie.

## Vincoli

Conservare ELIX, stile Isoelettrica, testata centrata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, sources/, originali o sincronizzati. Separare inventario, estrazione, lettura, figure e revisione. Pubblicare solo sintesi e visualizzazioni originali. Fonti ufficiali aggiornate per affermazioni cliniche; lacune e conflitti espliciti. Ricevuta soltanto dopo deploy verificato.
