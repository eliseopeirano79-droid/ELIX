/* Original educational synthesis; selected sources and limits in the reading record. */
export const ABSORPTION_BATCH={
  "id": "absorption-bioavailability-2026-12-07",
  "checkedAt": "2026-12-07",
  "sources": [
    {
      "id": "abs-rivaroxaban-eu",
      "product": "Xarelto · compresse · EMA / UE",
      "url": "https://www.ema.europa.eu/en/documents/product-information/xarelto-epar-product-information_en.pdf",
      "section": "5.2 adulti PDF 112–113; confronto selettivo dei dati di assorbimento",
      "sourceVersion": "Informazioni di prodotto aggiornate 22/09/2026 secondo EPAR; consultazione selettiva 07/12/2026",
      "checkedAt": "2026-12-07",
      "language": "en"
    },
    {
      "id": "abs-rivaroxaban-uk",
      "product": "Xarelto 20 mg · Bayer · UK",
      "url": "https://www.medicines.org.uk/emc/product/2793/smpc",
      "section": "4.1,4.3; passaggi 4.2/4.4;5.2 adulti;10",
      "sourceVersion": "SmPC 14/11/2024; emc 27/11/2024; confronto con EMA 07/12/2026",
      "checkedAt": "2026-12-07",
      "language": "en"
    },
    {
      "id": "abs-amlodipine-uk",
      "product": "Amlodipina 10 mg · Sandoz · UK",
      "url": "https://www.medicines.org.uk/emc/product/4582/smpc",
      "section": "5.2 e 10",
      "sourceVersion": "Testo 27/07/2026; emc 06/10/2026; riscontro 07/12/2026",
      "checkedAt": "2026-12-07",
      "language": "en"
    },
    {
      "id": "abs-ich-m13a",
      "product": "ICH M13A · EMA",
      "url": "https://www.ema.europa.eu/system/files/documents/scientific-guideline/ich-m13a-guideline-bioequivalence-immediate-release-solid-oral-dosage-forms_step-5_en.pdf",
      "section": "2.2.2.2;2.2.3.1;2.2.4",
      "sourceVersion": "Step 5; in vigore UE 25/01/2025; riscontro 07/12/2026",
      "checkedAt": "2026-12-07",
      "language": "en"
    },
    {
      "id": "abs-esc-af",
      "product": "ESC 2024 · fibrillazione atriale",
      "url": "https://www.escardio.org/static-file/Escardio/Guidelines/Products/Essential%20Messages/2024%20EM/Essential%20Messages_2024%20AFib.pdf",
      "section": "Essential Messages, punto 12",
      "sourceVersion": "Sintesi ufficiale ESC 2024; confronto selettivo 07/12/2026",
      "checkedAt": "2026-12-07",
      "language": "en"
    },
    {
      "id": "abs-reading",
      "product": "Assorbimento e distribuzione · letture e limiti",
      "url": "./data/absorption-bioavailability-reading.json",
      "section": "Intervalli selezionati; conflitti e riuso",
      "sourceVersion": "Registro 07/12/2026; non revisione clinica indipendente",
      "checkedAt": "2026-12-07",
      "language": "en"
    }
  ],
  "drugs": [],
  "profiles": [
    {
      "id": "rivaroxaban-tablets-eu",
      "title": "Rivaroxaban orale · dose e pasto",
      "applicableMoleculeIds": [
        "CHEMBL198362"
      ],
      "formulation": "Xarelto · compresse; dati adulti distinti per dose",
      "route": "Orale",
      "population": "Adulti; emivita distinta tra giovani e anziani. Nessuna estrapolazione pediatrica.",
      "sourceIds": [
        "abs-rivaroxaban-eu"
      ],
      "reviewStatus": "source-checked",
      "checkedAt": "2026-12-07",
      "scopeNote": "Un profilo di prodotto con condizioni esplicite; non equivalenza tra dosi o indicazioni.",
      "metrics": {
        "halfLife": {
          "summary": "Giovani 5–9 h; anziani 11–13 h",
          "detail": "Terminale dopo somministrazione orale.",
          "substance": "Rivaroxaban",
          "measurementType": "Emivita terminale",
          "values": [
            {
              "range": [
                5,
                9
              ],
              "unit": "h",
              "population": "Giovani"
            },
            {
              "range": [
                11,
                13
              ],
              "unit": "h",
              "population": "Anziani"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "abs-rivaroxaban-eu"
          ]
        },
        "bioavailability": {
          "summary": "10 mg: 80–100%; 20 mg a digiuno: 66%",
          "detail": "20 mg con cibo: AUC media +39% rispetto al digiuno; non +39 punti di F.",
          "substance": "Rivaroxaban",
          "measurementType": "Biodisponibilità assoluta; confronto relativo AUC",
          "values": [
            {
              "range": [
                80,
                100
              ],
              "unit": "%",
              "condition": "10 mg, con o senza cibo"
            },
            {
              "value": 66,
              "unit": "%",
              "condition": "20 mg a digiuno"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "abs-rivaroxaban-eu"
          ]
        },
        "proteinBinding": {
          "summary": "92–95%",
          "detail": "Albumina principale componente di legame.",
          "substance": "Rivaroxaban",
          "measurementType": "Legame alle proteine plasmatiche",
          "values": [
            {
              "range": [
                92,
                95
              ],
              "unit": "%"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "abs-rivaroxaban-eu"
          ]
        },
        "metabolism": {
          "summary": "CYP3A4, CYP2J2 e vie indipendenti",
          "detail": "P-gp e BCRP: substrato in vitro.",
          "substance": "Rivaroxaban",
          "measurementType": "Vie metaboliche e trasporto",
          "values": [],
          "dataStatus": "documented",
          "sourceIds": [
            "abs-rivaroxaban-eu"
          ]
        },
        "metabolites": {
          "summary": "Nessun metabolita circolante maggiore o attivo",
          "detail": "Composto immodificato predominante nel plasma.",
          "substance": "Rivaroxaban",
          "measurementType": "Specie circolanti",
          "values": [],
          "dataStatus": "documented",
          "sourceIds": [
            "abs-rivaroxaban-eu"
          ]
        },
        "excretion": {
          "summary": "≈1/3 dose immodificata nelle urine",
          "detail": "≈2/3 metabolizzati, poi ripartiti tra eliminazione renale e fecale.",
          "substance": "Rivaroxaban",
          "measurementType": "Destino della dose",
          "values": [
            {
              "value": 33.3,
              "unit": "% della dose",
              "relation": "approx",
              "substance": "Parent urinario"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "abs-rivaroxaban-eu"
          ]
        }
      }
    }
  ]
};

export function connectAbsorption(editorial){
 const d=editorial.drugs.find(x=>x.id==='rivaroxaban');if(!d)throw new Error('Missing rivaroxaban');
 Object.assign(d,{checkedAt:'2026-12-07',review:'Sintesi didattica ampliata su sezioni selezionate EMA/UK; non revisione clinica indipendente.',clinical:'Nel prodotto UK 20 mg: prevenzione di ictus/embolia nella FA non valvolare con fattori di rischio e trattamento/prevenzione delle recidive di TVP/EP nell’adulto. Dose, fase e indicazione vanno tenute separate.',critical:'Rischio emorragico. Controindicazioni selezionate: sanguinamento significativo, epatopatia con coagulopatia, gravidanza/allattamento. Le compresse 15/20 mg richiedono cibo; il laboratorio non modifica una prescrizione.',learning:{title:'Una molecola, condizioni di assorbimento diverse',body:'La nuova scheda PK distingue dose, pasto ed età. Il valore del 20 mg a digiuno non descrive ogni compressa di rivaroxaban. Un aumento relativo dell’area sotto la curva non è una percentuale della dose né una misura del beneficio clinico.\n\nESC 2024 richiama criteri specifici per ridurre la dose dei DOAC nella fibrillazione atriale: la biodisponibilità mostrata qui non è un criterio alternativo. Le scelte per TVP/EP non si ricavano copiando lo schema della FA. Disponibilità e rimborsabilità italiane non verificate in questo lotto.'}});
 d.references=[...(d.references||[]),{id:'abs-rivaroxaban-uk',supports:'Indicazioni e rischi selezionati del prodotto UK.'},{id:'abs-rivaroxaban-eu',supports:'PK adulta: dose, pasto, età e specie misurata.'},{id:'abs-esc-af',supports:'Riduzioni di dose legate a criteri specifici nella FA.'},{id:'abs-reading',supports:'Riconciliazione didattica e limiti.'}];
 for(const id of ['rivaroxaban','amlodipina','nitroglicerina']){
  const x=editorial.drugs.find(x=>x.id===id);if(!x)throw new Error('Missing absorption link: '+id);
  x.learningLabs??=[];if(!x.learningLabs.some(l=>l.id==='absorption-bioavailability'))x.learningLabs.push({id:'absorption-bioavailability',label:'Confronta farmaco, pasto e biodisponibilità'});
  x.learningChapters??=[];if(!x.learningChapters.some(l=>l.id==='assorbimento-distribuzione'))x.learningChapters.push({id:'assorbimento-distribuzione',label:'Dalla dose al circolo e ai tessuti'});
 }
}
