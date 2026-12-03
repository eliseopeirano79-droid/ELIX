/* Existing chemical identities; original selective study summaries. */
export const GASTRIC_SOURCES=[
  {
    "id": "gastric-famotidine",
    "product": "Famotidine Amdipharm 20 mg · PA1142/043/001",
    "url": "https://assets.hpra.ie/products/Human/40636/Licence_PA1142-043-001_06072026125401.pdf",
    "section": "§§4.1–4.5,4.8,5.1–5.2",
    "jurisdiction": "Irlanda",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "HPRA, documento 06/07/2026, revisione luglio 2026. Disponibilità italiana non verificata."
  },
  {
    "id": "gastric-omeprazole",
    "product": "Omeprazole 20 mg Capsules · Sandoz",
    "url": "https://www.medicines.org.uk/emc/product/4895/smpc",
    "section": "§§4.1–4.5,4.8,5.1 e §10",
    "jurisdiction": "Regno Unito",
    "language": "en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "Pagina emc aggiornata 04/11/2026; revisione del testo 02/06/2026. Capsule gastroresistenti: istruzioni specifiche del prodotto."
  },
  {
    "id": "gastric-reading",
    "product": "Secrezione gastrica · intervalli, figure e limiti",
    "url": "./data/gastric-secretion-reading.json",
    "section": "Katzung, Rang & Dale e Serpe I: lettura delimitata",
    "jurisdiction": "Didattica",
    "language": "it/en",
    "checkedAt": "2026-12-03",
    "sourceVersion": "24 pagine di testo lette, 7 controllate visivamente; nessun libro o corso intero dichiarato letto."
  }
];
const prepared={
  "id": "gastric-secretion-2026-12-03",
  "checkedAt": "2026-12-03",
  "profiles": [],
  "drugs": [
    {
      "family": "Gastroenterologia",
      "tag": "Secrezione acida",
      "quizAvailable": false,
      "checkedAt": "2026-12-03",
      "learningCinema": [
        {
          "id": "GASTRIC_ACID",
          "label": "Confronta recettore H₂ e pompa protonica"
        }
      ],
      "review": "Sintesi didattica selettiva; non revisione clinica indipendente.",
      "id": "famotidina",
      "name": "Famotidina",
      "chembl": "CHEMBL902",
      "atc": "A02BA03",
      "subgroup": "Antagonista H₂",
      "targets": [
        "HRH2"
      ],
      "learningLinks": [
        {
          "target": "HRH2",
          "label": "Recettore H₂ nella cellula parietale"
        }
      ],
      "mechanism": "Riduce il contributo dell’istamina alla secrezione gastrica antagonizzando H₂. Il recettore regola il segnale Gs–cAMP; non è il canale da cui escono i protoni. La pompa H⁺/K⁺-ATPasi rimane un bersaglio distinto.",
      "clinical": "Il RCP irlandese comprende ulcera duodenale e gastrica benigna, prevenzione delle recidive duodenali, esofagite da reflusso lieve e sindrome di Zollinger–Ellison. Indicazioni del prodotto, non conferma di disponibilità italiana.",
      "critical": "La funzione renale condiziona l’eliminazione e l’adattamento della terapia. Possibili cefalea e disturbi intestinali; segnalate anche reazioni gravi di ipersensibilità e cutanee. Migliorare i sintomi non esclude una lesione maligna.",
      "interactions": "L’aumento del pH può modificare l’assorbimento di medicinali sensibili all’acidità, con differenze fra formulazioni. Il probenecid può ritardarne l’eliminazione. Non trasferire automaticamente alla famotidina tutte le interazioni della cimetidina.",
      "learning": {
        "title": "Abbassare uno stimolo non equivale a bloccare la pompa",
        "body": "Istamina, acetilcolina e gastrina entrano nel circuito attraverso passaggi distinti. Ridurre il segnale H₂ modifica la loro cooperazione, senza rendere la cellula priva di ogni stimolo. Nel cinema il ramo del calcio rimane visibile quando scegli famotidina.\n\nLa selettività per H₂ non equivale al blocco H₁ usato nello studio delle manifestazioni allergiche. L’effetto antisecretivo e la tolleranza descritta con l’uso ripetuto vanno distinti dall’emivita plasmatica. Questa scheda non aggiunge una dose o un profilo PK numerico."
      },
      "references": [
        {
          "id": "gastric-famotidine",
          "supports": "Indicazioni, funzione renale, sicurezza e interazioni selezionate."
        },
        {
          "id": "gastric-reading",
          "supports": "Segnale H₂, convergenza dei mediatori e tolleranza."
        }
      ]
    },
    {
      "family": "Gastroenterologia",
      "tag": "Secrezione acida",
      "quizAvailable": false,
      "checkedAt": "2026-12-03",
      "learningCinema": [
        {
          "id": "GASTRIC_ACID",
          "label": "Confronta recettore H₂ e pompa protonica"
        }
      ],
      "review": "Sintesi didattica selettiva; non revisione clinica indipendente.",
      "id": "omeprazolo",
      "name": "Omeprazolo",
      "chembl": "CHEMBL1503",
      "atc": "A02BC01",
      "subgroup": "Inibitore della pompa protonica",
      "targets": [
        "ATP4A"
      ],
      "learningLinks": [
        {
          "target": "ATP4A",
          "label": "Pompa gastrica H⁺/K⁺-ATPasi"
        }
      ],
      "mechanism": "Profarmaco che, dopo assorbimento e distribuzione, si concentra e si attiva nell’ambiente acido dei canalicoli della cellula parietale. La forma reattiva si lega covalentemente alla pompa, riducendo la secrezione: non neutralizza direttamente l’acido già presente nel lume.",
      "clinical": "Il prodotto Sandoz include reflusso, ulcere peptiche, ulcere associate a FANS e Zollinger–Ellison. Nell’eradicazione di H. pylori è parte di associazioni appropriate, non una terapia antibatterica autonoma.",
      "critical": "Il sollievo non esclude malignità. Fra le avvertenze: ipomagnesemia, carenza di B12 in contesti predisponenti, nefrite tubulointerstiziale e reazioni cutanee gravi. Le associazioni osservazionali dei trattamenti prolungati non dimostrano da sole causalità.",
      "interactions": "Distinguere assorbimento dipendente dal pH e metabolismo CYP2C19. Il prodotto controindica nelfinavir e scoraggia l’associazione con clopidogrel per precauzione; i dati sugli esiti clinici dell’interazione non sono univoci.",
      "learning": {
        "title": "Protetto nello stomaco, attivato vicino alla pompa",
        "body": "Il rivestimento gastroresistente protegge il profarmaco durante il transito nel lume. Dopo l’assorbimento intestinale, il farmaco raggiunge la cellula dal sangue e trova nel canalicolo il contesto per l’attivazione. Protezione iniziale e attivazione successiva non sono una contraddizione: avvengono in sedi e momenti diversi.\n\nL’inibizione covalente della singola pompa può durare oltre la presenza del farmaco nel plasma; la secrezione dell’organo può riprendere con il recupero di pompe funzionali. Omeprazolo ed esomeprazolo non vengono fusi: il secondo è un enantiomero specifico, con identità propria. Le istruzioni sulle capsule e sui granuli restano quelle del singolo prodotto."
      },
      "references": [
        {
          "id": "gastric-omeprazole",
          "supports": "Contesti di impiego, avvertenze e interazioni selezionate."
        },
        {
          "id": "gastric-reading",
          "supports": "Attivazione locale, legame covalente e durata dell’effetto."
        }
      ]
    }
  ]
,
 sources:GASTRIC_SOURCES
};

export const GASTRIC_BATCH={...prepared,drugs:prepared.drugs.filter(d=>d.id==='famotidina')};
import {ESSENTIAL_BATCH} from './elix-essential-batch.js';
export const GASTRIC_TARGET_DRUGS=[...GASTRIC_BATCH.drugs,structuredClone(ESSENTIAL_BATCH.drugs.find(d=>d.id==='omeprazolo'))];
export function expandGastricSummary(editorial){
 const d=editorial.drugs.find(x=>x.id==='omeprazolo');if(!d)throw new Error('Sintesi omeprazolo assente');
 if(d.references.some(r=>r.id==='gastric-omeprazole'))return;
 const extra=prepared.drugs.find(x=>x.id==='omeprazolo');
 d.learning.body+='\n\nApprofondimento del 3 dicembre 2026 · attivazione e bersaglio. '+extra.learning.body+'\n\nContesto UK distinto · Sandoz, capsule gastroresistenti: '+extra.clinical+' '+extra.critical+' '+extra.interactions;
 d.references.push(...extra.references);d.targets=[...new Set([...d.targets,'ATP4A'])];d.learningLinks=[...(d.learningLinks||[]),...extra.learningLinks];d.learningCinema=[...(d.learningCinema||[]),...extra.learningCinema];d.checkedAt='2026-12-03';
}
