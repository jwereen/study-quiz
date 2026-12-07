// Kontrollerar frågedata: node tools/validate.js
// Fel stoppar (exit 1). Varningar visar misstänkta mönster, t.ex. att rätt svar oftast är längst.
const fs = require('fs'), path = require('path');
global.window = global;
const dir = path.join(__dirname, '..', 'site', 'tim', 'data');
const html = fs.readFileSync(path.join(__dirname, '..', 'site', 'tim', 'index.html'), 'utf8');
const order = [...html.matchAll(/src="data\/([^"]+)"/g)].map(m => m[1]);
for (const f of order) eval(fs.readFileSync(path.join(dir, f), 'utf8'));
const onDisk = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
let err = 0, warn = 0, tot = 0;
const E = (w, m) => { console.log('FEL   ', w, m); err++; };
const W = (w, m) => { console.log('varning', w, m); warn++; };
for (const f of onDisk) if (!order.includes(f)) E(f, 'finns i data/ men laddas inte i index.html');
const empty = x => typeof x !== 'string' || !x.trim();
const D = window.QUIZDATA;
for (const [id, s] of Object.entries(D)) {
  const stems = new Set(); let n = 0, lenWin = 0, mcN = 0; const types = { mc: 0, multi: 0, match: 0 };
  if (s.varianter.length > 99) E(id, 'fler än 99 delar (API-gräns)');
  s.varianter.forEach((v, vi) => {
    const w0 = `${id} del ${vi + 1}`;
    if (empty(v.namn) || empty(v.beskr)) E(w0, 'namn/beskr saknas');
    if (v.niva && !['E', 'C', 'A'].includes(v.niva)) E(w0, 'okänd nivå ' + v.niva);
    if (v.f.length < 8 || v.f.length > 60) E(w0, 'antal frågor ' + v.f.length);
    let vLen = 0, vMc = 0;
    v.f.forEach((q, qi) => {
      n++; tot++;
      const w = `${w0} fråga ${qi + 1}`;
      let stem;
      if (Array.isArray(q)) {
        types.mc++;
        if (q.length !== 6 && q.length !== 7) return E(w, 'fält ' + q.length);
        if (q.slice(0, 6).some(empty)) return E(w, 'tomt fält');
        if (q.length === 7 && empty(q[6])) E(w, 'tom text');
        const o = q.slice(1, 5);
        if (new Set(o.map(x => x.trim())).size !== 4) E(w, 'dubblettalternativ');
        if (o.some(x => /alla ovanstående|inget av/i.test(x))) E(w, 'otillåtet alternativ');
        stem = q[0]; mcN++; vMc++;
        const L = o.map(x => x.length);
        if (L[0] >= 1.15 * Math.max(...L.slice(1)) && L[0] - Math.max(...L.slice(1)) >= 6) { lenWin++; vLen++; }
        if (o.some(x => x.includes('"') )) W(w, 'citationstecken i alternativ');
      } else if (q.t === 'multi') {
        types.multi++;
        if (empty(q.q) || empty(q.expl)) return E(w, 'tomt fält');
        if (!Array.isArray(q.ok) || !Array.isArray(q.no) || q.ok.length < 2 || q.no.length < 1) return E(w, 'ok/no fel');
        const all = q.ok.concat(q.no);
        if (all.length > 7 || all.some(empty) || new Set(all.map(x => x.trim())).size !== all.length) E(w, 'alternativ ogiltiga/dubletter');
        stem = q.q;
      } else if (q.t === 'match') {
        types.match++;
        if (empty(q.q) || empty(q.expl)) return E(w, 'tomt fält');
        if (!Array.isArray(q.pairs) || q.pairs.length < 3 || q.pairs.length > 6) return E(w, 'antal par');
        const R = q.pairs.map(p => (p[1] || '').trim().toLowerCase()), Lh = q.pairs.map(p => (p[0] || '').trim().toLowerCase());
        if (R.some(empty) || Lh.some(empty) || new Set(R).size !== R.length || new Set(Lh).size !== Lh.length) E(w, 'par ogiltiga/dubletter');
        stem = q.q;
      } else return E(w, 'okänd frågetyp');
      const key = (q.ctx || (Array.isArray(q) ? q[6] : '') || '') + '|' + stem + '|' + (Array.isArray(q) ? q[1] : '');
      if (stems.has(key)) E(w, 'dubblettfråga: ' + stem.slice(0, 50));
      stems.add(key);
    });
    if (vMc >= 6 && vLen / vMc > 0.4) W(w0, `rätt svar är tydligt längst (minst 15 % längre än övriga) i ${vLen} av ${vMc} flervalsfrågor`);
  });
  console.log(id.padEnd(10), String(s.varianter.length).padStart(3), 'delar', String(n).padStart(4), 'frågor',
    `(flerval ${types.mc}, flera rätt ${types.multi}, matchning ${types.match})`, mcN ? `tydligt längst ${Math.round(100 * lenWin / mcN)} %` : '');
}
console.log('TOTAL', tot, 'frågor,', err, 'fel,', warn, 'varningar,', Object.keys(D).length, 'ämnen');
process.exit(err ? 1 : 0);
