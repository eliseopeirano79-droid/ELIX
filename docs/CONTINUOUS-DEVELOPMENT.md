# Sviluppo continuativo ELIX

Un solo integratore e pubblicatore: questa chat. Nessun incarico ad altre chat, vecchio checkout riattivato o nuova automazione. Sorgenti e file sincronizzati sono sola lettura.

## Priorità dell’utente

Aggiornamenti sostanziali nell’app intera: farmaci, animazioni, teoria e news in consegne utilizzabili. Nessuna versione per piccoli intervalli di lettura. Home con novità comprensibili e accessi diretti. Distinguere identità, nuove sintesi, ampliamenti di sintesi, profili PK, bersagli, capitoli e strumenti. L’unico flusso continuativo è `segui-lo-sviluppo-di-pharma`; l’aggiornatore separato delle news resta sospeso.

## Ultima pubblicazione verificata

0.158.0, lotto `gastric-secretion`, commit a1c3403348a1e3c3124ad0aaaa65292d19205a7d, PR153. Ricevuta post-deploy del 3 dicembre 2026: CI, deploy, 392 file online, desktop/mobile, aggiornamento pubblico 157→158, offline e accessi storici verificati. La ricevuta `../../outputs/ELIX-latest-verification.json` prevale sui documenti preparatori del medesimo lotto/versione.

Totali pubblicati: 4.226 identità, 144 sintesi, 92 contesti PK, 552 campi, 44 bersagli, 67 capitoli (30 estesi/37 brevi), 15 notizie e 11 scenari cinema.

## Lotto in corso: platelet-adp

Candidata 0.159.0, branch `codex/platelet-adp`, base 0.158. Due nuove sintesi per prasugrel CHEMBL1201772 e ticagrelor CHEMBL398435. Ampliamento di clopidogrel CHEMBL1771 con sintesi e PK precedenti conservati. Nessuna nuova identità o contesto PK.

Un nuovo profilo P2RY1 e un addendum a P2RY12. Cinema originale con sei fasi e quattro contesti: circuito senza blocco, clopidogrel, prasugrel, ticagrelor. Gq/calcio distinto da Gi/adenilato ciclasi/cAMP; fibrinogeno e integrina distinti da ADP. Attivazione dei profarmaci descritta nel percorso scritto; il legame reversibile non simula cessazione immediata dell’effetto. Il blocco lascia visibili gli altri rami e il potenziale residuo di aggregazione. Nessuna dose, occupazione, efficacia relativa o tempo clinico simulato.

Dieci sezioni originali e sei autoverifiche ampliano `antiaggreganti`; le quattro sezioni precedenti restano. Schede, cinema, bersagli, teoria e home collegati. Totali candidati: 146 sintesi, 45 bersagli, 12 scenari, 31 capitoli estesi/36 brevi. Identità, 92 PK, 67 capitoli e 15 notizie invariati; 83 documenti importati ancora senza sintesi. Nessun secondo lotto nel ciclo.

## Fonti e limiti

Registri `data/platelet-adp-reading.json` e `data/platelet-adp-review.json`. Originali verificati con SHA-256 e invariati. Nuova lettura completa del testo estratto di Katzung PDF694–695,708–709 (stampa674–675,688–689), Rang & Dale PDF477–481 (stampa non mappata): nove pagine. Cinque slide Collino II PDF358–362 lette nel rendering, perché prive quasi interamente di testo estraibile. Otto pagine controllate visivamente: Katzung695, Rang478/480, Collino358–362. Deduplicazione tramite SHA originali e registri precedenti; nessuna pagina selezionata già conteggiata. Nessuna lettura di libri o corsi interi.

Collino II: frontespizio conferma docente, A.A.2026–27 e pacchetto “Definitivo – solo lezioni”; distinto dalle sbobine narrative. Serpe I e Collino I: inventario automatico mirato senza nuova pagina letta. Nessuna nuova lettura attribuita a D’Avolio o altri libri. Figure delle slide non equivalgono a lettura diretta dei lavori citati.

RCP EMA correnti Brilique, Efient e Plavix: download del 3 dicembre, sezioni selezionate tracciate. Data HTTP distinta dalla revisione clinica del testo. Confronto limitato: testo ufficiale indicizzato del punto5 delle Essential Messages ESC2023 (PDF diretto403) e comunicato ACC/AHA2025 sulla linea guida ACS. Linee guida integrali e scientific statement ACC2026 non letti. Pagine dirette IUPHAR richiedono login. Disponibilità italiana non verificata; nessuna revisione clinica indipendente.

Conflitti esplicitati: ADP/adenosina, ticagrelor/tienopiridine, clopidogrel e generalizzazioni sui PPI, genetica, irreversibilità, sintesi proteica delle piastrine e tabella ticlopidina. Nessun PDF, figura o trascrizione originale pubblicato.

## Verifica e prosecuzione

Prove private in `../../outputs/ELIX-platelet-adp-2026-12-03/`. Controlli dati, conservazione strutturale, desktop/mobile, ricerca, collegamenti, tastiera, movimento effettivo, riduzione delle animazioni, arresto in pausa/cambio contesto/uscita, offline e aggiornamento reale 158→159. Le verifiche eseguite e quelle ancora pendenti sono distinte nel checkpoint.

Prima di dichiarare la pubblicazione: commit, CI sul commit esatto, deploy concluso, file e comportamento online e aggiornamento pubblico 158→159. Ricevuta ancora 0.158 fino alla verifica completa. Se incompleto riprendere questo lotto. Nel ciclo successivo scegliere un solo percorso ancora sintetico, delimitando e deduplicando prima l’intervallo di lettura. News: 15 conservate, ultima rassegna 1 dicembre 2026, prossima 8 dicembre. La home distingue consegna dell’app e rassegna delle notizie.

## Vincoli

Conservare ELIX, stile Isoelettrica, testata centrata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, sources/, originali o sincronizzati. Separare inventario, estrazione, lettura, figure e revisione. Pubblicare solo sintesi e visualizzazioni originali. Fonti ufficiali aggiornate per affermazioni cliniche; lacune e conflitti espliciti. Ricevuta soltanto dopo deploy verificato.
