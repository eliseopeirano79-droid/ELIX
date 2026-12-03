/* Sintesi originale; intervalli e limiti nel registro di lettura. */
export const CARDIAC_BATCH={
  "id": "cardiac-excitability-2026-12-03",
  "checkedAt": "2026-12-03",
  "sources": [
    {
      "id": "cardiac-flec",
      "product": "Flecainide acetato · SmPC UK",
      "url": "https://www.medicines.org.uk/emc/product/3086/smpc",
      "section": "4.1, 4.3–4.5, 5.1",
      "sourceVersion": "Testo 12/06/2026; emc 18/06/2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "Didattica / fonte specificata",
      "language": "it/en"
    },
    {
      "id": "cardiac-ado",
      "product": "Adenosina iniettabile · SmPC UK",
      "url": "https://www.medicines.org.uk/emc/product/3337/smpc",
      "section": "4.1–4.5 e 5.1; nessuna posologia trasferita",
      "sourceVersion": "Testo 18/02/2026; emc 05/03/2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "Didattica / fonte specificata",
      "language": "it/en"
    },
    {
      "id": "cardiac-amio",
      "product": "Amiodarone orale · SmPC UK",
      "url": "https://www.medicines.org.uk/emc/product/101141/smpc",
      "section": "4.3–4.4, 5.1–5.2 selezionati; non nuovo profilo PK",
      "sourceVersion": "Testo 07/10/2026; emc 14/10/2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "Didattica / fonte specificata",
      "language": "it/en"
    },
    {
      "id": "cardiac-esc-svt",
      "product": "ESC 2019 · tachicardie sopraventricolari",
      "url": "https://doi.org/10.1093/eurheartj/ehz467",
      "section": "Estratti 9.1.2 e 11.3.10.1: nodo AV e FA preeccitata",
      "sourceVersion": "2019; controllo indice ESC 03/12/2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "Didattica / fonte specificata",
      "language": "it/en"
    },
    {
      "id": "cardiac-esc-af",
      "product": "ESC 2024 · fibrillazione atriale",
      "url": "https://academic.oup.com/eurheartj/article/45/36/3314/7738779",
      "section": "Estratti sulla cardioversione farmacologica e selezione dei pazienti; non intera guida",
      "sourceVersion": "2024; controllo 03/12/2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "Didattica / fonte specificata",
      "language": "it/en"
    },
    {
      "id": "cardiac-reading",
      "product": "Eccitabilità cardiaca · letture e limiti",
      "url": "./data/cardiac-excitability-reading.json",
      "section": "Pagine, edizioni, conflitti, revisione",
      "sourceVersion": "03/12/2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "Didattica / fonte specificata",
      "language": "it/en"
    }
  ],
  "profiles": [],
  "drugs": [
    {
      "id": "flecainide",
      "name": "Flecainide",
      "aliases": [
        "Flecainide acetato"
      ],
      "chembl": "CHEMBL652",
      "atc": [
        "C01BC04"
      ],
      "family": "Antiaritmici",
      "subgroup": "Classe Ic · blocco NaV",
      "tag": "Conduzione e recupero",
      "targets": [
        "SCN5A"
      ],
      "mechanism": "Blocca correnti rapide del sodio con dipendenza dallo stato e dall’uso; la dissociazione lenta contribuisce al rallentamento della conduzione nei tessuti a risposta rapida.",
      "clinical": "Impiego specialistico in aritmie selezionate. La cardiopatia strutturale e la funzione ventricolare limitano l’appropriatezza; sopprimere un’aritmia non dimostra un beneficio sulla sopravvivenza.",
      "critical": "Può indurre proaritmia e smascherare Brugada. Il rischio post-infarto impedisce di considerarla un rimedio generale alle extrasistoli.",
      "interactions": "Altri antiaritmici e interazioni metaboliche possono aumentare gli effetti; amiodarone può aumentare l’esposizione. Non sono proposte associazioni o dosi.",
      "learning": {
        "title": "Una salita più lenta non è una ripolarizzazione più lunga",
        "body": "Nei miociti a risposta rapida, la disponibilità dei canali NaV condiziona la fase iniziale della depolarizzazione. Un canale deve recuperare prima di contribuire di nuovo: intervalli più ravvicinati lasciano meno tempo al recupero dal blocco. La frequenza cambia quindi la relazione fra esposizione e risposta, senza che sia necessario immaginare una dose diversa a ogni battito.\n\nLa durata del potenziale e la capacità di rispondere a uno stimolo non coincidono. La refrattarietà può persistere oltre il ritorno del voltaggio verso il livello di partenza. Nel laboratorio il recupero è soltanto qualitativo: non si ricavano soglie ECG, concentrazioni o indicazioni personali. Il capitolo distingue l’allargamento del QRS dal prolungamento della ripolarizzazione."
      },
      "learningLinks": [
        {
          "target": "SCN5A",
          "label": "NaV1.5 · bersaglio principale del confronto"
        }
      ],
      "learningLabs": [
        {
          "id": "cardiac-excitability",
          "label": "Confronta nodo, conduzione e recupero"
        }
      ],
      "references": [
        {
          "id": "cardiac-flec",
          "supports": "Meccanismo, contesto e limiti selezionati."
        },
        {
          "id": "cardiac-reading",
          "supports": "Meccanismo, contesto e limiti selezionati."
        },
        {
          "id": "cardiac-esc-af",
          "supports": "Meccanismo, contesto e limiti selezionati."
        }
      ],
      "quizAvailable": false,
      "checkedAt": "2026-12-03",
      "review": "Nuova sintesi di identità già presente. Fonte di prodotto UK; disponibilità italiana, nuove dosi e PK non verificati. Non revisione clinica indipendente."
    }
  ]
};

export function expandCardiacSummaries(editorial){
 const extra={
 adenosina:{title:'Adenosina: distinguere stress diagnostico e nodo AV',body:'Il contesto diagnostico e i dati precedenti sopra riportati restano riferiti al prodotto per infusione. Il nuovo confronto riguarda invece l’adenosina in bolo per tachicardie sopraventricolari: prodotti, obiettivi e modalità non sono intercambiabili. Nel documento UK il bolo può interrompere un circuito che richiede il nodo AV; non converte di per sé fibrillazione o flutter atriale in ritmo sinusale. Richiede ambiente ospedaliero e monitoraggio.\n\nA1 è un recettore accoppiato a Gi/o: riduce la segnalazione cAMP e favorisce una corrente di potassio che iperpolarizza le cellule nodali. Il rallentamento della conduzione non è un blocco diretto del canale del calcio da parte del nucleoside. Nella FA preeccitata, frenare il nodo AV può essere pericoloso: non estendere a questo scenario il razionale della tachicardia da rientro AV. Bronchospasmo e disturbi di conduzione restano cautele rilevanti. Nessuno schema di somministrazione è fornito.',refs:['cardiac-ado','cardiac-esc-svt'],target:'ADORA1'},
 amiodarone:{title:'Amiodarone: più correnti, più tessuti, tempi differenti',body:'Amiodarone è collocato nella classe III, ma la classificazione non lo trasforma in un bloccante selettivo di hERG. Interviene su correnti del potassio, del sodio e del calcio e sulla risposta adrenergica. La variazione di ripolarizzazione è solo una parte del profilo; nel laboratorio sono evidenziati i contributi selezionati, non una curva clinicamente misurata.\n\nIl QT più lungo non permette da solo di assegnare lo stesso rischio di torsione di punta a tutti i farmaci: contano meccanismi concomitanti, tessuto, elettroliti e interazioni. Per amiodarone il rischio non è nullo. Accumulo tissutale e persistenza aiutano a capire perché effetti e interazioni possano durare oltre la sospensione. La tossicità tiroidea, polmonare ed epatica non si deduce dal solo tracciato elettrico. I valori PK già presenti mantengono le fonti e il contesto originari; non sono stati trasformati in una nuova stima.',refs:['cardiac-amio'],target:'KCNH2'}
 };
 for(const[id,x]of Object.entries(extra)){const d=editorial.drugs.find(d=>d.id===id);if(!d||d.references?.some(r=>r.id==='cardiac-reading'))continue;
 d.learning={...d.learning,title:x.title,body:(d.learning?.body?d.learning.body+'\n\n':'')+x.body};
 d.learningLabs=[...(d.learningLabs||[]),{id:'cardiac-excitability',label:'Confronta nodo, conduzione e recupero'}];
 d.learningLinks=[...(d.learningLinks||[]),{target:x.target,label:x.target+' · approfondisci il meccanismo'}];
 d.references=[...(d.references||[]),...x.refs.map(id=>({id,supports:'Nuovo approfondimento delimitato; contesto precedente conservato.'})),{id:'cardiac-reading',supports:'Riconciliazione didattica e limiti; PK conservato.'}];d.checkedAt='2026-12-03';
 }
}
