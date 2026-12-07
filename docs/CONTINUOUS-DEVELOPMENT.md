# Sviluppo continuativo ELIX

Questa chat è l’unico integratore e pubblicatore. Nessun incarico ad altre chat, altro aggiornatore o nuova automazione. Fonti originali, sources/ e sincronizzati sono sola lettura.

## Priorità

Consegne sostanziali nell’app intera: farmaci, animazioni, teoria e news collegate dalla home. Accumulare i passi nello stesso lotto; nessuna versione per soli inventari. Distinguere identità, sintesi, profili PK, bersagli, capitoli e strumenti nuovi o ampliati.

## Ultima pubblicazione verificata

0.176.0, factor-xa-pathways, commit ad06af2a75e35fd60c5ce7605c04211d7c885d65, PR 173. Ricevuta del 7 dicembre dopo CI candidato/main, Pages, verifica online e aggiornamento pubblico 175→176. La ricevuta ../../outputs/ELIX-latest-verification.json prevale sul checkpoint preparatorio del medesimo lotto/versione.

Totali pubblicati: 4.226 identità, 170 sintesi, 97 contesti PK / 582 campi, 55 bersagli, 68 capitoli (47 estesi / 21 brevi), 19 scenari cinema, 16 notizie. Laboratori distinti dagli scenari cinema.

## Lotto in corso: cholesterol-pathways

Candidata 0.177.0, branch codex/cholesterol-pathways. Rosuvastatina ed ezetimibe: due nuove sintesi per identità già presenti, due nuovi profili di prodotto con sei campi ciascuno, Crestor UK ed Ezetrol Irlanda. Nessuna nuova identità. Il sale calcico non eredita automaticamente il profilo. Atorvastatina riceve collegamenti; contenuti scientifici e profilo precedente sono conservati.

Nuovo bersaglio NPC1L1, HMGCR collegato al nuovo capitolo. Esperimento originale: riferimento, statina, ezetimibe e associazione, cinque tappe dal punto d’intervento alla risposta LDLR. Compensazioni descritte, non quantificate. Animazione su richiesta, pausa, arresto su contesto/visibilità/navigazione, tastiera e movimento ridotto. Integrato nei bersagli e nel capitolo.

Nuovo capitolo esteso “Colesterolo e lipoproteine”, otto sezioni e sei autoverifiche. Tutti i 68 capitoli precedenti conservati. Home, schede, bersagli, teoria e laboratorio collegati; le consegne precedenti restano nell’archivio della home.

## Letture, riscontri e limiti

Registro data/cholesterol-reading.json: ventisei testi di pagine selezionate letti, diciassette pagine controllate visivamente. Deduplicazione tramite hash e array espliciti in 152 JSON top-level del catalogo dati: nessuna pagina selezionata trovata già registrata; non deduplicazione semantica universale.

Katzung IX italiana 2014 / XII originale 2012: PDF 715–717, 724–725, 729–730. Rang VIII italiana 2016 / originale 2015: PDF 455, 458, 460–461. Collino II, pacchetto lezioni 2026–27: PDF/slide 249–254 e 281–284. Sbobina Farmaco II, Massimo Collino: lezione 8 del 14/11/2025, PDF 131–133; lezione 11 del 20/11/2025, PDF 182–183. Nessuna nuova lettura Farmaco I o D’Avolio; riuso dei concetti precedenti senza ricontare.

Riscontri selettivi del 7 dicembre: Crestor UK SmPC revisionato 30/03/2026, sezioni 4.1, 4.3–4.5 selezionate, 5.1–5.2. Ezetrol Irlanda HPRA 18/06/2024: PDF 1–4, 7–8, 13–14 letti; versione documentale dichiarata. Commento ufficiale ESC al Focused Update dislipidemie 2025, passaggi sulle terapie LDL e ACS; non lettura integrale della linea guida. PDF ESC non scaricabile (403), nessun controllo delle figure dichiarato. Nessuna disponibilità o rimborsabilità italiana attestata.

Conflitti registrati: ciclosporina e rosuvastatina nelle fonti storiche; valori PK di classe non trasferibili; parent e glucuronide attivo di ezetimibe distinti; recupero della dose distinto dalla radioattività; risultati cardiovascolari allora attesi non presentati come attuali; spiegazioni semplificate della sbobina non importate. Sintesi didattica selettiva, non revisione clinica indipendente.

## News e prosecuzione

Sedici notizie conservate, nessuna nuova in questo lotto. Ultima rassegna generale 1 dicembre; controllo mirato del 7 dicembre sul lotto Xa già pubblicato; prossima rassegna 8 dicembre con recupero e deduplicazione dell’arretrato. I cinque candidati di ottobre non vengono ricontati. Non riattivare l’aggiornatore separato.

Prove private in ../../outputs/ELIX-cholesterol-pathways-2026-12-07/. Totali candidati: 172 sintesi, 99 contesti PK / 594 campi, 56 bersagli, 69 capitoli (48 estesi / 21 brevi). Verifiche locali e stato effettivo nel checkpoint. Prima della consegna servono CI candidato/main, deploy, contenuti online e aggiornamento del client pubblico 176→177. Ricevuta resta 0.176.0 fino alla verifica post-deploy. Se incompleto riprendere solo questo lotto.

Conservare ELIX, stile Isoelettrica, logo trasparente, testata centrata, firma, dati locali e percorsi /PHARMA/ e /eli/. Non modificare ISOELETTRICA.
