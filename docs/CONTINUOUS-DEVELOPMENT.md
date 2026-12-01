# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione. Il checkpoint delle news è `../../outputs/ELIX-weekly-news-current.json`.

## Ultima consegna verificata

0.149.0, lotto `joint-target-exposure`, commit `13ffd57ea308a5950bb0e04c529c774c3466818c`, PR144. Ricevuta post-deploy del 1 dicembre alle 04:15:23 UTC: CI, deploy, 325 asset, funzionamento online, aggiornamento148→149 e percorsi storici verificati. La ricevuta `../../outputs/ELIX-latest-verification.json` prevale sul vecchio checkpoint preparatorio149 ed è rimasta invariata in questo ciclo.

Totali pubblicati: 4.226 identità, 129 sintesi, 87 contesti PK, 522 campi, 37 bersagli, 67 capitoli (27 estesi, 40 brevi), 15 notizie. Non conteggiare le bozze seguenti come pubblicazione.

## Lotto in corso: inhibitor-lifecycle

Branch `codex/inhibitor-lifecycle`, base della0.149. Nessuna versione nuova assegnata. Preparato un laboratorio originale su legame covalente e reversibilità: due percorsi di cinque passaggi, animazione controllabile, domanda spiegata e confronto fra quantità di due componenti. Il percorso del clavulanato mostra una via selezionata e dichiara quelle omesse; non simula cinetiche o efficacia clinica.

Preparati tre ampliamenti delle sintesi esistenti (amoxicillina, clavulanato, avibactam) e due contesti PK della combinazione500/125mgUK:12campi,11documentati e1lacuna esplicita. Nessuna nuova identità o sintesi. Preparati tre testi e tre domande: uno nel capitolo delle formulazioni e due in quello della parete. Nessun capitolo o bersaglio nuovo. Non sono ancora integrati nell’app.

File: `elix-inhibitor-lifecycle.js`, CSS omonimo, `elix-inhibitor-lifecycle-batch.js`, `data/inhibitor-lifecycle-draft.json`, `data/inhibitor-lifecycle-reading.json`. Il registro dei lotti, le route, la home e la cache non sono ancora modificati.

## Letture e limiti

DAB134–140: testo completo e figure controllati. La139 ripete esattamente il testo della30:7pagine esaminate,6nuove pagine testuali uniche e1riesame. Deduplicazione prima del conteggio. Le137–140 sono contesto letto, non nuova integrazione PK/PD. Nessuna nuova lettura Katzung; FII-B39 resta parziale. Nessun libro o corso completato.

Confrontati SmPC UK Augmentin375 e625, testo24/02/2026, nelle sezioni dichiarate nel registro; copie private controllate. SmPC della sospensione400/57: tabella riferita a compresse875/125 riconosciuta e non attribuita alla sospensione. Articolo Ehmann2012 letto in risultati e discussione selezionati; figure originali e supplementi non controllati. La fonte FDA2026 emersa nella ricerca ha restituito404 al download diretto e non è stata usata nel candidato. Nessuna notizia derivata da quel risultato.

Registrati i conflitti su rischio epatico storico, raccomandazioni assolute sulla quantità di clavulanato, irreversibilità universale, indici PK/PD per classe, MIC90 e significato degli intervalli. Nessuna posologia trasferita. Revisione clinica indipendente e disponibilità italiana non verificate.

## Verifiche svolte e prossima azione

Prove private in `../../outputs/ELIX-dab-134-140-preparation-2026-12-01/`. Passati controlli del modello e dei due profili candidati, conservazione dei profili precedenti e idempotenza dei tre ampliamenti. Anteprima separata:8configurazioni desktop/mobile e temi,10stati per configurazione, tastiera, confronto quantità, play/pausa, arresto finale, cambio pannello e pulizia dei timer. Tre immagini effettivamente ispezionate. Nessuna verifica offline, aggiornamento o navigazione reale dell’app attribuita a questa anteprima.

Riprendere questo lotto prima di altro lavoro: integrare laboratorio/home/route, dati, tre sezioni e domande; completare revisione e verifiche dell’app; assegnare una versione alla consegna coerente; poi commit, CI, deploy e prove online. Solo dopo aggiornare la ricevuta. Intervallo successivo DAB141–145 ancora solo inventario dei titoli, da rinviare fino al completamento del lotto corrente.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Ricevuta soltanto dopo verifica online.
- Pubblicare consegne coerenti, senza confondere incremento di versione con nuove funzionalità.
