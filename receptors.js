import {INSULIN_FORMULATION_BATCH} from './elix-insulin-formulation-batch.js';
import {T1D_BATCH} from './elix-t1d-batch.js';
import {OXYBATE_BATCH} from './elix-oxybate-batch.js';
import {IPIDACRINE_BATCH} from './elix-ipidacrine-batch.js';
import {ATOMOXETINE_BATCH} from './elix-atomoxetine-batch.js';
import './elix-atomoxetine.js';
import {RAS_BATCH} from './elix-ras-batch.js';
import './elix-ras.js';
import {PCSK9_BATCH} from './elix-pcsk9-batch.js';
import {CHOLESTEROL_BATCH} from './elix-cholesterol-batch.js';
import {CARDIAC_BATCH} from './elix-cardiac-batch.js';
import {NATRIURETIC_BATCH} from './elix-natriuretic-batch.js';
import {NITRATE_BATCH,expandNitrateSummary} from './elix-nitrate-batch.js';
import {RAAS_BATCH,expandRaasSummaries} from './elix-raas-batch.js';
import {NEURONAL_BATCH,expandNeuronalSummary} from './elix-neuronal-batch.js';
import {HERPES_BATCH,expandHerpesSummary} from './elix-herpes-batch.js';
import {FUNGAL_BATCH,expandFungalSummary} from './elix-fungal-batch.js';
import {COX_BATCH,expandCoxSummary} from './elix-cox-batch.js';
import {THROMBIN_BATCH,expandThrombinSummary} from './elix-thrombin-batch.js';
import {PLATELET_BATCH,expandPlateletSummary} from './elix-platelet-batch.js';
import {GASTRIC_TARGET_DRUGS,expandGastricSummary} from './elix-gastric-batch.js';
import {RENAL_LOOP_BATCH} from './elix-renal-loop-batch.js';
import {KATP_BATCH} from './elix-katp-batch.js';
import {INCRETIN_BATCH,expandIncretinSummaries} from './elix-incretin-batch.js';
import {INSULIN_BATCH} from './elix-insulin-batch.js';
import {THYROID_SYNTHESIS_BATCH} from './elix-thyroid-synthesis-batch.js';
import {THYROID_REPLACEMENT_BATCH} from './elix-thyroid-replacement-batch.js';
import {BETA_LACTAM_BATCH} from './elix-beta-lactam-batch.js';
import {betaGallery,renderBetaLab} from './elix-beta-lactam-visuals.js';
import {SOLIFENACIN_BATCH} from './elix-solifenacin-batch.js';
import {solGallery,renderSolLab,muscarinicTopics} from './elix-solifenacin-visuals.js';
import {VIBEGRON_BATCH} from './elix-vibegron-batch.js';
import {MIRABEGRON_BATCH} from './elix-mirabegron-batch.js';
import {vibGallery,renderVibLab,beta3Topics} from './elix-vibegron-visuals.js';
import {mirGallery,renderMirLab} from './elix-mirabegron-visuals.js';
import {PONESIMOD_BATCH} from './elix-ponesimod-batch.js';
import {ponGallery,renderPonLab,s1pTopics} from './elix-ponesimod-visuals.js';
import {OZANIMOD_BATCH} from './elix-ozanimod-batch.js';
import {ozaGallery,renderOzaLab} from './elix-ozanimod-visuals.js';
import {SIPONIMOD_BATCH} from './elix-siponimod-batch.js';
import {sipGallery,renderSipLab} from './elix-siponimod-visuals.js';
import {S1P_BATCH} from './elix-s1p-batch.js';
import {s1pGallery,renderS1PLab} from './elix-s1p-visuals.js';
import {AXON_BATCH} from './elix-axon-batch.js';
import {axonGallery,renderAxonLab} from './elix-axon-visuals.js';
import {LEMS_BATCH} from './elix-lems-batch.js';
import {lemsGallery,renderLEMSLab} from './elix-lems-visuals.js';
import {ACHE_BATCH} from './elix-ache-batch.js';
import {acheGallery,renderACHELab} from './elix-ache-visuals.js';
import {NMJ_BATCH} from './elix-nmj-batch.js';
import {nmjGallery,renderNMJLab} from './elix-nmj-visuals.js';
import {NEURO_DRUG_BATCH} from './elix-neuro-drugs.js';
import {ADDITIONAL_TARGETS} from './elix-targets.js';
import {ELI_CLINICAL_BATCH} from './eli-clinical-batch.js';
import {neuroGallery,renderNeuroLab} from './elix-neuro-visuals.js';
import {RESPIRATORY_BATCH} from './elix-respiratory-batch.js';
import {airwayGallery,renderAirwayLab} from './elix-respiratory-visuals.js';
/* ELIX 0.7 · extended target atlas. PDB structures are assigned only when experimentally sourced. */
const RECEPTORS=[
  {
    "id": "ADRB2",
    "name": "Recettore β₂-adrenergico",
    "coupling": "Gs",
    "ligand": "Adrenalina e noradrenalina",
    "organ": "Muscolatura liscia bronchiale e vascolare",
    "theory": "β₂ è un GPCR che favorisce l’attivazione di Gs. La via adenilato ciclasi–cAMP–PKA contribuisce al rilassamento bronchiale, con molteplici bersagli intracellulari e meccanismi di desensibilizzazione.",
    "cascade": [
      "Agonista β₂",
      "β₂-AR",
      "Gs",
      "Adenilato ciclasi",
      "cAMP",
      "PKA",
      "Rilassamento"
    ],
    "pdb": "7BZ2",
    "pdbDesc": "Complesso sperimentale β₂–formoterolo–Gs, crio-EM.",
    "pdbCaution": "La struttura contiene formoterolo, non salbutamolo. Non è una traiettoria dinamica.",
    "paper": "https://doi.org/10.1038/s41421-020-0176-9",
    "citation": "Zhang et al., Cell Discovery (2020)"
  },
  {
    "id": "ADRB1",
    "name": "Recettore β₁-adrenergico",
    "coupling": "Gs",
    "ligand": "Noradrenalina e adrenalina",
    "organ": "Cardiomiociti e cellule iuxtaglomerulari",
    "theory": "La stimolazione β₁ favorisce Gs–cAMP–PKA. Nel cuore modula il ciclo del Ca²⁺, frequenza e contrattilità; nelle cellule iuxtaglomerulari contribuisce al rilascio di renina. Gli effetti effettivi dipendono dal tessuto.",
    "cascade": [
      "Catecolamina",
      "β₁-AR",
      "Gs",
      "Adenilato ciclasi",
      "cAMP",
      "PKA",
      "Risposta cardiaca / renina"
    ],
    "pdb": "7BU6",
    "pdbDesc": "Recettore β₁ umano con noradrenalina e nanobody 6B9; raggi X.",
    "pdbCaution": "La struttura usa un costrutto sperimentale modificato; non rappresenta il cardiomiocita.",
    "paper": "https://doi.org/10.1038/s41422-020-00424-2",
    "citation": "Xu et al., Cell Research (2021)"
  },
  {
    "id": "AGTR1",
    "name": "Recettore AT₁ dell’angiotensina II",
    "coupling": "Gq/11 · β-arrestina",
    "ligand": "Angiotensina II",
    "organ": "Vasi, surrene e rene",
    "theory": "AT₁ attiva Gq/11–PLCβ, producendo IP₃ e DAG; Ca²⁺ e PKC contribuiscono a contrazione vasale e secrezione di aldosterone. Esistono anche altri rami di segnalazione, inclusa β-arrestina.",
    "cascade": [
      "Angiotensina II",
      "AT₁",
      "Gq/11",
      "PLCβ",
      "IP₃ / DAG",
      "Ca²⁺ / PKC",
      "Tono vasale"
    ],
    "pdb": "7F6G",
    "pdbDesc": "AT₁ umano con l’analogo Sar¹-AngII e Gq; crio-EM.",
    "pdbCaution": "Il ligando sperimentale è Sar¹-AngII: non va confuso con l’angiotensina II naturale.",
    "paper": "https://doi.org/10.15252/embj.2022112940",
    "citation": "Zhang et al., EMBO Journal (2023)"
  },
  {
    "id": "ADRA2A",
    "name": "Recettore α₂A-adrenergico",
    "coupling": "Gi/o",
    "ligand": "Noradrenalina",
    "organ": "SNC, terminazioni presinaptiche e altri tessuti",
    "theory": "α₂A si accoppia prevalentemente a Gi/o, può attenuare la produzione di cAMP e modulare canali ionici. In numerose terminazioni nervose contribuisce alla regolazione del rilascio di noradrenalina.",
    "cascade": [
      "Agonista α₂A",
      "α₂A-AR",
      "Gi/o",
      "Adenilato ciclasi ↓",
      "cAMP ↓",
      "Canali modulati",
      "Trasmissione regolata"
    ],
    "pdb": "7EJ8",
    "pdbDesc": "Complesso α₂A–brimonidina–GoA; crio-EM.",
    "pdbCaution": "Questo complesso contiene brimonidina e GoA. Il diagramma fisiologico è semplificato.",
    "paper": "https://doi.org/10.1126/sciadv.abj5347",
    "citation": "Xu et al., Science Advances (2022)"
  },
  {
    "id": "ADRA1A",
    "name": "Recettore α₁A-adrenergico",
    "coupling": "Gq/11",
    "ligand": "Noradrenalina e adrenalina",
    "organ": "Muscolatura liscia vascolare e altri tessuti",
    "theory": "Il recettore α₁A si accoppia principalmente a Gq/11, stimolando PLCβ, IP₃/DAG e segnalazione del calcio, che contribuisce alla contrazione in determinati tessuti.",
    "cascade": [
      "Catecolamina",
      "α₁A-AR",
      "Gq/11",
      "PLCβ",
      "IP₃ / DAG",
      "Ca²⁺",
      "Contrazione"
    ],
    "pdb": "8THL",
    "pdbDesc": "Recettore α₁A con adrenalina e complesso G; crio-EM.",
    "pdbCaution": "Uno stato sperimentale stabilizzato per la determinazione strutturale; non dinamica continua.",
    "paper": "https://doi.org/10.1038/s41467-023-40524-2",
    "citation": "Su et al., Nature Communications (2023)"
  }
];
export function createReceptorAtlas({drugs,refresh}){
  drugs=drugs.map(d=>d.id==='adenosina'?{...d,targets:[...new Set([...(d.targets||[]),'ADORA1'])]}:d);
  drugs=drugs.map(d=>["dapagliflozin","empagliflozin"].includes(d.id)?{...d,targets:["SLC5A2"]}:d);
  drugs=[...drugs,...[{id:"empagliflozin",name:"Empagliflozin",subgroup:"Inibitore SGLT2",targets:["SLC5A2"]},...INSULIN_FORMULATION_BATCH.drugs,...T1D_BATCH.drugs,...OXYBATE_BATCH.drugs,...IPIDACRINE_BATCH.drugs,...ATOMOXETINE_BATCH.drugs,...RAS_BATCH.drugs,...PCSK9_BATCH.drugs,...CHOLESTEROL_BATCH.drugs,{id:"apixaban",name:"Apixaban",subgroup:"Inibitore diretto Xa",targets:["F10"]},{id:"fondaparinux",name:"Fondaparinux",subgroup:"Inibizione Xa mediata da antitrombina",targets:["F10"]},{id:"rivaroxaban",name:"Rivaroxaban",subgroup:"Inibitore diretto Xa",targets:["F10"]},...CARDIAC_BATCH.drugs,{id:"adenosina",name:"Adenosina",subgroup:"Agonista A1 · contesto nodale",targets:["ADORA1"]},...NATRIURETIC_BATCH.drugs,...NITRATE_BATCH.drugs,...RAAS_BATCH.drugs,...NEURONAL_BATCH.drugs,{id:"carbamazepina",name:"Carbamazepina",subgroup:"NaV neuronali",targets:["NAV_NEURONAL"]},...HERPES_BATCH.drugs,{id:"aciclovir",name:"Aciclovir",subgroup:"Analogo nucleosidico",targets:["HSV_DNA_POL"]},...FUNGAL_BATCH.drugs,{id:"fluconazolo",name:"Fluconazolo",subgroup:"Triazolo",targets:["CYP51_FUNGAL"]},...COX_BATCH.drugs,{id:'ibuprofene',name:'Ibuprofene',subgroup:'FANS · derivato propionico',targets:['PTGS1','PTGS2']},...THROMBIN_BATCH.drugs,{id:'dabigatran',name:'Dabigatran etexilato',subgroup:'Profarmaco di un inibitore diretto IIa',targets:['F2']},...PLATELET_BATCH.drugs,...GASTRIC_TARGET_DRUGS,...RENAL_LOOP_BATCH.drugs,...KATP_BATCH.drugs,...INCRETIN_BATCH.drugs,...INSULIN_BATCH.drugs,...THYROID_SYNTHESIS_BATCH.drugs,...THYROID_REPLACEMENT_BATCH.drugs,...BETA_LACTAM_BATCH.drugs,...SOLIFENACIN_BATCH.drugs,...VIBEGRON_BATCH.drugs,...MIRABEGRON_BATCH.drugs,...PONESIMOD_BATCH.drugs,...OZANIMOD_BATCH.drugs,...SIPONIMOD_BATCH.drugs,...S1P_BATCH.drugs,...AXON_BATCH.drugs,...LEMS_BATCH.drugs,...ACHE_BATCH.drugs,...NMJ_BATCH.drugs,...NEURO_DRUG_BATCH.drugs,...RESPIRATORY_BATCH.drugs,...ELI_CLINICAL_BATCH.drugs.filter(d=>d.targets.length||['semaglutide','tirzepatide'].includes(d.id))].filter(d=>!drugs.some(old=>old.id===d.id))];
  drugs=structuredClone(drugs);
  for(const d of drugs)if(['apixaban','fondaparinux','rivaroxaban'].includes(d.id))d.targets=[...new Set([...(d.targets||[]),'F10'])];
  expandIncretinSummaries({drugs});
  expandCoxSummary({drugs});
  expandGastricSummary({drugs});
  if(drugs.some(d=>d.id==='dabigatran'))expandThrombinSummary({drugs});
  if(drugs.some(d=>d.id==='clopidogrel'))expandPlateletSummary({drugs});
  const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const state={query:"",viewer:null};
  const searchNorm=value=>String(value||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/β/g,'beta').replace(/α/g,'alfa').replace(/[-_\s]/g,'');
  const known=new Map(RECEPTORS.map(x=>[x.id,x]));
  const targets=[...new Set(drugs.flatMap(d=>d.targets||[]))];
  const matches=id=>drugs.filter(d=>(d.targets||[]).includes(id)||(ADDITIONAL_TARGETS[id]?.metabolizes||[]).includes(d.id));
  const drugLinks=id=> {
    const list=matches(id);
    return list.length?list.map(d=>`<a href="#/drug/${encodeURIComponent(d.id)}" class="rx-drug"><strong>${esc(d.name)}</strong><small>${esc(d.subgroup)}</small><span>↗</span></a>`).join(""):"<p class='rx-muted'>Non sono ancora disponibili collegamenti revisionati con farmaci nella selezione didattica attuale.</p>";
  };
  function listHTML(){
 const q=searchNorm(state.query).trim();
 const xs=[...RECEPTORS,...Object.values(ADDITIONAL_TARGETS)].filter(x=>searchNorm(x.id+" "+x.name+" "+(x.coupling||x.kind)+" "+(x.organ||x.tissue)).includes(q));
 return xs.length?xs.map(x=>`<a class="rx-result" href="#/receptors/${encodeURIComponent(x.id)}"><span class="rx-gene">${esc(x.id)}</span><span><strong>${esc(x.name)}</strong><small>${esc(x.coupling||x.kind)} · ${esc(x.organ||x.tissue)}</small></span><span class="rx-pdb">${x.pdb?'PDB '+x.pdb+' ↗':'Scheda teorica ↗'}</span></a>`).join(""):"<p class='rx-muted'>Nessun bersaglio trovato nella selezione curata.</p>";
}

  function index(){
    return `<div class="rx-wrap"><header class="rx-heading"><span class="eyebrow">ELIX · Strutture e fisiologia</span><h1>Recettori e bersagli</h1><p>Un'unica scheda per struttura atomica 3D, fisiologia, segnalazione e farmaci che interagiscono con il bersaglio.</p></header>
      <p class="rx-summary"><strong>${RECEPTORS.length} modelli PDB · ${Object.keys(ADDITIONAL_TARGETS).length} altri bersagli approfonditi</strong><span>Primo nucleo editoriale. Il catalogo dei recettori non è ancora esaustivo.</span></p>
      <label class="rx-search">Cerca per nome, gene o via di segnalazione<input id="rx-search" type="search" value="${esc(state.query)}" placeholder="β₂, ADRB1, Gq, muscolatura…" autocomplete="off"></label>
      ${betaGallery()}${solGallery()}${vibGallery()}${mirGallery()}${ponGallery()}${ozaGallery()}${sipGallery()}${s1pGallery()}${axonGallery()}${lemsGallery()}${acheGallery()}${nmjGallery()}${neuroGallery()}${airwayGallery()}
      <div class="rx-results" id="rx-results">${listHTML()}</div>
      <section class="rx-secondary"><h2>Altri bersagli del catalogo didattico</h2><p>Non tutti i bersagli sono recettori: qui compaiono anche enzimi, canali e trasportatori. Le schede incomplete non mostrano modelli 3D attribuiti per analogia.</p><div class="rx-cloud">${targets.filter(id=>!known.has(id)&&!ADDITIONAL_TARGETS[id]).map(id=>`<a href="#/receptors/${encodeURIComponent(id)}">${esc(id)}</a>`).join("")}</div></section>
      </div>`;
  }
  function extraDetail(item,topic){
 if(item.id==='CHRM3'&&topic==='solifenacina')item={...item,tissue:'Detrusore vescicale · segnale colinergico e antagonismo muscarinico',signal:['Acetilcolina','Recettore M₃','Contrazione del detrusore','Antagonismo competitivo','Risposta colinergica attenuata'],mechanism:'L’acetilcolina favorisce la contrazione del detrusore attraverso i recettori muscarinici, soprattutto M₃. La solifenacina ne antagonizza competitivamente il segnale: bloccare un recettore non significa distruggerlo né attivare la via β₃.',insight:'La preferenza per M₃ non limita l’azione alla vescica e non elimina gli effetti antimuscarinici. Il RCP richiama secchezza orale, stipsi, visione offuscata e ritenzione urinaria; il carico anticolinergico complessivo richiede attenzione.',chapter:'vescica-autonomo',source:'https://medicines.ie/medicines/vesitirim-10-mg-film-coated-tablet~A0000331/spc',reference:'Vesitirim 10 mg, Irlanda · RCP §§ 4.3–4.8 e 5.1 · testo dicembre 2022, pagina aggiornata 25/09/2026'};
 return `<div class="rx-wrap"><a href="#/receptors" class="rx-back">← Recettori e bersagli</a><header class="rx-heading"><span class="eyebrow">${esc(item.kind)} · ${esc(item.id)}</span><h1>${esc(item.name)}</h1><p>${esc(item.tissue)}</p></header>${item.id==='CD3_TCELL'?'<p><a class="rx-primary" href="#/lab/t1d-stages">Esplora CD3, stadi ed endpoint →</a></p>':''}${item.id==='GABAB'?'<elix-oxybate></elix-oxybate>':''}${['ACHE','KV_PRESYNAPTIC'].includes(item.id)?'<p><a class="rx-primary" href="#/lab/cholinergic-evidence">Confronta ipidacrina, piridostigmina e amifampridina →</a></p>':''}${item.id==='SLC6A2'?'<elix-atomoxetine></elix-atomoxetine>':''}${item.id==='CYP2D6'?'<p><a class="rx-primary" href="#/lab/atomoxetine-net">Atomoxetina: confronta bersaglio e metabolismo →</a></p>':''}${item.id==='RAS_ON'?'<elix-ras></elix-ras>':''}${item.id==='SLC5A2'?'<p><a class="rx-primary" href="#/lab/metformin-organs">Confronta con metformina: eliminare il farmaco non è eliminare glucosio →</a></p><elix-sglt2></elix-sglt2>':''}${['PCSK9','PCSK9_MRNA'].includes(item.id)?'<elix-pcsk9></elix-pcsk9>':''}${['HMGCR','NPC1L1'].includes(item.id)?'<elix-cholesterol></elix-cholesterol>':''}${item.id==='ADRB3'?beta3Topics(topic)+(topic==='vibegron'?renderVibLab():renderMirLab(item.id)):''}${item.id==='CHRM3'?muscarinicTopics(topic)+(topic==='solifenacina'?renderSolLab():renderAirwayLab(item.id)):renderAirwayLab(item.id)}${renderBetaLab(item.id)}${renderNeuroLab(item.id)}${['ADORA1','SCN5A','KCNH2','HCN4'].includes(item.id)?'<p><a class="rx-primary" href="#/lab/cardiac-excitability">Confronta nodo, conduzione e recupero →</a></p>':''}${['MME','NPR1'].includes(item.id)?'<p><a class="rx-primary" href="#/lab/natriuretic-balance">Confronta peptide, degradazione e AT1 →</a></p>':''}${item.id==='GUCY1A1'?'<p><a class="rx-primary" href="#/cinema/NITRATE_CGMP">Segui produzione e rimozione del cGMP →</a></p>':''}${item.id==='ACE'?'<p><a class="rx-primary" href="#/cinema/RAAS_KININS">Confronta ACE, AT1 e bradichinina →</a></p>':''}${['NAV_NEURONAL','SV2A'].includes(item.id)?'<p><a class="rx-primary" href="#/cinema/NEURONAL_EXCITABILITY">Confronta canale e vescicola →</a></p>':''}${item.id==='HSV_DNA_POL'?'<p><a class="rx-primary" href="#/cinema/HERPES_ACTIVATION">Segui attivazione e replicazione →</a></p>':''}${['CYP51_FUNGAL','FKS_FUNGAL'].includes(item.id)?'<p><a class="rx-primary" href="#/cinema/FUNGAL_BARRIERS">Confronta membrana e parete →</a></p>':''}${['PTGS1','PTGS2'].includes(item.id)?'<p><a class="rx-primary" href="#/cinema/COX_PROSTANOIDS">Confronta COX e prostanoidi →</a></p>':''}${item.id==='F10'?'<elix-factor-xa></elix-factor-xa>':''}${['F2','F10'].includes(item.id)?'<p><a class="rx-primary" href="#/cinema/THROMBIN">Segui trombina e fibrina →</a></p>':''}${['P2RY1','P2RY12'].includes(item.id)?'<p><a class="rx-primary" href="#/cinema/PLATELET_ADP">Confronta ADP e tre antiaggreganti →</a></p>':''}${['HRH2','ATP4A'].includes(item.id)?'<p><a class="rx-primary" href="#/cinema/GASTRIC_ACID">Confronta recettore e pompa →</a></p>':''}${item.id==='SLC12A1'?'<p><a class="rx-primary" href="#/cinema/SLC12A1">Segui gli ioni nel nefrone →</a></p>':''}${item.id==='KATP_BETA'?'<p><a class="rx-primary" href="#/cinema/KATP_BETA">Segui potassio, calcio e insulina →</a></p>':''}${item.id==='GLP1R'?'<p><a class="rx-primary" href="#/cinema/GLP1R">Esplora glucosio e secrezione →</a></p>':''}${item.id==='INSR'?'<p><a class="rx-primary" href="#/cinema/INSR">Guarda il segnale insulinico →</a></p><p><a class="rx-primary" href="#/lab/insulin-formulations">Confronta deposito, riciclo e recettore →</a></p>':''}${item.id==='TPO'?'<p><a class="rx-primary" href="#/lab/thyroid-synthesis">Esplora sintesi, riserva e conversione →</a></p>':''}${item.id==='NACHR_MUSCLE'?'<p><a class="rx-primary" href="#/cinema/NACHR_MUSCLE">Nuovo cinema: acetilcolina e rocuronio →</a></p>':''}${renderNMJLab(item.id)}${renderACHELab(item.id)}${renderLEMSLab(item.id)}${renderAxonLab(item.id)}${item.id==='S1PR1'?s1pTopics(topic)+(topic==='ponesimod'?renderPonLab():renderS1PLab(item.id)):renderS1PLab(item.id)}${renderSipLab(item.id)}${renderOzaLab(item.id)}<div class="rx-two"><section class="rx-panel"><h2>Funzione e farmacologia</h2><p class="rx-theory">${esc(item.mechanism)}</p><h3>Perché è importante</h3><p>${esc(item.insight)}</p>${item.source?`<p class="rx-source"><a href="${esc(item.source)}" target="_blank" rel="noopener noreferrer">${esc(item.reference)} ↗</a></p>`:""}</section><section class="rx-panel"><h2>Struttura tridimensionale</h2><div class="rx-missing-structure"><strong>Modello atomico non ancora associato</strong><p>Non assegniamo strutture per semplice somiglianza. Servono identificatore PDB, stato conformazionale e fonte bibliografica verificati.</p><a href="https://www.rcsb.org/" target="_blank" rel="noopener noreferrer">Cerca nel Protein Data Bank ↗</a></div></section></div><section class="rx-panel"><div class="rx-panel-head"><h2>Via fisiologica e farmacologica</h2><a class="rx-primary" href="#/textbook/${encodeURIComponent(item.chapter)}">Capitolo collegato →</a></div><div class="rx-cascade">${item.signal.map((step,i)=>`<span><small>${String(i+1).padStart(2,"0")}</small>${esc(step)}</span>`).join("<b aria-hidden='true'>→</b>")}</div><p class="rx-muted">Schema meccanicistico didattico; non equivale a dinamica molecolare sperimentale o a una previsione clinica.</p></section><section class="rx-panel"><h2>${item.metabolizes?"Farmaci collegati al metabolismo (non ligandi del recettore)":"Farmaci collegati al bersaglio"}</h2><div class="rx-drugs">${drugLinks(item.id)}</div></section></div>`;
}
  function detail(id,topic){
    const x=known.get(id);
    if(!x){
      if(ADDITIONAL_TARGETS[id])return extraDetail(ADDITIONAL_TARGETS[id],topic);
      if(!targets.includes(id))return `<div class="rx-wrap"><a href="#/receptors" class="rx-back">← Recettori</a><h1>Bersaglio non catalogato</h1></div>`;
      return `<div class="rx-wrap"><a href="#/receptors" class="rx-back">← Recettori</a><h1>${esc(id)}</h1><p>Questo bersaglio compare tra le annotazioni farmacologiche, ma non ha ancora una monografia scientifica e una struttura PDB collegata e verificata.</p><section class="rx-panel"><h2>Farmaci collegati</h2><div class="rx-drugs">${drugLinks(id)}</div></section></div>`;
    }
    const open=state.viewer===id;
    return `<div class="rx-wrap"><a href="#/receptors" class="rx-back">← Tutti i recettori</a>
      <header class="rx-heading"><span class="eyebrow">${esc(x.id)} · GPCR</span><h1>${esc(x.name)}</h1><p>${esc(x.organ)}</p><div class="rx-tags"><span>${esc(x.coupling)}</span><span>PDB ${x.pdb} verificato</span></div></header>
      ${['ADRB1','ADRB2'].includes(id)?`<section class="rx-panel"><h2>Stesso cAMP, tessuti diversi</h2><p>${id==='ADRB1'?'Nel cardiomiocita PKA coordina più componenti del ciclo del calcio, sostenendo contrazione e recupero. Nel nodo, inoltre, cAMP può modulare direttamente HCN. Preferenza β1 non significa esclusività cardiaca né assenza di interazioni con β2.':'Nella muscolatura liscia bronchiale la via Gs–cAMP–PKA favorisce il rilassamento attraverso più effettori. L’antagonismo di β2 riduce quel sostegno: non è agonismo costrittore. La broncodilatazione non documenta il controllo dell’infiammazione.'}</p><a class="rx-primary" href="#/lab/beta-selectivity">Confronta cuore e bronchi →</a> · <a href="#/textbook/beta-adrenergici">Capitolo sulla selettività →</a> · <a href="./data/beta-selectivity-reading.json">Fonti e limiti</a></section>`:''}
      ${renderAirwayLab(id)}
      ${id==='AGTR1'?'<section class="rx-panel"><h2>Ligando presente, recettore bloccato</h2><p>Losartan antagonizza AT1 senza inibire direttamente ACE. Il confronto con gli ACE-inibitori separa produzione del ligando, risposta recettoriale e degradazione della bradichinina. La persistenza della via AT2 non dimostra superiorità clinica universale.</p><a class="rx-primary" href="#/cinema/RAAS_KININS">Confronta ACE e AT1 →</a> · <a href="#/textbook/ipertensione">Capitolo sul RAAS →</a> · <a href="./data/raas-kinins-reading.json">Fonti e limiti</a></section>':''}
      <div class="rx-two">
      <section class="rx-panel"><div class="rx-panel-head"><h2>Struttura sperimentale 3D</h2><span>PDB ${x.pdb}</span></div>
      ${open?`<iframe class="rx-molstar" loading="lazy" title="Viewer 3D del recettore ${esc(x.id)}" src="https://molstar.org/viewer/?pdb=${x.pdb}&amp;hide-controls=1" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`:`<div class="rx-viewer-poster"><span>3D</span><strong>${esc(x.name)}</strong><p>Il modello viene caricato solo quando lo apri.</p><button type="button" data-rx="viewer" data-id="${x.id}">Carica struttura 3D ↗</button></div>`}
      <p>${esc(x.pdbDesc)}</p><p class="rx-muted">${esc(x.pdbCaution)}</p><div class="rx-actions"><a href="https://www.rcsb.org/structure/${x.pdb}" target="_blank" rel="noopener noreferrer">Scheda PDB ↗</a><a href="https://www.rcsb.org/3d-view/${x.pdb}" target="_blank" rel="noopener noreferrer">Viewer alternativo ↗</a>${open?`<button type="button" data-rx="viewer" data-id="${x.id}">Chiudi viewer</button>`:""}</div><p class="rx-source">Fonte primaria: <a href="${esc(x.paper)}" target="_blank" rel="noopener noreferrer">${esc(x.citation)} ↗</a></p></section>
      <section class="rx-panel"><h2>Fisiologia e farmacodinamica</h2><p class="rx-theory">${esc(x.theory)}</p><dl><dt>Ligando endogeno</dt><dd>${esc(x.ligand)}</dd><dt>Accoppiamento</dt><dd>${esc(x.coupling)}</dd><dt>Tessuti</dt><dd>${esc(x.organ)}</dd></dl></section>
      </div>
      <section class="rx-panel"><div class="rx-panel-head"><h2>Via di segnalazione</h2><a class="rx-primary" href="#/cinema/${x.id}">Apri Cinema cellulare →</a></div><div class="rx-cascade">${x.cascade.map((step,i)=>`<span><small>${String(i+1).padStart(2,"0")}</small>${esc(step)}</span>`).join("<b aria-hidden='true'>→</b>")}</div><p class="rx-muted">Percorso canonico semplificato. Le strutture PDB sono dati sperimentali; il movimento illustrato nel Cinema non è una dinamica molecolare misurata.</p></section>
      <section class="rx-panel"><div class="rx-panel-head"><h2>Farmaci che agiscono sul bersaglio</h2><a href="#/atlas">Catalogo Farmaci ↗</a></div><p class="rx-muted">${matches(id).length} collegamenti nel sottoinsieme di schede didattiche curate. L'elenco non è completo.</p><div class="rx-drugs">${drugLinks(id)}</div></section></div>`;
  }
  document.addEventListener("click",e=>{
    const el=e.target.closest("[data-rx]");if(!el)return;
    if(el.dataset.rx==="viewer"){e.preventDefault();state.viewer=state.viewer===el.dataset.id?null:el.dataset.id;refresh();}
  });
  document.addEventListener("input",e=>{
    if(e.target?.id!=="rx-search")return;
    state.query=e.target.value;const el=document.getElementById("rx-results");if(el)el.innerHTML=listHTML();
  });
  return {route:(p,id,topic)=>p!=="receptors"?null:id?detail(id,topic):index(),all:[...RECEPTORS,...Object.values(ADDITIONAL_TARGETS)],search(query){const q=searchNorm(query).trim();if(!q)return [];return [...RECEPTORS,...Object.values(ADDITIONAL_TARGETS)].filter(x=>searchNorm(x.id+' '+x.name+' '+(x.kind||x.coupling)).includes(q)).slice(0,5).map(x=>({type:'Bersaglio',name:x.name,sub:x.id+' · '+(x.kind||x.coupling),link:'#/receptors/'+x.id,ic:'target'}));}};
}
