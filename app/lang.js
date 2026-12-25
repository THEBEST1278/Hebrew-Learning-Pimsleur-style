// The language this app teaches. Everything the engine (app.js) needs to know about Hebrew is here.
(function () {
  const api = {
    code: 'he',
    bcp47: 'he-IL',           // browser speech and speech recognition
    name: 'Hebrew',
    dir: 'rtl',
    // The two people in every conversation, named after the voices (Avri and Hila, Microsoft neural voices).
    speakers: { male: 'Avi', female: 'Noa' },
    testPhrase: 'שָׁלוֹם, מָה נִשְׁמָע?',
    // Anything that is not part of a Hebrew word: letters, vowel points (niqqud) and the maqaf stay.
    notLetters: /[^֑-״יִ-ﭏ]/g,
    // Hebrew as it is usually printed: without vowel points, in everyday spelling. Dropping the points
    // is not quite enough: where a word has o (cholam) or u (kubutz) without a vav, everyday spelling
    // adds one (בֹּקֶר is printed בוקר). Not before alef (לֹא, רֹאשׁ), not before a final he (אֵיפֹה), and
    // not in כֹּל, all, which is usually printed כל.
    stripPoints(s) {
      return s.split(/(\s+)/).map(word => {
        const chars = [...word];
        let out = '';
        for (let i = 0; i < chars.length; i++) {
          const c = chars[i];
          if (/[\u0591-\u05C7]/.test(c)) continue;
          out += c;
          if (!/[\u05D0-\u05EA]/.test(c) || c === '\u05D5') continue;
          let j = i + 1;
          const marks = [];
          while (j < chars.length && /[\u0591-\u05C7]/.test(chars[j])) marks.push(chars[j++]);
          const next = chars.slice(j).find(x => /[\u05D0-\u05EA]/.test(x));
          const lastLetter = !chars.slice(j).some(x => /[\u05D0-\u05EA]/.test(x) && x !== next) && next === '\u05D4';
          const bare = word.replace(/[^\u05D0-\u05EA]/g, '');
          if (marks.includes('\u05BB') && next !== '\u05D5') out += '\u05D5';
          else if (marks.includes('\u05B9') && next && next !== '\u05D0' && next !== '\u05D5' && !lastLetter && !/^[\u05D5\u05D4\u05D1\u05DC\u05DE\u05E9]*\u05DB\u05DC$/.test(bare)) out += '\u05D5';
        }
        return out;
      }).join('');
    },
    // Words the computer voices say wrongly, and a spelling they say right, sent to the voice only (the
    // screen keeps the real spelling). Both voices add a vowel after a final ךְ in these feminine forms,
    // so shloméch came out as shlomécha; with these spellings they end in a plain ch. Found by
    // measuring the recordings (does the word end in a vowel, or in the hiss of ch?). After changing
    // this list: python tools/generate_audio.py --redo-say
    say: {
      // 'שלומייך' came out as shlomíyich, with a vowel too many; a silent aleph gives a plain shloméch.
      'שְׁלוֹמֵךְ': 'שְׁלוֹמֵאךְ',
      'לָךְ': 'לָח',
      'אִתָּךְ': 'אִתָּח',
      'אוֹתָךְ': 'אוֹתָח',
      'שֶׁלָּךְ': 'שֶׁלָּח',
      'אֵלַיִךְ': 'אלייך',
      'עָלַיִךְ': 'עלייך',
      // The kamatz katan (said o) came out a: kol as kal, botnim as vatnim, tzohorayim as tzaharayim.
      'כָּל': 'כֹּל',
      'לְבָטְנִים': 'לבוטנים',
      'צָהֳרַיִם': 'צֹהֳרַיִם',
      // Hila said atá (to a man) as at (to a woman); spelled with a final aleph, both voices say ata.
      'אַתָּה': 'אַתָא',
      'שֶׁאַתָּה': 'שֶׁאַתָא',
      // The short e at the start came out as i (medabér as midabér); a silent aleph keeps it an e.
      'מְדַבֵּר': 'מֵאֶדַבֵּר',
      'מְדַבֶּרֶת': 'מֵאֶדַבֶּרֶת',
      'מְקַוֶּה': 'מֵאֶקַוֶּה',
      'מְקַוָּה': 'מֵאֶקַוָּה',
      'מְסִיבָּה': 'מֵאֶסִיבָּה',
      'מְשַׁעֲמֵם': 'מֵאֶשַׁעֲמֵם',
      'נְרַנְּנָה': 'נֵאֶרַנֶנָה',
      'וְנִשְׂמְחָה': 'וֵאֶנִשְׂמְחָה',
      // A final tav got a vowel after it (asít as asíta, harakévet as harakevíta); a tet, the same sound, does not.
      'עָשִׂית': 'עָשִׂיט',
      'הָיִית': 'הָיִיט',
      'רָאִית': 'רָאִיט',
      'אָכַלְתְּ': 'אָכַלְט',
      'אִחַרְתְּ': 'אִיחַרְט',
      'הָרַכֶּבֶת': 'הָרַכֶּבֶט',
    },
    // The text to send to a voice: every word in say replaced by its spelling for the voice.
    spoken(text) {
      // and the dagesh dropped where it doesn't change the sound (only bet, kaf and pe change):
      // the voices misread it, adding a vowel (tools/generate_audio.py: NO_SOUND_DAGESH).
      return text.replace(/[\u0591-\u05F4\uFB1D-\uFB4F]+/g, w => api.say[w] || w)
        .replace(/([\u05D0\u05D2-\u05D9\u05DA\u05DC-\u05E2\u05E3\u05E5-\u05EA][\u05B0-\u05BB\u05BD-\u05C7]*)\u05BC/g, '$1');
    },
    // Where synced progress is stored. Empty: sync is off. Deploy worker/ (see its README) and put its URL here.
    syncUrl: 'https://learn-hebrew-sync.businessempire767.workers.dev',

    // Marks written above, below or inside a letter (vowel points, dagesh, the shin and sin dots).
    // Letters › Sounds draws a word in layers so a mark can be lit apart from the letter it sits on.
    combining: /[֑-ׇֽֿׁׂׅׄ]/,
    // Letters › Sounds: which characters of `text` make the sound of the card `it` (one true / false
    // per character). A letter: that letter wherever it is, with its dagesh or dot but not its vowel
    // (ב without a dagesh is v, so a בּ does not count). A vowel: its points, not the letter they are under.
    part(it, text, loose) {
      const chars = [...text], on = chars.map(() => false);
      const mark = /[֑-ׇ]/;
      // Each letter with the marks that follow it.
      const letters = [];
      chars.forEach((ch, i) => { if (!mark.test(ch)) letters.push({ i, ch, marks: [] }); else letters.at(-1)?.marks.push(i); });
      const DOTS = 'ּׁׂ'; // dagesh, shin dot, sin dot: part of which letter it is
      if (it.kind === 'vowel') {
        const tc = [...it.th];
        if (tc[0] === '◌') { // a point under or over any letter
          for (const l of letters) for (const m of l.marks) {
            if (chars[m] !== tc[1]) continue;
            if (tc[1] === 'ֹ' && l.ch === 'ו' && !loose) continue; // that is cholam malé, its own card
            on[m] = true;
          }
        } else { // וֹ, וּ: a vav with its dot
          for (const l of letters) {
            if (l.ch !== tc[0]) continue;
            const m = l.marks.find(m => chars[m] === tc[1]);
            if (m != null) on[l.i] = on[m] = true;
          }
        }
      } else {
        const tc = [...it.th], need = tc.slice(1).filter(c => DOTS.includes(c));
        const plainBkp = !need.includes('ּ') && /[בכפ]/.test(tc[0]);
        for (const l of letters) {
          if (l.ch !== tc[0]) continue;
          const has = l.marks.map(m => chars[m]);
          if (!need.every(c => has.includes(c))) continue;
          if (plainBkp && has.includes('ּ')) continue;
          on[l.i] = true;
          for (const m of l.marks) if (need.includes(chars[m])) on[m] = true;
        }
      }
      // A final form's name (כַף סוֹפִית) has the letter in its ordinary form; חוֹלָם is spelled with a vav.
      if (!loose && !on.some(Boolean)) return api.part(it.kind === 'final' ? { ...it, th: it.base } : it, text, true);
      return on;
    },

    // Gendered words, written inline in the course text:
    //   {רוֹצֶה|רוֹצָה}  the speaker's form: male | female
    //   {>אַתָּה|אַתְּ}  the listener's form: to a man | to a woman
    // speakerFemale / listenerFemale pick the side. Romanization uses the same marks.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
