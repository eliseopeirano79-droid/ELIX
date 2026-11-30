# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedente precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione.

## Lotto corrente

`news-evidence-recovery`, candidato 0.140.0: sei notizie con fonti primarie ricontrollate, ricerca e filtri della rassegna, date di evento/pubblicazione/verifica distinte, collegamento fra gli aggiornamenti su daraxonrasib, ampliamento del capitolo esistente sulle evidenze e quattro casi interattivi.

Le cinque notizie di ottobre recuperate riguardano talazoparib, pembrolizumab, mebufotenin, mitapivat e sviluppo dei vaccini Bundibugyo. La sesta riguarda il percorso di accesso italiano a daraxonrasib comunicato da AIFA il 26 novembre. Le sette notizie precedenti sono preservate esattamente. Il lotto corrente è identificato da ID espliciti: due rassegne nella stessa data non vengono sommate come nuove.

Totali: 4.226 identità, 106 sintesi, 72 contesti PK e 432 campi, 37 bersagli, 67 capitoli (27 estesi, 40 brevi), 13 news. Nessuna nuova identità, sintesi farmacologica, PK o profilo di bersaglio in questo lotto; un capitolo esistente ampliato a 10 sezioni e 1.075 parole. Le nuove notizie collegano le identità già presenti quando esiste una corrispondenza esatta. Nessuna identità viene creata dal solo nome in una notizia.

Ultima pubblicazione verificata prima di questo candidato: 0.139.0, commit `6836985865e947cdbea9caac5facaf623858fc18`, PR132, ricevuta del 30 novembre alle 11:13 UTC. La ricevuta privata successiva al deploy prevale sul checkpoint preparatorio dello stesso lotto/versione.

## Letture e limiti

Registro `data/news-evidence-reading.json`: due abstract completi (JAMA e Lancet/PubMed), quattro comunicati istituzionali completi e pagine metodologiche FDA/EMA/AIFA. Articoli integrali, protocolli, supplementi e position paper EMA/AMA non dichiarati letti. Autorizzazione europea di daraxonrasib riferita da AIFA, senza verifica indipendente dell’atto EC. Accesso italiano ancora in definizione nel documento consultato. Nessuna nuova raccomandazione clinica o posologia. Revisione editoriale mirata del singolo integratore; revisione clinica indipendente aperta.

Nessuna nuova lettura di libri o corsi in questo lotto. Restano validi i precedenti registri della parete e delle penicilline: DAB81–85 non iniziato e appunti FarmacoII PDF38/stampa37 ancora parziali nella figura inferiore. I candidati di ottobre sono deduplicati prima dell’integrazione; l’indice FDA di novembre è soltanto un inventario selettivo, non una revisione di tutte le voci. Bezuclastinib resta da esaminare in un lotto successivo.

## Verifiche e continuità

Superate 57 verifiche dati/contenuti. Ricerca, filtri, date, collegamenti, quattro esercizi e capitolo controllati in otto configurazioni, con tastiera e offline. Aggiornamento reale 0.139→0.140 riuscito con dati salvati conservati. Testata, firma, logo e percorsi /PHARMA/ e /eli/ controllati in 16 configurazioni. Preservati esattamente sette notizie, 66 altri capitoli e dati di catalogo/sintesi/PK/bersagli. Un errore del server Python locale è stato risolto usando l’anteprima Node del progetto e ripetendo con successo la verifica offline.

Prove private in `../../outputs/ELIX-news-evidence-recovery-2026-11-30/`. Questo documento è un checkpoint preparatorio: commit, CI, deploy e verifica online devono essere conclusi prima di dichiarare pubblicato il candidato. La ricevuta non viene aggiornata prima della verifica online.

Completare questo lotto prima del prossimo. Prossimo intervallo di corso: DAB81–85, non iniziato; FII-B38 parziale da conservare. Il prossimo lotto deve scegliere un ampliamento coerente di contenuti e strumenti, senza ripetere capitoli o identità già consegnati. La rassegna può essere aggiornata senza un altro pubblicatore.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Aggiornare la ricevuta solo dopo verifica online.
- Pubblicare solo consegne coerenti e verificabili, senza confondere incremento di versione con nuove funzionalità.
