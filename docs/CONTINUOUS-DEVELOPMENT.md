# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione.

## Lotto corrente

`carbapenem-enzyme-roles`, candidato 0.146.0: quattro nuove sintesi su identità già presenti (imipenem, cilastatina, relebactam, ertapenem) e ampliamento delle interazioni di meropenem. Due contesti PK adulti UK di meropenem ed ertapenem aggiungono dodici campi. Un nuovo laboratorio distingue tre ruoli enzimatici, limiti di spettro e interazione con valproato: otto percorsi, 24 stati, controlli di animazione e domande con spiegazione. Il capitolo della parete aggiunge quattro sezioni e quattro domande: 36 sezioni, 39 domande, 9.436 parole. La home collega direttamente queste novità.

Totali candidati: 4.226 identità, 123 sintesi, 78 contesti PK e 468 campi, 37 bersagli, 67 capitoli (27 estesi, 40 brevi), 14 news. Nessuna nuova identità, bersaglio, capitolo o notizia. Le 14 news sono preservate.

Ultima pubblicazione verificata: 0.145.0, commit `4f6a6931e1b9875ec07a901037291ab4b90b24c3`, PR140. Ricevuta 30 novembre 23:49 UTC, CI e deploy conclusi, asset e funzionamento online verificati. La ricevuta successiva al deploy prevale sul precedente checkpoint preparatorio.

## Letture e limiti

Registro `data/carbapenem-reading.json`: DAB106–115 lette integralmente e controllate visivamente; 106–107 sono tabelle fotografiche. Integrate 108–112. Le altre cinque pagine restano confrontate senza nuova integrazione: le pagine 113–115 su aztreonam richiedono riconciliazione specifica prima di ampliare il contenuto. Katzung PDF920–921/stampa900–901 riutilizzate senza nuova copertura. FII-B39 resta parziale per la tabella posologica. Nessun libro o corso dichiarato interamente letto.

Sezioni selezionate dei prodotti UK Recarbrio, Invanz, Meronem e domanda 1.3 della guida IDSA2026. PDF EMA non acquisiti per risposta429: nessuna loro lettura completa dichiarata. Conflitti registrati: componente cilastatina omesso nella denominazione della combinazione; metabolismo di ertapenem; meccanismo dell’interazione con valproato ancora non completamente chiarito; stabilità della soluzione distinta dall’emivita e dagli obiettivi preclinici. Nessuna dose, ricetta infusionale, probabilità individuale o algoritmo terapeutico. Revisione clinica indipendente aperta.

## Verifiche e continuità

Superati 63 controlli di dati, otto configurazioni del nuovo laboratorio e del capitolo, 16 per marchio e navigazione, offline e aggiornamento reale 0.145→0.146. Superate le regressioni PBP e del laboratorio di sicurezza; controllo generale home/PK/cinema registrato nel rapporto del lotto. Preservate 118 sintesi integralmente e una per ampliamento, 76 profili, 14 news, 32 sezioni/35 domande precedenti e 66 altri capitoli. La ricevuta resta alla 0.145.0 fino a commit, CI, deploy e funzionamento online verificati. Prove private in `../../outputs/ELIX-carbapenem-choices-2026-12-01/`.

Completare questo lotto prima di iniziare DAB116–120. Riconciliare le lacune di 113–115 già lette senza ricontarle. Collegare ogni intervallo a una consegna coerente: non imporre una versione o una notizia per intervallo. L’inventario non equivale a verifica.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Ricevuta soltanto dopo verifica online.
- Pubblicare consegne coerenti, senza confondere incremento di versione con nuove funzionalità.
