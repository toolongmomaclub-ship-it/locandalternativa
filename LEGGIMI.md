# LocandAlternativa: sito vetrina e gestionale (proposta)

- `sito/`: la cartella da mettere online.
- `pronti/vetrina.html`: lo stesso sito in un file solo, da aprire con doppio clic.
- `pronti/gestionale-locale.html`: per il titolare. Prenotazioni, menu, orari, dati.
- `pronti/gestionale-interno.html`: per Andrea e Tommaso. In più testi, foto, «Da verificare» e pubblicazione.
- `sorgenti/config.js`: tutti i dati del cliente, in un solo file.
- `mio-sito/`: la prima versione di Muse, da cui è nato questo sito.

## Modificare
- **Testi, menu, orari:** `sorgenti/config.js`, poi `node sorgenti/crea.js` (serve Node.js). Rigenera `sito/` e `pronti/`.
- **Foto:** sostituisci i file in `sorgenti/img/` con lo stesso nome (formato WebP), poi `node sorgenti/crea.js`.
- **Senza Node.js:** apri `gestionale-interno.html`, modifica e premi «Scarica il sito». Ottieni un `index.html` completo.
- Le modifiche nel gestionale restano in quel browser: non cambiano `config.js`.

## Pubblicare
1. Completa `verifiche`, `azienda` (ragione sociale, partita IVA), `contatti.whatsapp` e `dominio` in `config.js`.
2. Sostituisci tutte le foto con quelle vere.
3. Metti `demo: false` e lancia `node sorgenti/crea.js`: spariscono gli avvisi, WhatsApp diventa vero e Google può trovare il sito.
4. Carica il contenuto di `sito/` sull'hosting. Hosting e dominio sono da scegliere.

## Quando il titolare cambia menu o orari
Lui: Dati > Scarica le modifiche, e vi manda il file. Voi: Sito > Carica i dati, poi Scarica il sito e pubblicate.

## Nuovo cliente
Copia la cartella, cambia `config.js` e le foto. Nel gestionale cambia anche la chiave `K` e il nome in alto.

## Limiti
- Il gestionale non ha accesso con password e non si sincronizza tra dispositivi. Niente dati di clienti veri finché è una prova.
- Le richieste arrivano su WhatsApp: nel gestionale si incolla il messaggio.
