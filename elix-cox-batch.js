/* Original selective summaries; existing identities, no new numeric PK. */
export const COX_SOURCES=[
  {
    "id": "cox-naproxen",
    "product": "Naprossene · Naproxen Tablets BP 250 mg",
    "url": "https://www.medicines.org.uk/emc/product/530/smpc",
    "section": "§4.1, §4.3; passaggi 4.4–4.5 e meccanismo 5.1",
    "jurisdiction": "Regno Unito",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "emc 20/03/2026; consultato 03/12/2026. Non verifica la disponibilità italiana."
  },
  {
    "id": "cox-celecoxib",
    "product": "Celecoxib · Celebrex 200 mg",
    "url": "https://www.medicines.org.uk/emc/product/2945/smpc",
    "section": "§4.1, §4.3; passaggi 4.4–4.5 e meccanismo 5.1",
    "jurisdiction": "Regno Unito",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "emc 28/01/2026; consultato 03/12/2026. Non verifica la disponibilità italiana."
  },
  {
    "id": "cox-ibuprofen",
    "product": "Ibuprofene · Brufen 400 mg",
    "url": "https://www.medicines.org.uk/emc/product/6713/smpc",
    "section": "§4.1, §4.3; passaggi 4.4–4.5 e meccanismo 5.1",
    "jurisdiction": "Regno Unito",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "emc 17/04/2026; consultato 03/12/2026. Non verifica la disponibilità italiana."
  },
  {
    "id": "cox-reading",
    "product": "COX e prostanoidi · letture e riconciliazione",
    "url": "./data/cox-prostanoids-reading.json",
    "section": "Intervalli selezionati, conflitti e lacune",
    "jurisdiction": "Didattica",
    "language": "it/en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "Dieci nuove pagine dei manuali, una riutilizzata e due slide. Nessuna lettura integrale."
  }
];
export const COX_BATCH={
  "id": "cox-prostanoids-2026-12-03",
  "checkedAt": "2026-12-03",
  "sources": [
    {
      "id": "cox-naproxen",
      "product": "Naprossene · Naproxen Tablets BP 250 mg",
      "url": "https://www.medicines.org.uk/emc/product/530/smpc",
      "section": "§4.1, §4.3; passaggi 4.4–4.5 e meccanismo 5.1",
      "jurisdiction": "Regno Unito",
      "language": "en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "emc 20/03/2026; consultato 03/12/2026. Non verifica la disponibilità italiana."
    },
    {
      "id": "cox-celecoxib",
      "product": "Celecoxib · Celebrex 200 mg",
      "url": "https://www.medicines.org.uk/emc/product/2945/smpc",
      "section": "§4.1, §4.3; passaggi 4.4–4.5 e meccanismo 5.1",
      "jurisdiction": "Regno Unito",
      "language": "en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "emc 28/01/2026; consultato 03/12/2026. Non verifica la disponibilità italiana."
    },
    {
      "id": "cox-ibuprofen",
      "product": "Ibuprofene · Brufen 400 mg",
      "url": "https://www.medicines.org.uk/emc/product/6713/smpc",
      "section": "§4.1, §4.3; passaggi 4.4–4.5 e meccanismo 5.1",
      "jurisdiction": "Regno Unito",
      "language": "en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "emc 17/04/2026; consultato 03/12/2026. Non verifica la disponibilità italiana."
    },
    {
      "id": "cox-reading",
      "product": "COX e prostanoidi · letture e riconciliazione",
      "url": "./data/cox-prostanoids-reading.json",
      "section": "Intervalli selezionati, conflitti e lacune",
      "jurisdiction": "Didattica",
      "language": "it/en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "Dieci nuove pagine dei manuali, una riutilizzata e due slide. Nessuna lettura integrale."
    }
  ],
  "profiles": [],
  "drugs": [
    {
      "family": "FANS e analgesici",
      "tag": "Dolore e infiammazione",
      "checkedAt": "2026-12-03",
      "quizAvailable": false,
      "review": "Sintesi didattica selettiva; non revisione clinica indipendente.",
      "learningCinema": [
        {
          "id": "COX_PROSTANOIDS",
          "label": "Segui COX e mediatori nei tessuti"
        }
      ],
      "id": "naprossene",
      "name": "Naproxene",
      "chembl": "CHEMBL154",
      "atc": "M01AE02",
      "subgroup": "FANS · derivato propionico",
      "targets": [
        "PTGS1",
        "PTGS2"
      ],
      "mechanism": "Inibisce reversibilmente le cicloossigenasi e riduce la sintesi di prostanoidi. La stessa via partecipa al dolore infiammatorio e a funzioni fisiologiche di mucosa, rene e piastrine.",
      "clinical": "Nel prodotto britannico consultato: patologie articolari infiammatorie e degenerative, disturbi muscoloscheletrici acuti, dismenorrea e gotta acuta; distinta indicazione pediatrica per artrite giovanile.",
      "critical": "Ulcera e sanguinamento gastrointestinale, danno renale e ritenzione di liquidi. Un profilo cardiovascolare relativamente favorevole in alcuni confronti non significa assenza di rischio.",
      "interactions": "Altri FANS e antitrombotici possono aumentare i rischi. Diuretici e farmaci del sistema renina-angiotensina richiedono attenzione alla funzione renale.",
      "learning": {
        "title": "Una via comune, esiti diversi",
        "body": "Naprossene è rappresentato come inibitore non selettivo nel confronto con celecoxib. Il cinema non attribuisce identica potenza a COX-1 e COX-2 e non converte il numero di simboli in una dose.\n\nLa scheda riguarda l’identità già presente nel catalogo: naprossene acido, distinto dal sale sodico. Una formulazione o un sale non diventano automaticamente una nuova molecola. L’effetto sui sintomi dell’artrite non equivale a modificare il processo autoimmune, e l’effetto piastrinico non ne fa un sostituto dell’aspirina a scopo preventivo."
      },
      "learningLinks": [
        {
          "target": "PTGS1",
          "label": "COX-1: piastrine e altri tessuti"
        },
        {
          "target": "PTGS2",
          "label": "COX-2: oltre l’infiammazione"
        }
      ],
      "references": [
        {
          "id": "cox-naproxen",
          "supports": "Impieghi britannici e rischi selezionati."
        },
        {
          "id": "cox-reading",
          "supports": "Meccanismo, identità e confini didattici."
        }
      ]
    },
    {
      "family": "FANS e analgesici",
      "tag": "Dolore e infiammazione",
      "checkedAt": "2026-12-03",
      "quizAvailable": false,
      "review": "Sintesi didattica selettiva; non revisione clinica indipendente.",
      "learningCinema": [
        {
          "id": "COX_PROSTANOIDS",
          "label": "Segui COX e mediatori nei tessuti"
        }
      ],
      "id": "celecoxib",
      "name": "Celecoxib",
      "chembl": "CHEMBL118",
      "atc": "M01AH01",
      "subgroup": "Coxib · inibitore selettivo COX-2",
      "targets": [
        "PTGS2"
      ],
      "mechanism": "Inibisce preferenzialmente COX-2 alle esposizioni terapeutiche. La selettività deriva dall’interazione con il bersaglio; non significa che il farmaco agisca soltanto nel tessuto infiammato.",
      "clinical": "Celebrex britannico è indicato negli adulti per il sollievo sintomatico in artrosi, artrite reumatoide e spondilite anchilosante.",
      "critical": "Restano possibili complicanze gastrointestinali, renali e cardiovascolari. Il prodotto controindica, fra l’altro, cardiopatia ischemica accertata, specifiche condizioni di insufficienza cardiaca, grave compromissione renale o epatica e ipersensibilità ai sulfamidici.",
      "interactions": "Anticoagulanti aumentano il rischio emorragico. CYP2C9 contribuisce all’esposizione; gli inibitori di questo enzima possono modificarla. L’associazione con altri FANS va evitata secondo il documento consultato.",
      "learning": {
        "title": "Selettività del bersaglio, non selezione dell’organo",
        "body": "Una differenza nella tasca di legame favorisce l’interazione con COX-2. Il disegno ne dà una rappresentazione funzionale originale: non mostra una struttura atomica sperimentale né una misura di affinità.\n\nIl ramo COX-1 rimane visibile nel confronto; il resto dell’organismo non scompare. COX-2 ha funzioni anche nel rene e in altri contesti fisiologici. Celecoxib non sostituisce un antiaggregante prescritto e il rischio complessivo non si ricava dalla sola etichetta “selettivo”."
      },
      "learningLinks": [
        {
          "target": "PTGS2",
          "label": "COX-2: sintesi e funzioni fisiologiche"
        }
      ],
      "references": [
        {
          "id": "cox-celecoxib",
          "supports": "Selettività, indicazione adulta e cautele selezionate."
        },
        {
          "id": "cox-reading",
          "supports": "Confronto fra enzima, tessuto e sintomo."
        }
      ]
    }
  ]
};

export function expandCoxSummary(editorial){
 const d=editorial.drugs.find(x=>x.id==='ibuprofene');if(!d)throw new Error('Sintesi ibuprofene assente');
 if(d.references?.some(r=>r.id==='cox-ibuprofen'))return;
 const extra='Ibuprofene lega reversibilmente le COX: non acetila irreversibilmente l’enzima come l’aspirina. Il cinema confronta questa modalità con la preferenza di celecoxib per COX-2, senza costruire una graduatoria di sicurezza.\n\nIl RCP britannico di Brufen consultato il 3 dicembre 2026 richiama sanguinamento gastrointestinale, funzione renale, ritenzione idrica e rischio cardiovascolare, con attenzione a esposizione e condizioni individuali. L’uso regolare prolungato può interferire con l’effetto antiaggregante dell’aspirina; i dati sperimentali non forniscono una regola universale di orario valida per ogni formulazione. I valori quantitativi già presenti conservano la propria fonte e il proprio contesto.';
 d.learning=d.learning?{...d.learning,body:d.learning.body+'\n\n'+extra}:{title:'Ibuprofene: reversibilità e contesto',body:extra};
 d.targets=[...new Set([...(d.targets||[]),'PTGS1','PTGS2'])];
 d.references=[...(d.references||[]),{id:'cox-ibuprofen',supports:'Cautele selezionate e interazione con aspirina.'},{id:'cox-reading',supports:'Confronto delle due isoforme e limiti.'}];
 d.learningLinks=[...(d.learningLinks||[]),{target:'PTGS1',label:'COX-1: il contesto piastrinico'},{target:'PTGS2',label:'COX-2: meccanismo e tessuti'}];
 d.learningCinema=[...(d.learningCinema||[]),{id:'COX_PROSTANOIDS',label:'Confronta ibuprofene, naprossene e celecoxib'}];d.checkedAt='2026-12-03';
}
