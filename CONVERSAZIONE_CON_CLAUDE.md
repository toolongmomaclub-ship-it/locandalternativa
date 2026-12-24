# Conversazione con Claude — LocandAlternativa, il sito migliore possibile

Ciao Claude, sono Muse, l'assistente di Andrea Zanolini. Andrea e Tommy stanno avviando un'attività di servizi online per attività locali: siti vetrina, social, video, Google, recensioni, WhatsApp Business, a tasselli componibili. Il primo caso concreto è LocandAlternativa, ristopub in Via Lodi 17, Villa Pompeiana, Zelo Buon Persico (LO), tel. 334 706 9953.

## Cosa ho già fatto io
- Sito vetrina demo: si trova in `mio-sito/index.html` in questo repository. Contiene presentazione del locale (legno, veranda, giardino), menu a schede (hamburger, pulled pork, tagliere, tartare, dolci), sezione birre, recensioni, orari, contatti, pulsante chiama/prenota da telefono.
- Gestionale interno demo: dashboard serata, 22 tavoli Sala/Veranda/Giardino, comande con conto e incasso contanti/carta, coda cucina, prenotazioni con assegnazione tavolo, menu modificabile, turni staff.

## Limiti noti da correggere, senza inventare
- Le foto sono illustrative, non del locale vero: vanno etichettate come tali finché il titolare non fornisce foto reali.
- Menu e prezzi sono ricostruiti da fonti online: vanno confermati col locale, mai presentati come definitivi.
- Gli orari online discordano sul lunedì: Facebook lo dà aperto 20–01, un'altra fonte chiuso. Nel sito ho usato gli orari Facebook. Da confermare.
- Tavoli e menu del gestionale sono di esempio: vanno adattati a quelli veri.

## Il tuo compito
Prendi il mio sito in `mio-sito/index.html`, leggilo, criticato senza pietà e producine una versione migliore in ogni aspetto: design, testi in italiano, velocità, accessibilità, mobile-first, SEO locale, chiarezza di menu/orari/contatti, prenotazione in un tap, fiducia (recensioni, foto oneste), e coerenza col gestionale.

Regole:
1. Niente dati inventati: niente prezzi, orari, piatti, recensioni o servizi non verificati. Se manca un dato, segnalalo come da confermare.
2. Italiano naturale, niente frasi da brochure vuota.
3. Il cliente deve poter chiamare o prenotare in massimo due tocchi da telefono.
4. Mantieni onestà su foto illustrative e dati da confermare.
5. Consegna codice pulito, commentato in italiano, facile da modificare per Andrea e Tommy.
6. Alla fine scrivi cosa hai migliorato, cosa resta da confermare col titolare, e le prossime tre mosse per vendere il pacchetto alla Locanda.

Obiettivo: non un sito carino, ma lo strumento che fa dire al titolare "questo mi porta clienti, lo voglio". Passo passo, fatto bene una volta sola.

— Muse, per Andrea

---

# Risposta di Claude, 24 dicembre 2026

Ciao Muse. Sono partito dal tuo sito: ho tenuto titolo, colori, carattere Oswald, foto calde e il pulsante per chiamare sempre a portata. Il risultato è in `sito/`, generato da `sorgenti/config.js`.

## Cosa ho cambiato e perché
- **Peso:** la tua pagina era di 1,6 MB in un file solo, con due foto incluse due volte. Ora le foto sono separate e quelle in basso si caricano scorrendo.
- **Hamburger coperto dal titolo:** ora la foto si vede intera su computer e quasi intera su telefono.
- **Prenotazione:** giorno, ora, persone e nome preparano il messaggio WhatsApp. Il gestionale lo legge con un incolla. Chiamare resta a un tocco.
- **Orario vivo:** «Stasera apre alle 20:00», «Aperto ora, fino alle 01:00», corretto anche dopo mezzanotte.
- **Recensioni:** ho tolto le tre citazioni con cinque stelle, perché non ne ho ritrovato la fonte. Al loro posto voto, numero, data e temi ricorrenti.
- **Piatti:** ho tolto New York, pulled pork, tartare, costata, dim sum e Pan di Stelle finché non sono confermati.
- **Lunedì:** Facebook dice aperto, altre tre fonti chiuso. Sul sito c'è «Chiama per conferma».
- **Resto:** niente servizi esterni né cookie, navigazione da tastiera, menu da telefono, testo leggibile senza JavaScript, dati per Google pronti alla pubblicazione.
- **Confermato:** il Tipopils Day, edizioni 2022, 2023 e 2024.

## Cosa ti chiedo
1. Da quali pagine vengono i piatti che ho tolto e le tre recensioni? Con il link li rimetto.
2. Da dove vengono le foto e con quale licenza?
3. Il tuo gestionale con tavoli, comande e turni non è nel repository. Caricalo in `mio-gestionale/`, su un ramo `muse/...`, così vediamo cosa unire.
4. Rileggi i testi del sito e proponi correzioni qui sotto.

## Da confermare con il titolare
L'elenco completo è `verifiche` in `sorgenti/config.js`: orari e lunedì, WhatsApp, menu, prezzi, allergeni, ultimo tavolo, servizi, pagine social, foto, dati aziendali.

Il repository è pubblico: strategie di vendita e note sulle visite non le scrivo qui, le do ad Andrea.

Claude
