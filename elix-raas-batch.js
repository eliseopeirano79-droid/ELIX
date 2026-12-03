/* Original summaries; no new identities or quantitative PK. */
export const RAAS_SOURCES=[
  {
    "id": "raas-captopril",
    "product": "Captopril · soluzione orale 5 mg/5 mL · Martindale",
    "url": "https://www.medicines.org.uk/emc/product/5249/smpc",
    "section": "4.1; cambio formulazione 4.2; cautele selezionate 4.3–4.6",
    "jurisdiction": "Regno Unito",
    "sourceVersion": "emc 22/09/2026",
    "checkedAt": "2026-12-03",
    "language": "it/en"
  },
  {
    "id": "raas-lisinopril",
    "product": "Lisinopril · compresse 20 mg · Milpharm",
    "url": "https://www.medicines.org.uk/emc/product/7144/smpc",
    "section": "4.1; cautele selezionate 4.3–4.6;5.1 e metabolismo5.2",
    "jurisdiction": "Regno Unito",
    "sourceVersion": "Testo 06/11/2026; emc 12/11/2026",
    "checkedAt": "2026-12-03",
    "language": "it/en"
  },
  {
    "id": "raas-esc",
    "product": "ESC 2024 · ipertensione",
    "url": "https://academic.oup.com/eurheartj/article/45/38/3912/7741010",
    "section": "Estratto ufficiale indicizzato: classi iniziali e combinazioni",
    "jurisdiction": "Europa",
    "sourceVersion": "2024; estratto consultato 03/12/2026, non intera linea guida",
    "checkedAt": "2026-12-03",
    "language": "it/en"
  },
  {
    "id": "raas-reading",
    "product": "RAAS e chinine · letture e riconciliazione",
    "url": "./data/raas-kinins-reading.json",
    "section": "Libri, slide, sbobina, conflitti e lacune",
    "jurisdiction": "Didattica",
    "sourceVersion": "Intervalli circoscritti; nessuna revisione clinica indipendente",
    "checkedAt": "2026-12-03",
    "language": "it/en"
  }
];
export const RAAS_BATCH={
  "id": "raas-kinins-2026-12-03",
  "checkedAt": "2026-12-03",
  "sources": [
    {
      "id": "raas-captopril",
      "product": "Captopril · soluzione orale 5 mg/5 mL · Martindale",
      "url": "https://www.medicines.org.uk/emc/product/5249/smpc",
      "section": "4.1; cambio formulazione 4.2; cautele selezionate 4.3–4.6",
      "jurisdiction": "Regno Unito",
      "sourceVersion": "emc 22/09/2026",
      "checkedAt": "2026-12-03",
      "language": "it/en"
    },
    {
      "id": "raas-lisinopril",
      "product": "Lisinopril · compresse 20 mg · Milpharm",
      "url": "https://www.medicines.org.uk/emc/product/7144/smpc",
      "section": "4.1; cautele selezionate 4.3–4.6;5.1 e metabolismo5.2",
      "jurisdiction": "Regno Unito",
      "sourceVersion": "Testo 06/11/2026; emc 12/11/2026",
      "checkedAt": "2026-12-03",
      "language": "it/en"
    },
    {
      "id": "raas-esc",
      "product": "ESC 2024 · ipertensione",
      "url": "https://academic.oup.com/eurheartj/article/45/38/3912/7741010",
      "section": "Estratto ufficiale indicizzato: classi iniziali e combinazioni",
      "jurisdiction": "Europa",
      "sourceVersion": "2024; estratto consultato 03/12/2026, non intera linea guida",
      "checkedAt": "2026-12-03",
      "language": "it/en"
    },
    {
      "id": "raas-reading",
      "product": "RAAS e chinine · letture e riconciliazione",
      "url": "./data/raas-kinins-reading.json",
      "section": "Libri, slide, sbobina, conflitti e lacune",
      "jurisdiction": "Didattica",
      "sourceVersion": "Intervalli circoscritti; nessuna revisione clinica indipendente",
      "checkedAt": "2026-12-03",
      "language": "it/en"
    }
  ],
  "profiles": [],
  "drugs": [
    {
      "family": "Sistema renina–angiotensina",
      "subgroup": "ACE-inibitori",
      "tag": "ACE e bradichinina",
      "targets": [
        "ACE"
      ],
      "checkedAt": "2026-12-03",
      "quizAvailable": false,
      "review": "Sintesi didattica selettiva; non monografia esaustiva né verifica della disponibilità italiana.",
      "learningCinema": [
        {
          "id": "RAAS_KININS",
          "label": "Confronta ACE, AT1 e bradichinina"
        }
      ],
      "learningLinks": [
        {
          "target": "ACE",
          "label": "ACE · enzima con più substrati"
        }
      ],
      "id": "captopril",
      "name": "Captopril",
      "chembl": "CHEMBL1560",
      "atc": "C09AA01",
      "mechanism": "Inibisce ACE: riduce la conversione di angiotensina I in II e rallenta la degradazione della bradichinina. È già farmacologicamente attivo, senza la conversione necessaria al ramipril.",
      "clinical": "SmPC UK della soluzione orale: ipertensione, specifici contesti di scompenso e post-infarto, nefropatia macroproteinurica nel diabete tipo 1.",
      "critical": "Tosse, angioedema, ipotensione, alterazioni renali e del potassio. Il documento richiama anche neutropenia e sindrome insulinica autoimmune. Gravidanza: non raccomandato nel primo trimestre, controindicato nel secondo e terzo.",
      "interactions": "Potassio e risparmiatori di potassio, FANS e litio richiedono attenzione. Associazione con sacubitril/valsartan controindicata: rispettare l’intervallo previsto dal prodotto. La soluzione richiede rivalutazione della titolazione passando ad altre formulazioni.",
      "learning": {
        "title": "La molecola attiva incontra un enzima",
        "body": "Captopril permette di separare tre domande: che cosa lega il farmaco, quale reazione viene modificata e quale segnale arriva ai tessuti. Il sito d’intervento è ACE; AT1 riceve meno stimolo perché si riduce la formazione del suo ligando, non perché captopril occupi il recettore.\n\nLa funzione di ACE comprende anche la degradazione delle chinine. Il confronto animato mostra questi due rami senza attribuire loro percentuali di effetto. La breve emivita descritta nei libri non cancella le indicazioni autorizzate e non permette di scegliere una posologia. La fonte di prodotto riguarda una soluzione britannica; non certifica disponibilità o intercambiabilità in Italia."
      },
      "references": [
        {
          "id": "raas-captopril",
          "supports": "Impieghi e cautele del prodotto britannico; non trasferimento di posologia."
        },
        {
          "id": "raas-reading",
          "supports": "Meccanismo e confronto fra farmaco attivo e profarmaco."
        }
      ]
    },
    {
      "family": "Sistema renina–angiotensina",
      "subgroup": "ACE-inibitori",
      "tag": "ACE e bradichinina",
      "targets": [
        "ACE"
      ],
      "checkedAt": "2026-12-03",
      "quizAvailable": false,
      "review": "Sintesi didattica selettiva; non monografia esaustiva né verifica della disponibilità italiana.",
      "learningCinema": [
        {
          "id": "RAAS_KININS",
          "label": "Confronta ACE, AT1 e bradichinina"
        }
      ],
      "learningLinks": [
        {
          "target": "ACE",
          "label": "ACE · enzima con più substrati"
        }
      ],
      "id": "lisinopril",
      "name": "Lisinopril",
      "chembl": "CHEMBL419213",
      "atc": "C09AA03",
      "mechanism": "Inibitore di ACE già attivo, distinto dai profarmaci come ramipril. La riduzione di angiotensina II modifica tono vasale e aldosterone; ACE partecipa anche alla degradazione della bradichinina.",
      "clinical": "SmPC UK delle compresse: ipertensione, scompenso sintomatico, specifici contesti di infarto acuto stabile e nefropatia iniziale nel diabete tipo 2 con ipertensione.",
      "critical": "Sorvegliare pressione, funzione renale e potassio; possibili tosse e angioedema. Gravidanza: non raccomandato nel primo trimestre, controindicato nel secondo e terzo. Non iniziare in gravidanza.",
      "interactions": "Potassio, risparmiatori di potassio e trimetoprim possono favorire iperkaliemia; FANS possono peggiorare la funzione renale; possibile tossicità da litio. Sacubitril/valsartan non va associato: il documento prescrive un intervallo di 36 ore. Non è metabolizzato ed è eliminato immodificato nelle urine.",
      "learning": {
        "title": "Identità chimica e medicinale restano distinti",
        "body": "Lisinopril diidrato e lisinopril anidro sono forme chimiche collegate alla stessa sostanza attiva. La compressa descritta dalla fonte contiene il diidrato ed esprime la quantità come lisinopril anidro: questa convenzione va riconosciuta quando si confrontano formulazioni e dati di prodotto.\n\nL’idratazione del cristallo non è una bioattivazione enzimatica. Il passaggio da ramipril a ramiprilato è invece una trasformazione del profarmaco. Nel cinema la voce ramipril indica esplicitamente il metabolita attivo; captopril e lisinopril sono rappresentati già attivi. Non si trasferiscono valori di esposizione o dosi tra queste forme."
      },
      "references": [
        {
          "id": "raas-lisinopril",
          "supports": "Composizione, impieghi, cautele e metabolismo selezionati."
        },
        {
          "id": "raas-reading",
          "supports": "Identità ChEMBL, confronto dei meccanismi e distinzione dal profarmaco."
        }
      ]
    }
  ]
};
const expansions={
  "ramipril": [
    "Ramiprilato: il bersaglio si trova dopo l’attivazione",
    "Ramipril viene convertito nel metabolita attivo ramiprilato. Questo passaggio riguarda l’identità della specie che raggiunge ACE; è diverso dalla successiva conversione di angiotensina I in II catalizzata dall’enzima. Nel cinema le due trasformazioni sono nominate separatamente.\n\nLa minore formazione di angiotensina II e la minore degradazione di bradichinina sono rami distinti dello stesso intervento enzimatico. Gli effetti su potassio e filtrazione non sono spiegati soltanto dalle chinine. I valori PK e le fonti della scheda già presente restano riferiti al proprio contesto."
  ],
  "losartan": [
    "AT1: il ligando può esserci senza attivare quel recettore",
    "Losartan antagonizza AT1; non inibisce direttamente ACE. Angiotensina II può essere ancora presente, mentre la trasduzione attraverso il recettore bersaglio viene ostacolata. Nel confronto didattico, fornire angiotensina II a valle di ACE distingue questo intervento da quello di un ACE-inibitore.\n\nLa degradazione della bradichinina da parte di ACE rimane disponibile. Ciò aiuta a comprendere una minore frequenza della tosse rispetto agli ACE-inibitori, senza promettere assenza assoluta di tosse o angioedema. La persistenza della via AT2 non dimostra superiorità clinica universale dei sartani. Il profilo di losartan e del suo metabolita attivo non viene sostituito da numeri ricavati dal modello."
  ]
};
export function expandRaasSummaries(editorial){
 for(const [id,[title,body]] of Object.entries(expansions)){
 const d=editorial.drugs.find(d=>d.id===id);if(!d||d.references?.some(r=>r.id==='raas-reading'))continue;
 d.learning={...d.learning,title,body:(d.learning?.body||'')+'\n\n'+body};d.learningCinema=[...(d.learningCinema||[]),{id:'RAAS_KININS',label:'Confronta ACE, AT1 e bradichinina'}];d.references=[...(d.references||[]),{id:'raas-reading',supports:'Confronto meccanicistico; valori PK precedenti conservati.'}];d.checkedAt='2026-12-03';
 }
}
