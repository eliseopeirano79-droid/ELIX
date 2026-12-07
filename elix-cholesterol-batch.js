/* Original synthesis. Product contexts do not propagate to related salts. */
const checkedAt='2026-12-07';
export const CHOLESTEROL_SOURCES=[
 {id:'chol-rosu-uk',product:'Crestor · rosuvastatina · UK',url:'https://www.medicines.org.uk/emc/product/6779/smpc',section:'4.1; 4.3–4.5 selezionati; 5.1 meccanismo; 5.2',sourceVersion:'SmPC revisionato 30/03/2026; non RCP italiano',checkedAt,language:'en'},
 {id:'chol-eze-ie',product:'Ezetrol 10 mg · ezetimibe · Irlanda',url:'https://assets.hpra.ie/products/Human/13701/Licence_PA23198-023-001_18062024110713.pdf',section:'PDF 1–4, 8, 13–14: indicazioni e rischi selezionati; meccanismo; PK',sourceVersion:'HPRA, 18/06/2024; versione documentale esplicita, non disponibilità italiana',checkedAt,language:'en'},
 {id:'chol-esc-2025',product:'ESC · Focused Update dislipidemie 2025',url:'https://www.escardio.org/communities/councils/cardiology-practice/education/cardiopractice/what-is-new-in-the-2025-focused-update-of-the-2019-esc-eas-guidelines-for-the-m/',section:'Sintesi ufficiale ESC: terapie LDL e ricovero per sindrome coronarica acuta',sourceVersion:'Commento ufficiale al Focused Update 2025; non lettura integrale della linea guida',checkedAt,language:'en'},
 {id:'chol-reading',product:'Colesterolo · letture e riconciliazione',url:'./data/cholesterol-reading.json',section:'Katzung, Rang, Collino II: intervalli, figure e conflitti',sourceVersion:'Registro del 07/12/2026',checkedAt,language:'it'}
];
const metric=(summary,detail,substance,measurementType,source,values=[])=>({summary,detail,substance,measurementType,sourceIds:[source],values,dataStatus:'documented'});
const value=(value,unit,extra={})=>({value,unit,...extra});
const profile=(id,title,chembl,formulation,source,metrics)=>({id,title,applicableMoleculeIds:[chembl],formulation,route:'Orale',population:'Adulti; valori di riferimento, non stime individuali.',sourceIds:[source],reviewStatus:'source-checked',checkedAt,scopeNote:'Contesto del prodotto indicato. Nessuna estensione automatica a sali, formulazioni o popolazioni speciali; non guida alla dose.',metrics});
export const CHOLESTEROL_BATCH={id:'cholesterol-pathways-2026-12-07',checkedAt,sources:CHOLESTEROL_SOURCES,drugs:[
 {id:'rosuvastatina',name:'Rosuvastatina',chembl:'CHEMBL1496',family:'Statine',subgroup:'Inibitore della HMG-CoA reduttasi',targets:['HMGCR'],tag:'Colesterolo: sintesi e assorbimento',quizAvailable:false,checkedAt,
 mechanism:'Inibisce HMGCR: la minore disponibilità di colesterolo epatico favorisce l’espressione di LDLR e la captazione delle LDL. Bersaglio enzimatico e recettore che realizza la risposta a valle sono distinti.',
 clinical:'Crestor UK comprende ipercolesterolemia, dislipidemia mista e prevenzione di eventi cardiovascolari in persone ad alto rischio, con condizioni specifiche nel documento di prodotto.',
 critical:'Miopatia e rabdomiolisi, alterazioni epatiche e interazioni richiedono attenzione. Ciclosporina, miopatia, epatopatia attiva e insufficienza renale grave figurano fra le controindicazioni del prodotto consultato.',
 interactions:'Il trasporto OATP1B1/BCRP può modificare l’esposizione: metabolismo limitato non significa assenza di interazioni.',
 learning:{title:'Il fegato cambia la rimozione delle LDL',body:'Una statina non cattura fisicamente il colesterolo nel sangue. Interviene nella sintesi intracellulare; la cellula risponde aumentando la capacità di acquisire lipoproteine dall’esterno. Il bersaglio farmacologico è HMGCR, mentre LDLR partecipa alla risposta compensatoria.\n\nNel laboratorio segui il passaggio dall’enzima al recettore e confrontalo con l’ingresso intestinale degli steroli. La scheda di atorvastatina offre un secondo esempio della classe: condividere il bersaglio non rende uguali esposizione, interazioni o dosi. Il sale calcico resta un’identità distinta nel catalogo.'},
 references:[{id:'chol-rosu-uk',supports:'Contesto di prodotto, rischi selezionati e PK.'},{id:'chol-reading',supports:'Meccanismo e risposta epatica.'}],review:'Sintesi didattica selettiva; non revisione clinica indipendente.'},
 {id:'ezetimibe',name:'Ezetimibe',chembl:'CHEMBL1138',family:'Inibitori dell’assorbimento degli steroli',subgroup:'Inibitore di NPC1L1',targets:['NPC1L1'],tag:'Colesterolo: sintesi e assorbimento',quizAvailable:false,checkedAt,
 mechanism:'Riduce l’ingresso intestinale degli steroli attraverso NPC1L1. Interessa colesterolo alimentare e biliare; non sequestra gli acidi biliari come una resina.',
 clinical:'Ezetrol Irlanda: ipercolesterolemia, in associazione o in monoterapia quando una statina è inappropriata o non tollerata; comprende contesti familiari e sitosterolemia. L’indicazione cardiovascolare riguarda l’associazione con statina dopo ACS.',
 critical:'Considerare sintomi muscolari e funzione epatica, soprattutto nelle associazioni. L’associazione con statina è controindicata in gravidanza/allattamento e nell’epatopatia attiva; il prodotto non è raccomandato nell’insufficienza epatica moderata o grave.',
 interactions:'Resine, ciclosporina e anticoagulanti cumarinici richiedono verifiche specifiche; con questi ultimi il documento prevede controllo dell’INR.',
 learning:{title:'Assorbimento degli steroli e assorbimento del farmaco',body:'Il fatto che ezetimibe limiti l’ingresso del colesterolo non significa che la molecola rimanga soltanto nel lume intestinale. La sua farmacocinetica comprende assorbimento, formazione di un glucuronide attivo e ricircolo enteroepatico. Il bersaglio apicale e il destino del farmaco sono due domande diverse.\n\nNel confronto animato, diminuire l’apporto intestinale mette in evidenza una via alternativa alla sintesi epatica. Associare i due interventi ha una logica biologica, ma quella logica non stabilisce da sola l’indicazione nel singolo paziente. Non tutte le sostanze che agiscono nell’intestino hanno lo stesso bersaglio.'},
 references:[{id:'chol-eze-ie',supports:'Indicazioni, rischi selezionati, meccanismo e PK del prodotto.'},{id:'chol-reading',supports:'Confronto con statine e resine.'}],review:'Sintesi didattica selettiva; non revisione clinica indipendente.'}
],profiles:[
 profile('rosuvastatin-crestor-uk','Rosuvastatina · Crestor UK','CHEMBL1496','Crestor compresse; calcio espresso come rosuvastatina','chol-rosu-uk',{
 halfLife:metric('≈19 h','Emivita di eliminazione.','rosuvastatina','Emivita','chol-rosu-uk',[value(19,'h',{relation:'approx'})]),
 bioavailability:metric('≈20%','Assoluta; Tmax ≈5 h.','rosuvastatina','Biodisponibilità assoluta','chol-rosu-uk',[value(20,'%',{relation:'approx'})]),
 proteinBinding:metric('≈90%','Prevalentemente albumina.','rosuvastatina','Legame plasmatico','chol-rosu-uk',[value(90,'%',{relation:'approx'})]),
 metabolism:metric('Limitato, ≈10%','CYP2C9 principale fra gli isoenzimi coinvolti.','rosuvastatina','Biotrasformazione','chol-rosu-uk',[value(10,'%',{relation:'approx'})]),
 metabolites:metric('N-desmetil meno attivo; lattoni inattivi','L’attività circolante deriva soprattutto dal parent.','metaboliti della rosuvastatina','Attività dei metaboliti','chol-rosu-uk'),
 excretion:metric('≈90% della dose immodificato nelle feci','Comprende quota assorbita e non assorbita; ≈5% della dose immodificato nelle urine.','rosuvastatina','Recupero della dose, non quota di clearance','chol-rosu-uk',[value(90,'%',{route:'feci',denominator:'dose'}),value(5,'%',{route:'urine',denominator:'dose'})])}),
 profile('ezetimibe-ezetrol-ie','Ezetimibe · Ezetrol Irlanda','CHEMBL1138','Ezetrol 10 mg compresse','chol-eze-ie',{
 halfLife:metric('≈22 h','Parent e glucuronide; ricircolo enteroepatico.','ezetimibe ed ezetimibe-glucuronide','Emivita','chol-eze-ie',[value(22,'h',{relation:'approx'})]),
 bioavailability:metric('Assoluta non determinabile nel documento','Limite della formulazione per confronto endovenoso; non equivale a zero.','ezetimibe','Biodisponibilità assoluta','chol-eze-ie'),
 proteinBinding:metric('99,7% parent; 88–92% glucuronide','Le due specie sono distinte.','ezetimibe ed ezetimibe-glucuronide','Legame plasmatico','chol-eze-ie',[value(99.7,'%',{substance:'ezetimibe'}),{range:[88,92],unit:'%',substance:'ezetimibe-glucuronide'}]),
 metabolism:metric('Glucuronazione intestinale ed epatica','Ossidazione minima.','ezetimibe','Biotrasformazione','chol-eze-ie'),
 metabolites:metric('Glucuronide farmacologicamente attivo','Tmax 1–2 h; parent 4–12 h.','ezetimibe-glucuronide','Specie attiva e Tmax','chol-eze-ie'),
 excretion:metric('78% feci; 11% urine','Radioattività recuperata in 10 giorni dopo 20 mg marcati; non solo parent immodificato.','materiale radiomarcato derivato da ezetimibe','Recupero della radioattività somministrata','chol-eze-ie',[value(78,'%',{route:'feci',denominator:'radioattività somministrata'}),value(11,'%',{route:'urine',denominator:'radioattività somministrata'})])})
]};
export function connectCholesterol(editorial){
 for(const id of ['rosuvastatina','ezetimibe','atorvastatina']){
  const d=editorial.drugs.find(d=>d.id===id);if(!d)throw new Error('Missing cholesterol summary '+id);
  d.learningLabs=[...(d.learningLabs||[]).filter(x=>x.id!=='cholesterol-pathways'),{id:'cholesterol-pathways',label:'Confronta sintesi e assorbimento'}];
  d.learningChapters=[...(d.learningChapters||[]).filter(x=>x.id!=='colesterolo-lipoproteine'),{id:'colesterolo-lipoproteine',label:'Studia colesterolo e lipoproteine'}];
  const target=id==='ezetimibe'?'NPC1L1':'HMGCR';d.learningLinks=[...(d.learningLinks||[]).filter(x=>x.target!==target),{target,label:'Esplora '+target}];
 }
}
