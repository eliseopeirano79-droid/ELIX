/* Sintesi originale; intervalli e limiti documentati nel registro. */
export const IMMUNE_BATCH={
  "id": "immune-checkpoints-2026-12-03",
  "checkedAt": "2026-12-03",
  "sources": [
    {
      "id": "ic-nivo",
      "product": "Opdivo · EMA · informazioni di prodotto",
      "url": "https://www.ema.europa.eu/en/documents/product-information/opdivo-epar-product-information_en.pdf",
      "section": "Passaggi selezionati 4.1 (PDF2–4), 4.4 (PDF15–16), 5.1 (PDF45); sintesi riferita alla formulazione per infusione",
      "sourceVersion": "Documento corrente; EPAR aggiornato 29/10/2026",
      "jurisdiction": "UE",
      "checkedAt": "2026-12-03",
      "language": "en"
    },
    {
      "id": "ic-ipi",
      "product": "Yervoy · EMA · informazioni di prodotto",
      "url": "https://www.ema.europa.eu/en/documents/product-information/yervoy-epar-product-information_en.pdf",
      "section": "2 (PDF2),4.1 (PDF2–3),4.4 (PDF11),5.1 (PDF34): passaggi selezionati",
      "sourceVersion": "Documento corrente consultato; data di revisione non accertata",
      "jurisdiction": "UE",
      "checkedAt": "2026-12-03",
      "language": "en"
    },
    {
      "id": "ic-eviq",
      "product": "eviQ · gestione degli eventi immunocorrelati",
      "url": "https://www.eviq.org.au/clinical-resources/side-effect-and-toxicity-management/immunological/1993-management-of-immune-related-adverse-events",
      "section": "Introduzione e cronologia versione6; non tutte le tabelle di gestione",
      "sourceVersion": "Revisione del comitato 23/09/2026",
      "jurisdiction": "Australia · guida clinica",
      "checkedAt": "2026-12-03",
      "language": "en"
    },
    {
      "id": "ic-hui",
      "product": "Hui et al. · Science 2017",
      "url": "https://pubmed.ncbi.nlm.nih.gov/28280247/",
      "section": "Solo abstract originale: sistema biochimico ricostituito e sistema cellulare; non studio di efficacia clinica",
      "sourceVersion": "2017 · DOI10.1126/science.aaf1292",
      "jurisdiction": "Ricerca meccanicistica",
      "checkedAt": "2026-12-03",
      "language": "en"
    },
    {
      "id": "ic-reading",
      "product": "Checkpoint · letture e limiti",
      "url": "./data/immune-checkpoints-reading.json",
      "section": "Pagine, edizioni, docenti, figure e conflitti",
      "sourceVersion": "03/12/2026",
      "jurisdiction": "Didattica",
      "checkedAt": "2026-12-03",
      "language": "it"
    }
  ],
  "profiles": [],
  "drugs": [
    {
      "family": "Immunoterapia antitumorale",
      "targets": [],
      "quizAvailable": false,
      "tag": "Checkpoint immunitari",
      "checkedAt": "2026-12-03",
      "review": "Nuova sintesi di identità già presente. Indicazioni UE selezionate; disponibilità e rimborsabilità italiane non verificate. Non revisione clinica indipendente.",
      "learningLabs": [
        {
          "id": "immune-checkpoints",
          "label": "Confronta CTLA-4 e PD-1"
        }
      ],
      "learningChapters": [
        {
          "id": "oncologia-immunoterapia",
          "label": "Studia i checkpoint immunitari"
        }
      ],
      "id": "ipilimumab",
      "name": "Ipilimumab",
      "aliases": [
        "Yervoy"
      ],
      "chembl": "CHEMBL1789844",
      "atc": [
        "L01FX04"
      ],
      "subgroup": "Anticorpo umano IgG1 · anti-CTLA-4",
      "mechanism": "Blocca CTLA-4, riducendo il freno sulla risposta dei linfociti T. Non lega CD28 e non sostituisce il riconoscimento dell’antigene.",
      "clinical": "EMA include il melanoma avanzato, in monoterapia o con nivolumab; altre indicazioni richiedono associazioni e criteri specifici. Non trasferire a ipilimumab tutte le indicazioni degli anti-PD-1.",
      "critical": "Può causare reazioni immunomediate gravi, anche dopo la sospensione. La combinazione con nivolumab richiede una valutazione specifica di benefici e tossicità.",
      "interactions": "L’associazione di due checkpoint non è deducibile dalla sola complementarità dei bersagli: servono indicazione, condizioni del paziente e documenti dei prodotti.",
      "learning": {
        "title": "Liberare la costimolazione",
        "body": "B7 è il nome usato per CD80 e CD86 sulle cellule presentanti l’antigene. Queste molecole possono interagire con CD28, favorendo la costimolazione, oppure con CTLA-4, che limita la risposta. Ipilimumab lega CTLA-4: il risultato didattico è una minore interferenza con il segnale positivo. Il laboratorio isola questo passaggio, senza rappresentare tutti gli effetti sulle cellule regolatorie.\n\nLa somiglianza del nome non deve confondere: abatacept contiene una porzione di CTLA-4 e lega B7, ostacolando la costimolazione. Ipilimumab è invece un anticorpo contro CTLA-4. Bersaglio e direzione dell’effetto sono diversi.\n\nTogliere un freno non crea automaticamente una risposta contro il tumore. La cellula T deve riconoscere un antigene appropriato e incontrare condizioni favorevoli. Prova a disattivare il riconoscimento nel laboratorio: il blocco del checkpoint resta visibile, ma non diventa una promessa di efficacia."
      },
      "references": [
        {
          "id": "ic-reading",
          "supports": "Meccanismo, identità e contesti selezionati; nessuna posologia."
        },
        {
          "id": "ic-ipi",
          "supports": "Meccanismo, identità e contesti selezionati; nessuna posologia."
        },
        {
          "id": "ic-eviq",
          "supports": "Meccanismo, identità e contesti selezionati; nessuna posologia."
        }
      ]
    },
    {
      "family": "Immunoterapia antitumorale",
      "targets": [],
      "quizAvailable": false,
      "tag": "Checkpoint immunitari",
      "checkedAt": "2026-12-03",
      "review": "Nuova sintesi di identità già presente. Indicazioni UE selezionate; disponibilità e rimborsabilità italiane non verificate. Non revisione clinica indipendente.",
      "learningLabs": [
        {
          "id": "immune-checkpoints",
          "label": "Confronta CTLA-4 e PD-1"
        }
      ],
      "learningChapters": [
        {
          "id": "oncologia-immunoterapia",
          "label": "Studia i checkpoint immunitari"
        }
      ],
      "id": "nivolumab",
      "name": "Nivolumab",
      "aliases": [
        "Opdivo"
      ],
      "chembl": "CHEMBL2108738",
      "atc": [
        "L01FF01"
      ],
      "subgroup": "Anticorpo umano IgG4 · anti-PD-1",
      "mechanism": "Lega PD-1 e impedisce l’interazione con PD-L1 e PD-L2, attenuando un segnale inibitorio dei linfociti T.",
      "clinical": "La formulazione per infusione ha indicazioni UE in contesti definiti di melanoma, carcinoma polmonare, renale e altre neoplasie. Monoterapia, associazioni, stadio e biomarcatori non sono intercambiabili.",
      "critical": "Possibili tossicità immunomediate di più organi e reazioni da infusione. La loro comparsa può essere ritardata; nuovi sintomi richiedono valutazione clinica anche dopo la fine del trattamento.",
      "interactions": "Nei regimi combinati va considerato il profilo di ogni componente. Le indicazioni della formulazione per infusione non vanno estese automaticamente ad altre presentazioni.",
      "learning": {
        "title": "PD-1 è un freno del segnale",
        "body": "Il nome programmed cell death-1 può suggerire una scorciatoia sbagliata. In questo percorso PD-1 è un recettore coinibitorio: riduce segnali che sostengono l’attivazione della cellula T. Non viene disegnato come Fas, né come un interruttore che attiva direttamente la cascata delle caspasi.\n\nNivolumab lega il recettore PD-1 sulla cellula immunitaria. Un anticorpo diretto contro PD-L1 interviene invece sul ligando: i due bersagli non sono identici e non si deve cancellare PD-L2 dal ragionamento. Nel laboratorio i ligandi restano presenti quando il farmaco occupa il recettore.\n\nLe fonti didattiche storiche descrivono l’inizio dello sviluppo di questa strategia. La scheda distingue quel contesto dalle informazioni di prodotto consultate. Il pannello non prevede la risposta di un paziente e non calcola una dose: mostra perché liberare il segnale può essere utile senza rendere universale l’efficacia."
      },
      "references": [
        {
          "id": "ic-reading",
          "supports": "PD-1 e ligandi; informazioni UE selezionate e limiti."
        },
        {
          "id": "ic-nivo",
          "supports": "PD-1 e ligandi; informazioni UE selezionate e limiti."
        },
        {
          "id": "ic-hui",
          "supports": "PD-1 e ligandi; informazioni UE selezionate e limiti."
        },
        {
          "id": "ic-eviq",
          "supports": "PD-1 e ligandi; informazioni UE selezionate e limiti."
        }
      ]
    }
  ]
};
