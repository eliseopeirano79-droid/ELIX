import {CEPH_PATHWAY_SOURCES} from './elix-ceph-pathways-batch.js';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const PATHWAYS={
 host:{label:'Nell’organismo',title:'Cefuroxima axetil: cambia la molecola',drug:'CHEMBL1095930',source:'path-cefuroxime-uk',steps:['Compressa orale','Assorbimento e idrolisi','Cefuroxima nel sangue','Eliminazione renale'],scenarios:{
  normal:{label:'Percorso di base',notes:['La compressa contiene il profarmaco. La sua identità chimica è distinta dalla cefuroxima.','Mucosa intestinale e sangue idrolizzano il profarmaco e liberano cefuroxima.','La componente attiva circola e può raggiungere il sito di infezione: concentrazione plasmatica e azione sul batterio sono passaggi diversi.','Filtrazione glomerulare e secrezione tubulare eliminano cefuroxima. L’emivita del profilo si riferisce alla componente attiva.']},
  acidity:{label:'Acidità gastrica ridotta',notes:['Il percorso parte ancora dal profarmaco orale.','Farmaci che riducono l’acidità gastrica possono ridurre la biodisponibilità. Non assegniamo una percentuale all’effetto.','Una modifica dell’assorbimento può modificare l’esposizione. Non cambia l’identità della cefuroxima liberata.','Il problema di ingresso è distinto dalla clearance renale: non si compensano automaticamente.']}
 },question:'L’idrolisi di axetil e quella batterica dell’anello β-lattamico hanno lo stesso esito?',answers:['Sì, ogni idrolisi inattiva il farmaco','No, qui libera la componente attiva'],correct:1,explanation:'Conta quale legame viene trasformato: attivare il profarmaco e distruggere il β-lattame sono processi differenti.'},
 bacterium:{label:'Nel batterio',title:'Cefiderocol: cambia la via di accesso',drug:'CHEMBL3989974',source:'path-fetcroja-eu',steps:['Ferro extracellulare','Membrana esterna','Periplasma','PBP e parete'],scenarios:{
  normal:{label:'Percorso di base',notes:['La catena siderofora può legare ferro. Il disegno rappresenta un complesso concettuale, non una struttura molecolare.','I sistemi di captazione siderofora consentono il passaggio verso il periplasma; contribuisce anche la diffusione attraverso porine.','Il farmaco deve rimanere attivo nello spazio periplasmico. La stabilità verso molte β-lattamasi non vale per ogni variante.','Il riconoscimento delle PBP ostacola la costruzione del peptidoglicano. Non equivale a una previsione di guarigione.']},
  uptake:{label:'Captazione alterata',obstacle:1,notes:['Il legame al ferro non garantisce da solo l’ingresso.','Mutazioni delle proteine di trasporto o della loro regolazione possono compromettere la captazione siderofora.','Raggiungere il periplasma può diventare più difficile. Il modello non quantifica il trasporto residuo o il contributo delle porine.','Una PBP potenzialmente riconoscibile non basta se il farmaco non la raggiunge in condizioni utili.']},
  enzyme:{label:'β-lattamasi capace di idrolisi',obstacle:2,notes:['L’accesso tramite ferro resta distinto dalla resistenza enzimatica.','Attraversare la membrana non dimostra che il farmaco resterà attivo.','Alcune β-lattamasi possono idrolizzare cefiderocol: non tutte le varianti sono neutralizzate dalla sua struttura.','L’antibiotico idrolizzato non conserva automaticamente l’attività sulle PBP. Non dedurre sensibilità dal solo nome dell’enzima.']},
  target:{label:'PBP modificata',obstacle:3,notes:['Il percorso di ingresso può essere conservato.','Un trasporto funzionante non verifica il bersaglio.','La presenza nel periplasma è necessaria, ma non sufficiente.','PBP mutate o acquisite possono contribuire alla resistenza. Una strategia di ingresso innovativa non elimina questo ostacolo.']}
 },question:'Una buona captazione del ferro esclude la resistenza a cefiderocol?',answers:['No, possono cambiare enzimi e PBP','Sì, il trasporto supera ogni ostacolo'],correct:0,explanation:'Ingresso, stabilità e bersaglio sono tre verifiche separate. Inoltre, sensibilità in vitro e risultati clinici non coincidono.'}
};
export function pathwayState(mode,scenario,step){
 const path=PATHWAYS[mode],caseData=path?.scenarios[scenario];
 if(!caseData||!Number.isInteger(step)||step<0||step>3)throw new RangeError('Invalid pathway state');
 return {title:path.title,label:path.steps[step],note:caseData.notes[step],obstacleReached:caseData.obstacle!==undefined&&step>=caseData.obstacle,obstacle:caseData.obstacle??null,drug:path.drug};
}
export function pathwayDiagram(mode,scenario,step){
 const state=pathwayState(mode,scenario,step),bacterial=mode==='bacterium';
 const x=[60,170,290,400][step];
 const barrier=bacterial?'<rect x="147" y="18" width="44" height="104" rx="8" class="path-membrane"/><path d="M169 39v57" class="path-channel"/>':'<rect x="146" y="18" width="46" height="104" rx="8" class="path-membrane"/>';
 const warning=state.obstacleReached?`<g class="path-obstacle"><circle cx="${[60,170,290,400][state.obstacle]}" cy="70" r="24"/><path d="M${[60,170,290,400][state.obstacle]} 58v15m0 7v2"/></g>`:'';
 const target=bacterial?'<path d="M390 38h22v20h-13v24h13v20h-22" class="path-target"/>':'<path d="M397 35C362 29 362 110 397 105C424 100 391 82 391 70C391 58 424 40 397 35Z" class="path-target"/>';
 return `<svg class="pathway-diagram" viewBox="0 0 460 140" role="img" aria-label="${esc(state.label+'. '+state.note)}"><path d="M35 70H422" class="path-track"/>${barrier}${target}${warning}<g class="path-cargo" style="transform:translate(${x}px,70px)"><circle r="15"/>${bacterial?'<circle cx="18" cy="-15" r="8" class="path-iron"/>':step<2?'<path d="M-7 0H7M0-7V7"/>':'<path d="m-7 0 5 5 9-10"/>'}</g>${[60,170,290,400].map((px,i)=>`<text x="${px}" y="130" text-anchor="middle">${i+1}</text>`).join('')}</svg>`;
}
export const renderCephPathways=()=>'<elix-ceph-pathways></elix-ceph-pathways>';
if(typeof customElements!=='undefined'&&!customElements.get('elix-ceph-pathways'))customElements.define('elix-ceph-pathways',class extends HTMLElement{
 connectedCallback(){
  this.mode='host';this.scenario='normal';this.step=0;this.timer=null;
  this.innerHTML=`<section class="ceph-pathways" aria-label="Due ingressi da distinguere"><span class="eyebrow">Dall’assorbimento al bersaglio</span><h2>Due ingressi da distinguere.</h2><p>Un profarmaco attraversa l’organismo; una cefalosporina siderofora sfrutta l’ingresso nel batterio. Esplora i passaggi e introduci un ostacolo.</p><div class="pathway-modes" role="group" aria-label="Percorso">${Object.entries(PATHWAYS).map(([id,p])=>`<button type="button" data-path-mode="${id}" aria-pressed="${id==='host'}">${esc(p.label)}</button>`).join('')}</div><h3 data-path-title></h3><div class="pathway-scenarios" role="group" aria-label="Condizione da esplorare" data-path-scenarios></div><div class="pathway-layout"><div data-path-diagram></div><div><ol class="pathway-steps" data-path-steps aria-label="Passaggi"></ol><p class="pathway-note" data-path-note role="status"></p></div></div><div class="pathway-controls" role="group" aria-label="Controlli del percorso"><button type="button" data-path-action="play">Anima</button><button type="button" data-path-action="previous">Indietro</button><button type="button" data-path-action="next">Avanti</button><button type="button" data-path-action="reset">Ricomincia</button><span data-path-status></span></div><div class="pathway-quiz"><h3 data-path-question></h3><div data-path-answers></div><p data-path-feedback role="status"></p></div><p class="pathway-links" data-path-links></p><details><summary>Come leggere questo modello</summary><p>Schema originale qualitativo. La posizione del simbolo indica il passaggio studiato: non è una misura di concentrazione, velocità, affinità o quota di batteri eliminati. Il segnale arancione indica un possibile ostacolo, senza quantificare l’attività residua. Il controllo manuale offre tutti i contenuti senza animazione.</p><p>Cefiderocol: attività microbiologica e beneficio clinico restano distinti. Il RCP segnala maggiore mortalità in uno studio, di causa non stabilita; la guida IDSA pone limiti specifici nelle infezioni invasive da Acinetobacter resistente ai carbapenemi.</p><a href="./data/ceph-pathways-reading.json">Fonti, intervalli e limiti →</a></details></section>`;
  this.onclick=e=>{
   const mode=e.target.closest('[data-path-mode]');if(mode&&this.contains(mode)){this.stop();this.mode=mode.dataset.pathMode;this.scenario='normal';this.step=0;this.drawMode();return;}
   const scenario=e.target.closest('[data-path-scenario]');if(scenario&&this.contains(scenario)){this.stop();this.scenario=scenario.dataset.pathScenario;this.step=0;this.drawSteps();this.clearFeedback();return;}
   const action=e.target.closest('[data-path-action]');if(action&&this.contains(action)){
    const key=action.dataset.pathAction;
    if(key==='play'){if(this.timer)this.stop();else{if(this.step===3)this.step=0;this.timer=setInterval(()=>{this.step++;this.drawSteps();if(this.step===3)this.stop();},1400);}}
    else{this.stop();this.step=key==='previous'?Math.max(0,this.step-1):key==='next'?Math.min(3,this.step+1):0;if(key==='reset')this.clearFeedback();}
    this.drawSteps();
   }
   const answer=e.target.closest('[data-path-answer]');if(answer&&this.contains(answer)){const p=PATHWAYS[this.mode];this.querySelector('[data-path-feedback]').textContent=(Number(answer.dataset.pathAnswer)===p.correct?'Esatto. ':'Rivedi il percorso. ')+p.explanation;}
  };this.drawMode();
 }
 clearFeedback(){this.querySelector('[data-path-feedback]').textContent='';}
 drawMode(){
  const p=PATHWAYS[this.mode];for(const b of this.querySelectorAll('[data-path-mode]'))b.setAttribute('aria-pressed',String(b.dataset.pathMode===this.mode));
  this.querySelector('[data-path-title]').textContent=p.title;
  this.querySelector('[data-path-scenarios]').innerHTML=Object.entries(p.scenarios).map(([id,s])=>`<button type="button" data-path-scenario="${id}" aria-pressed="${id===this.scenario}">${esc(s.label)}</button>`).join('');
  this.querySelector('[data-path-question]').textContent=p.question;this.querySelector('[data-path-answers]').innerHTML=p.answers.map((a,i)=>`<button type="button" data-path-answer="${i}">${esc(a)}</button>`).join('');
  const source=CEPH_PATHWAY_SOURCES.find(s=>s.id===p.source);this.querySelector('[data-path-links]').innerHTML=`<a href="#/molecule/${p.drug}">Scheda e profilo PK →</a><a href="#/textbook/antibiotici-beta-lattamici">Capitolo della parete →</a><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">Fonte di prodotto ↗</a>`;
  this.clearFeedback();this.drawSteps();
 }
 drawSteps(){
  const s=pathwayState(this.mode,this.scenario,this.step),p=PATHWAYS[this.mode];
  for(const b of this.querySelectorAll('[data-path-scenario]'))b.setAttribute('aria-pressed',String(b.dataset.pathScenario===this.scenario));
  const holder=this.querySelector('[data-path-diagram]'),sceneKey=this.mode+':'+this.scenario;
  const markup=pathwayDiagram(this.mode,this.scenario,this.step);
  if(this.sceneKey!==sceneKey||!holder.firstElementChild){holder.innerHTML=markup;this.sceneKey=sceneKey;}
  else{
   const template=document.createElement('template');template.innerHTML=markup;const next=template.content.firstElementChild,svg=holder.firstElementChild,cargo=svg.querySelector('.path-cargo');
   svg.setAttribute('aria-label',next.getAttribute('aria-label'));cargo.style.transform=next.querySelector('.path-cargo').style.transform;cargo.innerHTML=next.querySelector('.path-cargo').innerHTML;
   svg.querySelector('.path-obstacle')?.remove();const warning=next.querySelector('.path-obstacle');if(warning)svg.insertBefore(warning,cargo);
  }
  this.querySelector('[data-path-steps]').innerHTML=p.steps.map((label,i)=>`<li ${i===this.step?'aria-current="step"':''}><span>${i+1}</span>${esc(label)}</li>`).join('');
  this.querySelector('[data-path-note]').textContent=s.note;this.querySelector('[data-path-status]').textContent='Passaggio '+(this.step+1)+' di 4';
  this.querySelector('[data-path-action="previous"]').disabled=this.step===0;this.querySelector('[data-path-action="next"]').disabled=this.step===3;this.querySelector('[data-path-action="play"]').textContent=this.timer?'Pausa':'Anima';
 }
 stop(){clearInterval(this.timer);this.timer=null;const b=this.querySelector('[data-path-action="play"]');if(b)b.textContent='Anima';}
 disconnectedCallback(){this.stop();this.onclick=null;}
});
