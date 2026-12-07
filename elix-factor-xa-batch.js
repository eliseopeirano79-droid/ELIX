export const FACTOR_XA_BATCH={
  "id": "factor-xa-pathways-2026-12-07",
  "checkedAt": "2026-12-07",
  "sources": [
    {
      "id": "xa-apixaban-eu",
      "product": "Eliquis · EMA / UE",
      "url": "https://www.ema.europa.eu/en/documents/product-information/eliquis-epar-product-information_en.pdf",
      "section": "5.1 PDF 19; 5.2 adulti PDF 31–32",
      "sourceVersion": "Informazioni di prodotto EMA aggiornate 10/04/2026 secondo EPAR",
      "checkedAt": "2026-12-07",
      "language": "en"
    },
    {
      "id": "xa-apixaban-uk",
      "product": "Eliquis 2.5 mg · UK",
      "url": "https://www.medicines.org.uk/emc/product/4756/smpc",
      "section": "4.1; passaggi 4.2; 4.3; 4.4–4.5 selezionati",
      "sourceVersion": "Testo consultato 07/12/2026; non RCP italiano",
      "checkedAt": "2026-12-07",
      "language": "en"
    },
    {
      "id": "xa-fondaparinux-eu",
      "product": "Arixtra 2.5 mg · EMA / UE",
      "url": "https://www.ema.europa.eu/en/documents/product-information/arixtra-epar-product-information_en.pdf",
      "section": "PDF 14, 16, 19, 21, 26–27: indicazioni e rischi selezionati; 5.2",
      "sourceVersion": "Documento corrente consultato 07/12/2026; data revisione non attribuita",
      "checkedAt": "2026-12-07",
      "language": "en"
    },
    {
      "id": "xa-fondaparinux-uk",
      "product": "Arixtra 2.5 mg · UK",
      "url": "https://www.medicines.org.uk/emc/product/3335/smpc",
      "section": "5.1 meccanismo e 4.9",
      "sourceVersion": "Testo consultato 07/12/2026; non RCP italiano",
      "checkedAt": "2026-12-07",
      "language": "en"
    },
    {
      "id": "xa-reading",
      "product": "Fattore Xa · letture e limiti",
      "url": "./data/factor-xa-reading.json",
      "section": "Intervalli e riconciliazione",
      "sourceVersion": "Registro 07/12/2026",
      "checkedAt": "2026-12-07",
      "language": "it"
    }
  ],
  "drugs": [],
  "profiles": [
    {
      "id": "apixaban-tablets-eu",
      "title": "Apixaban · prodotto UE",
      "applicableMoleculeIds": [
        "CHEMBL231779"
      ],
      "formulation": "Eliquis · compresse · dati adulti",
      "route": "Orale",
      "population": "Adulti; dati pediatrici non estrapolati.",
      "sourceIds": [
        "xa-apixaban-eu"
      ],
      "reviewStatus": "source-checked",
      "checkedAt": "2026-12-07",
      "scopeNote": "Profilo didattico selettivo; non guida di dose o sostituzione. Nessuna disponibilità italiana attestata.",
      "metrics": {
        "halfLife": {
          "summary": "≈12 h",
          "detail": "Eliminazione nell’adulto.",
          "substance": "apixaban",
          "measurementType": "Emivita",
          "values": [
            {
              "value": 12,
              "unit": "h",
              "relation": "approx"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "xa-apixaban-eu"
          ]
        },
        "bioavailability": {
          "summary": "≈50% fino a 10 mg",
          "detail": "Assoluta; non percentuale di efficacia.",
          "substance": "apixaban",
          "measurementType": "Biodisponibilità assoluta",
          "values": [
            {
              "value": 50,
              "unit": "%",
              "condition": "Dosi fino a 10 mg",
              "relation": "approx"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "xa-apixaban-eu"
          ]
        },
        "proteinBinding": {
          "summary": "≈87%",
          "detail": "Legame plasmatico adulto.",
          "substance": "apixaban",
          "measurementType": "Legame proteico",
          "values": [
            {
              "value": 87,
              "unit": "%",
              "relation": "approx"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "xa-apixaban-eu"
          ]
        },
        "metabolism": {
          "summary": "Prevalentemente CYP3A4/5",
          "detail": "Substrato P-gp e BCRP.",
          "substance": "apixaban",
          "measurementType": "Biotrasformazione e trasporto",
          "values": [],
          "dataStatus": "documented",
          "sourceIds": [
            "xa-apixaban-eu"
          ]
        },
        "metabolites": {
          "summary": "Nessun metabolita circolante attivo",
          "detail": "Principio attivo immodificato: principale componente correlato al farmaco nel plasma.",
          "substance": "apixaban",
          "measurementType": "Specie circolanti",
          "values": [],
          "dataStatus": "documented",
          "sourceIds": [
            "xa-apixaban-eu"
          ]
        },
        "excretion": {
          "summary": "Renale: ≈27% della clearance totale",
          "detail": "Denominatore: clearance, non dose orale. Anche vie biliare e intestinale.",
          "substance": "apixaban",
          "measurementType": "Quota della clearance",
          "values": [
            {
              "value": 27,
              "unit": "% della clearance totale",
              "relation": "approx"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "xa-apixaban-eu"
          ]
        }
      }
    },
    {
      "id": "fondaparinux-sc-25-eu",
      "title": "Fondaparinux · prodotto UE",
      "applicableMoleculeIds": [
        "CHEMBL1201202"
      ],
      "formulation": "Arixtra 2,5 mg/0,5 ml · soluzione iniettabile",
      "route": "Sottocutanea",
      "population": "Adulti; dati cinetici di giovani e anziani sani distinti.",
      "sourceIds": [
        "xa-fondaparinux-eu"
      ],
      "reviewStatus": "source-checked",
      "checkedAt": "2026-12-07",
      "scopeNote": "Profilo didattico selettivo; non guida di dose o sostituzione. Nessuna disponibilità italiana attestata.",
      "metrics": {
        "halfLife": {
          "summary": "Giovani ≈17 h; anziani ≈21 h",
          "detail": "Soggetti sani; prolungamento nell’insufficienza renale.",
          "substance": "fondaparinux",
          "measurementType": "Emivita di eliminazione",
          "values": [
            {
              "value": 17,
              "unit": "h",
              "population": "Giovani sani",
              "relation": "approx"
            },
            {
              "value": 21,
              "unit": "h",
              "population": "Anziani sani",
              "relation": "approx"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "xa-fondaparinux-eu"
          ]
        },
        "bioavailability": {
          "summary": "100% sottocutanea",
          "detail": "Assorbimento completo nel contesto studiato.",
          "substance": "fondaparinux",
          "measurementType": "Biodisponibilità assoluta",
          "values": [
            {
              "value": 100,
              "unit": "%"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "xa-fondaparinux-eu"
          ]
        },
        "proteinBinding": {
          "summary": "98,6–97,0% · antitrombina",
          "detail": "In vitro, concentrazione 0,5–2 mg/L; non legame aspecifico all’albumina.",
          "substance": "fondaparinux",
          "measurementType": "Legame dipendente dalla concentrazione",
          "values": [
            {
              "range": [
                97,
                98.6
              ],
              "unit": "%",
              "condition": "In vitro, 0,5–2 mg/L"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "xa-fondaparinux-eu"
          ]
        },
        "metabolism": {
          "summary": "Nessuna evidenza di metabolismo",
          "detail": "Valutazione non completa: assenza di evidenza non è prova di impossibilità.",
          "substance": "fondaparinux",
          "measurementType": "Biotrasformazione",
          "values": [],
          "dataStatus": "documented",
          "sourceIds": [
            "xa-fondaparinux-eu"
          ]
        },
        "metabolites": {
          "summary": "Nessuna evidenza di metaboliti attivi",
          "detail": "Limite della valutazione metabolica riportata.",
          "substance": "fondaparinux",
          "measurementType": "Metaboliti",
          "values": [],
          "dataStatus": "documented",
          "sourceIds": [
            "xa-fondaparinux-eu"
          ]
        },
        "excretion": {
          "summary": "64–77% immodificato per via renale",
          "detail": "Percentuale escreta, distinta dalla quota di clearance di apixaban.",
          "substance": "fondaparinux",
          "measurementType": "Escrezione del parent",
          "values": [
            {
              "range": [
                64,
                77
              ],
              "unit": "%"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "xa-fondaparinux-eu"
          ]
        }
      }
    }
  ]
};
export function connectFactorXa(editorial){
 const updates={apixaban:{mechanism:'Inibizione diretta e reversibile del sito attivo di Xa, senza mediazione dell’antitrombina. Riduce la generazione di trombina.',clinical:'Nell’adulto: prevenzione tromboembolica dopo protesi elettiva di anca/ginocchio; prevenzione di ictus/embolia nella FA non valvolare con fattori di rischio; trattamento e prevenzione delle recidive di TVP/EP. Indicazioni e fasi hanno schemi distinti.',critical:'Sanguinamento clinicamente significativo ed epatopatia con coagulopatia sono controindicazioni selezionate. Interazioni CYP3A4/P-gp e associazioni che aumentano il sanguinamento richiedono valutazione. Non usare l’INR come scala universale.',learning:{title:'Apixaban: diretto descrive il legame, non la via',body:'La molecola raggiunge Xa senza un ponte di antitrombina. Nel laboratorio puoi togliere il mediatore dall’esperimento e osservare che il contatto diretto resta possibile. Questa prova concettuale non rappresenta una persona con deficit di antitrombina e non sceglie una terapia.\n\nLa quota renale del nuovo profilo è una frazione della clearance totale: non significa che il 27% di ogni compressa finisca nelle urine. Via orale, assorbimento e inibizione enzimatica sono passaggi distinti. Il profilo riguarda adulti; le indicazioni pediatriche del documento EMA non vengono negate né estrapolate. Le differenze di versione fra EMA e testo UK sono registrate.'}},fondaparinux:{mechanism:'Pentasaccaride sintetico: si lega all’antitrombina e ne potenzia l’inattivazione di Xa. Non inibisce direttamente la trombina e non è una EBPM.',clinical:'Il prodotto Arixtra 2,5 mg comprende prevenzione del TEV in adulti selezionati, trombosi venosa superficiale e specifici contesti coronarici. Il trattamento di TVP/EP con altre presentazioni non si ricava da questo profilo.',critical:'Sanguinamento e accumulo in insufficienza renale sono centrali. Soglie e condizioni dipendono da indicazione e presentazione. Segnalazioni rare di HIT impediscono di descrivere il rischio come zero.',learning:{title:'Fondaparinux: il mediatore fa parte del meccanismo',body:'Il legame selettivo con antitrombina collega distribuzione e farmacodinamica. La stessa proteina non è un semplice deposito: consente il percorso inibitorio. Nel modello, togliendola, scompare il percorso aggiuntivo mediato da fondaparinux. Non viene calcolata la coagulazione residua del paziente.\n\nUna struttura breve e definita non equivale alla miscela di catene di una eparina a basso peso molecolare. La notizia sul generico Evumed riguarda un parere regolatorio per un prodotto, non la scoperta di una nuova molecola. Il profilo PK qui riportato appartiene ad Arixtra 2,5 mg, non a una disponibilità italiana di Evumed.'}}};
 for(const[id,u]of Object.entries(updates)){const d=editorial.drugs.find(d=>d.id===id);if(!d)throw new Error('Missing Xa summary '+id);Object.assign(d,u,{checkedAt:'2026-12-07',review:'Sintesi didattica ampliata su fonti selezionate; non revisione clinica indipendente.'});d.references=[...(d.references||[]).filter(r=>!['xa-'+id+'-eu','xa-'+id+'-uk','xa-reading'].includes(r.id)),{id:'xa-'+id+'-eu',supports:'Profilo di prodotto e contesti selezionati.'},{id:'xa-'+id+'-uk',supports:'Meccanismo e rischi selezionati.'},{id:'xa-reading',supports:'Riconciliazione e limiti.'}];}
 for(const id of ['apixaban','fondaparinux','rivaroxaban']){const d=editorial.drugs.find(d=>d.id===id);if(!d)throw new Error('Missing Xa link');d.targets=[...new Set([...(d.targets||[]),'F10'])];d.learningLinks=[...(d.learningLinks||[]).filter(x=>x.target!=='F10'),{target:'F10',label:'Esplora Xa: contatto diretto o mediato'}];d.learningLabs=[...(d.learningLabs||[]).filter(x=>x.id!=='factor-xa-pathways'),{id:'factor-xa-pathways',label:'Sperimenta il ruolo dell’antitrombina'}];d.learningChapters=[...(d.learningChapters||[]).filter(x=>x.id!=='anticoagulanti'),{id:'anticoagulanti',label:'Studia il confronto Xa e IIa'}];}
}
