// UNICO FILE DA CAMBIARE PER UN NUOVO CLIENTE.
// Non inventare: quello che non è confermato va in "verifiche". prezzo: null = non mostrato.
const CONFIG = {
  demo: true, // true = proposta: avviso in alto, WhatsApp simulato, nascosta a Google
  dominio: "", // es. "https://www.esempio.it", serve per Google e per l'anteprima sui social
  nome: "LocandAlternativa",
  tipo: "Ristopub",
  luogo: "Villa Pompeiana, Zelo Buon Persico",
  titolo: "La locanda *alternativa* alla solita serata", // tra asterischi la parola in colore
  frase: "Hamburger, carne alla griglia, taglieri da dividere e birre artigianali. A Villa Pompeiana, in campagna vicino a Zelo Buon Persico.",
  colori: { principale: "#15100c", accento: "#eba53c", chiaro: "#f6eddd" },
  fotoHero: "", // vuoto = hamburger; oppure un'altra foto
  // descrizioni lette ad alta voce a chi non vede le foto
  testiFoto: { hamburger: "Hamburger con patatine e due birre su un tagliere di legno", griglia: "Tagliata di carne alla griglia con sale e rosmarino", tagliere: "Tagliere di salumi con crostini, mozzarella e verdure sott'olio", spine: "Fila di spine per la birra sul bancone di legno" },
  contatti: { telefono: "334 706 9953", whatsapp: "", indirizzo: "Via Lodi 17, 26839 Villa Pompeiana, Zelo Buon Persico (LO)",
    mappa: "https://www.google.com/maps/search/?api=1&query=LocandAlternativa+Via+Lodi+17+Zelo+Buon+Persico",
    facebook: "https://www.facebook.com/people/LocandAlternativa/100039732345908/", instagram: "" },
  azienda: { ragione: "", piva: "", email: "", conservazione: "" }, // obbligatori sul sito vero. conservazione: es. "30 giorni dopo la visita"
  recensioni: { media: 4.5, numero: 1487, fonte: "Google", data: "23 dicembre 2026",
    temi: ["Gli hamburger, con la carne cotta al punto giusto", "Bruschette e taglieri, meglio se in compagnia", "La scelta delle birre, anche fuori menù", "Il personale, giovane e gentile"] },
  menuNota: "Ogni sera ci sono anche proposte e birre fuori menù: chiedi in sala. Le foto qui sotto sono illustrative, in attesa di quelle del locale.",
  // foto: "griglia", "tagliere", "hamburger", "spine" oppure niente
  menu: [
    { sezione: "Hamburger e panini", foto: "", voci: [
      { nome: "Hamburger", descrizione: "Il motivo per cui si torna", prezzo: null, disponibile: true },
      { nome: "Panini", descrizione: "Anche con proposte fuori menù", prezzo: null, disponibile: true },
      { nome: "Piadine", descrizione: "Farcite come vuoi", prezzo: null, disponibile: true },
      { nome: "Patate fritte", descrizione: "Servite nel secchiello", prezzo: null, disponibile: true } ] },
    { sezione: "Dalla griglia", foto: "griglia", voci: [
      { nome: "Fiorentina", descrizione: "Da condividere", prezzo: null, disponibile: true },
      { nome: "Filetto di manzo", descrizione: "Con contorno", prezzo: null, disponibile: true } ] },
    { sezione: "Da dividere", foto: "tagliere", voci: [
      { nome: "Tagliere di salumi e formaggi", descrizione: "Abbondante: chiamate rinforzi", prezzo: null, disponibile: true },
      { nome: "Bruschette della casa", descrizione: "Tra le più amate del locale", prezzo: null, disponibile: true },
      { nome: "Focacce", descrizione: "", prezzo: null, disponibile: true } ] },
    { sezione: "Dolci", foto: "", voci: [
      { nome: "Tiramisù Alternativo", descrizione: "La versione della casa", prezzo: null, disponibile: true },
      { nome: "Cheesecake", descrizione: "", prezzo: null, disponibile: true },
      { nome: "Panna cotta", descrizione: "", prezzo: null, disponibile: true } ] } ],
  birre: { titolo: "Birre artigianali, e qualcuna fuori menù", foto: "spine",
    testo: "Una selezione che ruota, così c'è sempre qualcosa da provare. LocandAlternativa è stata tra i locali del Tipopils Day di Birrificio Italiano nel 2022, 2023 e 2024.",
    punti: ["Selezione a rotazione", "Proposte fuori menù", "Cocktail"] },
  posto: { titolo: "Casse di legno, bottiglie e campagna intorno",
    testo: "Siamo nella campagna dell'Oasi Ca' Granda, vicino al Parco Ittico Paradiso. Dentro legno e bottiglie ovunque, fuori i tavoli per le sere d'estate.",
    servizi: ["Tavoli all'aperto", "Parcheggio interno", "Accesso per disabili", "Asporto"] },
  // da domenica (0) a sabato (6); null = chiuso
  orari: [["19:30","01:00"], null, ["20:00","01:00"], ["20:00","01:00"], ["20:00","01:00"], ["19:30","02:00"], ["19:30","02:00"]],
  noteGiorni: { 1: "Chiama per conferma" }, // testo al posto di "Chiuso" (qui le fonti sul lunedì non concordano)
  ultimoTavolo: "22:30", // ultimo orario proposto nel modulo di prenotazione
  orariDaConfermare: true,
  chiusure: [], // date straordinarie "AAAA-MM-GG"
  // Uso interno: NON finisce nel sito pubblicato
  verifiche: [
    { voce: "Orari", valore: "Lunedì: aperto o chiuso? Gli altri giorni: mar–gio 20–01, ven–sab 19:30–02, dom 19:30–01", fonte: "Facebook (letto da Muse) dà il lunedì aperto 20–01; Pagine Gialle, Sluurpy e Tripadvisor chiuso; Fondazione Ca' Granda tutti i giorni 19:30–24. Chiedere anche le chiusure per feste e ferie", fatto: false },
    { voce: "Telefono e WhatsApp", valore: "334 706 9953 (sul sito) oppure 02 9066 9410", fonte: "Cellulare: Fondazione e Tripadvisor. Fisso: Pagine Gialle. Chiedere se il cellulare riceve WhatsApp", fatto: false },
    { voce: "Menu e prezzi", valore: "I piatti sul sito vengono dalle recensioni, anche vecchie", fonte: "Fotografare il menu in sala e correggere piatti e prezzi", fatto: false },
    { voce: "Piatti non confermati", valore: "New York, pulled pork, tartare, costata, dim sum, tiramisù ai Pan di Stelle", fonte: "Erano nella versione di Muse, da fonti online che non ho ritrovato: tolti finché il locale non conferma", fatto: false },
    { voce: "Allergeni", valore: "Manca la tabella", fonte: "È obbligatoria per il locale: chiedere la loro e pubblicarla con il menu", fatto: false },
    { voce: "Ultimo tavolo", valore: "22:30 è un'ipotesi", fonte: "Chiedere a che ora chiude la cucina", fatto: false },
    { voce: "Recensioni Google", valore: "4,5 su 1.487", fonte: "Dal documento di progetto: ricontrollare su Google Maps il giorno della visita", fatto: false },
    { voce: "Servizi", valore: "Tavoli fuori, parcheggio, accesso disabili, asporto", fonte: "Pagine Gialle, Restaurant Guru, Facebook", fatto: false },
    { voce: "Facebook e Instagram", valore: "Una pagina Facebook esiste, Instagram non trovato", fonte: "Verificare quale pagina gestisce davvero il locale", fatto: false },
    { voce: "Foto", valore: "Sono illustrative, prese dalla versione di Muse", fonte: "Origine e licenza non note: sostituirle con foto vere del locale prima di pubblicare", fatto: false },
    { voce: "Prenotazioni e conteggio", valore: "Gruppi numerosi, giorni di festa e tempo di risposta da confermare; decidere come contare le richieste arrivate dal sito senza tracciare le visite", fonte: "I pulsanti hanno già l'attributo data-azione (chiama, prenota, whatsapp, mappe): manca solo la scelta su come raccogliere i conteggi rispettando la privacy", fatto: false },
    { voce: "Dati aziendali", valore: "Ragione sociale, partita IVA, email, per quanto si conservano i dati delle prenotazioni", fonte: "Servono a piè di pagina e nella privacy. Far rileggere il testo privacy a chi segue il locale", fatto: false } ]
};
