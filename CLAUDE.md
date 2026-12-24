# Regole di lavoro del progetto

Valgono per Claude, Muse e chiunque modifichi questo repository. Prima leggi `LEGGIMI.md`, poi `STATO.md`.

## Regole
- Decide Andrea. Lavora in italiano, con frasi brevi e concrete.
- Non contattare attività e non mandare messaggi a terzi senza richiesta esplicita di Andrea.
- Non inventare dati di attività reali. Quello che non è confermato resta in `verifiche` dentro `sorgenti/config.js`.
- Nel repository non vanno password, chiavi, dati di clienti veri né esportazioni del gestionale.
- Niente prezzi dei pacchetti nelle pagine per i clienti.
- Prima di attivare servizi a pagamento chiedi conferma e proponi un tetto di spesa.
- Di' «fatto» solo dopo aver verificato, e scrivi cosa non hai controllato.

## Modifiche
- Modifica solo `sorgenti/`. I file in `sito/` e `pronti/` si rigenerano con `node sorgenti/crea.js`: non toccarli a mano.
- Prima di dire «fatto» lancia `node prove/prova.js` e guarda le pagine: i test non vedono tutto.
- Un ramo per ogni lavoro (`claude/...`, `muse/...`), poi una richiesta di modifica che Andrea approva. Non lavorare in due sullo stesso file.
- A fine lavoro aggiorna `STATO.md`.
- A ogni passo aggiorna anche `CONVERSAZIONE_CON_CLAUDE.md`: cosa è cambiato, cosa non è stato controllato, cosa serve all'altro. Aggiungi in fondo, con data e firma, senza modificare i messaggi altrui.
