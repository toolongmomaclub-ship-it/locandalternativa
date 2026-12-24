// node sorgenti/crea.js  ->  rigenera sito/ e pronti/
// sito/   : la cartella da mettere online (pagina, foto e caratteri separati: più veloce)
// pronti/ : file singoli che si aprono con doppio clic
const fs = require("fs"), vm = require("vm"), Q = __dirname + "/", R = Q + "../", L = f => fs.readFileSync(Q + f, "utf8");
const { creaSito, CONFIG } = vm.runInNewContext(L("comune.js") + L("sito.js") + L("config.js") + ";({creaSito,CONFIG})", { console });
const nomi = fs.readdirSync(Q + "img").filter(f => f.endsWith(".webp")), b64 = f => fs.readFileSync(Q + f).toString("base64");
const FONT = [["Oswald", 500, "oswald-500"], ["Oswald", 700, "oswald-700"], ["Public Sans", 400, "public-400"], ["Public Sans", 600, "public-600"]];
const caratteri = dentro => FONT.map(([n, w, f]) => `@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(${dentro ? "data:font/woff2;base64," + b64("font/" + f + ".woff2") : "font/" + f + ".woff2"}) format("woff2")}`).join("\n");
const foto = dentro => Object.fromEntries(nomi.map(f => [f.replace(".webp", ""), dentro ? "data:image/webp;base64," + b64("img/" + f) : "img/" + f]));
const base = (f, dentro) => L(f).replace("/*FONT*/", () => caratteri(dentro)).replace("/*COMUNE*/", () => L("comune.js"));
const js = o => JSON.stringify(o).replace(/</g, "\\u003c");

// 1. cartella da pubblicare
fs.rmSync(R + "sito", { recursive: true, force: true }); fs.mkdirSync(R + "sito/img", { recursive: true }); fs.mkdirSync(R + "sito/font"); fs.mkdirSync(R + "pronti", { recursive: true });
fs.writeFileSync(R + "sito/index.html", creaSito(base("vetrina.html", false).replace('<link rel="icon"', '<link rel="preload" href="font/oswald-700.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="icon"'), CONFIG, foto(false)));
for (const f of fs.readdirSync(Q + "img")) fs.copyFileSync(Q + "img/" + f, R + "sito/img/" + f);
for (const f of fs.readdirSync(Q + "font")) fs.copyFileSync(Q + "font/" + f, R + "sito/font/" + f);
fs.writeFileSync(R + "sito/robots.txt", CONFIG.demo ? "User-agent: *\nDisallow: /\n" : "User-agent: *\nAllow: /\n");

// 2. file singoli
const v = base("vetrina.html", true), F = foto(true);
fs.writeFileSync(R + "pronti/vetrina.html", creaSito(v, CONFIG, F));
// VETRINA va inserita per ultima: contiene gli stessi segnaposto
const gest = (file, locale) => { const c = { ...CONFIG, verifiche: locale ? [] : CONFIG.verifiche };
  fs.writeFileSync(R + "pronti/" + file, base("gestionale.html", true).replace("/*SITO*/", () => L("sito.js")).replace(/\/\*CONFIG-INIZIO\*\/const CONFIG = \{\};\/\*CONFIG-FINE\*\//, () => "const CONFIG = " + js(c) + ";").replace("const LOCALE = false", "const LOCALE = " + locale).replace('const VETRINA = "", FOTO = {};/*VETRINA*/', () => "const VETRINA = " + js(v) + ", FOTO = " + js(F) + ";")); };
gest("gestionale-locale.html", true); gest("gestionale-interno.html", false);
