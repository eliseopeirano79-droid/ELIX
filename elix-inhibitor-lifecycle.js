// Original schematic. The steps show a reaction pathway, never elapsed biological time.
export const INHIBITOR_PATHWAYS = Object.freeze({
  avibactam: {
    label: 'Avibactam · rigenerazione',
    steps: [
      ['Prima dell’incontro', 'L’inibitore e la β-lattamasi sono separati. Qui si segue il modello sperimentale di TEM-1; non una PBP.'],
      ['Incontro con l’enzima', 'Si forma un complesso iniziale. Il disegno distingue questo incontro dal successivo legame covalente.'],
      ['Complesso covalente', 'L’apertura dell’anello dell’inibitore accompagna il legame alla serina catalitica. L’enzima è temporaneamente inibito.'],
      ['Richiusura e rilascio', 'La reazione inversa può rigenerare avibactam integro e liberare l’enzima. Covalente e reversibile descrivono proprietà diverse.'],
      ['Un altro ciclo è possibile', 'L’inibitore rigenerato può incontrare un’altra β-lattamasi compatibile. Questo riciclo non significa protezione illimitata né assenza di eliminazione dall’organismo.']
    ]
  },
  classical: {
    label: 'Clavulanato · via di inattivazione',
    steps: [
      ['Prima dell’incontro', 'Si segue una via semplificata di inattivazione di una β-lattamasi a serina sensibile al clavulanato.'],
      ['Incontro con l’enzima', 'L’inibitore raggiunge l’enzima. Il fatto che una molecola possa incontrarlo non basta a stabilire che lo inibirà.'],
      ['Intermedio covalente', 'Il β-lattame può reagire con la serina e formare un intermedio acil-enzima.'],
      ['Trasformazione dell’inibitore', 'Nella via qui selezionata, trasformazioni successive portano a inattivazione persistente: l’inibitore non viene rigenerato integro.'],
      ['Nessun riciclo integro in questa via', 'Il modello conserva l’enzima inibito e il componente trasformato. Non rappresenta le vie concorrenti di idrolisi, il recupero dell’attività o la sintesi di nuovi enzimi.']
    ]
  }
});

export function inhibitorLifecycle(pathway, step) {
  if (!Object.hasOwn(INHIBITOR_PATHWAYS, pathway) || !Number.isInteger(step) || step < 0 || step > 4) throw new RangeError('Percorso o passaggio non valido');
  const recycling = pathway === 'avibactam';
  return {
    pathway, step, title: INHIBITOR_PATHWAYS[pathway].steps[step][0], description: INHIBITOR_PATHWAYS[pathway].steps[step][1],
    enzyme1Inhibited: step === 2 || (!recycling && step >= 3),
    enzyme2Inhibited: recycling && step === 4,
    intactFree: step <= 1 || (recycling && step === 3),
    transformed: !recycling && step >= 3,
    covalent: step === 2 || (!recycling && step >= 3) || (recycling && step === 4),
    x: step === 0 ? 58 : step === 1 ? 160 : step === 2 ? 218 : recycling ? (step === 3 ? 350 : 458) : 218
  };
}

// Formulation quantities are document examples, not dosing instructions.
export const COMPONENT_COMPARISONS = Object.freeze({
  unit: { label: 'Una compressa per tipo', left: { units: 1, amoxicillin: 250, clavulanate: 125 }, right: { units: 1, amoxicillin: 500, clavulanate: 125 } },
  equalAmoxicillin: { label: 'Stessa amoxicillina totale', left: { units: 2, amoxicillin: 250, clavulanate: 125 }, right: { units: 1, amoxicillin: 500, clavulanate: 125 } }
});
export function compareComponents(key) {
  if (!Object.hasOwn(COMPONENT_COMPARISONS, key)) throw new RangeError('Confronto non valido');
  const {left, right} = COMPONENT_COMPARISONS[key];
  const total = item => ({amoxicillin: item.units * item.amoxicillin, clavulanate: item.units * item.clavulanate});
  const a = total(left), b = total(right);
  return {left: a, right: b, sameAmoxicillin: a.amoxicillin === b.amoxicillin, sameClavulanate: a.clavulanate === b.clavulanate};
}

export function lifecycleGraphic(pathway, step) {
  const s = inhibitorLifecycle(pathway, step);
  const token = s.transformed
    ? '<path class="lc-fragments" d="M-19 -8l12 -8 3 12 M8 3l14 7 -8 12"/>'
    : s.intactFree ? '<path class="lc-token" d="M0 -21l21 21 -21 21 -21 -21Z"/>'
      : '<path class="lc-token" d="M-18 15l-3 -18 21 -18 21 21 -8 13"/>';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 220" role="img" aria-label="${s.title}. Schema simbolico di inibitore ed enzimi.">
    <path d="M45 115H500" class="lc-track"/>
    <g class="lc-enzyme ${s.enzyme1Inhibited ? 'lc-inhibited' : ''}"><rect x="178" y="72" width="80" height="84" rx="25"/><text x="218" y="60">E1</text><text x="218" y="185">${s.enzyme1Inhibited ? 'Inibito' : 'Libero'}</text></g>
    <g class="lc-enzyme ${s.enzyme2Inhibited ? 'lc-inhibited' : ''}"><rect x="418" y="72" width="80" height="84" rx="25"/><text x="458" y="60">E2</text><text x="458" y="185">${s.enzyme2Inhibited ? 'Inibito' : 'Libero'}</text></g>
    <g class="lc-molecule" style="transform:translate(${s.x}px,115px)">${token}${s.covalent ? '<path class="lc-bond" d="M0 22v18"/>' : ''}</g>
    <text class="lc-covalent-label" x="280" y="215">${s.covalent ? 'Tratto pieno: legame covalente' : s.step === 1 ? 'Incontro: nessun legame covalente indicato' : 'Inibitore separato dagli enzimi'}</text>
  </svg>`;
}

export const renderInhibitorLifecycle = () => '<elix-inhibitor-lifecycle></elix-inhibitor-lifecycle>';
if (typeof customElements !== 'undefined' && !customElements.get('elix-inhibitor-lifecycle')) customElements.define('elix-inhibitor-lifecycle', class extends HTMLElement {
  connectedCallback() {
    this.pathway = 'avibactam'; this.step = 0; this.timer = null;
    this.innerHTML = `<section class="lc-lab">
      <a href="#/home">← Panoramica</a><span class="eyebrow">Laboratorio · inibitori delle β-lattamasi</span>
      <h1>Un legame covalente<br>può essere reversibile.</h1>
      <p>Segui il destino dell’inibitore. Poi confronta i due numeri che descrivono una combinazione: il meccanismo e la quantità contenuta rispondono a domande diverse.</p>
      <div class="lc-tabs" role="group" aria-label="Sezione del laboratorio"><button data-lc-tab="reaction" aria-pressed="true">1 · Segui il legame</button><button data-lc-tab="components" aria-pressed="false">2 · Leggi i componenti</button></div>
      <div data-lc-panel="reaction">
        <div class="lc-controls" role="group" aria-label="Percorso dell’inibitore">${Object.entries(INHIBITOR_PATHWAYS).map(([id, p]) => `<button data-lc-path="${id}">${p.label}</button>`).join('')}</div>
        <div class="lc-stage" data-lc-graphic></div>
        <p class="lc-legend">E1 ed E2: β-lattamasi compatibili con il percorso scelto. Rombo: simbolo dell’inibitore, non struttura chimica. I passaggi non sono una scala di tempo.</p>
        <div class="lc-controls"><button data-lc-back>Indietro</button><button data-lc-next>Avanti</button><button data-lc-play aria-pressed="false">Anima</button><button data-lc-reset>Ricomincia</button></div>
        <div class="lc-caption" role="status" aria-live="polite" aria-atomic="true"><span data-lc-number></span><h2 data-lc-title></h2><p data-lc-description></p></div>
        <p class="lc-limit">Schema originale di vie selezionate: nessuna velocità, affinità o efficacia clinica è simulata. La reversibilità del legame non stabilisce lo spettro antibatterico o una dose. La via del clavulanato omette passaggi e vie concorrenti.</p>
        <section class="lc-quiz"><h2>Se un legame è covalente, è necessariamente irreversibile?</h2><button data-lc-answer="no">No: conta anche la reazione inversa</button><button data-lc-answer="yes">Sì: non può più rompersi</button><p data-lc-feedback role="status"></p></section>
      </div>
      <div data-lc-panel="components" hidden>
        <h2>Stessa amoxicillina, stesso clavulanato?</h2><p>Due esempi di compresse descritte nei documenti UK: 250/125 mg e 500/125 mg. Il primo numero riguarda amoxicillina, il secondo acido clavulanico. Il confronto è aritmetico, senza istruzioni di assunzione.</p>
        <div class="lc-controls" role="group" aria-label="Confronto della composizione">${Object.entries(COMPONENT_COMPARISONS).map(([id,c])=>`<button data-lc-compare="${id}">${c.label}</button>`).join('')}</div>
        <div data-lc-components></div><p data-lc-conclusion role="status"></p>
        <p class="lc-limit">Uguaglianza della quantità di un componente non dimostra equivalenza del medicinale. Il rapporto nella compressa non descrive quello nel plasma e non consente sostituzioni autonome.</p>
      </div>
      <section class="lc-links"><h2>Continua nell’atlante</h2><a href="#/molecule/CHEMBL1082">Amoxicillina</a><a href="#/molecule/CHEMBL777">Acido clavulanico</a><a href="#/molecule/CHEMBL1689063">Avibactam</a><a href="#/lab/joint-exposure">Due esposizioni nel tempo</a><a href="#/receptors/PBP_BACTERIAL">PBP e parete batterica</a><a href="#/textbook/antibiotici-beta-lattamici">Teoria: legame e destino degli inibitori</a><a href="#/textbook/formulazioni-sali-bioequivalenza">Teoria: confrontare le formulazioni</a></section>
      <details class="lc-sources"><summary>Fonti e limiti del modello</summary><p>Ehmann et al., PNAS 2012, studio biochimico: confronto meccanicistico e risultati di rigenerazione selezionati; non revisione completa delle β-lattamasi. I simboli e le animazioni sono originali.</p><p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3406822/" target="_blank" rel="noopener noreferrer">Studio sul legame reversibile ↗</a></p><p>Composizioni: SmPC UK Augmentin 375 e 625 mg, §2, testo 24/02/2026. Non sono RCP italiani.</p><p><a href="https://www.medicines.org.uk/emc/product/280/smpc" target="_blank" rel="noopener noreferrer">250/125 mg ↗</a> · <a href="https://www.medicines.org.uk/emc/product/281/smpc" target="_blank" rel="noopener noreferrer">500/125 mg ↗</a></p></details>
    </section>`;
    this.querySelectorAll('[data-lc-path]').forEach(button => button.onclick = () => {this.stop();this.pathway = button.dataset.lcPath;this.step = 0;this.draw();});
    this.querySelector('[data-lc-back]').onclick = () => {this.stop();this.step = Math.max(0, this.step-1);this.draw();};
    this.querySelector('[data-lc-next]').onclick = () => {this.stop();this.step = Math.min(4, this.step+1);this.draw();};
    this.querySelector('[data-lc-reset]').onclick = () => {this.stop();this.step = 0;this.draw();};
    this.querySelector('[data-lc-play]').onclick = () => {
      if (this.timer !== null) {this.stop(); return;}
      if (this.step === 4) this.step = 0;
      this.timer = setInterval(() => {this.step++;this.draw();if(this.step === 4)this.stop();}, 1800);
      this.draw();
    };
    this.querySelectorAll('[data-lc-tab]').forEach(button => button.onclick = () => {
      this.stop(); const tab = button.dataset.lcTab;
      this.querySelectorAll('[data-lc-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      this.querySelectorAll('[data-lc-panel]').forEach(p=>p.hidden=p.dataset.lcPanel!==tab);
    });
    this.querySelectorAll('[data-lc-answer]').forEach(button => button.onclick = () => {this.querySelector('[data-lc-feedback]').textContent = button.dataset.lcAnswer === 'no' ? 'Esatto. Nel percorso di avibactam, la richiusura dell’anello può rigenerare l’inibitore: covalenza e reversibilità non si escludono.' : 'Rivedi i passaggi 3 e 4 di avibactam: il legame covalente può essere seguito dalla reazione inversa.';});
    this.querySelectorAll('[data-lc-compare]').forEach(button => button.onclick = () => this.compare(button.dataset.lcCompare));
    this.onVisibility = () => {if(document.hidden)this.stop();};
    document.addEventListener('visibilitychange',this.onVisibility);
    this.draw(); this.compare('unit');
  }
  draw() {
    const state = inhibitorLifecycle(this.pathway,this.step);
    // Keep the SVG mounted so the same molecule can move between reaction states.
    const stage = this.querySelector('[data-lc-graphic]');
    if (!stage.firstElementChild) stage.innerHTML = lifecycleGraphic(this.pathway,this.step);
    else {
      const next = new DOMParser().parseFromString(lifecycleGraphic(this.pathway,this.step),'image/svg+xml');
      for (const selector of ['.lc-molecule', '.lc-covalent-label']) {
        const old = stage.querySelector(selector), fresh = next.querySelector(selector);
        old.innerHTML = fresh.innerHTML;
        if(selector === '.lc-molecule')old.style.transform = fresh.style.transform;
      }
      const freshEnzymes = next.querySelectorAll('.lc-enzyme');
      stage.querySelectorAll('.lc-enzyme').forEach((el,i) => {el.setAttribute('class',freshEnzymes[i].getAttribute('class'));el.innerHTML=freshEnzymes[i].innerHTML;});
      stage.querySelector('svg').setAttribute('aria-label',`${state.title}. Schema simbolico di inibitore ed enzimi.`);
    }
    this.querySelector('[data-lc-number]').textContent = `Passaggio ${this.step+1} di 5`;
    this.querySelector('[data-lc-title]').textContent = state.title;
    this.querySelector('[data-lc-description]').textContent = state.description;
    this.querySelector('[data-lc-back]').disabled = this.step === 0;
    this.querySelector('[data-lc-next]').disabled = this.step === 4;
    this.querySelectorAll('[data-lc-path]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lcPath===this.pathway)));
    const play = this.querySelector('[data-lc-play]');play.textContent=this.timer!==null?'Pausa':'Anima';play.setAttribute('aria-pressed',String(this.timer!==null));
  }
  compare(key) {
    const c=COMPONENT_COMPARISONS[key],t=compareComponents(key);
    this.querySelectorAll('[data-lc-compare]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lcCompare===key)));
    this.querySelector('[data-lc-components]').innerHTML=`<div class="lc-amounts">${['left','right'].map(side=>`<article><h3>${c[side].units} × ${c[side].amoxicillin}/${c[side].clavulanate} mg</h3><div class="lc-amount"><span>Amoxicillina <strong>${t[side].amoxicillin} mg</strong></span><div class="lc-bar lc-amox" style="width:${t[side].amoxicillin/5}%"></div></div><div class="lc-amount"><span>Acido clavulanico <strong>${t[side].clavulanate} mg</strong></span><div class="lc-bar lc-clav" style="width:${t[side].clavulanate/5}%"></div></div></article>`).join('')}</div><p class="lc-legend">Stessa scala in tutte le barre: la larghezza piena corrisponde a 500 mg. Le quantità sono contenute nelle compresse, non concentrazioni plasmatiche.</p>`;
    this.querySelector('[data-lc-conclusion]').textContent=t.sameAmoxicillin?'L’amoxicillina totale coincide (500 mg). Il clavulanato no: 250 contro 125 mg. Due compresse del primo tipo non ricostruiscono la composizione di una del secondo.':'L’amoxicillina è diversa (250 contro 500 mg); il clavulanato è uguale (125 mg). Raddoppiare un numero non raddoppia automaticamente l’altro.';
  }
  stop() {if(this.timer!==null){clearInterval(this.timer);this.timer=null;}const play=this.querySelector('[data-lc-play]');if(play){play.textContent='Anima';play.setAttribute('aria-pressed','false');}}
  disconnectedCallback(){this.stop();document.removeEventListener('visibilitychange',this.onVisibility);}
});
