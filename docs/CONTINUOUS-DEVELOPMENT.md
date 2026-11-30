# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione.

## Lotto corrente

`cephalosporin-use-context`, candidato0.144.0: cefotaxima e ceftobiprole medocaril ricevono una sintesi; un nuovo contesto PK di ceftobiprole aggiunge sei campi. Un quarto confronto guidato distingue gli impieghi UK/USA e l’esclusione VAP. Il capitolo della parete aggiunge due sezioni e due domande:29 sezioni,32 domande,7.807 parole. Una comunicazione FDA su bezuclastinib più sunitinib diventa una nuova notizia. La home collega direttamente queste novità.

Totali candidati:4.226 identità,117 sintesi,75 contesti PK e450 campi,37 bersagli,67 capitoli (27 estesi,40 brevi),14 news. Nessuna nuova identità, bersaglio o capitolo; ampliato un laboratorio esistente, non contato come nuovo.

Ultima pubblicazione verificata:0.143.0, commit `5f941dbe3d0fccf65096ac66fb1241b6a6ead3b2`, PR138. Ricevuta30novembre21:40UTC, CI e deploy conclusi, asset e funzionamento online verificati. La ricevuta successiva al deploy prevale sul precedente checkpoint preparatorio.

## Letture e limiti

Registro `data/ceph-context-reading.json`: DAB96–100 lette integralmente e controllate visivamente;100 contiene testo in immagine. Integrate96 e99, le altre tre confrontate ma non duplicate perché già coperte dai lotti precedenti. Katzung PDF918/stampa898 riutilizzata senza nuova copertura. FII-B39 resta parziale per la tabella posologica. Nessun libro o corso dichiarato interamente letto.

Prodotti UK cefotaxima e Zevtera, prescrizione USA Zevtera giugno2026 per sezioni e domanda2.2 IDSA luglio2026. Nessun nuovo dosaggio o breakpoint. Il testo cefotaxima conserva breakpoint2019, esclusi dalla sintesi. La notizia FDA24novembre è derivata dal comunicato completo, non da una revisione del trial PEAK o della prescrizione. Le13 notizie precedenti sono preservate. Revisione clinica indipendente aperta.

## Verifiche e continuità

Superati61 controlli di dati, otto configurazioni ciascuno per confronto, news, capitolo e animazione precedente;16 per marchio e navigazione. Offline e aggiornamento reale0.143→0.144 verificati con dati salvati conservati. Preservate115 sintesi,74 profili,13 news e66 altri capitoli. Commit, CI, deploy e funzionamento online da verificare. Risultati nel checkpoint e in `data/development-progress.json`. Ricevuta mantenuta alla0.143.0 fino a deploy e funzionamento online verificati. Prove private in `../../outputs/ELIX-cephalosporin-use-context-2026-11-30/`.

Completare questo lotto prima di iniziare DAB101–105. Non imporre una notizia per ogni consegna. L’inventario non equivale a verifica.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Ricevuta soltanto dopo verifica online.
- Pubblicare consegne coerenti, senza confondere incremento di versione con nuove funzionalità.
