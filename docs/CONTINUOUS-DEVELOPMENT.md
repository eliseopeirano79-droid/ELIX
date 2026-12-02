# Sviluppo continuativo ELIX

Un solo lotto e un solo integratore: questa chat. Nessun incarico ad altre chat, vecchio checkout riattivato o secondo pubblicatore.

## Priorità dell’utente

Dal 30 novembre 2026 l’utente chiede aggiornamenti sostanziali nell’app intera: farmaci, news, animazioni e teoria. Collegare i contenuti in consegne utilizzabili; non creare versioni per piccoli intervalli di lettura. Home con novità comprensibili e accessi diretti. Distinguere identità, sintesi, profili PK, capitoli e strumenti. L’unica attività continuativa resta `segui-lo-sviluppo-di-pharma`; l’aggiornatore separato delle news resta sospeso.

## Ultima pubblicazione verificata

0.152.0, lotto `thyroid-replacement`, commit 8778edccafb590a4d380e1c1951bc71fc9665302, PR147. Ricevuta post-deploy 02/12/2026 20:07UTC: CI e deploy completati, 346 file online, desktop/mobile, aggiornamento reale151→152, offline e accessi storici verificati. La ricevuta `../../outputs/ELIX-latest-verification.json` prevale sui documenti preparatori del medesimo lotto/versione.

Totali pubblicati: 4.226 identità, 131 sintesi, 91 contesti PK, 546 campi, 38 bersagli, 67 capitoli (27 estesi/40 brevi), 15 notizie, 6 scenari cinema. La0.152 ha aggiunto due sintesi e due profili di prodotto per T4/T3, un profilo TR e una sezione tiroidea; nessuna nuova identità o animazione.

## Lotto in corso: thyroid-synthesis

Candidata0.153.0, branch `codex/thyroid-synthesis`, base0.152. Tre sintesi mancanti: metimazolo/tiamazolo (una sola identità), carbimazolo e propiltiouracile. Un profilo PK Wockhardt UK di PTU con sei campi; un profilo dell’enzima TPO; un laboratorio originale su profarmaco, sintesi, riserva e conversione. Quattro scelte di farmaco, due cause dell’eccesso, quattro passaggi. Controlli di avanzamento, animazione, pausa e tastiera; riduzione del movimento e arresto quando la pagina è nascosta o si cambia percorso.

Una sezione e due autoverifiche aggiunte al capitolo tiroideo; le precedenti26sezioni e31domande sono conservate. Home→laboratorio→farmaco→bersaglio→teoria, con accessi alle consegne precedenti. Nessuna nuova identità, notizia, capitolo o scenario del cinema. Totali candidati: 134 sintesi, 92 contesti PK, 552 campi, 39 bersagli; il resto conservato.

## Lettura, prove e limiti

Registri `data/thyroid-synthesis-reading.json` e `data/thyroid-synthesis-review.json`. Katzung IX italiana2014 (originale XII2012): PDF792–794 testi riletti,793–794 anche viste. FarmacoI2025–26: PDF815 riletta e vista, figura incorporata dal Katzung2009: non fonte indipendente. Zero nuove pagine locali uniche. Dati UK/USA, NICE e informazione ATA confrontati selettivamente. NICE accessibile solo nei passaggi ufficiali indicizzati; nessuna lettura integrale. Nessuna nuova lettura di altri libri o corsi.

PK di PTU distinta dai numeri storici. Nessun profilo numerico inventato per metimazolo o carbimazolo; l’attribuzione ambigua di un parametro nel documento del carbimazolo resta una lacuna. TPO distinta da TR e dalla conversione periferica. Il laboratorio non svuota istantaneamente le riserve e non presenta PTU come terapia della tiroidite distruttiva. Nessuna dose, efficacia quantitativa, previsione clinica o disponibilità italiana inferita; nessuna revisione clinica indipendente.

Prove private in `../../outputs/ELIX-thyroid-synthesis-2026-12-02/`. Controlli locali: 70 script dati; 32 stati del modello; 64 combinazioni browser e256stati;24configurazioni delle nuove schede;16delle precedenti schede tiroidee;8del capitolo;16del marchio. Offline, ricerca, percorsi, preferiti, progressi, temi e aggiornamento reale152→153 controllati. Prima di dichiarare la pubblicazione: commit, CI sul commit esatto, deploy concluso, file e comportamento online e aggiornamento pubblico. Consultare il checkpoint per gli esiti successivi; la ricevuta resta0.152 fino a verifica completa.

Notizie:15 conservate; ultimo controllo01/12/2026, prossima rassegna settimanale08/12/2026 nel flusso unico. DAB141–145 resta inventario dei titoli non letto, non intervallo automatico. Se incompleto riprendere questo lotto; dopo la sua consegna non aprire un secondo lotto nello stesso ciclo.

## Vincoli

Conservare ELIX, stile Isoelettrica, testata centrata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, sources/, originali o sincronizzati. Deduplicare e separare inventario, estrazione, lettura, figure e revisione. Pubblicare solo sintesi e visualizzazioni originali. Fonti ufficiali aggiornate per affermazioni cliniche; lacune e conflitti espliciti. Ricevuta soltanto dopo deploy verificato.
