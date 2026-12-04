/* Original synthesis; one existing identity and one product context. */
export const GABA_BATCH={
  "id": "gaba-hypnotics-2026-12-04",
  "checkedAt": "2026-12-04",
  "sources": [
    {
      "id": "gaba-zolpidem-uk",
      "product": "Zolpidem Tartrate 5 mg · Zentiva · compresse convenzionali",
      "url": "https://www.medicines.org.uk/emc/product/3976/smpc",
      "section": "1–3,4.1–4.7; passaggi4.8–4.9;5.1–5.2;10",
      "sourceVersion": "SmPC 21/11/2025; emc 26/11/2025",
      "jurisdiction": "Regno Unito",
      "checkedAt": "2026-12-04",
      "language": "en"
    },
    {
      "id": "gaba-ambien-us",
      "product": "Ambien · compresse orali · Cosette",
      "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=747949c5-2c91-4909-8a07-71b6826f8e97",
      "section": "Highlights,1–4,5.1–5.2,12.1–12.2; passaggi9.3 e10.2",
      "sourceVersion": "Label revisionata 08/2024; non formulazione CR",
      "jurisdiction": "USA",
      "checkedAt": "2026-12-04",
      "language": "en"
    },
    {
      "id": "gaba-fda-bzd",
      "product": "FDA · boxed warning benzodiazepine",
      "url": "https://www.fda.gov/drugs/drug-safety-and-availability/fda-requiring-boxed-warning-updated-improve-safe-use-benzodiazepine-drug-class",
      "section": "Comunicazione e passaggi per pazienti/professionisti; non bibliografia completa",
      "sourceVersion": "23/09/2020; ricontrollata 04/12/2026, non nuova notizia",
      "jurisdiction": "USA · comunicazione di sicurezza",
      "checkedAt": "2026-12-04",
      "language": "en"
    },
    {
      "id": "gaba-fda-sleep",
      "product": "FDA · comportamenti complessi nel sonno",
      "url": "https://www.fda.gov/safety/medical-product-safety-information/certain-prescription-insomnia-medicines-new-boxed-warning-due-risk-serious-injuries-caused",
      "section": "Avviso principale e raccomandazioni",
      "sourceVersion": "30/04/2019; ricontrollato 04/12/2026, non nuova notizia",
      "jurisdiction": "USA · comunicazione di sicurezza",
      "checkedAt": "2026-12-04",
      "language": "en"
    },
    {
      "id": "gaba-nice",
      "product": "NICE TA922 · contesto dell’insonnia persistente",
      "url": "https://www.nice.org.uk/guidance/ta922/chapter/3-Committee-discussion",
      "section": "3.2: contenuto ufficiale indicizzato; accesso diretto HTML/PDF non riuscito",
      "sourceVersion": "18/10/2023; consultazione circoscritta 04/12/2026",
      "jurisdiction": "Regno Unito · linea guida",
      "checkedAt": "2026-12-04",
      "language": "en"
    },
    {
      "id": "gaba-flumazenil",
      "product": "Flumazenil hameln · soluzione per iniezione/infusione",
      "url": "https://www.medicines.org.uk/emc/product/6300/smpc",
      "section": "Passaggi4.4–4.5,5.1 e10",
      "sourceVersion": "Revisione 02/09/2022; ricontrollata 04/12/2026",
      "jurisdiction": "Regno Unito",
      "checkedAt": "2026-12-04",
      "language": "en"
    },
    {
      "id": "gaba-reading",
      "product": "GABA e ipnotici · intervalli e conflitti",
      "url": "./data/gaba-hypnotics-reading.json",
      "section": "Katzung, Rang e slide Serpe I; inventari e limiti distinti",
      "sourceVersion": "Registro04/12/2026",
      "jurisdiction": "Didattica",
      "checkedAt": "2026-12-04",
      "language": "it"
    }
  ],
  "drugs": [
    {
      "id": "zolpidem",
      "name": "Zolpidem",
      "chembl": "CHEMBL911",
      "aliases": [
        "Zolpidem tartrato"
      ],
      "atc": [
        "N05CF02"
      ],
      "family": "Ipnotici non benzodiazepinici",
      "subgroup": "Imidazopiridina · modulatore positivo GABA-A",
      "targets": [
        "GABAA"
      ],
      "quizAvailable": false,
      "tag": "GABA e sonno",
      "checkedAt": "2026-12-04",
      "mechanism": "Potenzia GABA-A attraverso il sito benzodiazepinico, con preferenza per recettori contenenti α1 rispetto ad α2/α3. Non sostituisce il GABA e la preferenza non è esclusività.",
      "clinical": "Zentiva UK, compresse convenzionali: trattamento breve dell’insonnia adulta grave e invalidante o causa di forte disagio. Non conferma disponibilità o indicazioni italiane.",
      "critical": "Possibili amnesia, compromissione psicomotoria il giorno successivo e comportamenti complessi nel sonno, anche gravi. Dipendenza, astinenza e insonnia di rimbalzo non sono escluse dalla breve emivita.",
      "interactions": "Alcol, oppioidi e altri depressori centrali aumentano i rischi. Inibitori o induttori del metabolismo possono modificare l’esposizione: verificare la singola associazione.",
      "review": "Sintesi didattica selettiva; contesto UK distinto dal confronto di sicurezza USA. Nessuna posologia proposta; non revisione clinica indipendente.",
      "learning": {
        "title": "Una struttura diversa può incontrare lo stesso sito",
        "body": "Zolpidem è un’imidazopiridina, non una benzodiazepina dal punto di vista chimico. La classificazione strutturale e il sito di azione rispondono però a domande diverse: nel laboratorio entrambi i modulatori incontrano il sito BZD.\n\nScegli zolpidem, poi togli il GABA. Il modello non apre il canale: il modulatore facilita un segnale già disponibile. Aggiungi flumazenil per osservare la perdita del potenziamento senza tappare il poro. Sono condizioni qualitative, non una proposta di associazione o trattamento dell’intossicazione.\n\nLa scheda PK distingue il composto parent dai suoi metaboliti e la compressa convenzionale dalle altre formulazioni. Una stessa identità di catalogo non autorizza a riutilizzare i valori di un prodotto per tutti i prodotti che portano lo stesso nome."
      },
      "learningLinks": [
        {
          "target": "GABAA",
          "label": "Prova zolpidem e flumazenil nel GABA-A"
        }
      ],
      "learningChapters": [
        {
          "id": "benzodiazepine",
          "label": "GABA, sonno e sedativo-ipnotici"
        }
      ],
      "references": [
        {
          "id": "gaba-zolpidem-uk",
          "supports": "Indicazione e PK del prodotto UK."
        },
        {
          "id": "gaba-ambien-us",
          "supports": "PAM, preferenza α1 e avvertenze selezionate."
        },
        {
          "id": "gaba-fda-sleep",
          "supports": "Rischi dei comportamenti complessi nel sonno."
        },
        {
          "id": "gaba-reading",
          "supports": "Meccanismo e confronto didattico."
        }
      ]
    }
  ],
  "profiles": [
    {
      "id": "zolpidem-tablets-uk",
      "title": "Zolpidem · compresse convenzionali UK",
      "applicableMoleculeIds": [
        "CHEMBL911",
        "CHEMBL3989820"
      ],
      "formulation": "Zentiva 5 mg di zolpidem tartrato; non rilascio prolungato, spray o sublinguale",
      "route": "Orale",
      "population": "Adulti, dati generali SmPC; esposizione maggiore in anziani e disfunzione epatica.",
      "sourceIds": [
        "gaba-zolpidem-uk"
      ],
      "reviewStatus": "source-checked",
      "checkedAt": "2026-12-04",
      "scopeNote": "Un solo contesto di prodotto, collegato al parent e al sale già presenti. Non trasferire ad altre presentazioni.",
      "metrics": {
        "halfLife": {
          "summary": "Media 2,4 h; intervallo 0,7–3,5 h",
          "detail": "",
          "substance": "Zolpidem",
          "measurementType": "Emivita di eliminazione",
          "values": [
            {
              "value": 2.4,
              "unit": "h",
              "statistic": "mean"
            },
            {
              "range": [
                0.7,
                3.5
              ],
              "unit": "h"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "gaba-zolpidem-uk"
          ],
          "context": "Compresse convenzionali Zentiva UK; dati generali adulti, non previsione individuale."
        },
        "bioavailability": {
          "summary": "70%",
          "detail": "Picco plasmatico 0,5–3 h; distinto dall’emivita.",
          "substance": "Zolpidem",
          "measurementType": "Biodisponibilità orale",
          "values": [
            {
              "value": 70,
              "unit": "%"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "gaba-zolpidem-uk"
          ],
          "context": "Compresse convenzionali Zentiva UK; dati generali adulti, non previsione individuale."
        },
        "proteinBinding": {
          "summary": "92,5% ±0,1%",
          "detail": "",
          "substance": "Zolpidem",
          "measurementType": "Legame plasmatico",
          "values": [
            {
              "value": 92.5,
              "unit": "%"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "gaba-zolpidem-uk"
          ],
          "context": "Compresse convenzionali Zentiva UK; dati generali adulti, non previsione individuale."
        },
        "metabolism": {
          "summary": "Epatico: soprattutto CYP3A4; contributo CYP1A2",
          "detail": "",
          "substance": "Zolpidem",
          "measurementType": "Biotrasformazione",
          "values": [],
          "dataStatus": "documented",
          "sourceIds": [
            "gaba-zolpidem-uk"
          ],
          "context": "Compresse convenzionali Zentiva UK; dati generali adulti, non previsione individuale."
        },
        "metabolites": {
          "summary": "Farmacologicamente inattivi",
          "detail": "",
          "substance": "Metaboliti dello zolpidem",
          "measurementType": "Attività farmacologica",
          "values": [],
          "dataStatus": "documented",
          "sourceIds": [
            "gaba-zolpidem-uk"
          ],
          "context": "Compresse convenzionali Zentiva UK; dati generali adulti, non previsione individuale."
        },
        "excretion": {
          "summary": "Urine 56%; feci 37%",
          "detail": "Non sono percentuali di zolpidem immodificato. Zolpidem non è dializzabile.",
          "substance": "Metaboliti dello zolpidem",
          "measurementType": "Escrezione dei metaboliti",
          "values": [
            {
              "value": 56,
              "unit": "%",
              "route": "urine"
            },
            {
              "value": 37,
              "unit": "%",
              "route": "feci"
            }
          ],
          "dataStatus": "documented",
          "sourceIds": [
            "gaba-zolpidem-uk"
          ],
          "context": "Compresse convenzionali Zentiva UK; dati generali adulti, non previsione individuale."
        }
      }
    }
  ]
};
