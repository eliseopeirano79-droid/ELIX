# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedente precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione.

## Lotto corrente

`beta-lactam-inhibitors`, candidato 0.141.1: tre nuove sintesi su identità già esistenti (piperacillina, tazobactam, acido clavulanico), un laboratorio animato con quattro ostacoli confrontabili con e senza inibitore, e due nuove sezioni del capitolo sulla parete. La home espone i collegamenti al percorso e conserva accesso a news, laboratorio PBP e confronto fra penicilline.

Totali: 4.226 identità, 109 sintesi, 72 contesti PK e 432 campi, 37 bersagli, 67 capitoli (27 estesi, 40 brevi), 13 news. Nessuna nuova identità, profilo PK, bersaglio, notizia o capitolo in questo lotto. Il capitolo esistente arriva a 20 sezioni, 22 controlli di comprensione e 5.606 parole. Gli inibitori non sono classificati come ligandi delle PBP; le indicazioni del medicinale associato non diventano indicazioni della monoterapia con il componente.

Ultima pubblicazione verificata prima di questo candidato: 0.140.0, commit `6f4a9c58a79c263d6a9df7c8b61364e5050f7606`, PR133, ricevuta del 30 novembre alle 14:06 UTC. Le cinque notizie di ottobre sono state recuperate in quella consegna, insieme al comunicato AIFA su daraxonrasib: non sono ancora arretrate e non vanno ricontate. La ricevuta privata successiva al deploy prevale sul checkpoint preparatorio dello stesso lotto/versione.

## Letture e limiti

Registro `data/inhibitors-reading.json`: DAB PDF81–85 e Katzung PDF914/stampa894 letti integralmente e controllati visivamente; sei nuove pagine complete. Integrati solo passaggi di DAB83–84 e Katzung914. FII-B PDF38/stampa37 è stata riesaminata ma resta parziale nella figura inferiore, senza integrazione. Sette ispezioni visive includono questa pagina già parziale. Katzung PDF915–916: sola estrazione per inventario, non lettura. Anno, docente, edizione e percorsi completi restano distinti nel registro privato.

Fonti cliniche: sezioni selezionate degli SmPC UK di piperacillina/tazobactam e Augmentin, e domanda 1.4 della guida IDSA del 30 luglio 2026, che sostituisce la versione 2024. Non dichiarati letti l’intera guida o gli studi sottostanti. Nessuna nuova posologia, protocollo di valutazione delle allergie o verifica della disponibilità italiana. Il laboratorio è originale e qualitativo; non predice antibiogramma, dosi o risposta clinica. Revisione editoriale mirata del singolo integratore; revisione clinica indipendente aperta.

## Verifiche e continuità

Le verifiche locali comprendono 58 controlli di dati/contenuti, otto configurazioni del laboratorio con tastiera e offline, regressioni di news e laboratori precedenti, e aggiornamento reale 0.140→0.141.1 con preferiti, progressi e tema conservati. Grafica e accessi /PHARMA/ e /eli/ controllati in 16 configurazioni. Confronto con il commit precedente: preservati 106 sintesi, 72 profili PK, 13 news, 66 altri capitoli e tutte le identità; le 18 sezioni e i 20 controlli precedenti del capitolo sono conservati.

Il candidato 0.141.0 è stato pubblicato provvisoriamente ma la verifica online ha rilevato un reset della scena all’arrivo del catalogo. Riprodotto con caricamento ritardato; corretto evitando di ricostruire i laboratori indipendenti quando arrivano i dati del catalogo. La ricerca aperta continua ad aggiornarsi. Aggiunta prova browser deterministica; la ricevuta resta alla 0.140 fino alla verifica della correzione 0.141.1.

Prove private in `../../outputs/ELIX-beta-lactam-inhibitors-2026-11-30/`. Questo documento è un checkpoint preparatorio: commit, CI, deploy e verifica online devono essere conclusi prima di dichiarare pubblicato il candidato. La ricevuta non viene aggiornata prima della verifica online.

Completare questo lotto prima del prossimo. Prossimo intervallo di corso: DAB86–90, non iniziato; FII-B38 resta parziale. Un solo prossimo lotto coerente fra farmaci, teoria e interattività. Il restante inventario FDA, compreso bezuclastinib, non equivale a lettura o verifica di una notizia.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Aggiornare la ricevuta solo dopo verifica online.
- Pubblicare solo consegne coerenti e verificabili, senza confondere incremento di versione con nuove funzionalità.
