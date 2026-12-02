/* Original qualitative model. Steps are conceptual locations, not time or dose. */
export const THYROID_DRUGS=Object.freeze({reference:'Senza antitiroideo',methimazole:'Metimazolo / tiamazolo',carbimazole:'Carbimazolo',ptu:'Propiltiouracile (PTU)'});
export const THYROID_CAUSES=Object.freeze({synthesis:'Produzione aumentata',destructive:'Rilascio da danno tiroideo'});
export function thyroidSynthesis(drug,cause,step){
 if(!Object.hasOwn(THYROID_DRUGS,drug)||!Object.hasOwn(THYROID_CAUSES,cause)||!Number.isInteger(step)||step<0||step>3)throw new RangeError('Percorso non valido');
 const treated=drug!=='reference',destructive=cause==='destructive';
 const titles=['Prima del bersaglio','La nuova sintesi','La riserva già formata','La conversione nei tessuti'];
 const descriptions=[
  drug==='carbimazole'?'Il carbimazolo è un profarmaco: la sua conversione produce metimazolo (tiamazolo). Identità iniziale e specie attiva restano distinte.':treated?'Questo percorso parte dalla forma attiva del farmaco. Il disegno non simula assorbimento, concentrazioni o arrivo alla tiroide.':'Il riferimento mostra il percorso dell’ormone senza un antitiroideo; non rappresenta una persona sana né una raccomandazione terapeutica.',
  treated?'La TPO è un enzima: favorisce iodazione e accoppiamento sulla tireoglobulina. La tionamide frena la nuova sintesi; non è un antagonista del recettore nucleare TR.':'La tireoperossidasi contribuisce a costruire T4 e T3 sulla tireoglobulina. Il trasporto dello ioduro nella cellula è un passaggio precedente e distinto.',
  destructive?'Nel processo distruttivo, il danno libera materiale ormonale già presente. Frenare la nuova sintesi non elimina la causa di questo rilascio: la tirotoxicità non equivale sempre a iperproduzione.':'La riserva colloidale contiene ormone già formato nella tireoglobulina. Può ancora alimentare il rilascio dopo l’inibizione della sintesi: produzione nuova e disponibilità immediata non coincidono.',
  drug==='ptu'?'PTU riduce anche la conversione periferica di T4 in T3. Non la rappresentiamo come azzerata. Questo effetto non cancella le riserve e non stabilisce superiorità clinica.':'Parte della T4 viene convertita in T3 nei tessuti. Qui l’inibizione periferica caratteristica del PTU non è evidenziata: la mappa distingue la sintesi nella tiroide dalla trasformazione dopo il rilascio.'
 ];
 return {drug,cause,step,title:titles[step],description:descriptions[step],prodrug:drug==='carbimazole',tpoInhibited:treated,storesPersist:true,releaseCause:destructive?'Danno → rilascio':'Riserva → rilascio',conversionReduced:drug==='ptu',causalSynthesisTarget:treated&&!destructive};
}
const symbols=[
 '<svg viewBox="0 0 160 90" aria-hidden="true"><path class="ts-form" d="M22 30h32v32H22z"/><path class="ts-line" d="M65 46h30m-10-8 10 8-10 8"/><circle class="ts-active" cx="127" cy="46" r="18"/></svg>',
 '<svg viewBox="0 0 160 90" aria-hidden="true"><ellipse class="ts-follicle" cx="80" cy="45" rx="65" ry="34"/><path class="ts-active" d="M62 15h36v22H62z"/><path class="ts-line" d="M80 42v30m-8-10 8 10 8-10"/><path class="ts-block" d="M49 40h62"/></svg>',
 '<svg viewBox="0 0 160 90" aria-hidden="true"><ellipse class="ts-follicle" cx="80" cy="45" rx="65" ry="34"/><path class="ts-line" d="M40 43h80"/><circle class="ts-store" cx="42" cy="43" r="8"/><circle class="ts-store" cx="67" cy="43" r="8"/><circle class="ts-store" cx="92" cy="43" r="8"/><circle class="ts-store" cx="117" cy="43" r="8"/></svg>',
 '<svg viewBox="0 0 160 90" aria-hidden="true"><rect class="ts-form" x="18" y="23" width="40" height="42" rx="7"/><path class="ts-line" d="M65 46h30m-10-8 10 8-10 8"/><circle class="ts-active" cx="128" cy="46" r="18"/><text x="38" y="49">T4</text><text x="128" y="50">T3</text></svg>'
];
export const renderThyroidSynthesis=()=>'<elix-thyroid-synthesis></elix-thyroid-synthesis>';
if(typeof customElements!=='undefined'&&!customElements.get('elix-thyroid-synthesis'))customElements.define('elix-thyroid-synthesis',class extends HTMLElement{
 connectedCallback(){
  this.drug='reference';this.cause='synthesis';this.step=0;this.timer=null;
  this.innerHTML=`<section class="ts-lab"><a href="#/home">← Panoramica</a><span class="eyebrow">Laboratorio · antitiroidei</span><h1>Frenare la sintesi.<br>Capire ciò che resta.</h1><p class="ts-intro">Cambia farmaco e origine dell’eccesso ormonale. Segui quattro passaggi per distinguere il bersaglio, la riserva e la conversione di T4 in T3.</p>
  <div class="ts-selectors"><label>Farmaco<select data-ts-drug>${Object.entries(THYROID_DRUGS).map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select></label><label>Origine dell’eccesso<select data-ts-cause>${Object.entries(THYROID_CAUSES).map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select></label></div>
  <p class="ts-cause" data-ts-context></p>
  <div class="ts-map" role="group" aria-label="Quattro sedi del percorso">${['Forma attiva','TPO · sintesi','Colloide · riserva','Tessuti · conversione'].map((l,i)=>`<button class="ts-node" data-ts-node="${i}" aria-pressed="false"><span class="ts-index">${i+1} / ${l}</span>${symbols[i]}<strong data-ts-state="${i}"></strong><span class="ts-flow" aria-hidden="true"></span></button>`).join('')}</div>
  <p class="ts-legend">Simboli originali: le perle unite indicano materiale ormonale nella tireoglobulina; non molecole libere nel colloide. I passaggi non misurano il tempo.</p>
  <div class="ts-controls"><button data-ts-back>Indietro</button><button data-ts-next>Avanti</button><button data-ts-play aria-pressed="false">Anima il percorso</button><button data-ts-reset>Ricomincia</button></div>
  <section class="ts-caption" role="status" aria-live="polite" aria-atomic="true"><span data-ts-number></span><h2 data-ts-title></h2><p data-ts-description></p></section><p class="ts-conclusion" data-ts-conclusion></p>
  <section class="ts-question"><h2>Se la sintesi si riduce, la riserva scompare subito?</h2><div class="ts-controls"><button data-ts-answer="no">No, può ancora fornire ormone</button><button data-ts-answer="yes">Sì, viene inattivata</button></div><p data-ts-feedback role="status"></p></section>
  <p class="ts-limit">Modello qualitativo: nessuna dose, scala temporale, concentrazione o efficacia clinica calcolata. La riduzione della conversione da parte del PTU non è una proposta di terapia della tiroidite. Situazioni miste, feedback e variabilità individuale non sono simulati.</p>
  <section class="ts-links"><h2>Collega il percorso alle schede</h2><a href="#/molecule/CHEMBL1515">Metimazolo / tiamazolo →</a><a href="#/molecule/CHEMBL508102">Carbimazolo →</a><a href="#/molecule/CHEMBL1518">Propiltiouracile: scheda e PK →</a><a href="#/receptors/TPO">TPO: l’enzima della sintesi →</a><a href="#/receptors/THR">TR: il recettore del segnale →</a><a href="#/textbook/terapia-tiroidea">Approfondisci la terapia tiroidea →</a></section>
  <details class="ts-sources"><summary>Fonti e limiti</summary><p>Katzung, IX edizione italiana 2014 (originale XII 2012), PDF 793–794 / pagine 773–774; corso Farmaco I 2025–26, PDF 815: intervalli già letti, riletti e controllati nelle figure. La slide riprende Katzung 2009, quindi non è una conferma indipendente. Nessuna figura originale riprodotta.</p><p>Confronto selettivo del 02/12/2026: <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b0c23a2c-b250-4c0d-9b2a-c1483faa2ca0" target="_blank" rel="noopener noreferrer">PTU, label USA</a>; <a href="https://www.medicines.org.uk/emc/product/12111/smpc" target="_blank" rel="noopener noreferrer">Carbimazolo, SmPC UK</a>; <a href="https://www.thyroid.org/thyroiditis/" target="_blank" rel="noopener noreferrer">ATA, informazione sulla tiroidite</a>. Sintesi didattica, non revisione clinica indipendente.</p><a href="./data/thyroid-synthesis-reading.json" target="_blank" rel="noopener noreferrer">Registro di lettura e lacune ↗</a></details></section>`;
  for(const key of ['drug','cause'])this.querySelector(`[data-ts-${key}]`).onchange=e=>{this.stop();this[key]=e.target.value;this.step=0;this.querySelector('[data-ts-feedback]').textContent='';this.draw();};
  this.querySelectorAll('[data-ts-node]').forEach(b=>b.onclick=()=>{this.stop();this.step=Number(b.dataset.tsNode);this.draw();});
  this.querySelector('[data-ts-back]').onclick=()=>{this.stop();this.step=Math.max(0,this.step-1);this.draw();};
  this.querySelector('[data-ts-next]').onclick=()=>{this.stop();this.step=Math.min(3,this.step+1);this.draw();};
  this.querySelector('[data-ts-reset]').onclick=()=>{this.stop();this.step=0;this.draw();};
  this.querySelector('[data-ts-play]').onclick=()=>{if(this.timer!==null){this.stop();return;}if(this.step===3)this.step=0;this.timer=setInterval(()=>{this.step++;this.draw();if(this.step===3)this.stop();},2400);this.draw();};
  this.querySelectorAll('[data-ts-answer]').forEach(b=>b.onclick=()=>{this.querySelector('[data-ts-feedback]').textContent=b.dataset.tsAnswer==='no'?'Esatto: ridurre la produzione non inattiva ciò che era già formato. Torna al passaggio 3 e cambia l’origine dell’eccesso.':'La TPO partecipa alla nuova sintesi. La riserva già formata resta disponibile: rivedi il passaggio 3.';});
  this.onVisibility=()=>{if(document.hidden)this.stop();};document.addEventListener('visibilitychange',this.onVisibility);this.draw();
 }
 draw(){
  const s=thyroidSynthesis(this.drug,this.cause,this.step);
  this.querySelector('[data-ts-node="0"] svg').outerHTML=s.prodrug?symbols[0]:'<svg viewBox="0 0 160 90" aria-hidden="true"><circle class="'+(this.drug==='reference'?'ts-follicle':'ts-active')+'" cx="80" cy="46" r="22"/></svg>';
  this.dataset.playing=String(this.timer!==null);this.dataset.inhibited=String(s.tpoInhibited);
  const values=[s.prodrug?'Carbimazolo → metimazolo':this.drug==='reference'?'Riferimento senza farmaco':'Forma attiva',s.tpoInhibited?'Nuova sintesi frenata':'Nuova sintesi',s.releaseCause+' · riserva presente',s.conversionReduced?'T4 → T3 ridotta, non azzerata':'T4 → T3'];
  this.querySelectorAll('[data-ts-state]').forEach((el,i)=>el.textContent=values[i]);
  this.querySelectorAll('[data-ts-node]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===this.step)));
  this.querySelector('[data-ts-number]').textContent=`Passaggio ${this.step+1} di 4 · ${THYROID_DRUGS[this.drug]}`;
  this.querySelector('[data-ts-title]').textContent=s.title;this.querySelector('[data-ts-description]').textContent=s.description;
  this.querySelector('[data-ts-context]').textContent=this.cause==='synthesis'?'Iperproduzione: per esempio Graves o noduli autonomi. La nuova sintesi è parte del processo che alimenta l’eccesso.':'Processo distruttivo: il danno alla ghiandola libera la riserva. Questo esempio non rappresenta tutte le forme di tiroidite.';
  this.querySelector('[data-ts-conclusion]').textContent=this.cause==='destructive'?'Il punto decisivo è la causa: bloccare la fabbrica non ripara una perdita dal deposito.':s.tpoInhibited?'Il bersaglio è coerente con la produzione aumentata, ma l’ormone già formato resta: l’effetto non è uno svuotamento istantaneo.':'Scegli una tionamide per vedere che cosa cambia e che cosa rimane.';
  this.querySelector('[data-ts-back]').disabled=this.step===0;this.querySelector('[data-ts-next]').disabled=this.step===3;
  const b=this.querySelector('[data-ts-play]');b.textContent=this.timer!==null?'Pausa':'Anima il percorso';b.setAttribute('aria-pressed',String(this.timer!==null));
 }
 stop(){if(this.timer!==null){clearInterval(this.timer);this.timer=null;}this.dataset.playing='false';const b=this.querySelector('[data-ts-play]');if(b){b.textContent='Anima il percorso';b.setAttribute('aria-pressed','false');}}
 disconnectedCallback(){this.stop();document.removeEventListener('visibilitychange',this.onVisibility);}
});
