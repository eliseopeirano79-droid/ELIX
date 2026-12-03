# Sviluppo continuativo ELIX

Questa chat è l’unico integratore e pubblicatore. Non inviare incarichi ad altre chat, creare automazioni o riattivare vecchi checkout. Fonti originali, sources/ e sincronizzati sono sola lettura.

## Priorità

Consegne sostanziali nell’app intera: farmaci, animazioni, teoria e news, collegate dalla home. Nessuna versione per soli inventari o piccoli intervalli di lettura. Distinguere identità, sintesi, ampliamenti, profili PK, bersagli, capitoli e strumenti. L’aggiornatore separato delle news resta sospeso; unico flusso segui-lo-sviluppo-di-pharma.

## Ultima pubblicazione verificata

0.167.0, natriuretic-balance, commit 6b1cafd202be29c1ab7a39cf2aff53bb6e736045, PR162. Ricevuta post-deploy del 03/12/2026: CI candidato/main, deploy, 464 file online, desktop/mobile, aggiornamento pubblico166→167, offline e accessi storici verificati.

Totali pubblicati: 4.226 identità, 161 sintesi, 92 contesti PK, 552 campi, 54 bersagli, 68 capitoli (39 estesi/29 brevi), 15 notizie e 19 scenari cinema. La ricevuta ../../outputs/ELIX-latest-verification.json prevale sul checkpoint preparatorio del medesimo lotto/versione.

## Lotto in corso: cardiac-excitability

Candidata 0.168.0, branch codex/cardiac-excitability, base 0.167. Una nuova sintesi dell’identità esistente flecainide CHEMBL652/C01BC04; adenosina CHEMBL477 e amiodarone CHEMBL633 ampliati preservando campi, fonti e contesti PK precedenti. Il nuovo contesto nodale dell’adenosina in bolo resta distinto dall’infusione diagnostica della scheda storica. Nessuna nuova identità, posologia o profilo PK.

Il capitolo antiaritmici esisteva: ampliato da quattro brevi sezioni a otto sezioni approfondite e sei autoverifiche. Conservati tessuti, Vaughan Williams, proaritmia e automatismo/ivabradina. Gli altri 67 capitoli restano identici. Nuovo profilo ADORA1/A1, identità umana P30542 verificata con UniProt. Conservati SCN5A, KCNH2 e HCN4.

Laboratorio originale cardiac-excitability: quattro modalità e cinque passaggi, con confronto della distanza fra impulsi per il recupero dal blocco sodico. Due pannelli distinguono miocita e cellula nodale; i grafici sono originali, qualitativi e senza calibrazione, non ECG. SA e AV raggruppati soltanto per evidenziare il contributo calcico nodale. Effetti non rappresentati non sono effetti assenti. Riproduzione manuale, pausa, arresto a fine percorso/cambio contesto/visibilità/route, tastiera e riduzione delle animazioni. Nessuna dose, concentrazione, occupazione dei canali o prognosi calcolata.

Home, farmaci, bersagli e capitolo collegati; percorsi precedenti nell’archivio. Totali candidati: 162 sintesi, 55 bersagli, 68 capitoli (40 estesi/28 brevi). Nuovo laboratorio distinto dai 19 scenari cinema. Identità, 92 PK e 15 notizie invariati.

## Fonti e limiti

Registri data/cardiac-excitability-reading.json e data/cardiac-excitability-review.json. Testo estratto letto in 38 pagine PDF: Katzung12, Rang5, Collino FarmacoII16, sbobina5. Tre pagine di sbobina sono riuso già presente; quattro pagine di testo C2 sono fuori nucleo. Risultano 31 nuove pagine di testo pertinenti e due pagine pertinenti con testo solo nell’immagine (C2 221 e234), controllate visivamente. Venti pagine controllate visivamente in totale. C2PDF211 ha solo il numero nell’estrazione e non è stata vista: non contata come contenuto letto. FII67: solo intestazione per data/docente, non pagina completa.

Katzung IX italiana2014/XII originale2012: PDF272–275,278–281,287–289,292. Rang VIII italiana2016: PDF390,392,408,410–411; manoscritti esclusi. Collino raccolta2026–27: nucleo PDF219–226,230–235. Sbobina lezione4 del04/11/2025: PDF82–83; lezione5 del05/11/2025: PDF84–86. FII84 già letto; FII85–86 quasi coincidenti con CII5PDF2–3 già letti, non conteggiati come nuove pagine uniche. Le figure di FII82 ripetono C2 220/222.

Deduplicazione iniziale su511registri; pagine aggiuntive riconciliate dopo la lettura nel controllo dell’unione. Il limite temporale è registrato, senza retrodatare il controllo. Non deduplicazione semantica completa di tutte le edizioni. FarmacoI Collino/Serpe: orientamento degli indici automatici; D’Avolio e sbobine Serpe non riletti in questo lotto. Nessun libro, corso o lezione dichiarato interamente letto.

Fonti ufficiali controllate03/12/2026: SmPC UK flecainide (testo12giugno2026), adenosina iniettabile (18febbraio2026), amiodarone orale (7ottobre2026), sezioni delimitate nei registri. Linee guida ESC2019SVT/2024FA: estratti indicizzati dalle pubblicazioni primarie; accesso OUP integrale non riuscito, non intera guida. Disponibilità/rimborsabilità italiane non verificate; nessuna revisione clinica indipendente.

Conflitti principali: QT/QRS/JT della flecainide; fase0 nodale calcica; rientro con blocco unidirezionale; durata del potenziale distinta da refrattarietà; ivabradina su HCN, non su cAMP; cAMP attiva PKA; amiodarone multicanale e sotalolo anche beta-bloccante; errore materiale dell’intervallo PK in C2 234 non trasferito. Nessun PDF, trascrizione o figura originale pubblicati.

## Verifica e prosecuzione

Prove private in ../../outputs/ELIX-cardiac-excitability-2026-12-03/. Verificati localmente: 85 programmi dati, 320 stati del laboratorio in 8 configurazioni, 24 configurazioni farmaci e 32 bersagli, ricerca/navigazione, movimento, tastiera, desktop/mobile, offline, aggiornamento167→168 e conservazione dei salvataggi. Controllati anche branding e laboratorio natriuretico precedente. Corretto un accavallamento mobile; alcuni avvii iniziali hanno superato30s, poi catture e matrice completa isolate sono riuscite: causa non identificata, log conservati. Restano CI sul commit esatto, deploy concluso, verifica online e aggiornamento pubblico. La ricevuta resta0.167 fino al completamento. Se incompleto riprendere questo lotto senza iniziarne un altro.

News: 15 conservate, ultima rassegna1dicembre, prossima8dicembre. Le novità dell’app restano separate dalla rassegna clinica. Conservare ELIX, stile Isoelettrica, logo trasparente, testata centrata, firma, dati locali e percorsi /PHARMA/ e /eli/. Non modificare ISOELETTRICA.

Dopo il completamento: scegliere un solo nucleo coerente ancora sintetico, previo inventario; nessun altro capitolo è già assegnato. La rassegna settimanale resta nel medesimo flusso.

## Correzione nello stesso lotto: avviso aggiornamenti

La0.168 è stata integrata con PR163 e pubblicata (654a00ba35b002472e7147784cbed8265b21fb59). Verificati472file online e laboratorio completo; nella prima sessione pubblica lasciata aperta167→168 il banner non è comparso entro180s. Causa di quel tentativo non stabilita. La riproduzione controllata con vecchi file verificati e nuovi file scaricati dal sito è riuscita, inclusi salvataggi e offline.

Riprodotto separatamente un difetto certo: la prima installazione senza reload manteneva per sempre disabilitato il banner per quella pagina. La candidata0.168.1 ricorda la prima acquisizione del controller e annuncia gli aggiornamenti successivi; test dedicato nello stesso controllo browser. Nessun ulteriore contenuto, capitolo, farmaco o notizia. Lotto aperto fino a CI/deploy e verifica pubblica168→168.1. Ricevuta precedente conservata.

Correzione verificata localmente: primo avvio0→1banner dopo il secondo worker;32configurazioni del banner, ingrandimento testo, tastiera e mancata duplicazione;85programmi dati; aggiornamento reale168→168.1 con cacheHTTP calda, salvataggi e offline conservati.
