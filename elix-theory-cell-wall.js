// Original educational synthesis; bounded provenance in the reading ledger.
export const THEORY_CELL_WALL = {
  "id": "antibiotici-beta-lattamici",
  "volume": 12,
  "title": "Antibatterici β-lattamici e parete cellulare",
  "lead": "Come si costruisce il peptidoglicano e dove si interrompe la sequenza: precursori citoplasmatici, trasporto di membrana, PBP e reticolazione. Il confronto fra β-lattamici, glicopeptidi, fosfomicina e cicloserina collega bersagli, accesso ed esposizione. Strutture, farmacocinetica delle penicilline e ipersensibilità distinguono proprietà di famiglia e singolo medicinale. Distribuzione, misure nei compartimenti e limiti degli impieghi di classe completano il raccordo con le patologie. Le cefalosporine permettono di separare generazione, spettro, enzimi e riconoscimento di PBP2a.",
  "sections": [
    {
      "id": "peptidoglicano",
      "title": "Peptidoglicano come bersaglio",
      "refs": [
        "KATZ-PARETE",
        "DAB-PARETE",
        "MONTEIRO"
      ],
      "text": "Le penicillin-binding proteins catalizzano reazioni nella sintesi della parete batterica. I β-lattamici possono inattivare queste proteine e ostacolare la reticolazione del peptidoglicano, con conseguenze importanti nei batteri in crescita.\n\nIl peptidoglicano è una rete che avvolge la cellula batterica e contribuisce a mantenerne forma e resistenza meccanica. Il nome richiama le sue due componenti: catene di zuccheri e brevi sequenze peptidiche. Gli zuccheri N-acetilglucosamina, abbreviata NAG o GlcNAc, e acido N-acetilmuramico, NAM o MurNAc, si alternano lungo le catene. Ai residui di NAM sono legati i peptidi che consentono di collegare fra loro catene vicine.\n\nOccorre distinguere il singolo precursore dalla rete matura. Il precursore pentapeptidico porta una terminazione D-Ala–D-Ala; durante la transpeptidazione classica viene liberata l’alanina terminale e si forma il collegamento con un altro peptide. Perciò non si deve cercare necessariamente un pentapeptide intatto in ogni unità della parete già assemblata. La reazione modifica proprio la struttura che ha riconosciuto.\n\nNei disegni didattici può comparire un ponte di cinque glicine. È una caratteristica utile per studiare Staphylococcus aureus, ma non una formula universale del peptidoglicano. Composizione dei peptidi e collegamenti variano fra specie. Anche una figura corretta diventa fuorviante se il suo esempio viene attribuito indistintamente a tutti i batteri.\n\nUn danno alla costruzione della rete può compromettere la capacità di sopportare le forze osmotiche. Il collegamento fra sintesi della parete, crescita batterica e lisi è quindi un rapporto funzionale: non basta immaginare il farmaco come una sostanza che perfora immediatamente qualsiasi cellula.",
      "formula": "Catena di zuccheri NAG–NAM + peptidi collegati fra catene → rete di peptidoglicano. Il ponte pentaglicinico è un esempio specifico."
    },
    {
      "id": "selettivita-parete",
      "title": "Selettività antibatterica",
      "refs": [
        "KATZ-PARETE",
        "RANG-ACCESSO",
        "DM-IMIPENEM"
      ],
      "text": "Le cellule umane non producono peptidoglicano, circostanza che contribuisce alla selettività dei farmaci. Ciò non significa assenza di tossicità: reazioni di ipersensibilità e altri eventi avversi sono possibili.\n\nLa selettività e l’accesso al bersaglio sono problemi diversi. Nei Gram positivi il peptidoglicano forma uno strato spesso all’esterno della membrana citoplasmatica. Nei Gram negativi si trova nel periplasma, fra membrana citoplasmatica e membrana esterna. Quest’ultima può ostacolare l’ingresso di un antibiotico anche quando il bersaglio che esso dovrebbe colpire è presente.\n\nUna PBP è una proteina con attività enzimatica, non un recettore di segnalazione dell’ospite. Una β-lattamasi è invece un enzima che può inattivare il farmaco. Le due proteine non vanno confuse perché entrambe interagiscono con un β-lattamico: una partecipa alla costruzione della parete, l’altra può impedire che il farmaco raggiunga efficacemente il suo obiettivo.\n\nAnche la posizione della reazione cambia il percorso richiesto alla molecola. Fosfomicina deve raggiungere un enzima citoplasmatico; i β-lattamici agiscono su PBP accessibili dal lato esterno della membrana citoplasmatica, periplasmatico nei Gram negativi. Non esiste quindi un unico requisito di penetrazione valido per tutti gli inibitori della parete.\n\nLa scheda di imipenem/cilastatina richiama inoltre reazioni di ipersensibilità ed eventi neurologici. L’assenza del peptidoglicano nelle cellule umane spiega una parte della selettività, ma non permette di dedurre la sicurezza di un medicinale dalla sola collocazione del bersaglio."
    },
    {
      "id": "precursori-citoplasmatici",
      "title": "Preparare i precursori: fosfomicina e cicloserina",
      "refs": [
        "DAB-PARETE",
        "KATZ-ALTRI",
        "EMA-FOS-MOA",
        "DCS"
      ],
      "text": "La costruzione inizia nel citoplasma con precursori attivati, prima che il materiale venga esposto sulla superficie esterna della membrana. Le sigle UDP-GlcNAc e UDP-MurNAc indicano zuccheri associati a un nucleotide; non descrivono ancora una catena di peptidoglicano. La successione delle reazioni prepara sia la componente zuccherina sia il peptide necessario alla successiva reticolazione.\n\nMurA catalizza il trasferimento di un gruppo enolpiruvile dal fosfoenolpiruvato all’UDP-N-acetilglucosamina, in una tappa iniziale della via che conduce al precursore del NAM. Fosfomicina interferisce con questa reazione. Il blocco è dunque a monte dell’assemblaggio della parete: non è una PBP inibita e non è un legame crociato già formato che viene tagliato. Questo spiega perché un farmaco possa essere classificato come attivo sulla parete pur avendo il proprio bersaglio nel citoplasma.\n\nUn’altra preparazione necessaria riguarda la D-alanina. L’alanina racemasi permette la conversione fra L-alanina e D-alanina; la D-alanil-D-alanina ligasi unisce due residui di D-alanina. Il dipeptide ottenuto partecipa alla formazione del precursore pentapeptidico. Racemizzazione e formazione del dipeptide sono due reazioni differenti e richiedono enzimi differenti.\n\nLa cicloserina, analogo della D-alanina, interferisce con entrambi questi enzimi. Limitarsi alla freccia che indica l’alanina racemasi in uno schema non restituisce l’intero meccanismo. Il confronto con fosfomicina permette di separare due punti di vulnerabilità: preparazione dello zucchero muramico e preparazione della terminazione peptidica.\n\nQuesta organizzazione aiuta anche a leggere la resistenza. Se un farmaco deve entrare nel citoplasma, la sua disponibilità intracellulare è parte del problema; riconoscere il bersaglio biochimico non dimostra che ogni batterio sensibile in teoria sia raggiungibile dal farmaco. Le proprietà di ingresso e il bersaglio vanno studiati insieme, mantenendo distinta la successiva scelta clinica.",
      "formula": "Precursore zuccherino: MurA ← fosfomicina. Terminazione peptidica: alanina racemasi e D-Ala–D-Ala ligasi ← cicloserina. Schema dei bersagli, non delle dosi."
    },
    {
      "id": "trasporto-e-riciclo",
      "title": "Lipidi I e II: trasferire un precursore attraverso la membrana",
      "refs": [
        "DAB-PARETE",
        "APP-PARETE",
        "KATZ-ALTRI"
      ],
      "text": "Il materiale preparato nel citoplasma deve arrivare sul lato della membrana dove avviene l’assemblaggio della parete. La membrana lipidica separa questi ambienti: un precursore idrofilo associato a UDP non può essere trattato come se fosse già disponibile all’esterno. Interviene un trasportatore lipidico, il bactoprenolo, indicato anche come undecaprenile per la sua catena a 55 atomi di carbonio.\n\nNella rappresentazione essenziale, il trasportatore nella forma monofosfato riceve il gruppo MurNAc-pentapeptide. Si forma il lipide I, nel quale il precursore è ancorato al trasportatore attraverso un ponte pirofosfato. L’aggiunta di GlcNAc produce il lipide II: ora sono presenti entrambi gli zuccheri dell’unità disaccaridica, oltre al peptide. Lipide I e lipide II non sono due nomi alternativi dello stesso intermedio.\n\nL’unità legata al lipide II viene resa disponibile sul lato esterno della membrana citoplasmatica e incorporata nel polimero. «Esterno» va riferito a questa membrana: nei Gram negativi il processo si svolge nel compartimento periplasmatico, non necessariamente oltre l’intero involucro batterico. La distinzione evita di rappresentare il precursore come una sostanza secreta liberamente nell’ambiente.\n\nDopo il trasferimento dell’unità, il trasportatore deve essere recuperato per un altro ciclo. La defosforilazione del bactoprenolo pirofosfato permette il ritorno a una forma utilizzabile. Bacitracina interferisce con questo riciclo. Il risultato è un ostacolo alla fornitura di nuove unità di parete, anche se il farmaco non blocca direttamente la transpeptidasi.\n\nLa logica del ciclo è più utile della memorizzazione di una sequenza di frecce: preparare il materiale, caricarlo, trasferirlo e recuperare il vettore sono funzioni distinte. Un blocco del recupero può limitare i cicli successivi; non occorre che l’antibiotico colpisca tutte le reazioni della via per comprometterne il funzionamento.",
      "formula": "Precursore citoplasmatico → lipide I → lipide II → unità incorporata nella parete. Trasportatore liberato → riciclo → nuovo caricamento; bacitracina ostacola il riciclo."
    },
    {
      "id": "assemblaggio-parete",
      "title": "Allungare le catene e collegarle: due reazioni distinte",
      "refs": [
        "DAB-PARETE",
        "APP-PARETE",
        "KATZ-PARETE"
      ],
      "text": "Quando il precursore è disponibile sul lato esterno della membrana, restano due compiti: costruire le catene zuccherine e collegare le componenti peptidiche di unità vicine. Il primo viene descritto come transglicosilazione, il secondo come transpeptidazione. Confondere i due termini rende difficile capire perché farmaci diversi, pur ostacolando la stessa struttura finale, riconoscano oggetti molecolari differenti.\n\nLa transglicosilazione forma legami fra unità zuccherine, allungando la componente glicano del polimero. La transpeptidazione forma invece collegamenti fra peptidi. Nella reazione classica che interessa le PBP bersaglio dei β-lattamici, il riconoscimento della terminazione D-Ala–D-Ala si accompagna alla liberazione dell’alanina terminale e alla formazione del legame crociato. La rete acquista così connessioni fra catene, non soltanto una maggiore lunghezza.\n\nIl termine PBP comprende proteine con funzioni differenti nel metabolismo della parete. Non è corretto trasformare la numerazione di una tabella riferita a un batterio in una graduatoria universale di importanza o in un elenco di bersagli identici per tutti gli antibiotici. La specie, la singola PBP e l’affinità del composto devono essere riconosciute prima di generalizzare.\n\nL’effetto sulla crescita dipende anche dal ruolo delle reazioni interferite. Una cellula che sta costruendo e rimodellando la propria parete ha esigenze diverse da una struttura inerte. Il modello della sintesi chiarisce quindi perché la crescita sia rilevante per l’azione dei β-lattamici, senza trasformare questa relazione in una misura universale della velocità di uccisione.\n\nNel ripasso conviene chiedersi sempre quale legame si sta formando e quale componente viene riconosciuta dal farmaco. «Parete» indica il sistema su cui ricade l’effetto; «transpeptidasi», «precursore» e «trasportatore lipidico» precisano il livello del meccanismo.",
      "formula": "Transglicosilazione → allungamento delle catene zuccherine. Transpeptidazione → collegamenti fra peptidi di catene vicine."
    },
    {
      "id": "pbp-e-substrato",
      "title": "β-lattamici e vancomicina: enzima o substrato?",
      "refs": [
        "KATZ-PARETE",
        "KATZ-VANCO",
        "APP-PARETE"
      ],
      "text": "I β-lattamici interferiscono con le PBP coinvolte nella transpeptidazione. La relazione con il substrato D-Ala–D-Ala aiuta a comprendere il riconoscimento, ma l’effetto non si esaurisce nell’immagine di una molecola che occupa provvisoriamente una tasca. Si forma un legame covalente con il sito attivo della PBP, che ostacola la prosecuzione della reazione enzimatica.\n\nLa vancomicina segue una strategia diversa: riconosce la terminazione D-Ala–D-Ala del precursore del peptidoglicano. Qui l’oggetto legato è il substrato da utilizzare per costruire la parete, non la PBP. Il legame rende meno accessibile il materiale e ostacola le successive reazioni di assemblaggio, comprese polimerizzazione e reticolazione. Per questo è più preciso descrivere prima il riconoscimento del precursore e poi la conseguenza sulla sintesi.\n\nLa differenza suggerisce anche come interpretare alcuni meccanismi di resistenza. Una PBP con affinità ridotta per un β-lattamico e un precursore con una terminazione modificata rappresentano soluzioni biologiche differenti. Nel secondo caso, la sostituzione D-Ala–D-Lac può ridurre il legame della vancomicina; non si tratta della trasformazione di una PBP in un recettore alternativo. Questo è un esempio di meccanismo, non una descrizione esaustiva di tutte le resistenze ai glicopeptidi.\n\nLo stesso esito finale, una parete costruita in modo insufficiente, non implica dunque identità di bersaglio, accesso o spettro. Un confronto ragionato fra amoxicillina e vancomicina parte da questa distinzione e prosegue con le proprietà delle singole molecole. La classificazione «attivi sulla parete» consente di affiancarle nello studio, ma non le rende sostituibili in una terapia.",
      "formula": "β-lattamico → PBP, bersaglio enzimatico. Vancomicina → terminazione del precursore, substrato della via. Esito comune sulla parete, riconoscimento differente."
    },
    {
      "id": "pbp-funzioni",
      "title": "PBP diverse, funzioni diverse: leggere il bersaglio nel suo contesto",
      "refs": [
        "DAB-PBP",
        "APP-PARETE",
        "TAGUCHI",
        "DM-IMIPENEM",
        "EUCAST"
      ],
      "text": "La suddivisione della sintesi in tre fasi orienta nello spazio: preparazione nel citoplasma, trasferimento attraverso la membrana e assemblaggio sul suo lato esterno. Non è però una classificazione degli enzimi in tre categorie equivalenti. Nella fase finale collaborano proteine con attività differenti; attribuire a tutte le PBP ogni reazione di assemblaggio cancellerebbe proprio le distinzioni necessarie per capire il bersaglio.\n\nLe PBP di classe A possiedono un dominio che polimerizza la componente zuccherina e un dominio transpeptidasico. Le PBP di classe B hanno attività transpeptidasica e lavorano con proteine della famiglia SEDS, che forniscono l’attività di polimerizzazione. Lo studio sperimentale di Taguchi e collaboratori identifica FtsW come polimerasi del peptidoglicano settale, funzionale in complesso con la propria PBP di classe B. La stessa macchina può dunque riunire attività distribuite su proteine diverse: una PBP non deve necessariamente possedere entrambe le attività per partecipare alla costruzione della parete.\n\nAllungamento della cellula e formazione del setto richiedono una costruzione coordinata nello spazio. Interferire con l’organizzazione della parete laterale può alterare la forma; interferire con la divisione può impedire la separazione corretta delle cellule. Questi esiti morfologici aiutano a comprendere la funzione, ma non sono una scala universale della potenza dell’antibiotico. Numeri, abbondanza e denominazioni delle PBP vanno sempre riferiti alla specie e al sistema studiato.\n\nAnche l’affinità del farmaco deve essere descritta in modo specifico. La scheda di imipenem distingue il profilo di legame alle PBP di Escherichia coli da quello di Pseudomonas aeruginosa: non propone un’unica PBP bersaglio valida per tutti i batteri. Il collegamento con la scheda della molecola è utile proprio per passare dalla famiglia chimica al singolo composto.\n\nInfine, riconoscere una PBP in una cellula non equivale a dimostrare la sensibilità clinica dell’isolato. Contano l’interazione con il farmaco, la funzione che rimane disponibile, l’accesso e l’esposizione. Le categorie dell’antibiogramma richiedono il loro contesto interpretativo; non possono essere assegnate contando le PBP in una figura.",
      "formula": "Funzione enzimatica → ruolo nella crescita o nella divisione → interazione con il farmaco. La sigla PBP, da sola, non definisce né tutte le attività né la sensibilità."
    },
    {
      "id": "lisi-e-rimodellamento",
      "title": "Dall’inibizione alla morte: rimodellamento della parete e autolisi",
      "refs": [
        "DAB-PBP",
        "APP-PARETE",
        "KATZ-LISI",
        "RANG-LISI",
        "CHO"
      ],
      "text": "Una parete batterica in crescita non è un involucro già completato al quale si aggiungono soltanto nuove unità. Deve essere costruita e rimodellata in modo coordinato. Enzimi capaci di tagliare legami del peptidoglicano partecipano a questo rinnovamento; quando la loro attività contribuisce alla distruzione della cellula, viene richiamato il concetto di autolisi. Il taglio della parete non è quindi, in ogni situazione, un evento anomalo: il problema è il rapporto fra costruzione, riorganizzazione e integrità della rete.\n\nL’inibizione delle PBP transpeptidasiche ostacola la corretta reticolazione. Se la costruzione della parete diventa insufficiente rispetto alle esigenze della crescita e al rimodellamento, la rete può perdere integrità e la cellula può andare incontro a lisi. Il β-lattamico non va descritto come un enzima che digerisce direttamente il peptidoglicano: il primo evento farmacologico riguarda il bersaglio, mentre il danno cellulare deriva dalle conseguenze del suo blocco.\n\nKatzung distingue l’inibizione della transpeptidazione dalla spiegazione completa della morte batterica, richiamando autolisine e morfogenesi. Una formulazione storica presente in Rang attribuisce invece l’esito finale all’inattivazione di un inibitore degli enzimi autolitici. Questa seconda descrizione non va elevata a regola unica per tutte le specie e tutti i β-lattamici. Il coinvolgimento del rimodellamento è un principio utile; la sequenza regolatoria precisa richiede prove riferite al sistema studiato.\n\nGli esperimenti descritti da Cho e collaboratori aggiungono un esempio di conseguenza del blocco: la produzione di materiale di parete non adeguatamente assemblato può alimentare un ciclo improduttivo di sintesi e degradazione, consumando risorse cellulari e contribuendo all’attività letale. È un modello sperimentale che amplia il ragionamento oltre il semplice arresto di un enzima, non una spiegazione clinica universale o un nuovo bersaglio terapeutico già validato.\n\nPer interpretare un esperimento occorre infine separare tre osservazioni: arresto della crescita, perdita di vitalità e lisi. La morfologia e la torbidità della coltura non misurano da sole tutte e tre. L’assenza di una lisi evidente non dimostra automaticamente che il farmaco sia inattivo, né permette di attribuire una resistenza. Il capitolo generale sugli antibatterici approfondisce la distinzione fra MIC e uccisione; qui il punto è seguire il passaggio dal bersaglio alla risposta cellulare senza confondere il meccanismo con la misura dell’effetto.",
      "formula": "PBP inibite → reticolazione compromessa → squilibrio nella costruzione e nel rimodellamento → danno cellulare. Crescita, vitalità e lisi restano osservazioni distinte."
    },
    {
      "id": "famiglie-e-associazioni",
      "title": "Classi chimiche e associazioni: riconoscere il ruolo di ogni componente",
      "refs": [
        "DAB-PARETE",
        "APP-PARETE",
        "KATZ-VANCO",
        "DM-IMIPENEM",
        "DAB-STRUTTURA-PK",
        "RANG-PK",
        "ZAV-SMPC"
      ],
      "text": "Penicilline, cefalosporine, carbapenemi e monobattami sono quattro famiglie di antibatterici β-lattamici. Condividono l’anello che dà nome alla classe, ma differiscono per altre parti della struttura e per proprietà farmacologiche e microbiologiche. La classificazione chimica e la collocazione nella via della parete rispondono quindi a domande diverse: quale struttura caratterizza il composto e quale processo viene interferito?\n\nAmoxicillina e imipenem sono esempi utili per ritrovare, rispettivamente, una penicillina e un carbapeneme già presenti nel catalogo. La parentela chimica non autorizza a trasferire da una molecola all’altra spettro, sensibilità alle β-lattamasi, distribuzione o indicazioni. Analogamente, glicopeptidi e fosfomicina appartengono al gruppo funzionale degli inibitori della parete senza diventare per questo β-lattamici.\n\nUn’associazione richiede inoltre di identificare la funzione di ciascun componente. In imipenem/cilastatina, il primo è l’antibatterico che interferisce con la sintesi della parete; la seconda inibisce la deidropeptidasi renale I dell’ospite, limitando il metabolismo renale di imipenem. Il nome associato non indica due carbapenemi e non dimostra che la cilastatina neutralizzi una β-lattamasi batterica.\n\nIl confronto con le associazioni che contengono un inibitore delle β-lattamasi deve dunque partire dal luogo e dall’enzima interessati. Proteggere un antibiotico da una via metabolica dell’ospite e proteggerlo da un meccanismo batterico di inattivazione sono due finalità differenti. La parola «inibitore» è incompleta finché non viene specificato che cosa venga inibito.\n\nL’anello β-lattamico è un’ammide ciclica a quattro atomi. Nelle penicilline è fuso a un anello tiazolidinico a cinque termini; nelle cefalosporine a un anello diidrotiazinico a sei. I carbapenemi hanno un diverso sistema biciclico, mentre nei monobattami l’anello β-lattamico non è fuso a un secondo anello. Queste differenze descrivono l’architettura di base, non una graduatoria automatica di efficacia.\n\nAnche le catene laterali contano: modificare i sostituenti può cambiare stabilità chimica, interazione con proteine e accesso al bersaglio. Due molecole con lo stesso nucleo possono quindi comportarsi diversamente. L’apertura dell’anello da parte di una β-lattamasi e una trasformazione della catena laterale sono reazioni distinte; nel disegno bisogna riconoscere quale legame viene interessato.\n\nInfine, «inibitore delle β-lattamasi» è una definizione funzionale, non una quinta famiglia strutturale omogenea. Clavulanato possiede un anello β-lattamico; avibactam, associato a ceftazidima, è invece un inibitore non β-lattamico. La sua scheda descrive un’attività su determinati gruppi enzimatici, senza coprire tutte le β-lattamasi. Né la presenza dell’inibitore né la parentela chimica dimostrano, da sole, che un’associazione superi ogni resistenza.",
      "formula": "Imipenem → sintesi della parete batterica. Cilastatina → deidropeptidasi renale dell’ospite → minore metabolismo renale di imipenem."
    },
    {
      "id": "penicilline-farmacocinetica",
      "title": "Penicilline: dalla formulazione alla concentrazione nel sito d’infezione",
      "refs": [
        "DAB-STRUTTURA-PK",
        "KATZ-PK",
        "RANG-PK",
        "APP-PK",
        "AMOX-SMPC",
        "EMA-PKPD"
      ],
      "text": "Conoscere la PBP bersaglio chiarisce che cosa può fare una penicillina quando arriva al batterio. La farmacocinetica chiarisce invece quanta molecola raggiunge i diversi compartimenti e per quanto tempo rimane disponibile. L’anello comune non assegna a tutte le penicilline la stessa biodisponibilità, lo stesso legame proteico o la stessa emivita: questi dati appartengono a un composto e a condizioni di misurazione definite.\n\nL’assorbimento orale dipende anche dalla stabilità nell’ambiente gastrointestinale. Una molecola può essere attiva sul batterio in laboratorio e risultare poco adatta a quella via di somministrazione. Inoltre, il comportamento della sostanza e quello della preparazione farmaceutica vanno distinti. Una formulazione che rilascia lentamente il principio attivo può prolungarne l’ingresso nel sangue senza rendere necessariamente più lenta l’eliminazione della molecola già assorbita. Durata dell’assorbimento ed emivita di eliminazione non sono sinonimi.\n\nAmoxicillina offre un esempio concreto: la scheda delle capsule consultata descrive un buon assorbimento orale, non ridotto dall’assunzione contemporanea di cibo. Descrive anche un’eliminazione prevalentemente renale e una clearance che diminuisce al ridursi della funzione renale. Queste proprietà aiutano a collegare esposizione e condizioni dell’ospite; non autorizzano a estendere automaticamente le stesse istruzioni alle altre penicilline o ad altre formulazioni.\n\nLa distribuzione aggiunge un’altra distinzione. Trovare il farmaco nel plasma non dimostra una concentrazione efficace in ogni sede. La stessa scheda di amoxicillina segnala una distribuzione non adeguata nel liquido cerebrospinale: «ampiamente distribuito» non equivale dunque a «adatto a qualsiasi infezione». Il confronto fra infezione urinaria, polmonare e meningea richiede di considerare il compartimento interessato, oltre alla sensibilità del microrganismo.\n\nIl legame alle proteine plasmatiche distingue infine concentrazione totale e quota libera. Nel ragionamento PK/PD sui β-lattamici è quest’ultima a essere confrontata con la MIC nel tempo. Una percentuale di legame, isolata dal resto della farmacocinetica, non basta a prevedere l’efficacia. Per leggere correttamente una tabella occorre quindi identificare molecola, formulazione, via, popolazione studiata e parametro: una fascia numerica attribuita all’intera famiglia non sostituisce il dato pertinente.",
      "formula": "Formulazione e via → assorbimento; distribuzione e legame proteico → esposizione nei compartimenti; eliminazione → andamento nel tempo. Nessuno di questi passaggi è determinato dal solo anello β-lattamico."
    },
    {
      "id": "distribuzione-volume-esposizione",
      "title": "Distribuzione dei β-lattamici: volume apparente e forma della curva",
      "refs": [
        "DAB-DISTRIBUZIONE",
        "KATZ-DISTRIBUZIONE",
        "PK-ELIX"
      ],
      "text": "La distribuzione risponde a una domanda diversa dall’eliminazione: dove si trova il farmaco già entrato nell’organismo? Per molte penicilline la polarità favorisce una distribuzione prevalentemente extracellulare e limita l’accumulo nelle cellule. Ciò aiuta a leggere gli schemi con sangue, interstizio e spazio intracellulare, ma non autorizza a trattare le membrane come barriere assolute. Per raggiungere la parete batterica contano sia il passaggio nei compartimenti dell’ospite sia l’accesso al batterio: attraversare una cellula umana e attraversare la membrana esterna di un Gram-negativo sono problemi distinti.\n\nIl volume apparente di distribuzione, V, è il rapporto fra quantità di farmaco nell’organismo e concentrazione plasmatica. Non è una misura anatomica e non dice in quale organo si trovi la molecola. Una concentrazione plasmatica relativamente bassa può accompagnare una maggiore distribuzione fuori dal plasma; da questo dato, però, non si ricava automaticamente la concentrazione libera nel focolaio infettivo. Anche la categoria «lipofilo» descrive una tendenza fisicochimica, non garantisce attività contro un patogeno intracellulare né impone un’eliminazione epatica.\n\nPer capire perché «volume maggiore» non significhi sempre «esposizione minore», si può usare un modello dichiaratamente semplice: dose endovenosa istantanea, un solo compartimento, distribuzione immediata ed eliminazione lineare con clearance costante. La concentrazione iniziale è D/V, mentre l’area plasmatica totale sotto la curva è D/CL. A parità di dose e clearance, aumentare V abbassa la concentrazione iniziale e rallenta il decadimento, senza ridurre quell’area. È una conseguenza del modello, non il risultato di uno studio su una penicillina e non una proposta di dose.\n\nNella realtà, distribuzione, legame proteico e clearance possono cambiare insieme; inoltre una somministrazione orale o un’infusione introducono un ingresso nel tempo. Per questo bisogna specificare se si sta discutendo un picco, un’area plasmatica, una concentrazione tissutale o il tempo libero sopra MIC. Due curve con la stessa area possono trascorrere tempi differenti sopra la MIC. Il collegamento con le PBP rimane quindi temporale e locale: l’area da sola non sostituisce l’indice PK/PD pertinente né dimostra un’esposizione adeguata nel sito d’infezione.",
      "formula": "Modello monocompartimentale, bolo EV, CL costante: Cp(t) = (D/V) × exp[−(CL/V)t]; AUC₀–∞ = D/CL. V maggiore, con D e CL invariati: picco iniziale minore e decadimento più lento; area invariata."
    },
    {
      "id": "compartimenti-rapporti-penetrazione",
      "title": "Leggere la penetrazione: plasma, interstizio, cellule e liquidi biologici",
      "refs": [
        "DAB-DISTRIBUZIONE",
        "KATZ-DISTRIBUZIONE",
        "APP-DISTRIBUZIONE",
        "AMOX-SMPC"
      ],
      "text": "Dire che un antibiotico «penetra nel tessuto» lascia aperte molte domande. Una misura nel plasma, nel liquido interstiziale, nelle cellule o nel liquido che riveste l’epitelio polmonare non descrive lo stesso compartimento. Quest’ultimo è indicato come ELF, epithelial lining fluid: non coincide con la concentrazione dentro i macrofagi. Anche una misura complessiva del tessuto può mescolare spazi differenti. Prima di collegare il dato a una polmonite bisogna quindi chiarire quale sede è stata campionata e dove si trova il patogeno.\n\nUn rapporto tra concentrazione in un liquido biologico e concentrazione sierica è un confronto fra due misure, non una percentuale della dose che ha raggiunto quella sede. Il rapporto può dipendere dal momento del prelievo, dal ritardo della distribuzione e dal confronto fra quantità libera o totale. Un rapporto di concentrazioni misurato in un istante non equivale neppure al rapporto fra le rispettive aree sotto le curve. Senza queste informazioni, una tabella non consente di classificare gli antibiotici dal «migliore» al «peggiore».\n\nLiquor, bile, latte e umor acqueo aggiungono condizioni specifiche. Per il liquor, lo stato delle meningi può modificare la penetrazione: il dato ottenuto con infiammazione non va trasferito a meningi integre. Per il latte, rilevare una molecola non basta a definire beneficio o rischio per il lattante; la scheda del prodotto richiede una valutazione distinta. Per la bile, una concentrazione elevata non prova da sola che quella sia la principale via di eliminazione dell’intera dose. Concentrazione, quantità eliminata e sicurezza rispondono a domande diverse.\n\nL’amoxicillina offre un controllo concreto: lo SmPC UK consultato descrive la presenza in più tessuti e liquidi, ma segnala una distribuzione non adeguata nel liquido cerebrospinale. Questa informazione specifica impedisce di trasformare la generica diffusione delle penicilline nei liquidi corporei in una garanzia per il sistema nervoso centrale. I valori delle vecchie tabelle restano contesto didattico; per valutare un impiego servono preparazione, popolazione, metodo di misura, sensibilità del patogeno e prove cliniche riferite alla stessa situazione.",
      "formula": "Dato di penetrazione → identificare matrice, quota libera/totale, tempo e stato della barriera → confrontare l’esposizione pertinente al bersaglio. Un rapporto liquido/siero non è una quota della dose né una prova di efficacia."
    },
    {
      "id": "esposizione-parete",
      "title": "PK/PD e concentrazioni",
      "refs": [
        "EMA-PKPD",
        "EUCAST"
      ],
      "text": "Per numerosi β-lattamici conta il tempo durante il quale la frazione libera rimane sopra MIC del patogeno (fT>MIC). Questo non è lo stesso indice PK/PD che guida tutte le classi di antibiotici.\n\nIl simbolo f indica la frazione libera, mentre T richiama il tempo di esposizione. Una concentrazione misurata in un singolo istante non descrive da sola per quanto tempo il farmaco sia rimasto sopra la MIC. Anche la concentrazione totale e quella libera rispondono a domande diverse: il legame alle proteine va considerato quando si interpreta l’esposizione farmacologicamente pertinente.\n\nUn indice PK/PD non coincide con il suo obiettivo quantitativo. Il primo descrive quale relazione si studia fra concentrazione, tempo ed effetto; il secondo richiede un valore, un modello e un contesto. Non segue dalla sigla fT>MIC una percentuale universale valida per ogni β-lattamico, patogeno, sede o paziente. La guida EMA sullo sviluppo degli antimicrobici mantiene distinta la scelta dell’indice dalla definizione dell’obiettivo.\n\nLe categorie EUCAST comprendono una sensibilità associata al regime standard e una sensibilità che richiede esposizione aumentata. Esposizione non significa soltanto quantità somministrata: comprende modalità e tempi di somministrazione, distribuzione ed escrezione. Questa distinzione collega microbiologia e farmacocinetica senza ricavare una prescrizione da un singolo numero.\n\nIl capitolo generale sugli antibatterici sviluppa questi concetti; qui servono a completare il percorso dal bersaglio all’effetto. Conoscere la PBP non sostituisce la valutazione di come il composto raggiunga e mantenga un’esposizione pertinente nella sede dell’infezione."
    },
    {
      "id": "resistenza-parete",
      "title": "Resistenza",
      "refs": [
        "KATZ-PARETE",
        "KATZ-VANCO",
        "RANG-ACCESSO",
        "EUCAST",
        "DAB-STRUTTURA-PK",
        "KATZ-PK"
      ],
      "text": "β-lattamasi, modifica delle PBP, variazioni di permeabilità ed efflusso possono ridurre sensibilità. La MIC ha significato solo in relazione a specie, metodo e breakpoint pertinenti; non equivale da sola a una dose prescrivibile.\n\nQuesti meccanismi possono essere ordinati lungo il percorso del farmaco. Una barriera di ingresso limita l’accesso; un sistema di efflusso può ridurre la disponibilità locale; un enzima inattivante modifica la molecola; un bersaglio alterato riduce l’interazione utile. Il fatto che due isolati presentino ridotta sensibilità non dimostra che condividano lo stesso meccanismo.\n\nPer un β-lattamico, distinguere PBP e β-lattamasi è essenziale. Inibire una β-lattamasi può proteggere il farmaco da un determinato processo di inattivazione, ma non implica la correzione di una PBP poco affine o di ogni problema di permeabilità. La presenza della parola «inibitore» nel nome di un’associazione non equivale quindi a una garanzia di sensibilità.\n\nPer vancomicina, la modificazione della terminazione del precursore mette in evidenza un’altra possibilità: la cellula può conservare la costruzione della parete cambiando un elemento riconosciuto dall’antibiotico. Lo studio del bersaglio deve comprendere la struttura effettivamente riconosciuta, non soltanto il nome generale della via biosintetica.\n\nLe proprietà dell’involucro spiegano infine perché lo spessore della parete non sia una graduatoria di sensibilità. Una rete più sottile nei Gram negativi si accompagna a una membrana esterna che può limitare l’accesso. Quantità di peptidoglicano, presenza del bersaglio e sensibilità del singolo isolato sono informazioni collegate, ma non intercambiabili."
    },
    {
      "id": "ipersensibilita-beta-lattamici",
      "title": "Ipersensibilità: distinguere struttura chimica, reazione e anamnesi",
      "refs": [
        "DAB-STRUTTURA-PK",
        "RANG-PK",
        "CDC-ALLERGIA",
        "CDC-CROSS"
      ],
      "text": "La selettività per la parete batterica non impedisce reazioni immunitarie nell’ospite. I prodotti derivati dalle penicilline possono legarsi a proteine dell’organismo e formare strutture riconoscibili dal sistema immunitario. Il bersaglio antibatterico e il determinante antigenico appartengono quindi a due livelli diversi: spiegare l’interazione con una PBP non spiega da solo l’ipersensibilità.\n\nLa parola «allergia» deve essere collegata a una storia precisa. Il CDC distingue reazioni immediate, anche mediate da IgE, da reazioni ritardate che possono interessare cute o organi. Un disturbo gastrointestinale isolato, una familiarità o un’eruzione comparsa durante un’infezione non dimostrano automaticamente un’allergia alla penicillina. Sono essenziali il medicinale assunto, il tempo trascorso prima dei sintomi e la natura della reazione.\n\nLa parentela strutturale rende pertinente il problema della reattività crociata, ma non consente di assegnare un unico rischio a tutti i β-lattamici. Le indicazioni CDC distinguono situazioni e composti: una precedente reazione non si interpreta soltanto leggendo il nome della famiglia. La valutazione non può essere sostituita né da un divieto indiscriminato né da una rassicurazione basata sul solo cambio di antibiotico.\n\nL’eventuale verifica dell’etichetta di allergia è un percorso clinico. Le reazioni ritardate gravi richiedono una gestione specialistica e non rientrano nei normali percorsi di provocazione orale. Il punto didattico è separare evento avverso, sospetto immunologico e diagnosi documentata; questo schema non è un protocollo per scegliere o provare un farmaco.",
      "formula": "Evento riferito → identificare farmaco, tempi e manifestazioni → valutazione clinica pertinente. Etichetta di allergia, intolleranza e reattività crociata non sono sinonimi."
    },
    {
      "id": "meccanismo-e-patologie",
      "title": "Dal meccanismo alle patologie: mantenere distinte le domande",
      "refs": [
        "EMA-FOS-USO",
        "DM-IMIPENEM",
        "DAB-DISTRIBUZIONE",
        "APP-DISTRIBUZIONE",
        "CDC-GONORREA",
        "NIH-SIFILIDE",
        "AMOX-SMPC"
      ],
      "text": "Le infezioni urinarie, polmonari e del sistema nervoso centrale consentono di mettere alla prova il ragionamento senza trasformare la classificazione in una lista di prescrizioni. Il batterio può possedere la stessa via di sintesi della parete in sedi differenti, mentre cambiano il compartimento da raggiungere, la formulazione utilizzabile e le prove cliniche pertinenti.\n\nLa revisione europea della fosfomicina del 2020 distingue gli impieghi delle preparazioni orali da quelli endovenosi. Fra gli impieghi orali compare la cistite acuta non complicata in donne e adolescenti; per la via endovenosa l’ambito riguarda determinate infezioni gravi quando altri trattamenti non sono adatti. L’esempio mostra perché il nome del principio attivo e il bersaglio MurA non bastino a rendere equivalenti vie di somministrazione e situazioni cliniche. Non è una revisione completa delle indicazioni attuali di ogni prodotto nazionale.\n\nAnche un dato di distribuzione deve essere interpretato con cautela. La scheda statunitense consultata di imipenem/cilastatina non ne indica l’impiego nella meningite, perché sicurezza ed efficacia non sono state stabilite. Rilevare un farmaco nel liquor e disporre di un’indicazione clinica sono due livelli di evidenza differenti: non si può dedurre il secondo dal primo.\n\nPer collegare una scheda di molecola a un capitolo di patologia, la sequenza utile è quindi: identificare il bersaglio, verificare l’attività sul patogeno, considerare sede ed esposizione, poi controllare indicazioni, sicurezza e raccomandazioni specifiche. Questo capitolo sviluppa i primi collegamenti farmacologici; le fonti cliniche sono state confrontate soltanto nei passaggi dichiarati e la sintesi non costituisce una revisione clinica indipendente.\n\nAnche gli elenchi storici di impiego delle penicilline richiedono questa distinzione. La gonorrea è un esempio netto: i CDC non raccomandano penicillina per i ceppi circolanti negli Stati Uniti, per insufficiente sensibilità. La pagina clinica CDC indica ceftriaxone per la gonorrea non complicata; il fatto che entrambi appartengano ai β-lattamici non li rende intercambiabili. Qui il confronto serve a correggere l’attribuzione generica alla classe, senza introdurre uno schema terapeutico.\n\nPer la sifilide, le raccomandazioni NIH consultate per adulti e adolescenti con HIV sottolineano invece la scelta della preparazione di penicillina in rapporto a stadio e sedi interessate, compreso il sistema nervoso centrale. Per Staphylococcus aureus, lo SmPC dell’amoxicillina distingue la resistenza dovuta a penicillinasi e quella associata alla meticillino-resistenza: il solo nome della specie non predice sensibilità ad amoxicillina, e resistenza e virulenza non sono sinonimi. Infine, l’etichetta «polmonite pneumococcica» identifica agente e sede, ma non rende equivalenti tutte le penicilline. In ciascun esempio occorre tornare dal nome della classe al composto, alla formulazione e al contesto clinico."
    },
    {
      "id": "penicilline-proprieta-distinte",
      "title": "Tre proprietà da tenere separate: acido, enzimi e bersaglio",
      "refs": [
        "DAB-PEN-COMP",
        "KATZ-PEN-COMP",
        "FLUCLOX-SMPC"
      ],
      "text": "La classificazione delle penicilline diventa più utile quando risponde a domande distinte. Una molecola sopporta l’ambiente acido prima dell’assorbimento? Resiste all’idrolisi da parte di una specifica β-lattamasi? Riconosce le PBP del batterio considerato? Queste proprietà riguardano passaggi diversi e non si possono ricavare l’una dall’altra.\n\nPenicillina V offre un esempio: la possibilità di usarla per via orale non dimostra protezione dalle penicillinasi. Viceversa, definire una penicillina resistente alla penicillinasi non significa renderla resistente a ogni β-lattamasi. Le isoxazolilpenicilline sono studiate per la loro stabilità nei confronti delle penicillinasi stafilococciche; la flucloxacillina permette di collegare questo concetto a una scheda concreta. Lo spettro resta delimitato e la modificazione del bersaglio nei ceppi meticillino-resistenti costituisce un problema distinto.\n\nLe modifiche della catena laterale possono cambiare proprietà chimiche e biologiche, ma non esiste una sola modifica che spieghi tutte le penicilline a spettro esteso. Il gruppo amminico aiuta a riconoscere le aminopenicilline, come ampicillina e amoxicillina; non deve essere attribuito indistintamente a carbossi- e ureidopenicilline. Anche i nomi devono restare precisi: piperacillina è una penicillina, mentre piperazina non è un suo sinonimo farmacologico.\n\nUna classificazione per sottogruppi è dunque una mappa di proprietà, non una graduatoria dal farmaco debole al farmaco forte. La sensibilità dell’isolato, l’accesso alla sede e l’esposizione appropriata restano necessari per collegare il meccanismo a un’infezione. Nel laboratorio PBP confronta prima l’enzima che inattiva il farmaco e poi il bersaglio modificato: soltanto dopo sovrapponi la classificazione delle penicilline.",
      "formula": "Stabilità all’acido ≠ stabilità a una β-lattamasi ≠ affinità per una PBP modificata."
    },
    {
      "id": "penicilline-cibo-e-misure",
      "title": "Cibo e assorbimento: leggere il dato del singolo prodotto",
      "refs": [
        "DAB-PEN-COMP",
        "KATZ-PEN-COMP",
        "PENV-SMPC",
        "FLUCLOX-SMPC",
        "AMOX-SMPC"
      ],
      "text": "L’espressione «il cibo riduce l’assorbimento delle penicilline» è troppo ampia. Il confronto deve indicare la molecola e la formulazione: per un prodotto parenterale il passaggio gastrointestinale non esiste, mentre tra prodotti orali il rapporto con il pasto può differire. L’amoxicillina in capsule selezionata nel confronto è un controesempio alla generalizzazione: il suo documento riporta che il cibo non compromette l’assorbimento.\n\nPer le compresse di penicillina V e le capsule di flucloxacillina qui considerate, i documenti indicano un’assunzione lontano dai pasti o a stomaco vuoto. Queste indicazioni appartengono ai prodotti dichiarati. Non sono una ragione per spostare autonomamente gli orari di qualsiasi antibiotico né per dedurre una percentuale di perdita dell’effetto.\n\nOccorre inoltre riconoscere quale grandezza viene descritta. La concentrazione massima, Cmax, misura un picco; il tempo al picco, Tmax, descrive quando si raggiunge; l’area sotto la curva, AUC, descrive l’esposizione nel tempo. Un picco più basso può accompagnarsi a un ingresso più lento senza dimostrare, da solo, una minore quantità complessivamente assorbita. Nel documento della penicillina V i paragrafi sull’assunzione e sulla farmacocinetica usano formulazioni diverse: il confronto conserva questa distinzione invece di trasformarla in una percentuale unica.\n\nAnche «frazione assorbita» e «biodisponibilità assoluta» non sono sinonimi automatici. La seconda riguarda il farmaco che raggiunge la circolazione sistemica e richiede un confronto adeguato; la prima descrive il passaggio dalla sede di somministrazione. Per questo i nuovi profili non riciclano come F assoluta i numeri descritti soltanto come assorbimento. Analogamente, il recupero urinario di parentale più metabolita non va etichettato come percentuale di farmaco immodificato. Identificare la sostanza misurata rende il numero utilizzabile nello studio.",
      "formula": "Prima del numero: prodotto → via → popolazione → grandezza misurata → intervallo di raccolta."
    },
    {
      "id": "associazioni-inibitori",
      "title": "Antibiotico e inibitore: riconoscere due ruoli",
      "refs": [
        "KATZ-PEN-ASS",
        "DAB-PEN-ASS",
        "INHIB-PIPTAZ",
        "INHIB-AMOXCLAV"
      ],
      "text": "Un’associazione antibatterica si comprende seguendo separatamente ciascuna molecola. Piperacillina è una ureidopenicillina: il suo percorso termina sulle PBP coinvolte nella costruzione della parete. Tazobactam affronta un problema a monte, l’inattivazione da parte di determinati enzimi batterici. Amoxicillina e acido clavulanico offrono un secondo esempio della stessa organizzazione funzionale. La presenza dell’anello β-lattamico non rende uguali i compiti.\n\nImmaginiamo un batterio con una PBP sensibile, un accesso sufficiente al bersaglio e una sola β-lattamasi che inattiva l’antibiotico. Se l’inibitore scelto neutralizza quell’enzima nelle condizioni considerate, il farmaco può conservare l’attività sul bersaglio. Il ragionamento è condizionale: occorre verificare sia che l’enzima attacchi l’antibiotico, sia che l’inibitore agisca su quell’enzima. Non basta sapere che il batterio produce una «β-lattamasi».\n\nCambiamo una sola condizione. Se la β-lattamasi non è inibita, l’idrolisi può proseguire. Se cambia la PBP, proteggere il farmaco dall’idrolisi non ripristina automaticamente il riconoscimento del bersaglio. Se è limitato l’ingresso, il farmaco può restare integro ma non raggiungere un’esposizione sufficiente. Sono ostacoli diversi, che nel batterio reale possono presentarsi insieme. Il laboratorio li separa per rendere visibile il nesso fra causa e conseguenza.\n\nAnche l’identità chimica deve restare distinta dal medicinale: le schede di piperacillina e tazobactam descrivono componenti; il documento di prodotto consultato riguarda l’associazione endovenosa. Le indicazioni dell’associazione non diventano indicazioni della monoterapia con il solo inibitore. Analogamente, il clavulanato presente in una preparazione orale non autorizza a trasferire ogni caratteristica di quella preparazione ad altre proporzioni o vie di somministrazione.\n\nPer usare il confronto, osserva prima la scena senza inibitore e formula una previsione. Ripeti con l’inibitore, mantenendo invariato l’ostacolo. Se il risultato non cambia, chiediti quale passaggio sia rimasto irrisolto. Questo esercizio spiega la funzione dei componenti; non simula concentrazioni, dosi o probabilità di guarigione."
    },
    {
      "id": "associazioni-evidenza",
      "title": "Dalla protezione del farmaco alla prova clinica",
      "refs": [
        "INHIB-IDSA",
        "DAB-PEN-ASS"
      ],
      "text": "Una spiegazione biochimica plausibile non è da sola una dimostrazione di beneficio clinico. Fra l’esperimento e l’infezione intervengono sede, esposizione, carica batterica, caratteristiche dell’ospite e qualità della misura di sensibilità. Un risultato ottenuto in un contesto non si trasferisce senza verifica a tutti gli altri.\n\nLa guida IDSA del 30 luglio 2026, domanda 1.4, considera piperacillina/tazobactam un’alternativa nelle infezioni urinarie complicate da Enterobacterales produttori di ESBL in pazienti non critici e senza batteriemia concomitante; non la suggerisce per infezioni da ESBL fuori dal tratto urinario, anche con sensibilità in vitro. È un esempio circoscritto di come sede e gravità cambino l’interpretazione della stessa associazione. La guida 2026 sostituisce quella 2024: conservare soltanto la vecchia sintesi perderebbe questa distinzione.\n\nAnche la sicurezza appartiene al medicinale completo e al suo contesto. L’inibitore non cancella i possibili effetti indesiderati dell’antibiotico e non trasforma un rischio allergico in un problema di resistenza batterica. Nell’app le fonti delle schede restano accessibili, con prodotto e giurisdizione dichiarati. Questo approfondimento non propone dosi o un algoritmo terapeutico e non rappresenta una revisione clinica indipendente."
    },
    {
      "id": "cefalosporine-generazioni",
      "title": "Cefalosporine: una generazione non è una scala di potenza",
      "refs": [
        "CEPH-KATZ",
        "CEPH-RANG",
        "CEPH-DAB",
        "CEPH-APP",
        "ceph-ceftriaxone-uk",
        "ceph-ceftaz-uk"
      ],
      "text": "Le generazioni aiutano a organizzare una famiglia numerosa, ma comprimono molte proprietà in una sola etichetta. Le cefalosporine condividono un nucleo β-lattamico; le modifiche delle catene laterali possono influenzare riconoscimento delle PBP, accesso al batterio, sensibilità agli enzimi e comportamento nell’organismo. Una modifica favorevole per un passaggio non garantisce un vantaggio in tutti gli altri. «Più recente» non significa quindi «migliore per qualsiasi infezione».\n\nLa prima generazione comprende cefazolina e cefadroxil. Nella seconda convivono molecole differenti: alcune cefamicine, come cefoxitina e cefotetan, hanno caratteristiche che non vanno assegnate automaticamente a cefuroxima. Separare le molecole è essenziale anche quando si usa una tabella riassuntiva. Una colonna con un gruppo di microrganismi descrive al massimo un orientamento didattico, non certifica la sensibilità di un isolato né la disponibilità attuale di ogni nome elencato.\n\nCeftriaxone e ceftazidime rendono concreto il limite della classificazione. Entrambi appartengono alla terza generazione, ma Pseudomonas aeruginosa compare fra le specie resistenti a ceftriaxone; ceftazidime può essere attiva, con resistenza acquisita da considerare. Non si può quindi assegnare «attività antipseudomonas» all’intera generazione. Neppure lo spettro di ceftazidime deve essere letto come copertura universale dei Gram-negativi o come superiorità verso i Gram-positivi.\n\nLa classificazione diventa utile se accompagna un percorso di domande: quale composto, quale batterio, quale meccanismo di resistenza, quale sede e quale prodotto? Nel confronto interattivo mantieni inizialmente uguale la generazione e cambia molecola. Poi mantieni il problema biologico e confronta molecole di generazioni diverse. In questo modo il numero serve a orientarsi, mentre la spiegazione resta ancorata alle proprietà."
    },
    {
      "id": "cefalosporine-ampc",
      "title": "AmpC: distinguere induzione, idrolisi e coesistenza di resistenze",
      "refs": [
        "CEPH-KATZ",
        "CEPH-RANG",
        "CEPH-DAB",
        "ceph-idsa-2026"
      ],
      "text": "La resistenza enzimatica contiene almeno due domande. La prima riguarda quanta β-lattamasi viene prodotta, e se la sua espressione può aumentare. La seconda riguarda quanto efficacemente quell’enzima inattiva la molecola considerata. Un farmaco che induce poco la produzione dell’enzima può comunque essere un buon substrato per l’idrolisi. Al contrario, una maggiore stabilità all’idrolisi non implica che l’enzima sia assente.\n\nAmpC è una cefalosporinasi; in alcuni batteri la sua produzione può essere inducibile oppure diventare stabilmente elevata. Il risultato dipende dalla coppia batterio–farmaco e dai meccanismi che coesistono. L’esposizione antibiotica può inoltre favorire popolazioni resistenti già presenti: non occorre immaginare che ogni singola cellula acquisisca nello stesso momento la medesima proprietà.\n\nCefepime permette di separare i due aspetti: combina una bassa propensione all’induzione di ampC con relativa stabilità all’idrolisi da AmpC. La guida IDSA 2026 ne circoscrive l’impiego a organismi e risultati di sensibilità pertinenti. Richiama inoltre il problema delle ESBL concomitanti: il vantaggio rispetto ad AmpC non equivale a protezione da ESBL. Le prove cliniche discusse sono prevalentemente osservazionali, con limiti di confronto; qui non sono stati riletti gli studi sottostanti.\n\nPerciò un disegno con una sola β-lattamasi isola un rapporto causale, ma semplifica il batterio reale. Porine, efflusso, PBP e più enzimi possono modificare insieme il risultato. Anche quando una proprietà spiega un vantaggio microbiologico, non ne segue una garanzia di esito clinico. L’esercizio serve a riconoscere quale domanda manca, senza trasformare la stabilità enzimatica in una raccomandazione di trattamento."
    },
    {
      "id": "cefalosporine-pbp2a",
      "title": "Ceftarolina: cambiare il riconoscimento del bersaglio",
      "refs": [
        "CEPH-KATZ",
        "CEPH-DAB",
        "CEPH-APP",
        "ceph-zinforo-eu"
      ],
      "text": "La resistenza può dipendere dal bersaglio anche quando l’antibiotico non viene distrutto. Negli stafilococchi meticillino-resistenti, PBP2a permette di mantenere la costruzione della parete in presenza di molti β-lattamici che la riconoscono poco efficacemente. Aggiungere un inibitore di β-lattamasi affronta un problema diverso: proteggere il farmaco dall’idrolisi non modifica automaticamente la sua interazione con PBP2a.\n\nCeftarolina mostra un’altra possibilità: una cefalosporina capace di interagire con questo bersaglio. Ceftarolina fosamil è il profarmaco somministrato; ceftarolina è la componente attiva. Le due denominazioni descrivono tappe dello stesso percorso farmacologico, non due trattamenti da sommare. Il laboratorio rappresenta questa distinzione con una sequenza originale, senza riprodurre una struttura cristallografica né attribuire al movimento una velocità sperimentale.\n\nIl riconoscimento di PBP2a spiega un’attività microbiologica, ma non dimostra efficacia per ogni sede di infezione da MRSA. Per esempio, il documento europeo di Zinforo distingue le indicazioni autorizzate dalle popolazioni senza esperienza clinica, fra cui la polmonite comunitaria da MRSA. Il dettaglio impedisce di concatenare automaticamente «bersaglio riconosciuto», «patogeno sensibile» e «indicazione clinica dimostrata».\n\nLa quinta generazione è spesso utilizzata come etichetta didattica per molecole con attività verso MRSA. Non va interpretata come un insieme che comprende ogni proprietà delle generazioni precedenti. Nel confronto, passa dalla domanda sul bersaglio a quella sull’accesso e sugli enzimi: un miglior riconoscimento di una PBP non elimina gli altri ostacoli."
    },
    {
      "id": "cefalosporine-sicurezza",
      "title": "Sede, funzione renale e allergia: il contesto modifica il significato",
      "refs": [
        "CEPH-KATZ",
        "CEPH-RANG",
        "CEPH-DAB",
        "CEPH-APP",
        "ceph-cdc-allergy",
        "ceph-cefepime-uk",
        "ceph-ceftriaxone-uk"
      ],
      "text": "La stessa classificazione non stabilisce come un antibiotico si distribuisca e venga eliminato. La presenza nel liquor, per esempio, dipende dal composto e dalle condizioni della barriera. Non equivale a un’indicazione universale per la meningite. Le tabelle storiche descrivono un contesto didattico; per l’impiego occorrono prodotto, patogeno, popolazione e raccomandazioni pertinenti. Questo percorso non propone un algoritmo di trattamento della meningite.\n\nPer cefepime, la funzione renale collega eliminazione e sicurezza: una ridotta eliminazione può prolungare l’esposizione e contribuire alla neurotossicità. Nel prodotto consultato sono descritti encefalopatia e convulsioni. La lezione non consiste nell’attribuire una dose a una classe di pazienti, ma nel riconoscere che bersaglio batterico e rischio nell’ospite sono livelli differenti. Il numero della generazione non riassume entrambi.\n\nAnche «allergia alla penicillina» richiede una descrizione dell’evento. I CDC distinguono intolleranza, reazioni immediate e forme ritardate gravi; queste ultime richiedono valutazione specialistica e non un comune percorso di provocazione. Le fonti di prodotto conservano le proprie controindicazioni. Non è corretto dedurre dal solo anello β-lattamico né un divieto indistinto di tutte le cefalosporine per qualsiasi sintomo, né la sicurezza del cambio di farmaco.\n\nCeftriaxone aggiunge cautele specifiche per neonati, bilirubina e calcio endovenoso. Sono proprietà del prodotto e della popolazione, non effetti ricavabili dal meccanismo sulle PBP. Per studiare una scheda, separa quindi quattro livelli: interazione molecolare, attività microbiologica, esposizione nella sede e condizioni di sicurezza. La scheda è più utile quando rende visibili i passaggi ancora da verificare."
    },
    {
      "id": "cefalosporine-due-ingressi",
      "title": "Due ingressi diversi: nell’organismo e nel batterio",
      "refs": [
        "CEPH-KATZ",
        "CEPH-RANG",
        "PATH-DAB",
        "path-cefalexin-uk",
        "path-cefuroxime-uk"
      ],
      "text": "Per comprendere una cefalosporina bisogna prima indicare il confine che sta attraversando. L’assorbimento intestinale porta un farmaco, o il suo precursore, verso la circolazione dell’ospite. L’attraversamento della membrana esterna di un Gram-negativo porta invece l’antibiotico verso il periplasma batterico. Una molecola può essere adatta al secondo passaggio senza essere assorbibile per bocca: sono barriere con strutture e sistemi di trasporto diversi.\n\nCefalexina e cefazolina mostrano perché anche la via appartiene al singolo composto. La prima è impiegata in formulazioni orali; la seconda in prodotti parenterali. Entrambe vengono collocate nella prima generazione, ma la classificazione non rende equivalenti le vie, le esposizioni e gli impieghi. La capsula di cefalexina contiene una forma idrata: riconoscere quella forma evita di moltiplicare le sintesi contando il parentale e ogni sale o idrato come nuovi trattamenti.\n\nCefuroxima axetil aggiunge il concetto di profarmaco. La struttura assunta per bocca viene idrolizzata nella mucosa intestinale e nel sangue, liberando cefuroxima. Il processo favorisce un percorso di somministrazione della componente attiva; non è lo stesso evento con cui una β-lattamasi batterica apre l’anello e compromette l’azione antibatterica. Il verbo «idrolizzare» descrive una reazione, ma per capirne l’esito bisogna sapere quale legame cambia e quale prodotto si forma.\n\nNel laboratorio segui prima il percorso nell’organismo, poi passa al batterio. Il cambio di scala non rappresenta una seconda dose né una trasformazione fra cefuroxima e cefiderocol: sono due esempi distinti. I collegamenti alle schede mantengono visibili identità, formulazione e bersaglio."
    },
    {
      "id": "cefalosporine-pk-contesto",
      "title": "Leggere un profilo PK senza trasformarlo in una proprietà di classe",
      "refs": [
        "PATH-DAB",
        "CEPH-KATZ",
        "path-cefuroxime-uk",
        "path-fetcroja-eu"
      ],
      "text": "Una tabella generale può aiutare a riconoscere che molte cefalosporine vengono eliminate per via renale. Diventa fuorviante quando il suo intervallo numerico viene attribuito a qualunque molecola. Via, preparazione, sostanza misurata e popolazione sono parte del dato. Un’emivita non appartiene alla parola «cefalosporina»: appartiene a un composto misurato in determinate condizioni.\n\nPer le compresse di cefuroxima axetil, il pasto favorisce l’assorbimento; la riduzione farmacologica dell’acidità gastrica può modificarlo. Il dato sulla cefuroxima nel sangue descrive ciò che è stato liberato dal profarmaco. Da un picco plasmatico non si ricava da solo il valore della biodisponibilità assoluta, e dal contenuto della compressa non si deduce una conversione con il prodotto iniettabile. Il profilo mantiene esplicita la percentuale non riportata nella sezione consultata.\n\nCefiderocol viene invece somministrato per infusione. Il profilo distingue le misure di legame proteico, l’emivita negli adulti sani e il bilancio di una dose radiomarcata. «Quota della radioattività plasmatica», «radioattività recuperata nelle urine» e «farmaco immodificato nelle urine» hanno denominatori e significati diversi. Sommare o sostituire queste percentuali cancellerebbe la distinzione tra esposizione, trasformazione ed escrezione.\n\nLa funzione renale collega cinetica e sicurezza, ma il profilo non calcola una prescrizione. Le informazioni ottenute nel soggetto sano non descrivono automaticamente il paziente critico, la dialisi o la funzione renale in rapido cambiamento. Il confronto utile consiste nell’identificare che cosa è misurato e che cosa rimane da valutare, prima di confrontare due numeri."
    },
    {
      "id": "cefalosporine-sideroforo",
      "title": "Cefiderocol: sfruttare il ferro per raggiungere il periplasma",
      "refs": [
        "PATH-DAB",
        "PATH-APP",
        "path-fetcroja-eu",
        "path-idsa-crab"
      ],
      "text": "I Gram-negativi hanno una membrana esterna che separa l’ambiente dal periplasma. Per un β-lattamico non basta possedere una struttura capace di interagire con una PBP: deve raggiungerla mantenendo attività. Cefiderocol associa alla struttura cefalosporinica una componente siderofora capace di legare ferro extracellulare e sfruttare i sistemi batterici di captazione. Il trasporto sideroforo si aggiunge alla diffusione attraverso porine; non trasforma il farmaco in un nutriente innocuo né dimostra che ogni batterio lo trasporti allo stesso modo.\n\nIl laboratorio scompone il percorso in quattro posizioni: legame al ferro, membrana esterna, periplasma e PBP. Introduci poi un ostacolo alla volta. Se cambia la captazione, può diminuire l’accesso. Se un enzima riesce a idrolizzare il farmaco, arrivare nel periplasma non basta a mantenerlo attivo. Se cambia la PBP, ingresso e stabilità possono essere conservati mentre il riconoscimento del bersaglio diventa sfavorevole. Nei batteri reali più meccanismi possono coesistere.\n\nLa stabilità verso molte β-lattamasi, comprese numerose metallo-β-lattamasi, è una proprietà rilevante ma non assoluta. Il documento europeo elenca possibili resistenze che coinvolgono trasporto, regolazione del ferro, enzimi e PBP. Per questo una matrice didattica colorata non deve diventare un antibiogramma universale. Anche il termine «quinta generazione avanzata» aggiunge meno informazione di «cefalosporina siderofora» quando la domanda riguarda il modo di ingresso.\n\nL’interpretazione clinica richiede un ulteriore passaggio. Fetcroja ha un’indicazione europea nell’adulto con infezioni da Gram-negativi aerobi e opzioni limitate; l’attività non si estende indiscriminatamente a Gram-positivi e anaerobi. Il RCP segnala maggiore mortalità in uno studio su infezioni da Gram-negativi resistenti ai carbapenemi, senza averne stabilito la causa. La domanda 5.3 della guida IDSA 2026 considera cefiderocol un’alternativa in associazione per specifiche infezioni invasive da Acinetobacter resistente ai carbapenemi, con limiti espliciti. Questi elementi impediscono di trasformare l’eleganza del meccanismo in una promessa di superiorità clinica. La sintesi non riesamina gli studi originali né sostituisce una revisione clinica indipendente."
    },
    {
      "id": "cefalosporine-sede-prova",
      "title": "Dalla sede di infezione alla prova clinica",
      "refs": [
        "context-cefotaxime-uk",
        "ceph-idsa-2026",
        "CEPH-KATZ",
        "DAB-CONTEXT"
      ],
      "text": "Le tabelle per generazione comprimono molte informazioni in poche righe. Sono utili per orientarsi, ma la frase «raggiunge il sistema nervoso centrale» non risponde ancora alla domanda «quale trattamento è documentato per questa meningite?». Il percorso da ricostruire comprende identità del composto, formulazione, accesso al compartimento, sensibilità del microrganismo e prova nel contesto clinico. Saltare un passaggio produce una conclusione più ampia delle premesse.\n\nCefotaxima illustra il problema: il prodotto parenterale consultato include la meningite batterica e descrive una penetrazione nel liquor diversa in presenza di infiammazione meningea. La proprietà non si trasferisce a tutte le cefalosporine di terza generazione, né rende una formulazione orale intercambiabile con quella parenterale. Katzung, nell’intervallo già letto, distingue vie e distribuzione dei singoli composti: riutilizziamo quel ragionamento, senza importare dosaggi o indicazioni storiche.\n\nAnche il nome del batterio va letto con il suo meccanismo di resistenza. La domanda 2.2 IDSA distingue induzione di AmpC e vulnerabilità all’idrolisi: cefotaxima è un induttore relativamente debole ma può essere idrolizzata. Il rischio non è uniforme fra tutte le specie di Enterobacterales. Il capitolo precedente sul confronto enzimatico resta il riferimento per approfondire questa distinzione.\n\nPer studiare una tabella, prova quindi a riscrivere ogni riga come una frase completa: «questo prodotto, in questa popolazione, per questa infezione, con questi limiti». Se un elemento manca, annota la lacuna. Non completarla per analogia con la generazione vicina. Questo esercizio serve a leggere criticamente le fonti, non a scegliere un trattamento per un paziente."
    },
    {
      "id": "cefalosporine-indicazioni-paese",
      "title": "Ceftobiprole: perché paese e indicazione restano insieme",
      "refs": [
        "context-zevtera-uk",
        "context-zevtera-us",
        "DAB-CONTEXT"
      ],
      "text": "Ceftobiprole permette di distinguere il bersaglio molecolare dalla formulazione e dal documento regolatorio. Medocaril è il profarmaco; il prodotto contiene il suo sale sodico. La componente attiva liberata riconosce le PBP. Quando leggiamo una misura farmacocinetica dobbiamo nominare la sostanza misurata: non attribuire automaticamente al profarmaco i dati della componente attiva.\n\nIl confronto UK/USA aggiunge un secondo livello. Il documento britannico comprende la polmonite ospedaliera escludendo quella associata a ventilazione, VAP. La prescrizione statunitense include la batteriemia da S. aureus, anche con endocardite destra. Nel documento USA, MRSA compare nella batteriemia e nelle infezioni acute di cute e tessuti; la riga della polmonite comunitaria limita S. aureus a MSSA. Un’unica etichetta «attivo su MRSA» nasconderebbe queste differenze.\n\nNel laboratorio segui due percorsi paralleli. La prima posizione identifica la stessa componente attiva; la seconda precisa la sede o sindrome; la terza espone il limite del documento. La sequenza rappresenta il ragionamento, non la diffusione del farmaco nel corpo. Il movimento non calcola una probabilità di successo e non confronta l’efficacia dei due prodotti.\n\nLe fonti di paesi diversi non vanno fuse in una lista cumulativa di indicazioni. Un’autorizzazione USA non prova disponibilità o rimborsabilità italiana. Allo stesso modo, una differenza fra documenti non dimostra da sola una differenza biologica fra le molecole. La sintesi didattica mantiene visibili queste distinzioni e rimanda alle fonti selezionate; non costituisce una revisione clinica indipendente."
    },
    {
      "id": "rischi-struttura-storia",
      "title": "Allergia: struttura e storia della reazione rispondono a domande diverse",
      "refs": [
        "DAB-SAFETY",
        "KATZ-SAFETY",
        "safety-allergy-2022",
        "safety-cefadroxil-uk",
        "safety-aztreonam-uk"
      ],
      "text": "Una scheda con la sola parola «allergia» lascia aperte molte domande. Quale medicinale è stato assunto? Che cosa è accaduto, dopo quanto tempo e con quale gravità? Il confronto fra strutture arriva dopo questa ricostruzione: può aiutare a interpretare una relazione, ma non completa una storia clinica mancante. Anche un evento comparso durante la terapia richiede una valutazione causale; la successione temporale, da sola, non identifica il meccanismo.\n\nLa catena laterale R1 è rilevante nella cross-reattività di alcuni β-lattamici. Amoxicillina e cefadroxil la condividono; un altro esempio è ceftazidime con aztreonam. Queste coppie attraversano i confini delle famiglie farmacologiche. Il confronto con cefazolina, strutturalmente diversa dalle penicilline, chiarisce perché la generazione sia una classificazione troppo grossolana per descrivere questo problema. Le forme del laboratorio indicano soltanto una relazione: non sono formule chimiche né una simulazione del sistema immunitario.\n\nKatzung, nell’edizione storica già letta, riporta una percentuale aggregata e un divieto generale dopo anafilassi da penicillina. Il parametro AAAAI/ACAAI distingue invece fenotipo, verifica dell’allergia e relazione strutturale; alcune raccomandazioni sono condizionali. I documenti di prodotto consultati mantengono controindicazioni ampie. Questi livelli non vanno appiattiti in una nuova percentuale universale o in un semaforo «si può usare». La discrepanza resta dichiarata: la sintesi non modifica la prescrizione autorizzata.\n\nLe reazioni tardive gravi, comprese quelle con interessamento cutaneo esteso o d’organo, non seguono automaticamente il percorso di una storia remota e non grave. Il laboratorio serve a formulare la domanda corretta: «quale informazione manca?». Non fornisce protocolli di esposizione o prove domestiche di tolleranza."
    },
    {
      "id": "cefepime-esposizione-rischio",
      "title": "Cefepime: eliminazione, esposizione ed effetti neurologici",
      "refs": [
        "DAB-SAFETY",
        "KATZ-SAFETY",
        "safety-cefepime-uk",
        "safety-cefepime-us"
      ],
      "text": "Il bersaglio antibatterico e il processo che determina un evento avverso non sono necessariamente lo stesso. L’inibizione delle PBP spiega l’effetto sulla parete; la permanenza del farmaco nell’organismo dipende anche dalla sua eliminazione. Studiare un β-lattamico richiede quindi due percorsi paralleli: che cosa accade nel batterio e che cosa accade all’esposizione dell’ospite.\n\nCefepime è eliminato in larga parte per via renale. Il profilo di prodotto ora disponibile separa l’emivita nell’adulto con funzione renale conservata dalle condizioni in cui l’eliminazione rallenta. L’animazione confronta soltanto la direzione del cambiamento: a parità di ingresso, una rimozione più lenta può lasciare più farmaco presente. I punti disegnati non misurano milligrammi o livelli plasmatici. Non sono un modello validato di un paziente.\n\nL’avvertenza FDA descrive encefalopatia, mioclonie, convulsioni e stato epilettico non convulsivo. Molti casi si associano a compromissione renale e mancato adeguamento, ma sono riportati anche dopo adeguamento appropriato. Ne deriva un punto didattico preciso: correggere un determinante dell’esposizione non rende impossibile ogni evento avverso. La comparsa di disturbi neurologici richiede valutazione clinica e non viene diagnosticata dal laboratorio.\n\nLe diapositive citano valori di concentrazione provenienti da studi diversi. Una soglia osservata in una coorte non diventa automaticamente una frontiera universale fra sicurezza e tossicità. Occorrerebbe verificare popolazione, momento del prelievo, metodo analitico, definizione dell’evento e prestazioni della stima. Le pubblicazioni sottostanti non sono state riesaminate in questo lotto: la curva numerica non viene trasferita e non è proposto alcun obiettivo di monitoraggio."
    },
    {
      "id": "ceftriaxone-neonato-processi",
      "title": "Ceftriaxone nel neonato: precipitazione e legame all’albumina",
      "refs": [
        "DAB-SAFETY",
        "safety-ceftriaxone-uk"
      ],
      "text": "Due avvertenze possono riguardare lo stesso medicinale senza descrivere lo stesso processo. Nel caso della ceftriaxone, il confronto fra calcio e bilirubina permette di riconoscere una differenza essenziale: formazione di un precipitato e competizione per un legame proteico. Non sono sinonimi di allergia e non derivano dal semplice numero della generazione.\n\nIl prodotto UK consultato controindica ceftriaxone nei neonati fino a 28 giorni che richiedono, o potrebbero richiedere, calcio endovenoso, per il rischio di precipitazione. Un altro gruppo di controindicazioni riguarda i prematuri fino a età postmestruale di 41 settimane e i neonati a termine fino a 28 giorni con condizioni che compromettono il legame della bilirubina, fra cui iperbilirubinemia, ittero, ipoalbuminemia o acidosi. La fonte distingue questi contesti; il disegno non li riduce a una generica interazione con qualsiasi alimento contenente calcio.\n\nNella prima scena due sostanze possono formare un sale poco solubile. Nella seconda la ceftriaxone può spiazzare bilirubina dai siti di legame all’albumina: la sostanza liberata è la bilirubina. La frazione libera di un composto e quella di un altro devono restare distinte. Le posizioni e le distanze disegnate sono simboliche e non rappresentano affinità misurate.\n\nQuesto esempio collega farmacocinetica e sicurezza senza costruire una regola terapeutica. Una buona spiegazione identifica la sostanza, il processo e la popolazione; una decisione sulla somministrazione richiede inoltre tutte le condizioni del prodotto e la valutazione clinica. Le istruzioni per miscelazione, linee infusionali e somministrazione sequenziale non sono ricostruite a partire dall’animazione."
    },
    {
      "id": "carbapenemi-tre-enzimi",
      "title": "Imipenem, cilastatina e relebactam: distinguere tre enzimi",
      "refs": [
        "KATZ-PARETE",
        "DAB-CARB",
        "carb-recarbrio-uk"
      ],
      "text": "Per comprendere una combinazione occorre identificare, per ogni componente, la proteina con cui interagisce e la sede della reazione. Imipenem è l’antibiotico: raggiunge PBP batteriche e ostacola la costruzione del peptidoglicano. Il suo substrato concorrente appartiene alla via della parete; la conseguenza riguarda il batterio in crescita.\n\nLa cilastatina agisce invece sulla deidropeptidasi renale DHP-I dell’ospite. L’enzima può aprire l’anello di imipenem e inattivarlo durante il passaggio renale. Ridurre questa trasformazione protegge l’antibiotico dal metabolismo: non aggiunge una seconda azione sulla parete e non neutralizza una carbapenemasi batterica. La distinzione fra ospite e microrganismo evita di chiamare ogni componente della combinazione un antibiotico.\n\nRelebactam affronta un terzo problema: alcune β-lattamasi batteriche possono inattivare imipenem. Il suo spettro comprende enzimi di classe A, inclusa KPC, e C, inclusa AmpC. La protezione non si estende alle metallo-β-lattamasi di classe B, come NDM, né alle carbapenemasi di classe D. Un enzima inibito non garantisce comunque il risultato microbiologico: accesso, altri enzimi e sensibilità del bersaglio contribuiscono all’esito.\n\nNel laboratorio cambia una sola relazione per volta: imipenem–PBP, cilastatina–DHP-I, relebactam–KPC e relebactam–NDM. Il prodotto triplo contiene tutti e tre i componenti; scrivere soltanto imipenem/relebactam può essere utile per una prova microbiologica, ma omette cilastatina quando si descrive il medicinale. Il modello non riproduce geometrie molecolari sperimentali e non assegna sensibilità a un isolato."
    },
    {
      "id": "carbapenemi-spettro-pk",
      "title": "Ertapenem e meropenem: separare spettro, legame ed esposizione",
      "refs": [
        "KATZ-PARETE",
        "DAB-CARB",
        "carb-invanz-uk",
        "carb-meronem-uk",
        "carb-idsa-2026"
      ],
      "text": "La famiglia dei carbapenemi non rappresenta una copertura identica. La lacuna di ertapenem verso Pseudomonas aeruginosa è un esempio istruttivo: non può essere colmata deducendo attività dal nome della classe. Meropenem può avere attività verso questo microrganismo, ma la resistenza acquisita resta possibile. La conoscenza della specie e quella della sensibilità dell’isolato sono livelli diversi. Anche MRSA non diventa un bersaglio coperto semplicemente scegliendo un carbapeneme ad ampio spettro.\n\nIl confronto farmacocinetico richiede un’altra domanda. Nei contesti adulti selezionati, meropenem presenta legame proteico basso ed emivita di circa un’ora; ertapenem ha legame elevato, dipendente dalla concentrazione, ed emivita di circa quattro ore. Questi valori non sono una graduatoria di efficacia e non definiscono da soli una frequenza di somministrazione. Le schede PK mantengono formulazione, popolazione e sostanza misurata accanto al dato.\n\nUn legame più elevato non significa necessariamente esposizione libera più robusta nel paziente critico. IDSA 2026, nella domanda sulle infezioni ESBL extraurinarie, preferisce meropenem o imipenem nei pazienti critici o con ipoalbuminemia, discutendo la variabilità farmacocinetica di ertapenem e limiti delle prove cliniche. Il richiamo appartiene a quel contesto: non è una prescrizione universale per qualunque infezione.\n\nAnche il recupero urinario richiede precisione. Il totale di farmaco e derivati non equivale alla quota di antibiotico immodificato. Inoltre la descrizione storica di ertapenem come non degradato dalla DHP-I è troppo assoluta: lo SmPC identifica proprio un derivato ad anello aperto formato attraverso questo enzima. Non richiedere cilastatina e non subire alcuna trasformazione sono affermazioni differenti."
    },
    {
      "id": "carbapenemi-valproato",
      "title": "Carbapenemi e valproato: un’interazione di esposizione",
      "refs": [
        "DAB-CARB",
        "carb-recarbrio-uk",
        "carb-meronem-uk",
        "carb-invanz-uk"
      ],
      "text": "Un’interazione farmacologica può compromettere una terapia agendo sulla disponibilità del farmaco, senza antagonizzarne direttamente il bersaglio. La riduzione delle concentrazioni di valproato durante co-somministrazione con un carbapeneme appartiene a questo problema: può favorire la perdita del controllo delle crisi. Va distinta dal rischio neurologico proprio dell’antibiotico, che può essere influenzato anche dalla funzione renale.\n\nIl percorso schematico parte dalla coniugazione del valproato a glucuronide. Una quota del derivato può essere riconvertita al composto iniziale. Il documento del prodotto triplo richiama studi sperimentali secondo cui i carbapenemi possono ridurre questo ritorno; descrive tuttavia il meccanismo dell’interazione come non completamente chiarito. Perciò il laboratorio mostra un’ipotesi di riciclo ridotto, senza trasformarla in una spiegazione umana unica e definitivamente provata.\n\nLa diminuzione dell’esposizione può essere rapida e ampia. Una curva disegnata in una lezione aiuta a riconoscere la direzione del cambiamento, ma non stabilisce il tempo di recupero o la concentrazione di una persona. Quantità simboliche, durata dei fotogrammi e frecce dell’app non sono misure biologiche.\n\nI prodotti consultati sconsigliano la co-somministrazione. Da questo modello non segue un algoritmo per aumentare il valproato, scegliere un altro anticonvulsivante o gestire una crisi. Il punto didattico è riconoscere perché una protezione antibatterica desiderata e il mantenimento dell’esposizione a un altro farmaco siano obiettivi diversi, da valutare nel contesto clinico completo."
    },
    {
      "id": "carbapenemi-stabilita",
      "title": "Emivita nel paziente e stabilità nella soluzione",
      "refs": [
        "DAB-CARB",
        "carb-meronem-uk"
      ],
      "text": "Prima di raggiungere il paziente, un antibiotico ricostituito si trova in una soluzione. Dopo la somministrazione, si distribuisce e viene eliminato dall’organismo. La stabilità della preparazione e l’emivita plasmatica descrivono dunque processi differenti: una soluzione chimicamente degradata non diventa adeguata perché si prolunga l’infusione, e un’emivita breve non dimostra che la soluzione sia instabile.\n\nPer un β-lattamico il tempo durante il quale l’esposizione supera la MIC aiuta a ragionare sulla farmacodinamica. Prolungare l’ingresso può modificare il profilo temporale, ma l’esito dipende anche da concentrazione effettivamente disponibile, clearance, microrganismo e sito. Non è corretto trasferire una percentuale preclinica come obiettivo universale per tutti i pazienti: lo SmPC di Meronem distingue espressamente il risultato dei modelli dalla sua validazione clinica.\n\nLa stabilità dopo ricostituzione dipende da prodotto, diluente, concentrazione, temperatura e tempo. Lo stesso documento separa bolo e infusione, e distingue soluzione salina da glucosata. Anche la stabilità chimico-fisica non dimostra di per sé sicurezza microbiologica della preparazione. Una curva sperimentale di degradazione, senza le condizioni dello studio, non autorizza una durata generica della sacca o dell’elastomero.\n\nIl laboratorio resta quindi qualitativo e le schede non propongono procedure di preparazione. Il confronto utile è concettuale: conservare il composto attivo prima della somministrazione, ottenere un’esposizione adeguata dopo la somministrazione e verificare la sensibilità batterica sono tre requisiti collegati, ma nessuno sostituisce gli altri."
    },
    {
      "id": "monobattami-coespressione",
      "title": "Due enzimi nello stesso batterio: perché il partner conta",
      "refs": [
        "mono-idsa-2026",
        "mono-emblaveo-uk",
        "mono-vaborem-uk",
        "MONO-DAB"
      ],
      "text": "Quando un batterio produce più enzimi di resistenza, il risultato non si ricava sommando due etichette come «resistente» o «sensibile». Occorre seguire ogni relazione: quale antibiotico viene idrolizzato, quale enzima viene inibito e quale via rimane aperta. Questo ragionamento permette di comprendere l’associazione senza attribuire all’inibitore un’attività universale.\n\nIl laboratorio propone KPC, una serina-β-lattamasi di classe A, e NDM, una metallo-β-lattamasi di classe B. Aztreonam è generalmente stabile all’idrolisi da NDM, ma questa proprietà non lo protegge da KPC o da altri enzimi coesistenti capaci di inattivarlo. Avibactam non spegne NDM: può proteggere aztreonam inibendo un diverso enzima. Il bersaglio dell’antibiotico rimane la PBP; il bersaglio del protettore è una β-lattamasi.\n\nConfronta ora meropenem e vaborbactam nelle medesime condizioni. Vaborbactam può inibire KPC, ma non NDM; meropenem rimane vulnerabile alla metallo-β-lattamasi. Nel caso con entrambi gli enzimi, eliminare una via di inattivazione non elimina l’altra. Due inibitori che condividono una lacuna possono quindi dare risultati diversi quando cambia il substrato che devono proteggere.\n\nProcedi per confronti controllati. Prima seleziona nessuno dei due enzimi, poi KPC sola, NDM sola e infine entrambi. Aggiungi e rimuovi il componente associato mantenendo fermo il resto. Il modello tratta soltanto queste relazioni: non misura varianti enzimatiche, intensità di espressione o concentrazioni locali. Una via di idrolisi assente nel disegno non equivale a un antibiogramma favorevole."
    },
    {
      "id": "monobattami-limiti-modello",
      "title": "Dalla protezione enzimatica all’isolato reale",
      "refs": [
        "MONO-DAB",
        "mono-emblaveo-uk",
        "mono-vaborem-uk"
      ],
      "text": "La resistenza può coinvolgere passaggi differenti dello stesso percorso. L’ingresso attraverso la membrana esterna influenza quanto antibiotico arriva nel periplasma; l’efflusso può ridurne la permanenza; una β-lattamasi può inattivarlo; una PBP modificata può rendere meno favorevole il riconoscimento del bersaglio. Un inibitore delle β-lattamasi interviene su uno di questi problemi e non corregge automaticamente gli altri.\n\nLe classificazioni enzimatiche rispondono inoltre a domande diverse. La classificazione molecolare di Ambler distingue famiglie strutturali; le classificazioni funzionali descrivono substrati e comportamento verso inibitori studiati. Una vecchia tabella che riporta clavulanato, tazobactam o EDTA non permette di assegnare per analogia l’attività di avibactam o vaborbactam. L’EDTA in una prova di laboratorio non diventa un componente terapeutico della combinazione.\n\nAnche «spettro ristretto» va interpretato con precisione. Indica una selezione dei microrganismi interessati, senza garantire assenza di alterazioni dell’ecosistema microbico o di colite associata agli antibiotici. Analogamente, una differenza strutturale rispetto alle penicilline non autorizza a ignorare le controindicazioni del medicinale associato. Per Emblaveo il documento UK considera la storia di ipersensibilità grave ad altri β-lattamici una controindicazione: questo contesto va tenuto distinto dalla scheda del prodotto singolo.\n\nLa progressione corretta collega quindi meccanismo, laboratorio microbiologico, evidenza clinica e prodotto autorizzato. Ogni livello aggiunge informazioni; nessuno può essere sostituito dal colore di una casella. Le due associazioni del laboratorio servono a spiegare una relazione causale, non a scegliere una terapia per un paziente."
    },
    {
      "id": "monobattami-prodotto-esposizione",
      "title": "Associazione fissa, esposizioni distinte",
      "refs": [
        "mono-emblaveo-uk",
        "mono-ec-2024",
        "MONO-KATZ"
      ],
      "text": "La descrizione storica dei monobattami e dei primi inibitori conserva valore per riconoscere le famiglie, ma va datata. L’autorizzazione europea di Emblaveo risale al 22 aprile 2024: presentare oggi aztreonam/avibactam soltanto come un’associazione fissa ancora sperimentale sarebbe inesatto. L’autorizzazione europea non dimostra però disponibilità, rimborsabilità o accesso in Italia; questi sono accertamenti separati.\n\nLa quantità dei componenti nel flaconcino è una proprietà della formulazione. Il loro rapporto nel plasma dipende invece da distribuzione ed eliminazione, e la quota libera dipende anche dal legame proteico. Emivite simili non dimostrano che tutte le concentrazioni mantengano un rapporto costante. Nelle schede PK i due componenti hanno perciò profili distinti, pur rimandando al medesimo prodotto.\n\nPer leggere un dato di escrezione occorre nominare la sostanza recuperata. Farmaco immodificato, metabolita inattivo e radioattività totale non sono misure intercambiabili. Anche l’intervallo di raccolta va mantenuto accanto alla percentuale: un dato a otto ore non va confuso con un recupero complessivo allo stato stazionario. Il confronto nell’app conserva queste differenze e non ricava una dose dai valori.\n\nInfine, il razionale enzimatico e l’esistenza dell’autorizzazione non equivalgono a una revisione indipendente di tutti gli studi. Sono state consultate sezioni specifiche dei documenti di prodotto e della guida IDSA. Restano distinti i limiti delle prove cliniche, le indicazioni della giurisdizione consultata e il significato didattico dell’animazione."
    },
    {
      "id": "inibitori-ruoli-variabili",
      "title": "Sulbactam: il ruolo dipende dal contesto",
      "refs": [
        "ROLES-DAB",
        "roles-xacduro-us",
        "roles-exblifep-uk",
        "roles-idsa-2026"
      ],
      "text": "La parola inibitore descrive un’interazione, non tutta l’identità farmacologica della molecola. Sulbactam offre un esempio utile: può inibire alcune β-lattamasi, ma nel complesso Acinetobacter baumannii-calcoaceticus riconosce anche le PBP coinvolte nella costruzione della parete. In questo contesto svolge dunque un ruolo antibatterico diretto. Durlobactam protegge sulbactam dall’idrolisi di alcuni enzimi; non prende il suo posto sulla parete.\n\nPer ricostruire il meccanismo, disegna due collegamenti distinti: antibiotico verso PBP e inibitore verso β-lattamasi. Rimuovi poi un componente. Se manca l’antibiotico, il blocco della β-lattamasi non basta a produrre l’interazione con la parete mostrata dal modello. Se manca la protezione, l’antibiotico può essere inattivato prima di raggiungere il bersaglio. Il nome storico di sulbactam non consente di saltare questa analisi.\n\nIl confronto con cefepime/enmetazobactam serve a riconoscere una diversa distribuzione dei compiti. L’attività di enmetazobactam su alcune ESBL A va distinta dalla relativa stabilità propria di cefepime verso AmpC: attribuire questa stabilità all’inibizione di AmpC darebbe una spiegazione sbagliata. Non sono due trattamenti intercambiabili per lo stesso scenario, ma due esempi di come separare proprietà del substrato e del componente protettivo.\n\nInfine, la stessa molecola può comparire in prodotti con indicazioni e prove diverse. L’indicazione USA di Xacduro riguarda specifiche polmoniti da Acinetobacter sensibile nell’adulto. La guida IDSA discute un contesto più ampio di infezioni invasive da CRAB e comprende un carbapeneme associato. Informazione di prodotto, suggerimento della guida e modello del laboratorio non hanno lo stesso scopo; la loro lettura non equivale a una revisione indipendente dei trial."
    },
    {
      "id": "inibitori-protezione-non-boosting",
      "title": "Protezione nel batterio ed esposizione nell’organismo",
      "refs": [
        "ROLES-DAB",
        "roles-xacduro-us"
      ],
      "text": "Quando una β-lattamasi idrolizza l’antibiotico nel batterio, sottrae substrato attivo alla PBP. Contrastare questa reazione può conservare localmente la capacità di interagire con il bersaglio. Non segue però che aumentino automaticamente l’assorbimento, l’emivita plasmatica o l’area sotto la curva nell’organismo umano. Il luogo della reazione è parte della spiegazione farmacologica.\n\nIl termine potenziamento può nascondere processi diversi. Una maggiore attività microbiologica dell’associazione non dimostra da sola un cambiamento del metabolismo dell’ospite. Per sostenere una modifica della farmacocinetica servono misure di concentrazione e un confronto appropriato, con formulazione, via, popolazione e intervallo temporale dichiarati. Un disegno in cui il batterio cresce meno risponde a una domanda diversa da una curva plasmatica.\n\nAnche due curve vicine richiedono attenzione: le concentrazioni possono riguardare farmaci diversi, avere quote libere diverse e derivare da misure in specie differenti. Una curva veterinaria non fornisce un’emivita umana. Nei materiali di partenza è presente un esempio riferito al gatto; quei valori non sono trasferiti alle schede dell’app. Analogamente, le immagini di altri farmaci usati come potenziatori non dimostrano che gli inibitori delle β-lattamasi agiscano sui medesimi enzimi dell’ospite.\n\nL’associazione non esclude comunque interazioni farmacocinetiche. Il documento USA di Xacduro segnala l’interazione con gli inibitori del trasportatore OAT1, come probenecid, per l’esposizione a sulbactam. È un’informazione distinta dalla protezione contro la β-lattamasi: si identifica il trasportatore dell’ospite, il componente interessato e il tipo di evidenza. La regola utile è chiedere sempre quale sostanza viene modificata, da quale processo e in quale compartimento."
    },
    {
      "id": "inibitori-indici-esposizione",
      "title": "Tempo, soglia e area: non un solo indice per ogni inibitore",
      "refs": [
        "ROLES-DAB",
        "roles-xacduro-us",
        "roles-exblifep-uk"
      ],
      "text": "Una curva concentrazione–tempo può essere descritta in modi diversi. L’area sotto la curva riassume l’esposizione lungo un intervallo; il tempo sopra una soglia misura per quanto a lungo una condizione è soddisfatta. Due profili possono avere un’area simile e restare sopra la stessa soglia per durate differenti. Nessuna delle due misure è automaticamente la più informativa per ogni molecola.\n\nLa soglia va inoltre nominata. La MIC è il risultato di una prova microbiologica in condizioni definite. Una concentrazione soglia dell’inibitore, indicata come C_T, è un parametro distinto. Scrivere soltanto “tempo sopra soglia” perde l’informazione necessaria per capire quale componente e quale processo si stiano studiando. Anche la quota libera, indicata con f, deve rimanere distinta dalla concentrazione totale.\n\nLe fonti di prodotto forniscono esempi concreti. Per sulbactam il documento USA collega l’attività nei modelli al tempo della concentrazione libera sopra la MIC; per durlobactam descrive invece il rapporto tra area libera nelle 24 ore e MIC dell’associazione. Lo SmPC UK di Exblifep distingue il tempo sopra MIC per cefepime dal tempo sopra C_T per enmetazobactam. Il fatto che i componenti siano somministrati insieme non rende identici gli indici che li descrivono.\n\nNelle slide una figura presenta pannelli con assi diversi, alcuni basati sul tempo e altri sul rapporto AUC/MIC. La didascalia generale non deve cancellare tale differenza. L’articolo raffigurato non è stato riesaminato integralmente: la figura consultata resta una lettura delle slide. In questa sintesi non vengono importati obiettivi numerici o regimi di dose. Passare da un indice sperimentale alla scelta clinica richiede popolazione, sede d’infezione, sensibilità, variabilità dell’esposizione e prove pertinenti."
    },
    {
      "id": "associazioni-due-traiettorie",
      "title": "Due esposizioni: seguire separatamente i componenti",
      "refs": [
        "DAB-PARETE",
        "joint-zavicefta-uk",
        "joint-zerbaxa-uk"
      ],
      "text": "Una formulazione può contenere due quantità fissate, ma dopo la somministrazione ogni componente segue la propria distribuzione ed eliminazione. Per descrivere l’associazione servono quindi due traiettorie. Il rapporto fra le quantità introdotte non determina da solo il rapporto fra le concentrazioni misurate in ogni istante. Anche emivite simili non bastano a rendere equivalenti due profili: intervengono concentrazione iniziale, legame alle proteine e compartimento osservato.\n\nNel laboratorio di ELIX le curve A e B sono divise ciascuna per la propria soglia. Il valore 1 significa che quel componente si trova alla sua soglia, non che A e B abbiano la stessa concentrazione assoluta. Se B scende più rapidamente, la finestra nella quale entrambi restano sopra soglia si accorcia, anche lasciando invariata A. Invertendo le velocità cambia quale componente interrompe per primo la sovrapposizione. È una proprietà del modello, non una previsione terapeutica.\n\nLa zona colorata descrive una coincidenza temporale. Non va ribattezzata automaticamente target clinico dell’associazione: gli indici validati possono essere differenti per i due componenti e dipendere dal sistema sperimentale. In particolare, un indice basato sull’area non si riduce alla durata di una sovrapposizione. Il modello non include accumulo tissutale, ritardi di distribuzione o dinamica dell’enzima e non simula un medicinale reale.\n\nNelle schede, invece, i dati appartengono a prodotti riconoscibili. Ceftolozane e tazobactam sono consultabili nel contesto Zerbaxa; ceftazidime e avibactam nel contesto Zavicefta. Per avibactam resta disponibile anche il precedente contesto Emblaveo. Scegliere il profilo corretto precede ogni confronto numerico.",
      "formula": "Rapporto delle quantità nel prodotto ≠ rapporto delle concentrazioni in ogni istante."
    },
    {
      "id": "associazioni-probabilita-congiunta",
      "title": "Dal singolo profilo al gruppo: l’intersezione degli obiettivi",
      "refs": [
        "DAB-PARETE",
        "joint-simulation"
      ],
      "text": "Il tempo sopra soglia descrive una curva; la probabilità di raggiungere un obiettivo descrive una distribuzione di profili. Sono due livelli diversi. Prima si definisce il criterio per A e quello per B, poi si valuta quali individui simulati soddisfano ciascun criterio. Per il risultato congiunto occorre che lo stesso individuo soddisfi entrambi.\n\nConsidera dieci profili inventati. Nove raggiungono il criterio A e nove il criterio B. Se l’unico profilo che non raggiunge A è anche quello che non raggiunge B, nove raggiungono entrambi. Se invece i due insuccessi riguardano profili diversi, quelli che raggiungono entrambi sono otto. Le percentuali separate sono identiche nei due esempi, ma l’intersezione cambia dal 90% all’80%.\n\nPer questo non basta riportare due probabilità marginali elevate per attribuire alla combinazione la stessa probabilità. Non è neppure sempre corretto moltiplicarle: il prodotto presuppone indipendenza degli eventi, un’ipotesi da giustificare. Fattori condivisi possono rendere correlate le esposizioni; la direzione e l’entità della relazione non si deducono dal nome della coppia.\n\nIn generale l’intersezione non può superare la minore delle due probabilità, mentre il suo limite inferiore è il maggiore fra zero e la somma delle probabilità meno uno. Con 0,9 e 0,9 i limiti sono dunque 0,8 e 0,9. Questo calcolo è matematico: non è una stima della probabilità di guarigione. Una PTA dipende dai criteri, dal modello e dalla popolazione simulata; un esito clinico richiede osservazioni e definizioni ulteriori.",
      "formula": "max(0, P(A) + P(B) − 1) ≤ P(A ∩ B) ≤ min(P(A), P(B))."
    },
    {
      "id": "associazioni-misura-e-inferenza",
      "title": "Monitoraggio: distinguere misura, ricostruzione e beneficio",
      "refs": [
        "DAB-PARETE",
        "joint-simulation"
      ],
      "text": "Misurare la concentrazione di un componente non significa avere misurato quella dell’altro. Inoltre una concentrazione isolata è legata a un istante: senza conoscere il tempo del prelievo non descrive in modo univoco l’intera esposizione. Ricostruire una curva o un’area da campioni è un passaggio di inferenza, con ipotesi e incertezza proprie.\n\nLo studio farmacometrico di O’Jeanson e colleghi, pubblicato online nel 2024 e nel volume del 2025, simula cinque combinazioni utilizzando modelli di popolazione. La discussione richiama limiti dei target degli inibitori, dei rapporti tessuto/plasma assunti costanti e della trasferibilità delle popolazioni. I risultati aiutano a formulare domande sul monitoraggio di entrambi i componenti; non dimostrano un beneficio clinico generale né autorizzano un aumento automatico delle dosi.\n\nNel leggere una tabella di raggiungimento del target bisogna quindi chiedersi: il valore riguarda il componente o la coppia? Il criterio è temporale oppure basato sull’area? La concentrazione è misurata o predetta, libera o totale, plasmatica o tissutale? La percentuale si riferisce a profili simulati o a esiti osservati? Esplicitare queste differenze impedisce di trasformare una simulazione utile in una raccomandazione che lo studio non ha dimostrato.\n\nGli articoli mostrati nelle diapositive non sono tutti stati riesaminati integralmente. Per questo la presente sintesi non riproduce le loro tabelle di dosaggio e non attribuisce una validazione clinica indipendente agli obiettivi rappresentati."
    },
    {
      "id": "inibitori-covalente-reversibile",
      "title": "Covalente e irreversibile non sono sinonimi",
      "refs": [
        "DAB136",
        "lifecycle-ehmann-2012"
      ],
      "text": "Covalente descrive la natura del legame; reversibile descrive la possibilità di percorrere una reazione inversa. Confondere i due termini impedisce di comprendere perché un inibitore possa formare un complesso covalente e successivamente tornare disponibile.\n\nNel modello biochimico di avibactam studiato con TEM-1, l’interazione con la serina catalitica porta a un intermedio covalente. La richiusura dell’anello può rigenerare l’inibitore integro. Il laboratorio segue questa sequenza e la confronta con una via semplificata di inattivazione da clavulanato, nella quale l’inibitore subisce trasformazioni e non ritorna integro. I simboli non rappresentano strutture atomiche né velocità di reazione.\n\nLa distinzione resta meccanicistica. La possibilità di rigenerazione non rende avibactam attivo contro qualsiasi β-lattamasi e non elimina la sua distribuzione ed escrezione. La via mostrata per il clavulanato non esaurisce tutte le reazioni concorrenti. Per passare dall’enzima isolato al batterio e poi al medicinale occorrono altri livelli di evidenza.",
      "lifecycleLab": true
    },
    {
      "id": "inibitori-destini-e-sicurezza",
      "title": "Il destino dei componenti non riassume la sicurezza del prodotto",
      "refs": [
        "DAB134",
        "DAB135",
        "lifecycle-amoxclav625-uk"
      ],
      "text": "Amoxicillina e clavulanato condividono la somministrazione ma non tutte le vie di eliminazione. Nel documento del prodotto UK, l’amoxicillina ha una componente renale predominante; il clavulanato segue anche vie non renali. La scheda PK mantiene separati i dati e specifica quando un valore proviene da una dose singola anziché dallo studio usato per l’emivita.\n\nAnche efficacia e sicurezza pongono domande diverse. Ridurre una quantità non dimostra automaticamente di aver rimosso ogni evento avverso. Le avvertenze del prodotto descrivono eventi epatici che possono diventare evidenti dopo la fine del trattamento, e una precedente compromissione epatica attribuita all’associazione costituisce una controindicazione. Non si può ricavare una probabilità individuale dal rapporto stampato sulla compressa.\n\nNel ripasso è quindi utile tenere affiancati tre livelli: quale enzima viene inibito, come cambiano le esposizioni dei componenti e quali rischi sono documentati per il medicinale. Un’informazione favorevole in uno di questi livelli non sostituisce le verifiche negli altri.",
      "lifecycleLab": true
    }
  ],
  "drugs": [],
  "targets": [],
  "review": "Sintesi originale a scopo didattico; indicazioni e dati quantitativi richiedono consultazione della fonte versionata.",
  "checks": [
    {
      "question": "NAG e NAM sono i peptidi della parete?",
      "answer": "No. Sono gli zuccheri alternati delle catene; al NAM sono legati i peptidi che partecipano ai collegamenti fra catene."
    },
    {
      "question": "Il ponte di cinque glicine descrive ogni batterio?",
      "answer": "No. È un esempio caratteristico di S. aureus; la composizione del peptidoglicano varia fra specie."
    },
    {
      "question": "Quale differenza separa fosfomicina e cicloserina?",
      "answer": "Fosfomicina interferisce con MurA nella preparazione del precursore zuccherino; cicloserina con alanina racemasi e D-Ala–D-Ala ligasi nella preparazione della componente peptidica."
    },
    {
      "question": "Perché il riciclo del trasportatore lipidico è importante?",
      "answer": "Permette altri cicli di caricamento e trasferimento dei precursori. Bacitracina può ostacolarlo senza bloccare direttamente la transpeptidasi."
    },
    {
      "question": "Transglicosilazione e transpeptidazione costruiscono lo stesso legame?",
      "answer": "No. La prima allunga le catene zuccherine; la seconda collega le componenti peptidiche."
    },
    {
      "question": "Vancomicina e β-lattamici riconoscono entrambi una PBP?",
      "answer": "No. I β-lattamici interferiscono con le PBP; vancomicina lega la terminazione D-Ala–D-Ala del precursore."
    },
    {
      "question": "Cilastatina è un secondo carbapeneme o un inibitore delle β-lattamasi?",
      "answer": "Nessuno dei due. Inibisce la deidropeptidasi renale dell’ospite, limitando il metabolismo renale di imipenem."
    },
    {
      "question": "Il bersaglio e la MIC permettono da soli di scegliere un trattamento?",
      "answer": "No. Occorrono anche sede, esposizione, formulazione, condizioni dell’ospite e prove cliniche pertinenti. Un indice PK/PD non è una dose."
    },
    {
      "question": "Ogni PBP polimerizza gli zuccheri e collega i peptidi?",
      "answer": "No. Le PBP di classe A possiedono entrambe le attività; le PBP di classe B hanno attività transpeptidasica e collaborano con polimerasi SEDS. Il complesso e la singola proteina non sono la stessa cosa."
    },
    {
      "question": "La stessa numerazione delle PBP permette di confrontare direttamente specie diverse?",
      "answer": "No. Numero, quantità, funzione e affinità vanno riferiti alla specie e al sistema studiato; una tabella non assegna automaticamente la sensibilità."
    },
    {
      "question": "La mancata lisi visibile dimostra resistenza a un β-lattamico?",
      "answer": "No. Crescita, vitalità e lisi richiedono osservazioni distinte. Il bersaglio e la morfologia non sostituiscono una prova di sensibilità interpretata correttamente."
    },
    {
      "question": "Tutti gli inibitori delle β-lattamasi hanno un anello β-lattamico?",
      "answer": "No. La definizione indica la funzione: clavulanato possiede l’anello, avibactam no. La copertura dipende dalle β-lattamasi interessate."
    },
    {
      "question": "Una formulazione a rilascio lento prolunga necessariamente l’emivita di eliminazione?",
      "answer": "No. Può prolungare l’ingresso del farmaco nel sangue. Assorbimento ed eliminazione sono processi distinti."
    },
    {
      "question": "La dicitura «allergia alla penicillina» descrive da sola il rischio di un altro β-lattamico?",
      "answer": "No. Occorrono medicinale, tempi, manifestazioni e valutazione clinica; un’etichetta non equivale a una diagnosi né a un rischio uniforme per tutta la classe."
    },
    {
      "question": "Un aumento del volume apparente riduce necessariamente l’AUC plasmatica?",
      "answer": "No. Nel modello lineare a dose EV e clearance invariate, AUC = D/CL: il volume modifica picco e andamento, mentre l’area resta uguale. Non è una regola di adeguamento della dose."
    },
    {
      "question": "Un rapporto liquor/siero del farmaco rappresenta la percentuale della dose entrata nel liquor?",
      "answer": "No. Confronta concentrazioni in matrici definite, con tempi e condizioni di misura da specificare. Non misura la quota della dose né dimostra efficacia."
    },
    {
      "question": "Perché il nome «penicilline» non basta per collegare un trattamento a una patologia?",
      "answer": "Perché sensibilità del patogeno, molecola, formulazione e accesso alla sede cambiano. La gonorrea e la sifilide mostrano problemi diversi; un elenco storico non equivale a una raccomandazione attuale."
    },
    {
      "question": "Resistenza all’acido gastrico e resistenza alle penicillinasi indicano la stessa proprietà?",
      "answer": "No. Ambiente gastrico e idrolisi enzimatica batterica sono ostacoli distinti; la penicillina V mostra perché una proprietà non implica l’altra."
    },
    {
      "question": "Un picco più basso dimostra una minore quantità assorbita?",
      "answer": "Non da solo. Cmax, Tmax e AUC descrivono aspetti diversi del profilo di concentrazione."
    },
    {
      "question": "Un recupero urinario del40% di parentale più metabolita equivale al40% di farmaco immodificato?",
      "answer": "No. La sostanza misurata e l’intervallo di raccolta devono restare espliciti."
    },
    {
      "question": "Aggiungere un inibitore supera qualsiasi β-lattamasi?",
      "answer": "No. Bisogna distinguere il farmaco attaccato, l’enzima e la capacità del particolare inibitore di neutralizzarlo. Il laboratorio non modella dosi."
    },
    {
      "question": "Una PBP modificata e una β-lattamasi sono lo stesso ostacolo?",
      "answer": "No: la prima cambia il bersaglio dell’antibiotico; la seconda può inattivare il farmaco. L’inibitore non ripara automaticamente la PBP."
    },
    {
      "question": "Ceftriaxone e ceftazidime sono intercambiabili perché entrambi di terza generazione?",
      "answer": "No. Il confronto con Pseudomonas aeruginosa evidenzia un limite diverso di spettro; servono molecola, isolato e contesto."
    },
    {
      "question": "Indurre poco ampC equivale a resistere alla sua idrolisi?",
      "answer": "No. Produzione dell’enzima e capacità di idrolizzare il farmaco sono proprietà distinte."
    },
    {
      "question": "L’interazione con PBP2a dimostra efficacia clinica per ogni infezione da MRSA?",
      "answer": "No. Bersaglio, sensibilità, sede ed evidenza clinica sono livelli distinti; ceftarolina fosamil è inoltre il profarmaco della componente attiva."
    },
    {
      "question": "La generazione stabilisce da sola il rischio allergico o neurologico?",
      "answer": "No. Contano il medicinale, la storia della reazione, la funzione d’organo e le condizioni del paziente."
    },
    {
      "question": "Assorbimento intestinale e ingresso nel periplasma sono lo stesso passaggio?",
      "answer": "No. Cambiano la barriera, il compartimento e i sistemi di trasporto; un farmaco endovenoso può sfruttare un ingresso batterico specifico."
    },
    {
      "question": "Quale sostanza descrive la PK dopo cefuroxima axetil?",
      "answer": "Le misure sistemiche selezionate descrivono la cefuroxima liberata, mantenendo distinto il profarmaco orale."
    },
    {
      "question": "Radioattività urinaria e antibiotico immodificato nelle urine sono intercambiabili?",
      "answer": "No. La prima può comprendere prodotti di trasformazione; sostanza e denominatore devono restare espliciti."
    },
    {
      "question": "Perché la captazione siderofora non garantisce il successo clinico?",
      "answer": "Possono cambiare ingresso, enzimi e PBP; inoltre il risultato microbiologico non sostituisce gli esiti clinici, che hanno limiti e segnali di sicurezza propri."
    },
    {
      "question": "Una buona distribuzione nel SNC rende equivalenti tutte le cefalosporine?",
      "answer": "No: contano composto, formulazione, infiammazione delle meningi, patogeno e prove nel contesto."
    },
    {
      "question": "Perché non basta annotare ceftobiprole = anti-MRSA?",
      "answer": "Perché le indicazioni riportano sindrome, popolazione e microrganismi specifici. Nella prescrizione USA la polmonite comunitaria comprende S. aureus MSSA, mentre MRSA compare in altre indicazioni."
    },
    {
      "question": "Condividere R1 dimostra che si verificherà una reazione allergica?",
      "answer": "No. È una relazione strutturale rilevante, da interpretare insieme alla storia e al tipo di reazione; non una probabilità individuale."
    },
    {
      "question": "Perché non c’è una soglia di sicurezza del cefepime nel laboratorio?",
      "answer": "Le concentrazioni delle coorti non sono automaticamente trasferibili a ogni paziente. Il modello descrive solo il senso del cambiamento dell’esposizione."
    },
    {
      "question": "Nella scena ceftriaxone–albumina quale sostanza viene liberata?",
      "answer": "La bilirubina. È un processo diverso dalla precipitazione di ceftriaxone con calcio endovenoso."
    },
    {
      "question": "Perché cilastatina non sostituisce relebactam?",
      "answer": "Agisce sulla DHP-I renale dell’ospite; relebactam inibisce alcune β-lattamasi batteriche."
    },
    {
      "question": "Perché ertapenem non equivale a meropenem contro Pseudomonas?",
      "answer": "La copertura varia fra composti. Ertapenem ha una lacuna di spettro; per meropenem resta necessaria la sensibilità dell’isolato."
    },
    {
      "question": "Che cosa rappresenta la freccia di ritorno nel modello del valproato?",
      "answer": "La possibile riconversione del glucuronide a valproato. La sua riduzione è un meccanismo sperimentale proposto, non una previsione individuale."
    },
    {
      "question": "L’emivita plasmatica definisce la durata di conservazione della sacca?",
      "answer": "No. Eliminazione nell’organismo e stabilità della soluzione sono processi e contesti differenti."
    },
    {
      "question": "Avibactam protegge aztreonam perché inibisce NDM?",
      "answer": "No. Aztreonam è generalmente stabile a NDM; avibactam può inibire altri enzimi coesistenti che idrolizzerebbero aztreonam."
    },
    {
      "question": "Perché vaborbactam può non bastare quando KPC e NDM coesistono?",
      "answer": "L’inibizione di KPC lascia attiva NDM, che può idrolizzare meropenem. Anche altre vie di resistenza restano possibili."
    },
    {
      "question": "Un rapporto fisso nel flaconcino garantisce lo stesso rapporto delle concentrazioni libere?",
      "answer": "No. Distribuzione, eliminazione e legame proteico vanno considerati per ciascun componente."
    },
    {
      "question": "Perché sulbactam non è soltanto un protettore di un altro antibiotico?",
      "answer": "Nel complesso Acinetobacter può interagire direttamente con PBP1 e PBP3. In Xacduro è sulbactam a svolgere questo ruolo, mentre durlobactam contrasta alcune β-lattamasi."
    },
    {
      "question": "Una migliore attività dell’associazione dimostra un aumento dell’emivita plasmatica?",
      "answer": "No. Protezione dall’idrolisi nel batterio e farmacocinetica dell’ospite sono processi distinti. Per affermare una variazione di emivita occorrono dati farmacocinetici nel contesto corretto."
    },
    {
      "question": "Tempo sopra MIC, tempo sopra C_T e AUC/MIC sono lo stesso indice?",
      "answer": "No. Differiscono la misura di esposizione e il riferimento. L’indice va associato al componente e al modello studiato; non si ricava un regime di dose dal solo nome."
    },
    {
      "question": "L’area di sovrapposizione nel laboratorio è una PTA clinica?",
      "answer": "No. È una proprietà temporale di due curve inventate; la PTA riguarda il raggiungimento di criteri in una popolazione definita."
    },
    {
      "question": "Se A e B raggiungono ciascuno il 90%, entrambi raggiungono necessariamente il 90%?",
      "answer": "No. L’intersezione può essere fra 80% e 90%. Per moltiplicare le probabilità occorre giustificare l’indipendenza."
    },
    {
      "question": "Una simulazione favorevole al monitoraggio di entrambi dimostra un beneficio clinico universale?",
      "answer": "No. Restano da verificare ipotesi, target, popolazioni, fattibilità e relazione con gli esiti clinici."
    },
    {
      "id": "inibitori-covalente-reversibile-check",
      "question": "Un legame covalente esclude sempre il rilascio di un inibitore integro?",
      "answer": "No. Il modello studiato per avibactam comprende una reazione inversa di richiusura e rigenerazione; non è una regola per ogni inibitore o enzima."
    },
    {
      "id": "inibitori-destini-e-sicurezza-check",
      "question": "Conoscere il rapporto dei componenti nella compressa basta a prevedere esposizione e sicurezza?",
      "answer": "No. Il rapporto della formulazione non sostituisce farmacocinetica dei due componenti, contesto del prodotto e valutazione dei rischi documentati."
    }
  ],
  "references": [
    {
      "id": "DAB-PARETE",
      "title": "Farmacologia II · Diapositive AA 2026–27",
      "detail": "PDF 56–60: tutte le pagine visibili lette; 56 è solo titolo, 57–60 integrati. Testi incorporati nelle immagini controllati; 59 e 60 condividono la base del diagramma ma hanno annotazioni differenti. Nessuna figura riprodotta."
    },
    {
      "id": "APP-PARETE",
      "title": "Farmacologia II · Appunti AA 2024–25, lezione 3 del 14 ottobre 2024",
      "detail": "PDF 34–35, stampa 33–34: testo e figure ispezionati. Schemi ripetuti delle slide non sono prove indipendenti. Numeri delle PBP, raccomandazioni empiriche e graduatorie di potenza non generalizzati."
    },
    {
      "id": "KATZ-PARETE",
      "title": "Katzung · Farmacologia generale e clinica, IX italiana 2014 / XII originale 2012",
      "detail": "IX italiana 2014 / XII originale 2012. PDF 909, stampa 889: lettura completa già registrata e testo ricontrollato; la continuazione PDF 910 è ora letta, come documentato in KATZ-LISI. Nessuna nuova lettura conteggiata per 909."
    },
    {
      "id": "KATZ-VANCO",
      "title": "Katzung · Capitolo 43, carbapenemi e glicopeptidi",
      "detail": "PDF 921, stampa 901: intera pagina visibile letta e controllata. Integrati cilastatina e riconoscimento del precursore; regimi, soglie e raccomandazioni storiche esclusi. Continuazione PDF 922 non letta."
    },
    {
      "id": "KATZ-ALTRI",
      "title": "Katzung · Capitolo 43, altri inibitori della parete",
      "detail": "PDF 924–925, stampa 904–905: testo e figure/tabelle visibili letti; sintesi selettiva dei meccanismi di fosfomicina, bacitracina e cicloserina. Dosi, garanzie di sicurezza e indicazioni storiche non importate."
    },
    {
      "id": "RANG-ACCESSO",
      "title": "Rang & Dale · Farmacologia, VIII italiana 2016 / originale 2015",
      "detail": "PDF ebook 952, senza pagina a stampa attribuita: già letto e ispezionato, ora ricontrollato nel testo. Integrato solo l’accesso attraverso l’involucro; parte sui sulfamidici esclusa."
    },
    {
      "id": "MONTEIRO",
      "title": "Monteiro e collaboratori · Pentaglicina e integrità di S. aureus, 2019",
      "url": "https://pubmed.ncbi.nlm.nih.gov/30899062/",
      "detail": "Abstract completo consultato il 28 novembre 2026; DOI 10.1038/s41598-019-41461-1. Non intero articolo, figure o dati indipendentemente revisionati."
    },
    {
      "id": "EMA-FOS-MOA",
      "title": "EMA · Fosfomicina, assessment report del 26 marzo 2020",
      "url": "https://www.ema.europa.eu/en/documents/referral/fosfomycin-article-31-referral-assessment-report_en.pdf",
      "detail": "Introduzione, PDF 3: meccanismo MurA consultato il 28 novembre 2026. Non intera relazione di 75 pagine."
    },
    {
      "id": "DCS",
      "title": "de Chiara e collaboratori · D-cicloserina e alanina racemasi, 2020",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32203411/",
      "detail": "Abstract completo consultato il 28 novembre 2026; DOI 10.1038/s41589-020-0498-9. Due bersagli distinti; nessuna irreversibilità universale inferita. Non articolo completo o indicazioni terapeutiche."
    },
    {
      "id": "DM-IMIPENEM",
      "title": "DailyMed · Imipenem/cilastatin, WG Critical Care",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=46f54df9-5afe-430c-aa19-0d84c2044b0b",
      "detail": "Scheda aggiornata il 16 gennaio 2025, consultata il 28 novembre 2026: meccanismo, metabolismo, limiti d’uso e avvertenze selezionate. Non revisione integrale."
    },
    {
      "id": "EMA-FOS-USO",
      "title": "EMA · Referral dei medicinali contenenti fosfomicina, 2020",
      "url": "https://www.ema.europa.eu/en/medicines/human/referrals/fosfomycin-containing-medicinal-products",
      "detail": "Passaggi su formulazioni e ambiti d’impiego consultati il 28 novembre 2026. Distinta la decisione del 2020 dai singoli prodotti nazionali attuali; nessun regime trasferito."
    },
    {
      "id": "EUCAST",
      "title": "EUCAST · Definizioni S, I e R",
      "url": "https://www.eucast.org/bacteria/clinical-breakpoints-and-interpretation/definition-of-s-i-and-r/",
      "detail": "Definizioni ed esposizione riconsultate il 28 novembre 2026; nessuna tabella numerica o algoritmo terapeutico."
    },
    {
      "id": "EMA-PKPD",
      "title": "EMA · Uso di farmacocinetica e farmacodinamica nello sviluppo degli antimicrobici",
      "url": "https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-use-pharmacokinetics-and-pharmacodynamics-development-antimicrobial-medicinal-products_en.pdf",
      "detail": "EMA/CHMP/594085/2015, 2016, efficace dal 1 febbraio 2017; indice EMA consultato il 28 novembre 2026: versione corrente. Selezioni §4.2.1 e §4.2.3, PDF 7 e 9: indice, obiettivo e concentrazione libera. Non intero documento; guida allo sviluppo, non protocollo terapeutico."
    },
    {
      "id": "DAB-PBP",
      "title": "Farmacologia II · Diapositive AA 2026–27, PBP e risposta cellulare",
      "detail": "PDF 61–65: testo completo e figure controllati. La tabella di 64 e gli schemi di 63 ricompaiono negli appunti PDF 35: non sono prove indipendenti. Quantità delle PBP e attribuzioni enzimatiche della tabella non generalizzate; l’ipotesi con punto interrogativo in 65 non trasformata in certezza."
    },
    {
      "id": "KATZ-LISI",
      "title": "Katzung · Capitolo 43, transpeptidazione, autolisine e resistenza",
      "detail": "IX italiana 2014 / XII originale 2012. PDF 910, stampa 890, letto integralmente e figura 43-4 controllata; completa il passaggio avviato in PDF 909, ricontrollato senza ricontarlo. Sintesi limitata al meccanismo; continuazione PDF 911 ora letta, documentata in KATZ-PK."
    },
    {
      "id": "RANG-LISI",
      "title": "Rang & Dale · Capitolo 51, meccanismo dei β-lattamici",
      "detail": "VIII italiana 2016 / originale 2015. PDF ebook 956–957 letti integralmente, figura 51.3 e testi controllati; nessuna pagina a stampa attribuita. Ipotesi storica sull’autolisi discussa con limiti. Regimi clinici, superiorità dell’esposizione intermittente, frequenze di rischio e generalizzazioni PK non trasferiti."
    },
    {
      "id": "TAGUCHI",
      "title": "Taguchi e collaboratori · FtsW e PBP di classe B, 2019",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6430707/",
      "detail": "DOI 10.1038/s41564-018-0345-x. Abstract e primo paragrafo introduttivo letti il 28 novembre 2026: classi A/B e polimerizzazione tramite FtsW. Non lettura integrale di metodi, risultati o figure; nessuna validazione clinica."
    },
    {
      "id": "CHO",
      "title": "Cho, Uehara e Bernhardt · Conseguenze del blocco delle PBP, 2014",
      "url": "https://pubmed.ncbi.nlm.nih.gov/25480295/",
      "detail": "DOI 10.1016/j.cell.2014.11.017. Abstract completo letto il 28 novembre 2026; modello sperimentale di sintesi e degradazione improduttiva. Non articolo o figure integralmente revisionati; accesso diretto PMC non riuscito."
    },
    {
      "id": "DAB-STRUTTURA-PK",
      "title": "Farmacologia II · Diapositive AA 2026–27, strutture e penicilline",
      "detail": "PDF 66–70: testo visibile e figure letti. PDF 66 contiene grafici, non solo il titolo estratto; gli schemi ripetuti non sono prove indipendenti. Intervalli PK di classe e allergia crociata generalizzata non trasferiti; nessuna verifica stereochimica indipendente."
    },
    {
      "id": "KATZ-PK",
      "title": "Katzung · Capitolo 43, resistenza e inizio della farmacocinetica",
      "detail": "IX italiana 2014 / XII originale 2012. PDF 911, stampa 891: testo completo e figura 43-5 controllati; PDF 909 ricontrollato. La legenda «β-lattamasi» al punto 5 contrasta con la didascalia «antibiotici β-lattamici»: non trasferita. Continuazione PDF 912 ora letta, documentata in KATZ-DISTRIBUZIONE."
    },
    {
      "id": "RANG-PK",
      "title": "Rang & Dale · Capitolo 51, strutture, farmacocinetica e ipersensibilità",
      "detail": "VIII italiana 2016 / originale 2015. PDF ebook 956–957 e figura 51.3 ricontrollati, senza nuova lettura conteggiata. Integrati concetti qualitativi; esclusi usi storici, frequenze, valori PK di classe e garanzie universali sulle β-lattamasi. Testi delle note 4/5 assenti non ricostruiti."
    },
    {
      "id": "APP-PK",
      "title": "Farmacologia II · Appunti AA 2024–25, lezione 3 del 14 ottobre 2024",
      "detail": "PDF 36, stampa 35: completata la precedente lettura parziale, inclusi diapositiva, tabella inferiore e note. Integrata soltanto la variabilità fra composti; valori numerici discordanti e ambiguità di formulazione non trasferiti. La diapositiva ripete PDF 70 del corso."
    },
    {
      "id": "AMOX-SMPC",
      "title": "Amoxicillin 500 mg hard capsules · Sandoz, SmPC UK",
      "url": "https://www.medicines.org.uk/emc/product/15728/smpc",
      "detail": "Testo revisionato il 13 marzo 2026, pubblicato su emc il 26 marzo; consultato il 28 novembre 2026. Selezioni §4.3–4.4 e §5.2; non revisione integrale né indicazione nazionale italiana. Nessuna dose o soglia microbiologica importata. Riletto il30/11/2026 il rapporto con il cibo in §4.2 e5.2. Ricontrollati §4.6, §5.1 (meccanismi, senza breakpoint) e §5.2 per distribuzione e limiti di sensibilità."
    },
    {
      "id": "ZAV-SMPC",
      "title": "Zavicefta · Pfizer, SmPC UK",
      "url": "https://www.medicines.org.uk/emc/product/2465/smpc",
      "detail": "emc aggiornato il 26 agosto 2025, consultato il 28 novembre 2026. §5.1: ceftazidima e avibactam, natura non β-lattamica dell’inibitore e limiti enzimatici. Nessuna indicazione o posologia trasferita; PDF EMA non accessibile in questo controllo."
    },
    {
      "id": "CDC-ALLERGIA",
      "title": "CDC · Clinical Features of Penicillin Allergy",
      "url": "https://www.cdc.gov/antibiotic-use/hcp/clinical-signs/",
      "detail": "Pagina aggiornata il 25 agosto 2025, letta il 28 novembre 2026: etichetta, anamnesi e distinzione delle reazioni. Nessun percorso diagnostico autonomo."
    },
    {
      "id": "CDC-CROSS",
      "title": "CDC · STI Treatment Guidelines, Penicillin Allergy",
      "url": "https://www.cdc.gov/std/treatment-guidelines/penicillin-allergy.htm",
      "detail": "Guida 2021, passaggio sulla reattività crociata consultato il 28 novembre 2026. Usato per evitare un rischio uniforme di classe; nessuna percentuale, prescrizione o algoritmo trasferito."
    },
    {
      "id": "DAB-DISTRIBUZIONE",
      "title": "Farmacologia II · Diapositive antibatterici AA 2026–27",
      "detail": "PDF 71–75: testo visibile, schemi e tabelle letti e ispezionati. PDF 73–74 riproducono tabelle attribuite a Rossi, Cuomo, Riccardi, Farmacologia III edizione: opera originale non consultata. Nessuna tabella o figura riprodotta; valori quantitativi e indicazioni di classe non trasferiti."
    },
    {
      "id": "KATZ-DISTRIBUZIONE",
      "title": "Katzung · Capitolo 43, distribuzione ed eliminazione delle penicilline",
      "detail": "IX italiana 2014 / XII originale 2012. PDF 912, stampa 892: pagina completa letta e controllata, con continuazione della frase in PDF 911. Integrati soltanto concetti di distribuzione e differenze fra composti; dosi, soglie, equivalenze tissutali e regimi storici esclusi."
    },
    {
      "id": "APP-DISTRIBUZIONE",
      "title": "Farmacologia II · Appunti AA 2024–25, lezione 3 del 14 ottobre 2024",
      "detail": "PDF 37, stampa 36: testo, due tabelle e diapositiva inferiore letti; tabella posologica ingrandita per la lettura. Tabella di penetrazione ripetuta in PDF 74 del corso. La tabella posologica cita Katzung XIII edizione 2015, distinta dal libro IX italiano consultato. Posologie e generalizzazioni inesatte non integrate."
    },
    {
      "id": "PK-ELIX",
      "title": "ELIX · Modelli farmacocinetici",
      "detail": "Raccordo con il capitolo già verificato e il suo registro: V apparente, clearance e AUC in cinetica lineare. Derivazione editoriale del modello monocompartimentale; nessuna nuova lettura di libro conteggiata per questo riuso."
    },
    {
      "id": "CDC-GONORREA",
      "title": "CDC · Gonococcal Infections e Clinical Treatment of Gonorrhea",
      "url": "https://www.cdc.gov/std/treatment-guidelines/gonorrhea-adults.htm",
      "detail": "Guida 2021: passaggio sulla sensibilità insufficiente a penicillina letto direttamente il 28 novembre 2026. Confrontata la pagina Clinical Treatment of Gonorrhea dell’11 luglio 2024, che rimanda alla guida. Ambito USA; nessuna dose o algoritmo trasferito."
    },
    {
      "id": "NIH-SIFILIDE",
      "title": "NIH · Syphilis, adulti e adolescenti con HIV",
      "url": "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-opportunistic-infections/syphilis",
      "detail": "Aggiornamento 27 maggio 2026, revisione 18 novembre 2026; consultato il 28 novembre. Selezione General Considerations for Treating Syphilis: preparazione, stadio e sedi. Guida non letta integralmente; nessuna posologia o estensione automatica ad altre popolazioni."
    },
    {
      "id": "DAB-PEN-COMP",
      "title": "Farmacologia II · diapositive AA2026–27",
      "detail": "PDF77–80 letti e controllati visivamente: classificazione, cibo e limiti delle generalizzazioni. PDF76 letto ma non integrato nel nuovo confronto."
    },
    {
      "id": "KATZ-PEN-COMP",
      "title": "Katzung · penicilline naturali e antistafilococciche",
      "detail": "IX italiana2014 / XII originale2012. PDF913, stampa893: testo e tabella letti; posologie e adeguamenti renali storici esclusi."
    },
    {
      "id": "PENV-SMPC",
      "title": "Phenoxymethylpenicillin · Flamingo UK",
      "url": "https://www.medicines.org.uk/emc/product/15480/smpc",
      "detail": "Testo16/07/2025; §§4.2 e5.2 sul cibo e sulle grandezze PK. Controllo30/11/2026; formulazioni non perfettamente coincidenti fra paragrafi, conflitto dichiarato."
    },
    {
      "id": "FLUCLOX-SMPC",
      "title": "Flucloxacillin · Brown & Burk UK",
      "url": "https://www.medicines.org.uk/emc/product/12636/smpc",
      "detail": "Testo19/06/2025; sezioni selezionate4.2,5.1–5.2 sul prodotto orale. Nessuna protezione contro MRSA inferita."
    },
    {
      "id": "KATZ-PEN-ASS",
      "title": "Katzung · IX italiana 2014 / XII originale 2012",
      "detail": "PDF914, stampa894: testo completo e pagina ispezionati. Integrata la distinzione fra penicilline e inibitori. Dosi, percentuali di allergia e indicazioni storiche escluse."
    },
    {
      "id": "DAB-PEN-ASS",
      "title": "Farmacologia II · diapositive AA2026–27",
      "detail": "PDF81–85 letti e controllati. Integrati soltanto passaggi da83–84: piperacillina e distinzione fra spettro e rischio. PDF81,82,85 letti come contesto; nessun protocollo di de-labeling trasferito."
    },
    {
      "id": "INHIB-PIPTAZ",
      "title": "Piperacillin/Tazobactam · Esteve UK",
      "url": "https://www.medicines.org.uk/emc/product/14896/smpc",
      "detail": "Testo luglio2026; §5.1 e sezioni cliniche selezionate; consultato30/11/2026."
    },
    {
      "id": "INHIB-AMOXCLAV",
      "title": "Augmentin625mg · GSK UK",
      "url": "https://www.medicines.org.uk/emc/product/281/smpc",
      "detail": "Testo24/02/2026; §5.1 e sezioni cliniche selezionate; consultato30/11/2026."
    },
    {
      "id": "INHIB-IDSA",
      "title": "IDSA AMR Guidance2026",
      "url": "https://www.idsociety.org/practice-guideline/amr-guidance/",
      "detail": "Pubblicata30/07/2026; letta domanda1.4 completa. Non intera guida o studi sottostanti. Contesto statunitense."
    },
    {
      "id": "CEPH-KATZ",
      "title": "Katzung · cefalosporine",
      "detail": "IX italiana 2014 / XII originale 2012. Lettura completa PDF 915–920, stampa 895–900; integrazione selettiva 915–916 e 918–919. Esclusi dosi, breakpoint, percentuali allergiche e disponibilità storica."
    },
    {
      "id": "CEPH-RANG",
      "title": "Rang & Dale · cefalosporine",
      "detail": "VIII italiana 2016 / originale 2015. PDF 958 già letto e ispezionato nel lotto penicilline; riutilizzato senza nuova copertura. Esclusa stima storica di allergia crociata."
    },
    {
      "id": "CEPH-DAB",
      "title": "FarmacologiaII · diapositive AA 2026–27",
      "detail": "PDF 86–90 letti e ispezionati; integrazione selettiva 87–90. Tabelle generazionali riconciliate con libro e fonti di prodotto: nessuno spettro assegnato indiscriminatamente a una generazione."
    },
    {
      "id": "CEPH-APP",
      "title": "FarmacologiaII · appunti AA 2024–25",
      "detail": "Lezione 3 del 14/10/2024, PDF 38/stampa 37. Completata pagina precedentemente parziale; diagramma duplicato della diapositiva 88, non contato due volte. Contrasti su Pseudomonas e allergia mantenuti nel registro."
    },
    {
      "id": "ceph-ceftaz-uk",
      "title": "Ceftazidime 1 g · hameln pharma · iniettabile",
      "url": "https://www.medicines.org.uk/emc/product/101952/smpc",
      "detail": "SmPC §§4.1, 4.3–4.4, 5.1; nessuna posologia trasferita; Testo 13/06/2025; emc 10/03/2026; consultato 30/11/2026."
    },
    {
      "id": "ceph-cefepime-uk",
      "title": "Renapime 2 g · Renascience · iniettabile",
      "url": "https://www.medicines.org.uk/emc/product/9672/smpc",
      "detail": "SmPC §§4.1, 4.3–4.4, 5.1 (meccanismo e resistenza); Testo 02/09/2025; emc 11/11/2025; consultato 30/11/2026."
    },
    {
      "id": "ceph-zinforo-eu",
      "title": "Zinforo · ceftarolina fosamil · infusione",
      "url": "https://www.ema.europa.eu/en/documents/product-information/zinforo-epar-product-information_en.pdf",
      "detail": "RCP §§4.1, 4.3–4.4, 5.1 (meccanismo, resistenza e limiti di spettro); Informazioni di prodotto EMA aggiornate 09/09/2025; consultate 30/11/2026."
    },
    {
      "id": "ceph-ceftriaxone-uk",
      "title": "Ceftriaxone 1 g · AS Kalceks · iniettabile",
      "url": "https://www.medicines.org.uk/emc/product/15100/smpc",
      "detail": "SmPC §§4.3, 4.4 (ipersensibilità e calcio), 5.1 (meccanismo, resistenza e specie resistenti); Testo 13/07/2026; emc 03/08/2026; consultato 30/11/2026."
    },
    {
      "id": "ceph-idsa-2026",
      "title": "IDSA · AMR Guidance 2026",
      "url": "https://www.idsociety.org/practice-guideline/amr-guidance/",
      "detail": "Domande 2.2–2.3: induzione e idrolisi AmpC, cefepime, limite ESBL; Aggiornamento 30/07/2026; sezioni selezionate consultate 30/11/2026."
    },
    {
      "id": "ceph-cdc-allergy",
      "title": "CDC · Penicillin Allergy",
      "url": "https://www.cdc.gov/std/treatment-guidelines/penicillin-allergy.htm",
      "detail": "Cross-Reactivity with Cephalosporins; Recommendations; nessun protocollo trasferito; STI Guidelines 2021; pagina rivista 21/09/2022, consultata 30/11/2026."
    },
    {
      "id": "PATH-DAB",
      "title": "Farmacologia II · diapositive AA 2026–27",
      "detail": "PDF91–95: testo completo e ispezione visiva. Pagina92 interamente grafica letta visivamente; intervalli PK e matrice di sensibilità non trasferiti come regole universali."
    },
    {
      "id": "PATH-APP",
      "title": "Farmacologia II · appunti AA 2024–25",
      "detail": "Lezione3 del14/10/2024, PDF39/stampa38: testo narrativo letto; tabelle ispezionate ma controllo numerico completo non effettuato. Pagina registrata parziale. Matrice inferiore duplicata della diapositiva92; nessuna tabella riprodotta."
    },
    {
      "id": "path-cefalexin-uk",
      "title": "Keflex / Cefalexin 500 mg · Flynn Pharma · capsule",
      "url": "https://www.medicines.org.uk/emc/product/9141/smpc",
      "detail": "SmPC §§2, 4.1, 4.3–4.5, 5.1–5.2; nessuna posologia trasferita; Testo 02/06/2025; emc 05/06/2025; consultato 30/11/2026."
    },
    {
      "id": "path-cefuroxime-uk",
      "title": "Cefuroxime 250 mg · Sandoz · compresse di cefuroxima axetil",
      "url": "https://www.medicines.org.uk/emc/product/426/smpc",
      "detail": "SmPC §§4.1, 4.3–4.5, 5.1 (resistenze), 5.2; nessuna conversione fra formulazioni; Testo 25/03/2025; emc 28/10/2025; consultato 30/11/2026."
    },
    {
      "id": "path-fetcroja-eu",
      "title": "Fetcroja · cefiderocol · infusione",
      "url": "https://www.ema.europa.eu/en/documents/product-information/fetcroja-epar-product-information_en.pdf",
      "detail": "RCP §§4.1, 4.3–4.4, 5.1 (meccanismo e resistenza), 5.2 (distribuzione, biotrasformazione, eliminazione); Informazioni di prodotto EMA aggiornate 21/07/2026; sezioni selezionate consultate 30/11/2026."
    },
    {
      "id": "path-idsa-crab",
      "title": "IDSA · AMR Guidance 2026",
      "url": "https://www.idsociety.org/practice-guideline/amr-guidance/",
      "detail": "Domanda 5.3: cefiderocol nelle infezioni invasive da A. baumannii resistente ai carbapenemi; Aggiornamento 30/07/2026; domanda 5.3 letta il 30/11/2026. Studi sottostanti non riesaminati."
    },
    {
      "id": "DAB-CONTEXT",
      "title": "Farmacologia II · diapositive AA2026–27",
      "detail": "PDF96–100 letti e ispezionati; pagina100 contiene testo in immagine. PDF96 e99 integrati;97,98,100 confrontati con materiale già consegnato, senza duplicarne i contenuti."
    },
    {
      "id": "context-cefotaxime-uk",
      "title": "Cefotaxime 1 g · Reig Jofre · iniezione/infusione UK",
      "url": "https://www.medicines.org.uk/emc/product/100184/smpc",
      "detail": "SmPC §§2, 4.1, 4.4–4.5, 5.1 (esclusi breakpoint storici), 5.2 (distribuzione); Testo 20/10/2025; emc 17/12/2025; consultato 30/11/2026."
    },
    {
      "id": "context-zevtera-uk",
      "title": "Zevtera · ceftobiprole medocaril sodico · UK",
      "url": "https://www.medicines.org.uk/emc/product/9164/smpc",
      "detail": "SmPC §§4.1, 4.4 (VAP), 5.1 (bersaglio e livelli di prova), 5.2; Testo 03/02/2025; emc 23/09/2025; sezioni selezionate consultate 30/11/2026."
    },
    {
      "id": "context-zevtera-us",
      "title": "ZEVTERA · ceftobiprole medocaril sodium · FDA",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/218275s001lbl.pdf",
      "detail": "Prescribing Information §§1.1–1.4 e avvertenze iniziali; nessuna posologia trasferita; Revisione 06/2026; PDF pagine 1–2 lette nelle sezioni indicate il 30/11/2026."
    },
    {
      "id": "DAB-SAFETY",
      "title": "Farmacologia II · diapositive AA2026–27",
      "detail": "PDF101–105 letti e ispezionati; integrate103–105. Testo di101 letto nell’immagine;101–102 confrontati senza duplicare contenuti."
    },
    {
      "id": "KATZ-SAFETY",
      "title": "Katzung · IX italiana2014 / XII originale2012",
      "detail": "PDF919–920, stampa899–900, già letti e riletti per riconciliazione; nessuna nuova copertura. Percentuali e consigli storici non trasferiti."
    },
    {
      "id": "safety-cefadroxil-uk",
      "title": "Cefadroxil 500 mg capsule · UK",
      "url": "https://www.medicines.org.uk/emc/product/6543/smpc",
      "detail": "SmPC §§4.1, 4.3–4.4, 5.1 (meccanismo); nessuna posologia trasferita; emc 07/11/2025; sezioni selezionate consultate 30/11/2026."
    },
    {
      "id": "safety-aztreonam-uk",
      "title": "Aztreonam 1 g e 2 g · Kent Pharma · iniezione/infusione UK",
      "url": "https://medicines.kentpharma.co.uk/wp-content/uploads/2026/01/uk-spc-0001-25302.pdf",
      "detail": "SmPC §§4.1, 4.3–4.4, 5.1 e data di revisione; nessuna posologia trasferita; Revisione del testo 26/02/2026, distinta dal percorso del file; consultato 30/11/2026."
    },
    {
      "id": "safety-cefepime-uk",
      "title": "Renapime 2 g · cefepime · Renascience UK",
      "url": "https://www.medicines.org.uk/emc/product/9672/smpc",
      "detail": "SmPC §5.2, dati generali nell’adulto; dati pediatrici esclusi dal profilo; Testo 02/09/2025; emc 11/11/2025; consultato 30/11/2026."
    },
    {
      "id": "safety-cefepime-us",
      "title": "Cefepime e destrosio · DUPLEX · FDA",
      "url": "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/050821s012lbl.pdf",
      "detail": "Prescribing Information §5.2: neurotossicità; Revisione 04/2026; PDF9, §5.2 consultato 30/11/2026."
    },
    {
      "id": "safety-ceftriaxone-uk",
      "title": "Ceftriaxone 1 g · AS Kalceks UK",
      "url": "https://www.medicines.org.uk/emc/product/15100/smpc",
      "detail": "SmPC §§4.3–4.4: bilirubina e calcio nei neonati; Testo 13/07/2026; emc 03/08/2026; consultato 30/11/2026."
    },
    {
      "id": "safety-allergy-2022",
      "title": "AAAAI/ACAAI · Drug Allergy Practice Parameter",
      "url": "https://www.aaaai.org/Aaaai/media/Media-Library-PDFs/Allergist%20Resources/Statements%20and%20Practice%20Parameters/Drug-Allergy-PP-9-2022.pdf",
      "detail": "Sezioni cefalosporine/monobattami e tabella XII; nessun protocollo di provocazione trasferito; Versione pre-publicazione 07/09/2022; ancora elencata nel catalogo ufficiale consultato 30/11/2026. Lettura selettiva."
    },
    {
      "id": "DAB-CARB",
      "title": "Farmacologia II · diapositive AA2026–27",
      "detail": "PDF108–112; lettura e controllo visivo completi. Sintesi originale; conflitti nel registro carbapenemi."
    },
    {
      "id": "carb-recarbrio-uk",
      "title": "Recarbrio · imipenem/cilastatina/relebactam · UK",
      "url": "https://www.medicines.org.uk/emc/product/11675/smpc",
      "detail": "SmPC §§4.1, 4.3–4.5, 5.1; nessuna posologia trasferita; Testo 28/04/2026; consultato 01/12/2026."
    },
    {
      "id": "carb-invanz-uk",
      "title": "Invanz · ertapenem · infusione UK",
      "url": "https://www.medicines.org.uk/emc/product/1713/smpc",
      "detail": "SmPC §§4.1, 4.3–4.5, 5.1–5.2; PK limitata all’adulto; Testo 25/09/2025; consultato 01/12/2026."
    },
    {
      "id": "carb-meronem-uk",
      "title": "Meronem IV · meropenem · UK",
      "url": "https://www.medicines.org.uk/emc/product/9834/smpc",
      "detail": "SmPC §§4.1, 4.4–4.5, 5.1–5.2, 6.3; PK limitata all’adulto; Testo 03/2026; consultato 01/12/2026."
    },
    {
      "id": "carb-idsa-2026",
      "title": "IDSA · AMR Guidance 2026",
      "url": "https://www.idsociety.org/practice-guideline/amr-guidance/",
      "detail": "Domanda 1.3, infezioni ESBL fuori dalle vie urinarie; non intera guida; Aggiornamento 30/07/2026; consultato 01/12/2026."
    },
    {
      "id": "MONO-DAB",
      "title": "Farmacologia II · diapositive AA2026–27",
      "detail": "PDF113–120: 113–115 già lette e ora riconciliate; 116–120 nuove letture complete e controlli visivi. Figure118–119 solo nelle slide, non lettura del libro citato."
    },
    {
      "id": "MONO-KATZ",
      "title": "Katzung · IX edizione italiana2014 / XII originale2012",
      "detail": "PDF920/stampa900, già letta: riuso del confronto storico sui monobattami e gli inibitori; nessuna nuova copertura."
    },
    {
      "id": "mono-emblaveo-uk",
      "title": "Emblaveo · aztreonam/avibactam · UK",
      "url": "https://www.medicines.org.uk/emc/product/15895/smpc",
      "detail": "SmPC §§4.1, 4.3–4.5, 5.1–5.2; dati adulti selezionati; Testo 05/2026; consultato 01/12/2026."
    },
    {
      "id": "mono-vaborem-uk",
      "title": "Vaborem · meropenem/vaborbactam · UK",
      "url": "https://www.medicines.org.uk/emc/product/10813/smpc",
      "detail": "SmPC §§4.1, 4.3–4.5, 5.1; nessuna posologia trasferita; Testo 27/04/2026; consultato 01/12/2026."
    },
    {
      "id": "mono-idsa-2026",
      "title": "IDSA · AMR Guidance 2026",
      "url": "https://www.idsociety.org/practice-guideline/amr-guidance/",
      "detail": "Domanda 3.5: razionale enzimatico iniziale; non intera guida; Guida 2026, consultata 01/12/2026; studi originali non riesaminati."
    },
    {
      "id": "mono-ec-2024",
      "title": "Commissione europea · autorizzazione Emblaveo",
      "url": "https://research-and-innovation.ec.europa.eu/news/all-research-and-innovation-news/antimicrobial-resistance-commission-authorizes-new-antibiotic-2024-04-22_en",
      "detail": "Comunicato di autorizzazione; non disponibilità commerciale italiana; 22/04/2024; documento storico ricontrollato, non nuova notizia."
    },
    {
      "id": "ROLES-DAB",
      "title": "Farmacologia II · diapositive AA2026–27",
      "detail": "Pagine PDF121–125: testo e figure consultati; articolo raffigurato non letto integralmente. Valori veterinari non trasferiti alla PK umana."
    },
    {
      "id": "roles-xacduro-us",
      "title": "Xacduro · sulbactam/durlobactam · USA",
      "url": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c0167aec-a89d-4e96-afe5-2ccf3e89fe72",
      "detail": "Informazioni di prodotto §§1.1, 4–5.2, 7.1, 12.2–12.4; lettura selettiva; Pagina DailyMed aggiornata il 26/11/2025; consultata il 01/12/2026."
    },
    {
      "id": "roles-exblifep-uk",
      "title": "Exblifep · cefepime/enmetazobactam · UK",
      "url": "https://www.medicines.org.uk/emc/product/15727/smpc",
      "detail": "SmPC §§4.1, 4.3–4.4, 5.1–5.2 e data del testo; lettura selettiva; Testo 04/04/2024, consultato il 01/12/2026. Non una nuova autorizzazione."
    },
    {
      "id": "roles-idsa-2026",
      "title": "IDSA · AMR Guidance 2026 · CRAB",
      "url": "https://www.idsociety.org/practice-guideline/amr-guidance/",
      "detail": "Domanda 5.1 e razionale; apertura della domanda 5.2. Non intera guida né studi originali.; Pubblicata 30/07/2026; consultata 01/12/2026."
    },
    {
      "id": "joint-zerbaxa-uk",
      "title": "Zerbaxa · UK",
      "url": "https://www.medicines.org.uk/emc/product/5009/smpc",
      "detail": "SmPC §§4.1, 4.3–4.4, 5.1–5.2, 10; sezioni selezionate; Testo 14/08/2023; pagina aggiornata 11/12/2023."
    },
    {
      "id": "joint-zavicefta-uk",
      "title": "Zavicefta · UK",
      "url": "https://www.medicines.org.uk/emc/product/2465/smpc",
      "detail": "SmPC §§4.1, 5.1–5.2, 10; sezioni selezionate; Testo 08/2025; pagina aggiornata 26/08/2025."
    },
    {
      "id": "joint-simulation",
      "title": "O’Jeanson, Nielsen, Friberg · simulazione farmacometrica",
      "url": "https://doi.org/10.1093/jac/dkae375",
      "detail": "JAC 80(1), 2025, 79–86; online 22/10/2024. Letti abstract, introduzione iniziale e paragrafi selezionati della discussione; non intero articolo o supplementi."
    },
    {
      "id": "lifecycle-amoxclav625-uk",
      "title": "Augmentin 625 mg · UK",
      "url": "https://www.medicines.org.uk/emc/product/281/smpc",
      "detail": "SmPC §§2, 4.2–4.4, 5.2, 10; sezioni selezionate; Testo 24/02/2026; pagina aggiornata 11/03/2026. Consultazione selettiva 01/12/2026."
    },
    {
      "id": "lifecycle-ehmann-2012",
      "title": "Ehmann et al. · avibactam e β-lattamasi",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3406822/",
      "detail": "Risultati: Lack of Hydrolysis or Rearrangement; Equilibration; discussione selezionata. Non intero articolo o supplementi.; PNAS 109(29), 2012, 11663–11668; DOI 10.1073/pnas.1205073109. Consultazione selettiva 01/12/2026."
    },
    {
      "id": "DAB134",
      "title": "Diapositive del corso di Farmacologia II · antibatterici",
      "detail": "AA 2026–27, PDF 134. Testo e figure controllati; sintesi riconciliata con le fonti specificate. Non lettura dell’intero corso."
    },
    {
      "id": "DAB135",
      "title": "Diapositive del corso di Farmacologia II · antibatterici",
      "detail": "AA 2026–27, PDF 135. Testo e figure controllati; sintesi riconciliata con le fonti specificate. Non lettura dell’intero corso."
    },
    {
      "id": "DAB136",
      "title": "Diapositive del corso di Farmacologia II · antibatterici",
      "detail": "AA 2026–27, PDF 136. Testo e figure controllati; sintesi riconciliata con le fonti specificate. Non lettura dell’intero corso."
    }
  ],
  "format": "extended",
  "reviewStatus": "revisione_editoriale_mirata_eseguita_non_validazione_clinica",
  "reviewedAt": "2026-12-01",
  "readingManifest": "./data/inhibitor-lifecycle-reading.json",
  "coverage": "Otto nuove pagine di diapositive lette e viste; confronto selettivo con informazioni di prodotto e discussione di uno studio farmacometrico. Articoli e supplementi non riesaminati integralmente. Nessun libro o corso completato; revisione clinica indipendente aperta. Ampliamento del 01/12/2026: intervallo PDF134–140 esaminato (sei nuove pagine testuali uniche, una duplicata); integrate qui solo le pagine 134–136. SmPC UK e studio biochimico letti nelle sezioni dichiarate; nessuna revisione clinica indipendente.",
  "moleculeLinks": [
    {
      "id": "CHEMBL1082",
      "label": "AMOXICILLIN"
    },
    {
      "id": "CHEMBL262777",
      "label": "VANCOMYCIN"
    },
    {
      "id": "CHEMBL1757",
      "label": "FOSFOMYCIN"
    },
    {
      "id": "CHEMBL771",
      "label": "CYCLOSERINE"
    },
    {
      "id": "CHEMBL43708",
      "label": "IMIPENEM"
    },
    {
      "id": "CHEMBL766",
      "label": "CILASTATIN"
    },
    {
      "id": "CHEMBL29",
      "label": "PENICILLIN G"
    },
    {
      "id": "CHEMBL615",
      "label": "PENICILLIN V"
    },
    {
      "id": "CHEMBL222645",
      "label": "FLOXACILLIN"
    },
    {
      "id": "CHEMBL702",
      "label": "PIPERACILLIN"
    },
    {
      "id": "CHEMBL404",
      "label": "TAZOBACTAM"
    },
    {
      "id": "CHEMBL777",
      "label": "CLAVULANIC ACID"
    },
    {
      "id": "CHEMBL161",
      "label": "CEFTRIAXONE"
    },
    {
      "id": "CHEMBL44354",
      "label": "CEFTAZIDIME"
    },
    {
      "id": "CHEMBL186",
      "label": "CEFEPIME"
    },
    {
      "id": "CHEMBL501122",
      "label": "CEFTAROLINE FOSAMIL"
    },
    {
      "id": "CHEMBL1727",
      "label": "CEPHALEXIN ANHYDROUS"
    },
    {
      "id": "CHEMBL1095930",
      "label": "CEFUROXIME AXETIL"
    },
    {
      "id": "CHEMBL3989974",
      "label": "CEFIDEROCOL"
    },
    {
      "id": "CHEMBL1730",
      "label": "CEFOTAXIME"
    },
    {
      "id": "CHEMBL1652606",
      "label": "CEFTOBIPROLE MEDOCARIL FREE ACID"
    },
    {
      "id": "CHEMBL1644",
      "label": "CEFADROXIL"
    },
    {
      "id": "CHEMBL158",
      "label": "AZTREONAM"
    },
    {
      "id": "CHEMBL148",
      "label": "IMIPENEM ANHYDROUS"
    },
    {
      "id": "CHEMBL3112741",
      "label": "RELEBACTAM ANHYDROUS"
    },
    {
      "id": "CHEMBL1359",
      "label": "ERTAPENEM"
    },
    {
      "id": "CHEMBL1689063",
      "label": "AVIBACTAM"
    },
    {
      "id": "CHEMBL3317857",
      "label": "VABORBACTAM"
    },
    {
      "id": "CHEMBL403",
      "label": "SULBACTAM"
    },
    {
      "id": "CHEMBL4298137",
      "label": "DURLOBACTAM"
    },
    {
      "id": "CHEMBL4458276",
      "label": "ENMETAZOBACTAM"
    },
    {
      "id": "CHEMBL2103872",
      "label": "CEFTOLOZANE"
    }
  ],
  "relatedExistingChapterIds": [
    "antibiotico-resistenze",
    "formulazioni-sali-bioequivalenza",
    "clearance-biliare-renale",
    "modelli-pk"
  ],
  "wordCount": 11840
};
