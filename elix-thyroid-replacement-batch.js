/* Two existing identities; product data are scoped explicitly, never inherited by salts. */
const checkedAt='2026-12-02';
const sources=[
 {id:'thyroid-lt4-uk',product:'Levothyroxine / Eltroxin · compresse 100 microgrammi',url:'https://www.medicines.org.uk/emc/product/5682/smpc',section:'SmPC §§ 2, 4.1, 4.3–4.5, 5.1–5.2 e 10',jurisdiction:'Regno Unito',language:'en',checkedAt,sourceVersion:'Testo 16/10/2026; pagina emc aggiornata 28/10/2026. Consultazione selettiva; non RCP italiano.'},
 {id:'thyroid-lt3-us',product:'Cytomel · liotironina sodica · compresse orali',url:'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=51452b31-ff68-4e0c-b982-c15502ebf1d3',section:'Label: avvertenza iniziale, §§ 1, 4–5, 7.1, 7.3, 11 e 12.1–12.3',jurisdiction:'USA',language:'en',checkedAt,sourceVersion:'Prescribing information revisionata 04/2025; DailyMed aggiornato 18/05/2026. Le due date descrivono eventi diversi.'},
 {id:'thyroid-nice',product:'NICE NG145 · ipotiroidismo primario',url:'https://www.nice.org.uk/guidance/ng145/chapter/Recommendations',section:'Raccomandazioni 1.3.3–1.3.4',jurisdiction:'Regno Unito · linea guida',language:'en',checkedAt,sourceVersion:'Passaggi ufficiali indicizzati ricontrollati il 02/12/2026; apertura diretta non accessibile. Lettura selettiva, non dell’intera linea guida.'}
];
const drugs=[
 {id:'levotiroxina',name:'Levotiroxina',chembl:'CHEMBL1624',family:'Ormoni tiroidei',subgroup:'T4 · terapia sostitutiva',targets:['THR'],
  mechanism:'Fornisce T4, da cui i tessuti possono formare T3, principale segnale per i recettori nucleari tiroidei.',
  clinical:'Il prodotto UK tratta l’ipotiroidismo. NICE la indica come prima scelta nell’ipotiroidismo primario.',
  critical:'L’eccesso può causare aritmie e perdita ossea. Cardiopatie e insufficienza surrenalica richiedono particolare valutazione. Non serve a dimagrire.',
  interactions:'Ferro, calcio e altri prodotti possono ridurre l’assorbimento; gli anticoagulanti orali possono avere un effetto aumentato.',
  learning:{title:'Dalla riserva al segnale',body:'La sostituzione con T4 alimenta una disponibilità che viene elaborata dai tessuti. Trasporto, conversione e recettore sono passaggi distinti: un valore nel sangue non misura direttamente la risposta di ogni cellula. La maggiore persistenza non elimina la variabilità né permette di scegliere una dose da una sola emivita.'},
  learningLinks:[{target:'THR',label:'Segui T4 e T3 fino al nucleo'}],
  references:[{id:'thyroid-lt4-uk',supports:'Prodotto orale UK: impiego, rischi, interazioni e proprietà farmacocinetiche.'},{id:'thyroid-nice',supports:'Ruolo della levotiroxina nell’ipotiroidismo primario, distinto dall’autorizzazione del prodotto.'}]},
 {id:'liotironina',name:'Liotironina',chembl:'CHEMBL1544',family:'Ormoni tiroidei',subgroup:'T3 · ormone tiroideo',targets:['THR'],
  mechanism:'Fornisce T3, che modula la trascrizione attraverso i recettori nucleari tiroidei, senza richiedere prima la conversione da T4.',
  clinical:'Cytomel USA è autorizzato anche per sostituzione nell’ipotiroidismo. NICE non raccomanda T3 di routine, sola o associata a T4, nell’ipotiroidismo primario.',
  critical:'Eccesso ormonale: rischi cardiaci e ossei. Insufficienza surrenalica non corretta: controindicazione. Non è un trattamento per dimagrire.',
  interactions:'Resine e sequestranti degli acidi biliari possono ridurre l’assorbimento; può aumentare la risposta agli anticoagulanti orali.',
  learning:{title:'Già attiva non significa adatta a tutti',body:'Saltare la conversione T4→T3 cambia il percorso farmacologico, ma non dimostra un beneficio clinico generale. Un’indicazione autorizzata negli USA e una raccomandazione britannica rispondono a domande diverse. Non sono un’autorizzazione a sostituire autonomamente T4 con T3; il confronto non fornisce equivalenze di dose.'},
  learningLinks:[{target:'THR',label:'Esplora il bersaglio nucleare condiviso'}],
  references:[{id:'thyroid-lt3-us',supports:'Prodotto Cytomel USA: meccanismo, impieghi, rischi e PK.'},{id:'thyroid-nice',supports:'Limite dell’impiego routinario di T3 nell’ipotiroidismo primario.'}]}
];
const metric=(summary,detail,substance,measurementType,values=[],dataStatus='documented')=>({summary,detail,substance,measurementType,values,dataStatus});
const profiles=[
 {id:'thyroid-lt4-uk',title:'Levotiroxina · compressa UK',applicableMoleculeIds:['CHEMBL1624'],formulation:'Levothyroxine / Eltroxin 100 microgrammi · levotiroxina sodica',route:'Orale',population:'Emivita riferita a soggetti sani; le altre proprietà sono descrizioni generali dello SmPC, non risultati attribuiti alla stessa coorte.',metrics:{
  halfLife:metric('≈1 settimana','Emivita nella circolazione; non tempo di normalizzazione del TSH.','T4','Emivita circolante in soggetti sani',[{value:7,unit:'giorni',relation:'~'}]),
  bioavailability:metric('F assoluta non quantificata','Assorbimento descritto come incompleto e variabile.','Levotiroxina','Biodisponibilità assoluta non riportata',[],'not-reported'),
  proteinBinding:metric('Quasi completo','Nessuna percentuale assegnata.','T4','Legame alle proteine plasmatiche'),
  metabolism:metric('Conversione periferica e captazione epatica','','T4','Biotrasformazione'),
  metabolites:metric('T3; derivati deiodati e coniugati','','T3 e altri derivati','Metaboliti descritti'),
  excretion:metric('Urine; anche feci','Farmaco e derivati: nessuna quota percentuale indicata.','T4 e derivati','Vie di escrezione') }},
 {id:'thyroid-lt3-us',title:'Liotironina · Cytomel orale USA',applicableMoleculeIds:['CHEMBL1544'],formulation:'Cytomel · compresse di liotironina sodica 5, 25 e 50 microgrammi',route:'Orale',population:'Descrizione farmacocinetica della label; popolazione e studio di origine dei parametri non specificati nel paragrafo 12.3.',metrics:{
  halfLife:metric('≈2,5 giorni · biologica','È la definizione della label; non rinominata emivita terminale plasmatica.','T3','Emivita biologica',[{value:2.5,unit:'giorni',relation:'~'}]),
  bioavailability:metric('F assoluta non riportata','La label riporta 95% assorbito in 4 ore: assorbimento, non dimostrazione di F assoluta.','T3','Assorbimento distinto dalla biodisponibilità',[],'not-reported'),
  proteinBinding:metric('Meno saldo rispetto a T4','Dato qualitativo; non significa assenza di legame.','T3','Legame alle proteine sieriche'),
  metabolism:metric('Deiodazione e coniugazione','','T3','Biotrasformazione'),
  metabolites:metric('Diiodotironina e coniugati','','Derivati di T3','Metaboliti descritti'),
  excretion:metric('Prevalentemente renale; anche fecale','Ricircolo enteroepatico descritto.','Ormoni tiroidei e derivati','Vie di eliminazione') }}
];
for(const d of drugs)Object.assign(d,{quizAvailable:false,tag:'Sostituzione tiroidea',checkedAt,review:'Sintesi didattica selettiva; giurisdizioni distinte, nessuna revisione clinica indipendente.'});
for(const p of profiles){Object.assign(p,{sourceIds:[p.id],checkedAt,reviewStatus:'source-checked',scopeNote:'Prodotto specifico: nessuna estensione automatica al sale nel catalogo, ad altre formulazioni o a equivalenze di dose.'});for(const m of Object.values(p.metrics))Object.assign(m,{sourceIds:[p.id],context:p.population+' '+p.formulation});}
export const THYROID_REPLACEMENT_BATCH={id:'thyroid-replacement-2026-12-02',checkedAt,drugs,sources,profiles};
