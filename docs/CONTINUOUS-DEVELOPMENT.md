# Sviluppo continuativo ELIX

Questa chat è l’unico integratore e pubblicatore. Nessun incarico ad altre chat, altro aggiornatore o nuova automazione. Fonti originali, sources/ e sincronizzati sono sola lettura.

## Priorità

Consegne sostanziali nell’app intera: farmaci, animazioni, teoria e news collegate dalla home. Nessuna versione per soli inventari. Distinguere identità, sintesi, profili PK, bersagli, capitoli e strumenti nuovi o ampliati.

## Ultima pubblicazione verificata

0.171.0, immune-checkpoints, commit b248b6a63b301393324a4e42aba371ed2cd8899c, PR168. Ricevuta post-deploy04/12/2026: CI candidato/main e deploy conclusi,498 file online,desktop/mobile,offline,aggiornamento pubblico reale170→171 e accessi storici verificati. Primo tentativo CI main scaduto durante installazione dipendenze Ubuntu; retry sullo stesso commit concluso con successo.

Totali pubblicati:4.226 identità,167 sintesi,92 contesti PK,552 campi,55 bersagli,68 capitoli (43 estesi/25 brevi),15 notizie,19 scenari cinema. La ricevuta ../../outputs/ELIX-latest-verification.json prevale sul checkpoint preparatorio del medesimo lotto/versione.

## Lotto in corso: gaba-hypnotics

Candidata0.172.0,branch codex/gaba-hypnotics. Una nuova sintesi zolpidem su CHEMBL911 già presente; il tartrato CHEMBL3989820 è collegato allo stesso parent. Un solo nuovo profilo PK di compresse convenzionali Zentiva UK, visibile da entrambe le identità; nessuna estensione a CR,spray o sublinguale. Nessuna nuova identità o bersaglio.

Capitolo benzodiazepine ampliato:9 sezioni,7 autoverifiche. GABA-A,subunità,probabilità di apertura,shunt,zolpidem,metaboliti,sonno,dependenza e flumazenil. Conservare le altre67 unità e le167 sintesi precedenti, con i loro specifici prodotti.

Laboratorio GABAA esistente ampliato, non contato come nuovo:zolpidem alternativo alla benzodiazepina,7 scenari,4 controlli. Flumazenil non tappa il poro; senza GABA i modulatori non aprono il canale. Movimento su richiesta,pausa senza ricreare SVG,fine dopo8secondi,cambio contesto,visibilità e movimento ridotto. La gestione del ciclo è condivisa con NMDAR: ripetere anche quel controllo. Nessuna simulazione di dosi o di potenza relativa.

Totali candidati:168 sintesi,93 contesti PK/558 campi,44 capitoli estesi/24 brevi; altri totali invariati. Home,sintesi,profilo,recettore e capitolo collegati. Checkpoint immunitari conservati nell’archivio home.

## Letture e limiti

Registri data/gaba-hypnotics-reading.json e review.json.33 testi estratti letti integralmente,4 già registrati riesaminati,29 nuovi nei registri confrontati;14 pagine controllate visivamente,compreso il frontespizio Serpe. Deduplicazione su309 registri strutturati tramite hash e array di pagine,non semantica universale.

Katzung IX italiana2014/XII originale2012:PDF443–449,stampate423–429;figure444–445. Rang VIII italiana2016/originale2015:PDF825–835,pagine stampate non identificate;826–829 già registrate;figure826,828,830,835. Serpe FarmacoI:PDF427–433,444–446,456–460;figure428,430,432,433,458–460 e copertina1. Loredana Serpe confermata sulla copertina;anno2025–26 dal nome del file,nessuna data di lezione inferita. Figure di libri incorporate nelle slide non sono letture autonome delle edizioni originali; due grafici di Rang riutilizzati nelle slide riconosciuti come duplicati.

Collino I:PDF120 letto per orientamento sui neurosteroidi,non integrato;copertina per metadati. CollinoII e sbobine FII inventario/ricerca automatica soltanto;nessuna nuova lettura D’Avolio. Nessun libro,corso o lezione intera dichiarato letto.

Fonti ufficiali:Zentiva UK SmPC21/11/2025,sezioni selezionate e5.2;Ambien USA08/2024,sezioni selezionate incluso12.1–12.2;FDA2019 comportamenti nel sonno e2020 benzodiazepine;flumazenil SmPC2022 ricontrollato;NICE TA922§3.2 tramite contenuto ufficiale indicizzato,accesso diretto HTML/PDF non riuscito. Nessuna revisione integrale di RCP o linee guida,nessuna verifica di disponibilità italiana.

Conflitti corretti:α1 preferenza non esclusività;nessuna matrice universale ricavata dalla tabella Rang828;breve emivita non esclude hangover o rebound;CYP non universale per benzodiazepine;dipendenza non ridotta a sola down-regulation;flumazenil non antidoto universale. Altri ipnotici/neurosteroidi fuori dal lotto non dichiarati riconciliati. Sintesi didattica originale,non revisione clinica indipendente.

## Verifica e prosecuzione

Prove private in ../../outputs/ELIX-gaba-hypnotics-2026-12-04/. Verifiche locali superate: npm test, preservazione di167 sintesi/92 profili/67 altri capitoli e6 fonti, browser GABA a4 larghezze e2 temi, regressione GABAA/NMDAR, identità visiva, ricerca, navigazione, tastiera, movimento e pausa, riduzione movimento, offline. Aggiornamento171→172 verificato localmente su /ELIX/, /PHARMA/ e /eli/ con preferiti, progressi e tema conservati. Acquisita sessione pubblica isolata171 in attesa del deploy. Restano commit esatto, CI candidato/main, deploy concluso, file/browser online e aggiornamento pubblico reale. Ricevuta resta0.171.0 fino alla verifica post-deploy. Se incompleto riprendere solo questo lotto.

News:ultima rassegna1dicembre,prossima8dicembre;15 notizie conservate,0 nuove in questo lotto. Vecchi avvisi FDA sono fonti del capitolo,non nuove notizie. Conservare ELIX,stile Isoelettrica,logo trasparente,testata centrata,firma,dati locali,/PHARMA/ e /eli/. Non modificare ISOELETTRICA.

Il primo audit candidato ha rilevato uno stile condiviso che cambiava lo stato CSS della pausa nel laboratorio neuromuscolare. La pausa stabile è stata limitata a GABA/NMDA; verifiche locali GABA, NMDA e giunzione neuromuscolare superate. Ripetere CI sul candidato corretto prima di integrare.
