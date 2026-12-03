# Sviluppo continuativo ELIX

Un solo integratore e pubblicatore: questa chat. Nessun incarico ad altre chat, vecchio checkout riattivato o nuova automazione.

## Priorità dell’utente

Dal 30 novembre 2026: aggiornamenti sostanziali nell’app intera, collegando farmaci, animazioni, teoria e news in consegne utilizzabili. Nessuna versione per piccoli intervalli di lettura. Home con novità comprensibili e accessi diretti. Distinguere identità, sintesi, profili PK, capitoli e strumenti. L’unico flusso continuativo è `segui-lo-sviluppo-di-pharma`; l’aggiornatore separato delle news resta sospeso.

## Ultima pubblicazione verificata

0.155.0, lotto `incretin-secretion`, commit c8c761cbfd26278bfb18b59c8c29cac77be2b88f, PR 150. Ricevuta post-deploy del 2 dicembre 2026 alle 23:19 UTC: CI e deploy completati, 368 file online verificati, desktop/mobile, aggiornamento pubblico 154→155, offline e accessi storici verificati. La ricevuta `../../outputs/ELIX-latest-verification.json` prevale sui documenti preparatori del medesimo lotto/versione.

Totali pubblicati: 4.226 identità, 138 sintesi, 92 contesti PK, 552 campi, 41 bersagli, 67 capitoli (28 estesi/39 brevi), 15 notizie, 8 scenari cinema. La 0.155 ha aggiunto dulaglutide, due addenda UE a semaglutide e tirzepatide, GLP1R, un cinema e otto sezioni di teoria.

## Lotto in corso: katp-secretagogues

Candidata 0.156.0, branch `codex/katp-secretagogues`, base 0.155. Tre nuove sintesi per glimepiride, gliclazide e repaglinide: identità già presenti nel catalogo. Nessun nuovo profilo PK. Profilo del complesso KATP della β-cellula, con Kir6.2 distinto da SUR1. Cinema originale a sei passaggi, due contesti del glucosio e tre interventi (nessuno, sulfonilurea, glinide): corrente uscente di K⁺, chiusura, depolarizzazione, ingresso di Ca²⁺ e fusione del granulo. Nessuna simulazione di dosi o quantità secrete.

Sei sezioni originali e quattro autoverifiche ampliano `metabolismo-diabetico`: totale 18 sezioni e 10 domande. Le dodici sezioni precedenti sono conservate. Home, ricerca, schede, bersaglio, teoria, GLP1R e INSR sono collegati. Totali candidati: 141 sintesi, 42 bersagli, 9 scenari cinema; identità, 92 PK, 67 capitoli e 15 notizie invariati. 84 fonti importate restano senza sintesi. Nessun secondo lotto nel ciclo.

## Fonti e limiti

Registri `data/katp-secretagogues-reading.json` e `data/katp-secretagogues-review.json`. Originali verificati con SHA-256 e invariati. Nuova lettura completa del testo estratto di Katzung PDF 866–869 (stampa 846–849), Rang & Dale PDF 607–609 e Collino II 2026–2027 PDF 462–468: 14 pagine nuove. Katzung 856 e Rang 598 riutilizzate senza conteggiarle nuovamente. Controllo visivo di Katzung 868, Rang 608 e tutte le sette pagine Collino: 9 pagine; i piccoli numeri della tabella Rang 31.3 non sono stati validati né usati. Edizioni e docente distinti nel registro. Nessun intero libro/corso dichiarato letto; nessuna nuova lettura attribuita a Farmaco I, D’Avolio o Serpe.

Documenti di prodotto consultati il 3 dicembre: NovoNorm EMA, gliclazide MR 30 mg HPRA (RCP del 2020 ancora collegato da licenza autorizzata, prodotto non commercializzato in Irlanda) e glimepiride DailyMed (etichetta USA riconfezionata, settembre 2026). Sezioni selezionate tracciate; nessuna verifica della disponibilità italiana. Parte iniziale dell’abstract Koster 1999 e abstract Proks 2014, non articoli completi. Confronto mirato con NICE NG28, aggiornamento febbraio 2026, §§1.31.1–1.31.2 e motivazione sulla fragilità; non lettura integrale né confronto sistematico delle linee guida.

Conflitti esplicitati: corrente di K⁺ distinta da accumulo massivo, CYP2C8 della repaglinide distinto dal vecchio accento su CYP3A4, collocazioni storiche non trasformate in raccomandazioni attuali. Sintesi didattica, non revisione clinica indipendente. Nessun PDF, figura o trascrizione originale pubblicato.

## Verifica e prosecuzione

Prove private in `../../outputs/ELIX-katp-secretagogues-2026-12-03/`. Verifica locale: 73 script dati; 288 stati del nuovo cinema su 8 configurazioni e 24 configurazioni delle schede; 192 stati del precedente GLP1R; 16 configurazioni del marchio. Verificati ricerca, collegamenti, tastiera, movimento effettivo, riduzione delle animazioni, arresto in pausa/cambio contesto/uscita, offline e aggiornamento reale 155→156 con preferiti, progressi e tema conservati. Confronto strutturale: tutte le 138 sintesi precedenti, 92 PK, 41 bersagli, 66 altri capitoli, catalogo e news conservati.

Prima di dichiarare la pubblicazione: commit, CI sul commit esatto, deploy concluso, file e comportamento online e aggiornamento pubblico 155→156. Ricevuta ancora 0.155 fino alla verifica completa. Se incompleto riprendere questo lotto. Nel ciclo successivo scegliere un solo meccanismo ancora sintetico collegato a schede mancanti; intervalli di lettura da delimitare e deduplicare prima di iniziare. Visualizzazioni, altre sintesi e profili restano nel backlog.

News: 15 conservate, ultima rassegna 1 dicembre 2026, prossima 8 dicembre. La home distingue la nuova consegna dell’app dalla rassegna delle notizie.

## Vincoli

Conservare ELIX, stile Isoelettrica, testata centrata, logo trasparente, firma, dati locali e accessi /PHARMA/ e /eli/. Non modificare ISOELETTRICA, sources/, originali o sincronizzati. Separare inventario, estrazione, lettura, figure e revisione. Pubblicare solo sintesi e visualizzazioni originali. Fonti ufficiali aggiornate per affermazioni cliniche; lacune e conflitti espliciti. Ricevuta soltanto dopo deploy verificato.
