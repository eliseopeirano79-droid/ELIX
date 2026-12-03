import {EXPANDED_CHAPTERS} from './elix-expanded-chapters.js';
const prior=EXPANDED_CHAPTERS.find(c=>c.id==='antivirali');
const extra={
  "title": "Antivirali: attivazione, HSV e DNA-polimerasi",
  "lead": "Aciclovir, valaciclovir e foscarnet: segui le trasformazioni, distingui il bersaglio e interpreta la resistenza.",
  "format": "extended",
  "reviewedAt": "2026-12-03",
  "reviewStatus": "revisione_editoriale_mirata_eseguita_non_validazione_clinica",
  "readingManifest": "./data/herpes-activation-reading.json",
  "coverage": "Approfondimento HSV: otto sezioni originali e sei autoverifiche; sezioni generali precedenti conservate. Non copre tutte le famiglie antivirali.",
  "references": [
    {
      "id": "K-HERPES",
      "title": "Katzung · IX italiana 2014 / XII originale 2012",
      "detail": "PDF 984–987 e 991, stampa 964–967 e 971: testo estratto letto; figure 49-2 e 49-3 controllate nelle pagine 985–986. Figure e dosi storiche non ripubblicate."
    },
    {
      "id": "R-HERPES",
      "title": "Rang & Dale · VIII italiana 2016 / originale 2015",
      "detail": "PDF 982: testo e rendering controllati. PDF 980–981 lette come contesto antiretrovirale, non usate per aggiornare HIV."
    },
    {
      "id": "DA-HERPES",
      "title": "Antonio D’Avolio · Farmaco II · slide 2026–27",
      "detail": "Docente dal frontespizio, anno dal nome file. PDF 180–183 e 191 controllate; 183 immagine senza testo estratto. 180–182 corrispondono per testo alle slide 168–170 del file 2025–26, non contate due volte."
    },
    {
      "id": "D15-HERPES",
      "title": "Antonio D’Avolio · lezione 15 del 15/01/2026",
      "detail": "2025–26. PDF 15–16 lette e viste; 17–18 lette ma fuori dal perimetro HSV. Copia D3 identica e pagine della raccolta 298–301 deduplicate."
    },
    {
      "id": "CDC-HERPES",
      "title": "CDC · STI Treatment Guidelines 2021 · Herpes",
      "url": "https://www.cdc.gov/std/treatment-guidelines/herpes.htm",
      "detail": "Passaggi su terapia episodica/soppressiva, trasmissione, malattia grave e resistenza consultati 03/12/2026. Non lettura integrale delle linee guida."
    },
    {
      "id": "NIH-HERPES",
      "title": "NIH · HSV nelle persone con HIV",
      "url": "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-opportunistic-infections/herpes-simplex",
      "detail": "Pagina aggiornata 14/07/2025, revisionata 18/11/2026. Managing Treatment Failure in Mucocutaneous Disease e monitoraggio adiacente; consultata 03/12/2026."
    },
    {
      "id": "herpes-valtrex",
      "title": "Valaciclovir · Valtrex 500 mg",
      "url": "https://www.medicines.org.uk/emc/product/5467/smpc",
      "detail": "Composizione, 4.1, 4.3–4.4, meccanismo e resistenza 5.1 · emc 30/06/2026; sezioni selezionate, nessun trasferimento automatico a indicazioni italiane."
    },
    {
      "id": "herpes-foscavir",
      "title": "Foscarnet · Foscavir 24 mg/ml",
      "url": "https://www.medicines.org.uk/emc/product/874/smpc",
      "detail": "Composizione, 4.1, 4.3–4.5, 5.1; esclusi valori IC50 e dosi · Documento presente su emc, aggiornamento dichiarato 09/11/2020; data conservata."
    },
    {
      "id": "herpes-zovirax",
      "title": "Aciclovir · Zovirax IV 250 mg",
      "url": "https://www.medicines.org.uk/emc/product/5472/smpc",
      "detail": "4.1, 4.3–4.5 e meccanismo 5.1; confronto della formulazione EV · emc 24/11/2025; testo revisionato 14/11/2025. Non sostituisce il profilo orale già registrato."
    },
    {
      "id": "herpes-reading",
      "title": "Herpes · letture e riconciliazione",
      "url": "./data/herpes-activation-reading.json",
      "detail": "Intervalli selezionati, confronto delle copie e lacune · Katzung, Rang & Dale, slide e lezione 15 di D’Avolio; nessun libro o corso integralmente letto."
    }
  ],
  "checks": [
    {
      "question": "La timidina-chinasi è il bersaglio da inibire con aciclovir?",
      "answer": "No. Avvia la sua attivazione; il trifosfato interferisce con la DNA-polimerasi."
    },
    {
      "question": "Valaciclovir e aciclovir trifosfato sono la stessa forma?",
      "answer": "No. Il primo libera aciclovir; altri passaggi intracellulari producono il trifosfato."
    },
    {
      "question": "Foscarnet deve essere inserito nella catena?",
      "answer": "No. È un inibitore diretto, analogo del pirofosfato, senza attivazione tramite chinasi."
    },
    {
      "question": "Il profarmaco supera un difetto di timidina-chinasi?",
      "answer": "No. Dopo la conversione, aciclovir conserva la stessa dipendenza enzimatica."
    },
    {
      "question": "Un difetto di attivazione equivale a una polimerasi resistente?",
      "answer": "No. Il punto alterato cambia; il modello con TK assente assume una polimerasi sensibile."
    },
    {
      "question": "Sopprimere le recidive elimina il virus latente?",
      "answer": "No. Controllo della replicazione ed eradicazione del serbatoio sono risultati diversi."
    }
  ],
  "moleculeLinks": [
    {
      "id": "CHEMBL184",
      "label": "Aciclovir"
    },
    {
      "id": "CHEMBL1349",
      "label": "Valaciclovir"
    },
    {
      "id": "CHEMBL666",
      "label": "Foscarnet"
    }
  ]
};
export const THEORY_HERPES={...prior,...extra,sections:[...[
  {
    "id": "herpes-01",
    "title": "Replicazione e latenza: due stati differenti",
    "text": "Un antivirale può ridurre la produzione di nuove particelle senza cancellare un’infezione persistente. Nell’herpes simplex, la fase produttiva comprende la sintesi di DNA virale; durante la latenza il genoma persiste in cellule dell’ospite senza lo stesso programma di produzione. Un farmaco che colpisce la DNA-polimerasi non rimuove automaticamente quel serbatoio.\n\nQuesta distinzione collega il meccanismo alle recidive. La scomparsa delle lesioni non dimostra l’eradicazione, così come la ricomparsa di una lesione non dimostra da sola una mutazione resistente. Fase dell’infezione, sede e risposta dell’ospite sono parti diverse del ragionamento.\n\nIl percorso animato riguarda una cellula con replicazione di HSV. Mantiene visibile una nota sulla latenza, senza disegnare la scomparsa di tutti i genomi. Le sezioni generali già presenti restano al termine del capitolo; HIV, epatiti, influenza e CMV richiedono approfondimenti distinti.",
    "refs": [
      "K-HERPES",
      "D15-HERPES",
      "CDC-HERPES"
    ],
    "herpesCinema": false
  },
  {
    "id": "herpes-02",
    "title": "Aciclovir: prima l’attivazione, poi il bersaglio",
    "text": "Aciclovir è un analogo aciclico della guanosina. La forma somministrata non coincide con quella che interferisce direttamente con la sintesi del DNA. Nella cellula infettata da HSV, la timidina-chinasi virale avvia la conversione in monofosfato. Chinasi cellulari completano il percorso fino al trifosfato.\n\nSono tre livelli da leggere separatamente: presenza del farmaco, formazione del metabolita attivo e interazione con la polimerasi. La timidina-chinasi svolge qui il ruolo di enzima attivante; descriverla come il bersaglio che aciclovir deve bloccare capovolgerebbe il meccanismo. La DNA-polimerasi è invece l’enzima la cui funzione viene ostacolata dal trifosfato.\n\nLa preferenza per l’attivazione nelle cellule infette contribuisce alla selettività, insieme alle differenze fra polimerasi virale e umana. Nei manuali compare la formula “solo nelle cellule infette”: è utile come semplificazione, ma non autorizza a concludere che le cellule dell’ospite siano esenti da ogni esposizione o tossicità.",
    "refs": [
      "K-HERPES",
      "R-HERPES",
      "DA-HERPES",
      "herpes-zovirax"
    ],
    "herpesCinema": true
  },
  {
    "id": "herpes-03",
    "title": "Dalla competizione alla terminazione della catena",
    "text": "La polimerasi utilizza deossinucleotidi trifosfato per estendere una catena di DNA. Il trifosfato dell’aciclovir compete nel percorso che normalmente utilizza il substrato guaninico; quando l’analogo viene incorporato, la struttura aciclica non offre il normale gruppo 3′-ossidrilico necessario alla prosecuzione. Ne consegue terminazione della catena.\n\nCompetere per l’enzima e interrompere l’allungamento dopo incorporazione descrivono passaggi collegati, non due sinonimi. Nel disegno originale il simbolo del farmaco cambia durante l’attivazione e soltanto dopo raggiunge il sito di sintesi. La catena arrestata rimane visibile: non si trasforma in un DNA distrutto e non implica che il virus latente venga eliminato.\n\nQuesto esempio non va esteso automaticamente a ogni analogo nucleosidico. Struttura, attivazione e conseguenze dell’incorporazione possono essere diverse. Il capitolo precedente ricordava già questa distinzione; il nuovo percorso la rende osservabile per aciclovir.",
    "refs": [
      "K-HERPES",
      "DA-HERPES"
    ],
    "herpesCinema": true
  },
  {
    "id": "herpes-04",
    "title": "Valaciclovir: una via di ingresso che porta allo stesso metabolita",
    "text": "Il valaciclovir è l’estere L-valilico dell’aciclovir. Dopo assorbimento viene convertito nell’organismo liberando aciclovir; serve a modificare il percorso di disponibilità orale. Questa trasformazione è distinta dalla fosforilazione che genera il trifosfato nella cellula infetta.\n\nNel confronto animato, la modalità valaciclovir aggiunge una tappa prima del percorso condiviso. Dopo la conversione non compare un secondo bersaglio antivirale: ritroviamo aciclovir, timidina-chinasi, chinasi cellulari e DNA-polimerasi. La differenza fra profarmaco e metabolita spiega perché un miglior assorbimento non corregga un difetto nell’attivazione virale.\n\nNei materiali storici si confrontano esposizioni orali e infusionali. Il confronto non costituisce un’equivalenza di dose o una regola per sostituire una via con l’altra. Nell’app restano separati molecola madre, sale e prodotto; i dati quantitativi già registrati per aciclovir non vengono attribuiti a valaciclovir.",
    "refs": [
      "K-HERPES",
      "DA-HERPES",
      "D15-HERPES"
    ],
    "herpesCinema": true
  },
  {
    "id": "herpes-05",
    "title": "Foscarnet: intervenire senza il passaggio delle chinasi",
    "text": "Il foscarnet è un analogo del pirofosfato. Agisce direttamente sulla DNA-polimerasi virale in un punto diverso da quello descritto per l’incorporazione dell’analogo nucleosidico. Non deve essere convertito in un trifosfato e non viene rappresentato come una nuova base del DNA.\n\nNel cinema la sua traiettoria raggiunge la polimerasi evitando il ramo di attivazione. “Diretto” descrive questa indipendenza biochimica: non significa azione istantanea sull’infezione, migliore tollerabilità o efficacia garantita. Il modello non assegna velocità di legame, percentuali di blocco o concentrazioni efficaci.\n\nAnche il nome del prodotto richiede attenzione. Il principio attivo nelle informazioni di Foscavir è presente come sale trisodico esaidrato. Il catalogo contiene già le identità correlate; la nuova sintesi viene associata alla molecola madre, senza creare una copia editoriale per ciascun nome commerciale o forma salina.",
    "refs": [
      "K-HERPES",
      "DA-HERPES",
      "herpes-foscavir"
    ],
    "herpesCinema": true
  },
  {
    "id": "herpes-06",
    "title": "Resistenza: individuare il punto che cambia",
    "text": "Un difetto della timidina-chinasi può ridurre la formazione del metabolita attivo dell’aciclovir. Una modificazione della DNA-polimerasi può invece cambiare il riconoscimento del farmaco dopo l’attivazione. I due problemi si collocano in posizioni differenti del percorso e non devono essere riuniti in un unico interruttore generico chiamato “resistenza”.\n\nNel modello si può togliere la tappa della timidina-chinasi: aciclovir e valaciclovir incontrano lo stesso ostacolo, mentre il ramo del foscarnet non dipende da quella tappa. Per questo confronto si assume una polimerasi ancora sensibile. Il risultato è una dimostrazione di dipendenza enzimatica, non una previsione su un isolato clinico.\n\nIl documento NIH per persone con HIV indica foscarnet EV come trattamento di scelta nell’HSV resistente ad aciclovir e richiede valutazione specialistica e monitoraggio. Raccomanda di confermare la resistenza con indagini sull’isolato. La frase del CDC 2021 sull’indisponibilità dei test molecolari è più assoluta: il NIH aggiornato distingue disponibilità limitata e alcuni centri di riferimento. Nell’app non viene promesso un test disponibile ovunque.",
    "refs": [
      "K-HERPES",
      "R-HERPES",
      "NIH-HERPES",
      "CDC-HERPES"
    ],
    "herpesCinema": true
  },
  {
    "id": "herpes-07",
    "title": "Dalla replicazione alla patologia: episodio, soppressione e malattia grave",
    "text": "Nell’herpes genitale, terapia episodica e soppressiva rispondono a obiettivi differenti: intervenire sull’episodio oppure ridurre la frequenza delle recidive. Il CDC distingue inoltre HSV-1 e HSV-2 e circoscrive le evidenze sulla riduzione della trasmissione. Trattare non significa azzerare il rischio di contagio.\n\nLa finestra “48–72 ore” riportata in modo generale nella sbobina non viene applicata a ogni manifestazione. Per l’episodio ricorrente di herpes genitale HSV-2 il CDC sottolinea l’avvio nel prodromo o entro il primo giorno delle lesioni; altri contesti hanno indicazioni proprie. Non si trasformano finestre di studio in un motivo per escludere cure senza valutazione.\n\nForme mucocutanee, coinvolgimento del sistema nervoso, infezioni neonatali e zoster complicato non sono varianti equivalenti di una stessa ricetta. Le schede separano i documenti dei prodotti e le popolazioni. Questa unità insegna il collegamento fra bersaglio e situazione clinica, senza fornire un algoritmo posologico.",
    "refs": [
      "D15-HERPES",
      "CDC-HERPES",
      "herpes-zovirax"
    ],
    "herpesCinema": false
  },
  {
    "id": "herpes-08",
    "title": "Selettività, rene e limiti del confronto",
    "text": "La selettività biochimica spiega perché il meccanismo sia utilizzabile, ma non descrive tutta la sicurezza. Per aciclovir il rene è rilevante sia per l’eliminazione sia per il rischio di danno in alcuni contesti; l’accumulo può accompagnarsi a disturbi neurologici. Il controllo della somministrazione infusionale e dell’idratazione appartiene alla gestione clinica, non al disegno della polimerasi.\n\nIl foscarnet aggiunge un esempio diverso: il monitoraggio degli elettroliti e del calcio ionizzato non si deduce dalla sola selettività verso un enzima virale. Il confronto dei bersagli deve quindi affiancare, e non sostituire, quello dei rischi. Per entrambi i percorsi terapie concomitanti e funzione d’organo possono cambiare l’esposizione o la tollerabilità.\n\nLe fonti sono state riconciliate per intervalli dichiarati. Le informazioni britanniche non dimostrano disponibilità o rimborsabilità in Italia; non è stata svolta una revisione clinica indipendente. HIV, influenza, epatiti e CMV sono stati incontrati in alcune pagine adiacenti, ma non vengono presentati come argomenti completati. Nessun PDF, trascrizione o figura delle fonti è incorporato nell’app.",
    "refs": [
      "K-HERPES",
      "herpes-zovirax",
      "herpes-foscavir",
      "herpes-reading"
    ],
    "herpesCinema": false
  }
],...prior.sections],drugs:[...new Set([...prior.drugs,'aciclovir','valaciclovir','foscarnet'])],targets:[...new Set([...prior.targets,'HSV_DNA_POL'])]};
