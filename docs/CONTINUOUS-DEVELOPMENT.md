# Sviluppo continuativo ELIX

Un solo integratore e pubblicatore: questa chat. Nessun incarico ad altre chat, vecchio checkout riattivato o nuova automazione.

## Priorità dell’utente

Dal30novembre2026: aggiornamenti sostanziali nell’app intera, collegando farmaci, animazioni, teoria e news in consegne utilizzabili. Nessuna versione per piccoli intervalli di lettura. Home con novità comprensibili e accessi diretti. Distinguere identità, sintesi, profili PK, capitoli e strumenti. L’unico flusso continuativo è `segui-lo-sviluppo-di-pharma`; l’aggiornatore separato delle news resta sospeso.

## Ultima pubblicazione verificata

0.154.0, lotto `insulin-signaling`, commit b3909aa78768e08b9a335b543f3e170ca18398c2, PR149. Ricevuta post-deploy02/12/2026 22:10UTC: CI e deploy completati,360file online verificati, desktop/mobile, aggiornamento pubblico153→154, offline e accessi storici verificati. La ricevuta `../../outputs/ELIX-latest-verification.json` prevale sui documenti preparatori del medesimo lotto/versione.

Totali pubblicati:4.226identità,137sintesi,92contestiPK,552campi,40bersagli,67capitoli(27estesi/40brevi),15notizie,7scenari cinema. La0.154 ha aggiunto tre sintesi di insuline, INSR, un cinema e tre sezioni RTK; nessuna nuova identità, profiloPK o notizia.

## Lotto in corso: incretin-secretion

Candidata0.155.0, branch `codex/incretin-secretion`, base0.154. Una sintesi nuova per dulaglutide, identità già presente. Due sintesi esistenti, semaglutide e tirzepatide, ampliate con addendaUE separati dai contestiUSA; tutti i92profiliPK conservati. Nuovo profiloGLP1R e cinema originale: sei passaggi, due livelli qualitativi di stimolo del glucosio e presenza/assenza del segnaleGLP1. Quattro contesti distinguono risposta al glucosio e amplificazione; basso stimolo non significa secrezione basale nulla né rischio nullo di ipoglicemia. RamoGIPR esplicitamente escluso.

Otto sezioni originali(1.487parole) e sei autoverifiche ampliano `metabolismo-diabetico`; quattro sezioni introduttive precedenti conservate. Totale12sezioni e1.617parole: approfondimento sulle incretine, altre classi ancora introduttive. Home→cinema→farmaci→bersaglio→teoria e precedenteINSR collegati. Nessuna nuova identità, profiloPK, notizia o capitolo. Totali candidati:138sintesi,41bersagli,8scenari,67capitoli(28estesi/39brevi);86fonti importate ancora senza sintesi.

## Fonti e limiti

Registri `data/incretin-secretion-reading.json` e `data/incretin-secretion-review.json`. Originali verificati conSHA-256 e invariati. Katzung IX italiana2014, originaleXII2012: testoPDF854–856,875–876, con856riutilizzata dal lotto precedente; figura856 controllata ora. Rang&Dale VIII italiana2016, originale2015: testoPDF596–598,602–603,611–612; figura597 controllata. CollinoII2026–2027, compilazione definitiva canaleD: testo e figure426,469–471,488–490. NumerazionePDF distinta da stampa. Deduplicazione su hash e liste di pagine nei registri pubblici e privati; copie di vecchie release escluse dal conteggio. Nessun libro/corso dichiarato letto interamente; altre figure dei libri non controllate. Nessuna nuova lettura attribuita a FarmacoI, D’Avolio o Serpe.

EMA: primoSmPC di Trulicity, Ozempic e Mounjaro, sezioni4.1,4.3,4.4,4.5 e prefisso5.1 prima degli studi di efficacia; consultazione02/12/2026. Reactome: descrizione del percorso umanoGLP1. NotaAIFA suVictoza esaminata per selezione, senza aggiungere liraglutide né contare una nuova notizia. Non verifica della disponibilità italiana, confronto completo delle linee guida o revisione clinica indipendente. GIP eGLP1 non equiparati; dati animali non presentati come rigenerazione pancreatica umana; retinopatia eNAION distinte; istruzioniUE/USA sulle interazioni non uniformate.

## Verifica e prosecuzione

Prove private in `../../outputs/ELIX-incretin-secretion-2026-12-02/`. Controlli locali:72script dati,192stati del cinema su8configurazioni desktop/mobile e24configurazioni delle schede,48stati del precedente cinema insulinico,16configurazioni del marchio. Offline, ricerca e collegamenti verificati. Aggiornamento reale dei file154→155 controllato con preferiti, progressi e tema conservati.137sintesi precedenti conservate salvo i due addenda dichiarati,92PK,40bersagli, catalogo, news e66altri capitoli invariati.

Prima di dichiarare la pubblicazione: commit, CI sul commit esatto, deploy concluso, file e comportamento online e aggiornamento pubblico154→155. Ricevuta ancora0.154 fino alla verifica completa. Se incompleto riprendere questo lotto; nessun secondo lotto nel ciclo. Prossimo intervallo: completare verifica editoriale/tecnica del lotto; per un futuro lottoKATP/sulfoniluree prima deduplicare e delimitare le fonti, senza pagine già dichiarate lette.

News:15conservate, ultima rassegna01/12/2026, prossima08/12/2026. Non confondere una versione dell’app con una rassegna. Conservare archivio e fonti.

## Vincoli

ConservareELIX, stileIsoelettrica, testata centrata, logo trasparente, firma, dati locali e accessi/PHARMA/e/eli/. Non modificareISOELETTRICA,sources/,originali o sincronizzati. Separare inventario, estrazione, lettura, figure e revisione. Pubblicare solo sintesi e visualizzazioni originali. Fonti ufficiali aggiornate per affermazioni cliniche; lacune e conflitti espliciti. Ricevuta soltanto dopo deploy verificato.
