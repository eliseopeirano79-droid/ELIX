# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione.

## Lotto corrente

`cephalosporin-safety-contexts`, candidato 0.145.0: nuove sintesi di cefadroxil e aztreonam su identità esistenti; ampliati i rischi di cefepime e ceftriaxone. Un nuovo contesto PK di cefepime adulto aggiunge sei campi. Il nuovo laboratorio distingue riconoscimento immune, esposizione renale e due interazioni neonatali, con sette confronti e 21 stati. Il capitolo della parete aggiunge tre sezioni e tre domande: 32 sezioni, 35 domande, 8.538 parole. La home collega direttamente queste novità.

Totali candidati: 4.226 identità, 119 sintesi, 76 contesti PK e 456 campi, 37 bersagli, 67 capitoli (27 estesi, 40 brevi), 14 news. Nessuna nuova identità, bersaglio, capitolo o notizia. Le 14 news sono preservate.

Ultima pubblicazione verificata: 0.144.0, commit `c076c2dbe035187af820976761e655a0e64b2496`, PR139. Ricevuta 30 novembre 22:39 UTC, CI e deploy conclusi, asset e funzionamento online verificati. La ricevuta successiva al deploy prevale sul precedente checkpoint preparatorio.

## Letture e limiti

Registro `data/ceph-safety-reading.json`: DAB101–105 lette integralmente e controllate visivamente; 101 contiene testo in immagine. Integrate 103–105, le prime due confrontate senza duplicare contenuti. Katzung PDF919–920/stampa899–900 riutilizzate senza nuova copertura. FII-B39 resta parziale per la tabella posologica. Nessun libro o corso dichiarato interamente letto.

Sezioni selezionate dei prodotti UK cefadroxil, aztreonam, cefepime e ceftriaxone; avvertenza neurotossicità FDA aprile2026 e parametro allergologico AAAAI/ACAAI2022. Conflitti registrati: percentuali generiche di cross-allergia, rischio anche dopo adeguamento, due meccanismi neonatali distinti, tossicità di aztreonam aggiornata rispetto al libro storico. Nessun protocollo di provocazione, dose, breakpoint o soglia di concentrazione. Dati pediatrici IM esclusi dal profilo adulto. Revisione clinica indipendente aperta.

## Verifiche e continuità

Superati 62 controlli di dati, otto configurazioni del nuovo laboratorio e del capitolo, 16 per marchio e navigazione. Offline e aggiornamento reale 0.144→0.145 verificati con dati salvati conservati. Preservate 115 sintesi integralmente e due per ampliamento, 75 profili, 14 news, 29 sezioni/32 domande precedenti e 66 altri capitoli. Superate anche le regressioni PBP, confronti, vie di accesso e home/PK/cinema. Commit, CI, deploy e funzionamento online da verificare. Ricevuta mantenuta alla 0.144.0 fino a deploy e funzionamento online verificati. Prove private in `../../outputs/ELIX-antibacterial-continuation-2026-11-30/`.

Completare questo lotto prima di iniziare DAB106–110. Collegare ogni intervallo a una consegna coerente: non imporre una versione o una notizia per intervallo. L’inventario non equivale a verifica.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Ricevuta soltanto dopo verifica online.
- Pubblicare consegne coerenti, senza confondere incremento di versione con nuove funzionalità.
