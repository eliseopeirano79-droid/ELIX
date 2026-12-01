// Prepared on the working branch. Not registered in the app until the coherent batch is ready.
const checkedAt='2026-12-01';
export const LIFECYCLE_SOURCES=[
 {id:'lifecycle-amoxclav625-uk',product:'Augmentin 625 mg · UK',url:'https://www.medicines.org.uk/emc/product/281/smpc',section:'SmPC §§2, 4.2–4.4, 5.2, 10; sezioni selezionate',jurisdiction:'Regno Unito',language:'en',checkedAt,sourceVersion:'Testo 24/02/2026; pagina aggiornata 11/03/2026.'},
 {id:'lifecycle-amoxclav375-uk',product:'Augmentin 375 mg · UK',url:'https://www.medicines.org.uk/emc/product/280/smpc',section:'SmPC §§2–3, 10; composizione e identità del prodotto',jurisdiction:'Regno Unito',language:'en',checkedAt,sourceVersion:'Testo 24/02/2026; pagina aggiornata 11/03/2026.'},
 {id:'lifecycle-ehmann-2012',product:'Ehmann et al. · avibactam e β-lattamasi',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3406822/',section:'Risultati: Lack of Hydrolysis or Rearrangement; Equilibration; discussione selezionata. Non intero articolo o supplementi.',jurisdiction:'Studio biochimico; non indicazioni autorizzate',language:'en',checkedAt,sourceVersion:'PNAS 109(29), 2012, 11663–11668; DOI 10.1073/pnas.1205073109.'}
];
const metric=(summary,detail='',values=[],dataStatus='documented')=>({summary,detail,measurementType:'Dato del prodotto orale UK',values,dataStatus});
const profiles=[
 {id:'amoxicillina',name:'Amoxicillina',chembl:'CHEMBL1082',half:1.15,sd:.20,binding:18,metabolism:metric('Biotrasformazione parziale','Una quota della dose compare nelle urine come acido penicilloico inattivo; non rappresenta una misura di tutte le vie metaboliche.'),metabolites:metric('Acido penicilloico inattivo','La fonte riporta una quantità urinaria equivalente al 10–25% della dose iniziale.',[{min:10,max:25,unit:'%',substance:'acido penicilloico',denominator:'dose iniziale di amoxicillina',route:'urine'}]),excretion:[60,70]},
 {id:'clavulanato',name:'Acido clavulanico',chembl:'CHEMBL777',half:.98,sd:.12,binding:25,metabolism:metric('Metabolismo esteso','Prodotti eliminati per via urinaria e fecale e come CO₂ espirata.'),metabolites:metric('Identità dei metaboliti non dettagliate','Lo SmPC descrive la biotrasformazione ma non elenca qui i singoli metaboliti.',[],'not-reported'),excretion:[40,65]}
].map(d=>{
 const sourceIds=['lifecycle-amoxclav625-uk'];
 const p={id:'lifecycle-'+d.id+'-amoxclav625-uk',title:d.name+' · amoxicillina/clavulanato 500/125 mg UK',applicableMoleculeIds:[d.chembl],formulation:'Augmentin 625 mg: 500 mg amoxicillina / 125 mg acido clavulanico per compressa',route:'Orale',population:'Emivita: volontari sani a digiuno nello studio 500/125 mg tre volte al giorno; escrezione: dose singola, specificata nel campo.',sourceIds,checkedAt,reviewStatus:'source-checked',scopeNote:'Dati della combinazione UK, distinti dalla monoterapia e da sospensioni o rilascio modificato. La quantità del prodotto non è un’istruzione di assunzione.',metrics:{
  halfLife:metric(String(d.half).replace('.',',')+' ore','Media; deviazione standard '+String(d.sd).replace('.',',')+' h. Non un intervallo di dosaggio.',[{value:d.half,unit:'h',statistic:'mean',standardDeviation:d.sd}]),
  bioavailability:metric('Circa 70%','Valore approssimativo riportato per i due componenti orali.',[{value:70,unit:'%',approximate:true}]),
  proteinBinding:metric('Circa '+d.binding+'% legata','Percentuale totale plasmatica.',[{value:d.binding,unit:'%',fraction:'bound',approximate:true}]),
  metabolism:d.metabolism,metabolites:d.metabolites,
  excretion:metric(d.excretion.join('–')+'% immodificata nelle urine','Entro 6 ore dopo una dose singola di compresse 250/125 o 500/125 mg; non recupero totale di tutti i metaboliti.',[{min:d.excretion[0],max:d.excretion[1],unit:'%',approximate:true,substance:d.name+' immodificata',denominator:'dose del componente',route:'urine',timeWindowHours:6}])
 }};
 for(const m of Object.values(p.metrics)){m.substance=d.name;m.sourceIds=sourceIds;m.sourceSection='5.2';}return p;
});
export const LIFECYCLE_BATCH={id:'inhibitor-lifecycle-2026-12-01',checkedAt,drugs:[],sources:LIFECYCLE_SOURCES,profiles};
export function expandLifecycleSummaries(editorial){
 const updates=[
 ['CHEMBL1082','lifecycle-amoxclav625-uk',' Il profilo della combinazione 500/125 mg UK distingue i due componenti e resta separato dal profilo delle capsule di sola amoxicillina. Per confrontare formulazioni occorre leggere entrambe le quantità.'],
 ['CHEMBL777','lifecycle-amoxclav625-uk',' È disponibile un profilo PK specifico della combinazione 500/125 mg UK. La componente renale e quella non renale non coincidono con quelle dell’amoxicillina. Gli eventi epatici possono comparire anche dopo la fine del trattamento: il rapporto nella compressa non misura questo rischio.'],
 ['CHEMBL1689063','lifecycle-ehmann-2012',' Il modello biochimico studiato con TEM-1 distingue il legame covalente dalla sua reversibilità: una reazione di richiusura può rigenerare l’inibitore integro. Non è una promessa di copertura di qualunque β-lattamasi.']
 ];
 for(const [id,source,body]of updates){const d=editorial.drugs.find(x=>x.chembl===id);if(!d)throw new Error('Sintesi esistente non trovata: '+id);if(d.references.some(r=>r.id===source))continue;d.learning.body+=body;d.references.push({id:source,supports:'Approfondimento selettivo su componenti, destino o meccanismo.'});d.checkedAt=checkedAt;}
}
