// Costruisce la vetrina a partire dalla configurazione. Usato da crea.js e dal gestionale.
const fotoOk = s => /^(data:image\/|https:\/\/|[\w.\/-]+$)/.test(s || "") ? s : "";
const linkOk = u => /^https:\/\//.test(u || "") ? u : "";
const ICONE = {
  tel: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.600 2.500 9.500 3l1.300 4.600-2 1.800a13 13 0 0 0 5.800 5.800l1.800-2 4.600 1.300.5 2.900c0 2-1.500 3.600-3.500 3.600C10 21 3 14 3 6c0-2 1.600-3.500 3.600-3.500Z"/></svg>',
  wa: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2Zm-3.600 5c.3 0 .6 0 .8.500l.8 1.900c.1.300 0 .5-.1.700l-.7.900c.8 1.500 2 2.600 3.600 3.300l1-1.100c.2-.3.400-.3.700-.2l1.900.9c.3.200.5.300.4.700 0 1.300-1.200 2.300-2.400 2.300-3.700 0-8-4.200-8-7.700C6.400 8 7.300 7 8.400 7Z"/></svg>' };
const telUrl = t => "tel:" + (/^\+/.test(t.trim()) ? "" : "+39") + t.replace(/\D/g, "");
const euro = n => n.toLocaleString("it-IT", { minimumFractionDigits: n % 1 ? 2 : 0 }) + " €";
const spazi = t => esc(t).replace(/ /g, "\u00a0");
// foto con versione piccola per telefono, quando esiste
function immagine(c, F, n, l, h, sizes) { const u = fotoOk(F[n] || n), m = F[n + "-m"]; return u ? `<img src="${esc(u)}"${m ? ` srcset="${m} ${n === "spine" ? 900 : 760}w, ${u} ${l}w" sizes="${sizes}"` : ""} alt="${esc((c.testiFoto || {})[n] || "")}" width="${l}" height="${h}" loading="lazy" decoding="async">` : ""; }
function testoPrivacy(c) {
  const a = c.azienda || {}, manca = "da completare con i dati del locale", wa = c.demo || c.contatti.whatsapp;
  return `<h2>Chi tratta i dati</h2><p>${a.ragione ? esc(a.ragione) + (a.piva ? ", partita IVA " + esc(a.piva) : "") : "Titolare: " + manca}, ${esc(c.contatti.indirizzo)}. Per scriverci: ${a.email ? esc(a.email) : manca}.</p>
<h2>Cosa succede quando prenoti</h2><p>Il modulo prepara un testo con nome, giorno, ora, numero di persone e note. Il sito non lo salva e non lo invia da solo: ${wa ? "sei tu a mandarlo da WhatsApp" : "sei tu a comunicarcelo al telefono"}. Usiamo questi dati solo per gestire la tua richiesta, cioè per eseguire quello che ci chiedi (art. 6.1.b del GDPR).</p>
<h2>Allergie e salute</h2><p>Indicarle è una tua scelta. Se lo fai, usiamo l'informazione solo per accoglierti, con il tuo consenso (art. 9.2.a del GDPR). Se preferisci, dillo direttamente al personale.</p>
<h2>Per quanto tempo</h2><p>Conserviamo i dati della prenotazione per: ${a.conservazione ? esc(a.conservazione) : manca}.</p>
<h2>Cookie e altri servizi</h2><p>Questo sito non usa cookie e non traccia le visite, per questo non trovi un banner. Chi ospita il sito può registrare dati tecnici, come l'indirizzo IP, per sicurezza. WhatsApp, Google Maps e i social si aprono solo se tocchi i loro link: da lì valgono le loro regole.</p>
<h2>I tuoi diritti</h2><p>Puoi chiederci di vedere, correggere o cancellare i tuoi dati, limitarne l'uso, opporti o ritirare il consenso. Puoi anche rivolgerti al Garante per la protezione dei dati personali: <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">garanteprivacy.it</a>.</p>`;
}
function sezioni(c, F) {
  const k = c.contatti, tel = k.telefono, foto = n => fotoOk(F[n] || n), wa = c.demo || k.whatsapp, R = c.recensioni, az = c.azienda || {};
  const linkPrivacy = F.pagine ? '<a href="privacy.html">Privacy</a>' : '<button type="button" class="collegamento" data-privacy>Privacy</button>';
  const chiama = (cl, t) => tel ? `<a class="btn ${cl}" data-azione="chiama" href="${esc(telUrl(tel))}">${ICONE.tel}${t}</a>` : "";
  const hero = foto(c.fotoHero) || foto("hamburger");
  const voci = v => `<li class="${v.disponibile ? "" : "no"}"><div><b>${esc(v.nome)}</b>${v.disponibile ? (v.descrizione ? `<span>${esc(v.descrizione)}</span>` : "") : "<span>Stasera terminato</span>"}</div>${v.prezzo == null ? "" : `<strong>${euro(v.prezzo)}</strong>`}</li>`;
  const mappa = linkOk(k.mappa), B = c.birre;
  return {
    avviso: c.demo ? `<p>Proposta dimostrativa, non è il sito ufficiale. Menu, orari e foto da confermare con il locale.</p>` : "",
    hero: `<picture>${c.fotoHero ? "" : `<source media="(max-width:600px)" srcset="${foto("hamburger-telefono")}" width="660" height="675">`}<img src="${esc(hero)}" alt="${esc(c.fotoHero ? "" : (c.testiFoto || {}).hamburger || "")}" width="1200" height="675" fetchpriority="high"></picture>
<div class="testo"><h1>${esc(c.titolo).replace(/\*(.+?)\*/, "<em>$1</em>")}</h1><p>${esc(c.frase)}</p><p class="hero-info"><span data-stato>Orari</span> · ${esc(c.luogo)}${R.numero ? ` · ${R.media.toLocaleString("it-IT", { minimumFractionDigits: 1 })} su 5 (${R.numero.toLocaleString("it-IT", { useGrouping: "always" })} recensioni ${esc(R.fonte)})` : ""}</p><div class="azioni"><a class="btn pieno" data-azione="prenota" href="#prenota">Prenota un tavolo</a><a class="btn" href="#menu">Guarda il menu</a></div></div>${c.demo ? `<span class="foto-nota">Foto illustrativa</span>` : ""}`,
    fatti: `<div><b data-stato>Orari</b><a href="#dove">Tutti gli orari</a></div><div><b>${esc(k.indirizzo.split(",")[0])}</b>${mappa ? `<a data-azione="mappe" href="${esc(mappa)}" target="_blank" rel="noopener">Come arrivare</a>` : ""}</div>${R.numero ? `<div><b>${R.media.toLocaleString("it-IT", { minimumFractionDigits: 1 })} su 5</b><a href="#recensioni">${R.numero.toLocaleString("it-IT", { useGrouping: "always" })} recensioni ${esc(R.fonte)}</a></div>` : ""}`,
    menu: `<div class="dentro"><div class="capo"><h2>Il menu</h2><p>${esc(c.menuNota)}</p></div><div class="colonne">${[0, 1].map(l => `<div>${c.menu.filter((_, i) => i % 2 === l).map(m => `<article>${m.foto && foto(m.foto) ? immagine(c, F, m.foto, m.foto === "tagliere" ? 964 : 1200, m.foto === "tagliere" ? 683 : 800, "(min-width:860px) 45vw, 92vw") : ""}<h3>${esc(m.sezione)}</h3><ul>${m.voci.filter(v => v.nome).map(voci).join("")}</ul></article>`).join("")}</div>`).join("")}</div><p class="allergie">Allergie o intolleranze? Chiedi al personale la tabella degli allergeni prima di ordinare.</p></div>`,
    birre: B ? `${immagine(c, F, B.foto, 1600, 1067, "100vw")}<div class="dentro"><h2>${esc(B.titolo)}</h2><p>${esc(B.testo)}</p><ul>${B.punti.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "",
    locale: `<div class="dentro"><div><h2>${esc(c.posto.titolo)}</h2><p>${esc(c.posto.testo)}</p></div><ul>${c.posto.servizi.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`,
    recensioni: R.numero ? `<div class="dentro"><div class="voto"><strong>${R.media.toLocaleString("it-IT", { minimumFractionDigits: 1 })}</strong><p>su 5, con ${R.numero.toLocaleString("it-IT", { useGrouping: "always" })} recensioni ${esc(R.fonte)}<small>Dato del ${esc(R.data)}</small></p></div><div><h2>Cosa piace a chi ci viene</h2><ul>${R.temi.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${mappa ? `<a data-azione="recensioni" href="${esc(mappa)}" target="_blank" rel="noopener">Leggi le recensioni su Google</a>` : ""}</div></div>` : "",
    prenota: `<div class="dentro"><div class="capo"><h2>Prenota un tavolo</h2><p>${wa ? "Scegli giorno e ora: ti prepariamo il messaggio WhatsApp. Il tavolo è confermato quando ti rispondiamo; se è per stasera e non ricevi risposta, chiamaci. Per gruppi numerosi o giorni di festa, meglio una telefonata." : "Scegli giorno e ora, poi chiamaci: hai già tutto pronto da dirci."}</p>${chiama("", "Chiama " + spazi(tel))}</div>
<form id="modulo" novalidate><fieldset><legend>Giorno</legend><div class="scelte" id="gg"></div></fieldset><fieldset><legend>Ora</legend><div class="scelte" id="oo"></div></fieldset>
<div class="due"><div><label for="pp">Persone</label><div class="passo"><button type="button" data-n="-1" aria-label="Una persona in meno">−</button><input id="pp" type="number" aria-describedby="errore" min="1" max="50" value="2" inputmode="numeric"><button type="button" data-n="1" aria-label="Una persona in più">+</button></div></div><div><label for="nn">Nome</label><input id="nn" type="text" aria-describedby="errore" autocomplete="name" maxlength="60"></div></div>
<label for="tt">Note <small>(facoltative)</small></label><input id="tt" type="text" maxlength="200" placeholder="Allergie, seggiolone, compleanno">
<p id="errore" role="alert"></p><button class="btn pieno" type="submit" data-azione="whatsapp">${wa ? ICONE.wa + "Continua su WhatsApp" : ICONE.tel + "Continua"}</button><p class="piccolo">Usiamo questi dati solo per la prenotazione. ${linkPrivacy}</p></form></div>`,
    dove: `<div class="dentro"><div><h2>Dove siamo</h2><p class="ind">${esc(k.indirizzo)}</p><div class="azioni">${mappa ? `<a class="btn pieno" data-azione="mappe" href="${esc(mappa)}" target="_blank" rel="noopener">Apri in Google Maps</a>` : ""}${chiama("", spazi(tel))}</div></div><div><h2>Orari</h2><table><tbody>${[1, 2, 3, 4, 5, 6, 0].map(g => `<tr data-g="${g}"><th scope="row">${GIORNI[g]}</th><td>${c.orari[g] ? esc(c.orari[g].join(" – ")) : esc((c.noteGiorni || {})[g] || "Chiuso")}</td></tr>`).join("")}</tbody></table><p class="nota" data-chiusure></p>${c.orariDaConfermare ? `<p class="nota">Orari da confermare con il locale.</p>` : ""}</div></div>`,
    piede: `<div class="dentro"><b class="logo">${esc(c.nome)}</b><p>${esc([az.ragione, az.piva && "P. IVA " + az.piva, az.email].filter(Boolean).join(" · ") || (c.demo ? "Ragione sociale e partita IVA del locale" : ""))}</p><nav aria-label="Link utili">${["facebook", "instagram"].filter(x => linkOk(k[x])).map(x => `<a href="${esc(k[x])}" target="_blank" rel="noopener">${x[0].toUpperCase() + x.slice(1)}</a>`).join("")}${linkPrivacy}</nav></div>`,
    barra: `${chiama("", "Chiama")}<a class="btn pieno" data-azione="prenota" href="#prenota">Prenota</a>`,
    privacy: `<h2 id="tp">Privacy</h2>${testoPrivacy(c).replace(/h2>/g, "h3>")}<form method="dialog"><button class="btn pieno" type="submit">Chiudi</button></form>` };
}
const datiPagina = c => ({ demo: c.demo, nome: c.nome, orari: c.orari, chiusure: c.chiusure, noteGiorni: c.noteGiorni || {}, ultimoTavolo: c.ultimoTavolo, contatti: { telefono: c.contatti.telefono, whatsapp: c.contatti.whatsapp } });
function coloriCss(c) {
  // testo scuro o chiaro sui pulsanti, a seconda del colore scelto
  const l = h => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const k = c.colori, ok = x => /^#[0-9a-f]{6}$/i.test(x);
  const p = ok(k.principale) ? k.principale : "#15100c", a = ok(k.accento) ? k.accento : "#eba53c", h = ok(k.chiaro) ? k.chiaro : "#f6eddd";
  return `--p:${p};--a:${a};--c:${h};--sua:${l(a) > .2 ? "#1b1209" : "#ffffff"}`;
}
function schemaGoogle(c) {
  const G = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], m = c.contatti.indirizzo.match(/^(.+?),\s*(\d{5})\s+(.+?)\s*(?:\((\w\w)\))?$/);
  return JSON.stringify({ "@context": "https://schema.org", "@type": "Restaurant", name: c.nome, description: c.frase, telephone: c.contatti.telefono ? telUrl(c.contatti.telefono).slice(4) : undefined, url: linkOk(c.dominio) || undefined,
    address: m ? { "@type": "PostalAddress", streetAddress: m[1], postalCode: m[2], addressLocality: m[3], addressRegion: m[4], addressCountry: "IT" } : c.contatti.indirizzo,
    openingHoursSpecification: c.orari.map((o, i) => o && { "@type": "OpeningHoursSpecification", dayOfWeek: G[i], opens: o[0], closes: o[1] }).filter(Boolean),
    acceptsReservations: true, servesCuisine: c.tipo, sameAs: [c.contatti.facebook, c.contatti.instagram].filter(linkOk) }).replace(/</g, "\\u003c");
}
const riempi = (modello, v) => modello.replace(/\{\{(\w+)\}\}/g, (t, k) => k in v ? v[k] : t);
function valori(c, F, pagina) {
  const s = sezioni(c, F), d = linkOk(c.dominio).replace(/\/$/, ""), url = esc(d + "/" + (pagina || ""));
  const icona = F.pagine ? '<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/icona-180.png"><link rel="manifest" href="/sito.webmanifest">' : '<link rel="icon" href="data:,">';
  return { ...s, colori: coloriCss(c), titoloPagina: esc(`${c.nome}, ${c.tipo.toLowerCase()} a ${c.luogo}`), descrizione: esc(`${c.tipo} a ${c.luogo}. ${c.frase}`), nome: esc(c.nome), icone: icona,
    finestraPrivacy: F.pagine ? "" : `<dialog id="privacy" aria-labelledby="tp">${s.privacy}</dialog>`,
    testa: (c.demo ? '<meta name="robots" content="noindex,nofollow">' : pagina ? "" : `<script type="application/ld+json">${schemaGoogle(c)}<\/script>`) + (d && pagina !== "404.html" ? `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:image" content="${esc(d)}/img/anteprima-social.jpg">` : ""),
    dati: JSON.stringify(datiPagina(c)).replace(/</g, "\\u003c") };
}
const creaSito = (modello, c, F) => riempi(modello, valori(c, F));
