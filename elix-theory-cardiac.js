/* Sintesi originale; intervalli e limiti nel registro di lettura. */
export const THEORY_CARDIAC={
  "id": "antiaritmici",
  "volume": 6,
  "title": "Antiaritmici: nodo, conduzione e ripolarizzazione",
  "lead": "Distingui la proteina, il tessuto e il circuito. Confronta flecainide, adenosina e amiodarone nel laboratorio animato.",
  "format": "extended",
  "reviewedAt": "2026-12-03",
  "reviewStatus": "revisione_editoriale_mirata_eseguita_non_validazione_clinica",
  "readingManifest": "./data/cardiac-excitability-reading.json",
  "coverage": "Otto sezioni, sei autoverifiche e confronto originale. Non intero corso né guida terapeutica.",
  "sections": [
    {
      "id": "cardiac-01",
      "title": "Prima il tessuto: il cuore non ha un solo potenziale d’azione",
      "text": "Nel miocardio atriale, ventricolare e nel sistema di Purkinje, la salita rapida del potenziale dipende soprattutto dall’ingresso di sodio attraverso canali voltaggio-dipendenti. Nelle cellule nodali centrali, invece, la depolarizzazione iniziale si affida maggiormente a correnti del calcio. Dire che nel nodo manca la salita rapida sodica non significa che manchi una fase di depolarizzazione: cambiano il meccanismo e la velocità.\n\nNel miocita ventricolare, dopo la salita iniziale, correnti entranti e uscenti sostengono il plateau. Il prevalere delle correnti ripolarizzanti riporta poi il potenziale verso il livello di riposo. Nel nodo senoatriale quel livello non resta stabile: durante la diastole più correnti cooperano all’avvicinamento spontaneo alla soglia. La corrente If è una componente di questo processo, non l’unico generatore del ritmo.\n\nQuesta differenza di tessuto precede la classificazione dei farmaci. Modificare NaV1.5 nel miocardio e modificare la conduzione del nodo AV non sono interventi equivalenti. Anche quando il risultato osservato è un rallentamento, bisogna chiedere che cosa rallenta: la generazione dell’impulso, il suo passaggio attraverso il nodo oppure la propagazione nel miocardio. Il laboratorio mantiene distinti i due tessuti e non disegna un ECG a partire da una singola cellula.",
      "refs": [
        "K-CA",
        "R-CA",
        "C-CA"
      ],
      "cardiacLab": true
    },
    {
      "id": "cardiac-02",
      "title": "Canali aperti, inattivati e recuperati: la memoria del battito precedente",
      "text": "Un canale del sodio non si descrive con le sole parole acceso e spento. Può essere chiuso ma disponibile, aperto, oppure inattivato e temporaneamente incapace di riaprirsi. Il ritorno a potenziali più negativi favorisce il recupero dall’inattivazione; il tempo disponibile e il potenziale di membrana modificano quanti canali possono partecipare alla risposta successiva.\n\nUn bloccante può legarsi con affinità e cinetiche differenti agli stati del canale. L’effetto osservato dipende allora non soltanto dalla concentrazione, ma dalla storia recente dell’attività elettrica. Se gli impulsi arrivano più vicini, può esserci meno tempo per recuperare dal blocco. Questa dipendenza dall’uso aiuta a capire perché una sequenza rapida renda più evidente il rallentamento con alcuni farmaci. Non significa che ogni bloccante del sodio abbia la stessa cinetica.\n\nLa durata del potenziale d’azione e il periodo refrattario sono concetti distinti. La prima riguarda l’andamento del voltaggio; il secondo riguarda la possibilità di evocare una risposta utile e propagata. Un tessuto può avere quasi completato la ripolarizzazione ma non aver recuperato sufficiente disponibilità dei canali. Ridurre tutto a una curva più lunga o più corta farebbe perdere proprio questa refrattarietà successiva alla ripolarizzazione.",
      "refs": [
        "K-CA",
        "R-CA",
        "C-CA"
      ]
    },
    {
      "id": "cardiac-03",
      "title": "Automaticità, attività innescata e rientro: tre problemi diversi",
      "text": "Un’aritmia può dipendere dalla formazione anomala di impulsi, dalla loro propagazione o da entrambe. L’automaticità alterata riguarda la capacità di raggiungere spontaneamente la soglia. Le post-depolarizzazioni sono invece oscillazioni collegate a un potenziale precedente: quelle precoci si sviluppano prima che la ripolarizzazione sia completa; quelle tardive compaiono dopo e sono spesso connesse a squilibri del calcio intracellulare. Non sono due nomi per la stessa extrasistole.\n\nIl rientro richiede un percorso in cui l’impulso possa tornare a eccitare tessuto che ha recuperato. In uno schema semplice, un blocco unidirezionale impedisce il passaggio in un verso mentre l’impulso percorre una via alternativa; se ritorna quando la prima via è di nuovo eccitabile, il circuito può sostenersi. Un blocco bidirezionale stabile, nello stesso punto, non consente quel ritorno.\n\nRallentare la conduzione può interrompere un circuito, ma in altri contesti può contribuire a renderlo possibile. Anche allungare la refrattarietà ha conseguenze che dipendono da percorso, eterogeneità e tempi di recupero. Da qui nasce il paradosso solo apparente della proaritmia: un farmaco che modifica un meccanismo coinvolto nell’aritmia può peggiorarne un altro. Il diagramma spiega il principio; non identifica il circuito presente in una persona.",
      "refs": [
        "K-CA",
        "R-CA"
      ]
    },
    {
      "id": "cardiac-04",
      "title": "Vaughan Williams: una mappa utile, da leggere con i suoi limiti",
      "text": "La classificazione classica distingue quattro gruppi: blocco dei canali del sodio, antagonismo beta-adrenergico, prevalente prolungamento della ripolarizzazione e blocco dei canali del calcio. Le sottoclassi Ia, Ib e Ic separano profili diversi dei bloccanti del sodio, comprese le cinetiche di interazione e gli effetti sul potenziale. La lettera non è una graduatoria di efficacia né una prescrizione per un determinato tracciato.\n\nMolte molecole attraversano più caselle. Amiodarone modifica più correnti e la risposta adrenergica; anche sotalolo non va descritto come un puro intervento selettivo sul potassio, perché possiede attività beta-bloccante. Verapamil e diltiazem aiutano a collegare il blocco del calcio alla conduzione nodale, ma la funzione del calcio nel plateau ventricolare non è identica alla sua funzione nella salita nodale.\n\nLe proposte di classificazione ampliata presenti nelle slide includono correnti pacemaker, giunzioni comunicanti e meccanismi che modificano il substrato della malattia. Il fatto che un bersaglio sia inserito in una tabella non prova l’esistenza di una terapia approvata per quel gruppo. La classificazione resta utile per organizzare il ragionamento se, accanto alla classe, si specificano molecola, tessuto, meccanismo dell’aritmia e limiti dell’evidenza.",
      "refs": [
        "K-CA",
        "R-CA",
        "C-CA",
        "F-CA"
      ]
    },
    {
      "id": "cardiac-05",
      "title": "Flecainide: conduzione, QRS e selezione del contesto",
      "text": "La flecainide rende evidente la differenza tra depolarizzazione e ripolarizzazione. Il blocco sodico e il recupero lento riducono la disponibilità della corrente necessaria alla salita rapida nei tessuti interessati. Il segnale impiega più tempo a propagarsi; non bisogna tradurre automaticamente questa azione in un prolungamento uniforme del plateau di ogni cellula cardiaca.\n\nSull’ECG il QRS descrive la sequenza di attivazione ventricolare, mentre il QT comprende depolarizzazione e ripolarizzazione. Nel documento UK la flecainide può allargare il QRS e quindi allungare anche il QT, con una variazione del JT molto più contenuta. La frase storica “non prolunga il QT” è perciò troppo assoluta. Non si può leggere ogni aumento del QT come se derivasse dal medesimo blocco delle correnti ripolarizzanti.\n\nLa scelta clinica richiede inoltre un substrato compatibile. Le fonti correnti limitano l’impiego in presenza di cardiopatia strutturale o coronarica e disfunzione ventricolare; le esperienze dopo infarto mostrano che la soppressione delle extrasistoli non garantisce maggiore sopravvivenza. Il capitolo conserva questa distinzione fra un effetto elettrofisiologico e un esito clinico. Non propone una strategia di assunzione autonoma né una soglia individuale di sicurezza.",
      "refs": [
        "K-CA",
        "R-CA",
        "cardiac-flec",
        "cardiac-esc-af"
      ],
      "targetLinks": [
        {
          "id": "SCN5A",
          "label": "NaV1.5 · disponibilità e conduzione"
        }
      ]
    },
    {
      "id": "cardiac-06",
      "title": "Adenosina: un recettore può modificare la conduzione nodale",
      "text": "L’adenosina permette di passare dal canale al recettore. A1, codificato da ADORA1, è accoppiato a proteine Gi/o. La segnalazione riduce l’attività dell’adenilato ciclasi e può attivare canali del potassio attraverso componenti della proteina G. Il risultato nodale comprende iperpolarizzazione e minore sostegno alle correnti depolarizzanti. Il nucleoside non deve essere trasformato in un bloccante diretto del canale del calcio per spiegare il rallentamento del nodo AV.\n\nQuando il nodo AV è parte necessaria di un circuito da rientro, una sua interruzione transitoria può interrompere la tachicardia. Se l’attività aritmica continua negli atri indipendentemente da quel nodo, ridurre il passaggio verso i ventricoli non equivale a eliminare l’origine atriale. È il motivo per cui osservare meglio l’attività atriale e convertire il ritmo sono risultati differenti.\n\nLa FA preeccitata è un limite essenziale del ragionamento: secondo ESC, gli agenti che frenano il nodo AV, compresa adenosina, vanno evitati in questo scenario. Non è corretto trasferire qui l’indicazione delle tachicardie parossistiche da rientro che coinvolgono il nodo. L’infusione diagnostica per stress di perfusione presente nella scheda storica resta un altro contesto, con prodotto e finalità distinti.",
      "refs": [
        "R-CA",
        "C-CA",
        "cardiac-ado",
        "cardiac-esc-svt"
      ],
      "targetLinks": [
        {
          "id": "ADORA1",
          "label": "A1 · dal recettore alle correnti"
        }
      ]
    },
    {
      "id": "cardiac-07",
      "title": "Amiodarone: la classe III non esaurisce il farmaco",
      "text": "Amiodarone è un esempio di farmacologia su più bersagli. Il prolungamento della ripolarizzazione ne spiega la collocazione nella classe III, ma il profilo comprende anche effetti sulle correnti sodiche e calciche e sulla risposta adrenergica. Tessuti diversi e condizioni di esposizione differenti non devono quindi essere compressi in un’unica curva identica per tutto il cuore. Nel laboratorio la curva è una rappresentazione qualitativa di contributi selezionati.\n\nIl rischio di torsione di punta non è proporzionale in modo semplice al solo allungamento del QT. Il documento di prodotto riconosce un rischio proaritmico: interazioni, alterazioni elettrolitiche e disturbi della conduzione ne modificano il contesto. Un rischio relativamente diverso da quello di un altro antiaritmico non significa assenza di rischio né superiorità universale.\n\nLa distribuzione tissutale e la lenta eliminazione aiutano a comprendere effetti persistenti e interazioni che possono continuare dopo la sospensione. La sorveglianza non riguarda soltanto l’elettricità cardiaca: tiroide, polmone e fegato sono esempi di organi rilevanti. Il collegamento alla terapia tiroidea approfondisce un problema già trattato nell’atlante. I numeri PK della scheda conservano popolazione e fonte originarie: la tabella delle slide non è usata per creare una nuova media o un intervallo corretto per intuito.",
      "refs": [
        "K-CA",
        "R-CA",
        "F-CA",
        "cardiac-amio"
      ],
      "targetLinks": [
        {
          "id": "KCNH2",
          "label": "hERG · un contributo alla ripolarizzazione"
        }
      ]
    },
    {
      "id": "cardiac-08",
      "title": "Frequenza sinusale, conduzione AV e rischio: tenere separate le domande",
      "text": "Il nodo senoatriale genera il ritmo; il nodo AV regola il passaggio dell’attivazione dagli atri ai ventricoli. Ridurre la frequenza sinusale e ridurre la risposta ventricolare a un’aritmia atriale non sono sinonimi. Ivabradina blocca canali HCN coinvolti in If: non agisce sequestrando cAMP. Il cAMP è invece un modulatore fisiologico dei canali HCN e attiva anche PKA in altre parti della segnalazione. Sono legami e passaggi diversi.\n\nI beta-bloccanti riducono la stimolazione adrenergica; verapamil e diltiazem modificano correnti del calcio; adenosina attiva A1. La convergenza di alcuni effetti sul nodo non rende intercambiabili controindicazioni, durata d’azione e indicazioni. Una stessa parola, “rallentamento”, può nascondere interventi su proteine e sedi differenti.\n\nPer studiare una scheda, ricostruisci quindi quattro passaggi: quale proteina è coinvolta, quale tessuto ne dipende, quale componente dell’aritmia viene modificata e quale limite impedisce di generalizzare il beneficio. Alla valutazione del rischio contribuiscono cardiopatia, funzione ventricolare, elettroliti, organi di eliminazione e farmaci concomitanti. Il laboratorio serve a esercitare queste distinzioni: non riconosce aritmie da ECG e non sceglie un trattamento. Il percorso clinico comprende informazioni che il modello non contiene.",
      "refs": [
        "K-CA",
        "R-CA",
        "C-CA",
        "F-CA"
      ],
      "targetLinks": [
        {
          "id": "HCN4",
          "label": "HCN4 · automatismo sinusale"
        }
      ]
    }
  ],
  "drugs": [
    "amiodarone",
    "ivabradina",
    "verapamil",
    "diltiazem",
    "flecainide",
    "adenosina"
  ],
  "targets": [
    "KCNH2",
    "SCN5A",
    "HCN4",
    "ADORA1"
  ],
  "references": [
    {
      "id": "K-CA",
      "title": "Katzung · elettrofisiologia e antiaritmici",
      "detail": "IX italiana 2014 / XII originale 2012; PDF 272–275, 278–281, 287–289, 292; stampate 252–255, 258–261, 267–269, 272. Lettura circoscritta."
    },
    {
      "id": "R-CA",
      "title": "Rang & Dale · cuore e antiaritmici",
      "detail": "VIII italiana 2016; PDF 390, 392, 408, 410–411. Annotazioni manoscritte escluse."
    },
    {
      "id": "C-CA",
      "title": "Collino · Farmacologia II",
      "detail": "Raccolta 2026–27; PDF 219–226, 230–235. Pagine immagine 221 e 234 controllate visivamente; non intero corso."
    },
    {
      "id": "F-CA",
      "title": "Collino · sbobine",
      "detail": "Lezione 4 del 04/11/2025: PDF 82–83, interne 16–17. Lezione 5 del 05/11/2025: PDF 84–86, interne 1–3; riuso di pagine già presenti, non nuova lettura unica."
    },
    {
      "id": "cardiac-flec",
      "title": "Flecainide acetato · SmPC UK",
      "url": "https://www.medicines.org.uk/emc/product/3086/smpc",
      "detail": "Testo 12/06/2026; emc 18/06/2026 · 4.1, 4.3–4.5, 5.1"
    },
    {
      "id": "cardiac-ado",
      "title": "Adenosina iniettabile · SmPC UK",
      "url": "https://www.medicines.org.uk/emc/product/3337/smpc",
      "detail": "Testo 18/02/2026; emc 05/03/2026 · 4.1–4.5 e 5.1; nessuna posologia trasferita"
    },
    {
      "id": "cardiac-amio",
      "title": "Amiodarone orale · SmPC UK",
      "url": "https://www.medicines.org.uk/emc/product/101141/smpc",
      "detail": "Testo 07/10/2026; emc 14/10/2026 · 4.3–4.4, 5.1–5.2 selezionati; non nuovo profilo PK"
    },
    {
      "id": "cardiac-esc-svt",
      "title": "ESC 2019 · tachicardie sopraventricolari",
      "url": "https://doi.org/10.1093/eurheartj/ehz467",
      "detail": "2019; controllo indice ESC 03/12/2026 · Estratti 9.1.2 e 11.3.10.1: nodo AV e FA preeccitata"
    },
    {
      "id": "cardiac-esc-af",
      "title": "ESC 2024 · fibrillazione atriale",
      "url": "https://academic.oup.com/eurheartj/article/45/36/3314/7738779",
      "detail": "2024; controllo 03/12/2026 · Estratti sulla cardioversione farmacologica e selezione dei pazienti; non intera guida"
    },
    {
      "id": "cardiac-reading",
      "title": "Eccitabilità cardiaca · letture e limiti",
      "url": "./data/cardiac-excitability-reading.json",
      "detail": "03/12/2026 · Pagine, edizioni, conflitti, revisione"
    }
  ],
  "checks": [
    {
      "question": "La fase 0 manca nelle cellule nodali?",
      "answer": "No. Manca la tipica salita rapida sodica del miocardio a risposta veloce; la salita nodale dipende soprattutto dal calcio."
    },
    {
      "question": "Ripolarizzazione completata significa sempre recupero dell’eccitabilità?",
      "answer": "No. La disponibilità dei canali e il recupero dal blocco possono ritardare la risposta utile."
    },
    {
      "question": "Un QT più lungo indica sempre lo stesso effetto?",
      "answer": "No. Anche un QRS più largo contribuisce al QT; depolarizzazione e ripolarizzazione vanno distinte."
    },
    {
      "question": "Adenosina interrompe ogni aritmia atriale?",
      "answer": "No. Frenare il nodo AV non elimina un circuito atriale indipendente; la FA preeccitata ha rischi specifici."
    },
    {
      "question": "Amiodarone è un bloccante selettivo di hERG?",
      "answer": "No. Il profilo coinvolge più correnti e la risposta adrenergica."
    },
    {
      "question": "Ivabradina blocca il cAMP?",
      "answer": "No. Blocca HCN; il cAMP è un modulatore fisiologico del canale."
    }
  ],
  "moleculeLinks": [
    {
      "id": "CHEMBL652",
      "label": "Flecainide"
    },
    {
      "id": "CHEMBL477",
      "label": "Adenosina"
    },
    {
      "id": "CHEMBL633",
      "label": "Amiodarone"
    }
  ],
  "review": "Sintesi originale e riconciliazione del solo integratore; non revisione clinica indipendente."
};
