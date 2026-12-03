/* Original selective summaries; existing identities, no numeric PK profile. */
export const THROMBIN_SOURCES=[
  {
    "id": "thrombin-pradaxa",
    "product": "Pradaxa · dabigatran etexilato · EMA",
    "url": "https://www.ema.europa.eu/en/documents/product-information/pradaxa-epar-product-information_en.pdf",
    "section": "§4.3; passaggi 4.4, 5.1 e 5.2",
    "jurisdiction": "Unione europea",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "HTTP 28/10/2026, distinto dalla data di revisione del testo; consultato 03/12/2026. Non prova disponibilità o rimborsabilità in Italia."
  },
  {
    "id": "thrombin-argatroban",
    "product": "Exembol 1 mg/ml · argatroban · Ethypharm",
    "url": "https://www.medicines.org.uk/emc/product/16026/smpc",
    "section": "§§4.1, 4.3–4.4, 5.1 meccanismo e 5.2",
    "jurisdiction": "Regno Unito",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "emc aggiornato 14/11/2024; consultato 03/12/2026. Non prova disponibilità o rimborsabilità in Italia."
  },
  {
    "id": "thrombin-bivalirudin",
    "product": "Bivalirudin 250 mg · Reig Jofre",
    "url": "https://www.medicines.org.uk/emc/product/100183/smpc",
    "section": "§§4.1, 4.3–4.4, 5.1 meccanismo e 5.2",
    "jurisdiction": "Regno Unito",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "emc aggiornato 22/08/2025; consultato 03/12/2026. Non prova disponibilità o rimborsabilità in Italia."
  },
  {
    "id": "thrombin-reading",
    "product": "Trombina · intervalli di lettura e riconciliazione",
    "url": "./data/thrombin-direct-reading.json",
    "section": "Manuali, slide e riscontri ufficiali separati",
    "jurisdiction": "Didattica",
    "language": "it/en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "9 pagine di testo dei manuali e 5 slide; 9 pagine controllate visivamente. Nessuna lettura integrale."
  }
];
export const THROMBIN_BATCH={
  "id": "thrombin-direct-2026-12-03",
  "checkedAt": "2026-12-03",
  "sources": [
    {
      "id": "thrombin-pradaxa",
      "product": "Pradaxa · dabigatran etexilato · EMA",
      "url": "https://www.ema.europa.eu/en/documents/product-information/pradaxa-epar-product-information_en.pdf",
      "section": "§4.3; passaggi 4.4, 5.1 e 5.2",
      "jurisdiction": "Unione europea",
      "language": "en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "HTTP 28/10/2026, distinto dalla data di revisione del testo; consultato 03/12/2026. Non prova disponibilità o rimborsabilità in Italia."
    },
    {
      "id": "thrombin-argatroban",
      "product": "Exembol 1 mg/ml · argatroban · Ethypharm",
      "url": "https://www.medicines.org.uk/emc/product/16026/smpc",
      "section": "§§4.1, 4.3–4.4, 5.1 meccanismo e 5.2",
      "jurisdiction": "Regno Unito",
      "language": "en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "emc aggiornato 14/11/2024; consultato 03/12/2026. Non prova disponibilità o rimborsabilità in Italia."
    },
    {
      "id": "thrombin-bivalirudin",
      "product": "Bivalirudin 250 mg · Reig Jofre",
      "url": "https://www.medicines.org.uk/emc/product/100183/smpc",
      "section": "§§4.1, 4.3–4.4, 5.1 meccanismo e 5.2",
      "jurisdiction": "Regno Unito",
      "language": "en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "emc aggiornato 22/08/2025; consultato 03/12/2026. Non prova disponibilità o rimborsabilità in Italia."
    },
    {
      "id": "thrombin-reading",
      "product": "Trombina · intervalli di lettura e riconciliazione",
      "url": "./data/thrombin-direct-reading.json",
      "section": "Manuali, slide e riscontri ufficiali separati",
      "jurisdiction": "Didattica",
      "language": "it/en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "9 pagine di testo dei manuali e 5 slide; 9 pagine controllate visivamente. Nessuna lettura integrale."
    }
  ],
  "profiles": [],
  "drugs": [
    {
      "family": "Anticoagulanti",
      "tag": "Emostasi",
      "targets": [
        "F2"
      ],
      "checkedAt": "2026-12-03",
      "quizAvailable": false,
      "review": "Sintesi didattica selettiva; non revisione clinica indipendente.",
      "learningLinks": [
        {
          "target": "F2",
          "label": "Trombina: enzima, substrato e inibizione"
        }
      ],
      "learningCinema": [
        {
          "id": "THROMBIN",
          "label": "Segui trombina, fibrina e inibitori diretti"
        }
      ],
      "id": "argatroban",
      "name": "Argatroban",
      "chembl": "CHEMBL1166",
      "atc": "B01AE03",
      "subgroup": "Inibitore diretto della trombina · parenterale",
      "mechanism": "Derivato sintetico dell’arginina che lega reversibilmente il sito attivo della trombina. Agisce senza richiedere antitrombina e può inibire trombina libera o associata al coagulo.",
      "clinical": "Il RCP britannico di Exembol comprende anticoagulazione degli adulti con trombocitopenia da eparina di tipo II che necessitano di terapia antitrombotica parenterale.",
      "critical": "Sanguinamento; controindicati sanguinamento non controllato e grave compromissione epatica. La ridotta eliminazione epatica può prolungare l’effetto.",
      "interactions": "Altri antitrombotici possono aumentare il rischio emorragico. Argatroban può prolungare anche l’INR: durante il passaggio a un antagonista della vitamina K il valore non descrive soltanto il secondo farmaco.",
      "learning": {
        "title": "Una proteasi bloccata senza il ponte dell’antitrombina",
        "body": "Il farmaco incontra direttamente la trombina. La parola “diretto” identifica questa relazione; non descrive una via orale e non esclude controlli durante l’infusione. Il documento di prodotto distingue l’aPTT usato per il monitoraggio dagli altri esami che possono essere alterati.\n\nLa formula del catalogo si riferisce ad argatroban anidro; il prodotto documentato contiene monoidrato. Forma chimica, confezione e indicazione non diventano una nuova identità del catalogo."
      },
      "references": [
        {
          "id": "thrombin-argatroban",
          "supports": "Meccanismo, indicazione britannica, cautele e interpretazione dei test."
        },
        {
          "id": "thrombin-reading",
          "supports": "Confronto con antitrombina e coagulazione."
        }
      ]
    },
    {
      "family": "Anticoagulanti",
      "tag": "Emostasi",
      "targets": [
        "F2"
      ],
      "checkedAt": "2026-12-03",
      "quizAvailable": false,
      "review": "Sintesi didattica selettiva; non revisione clinica indipendente.",
      "learningLinks": [
        {
          "target": "F2",
          "label": "Trombina: enzima, substrato e inibizione"
        }
      ],
      "learningCinema": [
        {
          "id": "THROMBIN",
          "label": "Segui trombina, fibrina e inibitori diretti"
        }
      ],
      "id": "bivalirudina",
      "name": "Bivalirudina",
      "chembl": "CHEMBL5314348",
      "atc": "B01AE06",
      "subgroup": "Peptide inibitore diretto della trombina · parenterale",
      "mechanism": "Peptide che interagisce con sito catalitico ed esosito della trombina. Inibisce l’enzima libero e quello legato al coagulo; il legame funzionale è reversibile anche attraverso il taglio del peptide da parte della trombina.",
      "clinical": "Nel RCP britannico consultato: anticoagulazione nell’intervento coronarico percutaneo e in specifiche sindromi coronariche acute destinate a intervento urgente o precoce.",
      "critical": "Sanguinamento e ipersensibilità; il RCP consultato controindica grave insufficienza renale e dialisi. Nel contesto STEMI/PCI richiama anche il rischio di trombosi acuta dello stent.",
      "interactions": "L’associazione con altri antitrombotici richiede attenzione al sanguinamento. Un impiego riportato in una linea guida non è automaticamente un’indicazione autorizzata per ogni prodotto o Paese.",
      "learning": {
        "title": "Due contatti non significano due enzimi",
        "body": "Il sito catalitico svolge la reazione; l’esosito è una superficie di riconoscimento distinta sullo stesso enzima. Il cinema mostra entrambi i contatti con un simbolo originale: non riproduce una struttura sperimentale.\n\nBloccare trombina già associata a un coagulo non significa dissolvere la fibrina esistente. Per questo la rete già formata rimane visibile nell’animazione. Il catalogo conserva l’identità peptidica esistente, senza inventare una struttura 2D o un nuovo profilo PK."
      },
      "references": [
        {
          "id": "thrombin-bivalirudin",
          "supports": "Meccanismo bivalente, reversibilità e impieghi e rischi selezionati nel Regno Unito."
        },
        {
          "id": "thrombin-reading",
          "supports": "Distinzione fra inibizione e fibrinolisi."
        }
      ]
    }
  ]
};
export function expandThrombinSummary(editorial){
 const d=editorial.drugs.find(x=>x.id==='dabigatran');if(!d)throw new Error('Sintesi dabigatran assente');
 if(d.references?.some(r=>r.id==='thrombin-pradaxa'))return;
 const extra='Dabigatran etexilato è il profarmaco assunto; l’idrolisi da esterasi genera dabigatran, la specie che inibisce reversibilmente la trombina. Il bersaglio è IIa, non Xa. La sintesi e i valori comparativi preesistenti restano riferiti alla fonte USA originaria.\n\nRiscontro EMA del 3 dicembre 2026: il legame alle proteine plasmatiche è basso ma non assente; funzione renale e trasportatori P-gp contribuiscono alle differenze di esposizione. Non richiedere titolazione routinaria sull’INR non significa assenza di sorveglianza. Il RCP include controindicazioni per protesi valvolari che richiedono anticoagulazione e specifiche condizioni renali, emorragiche ed epatiche. Idarucizumab è un agente di neutralizzazione specifico: non è un antidoto universale degli anticoagulanti.';
 d.learning=d.learning?{...d.learning,body:d.learning.body+'\n\n'+extra}:{title:'Dal profarmaco orale all’enzima plasmatico',body:extra};
 d.targets=[...new Set([...(d.targets||[]),'F2'])];d.references=[...(d.references||[]),{id:'thrombin-pradaxa',supports:'Profarmaco, bersaglio, cautele selezionate, legame proteico e neutralizzazione.'},{id:'thrombin-reading',supports:'Conflitti delle fonti storiche e limiti.'}];d.learningLinks=[...(d.learningLinks||[]),{target:'F2',label:'Trombina: il bersaglio della specie attiva'}];d.learningCinema=[...(d.learningCinema||[]),{id:'THROMBIN',label:'Esplora la formazione della fibrina'}];d.checkedAt='2026-12-03';
}
