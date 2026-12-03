/* Sintesi originale: intervalli e limiti nei registri del lotto. */
export const MICROTUBULE_BATCH={
  "id": "microtubule-dynamics-2026-12-03",
  "checkedAt": "2026-12-03",
  "sources": [
    {
      "id": "mt-vincristine",
      "product": "Vincristina · Hospira UK · SmPC",
      "url": "https://www.medicines.org.uk/emc/product/1501/smpc",
      "section": "4.1, avvertenze selezionate 4.2–4.5, 5.1–5.2, 10; escluse istruzioni di salvataggio",
      "sourceVersion": "Testo 08/2026; emc 12/08/2026",
      "jurisdiction": "UK",
      "checkedAt": "2026-12-03",
      "language": "en"
    },
    {
      "id": "mt-paclitaxel",
      "product": "Paclitaxel convenzionale · Hospira UK · SmPC",
      "url": "https://www.medicines.org.uk/emc/product/3891/smpc",
      "section": "2,4.1, passaggi selezionati 4.2–4.4,5.1,10",
      "sourceVersion": "Testo 02/2026; emc 23/03/2026",
      "jurisdiction": "UK",
      "checkedAt": "2026-12-03",
      "language": "en"
    },
    {
      "id": "mt-abraxane",
      "product": "Abraxane · EMA · informazioni di prodotto",
      "url": "https://www.ema.europa.eu/en/documents/product-information/abraxane-epar-product-information_en.pdf",
      "section": "PDF2:4.1/4.2;PDF7:4.4 ipersensibilità/midollo/neuropatia;PDF17:5.1 meccanismo e trasporto",
      "sourceVersion": "Documento corrente consultato; data di revisione non accertata",
      "jurisdiction": "UE",
      "checkedAt": "2026-12-03",
      "language": "en"
    },
    {
      "id": "mt-jordan",
      "product": "Jordan et al. · PNAS 1993",
      "url": "https://pubmed.ncbi.nlm.nih.gov/8105478/",
      "section": "Solo abstract originale reperito in PMC: HeLa e tubulina bovina in vitro; non studio clinico",
      "sourceVersion": "1993; DOI 10.1073/pnas.90.20.9552",
      "jurisdiction": "Ricerca preclinica",
      "checkedAt": "2026-12-03",
      "language": "en"
    },
    {
      "id": "mt-asco",
      "product": "ASCO · neuropatia da chemioterapia",
      "url": "https://ascopubs.org/doi/10.1200/JCO.20.01399",
      "section": "Solo abstract e raccomandazioni indicizzate; testo integrale non accessibile in questo controllo",
      "sourceVersion": "2020, non aggiornamento 2026; nessuna raccomandazione terapeutica aggiunta",
      "jurisdiction": "Linee guida",
      "checkedAt": "2026-12-03",
      "language": "en"
    },
    {
      "id": "mt-reading",
      "product": "Microtubuli · letture e limiti",
      "url": "./data/microtubule-dynamics-reading.json",
      "section": "Intervalli, edizioni, figure, conflitti ed esclusioni",
      "sourceVersion": "03/12/2026",
      "jurisdiction": "Didattica",
      "checkedAt": "2026-12-03",
      "language": "it"
    }
  ],
  "profiles": [],
  "drugs": [
    {
      "family": "Antineoplastici citotossici",
      "targets": [],
      "quizAvailable": false,
      "tag": "Microtubuli e tessuti",
      "checkedAt": "2026-12-03",
      "review": "Nuova sintesi di identità già presente. Indicazioni selezionate di prodotto UK/UE, non verifica della disponibilità italiana né revisione clinica indipendente.",
      "learningLabs": [
        {
          "id": "microtubule-dynamics",
          "label": "Esplora la dinamica dei microtubuli"
        }
      ],
      "learningChapters": [
        {
          "id": "oncologia-citotossici",
          "label": "Studia citotossici e ciclo cellulare"
        }
      ],
      "id": "paclitaxel",
      "name": "Paclitaxel",
      "aliases": [
        "Taxol",
        "Nab-paclitaxel"
      ],
      "chembl": "CHEMBL428647",
      "atc": [
        "L01CD01"
      ],
      "subgroup": "Taxano · stabilizzazione dei microtubuli",
      "mechanism": "Si lega alla tubulina nei microtubuli e ne favorisce la persistenza: il reticolo perde la capacità di rimodellarsi correttamente. Stabilità e funzione non sono sinonimi.",
      "clinical": "Il prodotto convenzionale UK comprende specifici contesti di carcinoma ovarico, mammario, polmonare non a piccole cellule e sarcoma di Kaposi. Formulazione e contesto terapeutico vanno mantenuti distinti.",
      "critical": "Neuropatia, neutropenia e ipersensibilità sono rischi rilevanti. La formulazione legata all’albumina non elimina il rischio di reazioni gravi e non è automaticamente sostituibile con quella convenzionale.",
      "interactions": "Le associazioni oncologiche richiedono il documento della specifica formulazione e il protocollo: questa scheda non propone schemi o dosi.",
      "learning": {
        "title": "Stabilizzare non significa far funzionare",
        "body": "Un microtubulo deve poter cambiare lunghezza e organizzazione. Il fuso mitotico utilizza questa plasticità per instaurare e correggere i collegamenti con i cromosomi. Rendere persistente il polimero può quindi disturbare la divisione senza dover dissolvere il fuso. L’effetto sulla dinamica può precedere una grande variazione della quantità di microtubuli: il disegno amplifica le differenze per renderle leggibili, senza attribuire loro una concentrazione clinica.\n\nLa tubulina non è un recettore di membrana e non appartiene soltanto alle cellule tumorali. La sua rete partecipa anche al trasporto intracellulare: il secondo pannello collega questo fatto alla vulnerabilità dei neuroni, senza ridurre la neuropatia a un unico meccanismo.\n\nPaclitaxel convenzionale e paclitaxel legato all’albumina condividono il principio attivo, ma non costituiscono prodotti intercambiabili per deduzione. Nel catalogo gli alias possono riferirsi a prodotti differenti: la presente sintesi non aggiunge una nuova identità, né un profilo PK comune a tutte le formulazioni."
      },
      "references": [
        {
          "id": "mt-reading",
          "supports": "Meccanismo e rischi selezionati; formulazioni distinte."
        },
        {
          "id": "mt-paclitaxel",
          "supports": "Meccanismo e rischi selezionati; formulazioni distinte."
        },
        {
          "id": "mt-abraxane",
          "supports": "Meccanismo e rischi selezionati; formulazioni distinte."
        },
        {
          "id": "mt-jordan",
          "supports": "Meccanismo e rischi selezionati; formulazioni distinte."
        }
      ]
    },
    {
      "family": "Antineoplastici citotossici",
      "targets": [],
      "quizAvailable": false,
      "tag": "Microtubuli e tessuti",
      "checkedAt": "2026-12-03",
      "review": "Nuova sintesi di identità già presente. Indicazioni selezionate di prodotto UK/UE, non verifica della disponibilità italiana né revisione clinica indipendente.",
      "learningLabs": [
        {
          "id": "microtubule-dynamics",
          "label": "Esplora la dinamica dei microtubuli"
        }
      ],
      "learningChapters": [
        {
          "id": "oncologia-citotossici",
          "label": "Studia citotossici e ciclo cellulare"
        }
      ],
      "id": "vincristina",
      "name": "Vincristina",
      "aliases": [
        "Vincristine",
        "Vincristina solfato"
      ],
      "chembl": "CHEMBL90555",
      "atc": [
        "L01CA02"
      ],
      "subgroup": "Alcaloide della vinca · assemblaggio e dinamica",
      "mechanism": "Interagisce con la tubulina e ostacola l’assemblaggio e la normale dinamica dei microtubuli. Il fuso può perdere funzionalità senza che tutta la rete cellulare debba scomparire.",
      "clinical": "Il documento UK include leucemie, linfomi e specifici tumori pediatrici, spesso in associazione. Non è una scelta universale per qualunque neoplasia.",
      "critical": "Solo uso endovenoso: la somministrazione intratecale può essere fatale. Neurotossicità periferica e autonomica, incluso ileo paralitico, possono essere importanti anche se la mielosoppressione è relativamente minore rispetto ad altri citotossici.",
      "interactions": "Gli antifungini azolici possono aumentare la neurotossicità e altre reazioni gravi; il documento di prodotto richiede una valutazione specifica dell’associazione.",
      "learning": {
        "title": "Il fuso e l’assone condividono una struttura",
        "body": "La parola antimitotico descrive un effetto importante, ma non identifica un bersaglio esclusivo della mitosi. I microtubuli forniscono anche una rete organizzata per il movimento di componenti intracellulari. Questo aiuta a capire perché una cellula nervosa, pur senza dividersi, possa risentire dell’esposizione. Il laboratorio distingue la funzione del fuso da quella del trasporto: non disegna un neurone che entra in mitosi.\n\nVincristina e vinblastina sono molecole diverse. La loro appartenenza alla vinca non consente di scambiare profili di tossicità o impieghi. Un confronto limitato alla depressione midollare non diventa una graduatoria generale di sicurezza. La nota sulla via endovenosa resta un limite essenziale del prodotto, non un dettaglio deducibile dalla forma della molecola.\n\nLa scheda usa l’identità parent già presente. Il solfato correlato mantiene il proprio record di catalogo: non viene contato come un secondo farmaco didattico. Non sono aggiunti valori PK né istruzioni di preparazione, somministrazione o salvataggio."
      },
      "references": [
        {
          "id": "mt-reading",
          "supports": "Identità, meccanismo e rischi selezionati; nessuna posologia."
        },
        {
          "id": "mt-vincristine",
          "supports": "Identità, meccanismo e rischi selezionati; nessuna posologia."
        }
      ]
    }
  ]
};
