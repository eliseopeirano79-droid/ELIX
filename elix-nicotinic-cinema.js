const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const NICOTINIC_STAGES=['Arrivo','Riconoscimento','Apertura','Corrente','Placca','Rimozione di ACh'];
const explanations={
 ach:[
  ['ACh raggiunge la placca','L’acetilcolina rilasciata dal motoneurone diffonde nella fessura sinaptica. Il recettore illustrato è quello del muscolo scheletrico adulto.'],
  ['Due siti, un canale','ACh si lega a due interfacce extracellulari del pentamero. Il riconoscimento del ligando e il passaggio degli ioni avvengono in regioni differenti della stessa proteina.'],
  ['Il legame favorisce l’apertura','Il legame di ACh favorisce gli stati aperti del canale. Qui ne fermiamo uno: nella realtà il recettore può alternare più conformazioni, con probabilità diverse.'],
  ['Una corrente cationica','In condizioni di riposo della fibra, Na⁺ entra e K⁺ esce attraverso il canale. Il bilancio di carica depolarizza la placca. Le frecce indicano direzioni, non quantità o velocità.'],
  ['Dalla placca alla fibra','La depolarizzazione locale può reclutare canali del sodio voltaggio-dipendenti vicini e avviare un potenziale d’azione se si raggiunge la soglia. Il recettore nicotinico e questi canali sono proteine diverse.'],
  ['Il segnale di ACh termina','L’acetilcolinesterasi idrolizza ACh nella fessura; il mediatore si dissocia anche dal recettore. La scena termina con un canale chiuso: non rappresenta tutte le transizioni o la desensibilizzazione.']
 ],
 block:[
  ['ACh incontra un antagonista','Nella fessura sono presenti acetilcolina e rocuronio. Il farmaco compete con il mediatore alla placca motrice: segui il destino di un singolo recettore illustrato.'],
  ['Competizione al sito di ACh','Rocuronio occupa un sito extracellulare per il ligando. La posizione evidenziata lo distingue dal poro ionico; non rappresenta un tappo inserito nel canale.'],
  ['Attivazione ostacolata','In questo stato selezionato il recettore occupato dall’antagonista resta chiuso. L’animazione non traduce il numero di molecole disegnate in percentuale di blocco del muscolo.'],
  ['Manca la corrente di questo canale','Il poro chiuso non conduce. La corrente complessiva della placca dipende da molti recettori: qui non viene calcolata e non è ricavabile da questa singola scena.'],
  ['Trasmissione ridotta','Il blocco non depolarizzante riduce la trasmissione neuromuscolare. La paralisi non produce di per sé analgesia o perdita di coscienza; la scena non predice la risposta di un paziente.'],
  ['Togliere ACh non toglie rocuronio','ACh viene idrolizzata; rocuronio non è un substrato di AChE e resta legato nello stato scelto. La sua dissociazione e il recupero del blocco hanno una storia distinta, non simulata qui.']
 ]
};
export function nicotinicState(pathway,step){
 if(!Object.hasOwn(explanations,pathway)||!Number.isInteger(step)||step<0||step>5)throw new RangeError('Percorso o passaggio non valido');
 return {pathway,step,open:pathway==='ach'&&step>=2&&step<=4,flux:pathway==='ach'&&step>=3&&step<=4,bound:step>=1&&step<=4,antagonistBound:pathway==='block'&&step>=1,cleared:step===5,title:explanations[pathway][step][0],text:explanations[pathway][step][1]};
}
function graphic(){return `<svg viewBox="0 0 720 460" role="img" aria-labelledby="nc-graphic-title nc-graphic-desc"><title id="nc-graphic-title">Recettore nicotinico nella membrana muscolare</title><desc id="nc-graphic-desc">Sezione schematica. I siti extracellulari per i ligandi sono separati dal poro ionico centrale. Lo stato e la spiegazione sono riportati sotto la figura.</desc>
 <defs><marker id="nc-arrow-na" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="#137a80"/></marker><marker id="nc-arrow-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="#9861c2"/></marker></defs>
 <rect class="nc-extra" width="720" height="240"/><rect class="nc-intra" y="320" width="720" height="140"/>
 <text class="nc-zone" x="24" y="35">FESSURA SINAPTICA</text><text class="nc-zone" x="24" y="432">INTERNO DELLA FIBRA</text>
 <rect class="nc-membrane" x="0" y="240" width="720" height="80"/><path class="nc-lipids" d="M0 250H720 M0 310H720"/><text class="nc-membrane-label" x="20" y="286">Membrana</text>
 <g class="nc-left"><path class="nc-channel" d="M260 145 Q285 125 320 152 L340 220 L340 335 Q295 357 270 330 L270 235 Q240 190 260 145Z"/><circle class="nc-site" cx="275" cy="180" r="24"/></g>
 <g class="nc-right"><path class="nc-channel" d="M460 145 Q435 125 400 152 L380 220 L380 335 Q425 357 450 330 L450 235 Q480 190 460 145Z"/><circle class="nc-site" cx="445" cy="180" r="24"/></g>
 <path class="nc-gate" d="M334 284H386"/><text class="nc-pore-label" x="510" y="286">Poro</text><path class="nc-callout" d="M500 279H365"/>
 <g class="nc-ach nc-ach-left"><circle r="20"/><text text-anchor="middle" y="6">ACh</text></g><g class="nc-ach nc-ach-right"><circle r="20"/><text text-anchor="middle" y="6">ACh</text></g>
 <g class="nc-roc"><rect x="-38" y="-22" width="76" height="44" rx="12"/><text text-anchor="middle" y="6">Roc</text></g>
 <g class="nc-flux"><path class="nc-na-path" d="M353 213V383" marker-end="url(#nc-arrow-na)"/><path class="nc-k-path" d="M374 369V215" marker-end="url(#nc-arrow-k)"/>
 <circle class="nc-na-ion" cx="353" cy="236" r="8"/><circle class="nc-k-ion" cx="374" cy="352" r="7"/>
 <text class="nc-na-label" x="265" y="390">Na⁺ ↓</text><text class="nc-k-label" x="407" y="390">K⁺ ↑</text></g>
 <g class="nc-response"><path d="M480 331H690"/><text x="505" y="370">Placca</text><text x="505" y="398">depolarizzata</text></g><g class="nc-clearing"><rect x="490" y="75" width="185" height="70" rx="18"/><text text-anchor="middle" x="582" y="103">AChE</text><text text-anchor="middle" x="582" y="130">idrolisi di ACh</text></g>
 <text class="nc-site-label" x="360" y="95" text-anchor="middle">Siti per il ligando</text><path class="nc-callout" d="M320 108L287 149 M400 108L433 149"/>
 </svg>`;}
export function renderNicotinicCinema(models){return `<a class="rx-back" href="#/receptors/NACHR_MUSCLE">← Scheda del recettore</a><header class="ex-heading"><span class="ex-kicker">ELIX MOLECULAR CINEMA · NUOVO SCENARIO</span><h1>Un legame apre una via.</h1><p>Acetilcolina e rocuronio alla placca motrice. Segui i passaggi e confronta due esiti.</p></header><label class="nc-scenario">Cambia recettore<select id="ex-cinema-target">${Object.entries(models).map(([id,m])=>`<option value="${esc(id)}" ${id==='NACHR_MUSCLE'?'selected':''}>${esc(m.name)}</option>`).join('')}</select></label><elix-nicotinic-cinema></elix-nicotinic-cinema>`;}
const Base=globalThis.HTMLElement||class{};
export class NicotinicCinema extends Base{
 constructor(){super();this.step=0;this.pathway='ach';this.speed=1;this.timer=null;this.visibility=()=>{if(document.hidden)this.pause();};}
 connectedCallback(){
  this.innerHTML=`<div class="nc-layout"><div class="nc-main"><section class="nc-card"><div class="nc-scene-heading"><div><span class="nc-eyebrow">CANALE ATTIVATO DA LIGANDO</span><h2>Nicotinico muscolare</h2></div><span class="nc-counter" data-nc-count></span></div>
  <div class="nc-pathways" role="group" aria-label="Percorso da osservare"><button type="button" data-nc-path="ach">Acetilcolina</button><button type="button" data-nc-path="block">Con rocuronio</button></div>
  <div class="nc-frame">${graphic()}</div><div class="nc-legend"><span><i class="nc-dot ach"></i>ACh · mediatore</span><span><i class="nc-dot roc"></i>Roc · antagonista</span><strong data-nc-pore></strong></div>
  <div class="nc-controls"><button data-nc-action="back" aria-label="Passaggio precedente">←</button><button class="nc-play" data-nc-action="play" aria-pressed="false">▶ Avvia</button><button data-nc-action="next" aria-label="Passaggio successivo">→</button><button data-nc-action="reset">Ricomincia</button><label>Velocità<select data-nc-speed aria-label="Velocità del racconto"><option value="0.5">0,5×</option><option value="1" selected>1×</option><option value="2">2×</option></select></label></div>
  <p class="nc-caption">Sezione originale schematica, fuori scala. I tempi sono quelli del racconto, non del processo biologico.</p></section>
  <nav class="nc-timeline" aria-label="Passaggi della giunzione neuromuscolare">${NICOTINIC_STAGES.map((s,i)=>`<button data-nc-step="${i}"><span>${i+1}</span>${s}</button>`).join('')}</nav>
  <section class="nc-card nc-narrative" aria-live="polite" aria-atomic="true"><span class="nc-eyebrow" data-nc-position></span><h2 data-nc-title></h2><p data-nc-text></p></section>
  <section class="nc-card nc-check"><h2>Fermati un momento.</h2><p>ACh scompare dalla fessura. Questo basta a rimuovere il rocuronio dal recettore?</p><div class="nc-answers"><button data-nc-answer="yes">Sì, il blocco termina</button><button data-nc-answer="no">No, sono processi distinti</button></div><p data-nc-feedback role="status">Scegli una risposta per confrontare il ragionamento.</p></section></div>
  <aside class="nc-side"><section class="nc-card"><span class="nc-eyebrow">LA STRUTTURA DA RICONOSCERE</span><h2>Cinque subunità</h2><div class="nc-pentamer" role="img" aria-label="Composizione del recettore muscolare adulto: due subunità alfa1, una beta1, una delta e una epsilon. Disposizione illustrativa."><span>α1</span><span>δ</span><span>β1</span><span>α1</span><span>ε</span><b>Poro</b></div><p>Nel muscolo adulto: <strong>(α1)₂β1δε</strong>. La vista dall’alto serve a contare le subunità; la sezione animata mostra il passaggio nella membrana.</p><p>I due siti di ACh si trovano alle interfacce α1–δ e α1–ε. Questo schema non usa coordinate atomiche.</p></section>
  <section class="nc-card"><h2>Collega ciò che vedi</h2><div class="nc-links"><a href="#/molecule/CHEMBL1201244">Rocuronio · scheda e PK →</a><a href="#/receptors/NACHR_MUSCLE">Giunzione e rimozione del blocco →</a><a href="#/textbook/parasimpatico-e-colinergici">Trasmissione colinergica →</a><a href="#/cinema/ADRB2">Confronta con un recettore Gs →</a></div></section>
  <details class="nc-card nc-sources"><summary>Fonti e limiti del modello</summary><p>Rang & Dale, Farmacologia, 8ª edizione italiana (2016), cap.13: pagine PDF253–254 riesaminate;268–271 già lette nel precedente lotto neuromuscolare.</p><p><a href="https://www.medicines.org.uk/emc/product/13173/smpc" target="_blank" rel="noopener noreferrer">Rocuronio Kalceks · SmPC UK, §5.1 ↗</a>. Testo02/04/2026, meccanismo ricontrollato01/12/2026.</p><p><a href="https://pubmed.ncbi.nlm.nih.gov/20441747/" target="_blank" rel="noopener noreferrer">Jha e Auerbach, 2010 · abstract ↗</a>: esperimenti su recettori muscolari murini. L’apertura è probabilistica; la sequenza non impone che solo due ligandi rendano possibile ogni apertura.</p><p>Stati scelti, non una dinamica molecolare. Nessun calcolo di dose, occupazione, TOF, tempi di recupero o contrazione. La risposta di una fibra dipende da molti recettori e canali. Non vengono simulati desensibilizzazione, blocco depolarizzante o antagonismo del blocco. Sintesi didattica con confronto selettivo delle fonti, senza revisione clinica indipendente.</p><a href="./data/nicotinic-cinema-reading.json" target="_blank" rel="noopener noreferrer">Registro di lettura e lacune ↗</a></details></aside></div>`;
  this.onclick=e=>{const b=e.target.closest('button');if(!b)return;
   if(b.dataset.ncPath){this.pause();this.pathway=b.dataset.ncPath;this.step=0;this.update();}
   else if(b.hasAttribute('data-nc-step')){this.pause();this.step=Number(b.dataset.ncStep);this.update();}
   else if(b.dataset.ncAction){const a=b.dataset.ncAction;if(a==='play'){this.timer?this.pause():this.play();return;}this.pause();this.step=a==='reset'?0:Math.min(5,Math.max(0,this.step+(a==='next'?1:-1)));this.update();}
   else if(b.dataset.ncAnswer){this.querySelector('[data-nc-feedback]').textContent=b.dataset.ncAnswer==='no'?'Esatto. AChE idrolizza ACh, non rocuronio. La rimozione del mediatore non prova il recupero della trasmissione.':'Rivedi il passaggio 6: rocuronio non viene idrolizzato da AChE. La scomparsa di ACh non equivale alla rimozione del blocco.';}
  };
  this.onchange=e=>{if(e.target.hasAttribute('data-nc-speed')){const playing=this.timer!==null;this.pause();this.speed=Number(e.target.value);if(playing)this.play();}};
  document.addEventListener('visibilitychange',this.visibility);this.update();
 }
 disconnectedCallback(){this.pause();document.removeEventListener('visibilitychange',this.visibility);this.onclick=null;this.onchange=null;}
 pause(){if(this.timer!==null)clearInterval(this.timer);this.timer=null;if(this.isConnected)this.update();}
 play(){this.pause();if(this.step===5)this.step=0;this.timer=setInterval(()=>{if(!this.isConnected||document.hidden){this.pause();return;}this.step++;if(this.step>=5){this.step=5;this.pause();}else this.update();},3000/this.speed);this.update();}
 update(){const s=nicotinicState(this.pathway,this.step);this.dataset.path=this.pathway;this.dataset.step=String(this.step);this.classList.toggle('nc-open',s.open);this.classList.toggle('nc-flow',s.flux);this.classList.toggle('nc-bound',s.bound);this.classList.toggle('nc-antagonist-bound',s.antagonistBound);this.classList.toggle('nc-cleared',s.cleared);this.classList.toggle('nc-playing',this.timer!==null);
  const text=(q,v)=>{this.querySelector(q).textContent=v;};text('[data-nc-count]',`${this.step+1} / 6`);text('[data-nc-position]',`PASSAGGIO ${this.step+1} · ${this.pathway==='ach'?'ACETILCOLINA':'CON ROCURONIO'}`);text('[data-nc-title]',s.title);text('[data-nc-text]',s.text);text('[data-nc-pore]',s.open?'Poro aperto nello stato mostrato':'Poro chiuso nello stato mostrato');text('[data-nc-action="play"]',this.timer?'Pausa':'▶ Avvia');this.querySelector('[data-nc-action="play"]').setAttribute('aria-pressed',String(this.timer!==null));this.querySelector('[data-nc-action="back"]').disabled=this.step===0;this.querySelector('[data-nc-action="next"]').disabled=this.step===5;
  for(const b of this.querySelectorAll('[data-nc-path]'))b.setAttribute('aria-pressed',String(b.dataset.ncPath===this.pathway));
  for(const b of this.querySelectorAll('[data-nc-step]')){if(Number(b.dataset.ncStep)===this.step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');}
 }
}
if(globalThis.customElements&&!customElements.get('elix-nicotinic-cinema'))customElements.define('elix-nicotinic-cinema',NicotinicCinema);
