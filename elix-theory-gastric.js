import {EXPANDED_CHAPTERS} from './elix-expanded-chapters.js';
const previous=EXPANDED_CHAPTERS.find(c=>c.id==='acidita-gastrica');
const sections=[
  {
    "id": "gastric-01",
    "title": "Prima della terapia: distinguere cellula, canalicolo e lume",
    "text": "La cellula parietale è una cellula epiteliale polarizzata. Un versante riceve segnali dal tessuto e dal sangue; l’altro comunica con i canalicoli secretori e con il lume gastrico. L’acido viene secreto verso questo spazio, non riversato indiscriminatamente nel citoplasma. Localizzare le membrane permette di capire perché un recettore basolaterale e una pompa canalicolare possano concorrere alla stessa funzione senza essere la stessa proteina.\n\nLa H⁺/K⁺-ATPasi usa energia per trasferire protoni verso il canalicolo e potassio in direzione opposta. Canali e vie di riciclo del potassio, movimento del cloro e gestione del bicarbonato completano il lavoro dell’epitelio. Il disegno riduce questi passaggi al confronto farmacologico principale: non descrive ogni trasportatore e non assegna al lume un pH calcolato.\n\nIl primo esercizio è seguire una freccia: da quale compartimento parte e dove termina? Una freccia di segnale intracellulare non trasporta acido; una freccia attraverso la pompa descrive trasporto di ioni. Questa distinzione rimane valida in tutti e tre i contesti del cinema.",
    "refs": [
      "K-GASTRIC",
      "R-GASTRIC",
      "SI-GASTRIC"
    ],
    "gastricCinema": true
  },
  {
    "id": "gastric-02",
    "title": "Istamina, acetilcolina e gastrina: ingressi diversi, cooperazione",
    "text": "Le cellule ECL rilasciano istamina in prossimità delle cellule parietali. L’istamina agisce sul recettore H₂, accoppiato alla via Gs–adenilato ciclasi–cAMP. Il cAMP è un messaggero dentro la cellula, non l’acido che raggiunge lo stomaco. L’acetilcolina stimola recettori muscarinici, fra cui M₃ sulla cellula parietale, coinvolgendo segnali dipendenti dal calcio.\n\nLa gastrina collega un segnale endocrino alla rete locale e stimola il rilascio di istamina dalle ECL. I testi attribuiscono peso diverso al suo contributo diretto sulla cellula parietale: lo schema mette al centro il percorso ECL–istamina e dichiara che non rappresenta tutte le connessioni. Non sarebbe corretto disegnare gastrina e istamina come due nomi dello stesso ligando.\n\nQueste vie cooperano. Ridurre la componente istaminergica può diminuire anche la risposta a uno stimolo che coinvolge la rete nel suo insieme; ciò non implica che un antagonista H₂ occupi il recettore M₃. Nel confronto visivo, il ramo del calcio resta riconoscibile anche quando il ramo H₂ è attenuato.",
    "refs": [
      "K-GASTRIC",
      "R-GASTRIC",
      "SI-GASTRIC"
    ],
    "targetLinks": [
      {
        "id": "HRH2",
        "label": "Profilo del recettore H₂"
      }
    ]
  },
  {
    "id": "gastric-03",
    "title": "La pompa è un effettore, non un recettore per l’istamina",
    "text": "La pompa gastrica appartiene alle ATPasi che accoppiano idrolisi di ATP e trasporto ionico. Il complesso contiene una subunità catalitica α, codificata da ATP4A, e una subunità β, ATP4B. Il nome ATP4A identifica qui il profilo del bersaglio principale; non significa che l’enzima funzionante sia una proteina isolata dal resto della cellula.\n\nI segnali secretori regolano attività e disponibilità del sistema canalicolare. Una rappresentazione statica della pompa è utile per indicare il punto di azione, ma non riproduce il traffico delle membrane né tutti gli stati conformazionali. Per questo il cinema è un disegno causale originale, non un film molecolare sperimentale.\n\nH₂ e pompa si trovano a livelli differenti: il primo riceve e trasmette uno stimolo, la seconda esegue un trasporto. Bloccare un ingresso della rete e ostacolare l’effettore comune possono entrambi ridurre la secrezione, ma lasciano visibili eventi diversi a monte. Una riduzione di acidità non basta quindi a identificare quale bersaglio sia stato modificato.",
    "refs": [
      "K-GASTRIC",
      "R-GASTRIC",
      "SI-GASTRIC"
    ],
    "targetLinks": [
      {
        "id": "ATP4A",
        "label": "Profilo della pompa H⁺/K⁺-ATPasi"
      }
    ]
  },
  {
    "id": "gastric-04",
    "title": "Famotidina: attenuare il ramo H₂",
    "text": "Un antagonista H₂ riduce l’effetto dell’istamina sul suo recettore. Nel confronto didattico, il farmaco compare sul versante del recettore e il segnale cAMP viene attenuato. La pompa non riceve un legame diretto dal farmaco: il suo comportamento cambia perché è cambiato il contesto di stimolazione.\n\nIl mantenimento del ramo del calcio è una scelta essenziale del modello. Evita di rappresentare la cellula come completamente spenta e rende comprensibile la differenza rispetto a un inibitore della pompa. Non si può però leggere la luminosità di una freccia come una percentuale di secrezione residua: le vie si potenziano e la risposta dipende dal contesto.\n\nLe slide di Serpe richiamano tolleranza e possibili modificazioni della secrezione dopo uso ripetuto o sospensione. Questi fenomeni temporali non sono simulati dalle sei fasi. La durata di una fase sullo schermo serve alla lettura; non equivale a ore di azione, a una misura di tolleranza o a un suggerimento su come interrompere un trattamento.",
    "refs": [
      "K-GASTRIC",
      "R-GASTRIC",
      "SI-GASTRIC"
    ],
    "gastricCinema": true
  },
  {
    "id": "gastric-05",
    "title": "Omeprazolo: il viaggio di un profarmaco",
    "text": "L’omeprazolo deve raggiungere il sito di attivazione in una forma ancora utilizzabile. Nelle formulazioni gastroresistenti, il rivestimento protegge il contenuto durante il passaggio attraverso il lume gastrico; l’assorbimento avviene successivamente nell’intestino. Il sangue porta poi il farmaco ai tessuti, inclusa la cellula parietale. Non è necessario immaginare che la capsula si attacchi direttamente alla pompa dallo stomaco.\n\nCome base debole, il composto può concentrarsi nel compartimento acido dei canalicoli. Qui la trasformazione in forme reattive consente il legame con la pompa. Le slide mostrano la relazione fra ambiente acido, intermedi reattivi e legame covalente. Il testo di Katzung usa una nomenclatura italiana non concordante in quel passaggio: nella sintesi viene privilegiata la descrizione funzionale, senza riprodurre una struttura chimica ambigua.\n\nEssere protetto dall’acido prima dell’assorbimento ed essere attivato in un ambiente acido al bersaglio non sono affermazioni opposte. Cambiano la sede, il momento e la funzione dell’esposizione. Il cinema rende esplicito il percorso intestino–sangue–canalicolo, senza trasformarlo in una simulazione farmacocinetica.",
    "refs": [
      "K-GASTRIC",
      "R-GASTRIC",
      "SI-GASTRIC"
    ],
    "gastricCinema": true
  },
  {
    "id": "gastric-06",
    "title": "Un legame persistente e una funzione che può recuperare",
    "text": "La forma attiva dell’inibitore può stabilire un legame covalente con la pompa. La durata dell’effetto non coincide quindi necessariamente con la permanenza del profarmaco nel plasma. Questo è un esempio concreto della differenza fra farmacocinetica e farmacodinamica: la concentrazione cambia nel tempo, mentre un bersaglio già modificato può restare meno funzionale.\n\n“Legame irreversibile” descrive il livello molecolare considerato. Non significa che la persona perda per sempre la capacità di secernere acido. Il recupero di pompe funzionali e il rinnovo del sistema secretorio permettono la ripresa della funzione. Allo stesso modo, descrivere la soppressione della secrezione come reversibile a livello dell’organo non obbliga a postulare una rapida dissociazione del legame covalente.\n\nNel contesto con omeprazolo il segnale dell’istamina e quello del calcio rimangono a monte, mentre il simbolo farmacologico raggiunge l’effettore. Il risultato è qualitativo: non tutte le pompe sono necessariamente accessibili o attive nello stesso momento, e nessuna percentuale di occupazione si ricava dal simbolo di blocco.",
    "refs": [
      "K-GASTRIC",
      "R-GASTRIC",
      "SI-GASTRIC"
    ]
  },
  {
    "id": "gastric-07",
    "title": "Secrezione, neutralizzazione e difesa della mucosa",
    "text": "Ridurre la secrezione e neutralizzare acido già presente sono due operazioni differenti. Un antagonista H₂ interviene sulla regolazione; un inibitore della pompa agisce sul sistema secretorio; un antiacido reagisce nel lume. Possono convergere su una minore aggressività del contenuto gastrico, ma non hanno lo stesso percorso né gli stessi tempi.\n\nLa mucosa dispone inoltre di difese: muco, bicarbonato, perfusione e integrità epiteliale. Le prostaglandine partecipano al loro mantenimento e alla regolazione della secrezione. Il danno associato ai FANS va compreso anche attraverso la perdita di queste funzioni, non soltanto come produzione di una quantità eccessiva di acido.\n\nIl modello non disegna uno strato protettivo invulnerabile quando si seleziona un PPI. Abbassare l’acidità modifica un fattore del problema; non elimina tutti i meccanismi di lesione e non annulla i rischi renali o cardiovascolari di un FANS. Per lo stesso motivo, “gastroprotezione” non va usato come sinonimo di protezione generale da qualunque effetto avverso.",
    "refs": [
      "K-GASTRIC",
      "R-GASTRIC",
      "SI-GASTRIC"
    ]
  },
  {
    "id": "gastric-08",
    "title": "Reflusso, ulcera e infezione: perché il contesto cambia",
    "text": "Nel reflusso conta l’esposizione dell’esofago al contenuto gastrico, oltre alle proprietà di quel contenuto. Ridurre l’acidità può modificarne l’effetto lesivo, ma non equivale a riparare automaticamente il sistema antireflusso. Nell’ulcera entrano in gioco aggressione, difese mucosali e cause da riconoscere: una risposta sintomatica non identifica da sola la causa.\n\nPer H. pylori, la soppressione acida può far parte di un trattamento combinato, ma non è eradicazione batterica autonoma. I vecchi schemi antibiotici dei manuali non sono riproposti come scelte attuali. Anche l’interpretazione dei test può essere influenzata dal trattamento: NICE CG184 distingue la preparazione ai test dal trattamento dei sintomi.\n\nIl confronto selezionato con NICE comprende revisione periodica dei trattamenti prolungati, contesti di reflusso e necessità di considerare condizioni che richiedono mantenimento. Non ne deriva un invito generalizzato a sospendere il farmaco. La linea guida è stata aggiornata nel 2019, con raccomandazioni di anni diversi: consultarla oggi non rende tutte le sue frasi nuove evidenze del 2026.",
    "refs": [
      "K-GASTRIC",
      "R-GASTRIC",
      "NICE-GASTRIC"
    ]
  },
  {
    "id": "gastric-09",
    "title": "Interazioni: pH, eliminazione e metabolismo sono problemi diversi",
    "text": "Una variazione del pH gastrico può modificare dissoluzione e assorbimento di altre sostanze. La sensibilità dipende dal medicinale e dalla formulazione: un risultato riferito a una sospensione orale non deve essere trasferito automaticamente a ogni compressa dello stesso principio attivo. Questo tipo di interazione nasce prima che il farmaco assorbito incontri il proprio bersaglio.\n\nUn altro problema è la gestione del farmaco già assorbito. Per la famotidina è rilevante l’eliminazione renale; per l’omeprazolo le interazioni metaboliche richiedono di distinguere gli enzimi coinvolti dal semplice aumento del pH. Le due schede collegate riportano esempi selezionati attribuiti ai rispettivi documenti di prodotto.\n\nNelle slide e nei testi storici si incontrano affermazioni estese all’intera classe. Qui non vengono copiate come regole universali: cimetidina e famotidina non sono intercambiabili quanto a interazioni, così come i singoli PPI e le loro formulazioni non condividono necessariamente ogni istruzione. Un meccanismo comune orienta la ricerca, ma non sostituisce la verifica del prodotto.",
    "refs": [
      "K-GASTRIC",
      "R-GASTRIC",
      "SI-GASTRIC"
    ]
  },
  {
    "id": "gastric-10",
    "title": "Ricostruire il percorso e riconoscere i limiti",
    "text": "Parti dalla cellula parietale e scegli uno stimolo. Segui l’istamina fino a H₂ e al cAMP, poi confronta il ramo del calcio. Individua infine la pompa e la direzione del trasporto. Solo dopo cambia il contesto farmacologico: con famotidina osserva il segnale; con omeprazolo osserva l’effettore e il percorso di attivazione del profarmaco.\n\nApri le due schede per separare identità chimica, meccanismo e informazioni cliniche selezionate. La famotidina riceve una nuova sintesi; quella dell’omeprazolo viene ampliata conservando scheda USA e PK già presenti. Non sono nuove molecole approvate né nuovi profili PK numerici. Il confronto non assegna una graduatoria di efficacia né una dose equivalente.\n\nLa revisione ha riguardato intervalli espliciti di due manuali e delle slide di Serpe, più sezioni di documenti ufficiali. Le sbobine e gli altri corsi non sono dichiarati letti in questo lotto. Le lacune restano nel registro. Usare fonti diverse serve anche a riconoscere incongruenze, formulazioni datate e differenze di livello descrittivo, senza nasconderle dietro un unico disegno apparentemente definitivo.",
    "refs": [
      "K-GASTRIC",
      "R-GASTRIC",
      "SI-GASTRIC"
    ],
    "gastricCinema": true
  }
];
export const THEORY_GASTRIC=Object.freeze({...previous,...{
  "format": "extended",
  "title": "Acidità gastrica: dal segnale H₂ alla pompa protonica",
  "lead": "Segui la cellula parietale e confronta famotidina e omeprazolo: stimoli, attivazione, difesa mucosale e contesti clinici.",
  "reviewedAt": "2026-12-03",
  "reviewStatus": "revisione_editoriale_mirata_eseguita_non_validazione_clinica",
  "readingManifest": "./data/gastric-secretion-reading.json",
  "references": [
    {
      "id": "K-GASTRIC",
      "title": "Katzung · IX italiana 2014 / XII originale 2012",
      "detail": "Testo estratto letto: PDF 1250–1257, stampa 1230–1237. Controllo visivo: PDF 1251 e 1256. Nessuna lettura integrale."
    },
    {
      "id": "R-GASTRIC",
      "title": "Rang & Dale · VIII italiana 2016 / originale 2015",
      "detail": "Testo estratto letto: PDF 576–583, stampa non mappata. Figure controllate: PDF 576 e 578."
    },
    {
      "id": "SI-GASTRIC",
      "title": "Loredana Serpe · Farmaco I · file 2025–2026",
      "detail": "Anno attribuito dal nome del file autorizzato; docente confermata nel frontespizio. PDF 306,307,315,319–323; numeri slide 304,305,313,317–321. Controllo visivo PDF 306,319,320. Non intero corso né lettura diretta di Goodman & Gilman, citato nella slide."
    },
    {
      "id": "NICE-GASTRIC",
      "title": "NICE CG184 · dispepsia e reflusso negli adulti",
      "url": "https://www.nice.org.uk/guidance/cg184/chapter/recommendations",
      "detail": "Pagina aggiornata 18/10/2019. Lettura selettiva: 1.4.2,1.5.1,1.6.2–1.6.9; date delle raccomandazioni distinte. Non intera linea guida."
    },
    {
      "id": "gastric-famotidine",
      "title": "Famotidine Amdipharm 20 mg · PA1142/043/001",
      "detail": "HPRA, documento 06/07/2026, revisione luglio 2026. Disponibilità italiana non verificata.",
      "url": "https://assets.hpra.ie/products/Human/40636/Licence_PA1142-043-001_06072026125401.pdf"
    },
    {
      "id": "gastric-omeprazole",
      "title": "Omeprazole 20 mg Capsules · Sandoz",
      "detail": "Pagina emc aggiornata 04/11/2026; revisione del testo 02/06/2026. Capsule gastroresistenti: istruzioni specifiche del prodotto.",
      "url": "https://www.medicines.org.uk/emc/product/4895/smpc"
    }
  ],
  "targets": [
    "HRH2",
    "ATP4A"
  ],
  "drugs": [
    "famotidina",
    "omeprazolo"
  ],
  "moleculeLinks": [
    {
      "id": "CHEMBL902",
      "label": "Famotidina"
    },
    {
      "id": "CHEMBL1503",
      "label": "Omeprazolo"
    }
  ],
  "coverage": "Dieci sezioni originali e sei autoverifiche; le quattro sintesi precedenti conservate. 24 pagine nuove lette e 7 controllate visivamente. Lacune di corsi e sbobine esplicite; non revisione clinica indipendente.",
  "checks": [
    {
      "question": "La famotidina blocca direttamente H⁺/K⁺-ATPasi?",
      "answer": "No. Riduce lo stimolo H₂–cAMP; la pompa è un effettore distinto e altri segnali restano nella rete."
    },
    {
      "question": "Il cAMP entra nel lume come acido?",
      "answer": "No. È un messaggero intracellulare. I protoni seguono il trasporto attraverso la membrana canalicolare."
    },
    {
      "question": "Perché proteggere dall’acido un farmaco che si attiva in ambiente acido?",
      "answer": "Protezione nel lume prima dell’assorbimento e attivazione nei canalicoli dopo distribuzione sono passaggi e sedi differenti."
    },
    {
      "question": "Un legame covalente significa assenza permanente di secrezione?",
      "answer": "No. La persistenza della modifica della singola pompa va distinta dal recupero di pompe funzionali e della secrezione dell’organo."
    },
    {
      "question": "Un PPI eradica da solo H. pylori?",
      "answer": "No. Soppressione acida e azione antibatterica sono funzioni distinte; le associazioni richiedono indicazioni attuali e contestuali."
    },
    {
      "question": "La stessa via farmacologica implica le stesse interazioni?",
      "answer": "No. Occorre distinguere pH, formulazione, eliminazione e metabolismo del singolo prodotto."
    }
  ]
},sections:[...sections,...previous.sections],wordCount:[...sections,...previous.sections].map(s=>s.text).join(' ').split(/\s+/).length});
