/* Selective product evidence; identity, active moiety and PK context stay separate. */
const checkedAt='2026-12-02';
const sources=[
 {id:'thionamide-mmi-us',product:'Methimazole · Rising Pharma · compresse 5/10 mg',url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=289ec852-176e-41aa-9f9a-b1f9b4196771',section:'Clinical pharmacology, indications, warnings e drug interactions',jurisdiction:'USA',language:'en',checkedAt,sourceVersion:'Label revisionata 02/2025; pagina aggiornata 06/03/2025. Lettura selettiva.'},
 {id:'thionamide-ptu-us',product:'Propylthiouracil · Par Health · label USA',url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b0c23a2c-b250-4c0d-9b2a-c1483faa2ca0',section:'Boxed warning e clinical pharmacology',jurisdiction:'USA',language:'en',checkedAt,sourceVersion:'Pagina aggiornata 25/08/2026; data di revisione del testo non confermata. Lettura selettiva.'},
 {id:'thionamide-ptu-uk',product:'Propylthiouracil · Wockhardt · compresse 50 mg',url:'https://www.medicines.org.uk/emc/product/3123/smpc',section:'SmPC §§4.1,4.3–4.6,4.8,5.1–5.2 e10',jurisdiction:'Regno Unito',language:'en',checkedAt,sourceVersion:'Testo 06/02/2026; pagina aggiornata 17/02/2026. Non RCP italiano.'},
 {id:'thionamide-carb-uk',product:'Carbimazole · Morningside · compresse 5 mg',url:'https://www.medicines.org.uk/emc/product/12111/smpc',section:'SmPC §§4.1,4.3–4.5,5.1–5.2 e10',jurisdiction:'Regno Unito',language:'en',checkedAt,sourceVersion:'Testo 21/08/2023, consultato il02/12/2026. PK numerica non trasferita dal metabolita al profarmaco.'},
 {id:'thionamide-nice',product:'NICE NG145 · antitiroidei',url:'https://www.nice.org.uk/guidance/ng145/chapter/Recommendations',section:'1.6.21–1.6.26: passaggi ufficiali indicizzati',jurisdiction:'Regno Unito · linea guida',language:'en',checkedAt,sourceVersion:'Ricontrollo 02/12/2026. Apertura diretta non accessibile; nessuna lettura integrale.'}
];
const drugs=[
 {id:'metimazolo',name:'Metimazolo (tiamazolo)',chembl:'CHEMBL1515',family:'Antitiroidei',subgroup:'Tionamide · forma attiva',targets:['TPO'],
 mechanism:'Inibisce le reazioni di sintesi dipendenti dalla tireoperossidasi. Metimazolo e tiamazolo sono nomi della stessa molecola.',
 clinical:'La label USA comprende ipertiroidismo da Graves o gozzo multinodulare tossico in contesti selezionati e preparazione a trattamenti definitivi.',
 critical:'Agranulocitosi, danno epatico, ipotiroidismo e vasculite sono rischi rilevanti. In gravidanza, soprattutto nel primo trimestre, serve una valutazione specifica del rischio fetale.',
 interactions:'Possibile aumento dell’effetto degli anticoagulanti orali. Il ritorno all’eutiroidismo può modificare la risposta a digossina, teofillina e alcuni β-bloccanti.',
 learning:{title:'Intervenire sulla fabbrica, non cancellare la riserva',body:'La captazione dello ioduro precede il lavoro della TPO: trasporto e reazione enzimatica sono funzioni diverse. Frenare organificazione e accoppiamento riduce la nuova produzione, ma non elimina il contenuto della tireoglobulina già iodurata. La persistenza della riserva spiega perché un blocco della sintesi non coincida con una scomparsa immediata del segnale ormonale.'},
 references:[{id:'thionamide-mmi-us',supports:'Impieghi, rischi, interazioni e mancata inattivazione dell’ormone preformato.'}]},
 {id:'propiltiouracile',name:'Propiltiouracile',chembl:'CHEMBL1518',family:'Antitiroidei',subgroup:'Tionamide · PTU',targets:['TPO'],
 mechanism:'Inibisce la sintesi tiroidea e anche la conversione periferica di T4 in T3: sono due sedi d’azione distinte.',
 clinical:'Negli USA è riservato soprattutto a situazioni in cui metimazolo non è tollerato e radioiodio o chirurgia non sono appropriati. NICE lo considera in circostanze selezionate.',
 critical:'La label USA segnala danno epatico grave, anche fatale o con trapianto. Sono rilevanti anche agranulocitosi e vasculite associata ad ANCA. Gravidanza: decisione specialistica.',
 interactions:'Lo SmPC richiama variazioni della risposta a digossina, teofillina e β-bloccanti durante il cambiamento dello stato tiroideo; anche il rapporto con radioiodio richiede valutazione.',
 learning:{title:'Due punti d’azione non fanno una classifica',body:'Il blocco della TPO riguarda la costruzione dell’ormone nella ghiandola; la conversione riguarda ciò che avviene dopo il rilascio, nei tessuti. Il secondo effetto non annulla la riserva e non dimostra che PTU sia sempre la scelta migliore. Il meccanismo va collegato alla causa dell’eccesso ormonale e al profilo di rischio.'},
 references:[{id:'thionamide-ptu-us',supports:'Conversione periferica, ormone preformato e limitazioni d’impiego legate alla tossicità epatica.'},{id:'thionamide-ptu-uk',supports:'Rischi, interazioni e profilo PK di questo prodotto.'},{id:'thionamide-nice',supports:'Scelta contestuale, non superiorità dedotta dal numero di meccanismi.'}]},
 {id:'carbimazolo',name:'Carbimazolo',chembl:'CHEMBL508102',family:'Antitiroidei',subgroup:'Tionamide · profarmaco',targets:['TPO'],
 mechanism:'È convertito in tiamazolo, cioè metimazolo, che interferisce con organificazione e accoppiamento mediati dalla TPO.',
 clinical:'Lo SmPC UK comprende ipertiroidismo e preparazione a interventi definitivi. NICE lo propone quando si sceglie un antitiroideo come trattamento definitivo iniziale del Graves adulto.',
 critical:'Rischi ematologici, epatici e di pancreatite. Pregressa pancreatite da carbimazolo/tiamazolo è una controindicazione. Gravidanza e rischio fetale richiedono valutazione specifica.',
 interactions:'Lo SmPC descrive interazioni con anticoagulanti e variazioni legate al ritorno all’eutiroidismo per teofillina, digitalici e β-bloccanti.',
 learning:{title:'Un passaggio in più, un’identità distinta',body:'Un profarmaco può raggiungere il bersaglio attraverso una specie attiva differente. La relazione carbimazolo→metimazolo spiega il meccanismo condiviso, ma non autorizza a copiare nel suo profilo ogni numero misurato sull’altra molecola. Formulazione, sostanza misurata e contesto devono restare riconoscibili.'},
 references:[{id:'thionamide-carb-uk',supports:'Profarmaco, impieghi, rischi e interazioni del prodotto UK.'},{id:'thionamide-nice',supports:'Raccomandazione britannica condizionata alla scelta di un trattamento antitiroideo.'}]}
];
const metric=(summary,detail,substance,measurementType,values=[])=>({summary,detail,substance,measurementType,values,dataStatus:'documented'});
const population='Descrizione generale dello SmPC; coorte di origine dei parametri non identificata nel §5.2.';
const profiles=[{id:'thionamide-ptu-uk',title:'Propiltiouracile · Wockhardt orale UK',applicableMoleculeIds:['CHEMBL1518'],formulation:'Wockhardt · compressa orale di propiltiouracile 50 mg',route:'Orale',population,metrics:{
 halfLife:metric('1–3 ore · plasmatica','Non equivale alla durata del controllo dell’ipertiroidismo.','Propiltiouracile','Emivita plasmatica',[{range:[1,3],unit:'ore',relation:'range'}]),
 bioavailability:metric('50–75%','La fonte descrive assorbimento incompleto e primo passaggio epatico.','Propiltiouracile','Biodisponibilità orale',[{range:[50,75],unit:'%',relation:'range'}]),
 proteinBinding:metric('≈80%','','Propiltiouracile','Legame alle proteine plasmatiche',[{value:80,unit:'%',relation:'~'}]),
 metabolism:metric('Epatico · coniugazione','','Propiltiouracile','Biotrasformazione'),
 metabolites:metric('Coniugato con acido glucuronico','','Glucuronide di PTU','Metabolita descritto'),
 excretion:metric('Urine · soprattutto come coniugato','','PTU e coniugato','Via di escrezione')
}}];
for(const d of drugs)Object.assign(d,{quizAvailable:false,tag:'Sintesi tiroidea',checkedAt,review:'Sintesi didattica selettiva; nessuna revisione clinica indipendente.',learningLinks:[{target:'TPO',label:'Esplora la tireoperossidasi'}],learningLabs:[{id:'thyroid-synthesis',label:'Segui sintesi, riserva e conversione'}]});
for(const p of profiles){Object.assign(p,{sourceIds:[p.id],checkedAt,reviewStatus:'source-checked',scopeNote:'Dati di un prodotto UK, senza dose consigliata o trasferimento automatico ad altre identità.'});for(const m of Object.values(p.metrics))Object.assign(m,{sourceIds:[p.id],context:population+' '+p.formulation});}
export const THYROID_SYNTHESIS_BATCH={id:'thyroid-synthesis-2026-12-02',checkedAt,drugs,sources,profiles};
