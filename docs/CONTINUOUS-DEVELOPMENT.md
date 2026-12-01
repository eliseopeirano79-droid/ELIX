# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore alla volta. Questa chat integra e pubblica; nessun incarico ad altre chat né riattivazione di vecchi checkout.

## Priorità aggiornata il 30 novembre 2026

L’utente richiede aggiornamenti sensati dell’app nel suo insieme. La precedenza esclusiva alla teoria e il rinvio indefinito di farmaci, news e laboratori sono superati. Lavorare per consegne coerenti che colleghino teoria, sintesi dei farmaci e strumenti interattivi; aggiornare le news quando ci sono documenti verificati. Non creare una versione per ogni piccolo intervallo di lettura. Mostrare in home ciò che cambia e distinguere nuove identità, sintesi, profili e capitoli.

L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`. La vecchia attività settimanale delle news resta sospesa: nessun secondo pubblicatore e nessuna nuova automazione. Il checkpoint delle news è `../../outputs/ELIX-weekly-news-current.json`.

## Ultima consegna verificata

0.149.0, lotto `joint-target-exposure`, commit `13ffd57ea308a5950bb0e04c529c774c3466818c`, PR144. Ricevuta post-deploy del 1 dicembre alle 04:15:23 UTC: CI, deploy, 325 asset, funzionamento online, aggiornamento148→149 e percorsi storici verificati. La ricevuta `../../outputs/ELIX-latest-verification.json` prevale sul vecchio checkpoint preparatorio149 ed è rimasta invariata in questo ciclo.

Totali pubblicati: 4.226 identità, 129 sintesi, 87 contesti PK, 522 campi, 37 bersagli, 67 capitoli (27 estesi, 40 brevi), 15 notizie. Non conteggiare le bozze seguenti come pubblicazione.

## Lotto in corso: inhibitor-lifecycle

Candidata0.150.0 sul branch `codex/inhibitor-lifecycle`, base della0.149. Integrato laboratorio originale `#/lab/inhibitor-lifecycle`: due percorsi animati di cinque passaggi, pausa e avanzamento manuale, domanda spiegata e confronto fra quantità di due componenti. Il percorso del clavulanato mostra una via selezionata e dichiara quelle omesse; non simula cinetiche o efficacia clinica.

Tre sintesi esistenti ampliate (amoxicillina, clavulanato, avibactam), due nuovi contesti PK della combinazione500/125mgUK:12campi,11documentati e1lacuna esplicita. Nessuna nuova identità o sintesi. Tre sezioni e tre domande in due capitoli esistenti: parete cellulare e formulazioni. Nessun capitolo, bersaglio o notizia nuovo. Totali candidati:129sintesi,89profiliPK,534campi,15notizie; distinti dai totali pubblicati sopra.

Accessi dalla home, dalle tre schede, dai due capitoli e dal laboratorio della parete. La home mantiene raggiungibile il laboratorio precedente in un archivio espandibile. Registro dei lotti, route, cache e CSS integrati. Lettura e revisione: `data/inhibitor-lifecycle-reading.json` e `data/inhibitor-lifecycle-review.json`.

## Letture e limiti

DAB134–140: testo completo e figure controllati. La139 ripete esattamente il testo della30:7pagine esaminate,6nuove pagine testuali uniche e1riesame. Deduplicazione prima del conteggio. Le137–140 sono contesto letto, non nuova integrazione PK/PD. Nessuna nuova lettura Katzung; FII-B39 resta parziale. Nessun libro o corso completato.

Confrontati SmPC UK Augmentin375 e625, testo24/02/2026, nelle sezioni dichiarate nel registro; copie private controllate. SmPC della sospensione400/57: tabella riferita a compresse875/125 riconosciuta e non attribuita alla sospensione. Articolo Ehmann2012 letto in risultati e discussione selezionati; figure originali e supplementi non controllati. La fonte FDA2026 emersa nella ricerca ha restituito404 al download diretto e non è stata usata nel candidato. Nessuna notizia derivata da quel risultato.

Registrati i conflitti su rischio epatico storico, raccomandazioni assolute sulla quantità di clavulanato, irreversibilità universale, indici PK/PD per classe, MIC90 e significato degli intervalli. Nessuna posologia trasferita. Revisione clinica indipendente e disponibilità italiana non verificate.

## Verifiche svolte e prossima azione

Prove in `../../outputs/ELIX-dab-134-140-preparation-2026-12-01/`. Controlli dati67/67; laboratorio su8configurazioni desktop/mobile e temi con10stati per configurazione, tastiera, confronto quantità, play/pausa, arresto e pulizia dei timer. Controllati due profili nell’app, collegamenti da home e capitoli, interazione durante caricamento lento e uso offline. Passati16controlli di marchio e le regressioni di bioequivalenza e laboratorio delle esposizioni. Quattro immagini dell’app effettivamente ispezionate.

Confronto con0.149:4.226identità,87profiliPK e15notizie immutati;126sintesi intatte e tre ampliate senza rimuovere testo precedente;65capitoli intatti,69sezioni e58domande dei due capitoli modificati conservate. Aggiornamento reale149→150 su fixture di file della release precedente: cache, preferiti, progressi, tema e funzionamento offline verificati. La fixture non è un checkout attivo.

Resta il passaggio finale: controlli sui collegamenti dalle schede, commit, CI, deploy e prove online. La ricevuta resta0.149 finché il deploy non è verificato; non dichiarare pubblicata la candidata sulla base di questo checkpoint.

Dopo il lotto: dare precedenza a una nuova animazione del cinema recettoriale con farmaci collegati, verificando copertura e fonti prima di scegliere il meccanismo. La rassegna continua da documenti ufficiali realmente letti. DAB141–145 resta solo inventario dei titoli, senza avviare un nuovo piccolo lotto della stessa famiglia automaticamente.

## Regole

- Conservare ELIX, stile Isoelettrica, testata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, fonti originali o sincronizzate.
- Distinguere inventario, estrazione, lettura completa del testo, controllo delle figure e revisione; deduplicare prima di contare copertura.
- Nei registri pubblici usare appunti e diapositive del corso con anno, lezione, data e pagine; docenti e denominazioni informali restano nei registri privati.
- Nessun PDF, trascrizione o figura della fonte pubblicati.
- Verificare dati, navigazione, desktop/mobile, temi, tastiera, offline e aggiornamento; poi CI, commit, deploy e contenuti online. Ricevuta soltanto dopo verifica online.
- Pubblicare consegne coerenti, senza confondere incremento di versione con nuove funzionalità.
