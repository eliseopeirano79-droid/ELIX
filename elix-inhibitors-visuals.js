/* Original qualitative model; the selected obstacle is isolated to explain causality. */
export const INHIBITOR_OBSTACLES={
 susceptible:{label:'Enzima inibibile',description:'Una β-lattamasi capace di idrolizzare il farmaco, sensibile all’inibitore scelto.',without:'La β-lattamasi apre l’anello del farmaco prima che raggiunga la PBP.',with:'L’inibitore neutralizza l’enzima nel modello; il β-lattamico può raggiungere e bloccare una PBP sensibile.'},
 insensitive:{label:'Enzima non inibibile',description:'La β-lattamasi idrolizza il farmaco ma non è bloccata da questo inibitore.',without:'Il farmaco viene idrolizzato; la PBP resta disponibile.',with:'Aggiungere l’inibitore non basta: l’enzima continua a inattivare il farmaco.'},
 target:{label:'PBP modificata',description:'Il farmaco arriva integro, ma il bersaglio lo riconosce meno efficacemente.',without:'La PBP meno sensibile mantiene la funzione nel modello.',with:'Neutralizzare una β-lattamasi non ripristina il riconoscimento della PBP modificata.'},
 access:{label:'Accesso ridotto',description:'Una barriera all’ingresso limita la quantità di antibiotico che raggiunge il bersaglio.',without:'L’ostacolo è lungo il percorso: il farmaco non raggiunge efficacemente la PBP.',with:'L’inibitore non apre la barriera né garantisce l’esposizione al bersaglio.'}
};
export function inhibitorState(obstacle,enabled,step){
 const protectedDrug=obstacle==='susceptible'&&enabled;
 return {protectedDrug,enzyme:obstacle==='susceptible'||obstacle==='insensitive',enzymeBlocked:protectedDrug&&step>=2,hydrolyzed:(obstacle==='insensitive'||(obstacle==='susceptible'&&!enabled))&&step>=2,bound:protectedDrug&&step===3,altered:obstacle==='target',barrier:obstacle==='access',finished:step===3};
}
const stage=`<svg viewBox="0 0 640 310" role="img" aria-label="Antibiotico e inibitore: percorso qualitativo">
 <path class="bi-track" d="M65 170H560"/><text x="30" y="38">Antibiotico</text><text x="270" y="38">Ostacolo</text><text x="485" y="38">Bersaglio</text>
 <g class="bi-enzyme"><rect x="255" y="124" width="128" height="84" rx="24"/><text x="319" y="171" text-anchor="middle">Enzima</text></g>
 <g class="bi-barrier"><path d="M305 90V250M330 90V250"/><text x="317" y="280" text-anchor="middle">Barriera</text></g>
 <g class="bi-pbp"><path d="M485 118H515L535 143L555 118H585V220H485Z"/><text x="535" y="190" text-anchor="middle">PBP</text></g>
 <g class="bi-antibiotic"><path class="bi-ring" d="M-14-14H14V14H-14Z"/><path class="bi-open" d="M-14-14H14V14M-14-14V14H0"/></g>
 <g class="bi-inhibitor"><path d="M0-15L16 13H-16Z"/></g>
 <path class="bi-block" d="M370 112L394 136M394 112L370 136"/>
 <text class="bi-binding" x="535" y="255" text-anchor="middle">PBP bloccata</text>
 </svg>`;
export const renderInhibitorLab=()=>'<elix-inhibitor-lab></elix-inhibitor-lab>';
if(typeof customElements!=='undefined'&&!customElements.get('elix-inhibitor-lab'))customElements.define('elix-inhibitor-lab',class extends HTMLElement{
 connectedCallback(){
  this.obstacle='susceptible';this.enabled=false;this.step=0;this.timer=null;
  this.innerHTML=`<section class="bi-lab" aria-label="Laboratorio degli inibitori delle beta-lattamasi"><span class="eyebrow">Sperimenta · cambia una condizione</span><h2>Quando proteggere il farmaco serve?</h2><p>Scegli un ostacolo, aggiungi o togli l’inibitore e confronta lo stesso percorso. Nel modello ogni ostacolo viene isolato dagli altri.</p><div class="bi-options" role="group" aria-label="Ostacolo alla risposta">${Object.entries(INHIBITOR_OBSTACLES).map(([id,s])=>`<button type="button" data-bi-obstacle="${id}" aria-pressed="${id==='susceptible'}">${s.label}</button>`).join('')}</div><p data-bi-description></p><button type="button" data-bi="inhibitor" aria-pressed="false">Aggiungi l’inibitore</button><div class="bi-stage">${stage}</div><div class="bi-legend"><span>□ Antibiotico β-lattamico</span><span>△ Inibitore</span><span>× β-lattamasi neutralizzata nel modello</span></div><div class="bi-status" role="status"><strong data-bi-counter></strong><p data-bi-text></p></div><div class="bi-controls"><button type="button" data-bi="play" aria-pressed="false">Riproduci</button><button type="button" data-bi="next">Passaggio successivo →</button><button type="button" data-bi="reset">Ricomincia</button></div><div class="bi-question"><h3>Quale problema stai correggendo?</h3><p>L’inibitore della β-lattamasi rende automaticamente sensibile una PBP modificata?</p><button type="button" data-bi-answer="yes">Sì, basta proteggere il farmaco</button><button type="button" data-bi-answer="no">No, il bersaglio resta diverso</button><p data-bi-feedback role="status"></p></div><div class="bi-links"><a href="#/molecule/CHEMBL702">Piperacillina →</a><a href="#/molecule/CHEMBL404">Tazobactam →</a><a href="#/molecule/CHEMBL777">Acido clavulanico →</a><a href="#/molecule/CHEMBL1082">Amoxicillina →</a><a href="#/textbook/antibiotici-beta-lattamici">Leggi associazioni e resistenza →</a></div><details><summary>Limiti del modello e fonti</summary><p>Disegno originale e qualitativo: simboli, tempi e quantità non sono una struttura atomica o una simulazione PK/PD. L’enzima «inibibile» è un’ipotesi esplicita, non qualsiasi β-lattamasi. Il modello non confronta la potenza di inibitori diversi e non predice antibiogramma o risposta clinica. Nella realtà più meccanismi possono coesistere; contano anche esposizione, quantità di enzima e sede dell’infezione.</p><a href="./data/inhibitors-reading.json">Fonti e perimetro della lettura →</a></details></section>`;
  this.onClick=e=>{const b=e.target.closest('button');if(!b||!this.contains(b))return;
   if(b.dataset.biObstacle){this.stop();this.obstacle=b.dataset.biObstacle;this.step=0;}
   if(b.dataset.bi==='inhibitor'){this.stop();this.enabled=!this.enabled;this.step=0;}
   if(b.dataset.bi==='reset'){this.stop();this.step=0;}
   if(b.dataset.bi==='next'){this.stop();this.step=Math.min(3,this.step+1);}
   if(b.dataset.bi==='play'){if(this.timer)this.stop();else{if(this.step===3)this.step=0;this.timer=setInterval(()=>{this.step++;if(this.step>=3){this.step=3;this.stop();}this.update();},1600);}}
   if(b.dataset.biAnswer)this.querySelector('[data-bi-feedback]').textContent=b.dataset.biAnswer==='no'?'Esatto. Proteggere il farmaco e modificare il riconoscimento del bersaglio sono due problemi diversi.':'Prova lo scenario «PBP modificata» con e senza inibitore: proteggere il farmaco non cambia quel bersaglio.';
   this.update();
  };this.addEventListener('click',this.onClick);this.onVisibility=()=>{if(document.hidden){this.stop();this.update();}};document.addEventListener('visibilitychange',this.onVisibility);this.update();
 }
 stop(){clearInterval(this.timer);this.timer=null;}
 update(){
  const state=inhibitorState(this.obstacle,this.enabled,this.step),s=INHIBITOR_OBSTACLES[this.obstacle],el=this.querySelector('.bi-stage');
  for(const [k,v] of Object.entries(state))el.classList.toggle('is-'+k,v);
  el.dataset.step=this.step;el.dataset.obstacle=this.obstacle;el.classList.toggle('has-inhibitor',this.enabled);
  this.querySelector('.bi-pbp path').setAttribute('d',state.altered?'M485 118H515L520 153H555V118H585V220H485Z':'M485 118H515L535 143L555 118H585V220H485Z');
  const text=this.step===0?s.description:this.step===1?'Il farmaco si avvicina all’ostacolo. '+(this.enabled?'È presente anche l’inibitore.':'Non è presente un inibitore.'):this.step===2?(state.enzymeBlocked?'L’inibitore incontra un enzima che può neutralizzare.':state.hydrolyzed?'L’enzima apre l’anello del β-lattamico.':s.description):(this.enabled?s.with:s.without);
  this.querySelector('[data-bi-description]').textContent=s.description;this.querySelector('[data-bi-counter]').textContent=`${this.step+1} / 4 · ${this.enabled?'Con inibitore':'Senza inibitore'}`;this.querySelector('[data-bi-text]').textContent=text;el.querySelector('svg').setAttribute('aria-label',`${s.label}, passaggio ${this.step+1}. ${text}`);
  for(const b of this.querySelectorAll('[data-bi-obstacle]'))b.setAttribute('aria-pressed',String(b.dataset.biObstacle===this.obstacle));
  const toggle=this.querySelector('[data-bi="inhibitor"]');toggle.setAttribute('aria-pressed',String(this.enabled));toggle.textContent=this.enabled?'Rimuovi l’inibitore':'Aggiungi l’inibitore';
  const play=this.querySelector('[data-bi="play"]');play.textContent=this.timer?'Pausa':'Riproduci';play.setAttribute('aria-pressed',String(!!this.timer));this.querySelector('[data-bi="next"]').disabled=this.step===3;
 }
 disconnectedCallback(){this.stop();this.removeEventListener('click',this.onClick);document.removeEventListener('visibilitychange',this.onVisibility);}
});
