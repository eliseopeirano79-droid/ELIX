# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione. Il checkpoint delle news è `../../outputs/ELIX-weekly-news-current.json`.

## Lotto corrente

`monobactam-coexpression`, candidato 0.147.0: due nuove sintesi su identità già presenti (avibactam e vaborbactam), ampliamento di aztreonam con contesto separato dell’associazione. Due profili PK adulti del contesto Emblaveo aggiungono dodici campi. Un nuovo laboratorio confronta aztreonam e meropenem con o senza il rispettivo inibitore, KPC, NDM e i due enzimi insieme: sedici confronti, 48 stati, tastiera, animazione controllabile e domanda con spiegazione.

Tre sezioni e tre domande nel capitolo della parete: 39 sezioni, 42 domande, 10.101 parole. La home collega direttamente laboratorio, schede, PK e teoria. Totali candidati: 4.226 identità, 125 sintesi, 80 contesti PK e 480 campi, 37 bersagli, 67 capitoli (27 estesi, 40 brevi), 14 news. Nessuna nuova identità, bersaglio, capitolo o notizia. Non presentare l’autorizzazione storica di Emblaveo del2024 come nuova notizia.

Ultima pubblicazione verificata: 0.146.0, commit `f536e9a85f63828ddd22bd5460917ab29917fced`, PR141. Ricevuta 1dicembre00:44UTC, CI e deploy conclusi, asset e funzionamento online verificati. La ricevuta successiva al deploy prevale sul checkpoint preparatorio per batch/versione coincidenti.

## Letture e limiti

Registro `data/monobactam-reading.json`: DAB116–120 nuove letture complete e controlli visivi; 116,117,120 integrate. 118–119 sono figure e didascalie consultate nelle slide, già coperte dai precedenti percorsi: non nuove letture del Goodman & Gilman citato. DAB113–115 riconciliate senza ricontare lettura. Katzung PDF920/stampa900 riutilizzata per confronto storico. FII-B39 resta parziale. Nessun libro o corso dichiarato interamente letto.

Consultate sezioni degli SmPC UK Emblaveo e Vaborem, razionale iniziale IDSA2026 domanda3.5 e comunicato europeo22aprile2024. Apertura EPAREMA fallita429: nessuna lettura integrale PDF dichiarata. Conflitti registrati: associazione fissa già autorizzata, rapporto di formulazione distinto dalle concentrazioni, sicurezza non dedotta da spettro ristretto o struttura, classificazione storica non estesa ai nuovi inibitori. Nessuna dose, graduatoria terapeutica, probabilità individuale o algoritmo di allergia. Disponibilità italiana e revisione clinica indipendente non verificate.

## Verifiche e continuità

Superati 64 controlli di dati, otto configurazioni del nuovo laboratorio e del capitolo,16configurazioni di marchio/navigazione, offline e aggiornamento reale0.146→0.147. Superate le regressioni del laboratorio carbapenemi e di home/PK/cinema. Preservate122sintesi integralmente e una per ampliamento,78profili,14news,36sezioni/39domande precedenti e66altri capitoli. La ricevuta resta alla0.146 fino a commit, CI, deploy e funzionamento online verificati. Prove private in `../../outputs/ELIX-monobactam-resistance-2026-12-01/`.

Completare questo lotto prima di iniziare DAB121–125. Il prossimo intervallo resta da inventariare e deduplicare; non assegnargli in anticipo una nuova versione. News:14elementi pubblicati, ultima aggiunta nel lotto0.144; altri candidati FDA solo inventariati. Riprendere la selezione di una notizia verificabile nella prossima consegna coerente senza duplicare le voci precedenti.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Ricevuta soltanto dopo verifica online.
- Pubblicare consegne coerenti, senza confondere incremento di versione con nuove funzionalità.
