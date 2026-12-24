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
