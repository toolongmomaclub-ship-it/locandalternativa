// UNICO FILE DA CAMBIARE PER UN NUOVO CLIENTE.
// prezzo: null = non ancora confermato (sul sito appare "–"). Non inventare: chiedere al titolare.
const CONFIG = {
  demo: true, // true = bozza: pulsanti finti, avviso in alto, non indicizzata da Google
  nome: "LocandAlternativa",
  tipo: "Pub di campagna",
  luogo: "Villa Pompeiana, Zelo Buon Persico",
  frase: "Hamburger, carne alla griglia e birre artigianali, in mezzo ai campi.",
  colori: { principale: "#123f49", accento: "#d93f25", chiaro: "#f6d98b" },
  fotoHero: "", // vuoto = illustrazione. Altrimenti "data:image/jpeg;base64,..." o "foto/hero.jpg"
  contatti: { telefono: "", whatsapp: "", indirizzo: "Via Lodi 17, 26839 Villa Pompeiana, Zelo Buon Persico (LO)",
    mappa: "https://www.google.com/maps/search/?api=1&query=LocandAlternativa+Via+Lodi+17+Zelo+Buon+Persico",
    facebook: "https://www.facebook.com/people/LocandAlternativa/100039732345908/", instagram: "" },
  recensioni: { media: 4.5, numero: 1487, fonte: "Google", data: "23 dicembre 2026",
    temi: ["Gli hamburger, con la carne cotta come si deve", "Le bruschette e i taglieri da dividere in tavola", "Il personale, cordiale e veloce"] },
  menuNota: "Piatti citati nelle recensioni pubbliche. Listino completo e prezzi da confermare con il locale.",
  menu: [
    { sezione: "Dalla griglia", voci: [
      { nome: "Hamburger", descrizione: "Il piatto più citato da chi ci è stato", prezzo: null, disponibile: true },
      { nome: "Carne alla griglia", descrizione: "Tagli da confermare con la cucina", prezzo: null, disponibile: true },
      { nome: "Filetto", descrizione: "", prezzo: null, disponibile: true } ] },
    { sezione: "Da dividere", voci: [
      { nome: "Tagliere di salumi e formaggi", descrizione: "Abbondante, per più persone", prezzo: null, disponibile: true },
      { nome: "Bruschette della casa", descrizione: "", prezzo: null, disponibile: true } ] },
    { sezione: "Da bere", voci: [
      { nome: "Birre artigianali", descrizione: "Con una selezione fuori menù che ruota", prezzo: null, disponibile: true },
      { nome: "Cocktail", descrizione: "", prezzo: null, disponibile: true } ] },
    { sezione: "Dolci", voci: [
      { nome: "Tiramisù Alternativo", descrizione: "", prezzo: null, disponibile: true } ] } ],
  posto: { titolo: "Casse di legno, bottiglie e campagna intorno",
    testo: "Un pub nella campagna dell'Oasi Ca' Granda, vicino al Parco Ittico Paradiso, arredato con casse di legno e bottiglie.",
    servizi: ["Parcheggio interno", "Tavoli anche all'aperto", "Accesso per disabili", "Asporto"] },
  // da domenica (0) a sabato (6); null = chiuso
  orari: [["19:30","01:00"], null, ["20:00","01:00"], ["20:00","01:00"], ["20:00","01:00"], ["19:30","02:00"], ["19:30","02:00"]],
  orariDaConfermare: true,
  chiusure: [], // date straordinarie "AAAA-MM-GG"
  // Uso interno: NON finisce nel sito pubblicato
  verifiche: [
    { voce: "Orari", valore: "Lunedì chiuso, mar–gio 20–01, ven–sab 19:30–02, dom 19:30–01", fonte: "Pagine Gialle, Sluurpy e Tripadvisor concordano; Fondazione Ca' Granda dice tutti i giorni 19:30–24", fatto: false },
    { voce: "Telefono", valore: "334 706 9953 oppure 02 9066 9410", fonte: "Cellulare: Fondazione e Tripadvisor. Fisso: Pagine Gialle. Chiedere quale usare per WhatsApp", fatto: false },
    { voce: "Menu e prezzi", valore: "Nessun listino aggiornato trovato", fonte: "Fotografare il menu in sala", fatto: false },
    { voce: "Recensioni Google", valore: "4,5 su 1.487", fonte: "Dal documento di progetto: ricontrollare su Google Maps il giorno della visita", fatto: false },
    { voce: "Instagram", valore: "Non trovato", fonte: "Confermare in app o con il titolare", fatto: false },
    { voce: "Facebook", valore: "Una pagina esiste, circa 5.000 mi piace", fonte: "Verificare che sia gestita dal locale e quando ha pubblicato l'ultima volta", fatto: false },
    { voce: "Servizi", valore: "Parcheggio, tavoli fuori, accesso disabili, asporto", fonte: "Pagine Gialle, Restaurant Guru, Facebook", fatto: false },
    { voce: "Foto e logo", valore: "Mancano: sul sito c'è un'illustrazione", fonte: "Prima sessione foto, con permesso scritto del titolare", fatto: false } ]
};
