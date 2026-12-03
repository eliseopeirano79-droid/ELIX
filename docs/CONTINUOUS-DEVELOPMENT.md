# Sviluppo continuativo ELIX

Questa chat è l’unico integratore e pubblicatore. Non inviare incarichi ad altre chat, creare automazioni o riattivare vecchi checkout. Fonti originali, sources/ e sincronizzati sono sola lettura.

## Priorità

Consegne sostanziali nell’app intera: farmaci, animazioni, teoria e news, collegate dalla home. Nessuna versione per soli inventari. Distinguere identità, sintesi, ampliamenti, profili PK, bersagli, capitoli e strumenti. L’aggiornatore separato delle news resta sospeso; unico flusso segui-lo-sviluppo-di-pharma.

## Ultima pubblicazione verificata

0.168.1, cardiac-excitability, commit 9c903c966b3ef8c03caeb28edac2e34a89caf8b2, PR 163 e 164. Ricevuta post-deploy 03/12/2026: CI candidato/main, deploy, 474 file online, desktop/mobile, aggiornamento pubblico 168→168.1, offline e accessi storici verificati. La correzione del primo avviso aggiornamenti è stata riprodotta e verificata. Il primo timeout pubblico 167→168 resta registrato, senza causa retroattivamente attribuita.

Totali pubblicati: 4.226 identità,162 sintesi,92 contesti PK,552 campi,55 bersagli,68 capitoli(40 estesi/28 brevi),15 notizie,19 scenari cinema. La ricevuta ../../outputs/ELIX-latest-verification.json prevale sul checkpoint preparatorio del medesimo lotto/versione.

## Lotto in corso: beta-selectivity

Candidata 0.169.0, branch codex/beta-selectivity, base 0.168.1. Nuova sintesi esmololo CHEMBL768 / C07AB09, identità già presente con cloridrato correlato. Ampliamenti di propranololo CHEMBL27 e salbutamolo CHEMBL714. Conservati campi e PK precedenti. Nessuna nuova identità, posologia o profilo PK.

Capitolo beta-adrenergici ampliato da 3 brevi sezioni a 8 sezioni approfondite e 6 autoverifiche: via Gs–cAMP–PKA, tessuto cardiaco/bronchiale, selettività relativa, agonismo/antagonismo, durata, rischi e lettura delle prove. Altri 67 capitoli conservati. ADRB1 e ADRB2 ampliati e collegati, mantenendo strutture PDB e cautele: nessun nuovo bersaglio.

Laboratorio originale beta-selectivity: 4 modalità,5 passaggi, due pannelli dal recettore all’effettore. Propranololo attenua entrambi i contributi; esmololo mantiene esplicita l’incertezza bronchiale; salbutamolo mostra β2 senza dichiarare assenti effetti cardiaci. Nessuna dose, occupazione, pressione, frequenza o previsione individuale. Animazione su richiesta, pausa, arresto a fine percorso/cambio contesto/visibilità/route, tastiera e riduzione movimento.

Home e collegamenti farmaci/recettori/capitolo integrati; consegne precedenti nell’archivio. Totali candidati: 163 sintesi,55 bersagli,68 capitoli(41 estesi/27 brevi). Nuovo laboratorio distinto dai 19 scenari cinema. 15 notizie conservate.

## Fonti e limiti

Registri data/beta-selectivity-reading.json e data/beta-selectivity-review.json. 35 posizioni selezionate: 29 con testo significativo letto integralmente,4 di queste già lette e riusate;6 prevalentemente grafiche viste. 19 controlli visivi. Non 35 nuove pagine di testo; R297 e gran parte di FII54 fuori nucleo. Nessun libro, corso o lezione interamente letto.

Katzung IX italiana 2014/XII originale 2012:PDF 168–169(riuso),196–201. Rang VIII italiana 2016/originale 2015:PDF 284–285,292,297–301; manoscritti esclusi. Collino · Farmaco I 2025–26:PDF 633/636(riuso; non nuove figure). Serpe · Farmaco I 2025–26:PDF 115–117 solo immagini; parti tagliate 116 escluse. Collino · Farmaco II raccolta 2026–27:PDF 14–22; data del contenitore distinta dalle lezioni. Sbobina Collino lezione 3 del 31/10/2025:PDF 54–58/interne 5–9. D’Avolio e sbobine Serpe non riletti in questo lotto.

Deduplicazione iniziale 513 registri e hash, integrata manualmente per K168–169; non verifica semantica integrale. L’esperimento di adrenalina prima/dopo propranololo ricompare in K197,C217,FII55: riconosciuto riuso, non tre prove indipendenti. Nessuna figura, PDF o trascrizione ripubblicati.

Fonti ufficiali controllate 03/12/2026: label esmololo US aggiornata 28 ottobre 2026 (testo revisione 06/2025), SmPC UK esmololo 20 agosto 2020, propranololo 18 marzo 2026, salbutamolo 11 settembre 2026. Sezioni delimitate nel registro, nessun documento dichiarato interamente letto. GINA 2026: pagina ufficiale verificata e PDF 68/stampata 67 letta dalla copia locale già disponibile; download web PDF non riuscito. Non intera linea guida.

Conflitti risolti o esclusi: β2 bloccatore non agonista costrittore; preferenza non saturazione sequenziale; ipoglicemia non cancella necessariamente sudorazione; nessuna superiorità automatica da generazioni o breve durata; aggiunta ChatGPT in sbobina 57 esclusa; esperimento animale distinto dalla prima dose clinica. Righe del testo estratto C222 non visibili nel PDF non attribuite alla tabella vista. Flag withdrawn esmololo conservato con nota specifica visibile: label US corrente non attesta disponibilità italiana né risolve lo stato globale. Nessuna revisione clinica indipendente.

## Verifica e prosecuzione

Prove private in ../../outputs/ELIX-beta-selectivity-2026-12-03/. Controlli locali superati: dati, conservazione, 160 stati del nuovo laboratorio, 24 configurazioni farmaco, 16 bersaglio, desktop/mobile, movimento effettivo, tastiera, offline e aggiornamento 0.168.1→0.169.0 con dati salvati. Verificati anche 320 stati del laboratorio cardiaco precedente e 16 configurazioni della testata. Le sei fonti originali conservano gli hash iniziali. Restano CI sul commit esatto, deploy concluso e funzionamento online prima della ricevuta. Ricevuta resta 0.168.1. Se incompleto riprendere questo lotto senza iniziarne un altro.

News: ultima rassegna 1 dicembre, prossima 8 dicembre;15 notizie. Novità dell’app separate dalla rassegna clinica. Conservare ELIX, stile Isoelettrica, logo trasparente, testata centrata, firma, dati locali e percorsi /PHARMA/ e /eli/. Non modificare ISOELETTRICA.

Dopo il completamento: scegliere un solo nucleo coerente ancora sintetico, previo inventario; nessun altro capitolo assegnato. Rassegna settimanale nel medesimo flusso.

## Correzione nello stesso lotto

La verifica visiva online di 0.169.0 ha rilevato la nota regolatoria dell’esmololo divisa in tre colonne dal layout flex. La candidata 0.169.1 applica al solo avviso un normale flusso di testo con collegamento incorporato e carattere di 13 px. Nessun nuovo contenuto o conteggio. Completare verifica locale, CI, deploy, controllo online e aggiornamento reale 0.169.0→0.169.1 prima della ricevuta; la ricevuta resta 0.168.1.

La stessa correzione preserva le scelte nei laboratori beta, cardiaco e natriuretico quando il catalogo arriva dopo l’interazione. Il reset è stato riprodotto e la prova con caricamento ritardato ora conserva elemento, modalità e passaggio in tutti e tre.
