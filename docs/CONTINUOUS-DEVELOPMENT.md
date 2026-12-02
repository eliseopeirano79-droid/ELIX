# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore: questa chat. Nessun incarico ad altre chat, vecchio checkout riattivato o secondo pubblicatore.

## Priorità dell’utente

Dal30novembre2026 l’utente chiede aggiornamenti sostanziali nell’app intera: farmaci, news, animazioni e teoria. Collegare i contenuti in consegne utilizzabili; non creare versioni per piccoli intervalli di lettura. Home con novità comprensibili e accessi diretti. Distinguere identità, sintesi, profili PK, capitoli e strumenti. L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`; l’aggiornatore separato delle news resta sospeso.

## Ultima pubblicazione verificata

0.150.0, lotto `inhibitor-lifecycle`, commit209202fdbedfbd93dfb20d3881842b0374fdc0a9, PR145. Ricevuta post-deploy01/12/2026 05:50UTC: controlli, deploy,334file pubblicati, prove online, aggiornamento reale149→150 e percorsi storici verificati. La ricevuta `../../outputs/ELIX-latest-verification.json` prevale sui documenti preparatori della stessa versione e dello stesso lotto.

Totali pubblicati:4.226identità,129sintesi,89contestiPK,534campi,37bersagli,67capitoli (27estesi/40brevi),15notizie,5scenari del cinema. La0.150 ha aggiunto un laboratorio con due percorsi animati, ampliato tre sintesi esistenti, aggiunto due contesti PK e tre sezioni in due capitoli; nessuna nuova identità o notizia.

## Lotto in corso: nicotinic-cinema

Candidata0.151.0, branch `codex/nicotinic-cinema`, base0.150. Nuovo sesto scenario del cinema `#/cinema/NACHR_MUSCLE`: acetilcolina e rocuronio, due percorsi di sei passaggi, disegno originale del canale, movimento, pausa, velocità, selezione diretta, tastiera e domanda spiegata. Collegamenti da home, rocuronio, bersaglio e teoria colinergica. I cinque scenari GPCR e le relative strutture3D restano disponibili. Il nuovo scenario non ha un modello atomico associato.

Nessuna nuova identità, sintesi, contestoPK, notizia, monografia del bersaglio o sezione teorica. Le modifiche ai collegamenti non sono conteggiate come ampliamento scientifico. Un nuovo scenario di cinema, non una nuova copia del laboratorio neuromuscolare precedente.

## Letture, deduplicazione e limiti

Registro `data/nicotinic-cinema-reading.json`, revisione `data/nicotinic-cinema-review.json`. Rang&Dale8ªitaliana2016, cap.13, PDF253–254: testo riesaminato e due pagine controllate visivamente; stesso hash e pagine già nel registro neuromuscolare del24ottobre. Zero nuove pagine testuali uniche, due riletture.268–271 riusate dal registro precedente, non ricontate. Marginalia e figure originali non pubblicati. Nessuna nuova lettura completa Katzung, slide o corso.

SmPC UK rocuronio Kalceks, testo02/04/2026: ricontrollo selettivo del meccanismo e del rischio di paralisi respiratoria. Jha/Auerbach2010: abstract PubMed letto; testo PMC non letto per controllo del browser. Risolto il conflitto con l’enunciato assoluto del testo storico sui due siti: il legame favorisce l’apertura, che è probabilistica. Nessun parametro sperimentale murino trasferito al paziente. IUPHAR richiede accesso: pagina completa non letta. Nessuna nuova raccomandazione clinica, dose, TOF, durata o previsione di recupero. Non è revisione clinica indipendente.

## Verifiche e ripresa

Prove private in `../../outputs/ELIX-nicotinic-cinema-2026-12-01/`. Controlli dati68/68 e primo controllo cinema su8configurazioni (1440/768/390/320, chiaro/scuro),12stati ciascuna, tastiera, pausa, arresto, pulizia dei timer, caricamento lento e offline passati. Quattro immagini definitive effettivamente controllate. Passati i controlli sui cinque GPCR,80combinazioni di schede/viewport/tema, laboratorio0.150, marchio16configurazioni, conservazione integrale dei contenuti e aggiornamento reale150→151. Verificare il checkpoint per lo stato più recente.

Prima di pubblicare: verificare commit, CI, deploy, contenuti e aggiornamento online. La ricevuta resta0.150 finché tutto è verificato. Non dichiarare pubblicata la candidata sulla base di questo file.

Dopo il lotto: rivalutare una lacuna di farmacologia fuori dalla famiglia antibiotica e controllare la rassegna ufficiale nel flusso principale. `../../outputs/ELIX-weekly-news-current.json` registra15notizie già integrate; i cinque candidati27ottobre sono già nella0.140. Nessuna notizia nuova inventata o ricontata. DAB141–145 resta inventario dei titoli non letto, non intervallo da ripetere automaticamente. Non avviare un terzo lotto nello stesso ciclo.

## Vincoli

Conservare ELIX, stile Isoelettrica, testata centrata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, sources/, originali o sincronizzati. Deduplicare e separare inventario, estrazione, lettura, figure e revisione. Pubblicare solo sintesi e visualizzazioni originali. Fonti ufficiali aggiornate per affermazioni cliniche; lacune e conflitti espliciti. Ricevuta soltanto dopo deploy verificato.
