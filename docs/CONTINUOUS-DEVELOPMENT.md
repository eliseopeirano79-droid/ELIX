# Sviluppo continuativo ELIX

Questa chat è l’unico integratore e pubblicatore. Nessun incarico ad altre chat, altro aggiornatore o nuova automazione. Fonti originali, sources/ e sincronizzati sono sola lettura.

## Priorità

Consegne sostanziali nell’app intera: farmaci, animazioni, teoria e news collegate dalla home. Accumulare i passi nello stesso lotto; nessuna versione per soli inventari. Distinguere identità, sintesi, profili PK, bersagli, capitoli e strumenti nuovi o ampliati.

## Ultima pubblicazione verificata

0.174.0, renal-excretion, commit 720add52256cf23ce4e76058e0e45bd5e5e3d617, PR 171. Ricevuta del 6 dicembre dopo CI candidato/main, Pages, verifica online e aggiornamento pubblico 173→174. La ricevuta ../../outputs/ELIX-latest-verification.json prevale sul checkpoint preparatorio del medesimo lotto/versione.

Totali pubblicati: 4.226 identità, 170 sintesi, 94 contesti PK / 564 campi, 55 bersagli, 68 capitoli (46 estesi / 22 brevi), 19 scenari cinema, 15 notizie. Laboratori distinti dagli scenari cinema.

## Lotto in corso: absorption-bioavailability

Candidata 0.175.0, branch codex/absorption-bioavailability. Ampliamento della sintesi esistente di rivaroxaban; un nuovo profilo PK di prodotto con sei campi, condizioni di dose/pasto ed emivita distinta per età. Nessuna nuova identità, sintesi o bersaglio. Amlodipina e nitroglicerina ricevono collegamenti senza riscrittura scientifica; il profilo USA di amlodipina resta invariato.

Nuovo laboratorio con rivaroxaban 10 mg, rivaroxaban 20 mg e amlodipina: digiuno/pasto e cinque tappe. Distingue F assoluta, AUC relativa e informazione sul picco. Il rapporto 139/100 del 20 mg non viene presentato come F del 139% o come conversione di dose. Il riferimento a digiuno è distinto dalla prescrizione con cibo per 15/20 mg. Per amlodipina la barra è una rappresentazione qualitativa dell’assenza di variazione, non un nuovo rapporto sperimentale. Percorso generale originale, animazione solo su richiesta, pausa e arresto su contesto/visibilità/navigazione, tastiera e movimento ridotto.

Capitolo assorbimento-distribuzione ampliato da quattro a dieci sezioni e otto autoverifiche: dissoluzione/permeabilità, F e primo passaggio, normalizzazione delle AUC, vie, distribuzione, Vd e bioequivalenza. Home, schede, teoria e laboratorio collegati. Le precedenti consegne restano nell’archivio della home.

## Letture, riscontri e limiti

Registro data/absorption-bioavailability-reading.json: 17 testi di pagine selezionate letti, tre pagine già registrate riesaminate, 14 non trovate nei registri numerici confrontati; otto pagine controllate visivamente. Deduplicazione tramite hash e array di lettura in 192 manifesti, non semantica universale.

Katzung IX italiana 2014 / XII originale 2012: PDF 66–68, stampate 46–48; figure 66 e 68. Rang VIII italiana 2016 / originale 2015: PDF 180, 183–185; 180/183/184 già registrate, figura/formula 185 controllata; pagine stampate non identificate. Serpe Farmaco I: PDF 41, 43, 48–50, 57 / slide 39, 41, 46–48, 55; figure 48/49/57. Docente dal frontespizio già verificato, anno 2025–26 dal file. Collino I PDF 153 letto, non integrato come definizione di F; Collino II PDF/slide 483 letto e controllato visivamente, senza importare conversioni terapeutiche della semaglutide. Attribuzione e anni da file. Sbobina Farmaco II PDF 125–126 / stampate 10–11: docente Massimo Collino e data 11/11/2025 identificati nell’intestazione a PDF 116, non letta integralmente; tabella 126 controllata. D’Avolio: nessuna nuova lettura, riuso dei percorsi già verificati senza ricontare pagine.

Riscontri selettivi del 7 dicembre: EMA Xarelto 5.2 adulti PDF 112–113, informazioni aggiornate 22/09/2026 secondo EPAR; SmPC UK Xarelto 20 mg, indicazioni/rischi e PK selezionati; amlodipina Sandoz UK 5.2; ICH M13A definitivo in vigore UE dal 25/01/2025; ESC 2024 AF Essential Messages punto 12. Nessun documento intero o revisione clinica indipendente dichiarati; disponibilità/rimborsabilità italiane non verificate.

Conflitti registrati: l’OCR Katzung PDF 66 perde una cifra nella biodisponibilità della digossina; valore storico non integrato. Generalizzazioni della sbobina sui DOAC non trasferite alla classe. Dati USA/UK di amlodipina non mediati né sostituiti. La tabella di semaglutide resta materiale esaminato, non raccomandazione o notizia. AUC +39% non è incremento di 39 punti di F; criteri di bioequivalenza non sono tolleranze del contenuto della compressa.

## Verifica e prosecuzione

Prove private in ../../outputs/ELIX-absorption-bioavailability-2026-12-07/. Totali candidati: 95 contesti PK / 570 campi e 47 capitoli estesi / 21 brevi; altri totali invariati. Verifiche locali e stato effettivo nel checkpoint. Prima della consegna servono CI candidato/main, deploy, contenuti online e aggiornamento del client pubblico 174→175. Ricevuta resta 0.174.0 fino alla verifica post-deploy. Se incompleto riprendere solo questo lotto.

News: ultima rassegna 1 dicembre, prossima 8 dicembre; 15 notizie conservate, zero nuove in questo lotto. Non ricontare i cinque candidati di ottobre. Conservare ELIX, stile Isoelettrica, logo trasparente, testata centrata, firma, dati locali e percorsi /PHARMA/ e /eli/. Non modificare ISOELETTRICA.
