# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedente precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione.

## Lotto corrente

`cephalosporin-comparison`, candidato 0.142.0: tre nuove sintesi su identità già esistenti (ceftazidime, cefepime, ceftarolina fosamil), ampliamento della sintesi ceftriaxone, un confronto interattivo con tre domande e sequenze illustrate, quattro nuove sezioni del capitolo sulla parete. La home espone il percorso e conserva accesso alle news e ai laboratori precedenti.

Totali candidati: 4.226 identità, 112 sintesi, 72 contesti PK e 432 campi, 37 bersagli, 67 capitoli (27 estesi, 40 brevi), 13 news. Nessuna nuova identità, profilo PK, bersaglio, notizia o capitolo in questo lotto. Il capitolo esistente arriva a 24 sezioni, 26 controlli di comprensione e 6.557 parole. Le proprietà sono riferite alle singole molecole; il fosamil identifica il profarmaco della ceftarolina.

Ultima pubblicazione verificata: 0.141.1, commit `151a8805febd9efbb252ecff0d9882ea835a721b`, PR136, ricevuta del 30 novembre alle 19:51 UTC. La correzione del reset dei laboratori all’arrivo del catalogo è stata pubblicata e verificata. I precedenti documenti preparatori che la indicavano ancora in attesa sono superati dalla ricevuta privata. Le 13 news, comprese le cinque di ottobre recuperate nella 0.140, sono già consegnate e non vanno ricontate.

## Letture e limiti

Registro `data/cephalosporins-reading.json`: DAB PDF86–90 e Katzung PDF915–920/stampa895–900 letti integralmente e controllati visivamente; 11 nuove pagine. Completata FII-B PDF38/stampa37, prima parziale. Dodici completamenti di testo e dodici ispezioni visive in questo lotto; Rang PDF958 già letto riutilizzato senza nuova copertura. Il diagramma inferiore degli appunti duplica DAB88 e non rappresenta una seconda figura originale.

Integrati selettivamente dieci posizioni di fonte: DAB87–90, Katzung915–916 e918–919, FII-B38, Rang958. DAB86, Katzung917 e920 letti per contesto ma non integrati. Anno, docente, edizione e percorsi completi restano distinti nel registro privato. Nessun libro o corso dichiarato interamente letto.

Fonti ufficiali: sezioni selezionate di tre SmPC UK, RCP europeo Zinforo, domande2.2–2.3 IDSA del30luglio2026, sezioni della pagina CDC sulle allergie alle penicilline. Nessuna lettura dell’intera guida o degli studi sottostanti. NICE NG240 non accessibile integralmente (403): nessun algoritmo di meningite attribuito a quella fonte. Nessuna nuova posologia, protocollo allergologico o verifica della disponibilità italiana. Il movimento è una sequenza concettuale originale, non una simulazione di affinità o di risposta clinica. Revisione editoriale mirata del singolo integratore; revisione clinica indipendente aperta.

## Verifiche e continuità

Superati 59 controlli di dati e contenuti, otto configurazioni del confronto e otto del capitolo, regressioni dei laboratori PBP/penicilline/inibitori e 16 configurazioni di marchio e navigazione. Verificati offline, caricamento lento del catalogo e aggiornamento reale 0.141.1→0.142.0 con preferiti, progressi e tema conservati. Risultati in `data/development-progress.json` e nel checkpoint privato. Prove private in `../../outputs/ELIX-cephalosporins-2026-11-30/`. Questo documento è preparatorio: commit, CI, deploy e funzionamento online devono essere verificati prima di dichiarare pubblicato il candidato. La ricevuta resta alla 0.141.1 fino a quella verifica.

Confronto con il commit precedente: preservati 108 sintesi integralmente; ceftriaxone conserva i precedenti campi e il profilo PK USA. Conservati 72 profili PK, 13 news, 66 altri capitoli, tutte le identità e le precedenti 20 sezioni e 22 domande del capitolo ampliato.

Completare questo lotto prima di iniziare DAB91–95. Il restante inventario FDA, compreso bezuclastinib, non equivale a lettura o verifica di una notizia. L’espansione dei farmaci e degli strumenti continua per consegne coerenti, senza imporre nuovi articoli quando non ci sono fonti verificate.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Aggiornare la ricevuta solo dopo verifica online.
- Pubblicare solo consegne coerenti e verificabili, senza confondere incremento di versione con nuove funzionalità.
