# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione. Il checkpoint delle news è `../../outputs/ELIX-weekly-news-current.json`.

## Lotto corrente

`inhibitor-roles-exposure`, candidato 0.148.0. Tre nuove sintesi su identità già presenti: sulbactam, durlobactam ed enmetazobactam. Ampliata la sintesi di cefepime, distinguendo il prodotto associato. Tre nuovi contesti PK aggiungono 18 campi: 15 documentati e tre lacune esplicite sui metaboliti, senza dati inventati.

Il nuovo laboratorio distingue il componente diretto alla PBP da quello che contrasta la β-lattamasi. Due associazioni, tre scelte dei componenti e tre ostacoli producono 18 confronti e 54 stati; animazione controllabile, tastiera e domanda spiegata. Tre sezioni e tre domande ampliano il capitolo della parete: 42 sezioni, 45 domande, 10.853 parole. La home collega direttamente le novità.

Aggiunta una notizia FDA sulla formulazione locale di doxiciclina in chirurgia colorettale, distinguendo formulazione e nuova identità, indicazione statunitense e disponibilità italiana, esito composito e infezioni. Totali candidati: 4.226 identità, 128 sintesi, 83 contesti PK e 498 campi, 37 bersagli, 67 capitoli (27 estesi, 40 brevi), 15 news. Nessuna nuova identità, bersaglio o capitolo.

Ultima pubblicazione verificata: 0.147.0, commit `23e6f126dd9fbbc49c09b04034e7115d81f5e55f`, PR142. Ricevuta del 1 dicembre alle 02:04:57 UTC, CI e deploy conclusi, asset e funzionamento online verificati. La ricevuta successiva al deploy prevale sul checkpoint preparatorio per batch/versione coincidenti.

## Letture e limiti

Registro `data/inhibitor-roles-reading.json`: DAB121–125, cinque nuove letture complete del testo, cinque controlli delle figure e cinque pagine integrate dopo deduplicazione. Nessuna nuova lettura di Katzung o degli articoli riprodotti nelle slide. FII-B39 resta parziale; nessun libro o corso dichiarato completato.

Confrontate sezioni delle informazioni USA di Xacduro, SmPC UK Exblifep e IDSA2026 domanda5.1 con apertura5.2. Conflitti registrati: ruolo diretto di sulbactam in Acinetobacter, meccanismi diversi degli inibitori, protezione nel batterio distinta dal potenziamento della PK nell’ospite, curva veterinaria non trasferita all’uomo, indici tempo/soglia e AUC/MIC non intercambiabili, indicazione regolatoria e suggerimento della guida distinti. Media ± deviazione standard non presentata come intervallo minimo–massimo.

Letto integralmente il breve comunicato FDA sulla doxiciclina locale; l’indice ufficiale riporta 24 novembre 2026. Non riesaminati il trial o il documento prescrittivo integrali. Le precedenti 14 news conservano date e fonti della propria revisione. Disponibilità italiana e revisione clinica indipendente restano non verificate.

## Verifiche e continuità

Superati 65 controlli di dati, otto configurazioni del nuovo laboratorio, delle news e del capitolo, 16 configurazioni di marchio/navigazione, offline e aggiornamento reale 0.147→0.148. Ispezionate le immagini del laboratorio desktop/mobile, home mobile e campi PK. Preservate 124 sintesi integralmente e una per ampliamento, tutti gli 80 profili precedenti, 14 news, 39 sezioni/42 domande precedenti e 66 altri capitoli. Due tentativi iniziali dei controlli si sono fermati per il vecchio totale news in una verifica storica; corretto, suite completa superata.

Superate anche otto configurazioni del laboratorio precedente, otto home, le schede PK già presenti e cinque scenari cinema. Completare commit, CI, deploy e funzionamento online. La ricevuta di pubblicazione resta alla 0.147 fino alla verifica conclusiva. Prove private in `../../outputs/ELIX-wall-alternatives-2026-12-01/`; il nome della cartella precede la scelta definitiva del lotto.

Riprendere questo lotto prima di qualsiasi altra espansione. Il prossimo intervallo DAB126–130 non è iniziato e non ha una versione assegnata. I capitoli già consegnati non vanno riassegnati.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Ricevuta soltanto dopo verifica online.
- Pubblicare consegne coerenti, senza confondere incremento di versione con nuove funzionalità.
