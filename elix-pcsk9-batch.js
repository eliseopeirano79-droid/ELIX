/* Two existing catalog identities; RNA and extracellular protein remain distinct targets. */
const checkedAt='2026-12-07';
export const PCSK9_SOURCES=[
 {id:'pcsk-repatha-eu',product:'Repatha · evolocumab · UE',url:'https://www.ema.europa.eu/en/documents/product-information/repatha-epar-product-information_en.pdf',section:'PDF 2–7, 18–20: indicazioni e rischi selezionati, meccanismo e PK',sourceVersion:'Documento EMA consultato il 07/12/2026; snapshot e hash nel registro',checkedAt,language:'en'},
 {id:'pcsk-leqvio-eu',product:'Leqvio · inclisiran · UE',url:'https://www.ema.europa.eu/en/documents/product-information/leqvio-epar-product-information_en.pdf',section:'PDF 2–6, 11–12: indicazioni e rischi selezionati, meccanismo e PK',sourceVersion:'Documento EMA consultato il 07/12/2026; non attestazione di disponibilità italiana',checkedAt,language:'en'},
 {id:'pcsk-reading',product:'PCSK9 · letture e riconciliazione',url:'./data/pcsk9-reading.json',section:'Katzung, Serpe I, Collino II e sbobine: intervalli, figure e conflitti',sourceVersion:'Registro del 07/12/2026; riuso dei fondamenti senza ricontare le pagine',checkedAt,language:'it'}
];
const metric=(summary,detail,substance,measurementType,source,values=[])=>({summary,detail,substance,measurementType,sourceIds:[source],values,dataStatus:'documented'});
const profile=(id,title,chembl,formulation,source,metrics)=>({id,title,applicableMoleculeIds:[chembl],formulation,route:'Sottocutanea',population:'Adulti; dati del prodotto, non stime individuali.',sourceIds:[source],reviewStatus:'source-checked',checkedAt,scopeNote:'Nessun trasferimento automatico ad altre identità o formulazioni. Dati mancanti non equivalgono a zero; non guida alla dose.',metrics});
export const PCSK9_BATCH={id:'pcsk9-recycling-2026-12-07',checkedAt,sources:PCSK9_SOURCES,drugs:[
 {id:'evolocumab',name:'Evolocumab',chembl:'CHEMBL2364655',family:'Anticorpi anti-PCSK9',subgroup:'Neutralizzazione della proteina extracellulare',targets:['PCSK9'],tag:'Riciclo del recettore LDL',quizAvailable:false,checkedAt,
 mechanism:'Anticorpo umano IgG2: lega PCSK9 extracellulare, ostacolando l’interazione con LDLR e la degradazione del recettore.',
 clinical:'Repatha UE comprende ipercolesterolemia, dislipidemia mista, forme familiari e riduzione del rischio cardiovascolare in popolazioni definite. Le condizioni relative a statine, età e rischio restano quelle del RCP.',
 critical:'Rischi selezionati: reazioni nel sito di iniezione, ipersensibilità e raro angioedema. Consultare il documento completo.',
 interactions:'Non sono stati svolti studi generali di interazione; questo non dimostra assenza di interazioni.',
 learning:{title:'Conservare il recettore dopo la captazione',body:'Una LDL captata e un recettore riutilizzabile hanno destini diversi. La particella entra nella cellula, mentre LDLR può tornare alla superficie. PCSK9 favorisce il percorso che porta anche il recettore alla degradazione.\n\nL’anticorpo intercetta la proteina fuori dalla cellula: non spegne il gene e non inibisce direttamente la sintesi del colesterolo. Nel confronto segui il simbolo verde del recettore, separandolo dal carico lipidico dorato. Più riciclo non significa creare un recettore funzionante dove manca.'},
 references:[{id:'pcsk-repatha-eu',supports:'Prodotto, rischi selezionati e PK.'},{id:'pcsk-reading',supports:'Riciclo e confronto fra strategie.'}],review:'Sintesi didattica selettiva; non revisione clinica indipendente.'},
 {id:'inclisiran',name:'Inclisiran · sale sodico',chembl:'CHEMBL5095052',family:'siRNA ipolipemizzanti',subgroup:'Riduzione della sintesi epatica di PCSK9',targets:['PCSK9_MRNA'],tag:'Riciclo del recettore LDL',quizAvailable:false,checkedAt,
 mechanism:'siRNA coniugato a GalNAc: dopo la captazione epatica guida RISC sul messaggero di PCSK9, riducendone la sintesi.',
 clinical:'Leqvio UE: ipercolesterolemia primaria o dislipidemia mista negli adulti; HeFH dai 12 anni, alle condizioni del RCP. L’effetto su morbilità e mortalità cardiovascolare non è ancora determinato nel documento consultato.',
 critical:'Reazioni nel sito di iniezione e ipersensibilità, anche grave. Somministrazione da parte di un professionista sanitario.',
 interactions:'Non è previsto come substrato dei CYP; ciò non sostituisce la verifica delle terapie concomitanti.',
 learning:{title:'Un messaggio in meno, non una modifica del DNA',body:'Il siRNA porta informazione di sequenza: il complesso RISC la usa per riconoscere un RNA bersaglio. Diminuisce così la disponibilità del messaggero che serve a produrre PCSK9. Il bersaglio immediato è un RNA, distinto dalla proteina intercettata da un anticorpo.\n\nGalNAc favorisce la consegna agli epatociti attraverso il recettore delle asialoglicoproteine. Il recettore di ingresso non è il bersaglio terapeutico del silenziamento. Non si taglia il DNA e non si corregge una mutazione di LDLR.\n\nLa scheda usa l’identità già presente nel catalogo, inclisiran sodico. Il prodotto esprime il contenuto come inclisiran: non viene creata una seconda identità neutra e il profilo non viene trasferito automaticamente ad altri oligonucleotidi.'},
 references:[{id:'pcsk-leqvio-eu',supports:'Contesto del prodotto, rischi e PK.'},{id:'pcsk-reading',supports:'Distinzione RNA, proteina e recettore di ingresso.'}],review:'Sintesi didattica selettiva; non revisione clinica indipendente.'}
],profiles:[
 profile('evolocumab-repatha-eu','Evolocumab · Repatha UE','CHEMBL2364655','Soluzione iniettabile sottocutanea','pcsk-repatha-eu',{
 halfLife:metric('11–17 giorni','Emivita effettiva.','evolocumab','Emivita effettiva','pcsk-repatha-eu',[{range:[11,17],unit:'giorni'}]),
 bioavailability:metric('72%','Stima da modelli PK dopo somministrazione sottocutanea.','evolocumab','Biodisponibilità assoluta stimata','pcsk-repatha-eu',[{value:72,unit:'%'}]),
 proteinBinding:metric('Percentuale non riportata','Non equivale a legame nullo.','evolocumab','Legame plasmatico non quantificato','pcsk-repatha-eu'),
 metabolism:metric('Catabolismo proteico','Clearance attesa delle immunoglobuline.','evolocumab','Degradazione proteolitica','pcsk-repatha-eu'),
 metabolites:metric('Piccoli peptidi e aminoacidi','Prodotti attesi del catabolismo.','prodotti di degradazione','Specie derivate','pcsk-repatha-eu'),
 excretion:metric('Quote urinarie/fecali non riportate','Nessuna percentuale di dose immodificata attribuita.','evolocumab','Recupero della dose non quantificato','pcsk-repatha-eu')}),
 profile('inclisiran-leqvio-eu','Inclisiran · Leqvio UE','CHEMBL5095052','Inclisiran sodico, contenuto espresso come inclisiran','pcsk-leqvio-eu',{
 halfLife:metric('≈9 h nel plasma','Emivita terminale; distinta dalla durata del silenziamento.','inclisiran','Emivita plasmatica','pcsk-leqvio-eu',[{value:9,unit:'h',relation:'approx'}]),
 bioavailability:metric('Assoluta non riportata','Tmax ≈4 h; iniezione non significa F=100%.','inclisiran','Biodisponibilità assoluta non quantificata','pcsk-leqvio-eu'),
 proteinBinding:metric('87% in vitro','Alle concentrazioni clinicamente rilevanti.','inclisiran','Legame plasmatico in vitro','pcsk-leqvio-eu',[{value:87,unit:'%'}]),
 metabolism:metric('Nucleasi','Non è previsto metabolismo tramite CYP.','inclisiran','Biotrasformazione','pcsk-leqvio-eu'),
 metabolites:metric('Nucleotidi più corti inattivi','Distinti dal messaggero bersaglio tagliato da RISC.','prodotti di degradazione','Attività dei metaboliti','pcsk-leqvio-eu'),
 excretion:metric('16% eliminato attraverso il rene','Quota riportata dal RCP; non definita come recupero urinario di dose immodificata.','inclisiran','Quota di eliminazione renale, non bilancio della dose','pcsk-leqvio-eu',[{value:16,unit:'%',route:'rene',denominator:'eliminazione riportata nel RCP'}])})
]};
export function connectPcsk9(editorial){
 for(const [id,target] of [['evolocumab','PCSK9'],['inclisiran','PCSK9_MRNA']]){
  const d=editorial.drugs.find(d=>d.id===id);if(!d)throw new Error('Missing PCSK9 summary '+id);
  d.learningLabs=[{id:'pcsk9-recycling',label:'Segui il riciclo di LDLR'}];
  d.learningChapters=[{id:'colesterolo-lipoproteine',label:'Studia colesterolo e riciclo recettoriale'}];
  d.learningLinks=[{target,label:'Esplora '+(target==='PCSK9'?'la proteina PCSK9':'il messaggero di PCSK9')}];
 }
}
