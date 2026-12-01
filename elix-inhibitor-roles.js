import {ROLE_SOURCES} from './elix-inhibitor-roles-batch.js';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const ROLE_PAIRS={
 sulbactam:{antibiotic:'Sulbactam',inhibitor:'Durlobactam',organism:'Complesso Acinetobacter baumannii-calcoaceticus',enzyme:'OXA-23 · classe D',pbp:'PBP1 / PBP3',ids:['CHEMBL403','CHEMBL4298137']},
 cefepime:{antibiotic:'Cefepime',inhibitor:'Enmetazobactam',organism:'Enterobacterales con ESBL CTX-M',enzyme:'CTX-M · classe A',pbp:'PBP',ids:['CHEMBL186','CHEMBL4458276']}
};
export const ROLE_COMPONENTS={antibiotic:'Solo antibiotico',inhibitor:'Solo inibitore',both:'Entrambi'};
export const ROLE_BARRIERS={enzyme:'Enzima contrastabile',mbl:'NDM · classe B',target:'Enzima + PBP modificata'};
export function roleState(pair,components,barrier){
 if(!ROLE_PAIRS[pair]||!ROLE_COMPONENTS[components]||!ROLE_BARRIERS[barrier])throw new Error('Unknown inhibitor-role state');
 const antibiotic=components!=='inhibitor',inhibitor=components!=='antibiotic';
 const enzymeBlocked=inhibitor&&barrier!=='mbl',hydrolysis=antibiotic&&!enzymeBlocked,alteredPBP=barrier==='target';
 const targetReached=antibiotic&&!hydrolysis,targetEngaged=targetReached&&!alteredPBP;
 let result=!antibiotic?'Manca il componente diretto alla parete':hydrolysis?'L’antibiotico resta esposto all’idrolisi':alteredPBP?'Enzima inibito; il bersaglio resta modificato':'Antibiotico protetto verso la PBP del modello';
 return{antibiotic,inhibitor,enzymeBlocked,hydrolysis,alteredPBP,targetReached,targetEngaged,result};
}
export function roleDiagram(pair,components,barrier,step){
 if(!Number.isInteger(step)||step<0||step>2)throw new Error('Unknown inhibitor-role step');
 const s=roleState(pair,components,barrier),p=ROLE_PAIRS[pair],enz=barrier==='mbl'?'NDM · classe B':p.enzyme;
 return `<svg viewBox="0 0 360 385" role="img" aria-label="${esc(p.antibiotic+' e '+p.inhibitor+': '+['componenti','interazione con la β-lattamasi',s.result][step])}"><text x="180" y="24" text-anchor="middle">DUE COMPONENTI, DUE BERSAGLI</text><g opacity="${s.antibiotic?1:.25}"><circle class="roles-antibiotic ${step===1?'roles-moving':''}" cx="86" cy="68" r="14"/><text x="86" y="104" text-anchor="middle">${p.antibiotic}</text></g><g opacity="${s.inhibitor?1:.25}"><path class="roles-inhibitor" d="M270 52l16 16-16 16-16-16Z"/><text x="270" y="104" text-anchor="middle">${p.inhibitor}</text></g><path class="roles-arrow" d="M86 116v118"/><path class="roles-arrow" d="M270 116v30"/><rect class="roles-protein" x="188" y="148" width="155" height="70" rx="16"/><text x="265" y="174" text-anchor="middle">${esc(enz)}</text><text x="265" y="199" text-anchor="middle">${step>0&&s.enzymeBlocked?'Inibita':'Attiva'}</text>${step>0&&s.enzymeBlocked?'<path class="roles-inhibition" d="M204 154l124 57"/>':''}${step>0&&s.hydrolysis?'<path class="roles-arrow roles-hydrolysis" d="M188 184H101"/><path class="roles-inhibition" d="M70 203l32 22m-32 0 32-22"/>':''}<text x="180" y="258" text-anchor="middle">BERSAGLIO DELLA PARETE</text><rect class="roles-protein" x="35" y="278" width="290" height="70" rx="${s.alteredPBP?2:24}"/><text x="180" y="305" text-anchor="middle">${p.pbp}${s.alteredPBP?' · modificata':''}</text><text x="180" y="330" text-anchor="middle">${step===2?(s.targetEngaged?'Interazione rappresentata':s.alteredPBP&&s.targetReached?'Protezione non sufficiente':'Nessuna interazione rappresentata'):'Attendi il passaggio al bersaglio'}</text>${step===2&&s.targetEngaged?'<circle class="roles-antibiotic roles-at-target" cx="86" cy="286" r="12"/>':''}<text x="180" y="376" text-anchor="middle">Schema qualitativo · non antibiogramma</text></svg>`;
}
export const renderInhibitorRoles=()=>'<elix-inhibitor-roles></elix-inhibitor-roles>';
if(typeof customElements!=='undefined'&&!customElements.get('elix-inhibitor-roles'))customElements.define('elix-inhibitor-roles',class extends HTMLElement{
 connectedCallback(){
  this.pair='sulbactam';this.components='both';this.barrier='enzyme';this.step=0;this.timer=null;
  this.innerHTML=`<section class="roles-lab" aria-label="Ruoli di antibiotico e inibitore"><span class="eyebrow">Laboratorio · chi colpisce la parete?</span><h2>Sulbactam: più di un inibitore.</h2><p>Rimuovi un componente e segui ciò che cambia. Poi modifica l’enzima o la PBP: proteggere il farmaco e riconoscere il bersaglio sono passaggi distinti.</p><div class="roles-controls" role="group" aria-label="Associazione e contesto">${Object.entries(ROLE_PAIRS).map(([id,p])=>`<button type="button" data-role-pair="${id}">${p.antibiotic} + ${p.inhibitor.toLowerCase()}</button>`).join('')}</div><p class="roles-context" data-role-context></p><div class="roles-controls" role="group" aria-label="Componenti presenti">${Object.entries(ROLE_COMPONENTS).map(([id,label])=>`<button type="button" data-role-components="${id}">${label}</button>`).join('')}</div><div class="roles-controls" role="group" aria-label="Ostacolo studiato">${Object.entries(ROLE_BARRIERS).map(([id,label])=>`<button type="button" data-role-barrier="${id}">${label}</button>`).join('')}</div><div class="roles-layout"><div class="roles-diagram" data-role-diagram></div><div><h3 data-role-heading></h3><p data-role-explanation></p><p class="roles-result" data-role-result role="status" aria-live="polite"></p><p>Queste coppie sono studiate in contesti microbiologici differenti. Il modello non le classifica per efficacia e non seleziona un trattamento.</p></div></div><div class="roles-controls" role="group" aria-label="Animazione del meccanismo"><button type="button" data-role-action="previous">Indietro</button><button type="button" data-role-action="next">Avanti</button><button type="button" data-role-action="play">Anima</button><button type="button" data-role-action="reset">Ricomincia</button><span data-role-status></span></div><div class="roles-quiz"><h3>Quale componente colpisce le PBP di Acinetobacter?</h3><div class="roles-controls"><button type="button" data-role-answer="right">Sulbactam</button><button type="button" data-role-answer="wrong">Durlobactam</button></div><p data-role-feedback role="status"></p></div><div class="roles-links" data-role-links></div><p><a href="#/textbook/antibiotici-beta-lattamici">Leggi ruoli, protezione ed esposizione →</a></p><details><summary>Fonti e limiti del modello</summary><p>Schema originale, senza strutture o figure delle fonti. Le forme e i tempi sono simbolici. Sono rappresentati esempi selezionati di idrolisi e di PBP modificata, non tutte le varianti, le permeabilità o le concentrazioni. Nessuna MIC o probabilità di risposta calcolata. La guida IDSA considera anche associazioni con carbapenemi nel CRAB: non sono riprodotte qui. Sintesi didattica, revisione clinica indipendente aperta.</p>${ROLE_SOURCES.map(s=>`<p><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.product)} ↗</a></p>`).join('')}<a href="./data/inhibitor-roles-reading.json">Intervalli letti e conflitti →</a></details></section>`;
  this.onclick=e=>{const b=e.target.closest('button');if(!b||!this.contains(b))return;
   if(b.dataset.rolePair||b.dataset.roleComponents||b.dataset.roleBarrier){this.stop();if(b.dataset.rolePair)this.pair=b.dataset.rolePair;if(b.dataset.roleComponents)this.components=b.dataset.roleComponents;if(b.dataset.roleBarrier)this.barrier=b.dataset.roleBarrier;this.step=0;this.querySelector('[data-role-feedback]').textContent='';}
   const action=b.dataset.roleAction;
   if(action==='next'){this.stop();this.step=Math.min(2,this.step+1);}
   if(action==='previous'){this.stop();this.step=Math.max(0,this.step-1);}
   if(action==='reset'){this.stop();this.step=0;}
   if(action==='play'){if(this.timer)this.stop();else{if(this.step===2)this.step=0;this.timer=setInterval(()=>{this.step++;if(this.step===2)this.stop();this.draw();},1400);}}
   if(b.dataset.roleAnswer)this.querySelector('[data-role-feedback]').textContent=(b.dataset.roleAnswer==='right'?'Esatto. ':'Rivedi i bersagli. ')+'Sulbactam interagisce con PBP1 e PBP3 di Acinetobacter. Durlobactam lo protegge da alcuni enzimi; da solo non sostituisce questa attività antibatterica.';
   this.draw();
  };
  this.onVisibility=()=>{if(document.hidden)this.stop();};document.addEventListener('visibilitychange',this.onVisibility);this.draw();
 }
 draw(){const p=ROLE_PAIRS[this.pair],s=roleState(this.pair,this.components,this.barrier);
  for(const key of ['Pair','Components','Barrier'])for(const b of this.querySelectorAll('[data-role-'+key.toLowerCase()+']'))b.setAttribute('aria-pressed',String(b.dataset['role'+key]===this[key.toLowerCase()]));
  this.querySelector('[data-role-context]').textContent='Contesto: '+p.organism+'. Enzima contrastabile scelto: '+p.enzyme+'.';
  this.querySelector('[data-role-diagram]').innerHTML=roleDiagram(this.pair,this.components,this.barrier,this.step);
  this.querySelector('[data-role-heading]').textContent=['1. Individua chi è presente','2. Osserva la β-lattamasi','3. Controlla la PBP'][this.step];
  this.querySelector('[data-role-explanation]').textContent=this.step===0?p.antibiotic+' è il componente diretto alla parete nel contesto scelto; '+p.inhibitor.toLowerCase()+' fornisce protezione enzimatica.':this.step===1?(s.enzymeBlocked?'Il componente protettivo contrasta l’enzima selezionato.':this.barrier==='mbl'?'NDM non è contrastata da questi inibitori.':'Senza il componente protettivo resta possibile l’idrolisi.'):(s.alteredPBP?'Una PBP con riconoscimento ridotto rimane un ostacolo anche se il farmaco è protetto.':'Raggiungere una PBP nel disegno non dimostra l’efficacia su un isolato reale.');
  this.querySelector('[data-role-result]').textContent=this.step===2?s.result:'';
  this.querySelector('[data-role-status]').textContent=(this.step+1)+' / 3';
  this.querySelector('[data-role-action="next"]').disabled=this.step===2;this.querySelector('[data-role-action="previous"]').disabled=this.step===0;
  this.querySelector('[data-role-action="play"]').textContent=this.timer?'Pausa':'Anima';
  this.querySelector('[data-role-links]').innerHTML=p.ids.map((id,i)=>`<a href="#/molecule/${id}">${i?p.inhibitor:p.antibiotic}: scheda e fonti →</a>`).join('');
 }
 stop(){clearInterval(this.timer);this.timer=null;const b=this.querySelector('[data-role-action="play"]');if(b)b.textContent='Anima';}
 disconnectedCallback(){this.stop();this.onclick=null;document.removeEventListener('visibilitychange',this.onVisibility);}
});
