import {MONO_SOURCES} from './elix-monobactam-batch.js';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const MONO_PAIRS={aztreonam:{label:'Aztreonam',inhibitor:'Avibactam',ids:['CHEMBL158','CHEMBL1689063']},meropenem:{label:'Meropenem',inhibitor:'Vaborbactam',ids:['CHEMBL127','CHEMBL3317857']}};
export const MONO_ENZYMES={none:'Nessuno dei due',kpc:'Solo KPC',ndm:'Solo NDM',both:'KPC + NDM'};
export function monoState(pair,enzymes,protectedDrug){
 if(!MONO_PAIRS[pair]||!MONO_ENZYMES[enzymes]||typeof protectedDrug!=='boolean')throw new Error('Unknown monobactam state');
 const kpc=enzymes==='kpc'||enzymes==='both',ndm=enzymes==='ndm'||enzymes==='both';
 const kpcBlocked=kpc&&protectedDrug,ndmHydrolysis=ndm&&pair==='meropenem';
 const hydrolysed=kpc&&!kpcBlocked||ndmHydrolysis;
 const reasons=[];
 if(kpc)reasons.push(kpcBlocked?'KPC inibita dal componente associato.':'KPC può idrolizzare l’antibiotico.');
 if(ndm)reasons.push(pair==='aztreonam'?'NDM resta attiva, ma aztreonam è generalmente stabile alla sua idrolisi.':'NDM resta attiva e può idrolizzare meropenem.');
 if(!kpc&&!ndm)reasons.push('KPC e NDM assenti dal modello; altri meccanismi non sono esclusi.');
 return{kpc,ndm,kpcBlocked,ndmHydrolysis,hydrolysed,reason:reasons.join(' '),result:hydrolysed?'Resta una via di idrolisi':'Nessuna idrolisi dai due enzimi nel modello'};
}
export function monoDiagram(pair,enzymes,protectedDrug,step){
 if(!Number.isInteger(step)||step<0||step>2)throw new Error('Unknown step');
 const s=monoState(pair,enzymes,protectedDrug),p=MONO_PAIRS[pair];
 const enzyme=(x,name,present,blocked)=>`<g opacity="${present?1:.35}"><rect class="mono-protein" x="${x}" y="105" width="120" height="68" rx="18"/><text x="${x+60}" y="132" text-anchor="middle">${name}</text><text x="${x+60}" y="155" text-anchor="middle">${!present?'Assente':step>0&&blocked?'Inibita':'Attiva'}</text>${step>0&&blocked?`<path class="mono-block" d="M${x+12} 112l96 53"/>`:''}</g>`;
 return `<svg viewBox="0 0 340 350" role="img" aria-label="${esc(p.label+'; '+MONO_ENZYMES[enzymes]+'; '+(step===2?s.result:step===1?'interazione con gli enzimi':'componenti del confronto'))}"><text x="170" y="25" text-anchor="middle">${esc(p.label)}</text><circle class="mono-drug ${step===1?'mono-moving':''}" cx="170" cy="60" r="12"/>${enzyme(25,'KPC · classe A',s.kpc,s.kpcBlocked)}${enzyme(195,'NDM · classe B',s.ndm,false)}${step>0?`<text x="170" y="204" text-anchor="middle">${protectedDrug?esc(p.inhibitor)+' presente':'Senza inibitore'}</text>`:''}<path class="mono-arrow ${step===2&&s.hydrolysed?'mono-interrupted':''}" d="M170 220v49m-7-10 7 10 7-10"/>${step===2&&s.hydrolysed?'<path class="mono-block" d="M154 241h32"/>':''}<rect class="mono-protein" x="105" y="279" width="130" height="44" rx="10"/><text x="170" y="306" text-anchor="middle">PBP · bersaglio</text><text x="170" y="344" text-anchor="middle">Schema del periplasma</text></svg>`;
}
export const renderMonobactam=()=>'<elix-monobactam></elix-monobactam>';
if(typeof customElements!=='undefined'&&!customElements.get('elix-monobactam'))customElements.define('elix-monobactam',class extends HTMLElement{
 connectedCallback(){
  this.pair='aztreonam';this.enzymes='both';this.protectedDrug=false;this.step=0;this.timer=null;
  this.innerHTML=`<section class="mono-lab" aria-label="Confronto KPC e NDM"><span class="eyebrow">Nuovo laboratorio · due enzimi insieme</span><h2>Un inibitore. Quale protezione?</h2><p>Confronta due associazioni reali. Cambia gli enzimi presenti, aggiungi il rispettivo inibitore e segui l’antibiotico verso la PBP.</p><div class="mono-controls" role="group" aria-label="Antibiotico">${Object.entries(MONO_PAIRS).map(([id,p])=>`<button type="button" data-mono-pair="${id}">${p.label} ± ${p.inhibitor.toLowerCase()}</button>`).join('')}</div><div class="mono-controls" role="group" aria-label="Enzimi presenti">${Object.entries(MONO_ENZYMES).map(([id,label])=>`<button type="button" data-mono-enzymes="${id}">${label}</button>`).join('')}</div><button class="mono-toggle" type="button" data-mono-action="toggle" aria-pressed="false"></button><div class="mono-layout"><div class="mono-diagram" data-mono-diagram></div><div><h3 data-mono-heading></h3><p data-mono-explanation></p><p class="mono-result" data-mono-result role="status" aria-live="polite"></p><p>La protezione enzimatica non dimostra sensibilità dell’isolato: accesso, efflusso, PBP e altri enzimi restano da valutare.</p></div></div><div class="mono-controls" role="group" aria-label="Passaggi animati"><button type="button" data-mono-action="play">Anima</button><button type="button" data-mono-action="previous">Indietro</button><button type="button" data-mono-action="next">Avanti</button><button type="button" data-mono-action="reset">Ricomincia</button><span data-mono-status></span></div><div class="mono-quiz"><h3>Con KPC + NDM, perché cambia il risultato fra le due associazioni?</h3><div class="mono-controls"><button type="button" data-mono-answer="wrong">Avibactam blocca anche NDM</button><button type="button" data-mono-answer="right">Cambia la stabilità dell’antibiotico</button></div><p data-mono-feedback role="status"></p></div><div class="mono-links" data-mono-links></div><p><a href="#/textbook/antibiotici-beta-lattamici">Leggi il ragionamento nel capitolo della parete →</a></p><details><summary>Fonti e limiti</summary><p>Modello originale di KPC e NDM selezionate, senza varianti enzimatiche. L’inibizione è rappresentata come presente o assente: nessuna affinità, concentrazione, probabilità o efficacia clinica calcolata. Forme e tempi sono simbolici. Le coppie rappresentate non autorizzano sostituzioni fra medicinali. Sintesi didattica; revisione clinica indipendente aperta.</p>${MONO_SOURCES.slice(0,3).map(s=>`<p><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.product)} ↗</a></p>`).join('')}<a href="./data/monobactam-reading.json">Intervalli e conflitti delle fonti →</a></details></section>`;
  this.onclick=e=>{const b=e.target.closest('button');if(!b||!this.contains(b))return;
   if(b.dataset.monoPair||b.dataset.monoEnzymes||b.dataset.monoAction==='toggle'){this.stop();if(b.dataset.monoPair)this.pair=b.dataset.monoPair;if(b.dataset.monoEnzymes)this.enzymes=b.dataset.monoEnzymes;if(b.dataset.monoAction==='toggle')this.protectedDrug=!this.protectedDrug;this.step=0;this.querySelector('[data-mono-feedback]').textContent='';}
   if(b.dataset.monoAction==='next'){this.stop();this.step=Math.min(2,this.step+1);}
   if(b.dataset.monoAction==='previous'){this.stop();this.step=Math.max(0,this.step-1);}
   if(b.dataset.monoAction==='reset'){this.stop();this.step=0;}
   if(b.dataset.monoAction==='play'){if(this.timer)this.stop();else{if(this.step===2)this.step=0;this.timer=setInterval(()=>{this.step++;if(this.step===2)this.stop();this.draw();},1400);}}
   if(b.dataset.monoAnswer)this.querySelector('[data-mono-feedback]').textContent=(b.dataset.monoAnswer==='right'?'Esatto. ':'Rivedi il confronto. ')+'Nessuno dei due inibitori blocca NDM. Aztreonam ne evita generalmente l’idrolisi; meropenem rimane un substrato. Inibire KPC ha quindi conseguenze differenti.';
   this.draw();
  };
  this.onVisibility=()=>{if(document.hidden)this.stop();};document.addEventListener('visibilitychange',this.onVisibility);this.draw();
 }
 draw(){const p=MONO_PAIRS[this.pair],s=monoState(this.pair,this.enzymes,this.protectedDrug);
  for(const b of this.querySelectorAll('[data-mono-pair]'))b.setAttribute('aria-pressed',String(b.dataset.monoPair===this.pair));
  for(const b of this.querySelectorAll('[data-mono-enzymes]'))b.setAttribute('aria-pressed',String(b.dataset.monoEnzymes===this.enzymes));
  const toggle=this.querySelector('[data-mono-action="toggle"]');toggle.textContent=(this.protectedDrug?'Rimuovi ':'Aggiungi ')+p.inhibitor.toLowerCase();toggle.setAttribute('aria-pressed',String(this.protectedDrug));
  this.querySelector('[data-mono-diagram]').innerHTML=monoDiagram(this.pair,this.enzymes,this.protectedDrug,this.step);
  this.querySelector('[data-mono-heading]').textContent=['1. Identifica componenti ed enzimi','2. Distingui enzima e substrato','3. Segui il risultato'][this.step];
  this.querySelector('[data-mono-explanation]').textContent=this.step===0?p.label+(this.protectedDrug?' con '+p.inhibitor.toLowerCase():' senza inibitore')+'. '+MONO_ENZYMES[this.enzymes]+'. Prevedi se rimane una via di idrolisi.':s.reason;
  this.querySelector('[data-mono-result]').textContent=this.step===2?s.result:'';
  this.querySelector('[data-mono-status]').textContent=(this.step+1)+' / 3';
  this.querySelector('[data-mono-action="next"]').disabled=this.step===2;this.querySelector('[data-mono-action="previous"]').disabled=this.step===0;
  this.querySelector('[data-mono-action="play"]').textContent=this.timer?'Pausa':'Anima';
  this.querySelector('[data-mono-links]').innerHTML=p.ids.map((id,i)=>`<a href="#/molecule/${id}">${i?p.inhibitor:p.label}: scheda e fonti →</a>`).join('');
 }
 stop(){clearInterval(this.timer);this.timer=null;const b=this.querySelector('[data-mono-action="play"]');if(b)b.textContent='Anima';}
 disconnectedCallback(){this.stop();this.onclick=null;document.removeEventListener('visibilitychange',this.onVisibility);}
});
