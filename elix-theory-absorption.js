/* Original educational synthesis; selected sources and limits in the reading record. */
export const THEORY_ABSORPTION={
  "id": "assorbimento-distribuzione",
  "volume": 3,
  "title": "Assorbimento, distribuzione e biodisponibilità",
  "lead": "Dalla dose al circolo: confronta pasto, esposizione e accesso ai tessuti senza confondere le misure.",
  "format": "extended",
  "reviewedAt": "2026-12-07",
  "reviewStatus": "revisione_editoriale_mirata_eseguita_non_validazione_clinica",
  "readingManifest": "./data/absorption-bioavailability-reading.json",
  "coverage": "Dieci sezioni e otto autoverifiche; intervalli selezionati e confronto originale.",
  "sections": [
    {
      "id": "abs-percorso",
      "title": "Dalla compressa al bersaglio: separare le domande",
      "text": "Ingerire una compressa è l’inizio di un percorso. La forma farmaceutica deve rendere disponibile il principio attivo nei liquidi gastrointestinali; la sostanza deve superare la superficie assorbente e arrivare nel circolo. Una parte può essere trasformata prima di raggiungerlo. Dopo l’ingresso sistemico comincia un’altra domanda: dove si distribuisce il farmaco e quale quota può raggiungere il bersaglio?\n\nPer questo dose somministrata, quantità assorbita, concentrazione plasmatica ed effetto non sono sinonimi. Una dose ha unità di massa; una concentrazione aggiunge un volume al denominatore; una frazione è adimensionale. Prima di confrontare due numeri, chiedi quale sostanza è stata misurata e quale sia il riferimento.\n\nIl percorso collega tre esempi già presenti: rivaroxaban, amlodipina e nitroglicerina. Non sono alternative terapeutiche fra loro. Servono per vedere come prodotto, pasto e via cambino il significato di un dato. La scheda scientifica resta distinta dall’identità chimica del catalogo.",
      "refs": [
        "K-ABS",
        "S-ABS"
      ]
    },
    {
      "id": "abs-membrane",
      "title": "Rilascio, dissoluzione e attraversamento non coincidono",
      "text": "Una molecola non attraversa la mucosa soltanto perché la compressa si è disgregata. Disgregazione e dissoluzione preparano la sostanza al contatto con una barriera; permeabilità e trasportatori regolano poi il passaggio. Una buona affinità per i lipidi può favorire l’ingresso nella membrana, ma una scarsa solubilità nei liquidi può limitare la quantità disponibile.\n\nIl pH modifica la proporzione fra specie ionizzata e non ionizzata di un acido o una base debole. Non identifica da solo il luogo in cui avverrà la maggior parte dell’assorbimento: superficie, tempo di contatto, perfusione, integrità della mucosa e formulazione agiscono insieme. Una regola sullo stomaco dedotta soltanto dal pKa trascura questi fattori.\n\nI trasportatori possono favorire l’ingresso oppure il ritorno verso il lume. L’efflusso non è una trasformazione chimica della molecola; il metabolismo lo è. Nella mappa le frecce descrivono passaggi distinti, senza assegnare a tutti i farmaci una percentuale fissa di perdita.",
      "refs": [
        "K-ABS",
        "R-ABS",
        "S-ABS"
      ]
    },
    {
      "id": "abs-f",
      "title": "F: la quota immodificata che raggiunge il circolo",
      "text": "La biodisponibilità assoluta F esprime la frazione della dose che arriva immodificata nella circolazione sistemica. Non misura la sola attraversabilità della mucosa. Anche un assorbimento intestinale esteso può essere seguito da trasformazione nella parete intestinale o nel fegato prima dell’ingresso sistemico.\n\nCome schema concettuale si può scomporre F in frazione assorbita e quote che sfuggono alle perdite presistemiche intestinali ed epatiche. La scomposizione aiuta a porre domande, ma non attribuisce automaticamente valori a ciascun passaggio. Una misura globale bassa non permette di distinguere da sola dissoluzione insufficiente, efflusso o metabolismo.\n\nPer via endovenosa l’ingresso sistemico è il riferimento completo. Questo non significa che la concentrazione rimanga costante: distribuzione ed eliminazione operano anche dopo un’iniezione. Per una via extravascolare si devono tenere distinti il processo d’ingresso e ciò che accade alla sostanza già entrata.",
      "refs": [
        "K-ABS",
        "R-ABS",
        "S-ABS"
      ]
    },
    {
      "id": "abs-auc",
      "title": "AUC, picco e tempo del picco rispondono a domande diverse",
      "text": "L’area sotto la curva concentrazione-tempo, AUC, riassume l’esposizione nel compartimento misurato durante un intervallo definito. Il picco Cmax descrive il valore massimo osservato; Tmax il momento in cui compare. Due profili possono avere un’area simile e picchi diversi: la stessa esposizione complessiva non implica la stessa rapidità d’ingresso.\n\nPer stimare F confrontando una via extravascolare con quella endovenosa, le aree vanno normalizzate per le rispettive dosi. Il rapporto semplice fra aree presuppone dosi uguali. Servono inoltre condizioni di confronto appropriate, stessa specie misurata e una cinetica che renda valida la normalizzazione; cambiamenti della clearance o non linearità impediscono scorciatoie.\n\nAnche il denominatore temporale conta: un’area fino all’ultimo campione non è automaticamente l’area estrapolata all’infinito. Un campionamento che perde il picco può alterare la stima di Cmax. Il laboratorio usa rapporti documentati, senza ricostruire curve individuali da pochi valori riassuntivi.",
      "refs": [
        "K-ABS",
        "S-ABS",
        "ICH-ABS"
      ],
      "formula": "F = (AUC extravascolare / dose extravascolare) / (AUC EV / dose EV)"
    },
    {
      "id": "abs-pasto",
      "title": "Pasto e dose: un confronto che cambia con il contesto",
      "text": "La domanda «il cibo aumenta l’assorbimento?» è incompleta. Occorre nominare la sostanza, la formulazione, la dose e la condizione studiata. Nel laboratorio, il confronto tra digiuno e pasto resta sempre interno allo stesso contesto: non confrontare direttamente l’altezza di una barra fra medicinali diversi.\n\nPer rivaroxaban 10 mg il cibo non modifica AUC/Cmax; con 20 mg l’AUC media aumenta del 39% rispetto al digiuno. È un incremento relativo dell’esposizione, non 39 punti percentuali di biodisponibilità. Per amlodipina il documento UK non descrive una variazione della biodisponibilità dovuta al pasto. I tre casi smentiscono una regola universale sul cibo.\n\nLe barre normalizzate aiutano a leggere il rapporto. Una barra 139 indica 139 rispetto al riferimento 100 dello stesso confronto; non indica una F del 139%, una concentrazione bersaglio o maggiore efficacia. Le quantità scritte nei selettori identificano studi e prodotti: non sono un invito a scegliere una dose.",
      "refs": [
        "EMA-ABS",
        "AMLO-ABS"
      ],
      "absorptionLab": true
    },
    {
      "id": "abs-vie",
      "title": "Cambiare via non conserva automaticamente la dose",
      "text": "La circolazione portale porta al fegato il materiale assorbito dal tratto gastrointestinale. La quota assorbita attraverso la mucosa sublinguale segue un accesso diverso al circolo. Questo rende la nitroglicerina un esempio utile di rapporto fra via e primo passaggio, già sviluppato nel percorso nitrati–cGMP.\n\nBisogna però distinguere ciò che viene assorbito dalla mucosa da ciò che viene deglutito. Il nome della via non garantisce che l’intera dose segua lo stesso percorso né che la biodisponibilità sia completa. Anche formulazione, tempo di contatto e condizioni del sito di somministrazione contribuiscono all’ingresso.\n\nUna formulazione per un uso locale può essere progettata per limitare l’esposizione sistemica; in quel caso una F bassa non è necessariamente un difetto. L’obiettivo clinico precede il giudizio sul numero. Per passare da una via a un’altra occorrono dati del prodotto e indicazioni pertinenti, senza ricavare equivalenze di milligrammi dalla sola figura.",
      "refs": [
        "K-ABS",
        "R-ABS",
        "NIT-REUSE"
      ]
    },
    {
      "id": "abs-distribuzione",
      "title": "Dal plasma ai tessuti: perfusione, barriere e legami",
      "text": "Il plasma è il compartimento da cui spesso si preleva un campione; non coincide con ogni sede d’azione. Il raggiungimento dei tessuti dipende dal flusso ematico, dall’accesso attraverso le barriere, dal legame e dall’affinità della sostanza per i diversi ambienti. La concentrazione nel sangue può quindi cambiare anche perché il farmaco si ridistribuisce.\n\nLa quota libera e quella legata alle proteine sono in equilibrio reversibile. Il legame non rende una molecola permanentemente inutilizzabile: mentre la quota libera si sposta, altro farmaco può dissociarsi. Allo stesso tempo, una percentuale legata elevata non dimostra da sola che il volume di distribuzione sia piccolo, perché conta anche il legame nei tessuti.\n\nL’accesso al bersaglio dipende dalla sua posizione. Un recettore sulla superficie cellulare richiede un percorso diverso da un bersaglio intracellulare. Un singolo valore plasmatico non descrive l’occupazione recettoriale in ogni organo; la traduzione da farmacocinetica a risposta richiede ulteriori informazioni.",
      "refs": [
        "R-ABS",
        "S-ABS"
      ]
    },
    {
      "id": "abs-vd",
      "title": "Volume apparente: una relazione, non un organo",
      "text": "Il volume apparente di distribuzione mette in relazione la quantità di sostanza presente nell’organismo e la concentrazione plasmatica scelta come riferimento. Il numeratore non è sempre la dose ingerita: parte della dose può non essere entrata in circolo e parte può essere stata eliminata. Usare dose/concentrazione senza spiegare tempo, via e ipotesi può confondere Vd con Vd/F.\n\nImmagina due sistemi con la stessa quantità totale di una sostanza, ma con diversa tendenza a trattenerla nei tessuti. Se in uno la concentrazione plasmatica è più bassa, il rapporto quantità/concentrazione è più grande. Non occorre che esista davvero un serbatoio anatomico di quel volume.\n\nAnche il momento della misura conta: una fase iniziale di distribuzione non è equivalente a una situazione successiva. Le stime dipendono dal modello e dal parametro definito. La formula chiarisce il significato del rapporto, ma non assegna automaticamente un compartimento né determina l’effetto clinico.",
      "refs": [
        "R-ABS",
        "S-ABS"
      ],
      "formula": "Vd = quantità presente nell’organismo / concentrazione plasmatica"
    },
    {
      "id": "abs-confronti",
      "title": "Biodisponibilità, bioequivalenza e scelta terapeutica",
      "text": "La biodisponibilità relativa confronta due preparazioni o condizioni rispetto a un riferimento; non implica che quel riferimento sia la via endovenosa. La bioequivalenza è invece una valutazione con un disegno sperimentale e criteri specifici. Non si dimostra osservando soltanto che due grafici sembrano simili.\n\nICH M13A, in vigore nell’UE dal 25 gennaio 2025 per il suo ambito applicativo, usa normalmente intervalli di confidenza al 90% dei rapporti delle medie geometriche di AUC e Cmax, entro 80–125%. Non è una tolleranza del contenuto di principio attivo né una regola applicata indiscriminatamente a ciascun valore individuale o a Tmax. Restano ambiti e condizioni particolari da verificare.\n\nLa slide Collino II su una diversa formulazione orale di semaglutide è stata esaminata come esempio di formulazioni con dosi differenti. Non ne importiamo qui una tabella di sostituzione o una notizia di disponibilità: richiederebbe una verifica specifica. Anche nel rivaroxaban il confronto farmacocinetico non sostituisce i criteri clinici di prescrizione.",
      "refs": [
        "ICH-ABS",
        "C2-ABS",
        "ESC-ABS"
      ]
    },
    {
      "id": "abs-fonti",
      "title": "Come leggere i conflitti senza appiattire le fonti",
      "text": "Le fonti didattiche condensano spesso un argomento in una tabella. Nella sbobina Collino dell’11 novembre 2025 compaiono generalizzazioni sui DOAC che non distinguono dose, cibo e metabolismo. Il profilo di rivaroxaban mantiene invece esplicite queste condizioni, e non trasferisce una proprietà a tutta la classe.\n\nAnche due documenti di prodotto possono riportare stime differenti. Il profilo di amlodipina già presente usa un contesto USA; il riscontro UK riporta intervalli e un metodo di legame diversi. Le misure restano attribuite alla loro fonte: non si sceglie un numero medio fra le due. Il nuovo confronto utilizza soltanto la concordanza qualitativa sull’assenza di un effetto del cibo.\n\nSono stati letti intervalli circoscritti e controllate figure selezionate. Il capitolo è una sintesi originale per lo studio; non una revisione clinica indipendente, una monografia esaustiva o una verifica della disponibilità italiana. Le pagine e i limiti sono consultabili nel registro collegato.",
      "refs": [
        "FII-ABS",
        "AMLO-ABS",
        "UK-ABS"
      ]
    }
  ],
  "checks": [
    {
      "question": "La frazione assorbita è sempre uguale a F?",
      "answer": "No. Le perdite presistemiche possono ridurre l’arrivo del composto immodificato nel circolo."
    },
    {
      "question": "Quando basta il rapporto AUC orale/AUC EV?",
      "answer": "A dosi uguali e con condizioni farmacocinetiche di confronto appropriate; altrimenti serve la normalizzazione per dose."
    },
    {
      "question": "AUC maggiore significa necessariamente Cmax maggiore?",
      "answer": "No. Area, picco e tempo del picco descrivono aspetti diversi."
    },
    {
      "question": "AUC +39% significa F aumentata di 39 punti?",
      "answer": "No. È un rapporto relativo rispetto alla condizione di riferimento."
    },
    {
      "question": "Il pasto modifica tutti i medicinali allo stesso modo?",
      "answer": "No. Sostanza, prodotto e dose identificano il contesto."
    },
    {
      "question": "Nel Vd il numeratore è sempre la dose ingerita?",
      "answer": "No. È la quantità presente nell’organismo nel modello e nel momento considerati."
    },
    {
      "question": "80–125% è la quantità consentita di principio attivo in una compressa?",
      "answer": "No. Il criterio descritto riguarda intervalli di confidenza dei rapporti dei parametri PK."
    },
    {
      "question": "Una F più alta permette di scegliere da soli una dose più bassa?",
      "answer": "No. Non sostituisce i criteri del prodotto e dell’indicazione clinica."
    }
  ],
  "references": [
    {
      "id": "K-ABS",
      "title": "Katzung · IX italiana 2014 / XII originale 2012",
      "detail": "PDF 66–68, stampate 46–48. Testo letto; controllo visivo 66,68. Numeri storici e indicazioni di via non trasformati in prescrizioni."
    },
    {
      "id": "R-ABS",
      "title": "Rang & Dale · VIII italiana 2016 / originale 2015",
      "detail": "PDF 180,183–185;180,183,184 già registrate. Testo letto, figura/formula 185 controllata. Pagine stampate non identificate."
    },
    {
      "id": "S-ABS",
      "title": "Loredana Serpe · Farmaco I",
      "detail": "PDF 41,43,48–50,57; slide 39,41,46–48,55. Figure 48,49,57 controllate. Docente da frontespizio già verificato; anno 2025–26 dal file."
    },
    {
      "id": "FII-ABS",
      "title": "Massimo Collino · Farmaco II ·11/11/2025",
      "detail": "Sbobina lezione 7: PDF 125–126 / stampate 10–11. Intestazione identificata a PDF 116, letta solo per identità. Tabella 126 controllata; limiti e generalizzazioni registrati."
    },
    {
      "id": "C2-ABS",
      "title": "Materiale Farmaco II attribuito a Collino",
      "detail": "PDF/slide 483, testo e tabella controllati; anno 2026–27 dal file. Contesto semaglutide non integrato come istruzione terapeutica."
    },
    {
      "id": "NIT-REUSE",
      "title": "Nitrati e cGMP · percorso già pubblicato",
      "detail": "Riuso delle sintesi; nessuna nuova pagina ricontata.",
      "url": "./data/nitrate-cgmp-reading.json"
    },
    {
      "id": "EMA-ABS",
      "title": "Xarelto · compresse · EMA / UE",
      "detail": "5.2 adulti PDF 112–113; confronto selettivo dei dati di assorbimento; Informazioni di prodotto aggiornate 22/09/2026 secondo EPAR; consultazione selettiva 07/12/2026",
      "url": "https://www.ema.europa.eu/en/documents/product-information/xarelto-epar-product-information_en.pdf"
    },
    {
      "id": "UK-ABS",
      "title": "Xarelto 20 mg · Bayer · UK",
      "detail": "4.1,4.3; passaggi 4.2/4.4;5.2 adulti;10; SmPC 14/11/2024; emc 27/11/2024; confronto con EMA 07/12/2026",
      "url": "https://www.medicines.org.uk/emc/product/2793/smpc"
    },
    {
      "id": "AMLO-ABS",
      "title": "Amlodipina 10 mg · Sandoz · UK",
      "detail": "5.2 e 10; Testo 27/07/2026; emc 06/10/2026; riscontro 07/12/2026",
      "url": "https://www.medicines.org.uk/emc/product/4582/smpc"
    },
    {
      "id": "ICH-ABS",
      "title": "ICH M13A · EMA",
      "detail": "2.2.2.2;2.2.3.1;2.2.4; Step 5; in vigore UE 25/01/2025; riscontro 07/12/2026",
      "url": "https://www.ema.europa.eu/system/files/documents/scientific-guideline/ich-m13a-guideline-bioequivalence-immediate-release-solid-oral-dosage-forms_step-5_en.pdf"
    },
    {
      "id": "ESC-ABS",
      "title": "ESC 2024 · fibrillazione atriale",
      "detail": "Essential Messages, punto 12; Sintesi ufficiale ESC 2024; confronto selettivo 07/12/2026",
      "url": "https://www.escardio.org/static-file/Escardio/Guidelines/Products/Essential%20Messages/2024%20EM/Essential%20Messages_2024%20AFib.pdf"
    }
  ],
  "drugs": [
    "rivaroxaban",
    "amlodipina",
    "nitroglicerina",
    "enalapril"
  ],
  "targets": [
    "CACNA1C",
    "GUCY1A1"
  ],
  "relatedExistingChapterIds": [
    "pro-farmaci-metaboliti-attivi",
    "clearance-biliare-renale",
    "metabolismo-trasportatori"
  ],
  "sources": [],
  "review": "Sintesi didattica originale; prodotti e giurisdizioni distinti."
};
