/* Original selective summaries; existing identities, no new quantitative PK. */
export const FUNGAL_SOURCES=[
  {
    "id": "fungal-vfend",
    "product": "Voriconazolo · VFEND",
    "url": "https://www.ema.europa.eu/en/documents/product-information/vfend-epar-product-information_en.pdf",
    "section": "1–4.1, 4.3–4.4, introduzione 4.5, meccanismo 5.1 e biotrasformazione/eliminazione 5.2",
    "jurisdiction": "Unione Europea",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "Documento corrente consultato 03/12/2026; sezioni della formulazione in compresse."
  },
  {
    "id": "fungal-cancidas",
    "product": "Caspofungina · CANCIDAS",
    "url": "https://www.ema.europa.eu/en/documents/product-information/cancidas-epar-product-information_en.pdf",
    "section": "1–4.1, 4.3–4.5, 5.1 prima degli studi clinici",
    "jurisdiction": "Unione Europea",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "Documento corrente consultato 03/12/2026; polvere per infusione, principio attivo come acetato."
  },
  {
    "id": "fungal-fluconazole",
    "product": "Fluconazolo · capsule 150 mg Ranbaxy/Sun",
    "url": "https://www.medicines.org.uk/emc/product/4438/smpc",
    "section": "Passaggi CYP450 di 4.4–4.5 e meccanismo di 5.1",
    "jurisdiction": "Regno Unito",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "emc 28/10/2026; riscontro selettivo su interazioni e bersaglio, non trasferimento delle indicazioni."
  },
  {
    "id": "fungal-reading",
    "product": "Antifungini · letture e riconciliazione",
    "url": "./data/fungal-barriers-reading.json",
    "section": "Intervalli selezionati, conflitti, documenti correnti e limiti",
    "jurisdiction": "Didattica",
    "language": "it/en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "Katzung, Rang & Dale, D’Avolio slide e lezione16. Nessun libro o corso dichiarato integralmente letto."
  }
];
export const FUNGAL_BATCH={
  "id": "fungal-barriers-2026-12-03",
  "checkedAt": "2026-12-03",
  "sources": [
    {
      "id": "fungal-vfend",
      "product": "Voriconazolo · VFEND",
      "url": "https://www.ema.europa.eu/en/documents/product-information/vfend-epar-product-information_en.pdf",
      "section": "1–4.1, 4.3–4.4, introduzione 4.5, meccanismo 5.1 e biotrasformazione/eliminazione 5.2",
      "jurisdiction": "Unione Europea",
      "language": "en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "Documento corrente consultato 03/12/2026; sezioni della formulazione in compresse."
    },
    {
      "id": "fungal-cancidas",
      "product": "Caspofungina · CANCIDAS",
      "url": "https://www.ema.europa.eu/en/documents/product-information/cancidas-epar-product-information_en.pdf",
      "section": "1–4.1, 4.3–4.5, 5.1 prima degli studi clinici",
      "jurisdiction": "Unione Europea",
      "language": "en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "Documento corrente consultato 03/12/2026; polvere per infusione, principio attivo come acetato."
    },
    {
      "id": "fungal-fluconazole",
      "product": "Fluconazolo · capsule 150 mg Ranbaxy/Sun",
      "url": "https://www.medicines.org.uk/emc/product/4438/smpc",
      "section": "Passaggi CYP450 di 4.4–4.5 e meccanismo di 5.1",
      "jurisdiction": "Regno Unito",
      "language": "en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "emc 28/10/2026; riscontro selettivo su interazioni e bersaglio, non trasferimento delle indicazioni."
    },
    {
      "id": "fungal-reading",
      "product": "Antifungini · letture e riconciliazione",
      "url": "./data/fungal-barriers-reading.json",
      "section": "Intervalli selezionati, conflitti, documenti correnti e limiti",
      "jurisdiction": "Didattica",
      "language": "it/en",
      "checkedAt": "2026-12-03",
      "sourceVersion": "Katzung, Rang & Dale, D’Avolio slide e lezione16. Nessun libro o corso dichiarato integralmente letto."
    }
  ],
  "profiles": [],
  "drugs": [
    {
      "family": "Antifungini sistemici",
      "tag": "Infezioni fungine",
      "checkedAt": "2026-12-03",
      "quizAvailable": false,
      "review": "Sintesi didattica selettiva; non revisione clinica indipendente.",
      "learningCinema": [
        {
          "id": "FUNGAL_BARRIERS",
          "label": "Confronta membrana e parete del fungo"
        }
      ],
      "id": "voriconazolo",
      "name": "Voriconazolo",
      "chembl": "CHEMBL638",
      "atc": "J02AC03",
      "subgroup": "Triazolo · biosintesi degli steroli",
      "targets": [
        "CYP51_FUNGAL"
      ],
      "mechanism": "Inibisce la 14α-demetilazione del lanosterolo fungino. La riduzione dell’ergosterolo e l’accumulo di steroli alterati modificano la membrana: non è un legame diretto all’ergosterolo già formato.",
      "clinical": "VFEND nell’UE include aspergillosi invasiva, candidemia nei non neutropenici e specifiche infezioni gravi da Candida resistente al fluconazolo, Scedosporium e Fusarium; comprende una distinta profilassi nei trapianti allogenici ad alto rischio. Età, condizioni e formulazione restano quelle del documento.",
      "critical": "Epatotossicità, alterazioni visive, fototossicità e rischio cutaneo con esposizione prolungata; possibili QT lungo e gravi reazioni cutanee. Molte associazioni sono controindicate.",
      "interactions": "CYP2C19, CYP2C9 e CYP3A4 partecipano al metabolismo umano e sono anche inibiti dal farmaco. Induttori e altri substrati possono modificare esposizione o tossicità: la selettività fungina non elimina le interazioni.",
      "learning": {
        "title": "Stesso bersaglio di classe, spettro diverso",
        "body": "Voriconazolo e fluconazolo appartengono ai triazoli ma non coprono gli stessi patogeni. Nel modello occupano la stessa tappa concettuale: questo non significa identica affinità, sensibilità del fungo o efficacia.\n\nLa variabilità dell’esposizione dipende da più fattori, inclusi metabolismo, interazioni e condizioni cliniche. Un genotipo CYP2C19 non è da solo una dose né una previsione completa. La scheda non trasferisce soglie o dosi dalla sbobina a un algoritmo terapeutico."
      },
      "learningLinks": [
        {
          "target": "CYP51_FUNGAL",
          "label": "Il CYP fungino bersaglio"
        }
      ],
      "references": [
        {
          "id": "fungal-vfend",
          "supports": "Meccanismo, impieghi UE e cautele selezionate."
        },
        {
          "id": "fungal-reading",
          "supports": "Riconciliazione dei manuali e del corso."
        }
      ]
    },
    {
      "family": "Antifungini sistemici",
      "tag": "Infezioni fungine",
      "checkedAt": "2026-12-03",
      "quizAvailable": false,
      "review": "Sintesi didattica selettiva; non revisione clinica indipendente.",
      "learningCinema": [
        {
          "id": "FUNGAL_BARRIERS",
          "label": "Confronta membrana e parete del fungo"
        }
      ],
      "id": "caspofungina",
      "name": "Caspofungin",
      "chembl": "CHEMBL1630575",
      "atc": "J02AX04",
      "subgroup": "Echinocandina · sintesi del glucano",
      "targets": [
        "FKS_FUNGAL"
      ],
      "mechanism": "Inibisce la sintesi del β-(1,3)-D-glucano, un componente strutturale della parete fungina assente nelle cellule dei mammiferi. Il complesso enzimatico è associato alla membrana; il prodotto contribuisce alla parete esterna.",
      "clinical": "CANCIDAS nell’UE include candidiasi invasiva, trattamento empirico di sospette infezioni fungine nel paziente febbrile neutropenico e aspergillosi invasiva refrattaria o intollerante alle terapie specificate nel RCP. Quest’ultima non equivale a prima scelta universale per Aspergillus.",
      "critical": "Reazioni allergiche e da rilascio di istamina, alterazioni epatiche e possibili reazioni cutanee gravi. Compromissione epatica e particolari circuiti extracorporei richiedono attenzione specifica.",
      "interactions": "Non è un importante inibitore CYP, ma non è priva di interazioni: ciclosporina, tacrolimus e alcuni induttori richiedono valutazioni distinte. Alcune membrane in poliacrilonitrile per terapia renale sostitutiva possono adsorbire il farmaco.",
      "learning": {
        "title": "Un enzima nella membrana costruisce la parete",
        "body": "La sede dell’enzima e quella del prodotto non sono la stessa cosa. La glucano-sintasi utilizza precursori per costruire un polimero esterno: inibirla compromette una componente della parete, non crea direttamente un poro nella membrana.\n\nCANCIDAS contiene caspofungina come acetato. La sintesi didattica è collegata all’identità madre già presente; il sale non viene aggiunto come nuova molecola. L’attività su lieviti e ife non autorizza a estendere indicazioni o a prevedere la risposta di un singolo isolato."
      },
      "learningLinks": [
        {
          "target": "FKS_FUNGAL",
          "label": "Glucano-sintasi e parete"
        }
      ],
      "references": [
        {
          "id": "fungal-cancidas",
          "supports": "Meccanismo, composizione, impieghi UE e cautele selezionate."
        },
        {
          "id": "fungal-reading",
          "supports": "Distinzione fra sede del bersaglio, prodotto e spettro."
        }
      ]
    }
  ]
};
export function expandFungalSummary(editorial){
 const d=editorial.drugs.find(x=>x.id==='fluconazolo');if(!d)throw new Error('Sintesi fluconazolo assente');
 if(d.references?.some(r=>r.id==='fungal-fluconazole'))return;
 const extra='Il bersaglio fungino è la 14α-demetilasi degli steroli, distinta dai CYP umani coinvolti nelle interazioni. Il RCP britannico consultato descrive fluconazolo come inibitore moderato di CYP2C9/CYP3A4 e forte di CYP2C19: non è corretto considerarlo privo di interazioni metaboliche alle dosi usuali.\n\nFluconazolo non acquista lo spettro di voriconazolo solo perché appartiene alla stessa classe. Il cinema confronta il meccanismo con la parete bersaglio della caspofungina, senza suggerire intercambiabilità. I dati PK e le indicazioni già presenti conservano il contesto del prodotto originario.';
 d.learning=d.learning?{...d.learning,body:d.learning.body+'\n\n'+extra}:{title:'Fluconazolo: bersaglio, spettro e interazioni',body:extra};
 d.targets=[...new Set([...(d.targets||[]),'CYP51_FUNGAL'])];
 d.references=[...(d.references||[]),{id:'fungal-fluconazole',supports:'Meccanismo e riscontro selettivo sulle interazioni CYP.'},{id:'fungal-reading',supports:'Confronto fra membrana e parete.'}];
 d.learningLinks=[...(d.learningLinks||[]),{target:'CYP51_FUNGAL',label:'14α-demetilasi fungina'}];
 d.learningCinema=[...(d.learningCinema||[]),{id:'FUNGAL_BARRIERS',label:'Confronta azoli e caspofungina'}];d.checkedAt='2026-12-03';
}
