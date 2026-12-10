/* Original target explanations. Metabolic relationships remain distinct from pharmacodynamic targets. */
export const ADDITIONAL_TARGETS = {"CD3_TCELL":{"id": "CD3_TCELL", "name": "CD3 · segnalazione del linfocita T", "kind": "Complesso di segnalazione associato al TCR", "tissue": "Linfociti T CD4+ e CD8+; distinto dal recettore insulinico", "signal": ["Riconoscimento tramite TCR", "Segnalazione associata a CD3", "Legame di teplizumab", "Modulazione funzionale dei linfociti", "Possibile preservazione della funzione β-cellulare"], "mechanism": "Teplizumab si lega a CD3 e modula la risposta dei linfociti. Il meccanismo del beneficio nel tempo non è completamente definito; non neutralizza gli autoanticorpi né sostituisce l’insulina.", "insight": "TN-10 misura il tempo alla diagnosi; PROTECT il declino del C-peptide dopo diagnosi. Indicazioni UE e USA, stadi ed età restano distinti.", "chapter": "metabolismo-diabetico", "source": "./data/t1d-stages-reading.json", "reference": "Documenti UE/USA, ISPAD e intervalli Collino II riconciliati · 10 dicembre 2026"},"APOC3_MRNA":{"id": "APOC3_MRNA", "name": "APOC3 mRNA · messaggero per apoC-III", "kind": "RNA messaggero · bersaglio di antisenso", "tissue": "Epatocita; distinto dal recettore ASGPR e dalla proteina sulle lipoproteine", "signal": ["Consegna dell’antisenso", "Appaiamento all’mRNA di APOC3", "Degradazione dell’RNA tramite RNasi H1", "Meno sintesi di apoC-III", "Freno alla rimozione dei trigliceridi ridotto"], "mechanism": "Volanesorsen e olezarsen riducono la disponibilità del messaggero. Olezarsen usa un coniugato GalNAc per la consegna epatica; il duplex antisenso–RNA non è un siRNA che guida RISC.", "insight": "Non modifica il DNA e non ripara una LPL mancante. La clearance epatica indipendente dalla LPL contribuisce al razionale nella FCS.", "chapter": "colesterolo-lipoproteine", "source": "./data/apoc3-clearance-reading.json", "reference": "RCP UE e intervalli Collino II riconciliati · 10 dicembre 2026"},"GABAB":{"id":"GABAB","name":"GABA-B · recettore metabotropico","kind":"GPCR di classe C · eterodimero B1/B2","tissue":"Sedi pre- e postsinaptiche nel SNC; effetti dipendenti dal circuito","signal":["GABA riconosciuto da B1","Cooperazione B1/B2","Accoppiamento a Gi/o","Modulazione Ca²⁺, K⁺ e adenilato ciclasi","Rilascio ed eccitabilità modulati"],"mechanism":"B1 riconosce il ligando; B2 contribuisce all’accoppiamento alla proteina G. Il recettore modula effettori distinti: canali Ca²⁺ presinaptici, canali K⁺ postsinaptici e adenilato ciclasi. Non è un poro anionico GABA-A.","insight":"L’attività GABA-B contribuisce alla farmacologia dell’oxibato; il meccanismo del beneficio nella narcolessia resta incompletamente definito. Il modello non estende le indicazioni fra prodotti.","chapter":"benzodiazepine","source":"./data/oxybate-context-reading.json","reference":"Katzung, Rang & Dale e documenti ufficiali: intervalli e limiti del10dicembre2026"},"SLC6A2":{"id": "SLC6A2", "name": "NET · trasportatore della noradrenalina", "kind": "Trasportatore presinaptico · non recettore", "tissue": "Membrana del terminale noradrenergico; schema sinaptico selettivo", "signal": ["Noradrenalina liberata", "NET / SLC6A2", "Ricaptazione nel terminale", "Disponibilità extracellulare modulata"], "mechanism": "Atomoxetina inibisce NET e riduce la ricaptazione della noradrenalina. Non è un agonista diretto dei recettori adrenergici; il meccanismo preciso del beneficio nell’ADHD non è completamente definito.", "insight": "CYP2D6 riguarda la trasformazione dell’atomoxetina, non la ricaptazione del trasmettitore. Un’interazione metabolica può modificare l’esposizione senza cambiare NET.", "chapter": "farmacogenomica", "source": "./data/atomoxetine-net-reading.json", "reference": "Prescrizione FDA ARAYHU §§12.1–12.5; fondamenti già letti · 10/12/2026"},"RAS_ON": {"id": "RAS_ON", "name": "RAS attivo · piccole GTPasi", "kind": "GTPasi monomeriche · stato legato a GTP", "tissue": "Faccia citoplasmatica della membrana; segnalazione intracellulare", "signal": ["Scambio GDP/GTP", "RAS legato a GTP", "Interazione con gli effettori, fra cui RAF", "Segnalazione a valle"], "mechanism": "Daraxonrasib recluta ciclofilina A e forma con RAS–GTP un complesso ternario non covalente. Ostacola gli effettori e favorisce l’idrolisi del GTP secondo il RCP.", "insight": "Famiglia comprendente KRAS, NRAS e HRAS; non è un recettore, una chinasi o una proteina G eterotrimerica. L’ampiezza preclinica non dimostra efficacia in ogni tumore.", "chapter": "tirosinchinasi", "source": "./data/ras-access-reading.json", "reference": "Rasonque RCP §5.1 e fondamenti RTK già riconciliati · 09/12/2026"},"PCSK9": {"id": "PCSK9", "name": "PCSK9 · proteina extracellulare", "kind": "Proteina regolatrice del traffico di LDLR", "tissue": "Spazio extracellulare e percorso endosomiale dell’epatocita", "signal": ["PCSK9 extracellulare", "Interazione con LDLR", "Instradamento alla degradazione lisosomiale", "Minore riciclo di LDLR"], "mechanism": "PCSK9 favorisce la degradazione del recettore LDL. Evolocumab intercetta la proteina e ostacola l’interazione con LDLR, favorendo la disponibilità di recettori per altri cicli.", "insight": "Non è un recettore né un enzima della sintesi del colesterolo; il diagramma non la rappresenta come una forbice che taglia direttamente LDLR.", "chapter": "colesterolo-lipoproteine", "source": "./data/pcsk9-reading.json", "reference": "Intervalli e riconciliazione PCSK9 · 07/12/2026"}, "PCSK9_MRNA": {"id": "PCSK9_MRNA", "name": "PCSK9 mRNA · messaggero intracellulare", "kind": "RNA messaggero · bersaglio di silenziamento", "tissue": "Citoplasma dell’epatocita; distinto dal DNA e dalla proteina secreta", "signal": ["Consegna epatica mediata da GalNAc", "Accesso citoplasmatico e RISC", "Riconoscimento del messaggero di PCSK9", "Sintesi di PCSK9 ridotta", "Riciclo di LDLR favorito"], "mechanism": "Inclisiran guida RISC sul messaggero di PCSK9. La minore disponibilità dell’RNA riduce la produzione della proteina, senza modificare il DNA.", "insight": "Il recettore ASGPR facilita l’ingresso del coniugato; non è il messaggero bersaglio. Un siRNA non è un anticorpo diretto contro PCSK9 proteina.", "chapter": "colesterolo-lipoproteine", "source": "./data/pcsk9-reading.json", "reference": "Intervalli e riconciliazione RNA/proteina · 07/12/2026"},"NPC1L1": {"id":"NPC1L1","name":"NPC1L1 · ingresso degli steroli","kind":"Trasportatore di steroli","tissue":"Orletto a spazzola degli enterociti; percorso intestinale illustrato","signal":["Colesterolo alimentare e biliare","NPC1L1","Ingresso nell’enterocita","Apporto al fegato tramite lipoproteine","Risposta dei recettori LDL"],"mechanism":"Ezetimibe riduce l’assorbimento degli steroli intervenendo su NPC1L1. La minore disponibilità epatica contribuisce alla risposta dei recettori LDL: bersaglio intestinale e recettore epatico restano distinti.","insight":"Non è un sequestro degli acidi biliari e non è un blocco generale dell’assorbimento dei nutrienti.","chapter":"colesterolo-lipoproteine"},"ADORA1":{
  "id": "ADORA1",
  "name": "A1 · recettore dell’adenosina",
  "kind": "GPCR · recettore purinergico",
  "tissue": "Nodo AV e altri tessuti; confronto didattico centrato sulla conduzione nodale",
  "signal": [
    "Adenosina extracellulare",
    "A1 / ADORA1",
    "Proteine Gi/o",
    "cAMP ridotto e corrente K⁺ favorita",
    "Modulazione della conduzione nodale"
  ],
  "mechanism": "A1 riconosce adenosina e si accoppia a proteine G inibitorie. Nel contesto nodale, segnalazione su adenilato ciclasi e canali ionici contribuisce al rallentamento della conduzione. Non è un canale del calcio e non esaurisce gli effetti degli altri recettori dell’adenosina.",
  "insight": "Un effetto sul nodo AV può interrompere un circuito che lo richiede, senza eliminare un’aritmia atriale indipendente. Il contesto diagnostico in infusione e quello del bolo restano separati; FA preeccitata discussa nel capitolo.",
  "chapter": "antiaritmici",
  "source": "https://www.uniprot.org/uniprotkb/P30542/entry",
  "reference": "UniProt P30542 · identità e accoppiamento verificati 03/12/2026; confronto nodale da letture delimitate"
},
  "MME": {
    "id": "MME",
    "name": "Neprilisina · MME",
    "kind": "Proteasi di membrana · metalloendopeptidasi",
    "tissue": "Superficie cellulare, dominio catalitico extracellulare; presente in più tessuti, fra cui il rene",
    "signal": [
      "Peptidi extracellulari",
      "Riconoscimento da parte di MME",
      "Taglio proteolitico",
      "Contributo alla rimozione del ligando",
      "LBQ657 riduce questa via"
    ],
    "mechanism": "La neprilisina degrada diversi peptidi vasoattivi, compresi peptidi natriuretici. LBQ657, metabolita di sacubitril, inibisce l’enzima. Non è un recettore per ANP né una fosfodiesterasi del cGMP.",
    "insight": "L’inibizione modifica una via di rimozione, non crea il peptide. La presenza di più substrati contribuisce al razionale del blocco AT1 associato; il modello non simula l’intera rete.",
    "chapter": "scompenso",
    "source": "https://www.uniprot.org/uniprotkb/P08473/entry",
    "reference": "UniProt P08473 · identità verificata; meccanismo e limiti nel capitolo e nel registro03/12/2026"
  },
  "NPR1": {
    "id": "NPR1",
    "name": "NPR1 · recettore natriuretico A",
    "kind": "Recettore con attività guanilato ciclasi di membrana",
    "tissue": "Membrane di cellule vascolari, renali e altri tessuti responsivi ai peptidi natriuretici",
    "signal": [
      "ANP o BNP extracellulare",
      "Legame a NPR1 / GC-A",
      "Dominio catalitico intracellulare",
      "GTP → cGMP",
      "Segnalazione vascolare e renale"
    ],
    "mechanism": "ANP e BNP attivano NPR1, che produce cGMP. Il recettore è una ciclasi di membrana, diversa dalla guanilato ciclasi solubile sensibile al NO. Il cGMP attiva effettori intracellulari, fra cui PKG, collegando il peptide alla risposta del tessuto.",
    "insight": "Sacubitril non è un agonista diretto di NPR1: la relazione è indiretta, attraverso la degradazione del ligando. Non viene attribuita una struttura atomica o un farmaco sperimentale approvato.",
    "chapter": "scompenso",
    "source": "https://www.uniprot.org/uniprotkb/P16066/entry",
    "reference": "UniProt P16066 · identità verificata; letture didattiche e limiti nel capitolo03/12/2026"
  }
,
"NAV_NEURONAL":{
  "id": "NAV_NEURONAL",
  "name": "NaV neuronali",
  "kind": "Famiglia funzionale · canali del sodio voltaggio-dipendenti",
  "tissue": "Membrana neuronale; non un singolo gene e non il profilo cardiaco SCN5A",
  "signal": [
    "Chiuso e disponibile",
    "Depolarizzazione e apertura",
    "Inattivazione",
    "Recupero della disponibilità",
    "Nuovo impulso"
  ],
  "mechanism": "Carbamazepina e lamotrigina ostacolano la disponibilità durante scariche ripetute con comportamento uso- e voltaggio-dipendente. Il recupero tra impulsi aiuta a comprendere la preferenza per determinate condizioni di attività.",
  "insight": "Un bersaglio simile non rende identici spettro clinico, esposizione o rischi. Il profilo rappresenta una famiglia; non attribuisce selettività per un sottotipo molecolare né risposta a una specifica canalopatia.",
  "chapter": "antiepilettici",
  "source": "./data/neuronal-excitability-reading.json",
  "reference": "Katzung, Rang & Dale, Serpe/Collino FarmacoI; EMA e documenti correnti consultati03/12/2026"
},"SV2A":{
  "id": "SV2A",
  "name": "SV2A · proteina vescicolare sinaptica2A",
  "kind": "Proteina della membrana vescicolare",
  "tissue": "Vescicole delle terminazioni nervose; distinta dal recettore GABA-A postsinaptico",
  "signal": [
    "Preparazione della vescicola",
    "SV2A nella membrana vescicolare",
    "Interazione con levetiracetam",
    "Modulazione della funzione vescicolare",
    "Conseguenze sulla trasmissione"
  ],
  "mechanism": "Levetiracetam si lega a SV2A. L’interazione è associata alla modulazione del rilascio e contribuisce all’azione antiepilettica, il cui meccanismo completo resta da chiarire.",
  "insight": "Il legame non significa blocco totale di ogni fusione né selettività esclusiva per sinapsi glutammatergiche. Il cinema non calcola una percentuale di neurotrasmettitore rilasciata.",
  "chapter": "antiepilettici",
  "source": "./data/neuronal-excitability-reading.json",
  "reference": "Katzung, Rang & Dale, Serpe/Collino FarmacoI; EMA e documenti correnti consultati03/12/2026"
},
"HSV_DNA_POL":{
  "id": "HSV_DNA_POL",
  "name": "DNA-polimerasi di HSV",
  "kind": "Enzima virale · replicazione del DNA",
  "tissue": "Cellula infetta durante la replicazione produttiva di HSV; distinto dalla latenza",
  "signal": [
    "DNA virale come stampo",
    "Deossinucleotidi trifosfato",
    "DNA-polimerasi virale",
    "Allungamento della catena",
    "Nuove copie del genoma"
  ],
  "mechanism": "Aciclovir trifosfato compete nel processo di sintesi e termina la catena dopo incorporazione. Foscarnet interviene direttamente al sito del pirofosfato, senza attivazione tramite chinasi. La timidina-chinasi attiva aciclovir: non è il bersaglio da inibire in questo percorso.",
  "insight": "Valaciclovir libera aciclovir e conserva la dipendenza dalla sua attivazione. Difetti di timidina-chinasi e alterazioni della polimerasi sono cause differenti di resistenza; nessuna sensibilità clinica è dedotta dal solo schema.",
  "chapter": "antivirali",
  "source": "./data/herpes-activation-reading.json",
  "reference": "Katzung, Rang & Dale, D’Avolio; intervalli e documenti correnti consultati 03/12/2026"
},
"CYP51_FUNGAL":{
  "name": "14α-demetilasi degli steroli · fungo",
  "kind": "Enzima · famiglia CYP51",
  "tissue": "Via biosintetica degli steroli fungini; isoforme e geni dipendono dalla specie",
  "signal": [
    "Lanosterolo",
    "14α-demetilazione",
    "Ulteriori tappe biosintetiche",
    "Ergosterolo e composizione sterolica",
    "Funzione della membrana"
  ],
  "mechanism": "Gli azoli ostacolano una tappa della biosintesi: diminuzione dell’ergosterolo e accumulo di steroli alterati modificano la membrana. Non è un recettore umano né un legame diretto allo sterolo già formato.",
  "insight": "Fluconazolo e voriconazolo condividono il bersaglio di classe ma non uno spettro universale. I CYP umani delle interazioni appartengono a una mappa distinta.",
  "id": "CYP51_FUNGAL",
  "chapter": "antifungini",
  "source": "./data/fungal-barriers-reading.json",
  "reference": "Katzung, Rang & Dale, D’Avolio; intervalli e documenti correnti consultati03/12/2026"
},"FKS_FUNGAL":{
  "name": "β-(1,3)-D-glucano-sintasi · fungo",
  "kind": "Complesso enzimatico di membrana",
  "tissue": "Membrana fungina; il glucano prodotto contribuisce alla parete esterna",
  "signal": [
    "Precursori glucidici",
    "Complesso glucano-sintasi",
    "Polimerizzazione del β-(1,3)-D-glucano",
    "Rete della parete",
    "Integrità strutturale"
  ],
  "mechanism": "Caspofungina inibisce la sintesi di una componente della parete assente nei mammiferi. Il complesso contiene componenti FKS; nomenclatura, resistenza e conseguenze dipendono dalla specie.",
  "insight": "La parete fungina non è il peptidoglicano batterico. L’attività su Candida e sulle ife di Aspergillus non dimostra indicazioni cliniche identiche.",
  "id": "FKS_FUNGAL",
  "chapter": "antifungini",
  "source": "./data/fungal-barriers-reading.json",
  "reference": "Katzung, Rang & Dale, D’Avolio; intervalli e documenti correnti consultati03/12/2026"
},
"PTGS2":{
  "id": "PTGS2",
  "name": "COX-2 · prostaglandina-endoperossido sintasi 2",
  "kind": "Enzima bifunzionale",
  "tissue": "Tessuti infiammati e sedi fisiologiche, fra cui il rene; distribuzione e regolazione dipendono dal contesto",
  "signal": [
    "Acido arachidonico",
    "Attività cicloossigenasica → PGG₂",
    "Attività perossidasica → PGH₂",
    "Enzimi terminali del tessuto",
    "Prostanoidi e recettori distinti"
  ],
  "mechanism": "Ogni isoforma COX catalizza due passaggi successivi. PGH₂ è un intermedio comune; il prodotto finale e la risposta dipendono dagli enzimi terminali, dal tessuto e dai recettori. COX-2 può essere indotta, ma non è confinata alla patologia.",
  "insight": "Celecoxib mostra preferenza per COX-2 nel contesto terapeutico. Ibuprofene e naprossene intervengono su entrambe le isoforme: il confronto è qualitativo e non dimostra equivalenza di potenza o sicurezza.",
  "chapter": "fansi-cox",
  "source": "./data/cox-prostanoids-reading.json",
  "reference": "Katzung, Rang & Dale, Collino e Serpe: intervalli delimitati; documenti di prodotto UK consultati 03/12/2026"
},
"F2":{
  "id": "F2",
  "name": "Trombina · fattore IIa",
  "kind": "Serin-proteasi della coagulazione",
  "tissue": "Plasma e superfici coinvolte nell’emostasi; enzima libero o associato al coagulo",
  "signal": [
    "Protrombina · II",
    "Protrombinasi con Xa e Va",
    "Trombina · IIa",
    "Fibrinogeno → fibrina",
    "Inibizione diretta distinta dalla fibrinolisi"
  ],
  "mechanism": "La trombina deriva dall’attivazione della protrombina. Il sito catalitico taglia substrati, fra cui il fibrinogeno; esositi distinti partecipano al riconoscimento. La rete include amplificazione, piastrine e regolazione anticoagulante.",
  "insight": "Dabigatran, argatroban e bivalirudina agiscono senza mediazione dell’antitrombina. Bivalirudina interagisce anche con un esosito. Bloccare IIa non significa trasformare Xa né dissolvere la fibrina già presente.",
  "chapter": "anticoagulanti",
  "source": "./data/thrombin-direct-reading.json",
  "reference": "Manuali e Collino II: intervalli delimitati; RCP EMA e UK consultati il03/12/2026"
},
"P2RY1": {
  "id": "P2RY1",
  "name": "P2Y₁ · recettore ADP e calcio",
  "kind": "GPCR · Gq",
  "tissue": "Piastrine nel confronto illustrato; distribuzione anche in altri tessuti",
  "signal": [
    "ADP",
    "P2Y₁ · Gq",
    "Mobilizzazione di Ca²⁺",
    "Attivazione iniziale",
    "Cooperazione con P2Y₁₂"
  ],
  "mechanism": "P2Y₁ contribuisce al segnale del calcio e alle modificazioni iniziali della piastrina. La risposta completa all’ADP coinvolge la cooperazione con P2Y₁₂, un recettore distinto.",
  "insight": "Clopidogrel, prasugrel e ticagrelor nel confronto sono diretti a P2Y₁₂: non diventano antagonisti di P2Y₁ perché l’agonista è condiviso.",
  "chapter": "antiaggreganti",
  "source": "./data/platelet-adp-reading.json",
  "reference": "Collino II 2026–2027, slide 360; lettura e limiti nel registro"
},

  "HRH2": {
    "id": "HRH2",
    "name": "H₂ · recettore istaminergico",
    "kind": "Recettore accoppiato a proteine G",
    "tissue": "Cellula parietale gastrica nel percorso illustrato; distribuzione anche extragastrica",
    "mechanism": "Il recettore HRH2 riceve istamina e favorisce la via Gs–adenilato ciclasi–cAMP. La cooperazione con altri segnali sostiene la secrezione gastrica. Famotidina riduce questo ingresso regolatorio, senza bloccare direttamente la pompa protonica.",
    "insight": "H₂ non è H₁ e non è il trasportatore dei protoni. La persistenza di altri segnali non implica una secrezione invariata: conta la cooperazione della rete.",
    "signal": [
      "Istamina dalle ECL",
      "H₂ · Gs",
      "Adenilato ciclasi · cAMP",
      "Cooperazione dei segnali",
      "Secrezione regolata"
    ],
    "chapter": "acidita-gastrica",
    "reference": "Katzung, Rang & Dale, Serpe e riscontri ufficiali · intervalli nel registro",
    "source": "./data/gastric-secretion-reading.json"
  },
  "ATP4A": {
    "id": "ATP4A",
    "name": "H⁺/K⁺-ATPasi · pompa gastrica",
    "kind": "Pompa ionica · ATPasi di tipo P",
    "tissue": "Membrana canalicolare della cellula parietale gastrica",
    "mechanism": "Il complesso comprende la subunità catalitica ATP4A e la subunità ATP4B. Usa ATP per scambiare protoni diretti al canalicolo con potassio. Omeprazolo attivato nel compartimento acido modifica covalentemente il bersaglio.",
    "insight": "La pompa è un effettore di trasporto, distinto da H₂. Legame persistente e recupero della secrezione dell’organo descrivono livelli diversi. Nessun modello atomico è attribuito per semplice somiglianza.",
    "signal": [
      "Segnali secretori",
      "Pompa canalicolare",
      "ATP e scambio H⁺/K⁺",
      "H⁺ verso il lume",
      "Inibizione da PPI attivato"
    ],
    "chapter": "acidita-gastrica",
    "reference": "Katzung, Rang & Dale, Serpe e riscontri ufficiali · intervalli nel registro",
    "source": "./data/gastric-secretion-reading.json"
  }
,
"KATP_BETA":{"id": "KATP_BETA", "name": "KATP · canale della β-cellula", "kind": "Canale del potassio sensibile ai nucleotidi · Kir6.2 / SUR1", "tissue": "Membrana della β-cellula pancreatica nel percorso illustrato", "signal": ["Metabolismo o secretagogo", "Attività KATP ridotta", "Depolarizzazione", "Ingresso Ca²⁺", "Esocitosi di insulina"], "mechanism": "Kir6.2 forma il poro e SUR1 contribuisce alla regolazione. L’inibizione da ATP e il legame dei secretagoghi non sono lo stesso evento molecolare. La riduzione della corrente uscente di K⁺ favorisce depolarizzazione e apertura di canali del calcio distinti.", "insight": "Il complesso non è GLP-1R né INSR. Il modello richiede una β-cellula funzionante e non predice risposta, rischio individuale o equivalenza tra sulfoniluree e glinidi. Altri tessuti esprimono complessi KATP diversi.", "chapter": "metabolismo-diabetico", "reference": "Katzung, Rang & Dale, Collino II e riscontri ufficiali · intervalli delimitati", "source": "./data/katp-secretagogues-reading.json"},
"GLP1R":{id:"GLP1R",name:"GLP-1R · recettore delle incretine",kind:"Recettore accoppiato a proteine G",tissue:"β-cellula pancreatica nel percorso illustrato; distribuzione ed effetti anche extrapancreatici",signal:["GLP-1 / agonista","GLP-1R · Gs","Adenilato ciclasi · cAMP","PKA / Epac","Amplificazione della secrezione stimolata dal glucosio"],mechanism:"Il segnale incretinico interagisce con quello del glucosio e con l’apparato secretorio. Il calcio e la preparazione dei granuli contribuiscono all’esocitosi. Non è il recettore dell’insulina e non è un trasportatore del glucosio.",insight:"Il modello mostra il ramo GLP-1R nella β-cellula. Non descrive GIPR, appetito, svuotamento gastrico o tutti gli effetti sistemici. La dipendenza dal glucosio non annulla il rischio di ipoglicemia nelle associazioni con insulina o sulfoniluree.",reference:"Katzung, Rang & Dale, Collino II, Reactome umano e sezioni EMA: registro delimitato",source:"./data/incretin-secretion-reading.json",chapter:"metabolismo-diabetico"},
"INSR":{
  "id": "INSR",
  "name": "INSR · recettore insulinico",
  "kind": "Recettore tirosin-chinasico · complesso α₂β₂",
  "tissue": "Muscolo e tessuto adiposo nella scena GLUT4; effetti distinti anche in fegato e altri tessuti",
  "signal": [
    "Insulina extracellulare",
    "INSR e substrati IRS",
    "PI3K · PIP3 · AKT",
    "Traffico di GLUT4",
    "Trasporto del glucosio"
  ],
  "mechanism": "Il complesso è preassemblato: il legame modifica la sua attività, favorisce autofosforilazione e reclutamento del segnale. La via IRS–PI3K–AKT regola il traffico di GLUT4 nel muscolo e nel tessuto adiposo. INSR non è il trasportatore del glucosio; IRS è un substrato di aggancio e PI3K è una chinasi lipidica.",
  "insight": "Il ramo metabolico illustrato non esaurisce gli effetti dell’insulina, che coinvolgono anche sintesi, degradazione e regolazione genica. Formulazione e assorbimento spiegano molte differenze tra preparati: non si deducono dalla sola appartenenza al bersaglio. Dopo glargine sottocutanea è rilevante il metabolita M1.",
  "chapter": "tirosinchinasi",
  "source": "./data/insulin-signaling-reading.json",
  "reference": "Katzung e documenti EMA · lettura delimitata, 2 dicembre 2026"
},
"TPO":{
  "id": "TPO",
  "name": "TPO · sintesi degli ormoni tiroidei",
  "kind": "Enzima · tireoperossidasi",
  "tissue": "Interfaccia apicale del tireocita e colloide",
  "signal": [
    "Ioduro e tireoglobulina",
    "TPO · organificazione",
    "Accoppiamento dei residui iodati",
    "T3/T4 nella tireoglobulina"
  ],
  "mechanism": "La TPO sostiene iodazione e accoppiamento durante la costruzione degli ormoni. Le tionamidi frenano queste reazioni; non sono antagonisti dei recettori nucleari TR e non bloccano direttamente la captazione dello ioduro. Il carbimazolo agisce attraverso il metimazolo che ne deriva.",
  "insight": "La nuova sintesi e la riserva sono due livelli distinti: l’inibizione enzimatica non distrugge l’ormone già formato. PTU aggiunge un’azione periferica sulla conversione T4→T3, separata dalla TPO. Il bersaglio non decide da solo la scelta clinica.",
  "chapter": "terapia-tiroidea",
  "source": "./data/thyroid-synthesis-reading.json",
  "reference": "Fonti e limiti · sintesi selettiva del 2 dicembre 2026"
},
"PBP_BACTERIAL":{
  "id": "PBP_BACTERIAL",
  "name": "PBP · costruzione della parete batterica",
  "kind": "Enzimi batterici · transpeptidasi",
  "tissue": "Involucro batterico · peptidoglicano",
  "signal": [
    "Substrati peptidici",
    "PBP transpeptidasi",
    "Legami tra catene",
    "Rete del peptidoglicano"
  ],
  "mechanism": "Le penicillin-binding proteins sono una famiglia di enzimi con funzioni diverse nella costruzione della parete. Il modello segue la transpeptidazione: un β-lattamico può acilare il sito catalitico di una PBP sensibile e impedire nuovi collegamenti fra peptidi. Non è un recettore umano e non attiva una cascata di secondi messaggeri.",
  "insight": "Una β-lattamasi può idrolizzare il farmaco; una PBP modificata può riconoscerlo meno efficacemente. Permeabilità ed efflusso aggiungono altri livelli. La sensibilità non si deduce dalla sola appartenenza alla classe.",
  "chapter": "antibiotici-beta-lattamici",
  "source": "./data/beta-lactams-integrated-reading.json",
  "reference": "Fonti e limiti · sintesi didattica selettiva del 30 novembre 2026"
},
"ADRB3":{
  "id": "ADRB3",
  "name": "β₃ · riempimento della vescica",
  "kind": "GPCR · recettore adrenergico",
  "tissue": "Detrusore: confronto tra accumulo e svuotamento",
  "signal": [
    "Agonista β₃",
    "ADRB3",
    "Gs · via canonica",
    "Adenilato ciclasi e cAMP",
    "Rilassamento del detrusore"
  ],
  "mechanism": "Mirabegron attiva β₃ e favorisce la funzione di accumulo. La via β–Gs–cAMP è una rappresentazione canonica; non esaurisce il controllo autonomo della vescica.",
  "insight": "Nella minzione prevale il segnale parasimpatico muscarinico. Una diversa fase fisiologica non è un effetto del mirabegron: le precauzioni per ritenzione e pressione restano necessarie.",
  "chapter": "vescica-autonomo",
  "source": "https://www.ema.europa.eu/en/documents/product-information/betmiga-epar-product-information_en.pdf",
  "reference": "Betmiga RCP EMA §§ 4.4 e 5.1; Katzung IX ed. italiana 2014, PDF 168–169 e 178–179"
},
"S1PR1":{
  "id": "S1PR1",
  "name": "S1P₁ · traffico linfocitario",
  "kind": "GPCR · recettore per la sfingosina-1-fosfato",
  "tissue": "Linfociti e altri tessuti; laboratorio focalizzato sull’uscita dai linfonodi",
  "signal": [
    "Fingolimod parentale",
    "Fosforilazione al metabolita attivo",
    "Agonismo su S1P₁",
    "Ridotta disponibilità del recettore in superficie",
    "Uscita linfocitaria ostacolata"
  ],
  "mechanism": "Fingolimod fosfato attiva S1P₁ e ne altera il traffico. La minore disponibilità in membrana ostacola la risposta del linfocita al segnale di uscita: antagonismo funzionale, distinto da un blocco competitivo immediato.",
  "insight": "Il recettore esiste anche in altri tessuti. Un laboratorio focalizzato su S1P₁ non dimostra selettività esclusiva del farmaco, perdita di tutte le funzioni immunitarie o morte dei linfociti.",
  "chapter": "curve-recettoriali",
  "source": "https://www.ema.europa.eu/en/documents/product-information/gilenya-epar-product-information_en.pdf",
  "reference": "Gilenya · RCP EMA § 5.1; Oo et al., JCI 2011; Rang & Dale 8ª ed. italiana, PDF 78–80"
},
"KV_AXON":{
  "id": "KV_AXON",
  "name": "Canali K⁺ · assone demielinizzato",
  "kind": "Canali voltaggio-dipendenti · gruppo funzionale",
  "tissue": "Membrana assonale nel sistema nervoso centrale",
  "signal": [
    "Demielinizzazione",
    "Conduzione compromessa",
    "Blocco dei canali K⁺",
    "Formazione di potenziali d’azione facilitabile",
    "Beneficio sintomatico da verificare"
  ],
  "mechanism": "La fampridina riduce il passaggio di K⁺ attraverso i canali e può favorire la formazione di potenziali d’azione negli assoni demielinizzati. Il modello non calcola la probabilità di conduzione né la risposta della marcia.",
  "insight": "KV_AXON identifica un contesto funzionale, non un singolo gene o una selettività molecolare. Mielina, infiammazione e conduzione sono aspetti distinti; non viene rappresentata una rimielinizzazione farmacologica.",
  "chapter": "canali-ionici",
  "source": "https://www.ema.europa.eu/en/documents/product-information/fampyra-epar-product-information_en.pdf",
  "reference": "Fampyra · RCP EMA § 5.1; Rang & Dale 8ª ed. italiana, PDF 102–103 e 280"
},
"KV_PRESYNAPTIC":{
  "id": "KV_PRESYNAPTIC",
  "name": "Canali K⁺ · terminale presinaptico",
  "kind": "Canali voltaggio-dipendenti · gruppo funzionale",
  "tissue": "Terminazione nervosa della giunzione neuromuscolare",
  "signal": [
    "Potenziale d’azione presinaptico",
    "Canali K⁺: contributo alla ripolarizzazione",
    "Blocco K⁺: depolarizzazione prolungata",
    "Ingresso di Ca²⁺ attraverso canali distinti",
    "Esocitosi di vescicole con ACh"
  ],
  "mechanism": "Il blocco dei canali K⁺ può prolungare il potenziale d’azione e favorire il rilascio vescicolare. La figura distingue i canali K⁺ modulati dall’amifampridina dai canali Ca²⁺ P/Q coinvolti nel LEMS.",
  "insight": "È un gruppo funzionale, non un singolo gene o una struttura atomica. Il beneficio sintomatico non equivale a rimuovere gli autoanticorpi.",
  "chapter": "parasimpatico-e-colinergici",
  "source": "https://www.ema.europa.eu/en/documents/product-information/firdapse-epar-product-information_en.pdf",
  "reference": "Firdapse · RCP EMA § 5.1; Rang & Dale 8ª ed. italiana, PDF 113–114 e 280"
},
"ACHE":{
  "id": "ACHE",
  "name": "Acetilcolinesterasi · AChE",
  "kind": "Enzima · serina idrolasi",
  "tissue": "Sinapsi colinergiche, compresa la giunzione neuromuscolare",
  "signal": [
    "Acetilcolina disponibile",
    "AChE: idrolisi del trasmettitore",
    "Colina e acetato",
    "Termine del segnale",
    "Carbamilazione: recupero enzimatico più lento"
  ],
  "mechanism": "L’acetilcolinesterasi idrolizza ACh. Neostigmina e piridostigmina, carbamati reversibili, rallentano il recupero dell’enzima dopo carbamilazione. ACh può quindi persistere più a lungo: aumentano sia gli effetti nicotinici sia quelli muscarinici.",
  "insight": "AChE è un enzima, non un recettore. Atropina limita gli effetti muscarinici senza riattivare AChE. La butirrilcolinesterasi è un enzima distinto: i farmaci illustrati non vengono dichiarati selettivi soltanto per AChE.",
  "chapter": "parasimpatico-e-colinergici",
  "source": "https://www.medicines.org.uk/emc/product/6268/smpc",
  "reference": "Neostigmina hameln, SmPC § 5.1; Rang & Dale 8ª ed. italiana, cap. 13, pagine PDF 275–280"
},
"NACHR_MUSCLE":{
  "id": "NACHR_MUSCLE",
  "name": "Recettore nicotinico muscolare · adulto",
  "kind": "Canale ionico · pentamero",
  "tissue": "Placca motrice del muscolo scheletrico · non recettori muscarinici o gangliari",
  "signal": [
    "ACh dal motoneurone",
    "Due siti del recettore nicotinico",
    "Apertura del canale cationico",
    "Depolarizzazione della placca",
    "Possibile potenziale d’azione muscolare"
  ],
  "mechanism": "Il recettore muscolare adulto comprende due subunità α1, una β1, una δ e una ε. Il legame di ACh favorisce la conduzione cationica. Rocuronio compete al sito del ligando; sugammadex agisce invece sul bloccante libero nel plasma, favorendone il riequilibrio.",
  "insight": "Il blocco neuromuscolare non produce di per sé analgesia o sedazione. NACHR_MUSCLE identifica qui un complesso recettoriale adulto, non un singolo gene né tutti i recettori nicotinici.",
  "chapter": "parasimpatico-e-colinergici",
  "source": "https://www.medicines.org.uk/emc/product/13173/smpc",
  "reference": "Rocuronio Kalceks, SmPC § 5.1; Rang & Dale 8ª ed. italiana, cap. 13, pagine PDF 253–254 e 268–271"
},
"GABAA":{
  "id": "GABAA",
  "name": "Recettori GABA-A · famiglia",
  "kind": "Canale ionico · pentamero",
  "tissue": "Sinapsi e membrane extrasinaptiche del sistema nervoso centrale",
  "signal": [
    "GABA",
    "GABA-A",
    "Conduttanza anionica ↑",
    "Potenziale verso il potenziale di inversione",
    "Eccitabilità modulata"
  ],
  "mechanism": "I recettori GABA-A sono canali pentamerici permeabili agli anioni, soprattutto Cl⁻. Le benzodiazepine potenziano la risposta al GABA nei sottotipi sensibili attraverso un sito allosterico. Il loro effetto non equivale a un agonismo diretto del sito del GABA.",
  "insight": "Il flusso ionico dipende dal gradiente elettrochimico. In molti neuroni adulti prevale l’inibizione, anche per shunt: non è corretto disegnare sempre iperpolarizzazione. GABAA indica una famiglia, non un singolo gene.",
  "chapter": "benzodiazepine",
  "source": "https://doi.org/10.1038/s41586-018-0832-5",
  "reference": "Masiulis et al., Nature 2019 · abstract e figure descritte; Rang & Dale 8ª ed., capitoli 38 e 44"
},
"NMDAR":{
  "id": "NMDAR",
  "name": "Recettori NMDA · famiglia",
  "kind": "Canale ionico · tetramero",
  "tissue": "Sistema nervoso centrale · trasmissione glutamatergica",
  "signal": [
    "Glutammato + coagonista",
    "NMDA convenzionale GluN1/GluN2",
    "Depolarizzazione → blocco da Mg²⁺ attenuato",
    "Flusso di cationi",
    "Segnalazione Ca²⁺-dipendente"
  ],
  "mechanism": "Nei recettori NMDA convenzionali, due subunità GluN1 e due GluN2 formano un canale cationico. Glutammato e glicina o D-serina sono coagonisti necessari. La depolarizzazione attenua il blocco da Mg²⁺ e permette un maggiore flusso, incluso Ca²⁺.",
  "insight": "La ketamina blocca il canale: non compete con il glutammato per lo stesso sito. Questa pagina descrive la famiglia e un modello GluN1/GluN2; le varianti con GluN3 e la farmacologia delle singole isoforme richiedono approfondimenti distinti.",
  "chapter": "canali-ionici",
  "source": "https://doi.org/10.1038/s41586-021-03769-9",
  "reference": "Zhang et al., Nature 2021 · abstract e correzione; Rang & Dale 8ª ed., capitolo 38"
},

  "CHRM3": {
    "id":"CHRM3","name":"Recettore muscarinico M₃","kind":"GPCR · Gq/11","tissue":"Muscolatura liscia bronchiale e ghiandole; altri distretti",
    "signal":["Acetilcolina","M₃","Gq/11 → PLCβ","IP₃ → Ca²⁺","Contrazione bronchiale"],
    "mechanism":"L’attivazione di M₃ favorisce la segnalazione Gq/11–PLC e la mobilizzazione del calcio. Nelle vie aeree contribuisce al tono contrattile e alla secrezione ghiandolare. Gli antimuscarinici ostacolano questa via.",
    "insight":"Tiotropio e ipratropio agiscono anche su altri sottotipi muscarinici. Per tiotropio, la dissociazione più lenta da M₃ rispetto a M₂ contribuisce alla selettività cinetica: non equivale ad affinità esclusiva per M₃.",
    "chapter":"asma-e-broncodilatatori","source":"https://www.medicines.org.uk/emc/product/407/smpc","reference":"Spiriva Respimat, SmPC UK § 5.1; revisione 12/2024, consultato 24/10/2026"
  },
  "CYSLTR1": {
    "id":"CYSLTR1","name":"Recettore dei leucotrieni CysLT₁","kind":"GPCR · via Gq/11 illustrata","tissue":"Vie aeree e cellule coinvolte nell’infiammazione",
    "signal":["LTD₄","CysLT₁","Gq/11 → PLC","Ca²⁺ intracellulare","Componente broncocostrittrice"],
    "mechanism":"CysLT₁ risponde ai cisteinil-leucotrieni; LTD₄ è il ligando endogeno preferito. Montelukast ne antagonizza gli effetti. L’accoppiamento e le risposte dipendono dalla cellula: qui si illustra un percorso semplificato verso la contrazione bronchiale.",
    "insight":"Antagonizzare CysLT₁ non equivale a inibire la sintesi di tutti i leucotrieni. Il blocco di questa via non rende montelukast un farmaco per risolvere un attacco acuto di asma.",
    "chapter":"asma-e-broncodilatatori","source":"https://www.medicines.org.uk/emc/product/198/smpc","reference":"Singulair, SmPC UK §§ 4.4 e 5.1; revisione 31/08/2026, consultato 24/10/2026"
  },
  "ACE": {
    "id": "ACE",
    "name": "Enzima di conversione dell'angiotensina",
    "kind": "Enzima",
    "tissue": "Endotelio e altri tessuti",
    "signal": [
      "Angiotensina I",
      "ACE",
      "Angiotensina II",
      "AT₁",
      "Gq/11 · tono vasale"
    ],
    "mechanism": "ACE converte angiotensina I in angiotensina II e contribuisce alla degradazione di bradichinina. Gli ACE-inibitori agiscono a monte dei recettori AT₁, riducendo vasocostrizione e secrezione di aldosterone ma anche modificando i sistemi delle chinine.",
    "insight": "Tosse e angioedema possono essere collegati alla ridotta degradazione di bradichinina; iperkaliemia e cambiamenti di filtrazione dipendono invece dalla modulazione del RAAS.",
    "chapter": "ipertensione",
    "source":"./data/raas-kinins-reading.json", "reference":"Katzung, Rang & Dale, Collino e confronti ufficiali selezionati03/12/2026"
  },
  "ADRA1": {
    "id": "ADRA1",
    "name": "Recettori α₁-adrenergici (famiglia)",
    "kind": "GPCR · Gq/11",
    "tissue": "Muscolatura liscia vascolare e altri distretti",
    "signal": [
      "Catecolamina",
      "α₁ (famiglia)",
      "Gq/11",
      "PLCβ → IP₃/DAG",
      "Ca²⁺ ↑ · contrazione"
    ],
    "mechanism": "La famiglia α₁ comprende sottotipi α₁A, α₁B e α₁D. L'attivazione favorisce segnalazione Gq/11–PLCβ e contrazione nei tessuti sensibili. Un'annotazione generica ADRA1 non autorizza ad assegnare il legame a uno specifico sottotipo senza dati.",
    "insight": "La distribuzione dei sottotipi modifica effetti vascolari e altri effetti; per comparare selettività servono esperimenti sull'isoforma corretta.",
    "chapter": "beta-adrenergici"
  },
  "CACNA1C": {
    "id": "CACNA1C",
    "name": "CaV1.2 · canale del calcio L",
    "kind": "Canale ionico",
    "tissue": "Vasi, cuore e altri tessuti",
    "signal": [
      "Depolarizzazione",
      "CaV1.2 aperto",
      "Ca²⁺ entra",
      "Contrazione e conduzione",
      "Blocco farmacologico → Ca²⁺ ↓"
    ],
    "mechanism": "CACNA1C codifica la subunità α1C del canale del calcio L. Farmaci diidropiridinici e non diidropiridinici ne modulano la funzione con differenze di selettività tissutale e di effetti su conduzione nodale e muscolatura vascolare.",
    "insight": "Una molecola vasoselettiva come amlodipina non si comporta nello stesso modo di verapamil sul nodo AV.",
    "chapter": "canali-ionici"
  },
  "SLC12A1": {
    "id": "SLC12A1",
    "name": "NKCC2 · cotrasportatore Na⁺/K⁺/2Cl⁻",
    "kind": "Trasportatore renale",
    "tissue": "Ansa di Henle, tratto ascendente spesso",
    "signal": [
      "Lume tubulare",
      "NKCC2",
      "Riassorbimento NaCl",
      "Gradiente midollare",
      "Blocco → natriuresi"
    ],
    "mechanism": "NKCC2 contribuisce al riassorbimento di sodio, potassio e cloro nel tratto ascendente spesso dell'ansa, impermeabile all'acqua. L'inibizione farmacologica riduce il gradiente osmotico midollare e aumenta l'escrezione di elettroliti.",
    "insight": "La maggiore disponibilità distale di sodio contribuisce a perdite di potassio e possibile alcalosi con diuretici dell'ansa.",
    "chapter": "diuretici-elettroliti"
  },
  "SLC12A3": {
    "id": "SLC12A3",
    "name": "NCC · cotrasportatore Na⁺/Cl⁻",
    "kind": "Trasportatore renale",
    "tissue": "Tubulo contorto distale",
    "signal": [
      "NaCl luminale",
      "NCC",
      "Riassorbimento distale",
      "Blocco tiazidico",
      "Natriuresi"
    ],
    "mechanism": "NCC recupera sodio e cloro nel tubulo contorto distale. La sua inibizione con tiazidici modifica la consegna di sodio ai segmenti più distali, con possibili effetti sulla secrezione di potassio e sull'equilibrio elettrolitico.",
    "insight": "Non confondere NCC con NKCC2: cambiano segmento nefronico e profilo farmacologico.",
    "chapter": "diuretici-elettroliti"
  },
  "NR3C2": {
    "id": "NR3C2",
    "name": "MR · recettore mineralcorticoide",
    "kind": "Recettore nucleare",
    "tissue": "Nefrone distale, cuore, vasi",
    "signal": [
      "Aldosterone",
      "MR",
      "Trascrizione di proteine di trasporto",
      "Riassorbimento Na⁺",
      "Escrezione K⁺"
    ],
    "mechanism": "Il recettore mineralcorticoide è un regolatore trascrizionale attivato da ligandi steroidei. Nel nefrone contribuisce all'espressione di proteine che favoriscono riassorbimento di sodio e secrezione di potassio; sono documentati effetti extra-renali di rimodellamento.",
    "insight": "L'iperkaliemia con antagonisti MR non è un effetto inatteso: segue il loro meccanismo tubulare.",
    "chapter": "scompenso"
  },
  "HMGCR": {
    "id": "HMGCR",
    "name": "HMG-CoA reduttasi",
    "kind": "Enzima metabolico",
    "tissue": "Reticolo endoplasmatico, soprattutto epatociti",
    "signal": [
      "HMG-CoA",
      "HMGCR",
      "Mevalonato",
      "Colesterolo epatico",
      "Recettori LDL ↑ quando HMGCR è inibita"
    ],
    "mechanism": "HMGCR catalizza un passaggio limitante nella sintesi del mevalonato. La sua inibizione con statine riduce sintesi epatica di colesterolo e aumenta il riciclo delle LDL plasmatiche attraverso up-regulation di recettori LDL.",
    "insight": "Il beneficio lipidico non deriva da legame alle LDL nel sangue, ma da una risposta epatica al blocco biosintetico.",
    "chapter": "colesterolo-lipoproteine"
  },
  "PTGS1": {
    "id": "PTGS1",
    "name": "COX-1 · prostaglandina-endoperossido sintasi 1",
    "kind": "Enzima",
    "tissue": "Piastrine, mucose e altri tessuti",
    "signal": [
      "Acido arachidonico",
      "COX-1",
      "Prostanoidi",
      "TXA₂ piastrinico",
      "Aggregazione"
    ],
    "mechanism": "COX-1 è coinvolta nella biosintesi di prostanoidi. Nelle piastrine l'acetilazione irreversibile indotta da aspirina limita la produzione di trombossano A₂, spiegando un effetto antiaggregante persistente oltre l'emivita plasmatica.",
    "insight": "Gli stessi mediatori hanno funzioni protettive in mucose ed emodinamica renale: la selettività del bersaglio non elimina rischi d'organo.",
    "chapter": "antiaggreganti"
  },
  "P2RY12": {
    "id": "P2RY12",
    "name": "P2Y₁₂ · recettore dell'ADP piastrinico",
    "kind": "GPCR · Gi",
    "tissue": "Piastrine",
    "signal": [
      "ADP",
      "P2Y₁₂",
      "Gi",
      "cAMP ↓",
      "Attivazione piastrinica"
    ],
    "mechanism": "P2Y₁₂ è un GPCR Gi-dipendente che contribuisce all'attivazione piastrinica in risposta all'ADP. Il metabolita attivo del clopidogrel inibisce irreversibilmente questo recettore. Approfondimento 03/12/2026: anche il metabolita di prasugrel dà un legame irreversibile; ticagrelor è diretto e reversibile. Il ramo Gi attenua il freno cAMP e coopera con altre vie nell’attivazione dell’integrina. P2Y₁ rimane un recettore distinto.",
    "insight": "L'emivita del metabolita attivo è breve ma la conseguenza piastrinica persiste fino al ricambio delle cellule interessate.",
    "chapter": "antiaggreganti"
  },
  "F10": {
    "id": "F10",
    "name": "Fattore X attivato · Xa",
    "kind": "Proteasi della coagulazione",
    "tissue": "Plasma e superfici fosfolipidiche",
    "signal": [
      "Fattore X",
      "Fattore Xa",
      "Complesso protrombinasi",
      "Trombina",
      "Fibrina"
    ],
    "mechanism": "Il fattore Xa partecipa, con cofattori appropriati, al complesso protrombinasi che converte protrombina in trombina. Anticoagulanti diretti anti-Xa e farmaci mediati dall'antitrombina possono ridurne l'attività con meccanismi differenti.",
    "insight": "Eparina, fondaparinux e apixaban convergono su Xa ma non sono farmacologicamente equivalenti.",
    "chapter": "anticoagulanti"
  },
  "VKORC1": {
    "id": "VKORC1",
    "name": "Vitamina K epossido reduttasi",
    "kind": "Enzima",
    "tissue": "Fegato e altri tessuti",
    "signal": [
      "Vitamina K ossidata",
      "VKORC1",
      "Vitamina K ridotta",
      "γ-carbossilazione",
      "Fattori II, VII, IX e X"
    ],
    "mechanism": "VKORC1 rigenera forme ridotte della vitamina K necessarie alla maturazione di diversi fattori della coagulazione. Warfarin ne riduce l'attività, ma l'effetto anticoagulante richiede il ricambio dei fattori già presenti.",
    "insight": "INR riflette modifiche dell'emostasi e non equivale direttamente alla concentrazione plasmatica di warfarin.",
    "chapter": "anticoagulanti"
  },
  "ATP1A1": {
    "id": "ATP1A1",
    "name": "Na⁺/K⁺-ATPasi α1",
    "kind": "Pompa ionica",
    "tissue": "Molti tessuti, incluso muscolo cardiaco",
    "signal": [
      "Na⁺/K⁺-ATPasi",
      "Gradiente Na⁺",
      "Scambiatore Na⁺/Ca²⁺",
      "Ca²⁺ intracellulare",
      "Contrattilità"
    ],
    "mechanism": "La pompa Na⁺/K⁺ mantiene gradienti elettrochimici cellulari. L'inibizione da parte di glicosidi cardiaci può modificare il funzionamento dello scambiatore Na⁺/Ca²⁺ e aumentare calcio disponibile per la contrazione.",
    "insight": "L'ipokaliemia può aumentare suscettibilità agli effetti tossici della digossina: il rischio nasce da interazioni fra trasporto ionico e farmaco.",
    "chapter": "scompenso"
  },
  "KCNH2": {
    "id": "KCNH2",
    "name": "hERG · canale potassio Kv11.1",
    "kind": "Canale ionico",
    "tissue": "Cardiomiociti e altri tessuti",
    "signal": [
      "Depolarizzazione",
      "IKr (hERG)",
      "Ripolarizzazione",
      "Durata potenziale d'azione",
      "QT"
    ],
    "mechanism": "KCNH2 codifica il canale responsabile di una componente importante della corrente IKr. La sua inibizione può prolungare la ripolarizzazione e, in situazioni predisponenti, favorire aritmie specifiche.",
    "insight": "Non si può descrivere un antiaritmico soltanto in base alla riduzione di una corrente: alcuni blocchi ionici sono anche proaritmici.",
    "chapter": "antiaritmici"
  },
  "SCN5A": {
    "id": "SCN5A",
    "name": "NaV1.5 · canale sodio cardiaco",
    "kind": "Canale ionico",
    "tissue": "Miocardio atriale, ventricolare e sistema di conduzione",
    "signal": [
      "Soglia elettrica",
      "NaV1.5",
      "INa rapida",
      "Fase 0 miocardica",
      "Velocità conduzione"
    ],
    "mechanism": "SCN5A codifica la subunità principale di NaV1.5, responsabile di una componente della rapida depolarizzazione nei miociti a risposta veloce. Alcuni antiaritmici modificano l'attività del canale con dipendenza dallo stato.",
    "insight": "Canali del sodio e canali del calcio sostengono fasi differenti del potenziale d'azione secondo tipo di tessuto cardiaco.",
    "chapter": "canali-ionici"
  },
  "GUCY1A1": {
    "id": "GUCY1A1",
    "name": "Guanilato ciclasi solubile · subunità α1",
    "kind": "Enzima di segnalazione",
    "tissue": "Muscolatura liscia vascolare e altri tessuti",
    "signal": [
      "NO",
      "Guanilato ciclasi solubile",
      "cGMP ↑",
      "PKG",
      "Rilassamento"
    ],
    "mechanism": "La guanilato ciclasi solubile risponde a NO e sintetizza cGMP da GTP. Il messaggero coinvolge PKG e la regolazione della contrazione. GUCY1A1 identifica la subunità α1 del complesso, non una ciclasi di membrana. I nitrati organici alimentano la via dopo bioattivazione.",
    "insight": "sGC produce cGMP; PDE5 partecipa alla sua degradazione. Rallentare la rimozione non avvia da solo la sintesi. Nitrati con inibitori PDE5 sono controindicati per il rischio di grave ipotensione.",
    "chapter": "angina-nitrati",
    "source":"./data/nitrate-cgmp-reading.json", "reference":"Katzung, Rang & Dale, Collino e confronti ufficiali selezionati03/12/2026"
  },
  "HCN4": {
    "id": "HCN4",
    "name": "HCN4 · canale pacemaker",
    "kind": "Canale ionico",
    "tissue": "Nodo senoatriale",
    "signal": [
      "Iperpolarizzazione",
      "HCN4 · corrente If",
      "Depolarizzazione diastolica",
      "Soglia",
      "Frequenza sinusale"
    ],
    "mechanism": "HCN4 contribuisce alla corrente If coinvolta nella depolarizzazione spontanea del nodo sinusale. Ivabradina ne modifica l'attività, differenziandosi dai farmaci che antagonizzano direttamente i recettori β.",
    "insight": "Un farmaco che rallenta il nodo senoatriale non controlla necessariamente la frequenza ventricolare nella fibrillazione atriale.",
    "chapter": "antiaritmici"
  },
  "SLC5A2": {
    "id": "SLC5A2",
    "name": "SGLT2 · cotrasportatore sodio-glucosio",
    "kind": "Trasportatore renale",
    "tissue": "Tubulo prossimale",
    "signal": [
      "Filtrato glomerulare",
      "SGLT2",
      "Riassorbimento glucosio/Na⁺",
      "Inibizione",
      "Glucosuria e natriuresi"
    ],
    "mechanism": "SGLT2 recupera glucosio e sodio nel tubulo prossimale. Gli inibitori riducono questo processo, modificando anche segnali emodinamici renali che contribuiscono agli effetti cardiometabolici documentati.",
    "insight": "DAPA-CKD ed EMPA-KIDNEY collegano un trasportatore tubulare a esiti clinici renali in popolazioni selezionate, anche senza diabete.",
    "chapter": "trasportatori-renali"
  },
  "CYP2C19": {
    "id": "CYP2C19",
    "name": "CYP2C19 · citocromo P450",
    "kind": "Enzima del metabolismo · non recettore",
    "tissue": "Metabolismo epatico",
    "signal": [
      "Clopidogrel (profarmaco)",
      "Bioattivazione, anche CYP2C19-dipendente",
      "Metabolita attivo",
      "Antagonismo P2Y₁₂ piastrinico"
    ],
    "mechanism": "CYP2C19 partecipa alla bioattivazione del clopidogrel. Le varianti che riducono l’attività enzimatica possono ridurre la formazione del metabolita attivo e la risposta antiaggregante. Questo enzima non è il recettore farmacodinamico del clopidogrel: il metabolita agisce su P2Y₁₂.",
    "insight": "Il significato di una variante dipende dalla relazione gene–farmaco, dall’indicazione e dalle altre condizioni cliniche; un genotipo non impone una dose da solo. Consultare la linea guida CPIC 2022, non applicare una regola identica a tutti i substrati.",
    "chapter": "metabolismo-farmacogenetica",
    "metabolizes": [
      "clopidogrel"
    ],
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9287492/",
    "reference": "CPIC, CYP2C19–clopidogrel, aggiornamento 2022"
  },
  "CYP2D6": {
    "id": "CYP2D6",
    "name": "CYP2D6 · citocromo P450",
    "kind": "Enzima del metabolismo · non recettore",
    "tissue": "Metabolismo epatico",
    "signal": [
      "Metoprololo (farmaco attivo)",
      "Biotrasformazione CYP2D6-dipendente",
      "Esposizione sistemica variabile",
      "Risposta β-bloccante"
    ],
    "mechanism": "CYP2D6 contribuisce al metabolismo del metoprololo. Una ridotta attività può aumentare l’esposizione al farmaco attivo: il senso della variazione è diverso dalla minore attivazione di un profarmaco. Le interazioni enzimatiche sono un altro determinante della variabilità.",
    "insight": "La linea guida CPIC 2024 riporta evidenza azionabile soprattutto per metoprololo. Non estendere automaticamente le raccomandazioni a tutti i beta-bloccanti o alle altre proteine studiate. La scheda spiega il processo metabolico e non fornisce un algoritmo di dosaggio.",
    "chapter": "metabolismo-farmacogenetica",
    "metabolizes": [
      "metoprololo",
      "nebivololo"
    ],
    "source": "https://pubmed.ncbi.nlm.nih.gov/38951961/",
    "reference": "CPIC, genotipi e terapia con beta-bloccanti, 2024"
  },
  "CYP2C9": {
    "id": "CYP2C9",
    "name": "CYP2C9 · citocromo P450",
    "kind": "Enzima del metabolismo · non recettore",
    "tissue": "Metabolismo epatico · esposizione a siponimod",
    "signal": [
      "Siponimod già attivo",
      "Metabolismo prevalentemente CYP2C9-dipendente",
      "Genotipo e interazioni modificano l’esposizione",
      "Azione farmacodinamica su S1P₁/S1P₅"
    ],
    "mechanism": "CYP2C9 è una via predominante del metabolismo di siponimod. Varianti dell’enzima possono ridurre la clearance e aumentare l’esposizione al farmaco già attivo. Non è il recettore che media il traffico linfocitario e non serve ad attivare siponimod per fosforilazione.",
    "insight": "Il RCP UE di Mayzent richiede il genotipo prima dell’avvio e controindica *3/*3. Le indicazioni non si estendono automaticamente ad altri substrati di CYP2C9: metabolismo, interazioni e popolazione devono essere verificati per ciascun prodotto.",
    "chapter": "farmacogenomica",
    "metabolizes": [
      "siponimod"
    ],
    "source": "https://www.ema.europa.eu/en/documents/product-information/mayzent-epar-product-information_en.pdf",
    "reference": "Mayzent, RCP EMA, file aggiornato 30/07/2026; §§ 4.2–4.5 e 5.2"
  },
  "S1PR5": {
    "id": "S1PR5",
    "name": "S1P₅ · recettore della sfingosina-1-fosfato",
    "kind": "GPCR · recettore di membrana",
    "tissue": "Espresso nel sistema nervoso, in particolare nella sostanza bianca, e in tessuti periferici, inclusi leucociti",
    "signal": [
      "Sfingosina-1-fosfato (S1P)",
      "Legame al recettore S1P₅",
      "Segnalazione attraverso proteine G",
      "Risposta dipendente dal contesto cellulare"
    ],
    "mechanism": "S1P₅ è un recettore di membrana della famiglia S1P. Ozanimod e i suoi principali metaboliti attivi condividono attività e selettività per S1P₁/S1P₅ in vitro. Il legame a S1P₅ va distinto dalla regolazione del traffico linfocitario via S1P₁ e non dimostra da solo il meccanismo completo del beneficio clinico.",
    "insight": "L’espressione nel sistema nervoso non prova rimielinizzazione nell’uomo. Le annotazioni UniProt di accoppiamento a specifiche proteine G includono evidenze per omologia: qui non vengono trasformate in esperimenti clinici o in un modello atomico.",
    "chapter": "metabolismo-trasportatori",
    "source": "https://www.uniprot.org/uniprotkb/Q9H228/entry",
    "reference": "UniProtKB Q9H228, identità, localizzazione ed espressione; consultato 24/10/2026. Farmacologia di ozanimod: RCP EMA nel laboratorio."
  },
"THR": {
  "id": "THR",
  "name": "TR · recettori degli ormoni tiroidei",
  "kind": "Recettori nucleari · famiglia TRα/TRβ",
  "tissue": "Risposta nei tessuti bersaglio degli ormoni tiroidei",
  "signal": [
    "T4 disponibile nel tessuto",
    "Conversione locale in T3",
    "T3 raggiunge i recettori nucleari TR",
    "Modulazione della trascrizione",
    "Variazione delle proteine e della risposta cellulare"
  ],
  "mechanism": "T3 lega recettori nucleari e modifica l’espressione di geni coinvolti nella risposta agli ormoni tiroidei. La levotiroxina fornisce T4, utilizzabile per produrre T3; la liotironina fornisce già T3. Trasporto nella cellula, conversione e risposta recettoriale sono passaggi distinti.",
  "insight": "TRα e TRβ appartengono alla famiglia dei recettori nucleari: non sono il recettore del TSH sulla tiroide. Questo schema descrive la via genomica e non esaurisce tutte le azioni tiroidee. La presenza di T3 attiva non dimostra che un trattamento sia preferibile nell’ipotiroidismo.",
  "chapter": "terapia-tiroidea",
  "source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=51452b31-ff68-4e0c-b982-c15502ebf1d3",
  "reference": "Cytomel USA, §12.1 · meccanismo genomico; confronto didattico Katzung PDF791 nel registro di lettura"
}
};
