import {THEORY_THROMBIN} from './elix-theory-thrombin.js';
import {FACTOR_XA_BATCH} from './elix-factor-xa-batch.js';
const additions=[
  {
    "id": "xa-mediatore",
    "title": "Xa: stesso punto di arrivo, due percorsi",
    "factorXaLab": true,
    "refs": [
      "xa-reading",
      "xa-apixaban-eu",
      "xa-fondaparinux-uk"
    ],
    "text": "Per interpretare un anti-Xa occorre distinguere il bersaglio dell’effetto dalla prima proteina contattata dal farmaco. Apixaban si lega direttamente a Xa. Fondaparinux interagisce invece con antitrombina, che inattiva Xa più efficientemente. Chiamarli entrambi anti-Xa è utile per localizzare il risultato, ma nasconde il diverso requisito molecolare. Il laboratorio rende visibile proprio questo requisito, senza attribuire una percentuale di efficacia alle frecce.\n\nLa prova consiste nel mantenere identico il tratto II → IIa e cambiare solo farmaco e disponibilità del mediatore nel sistema isolato. Con apixaban il percorso diretto resta rappresentabile anche senza antitrombina. Con fondaparinux manca invece il passaggio che realizza l’inibizione. Non viene simulata la trombofilia: antitrombina ha attività fisiologiche e l’emostasi reale contiene circuiti che questo esperimento non riproduce.\n\nXa non diventa trombina. Agisce nella protrombinasi insieme a cofattori e superfici: il substrato che viene trasformato è la protrombina. Il risultato a valle è una minore nuova generazione di trombina e fibrina, mentre la rete di fibrina già presente rimane distinta. Il simbolo di blocco indica il punto di intervento, non un arresto totale della coagulazione."
  },
  {
    "id": "xa-esposizione",
    "title": "Una tabella PK richiede denominatori e contesti",
    "refs": [
      "xa-apixaban-eu",
      "xa-fondaparinux-eu",
      "xa-reading"
    ],
    "text": "Una tabella comparativa è utile soltanto se ogni numero conserva ciò che misura. La biodisponibilità descrive quanta sostanza raggiunge la circolazione dopo una certa via, mentre una quota di clearance descrive il contributo di una via all’eliminazione. Confrontare direttamente queste percentuali significa confrontare denominatori diversi. Le due nuove schede mantengono espliciti questi riferimenti e separano soggetti sani, età e formulazione.\n\nAnche “legame proteico” può nascondere significati differenti. Nel caso di fondaparinux il legame selettivo all’antitrombina partecipa al meccanismo: una proteina di distribuzione può essere contemporaneamente un mediatore farmacodinamico. Questo non autorizza a ricavare una dose dalla sola frazione legata. Per apixaban, trasporto e biotrasformazione aggiungono passaggi distinti fra somministrazione e contatto con Xa.\n\nIl collegamento con il laboratorio di assorbimento permette un altro confronto: il comportamento rispetto al cibo non si deduce dalla comune etichetta di anticoagulante orale. Le condizioni di rivaroxaban già documentate restano separate. La via sottocutanea del prodotto di fondaparinux esaminato evita quel medesimo percorso intestinale; non dimostra però superiorità, intercambiabilità o uguale esposizione fra prodotti."
  },
  {
    "id": "xa-controllo",
    "title": "Controllo clinico, misura di laboratorio e parere regolatorio",
    "refs": [
      "xa-apixaban-uk",
      "xa-fondaparinux-eu",
      "xa-reading"
    ],
    "text": "L’espressione “non richiede monitoraggio”, presente in alcune slide, va circoscritta. Per apixaban non si effettua la titolazione routinaria sull’INR usata per gli antagonisti della vitamina K; rimangono essenziali la valutazione del sanguinamento, della funzione d’organo e delle interazioni. Un test anti-Xa calibrato risponde a una domanda specifica sull’esposizione in circostanze selezionate, non sostituisce ogni valutazione clinica.\n\nLe schede non costruiscono una scala terapeutica comune. Una stessa concentrazione, un identico valore di laboratorio o la stessa emivita non implicano uguale beneficio e rischio. Analogamente, i regimi per fibrillazione atriale e tromboembolismo venoso non diventano intercambiabili perché la molecola è la stessa. La didattica serve a formulare le domande corrette, lasciando ai documenti completi e alla valutazione clinica la decisione sul trattamento.\n\nLa notizia collegata su Fondaparinux sodium Evumed aggiunge una distinzione regolatoria: un parere favorevole del CHMP è un evento documentato, distinto dalla decisione autorizzativa e dalle condizioni di accesso italiane. Non aumenta il numero di identità chimiche dell’atlante. Una novità di prodotto può essere utile senza rappresentare un nuovo principio attivo o un nuovo meccanismo."
  }
];
export const THEORY_FACTOR_XA={...THEORY_THROMBIN,title:'Anticoagulanti: Xa, trombina e antitrombina',lead:'Confronta inibizione diretta e mediata, poi collega bersaglio, profilo di prodotto e controllo clinico.',reviewedAt:'2026-12-07',readingManifest:'./data/factor-xa-reading.json',sections:[...THEORY_THROMBIN.sections,...additions],drugs:[...new Set([...THEORY_THROMBIN.drugs,'apixaban','fondaparinux','rivaroxaban'])],targets:[...new Set([...THEORY_THROMBIN.targets,'F10'])],moleculeLinks:[...THEORY_THROMBIN.moleculeLinks,{id:'CHEMBL231779',label:'Apixaban'},{id:'CHEMBL1201202',label:'Fondaparinux'},{id:'CHEMBL198362',label:'Rivaroxaban'}],coverage:'Quattordici sezioni precedenti conservate; tre nuovi approfondimenti su Xa con laboratorio e tre autoverifiche aggiuntive.',references:[...THEORY_THROMBIN.references,...FACTOR_XA_BATCH.sources.map(s=>({id:s.id,title:s.product,url:s.url,detail:s.section+' · '+s.sourceVersion}))],checks:[...THEORY_THROMBIN.checks,{question:'Fondaparinux si lega direttamente a Xa?',answer:'No: il percorso richiede antitrombina. Apixaban contatta direttamente Xa.'},{question:'27% della clearance totale significa 27% della compressa nelle urine?',answer:'No: quota di clearance e frazione della dose hanno denominatori diversi.'},{question:'Il parere CHMP su un generico crea una nuova identità chimica?',answer:'No: il principio attivo è già presente; il parere non attesta la disponibilità italiana.'}]};
