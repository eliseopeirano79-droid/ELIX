# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedente precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione.

## Lotto corrente

`penicillins-comparison`, candidato 0.139.0: nuova identità flucloxacillina verificata per ID, sinonimi e InChIKey; tre sintesi (penicillina G, V e flucloxacillina); due profili PK di prodotti orali; confronto interattivo fra quattro penicilline su cibo e resistenza; due sezioni originali aggiunte al capitolo sulla parete.

Totali preparati: 4.226 identità, 106 sintesi, 72 contesti PK e 432 campi, 37 bersagli, 67 capitoli e 7 news. Dei dodici nuovi campi PK, due dichiarano che la biodisponibilità assoluta non è separatamente quantificata: non trasformare la frazione assorbita in F assoluta. Nessun nuovo bersaglio o capitolo. Le sette news restano invariate; il candidato di ottobre contiene quattro duplicati e cinque notizie da ricontrollare sulle fonti primarie.

Ultima pubblicazione verificata: 0.138.0, commit `affaace6fba392e8f093f624c2ad4e4fbaa99e0b`, PR131. Ricevuta privata successiva al deploy verificata il 30 novembre alle 10:20 UTC. La ricevuta successiva al deploy prevale sul checkpoint preparatorio dello stesso lotto/versione.

Il filtro originario del catalogo ChEMBL era max_phase4. L’aggiunta curata CHEMBL222645 dichiara max_phase3 nella fonte: tale dato non è uno stato autorizzativo. Il prodotto UK corrente è verificato separatamente; nessuna disponibilità italiana inferita.

## Letture e limiti

Registro aggiuntivo `data/penicillins-reading.json`; il precedente `data/cell-wall-reading.json` resta storico. Nuove letture complete: DAB76–80, Katzung PDF913/stampa893, Rang&Dale PDF958. Otto ispezioni visive, includendo appunti FarmacoII PDF38/stampa37, che restano parziali per la figura inferiore. Cinque nuove pagine hanno passaggi integrati; DAB76 e Rang958 sono letture di contesto non integrate. Nessuna intera opera dichiarata letta.

Prodotti UK e sezioni consultate sono espliciti. Corrette le generalizzazioni su cibo, stabilità alle penicillinasi e nomi di sottogruppo; dosi storiche, breakpoint, algoritmi clinici e numeri privi di contesto non sono trasferiti. Revisione editoriale mirata del singolo integratore; revisione clinica indipendente aperta.

## Verifiche e continuità

56 controlli dati/contenuti superati. Verificati confronto e nuove schede in otto configurazioni desktop/mobile, temi e tastiera, profili e offline; laboratorio precedente e news conservati. Testata e percorsi /PHARMA/ e /eli/ controllati in 16 configurazioni. Aggiornamento reale 0.138→0.139 verificato con preferiti, progressi e tema conservati. Confronto esatto: 4.225 identità, 103 sintesi, 70 profili, 66 capitoli e 16 sezioni precedenti del capitolo ampliato preservati; sette news invariate. Quattro originali PDF ricontrollati per hash.

Prove private in `../../outputs/ELIX-beta-lactams-continuation-2026-11-30/`. Commit, CI, deploy e verifica online sono ancora da completare in questo checkpoint preparatorio. Non dichiarare pubblicato il candidato sulla base di questi controlli locali.

Completare questo lotto prima del prossimo. DAB81–85 non è iniziato; tenere aperti la porzione inferiore degli appunti PDF38 e il ricontrollo delle cinque news di ottobre. Non imporre una nuova versione per ogni intervallo di lettura.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Aggiornare la ricevuta solo dopo verifica online.
- Pubblicare solo consegne coerenti e verificabili, senza confondere incremento di versione con nuove funzionalità.
