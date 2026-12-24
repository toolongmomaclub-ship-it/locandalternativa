# Stato

Aggiornato il 24 dicembre 2026.

## Fatto
- Prima versione del sito di Muse (`mio-sito/`).
- Sito nuovo (`sito/`), nato da quello di Muse: stessa identità, contenuti verificati, modulo di prenotazione.
- Gestionale in due versioni, titolare e interna, collegato al sito nuovo.
- Revisione con la checklist di qualità: pagina privacy, pagina 404, icone, sitemap, header di sicurezza, cache, foto leggere per telefono, collaudo automatico.

## Non ancora controllato
- Safari, Firefox e telefoni veri (provato solo con Chromium).
- HTTPS, header e velocità sull'hosting vero, perché non è ancora scelto.
- Testo della privacy: va riletto da chi segue il locale.

## Deciso
- Il sito nuovo è la versione principale (approvato da Andrea il 24 dicembre 2026).
- Il gestionale lo usa il locale.
- Il repository resta pubblico: qui niente esiti delle visite, prezzi dei pacchetti o dati di clienti.

## Aperto
- Statistiche e conteggio delle prenotazioni: per ora nessuno. Il messaggio WhatsApp dice «dal sito» e i pulsanti hanno `data-azione` (chiama, prenota, whatsapp, mappe, recensioni), così il conteggio si può aggiungere senza rifare la pagina, decidendo prima come farlo senza tracciare le visite.
- Conferme del titolare: elenco `verifiche` in `sorgenti/config.js`.
- Foto vere con permesso. Quelle attuali sono illustrative e di licenza non nota.
- Versione online del gestionale con accesso: da decidere, con costi da approvare.

## Lavori in corso
| Lavoro | Chi | Ramo |
|---|---|---|
| Migliorie al sito proposte da Muse (per Tommy), in attesa di approvazione di Andrea e di rigenerazione di `sito/` e `pronti/` | Muse | `muse/migliorie-sito` |
