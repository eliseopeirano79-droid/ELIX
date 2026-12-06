/* Original educational synthesis; selected sources and limits in the reading record. */
export const PRODRUG_BATCH={
  "id": "prodrug-pathways-2026-12-04",
  "checkedAt": "2026-12-04",
  "sources": [
    {
      "id": "prodrug-enalapril-uk",
      "product": "Enalapril maleato 5 mg · Dexcel Pharma · compresse UK",
      "url": "https://www.medicines.org.uk/emc/product/2671/smpc",
      "section": "1–3,4.1, 4.3; passaggi 4.4;5.2 e 10",
      "sourceVersion": "SmPC 27/01/2026; emc 05/02/2026; consultazione selettiva 04/12/2026",
      "jurisdiction": "Regno Unito",
      "checkedAt": "2026-12-04",
      "language": "en"
    },
    {
      "id": "prodrug-enalaprilat-us",
      "product": "Enalaprilat injection · Dr. Reddys · USA",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5d398da1-020c-ccb1-a775-ce8e0b29d621",
      "section": "Description, Clinical Pharmacology, Indications, Contraindications; boxed warning e passaggi hypotension/angioedema",
      "sourceVersion": "DailyMed aggiornato 07/06/2024; consultazione selettiva 04/12/2026",
      "jurisdiction": "USA",
      "checkedAt": "2026-12-04",
      "language": "en"
    },
    {
      "id": "prodrug-reading",
      "product": "Profarmaci e metaboliti · letture e limiti",
      "url": "./data/prodrug-pathways-reading.json",
      "section": "Intervalli selezionati e riuso dichiarato",
      "sourceVersion": "Registro 04/12/2026; non revisione clinica indipendente",
      "checkedAt": "2026-12-04",
      "jurisdiction": "Didattica",
      "language": "it"
    }
  ],
  "drugs": [
    {
      "id": "enalaprilato",
      "name": "Enalaprilato",
      "aliases": [
        "Enalaprilat",
        "Enalaprilato diidrato"
      ],
      "chembl": "CHEMBL577",
      "family": "ACE-inibitori",
      "subgroup": "Specie attiva · contesto endovenoso USA",
      "atc": "C09AA02",
      "targets": [
        "ACE"
      ],
      "tag": "Profarmaci e metaboliti",
      "quizAvailable": false,
      "checkedAt": "2026-12-04",
      "mechanism": "Inibisce ACE direttamente; è anche il metabolita attivo dell’enalapril. La forma endovenosa non richiede quella bioattivazione.",
      "clinical": "Prodotto USA iniettabile: ipertensione quando la terapia orale non è praticabile. Non conferma disponibilità italiana né una scelta preferenziale nelle emergenze.",
      "critical": "Possibili ipotensione marcata, angioedema e danno renale. Controindicato con precedenti angioedemi correlati ad ACE-inibitori o forme ereditarie/idiopatiche. Rischio fetale in gravidanza.",
      "review": "Sintesi didattica selettiva, non monografia esaustiva o revisione clinica indipendente.",
      "learningLabs": [
        {
          "id": "prodrug-pathways",
          "label": "Segui la specie attiva fino ad ACE"
        }
      ],
      "learningChapters": [
        {
          "id": "pro-farmaci-metaboliti-attivi",
          "label": "Profarmaci e metaboliti attivi"
        }
      ],
      "learning": {
        "title": "Stessa specie attiva, ingresso diverso",
        "body": "Distingui la sostanza somministrata da quella prodotta nell’organismo. Nel confronto endovenoso l’enalaprilato è già disponibile; nel confronto orale viene generato dall’enalapril.\n\nLa label dell’iniettabile cita circa 11 ore, ma le attribuisce all’accumulo dopo dosi orali ripetute di enalapril: non è una misura indipendente dopo una singola iniezione. Il profilo orale resta quindi collegato all’enalapril. Nessuna equivalenza di dose è ricavata da questa mappa."
      },
      "references": [
        {
          "id": "prodrug-enalaprilat-us",
          "supports": "Identità, via e indicazione USA; rischi selezionati e contesto delle 11 ore."
        },
        {
          "id": "prodrug-reading",
          "supports": "Confronto fra trasformazione, bersaglio e forma chimica."
        }
      ]
    }
  ],
  "profiles": [
    {
      "id": "enalapril-tablets-uk",
      "title": "Enalapril orale · formazione di enalaprilato",
      "applicableMoleculeIds": [
        "CHEMBL578",
        "CHEMBL1200659"
      ],
      "formulation": "Dexcel Pharma · compresse di enalapril maleato 5 mg",
      "route": "Orale",
      "population": "Dati generali del prodotto; accumulo riferito a dosi ripetute e funzione renale normale.",
      "sourceIds": [
        "prodrug-enalapril-uk"
      ],
      "reviewStatus": "source-checked",
      "checkedAt": "2026-12-04",
      "scopeNote": "Un solo contesto. Non applicabile alla somministrazione endovenosa di enalaprilato.",
      "metrics": {
        "halfLife": {
          "summary": "Enalaprilato: 11 h effettive",
          "detail": "Accumulo dopo dosi orali ripetute.",
          "substance": "Enalaprilato",
          "measurementType": "Emivita effettiva di accumulo",
          "values": [
            {
              "value": 11,
              "unit": "h"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "prodrug-enalapril-uk"
          ]
        },
        "bioavailability": {
          "summary": "Assorbimento ≈60%; F non distinta",
          "detail": "Il recupero urinario stima l’assorbimento: non misura da solo la biodisponibilità assoluta del parent.",
          "substance": "Enalapril",
          "measurementType": "Assorbimento orale; limite della misura",
          "values": [
            {
              "value": 60,
              "unit": "%",
              "relation": "approx",
              "measurement": "absorption"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "prodrug-enalapril-uk"
          ]
        },
        "proteinBinding": {
          "summary": "Enalaprilato: ≤60%",
          "detail": "Concentrazioni terapeutiche.",
          "substance": "Enalaprilato",
          "measurementType": "Legame alle proteine plasmatiche",
          "values": [
            {
              "value": 60,
              "unit": "%",
              "relation": "<="
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "prodrug-enalapril-uk"
          ]
        },
        "metabolism": {
          "summary": "Idrolisi a enalaprilato",
          "detail": "Nessun altro metabolismo significativo documentato nel passaggio selezionato.",
          "substance": "Enalapril",
          "measurementType": "Bioattivazione",
          "values": [],
          "dataStatus": "documented",
          "sourceIds": [
            "prodrug-enalapril-uk"
          ]
        },
        "metabolites": {
          "summary": "Enalaprilato attivo",
          "detail": "Picco del metabolita circa 4 h; parent entro 1 h.",
          "substance": "Enalaprilato",
          "measurementType": "Metabolita attivo e tempi di picco",
          "values": [],
          "dataStatus": "documented",
          "sourceIds": [
            "prodrug-enalapril-uk"
          ]
        },
        "excretion": {
          "summary": "Urine: ≈40% metabolita, ≈20% parent",
          "detail": "Percentuali della dose orale; non dell’intera quota urinaria.",
          "substance": "Enalaprilato e enalapril",
          "measurementType": "Recupero urinario",
          "values": [
            {
              "value": 40,
              "unit": "% della dose",
              "substance": "enalaprilato"
            },
            {
              "value": 20,
              "unit": "% della dose",
              "substance": "enalapril"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "prodrug-enalapril-uk"
          ]
        }
      }
    }
  ]
};

export function expandProdrugSummary(editorial){
 const d=editorial.drugs.find(x=>x.id==='enalapril');if(!d)throw new Error('Sintesi enalapril assente');
 Object.assign(d,{checkedAt:'2026-12-04',mechanism:'Profarmaco idrolizzato a enalaprilato, che inibisce ACE. La bioattivazione è distinta dalla trasformazione di angiotensina I in II.',clinical:'Compresse UK: ipertensione, scompenso sintomatico e prevenzione dello scompenso in specifiche disfunzioni ventricolari asintomatiche.',critical:'Sorvegliare pressione, potassio e funzione renale. Possibili tosse e angioedema; gravidanza e associazione con sacubitril/valsartan richiedono le restrizioni del documento di prodotto.',review:'Sintesi didattica aggiornata su sezioni selezionate del prodotto UK; non revisione clinica indipendente.',learningLabs:[{id:'prodrug-pathways',label:'Segui enalapril ed enalaprilato'}],learningChapters:[{id:'pro-farmaci-metaboliti-attivi',label:'Profarmaci e metaboliti attivi'}],learning:{title:'Prima di confrontare due numeri, identifica due molecole',body:'Il maleato è una forma salina della sostanza somministrata. L’enalaprilato nasce invece da una trasformazione chimica: non è un altro nome del sale. Nel laboratorio segui separatamente rilascio, assorbimento, attivazione e incontro con ACE.\n\nLa scheda PK rende esplicita la sostanza misurata in ogni campo. Una percentuale recuperata nelle urine, una frazione assorbita e una concentrazione nel plasma non sono misure intercambiabili.'},references:[...(d.references||[]),{id:'prodrug-enalapril-uk',supports:'Contesto del prodotto e PK selezionata.'},{id:'prodrug-reading',supports:'Distinzione di identità e misure.'}]});
}
