/* Sintesi originale; provenienza e limiti nel registro di lettura. */
export const BETA_SELECTIVITY_BATCH={
  "id": "beta-selectivity-2026-12-03",
  "checkedAt": "2026-12-03",
  "sources": [
    {
      "id": "beta-esmolol-us",
      "product": "Esmololo · label US DailyMed",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9c1e3a64-0ef0-4071-ad6f-63ff8789b198",
      "section": "1,4,5.5–5.6,12.1–12.3 selezionati",
      "sourceVersion": "Label aggiornata 28/10/2026; revisione stampata 06/2025",
      "checkedAt": "2026-12-03",
      "jurisdiction": "US",
      "language": "en"
    },
    {
      "id": "beta-esmolol-uk",
      "product": "Esmololo · SmPC UK",
      "url": "https://www.medicines.org.uk/emc/product/3057/smpc",
      "section": "4.1,4.3–4.4,5.1 selezionati",
      "sourceVersion": "Testo 20/08/2020; pagina corrente controllata",
      "checkedAt": "2026-12-03",
      "jurisdiction": "UK",
      "language": "en"
    },
    {
      "id": "beta-propranolol",
      "product": "Propranololo · SmPC UK",
      "url": "https://www.medicines.org.uk/emc/product/100087/smpc",
      "section": "4.1,4.3–4.5,5.1 selezionati",
      "sourceVersion": "Testo 18/03/2026; emc 07/04/2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "UK",
      "language": "en"
    },
    {
      "id": "beta-salbutamol",
      "product": "Salbutamolo · SmPC UK",
      "url": "https://www.medicines.org.uk/emc/product/850/smpc",
      "section": "4.1,4.4–4.5,4.8,5.1 selezionati",
      "sourceVersion": "Testo 11/09/2026; emc 16/09/2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "UK",
      "language": "en"
    },
    {
      "id": "beta-gina",
      "product": "GINA · strategia asma 2026",
      "url": "https://ginasthma.org/2026-gina-strategy-report/",
      "section": "PDF 68/stampata 67: solo paragrafo beta-bloccanti impiegato nel capitolo; pagina estratta letta integralmente",
      "sourceVersion": "2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "Internazionale",
      "language": "en"
    },
    {
      "id": "beta-reading",
      "product": "Selettività beta · letture e limiti",
      "url": "./data/beta-selectivity-reading.json",
      "section": "Intervalli, edizioni, figure e conflitti",
      "sourceVersion": "03/12/2026",
      "checkedAt": "2026-12-03",
      "jurisdiction": "Didattica",
      "language": "it"
    }
  ],
  "profiles": [],
  "drugs": [
    {
      "id": "esmololo",
      "name": "Esmololo",
      "aliases": [
        "Esmolol",
        "Esmololo cloridrato"
      ],
      "chembl": "CHEMBL768",
      "atc": [
        "C07AB09"
      ],
      "family": "Beta-bloccanti",
      "subgroup": "Preferenza β1 · azione breve",
      "tag": "Recettore e durata",
      "targets": [
        "ADRB1",
        "ADRB2"
      ],
      "mechanism": "Antagonismo competitivo preferenziale β1: attenua il contributo delle catecolamine alla risposta cardiaca. La selettività è relativa, non esclusiva.",
      "clinical": "La label US descrive controllo a breve termine della frequenza in specifiche tachicardie sopraventricolari e contesti perioperatori, con somministrazione endovenosa e monitoraggio.",
      "critical": "Ipotensione, bradicardia e disturbi di conduzione restano rischi rilevanti. La preferenza β1 non esclude broncospasmo; la breve durata non rende innocuo il farmaco.",
      "interactions": "L’associazione ravvicinata con verapamil endovenoso è controindicata nella label consultata. Il confronto non propone associazioni o dosaggi.",
      "learning": {
        "title": "Esmololo: separare selettività e durata",
        "body": "La selettività confronta l’interazione con sottotipi diversi; la durata descrive per quanto tempo l’intervento persiste. Sono due assi indipendenti. Esmololo preferisce β1 e viene rapidamente idrolizzato da esterasi eritrocitarie: non è necessario attribuirgli un nuovo recettore per spiegare la reversibilità temporale dell’effetto. Il recupero dopo la fine dell’infusione non coincide con una garanzia di sicurezza in ogni condizione.\n\nNel laboratorio il cuore evidenzia l’antagonismo; i bronchi rimangono un pannello di incertezza, perché una preferenza relativa non equivale a protezione assoluta di β2. Non vengono calcolate dosi, concentrazioni o percentuali di blocco. La scheda non aggiunge un profilo PK quantitativo.\n\nStato regolatorio: il catalogo storico segnala un ritiro per questa identità e per il cloridrato. Esiste una label US aggiornata il 28 ottobre 2026. Questi dati non dimostrano un ritiro globale né attestano disponibilità attuale in Italia; la discrepanza resta esplicitamente aperta."
      },
      "learningLinks": [
        {
          "target": "ADRB1",
          "label": "β1 · preferenza principale"
        },
        {
          "target": "ADRB2",
          "label": "β2 · limite della selettività"
        }
      ],
      "learningLabs": [
        {
          "id": "beta-selectivity",
          "label": "Confronta cuore e bronchi"
        }
      ],
      "references": [
        {
          "id": "beta-esmolol-us",
          "supports": "Meccanismo, impieghi delimitati e rischi; nessun nuovo valore PK."
        },
        {
          "id": "beta-esmolol-uk",
          "supports": "Meccanismo, impieghi delimitati e rischi; nessun nuovo valore PK."
        },
        {
          "id": "beta-reading",
          "supports": "Meccanismo, impieghi delimitati e rischi; nessun nuovo valore PK."
        }
      ],
      "quizAvailable": false,
      "checkedAt": "2026-12-03",
      "review": "Nuova sintesi di identità già presente. Fonte di prodotto US/UK; disponibilità italiana non verificata. Non revisione clinica indipendente."
    }
  ]
};

export function expandBetaSummaries(editorial){
 const extra={
 propranololo:{title:'Propranololo: lo stesso antagonista in due tessuti',body:'Propranololo antagonizza β1 e β2. Nel cuore riduce il sostegno adrenergico; nei bronchi può limitare il rilassamento mediato da β2. Il broncospasmo non deriva da un agonismo β2 del farmaco. Il confronto animato mantiene la medesima via iniziale Gs–cAMP e distingue ciò che il tessuto fa con quel segnale.\n\nLa controregolazione metabolica è un altro contesto: possono attenuarsi segnali adrenergici come la tachicardia nell’ipoglicemia, ma non scompaiono necessariamente tutti i sintomi. Un esperimento animale con adrenalina prima e dopo propranololo non predice la pressione dopo una prima dose terapeutica. Nel documento UK consultato l’ipertensione resta fra le indicazioni: autorizzazione, scelta preferenziale nelle linee guida e appropriatezza individuale sono domande differenti. Asma/bronchospasmo pregressi e interazioni con farmaci che deprimono la conduzione richiedono attenzione specifica.',refs:['beta-propranolol','beta-esmolol-uk'],target:'ADRB1'},
 salbutamolo:{title:'Salbutamolo: broncodilatazione e controllo della malattia',body:'Salbutamolo attiva preferenzialmente β2. Gs favorisce la produzione di cAMP e l’attivazione di PKA; nella muscolatura liscia bronchiale questa via sostiene il rilassamento attraverso più effettori. Non è corretto trasferire qui l’effetto contrattile osservato nel cardiomiocita. Nel laboratorio il segnale iniziale è comune, mentre cambia la risposta del tessuto.\n\nLa broncodilatazione non sostituisce il controllo antinfiammatorio dell’asma. Un bisogno crescente del farmaco può segnalare peggioramento; la scheda non propone escalation autonome. Il documento UK richiama tremore, tachicardia, ipokaliemia e possibile broncospasmo paradosso. La preferenza β2 e la via inalatoria non equivalgono ad assenza di effetti sistemici. Propranololo può contrastare l’effetto broncodilatatore: il modello mostra l’opposizione farmacologica, non un’associazione da utilizzare.',refs:['beta-salbutamol'],target:'ADRB2'}
 };
 for(const[id,x]of Object.entries(extra)){const d=editorial.drugs.find(d=>d.id===id);if(!d||d.references?.some(r=>r.id==='beta-reading'))continue;
 d.learning={...d.learning,title:x.title,body:(d.learning?.body?d.learning.body+'\n\n':'')+x.body};
 d.learningLinks=[...(d.learningLinks||[]),{target:x.target,label:x.target+' · approfondisci il recettore'}];
 d.learningLabs=[...(d.learningLabs||[]),{id:'beta-selectivity',label:'Confronta cuore e bronchi'}];
 d.references=[...(d.references||[]),...x.refs.map(id=>({id,supports:'Approfondimento selezionato; contesto precedente conservato.'})),{id:'beta-reading',supports:'Letture, conflitti e limiti; PK precedente conservato.'}];d.checkedAt='2026-12-03';
 }
}
