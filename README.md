# Learn Hebrew by Ear

<p dir="rtl" lang="he">לִלְמֹד עִבְרִית בָּאֹזֶן</p>

A free, audio-first course in **modern Israeli Hebrew** for English speakers. It works like Pimsleur and
Anki combined: **you learn by listening and speaking, with no reading required at the start.**

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, with the same
method and engine, adapted for Hebrew.

## Help wanted: native Israeli speakers

The voices in the app are computer voices for now. The course needs native speakers to make it sound
real. **This is a volunteer project:** it is free for every learner, and volunteers are not paid.

You can help by:

- **Recording phrases** on your phone, so learners hear a real voice instead of a computer.
  Easiest on the [recording page](https://thebest1278.github.io/Hebrew-Learning-Pimsleur-style/record.html): steps in
  [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).
  The lists to record are [docs/recording-male.md](docs/recording-male.md) (for a man) and
  [docs/recording-female.md](docs/recording-female.md) (for a woman).
- **Checking phrases** for natural, everyday wording: [docs/REVIEW.md](docs/REVIEW.md) explains how.
- **Voicing a conversation** as one of the two people in a Talk lesson.

To volunteer, write to **hebrewlearning505@gmail.com**. Say how you'd like to help and whether you'd record
as a man or a woman.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From week two: Letters.** Five minutes to learn to read.
4. **When you have spare minutes: Listen.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Hebrew → English, trains the ear) and *How do you say…?* (English → Hebrew,
  trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Avi and Noa
  ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up from
  its end, saying the line before you hear it, lines coming back at growing intervals, and the
  conversation again at the end.
- **Letters** teaches the alphabet the same way: each letter and vowel point pops up big while you
  hear its name and sound ([app/letters.js](app/letters.js)). **Sounds** is flashcards for the sounds,
  and **Read** shows phrases you already know by ear in Hebrew letters, first with vowel points, then
  without.
- **Listen** is practice the app marks for you, nothing self-rated: who a phrase is said to, sound pairs
  ([app/tones.js](app/tones.js)), and new sentences made only of known words ([app/drills.js](app/drills.js)).
- **Roots** ([app/etymology.js](app/etymology.js)): most Hebrew words grow from a three-letter root.
  Words › Roots lists the families, and a tapped word shows its own.
- **Follow along:** while Hebrew plays, the text and its romanization are shown, right to left, with the
  word being spoken lit up. Tap a word to hear it on its own and see what it means.

### Him or her

Hebrew words change with who is speaking and who is being spoken to. A man says אֲנִי רוֹצֶה
(aní rotzé, I want), a woman אֲנִי רוֹצָה (aní rotzá). "How are you?" is מָה שְׁלוֹמְךָ (ma shlomchá) to a
man and מָה שְׁלוֹמֵךְ (ma shloméch) to a woman. The app asks two things and fills in every phrase to match:

- **I speak as** a man or a woman: your own forms.
- **I'm talking to** a man or a woman: the listener's forms. The question says which it wants:
  *how are you? (to a woman)*. The male form is also the one for a group or someone you don't know.

In a Talk lesson, each person speaks in their own forms and talks to the other.

### Native speaker audio

Wherever a volunteer has recorded a phrase, the app plays their recording instead of the computer voice
(learners can turn this off under More › Settings). Recordings are matched to phrases by file name, so the
course can mix both while recordings come in.

## Status

- **Phases 0 and 1 (done):** the engine works for Hebrew. Computer voices, follow-along text right to
  left, both gender settings, and native speaker audio.
- **Phase 2 (written, needs native review):** the A1 course, 28 units and 311 phrases, each unit with a
  Talk conversation. It covers greetings, numbers and shekels, the café, food, shopping, directions,
  buses and taxis, the airport, the hotel, family, free time, days and time, weather, feelings, health,
  the phone, Shabbat and holidays, faith, reactions, around town, problems and opinions.
- **Phase 3 (done, needs native review):** the alphabet. The 22 letters, the dot pairs
  (בּ b / ב v, כּ k / כ ch, פּ p / פ f, שׁ sh / שׂ s), the five final forms and the vowel points, as
  flashcards with each one's name, sound and an example word. Letters › Sounds drills the sounds, and lists every one: the part that makes the sound (a letter, or a vowel point without the letter under it) stands out in each word and lights up while it is said;
  Letters › Read shows phrases you know by ear, with vowel points at first and in everyday spelling
  without them once you read a phrase well. A [printable alphabet chart](printables/alphabet.html).
- **Phase 4 (done except songs, needs native review):** Listen, practice the app marks. *To him or to
  her?* asks who a phrase is said to; *Tricky sounds* plays one of two words an English ear mixes up
  (ch / h / k, sh / s / ts, r / l, one vowel apart); *New sentences* (63 of them, 14 sets) are never
  taught, only built from words you know. **Words › Roots** shows 27 families of words on the same
  three-letter root, and tapping a word in the follow-along text shows its root and family.
- **Phase 5 (in progress):** a short **How to use** guide (shown once after setup, and from Words and
  Help) and a **Today** card on Words that says what to do next, in order, so the app never feels like
  too much. [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md) has a suggested first month. **A2**, Units 29
  to 38 (100 phrases): the past and the future, want to / need to / can, a day's routine, the verb
  patterns that sound alike, but / because / if, already / never, and telling a story, each with a Talk
  conversation and new sentences.
- **Sync between devices (done):** the same personal link on a phone and a laptop shares progress, live.
- **Songs (done):** five songs whose words are free to use: Hevenu Shalom Aleichem, Hine Ma Tov
  (Psalm 133:1), Shalom Chaverim, Hava Nagila (words from 1918) and Lo Yisa Goy (Isaiah 2:4). Each is
  taught line by line, its key words join Words, and it links to the song sung. A modern song can be
  added only with its writer's permission ([app/songs.js](app/songs.js) explains how).

**Every phrase still needs checking by a native speaker.** [docs/REVIEW.md](docs/REVIEW.md) explains
what to check and lists the phrases to look at first.

See the [roadmap](https://claude.ai/artifact/7Q9TvEwtM52rdgL3rJ3Du2).

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Hebrew the engine needs: codes, voices, gender forms
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/letters.js          the alphabet: letters, final forms, vowel points
app/lexicon.js          the meaning of each word, for the word card (tools/check_course.js finds missing ones)
app/etymology.js        where words come from, and the roots with their families of words
app/tones.js            the sound pairs for Listen › Tricky sounds (Hebrew has no tones)
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions (from the Thai course)
app/style.css
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native/...            volunteer recordings (tools/add_native.py)
record.html             the page for recording phrases on a phone (app/recording-list.js)
recordings/             upload recordings here; .github/workflows/add-recordings.yml adds them
docs/recording-*.md     what volunteers record (tools/recording_list.js)
worker/                 optional sync between devices (Cloudflare Worker), off until deployed
```

### Adding phrases

Add an item to a unit in `app/course.js`, with full vowel points and the stress marked:

```js
{ id: 'want-coffee', en: 'I want coffee', th: 'אֲנִי {רוֹצֶה|רוֹצָה} קָפֶה', rom: 'aní {rotzé|rotzá} kafé' },
```

`{male|female}` is the speaker's form, `{>to a man|to a woman}` the listener's. Then:

```sh
pip install edge-tts
python tools/generate_audio.py      # computer voices for every new phrase and form
node tools/check_course.js          # catch mistakes: romanization, gender marks, missing meanings
node tools/recording_list.js        # update the volunteers' recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

The easy way: record on [record.html](record.html) and upload the .zip to `recordings/male` or
`recordings/female` on GitHub; the **Add recordings** job does the rest
([docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md)). By hand: a volunteer records the phrases in their
list and names each file after the phrase's file name
(`1a2b3c4d5e.m4a`). Put the files in a folder and run:

```sh
python tools/add_native.py --voice female --by "Their name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

It trims the silence, evens out the volume and converts each file (needs ffmpeg).

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the letters, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. It is published with **GitHub Pages**
(repository **Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`),
so every push to `main` goes live. Any other static host works too.

Personal links (`<site>/dana`) work through the 404 page, which turns them into the app opened as that learner.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`), deployed at
`learn-hebrew-sync.businessempire767.workers.dev` (its address is `syncUrl` in `app/lang.js`). It only
accepts requests from the sites in `ALLOWED_ORIGINS` in `worker/wrangler.toml`. A learner's progress is
kept under the name in their personal link, so the same link on a phone and a laptop shares progress,
live. There are no passwords: the link is the key (the app adds a random code to each name, like
`dana-ys1k`). On a new device, the first screen also takes the name from a link (*Already learning on another device?*). To redeploy after changing the worker: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
