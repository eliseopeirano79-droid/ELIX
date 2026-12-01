import {CARB_SOURCES} from './elix-carbapenem-batch.js';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const CARB_CASES={
  "roles": {
    "label": "Tre ruoli enzimatici",
    "title": "Cambia il bersaglio, cambia il compito",
    "question": "Cilastatina e relebactam proteggono imipenem nello stesso modo?",
    "wrong": "Sì, bloccano la stessa proteina",
    "right": "No, agiscono su enzimi diversi",
    "answer": "Cilastatina limita il metabolismo renale dell’ospite; relebactam inibisce alcune β-lattamasi batteriche. Imipenem agisce sulle PBP.",
    "sources": [
      "carb-recarbrio-uk"
    ],
    "variants": {
      "pbp": {
        "label": "Imipenem → PBP",
        "names": [
          "Imipenem"
        ],
        "ids": [
          "CHEMBL148"
        ],
        "compartment": "Batterio · parete in costruzione",
        "drug": "Imipenem",
        "enzyme": "PBP",
        "effect": "Reticolazione ostacolata",
        "blocked": true,
        "steps": [
          "La PBP costruisce la rete",
          "Imipenem interagisce con la PBP",
          "La costruzione della parete è ostacolata"
        ]
      },
      "dhp": {
        "label": "Cilastatina → DHP-I",
        "names": [
          "Cilastatina",
          "Imipenem"
        ],
        "ids": [
          "CHEMBL766",
          "CHEMBL148"
        ],
        "compartment": "Ospite · tubulo renale",
        "drug": "Cilastatina",
        "enzyme": "DHP-I",
        "effect": "Meno imipenem degradato",
        "blocked": true,
        "steps": [
          "DHP-I può inattivare imipenem",
          "Cilastatina inibisce DHP-I",
          "Protezione dal metabolismo renale"
        ]
      },
      "kpc": {
        "label": "Relebactam → KPC",
        "names": [
          "Relebactam",
          "Imipenem"
        ],
        "ids": [
          "CHEMBL3112741",
          "CHEMBL148"
        ],
        "compartment": "Batterio · enzima di resistenza",
        "drug": "Relebactam",
        "enzyme": "KPC (A)",
        "effect": "Protezione possibile",
        "blocked": true,
        "steps": [
          "KPC può idrolizzare l’antibiotico",
          "Relebactam inibisce l’enzima",
          "La protezione non dimostra da sola sensibilità"
        ]
      },
      "ndm": {
        "label": "Relebactam / NDM",
        "names": [
          "Relebactam"
        ],
        "ids": [
          "CHEMBL3112741"
        ],
        "compartment": "Batterio · metallo-β-lattamasi",
        "drug": "Relebactam",
        "enzyme": "NDM (B)",
        "effect": "Enzima non inibito",
        "blocked": false,
        "steps": [
          "NDM è una metallo-β-lattamasi",
          "Relebactam non la inibisce",
          "Questo meccanismo resta attivo"
        ]
      }
    }
  },
  "spectrum": {
    "label": "Spettro e limiti",
    "title": "Stessa famiglia, copertura differente",
    "question": "La parola carbapeneme dimostra attività contro Pseudomonas?",
    "wrong": "Sì, basta la famiglia",
    "right": "No, serve il singolo farmaco",
    "answer": "Ertapenem non offre copertura di P. aeruginosa. Per meropenem la resistenza acquisita resta possibile: il modello non sostituisce un antibiogramma.",
    "sources": [
      "carb-meronem-uk",
      "carb-invanz-uk"
    ],
    "variants": {
      "mero": {
        "label": "Meropenem",
        "names": [
          "Meropenem"
        ],
        "ids": [
          "CHEMBL127"
        ],
        "steps": [
          "P. aeruginosa: definisci il microrganismo",
          "Meropenem può avere attività",
          "La sensibilità del singolo isolato resta da verificare"
        ]
      },
      "erta": {
        "label": "Ertapenem",
        "names": [
          "Ertapenem"
        ],
        "ids": [
          "CHEMBL1359"
        ],
        "steps": [
          "P. aeruginosa: stesso microrganismo",
          "Ertapenem ha una lacuna di spettro",
          "Non dedurre copertura dalla sola famiglia"
        ]
      }
    }
  },
  "valproate": {
    "label": "Interazione con valproato",
    "title": "Una riduzione dell’esposizione, non un antagonismo recettoriale",
    "question": "Questo schema permette di correggere la dose del valproato?",
    "wrong": "Sì, basta aumentarla",
    "right": "No, non è un calcolatore",
    "answer": "La co-somministrazione è sconsigliata nei prodotti consultati. La riduzione del ritorno dal glucuronide è un meccanismo proposto da studi sperimentali; non una spiegazione clinica completa.",
    "sources": [
      "carb-recarbrio-uk",
      "carb-meronem-uk"
    ],
    "variants": {
      "baseline": {
        "label": "Riciclo schematico",
        "names": [
          "Meropenem"
        ],
        "ids": [
          "CHEMBL127"
        ],
        "steps": [
          "Valproato e glucuronide sono forme diverse",
          "Una quota può tornare a valproato",
          "Il riciclo contribuisce alla disponibilità"
        ]
      },
      "combined": {
        "label": "Con un carbapeneme",
        "names": [
          "Meropenem",
          "Imipenem",
          "Ertapenem"
        ],
        "ids": [
          "CHEMBL127",
          "CHEMBL148",
          "CHEMBL1359"
        ],
        "steps": [
          "La co-somministrazione cambia l’esposizione",
          "Il ritorno dal glucuronide può ridursi",
          "Possibile perdita del controllo delle crisi"
        ]
      }
    }
  }
};
export function carbDiagram(key,variant,step){
 const v=CARB_CASES[key]?.variants[variant];if(!v||!Number.isInteger(step)||step<0||step>2)throw new Error('Unknown carbapenem state');
 let scene='';
 if(key==='roles')scene=`<text x="170" y="30" text-anchor="middle">${esc(v.compartment)}</text><rect class="carb-base" x="25" y="50" width="290" height="245" rx="25"/><text x="170" y="82" text-anchor="middle">${esc(v.drug)}</text><circle class="carb-drug ${step===1?'carb-approach':''}" cx="170" cy="${step===0?110:155}" r="13"/><path class="carb-organ" d="M110 175h35l25 23 25-23h35v58H110Z"/><text x="170" y="224" text-anchor="middle">${esc(v.enzyme)}</text>${step===2?`<text x="170" y="267" text-anchor="middle">${v.blocked?'Inibizione':'Nessuna inibizione'}</text>`:''}<text x="170" y="326" text-anchor="middle">${step===2?esc(v.effect):'Individua enzima e sede'}</text>`;
 if(key==='spectrum')scene=`<text x="170" y="30" text-anchor="middle">${esc(v.names[0])}</text><rect class="carb-organ" x="70" y="98" width="200" height="112" rx="54"/><text x="170" y="145" text-anchor="middle">P. aeruginosa</text><text x="170" y="176" text-anchor="middle">PBP</text><circle class="carb-drug" cx="${step===0?35:variant==='mero'?140:45}" cy="${step===0?60:230}" r="13"/><path class="carb-flow" d="M170 220v35m-8-10 8 10 8-10"/><text x="170" y="286" text-anchor="middle">${step===0?'Una specie, due confronti':variant==='mero'?'Attività possibile':'Lacuna di spettro'}</text><text x="170" y="320" text-anchor="middle">${step===2?(variant==='mero'?'Isolato: sensibilità da verificare':'Nessuna copertura dedotta'):'Osserva il singolo composto'}</text>`;
 if(key==='valproate')scene=`<rect class="carb-base" x="35" y="30" width="270" height="70" rx="18"/><text x="170" y="70" text-anchor="middle">Valproato</text><rect class="carb-base" x="35" y="210" width="270" height="70" rx="18"/><text x="170" y="249" text-anchor="middle">Valproato-glucuronide</text><path class="carb-flow" d="M65 105v95m-8-12 8 12 8-12"/><text x="90" y="155">Coniugazione</text><path class="carb-flow ${variant==='combined'&&step>0?'carb-limited':''}" d="M275 205v-95m-8 12 8-12 8 12"/>${variant==='combined'&&step>0?'<path class="carb-stop" d="M255 148h40"/>':''}<text x="170" y="306" text-anchor="middle">${step===0?'Un riciclo parziale':variant==='combined'?'Ritorno ridotto: ipotesi sperimentale':'Possibile ritorno al farmaco'}</text><text x="170" y="332" text-anchor="middle">${step===2&&variant==='combined'?'Esposizione al valproato ↓':'Nessuna concentrazione calcolata'}</text>`;
 return `<svg viewBox="0 0 340 350" role="img" aria-label="${esc(v.steps[step])}">${scene}</svg>`;
}
export const renderCarbapenem=()=>'<elix-carbapenem></elix-carbapenem>';
if(typeof customElements!=='undefined'&&!customElements.get('elix-carbapenem'))customElements.define('elix-carbapenem',class extends HTMLElement{
 connectedCallback(){
  this.caseKey='roles';this.variant='pbp';this.step=0;this.timer=null;
  this.innerHTML=`<section class="carb-lab" aria-label="Carbapenemi: enzimi, spettro e interazioni"><span class="eyebrow">Esplora · prevedi · spiega</span><h2>Tre enzimi. Tre compiti diversi.</h2><p>Segui imipenem, cilastatina e relebactam fino al loro bersaglio. Poi confronta spettro e interazione con valproato.</p><div class="carb-controls" role="group" aria-label="Meccanismo da esplorare">${Object.entries(CARB_CASES).map(([id,c])=>`<button type="button" data-carb-case="${id}">${esc(c.label)}</button>`).join('')}</div><h3 data-carb-title></h3><div class="carb-controls" data-carb-variants role="group" aria-label="Condizione da confrontare"></div><div class="carb-diagram" data-carb-diagram></div><p data-carb-status role="status" aria-live="polite"></p><div class="carb-controls" role="group" aria-label="Passaggi del meccanismo"><button type="button" data-carb-action="play">Anima</button><button type="button" data-carb-action="next">Passaggio successivo</button><button type="button" data-carb-action="reset">Ricomincia</button></div><div class="carb-explain"><h3 data-carb-question></h3><div class="carb-controls"><button type="button" data-carb-answer="wrong"></button><button type="button" data-carb-answer="right"></button></div><p data-carb-feedback role="status"></p></div><div class="carb-links" data-carb-links></div><details><summary>Fonti e limiti del modello</summary><p>Animazione originale qualitativa. Forme, quantità e tempi sono simbolici: non sono strutture molecolari, concentrazioni, probabilità o una previsione di sensibilità. Il confronto non assegna un trattamento. Sintesi didattica con revisione clinica indipendente aperta.</p><div class="carb-links" data-carb-sources></div><a href="./data/carbapenem-reading.json" target="_blank" rel="noopener">Intervalli e conflitti delle fonti →</a></details><p><a href="#/textbook/antibiotici-beta-lattamici">Leggi il capitolo: carbapenemi, esposizione e interazioni →</a></p></section>`;
  this.onclick=e=>{
   const b=e.target.closest('button');if(!b||!this.contains(b))return;
   if(b.dataset.carbCase){this.stop();this.caseKey=b.dataset.carbCase;this.variant=Object.keys(CARB_CASES[this.caseKey].variants)[0];this.step=0;this.draw();}
   if(b.dataset.carbVariant){this.stop();this.variant=b.dataset.carbVariant;this.step=0;this.drawState();this.feedback('');}
   if(b.dataset.carbAction==='next'){this.stop();this.step=Math.min(2,this.step+1);this.drawState();}
   if(b.dataset.carbAction==='reset'){this.stop();this.step=0;this.drawState();this.feedback('');}
   if(b.dataset.carbAction==='play'){if(this.timer)this.stop();else{if(this.step===2)this.step=0;this.timer=setInterval(()=>{this.step++;this.drawState();if(this.step===2)this.stop();},1300);this.drawState();}}
   if(b.dataset.carbAnswer)this.feedback((b.dataset.carbAnswer==='right'?'Esatto. ':'Rivedi il meccanismo. ')+CARB_CASES[this.caseKey].answer);
  };
  this.visibilityHandler=()=>{if(document.hidden)this.stop();};document.addEventListener('visibilitychange',this.visibilityHandler);this.draw();
 }
 feedback(text){this.querySelector('[data-carb-feedback]').textContent=text;}
 draw(){const c=CARB_CASES[this.caseKey];for(const b of this.querySelectorAll('[data-carb-case]'))b.setAttribute('aria-pressed',String(b.dataset.carbCase===this.caseKey));this.querySelector('[data-carb-title]').textContent=c.title;this.querySelector('[data-carb-variants]').innerHTML=Object.entries(c.variants).map(([id,v])=>`<button type="button" data-carb-variant="${id}">${esc(v.label)}</button>`).join('');this.querySelector('[data-carb-question]').textContent=c.question;for(const k of ['wrong','right'])this.querySelector('[data-carb-answer="'+k+'"]').textContent=c[k];this.querySelector('[data-carb-sources]').innerHTML=c.sources.map(id=>{const s=CARB_SOURCES.find(x=>x.id===id);return `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.product)} ↗</a>`;}).join('');this.feedback('');this.drawState();}
 drawState(){const v=CARB_CASES[this.caseKey].variants[this.variant];for(const b of this.querySelectorAll('[data-carb-variant]'))b.setAttribute('aria-pressed',String(b.dataset.carbVariant===this.variant));this.querySelector('[data-carb-diagram]').innerHTML=carbDiagram(this.caseKey,this.variant,this.step);this.querySelector('[data-carb-status]').textContent=`${this.step+1} / 3 · ${v.steps[this.step]}`;this.querySelector('[data-carb-action="next"]').disabled=this.step===2;this.querySelector('[data-carb-action="play"]').textContent=this.timer?'Pausa':'Anima';this.querySelector('[data-carb-links]').innerHTML=v.ids.map((id,i)=>`<a href="#/molecule/${id}">${esc(v.names[i])}: scheda e fonti →</a>`).join('');}
 stop(){clearInterval(this.timer);this.timer=null;const b=this.querySelector('[data-carb-action="play"]');if(b)b.textContent='Anima';}
 disconnectedCallback(){this.stop();this.onclick=null;document.removeEventListener('visibilitychange',this.visibilityHandler);}
});
