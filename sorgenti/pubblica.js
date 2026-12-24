// Mette una configurazione dentro la vetrina e restituisce una pagina HTML pronta da pubblicare
function creaSito(html, cfg) {
  const c = JSON.parse(JSON.stringify(cfg)); delete c.verifiche;
  const e = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
  html = html.replace(/<title>.*?<\/title>/, () => "<title>" + e(c.nome) + "</title>")
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + e(c.tipo + " a " + c.luogo + ". " + c.frase))
    .replace(/\/\*CONFIG-INIZIO\*\/[\s\S]*?\/\*CONFIG-FINE\*\//, () => "/*CONFIG-INIZIO*/const CONFIG = " + JSON.stringify(c).replace(/</g,"\\u003c") + ";/*CONFIG-FINE*/");
  return c.demo ? html : html.replace(/<meta name="robots"[^>]*>\n?/, "");
}
