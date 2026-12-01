import {renderInhibitorRoles} from './elix-inhibitor-roles.js';
import {renderMonobactam} from './elix-monobactam.js';
import {renderCarbapenem} from './elix-carbapenem.js';
import {renderCephSafety} from './elix-ceph-safety.js';
import {renderCephPathways} from './elix-ceph-pathways.js';
import {renderCephComparison} from './elix-cephalosporins-visuals.js';
import {renderInhibitorLab} from './elix-inhibitors-visuals.js';
import {renderPenicillinComparison} from './elix-penicillins-visuals.js';
/* Original, qualitative teaching model. No experimental structure or patient prediction. */
export const WALL_SCENARIOS = {
 synthesis: {label:'Sintesi della parete', title:'La PBP collega i peptidi', steps:['Due catene di glicano portano brevi catene peptidiche.','La transpeptidasi riconosce il substrato peptidico.','La reazione crea un legame tra peptidi di catene vicine.','Il collegamento contribuisce alla rete del peptidoglicano.'], outcome:'Collegamento formato', quiz:'Il substrato è il peptide della parete; il bersaglio del β-lattamico è la PBP.'},
 blockade: {label:'β-lattamico', title:'Il farmaco occupa il sito catalitico', steps:['Una PBP sensibile incontra il β-lattamico.','Il farmaco raggiunge il sito catalitico della transpeptidasi.','Si forma un complesso acil-enzima che ostacola la transpeptidazione.','In questo sito il nuovo collegamento non si forma: la costruzione della parete è compromessa.'], outcome:'Nuovo collegamento impedito', quiz:'Il β-lattamico acila la PBP. Non taglia direttamente i legami già presenti nella parete.'},
 enzyme: {label:'β-lattamasi', title:'Il farmaco viene inattivato prima del bersaglio', steps:['Sono presenti una PBP sensibile e una β-lattamasi capace di idrolizzare questo farmaco.','La β-lattamasi intercetta il β-lattamico.','L’idrolisi apre l’anello e riduce la capacità del farmaco di inibire la PBP.','La PBP resta funzionante e può formare il collegamento.'], outcome:'Farmaco inattivato · PBP disponibile', quiz:'La β-lattamasi agisce sul farmaco. Lo spettro di idrolisi varia: non tutte le β-lattamasi inattivano tutti i β-lattamici.'},
 altered: {label:'PBP modificata', title:'Cambia il riconoscimento del bersaglio', steps:['Una PBP con ridotta affinità per il β-lattamico mantiene la funzione enzimatica.','Il farmaco arriva vicino al sito catalitico.','L’interazione è sfavorita: nel modello la PBP non viene inibita.','La transpeptidazione può proseguire nonostante la presenza del farmaco.'], outcome:'Bersaglio meno sensibile · legame formato', quiz:'Qui cambia il bersaglio, non il farmaco. È diverso dall’idrolisi mediata da β-lattamasi.'}
};
const links=`<a href="#/molecule/CHEMBL174">Ampicillina →</a><a href="#/molecule/CHEMBL1435">Cefazolina →</a><a href="#/molecule/CHEMBL127">Meropenem →</a>`;
export function betaGallery(){return `<section class="bl-gallery"><span class="eyebrow">Nuovo laboratorio · antibiotici</span><h2>Un bersaglio, due vie di resistenza.</h2><p>Segui il farmaco fino alla PBP e confronta l’inattivazione enzimatica con il cambiamento del bersaglio.</p><a class="eli-button" href="#/receptors/PBP_BACTERIAL">Esplora la parete batterica →</a></section>`;}
export function renderBetaLab(id){return id==='PBP_BACTERIAL'?'<p><a href="#/lab/joint-exposure">Due esposizioni e probabilità congiunta →</a> · <a href="#/lab/inhibitor-lifecycle">Legame covalente e reversibilità →</a></p>'+renderInhibitorRoles()+renderMonobactam()+renderCarbapenem()+renderCephSafety()+renderCephComparison()+renderCephPathways()+renderInhibitorLab()+renderPenicillinComparison()+'<elix-beta-lactam-lab></elix-beta-lactam-lab>':'';}
export function wallState(mode,step){return {crosslink:step===3&&mode!=='blockade',bound:mode==='blockade'&&step>=2,hydrolyzed:mode==='enzyme'&&step>=2,altered:mode==='altered',drug:mode!=='synthesis'};}
function scene(){return `<svg viewBox="0 0 680 350" role="img" aria-label="Modello qualitativo della transpeptidazione e dell’interazione con un β-lattamico">
 <text x="24" y="27" class="bl-zone">PEPTIDOGLICANO · SCHEMA INGRANDITO</text>
 <path class="bl-glycan" d="M80 94H600M80 256H600"/>
 ${[94,256].map(y=>[105,185,265,345,425,505,585].map((x,i)=>`<${i%2?'rect':'circle'} ${i%2?`x="${x-14}" y="${y-14}" width="28" height="28" rx="4"`:`cx="${x}" cy="${y}" r="15"`} class="bl-sugar bl-sugar-${i%2}"/>`).join('')).join('')}
 <path class="bl-peptide" d="M265 109v42h65M425 241v-42h-65"/>
 <text x="84" y="65">Catena di glicano</text><text x="82" y="296">Catena di glicano</text>
 <text x="453" y="177" class="bl-small">Peptidi da collegare</text>
 <g class="bl-pbp"><path d="M285 145Q276 111 315 117L345 145L375 117Q414 111 405 145L400 204Q349 241 290 204Z"/><text x="345" y="204" text-anchor="middle">PBP</text></g>
 <path class="bl-crosslink" d="M330 151l30 48"/>
 <path class="bl-acyl-bond" d="M345 144v32"/>
 <g class="bl-enzyme"><ellipse cx="127" cy="185" rx="78" ry="29"/><text x="127" y="191" text-anchor="middle">β-lattamasi</text></g>
 <g class="bl-drug"><path class="bl-ring" d="M-13-13h26v26h-26Z"/><path class="bl-open-ring" d="M-13-13h26v26M-13-13v26h14"/><path d="M13 0h15m-41 0h-13"/></g>
 <text x="24" y="333" class="bl-small">□ / ○ : zuccheri del glicano</text>
 </svg>`;}
if(typeof customElements!=='undefined'&&!customElements.get('elix-beta-lactam-lab')){
 customElements.define('elix-beta-lactam-lab',class extends HTMLElement{
  connectedCallback(){
   this.mode='synthesis';this.step=0;this.timer=null;
   this.innerHTML=`<section class="bl-lab" aria-label="Laboratorio della parete batterica"><div class="bl-heading"><span class="eyebrow">Guarda · confronta · verifica</span><h2>Come si interrompe la costruzione della parete?</h2><p>Scegli uno scenario, poi avanza un passaggio alla volta. Il modello segue una transpeptidasi della famiglia PBP.</p></div><div class="bl-modes" role="group" aria-label="Scenario">${Object.entries(WALL_SCENARIOS).map(([id,s])=>`<button type="button" data-bl-mode="${id}" aria-pressed="${id==='synthesis'}">${s.label}</button>`).join('')}</div><div class="bl-stage">${scene()}</div><div class="bl-legend"><span><i class="bl-dot pbp"></i>PBP: enzima bersaglio</span><span><i class="bl-dot drug"></i>β-lattamico</span><span><i class="bl-dot cross"></i>Nuovo legame tra peptidi</span></div><div class="bl-explanation" role="status" aria-live="polite"><span data-bl-counter></span><h3 data-bl-title></h3><p data-bl-explanation></p><strong data-bl-outcome></strong></div><div class="bl-controls"><button type="button" data-bl="play">Riproduci</button><button type="button" data-bl="next">Passaggio successivo →</button><button type="button" data-bl="reset">Ricomincia</button></div><div class="bl-check"><h3>Metti a fuoco la differenza</h3><p>Una β-lattamasi produce resistenza soprattutto agendo…</p><div class="bl-answers"><button type="button" data-bl-answer="drug">sul farmaco</button><button type="button" data-bl-answer="target">sulla sequenza della PBP</button></div><p data-bl-feedback role="status"></p></div><div class="bl-links"><h3>Dal meccanismo alle schede</h3>${links}<a href="#/textbook/antibiotici-beta-lattamici">Leggi il capitolo sulla parete →</a></div><details class="bl-limits"><summary>Che cosa semplifica il modello</summary><p>Disegno originale, senza struttura atomica sperimentale. Tempi, dimensioni e quantità sono illustrativi. Non tutte le PBP hanno la stessa funzione e non tutti i β-lattamici condividono sensibilità, penetrazione o stabilità alle β-lattamasi. Porine, efflusso e altri fattori possono coesistere: lo schema non predice l’antibiogramma né la risposta clinica.</p><p>Il blocco di un nuovo legame non rappresenta un’immediata rottura di tutta la parete. La morte batterica dipende dal contesto biologico.</p><a href="./data/beta-lactams-integrated-reading.json" target="_blank" rel="noopener">Fonti e limiti della revisione →</a></details></section>`;
   this.clickHandler=e=>{const b=e.target.closest('button');if(!b||!this.contains(b))return;
    if(b.dataset.blMode){this.stop();this.mode=b.dataset.blMode;this.step=0;this.update();}
    if(b.dataset.bl==='next'){this.stop();this.step=Math.min(3,this.step+1);this.update();}
    if(b.dataset.bl==='reset'){this.stop();this.step=0;this.update();}
    if(b.dataset.bl==='play'){if(this.timer)this.stop();else{if(this.step===3)this.step=0;this.timer=setInterval(()=>{this.step++;if(this.step>=3){this.step=3;this.stop();}this.update();},1800);}this.update();}
    if(b.dataset.blAnswer)this.querySelector('[data-bl-feedback]').textContent=b.dataset.blAnswer==='drug'?'Esatto: idrolizza il farmaco. Una PBP modificata è un diverso meccanismo di resistenza.':'Qui i due meccanismi sono diversi: la β-lattamasi idrolizza il farmaco; una PBP modificata cambia il bersaglio.';
   };
   this.addEventListener('click',this.clickHandler);this.visibilityHandler=()=>{if(document.hidden){this.stop();this.update();}};document.addEventListener('visibilitychange',this.visibilityHandler);this.update();
  }
  stop(){clearInterval(this.timer);this.timer=null;const b=this.querySelector('[data-bl="play"]');if(b){b.textContent='Riproduci';b.setAttribute('aria-pressed','false');}}
  update(){const s=WALL_SCENARIOS[this.mode],v=wallState(this.mode,this.step),stage=this.querySelector('.bl-stage');stage.dataset.mode=this.mode;stage.dataset.step=this.step;stage.querySelector('.bl-pbp path').setAttribute('d',v.altered?'M285 145Q276 111 315 117L325 155L360 155L375 117Q414 111 405 145L400 204Q349 241 290 204Z':'M285 145Q276 111 315 117L345 145L375 117Q414 111 405 145L400 204Q349 241 290 204Z');
   for(const [k,value] of Object.entries(v))stage.classList.toggle('is-'+k,value);
   this.querySelectorAll('[data-bl-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.blMode===this.mode)));
   this.querySelector('[data-bl-counter]').textContent=`${this.step+1} / 4 · ${s.label}`;this.querySelector('[data-bl-title]').textContent=s.title;
   this.querySelector('[data-bl-explanation]').textContent=s.steps[this.step];this.querySelector('[data-bl-outcome]').textContent=this.step===3?s.outcome:'';
   this.querySelector('[data-bl="next"]').disabled=this.step===3;const play=this.querySelector('[data-bl="play"]');play.textContent=this.timer?'Pausa':'Riproduci';play.setAttribute('aria-pressed',String(!!this.timer));
   stage.querySelector('svg').setAttribute('aria-label',`${s.label}, passaggio ${this.step+1}: ${s.steps[this.step]}`);
  }
  disconnectedCallback(){this.stop();this.removeEventListener('click',this.clickHandler);document.removeEventListener('visibilitychange',this.visibilityHandler);}
 });
}
