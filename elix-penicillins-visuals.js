import {PENICILLINS_BATCH} from './elix-penicillins-batch.js';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const PENICILLIN_COMPARISON=[
 {id:'CHEMBL29',name:'Penicillina G',kind:'Naturale',product:'Sale sodico · IM/EV',source:'pen-g-uk',food:'Il prodotto considerato è parenterale: il pasto non è una tappa del suo assorbimento.',resistance:'Le penicillinasi possono inattivarla. La preparazione iniettabile non protegge dalla resistenza batterica.',route:'parenteral',enzyme:'susceptible'},
 {id:'CHEMBL615',name:'Penicillina V',kind:'Naturale',product:'Flamingo · compresse orali',source:'pen-v-uk',food:'La fonte indica lontano dai pasti. Il picco può diminuire leggermente; non confondere picco ed entità assorbita.',resistance:'La stabilità in ambiente acido favorisce l’uso orale; non la rende resistente alle penicillinasi.',route:'oral',enzyme:'susceptible'},
 {id:'CHEMBL222645',name:'Flucloxacillina',kind:'Isoxazolilpenicillina',product:'Brown & Burk · capsule orali',source:'pen-fluclox-uk',food:'La fonte indica l’assunzione a stomaco vuoto. Il rapporto con il cibo riguarda questo prodotto orale.',resistance:'Stabile alle penicillinasi stafilococciche; gli stafilococchi meticillino-resistenti restano fuori da questa protezione.',route:'oral',enzyme:'staphylococcal'},
 {id:'CHEMBL1082',name:'Amoxicillina',kind:'Aminopenicillina',product:'Sandoz · capsule orali',source:'pen-amox-food',food:'L’assorbimento non è compromesso dal cibo secondo il prodotto selezionato: la regola non è uguale per tutte le penicilline.',resistance:'L’appartenenza alle aminopenicilline non garantisce protezione dalle β-lattamasi. Lo spettro non è una scala universale di potenza.',route:'oral',enzyme:'susceptible'}
];
const source=id=>PENICILLINS_BATCH.sources.find(s=>s.id===id);
function diagram(lens,d){
 const labels=lens==='food'?(d.route==='oral'?['Via orale','Assorbimento','Circolo']:['Prodotto sodico','IM / EV','Circolo']):['β-lattamico','PBP','Parete'];
 return '<ol class="pen-path" aria-label="Percorso qualitativo">'+labels.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>';
}
export function comparisonCards(lens){
 const key=lens==='resistance'?'resistance':'food';
 return PENICILLIN_COMPARISON.map(d=>`<article class="pen-card" data-pen-card="${d.id}"><span class="eyebrow">${esc(d.kind)}</span><h3>${esc(d.name)}</h3><p class="pen-product">${esc(d.product)}</p>${diagram(key,d)}<p>${esc(d[key])}</p><div class="pen-card-links"><a href="#/molecule/${d.id}">Apri la scheda →</a><a href="${esc(source(d.source).url)}" target="_blank" rel="noopener noreferrer">Fonte del prodotto ↗</a></div></article>`).join('');
}
export const renderPenicillinComparison=()=>'<elix-penicillin-comparison></elix-penicillin-comparison>';
if(typeof customElements!=='undefined'&&!customElements.get('elix-penicillin-comparison')){
 customElements.define('elix-penicillin-comparison',class extends HTMLElement{
  connectedCallback(){
   this.innerHTML=`<section class="pen-compare" aria-label="Penicilline a confronto"><span class="eyebrow">Nuovo · quattro molecole, due domande</span><h2>Non tutte le penicilline si comportano allo stesso modo.</h2><p>Confronta il rapporto con il cibo, poi cambia prospettiva e osserva la resistenza. Il bersaglio comune non cancella le differenze tra molecole e preparazioni.</p><div class="pen-tabs" role="group" aria-label="Aspetto da confrontare"><button type="button" data-pen-lens="food" aria-pressed="true">Cibo e via di somministrazione</button><button type="button" data-pen-lens="resistance" aria-pressed="false">Stabilità e resistenza</button></div><p class="pen-status" data-pen-status role="status">Confronto: cibo e via di somministrazione.</p><div class="pen-grid" data-pen-grid>${comparisonCards('food')}</div><div class="pen-question"><h3>Controlla il ragionamento</h3><p>Se una penicillina è stabile all’acido gastrico, è protetta anche da una β-lattamasi?</p><button type="button" data-pen-answer="yes">Sì, è la stessa stabilità</button><button type="button" data-pen-answer="no">No, sono processi diversi</button><p data-pen-feedback role="status"></p></div><details><summary>Come leggere questo confronto</summary><p>Sintesi qualitativa riferita ai prodotti UK indicati, consultati il 30 novembre 2026. Non confronta l’efficacia clinica e non stabilisce dosi, sostituzioni o disponibilità in Italia. L’assorbimento non equivale automaticamente alla biodisponibilità assoluta; un picco più basso non dimostra da solo una minore quantità assorbita.</p><p>Per penicillina V la sezione 4.2 e la sezione 5.2 descrivono il cibo con sfumature diverse: conserviamo l’indicazione del prodotto senza attribuire una riduzione certa dell’esposizione totale. La resistenza dipende anche dalla specie e dal singolo isolato.</p><a href="./data/penicillins-reading.json" target="_blank" rel="noopener">Fonti, intervalli e limiti →</a></details><a class="pen-theory" href="#/textbook/antibiotici-beta-lattamici">Approfondisci struttura, assorbimento e resistenza →</a></section>`;
   this.onclick=e=>{
    const lens=e.target.closest('[data-pen-lens]');
    if(lens&&this.contains(lens)){const mode=lens.dataset.penLens;for(const b of this.querySelectorAll('[data-pen-lens]'))b.setAttribute('aria-pressed',String(b===lens));this.querySelector('[data-pen-grid]').innerHTML=comparisonCards(mode);this.querySelector('[data-pen-status]').textContent=mode==='food'?'Confronto: cibo e via di somministrazione.':'Confronto: stabilità e resistenza.';}
    const answer=e.target.closest('[data-pen-answer]');if(answer&&this.contains(answer)){this.querySelector('[data-pen-feedback]').textContent=answer.dataset.penAnswer==='no'?'Esatto. Ambiente gastrico ed enzima batterico sono ostacoli diversi: una proprietà non dimostra l’altra.':'Rivedi la penicillina V: può essere usata per via orale e restare sensibile alle penicillinasi.';}
   };
  }
  disconnectedCallback(){this.onclick=null;}
 });
}

