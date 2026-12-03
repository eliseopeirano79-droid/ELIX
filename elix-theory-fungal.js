import {EXPANDED_CHAPTERS} from './elix-expanded-chapters.js';
const prior=EXPANDED_CHAPTERS.find(c=>c.id==='antifungini');
const extra={
  "title": "Antifungini: membrana, parete e contesto clinico",
  "lead": "Fluconazolo, voriconazolo e caspofungina: dal bersaglio al patogeno, senza confondere le due barriere.",
  "format": "extended",
  "reviewedAt": "2026-12-03",
  "reviewStatus": "revisione_editoriale_mirata_eseguita_non_validazione_clinica",
  "readingManifest": "./data/fungal-barriers-reading.json",
  "coverage": "Otto sezioni originali e sei autoverifiche; sezioni precedenti conservate. Riscontri clinici selettivi.",
  "references": [
    {
      "id": "K-FUNGAL",
      "title": "Katzung · IX italiana2014 / XII originale2012",
      "detail": "PDF976–979, stampa956–959. Testo letto; PDF977 con figura48-2 controllata. Gerarchie e dosi storiche non adottate."
    },
    {
      "id": "R-FUNGAL",
      "title": "Rang & Dale · VIII italiana2016 / originale2015",
      "detail": "PDF991–992, testo letto; rendering991. Pagine editoriali non ricostruite; denominazione del CYP e interazioni riconciliate."
    },
    {
      "id": "DA-FUNGAL",
      "title": "Antonio D’Avolio · Farmaco II · slide2026–27",
      "detail": "Anno dal nome file; docente dal frontespizio. PDF27,45,118,123 lette; rendering27,118,123. Figura da Goodman nelle slide non conteggiata come lettura del libro."
    },
    {
      "id": "D16-FUNGAL",
      "title": "Antonio D’Avolio · Farmaco II · lezione16,16/01/2026",
      "detail": "Sbobina2025–26, PDF6,16,20,21 lette, figure/rendering16,21 controllati. Intestazione “antimitotici” incoerente con contenuto antimicotico. Copia D4 identica deduplicata."
    },
    {
      "id": "GLOBAL-FUNGAL",
      "title": "ECMM/ISHAM/ASM · candidiasi2025",
      "url": "https://doi.org/10.1016/S1473-3099(24)00749-7",
      "detail": "Versione con correzioni fino15/10/2025 dichiarate nel frontespizio. PDF7–8/e286–287 lette, figura2 aPDF7 controllata; appendice e altri capitoli non letti. Nessun algoritmo posologico trasferito."
    },
    {
      "id": "CDC-FUNGAL",
      "title": "CDC · candidiasi invasiva",
      "url": "https://www.cdc.gov/candidiasis/hcp/clinical-overview/",
      "detail": "Diagnosis/Treatment; pagina revisionata19/10/2026, consultata03/12/2026."
    },
    {
      "id": "IDSA-FUNGAL",
      "title": "IDSA · aspergillosi2016",
      "url": "https://www.idsociety.org/practice-guideline/aspergillosis/",
      "detail": "Raccomandazioni27–29 e contesto selezionato consultati03/12/2026. Data2016 conservata, non revisione integrale."
    },
    {
      "id": "fungal-vfend",
      "title": "Voriconazolo · VFEND",
      "url": "https://www.ema.europa.eu/en/documents/product-information/vfend-epar-product-information_en.pdf",
      "detail": "1–4.1, 4.3–4.4, introduzione 4.5, meccanismo 5.1 e biotrasformazione/eliminazione 5.2 · Documento corrente consultato 03/12/2026; sezioni della formulazione in compresse."
    },
    {
      "id": "fungal-cancidas",
      "title": "Caspofungina · CANCIDAS",
      "url": "https://www.ema.europa.eu/en/documents/product-information/cancidas-epar-product-information_en.pdf",
      "detail": "1–4.1, 4.3–4.5, 5.1 prima degli studi clinici · Documento corrente consultato 03/12/2026; polvere per infusione, principio attivo come acetato."
    },
    {
      "id": "fungal-fluconazole",
      "title": "Fluconazolo · capsule 150 mg Ranbaxy/Sun",
      "url": "https://www.medicines.org.uk/emc/product/4438/smpc",
      "detail": "Passaggi CYP450 di 4.4–4.5 e meccanismo di 5.1 · emc 28/10/2026; riscontro selettivo su interazioni e bersaglio, non trasferimento delle indicazioni."
    },
    {
      "id": "fungal-reading",
      "title": "Antifungini · letture e riconciliazione",
      "url": "./data/fungal-barriers-reading.json",
      "detail": "Intervalli selezionati, conflitti, documenti correnti e limiti · Katzung, Rang & Dale, D’Avolio slide e lezione16. Nessun libro o corso dichiarato integralmente letto."
    }
  ],
  "checks": [
    {
      "question": "La caspofungina blocca direttamente l’ergosterolo?",
      "answer": "No. Interferisce con la sintesi del glucano della parete; gli azoli intervengono nella biosintesi degli steroli."
    },
    {
      "question": "Un enzima nella membrana deve produrre un lipide?",
      "answer": "No. La glucano-sintasi è associata alla membrana ma costruisce un polisaccaride della parete."
    },
    {
      "question": "Fluconazolo e voriconazolo hanno lo stesso spettro?",
      "answer": "No. Il bersaglio di classe non rende uguali sensibilità, impieghi e distribuzione."
    },
    {
      "question": "Il CYP fungino è CYP3A4 umano?",
      "answer": "No. La 14α-demetilasi fungina e gli enzimi umani delle interazioni appartengono a due mappe differenti."
    },
    {
      "question": "Poche interazioni CYP significa nessuna interazione?",
      "answer": "No. Per caspofungina esistono altre interazioni e fattori che modificano l’esposizione."
    },
    {
      "question": "La prima scelta nella candidemia vale automaticamente per Aspergillus?",
      "answer": "No. Patogeno, sede, evidenze e indicazione autorizzata vanno distinti."
    }
  ],
  "moleculeLinks": [
    {
      "id": "CHEMBL638",
      "label": "Voriconazolo"
    },
    {
      "id": "CHEMBL1630575",
      "label": "Caspofungin"
    },
    {
      "id": "CHEMBL106",
      "label": "Fluconazolo"
    }
  ]
};
export const THEORY_FUNGAL={...prior,...extra,sections:[...[
  {
    "id": "fungal-01",
    "title": "Due involucri, due problemi farmacologici",
    "text": "Il fungo è una cellula eucariotica: possiede una membrana plasmatica e, all’esterno, una parete. La membrana è una barriera lipidica dinamica che contiene proteine e steroli; la parete è una rete strutturale di polisaccaridi e altri componenti. Confonderle porta a collocare il farmaco sul bersaglio sbagliato.\n\nL’ergosterolo contribuisce alle proprietà della membrana fungina; il β-(1,3)-D-glucano contribuisce alla parete. La selettività degli antifungini sfrutta differenze rispetto all’ospite, ma non rende ogni farmaco innocuo per le cellule umane. Le interazioni metaboliche e le reazioni avverse rimangono questioni distinte dal bersaglio microbico.\n\nIl cinema affianca due percorsi nella stessa cellula schematica. Il ramo degli steroli rappresenta una via biosintetica, non un trasportatore che porti direttamente il lanosterolo nella membrana. Il ramo del glucano collega un enzima associato alla membrana al polimero esterno. Le dimensioni e il movimento sono didattici, non immagini microscopiche o tempi misurati.",
    "refs": [
      "K-FUNGAL",
      "R-FUNGAL",
      "DA-FUNGAL"
    ],
    "fungalCinema": true
  },
  {
    "id": "fungal-02",
    "title": "Azoli: interrompere la sintesi dello sterolo",
    "text": "Fluconazolo e voriconazolo inibiscono la 14α-demetilazione del lanosterolo, una tappa della biosintesi degli steroli catalizzata da un citocromo fungino della famiglia CYP51. La conseguenza comprende riduzione dell’ergosterolo e accumulo di steroli alterati. Questi cambiamenti possono disturbare struttura e funzioni della membrana.\n\nIl punto di intervento è un enzima. Non bisogna disegnare l’azolo come se legasse semplicemente l’ergosterolo già inserito nella membrana: quel confronto appartiene ad altri meccanismi, come quello dei polieni. Anche la formula “il farmaco rompe la membrana” salta i passaggi intermedi e nasconde la dipendenza dalla crescita e dalla specie.\n\nRang & Dale usa nelle pagine selezionate una denominazione che confonde il CYP fungino con CYP3A e il precursore sterolico. Il confronto con Katzung e i documenti correnti permette di mantenere il nome corretto. La scheda bersaglio usa una famiglia funzionale, senza attribuire a tutti i funghi un unico gene o una medesima sensibilità.",
    "refs": [
      "K-FUNGAL",
      "R-FUNGAL",
      "fungal-vfend",
      "fungal-fluconazole"
    ],
    "fungalCinema": true
  },
  {
    "id": "fungal-03",
    "title": "Fluconazolo e voriconazolo: classe comune, copertura diversa",
    "text": "Un bersaglio condiviso non basta a prevedere lo spettro. Affinità per l’enzima, accesso alla cellula, efflusso e caratteristiche del patogeno possono cambiare la risposta. Fluconazolo non è un farmaco per Aspergillus; voriconazolo ha un ruolo nell’aspergillosi invasiva, ma non diventa per questo un antifungino universale.\n\nLa tabella di spettro delle slide è utile per orientarsi fra gruppi. I simboli positivi e negativi non sostituiscono l’identificazione della specie o una prova di sensibilità dell’isolato. Resistenza intrinseca e resistenza acquisita vanno distinte: una specie generalmente sensibile può contenere ceppi resistenti e una categoria molto ampia non descrive ogni organismo.\n\nIl documento UE di VFEND distingue candidemia nei non neutropenici, infezioni invasive specifiche e profilassi in una popolazione definita. Queste distinzioni sono mantenute nella scheda. Le indicazioni del fluconazolo già registrate non vengono riscritte sulla base di un altro prodotto britannico: il nuovo confronto riguarda bersaglio e interazioni.",
    "refs": [
      "K-FUNGAL",
      "DA-FUNGAL",
      "fungal-vfend"
    ],
    "fungalCinema": true
  },
  {
    "id": "fungal-04",
    "title": "Echinocandine: la fabbrica del glucano",
    "text": "La β-(1,3)-D-glucano-sintasi è un complesso associato alla membrana che contribuisce a costruire la parete. Caspofungina ostacola la sintesi del glucano; la cellula perde quindi una parte della propria capacità di mantenere una struttura esterna funzionale. La presenza dell’enzima nella membrana non significa che il suo prodotto sia uno sterolo.\n\nLa parete fungina non è il peptidoglicano batterico. Non entrano in gioco le PBP o il legame dei β-lattamici, anche se entrambi i percorsi possono essere presentati come interferenze con una parete. Il collegamento fra bersaglio e farmaco deve conservare il tipo di organismo e la chimica della struttura.\n\nNel documento di caspofungina l’attività su Candida è distinta dall’azione sulle punte e sui punti di ramificazione delle ife di Aspergillus. Non ne segue che qualsiasi fungo venga distrutto istantaneamente. Il cinema mostra la minore costruzione del ramo interessato, senza simulare la lisi dell’intera cellula o trasformare un risultato sperimentale in una probabilità di guarigione.",
    "refs": [
      "R-FUNGAL",
      "DA-FUNGAL",
      "fungal-cancidas"
    ],
    "fungalCinema": true
  },
  {
    "id": "fungal-05",
    "title": "Dal bersaglio alla malattia: Candida non è Aspergillus",
    "text": "Candidemia, candidiasi di un organo e infezione mucocutanea sono contesti differenti. Il sito raggiunto dal farmaco, l’isolato, le condizioni dell’ospite e il controllo della fonte infettiva fanno parte della scelta. Una tabella con il nome del patogeno non contiene tutte queste informazioni.\n\nLe linee guida globali ECMM/ISHAM/ASM del 2025 raccomandano le echinocandine come trattamento iniziale della candidemia, con valutazione della sensibilità e delle condizioni del paziente. Il confronto è limitato alle pagine e alla figura registrate; non costituisce un protocollo per le forme oculari o del sistema nervoso centrale. Il CDC conferma un ruolo iniziale delle echinocandine nella maggior parte degli adulti con candidemia e circoscrive l’alternativa fluconazolo.\n\nPer Aspergillus occorre un ragionamento distinto. CANCIDAS nell’UE ha un’indicazione nell’aspergillosi invasiva refrattaria o intollerante alle terapie specificate. La raccomandazione IDSA 2016 consultata non propone una echinocandina come monoterapia primaria ordinaria. La frase della sbobina che accomuna Candida e Aspergillus nella prima scelta viene quindi corretta, mantenendo separati anno, linea guida e indicazione di prodotto.",
    "refs": [
      "D16-FUNGAL",
      "fungal-cancidas",
      "GLOBAL-FUNGAL",
      "CDC-FUNGAL",
      "IDSA-FUNGAL"
    ],
    "fungalCinema": false
  },
  {
    "id": "fungal-06",
    "title": "CYP fungino e metabolismo umano: due mappe da tenere separate",
    "text": "La 14α-demetilasi fungina è un bersaglio farmacodinamico. I CYP umani che metabolizzano farmaci o sono inibiti dagli azoli appartengono invece alla rete delle interazioni. Il nome comune “citocromo P450” non significa che i due diagrammi descrivano la stessa proteina o lo stesso effetto.\n\nVoriconazolo ha un’esposizione variabile influenzata, fra gli altri fattori, da CYP2C19, CYP2C9 e CYP3A4. Il grafico di genotipo nella sbobina mostra un confronto sperimentale; non autorizza a trasformare ogni genotipo in una dose. Metabolismo non lineare, terapie concomitanti e condizioni del paziente impediscono una lettura a una sola variabile.\n\nPer fluconazolo la descrizione storica di scarse interazioni alle dosi usuali è troppo rassicurante. Il documento britannico corrente distingue inibizione moderata di CYP2C9 e CYP3A4 da quella forte di CYP2C19. Per caspofungina, al contrario, l’assenza di un importante effetto inibitorio CYP non esclude interazioni con ciclosporina, tacrolimus o induttori. Il capitolo evita così due assoluti opposti: “tutti gli azoli uguali” e “nessun CYP, nessuna interazione”.",
    "refs": [
      "R-FUNGAL",
      "D16-FUNGAL",
      "fungal-vfend",
      "fungal-fluconazole",
      "fungal-cancidas"
    ],
    "fungalCinema": false
  },
  {
    "id": "fungal-07",
    "title": "Esposizione e rischi: oltre lo schema di selettività",
    "text": "Una differenza fra fungo e ospite può rendere possibile un trattamento selettivo, ma non elimina i rischi. Per voriconazolo le informazioni correnti richiamano fegato, vista, fotosensibilità, cute e condizioni predisponenti alle aritmie. L’esposizione prolungata e le associazioni cambiano il contesto: non si ricava la sicurezza dal solo disegno del bersaglio.\n\nPer caspofungina vanno distinti funzione epatica, reazioni allergiche e interazioni. Anche “non serve un aggiustamento renale” e “nessuna eliminazione renale” sono affermazioni diverse. Le formulazioni assolute dei materiali didattici non vengono usate per dedurre che la funzione d’organo o una procedura extracorporea siano irrilevanti.\n\nIl documento corrente segnala un esempio particolarmente istruttivo: alcune membrane in poliacrilonitrile impiegate nella terapia renale sostitutiva possono adsorbire caspofungina. L’adsorbimento a un materiale del circuito è un processo distinto dalla clearance del rene. Il cinema non lo simula e non propone correzioni di dose; la nota serve a capire perché una singola proprietà PK non descrive ogni situazione clinica.",
    "refs": [
      "K-FUNGAL",
      "DA-FUNGAL",
      "D16-FUNGAL",
      "fungal-vfend",
      "fungal-cancidas"
    ],
    "fungalCinema": false
  },
  {
    "id": "fungal-08",
    "title": "Resistenza e verifica: che cosa il modello lascia aperto",
    "text": "Un cambiamento del bersaglio può ridurre l’effetto del farmaco; anche accesso, efflusso e adattamenti della cellula possono contribuire alla resistenza. Per le echinocandine il documento di caspofungina cita alterazioni di componenti FKS, con specificità di specie. Non è corretto trasformare FKS1 o FKS2 in un unico marcatore universale, né inferire la sensibilità soltanto dal nome commerciale.\n\nNel cinema la selezione del farmaco cambia il punto evidenziato, mentre il ramo distinto resta visibile. Questa è una prova di comprensione del meccanismo: non assegna una MIC, non rappresenta una combinazione terapeutica e non predice quanto farmaco arrivi a un organo. Il controllo finale chiede proprio di riconoscere la differenza fra parete e membrana.\n\nLe nuove sezioni riconciliano sei pagine di manuali, quattro slide e quattro pagine della lezione di D’Avolio, con figure controllate separatamente. La copia identica della sbobina e l’estrazione automatica dell’intero file non sono nuove letture. Farmaco I di Collino e Serpe non è stato riletto in questo lotto; altre famiglie antifungine, patogeni e approfondimenti clinici rimangono da sviluppare.",
    "refs": [
      "fungal-reading",
      "fungal-cancidas"
    ],
    "fungalCinema": true
  }
],...prior.sections],drugs:[...new Set([...prior.drugs,'fluconazolo','voriconazolo','caspofungina'])],targets:[...new Set([...prior.targets,'CYP51_FUNGAL','FKS_FUNGAL'])]};
