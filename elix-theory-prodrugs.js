/* Original educational synthesis; selected sources and limits in the reading record. */
export const THEORY_PRODRUGS={
  "id": "pro-farmaci-metaboliti-attivi",
  "volume": 3,
  "title": "Profarmaci e metaboliti: seguire la specie attiva",
  "lead": "Dall’enalapril all’enalaprilato: identità, assorbimento, attivazione e durata dell’effetto.",
  "format": "extended",
  "reviewedAt": "2026-12-04",
  "reviewStatus": "revisione_editoriale_mirata_eseguita_non_validazione_clinica",
  "readingManifest": "./data/prodrug-pathways-reading.json",
  "coverage": "Nove sezioni e otto autoverifiche. Lettura circoscritta di 11 pagine estratte e controllo visivo di 8 pagine; riuso dichiarato di percorsi già pubblicati. Non revisione clinica indipendente.",
  "sections": [
    {
      "id": "prodrug-identita",
      "title": "La prima domanda: quale sostanza stai seguendo?",
      "text": "Il nome di un medicinale identifica ciò che viene somministrato; il nome di un metabolita identifica ciò che si forma dopo una trasformazione. Il composto progenitore, spesso chiamato parent, può essere già farmacologicamente attivo oppure richiedere una conversione. Nel secondo caso parliamo di profarmaco rispetto all’attività che stiamo considerando. La parola non descrive una classe di bersagli: due profarmaci possono agire su sistemi completamente diversi.\n\nConviene disegnare una piccola scheda di identità per ogni passaggio: nome della specie, luogo in cui si trova, processo che la produce e processo che la rimuove. Se il metabolita partecipa all’effetto, merita una propria freccia verso il bersaglio. Non gli si possono attribuire automaticamente la concentrazione, l’emivita o il legame proteico del precursore.\n\nEnalapril ed enalaprilato rendono concreta questa distinzione. Il primo è il precursore somministrato per via orale; il secondo inibisce ACE. Enalapril maleato è invece una forma salina del precursore. Passare dal sale alla sostanza in soluzione non è la stessa trasformazione dell’idrolisi che genera il metabolita. Il catalogo mantiene questi rapporti senza contare una forma salina come un nuovo meccanismo terapeutico.",
      "refs": [
        "K-PRO",
        "R-PRO",
        "S-PRO"
      ]
    },
    {
      "id": "prodrug-perche",
      "title": "Perché somministrare un precursore?",
      "text": "Raggiungere un bersaglio richiede più del saperlo riconoscere. Una sostanza deve essere formulabile, sopravvivere al percorso di somministrazione, attraversare le barriere pertinenti e arrivare nel compartimento utile. Una modifica chimica reversibile nell’organismo può migliorare una di queste proprietà; la trasformazione successiva restituisce la specie dotata dell’attività desiderata. Il vantaggio deve essere dimostrato per il caso specifico, non dedotto dall’etichetta profarmaco.\n\nL’enalaprilato è scarsamente assorbito per via orale. Il confronto con il suo precursore illustra quindi un problema di accesso, oltre a un problema di legame con ACE. Quando la specie attiva viene invece somministrata per via endovenosa, l’ingresso nel circolo evita la tappa intestinale. Cambiano percorso e contesto del prodotto: non si ottiene una conversione automatica fra dosi.\n\nNon tutti i profarmaci sono stati progettati fin dall’inizio come tali. Alcuni percorsi di attivazione sono stati riconosciuti durante lo studio del farmaco. Inoltre migliorare l’assorbimento non significa eliminare effetti avversi: il composto attivo resta esposto alle proprie interazioni con tessuti e bersagli. Una barriera superata non equivale a una selettività clinica perfetta.",
      "refs": [
        "K-PRO",
        "R-PRO",
        "ENALAT"
      ]
    },
    {
      "id": "prodrug-trasformazioni",
      "title": "Attivare, inattivare ed eliminare sono processi distinti",
      "text": "Biotrasformazione significa modificazione chimica. Può generare una specie meno attiva, una specie attiva o un prodotto tossico; non significa necessariamente spegnere il farmaco. L’escrezione è invece il passaggio fuori dall’organismo. Un metabolita che si forma nel fegato deve ancora essere distribuito ed eventualmente eliminato: la freccia del metabolismo non coincide con quella dell’uscita.\n\nLe reazioni di fase I comprendono, fra le altre, ossidazione, riduzione e idrolisi. Quelle di fase II comprendono coniugazioni. I numeri sono una classificazione, non un calendario obbligatorio: un composto può essere coniugato direttamente oppure eliminato senza una sequenza completa di entrambe le fasi. Anche l’aumento della polarità è una tendenza utile, non una dimostrazione di inattività.\n\nNel percorso enalapril–enalaprilato la conversione è un’idrolisi. Non va sostituita nel disegno con un generico CYP solo perché molti altri farmaci subiscono ossidazioni. Il fegato è una sede importante di metabolismo, ma non l’unica: intestino, sangue e altri tessuti possono partecipare secondo la sostanza. Per attribuire un enzima o un organo occorre una fonte specifica, non una freccia standard riciclata per ogni medicinale.",
      "refs": [
        "K-PRO",
        "R-PRO",
        "S-PRO"
      ]
    },
    {
      "id": "prodrug-percorso",
      "title": "Tre ingressi, lo stesso bersaglio ACE",
      "text": "Nel laboratorio scegli prima la sostanza somministrata, poi avanza lungo il percorso. Con enalapril orale la specie che entra non è ancora quella con cui viene rappresentato il legame ad ACE: la trasformazione in enalaprilato è una tappa esplicita. Con enalaprilato endovenoso il percorso inizia direttamente dalla specie attiva. Con lisinopril orale l’assorbimento è necessario, ma non una conversione in enalaprilato.\n\nQuesti confronti isolano due domande indipendenti: come entra la sostanza e se deve cambiare identità prima del bersaglio. Via orale non significa sempre profarmaco; via endovenosa non significa maggiore efficacia. Un composto già attivo può comunque incontrare limiti di assorbimento, distribuzione ed eliminazione.\n\nUna seconda freccia, al livello di ACE, riguarda un altro substrato: angiotensina I viene convertita in angiotensina II. Non è ACE a trasformare il profarmaco in enalaprilato. Separare le due trasformazioni evita di confondere l’attivazione del medicinale con la reazione fisiologica inibita. Nel cinema sul sistema renina–angiotensina puoi seguire questa reazione e il ramo della bradichinina dopo aver chiarito quale sostanza raggiunge l’enzima.",
      "refs": [
        "K-PRO",
        "ENALAT",
        "RAAS-REUSE"
      ],
      "prodrugLab": true,
      "raasCinema": true
    },
    {
      "id": "prodrug-misure",
      "title": "Assorbimento, esposizione e recupero: tre denominatori",
      "text": "Una percentuale deve sempre dichiarare di che cosa è percentuale. La frazione assorbita descrive l’ingresso dal sito di somministrazione; la biodisponibilità del parent riguarda il raggiungimento del circolo sistemico da parte della stessa specie. Se una parte si trasforma prima di arrivarvi, una buona entrata dall’intestino può coesistere con una minore esposizione al parent.\n\nIl recupero urinario risponde ancora a un’altra domanda: quali sostanze sono state ritrovate nelle urine, in quale intervallo e rispetto a quale quantità iniziale? Sommare parent e metaboliti può aiutare un bilancio, ma non dimostra che tutta la quota misurata abbia circolato come farmaco immodificato. È necessario conoscere il metodo con cui il dato è stato ottenuto.\n\nPer questo il campo chiamato biodisponibilità non viene riempito copiando una qualsiasi percentuale disponibile. Nel profilo collegato l’assorbimento stimato rimane esplicitamente distinto da una F assoluta non separatamente riportata. L’esercizio utile consiste nel leggere la sostanza e il denominatore prima del numero: evita confronti apparentemente precisi fra misure che rispondono a domande diverse.",
      "refs": [
        "R-PRO",
        "ENALA"
      ]
    },
    {
      "id": "prodrug-tempi",
      "title": "Il metabolita ha un proprio tempo, l’effetto un’altra dinamica",
      "text": "La concentrazione del metabolita dipende contemporaneamente dalla sua formazione e dalla sua eliminazione. Anche mentre il parent diminuisce, il metabolita può continuare a essere prodotto; anche quando la formazione rallenta, una quota già presente può persistere. Una sola curva del precursore non descrive necessariamente l’intero intervallo di attività.\n\nIl tempo del picco, l’emivita effettiva di accumulo e una fase terminale di eliminazione sono descrizioni differenti. Non basta trovare la parola emivita in un documento: bisogna controllare quale specie, quale fase e quale regime di somministrazione siano stati studiati. Una cifra riferita a dosi ripetute non diventa automaticamente il tempo di cessazione dell’effetto dopo una singola dose.\n\nAnche il legame al bersaglio introduce una dinamica propria. L’occupazione può variare in modo non lineare con la concentrazione, e il sistema biologico può recuperare con tempi ulteriori. Il grafico didattico storico di Katzung usa una semplificazione che chiama enalapril la concentrazione associata all’effetto: qui non ne trasferiamo valori o curva come misura del metabolita. Il laboratorio mostra passaggi logici e lascia fuori una previsione numerica della pressione.",
      "refs": [
        "K-PRO",
        "ENALAT"
      ]
    },
    {
      "id": "prodrug-altri",
      "title": "Un farmaco attivo può produrre altri composti attivi",
      "text": "Un profarmaco non va confuso con ogni sostanza che genera un metabolita farmacologicamente rilevante. Nel secondo caso il parent può contribuire già all’effetto. Il diazepam e i suoi metaboliti attivi, discussi nel capitolo GABA, mostrano perché seguire soltanto la scomparsa della sostanza somministrata può far perdere una parte dell’esposizione. Questa relazione non rende tutte le benzodiazepine equivalenti.\n\nIl metabolita può conservare alcune proprietà e perderne altre. Il testo di Rang confronta l’acido acetilsalicilico con il salicilato: la trasformazione non conserva identico il meccanismo antiaggregante. Perciò scrivere attivo accanto a una specie non basta; bisogna aggiungere rispetto a quale bersaglio o risposta si intenda l’attività.\n\nInfine un prodotto può contribuire soprattutto alla tossicità. Presenza analitica, attività in un esperimento e rilevanza clinica sono livelli diversi di evidenza. Un metabolita abbondante non è necessariamente quello che spiega il beneficio, e uno presente a concentrazione bassa non è automaticamente irrilevante. Le tabelle storiche sono punti di partenza: non sono una lista già revisionata di tutti i metaboliti e di tutti gli esiti.",
      "refs": [
        "R-PRO",
        "S-PRO",
        "GABA-REUSE"
      ]
    },
    {
      "id": "prodrug-interazioni",
      "title": "Una stessa freccia rallentata può avere conseguenze opposte",
      "text": "Quando un processo viene inibito, la prima domanda è quale freccia del percorso sia stata rallentata. Se la freccia produce una specie attiva, la sua formazione può ridursi. Se rimuove una specie già attiva, l’esposizione può aumentare. Se entrambe le vie sono coinvolte, o se esistono vie alternative, l’esito richiede informazioni aggiuntive. Una regola unica del tipo meno metabolismo uguale più effetto non è sufficiente.\n\nIl confronto con clopidogrel nel percorso piastrinico mostra un’attivazione diversa dall’idrolisi di enalapril. Il fatto che entrambi siano profarmaci non rende trasferibili enzimi, interazioni o raccomandazioni genetiche. Allo stesso modo, rallentare la rimozione renale di un metabolita non equivale a bloccarne la formazione.\n\nNella pratica questi passaggi si collocano in una rete di fattori: funzione degli organi, altri medicinali, distribuzione e risposta del bersaglio. La mappa serve a formulare la domanda corretta per la fonte ufficiale. Non assegna un rischio individuale né suggerisce di aggiungere un inibitore per potenziare un farmaco. Il capitolo sulle interazioni e quello sulla farmacogenomica conservano i propri esempi e limiti senza essere dichiarati nuovamente revisionati per intero.",
      "refs": [
        "R-PRO",
        "PLATELET-REUSE"
      ]
    },
    {
      "id": "prodrug-sintesi",
      "title": "Dal meccanismo al prodotto: completa il ragionamento",
      "text": "Per risolvere un caso di studio ricostruisci l’intera catena: sostanza somministrata, via, assorbimento, trasformazioni, specie che incontra il bersaglio e modalità di eliminazione. Poi chiediti quali passaggi il documento descriva davvero. Un dato del prodotto orale non completa automaticamente il profilo di quello endovenoso, anche quando compare la stessa specie attiva.\n\nLa scelta di un medicinale richiede un livello ulteriore: indicazione autorizzata, benefici clinici, controindicazioni e contesto della persona. Le indicazioni del prodotto USA iniettabile restano separate da quelle delle compresse UK. Il capitolo non traduce una spiegazione del percorso in una preferenza terapeutica per lo scompenso o per un’emergenza ipertensiva.\n\nUsa le domande finali per controllare soprattutto i passaggi in cui cambiano identità e significato della misura. Se la risposta richiede di indovinare una dose o di equiparare due formulazioni, la mappa ha raggiunto il suo limite. Le schede e i documenti collegati rendono quel limite visibile; l’approfondimento del meccanismo resta uno strumento di studio, distinto da una revisione clinica indipendente.",
      "refs": [
        "ENALA",
        "ENALAT",
        "K-PRO"
      ]
    }
  ],
  "checks": [
    {
      "question": "Enalapril maleato ed enalaprilato sono due sali dello stesso composto?",
      "answer": "No. Il maleato è una forma salina dell’enalapril; l’enalaprilato è il prodotto di una trasformazione chimica."
    },
    {
      "question": "ACE attiva enalapril prima di convertire angiotensina I?",
      "answer": "No. La bioattivazione del profarmaco e la reazione fisiologica catalizzata da ACE sono passaggi differenti."
    },
    {
      "question": "Un farmaco orale deve essere un profarmaco?",
      "answer": "No. Lisinopril è un esempio orale già attivo; assorbimento e bioattivazione sono domande distinte."
    },
    {
      "question": "Il 60% assorbito dimostra una biodisponibilità assoluta del 60% del parent?",
      "answer": "No. Bisogna distinguere ingresso dall’intestino e arrivo sistemico della stessa specie, e leggere come il valore è stato stimato."
    },
    {
      "question": "Le 11 ore citate anche nella label iniettabile sono necessariamente un dato da singola iniezione?",
      "answer": "No. Il passaggio le attribuisce all’accumulo dopo dosi orali ripetute di enalapril."
    },
    {
      "question": "Una diminuzione del metabolismo aumenta sempre l’effetto?",
      "answer": "No. Occorre distinguere formazione della specie attiva, inattivazione ed eliminazione, e considerare le vie concorrenti."
    },
    {
      "question": "Trovare un metabolita nel plasma basta per definirlo terapeuticamente attivo?",
      "answer": "No. Servono prove dell’attività e della sua rilevanza alle esposizioni raggiunte."
    },
    {
      "question": "FaseII significa necessariamente dopo faseI?",
      "answer": "No. È una classificazione di reazioni, non una sequenza obbligatoria."
    }
  ],
  "references": [
    {
      "id": "K-PRO",
      "title": "Katzung · IX italiana 2014 / XII originale 2012",
      "detail": "PDF30,70,78–79,227; stampate10,50,58–59,207. Testo estratto letto; controllo visivo70,79,227.79 e227 già registrate, riesaminate. Nessuna lettura integrale del libro."
    },
    {
      "id": "R-PRO",
      "title": "Rang & Dale · VIII italiana 2016 / originale 2015",
      "detail": "PDF187,195,198; pagine a stampa non identificate. Testo letto;187 e195 controllate visivamente;198 già registrata. Tabelle ed esempi fuori tema non importati."
    },
    {
      "id": "S-PRO",
      "title": "Loredana Serpe · Farmaco I",
      "detail": "PDF64–66, slide numerate62–64. Testo estratto e figure controllati;66 è una tabella con quasi solo intestazione estraibile. Anno2025–26 dal nome del file, docente dal frontespizio verificato nel lotto GABA."
    },
    {
      "id": "ENALA",
      "title": "Dexcel Pharma · compresse UK",
      "detail": "1–3,4.1, 4.3; passaggi 4.4;5.2 e 10; revisione 27/01/2026; accesso 04/12/2026.",
      "url": "https://www.medicines.org.uk/emc/product/2671/smpc"
    },
    {
      "id": "ENALAT",
      "title": "Dr. Reddys · enalaprilato iniettabile USA",
      "detail": "Description, Clinical Pharmacology, Indications, Contraindications; boxed warning e passaggi hypotension/angioedema; aggiornamento DailyMed 07/06/2024; accesso 04/12/2026.",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5d398da1-020c-ccb1-a775-ce8e0b29d621"
    },
    {
      "id": "RAAS-REUSE",
      "title": "Percorso ACE e chinine già pubblicato",
      "detail": "Riuso delle sintesi e delle fonti del lotto raas-kinins; nessuna nuova lettura delle slide CollinoII né nuova revisione di lisinopril.",
      "url": "./data/raas-kinins-reading.json"
    },
    {
      "id": "GABA-REUSE",
      "title": "GABA e ipnotici già pubblicati",
      "detail": "Riuso del confronto diazepam/metaboliti del lotto0.172. Nessun nuovo conteggio delle pagine443–449 di Katzung o825–835 di Rang.",
      "url": "./data/gaba-hypnotics-reading.json"
    },
    {
      "id": "PLATELET-REUSE",
      "title": "ADP e antiaggreganti già pubblicati",
      "detail": "Riuso del confronto clopidogrel del03/12/2026; non nuova lettura del RCP né del corso.",
      "url": "./data/platelet-adp-reading.json"
    }
  ],
  "drugs": [
    "enalapril",
    "enalaprilato",
    "lisinopril",
    "ramipril",
    "clopidogrel",
    "diazepam"
  ],
  "targets": [
    "ACE",
    "CYP2C19"
  ],
  "moleculeLinks": [
    {
      "id": "CHEMBL578",
      "label": "Enalapril · profilo orale"
    },
    {
      "id": "CHEMBL577",
      "label": "Enalaprilato · specie attiva"
    },
    {
      "id": "CHEMBL419213",
      "label": "Lisinopril · già attivo"
    }
  ],
  "relatedExistingChapterIds": [
    "ipertensione",
    "metabolismo-trasportatori",
    "benzodiazepine"
  ],
  "sources": [
    "cpic-clopidogrel"
  ],
  "review": "Sintesi originale con riscontri selettivi; disponibilità italiana non verificata."
};
