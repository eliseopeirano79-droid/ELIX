# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedente precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione.

## Lotto corrente

`cephalosporin-pathways`, candidato 0.143.0: tre nuove sintesi su identità già esistenti (cefalexina, cefuroxima axetil, cefiderocol), due contesti PK con dodici campi, un laboratorio animato con due percorsi e sei condizioni. Il laboratorio distingue ingresso nell’organismo, attivazione del profarmaco, ingresso sideroforo nel batterio, idrolisi e PBP modificate. Tre nuove sezioni e quattro domande ampliano il capitolo della parete:27 sezioni,30 domande,7.335 parole. La home espone il percorso e conserva news e laboratori precedenti.

Totali candidati:4.226 identità,115 sintesi,74 contesti PK e444 campi,37 bersagli,67 capitoli (27 estesi,40 brevi),13 news. Nessuna nuova identità, bersaglio, notizia o capitolo. Parentali, sali e profarmaci restano distinti; i dati sistemici di cefuroxima non diventano dati del profarmaco axetil.

Ultima pubblicazione verificata:0.142.0, commit `d7053c80c52f7982e7f000ee1213dc080db04d7a`, PR137, ricevuta del30novembre alle20:47UTC. Il precedente documento preparatorio è superato da quella ricevuta, con CI, deploy e funzionamento online verificati. Le13 news già pubblicate non vengono ricontate.

## Letture e limiti

Registro `data/ceph-pathways-reading.json`: cinque nuove pagine DAB91–95 lette integralmente e controllate visivamente; pagina92 contiene testo in immagine letto visivamente. FII-B PDF39/stampa38 resta parziale: letto il testo narrativo e ispezionate le figure, valori della tabella posologica non verificati integralmente. La matrice inferiore duplica DAB92. Katzung PDF915–916/stampa895–896 e Rang PDF958 già letti sono riutilizzati senza nuova copertura. Nessun libro o corso dichiarato interamente letto.

Riconciliati spettro universale attribuito a cefiderocol, classi generazionali, intervalli PK estesi all’intera classe e attività sugli anaerobi generalizzata alla seconda generazione. Fonti ufficiali: sezioni selezionate SmPC UK Flynn cefalexina e Sandoz cefuroxima, RCP europeo Fetcroja aggiornato21luglio2026, domanda5.3 IDSA30luglio2026. Non riesaminati intera guida o studi sottostanti. Nessuna nuova posologia, breakpoint o disponibilità italiana verificati. Modello qualitativo originale, senza stime di concentrazione o previsione terapeutica. Revisione editoriale del singolo integratore; revisione clinica indipendente aperta.

## Verifiche e continuità

Superati60 controlli di dati e contenuti, otto configurazioni del nuovo laboratorio e del capitolo,16 del marchio e le regressioni dei quattro laboratori precedenti. Verificati movimento continuo, tastiera, riduzione delle animazioni, caricamento lento, offline e aggiornamento reale0.142.0→0.143.0 con dati salvati conservati. Preservati112 sintesi,72 profili PK,13 news,66 altri capitoli,24 sezioni e26 domande precedenti. Risultati aggiornati in `data/development-progress.json` e nel checkpoint privato. Commit, CI, deploy e funzionamento online ancora da verificare. La ricevuta resta alla0.142.0 fino alla verifica della pubblicazione. Prove private in `../../outputs/ELIX-antibiotic-pathway-2026-11-30/`.

Completare questo lotto prima di iniziare DAB96–100. FII-B39 resta aperta per la tabella non integrata. L’inventario FDA non equivale a verifica di nuove notizie: i13 articoli esistenti restano disponibili. Non imporre una notizia per ogni consegna.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Aggiornare la ricevuta solo dopo verifica online.
- Pubblicare solo consegne coerenti e verificabili, senza confondere incremento di versione con nuove funzionalità.
