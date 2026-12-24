// node crea.js  ->  rigenera ../pronti/ (serve solo se si cambia grafica o codice)
const fs=require("fs"), vm=require("vm"), L=f=>fs.readFileSync(__dirname+"/"+f,"utf8");
const {creaSito,CONFIG}=vm.runInNewContext(L("pubblica.js")+L("config.js")+";({creaSito,CONFIG})");
const font=[["Saira Stencil One",400,"saira"],["Barlow",400,"barlow-400"],["Barlow",600,"barlow-600"]].map(([n,w,f])=>`@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(__dirname+"/font/"+f+".woff2").toString("base64")}) format("woff2")}`).join("\n");
const base=f=>L(f).replace("/*FONT*/",()=>font).replace("/*COMUNE*/",()=>L("comune.js"));
const v=base("vetrina.html");
const js=o=>JSON.stringify(o).replace(/</g,"\\u003c");
fs.writeFileSync(__dirname+"/../pronti/vetrina.html",creaSito(v,CONFIG));
// VETRINA va inserita per ultima: contiene gli stessi segnaposto
const gest=(file,locale)=>{ const c={...CONFIG,verifiche:locale?[]:CONFIG.verifiche};
  fs.writeFileSync(__dirname+"/../pronti/"+file,base("gestionale.html").replace("/*PUBBLICA*/",()=>L("pubblica.js")).replace(/\/\*CONFIG-INIZIO\*\/const CONFIG = \{\};/,()=>"const CONFIG = "+js(c)+";").replace("const LOCALE = false","const LOCALE = "+locale).replace('const VETRINA = "";/*VETRINA*/',()=>"const VETRINA = "+js(v)+";")); };
gest("gestionale-locale.html",true); gest("gestionale-interno.html",false);
