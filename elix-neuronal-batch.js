/* Original summaries; existing identities, no new quantitative PK. */
export const NEURONAL_SOURCES=[
  {
    "id": "neuronal-lamictal",
    "product": "Lamotrigina · Lamictal compresse",
    "url": "https://www.medicines.org.uk/emc/product/8052/smpc",
    "section": "4.1, avvio/ripresa4.2,4.3–4.5, meccanismo5.1",
    "jurisdiction": "Regno Unito",
    "sourceVersion": "emc19/11/2025; sezioni selezionate consultate03/12/2026",
    "checkedAt": "2026-12-03",
    "language": "it/en"
  },
  {
    "id": "neuronal-keppra",
    "product": "Levetiracetam · Keppra · EMA",
    "url": "https://www.ema.europa.eu/en/documents/product-information/keppra-epar-product-information_en.pdf",
    "section": "PDF2,5–7,12,14–15; indicazioni, cautele, meccanismo e metabolismo",
    "jurisdiction": "UE",
    "sourceVersion": "EPAR: documento aggiornato01/04/2026, consultato03/12/2026",
    "checkedAt": "2026-12-03",
    "language": "it/en"
  },
  {
    "id": "neuronal-nice",
    "product": "NICE NG217 · scelta per tipo di crisi",
    "url": "https://www.nice.org.uk/guidance/ng217/chapter/5-Treating-epileptic-seizures-in-children-young-people-and-adults",
    "section": "5.1.4,5.2.1–2,5.4.3–5; estratti indicizzati ufficiali",
    "jurisdiction": "Regno Unito",
    "sourceVersion": "Pagina corrente consultata03/12/2026; non revisione integrale delle evidenze",
    "checkedAt": "2026-12-03",
    "language": "it/en"
  },
  {
    "id": "neuronal-carbamazepine",
    "product": "Carbamazepina · compresse convenzionali USA",
    "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5f9535b1-ff6a-41b3-bbb2-efcf8fbacf4c",
    "section": "Boxed warning e Clinical Pharmacology",
    "jurisdiction": "USA",
    "sourceVersion": "Aggiornamento28/08/2026; passaggi ricontrollati03/12/2026",
    "checkedAt": "2026-12-03",
    "language": "it/en"
  },
  {
    "id": "neuronal-reading",
    "product": "Eccitabilità neuronale · letture e riconciliazione",
    "url": "./data/neuronal-excitability-reading.json",
    "section": "Intervalli, pagine riutilizzate, figure e conflitti",
    "jurisdiction": "Didattica",
    "sourceVersion": "Katzung, Rang & Dale, Serpe e Collino FarmacoI; lettura circoscritta",
    "checkedAt": "2026-12-03",
    "language": "it/en"
  }
];
export const NEURONAL_BATCH={
  "id": "neuronal-excitability-2026-12-03",
  "checkedAt": "2026-12-03",
  "sources": [
    {
      "id": "neuronal-lamictal",
      "product": "Lamotrigina · Lamictal compresse",
      "url": "https://www.medicines.org.uk/emc/product/8052/smpc",
      "section": "4.1, avvio/ripresa4.2,4.3–4.5, meccanismo5.1",
      "jurisdiction": "Regno Unito",
      "sourceVersion": "emc19/11/2025; sezioni selezionate consultate03/12/2026",
      "checkedAt": "2026-12-03",
      "language": "it/en"
    },
    {
      "id": "neuronal-keppra",
      "product": "Levetiracetam · Keppra · EMA",
      "url": "https://www.ema.europa.eu/en/documents/product-information/keppra-epar-product-information_en.pdf",
      "section": "PDF2,5–7,12,14–15; indicazioni, cautele, meccanismo e metabolismo",
      "jurisdiction": "UE",
      "sourceVersion": "EPAR: documento aggiornato01/04/2026, consultato03/12/2026",
      "checkedAt": "2026-12-03",
      "language": "it/en"
    },
    {
      "id": "neuronal-nice",
      "product": "NICE NG217 · scelta per tipo di crisi",
      "url": "https://www.nice.org.uk/guidance/ng217/chapter/5-Treating-epileptic-seizures-in-children-young-people-and-adults",
      "section": "5.1.4,5.2.1–2,5.4.3–5; estratti indicizzati ufficiali",
      "jurisdiction": "Regno Unito",
      "sourceVersion": "Pagina corrente consultata03/12/2026; non revisione integrale delle evidenze",
      "checkedAt": "2026-12-03",
      "language": "it/en"
    },
    {
      "id": "neuronal-carbamazepine",
      "product": "Carbamazepina · compresse convenzionali USA",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5f9535b1-ff6a-41b3-bbb2-efcf8fbacf4c",
      "section": "Boxed warning e Clinical Pharmacology",
      "jurisdiction": "USA",
      "sourceVersion": "Aggiornamento28/08/2026; passaggi ricontrollati03/12/2026",
      "checkedAt": "2026-12-03",
      "language": "it/en"
    },
    {
      "id": "neuronal-reading",
      "product": "Eccitabilità neuronale · letture e riconciliazione",
      "url": "./data/neuronal-excitability-reading.json",
      "section": "Intervalli, pagine riutilizzate, figure e conflitti",
      "jurisdiction": "Didattica",
      "sourceVersion": "Katzung, Rang & Dale, Serpe e Collino FarmacoI; lettura circoscritta",
      "checkedAt": "2026-12-03",
      "language": "it/en"
    }
  ],
  "profiles": [],
  "drugs": [
    {
      "family": "Antiepilettici",
      "tag": "Eccitabilità neuronale",
      "checkedAt": "2026-12-03",
      "quizAvailable": false,
      "review": "Sintesi didattica selettiva; non revisione clinica indipendente né verifica della disponibilità italiana.",
      "learningCinema": [
        {
          "id": "NEURONAL_EXCITABILITY",
          "label": "Confronta canale e vescicola"
        }
      ],
      "id": "lamotrigina",
      "name": "Lamotrigina",
      "chembl": "CHEMBL741",
      "atc": "N03AX09",
      "subgroup": "Modulazione dei canali NaV",
      "targets": [
        "NAV_NEURONAL"
      ],
      "mechanism": "Blocco uso- e voltaggio-dipendente dei canali del sodio: limita scariche ripetute sostenute e rilascio di glutammato. Non descrive da solo tutto lo spettro clinico.",
      "clinical": "Lamictal UK: crisi focali e specifiche crisi generalizzate, con modalità ed età distinte. La prevenzione degli episodi depressivi nel bipolare I è un impiego separato, non trattamento dell’episodio acuto.",
      "critical": "Rash anche grave, DRESS e altri quadri di ipersensibilità richiedono pronta valutazione. Avvio, incremento e ripresa seguono schemi specifici; cautela nelle cardiopatie rilevanti e nelle mioclonie, che possono peggiorare.",
      "interactions": "Valproato rallenta la glucuronidazione; carbamazepina e altri induttori la accelerano. Gli estrogeni possono ridurre l’esposizione, con variazioni anche alla loro sospensione.",
      "learning": {
        "title": "Il canale ricorda gli impulsi precedenti",
        "body": "Dopo l’apertura un canale NaV attraversa uno stato inattivato prima di tornare disponibile. Se gli impulsi si susseguono rapidamente, il tempo di recupero diventa decisivo: un farmaco che stabilizza stati non disponibili può limitare la scarica ripetitiva.\n\nLa somiglianza di questo meccanismo con quello della carbamazepina non rende identici impieghi, interazioni o rischi. Nel cinema il confronto è qualitativo: non contiene una dose né una previsione di controllo delle crisi."
      },
      "learningLinks": [
        {
          "target": "NAV_NEURONAL",
          "label": "NaV neuronali · stati del canale"
        }
      ],
      "references": [
        {
          "id": "neuronal-lamictal",
          "supports": "Impieghi britannici, cautele e interazioni selezionate."
        },
        {
          "id": "neuronal-reading",
          "supports": "Meccanismo uso-dipendente e limiti del confronto."
        }
      ]
    },
    {
      "family": "Antiepilettici",
      "tag": "Eccitabilità neuronale",
      "checkedAt": "2026-12-03",
      "quizAvailable": false,
      "review": "Sintesi didattica selettiva; non revisione clinica indipendente né verifica della disponibilità italiana.",
      "learningCinema": [
        {
          "id": "NEURONAL_EXCITABILITY",
          "label": "Confronta canale e vescicola"
        }
      ],
      "id": "levetiracetam",
      "name": "Levetiracetam",
      "chembl": "CHEMBL1286",
      "atc": "N03AX14",
      "subgroup": "Modulazione vescicolare SV2A",
      "targets": [
        "SV2A"
      ],
      "mechanism": "Si lega alla proteina vescicolare SV2A, associata a fusione ed esocitosi. Questa interazione contribuisce all’azione antiepilettica, il cui meccanismo completo non è definito; non è un agonista GABA-A.",
      "clinical": "Keppra UE: monoterapia delle crisi focali di nuova diagnosi dai16anni; aggiunta nelle crisi focali da1mese e, dai12anni, in specifiche epilessie miocloniche giovanili o generalizzate idiopatiche con crisi tonico-cloniche. Formulazioni pediatriche distinte.",
      "critical": "Sonnolenza, irritabilità, aggressività e cambiamenti dell’umore richiedono attenzione; monitorare anche la funzione renale. Possibile peggioramento paradosso delle crisi; cautele per QT prolungato e condizioni predisponenti.",
      "interactions": "La principale idrolisi metabolica non dipende dal CYP450. Questo non significa assenza di interazioni: il documento segnala metotrexato e macrogol, con problemi diversi.",
      "learning": {
        "title": "Una vescicola non è un recettore GABA-A",
        "body": "Il farmaco incontra una proteina della membrana vescicolare, non il sito postsinaptico su cui agiscono le benzodiazepine. La proteina partecipa alla gestione del rilascio dei neurotrasmettitori: legame a SV2A ed esito della rete sono livelli distinti.\n\nIl cinema evidenzia il punto di modulazione senza disegnare una percentuale di vescicole bloccate. Non assume che tutte le sinapsi siano glutammatergiche né che ogni evento di fusione sia abolito."
      },
      "learningLinks": [
        {
          "target": "SV2A",
          "label": "SV2A · membrana delle vescicole"
        }
      ],
      "references": [
        {
          "id": "neuronal-keppra",
          "supports": "Indicazioni UE, cautele, interazioni e meccanismo selezionati."
        },
        {
          "id": "neuronal-reading",
          "supports": "Confronto fra canale, proteina vescicolare e recettore."
        }
      ]
    }
  ]
};
export function expandNeuronalSummary(editorial){
 const d=editorial.drugs.find(d=>d.id==='carbamazepina');if(!d||d.references?.some(r=>r.id==='neuronal-reading'))return;
 d.learning={...d.learning,title:'Scarica neuronale e autoinduzione: due tempi diversi',body:(d.learning?.body||'')+'\n\nKatzung e Rang & Dale descrivono il blocco uso-dipendente dei canali NaV e la riduzione della scarica ripetitiva. La label USA conserva una formulazione più prudente sul meccanismo completo: il collegamento al canale è una spiegazione farmacologica, non una prova che ogni effetto clinico dipenda da un unico bersaglio.\n\nIl recupero del canale dopo un impulso e l’autoinduzione metabolica nelle settimane sono fenomeni differenti. Il cinema mostra il primo; il profilo PK già presente conserva il secondo. Carbamazepina può aggravare assenze e mioclonie: non si sceglie un farmaco dal solo disegno del canale.'};
 d.targets=[...new Set([...(d.targets||[]),'NAV_NEURONAL'])];d.learningLinks=[...(d.learningLinks||[]),{target:'NAV_NEURONAL',label:'NaV neuronali · uso-dipendenza'}];d.learningCinema=[...(d.learningCinema||[]),{id:'NEURONAL_EXCITABILITY',label:'Confronta canale e vescicola'}];d.references=[...(d.references||[]),{id:'neuronal-reading',supports:'Stati del canale e distinzione dall’autoinduzione.'},{id:'neuronal-nice',supports:'Aggravamento di assenze e mioclonie; scelta per tipo di crisi.'},{id:'neuronal-carbamazepine',supports:'Cautela sul meccanismo completo; rischi della label.'}];d.checkedAt='2026-12-03';
}
