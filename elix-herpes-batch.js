/* Original selective summaries; existing identities, no new quantitative PK. */
export const HERPES_SOURCES=[
  {
    "id": "herpes-valtrex",
    "product": "Valaciclovir · Valtrex 500 mg",
    "url": "https://www.medicines.org.uk/emc/product/5467/smpc",
    "section": "Composizione, 4.1, 4.3–4.4, meccanismo e resistenza 5.1",
    "jurisdiction": "Regno Unito",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "emc 30/06/2026; sezioni selezionate, nessun trasferimento automatico a indicazioni italiane."
  },
  {
    "id": "herpes-foscavir",
    "product": "Foscarnet · Foscavir 24 mg/ml",
    "url": "https://www.medicines.org.uk/emc/product/874/smpc",
    "section": "Composizione, 4.1, 4.3–4.5, 5.1; esclusi valori IC50 e dosi",
    "jurisdiction": "Regno Unito",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "Documento presente su emc, aggiornamento dichiarato 09/11/2020; data conservata."
  },
  {
    "id": "herpes-zovirax",
    "product": "Aciclovir · Zovirax IV 250 mg",
    "url": "https://www.medicines.org.uk/emc/product/5472/smpc",
    "section": "4.1, 4.3–4.5 e meccanismo 5.1; confronto della formulazione EV",
    "jurisdiction": "Regno Unito",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "emc 24/11/2025; testo revisionato 14/11/2025. Non sostituisce il profilo orale già registrato."
  },
  {
    "id": "herpes-reading",
    "product": "Herpes · letture e riconciliazione",
    "url": "./data/herpes-activation-reading.json",
    "section": "Intervalli selezionati, confronto delle copie e lacune",
    "jurisdiction": "Didattica",
    "language": "it/en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "Katzung, Rang & Dale, slide e lezione 15 di D’Avolio; nessun libro o corso integralmente letto."
  }
];
export const HERPES_BATCH={
  "id": "herpes-activation-2026-12-03",
  "checkedAt": "2026-12-03",
  "sources": [
    {
      "id": "herpes-valtrex",
      "product": "Valaciclovir · Valtrex 500 mg",
      "url": "https://www.medicines.org.uk/emc/product/5467/smpc",
      "section": "Composizione, 4.1, 4.3–4.4, meccanismo e resistenza 5.1",
      "jurisdiction": "Regno Unito",
      "language": "en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "emc 30/06/2026; sezioni selezionate, nessun trasferimento automatico a indicazioni italiane."
    },
    {
      "id": "herpes-foscavir",
      "product": "Foscarnet · Foscavir 24 mg/ml",
      "url": "https://www.medicines.org.uk/emc/product/874/smpc",
      "section": "Composizione, 4.1, 4.3–4.5, 5.1; esclusi valori IC50 e dosi",
      "jurisdiction": "Regno Unito",
      "language": "en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "Documento presente su emc, aggiornamento dichiarato 09/11/2020; data conservata."
    },
    {
      "id": "herpes-zovirax",
      "product": "Aciclovir · Zovirax IV 250 mg",
      "url": "https://www.medicines.org.uk/emc/product/5472/smpc",
      "section": "4.1, 4.3–4.5 e meccanismo 5.1; confronto della formulazione EV",
      "jurisdiction": "Regno Unito",
      "language": "en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "emc 24/11/2025; testo revisionato 14/11/2025. Non sostituisce il profilo orale già registrato."
    },
    {
      "id": "herpes-reading",
      "product": "Herpes · letture e riconciliazione",
      "url": "./data/herpes-activation-reading.json",
      "section": "Intervalli selezionati, confronto delle copie e lacune",
      "jurisdiction": "Didattica",
      "language": "it/en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "Katzung, Rang & Dale, slide e lezione 15 di D’Avolio; nessun libro o corso integralmente letto."
    }
  ],
  "profiles": [],
  "drugs": [
    {
      "family": "Antivirali anti-erpetici",
      "tag": "Herpes · attivazione e replicazione",
      "checkedAt": "2026-12-03",
      "quizAvailable": false,
      "review": "Sintesi didattica selettiva; non revisione clinica indipendente né verifica della disponibilità italiana.",
      "learningCinema": [
        {
          "id": "HERPES_ACTIVATION",
          "label": "Segui attivazione e DNA virale"
        }
      ],
      "id": "valaciclovir",
      "name": "Valaciclovir",
      "chembl": "CHEMBL1349",
      "atc": "J05AB11",
      "subgroup": "Profarmaco dell’aciclovir",
      "targets": [
        "HSV_DNA_POL"
      ],
      "mechanism": "Estere L-valilico convertito nell’organismo in aciclovir. Segue poi una distinta attivazione intracellulare: primo fosfato tramite timidina-chinasi virale, passaggi successivi tramite chinasi cellulari. Il trifosfato interferisce con la DNA-polimerasi e termina la catena.",
      "clinical": "Nel documento britannico: trattamento e soppressione di specifiche infezioni HSV, trattamento dello zoster e distinta profilassi CMV dopo trapianto di organo solido. Popolazioni e condizioni non sono intercambiabili.",
      "critical": "Funzione renale ridotta, disidratazione e accumulo richiedono attenzione; possibili disturbi neurologici e gravi reazioni cutanee. Migliore assorbimento non significa minori rischi in ogni contesto.",
      "interactions": "Per l’esposizione all’aciclovir restano rilevanti eliminazione renale e terapie concomitanti: il profarmaco non elimina le cautele del metabolita attivo.",
      "learning": {
        "title": "Due trasformazioni con compiti diversi",
        "body": "La conversione del valaciclovir libera aciclovir; la fosforilazione nella cellula genera invece la forma attiva sul DNA. Nel cinema le due trasformazioni occupano passaggi distinti.\n\nSe il problema è la mancata attivazione dell’aciclovir da parte della timidina-chinasi di HSV, cambiare al profarmaco non risolve quel difetto. L’identità del profarmaco resta distinta da aciclovir e dal suo sale cloridrato già in catalogo."
      },
      "learningLinks": [
        {
          "target": "HSV_DNA_POL",
          "label": "DNA-polimerasi di HSV"
        }
      ],
      "references": [
        {
          "id": "herpes-valtrex",
          "supports": "Composizione, impieghi britannici, meccanismo e cautele selezionate."
        },
        {
          "id": "herpes-reading",
          "supports": "Distinzione fra conversione del profarmaco e fosforilazione."
        }
      ]
    },
    {
      "family": "Antivirali anti-erpetici",
      "tag": "Herpes · attivazione e replicazione",
      "checkedAt": "2026-12-03",
      "quizAvailable": false,
      "review": "Sintesi didattica selettiva; non revisione clinica indipendente né verifica della disponibilità italiana.",
      "learningCinema": [
        {
          "id": "HERPES_ACTIVATION",
          "label": "Segui attivazione e DNA virale"
        }
      ],
      "id": "foscarnet",
      "name": "Foscarnet",
      "chembl": "CHEMBL666",
      "atc": "J05AD01",
      "subgroup": "Analogo del pirofosfato · inibitore diretto",
      "targets": [
        "HSV_DNA_POL"
      ],
      "mechanism": "Inibisce direttamente la DNA-polimerasi virale in corrispondenza del sito del pirofosfato. Non richiede fosforilazione da timidina-chinasi o chinasi cellulari e non è un nucleotide da incorporare nella catena.",
      "clinical": "Foscavir nel documento britannico comprende retinite CMV nell’AIDS e infezioni mucocutanee HSV non responsive ad aciclovir negli immunocompromessi. Non è un’indicazione generale per ogni herpes o ogni sede.",
      "critical": "Nefrotossicità, alterazioni degli elettroliti e riduzione del calcio ionizzato; possibili convulsioni e prolungamento QT. Impiego specialistico con monitoraggio clinico e di laboratorio.",
      "interactions": "Altri nefrotossici, medicinali che modificano il calcio e farmaci che prolungano QT possono aumentare i rischi. La terapia infusionale richiede valutazione anche del carico di sodio.",
      "learning": {
        "title": "Superare un passaggio non equivale a superare ogni resistenza",
        "body": "L’assenza di timidina-chinasi non impedisce l’attivazione del foscarnet, perché quel passaggio non serve. Una DNA-polimerasi alterata può invece cambiare la sensibilità: il cinema non promette risposta clinica.\n\nLa scheda usa l’identità madre già presente. Foscavir contiene il sale trisodico esaidrato; sale, prodotto infusionale e quantità di principio attivo non vengono contati come nuove molecole né usati per inventare un profilo PK."
      },
      "learningLinks": [
        {
          "target": "HSV_DNA_POL",
          "label": "Un altro punto sulla polimerasi"
        }
      ],
      "references": [
        {
          "id": "herpes-foscavir",
          "supports": "Formulazione, impieghi britannici, azione diretta e rischi selezionati."
        },
        {
          "id": "herpes-reading",
          "supports": "Meccanismo del pirofosfato e confronto della resistenza."
        }
      ]
    }
  ]
};
export function expandHerpesSummary(editorial){
 const d=editorial.drugs.find(d=>d.id==='aciclovir');if(!d||d.references?.some(r=>r.id==='herpes-zovirax'))return;
 d.learning={...d.learning,title:'Dall’attivazione al blocco della replicazione',body:(d.learning?.body||'')+'\n\nLa timidina-chinasi virale avvia l’attivazione; la DNA-polimerasi virale è il bersaglio del trifosfato. Enzima attivante e bersaglio inibito non sono sinonimi. Il valaciclovir libera aciclovir e conserva questa dipendenza.\n\nIl confronto con Zovirax EV richiama nefrotossicità, accumulo neurologico, idratazione, infusione controllata e reazioni cutanee gravi. Non trasferisce dosi o valori cinetici fra formulazioni. La riduzione della replicazione non elimina il virus latente.'};
 d.targets=[...new Set([...(d.targets||[]),'HSV_DNA_POL'])];d.learningLinks=[...(d.learningLinks||[]),{target:'HSV_DNA_POL',label:'Attivazione e DNA-polimerasi'}];d.learningCinema=[...(d.learningCinema||[]),{id:'HERPES_ACTIVATION',label:'Segui il percorso dell’aciclovir'}];d.references=[...(d.references||[]),{id:'herpes-zovirax',supports:'Cautele selezionate della formulazione EV; profilo orale conservato.'},{id:'herpes-reading',supports:'Attivazione, latenza e resistenza.'}];d.checkedAt='2026-12-03';
}
