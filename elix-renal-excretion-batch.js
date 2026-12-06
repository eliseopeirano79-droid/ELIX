/* Original educational synthesis; bounded sources in the reading manifest. */
export const RENAL_EXCRETION_BATCH={
  "id": "renal-excretion-2026-12-06",
  "checkedAt": "2026-12-06",
  "sources": [
    {
      "id": "renal-probenecid-us",
      "product": "Probenecid 500 mg · Rising / RemedyRepack · USA",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=65b4888c-d49a-433f-9bfd-17880ae40069",
      "section": "Clinical Pharmacology; Indications; Contraindications; Warnings; Precautions e Adverse Reactions; confronto selettivo Dosage",
      "sourceVersion": "DailyMed aggiornato 06/11/2026; etichetta riconfezionata, non data di nuova autorizzazione",
      "jurisdiction": "USA",
      "checkedAt": "2026-12-06",
      "language": "en"
    },
    {
      "id": "renal-acr-gout",
      "product": "ACR · gotta · linea guida 2020",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10563586/",
      "section": "Scelta ULT, CKD e uricosurici; raccomandazioni selezionate",
      "sourceVersion": "2020; tuttora elencata dalla pagina ACR consultata il 06/12/2026",
      "jurisdiction": "USA · linea guida",
      "checkedAt": "2026-12-06",
      "language": "en"
    },
    {
      "id": "renal-fda-transport",
      "product": "FDA · esempi di interazioni con trasportatori",
      "url": "https://www.fda.gov/drugs/drug-interactions-labeling/healthcare-professionals-fdas-examples-drugs-interact-cyp-enzymes-and-transporter-systems",
      "section": "Riga probenecid: OAT1/OAT3",
      "sourceVersion": "Pagina consultata il 06/12/2026; elenco di esempi, non monografia clinica",
      "jurisdiction": "USA",
      "checkedAt": "2026-12-06",
      "language": "en"
    },
    {
      "id": "renal-excretion-reading",
      "product": "Escrezione e trasportatori · letture e limiti",
      "url": "./data/renal-excretion-reading.json",
      "section": "Intervalli selezionati",
      "sourceVersion": "Registro 06/12/2026",
      "jurisdiction": "Didattica",
      "checkedAt": "2026-12-06",
      "language": "it"
    }
  ],
  "drugs": [
    {
      "id": "probenecid",
      "name": "Probenecid",
      "aliases": [
        "Probenecide"
      ],
      "chembl": "CHEMBL897",
      "family": "Uricosurici",
      "subgroup": "Inibitore di trasportatori tubulari",
      "atc": "M04AB01",
      "targets": [],
      "quizAvailable": false,
      "tag": "Escrezione e interazioni",
      "checkedAt": "2026-12-06",
      "mechanism": "Riduce il riassorbimento tubulare dell’urato; inibisce anche OAT1/OAT3, coinvolti nella secrezione di farmaci. Il verso del trasporto determina l’esito.",
      "clinical": "Label USA: iperuricemia associata a gotta; adiuvante di specifiche penicilline per prolungarne l’esposizione. Disponibilità italiana non verificata. ACR preferisce un inibitore della xantina ossidasi nella CKD di stadio ≥3.",
      "critical": "Possibili riacutizzazioni gottose, calcoli di acido urico, reazioni allergiche gravi e disturbi ematologici. Può aumentare l’esposizione al metotressato. Ipersensibilità ed età inferiore a 2 anni sono controindicazioni della label USA.",
      "review": "Sintesi didattica selettiva; non monografia completa né revisione clinica indipendente.",
      "learningLabs": [
        {
          "id": "renal-excretion",
          "label": "Confronta secrezione e riassorbimento"
        }
      ],
      "learningChapters": [
        {
          "id": "clearance-biliare-renale",
          "label": "Escrezione renale, bile e clearance"
        }
      ],
      "learning": {
        "title": "Una freccia verso l’urina, una verso il sangue",
        "body": "Ridurre il riassorbimento dell’urato può aumentarne l’uscita urinaria; ridurre la secrezione di una penicillina può rallentarne l’eliminazione. Non sono effetti contraddittori: cambiano il substrato e la direzione della via.\n\nLa label e ACR differiscono sull’alcalinizzazione routinaria: ACR la sconsiglia condizionatamente, con evidenza molto bassa. Non trasformare il modello in un consiglio per modificare urine, dosi o associazioni."
      },
      "references": [
        {
          "id": "renal-probenecid-us",
          "supports": "Indicazioni e rischi selezionati del prodotto USA; limiti della funzione renale."
        },
        {
          "id": "renal-acr-gout",
          "supports": "Contesto della CKD e divergenza sull’alcalinizzazione."
        },
        {
          "id": "renal-fda-transport",
          "supports": "Inibizione OAT1/OAT3."
        },
        {
          "id": "renal-excretion-reading",
          "supports": "Direzioni dei trasporti e sintesi didattica."
        }
      ]
    }
  ],
  "profiles": []
};

// Navigation only: preserve the existing scientific text and PK profiles.
export function connectRenalExcretion(editorial){
 for(const id of ['benzilpenicillina','amoxicillina']){
  const d=editorial.drugs.find(x=>x.id===id);if(!d)throw new Error('Missing renal link: '+id);
  d.learningLabs??=[];if(!d.learningLabs.some(x=>x.id==='renal-excretion'))d.learningLabs.push({id:'renal-excretion',label:'Segui secrezione e probenecid'});
  d.learningChapters??=[];if(!d.learningChapters.some(x=>x.id==='clearance-biliare-renale'))d.learningChapters.push({id:'clearance-biliare-renale',label:'Escrezione e clearance'});
 }
}
