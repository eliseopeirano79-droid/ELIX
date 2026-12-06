# Sviluppo continuativo ELIX

Questa chat è l’unico integratore e pubblicatore. Nessun incarico ad altre chat, altro aggiornatore o nuova automazione. Fonti originali, sources/ e sincronizzati sono sola lettura.

## Priorità

Consegne sostanziali nell’app intera: farmaci, animazioni, teoria e news collegate dalla home. Accumulare i passi nello stesso lotto; nessuna versione per soli inventari. Distinguere identità, sintesi, profili PK, bersagli, capitoli e strumenti nuovi o ampliati.

## Ultima pubblicazione verificata

0.173.0, prodrug-pathways, commit a3fa85a1b2b97b62cee3427e310249de9781fb6b, PR 170. Ricevuta del 6 dicembre dopo CI candidato/main, Pages, verifica online e aggiornamento pubblico 172→173. La ricevuta ../../outputs/ELIX-latest-verification.json prevale sul checkpoint preparatorio del medesimo lotto/versione.

Totali pubblicati: 4.226 identità, 169 sintesi, 94 contesti PK / 564 campi, 55 bersagli, 68 capitoli (45 estesi / 23 brevi), 19 scenari cinema, 15 notizie. Laboratori distinti dagli scenari cinema.

## Lotto in corso: renal-excretion

Candidata 0.174.0, branch codex/renal-excretion. Nuova sintesi di probenecid su CHEMBL897 già presente; nessuna nuova identità, profilo PK o bersaglio. Due schede esistenti, benzilpenicillina e amoxicillina, ricevono collegamenti senza riscrittura scientifica.

Nuovo laboratorio: penicillina e urato, ciascuno con riferimento/con probenecid e 5 tappe. Distingue filtrazione, secrezione verso il lume, riassorbimento verso il sangue ed escrezione netta. Modello qualitativo con ipotesi esplicite; vie secretorie e riassorbitive non ridotte a una sola proteina; nessun calcolo di dose, pH o effetto individuale. Animazione su richiesta, pausa e arresto su contesto/visibilità/navigazione, tastiera e movimento ridotto.

Capitolo clearance-biliare-renale ampliato da 4 a 9 sezioni e 8 autoverifiche. Introduce fu×GFR, distingue flusso urinario e clearance e rende visibili i conflitti tra label e linee guida. Home, schede, teoria, laboratorio e trasporto renale già presente sono collegati. Le consegne precedenti restano nell’archivio della home.

## Letture, riscontri e limiti

Registro data/renal-excretion-reading.json: 14 testi estratti letti; 2 pagine già registrate riesaminate, 12 non trovate nei registri numerici confrontati; 6 pagine controllate visivamente. Deduplicazione tramite hash e array di lettura, non semantica universale.

Katzung IX italiana 2014 / XII originale 2012: PDF 74, 755–756; stampate 54, 735–736. Rang VIII italiana 2016 / originale 2015: PDF 199–201; 199 riletta, 200 controllata visivamente, pagine stampate non identificate. Serpe Farmaco I: PDF 75–80 e 245; slide 73–78 e 243; figure 77–80 controllate; 245 già registrata. Docente dal frontespizio già verificato nel lotto GABA, anno 2025–26 dal file. Collino I: PDF 337 / slide 335; testo e figure controllati; attribuzione e anno 2025–26 dal file, data lezione non accertata. Collino II/FII: solo indice e frammenti di orientamento, nessuna nuova lettura completa. D’Avolio: riuso dichiarato del percorso penicilline, senza nuove pagine contate.

Riscontri selettivi del 6 dicembre:label USA probenecid Rising/RemedyRepack aggiornata 06/11/2026, FDA OAT1/OAT3, ACR 2020 ancora elencata dalla pagina ufficiale, KDIGO 2024 sintesi esecutiva tabella 5. Nessuna revisione integrale di RCP o linee guida, disponibilità italiana non verificata. Indicazione di una bozza KDIGO 2027 nell’indice di ricerca non trasformata in raccomandazione definitiva.

Conflitti registrati: CL<GFR non dimostra da sola riassorbimento; necessario riferimento alla quota libera. Alcalinizzazione routinaria:label/testo storico e raccomandazione condizionale ACR divergono. Esclusi regimi gonorrea CDC 1985 ancora citati dalla label e posologie storiche della colchicina. Valori PK del manuale non convertiti in profilo di prodotto. Nessun libro/corso/lezione intera dichiarato letto, nessuna revisione clinica indipendente.

## Verifica e prosecuzione

Prove private in ../../outputs/ELIX-renal-excretion-2026-12-06/. Totali candidati: 170 sintesi, 46 capitoli estesi / 22 brevi; altri totali invariati. Controlli locali superati: dati, preservazione di fonti e contenuti, grafica desktop/mobile, ricerca, offline, regressioni dei profarmaci e trasportatori, aggiornamento 173→174 sui tre percorsi locali. Client pubblico 173 installato in un contesto di prova isolato. Restano CI candidato/main, deploy, contenuti online e aggiornamento del client pubblico. Ricevuta resta 0.173.0 fino alla verifica post-deploy. Se incompleto riprendere solo questo lotto.

News: ultima rassegna 1 dicembre, prossima 8 dicembre; 15 notizie conservate, 0 nuove in questo lotto. Non ricontare i cinque candidati di ottobre. Conservare ELIX, stile Isoelettrica, logo trasparente, testata centrata, firma, dati locali e percorsi /PHARMA/ e /eli/. Non modificare ISOELETTRICA.
