# Sviluppo continuativo ELIX

Un solo integratore e pubblicatore: questa chat. Nessun incarico ad altre chat, vecchio checkout riattivato o nuova automazione.

## Priorità dell’utente

Dal 30 novembre 2026: aggiornamenti sostanziali nell’app intera, collegando farmaci, animazioni, teoria e news in consegne utilizzabili. Nessuna versione per piccoli intervalli di lettura. Home con novità comprensibili e accessi diretti. Distinguere identità, sintesi, profili PK, capitoli e strumenti. L’unico flusso continuativo è `segui-lo-sviluppo-di-pharma`; l’aggiornatore separato delle news resta sospeso.

## Ultima pubblicazione verificata

0.153.0, lotto `thyroid-synthesis`, commit de9660be00c6eed16fb987ac777297428bba8644, PR148. Ricevuta post-deploy 02/12/2026 21:07UTC: CI e deploy completati, 353 file online verificati, desktop/mobile, aggiornamento pubblico 152→153, offline e accessi storici verificati. La ricevuta `../../outputs/ELIX-latest-verification.json` prevale sui documenti preparatori del medesimo lotto/versione.

Totali pubblicati: 4.226 identità, 134 sintesi, 92 contesti PK, 552 campi, 39 bersagli, 67 capitoli (27 estesi/40 brevi), 15 notizie, 6 scenari cinema. La 0.153 ha aggiunto tre sintesi, un profilo PTU, TPO e un laboratorio tiroideo; nessuna nuova identità o notizia.

## Lotto in corso: insulin-signaling

Candidata 0.154.0, branch `codex/insulin-signaling`, base 0.153. Tre identità già presenti acquistano sintesi: insulina umana, lispro e glargine. Un nuovo profilo INSR; cinema originale in sei passaggi, dal legame al traffico di GLUT4 e al trasporto del glucosio. Comandi di avvio, pausa, velocità e selezione diretta; tastiera, riduzione del movimento e arresto su pagina nascosta o cambio percorso.

Tre sezioni e tre autoverifiche aggiunte al capitolo RTK, conservando 18 sezioni e 8 domande precedenti. Collegamenti home→cinema→farmaci→bersaglio→teoria e archivio delle consegne. Nessuna nuova identità, profilo PK, notizia o capitolo. Totali candidati: 137 sintesi, 40 bersagli, 7 scenari; 92 contesti PK e 552 campi conservati.

## Fonti e limiti

Registri `data/insulin-signaling-reading.json` e `data/insulin-signaling-review.json`. Katzung IX italiana 2014, originale XII 2012: PDF 856–862, stampate 836–842, testo dell’intervallo letto; figure controllate a 857–858. Sette pagine locali uniche dopo deduplicazione dei registri; nessun libro/corso dichiarato letto integralmente. Altri libri e lezioni restano nel precedente registro RTK, senza nuova lettura attribuita. DAB141–145: testo automatico esaminato,141 solo immagine; figure non controllate e nessuna integrazione in questo lotto.

EMA: primi SmPC Actrapid, Humalog 100 unità/ml soluzione e Lantus 100 unità/ml; sezioni/passaggi selezionati. Date di revisione non confermate, consultazione 02/12/2026. Reactome: descrizione del percorso umano INSR. Non disponibilità italiana, conversione di dose o revisione clinica indipendente. IRS distinto da una chinasi; PI3K è una chinasi lipidica, GLUT4 è un trasportatore diverso dal recettore. Il cinema è limitato a muscolo/adipocita, non simula fegato, insulino-resistenza o glicemia. Glargine e metabolita M1 distinti. Nessun parametro PK numerico inferito dalla durata d’azione.

## Verifica e prosecuzione

Prove private in `../../outputs/ELIX-insulin-signaling-2026-12-02/`. Controlli locali: 71 script dati, 48 stati del cinema su 8 configurazioni desktop/mobile e 24 configurazioni delle schede, 40 combinazioni del precedente laboratorio RTK, 96 stati del cinema nicotinico, 16 configurazioni del marchio. Offline e aggiornamento reale dei file 153→154 controllati; preferiti, progressi e tema conservati. 134 sintesi, 92 profili PK, 39 bersagli, catalogo, news e parte precedente del capitolo preservati.

Prima di dichiarare la pubblicazione: commit, CI sul commit esatto, deploy concluso, file e comportamento online e aggiornamento pubblico 153→154. La ricevuta resta 0.153 fino a verifica completa. Se incompleto riprendere questo lotto; nessun secondo lotto nel ciclo.

News: 15 conservate, ultima rassegna 01/12/2026, prossima 08/12/2026. Non spacciare una nuova versione dell’app per una nuova rassegna. Dopo la consegna scegliere una lacuna sostanziale verificata, senza assegnare nuovi numeri a inventari o piccole letture.

## Vincoli

Conservare ELIX, stile Isoelettrica, testata centrata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, sources/, originali o sincronizzati. Deduplicare e separare inventario, estrazione, lettura, figure e revisione. Pubblicare solo sintesi e visualizzazioni originali. Fonti ufficiali aggiornate per affermazioni cliniche; lacune e conflitti espliciti. Ricevuta soltanto dopo deploy verificato.
