/* Sintesi originale; intervalli e limiti documentati nel registro. */
export const THEORY_IMMUNE={
  "id": "oncologia-immunoterapia",
  "volume": 14,
  "title": "Checkpoint immunitari: riconoscimento, freni e risposta",
  "lead": "Collega CTLA-4, PD-1, ipilimumab e nivolumab; distingui il blocco del bersaglio dalla risposta antitumorale.",
  "format": "extended",
  "reviewedAt": "2026-12-03",
  "reviewStatus": "revisione_editoriale_mirata_eseguita_non_validazione_clinica",
  "readingManifest": "./data/immune-checkpoints-reading.json",
  "coverage": "Otto sezioni, sei autoverifiche e confronto animato originale. Letture delimitate; ADC mantenuti come confronto, non nuova revisione completa.",
  "sections": [
    {
      "id": "ic-01",
      "title": "Riconoscimento e regolazione sono passaggi distinti",
      "text": "Un linfocita T non riconosce genericamente una cellula come tumorale perché questa cresce rapidamente. Il suo recettore, il TCR, riconosce un complesso formato da un peptide e da una molecola MHC. La disponibilità degli antigeni, la loro elaborazione e la presentazione costruiscono quindi il contesto della risposta. Una cellula neoplastica può essere poco visibile al sistema immunitario anche senza esprimere un particolare checkpoint.\n\nNell’attivazione di un linfocita T naïve, al riconoscimento antigenico si affianca la costimolazione. L’interazione fra CD28 e B7 aiuta a sostenere la risposta; citochine e ambiente cellulare ne orientano ulteriormente lo sviluppo. Il modello dei due segnali è una guida allo studio, non un circuito elettronico che descrive ogni stato di una cellula T. Le cellule già attivate, quelle regolatorie e quelle esposte a stimolazione persistente non sono equivalenti.\n\nI checkpoint limitano l’intensità e la durata di risposte potenzialmente dannose. Sono componenti della fisiologia immunitaria, che un tumore può sfruttare nel proprio microambiente. Il razionale farmacologico consiste nel modificare questa regolazione. Per capire il risultato bisogna tenere separati tre interrogativi: che cosa viene riconosciuto, quali segnali positivi sono disponibili e quale freno viene rimosso.",
      "refs": [
        "K-IC",
        "F-IC"
      ]
    },
    {
      "id": "ic-02",
      "title": "CTLA-4, B7 e CD28: competizione per la costimolazione",
      "text": "CD80 e CD86 sono le due molecole comunemente raccolte sotto il nome B7. CD28 può legarle e fornire un segnale costimolatorio. CTLA-4 interagisce con gli stessi ligandi e limita questa disponibilità, oltre a partecipare ad altri meccanismi di regolazione. Non va sostituito a CD28 nel disegno come se trasmettesse il medesimo messaggio.\n\nIpilimumab blocca CTLA-4 e può favorire una risposta delle cellule T. Il collegamento con l’attivazione nelle sedi linfatiche è utile per il confronto didattico con PD-1, ma non significa che CTLA-4 operi esclusivamente nei linfonodi. Anche le cellule T regolatorie e il microambiente tumorale contribuiscono alla biologia del bersaglio. Un diagramma con due cellule non contiene tutta questa complessità.\n\nLa distinzione dai farmaci CTLA-4-Ig chiarisce la direzione dell’effetto. Abatacept usa una porzione di CTLA-4 per legare CD80/CD86 e ridurre la costimolazione. Ipilimumab lega invece CTLA-4. La presenza della stessa sigla nella descrizione di due medicinali non implica quindi lo stesso bersaglio immediato, né un effetto immunologico concorde. Per ciascuno occorre chiedersi quale struttura venga occupata e quale interazione sia impedita.",
      "refs": [
        "K-IC",
        "F-IC",
        "ic-ipi"
      ]
    },
    {
      "id": "ic-03",
      "title": "PD-1: un recettore coinibitorio, non un recettore Fas",
      "text": "PD-1 interagisce con PD-L1 e PD-L2. I ligandi non sono esclusivi delle cellule tumorali: possono essere espressi anche da cellule presentanti l’antigene e da altre componenti del microambiente. Ridurre questo sistema a due sole etichette, tumore e linfocita, rende leggibile uno schema ma può nascondere la distribuzione fisiologica del controllo.\n\nNel lavoro meccanicistico di Hui e colleghi del 2017, sistemi biochimici ricostituiti e cellulari mostrarono una preferenza per CD28 come bersaglio della defosforilazione mediata dalla fosfatasi Shp2 reclutata da PD-1. Questo aiuta a collegare il checkpoint alla costimolazione. Non dimostra che un’unica reazione spieghi ogni condizione clinica, né costituisce uno studio di efficacia terapeutica.\n\nIl nome programmed cell death non autorizza a classificare PD-1 come un recettore della famiglia Fas/TNFR con dominio di morte. Questa sovrapposizione compare in passaggi dell’edizione storica di Rang consultata e viene esplicitamente corretta nella presente sintesi. Il laboratorio mostra attenuazione di segnali e rimozione di un freno; non fa partire caspasi dalla coda di PD-1 e non rappresenta la morte della cellula T come conseguenza automatica del suo legame.",
      "refs": [
        "R-IC",
        "F-IC",
        "ic-hui",
        "ic-nivo"
      ]
    },
    {
      "id": "ic-04",
      "title": "Due anticorpi, due bersagli: usa il confronto animato",
      "text": "Seleziona CTLA-4 o PD-1, poi confronta riferimento, ipilimumab e nivolumab. Il percorso separa la disponibilità dell’antigene dal legame del checkpoint e dall’intervento dell’anticorpo. Puoi procedere un passaggio alla volta oppure avviare la breve sequenza. Non vengono assegnati tempi biologici ai passaggi.\n\nNel contesto CTLA-4 il legame utile al confronto è quello di ipilimumab; nel contesto PD-1 è quello di nivolumab. Se scegli l’altro farmaco, il messaggio indica soltanto che quel bersaglio non è rappresentato nel pannello isolato. Non è una previsione di inefficacia del medicinale in un organismo, dove più vie coesistono. I due contesti sono esperimenti didattici separati e non territori anatomici esclusivi.\n\nDisattiva infine il riconoscimento dell’antigene. Il farmaco può ancora bloccare il proprio bersaglio, ma la scena non conclude che il linfocita riconosca o elimini il tumore. Questa prova rende visibile il limite del solo ragionamento recettoriale: occupazione del bersaglio, modifica del segnale e beneficio clinico sono livelli distinti. Nessun colore del modello corrisponde a una percentuale di risposta.",
      "refs": [
        "K-IC",
        "F-IC",
        "ic-hui"
      ],
      "immuneLab": true
    },
    {
      "id": "ic-05",
      "title": "Biomarcatori: selezionare un contesto non significa prevedere tutto",
      "text": "L’espressione di PD-L1, il deficit del sistema di riparazione degli appaiamenti del DNA (dMMR), l’elevata instabilità dei microsatelliti (MSI-H) e il carico mutazionale tumorale (TMB) descrivono caratteristiche differenti. TMB significa tumor mutational burden: non è il numero di cellule tumorali, né una misura diretta dell’attività del linfocita. Un maggior numero di mutazioni può contribuire alla generazione di neoantigeni, ma non garantisce che questi siano presentati e riconosciuti.\n\nUn test diventa clinicamente interpretabile insieme alla neoplasia, al prodotto, alla linea di trattamento, al metodo e al criterio di selezione. Per esempio, le informazioni EMA consultate collegano l’associazione nivolumab–ipilimumab a specifici contesti di carcinoma colorettale dMMR/MSI-H. Questo non si trasforma in un’autorizzazione universale per qualunque tumore con un qualsiasi biomarcatore positivo.\n\nLa mancata risposta può dipendere da più passaggi: antigeni poco riconoscibili, presentazione inadeguata, accesso limitato delle cellule immunitarie o segnali inibitori ulteriori. Il termine resistenza riassume fenomeni diversi, non identifica una singola lesione. Le associazioni cercano di intervenire su questa complessità, ma il loro valore richiede prove nella popolazione appropriata.",
      "refs": [
        "F-IC",
        "ic-nivo",
        "ic-ipi",
        "ic-tmb"
      ]
    },
    {
      "id": "ic-06",
      "title": "Beneficio e tolleranza immunitaria: lo stesso circuito interessa tessuti sani",
      "text": "Un checkpoint non nasce come una protezione esclusiva del tumore. Contribuisce a contenere risposte contro l’organismo e a limitare danni da attivazione persistente. Rimuoverne il freno può quindi modificare anche la tolleranza dei tessuti sani. Questo legame fra meccanismo e rischio distingue gli inibitori dei checkpoint dai citotossici, senza permettere una graduatoria generale di sicurezza.\n\nLe tossicità immunomediate possono coinvolgere intestino, cute, fegato, ghiandole endocrine, polmone e altri organi. Una reazione legata all’infusione è un problema distinto: vicinanza temporale e meccanismo non sono sinonimi. La sospensione del farmaco non esclude eventi successivi, perché l’effetto sul sistema immunitario non si esaurisce necessariamente con l’ultima somministrazione.\n\nLa guida eviQ, rivista nel settembre 2026, richiama la possibilità di rapido aggravamento e di manifestazioni persistenti o tardive. L’interpretazione richiede anche la ricerca di cause alternative. Diarrea, dispnea o marcata debolezza non diventano automaticamente diagnosi di tossicità immunitaria: richiedono valutazione da parte del gruppo curante. La sintesi non propone un algoritmo di sospensione, corticosteroidi o ripresa; la gestione cambia secondo organo, gravità e contesto.",
      "refs": [
        "K-IC",
        "F-IC",
        "ic-eviq"
      ]
    },
    {
      "id": "ic-07",
      "title": "Anticorpi antitumorali e ADC non coincidono con i checkpoint",
      "text": "Anticorpo monoclonale descrive una modalità di riconoscimento molecolare, non un unico meccanismo terapeutico. Un anticorpo può bloccare un recettore di crescita, neutralizzare un fattore solubile, favorire meccanismi effettori immunitari oppure trasportare un carico. Non tutti gli anticorpi antitumorali rimuovono un freno del linfocita T. Anche la porzione Fc e la distribuzione del bersaglio possono contribuire alle differenze.\n\nUn coniugato anticorpo-farmaco, o ADC, associa il riconoscimento di un antigene a un componente citotossico attraverso un collegamento chimico. La distribuzione dell’antigene, l’accesso al tessuto e il destino del coniugato condizionano il percorso del carico. Il vantaggio di indirizzare una molecola non equivale a consegnarla soltanto alle cellule malate: la selettività è una proprietà da dimostrare nel contesto, non una garanzia contenuta nella sigla ADC.\n\nQuesto capitolo mantiene il confronto fra queste strategie; l’approfondimento della struttura degli anticorpi e delle proteine di fusione resta nel capitolo dedicato ai biologici. Nel laboratorio sui checkpoint l’anticorpo è rappresentato senza carico citotossico: non viene disegnato come un ADC che entra nel tumore e libera una tossina. La distinzione impedisce di confondere la modulazione di una risposta immunitaria con il trasporto di un agente che danneggia direttamente la cellula.",
      "refs": [
        "R-IC",
        "K-IC",
        "F-IC"
      ]
    },
    {
      "id": "ic-08",
      "title": "Leggere le indicazioni senza trasferirle da un farmaco all’altro",
      "text": "Ipilimumab e nivolumab hanno bersagli diversi e documenti di prodotto distinti. L’esempio del melanoma rende comprensibile il loro incontro in un percorso terapeutico, ma non rende universale l’associazione. Istotipo, stadio, trattamenti precedenti, biomarcatori e caratteristiche della persona delimitano il contesto. Anche formulazione e via di somministrazione vanno mantenute esplicite: una voce di catalogo non è un protocollo.\n\nLe fonti consultate raccontano epoche diverse. Katzung descrive le prime esperienze con anti-CTLA-4 e lo sviluppo degli anti-PD-1; le sbobine del 2025 contengono sia spiegazioni del docente sia brani ripresi dall’anno precedente e immagini delle slide. I documenti EMA correnti servono a correggere i passaggi clinici selezionati, senza dichiarare aggiornati tutti i protocolli oncologici.\n\nLa riconciliazione corregge inoltre CD154 come presunto ligando di CTLA-4, l’attribuzione di un meccanismo anti-CTLA-4 a nivolumab e l’espansione errata della sigla TMB. Non attribuisce ogni formulazione della sbobina al docente e non modifica gli originali. Nel registro sono separati testo estratto letto, figure effettivamente controllate e fonti soltanto inventariate. Il risultato è materiale didattico originale, non una revisione clinica indipendente.",
      "refs": [
        "K-IC",
        "R-IC",
        "F-IC",
        "ic-reading"
      ]
    }
  ],
  "drugs": [],
  "targets": [],
  "moleculeLinks": [
    {
      "id": "CHEMBL1789844",
      "label": "Ipilimumab"
    },
    {
      "id": "CHEMBL2108738",
      "label": "Nivolumab"
    }
  ],
  "references": [
    {
      "id": "K-IC",
      "title": "Katzung · IX italiana2014 / XII originale2012",
      "detail": "PDF1118–1120,1125–1127,1142–1144; stampate1098–1100,1105–1107,1122–1124. Ultime3 pagine già registrate, riesaminate.",
      "url": "./data/immune-checkpoints-reading.json"
    },
    {
      "id": "R-IC",
      "title": "Rang & Dale · VIII italiana2016 / originale2015",
      "detail": "PDF125–127,131,134,1037–1038. Pagine stampate non identificate; conflitto PD-1/Fas corretto.",
      "url": "./data/immune-checkpoints-reading.json"
    },
    {
      "id": "F-IC",
      "title": "Loredana Serpe · Farmacologia II · 2025–26",
      "detail": "Lez.1 del27/10/2025:PDF2,19–20; lez.9 del17/11:PDF142,158–160; lez.10 del18/11:PDF168,175–179. Brani dell’anno precedente distinti.",
      "url": "./data/immune-checkpoints-reading.json"
    },
    {
      "id": "ic-nivo",
      "title": "Opdivo · EMA · informazioni di prodotto",
      "detail": "Passaggi selezionati 4.1 (PDF2–4), 4.4 (PDF15–16), 5.1 (PDF45); sintesi riferita alla formulazione per infusione · Documento corrente; EPAR aggiornato 29/10/2026 · consultato03/12/2026.",
      "url": "https://www.ema.europa.eu/en/documents/product-information/opdivo-epar-product-information_en.pdf"
    },
    {
      "id": "ic-ipi",
      "title": "Yervoy · EMA · informazioni di prodotto",
      "detail": "2 (PDF2),4.1 (PDF2–3),4.4 (PDF11),5.1 (PDF34): passaggi selezionati · Documento corrente consultato; data di revisione non accertata · consultato03/12/2026.",
      "url": "https://www.ema.europa.eu/en/documents/product-information/yervoy-epar-product-information_en.pdf"
    },
    {
      "id": "ic-eviq",
      "title": "eviQ · gestione degli eventi immunocorrelati",
      "detail": "Introduzione e cronologia versione6; non tutte le tabelle di gestione · Revisione del comitato 23/09/2026 · consultato03/12/2026.",
      "url": "https://www.eviq.org.au/clinical-resources/side-effect-and-toxicity-management/immunological/1993-management-of-immune-related-adverse-events"
    },
    {
      "id": "ic-hui",
      "title": "Hui et al. · Science 2017",
      "detail": "Solo abstract originale: sistema biochimico ricostituito e sistema cellulare; non studio di efficacia clinica · 2017 · DOI10.1126/science.aaf1292 · consultato03/12/2026.",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28280247/"
    },
    {
      "id": "ic-reading",
      "title": "Checkpoint · letture e limiti",
      "detail": "Pagine, edizioni, docenti, figure e conflitti · 03/12/2026 · consultato03/12/2026.",
      "url": "./data/immune-checkpoints-reading.json"
    },
    {
      "id": "ic-tmb",
      "title": "NCI · tumor mutational burden",
      "detail": "Definizione del dizionario consultata03/12/2026; non criterio universale di prescrizione.",
      "url": "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/tumor-mutational-burden"
    }
  ],
  "relatedExistingChapterIds": [
    "oncologia-citotossici",
    "anticorpi-biologici"
  ],
  "checks": [
    {
      "question": "B7 indica CD154?",
      "answer": "No. Qui B7 comprende CD80 e CD86; CD154 appartiene alla coppia CD40/CD40L."
    },
    {
      "question": "Ipilimumab e abatacept agiscono nella stessa direzione?",
      "answer": "No. Il primo blocca CTLA-4; la proteina CTLA-4-Ig lega B7 e limita la costimolazione."
    },
    {
      "question": "PD-1 è un recettore Fas con dominio di morte?",
      "answer": "No. È un recettore coinibitorio; il nome non identifica una cascata diretta delle caspasi."
    },
    {
      "question": "Nivolumab lega PD-L1?",
      "answer": "Lega PD-1 e ne impedisce l’interazione con PD-L1 e PD-L2."
    },
    {
      "question": "Togliere un freno basta se manca il riconoscimento?",
      "answer": "No. Il blocco del bersaglio non crea da solo un riconoscimento antigenico appropriato."
    },
    {
      "question": "Un evento tardivo è incompatibile con una tossicità immunomediata?",
      "answer": "No. Può comparire dopo la sospensione, ma vanno valutate anche cause alternative."
    }
  ],
  "review": "Sintesi didattica originale; controllo mirato delle fonti, non revisione clinica indipendente."
};
