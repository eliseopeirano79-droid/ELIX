import {EXPANDED_CHAPTERS} from './elix-expanded-chapters.js';
const prior=EXPANDED_CHAPTERS.find(c=>c.id==='fansi-cox');
const extra={
  "title": "FANS e prostanoidi: dal bersaglio al tessuto",
  "lead": "Ibuprofene, naprossene e celecoxib: seguire due isoforme, più mediatori e rischi distinti.",
  "format": "extended",
  "reviewedAt": "2026-12-03",
  "reviewStatus": "revisione_editoriale_mirata_eseguita_non_validazione_clinica",
  "readingManifest": "./data/cox-prostanoids-reading.json",
  "coverage": "Dieci sezioni originali e sei autoverifiche; quattro sezioni precedenti conservate. Riscontri clinici selettivi.",
  "references": [
    {
      "id": "K-COX",
      "title": "Katzung · IX italiana 2014 / XII originale 2012",
      "detail": "PDF 734,739–743; stampa 714,719–723. Cinque pagine nuove e 743 riutilizzata. Rendering 739,741,742 controllati. Dosi e gerarchie storiche non adottate."
    },
    {
      "id": "R-COX",
      "title": "Rang & Dale · VIII italiana 2016 / originale 2015",
      "detail": "PDF 503–507: testo letto; figura 26.2 a PDF 503 controllata. Paginazione editoriale non ricostruita. Studi citati non dichiarati letti."
    },
    {
      "id": "CI-COX",
      "title": "Massimo Collino · Farmaco I · pacchetto 2025–26",
      "detail": "Docente confermato dal frontespizio; anno dal nome del file. PDF 313, etichetta 311, testo e rendering. Non sbobina narrativa; distinzione fra subunità e attività corretta."
    },
    {
      "id": "SI-COX",
      "title": "Loredana Serpe · Farmaco I · pacchetto 2025–26",
      "detail": "Docente confermato dal frontespizio; anno dal nome del file. PDF 309, etichetta 307, testo e rendering. Schema costitutiva/inducibile integrato, non assolutizzato."
    },
    {
      "id": "NICE-COX",
      "title": "NICE NG226 · artrosi nelle persone oltre 16 anni",
      "url": "https://www.nice.org.uk/guidance/ng226/chapter/Recommendations",
      "detail": "Raccomandazioni 1.4.1–1.4.4 lette il 03/12/2026. Non intera linea guida né revisioni sistematiche sottostanti."
    },
    {
      "id": "cox-naproxen",
      "title": "Naprossene · Naproxen Tablets BP 250 mg",
      "url": "https://www.medicines.org.uk/emc/product/530/smpc",
      "detail": "§4.1, §4.3; passaggi 4.4–4.5 e meccanismo 5.1 · emc 20/03/2026; consultato 03/12/2026. Non verifica la disponibilità italiana."
    },
    {
      "id": "cox-celecoxib",
      "title": "Celecoxib · Celebrex 200 mg",
      "url": "https://www.medicines.org.uk/emc/product/2945/smpc",
      "detail": "§4.1, §4.3; passaggi 4.4–4.5 e meccanismo 5.1 · emc 28/01/2026; consultato 03/12/2026. Non verifica la disponibilità italiana."
    },
    {
      "id": "cox-ibuprofen",
      "title": "Ibuprofene · Brufen 400 mg",
      "url": "https://www.medicines.org.uk/emc/product/6713/smpc",
      "detail": "§4.1, §4.3; passaggi 4.4–4.5 e meccanismo 5.1 · emc 17/04/2026; consultato 03/12/2026. Non verifica la disponibilità italiana."
    },
    {
      "id": "cox-reading",
      "title": "COX e prostanoidi · letture e riconciliazione",
      "url": "./data/cox-prostanoids-reading.json",
      "detail": "Intervalli selezionati, conflitti e lacune · Dieci nuove pagine dei manuali, una riutilizzata e due slide. Nessuna lettura integrale."
    }
  ],
  "checks": [
    {
      "question": "COX-1 e COX-2 lavorano obbligatoriamente in sequenza?",
      "answer": "No. Sono isoforme distinte; entrambe possono generare l’intermedio PGH₂ attraverso due attività catalitiche."
    },
    {
      "question": "Due subunità significano una COX e una perossidasi?",
      "answer": "No. L’organizzazione dimerica è distinta dalla presenza delle due attività nella proteina."
    },
    {
      "question": "Un coxib agisce soltanto nel tessuto infiammato?",
      "answer": "No. COX-2 partecipa anche a funzioni fisiologiche; selettività del bersaglio e sicurezza d’organo sono questioni diverse."
    },
    {
      "question": "Il blocco di COX elimina tutti i mediatori infiammatori?",
      "answer": "No. La rete comprende vie e sostanze differenti; i leucotrieni non sono prostanoidi."
    },
    {
      "question": "Naprossene sostituisce l’aspirina nella prevenzione?",
      "answer": "No. Un effetto piastrinico o un confronto di rischio non dimostrano equivalenza clinica."
    },
    {
      "question": "Un gastroprotettore elimina il rischio renale del FANS?",
      "answer": "No. Ridurre l’acidità e preservare la regolazione renale sono processi distinti."
    }
  ],
  "moleculeLinks": [
    {
      "id": "CHEMBL521",
      "label": "Ibuprofene"
    },
    {
      "id": "CHEMBL154",
      "label": "Naprossene"
    },
    {
      "id": "CHEMBL118",
      "label": "Celecoxib"
    }
  ]
};
export const THEORY_COX={...prior,...extra,sections:[...[
  {
    "id": "cox-01",
    "title": "Prima del dolore: dove nasce il mediatore",
    "text": "Un segnale infiammatorio non è una singola sostanza. Cellule e tessuti producono mediatori diversi, con tempi e recettori differenti. I prostanoidi sono una parte di questa rete: possono amplificare la sensibilità nocicettiva, contribuire alla febbre e modificare il comportamento dei vasi. La loro riduzione spiega una parte centrale della farmacologia dei FANS, senza esaurire ogni evento dell’infiammazione.\n\nIl percorso comincia dai fosfolipidi di membrana. La fosfolipasi A₂ rende disponibile acido arachidonico, che può essere utilizzato dalle cicloossigenasi. La disponibilità del substrato, la presenza degli enzimi e il contesto cellulare determinano quali prodotti si formano. La COX è quindi un enzima associato alle membrane intracellulari, non un recettore di superficie per il dolore.\n\nNel cinema la prima freccia indica il rilascio del substrato. I farmaci confrontati vengono poi collocati sulla tappa COX, senza attribuire loro un blocco diretto della fosfolipasi. Il percorso delle lipossigenasi e dei leucotrieni rimane distinto: non ogni derivato dell’acido arachidonico è un prostanoide.",
    "refs": [
      "R-COX",
      "CI-COX"
    ],
    "coxCinema": true
  },
  {
    "id": "cox-02",
    "title": "Due attività catalitiche, due isoforme: non sono la stessa distinzione",
    "text": "COX-1 e COX-2 sono due isoforme della prostaglandina-endoperossido sintasi. Ciascuna comprende attività cicloossigenasica e perossidasica. La prima porta dall’acido arachidonico a PGG₂; la seconda converte PGG₂ in PGH₂. Separare le due reazioni aiuta a capire il punto di intervento dei FANS e impedisce di confondere PGH₂ con un prodotto già specifico di una cellula.\n\nLe proteine formano dimeri, ma “due subunità” e “due attività” non sono sinonimi. Non è corretto assegnare semplicemente l’attività cicloossigenasica a una subunità e quella perossidasica all’altra. Il confronto con Rang & Dale permette di correggere questa formulazione della slide di Collino. L’organizzazione dimerica e la regolazione fra monomeri sono più complesse di quanto mostri lo schema.\n\nIl disegno rappresenta le due isoforme come percorsi paralleli che convergono sull’intermedio PGH₂. Questo non significa che una molecola attraversi prima COX-1 e poi COX-2. Entrambe possono partecipare alla stessa classe di trasformazioni; quale prevalga dipende dall’espressione, dal tessuto e dalle condizioni.",
    "refs": [
      "R-COX",
      "CI-COX"
    ],
    "coxCinema": true
  },
  {
    "id": "cox-03",
    "title": "Da PGH₂ a un effetto: serve il tessuto",
    "text": "PGH₂ è un intermedio comune. Gli enzimi a valle, distribuiti diversamente fra le cellule, lo convertono in prodotti come PGE₂, prostaciclina PGI₂ e trombossano TXA₂. I prodotti interagiscono poi con propri recettori. Per capire l’effetto occorre dunque seguire una catena: substrato, COX, enzima terminale, mediatore, recettore e risposta.\n\nNelle piastrine il ramo del trombossano contribuisce all’attivazione e all’aggregazione. La prostaciclina partecipa alla regolazione vascolare e contrasta l’attivazione piastrinica. PGE₂ assume significati diversi secondo il contesto: nella nocicezione favorisce la sensibilizzazione, nell’ipotalamo partecipa alla febbre, in mucosa e rene contribuisce a funzioni protettive o regolatorie.\n\nIl cinema affianca tre uscite senza assegnare una corrispondenza esclusiva fra una COX e un prodotto. La piastrina e il rene non sono due contenitori identici. Le frecce indicano relazioni funzionali, non flussi misurati; una variazione della loro intensità non calcola dolore residuo, rischio emorragico o filtrazione glomerulare.",
    "refs": [
      "R-COX",
      "SI-COX"
    ],
    "coxCinema": true
  },
  {
    "id": "cox-04",
    "title": "COX-1 e COX-2 oltre la divisione buona/cattiva",
    "text": "La distinzione “COX-1 costitutiva, COX-2 inducibile” è utile come primo orientamento, ma diventa fuorviante se viene trasformata in una separazione assoluta fra fisiologia e malattia. COX-2 può essere indotta da stimoli infiammatori, ma è coinvolta anche in funzioni fisiologiche. La presenza di un enzima in un tessuto non equivale alla presenza di un processo patologico.\n\nLe slide di Serpe organizzano efficacia e reazioni avverse in due colonne. Qui la rappresentazione viene integrata con il ruolo renale di COX-2, già richiamato da Katzung e confermato nel documento di celecoxib. Il blocco selettivo di COX-2 può quindi modificare processi utili oltre alla risposta infiammatoria.\n\nPer questo il modello non colora un’intera isoforma come benefica e l’altra come dannosa. La selettività descrive il rapporto fra azioni sul bersaglio; il beneficio e il rischio richiedono una valutazione del tessuto, dell’esposizione e della persona. Una via meno colpita non garantisce protezione di tutti gli organi.",
    "refs": [
      "K-COX",
      "SI-COX",
      "cox-celecoxib"
    ],
    "coxCinema": false
  },
  {
    "id": "cox-05",
    "title": "Ibuprofene e naprossene: bloccare senza acetilare",
    "text": "Ibuprofene e naprossene sono FANS della famiglia dei derivati propionici. Nel percorso selezionato il loro legame alle COX è rappresentato come reversibile. Il farmaco può ostacolare l’utilizzo del substrato, mentre il recupero della funzione nel paziente dipende anche da concentrazione, distribuzione ed eliminazione. Il pulsante “Ricomincia” ripristina la narrazione, non simula l’eliminazione di una dose.\n\n“Non selettivo” non significa identica potenza sulle due isoforme. Il cinema mantiene entrambi i punti di intervento e rinuncia a percentuali, proprio perché un numero unico non rappresenterebbe tutti i saggi, i prodotti e le esposizioni. I due farmaci non vengono resi intercambiabili dalla somiglianza del disegno.\n\nLa formula e l’identità di naprossene nel catalogo sono quelle dell’acido. Sale sodico, preparazione gastroresistente o associazione con un gastroprotettore sono informazioni di prodotto da distinguere. Analogamente, le diverse formulazioni di ibuprofene non autorizzano a trasferire automaticamente indicazioni o tempi di assorbimento. Le nuove sintesi collegano identità già esistenti alle spiegazioni, senza gonfiare il numero delle molecole.",
    "refs": [
      "K-COX",
      "R-COX"
    ],
    "coxCinema": true
  },
  {
    "id": "cox-06",
    "title": "Celecoxib: la tasca di legame non sceglie il paziente",
    "text": "La struttura delle due isoforme presenta differenze che influenzano l’accesso e l’interazione dei farmaci. Una tasca laterale di COX-2 aiuta a comprendere il comportamento dei coxib. Nel libro la figura accosta flurbiprofene e celecoxib: mostra un principio strutturale, non una graduatoria clinica valida per ogni farmaco. Il cinema usa un disegno originale e non riproduce quella figura.\n\nCelecoxib presenta selettività per COX-2 nell’intervallo terapeutico descritto dal suo documento. Una selettività osservata in condizioni definite non equivale a un’esclusività assoluta a qualunque concentrazione. Nella scena il bersaglio preferenziale viene evidenziato; la scritta di contesto esplicita che si tratta di un confronto qualitativo.\n\nIl passaggio successivo è clinico e richiede altri dati. La presenza di un rischio gastrointestinale, cardiovascolare o renale non si deduce soltanto dal nome del gruppo. La scheda distingue l’indicazione sintomatica adulta del prodotto britannico dalle altre ipotesi d’impiego e dalle informazioni storiche. Non vengono proposte dosi né un farmaco migliore per tutti.",
    "refs": [
      "R-COX",
      "cox-celecoxib"
    ],
    "coxCinema": true
  },
  {
    "id": "cox-07",
    "title": "Analgesia, antipiresi e controllo della malattia",
    "text": "I prostanoidi possono rendere più sensibili le terminazioni nocicettive ad altri mediatori. Ridurne la sintesi può quindi attenuare il dolore, soprattutto quando esiste una componente infiammatoria. Non è necessario immaginare che il FANS spenga direttamente ogni neurone sensitivo: il punto illustrato è la produzione del mediatore che modifica la risposta.\n\nNella febbre la produzione di prostaglandine partecipa alla variazione della regolazione ipotalamica. L’effetto antipiretico riguarda questo circuito; non è una riduzione obbligata della temperatura in ogni condizione. Analgesia, antipiresi e azione antinfiammatoria sono effetti collegati ma distinti.\n\nNell’artrite reumatoide un miglioramento del dolore non dimostra arresto del danno articolare o controllo dell’autoimmunità. Il collegamento con il capitolo sull’artrite serve a separare il trattamento dei sintomi dalle terapie che modificano la malattia. Per l’artrosi, le raccomandazioni NICE affiancano il trattamento farmacologico agli interventi non farmacologici: considerano prima il contesto articolare, la via topica e, se necessario, i rischi della via orale.",
    "refs": [
      "R-COX",
      "K-COX",
      "NICE-COX"
    ],
    "coxCinema": false
  },
  {
    "id": "cox-08",
    "title": "Rischi d’organo: seguire la funzione che viene ridotta",
    "text": "La stessa via che contribuisce al dolore sostiene anche funzioni fisiologiche. Nella mucosa gastrointestinale i prostanoidi partecipano alla difesa e alla regolazione della secrezione; nel rene possono essere particolarmente importanti quando la perfusione dipende da compensi locali. La riduzione della loro sintesi aiuta a collegare meccanismo e rischio senza attribuire ogni reazione avversa a un’unica causa.\n\nUn gastroprotettore agisce su un problema specifico. Ridurre l’acidità non ripristina automaticamente la produzione di prostanoidi nel rene o la regolazione cardiovascolare. Analogamente, una preparazione gastroresistente modifica il rilascio del prodotto ma non elimina ogni effetto sistemico. Il collegamento con il cinema della secrezione gastrica permette di distinguere i due livelli.\n\nNICE, nel contesto dell’artrosi, richiede di considerare tossicità gastrointestinale, renale, epatica e cardiovascolare, fattori individuali e terapie concomitanti; associa una gastroprotezione al FANS. Qui questa raccomandazione resta attribuita al suo ambito. Non viene estesa automaticamente a qualsiasi dolore o trasformata in un protocollo personale.",
    "refs": [
      "R-COX",
      "NICE-COX"
    ],
    "coxCinema": false
  },
  {
    "id": "cox-09",
    "title": "Piastrine e aspirina: una somiglianza che non basta",
    "text": "L’aspirina acetila irreversibilmente la COX piastrinica; ibuprofene e naprossene non condividono quella modifica covalente. Ridurre un prodotto della stessa via non rende identici durata, evidenza clinica e impiego preventivo. Il cinema delle piastrine completa il quadro mostrando il ramo ADP, distinto dalla sintesi del trombossano.\n\nIl documento corrente di ibuprofene distingue la possibile interferenza dell’uso regolare prolungato con l’effetto dell’aspirina dall’uso occasionale, per il quale non considera probabile un effetto clinicamente rilevante. Le prove farmacodinamiche dipendono da sequenza e formulazione: non vengono convertite qui in un orario universale di assunzione. L’assenza di una misura nel cinema è intenzionale.\n\nCelecoxib non sostituisce la prevenzione antiaggregante. Per naprossene, osservazioni relativamente favorevoli sul rischio cardiovascolare non annullano il rischio e non autorizzano a usarlo come equivalente dell’aspirina. Quando cambia il farmaco occorre verificare quale effetto si sta cercando, quale fonte lo sostiene e in quale popolazione.",
    "refs": [
      "R-COX",
      "cox-ibuprofen",
      "cox-naproxen",
      "cox-celecoxib"
    ],
    "coxCinema": true
  },
  {
    "id": "cox-10",
    "title": "Riconciliare le fonti e controllare il ragionamento",
    "text": "I manuali e i corsi organizzano il ragionamento, ma non hanno tutti la stessa data né lo stesso grado di dettaglio. Le pagine selezionate di Katzung e Rang & Dale sono state distinte dalle slide Collino e Serpe. La pagina Katzung 743 era già presente nel registro dell’artrite e viene riutilizzata senza ricontarla come nuova lettura. Non è stata compiuta una lettura integrale dei corsi.\n\nSono stati corretti tre passaggi particolarmente importanti: le due attività enzimatiche non vanno confuse con due subunità dedicate; COX-2 non è soltanto un enzima patologico; la selettività non equivale a sicurezza assoluta. Affermazioni storiche su percentuali di rischio, disponibilità commerciale o superiorità dei trattamenti non vengono trasferite al presente.\n\nLa slide sul paracetamolo è stata letta per riconciliare il tratto biochimico. Non dimostra da sola un unico meccanismo completo di questo farmaco e non giustifica un nuovo profilo clinico. Le autoverifiche chiedono di spiegare relazioni e limiti: non certificano la capacità di prescrivere. Rimangono da approfondire altri intervalli, le sbobine narrative e ulteriori fonti autorizzate.",
    "refs": [
      "cox-reading",
      "CI-COX",
      "SI-COX"
    ],
    "coxCinema": false
  }
],...prior.sections],drugs:[...new Set([...prior.drugs,'ibuprofene','naprossene','celecoxib'])],targets:[...new Set([...prior.targets,'PTGS2'])]};
