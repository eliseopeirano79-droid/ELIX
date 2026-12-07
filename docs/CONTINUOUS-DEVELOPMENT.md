# Sviluppo continuativo ELIX

Questa chat è l’unico integratore e pubblicatore. Nessun incarico ad altre chat, altro aggiornatore o nuova automazione. Fonti originali, sources/ e sincronizzati sono sola lettura.

## Priorità

Consegne sostanziali nell’app intera: farmaci, animazioni, teoria e news collegate dalla home. Accumulare i passi nello stesso lotto; nessuna versione per soli inventari. Distinguere identità, sintesi, profili PK, bersagli, capitoli e strumenti nuovi o ampliati.

## Ultima pubblicazione verificata

0.175.0, absorption-bioavailability, commit 7aa418e820f3d3211509bb294acd901c09a75eee, PR 172. Ricevuta del 7 dicembre dopo CI candidato/main, Pages, verifica online e aggiornamento pubblico 174→175. La ricevuta ../../outputs/ELIX-latest-verification.json prevale sul checkpoint preparatorio del medesimo lotto/versione.

Totali pubblicati: 4.226 identità, 170 sintesi, 95 contesti PK / 570 campi, 55 bersagli, 68 capitoli (47 estesi / 21 brevi), 19 scenari cinema, 15 notizie. Laboratori distinti dagli scenari cinema.

## Lotto in corso: factor-xa-pathways

Candidata 0.176.0, branch codex/factor-xa-pathways. Due sintesi esistenti ampliate, apixaban e fondaparinux; due nuovi profili di prodotto, sei campi ciascuno, rispettivamente Eliquis compresse adulti e Arixtra 2,5 mg sottocutaneo. Nessuna nuova identità, sintesi o bersaglio. Il sale sodico conserva la propria identità senza ereditare il profilo per semplice parentela. Rivaroxaban riceve collegamenti; contenuti scientifici e profilo precedente sono conservati.

Nuovo esperimento originale su Xa: contatto diretto di apixaban o percorso mediato dall’antitrombina per fondaparinux. Due farmaci, presenza/rimozione concettuale del mediatore e cinque tappe. Non simula il deficit del paziente né calcola dosi o percentuali di efficacia. Protrombina II, Xa e trombina IIa restano distinti; la fibrina preesistente non scompare. Animazione su richiesta, pausa, arresto su contesto/visibilità/navigazione, tastiera e movimento ridotto. Integrato anche nel bersaglio F10 e nel capitolo.

Anticoagulanti: quattordici sezioni precedenti conservate, tre nuovi approfondimenti e nove autoverifiche totali. Home, schede, bersaglio, teoria, laboratorio e notizia collegati; le consegne precedenti restano nell’archivio della home.

## Letture, riscontri e limiti

Registro data/factor-xa-reading.json: diciotto testi di pagine selezionate letti, sei già registrati riutilizzati e dodici non trovati nei registri numerici confrontati; sette pagine controllate visivamente. Deduplicazione tramite hash e array di lettura in 195 manifesti, non semantica universale.

Katzung IX italiana 2014 / XII originale 2012: PDF 699–702, stampate 679–682; figura 699; 702 già registrata. Rang VIII italiana 2016 / originale 2015: PDF 471, 472, 474, già registrate; figura 471; stampa non mappata. Collino II, pacchetto lezioni 2026–27: PDF/slide 400–404; figure 400, 401, 404. Sbobina Farmaco II, Massimo Collino lezione 7 del 11/11/2025: PDF 120–123 e 125–126 / stampa 5–8 e 10–11; figure 120 e 126; ultime due pagine riutilizzate. Identità dalla intestazione PDF 116 già verificata. Nessuna nuova lettura Farmaco I o D’Avolio; i percorsi di assorbimento/trasporto precedenti sono riutilizzati senza ricontare.

Riscontri selettivi del 7 dicembre: EMA Eliquis, meccanismo PDF 19 e PK adulti PDF 31–32; prodotto aggiornato 10/04/2026 secondo EPAR. SmPC UK Eliquis, indicazioni e rischi selezionati. EMA Arixtra 2,5 mg, PDF 14, 16, 19, 21, 26–27; SmPC UK Arixtra 5.1 e 4.9. Nessun documento intero o revisione clinica indipendente dichiarati. Le indicazioni pediatriche differiscono fra i documenti consultati: il profilo è limitato agli adulti, senza negare le indicazioni EMA. Fonte ESC non riaccessibile nel browser in questo lotto: nessuna nuova raccomandazione di linea guida derivata.

Conflitti registrati: fondaparinux non è una EBPM; nessun azzeramento del rischio HIT; assenza di titolazione INR routinaria distinta dall’assenza di controllo clinico. Non importate generalizzazioni delle sbobine su dosi, emivite e antidoti, né semafori enterali delle slide. Quota di clearance di apixaban distinta dalla percentuale escreta di fondaparinux; legame selettivo all’antitrombina distinto dal legame all’albumina. Sezioni storiche conservate, senza dichiararne una nuova revisione clinica completa.

## News e prosecuzione

Un recupero mirato: Fondaparinux sodium Evumed, parere CHMP del 12 novembre pubblicato da EMA il 13 novembre 2026. Non una nuova molecola, non prova di autorizzazione della Commissione europea o disponibilità/rimborsabilità italiane. Le quindici notizie precedenti sono conservate. Ultima rassegna generale 1 dicembre, prossima 8 dicembre; il controllo mirato del 7 dicembre non vale come rassegna settimanale completa. I cinque candidati di ottobre non vengono ricontati.

Prove private in ../../outputs/ELIX-factor-xa-2026-12-07/. Totali candidati: 97 contesti PK / 582 campi e 16 notizie; altri totali invariati. Verifiche locali e stato effettivo nel checkpoint. Prima della consegna servono CI candidato/main, deploy, contenuti online e aggiornamento del client pubblico 175→176. Ricevuta resta 0.175.0 fino alla verifica post-deploy. Se incompleto riprendere solo questo lotto.

Conservare ELIX, stile Isoelettrica, logo trasparente, testata centrata, firma, dati locali e percorsi /PHARMA/ e /eli/. Non modificare ISOELETTRICA.
