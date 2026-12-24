// Funzioni usate sia dalla vetrina sia dal gestionale
const GIORNI = ["Domenica","Lunedì","Martedì","Mercoledì","Giovedì","Venerdì","Sabato"];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const iso = d => d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
const daIso = s => { const [a,m,g] = s.split("-").map(Number); return new Date(a, m-1, g); };
const piuGiorni = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate()+n);
const orarioDi = (c, d) => c.chiusure.includes(iso(d)) ? null : c.orari[d.getDay()];
const minuti = t => { const [h,m] = t.split(":").map(Number); return h*60+m; };
// true se l'ora cade nell'apertura, anche quando si chiude dopo mezzanotte
const dentro = (o, t) => { const a=minuti(o[0]), z=minuti(o[1]), x=minuti(t); return z>a ? x>=a&&x<z : x>=a||x<z; };
{
const $ = i => document.getElementById(i);
let c = JSON.parse($("dati").textContent);
// sempre ora italiana, anche se chi guarda è all'estero
const adesso = () => new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Rome" }));
const due = n => String(n).padStart(2, "0");
function stato() {
  const n = adesso(), t = due(n.getHours()) + ":" + due(n.getMinutes()), x = minuti(t), ieri = orarioDi(c, piuGiorni(n, -1)), o = orarioDi(c, n);
  if (ieri && minuti(ieri[1]) < minuti(ieri[0]) && x < minuti(ieri[1])) return "Aperto ora, fino alle " + ieri[1];
  if (o && x < minuti(o[0])) return "Stasera apre alle " + o[0];
  if (o && dentro(o, t)) return "Aperto ora, fino alle " + o[1];
  if (!o && c.noteGiorni[n.getDay()] && !c.chiusure.includes(iso(n))) return "Oggi: " + c.noteGiorni[n.getDay()].toLowerCase();
  for (let i = 1; i < 15; i++) { const d = piuGiorni(n, i), p = orarioDi(c, d); if (p) return (o ? "Ora chiuso" : "Oggi chiuso") + ", riapre " + (i === 1 ? "domani" : GIORNI[d.getDay()].toLowerCase()) + " alle " + p[0]; }
  return "Chiuso per ferie";
}
function aggiorna() {
  document.querySelectorAll("[data-stato]").forEach(e => e.textContent = stato());
  const g = adesso().getDay(); document.querySelectorAll("tr[data-g]").forEach(e => e.classList.toggle("oggi", +e.dataset.g === g));
  const oggi = iso(adesso()), f = c.chiusure.filter(d => d >= oggi).sort().map(d => daIso(d).toLocaleDateString("it-IT", { day: "numeric", month: "long" }));
  document.querySelectorAll("[data-chiusure]").forEach(e => { e.textContent = f.length ? "Chiusure straordinarie: " + f.join(", ") + "." : ""; e.hidden = !f.length; });
}
// orari proposti ogni mezz'ora, dall'apertura all'ultimo tavolo
function orari(giorno) {
  const o = orarioDi(c, daIso(giorno)), n = adesso(); if (!o) return [];
  let fine = minuti(c.ultimoTavolo || "22:30"); const a = minuti(o[0]), z = minuti(o[1]) > a ? minuti(o[1]) : 1440; fine = Math.min(fine < a ? z : fine, z - 30);
  const r = []; for (let m = a; m <= fine; m += 30) if (giorno !== iso(n) || m > n.getHours() * 60 + n.getMinutes() + 15) r.push(due(m / 60 | 0) + ":" + due(m % 60)); return r;
}
const scelta = (n, v, h, on) => `<label><input type="radio" name="${n}" value="${v}" ${on ? "checked" : ""}><span>${h}</span></label>`;
const preso = n => (document.querySelector(`[name=${n}]:checked`) || {}).value;
function disegnaOre() { const v = preso("ora"), l = orari(preso("giorno") || ""); $("oo").innerHTML = l.map(o => scelta("ora", o, o, o === v)).join("") || "Nessun orario disponibile."; }
function disegnaGiorni() {
  if (!$("gg")) return; const g = []; for (let i = 0; g.length < 21 && i < 60; i++) { const d = iso(piuGiorni(adesso(), i)); if (orari(d).length) g.push([d, i]); }
  $("gg").innerHTML = g.map(([d, i], n) => { const x = daIso(d); return scelta("giorno", d, `<small>${i === 0 ? "Oggi" : i === 1 ? "Domani" : x.toLocaleDateString("it-IT", { weekday: "short" })}</small><b>${x.getDate()}</b><small>${x.toLocaleDateString("it-IT", { month: "short" })}</small>`, !n); }).join("") || "Nessun giorno disponibile."; disegnaOre();
}
const tel = () => c.contatti.telefono;
function mostra(titolo, testo, msg) { $("rt").textContent = titolo; $("rp").textContent = testo; $("rm").textContent = msg; $("rk").textContent = "Copia il messaggio"; $("rc").hidden = c.demo || !tel(); if (tel()) { $("rc").href = "tel:" + (/^\+/.test(tel().trim()) ? "" : "+39") + tel().replace(/\D/g, ""); $("rc").textContent = "Chiama " + tel().replace(/ /g, "\u00a0"); } $("riepilogo").showModal(); }
document.addEventListener("submit", e => {
  if (e.target.id !== "modulo") return; e.preventDefault();
  const n = $("nn").value.trim(), g = preso("giorno"), o = preso("ora"), p = Number($("pp").value);
  const err = !g ? ["Scegli il giorno.", "gg"] : !o ? ["Scegli l'ora.", "oo"] : !(Number.isInteger(p) && p >= 1 && p <= 50) ? ["Indica quante persone siete, da 1 a 50.", "pp"] : !n ? ["Scrivi il nome per la prenotazione.", "nn"] : null;
  $("errore").textContent = err ? err[0] : ""; for (const i of ["pp", "nn"]) $(i).setAttribute("aria-invalid", !!err && err[1] === i); if (err) { const x = $(err[1]); (x.matches("input") ? x : x.querySelector("input") || x).focus(); return; }
  const m = `Ciao! Vorrei prenotare un tavolo (dal sito).\nNome: ${n}\nData: ${g.split("-").reverse().join("/")}\nOra: ${o}\nPersone: ${p}` + ($("tt").value.trim() ? `\nNote: ${$("tt").value.trim()}` : "");
  if (c.demo) mostra("Ecco il messaggio", "È una dimostrazione: non parte nulla. Sul sito vero si apre WhatsApp con questo testo già scritto.", m);
  else if (c.contatti.whatsapp) location.href = "https://wa.me/" + c.contatti.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(m);
  else mostra("Ultimo passo: chiamaci", "Il tavolo è confermato solo dopo la telefonata. Questi sono i tuoi dati:", m);
});
document.addEventListener("change", e => { if (e.target.name === "giorno") disegnaOre(); if (e.target.closest("#modulo")) $("errore").textContent = ""; });
const menuAperto = v => { document.querySelector("header").classList.toggle("aperto", v); $("apri").setAttribute("aria-expanded", v); $("apri").textContent = v ? "Chiudi" : "Menu"; };
document.addEventListener("click", async e => {
  const b = e.target.closest("button,a"), h = document.querySelector("header");
  if (!b) { if (!e.target.closest("header")) menuAperto(false); return; }
  if (b.id === "apri") menuAperto(!h.classList.contains("aperto")); else if (b.closest("header nav,.logo")) menuAperto(false);
  if (b.dataset.n) $("pp").value = Math.min(50, Math.max(1, (parseInt($("pp").value) || 1) + Number(b.dataset.n)));
  if ("privacy" in b.dataset && $("privacy")) $("privacy").showModal();
  if (b.id === "rk") { try { await navigator.clipboard.writeText($("rm").textContent); b.textContent = "Copiato"; } catch (x) { getSelection().selectAllChildren($("rm")); b.textContent = "Testo selezionato: copialo"; } }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && document.querySelector("header.aperto")) { menuAperto(false); $("apri").focus(); } });
// la barra in basso si toglie quando il modulo è già sullo schermo
if ("IntersectionObserver" in window) new IntersectionObserver(l => $("barra").classList.toggle("via", l[0].isIntersecting), { rootMargin: "-25% 0px -25% 0px" }).observe($("prenota"));
// solo per l'anteprima dentro il gestionale: cambia le sezioni modificate senza ricaricare
if (location.href.startsWith("about:srcdoc")) addEventListener("message", e => { if (e.source !== parent || !e.data || !e.data.sezioni) return;
  for (const [k, h] of Object.entries(e.data.sezioni)) { const x = k === "fatti" ? $("fatti").firstElementChild : $(k); if (x) x.innerHTML = h; }
  document.querySelectorAll("header .logo").forEach(x => x.textContent = e.data.dati.nome); document.documentElement.style.cssText = e.data.colori; const v = JSON.stringify([c.orari, c.chiusure]); c = e.data.dati; aggiorna(); if (e.data.sezioni.prenota || v !== JSON.stringify([c.orari, c.chiusure])) disegnaGiorni(); });
aggiorna(); disegnaGiorni(); setInterval(aggiorna, 60000);
}
