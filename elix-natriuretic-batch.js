/* Original educational synthesis; bounded sources in the reading manifest. */
export const NATRIURETIC_BATCH={
  "id": "natriuretic-balance-2026-12-03",
  "checkedAt": "2026-12-03",
  "sources": [
    {
      "id": "natriuretic-smPC",
      "product": "Entresto · sacubitril/valsartan · UK",
      "url": "https://www.medicines.org.uk/emc/product/7751/smpc",
      "section": "4.1;4.3–4.5;5.1 meccanismo e PARADIGM-HF/TITRATION;5.2 sola biotrasformazione",
      "sourceVersion": "SmPC UK: revisione3marzo2026; emc29aprile2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "Regno Unito",
      "language": "it/en"
    },
    {
      "id": "natriuretic-nice",
      "product": "NICE NG106 · scompenso cronico",
      "url": "https://www.nice.org.uk/guidance/ng106/chapter/recommendations",
      "section": "Sezioni1.4–1.7 delle raccomandazioni; non intera guida o evidence review",
      "sourceVersion": "NG106, testo corrente con aggiornamenti2025 e rinvii2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "Regno Unito",
      "language": "it/en"
    },
    {
      "id": "natriuretic-reading",
      "product": "Peptidi natriuretici · registro delle letture",
      "url": "./data/natriuretic-balance-reading.json",
      "section": "Intervalli, conflitti, limiti",
      "sourceVersion": "03/12/2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "Didattica",
      "language": "it/en"
    }
  ],
  "profiles": [],
  "drugs": [
    {
      "id": "sacubitril",
      "name": "Sacubitril",
      "aliases": [
        "Sacubitrilo",
        "AHU377"
      ],
      "chembl": "CHEMBL3137301",
      "family": "Modulazione neuro-ormonale nello scompenso",
      "subgroup": "Profarmaco di un inibitore della neprilisina",
      "tag": "Peptidi natriuretici · componente ARNI",
      "targets": [
        "MME"
      ],
      "mechanism": "La trasformazione in LBQ657 permette l’inibizione della neprilisina (MME). Si modifica la degradazione di peptidi vasoattivi; sacubitril non è un agonista diretto di NPR1 né un inibitore PDE5.",
      "clinical": "Componente dell’associazione con valsartan. Il documento UK consultato comprende lo scompenso cronico sintomatico con frazione di eiezione ridotta nell’adulto; questa identità non rappresenta una monoterapia autorizzata.",
      "critical": "Le cautele appartengono al medicinale associato e al contesto clinico: ipotensione, funzione renale, potassio e angioedema richiedono attenzione.",
      "interactions": "L’associazione non va usata insieme ad ACE-inibitori; il passaggio segue le condizioni del documento ufficiale. Contiene già valsartan: non va aggiunto un altro antagonista AT1.",
      "learning": {
        "title": "Proteggere il peptide non significa attivare il recettore",
        "body": "Il farmaco somministrato e la specie che agisce sull’enzima sono distinti: sacubitril viene convertito in LBQ657. La neprilisina taglia peptidi extracellulari; NPR1 riconosce ANP/BNP e produce cGMP all’interno della cellula. Conservare il ligando e stimolare direttamente il recettore sono quindi interventi differenti.\n\nLa neprilisina ha più substrati: il risultato non è una selezione automatica dei soli segnali favorevoli. Valsartan completa il razionale intervenendo sugli effetti dell’angiotensina II mediati da AT1. Nel laboratorio separa i due interventi per localizzarli, poi riuniscili. La modalità con sola neprilisina inibita è un’ipotesi didattica, non una proposta terapeutica. Non sono calcolate dosi, concentrazioni o beneficio clinico."
      },
      "learningLinks": [
        {
          "target": "MME",
          "label": "MME · enzima bersaglio"
        },
        {
          "target": "NPR1",
          "label": "NPR1 · collegamento indiretto, non bersaglio del farmaco"
        }
      ],
      "learningLabs": [
        {
          "id": "natriuretic-balance",
          "label": "Confronta peptide, neprilisina e AT1"
        }
      ],
      "references": [
        {
          "id": "natriuretic-smPC",
          "supports": "Meccanismo del profarmaco e contesto del medicinale associato."
        },
        {
          "id": "natriuretic-reading",
          "supports": "Riconciliazione didattica e limiti."
        }
      ],
      "quizAvailable": false,
      "checkedAt": "2026-12-03",
      "review": "Sintesi selettiva del componente; nessun nuovo valore PK, disponibilità italiana o revisione clinica indipendente."
    }
  ]
};

export function expandNatriureticSummary(editorial){
 const d=editorial.drugs.find(d=>d.id==='valsartan');if(!d||d.references?.some(r=>r.id==='natriuretic-reading'))return;
 d.learning={...d.learning,title:'Valsartan: bloccare AT1, comprendere l’associazione',body:(d.learning?.body||'')+'\n\nValsartan antagonizza AT1: non blocca direttamente la produzione dell’angiotensina II e non inibisce ACE. Nell’associazione con sacubitril, questo intervento è distinto dall’inibizione della neprilisina dovuta a LBQ657. Il sistema dei peptidi natriuretici e quello dell’angiotensina vengono modificati in punti differenti.\n\nIl comparatore principale di PARADIGM-HF era enalapril, non valsartan isolato. Non è corretto attribuire al solo sartano il risultato dell’associazione o sommare percentuali provenienti da trial diversi. I dati PK preesistenti di valsartan mantengono formulazione e fonti originarie: non sono convertiti in valori dell’associazione né dichiarati riesaminati.'};
 d.learningLabs=[...(d.learningLabs||[]),{id:'natriuretic-balance',label:'Confronta peptide, neprilisina e AT1'}];
 d.references=[...(d.references||[]),{id:'natriuretic-reading',supports:'Distinzione di componente, bersaglio e confronto clinico; PK storico conservato.'},{id:'natriuretic-smPC',supports:'Meccanismo e comparatore PARADIGM-HF dell’associazione.'}];d.checkedAt='2026-12-03';
}
