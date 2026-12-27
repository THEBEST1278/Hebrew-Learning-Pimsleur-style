// Checks the course content for mistakes a person easily misses. Run after editing course.js,
// dialogues.js or lexicon.js:   node tools/check_course.js
//   - every phrase id is unique, every conversation belongs to a unit
//   - gender marks are well formed and the Hebrew and romanization have the same ones
//   - in every gender form, the romanization has one word per Hebrew word
//   - every Hebrew word has vowel points (a word with none is likely a typo or a missing niqqud)
//   - every spoken word has a meaning in lexicon.js (for the word card)
// Exits with 1 if there is an error. Warnings are printed but don't fail.
global.window = {};
const LANG = require('../app/lang.js');
require('../app/course.js');
require('../app/dialogues.js');
require('../app/songs.js'); // adds each song's words as a unit
require('../app/lexicon.js');
require('../app/drills.js');
require('../app/texts.js');
require('../app/etymology.js');

const errors = [], warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);
const HEB_WORD = /[א-ת]/;
const POINTS = /[ְ-ׇּׁׂ]/;
const words = s => s.split(/\s+/).filter(w => HEB_WORD.test(w));
const romWords = s => s.split(/\s+/).filter(w => /[a-zA-Z']/.test(w));
const bare = w => w.replace(LANG.notLetters, '');
const marks = s => (s.match(/\{>?[^{}]*\}/g) || []).map(m => (m[1] === '>' ? '>' : '') + (m.split('|').length - 1));
const used = new Map(); // word -> first place it is used

function checkPair(where, th, rom, speakers) {
  if (!th) return err(where, 'no Hebrew');
  for (const s of [th, rom || '']) {
    if ((s.match(/\{/g) || []).length !== (s.match(/\}/g) || []).length) err(where, `unbalanced braces in "${s}"`);
    for (const m of s.match(/\{>?[^{}]*\}/g) || []) if (m.split('|').length !== 2) err(where, `a gender mark needs exactly two forms: ${m}`);
  }
  if (rom && marks(th).join() !== marks(rom).join()) err(where, `the Hebrew and romanization have different gender marks: "${th}" / "${rom}"`);
  for (const [f, lf] of speakers) {
    const he = LANG.fillForms(th, f, lf), ro = rom ? LANG.fillForms(rom, f, lf) : null;
    if (ro != null && words(he).length !== romWords(ro).length) err(where, `${words(he).length} Hebrew words but ${romWords(ro).length} romanized: "${he}" / "${ro}"`);
    for (const w of words(he)) {
      const b = bare(w);
      if (!POINTS.test(b) && !/^[א-ת]{1}$/.test(b)) warn(where, `no vowel points: ${b}`);
      if (!used.has(b)) used.set(b, where);
    }
  }
}
const ALL4 = [[false, false], [false, true], [true, false], [true, true]];
const ids = new Set();
const unitKeys = new Set();
for (const unit of window.COURSE.units) {
  if (unitKeys.has(unit.key)) err(unit.key, 'unit key used twice');
  unitKeys.add(unit.key);
  if (!unit.level && !unit.song) warn(unit.key, 'no level (A1 / A2)');
  for (const it of unit.items) {
    const where = `${unit.key}/${it.id}`;
    if (ids.has(it.id)) err(where, 'phrase id used twice');
    ids.add(it.id);
    if (!it.en) err(where, 'no English');
    checkPair(where, it.th, it.rom, ALL4);
    for (const p of it.parts || []) {
      checkPair(`${where} (part)`, p.th, p.rom, ALL4);
      const tail = s => LANG.fillForms(s, false, false).replace(/[?!.…]+$/, '');
      if (!tail(it.th).endsWith(tail(p.th))) warn(where, `part "${p.th}" is not the end of the phrase (parts are built from the end)`);
    }
    for (const n of it.note || []) if (n.th) checkPair(`${where} (note)`, n.th, null, ALL4);
  }
}
for (const [key, d] of Object.entries(window.DIALOGUES)) {
  if (!unitKeys.has(key)) err(`dialogue ${key}`, 'no unit with this key');
  if (!d.scene) warn(`dialogue ${key}`, 'no scene');
  d.lines.forEach((l, i) => {
    if (!['A', 'B'].includes(l.who)) err(`dialogue ${key} line ${i + 1}`, 'who must be A or B');
    if (!l.en) err(`dialogue ${key} line ${i + 1}`, 'no English');
    checkPair(`dialogue ${key} line ${i + 1}`, l.th, l.rom, [[false, true], [true, false]]);
  });
}
for (const u of window.COURSE.units) if (!u.song && !window.DIALOGUES[u.key]) warn(u.key, 'no Talk conversation');
// Songs (songs.js): every lyric line like a phrase, and each gloss word really in its line.
for (const song of window.SONGS || []) {
  for (const sec of song.sections || []) sec.lines.forEach((l, i) => {
    const where = `song ${song.id} ${sec.name} line ${i + 1}`;
    if (!l.en) err(where, 'no English');
    checkPair(where, l.th, l.rom, [[false, false]]);
    for (const [en, he] of l.gloss || []) for (const w of [].concat(he)) if (!l.th.includes(w)) err(where, `gloss word ${w} (${en}) is not in the line`);
  });
}
// Short texts to read (texts.js): the lines like any phrase, and questions with one right answer first.
for (const t of window.TEXTS || []) {
  if (!unitKeys.has(t.after)) err(`text ${t.key}`, `no unit with the key ${t.after}`);
  t.lines.forEach(([th, rom, en], i) => {
    if (!en) err(`text ${t.key} line ${i + 1}`, 'no meaning');
    checkPair(`text ${t.key} line ${i + 1}`, th, rom, ALL4);
  });
  t.questions.forEach((q, i) => {
    if (q.length < 3 || new Set(q).size !== q.length) err(`text ${t.key} question ${i + 1}`, 'needs a right answer and different wrong ones');
    for (const o of q.slice(1)) if (typeof o === 'number' && !t.lines[o]) err(`text ${t.key} question ${i + 1}`, `no line ${o}`);
  });
}
// New sentences (drills.js): the same checks as phrases, and not a copy of a taught phrase.
const taught = new Set(window.COURSE.units.flatMap(u => u.items.map(it => LANG.fillForms(it.th, false, false).replace(/[.!?]$/, ''))));
for (const set of window.SENTENCES || []) {
  if (!unitKeys.has(set.unit)) err(`sentences ${set.unit}`, 'no unit with this key');
  if (set.items.length < 4) warn(`sentences ${set.unit}`, 'a set needs at least four sentences');
  set.items.forEach(([th, rom, en], i) => {
    const where = `sentences ${set.unit} #${i + 1}`;
    if (!en) err(where, 'no English');
    checkPair(where, th, rom, ALL4);
    if (taught.has(LANG.fillForms(th, false, false).replace(/[.!?]$/, ''))) warn(where, 'this is a taught phrase, not a new sentence');
  });
}
// Roots (etymology.js): every word has the root's letters, in order (weak letters may drop out).
const FINAL = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
const letters = s => [...s.replace(/[^\u05D0-\u05EA]/g, '')].map(c => FINAL[c] || c);
for (const r of window.ROOTS || []) {
  // A doubled root letter (פ־ל־ל) is often written once, with a dot: count it once.
  const strong = letters(r.root).filter(c => !'אהוי'.includes(c)).filter((c, i, a) => c !== a[i - 1]);
  for (const [th, rom, en] of r.words) {
    const where = `root ${r.root}: ${th}`;
    if (!rom || !en) err(where, 'needs a romanization and a meaning');
    let at = 0;
    const ls = letters(th);
    for (const c of strong) { const k = ls.indexOf(c, at); if (k < 0) { warn(where, `does not contain ${c} of the root`); break; } at = k + 1; }
    if (!POINTS.test(th)) warn(where, 'no vowel points');
  }
}
for (const [w, where] of used) if (!window.LEXICON[w]) err(where, `no meaning in lexicon.js for ${w}`);
for (const w of Object.keys(window.LEXICON)) if (!used.has(w)) warn('lexicon.js', `not used in the course: ${w}`);

for (const w of warnings) console.log('warning', w);
for (const e of errors) console.log('ERROR', e);
const n = window.COURSE.units.reduce((a, u) => a + u.items.length, 0);
console.log(`${window.COURSE.units.length} units, ${n} phrases, ${Object.keys(window.DIALOGUES).length} conversations, ${used.size} words; ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
