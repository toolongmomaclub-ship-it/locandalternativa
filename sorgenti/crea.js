// node sorgenti/crea.js  ->  rigenera sito/ e pronti/
// sito/   : la cartella da mettere online
// pronti/ : file singoli che si aprono con doppio clic
const fs = require("fs"), vm = require("vm"), crypto = require("crypto"), Q = __dirname + "/", R = Q + "../", L = f => fs.readFileSync(Q + f, "utf8");
const { creaSito, valori, riempi, testoPrivacy, coloriCss, CONFIG } = vm.runInNewContext(L("comune.js") + L("sito.js") + L("config.js") + ";({creaSito,valori,riempi,testoPrivacy,coloriCss,CONFIG})", { console });
const c = CONFIG, a = c.azienda;

// un sito vero non si crea se manca qualcosa di obbligatorio
if (!c.demo) {
  const manca = [[/^https:\/\//.test(c.dominio), "dominio"], [c.contatti.telefono, "telefono"], [a.ragione, "ragione sociale"], [a.piva, "partita IVA"], [a.email, "email"], [a.conservazione, "tempo di conservazione dei dati"], [!c.orariDaConfermare, "conferma degli orari"], ...c.verifiche.map(v => [v.fatto, "verifica: " + v.voce])].filter(x => !x[0]).map(x => "- " + x[1]);
  if (manca.length) { console.error("Sito non creato. Prima completa in config.js:\n" + manca.join("\n")); process.exit(1); }
}

const b64 = f => fs.readFileSync(Q + f).toString("base64"), scrivi = (f, t) => fs.writeFileSync(R + "sito/" + f, t);
const FONT = [["Oswald", 500, "oswald-500"], ["Oswald", 700, "oswald-700"], ["Public Sans", 400, "public-400"], ["Public Sans", 600, "public-600"]];
const caratteri = dentro => FONT.map(([n, w, f]) => `@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(${dentro ? "data:font/woff2;base64," + b64("font/" + f + ".woff2") : "font/" + f + ".woff2"}) format("woff2")}`).join("\n") + "\n";
const nomi = fs.readdirSync(Q + "img").filter(f => f.endsWith(".webp"));
const foto = dentro => Object.fromEntries(nomi.filter(f => !dentro || !f.endsWith("-m.webp")).map(f => [f.replace(".webp", ""), dentro ? "data:image/webp;base64," + b64("img/" + f) : "img/" + f]));
const js = o => JSON.stringify(o).replace(/</g, "\\u003c"), codice = L("comune.js") + L("pagina.js");

// 1. cartella da pubblicare: stile e codice in file separati, così il browser li conserva
fs.rmSync(R + "sito", { recursive: true, force: true }); for (const d of ["sito/img", "sito/font", "pronti"]) fs.mkdirSync(R + d, { recursive: true });
const css = caratteri(false) + L("stile.css").replace("{{colori}}", coloriCss(c)), v = t => crypto.createHash("sha256").update(t).digest("hex").slice(0, 8);
scrivi("stile.css", css); scrivi("pagina.js", codice);
const esterni = f => L(f).replace("<style>/*STILE*/</style>", () => `<link rel="preload" href="/font/oswald-700.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="/stile.css?v=${v(css)}">`).replace("<script>/*CODICE*/</script>", () => `<script src="/pagina.js?v=${v(codice)}" defer></script>`);
const F = { ...foto(false), pagine: true };
// percorsi relativi, così il sito funziona anche in una sottocartella (la 404 invece li vuole assoluti)
const relativi = h => h.replace(/(href|src)="\/(?!\/)/g, (t, k) => `${k}="./`);
scrivi("index.html", relativi(creaSito(esterni("vetrina.html"), c, F)));
const pagina = (file, titolo, descrizione, testo) => { const h = riempi(esterni("pagina.html"), { ...valori(c, F, file), titoloPagina: `${titolo}, ${c.nome}`, descrizione, testo }); scrivi(file, file === "404.html" ? h.replace(/(href|src)="(img|font|privacy)/g, (t, k, x) => `${k}="/${x}`) : relativi(h)); };
pagina("privacy.html", "Privacy", `Come ${c.nome} usa i dati di chi prenota.`, `<h1>Privacy</h1>${testoPrivacy(c)}<p class="azioni"><a class="btn pieno" href="/">Torna al sito</a></p>`);
pagina("404.html", "Pagina non trovata", "La pagina cercata non esiste.", `<h1>Questa pagina non c'è</h1><p>Forse il link è vecchio o scritto male. Il menu e la prenotazione sono sulla pagina principale.</p><p class="azioni"><a class="btn pieno" href="/">Vai alla pagina principale</a><a class="btn" href="/#prenota">Prenota un tavolo</a></p>`);
for (const d of ["img", "font"]) for (const f of fs.readdirSync(Q + d)) fs.copyFileSync(Q + d + "/" + f, R + "sito/" + d + "/" + f);
for (const f of fs.readdirSync(Q + "icone")) fs.copyFileSync(Q + "icone/" + f, R + "sito/" + f);
fs.copyFileSync(Q + "favicon.svg", R + "sito/favicon.svg");
scrivi("sito.webmanifest", JSON.stringify({ name: c.nome, short_name: c.nome, lang: "it", start_url: "./", display: "browser", background_color: c.colori.principale, theme_color: c.colori.principale, icons: [192, 512].map(n => ({ src: `icona-${n}.png`, sizes: `${n}x${n}`, type: "image/png" })) }, null, 1));
// in demo Google può leggere la pagina, e dentro trova "non indicizzare"
const dom = c.dominio.replace(/\/$/, "");
scrivi("robots.txt", "User-agent: *\nAllow: /\n" + (dom ? `Sitemap: ${dom}/sitemap.xml\n` : ""));
if (dom) scrivi("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", "privacy.html"].map(p => `<url><loc>${dom}/${p}</loc></url>`).join("\n")}\n</urlset>\n`);

// sicurezza e cache: _headers per Netlify e Cloudflare Pages, .htaccess per hosting Apache
const sicuro = { "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; manifest-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'", "Strict-Transport-Security": "max-age=31536000", "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY", "Referrer-Policy": "strict-origin-when-cross-origin", "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()", ...(c.demo ? { "X-Robots-Tag": "noindex" } : {}) };
const lunga = "public, max-age=31536000, immutable", media = "public, max-age=604800";
scrivi("_headers", `/*\n${Object.entries(sicuro).map(([k, x]) => `  ${k}: ${x}`).join("\n")}\n${[["/stile.css", lunga], ["/pagina.js", lunga], ["/font/*", lunga], ["/img/*", media]].map(([p, x]) => `${p}\n  Cache-Control: ${x}`).join("\n")}\n`);
scrivi(".htaccess", `ErrorDocument 404 /404.html\n<IfModule mod_rewrite.c>\nRewriteEngine On\nRewriteCond %{HTTPS} off\nRewriteCond %{HTTP:X-Forwarded-Proto} !https\nRewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]\n</IfModule>\n<IfModule mod_headers.c>\n${Object.entries(sicuro).map(([k, x]) => `Header always set ${k} "${x}"`).join("\n")}\n<FilesMatch "\\.(css|js|woff2)$">\nHeader set Cache-Control "${lunga}"\n</FilesMatch>\n<FilesMatch "\\.(webp|jpg|png|svg)$">\nHeader set Cache-Control "${media}"\n</FilesMatch>\n</IfModule>\n<IfModule mod_deflate.c>\nAddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript image/svg+xml\n</IfModule>\nAddType font/woff2 .woff2\nAddType image/webp .webp\nAddType application/manifest+json .webmanifest\n`);

// 2. file singoli
const intero = L("vetrina.html").replace("/*STILE*/", () => caratteri(true) + L("stile.css")).replace("/*CODICE*/", () => codice), FD = foto(true);
fs.writeFileSync(R + "pronti/vetrina.html", creaSito(intero, c, FD));
// VETRINA va inserita per ultima: contiene gli stessi segnaposto
const gest = (file, locale) => { const k = { ...c, verifiche: locale ? [] : c.verifiche };
  fs.writeFileSync(R + "pronti/" + file, L("gestionale.html").replace("/*FONT*/", () => caratteri(true)).replace("/*COMUNE*/", () => L("comune.js")).replace("/*SITO*/", () => L("sito.js")).replace(/\/\*CONFIG-INIZIO\*\/const CONFIG = \{\};\/\*CONFIG-FINE\*\//, () => "const CONFIG = " + js(k) + ";").replace("const LOCALE = false", "const LOCALE = " + locale).replace('const VETRINA = "", FOTO = {};/*VETRINA*/', () => "const VETRINA = " + js(intero) + ", FOTO = " + js(FD) + ";")); };
gest("gestionale-locale.html", true); gest("gestionale-interno.html", false);
console.log("Creato" + (c.demo ? " come bozza dimostrativa." : ": sito pronto per la pubblicazione."));
