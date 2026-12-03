import {EXPANDED_CHAPTERS} from './elix-expanded-chapters.js';
const prior=EXPANDED_CHAPTERS.find(c=>c.id==='antiepilettici');
export const THEORY_NEURONAL={...prior,...{
  "title": "Antiepilettici: canali NaV, SV2A e reti neuronali",
  "lead": "Lamotrigina, levetiracetam e carbamazepina: dal recupero del canale al rilascio vescicolare.",
  "format": "extended",
  "reviewedAt": "2026-12-03",
  "reviewStatus": "revisione_editoriale_mirata_eseguita_non_validazione_clinica",
  "readingManifest": "./data/neuronal-excitability-reading.json",
  "coverage": "Otto sezioni originali e sei autoverifiche; tre farmaci, due bersagli. Non revisione dell’intera terapia dell’epilessia.",
  "references": [
    {
      "id": "K-NEURONAL",
      "title": "Katzung · IX italiana2014 / XII originale2012",
      "detail": "PDF471–472,475,477–478,483–484 (stampa451–452,455,457–458,463–464). Testo letto; figure24-1 e24-4 viste. Nessuna trascrizione o figura ripubblicata."
    },
    {
      "id": "R-NEURONAL",
      "title": "Rang & Dale · VIII italiana2016 / originale2015",
      "detail": "PDF843–844,849–850: testo letto; pagina844 vista. Farmaci adiacenti fuori perimetro."
    },
    {
      "id": "S-NEURONAL",
      "title": "Loredana Serpe · FarmacoI · slide2025–26",
      "detail": "PDF478–479,485–486,503, numeri interni476–477,483–484,501. Docente dal frontespizio, anno dal nome file. Pagina486 già letta, riutilizzata."
    },
    {
      "id": "C-NEURONAL",
      "title": "Massimo Collino · FarmacoI · slide2025–26",
      "detail": "PDF501, numero interno499, già letta e riutilizzata. Figura controllata nel contesto della trasmissione del dolore; non trasferita in una raccomandazione generale per epilessia."
    },
    {
      "id": "neuronal-lamictal",
      "title": "Lamotrigina · Lamictal compresse",
      "url": "https://www.medicines.org.uk/emc/product/8052/smpc",
      "detail": "4.1, avvio/ripresa4.2,4.3–4.5, meccanismo5.1 · emc19/11/2025; sezioni selezionate consultate03/12/2026"
    },
    {
      "id": "neuronal-keppra",
      "title": "Levetiracetam · Keppra · EMA",
      "url": "https://www.ema.europa.eu/en/documents/product-information/keppra-epar-product-information_en.pdf",
      "detail": "PDF2,5–7,12,14–15; indicazioni, cautele, meccanismo e metabolismo · EPAR: documento aggiornato01/04/2026, consultato03/12/2026"
    },
    {
      "id": "neuronal-nice",
      "title": "NICE NG217 · scelta per tipo di crisi",
      "url": "https://www.nice.org.uk/guidance/ng217/chapter/5-Treating-epileptic-seizures-in-children-young-people-and-adults",
      "detail": "5.1.4,5.2.1–2,5.4.3–5; estratti indicizzati ufficiali · Pagina corrente consultata03/12/2026; non revisione integrale delle evidenze"
    },
    {
      "id": "neuronal-carbamazepine",
      "title": "Carbamazepina · compresse convenzionali USA",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5f9535b1-ff6a-41b3-bbb2-efcf8fbacf4c",
      "detail": "Boxed warning e Clinical Pharmacology · Aggiornamento28/08/2026; passaggi ricontrollati03/12/2026"
    },
    {
      "id": "neuronal-reading",
      "title": "Eccitabilità neuronale · letture e riconciliazione",
      "url": "./data/neuronal-excitability-reading.json",
      "detail": "Intervalli, pagine riutilizzate, figure e conflitti · Katzung, Rang & Dale, Serpe e Collino FarmacoI; lettura circoscritta"
    }
  ],
  "checks": [
    {
      "question": "Un canale chiuso è necessariamente inattivato?",
      "answer": "No. Può essere chiuso ma disponibile; l’inattivazione richiede recupero prima di una nuova apertura."
    },
    {
      "question": "L’uso-dipendenza è la stessa cosa dell’autoinduzione?",
      "answer": "No. La prima riguarda gli stati del canale durante impulsi ripetuti; la seconda modifica il metabolismo nel tempo."
    },
    {
      "question": "Levetiracetam è un agonista GABA-A?",
      "answer": "No. Il collegamento studiato qui è con la proteina vescicolare SV2A."
    },
    {
      "question": "Un bersaglio simile rende due farmaci intercambiabili?",
      "answer": "No. Spettro clinico, esposizione, interazioni e rischi possono differire."
    },
    {
      "question": "La principale idrolisi del levetiracetam dipende dal CYP450?",
      "answer": "No. Il conflitto nella slide503 è corretto usando Katzung e il documento EMA."
    },
    {
      "question": "Il cinema predice una percentuale di crisi evitate?",
      "answer": "No. Le traiettorie e le tracce sono qualitative e non rappresentano esiti clinici."
    }
  ],
  "moleculeLinks": [
    {
      "id": "CHEMBL741",
      "label": "Lamotrigina"
    },
    {
      "id": "CHEMBL1286",
      "label": "Levetiracetam"
    },
    {
      "id": "CHEMBL108",
      "label": "Carbamazepina"
    }
  ]
},sections:[...[
  {
    "id": "neuronal-01",
    "title": "Dalla crisi alla rete: che cosa vogliamo modificare",
    "text": "Una crisi nasce dall’attività anomala di circuiti neuronali; un canale isolato non è un’epilessia in miniatura. I neuroni producono impulsi, li conducono e comunicano attraverso sinapsi. In ciascuna tappa esistono punti farmacologici differenti: disponibilità dei canali, rilascio dei trasmettitori, eccitazione e inibizione postsinaptiche.\n\nPer questo percorso seguiamo due punti: i canali NaV, rappresentati come una famiglia funzionale, e la proteina vescicolare SV2A. Non assegniamo alla famiglia un singolo gene e non la confondiamo con il profilo cardiaco SCN5A già presente nell’atlante. Una stessa molecola può avere più azioni; una spiegazione utile non deve trasformare il bersaglio scelto nel solo responsabile di tutti gli effetti.\n\nIl controllo delle crisi è distinto dalla correzione della causa sottostante. Lo schema permette di localizzare un intervento, ma non stabilisce quale farmaco usare in una persona né se quella rete risponderà.",
    "refs": [
      "K-NEURONAL",
      "R-NEURONAL"
    ],
    "neuronalCinema": true
  },
  {
    "id": "neuronal-02",
    "title": "Tre stati del canale, una disponibilità che cambia",
    "text": "Un canale del sodio a riposo può essere chiuso ma disponibile. La depolarizzazione ne favorisce l’apertura: la corrente entrante contribuisce alla fase ascendente del potenziale d’azione. Segue l’inattivazione, durante la quale il canale non può semplicemente riaprirsi allo stesso modo. Il ritorno a condizioni favorevoli consente il recupero della disponibilità.\n\nChiuso e inattivato descrivono dunque stati diversi. Nel cinema sono separati in tre riquadri; la freccia di recupero completa il ciclo. Il disegno non pretende di rappresentare la geometria atomica del poro o tutte le transizioni della proteina. Anche la differenza tra inattivazione rapida e lenta richiede cautela: qui non si generalizza il comportamento della lacosamide a quello di tutti i bloccanti.\n\nLa domanda utile è quanti canali tornino disponibili prima dell’impulso successivo. Non occorre abolire ogni corrente per limitare una scarica ripetuta; allo stesso tempo, una preferenza per determinate condizioni non equivale a selettività assoluta per il tessuto malato.",
    "refs": [
      "R-NEURONAL",
      "K-NEURONAL",
      "C-NEURONAL"
    ],
    "neuronalCinema": true
  },
  {
    "id": "neuronal-03",
    "title": "Uso-dipendenza: perché contano anche gli impulsi precedenti",
    "text": "Carbamazepina e lamotrigina sono esempi di farmaci che limitano la scarica ripetitiva attraverso un’azione dipendente dallo stato e dall’uso dei canali NaV. Quando gli impulsi sono ravvicinati, il canale attraversa ripetutamente stati favorevoli al blocco e dispone di meno tempo per recuperare. Nel confronto didattico, il recupero ritardato pesa quindi di più durante una sequenza intensa che durante impulsi ben distanziati.\n\nCambia il ritmo nel cinema mantenendo lo stesso farmaco. Il confronto non aggiunge una dose e non calcola una concentrazione: mostra il motivo per cui una sequenza di attivazioni può modificare la risposta. La traccia è uno schema originale senza scale fisiologiche, non una registrazione sperimentale né un EEG.\n\nL’uso-dipendenza non deve essere confusa con tolleranza, accumulo plasmatico o autoinduzione. Questi ultimi riguardano altri processi e altre scale temporali. Il canale può recuperare tra impulsi mentre il metabolismo del farmaco cambia nel corso del trattamento.",
    "refs": [
      "K-NEURONAL",
      "R-NEURONAL",
      "C-NEURONAL"
    ],
    "neuronalCinema": true
  },
  {
    "id": "neuronal-04",
    "title": "SV2A: passare dalla membrana eccitabile alla vescicola",
    "text": "Una vescicola sinaptica contiene neurotrasmettitore e partecipa a un ciclo di preparazione, rilascio e recupero. SV2A è una proteina della sua membrana; levetiracetam interagisce con questo sistema. La posizione è diversa da quella di un canale NaV della membrana neuronale e da quella di un recettore postsinaptico GABA-A.\n\nIl riconoscimento del bersaglio non descrive da solo ogni dettaglio dell’effetto sulla rete. Anche il documento EMA mantiene aperta la spiegazione completa del meccanismo. Per questo l’animazione rende evidente il legame al compartimento vescicolare ma non trasforma SV2A in una serratura che impedisce sempre la fusione, né assegna una percentuale di rilascio soppressa.\n\nLa scena mostra un terminale semplificato, non tutte le sinapsi cerebrali. Le informazioni su glutammato e GABA nei libri ricordano che la fisiologia della rete comprende trasmissioni eccitatorie e inibitorie: ridurre tutto a “meno glutammato uguale guarigione” perderebbe questa distinzione.",
    "refs": [
      "K-NEURONAL",
      "R-NEURONAL",
      "neuronal-keppra"
    ],
    "neuronalCinema": true
  },
  {
    "id": "neuronal-05",
    "title": "Tre farmaci, due confronti che non vanno sovrapposti",
    "text": "Lamotrigina e carbamazepina condividono una spiegazione basata sui NaV, ma differiscono per spettro di utilizzo, metabolismo e rischi. Levetiracetam introduce il confronto con SV2A. La classificazione per bersaglio aiuta a ricordare dove si interviene; non dimostra equivalenza terapeutica tra molecole con un bersaglio simile, né superiorità di un meccanismo sull’altro.\n\nNelle crisi focali NICE considera lamotrigina o levetiracetam come prime opzioni di monoterapia e carbamazepina tra quelle successive. È una raccomandazione britannica contestualizzata, non un’autorizzazione italiana. La stessa fonte segnala che carbamazepina può peggiorare assenze e mioclonie e che lamotrigina può talvolta aggravare le mioclonie. Questo corregge una lettura troppo generale di “ampio spettro”.\n\nAnche monoterapia, aggiunta, età e formulazione restano distinte. La voce storica “parziale” delle fonti è collegata qui alle crisi focali, senza riscrivere retroattivamente la terminologia dei documenti. Le indicazioni precise sono rinviate alle schede e alle fonti versionate.",
    "refs": [
      "S-NEURONAL",
      "K-NEURONAL",
      "neuronal-nice",
      "neuronal-keppra"
    ],
    "neuronalCinema": false
  },
  {
    "id": "neuronal-06",
    "title": "Esposizione: il bersaglio non sostituisce la farmacocinetica",
    "text": "La carbamazepina può accelerare il proprio metabolismo e influenzare quello di altri farmaci. Il profilo già presente nell’atlante distingue la fase iniziale da quella successiva: conserva valori, formulazione e fonte, senza sostituirli con numeri dei libri riferiti a contesti diversi.\n\nLa lamotrigina è un esempio utile di esposizione dipendente dalle associazioni. Valproato e induttori enzimatici modificano la sua glucuronidazione in direzioni diverse; anche estrogeni e loro sospensione possono cambiare i livelli. Non basta quindi trasferire una dose da una combinazione a un’altra.\n\nPer levetiracetam la slide503 di Serpe attribuisce il metabolismo al CYP450. Il confronto con Katzung e con il documento EMA mostra invece che la principale via metabolica è un’idrolisi non sostenuta dalle isoforme epatiche del CYP450; l’eliminazione renale è rilevante. Il testo della slide è conservato come conflitto di fonte, non riprodotto come fatto. “Poche interazioni enzimatiche” non significa “nessuna interazione”.",
    "refs": [
      "K-NEURONAL",
      "S-NEURONAL",
      "neuronal-keppra",
      "neuronal-lamictal"
    ],
    "neuronalCinema": false
  },
  {
    "id": "neuronal-07",
    "title": "Sicurezza: distinguere effetto sul circuito e rischio individuale",
    "text": "Limitare la scarica ripetitiva non isola il farmaco dai neuroni coinvolti nelle funzioni normali. Sonnolenza, vertigini, diplopia o difficoltà di coordinazione possono essere coerenti con effetti sul sistema nervoso, ma non spiegano tutte le reazioni avverse. Le reazioni di ipersensibilità e le discrasie ematiche appartengono a problemi diversi, che non si possono dedurre dall’animazione.\n\nPer lamotrigina la gradualità di avvio e ripresa è parte della sicurezza; per carbamazepina restano centrali le cautele ematologiche, cutanee e farmacogenetiche già documentate. Con levetiracetam è importante osservare umore e comportamento oltre alla sonnolenza e alla funzione renale. Il modello non include queste dimensioni in un punteggio di rischio.\n\nLe fonti didattiche contengono percentuali e confronti in gravidanza di epoche differenti. Non vengono riciclati come una graduatoria attuale di sicurezza: la pianificazione richiede una valutazione specialistica della terapia e del rischio di crisi. L’app non propone sospensioni, sostituzioni o modifiche autonome.",
    "refs": [
      "S-NEURONAL",
      "K-NEURONAL",
      "neuronal-lamictal",
      "neuronal-keppra",
      "neuronal-carbamazepine"
    ],
    "neuronalCinema": false
  },
  {
    "id": "neuronal-08",
    "title": "Leggere il modello e riconoscere ciò che manca",
    "text": "Il percorso collega tre schede farmacologiche, due profili funzionali e un confronto interattivo. Per studiarlo, localizza prima il bersaglio, poi descrivi la transizione modificata e infine separa il fenomeno molecolare dalla decisione clinica. Se passi da carbamazepina a levetiracetam, cambia il compartimento; se passi da impulsi distanziati a ravvicinati, cambi una condizione del circuito e non la dose.\n\nI tracciati non hanno unità di tempo, ampiezza o frequenza e non devono essere interpretati come dati misurati. La rappresentazione di SV2A segnala un punto di modulazione, non una legge quantitativa del rilascio. Il controllo delle crisi e la tollerabilità non vengono calcolati.\n\nSono stati riconciliati intervalli specifici di due libri e delle slide di FarmacoI. Le sbobine e l’intero corso non sono dichiarati letti; gli altri antiepilettici, le sindromi pediatriche e la gestione dello stato epilettico restano fuori da questo approfondimento. Le quattro sezioni introduttive precedenti rimangono disponibili alla fine del capitolo.",
    "refs": [
      "neuronal-reading"
    ],
    "neuronalCinema": true
  }
],...prior.sections],drugs:[...new Set([...prior.drugs,'lamotrigina','levetiracetam','carbamazepina'])],targets:[...new Set([...prior.targets,'NAV_NEURONAL','SV2A'])]};
