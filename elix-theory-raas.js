import {EXPANDED_CHAPTERS} from './elix-expanded-chapters.js';
const prior=EXPANDED_CHAPTERS.find(c=>c.id==='ipertensione');
export const THEORY_RAAS={...prior,...{
  "title": "Ipertensione: ACE, AT1 e bradichinina",
  "lead": "Quattro farmaci e due punti d’intervento: collega vasocostrizione, aldosterone, rene e chinine.",
  "format": "extended",
  "reviewedAt": "2026-12-03",
  "reviewStatus": "revisione_editoriale_mirata_eseguita_non_validazione_clinica",
  "readingManifest": "./data/raas-kinins-reading.json",
  "coverage": "Otto sezioni e sei autoverifiche sul RAAS; non revisione completa della terapia antipertensiva.",
  "references": [
    {
      "id": "K-RAAS",
      "title": "Katzung · IX italiana2014 / XII originale2012",
      "detail": "PDF226–228, stampa206–208. Testo letto; figura11-5 controllata, non riprodotta."
    },
    {
      "id": "R-RAAS",
      "title": "Rang & Dale · VIII italiana2016 / originale2015",
      "detail": "PDF436–438. Testo letto; figure22.7–22.8 controllate, non riprodotte."
    },
    {
      "id": "C-RAAS",
      "title": "Massimo Collino · FarmacoII · slide2025–26",
      "detail": "PDF31–44: pagina34 duplicato testuale di32;41 figura senza testo estraibile. Anno dal nome file; docente dal frontespizio. Controllo visivo31,38,40,41."
    },
    {
      "id": "F-RAAS",
      "title": "Massimo Collino · FarmacoII · lezione3 del31/10/2025",
      "detail": "Sbobina aggregata PDF60–63, pagine interne11–14; metadati dal frontespizio PDF50. Nessuna lettura dell’intera lezione dichiarata."
    },
    {
      "id": "raas-captopril",
      "title": "Captopril · soluzione orale 5 mg/5 mL · Martindale",
      "url": "https://www.medicines.org.uk/emc/product/5249/smpc",
      "detail": "4.1; cambio formulazione 4.2; cautele selezionate 4.3–4.6 · emc 22/09/2026"
    },
    {
      "id": "raas-lisinopril",
      "title": "Lisinopril · compresse 20 mg · Milpharm",
      "url": "https://www.medicines.org.uk/emc/product/7144/smpc",
      "detail": "4.1; cautele selezionate 4.3–4.6;5.1 e metabolismo5.2 · Testo 06/11/2026; emc 12/11/2026"
    },
    {
      "id": "raas-esc",
      "title": "ESC 2024 · ipertensione",
      "url": "https://academic.oup.com/eurheartj/article/45/38/3912/7741010",
      "detail": "Estratto ufficiale indicizzato: classi iniziali e combinazioni · 2024; estratto consultato 03/12/2026, non intera linea guida"
    },
    {
      "id": "raas-reading",
      "title": "RAAS e chinine · letture e riconciliazione",
      "url": "./data/raas-kinins-reading.json",
      "detail": "Libri, slide, sbobina, conflitti e lacune · Intervalli circoscritti; nessuna revisione clinica indipendente"
    }
  ],
  "checks": [
    {
      "question": "Un ACE-inibitore occupa AT1?",
      "answer": "No. Riduce la produzione del ligando attraverso ACE; un sartano agisce invece sul recettore."
    },
    {
      "question": "Angiotensina II già presente deve ancora passare da ACE?",
      "answer": "No. Per questo il confronto localizza il blocco a monte o a valle."
    },
    {
      "question": "Lisinopril diidrato è un profarmaco?",
      "answer": "No. Idratazione del cristallo e conversione metabolica sono processi diversi."
    },
    {
      "question": "Tosse e iperkaliemia dipendono dallo stesso ramo?",
      "answer": "No. Chinine e aldosterone/escrezione renale spiegano aspetti diversi."
    },
    {
      "question": "La nefroprotezione esclude problemi renali acuti?",
      "answer": "No. Perfusione, volume e dipendenza dal tono efferente modificano il rischio."
    },
    {
      "question": "Preservare AT2 dimostra che un sartano è sempre migliore?",
      "answer": "No. Un’ipotesi meccanicistica non sostituisce evidenze cliniche e contesto."
    }
  ],
  "moleculeLinks": [
    {
      "id": "CHEMBL1560",
      "label": "Captopril"
    },
    {
      "id": "CHEMBL419213",
      "label": "Lisinopril"
    },
    {
      "id": "CHEMBL1168",
      "label": "Ramipril"
    },
    {
      "id": "CHEMBL191",
      "label": "Losartan"
    }
  ]
},sections:[...[
  {
    "id": "raas-01",
    "title": "Una cascata, più punti di intervento",
    "text": "Il sistema renina–angiotensina–aldosterone collega la percezione di una perfusione insufficiente alle risposte vascolari e renali. La renina scinde l’angiotensinogeno producendo angiotensina I; ACE contribuisce alla formazione di angiotensina II. Non sono due nomi dello stesso enzima, né due reazioni intercambiabili.\n\nL’angiotensina II è un messaggero che incontra recettori: AT1 partecipa alla contrazione vascolare, alla secrezione di aldosterone e a risposte trofiche. Il risultato dipende dal tessuto e dalla durata dello stimolo. Dire “il RAAS alza la pressione” è un riassunto utile, ma nasconde passaggi differenti su resistenza periferica, bilancio del sodio e adattamento strutturale.\n\nLa pressione è una variabile dell’intero organismo. Il cinema segue una via selezionata e non assegna un valore pressorio a ciascuna freccia. Un sistema neuro-ormonale compensatorio può sostenere la perfusione in un contesto e contribuire al danno cronico in un altro: il significato clinico non deriva dal solo segno della freccia.",
    "refs": [
      "K-RAAS",
      "R-RAAS",
      "C-RAAS",
      "F-RAAS"
    ],
    "raasCinema": true
  },
  {
    "id": "raas-02",
    "title": "ACE: sintetizzare un segnale e degradarne un altro",
    "text": "ACE è una peptidasi, non un recettore dell’angiotensina. L’enzima promuove la conversione di angiotensina I in angiotensina II e partecipa alla degradazione della bradichinina. Quando viene inibito, si modifica quindi sia la produzione di un segnale sia la rimozione di un altro.\n\nI due effetti vanno letti separatamente. Meno angiotensina II prodotta attraverso ACE significa minore stimolazione dei suoi recettori; una degradazione più lenta della bradichinina può aumentarne la persistenza locale. Le chinine partecipano a vasodilatazione, permeabilità e stimolazione sensoriale. Il contributo preciso ai benefici terapeutici non è ricavabile da una figura e il documento del lisinopril lo mantiene incerto.\n\nACE non è ACE2: la somiglianza del nome non autorizza a trasferire substrati o azioni farmacologiche da un enzima all’altro. Inoltre, esistono vie di formazione dell’angiotensina II indipendenti da ACE. Nel modello l’inibizione è illustrata come riduzione di un percorso, senza pretendere di eliminare ogni molecola di angiotensina II dall’organismo.",
    "refs": [
      "K-RAAS",
      "R-RAAS",
      "C-RAAS",
      "F-RAAS"
    ],
    "raasCinema": true
  },
  {
    "id": "raas-03",
    "title": "Captopril, lisinopril e ramipril: riconoscere la specie attiva",
    "text": "Captopril e lisinopril incontrano ACE come farmaci già attivi. Ramipril è invece un profarmaco: la sua conversione in ramiprilato precede l’interazione farmacologica qui rappresentata. Il suffisso simile e la stessa classe non cancellano questa differenza.\n\nUn profarmaco cambia struttura per generare una specie attiva. Una forma idrata contiene acqua nella struttura del cristallo: non è per questo un profarmaco. Lisinopril diidrato e anidro sono forme collegate alla stessa sostanza attiva, non due meccanismi farmacologici diversi. I valori del medicinale vanno letti nella forma e nella convenzione di espressione dichiarate dalla fonte.\n\nEmivite, biodisponibilità e frequenze di somministrazione richiedono un preciso contesto di prodotto. Le tabelle possono riferirsi al parent, a un metabolita o a fasi diverse della curva. Per ramipril va quindi distinto il profarmaco dal ramiprilato, mentre captopril conserva impieghi autorizzati nell’ipertensione nonostante la durata più breve. Durata d’azione e indicazione rispondono a domande diverse.",
    "refs": [
      "K-RAAS",
      "R-RAAS",
      "C-RAAS",
      "F-RAAS"
    ],
    "raasCinema": true
  },
  {
    "id": "raas-04",
    "title": "AT1: bloccare la risposta senza bloccare la produzione",
    "text": "Un sartano come losartan interviene sul recettore AT1. Angiotensina II può essere prodotta e circolare, ma il suo accesso funzionale a quel bersaglio è ostacolato. Il ramo Gq/11–PLC–IP3/DAG aiuta a collegare il recettore a calcio e contrazione; non esaurisce tutte le risposte intracellulari di AT1. Il precedente cinema del recettore rimane disponibile per approfondirlo.\n\nPoiché ACE non è direttamente inibito dal sartano, la sua attività sulle chinine resta distinta dal blocco recettoriale. Anche la segnalazione attraverso AT2 è distinta da quella attraverso AT1. Il modello non somma i due recettori in un punteggio di efficacia né trasforma la possibilità di attivare AT2 in una dimostrazione di superiorità terapeutica.\n\nLa scelta fra classi richiede risultati clinici e contesto, oltre al meccanismo. Le indicazioni si sovrappongono in parte ma non rendono equivalenti tutti i farmaci, le formulazioni e le popolazioni. I dati sul metabolita attivo del losartan restano nella scheda farmacologica, senza essere sostituiti da una simulazione di occupazione recettoriale.",
    "refs": [
      "K-RAAS",
      "R-RAAS",
      "C-RAAS",
      "F-RAAS"
    ],
    "raasCinema": true
  },
  {
    "id": "raas-05",
    "title": "L’esperimento mentale: cambiare il punto d’ingresso",
    "text": "Se il segnale parte da angiotensina I, l’inibizione di ACE riduce la formazione di angiotensina II attraverso quel passaggio. Se invece immaginiamo di fornire angiotensina II già formata, quel tratto della cascata viene superato. Un ACE-inibitore non è per questo diventato un antagonista di AT1: il recettore può ancora rispondere al ligando disponibile.\n\nUn antagonista di AT1 agisce a valle e ostacola quella risposta anche quando il ligando è già presente. Questa differenza permette di localizzare il punto d’intervento. Il confronto dei libri usa esperimenti farmacologici; il cinema propone una rappresentazione originale qualitativa, senza riprodurne dati, dosi o figure.\n\nProva entrambe le origini del segnale mantenendo lo stesso farmaco. Osserva separatamente produzione del ligando, disponibilità del recettore e destino della bradichinina. “Angiotensina II già presente” non è un invito a somministrarla né una simulazione di trattamento: serve a verificare se hai distinto enzima e recettore.",
    "refs": [
      "K-RAAS",
      "R-RAAS",
      "C-RAAS",
      "F-RAAS"
    ],
    "raasCinema": true
  },
  {
    "id": "raas-06",
    "title": "Il rene: protezione cronica e fragilità emodinamica",
    "text": "La filtrazione glomerulare dipende anche dalle resistenze a monte e a valle dei capillari. L’angiotensina II può sostenere la pressione intraglomerulare attraverso il tono dell’arteriola efferente. Ridurre questa componente può diminuire la pressione all’interno del glomerulo e la perdita di proteine in contesti appropriati.\n\nLo stesso passaggio spiega perché un beneficio renale nel lungo periodo possa coesistere con una riduzione iniziale della filtrazione o con un rischio di danno acuto quando la perfusione è precaria. Stenosi delle arterie renali, deplezione di volume e altre condizioni cambiano la dipendenza da questo meccanismo compensatorio. “Nefroprotettivo” non significa innocuo per il rene in ogni situazione.\n\nL’aldosterone favorisce il riassorbimento di sodio e contribuisce all’escrezione di potassio nel nefrone distale. Ridurne la secrezione può favorire iperkaliemia, soprattutto con funzione renale compromessa o farmaci concomitanti. Il problema può comparire anche quando il potassio iniziale è normale: il valore di partenza non esclude un cambiamento dopo l’intervento farmacologico. Il cinema non calcola filtrato, potassiemia o diuresi.",
    "refs": [
      "K-RAAS",
      "R-RAAS",
      "C-RAAS",
      "F-RAAS"
    ],
    "raasCinema": false
  },
  {
    "id": "raas-07",
    "title": "Tosse e angioedema non sono il ramo dell’aldosterone",
    "text": "La tosse secca associata agli ACE-inibitori si collega alla ridotta degradazione di mediatori come la bradichinina. L’angioedema è un problema distinto e può coinvolgere le vie aeree: non va ridotto a una tosse più intensa. La spiegazione attraverso le chinine è diversa da quella dell’iperkaliemia attraverso aldosterone ed escrezione renale.\n\nI sartani non inibiscono direttamente la degradazione della bradichinina tramite ACE. Una tosse meno frequente non equivale però a rischio nullo di tosse o angioedema; la distinzione riguarda la frequenza e il meccanismo, senza autorizzare affermazioni di sicurezza assoluta. Una classe non diventa priva di effetti avversi solo perché evita un ramo del meccanismo.\n\nLe fonti correnti distinguono inoltre gravidanza, pianificazione e periodo riproduttivo: una controindicazione nel secondo e terzo trimestre non rende appropriato iniziare un ACE-inibitore nel primo. Il primo trimestre è indicato come non raccomandato, mentre l’affermazione didattica di teratogenicità certa e universale va ridimensionata. La pianificazione terapeutica richiede valutazione clinica, non esclusione automatica di tutte le persone in età fertile.",
    "refs": [
      "K-RAAS",
      "R-RAAS",
      "C-RAAS",
      "F-RAAS",
      "raas-lisinopril"
    ],
    "raasCinema": false
  },
  {
    "id": "raas-08",
    "title": "Combinare vie diverse e leggere le fonti",
    "text": "Le linee guida ESC 2024 includono ACE-inibitori, sartani, calcio-antagonisti diidropiridinici e diuretici tiazidici o simili fra le classi iniziali. Le combinazioni possono agire su componenti diverse della regolazione pressoria. La combinazione di due bloccanti del sistema renina–angiotensina non è invece raccomandata per trattare l’ipertensione.\n\nPiù blocco della stessa cascata non implica automaticamente più beneficio: ipotensione, iperkaliemia e peggioramento della funzione renale possono aumentare. Anche le associazioni con FANS, litio o farmaci che trattengono potassio devono essere considerate nel loro contesto. L’app non costruisce uno schema posologico dalla somma degli effetti del cinema.\n\nPer studiare una combinazione, chiediti quali passaggi modifica, quale risposta compensatoria può attivarsi e quali rischi possono sommarsi. Il meccanismo orienta queste domande; indicazioni e decisioni terapeutiche richiedono dati clinici e documenti di prodotto. Le sezioni seguenti collegano il RAAS agli altri determinanti della pressione e alle principali classi antipertensive.",
    "refs": [
      "K-RAAS",
      "R-RAAS",
      "C-RAAS",
      "F-RAAS",
      "raas-esc"
    ],
    "raasCinema": false
  }
],...prior.sections]};
