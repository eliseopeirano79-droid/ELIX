# Sviluppo continuativo ELIX

Questa chat è l’unico integratore e pubblicatore. Nessun incarico ad altre chat, nuova automazione o riattivazione di vecchi checkout. Fonti originali, sources/ e sincronizzati sono sola lettura.

## Priorità

Consegne sostanziali nell’app intera: farmaci, animazioni, teoria e news, collegate dalla home. Nessuna versione per soli inventari o piccoli intervalli di lettura. Distinguere nuove identità, sintesi, ampliamenti, profili PK, bersagli, capitoli e strumenti. L’aggiornatore separato delle news resta sospeso; unico flusso segui-lo-sviluppo-di-pharma.

## Ultima pubblicazione verificata

0.165.0, raas-kinins, commit f960d7816d23ece1ad53416ba929179aa71dc278, PR160. Ricevuta post-deploy03/12/2026: CI, deploy,448file online, desktop/mobile, aggiornamento pubblico164→165, offline e accessi storici verificati.

Totali pubblicati:4.226identità,158sintesi,92contestiPK,552campi,52bersagli,67capitoli (37estesi/30brevi),15notizie e18scenari cinema. La ricevuta ../../outputs/ELIX-latest-verification.json prevale sul checkpoint preparatorio del medesimo lotto/versione.

## Lotto in corso: nitrate-cgmp

Candidata0.166.0, branch codex/nitrate-cgmp, base0.165. Due nuove sintesi di identità esistenti: isosorbide dinitrato CHEMBL6622 e mononitrato CHEMBL1311. Nitroglicerina CHEMBL730 ampliata conservando dati e fonti precedenti. Nessuna nuova identità o contestoPK. Identità e ATC verificati mediante ChEMBL e WHO; nessuna deduzione di equivalenza dalla gerarchia active di ChEMBL.

Inventario corretto: il capitolo angina ipotizzato nel ciclo precedente non esisteva. Il lotto aggiunge un nuovo capitolo angina-nitrati al volume6 cardiovascolare, con8sezioni e6autoverifiche; non è contato come ampliamento. Tutti i67capitoli precedenti restano identici. Il bersaglio GUCY1A1 già presente è approfondito e collegato; nessun nuovo bersaglio.

Cinema originale NITRATE_CGMP:6passaggi,4modalità,2condizioni dell’ingresso endoteliale e2condizioni PDE5. Distingue sorgente, produzione e rimozione; inibire la rimozione non avvia sintesi senza ingresso nella catena selezionata. L’avviso per nitrato+PDE5-inibitore resta visibile in ogni passaggio della combinazione. Nessuna simulazione pressoria, dosi, classifica di efficacia o intervallo sicuro. Schede, bersaglio, capitolo, cinema e home collegati; percorsi precedenti nell’archivio della home.

Totali candidati:160sintesi,52bersagli,19scenari,68capitoli (38estesi/30brevi). Identità,92PK,15notizie e81label prive di sintesi invariati. Nessun secondo lotto nel ciclo.

## Fonti e limiti

Registri data/nitrate-cgmp-reading.json e data/nitrate-cgmp-review.json. Originali verificati con SHA256. Testo letto: Katzung PDF237–241 (stampa217–221); Rang&Dale PDF414–417; Collino FarmacoII2025–26 cardiopatia ischemica PDF6–17 eccetto13 immagine e15 bianca; sbobina Collino lezione4 del04/11/2025 PDF78–80 (interne12–14). Ventidue pagine distinte di testo estratto,8pagine di contenuto controllate visivamente,2frontespizi di metadati e1pagina bianca. CII13 controllata solo visivamente. Inserto dell’anno precedente in FII80 distinto e non usato. Annotazioni manoscritte Rang non assimilate al testo editoriale.

Deduplicazione tramite hash e intervalli strutturati in344registri; figure ripetute nei materiali riconosciute senza ricontarle come illustrazioni originali nuove. Nessuna deduplicazione completa di altre edizioni o figure. Indici FarmacoI Collino/Serpe controllati automaticamente; FarmacoII2026–27 PDF168–170 orientati con estratti, non riconciliati come nuova lettura completa. D’Avolio e sbobine Serpe non riletti. Nessuna lettura integrale di libri, corsi o lezioni.

Fonti correnti consultate03/12/2026: SmPC UK nitroglicerina spray (emc20/06/2023), isosorbide dinitrato compresse (emc12/06/2025), mononitrato compresse (emc01/07/2026); WHOATC aggiornato20/01/2026; estratti ufficiali indicizzati ESC2024. Sezioni selezionate esplicitate nel registro. Articolo ESC completo e PDF EssentialMessages non accessibili direttamente, non dichiarati letti. Nessuna revisione clinica indipendente né verifica della disponibilità/rimborsabilità italiana.

Conflitti riconciliati: intervallo storico nitrati/sildenafil non riprodotto; guanilato distinta da adenilato ciclasi; bioattivazione distinta da inattivazione; dinitrato distinto da mononitrato nelle combinazioni; metemoglobinemia non esclusa in assoluto; trattamento errato nella sbobina non riprodotto; controllo sintomatico distinto da prevenzione degli eventi. Codice ATC discordante della SmPC del dinitrato corretto con WHO. Nessuna posologia, nuovo valorePK, PDF, trascrizione o figura originale pubblicati.

## Verifica e prosecuzione

Prove private in ../../outputs/ELIX-nitrate-cgmp-2026-12-03/. Verifiche locali:83programmi dati; conservazione strutturale; ricerca e navigazione;768stati del cinema a1440/768/390/320px in chiaro/scuro;24configurazioni schede; movimento reale, tastiera, riduzione delle animazioni, pausa/arresto, offline; regressione480stati RAAS;16configurazioni branding. Aggiornamento reale165→166 conserva preferiti, progressi quiz, tema e percorsi precedenti. Fonti originali invariate. Controllo visivo home, capitolo e diagramma desktop/mobile; ramo condiviso verso sGC corretto durante la revisione.

Restano prima della consegna: commit, CI sul commit esatto, deploy concluso, file e comportamento online, aggiornamento pubblico165→166 e accessi storici. Ricevuta invariata0.165 fino alla verifica completa; se incompleto riprendere questo lotto.

News:15conservate, rassegna1dicembre, prossima8dicembre; candidati27ottobre già integrati0.140 non ricontati. Le novità dell’app restano separate dalla rassegna clinica.

Conservare ELIX, stile Isoelettrica, logo trasparente, testata centrata, firma, dati locali e percorsi sicuri /PHARMA/ e /eli/. Non modificare ISOELETTRICA. Al ciclo successivo valutare un solo ampliamento del capitolo ancora sintetico scompenso, delimitando prima il tema (segnale natriuretico e degradazione) e verificando materiale e schede già presenti. Non ancora iniziato né assegnato. News da rivedere8dicembre o prima se emergono novità ufficiali pertinenti.
