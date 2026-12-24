# LocandAlternativa: sito vetrina e gestionale (bozza)

- `pronti/vetrina.html`: il sito. Si apre con doppio clic.
- `pronti/gestionale-locale.html`: per il titolare. Prenotazioni, menu, orari e copia dei dati.
- `pronti/gestionale-interno.html`: per Andrea e Tommaso. In più testi, foto, «Da verificare» e pubblicazione.
- `sorgenti/config.js`: tutti i dati del cliente, in un solo file.

## Modificare e pubblicare
1. Apri `gestionale-interno.html` nel browser, sempre lo stesso: i dati restano lì.
2. Correggi menu, orari e contatti. L'anteprima si aggiorna mentre scrivi.
3. Completa «Da verificare», inserisci il numero WhatsApp e togli «Bozza dimostrativa».
4. Premi «Scarica il sito»: `index.html` è il sito completo, da caricare su un hosting. Hosting e dominio sono da scegliere.

## Quando il titolare cambia menu o orari
Lui: Dati > Scarica le modifiche, e vi manda il file. Voi: Sito > Carica i dati, poi Scarica il sito e pubblicate.

## Nuovo cliente
Copia la cartella, cambia `sorgenti/config.js`, poi `node sorgenti/crea.js` (serve Node.js).
Nel gestionale cambia anche la chiave `K` e il nome in alto. L'illustrazione è da pub: per altre attività metti una foto.

## Limiti
- Il gestionale non ha accesso con password e non si sincronizza tra dispositivi.
- Non inserire dati di clienti veri finché è una prova: servono prima un archivio protetto e l'informativa privacy.
- Le richieste non arrivano da sole nel gestionale: si incolla il messaggio WhatsApp.

## Perché così
Pagine HTML singole, senza server né canoni: poco da mantenere e niente che si rompe. I caratteri sono dentro il file, nessuna chiamata a Google Fonts.
