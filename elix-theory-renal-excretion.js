/* Original educational synthesis; bounded sources in the reading manifest. */
export const THEORY_RENAL_EXCRETION={
  "id": "clearance-biliare-renale",
  "volume": 3,
  "title": "Escrezione renale, biliare e clearance totale",
  "lead": "Tre frecce nel nefrone: perché il probenecid cambia in modo diverso il destino di urato e penicilline.",
  "format": "extended",
  "reviewedAt": "2026-12-06",
  "reviewStatus": "revisione_editoriale_mirata_eseguita_non_validazione_clinica",
  "readingManifest": "./data/renal-excretion-reading.json",
  "coverage": "Nove sezioni e otto autoverifiche; letture circoscritte e riuso dichiarato. Non revisione clinica indipendente.",
  "sections": [
    {
      "id": "ren-bilancio",
      "title": "Prima della clearance: segui una quantità",
      "text": "Un farmaco può lasciare il sangue, entrare in un organo e poi ritornare in circolo. L’ingresso nel rene non è quindi sinonimo di eliminazione definitiva. Per ragionare serve prima una sostanza ben definita: composto immodificato, metabolita oppure radioattività totale. Misure riferite a specie diverse non sono intercambiabili.\n\nNel rene il bilancio concettuale è quantità escreta uguale quantità filtrata più quantità secreta meno quantità riassorbita. Le tre voci descrivono flussi, non tre gruppi di farmaci separati: una stessa sostanza può partecipare a più passaggi. La secrezione sposta sostanza dal sangue verso il lume; il riassorbimento la riporta dal lume verso il sangue.\n\nL’animazione isolerà queste frecce per renderle leggibili. Nell’organismo non si attivano una dopo l’altra premendo un pulsante: molti nefroni lavorano contemporaneamente e i processi si sovrappongono. La mappa serve a identificare quale componente del bilancio cambia, prima di prevedere l’esito complessivo.",
      "refs": [
        "R-REN",
        "S-REN"
      ]
    },
    {
      "id": "ren-filtrazione",
      "title": "Filtrazione: conta la quota libera",
      "text": "Nel modello di sola filtrazione, la velocità di ingresso nel filtrato dipende dalla concentrazione libera nel plasma e dalla filtrazione glomerulare. Se la clearance viene calcolata usando la concentrazione plasmatica totale, il valore atteso è approssimativamente fu × GFR, dove fu è la frazione non legata alle proteine. Si assumono libera filtrabilità della molecola e assenza di altri processi.\n\nQuesto dettaglio corregge una scorciatoia frequente: una clearance inferiore alla GFR non prova da sola che vi sia riassorbimento. Anche il legame proteico può produrre quel risultato. Viceversa una clearance superiore al riferimento di sola filtrazione suggerisce un contributo secretorio, ma va interpretata conoscendo il denominatore della misura.\n\nIl complesso farmaco–albumina non viene rappresentato mentre attraversa il filtro. Il legame è però reversibile: mentre la quota libera viene rimossa, altra sostanza può dissociarsi. Legame elevato non significa necessariamente eliminazione renale trascurabile, soprattutto se sono presenti vie tubulari efficienti. Non assegnare una soglia di GFR uguale per tutti i farmaci.",
      "refs": [
        "R-REN",
        "S-REN"
      ]
    },
    {
      "id": "ren-secrezione",
      "title": "Secrezione: due membrane, non un foro unico",
      "text": "Il sangue che percorre i capillari peritubulari può consegnare molecole alle cellule tubulari. Per arrivare nel lume una sostanza attraversa prima la membrana rivolta al sangue e poi quella rivolta all’urina. La secrezione netta è il risultato della sequenza: disegnare una sola freccia è utile per il bilancio, ma non equivale a identificare una sola proteina.\n\nOAT1 e OAT3 sono esempi di trasportatori basolaterali coinvolti nella captazione di anioni organici. La FDA include probenecid tra i loro inibitori. L’uscita apicale richiede ulteriori passaggi, che il laboratorio lascia volutamente senza attribuire a un unico trasportatore universale. Le molecole non vengono trasportate come complessi ancora legati all’albumina.\n\nLa competizione riguarda substrati che condividono una via rilevante e dipende dall’esposizione disponibile. Sapere che una molecola interagisce con un trasportatore in vitro non quantifica automaticamente un’interazione nell’uomo. Anche capacità delle vie parallele e funzione del tessuto contribuiscono al risultato: una lista di nomi non basta per convertire una dose.",
      "refs": [
        "R-REN",
        "C-REN",
        "FDA-REN"
      ]
    },
    {
      "id": "ren-riassorbimento",
      "title": "Riassorbimento: ritorno passivo e trasporto dell’urato",
      "text": "Il liquido tubulare perde acqua lungo il nefrone. La concentrazione di una sostanza rimasta nel lume può aumentare senza che sia aumentata la quantità eliminata per minuto. Se la molecola attraversa facilmente l’epitelio, il gradiente può favorirne il ritorno verso il sangue. Per questo concentrazione urinaria elevata ed escrezione elevata non sono sinonimi.\n\nPer acidi e basi deboli il pH modifica la proporzione fra specie ionizzata e non ionizzata e può influenzare il passaggio attraverso le membrane. La direzione dipende dalla sostanza. Questo principio fisico non costituisce un’indicazione a modificare il pH urinario: occorrono contesto clinico, efficacia dimostrata e sicurezza.\n\nNon tutto il riassorbimento è diffusione passiva. L’urato utilizza trasportatori: URAT1, sul versante apicale del tubulo prossimale, contribuisce all’ingresso dal lume nella cellula. Il ritorno complessivo al sangue coinvolge altri passaggi. Nel confronto con probenecid viene evidenziata la riduzione del riassorbimento netto, senza pretendere di rappresentare tutta la rete dell’omeostasi dell’urato.",
      "refs": [
        "R-REN",
        "S-REN",
        "C-REN"
      ]
    },
    {
      "id": "ren-confronto",
      "title": "Probenecid: perché urato e penicillina cambiano in direzioni diverse",
      "text": "Scegli nel laboratorio il percorso di una penicillina. La freccia secretoria porta sostanza verso il lume: ridurla può diminuire l’eliminazione renale e prolungare la permanenza nel sangue, mantenendo invariati gli altri fattori. Il risultato non deriva dall’attivazione del bersaglio antibatterico, ma dal modo in cui l’organismo gestisce il farmaco.\n\nPassa ora all’urato. La freccia evidenziata torna dal lume verso il sangue. Ridurre questo recupero lascia più sostanza disponibile per essere escreta. La stessa parola, inibizione, produce quindi esiti differenti perché viene applicata a frecce diverse. Nella mappa il probenecid è il modificatore; penicillina e urato sono i substrati seguiti.\n\nNon attribuire ogni conseguenza al solo plasma. Un farmaco che deve raggiungere il lume per incontrare il proprio bersaglio può risentire della consegna locale. Il percorso dei diuretici dell’ansa permette di studiare questo problema senza dedurre dal modello una variazione clinica precisa della diuresi. Vie alternative, tempi ed esposizione richiedono dati specifici del prodotto.",
      "refs": [
        "K-REN",
        "C-REN",
        "LOOP-REUSE"
      ],
      "renalExcretionLab": true
    },
    {
      "id": "ren-misura",
      "title": "Clearance, quantità escreta ed emivita rispondono a domande diverse",
      "text": "La clearance renale si esprime come volume per unità di tempo. In condizioni appropriate si calcola dividendo la velocità di escrezione urinaria per la concentrazione plasmatica della stessa sostanza: CLren = Cu × flusso urinario / Cp. Se Cu è in mg/mL e il flusso in mL/min, il numeratore è in mg/min; dividendo per Cp in mg/mL si ottengono mL/min.\n\nNon è il volume di urina prodotto e non significa che un serbatoio di plasma venga letteralmente svuotato. Concentrazioni e raccolta urinaria devono riferirsi a un intervallo coerente; una singola misura durante rapide variazioni può essere inadeguata. La scelta fra concentrazione totale e libera va dichiarata.\n\nLa clearance totale integra vie di eliminazione parallele. L’emivita dipende anche dalla distribuzione: nel modello lineare monocompartimentale t½ = 0,693 × Vd / CL. Una variazione di emivita non identifica da sola l’organo responsabile. Metaboliti attivi, più compartimenti o processi saturabili richiedono descrizioni ulteriori, già sviluppate nei capitoli collegati.",
      "refs": [
        "R-REN",
        "K-REN",
        "S-REN"
      ]
    },
    {
      "id": "ren-bile",
      "title": "La bile porta all’intestino; il ricircolo richiede un ritorno",
      "text": "L’epatocita può trasferire nella bile sia sostanze immodificate sia prodotti del metabolismo. Il passaggio nella bile e quello nelle urine sono vie di escrezione; una reazione metabolica è invece un cambiamento di identità chimica. Tenere separate queste categorie evita di descrivere ogni eliminazione epatica come semplice distruzione del farmaco.\n\nDopo l’arrivo nell’intestino, parte del materiale può essere eliminata con le feci. In alcuni casi una trasformazione, per esempio la deconiugazione, libera una specie che può essere riassorbita. Solo quando si realizza questo ritorno si completa il circolo enteroepatico. Non è obbligatorio per ogni sostanza escreta nella bile.\n\nIl recupero fecale dopo una dose orale include potenzialmente anche materiale mai assorbito: non dimostra da solo l’entità dell’escrezione biliare. Analogamente un secondo picco plasmatico può avere più spiegazioni. Per attribuirlo a ricircolo servono dati sul percorso e sulle specie misurate, non soltanto una curva suggestiva. La mappa originale conserva questa distinzione senza riprodurre le figure dei manuali.",
      "refs": [
        "R-REN",
        "S-REN"
      ]
    },
    {
      "id": "ren-ckd",
      "title": "Nella CKD il riferimento clinico resta specifico",
      "text": "GFR e clearance di un medicinale descrivono grandezze correlate ma differenti. Secrezione, riassorbimento, legame proteico e metaboliti possono cambiare il rapporto fra esse. Anche una condizione non stazionaria rende più difficile interpretare la concentrazione di un marcatore e il comportamento del farmaco: un valore numerico va letto insieme al contesto in cui è stato misurato.\n\nKDIGO 2024 invita a considerare la GFR per i farmaci eliminati dai reni; quando serve maggiore accuratezza o la creatinina è poco affidabile, indica la possibilità di usare creatinina e cistatina C insieme oppure la GFR misurata. Sottolinea inoltre monitoraggio e revisione della terapia nei medicinali a rischio. Queste indicazioni non costituiscono una tabella universale di aggiustamento.\n\nLa dialisi aggiunge una via di rimozione le cui conseguenze dipendono anche da distribuzione, legame e caratteristiche della procedura. Prima di applicare un dato bisogna verificare prodotto, via, indicazione e fonte pertinente. Il laboratorio non accetta dati personali e non calcola dosaggi; spiega quali domande porre alla documentazione clinica.",
      "refs": [
        "KDIGO-REN",
        "K-REN"
      ]
    },
    {
      "id": "ren-fonti",
      "title": "Dal meccanismo alla decisione: riconoscere i limiti delle fonti",
      "text": "La spiegazione di un trasporto non stabilisce da sola quando un medicinale sia appropriato. Una label descrive un prodotto e una giurisdizione; una linea guida confronta scelte terapeutiche e qualità delle prove. Anche una pagina aggiornata può contenere passaggi storici: l’etichetta USA consultata rimanda a regimi per la gonorrea del 1985, che qui non vengono trasformati in raccomandazioni attuali.\n\nNel caso degli uricosurici compare un conflitto concreto. Il manuale storico e la label descrivono l’alcalinizzazione; ACR 2020 la sconsiglia condizionatamente come misura routinaria, con evidenza molto bassa. La divergenza viene mantenuta visibile. Non la risolviamo proponendo una procedura pratica derivata dalla figura sul pH.\n\nPer studiare, ricostruisci prima sostanza, compartimenti e verso del passaggio; poi distingui osservazione sperimentale, uso autorizzato e raccomandazione. La scheda di probenecid è una nuova sintesi su un’identità già presente nel catalogo. Non aggiunge un nuovo profilo PK di prodotto e non certifica disponibilità o rimborsabilità in Italia.",
      "refs": [
        "PROB-REN",
        "ACR-REN",
        "K-REN"
      ]
    }
  ],
  "checks": [
    {
      "question": "Una clearance minore della GFR prova il riassorbimento?",
      "answer": "No. Va confrontata con il riferimento di sola filtrazione fu × GFR, considerando il legame proteico e le ipotesi."
    },
    {
      "question": "Quale freccia descrive la secrezione?",
      "answer": "Dal sangue verso il lume tubulare, attraverso più passaggi cellulari."
    },
    {
      "question": "Ridurre il riassorbimento dell’urato equivale a ridurre la secrezione della penicillina?",
      "answer": "No. I versi sono opposti: nel confronto isolato il primo aumenta l’uscita urinaria, il secondo la riduce."
    },
    {
      "question": "Una concentrazione urinaria maggiore significa più sostanza eliminata al minuto?",
      "answer": "Non necessariamente: bisogna moltiplicarla per il flusso urinario."
    },
    {
      "question": "La clearance è il volume di urina prodotto?",
      "answer": "No. È un volume equivalente di plasma per unità di tempo, riferito alla sostanza e alla concentrazione scelte."
    },
    {
      "question": "L’escrezione biliare implica sempre ricircolo enteroepatico?",
      "answer": "No. Per completare il ricircolo è necessario un ritorno dall’intestino al circolo."
    },
    {
      "question": "Puoi dedurre la dose dal movimento delle particelle?",
      "answer": "No. La mappa è qualitativa e i tempi di animazione non sono tempi biologici."
    },
    {
      "question": "Una label aggiornata rende attuali tutti i regimi che cita?",
      "answer": "No. La data della pagina non sostituisce il controllo di fonti, contesto e raccomandazioni specifiche."
    }
  ],
  "references": [
    {
      "id": "K-REN",
      "title": "Katzung · IX italiana 2014 / XII originale 2012",
      "detail": "PDF 74,755–756; stampate 54,735–736. Testo estratto letto; strutture di PDF 755 non riesaminate graficamente; posologie storiche escluse."
    },
    {
      "id": "R-REN",
      "title": "Rang & Dale · VIII italiana 2016 / originale 2015",
      "detail": "PDF 199–201; 199 già registrata e riletta. Controllo visivo 200. Pagine stampate non identificate; tabella successiva a 201 non letta."
    },
    {
      "id": "S-REN",
      "title": "Loredana Serpe · Farmaco I",
      "detail": "PDF 75–80 e 245; slide 73–78 e 243. Figure 77–80 controllate; 245 già registrata. Anno 2025–26 dal file, docente da frontespizio già verificato nel lotto GABA. Nessuna nuova lettura del frontespizio."
    },
    {
      "id": "C-REN",
      "title": "Materiale Farmaco I attribuito a Collino",
      "detail": "PDF 337, slide 335/934. Testo e figure controllati. Anno 2025–26 e attribuzione dal file; data della lezione non accertata."
    },
    {
      "id": "PROB-REN",
      "title": "Probenecid · label USA",
      "detail": "Rising / RemedyRepack, DailyMed 06/11/2026; sezioni selezionate consultate 06/12/2026. Non nuova autorizzazione.",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=65b4888c-d49a-433f-9bfd-17880ae40069"
    },
    {
      "id": "ACR-REN",
      "title": "ACR 2020 · gotta",
      "detail": "Raccomandazioni selezionate su uricosurici; documento elencato nella pagina ACR consultata 06/12/2026.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10563586/"
    },
    {
      "id": "FDA-REN",
      "title": "FDA · interazioni con trasportatori",
      "detail": "Riga probenecid: OAT1/OAT3, consultata 06/12/2026.",
      "url": "https://www.fda.gov/drugs/drug-interactions-labeling/healthcare-professionals-fdas-examples-drugs-interact-cyp-enzymes-and-transporter-systems"
    },
    {
      "id": "KDIGO-REN",
      "title": "KDIGO 2024 · sintesi esecutiva",
      "detail": "Tabella 5, punti 4.1.2 e 4.2.1–4.2.5. Riscontro selettivo; non revisione dell’intera linea guida.",
      "url": "https://kdigo.org/wp-content/uploads/2017/02/KDIGO-2024-CKD-Guideline-Executive-Summary.pdf"
    },
    {
      "id": "LOOP-REUSE",
      "title": "Diuretici dell’ansa · percorso già pubblicato",
      "detail": "Riuso delle sintesi del 03/12/2026; letture non ricontate.",
      "url": "./data/renal-loop-reading.json"
    }
  ],
  "drugs": [
    "probenecid",
    "benzilpenicillina",
    "amoxicillina",
    "furosemide",
    "digossina",
    "enoxaparina",
    "fondaparinux",
    "dapagliflozin"
  ],
  "targets": [
    "SLC5A2",
    "SLC12A1"
  ],
  "relatedExistingChapterIds": [
    "metabolismo-trasportatori",
    "diuretici-elettroliti",
    "pro-farmaci-metaboliti-attivi"
  ],
  "sources": [
    "kdigo-2024"
  ],
  "review": "Sintesi originale; contesti USA e linee guida distinti dalla disponibilità italiana."
};
