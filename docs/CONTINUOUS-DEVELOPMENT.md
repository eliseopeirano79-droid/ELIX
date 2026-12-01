# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione. Il checkpoint delle news è `../../outputs/ELIX-weekly-news-current.json`.

## Lotto corrente

`joint-target-exposure`, candidato 0.149.0. Laboratorio originale con accesso diretto dalla home: tre scenari di esposizione normalizzata e due distribuzioni di dieci profili inventati distinguono sovrapposizione temporale e probabilità congiunta. Animazione controllabile, tastiera, domanda spiegata e collegamenti alle schede.

Una nuova sintesi del ceftolozane su identità già presente, distinta dal solfato. Ampliate ceftazidime, avibactam e tazobactam. Quattro contesti PK per i due componenti di Zerbaxa e Zavicefta: 24 campi, 22 documentati e due lacune esplicite. Conservato il contesto Emblaveo di avibactam. Tre sezioni e tre domande ampliano il capitolo della parete a 45 sezioni e 48 domande. Totali candidati: 4.226 identità, 129 sintesi, 87 contesti PK, 522 campi, 37 bersagli, 67 capitoli (27 estesi, 40 brevi), 15 notizie. Nessuna nuova identità, bersaglio, capitolo o notizia.

Ultima pubblicazione verificata: 0.148.0, commit `202faa73a4ffeb39c475c690caf883099f3290ab`, PR143. Ricevuta del 1 dicembre alle 03:09:45 UTC: CI, deploy, 318 asset e funzionamento online verificati. La ricevuta successiva al deploy prevale sul checkpoint preparatorio per batch/versione coincidenti.

## Letture e limiti

Registro `data/joint-exposure-reading.json`: DAB126–133, otto nuove letture complete del testo e otto controlli delle figure dopo deduplicazione. Nessuna nuova lettura di Katzung; FII-B39 resta parziale. Le pagine134–145 sono solo inventariate per titolo. Nessun libro o corso dichiarato completato.

Confrontate sezioni degli SmPC UK Zerbaxa (testo 14/08/2023) e Zavicefta (08/2025). Letti abstract, introduzione iniziale e paragrafi selezionati della discussione di O’Jeanson et al., DOI10.1093/jac/dkae375, online2024/volume2025; non intero articolo o supplementi. Gli altri articoli riprodotti nelle slide non sono dichiarati letti integralmente. Conflitti registrati: AUC e tempo non intercambiabili, didascalia/pannello128, rapporti di dose e concentrazione, probabilità marginali e congiunta, rischio di trasformare una simulazione in aumento automatico delle dosi.

Modelli senza calibrazione clinica, nessuna dose individuale o previsione di guarigione. Revisione clinica indipendente e disponibilità italiana non verificate. Le15 news conservano fonti e date della propria revisione; nessuna notizia storica riproposta come nuova.

## Verifiche e continuità

Prove private in `../../outputs/ELIX-wall-next-2026-12-01/`. Il confronto con la0.148 preserva tutti i contenuti precedenti:125 sintesi immutate e3ampliate conservandone il testo,83profiliPK,15news,42sezioni e45domande,66altri capitoli. Superati66controlli di dati,8configurazioni del laboratorio e del capitolo,16configurazioni di marchio/navigazione e aggiornamento locale0.148→0.149. Controllate le immagini desktop/mobile e il caricamento lento. Completare CI, deploy e verifica online. La ricevuta resta alla0.148 fino al completamento reale.

Riprendere questo lotto prima di qualsiasi altra espansione. Prossimo intervallo DAB134–140: solo inventario dei titoli, non lettura. I capitoli già consegnati non vanno riassegnati.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Ricevuta soltanto dopo verifica online.
- Pubblicare consegne coerenti, senza confondere incremento di versione con nuove funzionalità.
