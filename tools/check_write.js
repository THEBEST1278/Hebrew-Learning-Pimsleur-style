// Checks Letters › Write: every letter of the course can be written, and the pad accepts a letter's own line.
//   node tools/check_write.js
global.window = {}; global.document = {};
const fs = require('fs'), app = require('path').join(__dirname, '../app/');
for (const f of ['guide', 'pinyin', 'jyutping', 'romaji', 'pron', 'lang', 'letters', 'write', 'trace']) if (fs.existsSync(app + f + '.js')) require(app + f + '.js');
const W = window.WRITE, ids = new Set(window.LETTERS.groups.flatMap(g => g.items.map(i => i.id))), seen = new Set();
let bad = 0, forms = 0;
const err = (what, why) => { bad++; console.log(`ERROR ${what}: ${why}`); };
const pairs = a => a.reduce((o, v, i) => (i % 2 ? o : [...o, [v, a[i + 1]]]), []);
// The middle line as short pen lines between neighbouring points.
const trace = k => k.flatMap(part => { const p = pairs(part); return p.length < 2 ? [p] : p.flatMap((a, i) => [[a], ...p.slice(i + 1).map(b => [Math.hypot(a[0] - b[0], a[1] - b[1]), a, b]).filter(x => x[0] < 4.6).map(x => [x[1], x[2]])]); });
const shapes = W.groups.flatMap(g => g.cards.flatMap(c => c.f.map(f => ({ ...f, c }))));
for (const g of W.groups) for (const c of g.cards) {
  const name = c.id || c.th;
  if (c.id && !ids.has(c.id)) err(name, 'not one of the course letters');
  if (seen.has(name)) err(name, 'twice'); seen.add(name);
  if (!c.f.length) err(name, 'nothing to write');
  for (const f of c.f) {
    forms++;
    if (f.m) {
      if (f.s && f.s.length !== f.m.length) err(name, 'strokes and lines differ in number');
      const box = f.s ? { t: ([x, y]) => [x, 900 - y] } : { t: p => p }, m = f.m.map(l => l.map(box.t));
      m.forEach((l, i) => { if (!window.TRACE.judge(l, m, m.map((_, j) => j).slice(i), true)) err(`${name} stroke ${i + 1}`, 'its own line is not accepted'); });
    } else {
      const ink = trace(f.k);
      if (!window.TRACE.matchShape(ink, f.k, false, f.w / 10).ok) err(`${name} ${f.t}`, 'tracing it exactly is not accepted');
      if (!window.TRACE.judgeShape(ink, f.k, shapes.filter(o => o.k && o.c !== c)).ok) err(`${name} ${f.t}`, 'writing it exactly is not accepted');
    }
  }
}
console.log(`${seen.size} letters, ${forms} forms to write; ${bad} errors`);
process.exit(bad ? 1 : 0);
