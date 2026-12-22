/* «О переводе»: кнопка рядом с названием перевода и окно с рассказом о нём.
   Сейчас рассказ есть только у перевода епископа Кассиана (Безобразова); у остальных переводов кнопка не показывается.
   Текст — на четырёх языках сайта (ru, en, hy, de). Формат раздела: [заголовок, текст] — абзацы разделены пустой строкой,
   **жирный** допустим; либо [заголовок, [[метка, текст], …]] — хронология.
   Факты сверены с Православной энциклопедией (т. XXXI, «Кассиан (Безобразов)»), Российским Библейским обществом (biblia.ru)
   и историей издания Нестле — Аланда (Institut für Neutestamentliche Textforschung, Münster). */
(()=>{
const UI={
 ru:{about:'О переводе',close:'Закрыть'},
 en:{about:'About this translation',close:'Close'},
 hy:{about:'Թարգմանության մասին',close:'Փակել'},
 de:{about:'Über diese Übersetzung',close:'Schließen'}
};
const NAME={cass:'Епископ Кассиан (Безобразов)'};
const NAME_L={cass:{en:'Bishop Cassian (Bezobrazov)',hy:'Եպիսկոպոս Կասիան (Բեզոբրազով)',de:'Bischof Kassian (Besobrasow)'}};

const TR={
cass:{
ru:[
['Человек, который переводил',
`Сергей Сергеевич Безобразов родился в Петербурге 29 февраля (12 марта по новому стилю) 1892 года — в високосный день, так что настоящий день рождения у него случался раз в четыре года. Он вырос в семье сенатора, окончил 1-ю Петербургскую гимназию с золотой медалью, а в 1914 году — историко-филологический факультет университета. В 1917 году его избрали приват-доцентом по кафедре истории Церкви. В сентябре 1922 года он нелегально перешёл границу с Латвией, жил и преподавал в Белграде, а с 1925 года — в Париже. В 1932-м принял монашество с именем Кассиан, в 1947-м стал епископом Катанским, викарием митрополита Западноевропейских русских приходов. Умер в Париже 4 февраля 1965 года.\n\nНовый Завет был главным делом его жизни. Докторская диссертация, защищённая в 1947 году, называется «Водою и Кровию и Духом» — по словам из первого послания Иоанна (1 Ин 5:6); в ней уже слышен будущий переводчик: внимание к каждому слову греческого текста.`],

['Парижский институт',
`В 1925 году в Париже открылся Свято-Сергиевский православный богословский институт. Его создала русская эмиграция: после революции учить богословию на родине стало почти невозможно, а в изгнании оказалось много учёных, которые не хотели, чтобы русская церковная наука прервалась. Институт возник при митрополите Евлогии.\n\nЗдесь преподавали отец Сергий Булгаков, Георгий Флоровский, Антон Карташёв, Василий Зеньковский, позднее — Александр Шмеман и Иоанн Мейендорф. Безобразов участвовал в создании института, с первых лет заведовал кафедрой Священного Писания Нового Завета, а с 1947 года был его ректором. Для переводчика место редкое: под одной крышей греческий язык, молитвенная память Православной Церкви и книги всей европейской библейской науки. Именно при институте собралась комиссия, о которой рассказывает следующий раздел.`],

['От первого заседания до книги: девятнадцать лет',
[
 ['16–17 мая 1951','Первое заседание комиссии по пересмотру русского текста Нового Завета в Париже. Вопрос о новом переводе подняло парижское отделение YMCA, издание взяло на себя Британское и Иностранное Библейское общество. Задумывали исправить Синодальный перевод, а не писать новый.'],
 ['1951–1953','Кассиан работает в Испании, в небольшой деревне близ Валенсии. К Рождеству 1953 года он возвращается в Париж.'],
 ['1953','Выходит первая напечатанная часть: Евангелие от Матфея, предварительное издание для отзывов. Отклики были разные — и в православной, и в протестантской среде.'],
 ['Лето 1955','Готов черновик всего Нового Завета.'],
 ['25 января 1957','Исполнительный комитет записывает в сопроводительном тексте: замысел пересмотра Синодального перевода не удался, получился новый перевод.'],
 ['1958 и 1960','Осенью 1958 года выходит Четвероевангелие, в 1960-м — Деяния апостолов.'],
 ['25 сентября 1963','Дата последнего протокола исполнительного комитета комиссии. Работа продолжалась почти до конца жизни Кассиана.'],
 ['4 февраля 1965','Умирает епископ Кассиан.'],
 ['1970','Весь Новый Завет выходит единой книгой (Лондон, Библейское общество).']
]],

['Что стоит за этими цифрами',
`От первого заседания комиссии до полного издания прошло девятнадцать лет (1951–1970), от первой напечатанной книги — семнадцать. Последние пять лет книга выходила уже без переводчика.\n\nФормально Кассиан возглавлял комиссию, но перевод в основном выполнил он сам, поэтому его считают авторским трудом. Рядом работали литературный и исполнительный комитеты; в литературной обработке участвовали писатель Борис Зайцев, Владимир Вейдле и Дмитрий Оболенский. В России перевод стали издавать лишь в постсоветское время (московское издание — 2001 год).`],

['Откуда берётся греческий текст',
`Не сохранилось ни одного текста, написанного рукой апостола или евангелиста. У нас есть копии. Греческих рукописей Нового Завета — более пяти тысяч: от обрывков папируса II века до больших пергаментных книг IV века (Синайский и Ватиканский кодексы) и тысяч средневековых списков. К ним добавляются древние переводы — латинский, сирийский, коптский, армянский — и цитаты из Писания у церковных писателей: по ним тоже видно, какой текст читали в их времена и в их городах.\n\nВ рукописях встречаются разночтения. Переписчик мог пропустить строку, потому что глаз перескочил на похожее слово; перепутать созвучные слова; «выровнять» одно Евангелие по другому; вставить на полях пояснение, которое следующий переписчик принял за часть текста. Подавляющее большинство разночтений — порядок слов, написание имён, мелкие частицы — на смысл не влияет. Но есть места, где в одних рукописях стоит целая фраза или отрывок, а в других её нет.`],

['Как из тысяч списков получается один текст',
`Учёные не голосуют и не берут просто «самую старую» рукопись. Каждое место взвешивают по двум группам доводов. Внешние: насколько древние свидетели, из каких областей, насколько тщательно переписаны. Внутренние: какое чтение лучше объясняет появление остальных. Переписчики чаще сглаживали трудное, чем усложняли гладкое, и чаще добавляли, чем сокращали, — поэтому более трудное и более краткое чтение нередко оказывается первоначальным.\n\nТак, окончание Евангелия от Марка (16:9–20) и рассказ о женщине, взятой в прелюбодеянии (Ин 7:53–8:11), отсутствуют в древнейших рукописях; в поздних они есть, а рассказ о женщине даже кочует с места на место. Издатели берут такие отрывки в двойные скобки: текст читается, но, скорее всего, не из первоначального.`],

['«Нестле — Аланд»: история одной книги',
`Первое опубликованное греческое издание Нового Завета подготовил Эразм Роттердамский в 1516 году — быстро, по нескольким поздним средневековым рукописям. Этот печатный текст на века стал «принятым» (Textus Receptus), и по нему переводили многие, в том числе Синодальный перевод. Потом начали находить более древние рукописи, и в XIX веке Лахман, Тишендорф, Весткотт и Хорт стали издавать текст по их свидетельству.\n\nВ 1898 году вюртембергский богослов Эберхард Нестле сделал простую и смелую вещь: взял три лучших научных издания (Тишендорфа, Весткотта–Хорта и Уэймута; с 1901 года вместо Уэймута — Бернхарда Вейса) и там, где два совпадали против третьего, принимал чтение двух. Книга получилась дешёвой и удобной и стала основным научным текстом Нового Завета. Его сын Эрвин в 1927 году (13-е издание) добавил собственный аппарат — примечания внизу страницы, где указано, какие рукописи читают иначе.\n\nС 1952 года к работе подключился Курт Аланд: он стал сверять чтения с самими рукописями, а не с чужими изданиями. В 1959 году он основал в Мюнстере Институт новозаветных текстологических исследований, где собраны описания и снимки рукописей со всего мира. С 25-го издания (1963) книга называется «Нестле — Аланд». Затем вышли 26-е (1979; его основной текст совпал с изданием для переводчиков от Объединённых библейских обществ, UBS), 27-е (1993) и 28-е (2012).\n\nЭто не «чья-то версия», а текст, который можно проверить: наверху страницы — выбранное чтение, внизу — перечень рукописей, которые за него и против.`],

['Что это изменило у Кассиана',
`Комиссия работала по тексту Нестле: сначала по 17-му изданию (1941), потом по 19-му (1949) — тогда имя Аланда на обложке ещё не стояло. Кассиан сознательно отказался от Textus Receptus. Резкого разрыва с языком Синодального перевода он не искал, но греческую основу взял другую.\n\nЗаметить это легко. В Мф 9:13 у Кассиана нет слов «к покаянию», в Мк 9:29 нет упоминания о посте, в 1 Ин 5:7–8 нет «трёх свидетельствующих на небе — Отца, Слова и Святого Духа»: остались только три свидетеля — Дух, вода и кровь. Окончание Марка и рассказ из Ин 7:53–8:11 он не выбросил, а сохранил; в начале Мк 16:9 стоит примечание, что стихи 9–20 отсутствуют в древнейших рукописях.`],

['Как звучит этот перевод',
`Кассиан держится слов и структуры греческой фразы ближе, чем Синодальный перевод, и при этом пишет на современном литературном русском. Он часто заменяет устаревшие слова и формы более привычными. Например, вместо «темницы» у него можно встретить «тюрьму», а вместо «колодезя» — «колодец». Иногда он сохраняет старые обороты, как в словах «род сей» (Мк 13:30). Там, где Синодальный перевод передаёт разные греческие слова одним, Кассиан их различает: «скала», «камень», «камешек». Последовательным он при этом не всегда бывает: рядом встречаются и «мать», и «матерь».\n\nПеревод вызвал споры — и среди православных, и среди протестантов. Главный упрёк: он основан не на привычном церковном тексте, а на критическом издании, причём его критического аппарата с вариантами чтений в нём нет. Внимание Кассиана к греческой фразе особенно полезно читателям, которые сопоставляют перевод с оригиналом.`]
],

en:[
['The man who translated',
`Sergei Sergeyevich Bezobrazov was born in St Petersburg on 29 February (12 March, new style) 1892 — a leap day, so his real birthday came only once in four years. He grew up in a senator’s family, finished the First St Petersburg Gymnasium with a gold medal, and in 1914 graduated from the university’s faculty of history and philology. In 1917 he was elected a privatdozent in church history. In September 1922 he crossed the border into Latvia illegally, then lived and taught in Belgrade, and from 1925 in Paris. In 1932 he became a monk with the name Cassian, and in 1947 he was consecrated Bishop of Catania, vicar to the metropolitan of the Russian parishes in Western Europe. He died in Paris on 4 February 1965.\n\nThe New Testament was the main work of his life. His doctoral dissertation, defended in 1947, is titled “By Water and Blood and Spirit,” after words in the First Letter of John (1 John 5:6); the future translator is already audible in it: attention to every word of the Greek text.`],

['The Paris institute',
`In 1925 the St Sergius Orthodox Theological Institute opened in Paris. It was created by the Russian emigration: after the revolution, teaching theology at home had become almost impossible, while in exile there were many scholars who did not want Russian church scholarship to break off. The institute came into being under Metropolitan Evlogy.\n\nIts teachers included Fr Sergei Bulgakov, Georges Florovsky, Anton Kartashev and Vasily Zenkovsky, and later Alexander Schmemann and John Meyendorff. Bezobrazov took part in founding the institute, headed its chair of New Testament Scripture from the early years, and from 1947 served as its rector. For a translator it was a rare place: Greek, the prayerful memory of the Orthodox Church and the books of all European biblical scholarship under one roof. It was at the institute that the commission met which the next section describes.`],

['From the first meeting to the book: nineteen years',
[
 ['16–17 May 1951','First meeting in Paris of the commission for revising the Russian text of the New Testament. The question of a new translation was raised by the Paris YMCA, and the British and Foreign Bible Society undertook the publication. The plan was to correct the Synodal translation, not to write a new one.'],
 ['1951–1953','Cassian works in Spain, in a small village near Valencia. By Christmas 1953 he is back in Paris.'],
 ['1953','The first printed part appears: the Gospel of Matthew, a preliminary edition for comments. The responses were mixed, in Orthodox and Protestant circles alike.'],
 ['Summer 1955','A draft of the whole New Testament is ready.'],
 ['25 January 1957','The executive committee records in an accompanying text that the plan to revise the Synodal translation had not worked out; a new translation had been made.'],
 ['1958 and 1960','The four Gospels are published in autumn 1958, the Acts of the Apostles in 1960.'],
 ['25 September 1963','Date of the last minutes of the commission’s executive committee. Work went on almost to the end of Cassian’s life.'],
 ['4 February 1965','Bishop Cassian dies.'],
 ['1970','The whole New Testament is published as one book (London, Bible Society).']
]],

['What lies behind these numbers',
`From the commission’s first meeting to the complete edition, nineteen years passed (1951–1970); from the first printed book, seventeen. For the last five years the book was appearing without its translator.\n\nFormally Cassian chaired the commission, but he did most of the translating himself, which is why it is regarded as his own work. Literary and executive committees worked alongside him; the writer Boris Zaitsev, Vladimir Weidlé and Dmitri Obolensky took part in the literary revision. In Russia the translation was published only in the post-Soviet period (a Moscow edition in 2001).`],

['Where the Greek text comes from',
`Not a single text written by the hand of an apostle or evangelist has survived. What we have are copies. There are more than five thousand Greek manuscripts of the New Testament: from scraps of papyrus of the 2nd century to large parchment books of the 4th (the Sinaiticus and Vaticanus codices) and thousands of medieval copies. To these are added the ancient translations — Latin, Syriac, Coptic, Armenian — and quotations from Scripture in church writers, which also show what text was read in their time and their cities.\n\nThe wording can vary from one manuscript to another. A scribe could skip a line because his eye jumped to a similar word; confuse words that sound alike; “harmonize” one Gospel with another; or copy a marginal explanation into the text, which the next scribe took for part of it. The vast majority of variants — word order, spelling of names, small particles — do not affect the meaning. But there are places where some manuscripts have a whole phrase or passage and others do not.`],

['How one text comes out of thousands of copies',
`Scholars do not vote, and they do not simply take “the oldest” manuscript. Each place is weighed by two kinds of argument. External: how old the witnesses are, from which regions, how carefully they were copied. Internal: which reading best explains how the others arose. Scribes more often smoothed the difficult than complicated the smooth, and more often added than cut — so the harder and shorter reading is often the original.\n\nThus the ending of Mark (16:9–20) and the story of the woman caught in adultery (John 7:53–8:11) are absent from the oldest manuscripts; later ones have them, and the story of the woman even wanders from place to place. Editors put such passages in double brackets: the text can be read, but most likely does not come from the original.`],

['“Nestle–Aland”: the story of one book',
`The first published Greek New Testament was prepared by Erasmus of Rotterdam in 1516 — quickly, from a few late medieval manuscripts. This printed text became “the received text” (Textus Receptus) for centuries, and many translated from it, the Russian Synodal translation among them. Then older manuscripts began to be found, and in the 19th century Lachmann, Tischendorf, Westcott and Hort began to publish the text on their evidence.\n\nIn 1898 the Württemberg theologian Eberhard Nestle did something simple and bold: he took three of the best scholarly editions (Tischendorf, Westcott–Hort and Weymouth; from 1901 Bernhard Weiss instead of Weymouth) and, where two agreed against the third, accepted the reading of the two. The book was cheap and handy and became the main scholarly text of the New Testament. His son Erwin added an apparatus of his own in 1927 (13th edition) — notes at the foot of the page showing which manuscripts read differently.\n\nFrom 1952 Kurt Aland joined the work: he began checking readings against the manuscripts themselves, not against other people’s editions. In 1959 he founded in Münster the Institute for New Testament Textual Research, which holds descriptions and images of manuscripts from all over the world. From the 25th edition (1963) the book is called “Nestle–Aland.” Then came the 26th (1979; its main text coincided with the edition for translators by the United Bible Societies, UBS), the 27th (1993) and the 28th (2012).\n\nThis is not “somebody’s version” but a text that can be checked: at the top of the page, the chosen reading; at the bottom, the list of manuscripts for and against it.`],

['What this changed for Cassian',
`The commission worked from Nestle’s text: first the 17th edition (1941), then the 19th (1949) — Aland’s name was not yet on the cover. Cassian deliberately gave up the Textus Receptus. He did not seek a sharp break with the language of the Synodal translation, but he took a different Greek basis.\n\nIt is easy to notice. In Matthew 9:13 Cassian lacks the words “to repentance”; in Mark 9:29 there is no mention of fasting; in 1 John 5:7–8 there are no “three that bear witness in heaven — the Father, the Word and the Holy Spirit”: only three witnesses remain — the Spirit, the water and the blood. The ending of Mark and the story in John 7:53–8:11 he did not throw out but kept; at the start of Mark 16:9 a note says that verses 9–20 are absent from the oldest manuscripts.`],

['How this translation sounds',
`Cassian keeps closer to the words and structure of the Greek sentence than the Synodal translation does, yet writes in modern literary Russian. He often replaces archaic words and forms with more familiar ones, such as «тюрьма» for «темница» (prison) and «колодец» for «колодезь» (well). He sometimes retains older expressions, such as «род сей» (Mark 13:30). Where the Synodal translation renders different Greek words with one, Cassian tells them apart: “rock,” “stone,” “pebble.” He is not always consistent, though: both «мать» and the older «матерь» turn up for “mother.”\n\nThe translation caused controversy among Orthodox and Protestants alike. The main reproach: it rests not on the familiar church text but on a critical edition, and the apparatus of variant readings is not included. Cassian’s attention to Greek phrasing is especially helpful for readers comparing the translation with the original.`]
],

hy:[
['Թարգմանիչը',
`Սերգեյ Սերգեևիչ Բեզոբրազովը ծնվել է Սանկտ Պետերբուրգում 1892 թվականի փետրվարի 29-ին (նոր տոմարով՝ մարտի 12-ին)՝ նահանջ օրը, այնպես որ իր իսկական ծննդյան օրը լինում էր չորս տարին մեկ անգամ։ Նա մեծացել է սենատորի ընտանիքում, ոսկե մեդալով ավարտել է Պետերբուրգի առաջին գիմնազիան, իսկ 1914 թվականին՝ համալսարանի պատմալեզվաբանական ֆակուլտետը։ 1917 թվականին նրան ընտրել են եկեղեցու պատմության ամբիոնի մասնավոր դոցենտ։ 1922 թվականի սեպտեմբերին նա ապօրինի անցել է Լատվիայի սահմանը, ապրել և դասավանդել է Բելգրադում, իսկ 1925 թվականից՝ Փարիզում։ 1932 թվականին վանականություն է ընդունել Կասիան անունով, 1947 թվականին օծվել է Կատանիայի եպիսկոպոս՝ Արևմտյան Եվրոպայի ռուսական համայնքների միտրոպոլիտի փոխանորդ։ Մահացել է Փարիզում՝ 1965 թվականի փետրվարի 4-ին։\n\nՆոր Կտակարանը նրա կյանքի գլխավոր գործն էր։ 1947 թվականին պաշտպանած դոկտորական ատենախոսությունը կոչվում է «Ջրով, արյամբ և Հոգով»՝ Հովհաննեսի առաջին թղթի խոսքերով (Ա Հովհ. 5.6), և նրանում արդեն լսվում է ապագա թարգմանիչը՝ ուշադրություն հունարեն տեքստի յուրաքանչյուր բառի նկատմամբ։`],

['Փարիզի ինստիտուտը',
`1925 թվականին Փարիզում բացվեց Սուրբ Սերգիոսի ուղղափառ աստվածաբանական ինստիտուտը։ Այն ստեղծել է ռուսական արտագաղթը. հեղափոխությունից հետո հայրենիքում աստվածաբանություն դասավանդելը գրեթե անհնար էր դարձել, իսկ աքսորում շատ գիտնականներ կային, որոնք չէին ուզում, որ ռուսական եկեղեցական գիտությունը ընդհատվի։ Ինստիտուտը ծագեց Եվլոգի միտրոպոլիտի օրոք։\n\nԱյստեղ դասավանդել են հայր Սերգեյ Բուլգակովը, Գեորգի Ֆլորովսկին, Անտոն Կարտաշովը, Վասիլի Զենկովսկին, իսկ հետագայում՝ Ալեքսանդր Շմեմանը և Իոան Մեյենդորֆը։ Բեզոբրազովը մասնակցել է ինստիտուտի հիմնադրմանը, առաջին տարիներից ղեկավարել է Նոր Կտակարանի Սուրբ Գրքի ամբիոնը, իսկ 1947 թվականից եղել է նրա ռեկտորը։ Թարգմանչի համար սա հազվագյուտ վայր էր. մեկ հարկի տակ էին հունարենը, Ուղղափառ եկեղեցու աղոթական հիշողությունը և եվրոպական ողջ աստվածաշնչագիտության գրքերը։ Հենց ինստիտուտի շուրջ հավաքվեց այն հանձնաժողովը, որի մասին պատմում է հաջորդ բաժինը։`],

['Առաջին նիստից մինչև գիրքը՝ տասնինը տարի',
[
 ['1951 թ. մայիսի 16–17','Փարիզում Նոր Կտակարանի ռուսերեն տեքստի վերանայման հանձնաժողովի առաջին նիստը։ Նոր թարգմանության հարցը բարձրացրել էր Փարիզի YMCA-ի բաժանմունքը, հրատարակությունը ստանձնել էր Բրիտանական և արտասահմանյան աստվածաշնչային ընկերությունը։ Նպատակն էր ուղղել Սինոդալ թարգմանությունը, այլ ոչ թե նորը գրել։'],
 ['1951–1953','Կասիանը աշխատում է Իսպանիայում՝ Վալենսիայի մոտ գտնվող մի փոքր գյուղում։ 1953 թվականի Սուրբ Ծննդին նա վերադառնում է Փարիզ։'],
 ['1953','Լույս է տեսնում առաջին տպագիր մասը՝ Մատթեոսի Ավետարանը՝ նախնական հրատարակությամբ, կարծիքներ հավաքելու համար։ Արձագանքները տարբեր էին՝ թե՛ ուղղափառ, թե՛ բողոքական միջավայրում։'],
 ['1955 թ. ամառ','Պատրաստ է ամբողջ Նոր Կտակարանի սևագիրը։'],
 ['1957 թ. հունվարի 25','Գործադիր կոմիտեն ուղեկցող տեքստում արձանագրում է, որ Սինոդալ թարգմանության վերանայման մտահղացումը չիրականացավ. ստացվեց նոր թարգմանություն։'],
 ['1958 և 1960','1958 թվականի աշնանը հրատարակվում են չորս Ավետարանները, 1960 թվականին՝ Գործք Առաքելոցը։'],
 ['1963 թ. սեպտեմբերի 25','Հանձնաժողովի գործադիր կոմիտեի վերջին արձանագրության ամսաթիվը։ Աշխատանքը շարունակվել է գրեթե մինչև Կասիանի կյանքի վերջը։'],
 ['1965 թ. փետրվարի 4','Մահանում է եպիսկոպոս Կասիանը։'],
 ['1970','Ամբողջ Նոր Կտակարանը հրատարակվում է մեկ գրքով (Լոնդոն, Աստվածաշնչային ընկերություն)։']
]],

['Ինչ կա այս թվերի հետևում',
`Հանձնաժողովի առաջին նիստից մինչև լրիվ հրատարակությունն անցել է տասնինը տարի (1951–1970), առաջին տպագիր գրքից՝ տասնյոթ։ Վերջին հինգ տարին գիրքը լույս էր տեսնում արդեն առանց թարգմանչի։\n\nՁևականորեն Կասիանը գլխավորում էր հանձնաժողովը, սակայն թարգմանության հիմնական մասը կատարել է ինքը, ուստի այն համարվում է նրա հեղինակային աշխատանքը։ Նրա կողքին աշխատում էին գրական և գործադիր կոմիտեները. գրական մշակմանը մասնակցել են գրող Բորիս Զայցևը, Վլադիմիր Վեյդլեն և Դմիտրի Օբոլենսկին։ Ռուսաստանում թարգմանությունը սկսել են հրատարակել միայն հետխորհրդային շրջանում (Մոսկվայում՝ 2001 թվականին)։`],

['Որտեղից է գալիս հունարեն տեքստը',
`Չի պահպանվել ոչ մի տեքստ, որ գրված լինի առաքյալի կամ ավետարանչի ձեռքով։ Մեզ հասել են միայն պատճեններ։ Նոր Կտակարանի հունարեն ձեռագրերը հինգ հազարից ավելի են՝ Բ դարի պապիրուսի կտորներից մինչև Դ դարի խոշոր մագաղաթյա գրքերը (Սինայան և Վատիկանյան կոդեքսները) և միջնադարյան հազարավոր օրինակները։ Դրանց գումարվում են հին թարգմանությունները՝ լատիներեն, ասորերեն, ղպտերեն, հայերեն, և եկեղեցական գրողների մոտ Սուրբ Գրքից արված մեջբերումները. դրանցից էլ երևում է, թե ինչ տեքստ են կարդացել իրենց ժամանակներում և իրենց քաղաքներում։\n\nՁեռագրերում հանդիպում են տարընթերցումներ։ Գրիչը կարող էր բաց թողնել մի տող, որովհետև աչքը թռել էր նման բառի վրա. շփոթել հնչյունով նման բառերը. մի Ավետարանը «հարթեցնել» մյուսի հետ. լուսանցքում գրված բացատրությունը մտցնել տեքստի մեջ, որն էլ հաջորդ գրիչն ընդունել էր որպես տեքստի մաս։ Տարբերությունների ճնշող մեծամասնությունը՝ բառերի դասավորությունը, անունների ուղղագրությունը, մանր մասնիկները, իմաստի վրա չի ազդում։ Բայց կան տեղեր, որտեղ մի ձեռագրերում կա ամբողջ նախադասություն կամ հատված, իսկ մյուսներում՝ չկա։`],

['Ինչպես է հազարավոր օրինակներից մեկ տեքստ ստացվում',
`Գիտնականները չեն քվեարկում և պարզապես «ամենահին» ձեռագիրը չեն վերցնում։ Յուրաքանչյուր տեղ կշռվում է երկու խմբի փաստարկներով։ Արտաքին՝ վկաները որքան հին են, որ շրջաններից են, որքան խնամքով են արտագրված։ Ներքին՝ որ ընթերցումն է լավագույնս բացատրում մյուսների ծագումը։ Գրիչներն ավելի հաճախ հարթեցնում էին դժվարը, քան բարդացնում հարթը, և ավելի հաճախ ավելացնում էին, քան կրճատում. ուստի ավելի դժվար և ավելի կարճ ընթերցումը հաճախ ստացվում է սկզբնականը։\n\nՕրինակ՝ Մարկոսի Ավետարանի ավարտը (16.9–20) և շնության մեջ բռնված կնոջ պատմությունը (Հովհ. 7.53–8.11) բացակայում են ամենահին ձեռագրերից. ավելի ուշերում դրանք կան, իսկ կնոջ մասին պատմությունը նույնիսկ թափառում է տեղից տեղ։ Հրատարակիչները նման հատվածները դնում են կրկնակի փակագծերում. տեքստը կարդացվում է, բայց, ամենայն հավանականությամբ, սկզբնականից չէ։`],

['«Նեստլե–Ալանդ»՝ մի գրքի պատմություն',
`Հունարեն Նոր Կտակարանի առաջին հրապարակված հրատարակությունը պատրաստել է Էրազմ Ռոտերդամցին 1516 թվականին՝ արագ, մի քանի ուշ միջնադարյան ձեռագրերով։ Այդ տպագիր տեքստը դարերով դարձավ «ընդունված» տեքստը (Textus Receptus), և շատերը թարգմանեցին դրանով, այդ թվում՝ ռուսական Սինոդալ թարգմանությունը։ Հետո սկսեցին գտնվել ավելի հին ձեռագրեր, և XIX դարում Լախմանը, Տիշենդորֆը, Վեսթքոթը և Հորթը սկսեցին տեքստը հրատարակել դրանց վկայությամբ։\n\n1898 թվականին վյուրտեմբերգցի աստվածաբան Էբերհարդ Նեստլեն մի պարզ և համարձակ բան արեց. վերցրեց երեք լավագույն գիտական հրատարակությունները (Տիշենդորֆի, Վեսթքոթ–Հորթի և Ուեյմութի. 1901 թվականից Ուեյմութի փոխարեն՝ Բեռնհարդ Վայսի) և այնտեղ, որտեղ երկուսը համընկնում էին երրորդի դեմ, ընդունում էր երկուսի ընթերցումը։ Գիրքը ստացվեց էժան և հարմար և դարձավ Նոր Կտակարանի հիմնական գիտական տեքստը։ Նրա որդի Էրվինը 1927 թվականին (13-րդ հրատարակություն) ավելացրեց սեփական ապարատը՝ էջի ներքևում ծանոթագրություններ, որտեղ նշված է, թե որ ձեռագրերն են այլ կերպ կարդում։\n\n1952 թվականից աշխատանքին միացավ Կուրտ Ալանդը. նա սկսեց ընթերցումները համեմատել հենց ձեռագրերի հետ, այլ ոչ թե ուրիշների հրատարակությունների։ 1959 թվականին նա Մյունսթերում հիմնեց Նոր Կտակարանի տեքստաբանական հետազոտությունների ինստիտուտը, որտեղ հավաքված են աշխարհի ձեռագրերի նկարագրություններն ու պատկերները։ 25-րդ հրատարակությունից (1963) գիրքը կոչվում է «Նեստլե–Ալանդ»։ Հետո լույս տեսան 26-րդը (1979. դրա հիմնական տեքստը համընկավ Աստվածաշնչային միացյալ ընկերությունների՝ թարգմանիչների համար նախատեսված UBS հրատարակության հետ), 27-րդը (1993) և 28-րդը (2012)։\n\nԱյս «ինչ-որ մեկի տարբերակը» չէ, այլ տեքստ, որը կարելի է ստուգել. էջի վերևում ընտրված ընթերցումն է, ներքևում՝ այն ձեռագրերի ցանկը, որոնք կողմ են և դեմ։`],

['Ինչ փոխվեց Կասիանի մոտ',
`Հանձնաժողովն աշխատում էր Նեստլեի տեքստով. նախ՝ 17-րդ հրատարակությամբ (1941), հետո՝ 19-րդով (1949). այդ ժամանակ Ալանդի անունը շապիկին դեռ չկար։ Կասիանը գիտակցաբար հրաժարվեց Textus Receptus-ից։ Սինոդալ թարգմանության լեզվից կտրուկ խզում նա չէր փնտրում, բայց հունարեն հիմքը վերցրեց այլ։\n\nՍա հեշտ է նկատել։ Մատթ. 9.13-ում Կասիանի մոտ չկան «ապաշխարության» բառերը, Մարկ. 9.29-ում պահքի հիշատակությունը չկա, Ա Հովհ. 5.7–8-ում չկան «երեք վկաները երկնքում՝ Հայրը, Բանը և Սուրբ Հոգին». մնացել են միայն երեք վկաներ՝ Հոգին, ջուրը և արյունը։ Մարկոսի ավարտը և Հովհ. 7.53–8.11 պատմությունը նա դուրս չնետեց, այլ պահպանեց. Մարկ. 16.9-ի սկզբում ծանոթագրություն կա, որ 9–20 համարները բացակայում են ամենահին ձեռագրերից։`],

['Ինչպես է հնչում այս թարգմանությունը',
`Կասիանը հունարեն նախադասության բառերին ու կառուցվածքին ավելի մոտ է մնում, քան Սինոդալ թարգմանությունը, և միաժամանակ գրում է ժամանակակից գրական ռուսերենով։ Նա հաճախ հնացած բառերն ու ձևերը փոխարինում է ավելի սովորականներով, օրինակ՝ «темница» (բանտ) բառի փոխարեն օգտագործում է «тюрьма», իսկ «колодезь» (ջրհոր) բառի փոխարեն՝ «колодец»։ Երբեմն նա պահպանում է հին դարձվածքները, օրինակ՝ «род сей» (Մկ 13:30)։ Այնտեղ, որտեղ Սինոդալ թարգմանությունը տարբեր հունարեն բառեր փոխանցում է մեկով, Կասիանը դրանք տարբերում է՝ «скала» (ժայռ), «камень» (քար), «камешек» (խճաքար)։ Սակայն նա միշտ հետևողական չէ. «մայր» իմաստով հանդիպում են և «мать», և հնացած «матерь»։\n\nԹարգմանությունը վեճեր առաջացրեց թե՛ ուղղափառների, թե՛ բողոքականների մեջ։ Գլխավոր նախատինքը. այն հիմնված է ոչ թե սովորական եկեղեցական տեքստի, այլ քննական հրատարակության վրա, ընդ որում դրանում չկա տարբեր ընթերցումների քննական ապարատը։ Կասիանի ուշադրությունը հունարեն խոսքի կառուցվածքի հանդեպ հատկապես օգտակար է այն ընթերցողներին, ովքեր թարգմանությունը համեմատում են բնագրի հետ։`]
],

de:[
['Der Mann, der übersetzte',
`Sergej Sergejewitsch Besobrasow wurde am 29. Februar (nach neuem Stil 12. März) 1892 in Sankt Petersburg geboren — an einem Schalttag, sodass sein eigentlicher Geburtstag nur alle vier Jahre wiederkehrte. Er wuchs in der Familie eines Senators auf, schloss das Erste Petersburger Gymnasium mit der Goldmedaille ab und 1914 die historisch-philologische Fakultät der Universität. 1917 wurde er zum Privatdozenten für Kirchengeschichte gewählt. Im September 1922 überschritt er illegal die Grenze nach Lettland, lebte und lehrte dann in Belgrad und seit 1925 in Paris. 1932 wurde er Mönch mit dem Namen Kassian, 1947 zum Bischof von Catania geweiht und Vikar des Metropoliten der russischen Gemeinden in Westeuropa. Er starb am 4. Februar 1965 in Paris.\n\nDas Neue Testament war das Hauptwerk seines Lebens. Seine 1947 verteidigte Doktorarbeit trägt den Titel „Durch Wasser und Blut und Geist“ — nach Worten aus dem ersten Johannesbrief (1 Joh 5,6); in ihr ist schon der spätere Übersetzer zu hören: Aufmerksamkeit für jedes Wort des griechischen Textes.`],

['Das Pariser Institut',
`1925 wurde in Paris das Orthodoxe Theologische Institut St. Sergius eröffnet. Geschaffen hat es die russische Emigration: Nach der Revolution war es in der Heimat fast unmöglich geworden, Theologie zu lehren, im Exil aber gab es viele Gelehrte, die nicht wollten, dass die russische Kirchenwissenschaft abriss. Das Institut entstand unter Metropolit Evlogij.\n\nHier lehrten Vater Sergij Bulgakow, Georges Florovsky, Anton Kartaschow und Wassili Senkowski, später Alexander Schmemann und John Meyendorff. Besobrasow wirkte an der Gründung des Instituts mit, leitete von den ersten Jahren an den Lehrstuhl für Neutestamentliche Schriften und war seit 1947 dessen Rektor. Für einen Übersetzer ein seltener Ort: Griechisch, das Gebetsgedächtnis der Orthodoxen Kirche und die Bücher der gesamten europäischen Bibelwissenschaft unter einem Dach. Am Institut kam auch die Kommission zusammen, von der der nächste Abschnitt erzählt.`],

['Vom ersten Treffen bis zum Buch: neunzehn Jahre',
[
 ['16.–17. Mai 1951','Erste Sitzung der Kommission zur Revision des russischen Textes des Neuen Testaments in Paris. Die Frage einer neuen Übersetzung hatte die Pariser YMCA aufgeworfen, die Herausgabe übernahm die British and Foreign Bible Society. Geplant war, die Synodalübersetzung zu verbessern, nicht eine neue zu schaffen.'],
 ['1951–1953','Kassian arbeitet in Spanien, in einem kleinen Dorf bei Valencia. Zu Weihnachten 1953 kehrt er nach Paris zurück.'],
 ['1953','Der erste gedruckte Teil erscheint: das Matthäusevangelium, eine vorläufige Ausgabe zur Begutachtung. Die Reaktionen waren geteilt, in orthodoxen wie in protestantischen Kreisen.'],
 ['Sommer 1955','Der Entwurf des gesamten Neuen Testaments liegt vor.'],
 ['25. Januar 1957','Der Exekutivausschuss hält in einem Begleittext fest: Der Plan, die Synodalübersetzung zu revidieren, ließ sich nicht verwirklichen; es war eine neue Übersetzung entstanden.'],
 ['1958 und 1960','Im Herbst 1958 erscheinen die vier Evangelien, 1960 die Apostelgeschichte.'],
 ['25. September 1963','Datum des letzten Protokolls des Exekutivausschusses der Kommission. Die Arbeit ging fast bis zum Ende von Kassians Leben weiter.'],
 ['4. Februar 1965','Bischof Kassian stirbt.'],
 ['1970','Das ganze Neue Testament erscheint als ein Buch (London, Bibelgesellschaft).']
]],

['Was hinter diesen Zahlen steht',
`Von der ersten Sitzung der Kommission bis zur vollständigen Ausgabe vergingen neunzehn Jahre (1951–1970), vom ersten gedruckten Buch an siebzehn. Die letzten fünf Jahre erschien das Buch schon ohne seinen Übersetzer.\n\nFormal leitete Kassian die Kommission, doch den größten Teil der Übersetzung leistete er selbst, weshalb sie als sein eigenes Werk gilt. Neben ihm arbeiteten ein literarischer und ein Exekutivausschuss; an der sprachlichen Durchsicht beteiligten sich der Schriftsteller Boris Saizew, Wladimir Weidlé und Dmitri Obolenski. In Russland wurde die Übersetzung erst in der postsowjetischen Zeit herausgegeben (Moskauer Ausgabe von 2001).`],

['Woher der griechische Text kommt',
`Es ist kein einziger Text erhalten, der von der Hand eines Apostels oder Evangelisten geschrieben wäre. Wir haben Abschriften. Es gibt mehr als fünftausend griechische Handschriften des Neuen Testaments: von Papyrusfetzen des 2. Jahrhunderts bis zu großen Pergamentbüchern des 4. Jahrhunderts (Codex Sinaiticus und Codex Vaticanus) und Tausenden mittelalterlicher Abschriften. Dazu kommen die alten Übersetzungen — lateinische, syrische, koptische, armenische — und Schriftzitate bei Kirchenschriftstellern: Auch an ihnen sieht man, welchen Text man in ihrer Zeit und ihren Städten las.\n\nDer Wortlaut kann von Handschrift zu Handschrift variieren. Ein Schreiber konnte eine Zeile auslassen, weil sein Auge zu einem ähnlichen Wort gesprungen war; ähnlich klingende Wörter verwechseln; ein Evangelium dem anderen „angleichen“; eine Randerklärung in den Text übernehmen, die der nächste Schreiber für einen Teil des Textes hielt. Die allermeisten Abweichungen — Wortstellung, Schreibung von Namen, kleine Partikeln — ändern am Sinn nichts. Aber es gibt Stellen, an denen in manchen Handschriften ein ganzer Satz oder Abschnitt steht und in anderen nicht.`],

['Wie aus Tausenden Abschriften ein Text wird',
`Die Gelehrten stimmen nicht ab und nehmen auch nicht einfach die „älteste“ Handschrift. Jede Stelle wird nach zwei Gruppen von Gründen abgewogen. Äußere: wie alt die Zeugen sind, aus welchen Gegenden, wie sorgfältig sie abgeschrieben wurden. Innere: welche Lesart das Entstehen der übrigen am besten erklärt. Schreiber glätteten häufiger Schwieriges, als dass sie Glattes komplizierter machten, und fügten häufiger hinzu, als dass sie kürzten — darum ist die schwierigere und kürzere Lesart oft die ursprüngliche.\n\nSo fehlen der Schluss des Markusevangeliums (16,9–20) und die Geschichte von der Frau, die beim Ehebruch ertappt wurde (Joh 7,53–8,11), in den ältesten Handschriften; in späteren stehen sie, und die Geschichte von der Frau wandert sogar von Stelle zu Stelle. Herausgeber setzen solche Abschnitte in doppelte Klammern: Der Text lässt sich lesen, stammt aber wahrscheinlich nicht aus der ursprünglichen Fassung.`],

['„Nestle–Aland“: die Geschichte eines Buches',
`Die erste veröffentlichte griechische Ausgabe des Neuen Testaments besorgte Erasmus von Rotterdam im Jahr 1516 — schnell, nach einigen späten mittelalterlichen Handschriften. Dieser gedruckte Text wurde für Jahrhunderte zum „angenommenen“ Text (Textus receptus), und viele übersetzten nach ihm, auch die russische Synodalübersetzung. Dann fand man immer ältere Handschriften, und im 19. Jahrhundert begannen Lachmann, Tischendorf, Westcott und Hort, den Text nach deren Zeugnis herauszugeben.\n\n1898 tat der württembergische Theologe Eberhard Nestle etwas Einfaches und Kühnes: Er nahm drei der besten wissenschaftlichen Ausgaben (Tischendorf, Westcott–Hort und Weymouth; ab 1901 Bernhard Weiß statt Weymouth) und folgte dort, wo zwei gegen die dritte standen, der Lesart der beiden. Das Buch wurde billig und handlich und zum wichtigsten wissenschaftlichen Text des Neuen Testaments. Sein Sohn Erwin fügte 1927 (13. Auflage) einen eigenen Apparat hinzu — Anmerkungen am Seitenfuß, die zeigen, welche Handschriften anders lesen.\n\nAb 1952 arbeitete Kurt Aland mit: Er begann, die Lesarten an den Handschriften selbst zu prüfen, nicht an fremden Ausgaben. 1959 gründete er in Münster das Institut für neutestamentliche Textforschung, in dem Beschreibungen und Aufnahmen von Handschriften aus aller Welt gesammelt sind. Seit der 25. Auflage (1963) heißt das Buch „Nestle–Aland“. Danach erschienen die 26. (1979; ihr Haupttext stimmte mit der Ausgabe für Übersetzer der Vereinigten Bibelgesellschaften, UBS, überein), die 27. (1993) und die 28. Auflage (2012).\n\nDas ist nicht „irgendjemandes Version“, sondern ein Text, den man nachprüfen kann: oben auf der Seite die gewählte Lesart, unten die Liste der Handschriften, die dafür und dagegen stehen.`],

['Was das bei Kassian verändert hat',
`Die Kommission arbeitete nach dem Text von Nestle: zuerst nach der 17. Auflage (1941), dann nach der 19. (1949) — Alands Name stand damals noch nicht auf dem Umschlag. Kassian verzichtete bewusst auf den Textus receptus. Einen scharfen Bruch mit der Sprache der Synodalübersetzung suchte er nicht, aber er legte eine andere griechische Grundlage zugrunde.\n\nDas ist leicht zu bemerken. In Mt 9,13 fehlen bei Kassian die Worte „zur Buße“, in Mk 9,29 fehlt der Hinweis auf das Fasten, in 1 Joh 5,7–8 fehlen die „drei, die im Himmel Zeugnis geben — der Vater, das Wort und der Heilige Geist“: Es bleiben nur drei Zeugen — der Geist, das Wasser und das Blut. Den Markusschluss und die Erzählung aus Joh 7,53–8,11 hat er nicht gestrichen, sondern beibehalten; am Anfang von Mk 16,9 steht die Anmerkung, dass die Verse 9–20 in den ältesten Handschriften fehlen.`],

['Wie diese Übersetzung klingt',
`Kassian hält sich enger an Wörter und Bau des griechischen Satzes als die Synodalübersetzung und schreibt dennoch in modernem literarischem Russisch. Er ersetzt häufig altertümliche Wörter und Formen durch geläufigere, etwa «темница» durch «тюрьма» (Gefängnis) und «колодезь» durch «колодец» (Brunnen). Manchmal behält er ältere Wendungen wie «род сей» bei (Mk 13,30). Wo die Synodalübersetzung verschiedene griechische Wörter mit einem wiedergibt, unterscheidet Kassian sie: „Fels“, „Stein“, „Steinchen“. Ganz einheitlich ist er dabei nicht: Für „Mutter“ kommen sowohl «мать» als auch das ältere «матерь» vor.\n\nDie Übersetzung löste Streit aus, bei Orthodoxen wie bei Protestanten. Der Hauptvorwurf: Sie beruht nicht auf dem vertrauten Kirchentext, sondern auf einer kritischen Ausgabe, und deren Apparat mit den Lesarten ist nicht mit abgedruckt. Kassians Aufmerksamkeit für den griechischen Satzbau ist besonders hilfreich für Leser, die die Übersetzung mit dem Original vergleichen.`]
]
}

};

const lang=()=>{const l=document.documentElement.lang;return UI[l]?l:'ru'};
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const rich=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const paras=t=>String(t).split(/\n\n+/).map(p=>`<p>${rich(p)}</p>`).join('');
const nm=(k,l)=>(NAME_L[k]&&NAME_L[k][l])||NAME[k]||k;
function body(sections){
 return sections.map(([h,c])=>`<h4>${esc(h)}</h4>`+(Array.isArray(c)
  ?`<dl class="tri-tl">${c.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${rich(b)}</dd>`).join('')}</dl>`
  :paras(c))).join('');
}

let ov=null,lastFocus=null;
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.classList.remove('tri-lock');document.removeEventListener('keydown',onKey,true);if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}}
function onKey(e){
 if(!ov||e.isComposing)return;
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();return}
 // The close button is the current guide's only focusable control.
 if(e.key==='Tab'){e.preventDefault();e.stopPropagation();ov.querySelector('.tri-x')?.focus({preventScroll:true});return}
 // Keep browser Find available for the guide without opening the reader search.
 if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='f'){e.stopPropagation();return}
 // The reader's adjacent-chapter shortcuts must never move the underlying book.
 if((e.altKey||e.metaKey)&&!e.ctrlKey&&!e.shiftKey&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
  e.preventDefault();e.stopPropagation()
 }
}
function open(k){
 const l=lang(),t=TR[k];if(!t)return;
 const sec=t[l]||t[Object.keys(t)[0]];if(!sec)return;
 close();lastFocus=document.activeElement;
 ov=document.createElement('div');ov.className='tri-ov';
 ov.innerHTML=`<div class="tri-box" role="dialog" aria-modal="true" aria-label="${esc(UI[l].about)}"><button data-ui-dismiss class="tri-x" type="button" aria-label="${esc(UI[l].close)}"><span class="ui-dismiss-fallback" aria-hidden="true">×</span></button><div class="tri-kicker">${esc(UI[l].about)}</div><h3>${esc(nm(k,l))}</h3>${body(sec)}</div>`;
 ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.tri-x'))close()});
 document.body.appendChild(ov);document.documentElement.classList.add('tri-lock');document.addEventListener('keydown',onKey,true);
 const x=ov.querySelector('.tri-x');if(x)x.focus({preventScroll:true});
}
function current(){const b=document.querySelector('#brModes [data-mode].on')||document.querySelector('#brModes [data-mode]');return b?b.dataset.mode:'cass'}
/* делегирование: кнопка ⓘ пересоздаётся при перерисовке тулбара */
document.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('#brInfo');if(!b)return;
 e.preventDefault();
 if(!(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents)||matchMedia('(prefers-reduced-motion:reduce)').matches){open(current());return}
 if(b.classList.contains('is-pressed'))return;
 const mode=current();
 b.classList.add('is-pressed');
 setTimeout(()=>{
  b.classList.remove('is-pressed');
  if(b.isConnected)open(mode);
 },180);
});
/* нажатие на название перевода (например «Кассиан») открывает то же окно «О переводе» */
document.addEventListener('click',e=>{
 const l=e.target.closest&&e.target.closest('.br-src-l');
 if(!l||!document.querySelector('#brInfo'))return;
 e.preventDefault();open(current());
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Enter'&&e.key!==' ')return;
 const l=e.target.closest&&e.target.closest('.br-src-l');
 if(!l||!document.querySelector('#brInfo'))return;
 e.preventDefault();open(current());
});
window.TrInfo={open,close,label:()=>UI[lang()].about};
})();
