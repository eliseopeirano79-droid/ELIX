import {EXPANDED_CHAPTERS} from './elix-expanded-chapters.js';
const prior=EXPANDED_CHAPTERS.find(c=>c.id==='anticoagulanti');
const sections=[
  {
    "id": "thrombin-01",
    "title": "Una cascata organizzata su superfici",
    "text": "Un vaso integro e una lesione non offrono lo stesso ambiente alla coagulazione. Proteine plasmatiche, membrane e cofattori organizzano reazioni che producono un rinforzo di fibrina nel punto in cui serve. La sequenza dei fattori è utile per orientarsi, ma non rappresenta una fila di molecole che si urtano casualmente né spiega da sola tutta l’emostasi.\n\nIl cinema isola il tratto finale: il complesso protrombinasi, di cui fanno parte Xa e Va su una superficie appropriata con calcio, favorisce la conversione della protrombina in trombina. Xa è una proteasi distinta; la trombina è il fattore II attivato, indicato come IIa. Una freccia fra questi nomi descrive una trasformazione del substrato, non la trasformazione di Xa in trombina.\n\nLe vie che portano a Xa e i circuiti di amplificazione sono richiamati nel testo, senza fingere di mostrarli tutti. Questa delimitazione permette di individuare il punto di intervento dei farmaci e di distinguere una proteina inattiva dall’enzima che ne deriva.",
    "refs": [
      "K-THROMBIN"
    ],
    "thrombinCinema": true
  },
  {
    "id": "thrombin-02",
    "title": "Il lavoro della trombina",
    "text": "La trombina è una serin-proteasi. Il suo sito catalitico può tagliare il fibrinogeno e rendere disponibili monomeri che si organizzano in fibrina. Il fattore XIII attivato contribuisce poi alla stabilizzazione della rete. Il fibrinogeno solubile, i monomeri e la rete stabilizzata non sono la stessa struttura.\n\nLa trombina partecipa anche all’amplificazione della coagulazione e all’attivazione piastrinica. Il collegamento con il capitolo sugli antiaggreganti è quindi reale, ma non rende equivalenti P2Y₁₂ e trombina. Il primo è un recettore per ADP; la seconda è un enzima con più substrati e funzioni.\n\nLa regolazione comprende anche sistemi che limitano il processo. La trombina, in contesti molecolari appropriati, contribuisce all’attivazione della proteina C. Un modello didattico centrato sulla fibrina seleziona un’uscita della rete; non attribuisce alla trombina una funzione sempre e soltanto procoagulante.",
    "refs": [
      "K-THROMBIN",
      "thrombin-bivalirudin"
    ]
  },
  {
    "id": "thrombin-03",
    "title": "Tre modi di ridurre il risultato finale",
    "text": "L’eparina facilita l’azione dell’antitrombina, un inibitore fisiologico delle proteasi. Per l’inibizione efficiente della trombina mediata da eparina è rilevante la possibilità di collegare enzima e antitrombina; per Xa il requisito di lunghezza della catena è diverso. Le eparine a basso peso molecolare hanno attività relativa anti-Xa maggiore dell’anti-IIa: non si deve trasformare questa differenza in assenza assoluta di attività sulla trombina.\n\nFondaparinux è un pentasaccaride sintetico che agisce tramite antitrombina su Xa; non è semplicemente un’altra EBPM e non va collocato fra gli inibitori diretti di IIa. Apixaban e altri inibitori diretti di Xa intervengono invece sul fattore attivato stesso.\n\nArgatroban, bivalirudina e dabigatran raggiungono direttamente la trombina. Nel confronto del cinema non è quindi richiesto un ponte di antitrombina. Tutti questi percorsi possono ridurre la formazione di fibrina, ma un risultato a valle condiviso non dimostra identità di bersaglio, impiego o rischio.",
    "refs": [
      "R-THROMBIN",
      "K-THROMBIN"
    ]
  },
  {
    "id": "thrombin-04",
    "title": "Dabigatran: orale è il percorso del profarmaco",
    "text": "Il catalogo presenta dabigatran etexilato, una molecola distinta dalla specie attiva. Dopo l’assunzione, esterasi nel plasma e nel fegato partecipano all’idrolisi che genera dabigatran. La maggiore utilizzabilità del profarmaco per via orale non va attribuita automaticamente alla molecola attiva.\n\nIl cinema rende esplicito il passaggio scritto dal profarmaco alla specie che occupa il sito catalitico. Il simbolo sul bersaglio viene quindi chiamato dabigatran. La formula della scheda e il nome della specie attiva non devono essere intercambiati durante il ragionamento.\n\nLa trasformazione per esterasi non esclude interazioni: il trasporto attraverso P-gp può modificare l’esposizione, mentre la funzione renale incide sull’eliminazione della specie attiva. L’affermazione delle slide sull’assenza di legame proteico viene corretta alla luce del RCP corrente: il legame è basso, ma presente. Le condizioni di formulazione restano parte del prodotto, non dettagli trascurabili.",
    "refs": [
      "C-THROMBIN",
      "thrombin-pradaxa"
    ],
    "thrombinCinema": true
  },
  {
    "id": "thrombin-05",
    "title": "Argatroban: un sito e un contesto clinico specifico",
    "text": "Argatroban è una piccola molecola che interagisce reversibilmente con il sito attivo della trombina. Non deve essere convertito nel metabolita attivo di un profarmaco orale e viene utilizzato per via parenterale. Sono due proprietà distinte: “diretto” descrive il rapporto con il bersaglio, “parenterale” descrive la somministrazione.\n\nLa trombocitopenia indotta da eparina di tipo immune mostra perché il numero di piastrine, preso da solo, non identifica il rischio complessivo. Può associarsi a trombosi; non è semplicemente una carenza di piastrine che garantisce protezione dal coagulo. La gestione richiede valutazione specialistica e un percorso diagnostico, che questo capitolo non sostituisce.\n\nIl RCP britannico consultato colloca argatroban negli adulti con HIT di tipo II che necessitano di terapia parenterale. La guida ASH include più opzioni non epariniche: non autorizza a tradurre il meccanismo in una preferenza universale. La funzione epatica e il rischio emorragico sono parte della valutazione.",
    "refs": [
      "C-THROMBIN",
      "thrombin-argatroban",
      "ASH-THROMBIN"
    ],
    "thrombinCinema": true
  },
  {
    "id": "thrombin-06",
    "title": "Bivalirudina: sito catalitico ed esosito",
    "text": "Un enzima può offrire superfici di riconoscimento diverse dal punto in cui avviene il taglio. Bivalirudina è un peptide con interazioni sia nel sito catalitico sia in un esosito della trombina. “Bivalente” significa due contatti funzionali con lo stesso bersaglio, non due bersagli indipendenti e non una maggiore efficacia clinica calcolabile dal disegno.\n\nLa trombina può tagliare il peptide; questo contribuisce al recupero dell’attività del sito catalitico. Nel cinema il contatto aggiuntivo viene evidenziato solo per bivalirudina, mentre il testo spiega la reversibilità. Le fasi non simulano secondi di recupero, una percentuale di occupazione o l’eliminazione del farmaco dal paziente.\n\nIl prodotto britannico esaminato comprende contesti coronarici e interventistici. Le raccomandazioni per HIT e altre procedure hanno un proprio ambito: una raccomandazione di società scientifica e un’indicazione di prodotto vanno lette separatamente. La scheda non trasferisce automaticamente gli impieghi fra Paesi.",
    "refs": [
      "C-THROMBIN",
      "thrombin-bivalirudin",
      "ASH-THROMBIN"
    ],
    "thrombinCinema": true
  },
  {
    "id": "thrombin-07",
    "title": "Trombina nel coagulo non significa fibrinolisi",
    "text": "Un inibitore può raggiungere trombina associata al coagulo senza degradare la fibrina che lo compone. Inibire un enzima che contribuisce alla formazione o alla crescita del trombo è diverso dall’attivare un sistema che rimuove la rete già prodotta. Questo è il confine concettuale fra anticoagulazione e fibrinolisi.\n\nNell’animazione la rete preesistente rimane riconoscibile anche dopo l’arrivo del farmaco. Il ramo che rappresenta nuova formazione viene attenuato e tratteggiato. Il tratteggio non è una misura di efficacia né una promessa di abolizione totale della coagulazione: indica soltanto il passaggio interessato.\n\nAnalogamente, l’attivazione piastrinica mediata dalla trombina non coincide con ogni possibile stimolo della piastrina. Il blocco di IIa non implica cancellazione di ADP, collagene o di tutti i meccanismi emostatici. Per ripassare, confronta questa scena con il percorso ADP già disponibile.",
    "refs": [
      "K-THROMBIN",
      "thrombin-pradaxa",
      "thrombin-bivalirudin"
    ],
    "thrombinCinema": true
  },
  {
    "id": "thrombin-08",
    "title": "Monitorare un effetto non è misurare una molecola",
    "text": "L’INR nasce dalla standardizzazione del tempo di protrombina ed è utilizzato nella gestione degli antagonisti della vitamina K. Non è un misuratore universale della concentrazione di ogni anticoagulante. Argatroban può modificarlo: un valore durante una sovrapposizione terapeutica può risentire di più di un farmaco.\n\nL’assenza di titolazione routinaria sull’INR per dabigatran non equivale ad assenza di controlli clinici o della funzione renale. Il RCP distingue test che possono dare informazioni in circostanze selezionate, con limiti di sensibilità e variabilità. Non basta quindi trasferire la stessa scala numerica da una scheda all’altra.\n\nIl modello non produce aPTT, ACT o INR e non propone intervalli terapeutici. Questi esami dipendono da metodo, contesto e domanda clinica. Prima di leggere un valore occorre chiedersi se si sta valutando esposizione, effetto biologico, rischio o una combinazione dei tre.",
    "refs": [
      "R-THROMBIN",
      "thrombin-argatroban",
      "thrombin-pradaxa"
    ]
  },
  {
    "id": "thrombin-09",
    "title": "Reversibilità, eliminazione e neutralizzazione",
    "text": "Un legame reversibile descrive un fenomeno molecolare. La durata dell’effetto nell’organismo dipende anche da concentrazione, distribuzione ed eliminazione. Non è corretto dedurre dal termine “reversibile” che una terapia possa essere interrotta senza conseguenze o che il rischio scompaia subito.\n\nI tre farmaci non condividono la stessa relazione con rene e fegato. Il confronto aiuta a capire perché un disturbo d’organo possa cambiare esposizione e durata, ma non fornisce regole di dose. Le schede mantengono distinte le controindicazioni dei prodotti consultati e non trasformano una funzione d’organo in un semplice interruttore dell’animazione.\n\nIdarucizumab lega dabigatran ed è un agente di neutralizzazione specifico. L’affermazione del vecchio Katzung secondo cui non esiste un antidoto non viene mantenuta come fatto attuale. Questo aggiornamento non estende l’azione di idarucizumab ad argatroban, bivalirudina o agli inibitori di Xa, né propone un protocollo per l’emorragia.",
    "refs": [
      "K-THROMBIN",
      "C-THROMBIN",
      "thrombin-pradaxa",
      "thrombin-argatroban"
    ]
  },
  {
    "id": "thrombin-10",
    "title": "Dal bersaglio alla scelta: quali domande restano aperte",
    "text": "Per ragionare su un anticoagulante, identifica prima la specie somministrata e quella attiva; poi individua il bersaglio e la necessità o meno di un mediatore come antitrombina. Solo dopo considera come cambia la formazione di fibrina e quali altre uscite della rete possono essere interessate.\n\nIl passo successivo richiede informazioni cliniche: indicazione, popolazione, funzione d’organo, interazioni e rischio emorragico. Le raccomandazioni per HIT consultate sostengono l’impiego di anticoagulanti non eparinici in contesti definiti, con scelte condizionate da fattori del paziente e delle procedure. Non ne deriva che tutti i prodotti siano intercambiabili.\n\nI manuali storici sono utili per la struttura del ragionamento, ma contengono indicazioni, dosi e affermazioni sull’assenza di antidoti da non trasferire al presente. Le autoverifiche qui sotto controllano distinzioni concettuali. Non certificano preparazione clinica né sostituiscono una revisione indipendente delle indicazioni e delle linee guida complete.",
    "refs": [
      "ASH-THROMBIN",
      "thrombin-reading"
    ]
  }
];
export const THEORY_THROMBIN={...prior,title:'Anticoagulanti: trombina, fibrina e bersagli distinti',lead:'Dabigatran, argatroban e bivalirudina: dal profarmaco al sito catalitico, senza confondere anticoagulazione e fibrinolisi.',format:'extended',reviewedAt:'2026-12-03',reviewStatus:'revisione_editoriale_mirata_eseguita_non_validazione_clinica',readingManifest:'./data/thrombin-direct-reading.json',sections:[...sections,...prior.sections],drugs:[...prior.drugs,'argatroban','bivalirudina'],targets:[...prior.targets,'F2'],moleculeLinks:[{id:'CHEMBL539697',label:'Dabigatran etexilato'},{id:'CHEMBL1166',label:'Argatroban'},{id:'CHEMBL5314348',label:'Bivalirudina'}],coverage:'Dieci sezioni originali, sei autoverifiche; quattro sezioni precedenti conservate. Letture e riscontri clinici delimitati.',references:[{"id": "K-THROMBIN", "title": "Katzung · IX italiana 2014 / XII originale 2012", "detail": "PDF 696,702–704; stampa 676,682–684. Quattro pagine di testo lette; immagini 696 e 703 controllate. Indicazioni storiche riconciliate, non adottate."}, {"id": "R-THROMBIN", "title": "Rang & Dale · VIII italiana 2016 / originale 2015", "detail": "PDF 471–475: cinque pagine di testo; rendering 472–473. Stampa non mappata. Fondaparinux e attività anti-IIa delle EBPM distinti dalle semplificazioni del testo."}, {"id": "C-THROMBIN", "title": "Massimo Collino · Farmacologia II · 2026–2027", "detail": "Pacchetto Definitivo – solo lezioni; PDF/slide 395–399 lette nel rendering, con testo automatico di supporto. Non sbobine narrative; lavori citati nelle slide non letti direttamente."}, {"id": "ASH-THROMBIN", "title": "ASH · guida tascabile HIT basata sulle raccomandazioni 2018", "url": "https://www.hematology.org/-/media/hematology/files/education/clinicians/guidelines-quality/documents/ash_vte_hit_pocketguide.pdf", "detail": "Confronto limitato al testo ufficiale indicizzato della sezione Treatment; PDF diretto non accessibile, linea guida completa non letta. Riscontro concordante nel testo indicizzato della guida Thrombosis Canada datata 07/04/2026; non revisione clinica completa."}, {"id": "thrombin-pradaxa", "title": "Pradaxa · dabigatran etexilato · EMA", "url": "https://www.ema.europa.eu/en/documents/product-information/pradaxa-epar-product-information_en.pdf", "detail": "§4.3; passaggi 4.4, 5.1 e 5.2 · HTTP 28/10/2026, distinto dalla data di revisione del testo; consultato 03/12/2026. Non prova disponibilità o rimborsabilità in Italia."}, {"id": "thrombin-argatroban", "title": "Exembol 1 mg/ml · argatroban · Ethypharm", "url": "https://www.medicines.org.uk/emc/product/16026/smpc", "detail": "§§4.1, 4.3–4.4, 5.1 meccanismo e 5.2 · emc aggiornato 14/11/2024; consultato 03/12/2026. Non prova disponibilità o rimborsabilità in Italia."}, {"id": "thrombin-bivalirudin", "title": "Bivalirudin 250 mg · Reig Jofre", "url": "https://www.medicines.org.uk/emc/product/100183/smpc", "detail": "§§4.1, 4.3–4.4, 5.1 meccanismo e 5.2 · emc aggiornato 22/08/2025; consultato 03/12/2026. Non prova disponibilità o rimborsabilità in Italia."}, {"id": "thrombin-reading", "title": "Trombina · intervalli di lettura e riconciliazione", "url": "./data/thrombin-direct-reading.json", "detail": "Manuali, slide e riscontri ufficiali separati · 9 pagine di testo dei manuali e 5 slide; 9 pagine controllate visivamente. Nessuna lettura integrale."}],checks:[{"question": "Xa diventa trombina?", "answer": "No. Xa partecipa alla conversione della protrombina II in trombina IIa; enzima e substrato sono distinti."}, {"question": "Diretto significa orale?", "answer": "No. Descrive il legame con la trombina senza mediazione dell’antitrombina; argatroban e bivalirudina sono parenterali."}, {"question": "Quale specie raggiunge il bersaglio dopo dabigatran etexilato?", "answer": "Dabigatran, prodotto per idrolisi del profarmaco. La formula del profarmaco non descrive la specie attiva."}, {"question": "Perché bivalirudina è definita bivalente?", "answer": "Interagisce con sito catalitico ed esosito della stessa trombina, non con due enzimi diversi."}, {"question": "Inibire trombina nel coagulo dissolve la fibrina?", "answer": "No. Ridurre la formazione di fibrina e degradare quella già presente sono processi distinti."}, {"question": "Un INR alterato durante argatroban misura soltanto warfarin?", "answer": "No. Argatroban può influenzarlo; non è una misura selettiva del secondo farmaco o di ogni anticoagulante."}]};
