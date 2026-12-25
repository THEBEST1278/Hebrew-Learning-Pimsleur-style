# Checking the Hebrew: a guide for native speakers

Thank you for helping! The course was written by a non-native speaker, so every phrase needs a native
speaker's eye before learners rely on it. The phrases are in [app/course.js](../app/course.js), and
the conversations for the Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would an Israeli actually say it this way?** The course teaches everyday spoken Hebrew, not
   textbook Hebrew. If people would say it differently, tell us how.
2. **Gender forms.** Most phrases have a male and a female version, written like `{רוֹצֶה|רוֹצָה}`
   (the speaker) or `{>אַתָּה|אַתְּ}` (the person spoken to). Please check both.
3. **Vowel points (niqqud).** The computer voice reads them, so a wrong vowel means a wrong
   pronunciation.
4. **Romanization and stress.** The stressed vowel is marked: shalóm, bóker. Is the stress right?
5. **The English meaning** and the short notes the narrator reads.

You can open an issue or a pull request on GitHub, or simply write to **hebrewlearning505@gmail.com**
with the phrase id (like `how-are-you`) and your correction. This is a volunteer project; volunteers
are not paid.

Also worth a look:

- **The alphabet** in [app/letters.js](../app/letters.js): letter names, sounds and example words.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Sound pairs** in [app/tones.js](../app/tones.js): pairs of words one sound apart (חֵן / הֵן).
- **Roots** in [app/etymology.js](../app/etymology.js): is each word really from that root?
- **A2 (Units 29 to 38)** in [app/course.js](../app/course.js): past and future forms, and the verb patterns (בִּנְיָנִים) taught by ear.

## Spellings for the voice

The computer voices added a vowel after a final ךְ in some "to a woman" forms (shloméch came out as
shlomécha). For these seven words the app sends the voice another spelling, and the screen keeps the
correct one: שְׁלוֹמֵךְ → שְׁלוֹמֵאךְ, לָךְ → לָח, אִתָּךְ → אִתָּח, אוֹתָךְ → אוֹתָח, שֶׁלָּךְ → שֶׁלָּח,
אֵלַיִךְ → אלייך, עָלַיִךְ → עלייך (the list is `say` in [app/lang.js](../app/lang.js)). Please listen to
phrases with these words: do they sound right now? If you hear another word the voice says wrongly,
tell us. A native recording of a phrase replaces the computer voice altogether.

More words the voices misread, found by measuring every recording: a short *e* at the start said as *i* (medabér, mekavé,
mesibá, nerannená), and a vowel added after a final *t* (asít, hayít, raʼít, harakévet). They get another spelling too: see
`say` in [app/lang.js](../app/lang.js). Still worth a native ear: עוּרוּ (leans towards *oro*) and מַשֶּׁהוּ (rushed in the man's voice).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `lower-price` | Is אַתָּה יָכוֹל לְהוֹרִיד קְצָת? natural at the market, or is תּוֹרִיד קְצָת? more usual? |
| `here-or-go` | Is לָשֶׁבֶת אוֹ לָקַחַת? what a café worker says? |
| `tea-mint` | נַעְנַע: is the stress náana or nana? |
| `stop-here` | תַּעֲצוֹר / תַּעַצְרִי פֹּה: the usual way to ask a taxi to stop? |
| `two-weeks` | לִשְׁבוּעַיִים: spelling and vowels. |
| `wifi-password` | Do people say סִיסְמָה לָאִינְטֶרְנֶט, or הַסִּיסְמָה שֶׁל הַוַּייפַיי? |
| `whatsapp` | How should בַּוַּואטְסְאַפּ be written and voweled? |
| `bible` | הַתַּנַ״ךְ with vowel points: is the voice reading it right? |
| `god-bless-you` | Is שֶׁאֱלֹהִים יְבָרֵךְ אוֹתְךָ natural, or is ה' יְבָרֵךְ אוֹתְךָ more common? |
| `like-it` | Is זֶה מוֹצֵא חֵן בְּעֵינַיי too formal for everyday speech? |
| `my-friend` | זֶה חָבֵר שֶׁלִּי vs. זֶה הֶחָבֵר שֶׁלִּי: which is more natural? |
| `shelter` | Is הַמִּקְלָט the right word, or would people ask for the מַמָּ״ד? |
| `miss-you` | אֲנִי מִתְגַּעְגֵּעַ אֵלֶיךָ: vowels on the female forms. |

## Recording

If you'd also like to record phrases, see [recording-male.md](recording-male.md) or
[recording-female.md](recording-female.md).
