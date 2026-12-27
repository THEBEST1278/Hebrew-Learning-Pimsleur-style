// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Hebrew, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["פָּתוּחַ", "patúach", "Open"],
    ["סָגוּר הַיּוֹם", "sagúr hayóm", "Closed today"],
    ["יְצִיאָה", "yetziá", "Exit"],
    ["שֵׁירוּתִים", "sherutím", "Toilet"],
    ["בֵּית מִרְקַחַת", "béit mirkáchat", "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Noa introduces herself", kind: "An introduction", lines: [
    ["שָׁלוֹם! קוֹרְאִים לִי נוֹעָה.", "shalóm! korím li nóa.", "Hello! My name is Noa."],
    ["אֲנִי גָּרָה בְּחֵיפָה.", "aní gára becháifa.", "I live in Haifa."],
    ["אֲנִי בַּת שְׁלוֹשִׁים, וַאֲנִי מוֹרָה.", "aní bat shloshím, vaaní morá.", "I'm thirty, and I'm a teacher."],
    ["אֲנִי נְשׂוּאָה, וְיֵשׁ לִי שְׁנֵי יְלָדִים.", "aní nesuá, veyésh li shnéi yeladím.", "I'm married and I have two children."],
    ["אֲנִי אוֹהֶבֶת מוּזִיקָה.", "aní ohévet múzika.", "I like music."],
  ], questions: [
    ["How old is Noa?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["שָׁלוֹם! סְלִיחָה, אֲנִי מְאַחֵר.", "shalóm! slichá, aní meachér.", "Hi! Sorry, I'm late."],
    ["יוֹרֵד הַרְבֵּה גֶּשֶׁם.", "yoréd harbé géshem.", "It's raining a lot."],
    ["אֲנִי בָּאוֹטוֹבּוּס.", "aní baótobus.", "I'm on the bus."],
    ["עוֹד עֶשֶׂר דַּקּוֹת אֲנִי בְּבֵית הַקָּפֶה.", "od éser dakót aní bevéit hakafé.", "I'll be at the café in ten minutes."],
    ["אֲנִי מְאוֹד רָעֵב! לְהִתְרָאוֹת!", "aní meód raév! lehitraót!", "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["{>לֵךְ|לְכִי} לַשּׁוּק, בְּבַקָּשָׁה.", "{>lech|lechí} lashúk, bevakashá.", "Please go to the market."],
    ["אֲנַחְנוּ צְרִיכִים לֶחֶם, חָלָב וּבֵיצִים.", "anáchnu tzrichím léchem, chaláv ubeytzím.", "We need bread, milk and eggs."],
    ["וְקִילוֹ עַגְבָנִיּוֹת.", "vekílo agvaniyót.", "And a kilo of tomatoes."],
    ["{>אַל תִּקְנֶה|אַל תִּקְנִי} דָּג: זֶה יָקָר מִדַּי.", "{>al tikné|al tikní} dag: ze yakár midáy.", "Don't buy fish: it's too expensive."],
    ["תּוֹדָה! נִתְרָאֶה הָעֶרֶב.", "todá! nitraé haérev.", "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Eilat", kind: "A message", lines: [
    ["שָׁלוֹם! אֲנִי עַכְשָׁיו בְּאֵילַת.", "shalóm! aní achsháv beeilát.", "Hi! I'm in Eilat now."],
    ["זֹאת הַפַּעַם הָרִאשׁוֹנָה שֶׁלִּי פֹּה, וְזֶה מְאוֹד יָפֶה.", "zot hapáam harishoná shelí po, veze meód yafé.", "This is my first time here, and it's very beautiful."],
    ["אֶתְמוֹל הָלַכְתִּי לַמּוּזֵיאוֹן.", "etmól haláchti lamuzeón.", "Yesterday I went to the museum."],
    ["הָאוֹכֶל טָעִים מְאוֹד, וְזֶה זוֹל.", "haóchel taím meód, veze zol.", "The food is very good, and it's cheap."],
    ["מָחָר יֵרֵד גֶּשֶׁם, אָז אֲנִי נִשְׁאֶרֶת בַּמָּלוֹן.", "machár yeréd géshem, az aní nishéret bamalón.", "Tomorrow it will rain, so I'm staying at the hotel."],
    ["אֲנִי מִתְגַּעְגַּעַת {>אֵלֶיךָ|אֵלַיִךְ}!", "aní mitgaagáat {>eléicha|eláyich}!", "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["שָׁלוֹם, {>חָמוּד|חֲמוּדָה}! מָה {>שְׁלוֹמְךָ|שְׁלוֹמֵךְ} הַיּוֹם?", "shalóm, {>chamúd|chamudá}! ma {>shlomchá|shloméch} hayóm?", "Hello, my dear! How are you today?"],
    ["אִמָּא {>שֶׁלְּךָ|שֶׁלָּךְ} אוֹמֶרֶת שֶׁיֵּשׁ {>לְךָ|לָךְ} חוֹם.", "íma {>shelchá|shelách} oméret sheyésh {>lechá|lach} chom.", "Your mum says you have a fever."],
    ["{>תִּשְׁתֶּה|תִּשְׁתִּי} תֵּה {>וְתִישַׁן|וְתִישְׁנִי} הַרְבֵּה.", "{>tishté|tishtí} te {>vetishán|vetishní} harbé.", "Drink tea and sleep a lot."],
    ["{>אַל תֵּלֵךְ|אַל תֵּלְכִי} לָעֲבוֹדָה מָחָר.", "{>al teléch|al telchí} laavodá machár.", "Don't go to work tomorrow."],
    ["אֲנִי מִתְפַּלֶּלֶת {>עָלֶיךָ|עָלַיִךְ}.", "aní mitpalélet {>alécha|aláyich}.", "I'm praying for you."],
    ["רְפוּאָה שְׁלֵמָה! שֶׁאֱלֹהִים יְבָרֵךְ {>אוֹתְךָ|אוֹתָךְ}!", "refuá shlemá! sheelohím yevaréch {>otchá|otách}!", "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["יוֹם אֶחָד, שָׂרָה הָלְכָה לַשּׁוּק.", "yom echád, sára halchá lashúk.", "One day Sara went to the market."],
    ["פִּתְאוֹם הִיא אָמְרָה: \"אֵיפֹה הָאַרְנָק שֶׁלִּי?\"", "pitóm hi amrá: \"éifo haarnák shelí?\"", "Suddenly she said: “Where is my wallet?”"],
    ["הִיא הָיְתָה מְאוֹד מוּדְאֶגֶת.", "hi haytá meód mudéget.", "She was very worried."],
    ["אִישׁ אֶחָד אָמַר: \"זֶה הָאַרְנָק שֶׁלָּךְ?\"", "ish echád amár: \"ze haarnák shelách?\"", "A man said: “Is this your wallet?”"],
    ["\"כֵּן! תּוֹדָה!\" אָמְרָה שָׂרָה.", "\"ken! todá!\" amrá sára.", "“Yes! Thank you!” said Sara."],
    ["בַּסּוֹף הִיא הָיְתָה שְׂמֵחָה. \"בָּרוּךְ הַשֵּׁם!\"", "basóf hi haytá smechá. \"barúch hashém!\"", "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Sara go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
