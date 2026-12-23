(()=>{

/* ---- lazy loading of translation texts (data/bible-*.js): only the translation of the current language is fetched ---- */
window.NTDATA=window.NTDATA||{};
const CASSIAN=(NTDATA.cass=NTDATA.cass||{}),ARARAT=(NTDATA.arar=NTDATA.arar||{}),NASB=(NTDATA.nasb=NTDATA.nasb||{}),ELB1905=(NTDATA.elb=NTDATA.elb||{}),RBO=(NTDATA.rbo=NTDATA.rbo||{}),SYNODAL=(NTDATA.syn=NTDATA.syn||{});
/* Тексты лежат по книгам: data/<перевод>/<книга>.js. Грузится только открытая книга; целиком перевод — только для поиска. */
const NTLOADED={},NTPEND={},NTBK={};
const NTWAIT={ru:'Загрузка текста…',en:'Loading text…',hy:'Բեռնվում է…',de:'Text wird geladen…'};
const ntBooks=k=>BOOKS.filter(b=>bookAvailable(b,k)).map(b=>b.k);
/* книга считается готовой, если загружена; после сбоя сети 5 секунд не долбим повторно, потом можно пробовать снова */
function bookReady(k,bk){const s=NTBK[k+'/'+bk];return s===true||!!(s&&s.err&&Date.now()-s.err<5000)}
function loadBook(k,bk){const id=k+'/'+bk;if(bookReady(k,bk))return Promise.resolve();if(NTPEND[id])return NTPEND[id];
 return NTPEND[id]=new Promise(res=>{const done=ok=>{NTBK[id]=ok?true:{err:Date.now()};delete NTPEND[id];res()};
  const s=document.createElement('script');s.src='data/'+k+'/'+bk+'.js';s.async=true;s.onload=()=>done(!!NTDATA[k]?.[bk]);s.onerror=()=>{s.remove();done(0)};document.head.appendChild(s)})}
function loadBible(k,bk){if(bk)return loadBook(k,bk);if(NTLOADED[k])return Promise.resolve();const id=k+'/*';if(NTPEND[id])return NTPEND[id];
 return NTPEND[id]=Promise.all(ntBooks(k).map(b=>loadBook(k,b))).then(()=>{NTLOADED[k]=ntBooks(k).every(b=>NTBK[k+'/'+b]===true);delete NTPEND[id]})}
const BOOKS=[{"k":"gen","id":1,"group":"law","chapters":50,"chrys":false,"ot":true},{"k":"ex","id":2,"group":"law","chapters":40,"chrys":false,"ot":true},{"k":"lev","id":3,"group":"law","chapters":27,"chrys":false,"ot":true},{"k":"num","id":4,"group":"law","chapters":36,"chrys":false,"ot":true},{"k":"deut","id":5,"group":"law","chapters":34,"chrys":false,"ot":true},{"k":"josh","id":6,"group":"history","chapters":24,"chrys":false,"ot":true},{"k":"judg","id":7,"group":"history","chapters":21,"chrys":false,"ot":true},{"k":"ruth","id":8,"group":"history","chapters":4,"chrys":false,"ot":true},{"k":"1sam","id":9,"group":"history","chapters":31,"chrys":false,"ot":true},{"k":"2sam","id":10,"group":"history","chapters":24,"chrys":false,"ot":true},{"k":"1kgs","id":11,"group":"history","chapters":22,"chrys":false,"ot":true},{"k":"2kgs","id":12,"group":"history","chapters":25,"chrys":false,"ot":true},{"k":"1chr","id":13,"group":"history","chapters":29,"chrys":false,"ot":true},{"k":"2chr","id":14,"group":"history","chapters":36,"chrys":false,"ot":true},{"k":"ezra","id":15,"group":"history","chapters":10,"chrys":false,"ot":true},{"k":"neh","id":16,"group":"history","chapters":13,"chrys":false,"ot":true},{"k":"esth","id":17,"group":"history","chapters":10,"chrys":false,"ot":true},{"k":"job","id":18,"group":"wisdom","chapters":42,"chrys":false,"ot":true},{"k":"ps","id":19,"group":"wisdom","chapters":150,"chrys":false,"ot":true,"synChapters":151},{"k":"prov","id":20,"group":"wisdom","chapters":31,"chrys":false,"ot":true},{"k":"eccl","id":21,"group":"wisdom","chapters":12,"chrys":false,"ot":true},{"k":"song","id":22,"group":"wisdom","chapters":8,"chrys":false,"ot":true},{"k":"isa","id":23,"group":"prophets","chapters":66,"chrys":false,"ot":true},{"k":"jer","id":24,"group":"prophets","chapters":52,"chrys":false,"ot":true},{"k":"lam","id":25,"group":"prophets","chapters":5,"chrys":false,"ot":true},{"k":"ezek","id":26,"group":"prophets","chapters":48,"chrys":false,"ot":true},{"k":"dan","id":27,"group":"prophets","chapters":12,"chrys":false,"ot":true,"synChapters":14},{"k":"hos","id":28,"group":"prophets","chapters":14,"chrys":false,"ot":true},{"k":"joel","id":29,"group":"prophets","chapters":3,"chrys":false,"ot":true},{"k":"amos","id":30,"group":"prophets","chapters":9,"chrys":false,"ot":true},{"k":"obad","id":31,"group":"prophets","chapters":1,"chrys":false,"ot":true},{"k":"jonah","id":32,"group":"prophets","chapters":4,"chrys":false,"ot":true},{"k":"mic","id":33,"group":"prophets","chapters":7,"chrys":false,"ot":true},{"k":"nah","id":34,"group":"prophets","chapters":3,"chrys":false,"ot":true},{"k":"hab","id":35,"group":"prophets","chapters":3,"chrys":false,"ot":true},{"k":"zeph","id":36,"group":"prophets","chapters":3,"chrys":false,"ot":true},{"k":"hag","id":37,"group":"prophets","chapters":2,"chrys":false,"ot":true},{"k":"zech","id":38,"group":"prophets","chapters":14,"chrys":false,"ot":true},{"k":"mal","id":39,"group":"prophets","chapters":4,"chrys":false,"ot":true},{"k":"2ezra","ot":true,"synOnly":true,"group":"synBooks","chapters":9},{"k":"tob","ot":true,"synOnly":true,"group":"synBooks","chapters":14},{"k":"jdt","ot":true,"synOnly":true,"group":"synBooks","chapters":16},{"k":"wis","ot":true,"synOnly":true,"group":"synBooks","chapters":19},{"k":"sir","ot":true,"synOnly":true,"group":"synBooks","chapters":51},{"k":"epjer","ot":true,"synOnly":true,"group":"synBooks","chapters":1},{"k":"bar","ot":true,"synOnly":true,"group":"synBooks","chapters":5},{"k":"1macc","ot":true,"synOnly":true,"group":"synBooks","chapters":16},{"k":"2macc","ot":true,"synOnly":true,"group":"synBooks","chapters":15},{"k":"3macc","ot":true,"synOnly":true,"group":"synBooks","chapters":7},{"k":"3ezra","ot":true,"synOnly":true,"group":"synBooks","chapters":16},{"k":"mt","id":40,"group":"gospels","chapters":28,"chrys":true},{"k":"mk","id":41,"group":"gospels","chapters":16,"chrys":false},{"k":"lk","id":42,"group":"gospels","chapters":24,"chrys":false},{"k":"jn","id":43,"group":"gospels","chapters":21,"chrys":true},{"k":"acts","id":44,"group":"acts","chapters":28,"chrys":true},{"k":"jas","id":45,"group":"catholic","chapters":5,"chrys":false},{"k":"1pet","id":46,"group":"catholic","chapters":5,"chrys":false},{"k":"2pet","id":47,"group":"catholic","chapters":3,"chrys":false},{"k":"1jn","id":48,"group":"catholic","chapters":5,"chrys":false},{"k":"2jn","id":49,"group":"catholic","chapters":1,"chrys":false},{"k":"3jn","id":50,"group":"catholic","chapters":1,"chrys":false},{"k":"jude","id":51,"group":"catholic","chapters":1,"chrys":false},{"k":"rom","id":52,"group":"paul","chapters":16,"chrys":true},{"k":"1cor","id":53,"group":"paul","chapters":16,"chrys":true},{"k":"2cor","id":54,"group":"paul","chapters":13,"chrys":true},{"k":"gal","id":55,"group":"paul","chapters":6,"chrys":true},{"k":"eph","id":56,"group":"paul","chapters":6,"chrys":true},{"k":"phil","id":57,"group":"paul","chapters":4,"chrys":true},{"k":"col","id":58,"group":"paul","chapters":4,"chrys":true},{"k":"1th","id":59,"group":"paul","chapters":5,"chrys":true},{"k":"2th","id":60,"group":"paul","chapters":3,"chrys":true},{"k":"1tim","id":61,"group":"paul","chapters":6,"chrys":true},{"k":"2tim","id":62,"group":"paul","chapters":4,"chrys":true},{"k":"tit","id":63,"group":"paul","chapters":3,"chrys":true},{"k":"phlm","id":64,"group":"paul","chapters":1,"chrys":true},{"k":"heb","id":65,"group":"paul","chapters":13,"chrys":true},{"k":"rev","id":66,"group":"rev","chapters":22,"chrys":false}];
const BN={"ru":{"gen":"Бытие","ex":"Исход","lev":"Левит","num":"Числа","deut":"Второзаконие","josh":"Иисус Навин","judg":"Судей","ruth":"Руфь","1sam":"1 Царств","2sam":"2 Царств","1kgs":"3 Царств","2kgs":"4 Царств","1chr":"1 Паралипоменон","2chr":"2 Паралипоменон","ezra":"Ездра","neh":"Неемия","esth":"Есфирь","job":"Иов","ps":"Псалмы","prov":"Притчи","eccl":"Екклесиаст","song":"Песнь Песней","isa":"Исайя","jer":"Иеремия","lam":"Плач Иеремии","ezek":"Иезекииль","dan":"Даниил","hos":"Осия","joel":"Иоиль","amos":"Амос","obad":"Авдий","jonah":"Иона","mic":"Михей","nah":"Наум","hab":"Аввакум","zeph":"Софония","hag":"Аггей","zech":"Захария","mal":"Малахия","mt":"Матфей","mk":"Марк","lk":"Лука","jn":"Иоанн","acts":"Деяния","jas":"Иакова","1pet":"1 Петра","2pet":"2 Петра","1jn":"1 Иоанна","2jn":"2 Иоанна","3jn":"3 Иоанна","jude":"Иуды","rom":"Римлянам","1cor":"1 Коринфянам","2cor":"2 Коринфянам","gal":"Галатам","eph":"Ефесянам","phil":"Филиппийцам","col":"Колоссянам","1th":"1 Фессалоникийцам","2th":"2 Фессалоникийцам","1tim":"1 Тимофею","2tim":"2 Тимофею","tit":"Титу","phlm":"Филимону","heb":"Евреям","rev":"Откровение","2ezra":"Вторая книга Ездры","tob":"Товит","jdt":"Иудифь","wis":"Премудрость Соломона","sir":"Премудрость Иисуса, сына Сирахова","epjer":"Послание Иеремии","bar":"Варух","1macc":"Первая книга Маккавейская","2macc":"Вторая книга Маккавейская","3macc":"Третья книга Маккавейская","3ezra":"Третья книга Ездры"},"en":{"mt":"Matthew","mk":"Mark","lk":"Luke","jn":"John","acts":"Acts","jas":"James","1pet":"1 Peter","2pet":"2 Peter","1jn":"1 John","2jn":"2 John","3jn":"3 John","jude":"Jude","rom":"Romans","1cor":"1 Corinthians","2cor":"2 Corinthians","gal":"Galatians","eph":"Ephesians","phil":"Philippians","col":"Colossians","1th":"1 Thessalonians","2th":"2 Thessalonians","1tim":"1 Timothy","2tim":"2 Timothy","tit":"Titus","phlm":"Philemon","heb":"Hebrews","rev":"Revelation","2ezra":"2 Esdras (Greek)","tob":"Tobit","jdt":"Judith","wis":"Wisdom of Solomon","sir":"Sirach","epjer":"Letter of Jeremiah","bar":"Baruch","1macc":"1 Maccabees","2macc":"2 Maccabees","3macc":"3 Maccabees","3ezra":"3 Esdras (Latin)"},"hy":{"mt":"Մատթեոս","mk":"Մարկոս","lk":"Ղուկաս","jn":"Հովհաննես","acts":"Գործք Առաքելոց","jas":"Հակոբոս","1pet":"Ա Պետրոս","2pet":"Բ Պետրոս","1jn":"Ա Հովհաննես","2jn":"Բ Հովհաննես","3jn":"Գ Հովհաննես","jude":"Հուդա","rom":"Հռոմեացիներին","1cor":"Ա Կորնթացիներին","2cor":"Բ Կորնթացիներին","gal":"Գաղատացիներին","eph":"Եփեսացիներին","phil":"Փիլիպպեցիներին","col":"Կողոսացիներին","1th":"Ա Թեսաղոնիկեցիներին","2th":"Բ Թեսաղոնիկեցիներին","1tim":"Ա Տիմոթեոս","2tim":"Բ Տիմոթեոս","tit":"Տիտոս","phlm":"Փիլիմոն","heb":"Եբրայեցիներին","rev":"Հայտնություն","2ezra":"Եզրաս Բ","tob":"Տոբիթ","jdt":"Հուդիթ","wis":"Սողոմոնի Իմաստություն","sir":"Սիրաք","epjer":"Երեմիայի նամակը","bar":"Բարուք","1macc":"Ա Մակաբայեցիներ","2macc":"Բ Մակաբայեցիներ","3macc":"Գ Մակաբայեցիներ","3ezra":"Եզրաս Գ"},"pl":{"mt":"Mateusza","mk":"Marka","lk":"Łukasza","jn":"Jana","acts":"Dzieje Apostolskie","jas":"Jakuba","1pet":"1 Piotra","2pet":"2 Piotra","1jn":"1 Jana","2jn":"2 Jana","3jn":"3 Jana","jude":"Judy","rom":"Rzymian","1cor":"1 Koryntian","2cor":"2 Koryntian","gal":"Galatów","eph":"Efezjan","phil":"Filipian","col":"Kolosan","1th":"1 Tesaloniczan","2th":"2 Tesaloniczan","1tim":"1 Tymoteusza","2tim":"2 Tymoteusza","tit":"Tytusa","phlm":"Filemona","heb":"Hebrajczyków","rev":"Objawienie"},"de":{"mt":"Matthäus","mk":"Markus","lk":"Lukas","jn":"Johannes","acts":"Apostelgeschichte","jas":"Jakobus","1pet":"1. Petrus","2pet":"2. Petrus","1jn":"1. Johannes","2jn":"2. Johannes","3jn":"3. Johannes","jude":"Judas","rom":"Römer","1cor":"1. Korinther","2cor":"2. Korinther","gal":"Galater","eph":"Epheser","phil":"Philipper","col":"Kolosser","1th":"1. Thessalonicher","2th":"2. Thessalonicher","1tim":"1. Timotheus","2tim":"2. Timotheus","tit":"Titus","phlm":"Philemon","heb":"Hebräer","rev":"Offenbarung","2ezra":"2. Esra","tob":"Tobit","jdt":"Judit","wis":"Weisheit Salomos","sir":"Jesus Sirach","epjer":"Brief des Jeremia","bar":"Baruch","1macc":"1. Makkabäer","2macc":"2. Makkabäer","3macc":"3. Makkabäer","3ezra":"3. Esra"},"hu":{"mt":"Máté","mk":"Márk","lk":"Lukács","jn":"János","acts":"Apostolok cselekedetei","jas":"Jakab","1pet":"1 Péter","2pet":"2 Péter","1jn":"1 János","2jn":"2 János","3jn":"3 János","jude":"Júdás","rom":"Rómaiakhoz","1cor":"1 Korinthusiakhoz","2cor":"2 Korinthusiakhoz","gal":"Galatákhoz","eph":"Efezusiakhoz","phil":"Filippiekhez","col":"Kolosséiakhoz","1th":"1 Thesszalonikaiakhoz","2th":"2 Thesszalonikaiakhoz","1tim":"1 Timóteushoz","2tim":"2 Timóteushoz","tit":"Tituszhoz","phlm":"Filemonhoz","heb":"Zsidókhoz","rev":"Jelenések"}};
const I18N={"ru":{"title":"Библия","book":"Книга","chapter":"Глава","translation":"Перевод","cass":"Епископ Кассиан (Безобразов)","search":"Поиск","searchPh":"Слово или фраза…","settings":"Вид","theme":"Тема","font":"Размер текста","frameHelp":"Если встроенная страница не отображается из-за настроек браузера, откройте источник в новой вкладке.","openSource":"Открыть источник","close":"Закрыть","prev":"Предыдущая глава","next":"Следующая глава","sources":"Источники","law":"Пятикнижие","history":"Исторические книги","wisdom":"Книги мудрости","prophets":"Пророки","gospels":"Евангелия","acts":"Труды Апостолов","catholic":"Соборные послания","paul":"Послания Павла","rev":"Апокалипсис","results":"Результаты","nothing":"Ничего не найдено","verse":"стих","verses":"стихи","backToTop":"Наверх","loading":"Загрузка…","bookmark":"Закладка","copied":"Ссылка на место скопирована"},"en":{"title":"Bible","book":"Book","chapter":"Chapter","translation":"Translation","cass":"Cassian","search":"Search","searchPh":"Word or phrase…","settings":"View","theme":"Theme","font":"Text size","frameHelp":"If your browser settings prevent the embedded page from appearing, open the source in a new tab.","openSource":"Open source","close":"Close","prev":"Previous chapter","next":"Next chapter","sources":"Sources","law":"Pentateuch","history":"Historical Books","wisdom":"Wisdom Books","prophets":"Prophets","gospels":"Gospels","acts":"Acts","catholic":"Catholic Epistles","paul":"Pauline Epistles","rev":"Revelation","results":"Results","nothing":"Nothing found","verse":"verse","verses":"verses","backToTop":"Back to top","loading":"Loading…","bookmark":"Bookmark","copied":"Link to this passage copied"},"hy":{"title":"Աստվածաշունչ","book":"Գիրք","chapter":"Գլուխ","translation":"Թարգմանություն","cass":"Կասիան","search":"Որոնում","searchPh":"Բառ կամ արտահայտություն…","settings":"Տեսք","theme":"Թեմա","font":"Տեքստի չափ","frameHelp":"Եթե զննարկչի կարգավորումների պատճառով ներկառուցված էջը չի երևում, բացեք աղբյուրը նոր ներդիրում։","openSource":"Բացել աղբյուրը","close":"Փակել","prev":"Նախորդ գլուխ","next":"Հաջորդ գլուխ","sources":"Աղբյուրներ","law":"Հնգամատյան","history":"Պատմական գրքեր","wisdom":"Իմաստության գրքեր","prophets":"Մարգարեներ","gospels":"Ավետարաններ","acts":"Գործք առաքելոց","catholic":"Ընդհանրական թղթեր","paul":"Պողոսի թղթեր","rev":"Հայտնություն","results":"Արդյունքներ","nothing":"Ոչինչ չի գտնվել","verse":"համար","verses":"համարներ","backToTop":"Վերև","loading":"Բեռնվում է…","bookmark":"Էջանիշ","copied":"Հատվածի հղումը պատճենված է"},"de":{"title":"Bibel","book":"Buch","chapter":"Kapitel","translation":"Übersetzung","cass":"Kassian","search":"Suche","searchPh":"Wort oder Wendung…","settings":"Ansicht","theme":"Thema","font":"Textgröße","frameHelp":"Falls die eingebettete Seite wegen Ihrer Browsereinstellungen nicht angezeigt wird, öffnen Sie die Quelle in einem neuen Tab.","openSource":"Quelle öffnen","close":"Schließen","prev":"Vorheriges Kapitel","next":"Nächstes Kapitel","sources":"Quellen","law":"Pentateuch","history":"Geschichtsbücher","wisdom":"Weisheitsbücher","prophets":"Propheten","gospels":"Evangelien","acts":"Apostelgeschichte","catholic":"Katholische Briefe","paul":"Paulusbriefe","rev":"Offenbarung","results":"Ergebnisse","nothing":"Nichts gefunden","verse":"Vers","verses":"Verse","backToTop":"Nach oben","loading":"Laden…","bookmark":"Lesezeichen","copied":"Link zur Textstelle kopiert"}};
const GROUPS=['law','history','wisdom','prophets','synBooks','gospels','acts','catholic','paul','rev'];
const BRI18N=I18N, BRBN=BN;
const REVELATION_FULL_RU='Откровение Иоанна Богослова';
// Old Testament books can still appear in saved references after a language change.
const OT_NAMES={
 gen:['Genesis','Ծննդոց','1. Mose'],ex:['Exodus','Ելք','2. Mose'],lev:['Leviticus','Ղևտական','3. Mose'],
 num:['Numbers','Թվեր','4. Mose'],deut:['Deuteronomy','Երկրորդ Օրենք','5. Mose'],
 josh:['Joshua','Հեսու','Josua'],judg:['Judges','Դատավորներ','Richter'],ruth:['Ruth','Հռութ','Rut'],
 '1sam':['1 Samuel','Ա Թագավորություններ','1. Samuel'],'2sam':['2 Samuel','Բ Թագավորություններ','2. Samuel'],
 '1kgs':['1 Kings','Գ Թագավորություններ','1. Könige'],'2kgs':['2 Kings','Դ Թագավորություններ','2. Könige'],
 '1chr':['1 Chronicles','Ա Մնացորդաց','1. Chronik'],'2chr':['2 Chronicles','Բ Մնացորդաց','2. Chronik'],
 ezra:['Ezra','Եզրաս','Esra'],neh:['Nehemiah','Նեեմիա','Nehemia'],esth:['Esther','Եսթեր','Ester'],
 job:['Job','Հոբ','Hiob'],ps:['Psalms','Սաղմոսներ','Psalmen'],prov:['Proverbs','Առակներ','Sprüche'],
 eccl:['Ecclesiastes','Ժողովող','Prediger'],song:['Song of Songs','Երգ երգոց','Hohelied'],
 isa:['Isaiah','Եսայի','Jesaja'],jer:['Jeremiah','Երեմիա','Jeremia'],lam:['Lamentations','Ողբ Երեմիայի','Klagelieder'],
 ezek:['Ezekiel','Եզեկիել','Hesekiel'],dan:['Daniel','Դանիել','Daniel'],hos:['Hosea','Օսեե','Hosea'],
 joel:['Joel','Հովել','Joel'],amos:['Amos','Ամոս','Amos'],obad:['Obadiah','Աբդիա','Obadja'],
 jonah:['Jonah','Հովնան','Jona'],mic:['Micah','Միքիա','Micha'],nah:['Nahum','Նաում','Nahum'],
 hab:['Habakkuk','Ամբակում','Habakuk'],zeph:['Zephaniah','Սոփոնիա','Zefanja'],hag:['Haggai','Անգեոս','Haggai'],
 zech:['Zechariah','Զաքարիա','Sacharja'],mal:['Malachi','Մաղաքիա','Maleachi']
};
for(const [book,[en,hy,de]] of Object.entries(OT_NAMES)){
 BN.en[book]=en;BN.hy[book]=hy;BN.de[book]=de;
}
const BRKEY='nt-reader-integrated-v2';
const br={book:'mt',chapter:1,mode:'cass',verse:null,comMode:'chapter'};
try{Object.assign(br,JSON.parse(localStorage.getItem(BRKEY)||'{}'))}catch(e){}
try{if(!localStorage.getItem('nt-cass-default')){br.mode='cass';localStorage.setItem('nt-cass-default','1')}}catch(e){}
if(!BOOKS.some(b=>b.k===br.book))br.book='mt';
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const txt=s=>esc(String(s??'')).replace(/\n+/g,' ').replace(/&lt;(\/?)i&gt;/g,'<$1i>');
/* Only Elberfelder's balanced braces mark editorial notes; leave malformed source untouched. */
const ELB_NOTE=/\{([^{}]*)\}/g;
function formatElbNotes(source,textPart,notePart){
 let html='',last=0;
 for(const m of source.matchAll(ELB_NOTE)){
  const before=source.slice(last,m.index);
  last=m.index+m[0].length;
  html+=textPart(before.trimEnd())+notePart(m[1]);
  // Preserve the gap between surrounding words if the source only spaced the note on its left.
  if(/\s$/.test(before)&&/[\p{L}\p{N}]/u.test(source[last]||''))html+=' ';
 }
 return html+textPart(source.slice(last));
}
function verseSearchText(raw,kind){
 const text=String(raw??'').replace(/<[^>]*>/g,'');
 return kind==='elb'&&text.includes('{')?formatElbNotes(text,s=>s,()=>''):text;
}
function verseMarkup(raw,kind){
 const source=String(raw??'');
 if(kind!=='elb'||!source.includes('{'))return txt(source);
 const notes=[];
 const html=formatElbNotes(source,txt,n=>'<sup class="br-ed-mark" aria-hidden="true" data-note="'+notes.push(n)+'"></sup>');
 if(!notes.length)return html;
 const label=notes.length===1?'Anmerkung':'Anmerkungen';
 return '<span class="br-ed-text">'+html+'</span>'+
  '<span class="br-ed-notes" role="note" lang="de"><b>'+label+':</b> '+
  notes.map((n,i)=>'<span class="br-ed-item"><sup>'+(i+1)+'</sup> '+txt(n)+'</span>').join(' ')+'</span>';
}
const displayedVerse=el=>(el?.querySelector('.br-ed-text')||el)?.textContent||'';
const lang=()=>['ru','en','hy','de'].includes(state.d.lang)?state.d.lang:'ru';
const NR={};
const BRX={"ru":{"cass":"Кассиан","rbo":"РБО","arar":"Нор Арарат 2018","nasb":"NASB","elb":"Elberfelder 1905","subtitle":"Библия · переводы на четырёх языках","sourcesText":"Русский — Кассиан, Синодальный перевод (77 книг) и РБО · English — NASB · Հայերեն — Նոր Արարատ 2018 · Deutsch — Elberfelder 1905. Тексты переводов входят в состав сайта. Толкования: Феофилакт Болгарский (Евангелия, Деяния, послания), Андрей Кесарийский (Откровение), Иоанн Златоуст (беседы на Матфея, Иоанна, Деяния и послания апостола Павла).","modeHelp":"Кассиан — только Новый Завет. Синодальный перевод (77 книг, в том числе неканонические) и РБО включают также Ветхий Завет.","sourceLanguage":"Основной перевод","commentary":"Толкования","commentaryTitle":"Толкования к тексту","commentaryChapter":"К главе","commentaryVerse":"К выбранному стиху","commentaryIntro":"","noCommentary":"К этой книге толкование пока не добавлено.","prefaceTitle":"Перед чтением","prefaceBody":"# Что перед вами\n\nНовый Завет — 27 небольших книг, написанных почти две тысячи лет назад. Все они об одном: об Иисусе Христе. Слово «Христос» греческое, оно передаёт еврейское «Мессия» и значит «Помазанник». Христиане верят, что Иисус — Сын Божий, ставший человеком: Он учил, был распят, умер и воскрес. Эта книга собрала то, что рассказали о Нём Его ученики и первые христиане.\n\n# Из чего состоит книга\n\nЧетыре Евангелия — от Матфея, Марка, Луки и Иоанна. Слово «евангелие» значит «добрая весть»: это четыре рассказа об одном — об Иисусе, Его словах, смерти и воскресении, и каждый смотрит на Него со своей стороны.\n\nДеяния апостолов — продолжение Евангелия от Луки: как весть о Христе вышла за пределы Иудеи и дошла до Рима.\n\nДвадцать одно послание — письма апостолов церквам и отдельным людям. Тринадцать написал Павел (Римлянам, Коринфянам, Галатам и другим), остальные — Иаков, Пётр, Иоанн и Иуда; автор послания к Евреям в самом тексте не назван.\n\nОткровение Иоанна — последняя книга: видения о конце времён и о победе Христа.\n\n# Кто писал\n\nПо церковному преданию, среди авторов — ученики Иисуса (Матфей, Иоанн, Пётр), Его брат Иаков, бывший гонитель христиан Павел и врач Лука, спутник Павла. По общему мнению историков, самые ранние тексты — письма Павла середины I века; Евангелия записаны позже.\n\n# С чего начать\n\nНеобязательно идти от первой страницы к последней. Самое простое начало — Евангелие от Марка: оно самое короткое и стремительное. Евангелие от Иоанна — для медленного, созерцательного чтения. Евангелие от Луки хорошо читать вместе с Деяниями: это одна история в двух частях. Главное из учения Иисуса — в Нагорной проповеди (Мф 5–7). Из посланий — послание к Римлянам, самое цельное изложение мысли Павла.\n\n# Как читать\n\nЧитайте не торопясь, по одной главе. Если что-то кажется странным, это нормально: книга написана давно, в другой культуре и на другом языке. Нажмите на номер стиха — откроется толкование. Кнопка поиска найдёт слово или фразу, а язык, тему, размер текста, заметки и избранные стихи вы найдёте в меню сайта.\n\nРядом с названием перевода — кнопка «О переводе»: там рассказано, кто и как его сделал. Слева — вкладка «История»: как Писание пришло к вашему народу. Помните: любой перевод — это ответ переводчика на вопрос, как сказать на родном языке то, что сказано по-гречески, поэтому ни один перевод не тождествен греческому тексту.","blessing":"Пусть Господь Иисус Христос благословит каждого, кто открывает эти страницы, даст разумение Его слова, мир сердцу и любовь к истине. Аминь.","synBooks":"Дополнительные книги Ветхого Завета","syn":"Синодальный перевод"},"en":{"cass":"Cassian","rbo":"RBO","arar":"New Ararat 2018","nasb":"NASB","elb":"Elberfelder 1905","subtitle":"Bible · translations in four languages","sourcesText":"Russian — Cassian · English — NASB · Armenian — New Ararat 2018 · German — Elberfelder 1905. The translation texts are part of this site. New Testament commentaries by Theophylact of Ohrid and Andrew of Caesarea.","modeHelp":"Each language version shows one primary translation. It renders the Greek text in the means of its own language and is not identical to the original.","sourceLanguage":"Primary translation","commentary":"Commentaries","commentaryTitle":"Commentaries on the text","commentaryChapter":"On the chapter","commentaryVerse":"On the selected verse","commentaryIntro":"","noCommentary":"No commentary has been added for this book yet.","prefaceTitle":"Before you read","prefaceBody":"# What you’re about to read\n\nThe New Testament is 27 short books written nearly two thousand years ago. They are all about one person: Jesus Christ. “Christ” is a Greek word that renders the Hebrew “Messiah” and means “the Anointed One.” Christians believe that Jesus is the Son of God who became man: He taught, was crucified, died and rose again. This book gathers what His disciples and the first Christians said about Him.\n\n# What’s in the book\n\nFour Gospels — Matthew, Mark, Luke and John. “Gospel” means “good news”: these are four accounts of Jesus, His words, His death and resurrection, each told from a different point of view.\n\nThe Acts of the Apostles continues Luke’s Gospel: how the news of Christ left Judea and reached Rome.\n\nTwenty-one epistles — letters of the apostles to churches and to individuals. Thirteen were written by Paul (to the Romans, Corinthians, Galatians and others); the rest by James, Peter, John and Jude. The author of Hebrews is not named in the text itself.\n\nThe Revelation of John is the last book: visions of the end of time and the victory of Christ.\n\n# Who wrote it\n\nAccording to church tradition, the authors include disciples of Jesus (Matthew, John, Peter), His brother James, Paul, a former persecutor of Christians, and Luke, a physician and Paul’s companion. Historians generally agree that the earliest writings are Paul’s letters from the middle of the first century; the Gospels were written down later.\n\n# Where to begin\n\nThere is no need to read from the first page to the last. The simplest start is the Gospel of Mark: it’s short and moves quickly. John is for slow, contemplative reading. Luke is best read together with Acts, as one story in two parts. The heart of Jesus’ teaching is in the Sermon on the Mount (Matthew 5–7). Of the letters, Romans is Paul’s most complete exposition of his thought.\n\n# How to read\n\nRead unhurriedly, a chapter at a time. If something seems strange, that is normal: the book was written long ago, in another culture and another language. Select a verse number to open its commentary. The search button finds a word or phrase, and language, theme, text size, notes and favorite verses are in the site menu.\n\nWhere available, the “About this translation” button next to the translation’s name explains who made it and how. On the left is the “History” tab: how the Bible came into English. Remember that any translation is the translator’s answer to the question of how to say in one’s own language what is said in Greek, so no translation is identical to the Greek text.","blessing":"May the Lord Jesus Christ bless everyone who opens these pages, grant understanding of His word, peace to the heart and love of the truth. Amen.","synBooks":"Additional Old Testament books"},"hy":{"cass":"Կասիան","rbo":"ՌԲՕ","arar":"Նոր Արարատ 2018","nasb":"NASB","elb":"Elberfelder 1905","subtitle":"Աստվածաշունչ · թարգմանություններ չորս լեզուներով","sourcesText":"Русский — Կասիան · English — NASB · Հայերեն — Նոր Արարատ 2018 · Deutsch — Elberfelder 1905։ Թարգմանությունների տեքստերը կայքի մաս են կազմում։ Նոր Կտակարանի մեկնություններ՝ Թեոփիլակտ Բուլղարացի և Անդրեաս Կեսարացի։","modeHelp":"Յուրաքանչյուր լեզվական տարբերակում ցուցադրվում է մեկ հիմնական թարգմանություն։ Այն հունարեն տեքստը փոխանցում է իր լեզվի միջոցներով և նույնական չէ բնագրին։","sourceLanguage":"Հիմնական թարգմանություն","commentary":"Մեկնություններ","commentaryTitle":"Տեքստի մեկնություններ","commentaryChapter":"Ամբողջ գլխի","commentaryVerse":"Ընտրված համարի","commentaryIntro":"","noCommentary":"Այս գրքի համար մեկնություն դեռ չկա։","prefaceTitle":"Ընթերցելուց առաջ","prefaceBody":"# Ի՞նչ գիրք է սա\n\nՆոր Կտակարանը բաղկացած է 27 փոքր գրքից, որոնք գրվել են մոտ երկու հազար տարի առաջ։ Բոլորը մեկ անձի մասին են՝ Հիսուս Քրիստոսի։ «Քրիստոս» բառը հունարեն է, փոխանցում է եբրայերեն «Մեսիա» բառը և նշանակում է «Օծյալ»։ Քրիստոնյաները հավատում են, որ Հիսուսը Աստծու Որդին է, ով մարդ դարձավ. Նա ուսուցանեց, խաչվեց, մահացավ և հարություն առավ։ Այս գիրքն ամփոփում է այն, ինչ Նրա մասին պատմել են Նրա աշակերտները և առաջին քրիստոնյաները։\n\n# Ինչից է բաղկացած գիրքը\n\nՉորս Ավետարան՝ Մատթեոսի, Մարկոսի, Ղուկասի և Հովհաննեսի։ «Ավետարան» նշանակում է «բարի լուր». սրանք Հիսուսի, Նրա խոսքերի, մահվան ու հարության մասին չորս պատմություններ են՝ տարբեր տեսանկյուններից։\n\nԳործք Առաքելոց՝ Ղուկասի Ավետարանի շարունակությունը. ինչպես Քրիստոսի լուրը դուրս եկավ Հրեաստանի սահմաններից և հասավ Հռոմ։\n\nՔսանմեկ թուղթ՝ առաքյալների նամակները եկեղեցիներին և առանձին մարդկանց։ Տասներեքը գրել է Պողոսը (Հռոմեացիներին, Կորնթացիներին, Գաղատացիներին և այլն), մնացածը՝ Հակոբոսը, Պետրոսը, Հովհաննեսը և Հուդան. Եբրայեցիներին ուղղված թղթի հեղինակի անունը հենց տեքստում չի նշվում։\n\nՀովհաննեսի Հայտնությունը վերջին գիրքն է. տեսիլքներ ժամանակների վախճանի և Քրիստոսի հաղթանակի մասին։\n\n# Ով է գրել\n\nԸստ եկեղեցական ավանդության՝ հեղինակների թվում են Հիսուսի աշակերտները (Մատթեոս, Հովհաննես, Պետրոս), Նրա եղբայր Հակոբոսը, քրիստոնյաների նախկին հալածիչ Պողոսը և Պողոսի ուղեկից բժիշկ Ղուկասը։ Պատմաբանների ընդհանուր կարծիքով՝ ամենավաղ գրվածքները Պողոսի թղթերն են՝ I դարի կեսերից, իսկ Ավետարանները գրի են առնվել ավելի ուշ։\n\n# Ինչից սկսել\n\nՊարտադիր չէ գիրքը կարդալ առաջին էջից մինչև վերջինը։ Ամենապարզ սկիզբը Մարկոսի Ավետարանն է՝ ամենակարճը և ամենաարագ ընթացողը։ Հովհաննեսի Ավետարանը հարմար է դանդաղ ու մտորելով կարդալու համար։ Ղուկասի Ավետարանը լավ է կարդալ Գործքի հետ՝ որպես երկու մասից բաղկացած մեկ պատմություն։ Հիսուսի ուսմունքի գլխավորը Լեռան քարոզում է (Մատթ. 5–7)։ Թղթերից՝ Հռոմեացիներին ուղղված թուղթը Պողոսի մտքի ամենաամբողջական շարադրանքն է։\n\n# Ինչպես կարդալ\n\nԿարդացեք չշտապելով՝ մեկական գլուխ։ Եթե ինչ-որ բան տարօրինակ թվա, դա նորմալ է. գիրքը գրվել է վաղուց, այլ մշակույթում և այլ լեզվով։ Սեղմեք համարի վրա, և կբացվի մեկնությունը։ Որոնման կոճակը գտնում է բառ կամ արտահայտություն, իսկ լեզուն, թեման, տառաչափը, նշումները և ընտրյալ համարները կայքի ցանկում են։\n\nԵթե թարգմանության անվան կողքին կա «Թարգմանության մասին» կոճակը, այնտեղ կարող եք կարդալ, թե ով և ինչպես է կատարել թարգմանությունը։ Ձախ կողմի «Պատմություն» ներդիրը պատմում է, թե ինչպես է Աստվածաշունչը թարգմանվել հայերեն։ Հիշեք. ցանկացած թարգմանություն թարգմանչի պատասխանն է այն հարցին, թե ինչպես ասել մայրենի լեզվով այն, ինչ ասված է հունարեն, ուստի ոչ մի թարգմանություն նույնական չէ հունարեն բնագրին։","blessing":"Թող Տեր Հիսուս Քրիստոսը օրհնի յուրաքանչյուրին, ով բացում է այս էջերը, տա Իր խոսքի հասկացողություն, սրտի խաղաղություն և սեր ճշմարտության հանդեպ։ Ամեն։","synBooks":"Հին Կտակարանի հավելյալ գրքեր"},"de":{"cass":"Kassian","rbo":"RBO","arar":"Neuer Ararat 2018","nasb":"NASB","elb":"Elberfelder 1905","subtitle":"Bibel · Übersetzungen in vier Sprachen","sourcesText":"Russisch — Kassian · English — NASB · Armenisch — Նոր Արարատ 2018 · Deutsch — Elberfelder 1905. Die Übersetzungstexte sind Teil dieser Website. Auslegungen zum Neuen Testament von Theophylakt von Ohrid und Andreas von Caesarea.","modeHelp":"Jede Sprachversion zeigt eine Hauptübersetzung. Sie gibt den griechischen Text mit den Mitteln ihrer eigenen Sprache wieder und ist nicht mit dem Original identisch.","sourceLanguage":"Hauptübersetzung","commentary":"Auslegungen","commentaryTitle":"Auslegungen zum Text","commentaryChapter":"Zum Kapitel","commentaryVerse":"Zum ausgewählten Vers","commentaryIntro":"","noCommentary":"Zu diesem Buch wurde noch keine Auslegung hinzugefügt.","prefaceTitle":"Vor dem Lesen","prefaceBody":"# Was Sie hier lesen\n\nDas Neue Testament besteht aus 27 kleinen Büchern, geschrieben vor fast zweitausend Jahren. Sie handeln alle von einem: von Jesus Christus. „Christus“ ist ein griechisches Wort, es gibt das hebräische „Messias“ wieder und bedeutet „der Gesalbte“. Christen glauben, dass Jesus der Sohn Gottes ist, der Mensch wurde: Er lehrte, wurde gekreuzigt, starb und ist auferstanden. Dieses Buch sammelt, was seine Jünger und die ersten Christen von ihm erzählt haben.\n\n# Woraus das Buch besteht\n\nVier Evangelien — nach Matthäus, Markus, Lukas und Johannes. „Evangelium“ heißt „gute Nachricht“: vier Berichte über denselben Menschen, seine Worte, seinen Tod und seine Auferstehung, aus vier verschiedenen Blickwinkeln.\n\nDie Apostelgeschichte setzt das Lukasevangelium fort: wie die Nachricht von Christus Judäa verließ und Rom erreichte.\n\nEinundzwanzig Briefe — Schreiben der Apostel an Gemeinden und einzelne Menschen. Dreizehn stammen von Paulus (an die Römer, Korinther, Galater und andere), die übrigen von Jakobus, Petrus, Johannes und Judas; der Verfasser des Hebräerbriefs wird im Text selbst nicht genannt.\n\nDie Offenbarung des Johannes ist das letzte Buch: Visionen vom Ende der Zeit und vom Sieg Christi.\n\n# Wer geschrieben hat\n\nNach kirchlicher Überlieferung gehören zu den Verfassern Jünger Jesu (Matthäus, Johannes, Petrus), sein Bruder Jakobus, der frühere Christenverfolger Paulus und der Arzt Lukas, ein Begleiter des Paulus. Nach allgemeiner Ansicht der Historiker sind die ältesten Schriften die Briefe des Paulus aus der Mitte des 1. Jahrhunderts; die Evangelien wurden später aufgezeichnet.\n\n# Womit man beginnen kann\n\nMan muss nicht von der ersten bis zur letzten Seite lesen. Der einfachste Anfang ist das Markusevangelium: es ist das kürzeste und erzählt in raschem Tempo. Das Johannesevangelium ist für langsames, betrachtendes Lesen. Das Lukasevangelium liest man gut zusammen mit der Apostelgeschichte: eine Geschichte in zwei Teilen. Das Wichtigste aus der Lehre Jesu steht in der Bergpredigt (Matthäus 5–7). Von den Briefen ist der Römerbrief die geschlossenste Darstellung des Denkens von Paulus.\n\n# Wie man liest\n\nLesen Sie ohne Eile, Kapitel für Kapitel. Wenn Ihnen etwas fremd vorkommt, ist das normal: Das Buch wurde vor langer Zeit in einer anderen Kultur und einer anderen Sprache geschrieben. Wählen Sie die Nummer eines Verses, um die Auslegung zu öffnen. Die Suche findet ein Wort oder eine Wendung; Sprache, Thema, Schriftgröße, Notizen und Lieblingsverse finden Sie im Menü der Seite.\n\nFalls neben dem Namen die Schaltfläche „Über diese Übersetzung“ erscheint, erfahren Sie dort, wer die Übersetzung erstellt hat und wie. Links finden Sie den Tab „Geschichte“: wie die Bibel ins Deutsche kam. Bedenken Sie: Jede Übersetzung ist die Antwort des Übersetzers auf die Frage, wie man in der eigenen Sprache sagt, was griechisch gesagt ist; keine Übersetzung ist deshalb mit dem griechischen Text gleichzusetzen.","blessing":"Der Herr Jesus Christus segne jeden, der diese Seiten aufschlägt, schenke Einsicht in sein Wort, Frieden dem Herzen und Liebe zur Wahrheit. Amen.","synBooks":"Weitere Bücher des Alten Testaments"}};
const PRIMARY_TRANSLATION={ru:'Основной перевод',en:'Primary translation',hy:'Հիմնական թարգմանություն',de:'Hauptübersetzung'};
const T=k=>(BRX[lang()]&&BRX[lang()][k])||(lang()!=='ru'&&NR[k]&&NR[k][lang()])||(BRI18N[lang()]&&BRI18N[lang()][k])||BRI18N.ru[k]||k;
function modeOptions(){if(lang()==='ru')return [['cass'],['rbo'],['syn']];if(lang()==='hy')return [['arar']];if(lang()==='en')return [['nasb']];if(lang()==='de')return [['elb']];return [['cass']]}
const SYNODAL_LABEL={ru:'Синодальный перевод',en:'Russian Synodal translation',hy:'Ռուսերեն սինոդական թարգմանություն',de:'Russische Synodalübersetzung'};
function sourceLabel(kind){return kind==='syn'?SYNODAL_LABEL[lang()]:['cass','arar','nasb','elb','rbo'].includes(kind)?T(kind):kind}
const RBOML={ru:'Современный перевод · РБО',en:'Modern Russian · RBO',hy:'Ժամանակակից ռուսերեն · ՌԲՕ',de:'Modernes Russisch · RBO'};
function modeLabelLong(m){return m==='rbo'?(RBOML[lang()]||RBOML.ru):m==='syn'?sourceLabel(m):PRIMARY_TRANSLATION[lang()]+' · '+sourceLabel(m)}
function modeLabel(m){return modeOptions().length>1?(m==='cass'?'Кассиан':m==='rbo'?'СРП':m==='syn'?'Синодальный':modeLabelLong(m)):modeLabelLong(m)}
function normalizeMode(){const a=modeOptions().map(x=>x[0]);if(!a.includes(br.mode))br.mode=a[0]}

function bookAvailable(book,mode){return !!book&&(!book.ot||mode==='syn'||(mode==='rbo'&&!book.synOnly))}
function bookOk(b){return bookAvailable(b,br.mode)}
function chapterCount(book,mode=br.mode){return mode==='syn'?(book.synChapters||book.chapters):book.chapters}
const B=()=>BOOKS.find(x=>x.k===br.book)||BOOKS[0];
function save(){try{localStorage.setItem(BRKEY,JSON.stringify({book:br.book,chapter:br.chapter,mode:br.mode}))}catch(e){}}
function versesForRef(ref){let a=String(ref).match(/\d+/g)||[];if(!a.length)return[];let n=a.map(Number);if(n.length===1)return[n[0]];let out=[];for(let i=n[0];i<=n[n.length-1];i++)out.push(i);return out}
function ensureOverlays(){
 if(q('#brScrim'))return;
 document.body.insertAdjacentHTML('beforeend',`<div id="brScrim"></div>
 <aside id="brCommentary" inert role="dialog" aria-modal="true" aria-labelledby="brComTitle" aria-hidden="true"><div class="br-com-head"><div class="br-com-titles"><div class="br-com-title" id="brComTitle"></div><div class="br-com-ref" id="brComRef"></div></div><div class="br-com-fs"><button type="button" id="brComFsM">A−</button><button type="button" id="brComFsP">A+</button></div><button data-ui-dismiss class="br-search-close" id="brComClose" type="button"><span class="ui-dismiss-fallback" aria-hidden="true">×</span></button></div><div class="br-com-tabs"><button id="brComVerse"></button><button id="brComChapter"></button></div><div class="br-com-body" id="brComBody"></div><button type="button" id="brComTop" hidden><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 14l6-6 6 6"/></svg></button><div class="br-com-foot"><button type="button" id="brComPrev">‹</button><span id="brComPos"></span><button type="button" id="brComNext">›</button></div></aside>
 <section id="brSearch" class="ui" role="dialog" aria-label="Search" aria-modal="true" aria-hidden="true" tabindex="-1" inert><div class="br-search-head"><div class="br-search-field"><input id="brSearchInput" type="search" autocomplete="off"><button type="button" id="brSearchClear" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button></div><button data-ui-dismiss type="button" class="br-search-close" id="brSearchClose"><span class="ui-dismiss-fallback" aria-hidden="true">×</span></button></div><div class="br-search-results" id="brSearchResults"></div></section>
`);
 q('#brScrim').onclick=closeOverlays;q('#brComClose').onclick=closeCommentary;comInit();q('#brSearchClose').onclick=closeSearch;
 q('#brComChapter').onclick=()=>{clearComSearch();br.comMode='chapter';updateCommentary()};q('#brComVerse').onclick=()=>{clearComSearch();if(!br.verse)br.verse=1;br.comMode='verse';updateCommentary()};
 q('#brComBody').insertAdjacentHTML('beforebegin',`<div id="brComAuthors" class="br-com-tabs" role="group" hidden>
  <button type="button" data-com-author="default"></button>
  <button type="button" data-com-author="chrysostom"></button>
 </div>`);
 q('#brComAuthors').onclick=e=>{
  const button=e.target.closest('[data-com-author]');
  if(!button||button.dataset.comAuthor===selectedComAuthor||!canChooseComAuthor(br.book,lang()))return;
  selectedComAuthor=button.dataset.comAuthor;
  updateCommentary();
 };
 q('#brComBody').insertAdjacentHTML('beforebegin',`<form id="brComSearch" role="search" hidden>
  <input type="search" id="brComSearchInput" maxlength="120" autocomplete="off">
  <button type="reset">×</button>
 </form>`);
 const comSearchForm=q('#brComSearch'),comSearchInput=q('#brComSearchInput');
 comSearchInput.oninput=()=>{comSearchLimit=CHRYS_SEARCH_LIMIT;clearTimeout(comSearchTimer);comSearchTimer=setTimeout(updateCommentary,140)};
 comSearchForm.onreset=e=>{e.preventDefault();clearComSearch();updateCommentary();comSearchInput.focus()};
 comSearchForm.onsubmit=e=>{e.preventDefault();clearTimeout(comSearchTimer);updateCommentary()};
 comSearchInput.onkeydown=e=>{
  if(e.key==='Escape'&&comSearchInput.value){e.preventDefault();e.stopPropagation();clearComSearch();updateCommentary()}
 };
 q('#brComBody').onchange=e=>{
  if(e.target.id!=='brHomilyPicker')return;
  selectedHomilies.set(br.book,Number(e.target.value));
  updateCommentary();
  queueMicrotask(()=>q('#brHomilyPicker')?.focus({preventScroll:true}));
 };
 const searchInput=q('#brSearchInput'),searchClear=q('#brSearchClear');
 let searchTimer;
 searchInput.oninput=()=>{
  searchClear.hidden=!searchInput.value;
  clearTimeout(searchTimer);
  searchTimer=setTimeout(doSearch,150);
 };
 searchClear.onclick=()=>{
  clearTimeout(searchTimer);
  searchInput.value='';
  searchInput.focus({preventScroll:true});
  searchClear.hidden=true;
  doSearch();
 };
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing||q('dialog[open],#modal.open'))return;
  if(e.key==='Escape'){
   if(q('#brSearch.open,#brCommentary.open')){e.preventDefault();closeOverlays()}
   return;
  }
  const commentary=q('#brCommentary.open');
  const otherPanel=q('#brHist.open,#brPop.open,#lm.open,#panel.open,#npanel.open,#ppanel.open,#hpanel.open,#rpanel.open,#xp.open,#ctm.open');
  if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='f'){
   if(otherPanel)return;
   if(commentary){
    if(comSearchForm.hidden)return;
    e.preventDefault();comSearchInput.focus();comSearchInput.select();
   }else{e.preventDefault();openSearch()}
   return;
  }
  // Chapter shortcuts own the reading surface, not a dialog or editable field.
  const target=e.composedPath()[0];
  if(commentary||otherPanel||q('#brSearch.open')||target?.isContentEditable||target?.matches?.('input,textarea,select'))return;
  if((e.altKey||e.metaKey)&&!e.shiftKey&&!e.ctrlKey&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
   if(stepChapter(e.key==='ArrowLeft'?-1:1))e.preventDefault();
  }
 });
}
function localizedTitle(){return T('title')}
function updateHero(){
 const title=localizedTitle(),h=q('.hero h1'),s=q('.hero p');if(h)h.textContent=title;if(s)s.textContent=T('subtitle');document.title=title;document.body.classList.add('br-mode');
 const manifest=q('link[rel="manifest"]'),locale=lang();
 const manifestPath=locale==='ru'?'manifest.webmanifest':`manifest-${locale}.webmanifest`;
 const selectedManifest=window.VAHEPhone?.manifest(manifestPath)||manifestPath;
 if(manifest&&manifest.getAttribute('href')!==selectedManifest)manifest.setAttribute('href',selectedManifest);
}
const REFLECTIONS={
 ru:{theosis:"Обо́жение",union:"Путь человека к единению с Богом. Освободившись от власти греха, человек по благодати Божией становится подобным Христу в любви, святости и милосердии.",dttw:"Смерть миру",freedom:"Умереть для греха и страстей: любви к деньгам, развлечениям, славе и власти. Это не отказ от жизни, а свобода от всего, что отдаляет от Бога."},
 en:{theosis:'Theosis',union:'The path to union with God. Freed from the power of sin, we become like Christ in love, holiness and mercy by God’s grace.',dttw:'Death to the World',freedom:'To die to sin and the passions, from love of money and amusement to thirst for fame and power. To live free from whatever draws us away from God.'},
 hy:{theosis:'Աստվածացում',union:'Աստծու հետ միանալու ճանապարհը։ Մեղքի իշխանությունից ազատվելով՝ մարդն Աստծու շնորհով նմանվում է Քրիստոսին սիրով, սրբությամբ և ողորմությամբ։',dttw:'Մահ աշխարհին',freedom:'Մեռնել մեղքի ու կրքերի համար՝ ազատվելով փողի, զվարճանքի, փառքի և իշխանության հանդեպ մոլուցքից։ Ապրել ազատ այն ամենից, ինչը մեզ հեռացնում է Աստծուց։'},
 de:{theosis:'Vergöttlichung',union:'Der Weg zur Einheit mit Gott. Wer von der Macht der Sünde frei wird, wächst durch Gottes Gnade in Christi Liebe, Heiligkeit und Barmherzigkeit hinein.',dttw:'Der Welt sterben',freedom:'Der Sünde und den Leidenschaften sterben, dem Drang nach Geld, Vergnügen, Ruhm und Macht. So wird man frei von allem, was von Gott wegführt.'}
};
const REFLECTION_IMAGE_ALT={
 ru:['На обложке монах в великой схиме держит крест','На обложке Богородица держит на руках Младенца Христа'],
 en:['Cover showing a monk of the Great Schema holding a cross','Cover showing the Mother of God holding the Christ Child'],
 hy:['Շապիկին մեծ սխեմայի վանական է՝ խաչը ձեռքին','Շապիկին Աստվածամայրը գրկել է Մանուկ Քրիստոսին'],
 de:['Auf dem Titelbild hält ein Mönch im Großen Schema ein Kreuz','Auf dem Titelbild hält die Gottesmutter das Christuskind im Arm']
};
const REFLECTION_DETAILS={
 ru:["THEOSIS (греч. θέωσις) — обожение, конечная цель христианской жизни в Православии.\n\nСвятитель Афанасий Великий выразил смысл этого учения так: «Он вочеловечился, чтобы мы обожились». Бог стал человеком, чтобы человек смог соединиться с Богом.\n\nЧто это значит?\n\nПредставьте кусок железа в огне. Он раскаляется, начинает светиться и отдавать тепло. Железо приобретает свойства огня, но остаётся железом.\n\nТак и человек, соединяясь с Богом по Его благодати, постепенно преображается. Ненависть уступает место любви, гордость — смирению, злоба — милосердию. Человек остаётся человеком, но становится причастным Божественной жизни. Он не становится богом по природе, но по благодати приобщается к Божией любви, святости и милосердию.\n\nОбожение — это не просто нравственное совершенствование и не работа над собой. Это реальное единение с Богом, исцеление человеческой природы от греха и обретение вечной жизни во Христе.\n\nОб изображении. В центре — монах в великой схиме, высшей степени православного монашества: это строгий образ жизни и полное посвящение себя Богу. По краям написана на греческом Иисусова молитва: «Господи Иисусе Христе, Сыне Божий, помилуй меня».\n\nЭтот путь открыт не только монахам, но и каждому человеку. Смысл христианской жизни не только в прощении грехов, но и в глубоком преображении человека, чтобы он мог вечно жить в единстве с Богом.\n\nИменно это и называется обожением.\n\n«Чтобы вы через них сделались причастниками Божеского естества» (2 Пет. 1:4).","Death to the World («Смерть миру»)\n\nThe Last True Rebellion («Последний истинный бунт»)\n\nПреподобный Исаак Сирин писал: «Когда вообще хотим наименовать страсти, называем их миром».\n\nЧто значит «мир»? Здесь это не людей и не красота природы, которую сотворил Бог. «Мир» — это жизнь по законам страстей: погоня за богатством, удовольствиями, развлечениями, статусом, славой и одобрением других. Это гордость, тщеславие, зависть, жадность.\n\nСмерть миру не означает физической смерти, ненависти к людям или презрения к творению Божию. Это внутренняя свобода от власти всего перечисленного. Человек может жить среди людей, работать, иметь семью и вещи, но не быть рабом ни деньгам, ни славе, ни удовольствиям.\n\nСовременный мир предлагает искать счастье в успехе, потреблении и признании. Христос предлагает иное: смирение, любовь и свободу.\n\nМир учит угождать себе, а христианин идёт против этого и выбирает Христа. Умереть для греха, чтобы обрести подлинную жизнь во Христе.\n\n«Мир распят для меня, и я для мира» (Гал. 6:14)."],
 en:[
  `Theosis (Greek θέωσις) means deification, the ultimate goal of Christian life in Orthodoxy.

St Athanasius the Great put it this way: “He became man so that we might be deified.” God became human so that we could be united with Him.

What does this mean?

Imagine a piece of iron in a fire. It grows hot, begins to glow and gives off heat. It takes on the properties of fire while remaining iron.

In the same way, we are gradually transformed as we unite with God by His grace. Hatred gives way to love, pride to humility, and malice to mercy. We remain human and come to share in God’s life. By grace we share in His love, holiness and mercy while remaining human by nature.

Theosis goes deeper than moral growth or working on ourselves. It is real union with God, the healing of human nature from sin and the gift of eternal life in Christ.

The image shows a monk of the Great Schema, the highest degree of Orthodox monastic life. It calls for a strict way of life and complete dedication to God. Around the edge is the Jesus Prayer in Greek: “Lord Jesus Christ, Son of God, have mercy on me.”

This path is open to everyone. The Christian life brings forgiveness of sins and a deep transformation that enables us to live forever in union with God.

This is what we call theosis.

“So that through them you may become partakers of the divine nature” (2 Pet. 1:4).`,
  `Death to the World

The Last True Rebellion

St Isaac the Syrian wrote: “When we wish to name the passions together, we call them ‘the world.’”

What does “the world” mean here? It means a life ruled by the passions: the pursuit of wealth, pleasure, amusement, status, fame and approval. These passions show up as pride, vanity, envy and greed.

Dying to the world means being inwardly free from these things. We can live among others, work, have a family and own things while staying free from the grip of money, fame and pleasure. It is a spiritual kind of death that leaves us free to love others and cherish God’s creation.

The modern world holds out success, consumption and recognition as the way to happiness. Christ offers a different way: humility, love and freedom.

Where the world teaches us to please ourselves, a Christian chooses Christ. We die to sin so that we may find true life in Him.

“The world has been crucified to me, and I to the world” (Gal. 6:14).`
 ],
 hy:[
  `Թեոսիսը (հունարեն՝ θέωσις) նշանակում է աստվածացում։ Ուղղափառ քրիստոնեության մեջ դա քրիստոնեական կյանքի վերջնական նպատակն է։

Սուրբ Աթանաս Մեծն այս միտքն արտահայտել է այսպես. «Նա մարդացավ, որպեսզի մենք աստվածանանք»։ Աստված մարդ դարձավ, որպեսզի մարդը կարողանա միանալ Աստծուն։

Ի՞նչ է սա նշանակում։

Պատկերացրեք կրակի մեջ դրված երկաթի կտոր։ Այն շիկանում է, սկսում շողալ և ջերմություն արձակել։ Երկաթը ձեռք է բերում կրակի հատկությունները՝ մնալով երկաթ։

Նույն կերպ մարդն աստիճանաբար փոխակերպվում է, երբ Աստծու շնորհով միանում է Նրան։ Ատելությունը տեղի է տալիս սիրուն, հպարտությունը՝ խոնարհությանը, չարությունը՝ ողորմությանը։ Մարդն իր բնությամբ մնում է մարդ և շնորհով հաղորդակից դառնում աստվածային կյանքին, Աստծու սիրուն, սրբությանն ու ողորմությանը։

Աստվածացումը բարոյական կատարելագործումից ու ինքն իր վրա աշխատելուց ավելի խորն է։ Դա իրական միություն է Աստծու հետ, մարդկային բնության բժշկում մեղքից և հավիտենական կյանքի ձեռքբերում Քրիստոսով։

Պատկերի կենտրոնում մեծ սխեմայի վանական է։ Մեծ սխեման ուղղափառ վանականության բարձրագույն աստիճանն է, որը ենթադրում է խիստ կյանք և լիակատար նվիրում Աստծուն։ Եզրերով հունարեն գրված է Հիսուսի աղոթքը. «Տե՛ր Հիսուս Քրիստոս, Աստծո՛ւ Որդի, ողորմի՛ր ինձ»։

Այս ճանապարհը բաց է յուրաքանչյուր մարդու առաջ։ Քրիստոնեական կյանքում մարդն ստանում է մեղքերի թողություն և խորապես փոխակերպվում, որպեսզի հավիտյան ապրի Աստծու հետ միության մեջ։

Հենց սա է աստվածացումը։

«Որպեսզի դրանց միջոցով հաղորդակից լինեք աստվածային բնությանը» (Բ Պետ. 1։4)։`,
  `Death to the World («Մահ աշխարհին»)

The Last True Rebellion («Վերջին իսկական ապստամբությունը»)

Սուրբ Իսահակ Ասորին գրել է. «Երբ ուզում ենք բոլոր կրքերը միասին անվանել, դրանք “աշխարհ” ենք կոչում»։

Ի՞նչ է այստեղ նշանակում «աշխարհ»։ Դա կրքերի իշխանության տակ ապրելն է՝ հարստության, հաճույքների, զվարճանքի, դիրքի, փառքի և ուրիշների հավանության հետևից ընկնելը։ Այդ կրքերից են հպարտությունը, սնափառությունը, նախանձն ու ագահությունը։

Մահ աշխարհին նշանակում է ներքուստ ազատվել այս ամենի իշխանությունից։ Մարդը կարող է ապրել մարդկանց մեջ, աշխատել, ընտանիք և ունեցվածք ունենալ՝ ազատ մնալով փողի, փառքի ու հաճույքների իշխանությունից։ Խոսքը հոգևոր մահվան մասին է, որը մեզ ազատ է դարձնում սիրելու մարդկանց ու գնահատելու Աստծու ստեղծածը։

Ժամանակակից աշխարհն առաջարկում է երջանկություն փնտրել հաջողության, սպառման ու ճանաչման մեջ։ Քրիստոսն առաջարկում է ուրիշ ճանապարհ՝ խոնարհություն, սեր և ազատություն։

Աշխարհը սովորեցնում է հաճոյանալ սեփական անձին, իսկ քրիստոնյան ընտրում է Քրիստոսին։ Մեռնել մեղքի համար, որպեսզի իսկական կյանք գտնենք Քրիստոսով։

«Աշխարհն ինձ համար խաչված է, իսկ ես՝ աշխարհի համար» (Գաղ. 6։14)։`
 ],
 de:[
  `Theosis (griechisch θέωσις) bedeutet Vergöttlichung. Sie ist in der Orthodoxie das Ziel des christlichen Lebens.

Der heilige Athanasius der Große brachte es so auf den Punkt: „Er wurde Mensch, damit wir vergöttlicht werden.“ Gott wurde Mensch, damit der Mensch sich mit Gott vereinen kann.

Was bedeutet das?

Stell dir ein Stück Eisen im Feuer vor. Es wird heiß, beginnt zu glühen und gibt Wärme ab. Es nimmt Eigenschaften des Feuers an und bleibt dabei Eisen.

So wird auch der Mensch allmählich verwandelt, wenn er sich durch Gottes Gnade mit ihm vereint. Hass weicht der Liebe, Stolz der Demut und Bosheit der Barmherzigkeit. Der Mensch bleibt seiner Natur nach Mensch. Durch Gnade erhält er Anteil am göttlichen Leben, an Gottes Liebe, Heiligkeit und Barmherzigkeit.

Vergöttlichung geht tiefer als sittliche Besserung oder die Arbeit an sich selbst. Sie ist wirkliche Einheit mit Gott, Heilung der menschlichen Natur von der Sünde und der Empfang des ewigen Lebens in Christus.

In der Mitte ist ein Mönch im Großen Schema dargestellt. Es ist die höchste Stufe des orthodoxen Mönchtums und steht für ein strenges Leben und die ganze Hingabe an Gott. Am Rand steht das Jesusgebet auf Griechisch: „Herr Jesus Christus, Sohn Gottes, erbarme dich meiner.“

Dieser Weg steht jedem Menschen offen. Im christlichen Leben gehören die Vergebung der Sünden und die tiefe Verwandlung des Menschen zusammen, damit er für immer in Einheit mit Gott leben kann.

Das ist mit Vergöttlichung gemeint.

„Damit ihr durch sie Anteil an der göttlichen Natur erhaltet“ (2 Petr 1,4).`,
  `Death to the World („Der Welt sterben“)

The Last True Rebellion („Die letzte wahre Rebellion“)

Der heilige Isaak der Syrer schrieb: „Wenn wir die Leidenschaften zusammen benennen wollen, nennen wir sie die Welt.“

Was bedeutet „Welt“ hier? Gemeint ist ein Leben unter der Herrschaft der Leidenschaften: das Streben nach Reichtum, Genuss, Zerstreuung, Ansehen, Ruhm und Anerkennung. Dazu gehören Stolz, Eitelkeit, Neid und Habgier.

Der Welt zu sterben heißt, innerlich von dieser Macht frei zu werden. Ein Mensch kann unter anderen leben, arbeiten, eine Familie haben und Dinge besitzen und dabei frei bleiben von der Herrschaft des Geldes, des Ruhms und des Genusses. Gemeint ist ein geistliches Sterben, das uns die Freiheit lässt, unsere Mitmenschen zu lieben und Gottes Schöpfung zu achten.

Die heutige Welt verspricht Glück durch Erfolg, Konsum und Anerkennung. Christus zeigt einen anderen Weg: Demut, Liebe und Freiheit.

Wo die Welt uns lehrt, uns selbst zu gefallen, entscheidet sich der Christ für Christus. Der Sünde sterben, um in Christus das wahre Leben zu finden.

„Die Welt ist mir gekreuzigt und ich der Welt“ (Gal 6,14).`
 ]
};
function reflections(){
 const locale=lang(),copy=REFLECTIONS[locale],details=REFLECTION_DETAILS[locale],alt=REFLECTION_IMAGE_ALT[locale];
 const card=(file,description,heading,caption,detail,width,height)=>`<figure>
  <button type="button" class="br-reflection-cover" data-cover="${file}" aria-haspopup="dialog" aria-labelledby="${file}-detail">
   <img src="assets/reflections/${file}-cover.jpg" width="${width}" height="${height}" loading="lazy" decoding="async" alt="">
   <span class="br-reflection-summary" aria-hidden="true">${esc(caption)}</span>
  </button>
  <dialog class="br-reflection-detail" aria-labelledby="${file}-detail"><form method="dialog"><button data-ui-dismiss type="submit" aria-label="${esc(T('close'))}"><span class="ui-dismiss-fallback" aria-hidden="true">×</span></button></form>
   <h3 id="${file}-detail" tabindex="-1" autofocus>${heading}</h3>
   <div class="br-reflection-art" data-cover="${file}"><img src="assets/reflections/${file}-cover.jpg" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${esc(description)}"></div>
   ${detail.split('\n\n').map(paragraph=>`<p>${esc(paragraph)}</p>`).join('')}
  </dialog>
 </figure>`;
 return `${card('theosis',alt[0],esc(copy.theosis)+' <span lang="el">(θέωσις)</span>',copy.union,details[0],1588,2008)}
  ${card('dttw',alt[1],esc(copy.dttw),copy.freedom,details[1],1548,1960)}`;
}
function initReflectionAnimation(){
 const scene=q('#reflections'),end=q('#end');
 const observer=new IntersectionObserver(([entry])=>{
  if(entry.intersectionRatio<.85)return;
  observer.disconnect();
  scene.classList.add('struck');
  end.classList.add('in');
 },{threshold:.85});
 observer.observe(end.querySelector('.skull'));
}
function shell(){return `<div id="brRoot">
 <div class="br-toolbar ui"><select class="br-select" id="brBook" aria-label="${esc(T('book'))}"></select><select class="br-select" id="brChapter" aria-label="${esc(T('chapter'))}"></select><div class="br-modes${modeOptions().length>1?'':' br-single'}" id="brModes">${modeOptions().map(([m])=>`<button data-mode="${m}" title="${esc(modeLabelLong(m))}"${modeOptions().length>1?'':' disabled'}>${esc(modeLabel(m))}</button>`).join('')}</div><span class="br-spacer"></span><button class="br-icon" id="brSearchBtn" title="${esc(T('search'))}" aria-label="${esc(T('search'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg></button><button class="br-icon" id="brChrysBtn" title="${esc(T('commentary'))}" aria-label="${esc(T('commentary'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 5h14v10h-8l-4 4v-4H5z"/></svg></button></div>
 <header class="br-head"><h2 id="brChapterTitle"></h2><div class="br-meta" id="brMeta"></div></header><div class="br-reader" id="brReader"></div><div class="br-nav ui"><button id="brPrev"></button><button id="brNext"></button></div></div>`}
function buildBooks(){
 const select=q('#brBook'),key=lang()+'/'+br.mode;
 if(select.dataset.options===key){select.value=br.book;return}
 select.dataset.options=key;
 let h='';for(const g of GROUPS){const arr=BOOKS.filter(b=>b.group===g&&bookOk(b));if(!arr.length)continue;h+=`<optgroup label="${esc(T(g))}">`+arr.map(b=>`<option value="${b.k}">${esc((BRBN[lang()]||BRBN.ru)[b.k]||BRBN.ru[b.k])}</option>`).join('')+'</optgroup>'}q('#brBook').innerHTML=h;q('#brBook').value=br.book}
function buildChapters(){const n=chapterCount(B());br.chapter=Math.max(1,Math.min(n,+br.chapter||1));const select=q('#brChapter'),key=lang()+'/'+n;
 if(select.dataset.options===key){select.value=br.chapter;return}
 select.dataset.options=key;
 select.innerHTML=Array.from({length:n},(_,i)=>`<option value="${i+1}">${esc(T('chapter'))} ${i+1}</option>`).join('');q('#brChapter').value=br.chapter}
function renderCass(){const ch=(CASSIAN[br.book]||{})[br.chapter]||{},nums=Object.keys(ch).map(Number).sort((a,b)=>a-b);if(!nums.length)return `<div class="br-empty">${esc(T('nothing'))}</div>`;return nums.map(v=>`<article class="br-verse" id="brv-${v}"><button class="br-vnum" data-v="${v}">${v}</button><div class="br-src cass">${esc(sourceLabel('cass'))}</div><div class="br-vtext">${txt(ch[v])}</div></article>`).join('')}
function renderVerseMap(data,kind,notes=()=>'' ){const ch=(data[br.book]||{})[br.chapter]||{},nums=Object.keys(ch).map(Number).sort((a,b)=>a-b);if(!nums.length)return `<div class="br-empty">${esc(T('nothing'))}</div>`;return notes(0)+nums.map(v=>{const rl=displayRange(kind,br.book,br.chapter,v);return `<article class="br-verse" id="brv-${v}"><button class="br-vnum${rl?' rng':''}" data-v="${v}">${rl||v}</button><div class="br-src ${kind}">${esc(sourceLabel(kind))}</div><div class="br-vtext">${verseMarkup(ch[v],kind)}</div></article>${notes(v)}`}).join('')}
// The same audited local label is used by the reader, both searches and the verse picker.
function displayRange(mode,book,chapter,verse){return REF_AUDIT.localLabels[mode]?.[refKey(book,chapter,verse)]||null}
const RBO_GAPS={"mt":{"17":"21","18":"11","21":"44","23":"14"},"mk":{"7":"16","9":"44, 46","11":"26","15":"28"},"lk":{"17":"36","23":"17"},"jn":{"5":"4"},"acts":{"8":"37","15":"34","24":"7","28":"29"},"rom":{"16":"24"}};
const ARARAT_GAPS={lk:{17:'36'},acts:{24:'7',28:'29'},rom:{16:'24'}},NASB_GAPS={rev:{12:'18'}},ELB_GAPS={lk:{17:'37'},acts:{15:'34'}};
const GAPMSG={hy:'Այս համարը բացակայում է այս թարգմանության տեքստում՝',en:'This verse is not present in the text of this translation:',de:'Dieser Vers fehlt im Text dieser Übersetzung:',ru:'Этого стиха нет в тексте этого перевода:'};
function renderWithGaps(data,kind,gaps){const body=renderVerseMap(data,kind),gap=((gaps||{})[br.book]||{})[br.chapter];
 return body+(gap?`<div class="br-empty" style="margin:1rem 0;padding:1rem;border:1px solid var(--line);border-radius:14px">${esc(GAPMSG[lang()]||GAPMSG.en)} ${esc((BRBN[lang()]||BRBN.ru)[br.book]||br.book)} ${br.chapter}:${esc(gap)}</div>`:'')}
function renderArar(){return renderWithGaps(ARARAT,'arar',ARARAT_GAPS)}
function renderNasb(){return renderWithGaps(NASB,'nasb',NASB_GAPS)}
function renderElb(){return renderWithGaps(ELB1905,'elb',ELB_GAPS)}
function renderRbo(){return renderWithGaps(RBO,'rbo',RBO_GAPS)}

function renderSynodal(){
 const extras=NTDATA.synExtras?.[br.book]?.[br.chapter]||{};
 /* служебные строки в данных: # — заголовок, ~ — надписание псалма, ^ — сноска; без приставки — вставка между стихами */
 const note=t=>{t=String(t);const c=t[0],b=t.slice(1);return c==='#'?`<h4 class="br-syn-h">${txt(b)}</h4>`:c==='~'?`<p class="br-syn-title">${txt(b)}</p>`:c==='^'?`<p class="br-syn-fn">${txt(b)}</p>`:`<p class="br-syn-extra">${txt(t)}</p>`};
 const notes=v=>(extras[v]||[]).map(note).join('');
 const verses=Object.values((SYNODAL[br.book]||{})[br.chapter]||{});
 const all=verses.join(' ')+Object.values(extras).flat().join(' ');
 // Explain italic words only when the actual verse text contains a nonempty source marker.
 const ital=verses.some(v=>/<i>\s*[^<\s][^<]*<\/i>/.test(v)),brk=!!B().ot&&/\[/.test(all);
 const legend=(ital||brk)?`<p class="br-syn-legend">${ital?'<i>Курсив</i> — слова, которых нет в подлиннике: переводчики добавили их для ясности речи.':''}${ital&&brk?' ':''}${brk?'[В скобках] — места, которых нет в еврейском тексте, но есть в греческой Септуагинте и церковнославянской Библии.':''}</p>`:'';
 return renderVerseMap(SYNODAL,'syn',notes)+legend
}

function showRetry(container,retry){
 const button=document.createElement('button');
 button.className='btn';
 button.textContent=({ru:'Ошибка загрузки. Повторить',en:'Loading failed. Retry',hy:'Բեռնումը ձախողվեց։ Կրկնել',de:'Laden fehlgeschlagen. Erneut versuchen'})[lang()]||'Retry';
 button.onclick=retry;
 container.replaceChildren(button);
}
let renderId=0;
/* Reading continuity: remember a location, never infer completed verses. */
const PLACE_KEY='vahe-reading-place-v1';
const placeLabels={ru:['Продолжить с','стиха','Забыть место чтения'],en:['Continue at','verse','Forget reading place'],hy:['Շարունակել','համարից','Մոռանալ ընթերցման տեղը'],de:['Weiterlesen bei','Vers','Lesestelle vergessen']};
const placeKey=()=>br.mode+'/'+br.book+'/'+br.chapter;
let placeContext=null,placeIntentUntil=0,placeTimer=0,placeTouched=false;
function readPlaces(){try{const value=JSON.parse(localStorage.getItem(PLACE_KEY)||'{}');return value&&typeof value==='object'&&!Array.isArray(value)?value:{}}catch(e){return {}}}
function savePlace(key,v){try{const current=readPlaces();if(v>1){if(current[key]?.v===v)return;current[key]={v,t:Date.now()}}else {if(!current[key])return;delete current[key]}const entries=Object.entries(current).filter(([,x])=>x&&Number.isInteger(x.v)&&x.v>1&&Number.isFinite(x.t)).sort((a,b)=>b[1].t-a[1].t).slice(0,30);localStorage.setItem(PLACE_KEY,JSON.stringify(Object.fromEntries(entries)))}catch(e){}}
function suppressPlace(){clearTimeout(placeTimer);placeTimer=0;placeIntentUntil=0}
window.__vaheReadingPlaceSuppress=suppressPlace;
function resetPlace(){suppressPlace();placeContext=null;placeTouched=false;q('#brPlace')?.remove()}
function mountPlace(request){const first=q('#brReader .br-verse');if(!first)return;placeContext={key:placeKey(),request,first};const saved=readPlaces()[placeContext.key]?.v;if(br.verse||!Number.isInteger(saved)||saved<=1||!q('#brv-'+saved))return;const label=placeLabels[lang()]||placeLabels.en;const root=document.createElement('div');root.id='brPlace';root.className='br-place ui';root.innerHTML=`<button type="button" class="br-place-go"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg><span class="br-place-label"></span><svg class="br-place-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12h10m-4-4 4 4-4 4"/></svg></button><button type="button" class="br-place-dismiss"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button>`;
const go=root.querySelector('.br-place-go'),dismiss=root.querySelector('.br-place-dismiss');go.querySelector('span').textContent=lang()==='ru'?label[0]+' '+saved+'-го '+label[1]:lang()==='hy'?label[0]+' '+saved+'-րդ '+label[1]:label[0]+' '+label[1]+' '+saved;dismiss.setAttribute('aria-label',label[2]);dismiss.title=label[2];go.onclick=()=>{if(placeContext?.request!==request)return;const target=q('#brv-'+saved);if(target){root.hidden=true;target.setAttribute('tabindex','-1');target.focus({preventScroll:true});focusVerse(saved,true)}};dismiss.onclick=()=>{if(placeContext?.request!==request)return;savePlace(placeContext.key,0);root.hidden=true;q('#brChapterTitle')?.setAttribute('tabindex','-1');q('#brChapterTitle')?.focus({preventScroll:true})};q('.br-head').append(root)}
function canTrackPlace(){return placeContext&&placeContext.request===renderId&&placeContext.key===placeKey()&&!q('dialog[open],#brSearch.open,#brCommentary.open,#brHist.open,#brPop.open,#panel.open,#npanel.open,#ppanel.open,#hpanel.open,#rpanel.open,#prayer:not(.off),#vaheMobileMore:not([hidden]),#pvSheet.open')}
function rememberSettledPlace(){placeTimer=0;if(!canTrackPlace())return;const line=Math.min(innerHeight*.36,300);const verses=qa('#brReader .br-verse');if(!verses.length)return;if(verses.at(-1).getBoundingClientRect().bottom<line)return;const firstRect=verses[0].getBoundingClientRect();if(firstRect.top>line)return;const verse=verses.find(x=>x.getBoundingClientRect().bottom>line);const v=Number(verse?.id.slice(4));if(Number.isInteger(v))savePlace(placeContext.key,v)}
function placeIntent(e){if(!e.isTrusted||!canTrackPlace())return;if(e.target?.closest?.('button,input,textarea,select,[contenteditable],#brRail,#brPop,#dock,#panel,#npanel,#hpanel,#ppanel,#rpanel,#vaheMobileNav,#vaheMobileMore'))return;placeIntentUntil=performance.now()+2500}
addEventListener('wheel',placeIntent,{passive:true});addEventListener('touchmove',placeIntent,{passive:true});addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key))placeIntent(e)});addEventListener('scroll',()=>{if(!canTrackPlace()||performance.now()>placeIntentUntil)return;placeTouched=true;clearTimeout(placeTimer);placeTimer=setTimeout(rememberSettledPlace,240)},{passive:true});addEventListener('pagehide',()=>{if(placeTouched&&placeTimer){clearTimeout(placeTimer);rememberSettledPlace()}});

addEventListener('online',()=>{
 if(NTBK[br.mode+'/'+br.book]?.err){
  delete NTBK[br.mode+'/'+br.book];
  render();
 }
});
function render(){
 resetPlace();
 const request=++renderId;
 normalizeMode();
 if(!bookOk(B())){br.book='mt';br.chapter=1;br.verse=null}
 buildChapters();
 buildBooks();
 const mode=br.mode,book=br.book;
 if(!bookReady(mode,book)){
  // A previous edition's DOM must not stay actionable once br.mode/book
  // changes: selection, notes and favorites resolve against the new state.
  const reader=q('#brReader');
  // Keep the current reading area from collapsing during an asynchronous switch.
  // The old text itself is removed, not just visually hidden.
  if(reader.getAttribute('aria-busy')!=='true')reader.style.minHeight=reader.offsetHeight+'px';
  reader.setAttribute('aria-busy','true');
  reader.replaceChildren();
  // Saints use a nonempty initial title as the reader-ready gate.
  const title=q('#brChapterTitle');
  if(title.textContent.trim()){
   const names=BRBN[lang()]||BRBN.ru;
   title.textContent=(names[book]||BRBN.ru[book]||book)+' '+br.chapter;
   fitTitle();
  }
  q('#brMeta').innerHTML='<span class="br-src-l">'+esc(sourceLabel(mode))+'</span>';
  qa('#brModes [data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode===mode));
  syncChapterControls();
  return loadBible(mode,book).then(()=>{
   if(request===renderId)return render();
  });
 }
 const names=BRBN[lang()]||BRBN.ru,nm=names[br.book]||BRBN.ru[br.book]||br.book,m=br.mode,body=m==='arar'?renderArar():m==='nasb'?renderNasb():m==='elb'?renderElb():m==='rbo'?renderRbo():m==='syn'?renderSynodal():renderCass();
q('#brBook').value=br.book;q('#brChapter').value=br.chapter;
q('#brChapterTitle').textContent=nm+' '+br.chapter;
fitTitle();
q('#brMeta').innerHTML=`<span class="br-src-l"${m==='cass'?' role="button" tabindex="0" aria-haspopup="dialog"':''}>${esc(sourceLabel(m))}</span>`+(m==='cass'?`
  <button class="br-info" id="brInfo" type="button" aria-haspopup="dialog">
    <svg class="br-info-book" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 4C7.4 2.3 4.6 2 1.5 2.8v10c3.1-.8 5.9-.5 8.5 1.2 2.6-1.7 5.4-2 8.5-1.2v-10C15.4 2 12.6 2.3 10 4Zm0 0v10"/>
    </svg>
    <span class="br-info-t">${esc(window.TrInfo.label())}</span>
  </button>`:'');
if(COMBK.includes(br.book))audioLibrary.chapter(q('#brMeta'),lang(),m,br.book,br.chapter,()=>request===renderId,true);
q('#brReader').removeAttribute('aria-busy');
q('#brReader').style.removeProperty('min-height');
if(NTBK[mode+'/'+book]?.err){
 const container=q('#brReader');showRetry(container,()=>{delete NTBK[mode+'/'+book];render()});
 if(!navigator.onLine){
  const hints={ru:'Этой книги нет на устройстве. Подключитесь к интернету или заранее сохраните перевод в разделе «Настройки → Офлайн».',en:'This book is not saved on this device. Connect to the internet or save its translation in Settings → Offline beforehand.',hy:'Այս գիրքը սարքում պահված չէ։ Միացեք համացանցին կամ նախապես պահեք թարգմանությունը «Կարգավորումներ → Անցանց» բաժնում։',de:'Dieses Buch ist nicht auf diesem Gerät gespeichert. Stellen Sie die Internetverbindung wieder her oder speichern Sie die Übersetzung vorab unter „Einstellungen → Offline“.'};
  const hint=document.createElement('p');hint.className='br-empty';hint.textContent=hints[lang()];container.append(hint);
 }
}else{
 q('#brReader').innerHTML=body;
 // Unlike commentary, scripture audio also covers selected Old Testament editions.
 if(B().ot&&q('#brReader .br-vnum'))audioLibrary.chapter(q('#brMeta'),lang(),m,book,br.chapter,()=>request===renderId);
 applyCmp();
}
qa('#brModes [data-mode]').forEach(b=>{b.classList.toggle('on',b.dataset.mode===m);b.textContent=modeLabel(b.dataset.mode);b.title=modeLabelLong(b.dataset.mode)});
q('#brPrev').textContent='‹ '+T('prev');q('#brNext').textContent=T('next')+' ›';
syncChapterControls();
qa('#brReader .br-vnum').forEach(b=>{
  b.setAttribute('aria-label',T('commentary')+' · '+NV('verse')+' '+b.textContent.trim());
  b.setAttribute('aria-haspopup','dialog');b.onclick=()=>openCommentary(+b.dataset.v);
});
save();railSync();markLikes();mountPlace(request);
if(br.verse)focusVerse(br.verse,false);
const c=q('#brCommentary');if(c&&c.classList.contains('open'))updateCommentary()}
/* выбор книги/главы: читаем с самого верха страницы (крест, заголовок), а не с первого стиха */
function readingScroll(top){suppressPlace();scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
function toTop(){readingScroll(0)}
/* название главы всегда в одну строку: если не влезает, уменьшаем шрифт; только на совсем узких экранах разрешаем перенос */
function fitTitle(){const h=q('#brChapterTitle');if(!h)return;const box=h.parentElement;h.style.fontSize='';h.style.whiteSpace='nowrap';const cs=getComputedStyle(box),avail=box.clientWidth-parseFloat(cs.paddingLeft||0)-parseFloat(cs.paddingRight||0);if(avail<=0)return;const w=h.scrollWidth;if(w>avail+1){const fs=parseFloat(getComputedStyle(h).fontSize),nf=Math.floor(fs*avail/w*10)/10;if(nf>=18)h.style.fontSize=nf+'px';else{h.style.fontSize='18px';h.style.whiteSpace='normal'}}}
{let ft;const refit=()=>{clearTimeout(ft);ft=setTimeout(fitTitle,60)};addEventListener('resize',refit);addEventListener('orientationchange',refit);if(document.fonts){if(document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',refit);if(document.fonts.ready)document.fonts.ready.then(refit)}const mo=new MutationObserver(refit);mo.observe(document.documentElement,{attributes:true,attributeFilter:['style','lang','data-theme']});if(document.body)mo.observe(document.body,{attributes:true,attributeFilter:['style']})}
// Only an explicitly selected verse has an anchor. If the edition map cannot
// name one destination row, keep the ordinary chapter view without a highlight.
let pendingPrimaryAnchor=null;
function switchPrimaryEdition(mode){
 if(mode===br.mode)return render();
 const book=B(),from=br.mode,c=+br.chapter,v=br.verse&&+br.verse;
 const pending=pendingPrimaryAnchor;
 pendingPrimaryAnchor=null;
 let target=null,canon=[];
 if(v&&bookAvailable(book,mode)){
  if(readLocalRef(from,{b:br.book,c,v}))canon=localCanonical(from,br.book,c,v);
  // If the new book has not loaded yet, a second mode click can reuse the
  // last proven source, but never after any intervening render/navigation.
  else if(pending?.request===renderId&&pending.mode===from&&pending.book===br.book&&pending.c===c&&pending.v===v)canon=pending.canon;
  const rows=canon.length&&canonicalGroup(mode,canon.map(r=>refKey(r.b,r.c,r.v)));
  if(rows?.length===1){
   const row=rows[0];
   if(row.b===br.book&&row.c<=chapterCount(book,mode)&&
      !(REF_AUDIT.noteOnlyLocal[mode]||[]).includes(refKey(row.b,row.c,row.v))&&
      (!NTDATA[mode]?.[row.b]||readLocalRef(mode,row)))target=row;
  }
 }
 br.mode=mode;br.verse=target?.v||null;
 if(target)br.chapter=target.c;
 const ready=render();
 if(target&&!NTDATA[mode]?.[target.b])pendingPrimaryAnchor={request:renderId,mode,book:target.b,c:target.c,v:target.v,canon};
 return ready;
}
function wire(){q('#brBook').onchange=e=>{br.book=e.target.value;br.chapter=1;br.verse=null;buildChapters();render();toTop()};q('#brChapter').onchange=e=>{br.chapter=+e.target.value;br.verse=null;render();toTop()};q('#brModes').onclick=e=>{const b=e.target.closest('[data-mode]');if(!b)return;switchPrimaryEdition(b.dataset.mode)};q('#brPrev').onclick=()=>stepChapter(-1);q('#brNext').onclick=()=>stepChapter(1);q('#brSearchBtn').onclick=openSearch;q('#brChrysBtn').onclick=()=>openCommentary(null)}
function syncChapterControls(){
 const books=BOOKS.filter(bookOk),i=books.findIndex(b=>b.k===br.book);
 const prev=i<=0&&br.chapter<=1;
 const next=i>=books.length-1&&br.chapter>=chapterCount(B());
 const prevButton=q('#brPrev'),nextButton=q('#brNext');
 if(prevButton)prevButton.disabled=prev;
 if(nextButton)nextButton.disabled=next;
}
function stepChapter(d){
 const books=BOOKS.filter(bookOk),i=books.findIndex(b=>b.k===br.book);
 let ch=br.chapter+d;
 if(ch<1||ch>chapterCount(B())){
  const next=books[i+d];if(!next)return false;
  br.book=next.k;ch=d>0?1:chapterCount(next)
 }
 br.chapter=ch;br.verse=null;render();toTop();return true
}
function focusVerse(v,smooth=true){suppressPlace();qa('.br-verse.target').forEach(x=>x.classList.remove('target'));const el=q('#brv-'+v);if(el){el.classList.add('target');el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':smooth?'smooth':'auto',block:'center'});setTimeout(()=>el.classList.remove('target'),2300)}}
/* ===== Толкования: чтение прямо на сайте (data/comm/*.json: Феофилакт Болгарский — Евангелия, Деяния и Послания, Андрей Кесарийский — Откровение) ===== */
const COMBK=['mt','mk','lk','jn','acts','rom','1cor','2cor','gal','eph','phil','col','1th','2th','1tim','2tim','tit','phlm','heb','jas','1pet','2pet','1jn','2jn','3jn','jude','rev'],COMDB={},COMPR={};
const COMTX={
  "ru": {
    "err": "Не удалось загрузить толкование. Проверьте соединение и попробуйте ещё раз.",
    "nov": "К этому стиху отдельного толкования нет.",
    "all": "Толкование ко всей главе",
    "pre": "Предисловие",
    "chap": "Глава",
    "retry": "Повторить",
    "grp": "Толкование на группу стихов"
  },
  "en": {
    "err": "Could not load the commentary. Check your connection and try again.",
    "nov": "This verse has no separate commentary.",
    "all": "Commentary on the whole chapter",
    "pre": "Preface",
    "chap": "Chapter",
    "retry": "Retry",
    "grp": "Commentary on a group of verses",
    "machine": "Machine translation from Russian"
  },
  "hy": {
    "err": "Չհաջողվեց բեռնել մեկնությունը։ Ստուգե՛ք կապը և նորից փորձե՛ք։",
    "nov": "Այս համարի համար առանձին մեկնություն չկա։",
    "all": "Ամբողջ գլխի մեկնությունը",
    "pre": "Առաջաբան",
    "chap": "Գլուխ",
    "retry": "Կրկին փորձել",
    "grp": "Համարների խմբի մեկնությունը",
    "machine": "Մեքենայական թարգմանություն ռուսերենից"
  },
  "de": {
    "err": "Die Auslegung konnte nicht geladen werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    "nov": "Zu diesem Vers gibt es keine eigene Auslegung.",
    "all": "Auslegung des ganzen Kapitels",
    "pre": "Vorwort",
    "chap": "Kapitel",
    "retry": "Erneut versuchen",
    "grp": "Auslegung zu mehreren Versen",
    "machine": "Maschinelle Übersetzung aus dem Russischen"
  }
};
const COMAUTH_RU={default:'Блаженный Феофилакт, архиепископ Болгарский',rev:'Святитель Андрей, архиепископ Кесарийский'};
function comX(k,locale=lang()){return (COMTX[locale]||COMTX.en)[k]}
const CHRYSOSTOM_CATALOGS=new Set(['mt','jn','acts','rom','1cor','2cor','gal','eph','phil','col','1th','2th','1tim','2tim','tit','phlm','heb']);
const CHRYSOSTOM_BOOKS=new Set(['mt',...CHRYSOSTOM_CATALOGS]);
const selectedHomilies=new Map();
let selectedComAuthor='default';
const canChooseComAuthor=(book,locale)=>locale==='ru'&&COMBK.includes(book);
const comAuthor=(book,locale)=>canChooseComAuthor(book,locale)?selectedComAuthor:'default';
function comKey(k,locale,author=comAuthor(k,locale)){return author+'/'+locale+'/'+k}
function comLoad(k,locale,author=comAuthor(k,locale)){
 const key=comKey(k,locale,author);
 if(COMDB[key])return Promise.resolve(COMDB[key]);
 const file=author==='chrysostom'?'data/chrysostom/'+k+'.json':'data/comm/'+(locale==='ru'?'':locale+'/')+k+'.json';
 return COMPR[key]||(COMPR[key]=fetch(file).then(r=>{
  if(!r.ok)throw new Error('Could not load '+file);
  return r.json();
 }).then(d=>COMDB[key]=(author==='chrysostom'&&k==='mt')?chrysMtCatalog(d):d).finally(()=>{delete COMPR[key]}));
}
/* Матфей у Златоуста: файл размечен по стихам, а читателю нужны 90 бесед. Собираем из него список бесед (как у остальных книг) */
const ROMAN_N={I:1,V:5,X:10,L:50,C:100};
function romanToInt(t){let n=0;for(let i=0;i<t.length;i++){const a=ROMAN_N[t[i]],b=ROMAN_N[t[i+1]];n+=b>a?-a:a}return n}
function chrysMtCatalog(d){
 if(!d||d.h)return d;
 const map=new Map();
 for(const ch of Object.keys(d.c).map(Number).sort((a,b)=>a-b)){
  for(const v of Object.keys(d.c[ch]).map(Number).sort((a,b)=>a-b)){
   const g=d.c[ch][v],m=/^\s*БЕСЕДА\s+([IVXLC]+)/.exec(g[1]||'');
   if(!m)continue;
   const n=romanToInt(m[1]);
   if(!map.has(n))map.set(n,{n,t:g[1].trim(),r:'',p:[],g:[]});
   const e=map.get(n);e.p.push(...g.slice(2));e.g.push([ch,v,g[0]||v]);
  }
 }
 const intro=d.p||[];
 const h=[{n:1,t:(intro[0]||'БЕСЕДА I').replace(/\.$/,''),r:'Вступление',p:intro.slice(1),g:[]}];
 [...map.keys()].sort((a,b)=>a-b).forEach(n=>{
  const e=map.get(n),a=e.g[0],z=e.g[e.g.length-1];
  e.r=a[0]===z[0]?'Мф '+a[0]+':'+a[1]+(z[2]>a[1]?'–'+z[2]:''):'Мф '+a[0]+':'+a[1]+'–'+z[0]+':'+z[2];
  h.push(e);
 });
 return {a:d.a,p:[],c:d.c,h,sources:[],derived:true};
}
const GOSPEL_TITLES={mt:{ru:'Евангелие от Матфея',en:'Gospel of Matthew',de:'Evangelium nach Matthäus',hy:'Ավետարան ըստ Մատթեոսի'},mk:{ru:'Евангелие от Марка',en:'Gospel of Mark',de:'Evangelium nach Markus',hy:'Ավետարան ըստ Մարկոսի'},lk:{ru:'Евангелие от Луки',en:'Gospel of Luke',de:'Evangelium nach Lukas',hy:'Ավետարան ըստ Ղուկասի'},jn:{ru:'Евангелие от Иоанна',en:'Gospel of John',de:'Evangelium nach Johannes',hy:'Ավետարան ըստ Հովհաննեսի'}};
function comBookTitle(k,locale,names){const g=GOSPEL_TITLES[k];return g?(g[locale]||g.ru):(names[k]||BRBN.ru[k])}
/* сноски в конце беседы (номер отдельной строкой + текст примечания) в чтении не показываем */
function stripHomilyNotes(p){
 let start=-1;
 for(let i=p.length-1;i>=0;i--){
  const t=String(p[i]).trim();
  if(/^\d{1,3}$/.test(t))start=i;
  else if(t.length>=350)break;
 }
 return start>0?p.slice(0,start):p;
}
function homilyAtVerse(data,ch,v){let best=0;data.h.forEach((e,i)=>{for(const [c,s] of e.g||[])if(c<ch||(c===ch&&s<=v))best=i});return best}
function comFind(d,c,v){const ch=d.c[c]||{};if(ch[v])return[v,ch[v]];for(const k in ch){const e=ch[k][0];if(e&&+k<v&&v<=e)return[+k,ch[k]]}return null}
function comVerses(){return qa('#brReader .br-verse').map(e=>+e.id.slice(4))}

function comLocalRefs(c,s,z=s){const refs=canonicalGroup(br.mode,Array.from({length:z-s+1},(_,i)=>refKey(br.book,c,s+i)));return refs?.length?refs:[]}
function comVText(c,s,z=s){const refs=comLocalRefs(c,s,z),rows=refs.map(r=>readLocalRef(br.mode,r));if(!rows.length||rows.some(r=>!r))return noRef();return rows.map(r=>((r.c!==c||r.v!==s||r.label!==String(r.v))?'['+r.c+':'+r.label+'] ':'')+displayedRefText(refText(br.mode,r))).join(' ')}
function comLocalLabel(c,s,z=s){const refs=comLocalRefs(c,s,z);if(!refs.length)return c+':'+s+(z>s?'–'+z:'')+' ('+(REF_CANON[lang()]||REF_CANON.en)+')';const a=refs[0],b=refs.at(-1);return (a.c!==br.chapter||b.c!==br.chapter?a.c+':':'')+a.label+(a.c!==b.c?'–'+b.c+':'+b.label:a.v!==b.v?'–'+b.label:'')}
function comEntry(d,v){const row=readLocalRef(br.mode,{b:br.book,c:+br.chapter,v:+v});if(!row)return null;const canon=localCanonical(br.mode,row.b,row.c,row.v);if(!canon.length)return null;const hits=canon.map(r=>({c:r.c,f:comFind(d,r.c,r.v)}));if(hits.some(x=>!x.f)||hits.some(x=>x.c!==hits[0].c||x.f[0]!==hits[0].f[0]))return null;return {c:hits[0].c,s:hits[0].f[0],e:hits[0].f[1]}}
function comChapterEntries(d){const out=new Map();for(const [s0,e] of Object.entries(d.c[br.chapter]||{})){const s=+s0,z=e[0]||s,refs=comLocalRefs(br.chapter,s,z);if(!refs.length||refs.some(x=>x.c===+br.chapter))out.set(br.chapter+':'+s,{c:+br.chapter,s,e})}for(const v of comVerses()){for(const r of localCanonical(br.mode,br.book,+br.chapter,v)){const f=comFind(d,r.c,r.v);if(f)out.set(r.c+':'+f[0],{c:r.c,s:f[0],e:f[1]})}}return [...out.values()].sort((a,b)=>{const av=comLocalRefs(a.c,a.s,a.e[0]||a.s).find(r=>r.c===+br.chapter)?.v??a.s,bv=comLocalRefs(b.c,b.s,b.e[0]||b.s).find(r=>r.c===+br.chapter)?.v??b.s;return av-bv||a.c-b.c||a.s-b.s})}

function comGrp(c,s,z){return z>s?`<div class="com-grp">${esc(comX('grp'))} ${esc(comLocalLabel(c,s,z))}</div>`:''}
function comParas(arr){return arr.slice(1).map(p=>p[0]==='^'?'':p[0]==='~'?`<h4 class="com-lem">${esc(p.slice(1))}</h4>`:`<p>${esc(p)}</p>`).join('')}
function comFs(d){let s=parseFloat(localStorage.getItem('brComFs'))||1.06;if(d){s=Math.max(.9,Math.min(1.7,Math.round((s+d)*100)/100));try{localStorage.setItem('brComFs',s)}catch(e){}}q('#brCommentary').style.setProperty('--cfs',s)}
function adjacentComVerse(vs,v,n,d){
 const at=vs.indexOf(v);if(at<0||(n!==-1&&n!==1))return null;
 const from=d&&comEntry(d,v);
 for(let i=at+n;i>=0&&i<vs.length;i+=n){
  const to=from&&comEntry(d,vs[i]);
  if(!from||!to||to.c!==from.c||to.s!==from.s)return vs[i];
 }
 return null
}
function comStep(n){
 if(comAuthor(br.book,lang())==='chrysostom'&&CHRYSOSTOM_CATALOGS.has(br.book)){
  const entries=COMDB[comKey(br.book,lang())]?.h;
  const current=homilyIndex(br.book);
  if(entries?.[current+n]){
   selectedHomilies.set(br.book,current+n);
   updateCommentary(n);
  }
  return;
 }
 if(br.comMode==='chapter'){stepChapter(n);return}const v=adjacentComVerse(comVerses(),br.verse||1,n,COMDB[comKey(br.book,lang())]);if(v===null)return;br.verse=v;save();focusVerse(v,false);updateCommentary(n)}
function comInit(){const cm=q('#brCommentary');if(cm&&window.MutationObserver){const sync=()=>document.body.classList.toggle('com-open',cm.classList.contains('open'));new MutationObserver(sync).observe(cm,{attributes:true,attributeFilter:['class']});sync()}comFs(0);q('#brComFsM').onclick=()=>comFs(-.08);q('#brComFsP').onclick=()=>comFs(.08);q('#brComPrev').onclick=()=>comStep(-1);q('#brComNext').onclick=()=>comStep(1);
 const bd=q('#brComBody');const topBtn=q('#brComTop');if(topBtn){
  const sync=()=>{const hidden=bd.scrollTop<400;if(topBtn.hidden!==hidden)topBtn.hidden=hidden};
  bd.addEventListener('scroll',sync,{passive:true});
  topBtn.onclick=()=>bd.scrollTo({top:0,behavior:'smooth'});
  new MutationObserver(sync).observe(bd,{childList:true});sync();
 }
 bd.addEventListener('click',e=>{
  const button=e.target.closest('#brComMore');
  if(!button)return;
  const shown=comSearchHits.length,top=bd.scrollTop,k=br.book;
  const data=COMDB[comKey(k,lang())],phrase=q('#brComSearchInput').value.trim();
  if(!data||phrase.length<2||comAuthor(k,lang())!=='chrysostom')return;
  comSearchLimit+=CHRYS_SEARCH_LIMIT;
  showChrysSearch(data,k,phrase);
  bd.scrollTop=top;
  bd.querySelector(`[data-chrys-hit="${shown}"]`)?.focus();
 });
 bd.addEventListener('click',e=>{const hit=e.target.closest('[data-chrys-hit]');if(hit){openChrysHit(+hit.dataset.chrysHit);return}const n=e.target.closest('.com-vn');if(n){br.verse=+n.dataset.v;br.comMode='verse';focusVerse(br.verse,false);updateCommentary(1);return}if(e.target.closest('.com-go')){br.comMode='chapter';updateCommentary();return}if(e.target.closest('.com-retry'))updateCommentary()});
 /* свайп влево-вправо по толкованиям отключён */
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing||q('dialog[open],#modal.open')||!q('#brCommentary').classList.contains('open')||e.target.id==='brComSearchInput'||q('#brComBody [data-chrys-hit]'))return;
  if(e.key==='Escape')closeCommentary();
  else if(!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){
   e.preventDefault();comStep(e.key==='ArrowRight'?1:-1);
  }
 })}
let comSeq=0;
let comSearchTimer,comSearchBook='',comSearchHits=[],comSearchHit=null;
const CHRYS_SEARCH_LIMIT=60;
let comSearchLimit=CHRYS_SEARCH_LIMIT;
const chrysSearchEntries=new WeakMap();
function clearComSearch(){
 clearTimeout(comSearchTimer);
 q('#brComSearchInput').value='';
 comSearchHits=[];
 comSearchHit=null;
 comSearchLimit=CHRYS_SEARCH_LIMIT;
}
function chrysPattern(phrase){
 const pattern=[...phrase].map(ch=>/[её]/i.test(ch)?'[её]':/[\\^$.*+?()[\]{}|]/.test(ch)?'\\'+ch:ch).join('').replace(/\s+/g,'\\s+');
 return new RegExp(pattern,'giu');
}
function chrysEntries(data){
 if(chrysSearchEntries.has(data))return chrysSearchEntries.get(data);
 const entries=[{label:'Предисловие',preface:true,paragraphs:data.p}];
 if(data.h){
  data.h.map((entry,index)=>({entry,index})).sort((a,b)=>a.entry.n-b.entry.n).forEach(({entry,index})=>
   entries.push({label:entry.t,reference:entry.r,index,paragraphs:[entry.t,...entry.p]}));
 }else{
  const seen=new Set();
  for(const [chapter,groups] of Object.entries(data.c))for(const [verse,group] of Object.entries(groups)){
   const title=group[1];
   if(seen.has(title))continue;
   seen.add(title);
   entries.push({label:`${title} · ${chapter}:${verse}`,chapter:+chapter,verse:+verse,paragraphs:group.slice(1)});
  }
 }
 chrysSearchEntries.set(data,entries);
 return entries;
}
function chrysHighlight(text,pattern){
 let html='',offset=0;
 pattern.lastIndex=0;
 for(const match of text.matchAll(pattern)){
  html+=esc(text.slice(offset,match.index))+'<mark>'+esc(match[0])+'</mark>';
  offset=match.index+match[0].length;
 }
 return html+esc(text.slice(offset));
}
function showChrysSearch(data,book,phrase){
 const body=q('#brComBody');
 const qs=queryStems(phrase);
 let count=0;
 comSearchHits=[];
 const groups=[];
 for(const entry of chrysEntries(data)){
  let hits='';
  for(const text of entry.paragraphs){
   const match=smartMatch(text,qs,phrase);
   if(!match)continue;
   count++;
   if(comSearchHits.length>=comSearchLimit)continue;
   const start=Math.max(0,match.pos-54),end=Math.min(text.length,match.pos+170);
   const snippet=(start?'…':'')+text.slice(start,end)+(end<text.length?'…':'');
   const index=comSearchHits.length;
   comSearchHits.push({entry,book,phrase,text});
   hits+=`<button type="button" class="com-search-hit" data-chrys-hit="${index}"><span>${hlHtml(snippet,qs)}</span><span class="com-hit-arrow" aria-hidden="true">›</span></button>`;
  }
  if(hits)groups.push(`<section class="com-search-group"><header><h4>${esc(entry.label)}</h4>${entry.reference?`<span>${esc(entry.reference)}</span>`:''}</header>${hits}</section>`);
 }
 const status=count>comSearchLimit?`Показано ${comSearchLimit} из ${count}`:count?`Найдено абзацев: ${count}`:'Совпадений нет';
 body.innerHTML=`<div class="com-search-status" role="status">${status}</div>`+
  groups.join('')+(count>comSearchLimit?'<button type="button" id="brComMore">Показать ещё</button>':'');
 body.scrollTop=0;
}
function openChrysHit(index){
 const hit=comSearchHits[index];
 if(!hit||hit.book!==br.book||hit.phrase!==q('#brComSearchInput').value.trim())return;
 clearComSearch();
 comSearchHit=hit;
 if(hit.entry.index!==undefined)selectedHomilies.set(br.book,hit.entry.index);
 if(CHRYSOSTOM_CATALOGS.has(br.book)){updateCommentary();return}
 br.chapter=hit.entry.chapter||1;
 br.verse=hit.entry.verse||null;
 br.comMode=hit.entry.preface?'chapter':'verse';
 buildChapters();
 render();
}
function revealChrysHit(book){
 const hit=comSearchHit;
 if(!hit||hit.book!==book)return;
 comSearchHit=null;
 const body=q('#brComBody');
 const scope=hit.entry.preface?body.querySelector('.com-pre'):body;
 if(!scope)return;
 if(hit.entry.preface)scope.open=true;
 const targets=[...scope.querySelectorAll('p,h4')].filter(node=>!node.closest('details')||hit.entry.preface);
 const target=targets.find(node=>node.textContent===hit.text);
 if(!target)return;
 target.innerHTML=hlHtml(hit.text,queryStems(hit.phrase));
 target.tabIndex=-1;
 target.focus({preventScroll:true});
 body.scrollTop+=target.getBoundingClientRect().top-body.getBoundingClientRect().top-20;
}

function homilyAuto(data,book){if(!data?.h?.length)return -1;const v=br.verse||1,row=readLocalRef(br.mode,{b:book,c:+br.chapter,v:+v});if(!row)return -1;const canon=localCanonical(br.mode,book,+br.chapter,+v);if(!canon.length)return -1;const indexes=canon.map(r=>book==='mt'?homilyAtVerse(data,r.c,r.v):data.unit==='chapter'?data.h.findIndex(h=>h.n===r.c):homilyForVerse(data,r.c,r.v));return indexes.every(i=>i>=0&&i===indexes[0])?indexes[0]:-1}
function homilyIndex(book){const chosen=selectedHomilies.get(book);if(chosen!==undefined)return chosen;const data=COMDB[comKey(book,lang(),'chrysostom')],auto=homilyAuto(data,book);return auto>=0?auto:0}

/* «Ин 4:22», «4:28, 29», «6:1-4», «1:1-2:3» → диапазоны [гл,ст,гл,ст]; беседы без ссылки не учитываются */
function parseHomilyRef(r){
 const out=[];let ch=0;
 for(const part of String(r||'').replace(/^[^\d]*/,'').split(',')){
  const m=/^\s*(?:(\d+):)?(\d+)(?:\s*[-–]\s*(?:(\d+):)?(\d+))?\s*$/.exec(part);
  if(!m)continue;
  if(m[1])ch=+m[1];
  if(!ch)continue;
  const v1=+m[2],c2=m[3]?+m[3]:ch,v2=m[4]?+m[4]:v1;
  out.push([ch,v1,c2,v2]);
  ch=c2;
 }
 return out;
}
function homilyForVerse(data,ch,v){
 if(!data||!data.h)return -1;
 for(let i=0;i<data.h.length;i++){
  const e=data.h[i];
  if(!e.r)continue;
  const ranges=e._rg||(e._rg=parseHomilyRef(e.r));
  for(const [c1,a,c2,b] of ranges)
   if((ch>c1||(ch===c1&&v>=a))&&(ch<c2||(ch===c2&&v<=b)))return i;
 }
 return -1;
}
/* перед стихами беседы — сокращённое название книги (как у Матфея: «Мф 2:1–3»); если оно уже есть в данных, не дублируем */
const HOM_AB={jn:'Ин',acts:'Деян',rom:'Рим','1cor':'1 Кор','2cor':'2 Кор',gal:'Гал',eph:'Еф',phil:'Флп',col:'Кол','1th':'1 Фес','2th':'2 Фес','1tim':'1 Тим','2tim':'2 Тим',tit:'Тит',phlm:'Флм',heb:'Евр'};
function homilyRef(book,r){r=String(r);return HOM_AB[book]&&!/^[А-Яа-я]/.test(r.trim())?HOM_AB[book]+' '+r:r}
function showHomilyCatalog(data,book,verseView){
 const index=homilyIndex(book),entry=data.h[index];
 const label=data.unit==='chapter'?'Глава':'Беседа';
 const body=q('#brComBody');
 const options=data.h.map((homily,i)=>({homily,i})).sort((a,b)=>a.homily.n-b.homily.n).map(({homily,i})=>
  '<option value="'+i+'"'+(i===index?' selected':'')+'>'+esc(label+' '+homily.n+(homily.r?' · '+homilyRef(book,homily.r):''))+'</option>'
 ).join('');
 const preface=data.p.length?'<details class="com-pre"><summary>Предисловие</summary>'+comParas([0,...data.p])+'</details>':'';
 const sources='';
 body.innerHTML='<div class="com-auth">'+esc(data.a)+'</div>'+
  (verseView&&homilyAuto(data,book)<0?'<p class="com-coverage">Для стиха '+br.chapter+':'+(br.verse||1)+' подходящая беседа пока не указана. Ниже доступны все беседы на книгу.</p>':'')+
  (data.unit==='chapter'?'<p class="com-coverage">Толкование по главам послания.</p>':'')+
  '<label class="com-homily-picker" for="brHomilyPicker"><span>'+(data.unit==='chapter'?'Главы послания':'Беседы по книге')+'</span><select id="brHomilyPicker">'+options+'</select></label>'+
  preface+'<section class="com-v"><h4 class="com-lem">'+esc(entry.t)+'</h4>'+(data.derived&&entry.r?'<div class="com-hom-ref">'+esc(entry.r)+'</div>':'')+comParas([0,...stripHomilyNotes(entry.p)])+'</section>'+
  (sources?'<details class="com-pre"><summary>Об издании</summary>'+sources+'</details>':'');
 body.scrollTop=0;
 audioLibrary.commentary(body,lang(),'chrysostom',book,entry.n,null,'unit');
 q('#brComPos').textContent=(index+1)+' / '+data.h.length;
 q('#brComPrev').disabled=index===0;
 q('#brComNext').disabled=index===data.h.length-1;
}
const COM_CONTROLS={
 ru:{smaller:'Уменьшить шрифт',larger:'Увеличить шрифт',prev:'Назад',next:'Вперёд',author:'Автор толкования',search:'Поиск по беседам Златоуста',field:'Искать в беседах этой книги',placeholder:'Поиск по беседам',theophylact:'Феофилакт Болгарский',andrew:'Андрей Кесарийский',chrysostom:'Иоанн Златоуст'},
 en:{smaller:'Decrease text size',larger:'Increase text size',prev:'Back',next:'Forward',author:'Commentary author',search:'Search Chrysostom’s homilies',field:'Search the homilies for this book',placeholder:'Search homilies',theophylact:'Theophylact of Ohrid',andrew:'Andrew of Caesarea',chrysostom:'John Chrysostom'},
 hy:{smaller:'Փոքրացնել տառաչափը',larger:'Մեծացնել տառաչափը',prev:'Հետ',next:'Առաջ',author:'Մեկնության հեղինակ',search:'Որոնել Հովհան Ոսկեբերանի ճառերում',field:'Որոնել այս գրքի ճառերում',placeholder:'Որոնել ճառերում',theophylact:'Թեոփիլակտ Բուլղարացի',andrew:'Անդրեաս Կեսարացի',chrysostom:'Հովհան Ոսկեբերան'},
 de:{smaller:'Schrift verkleinern',larger:'Schrift vergrößern',prev:'Zurück',next:'Weiter',author:'Verfasser der Auslegung',search:'Predigten von Johannes Chrysostomus durchsuchen',field:'Predigten zu diesem Buch durchsuchen',placeholder:'Predigten durchsuchen',theophylact:'Theophylakt von Ohrid',andrew:'Andreas von Caesarea',chrysostom:'Johannes Chrysostomus'}
};
function updateOverlayLabels(){
 const locale=lang(),c=COM_CONTROLS[locale]||COM_CONTROLS.ru,clear=SEARCH_CLEAR_LABEL[locale]||SEARCH_CLEAR_LABEL.en;
 const iconLabels={brComFsM:c.smaller,brComFsP:c.larger,brComPrev:c.prev,brComNext:c.next,
  brComClose:T('close'),brComTop:T('backToTop'),brHx:T('close'),brSearchClose:T('close'),brSearchClear:clear};
 for(const [id,label] of Object.entries(iconLabels)){
  const control=document.getElementById(id);
  control.title=control.ariaLabel=label;
 }
 q('#brComAuthors').ariaLabel=c.author;
 q('#brComSearch').ariaLabel=c.search;
 q('#brComSearchInput').ariaLabel=c.field;
 q('#brComSearchInput').placeholder=c.placeholder;
 const reset=q('#brComSearch button[type="reset"]');
 reset.title=reset.ariaLabel=clear;
 q('#brSearch').ariaLabel=q('#brSearchInput').ariaLabel=T('search');
 q('#brSearchInput').placeholder=T('searchPh');
}
function updateCommentary(dir=0){const k=br.book,locale=lang(),names=BRBN[locale]||BRBN.ru,body=q('#brComBody'),seq=++comSeq,vm=br.comMode!=='chapter',mode=br.mode,chapter=br.chapter;
 const authorKey=comAuthor(k,locale),authors=q('#brComAuthors');
 const missing=authorKey==='chrysostom'&&!CHRYSOSTOM_BOOKS.has(k);
 const catalog=authorKey==='chrysostom'&&CHRYSOSTOM_CATALOGS.has(k);
 const search=q('#brComSearch'),searchBook=authorKey==='chrysostom'&&!missing?k:'';
 if(comSearchBook!==searchBook){clearComSearch();comSearchBook=searchBook}
 search.hidden=!searchBook;
 const phrase=searchBook?q('#brComSearchInput').value.trim():'';
 q('#brComVerse').parentElement.hidden=catalog||missing;
 authors.hidden=!canChooseComAuthor(k,locale);
 const labels=COM_CONTROLS[locale]||COM_CONTROLS.ru;
 q('#brComAuthors [data-com-author="default"]').textContent=k==='rev'?labels.andrew:labels.theophylact;
 q('#brComAuthors [data-com-author="chrysostom"]').textContent=labels.chrysostom;
 qa('#brComAuthors button').forEach(button=>{
  const selected=button.dataset.comAuthor===authorKey;
  button.classList.toggle('on',selected);
  button.setAttribute('aria-pressed',selected);
 });
 q('#brComTitle').textContent=T('commentaryTitle');const bookTitle=comBookTitle(k,locale,names);q('#brComRef').textContent=catalog?bookTitle:`${bookTitle} ${br.chapter}${vm&&br.verse?':'+br.verse:''}`;
 q('#brComChapter').textContent=T('commentaryChapter');q('#brComVerse').textContent=T('commentaryVerse');q('#brComChapter').classList.toggle('on',!vm);q('#brComVerse').classList.toggle('on',vm);
 const foot=q('.br-com-foot');
 if(missing){
  foot.hidden=true;
  body.innerHTML='<div class="com-unavailable"><strong>Толкования Златоуста на эту книгу нет в сборнике</strong><button type="button" class="com-go-default">Открыть доступное толкование</button></div>';
  body.querySelector('.com-go-default').onclick=()=>{selectedComAuthor='default';updateCommentary()};
  body.scrollTop=0;
  return;
 }
 if(!COMBK.includes(k)){foot.hidden=true;body.innerHTML=`<div class="com-empty">${esc(T('noCommentary'))}</div>`;return}
 if(!COMDB[comKey(k,locale,authorKey)])body.innerHTML='<div class="com-skel"><i></i><i></i><i></i><i></i></div>';
 comLoad(k,locale,authorKey).then(d=>{if(seq!==comSeq||mode!==br.mode||chapter!==br.chapter||k!==br.book)return;foot.hidden=phrase.length>=2;if(phrase.length>=2){showChrysSearch(d,k,phrase);return}if(catalog){showHomilyCatalog(d,k,vm);revealChrysHit(k);return}const ch=d.c[br.chapter]||{},vs=comVerses(),cls='com-in'+(dir>0?' fwd':dir<0?' back':'');const author=authorKey==='default'&&locale==='ru'?(COMAUTH_RU[k]||COMAUTH_RU.default):d.a;let h=`<div class="${cls}" lang="${esc(locale)}"><div class="com-auth">${esc(author)}</div><div class="com-translation">${esc(sourceLabel(br.mode))}</div>${locale==='ru'?'':'<div class="com-translation">'+esc(comX('machine',locale))+'</div>'}`;
  
if(vm){const v=br.verse||1,f=comEntry(d,v),row=readLocalRef(br.mode,{b:k,c:+br.chapter,v}),canon=row?localCanonical(br.mode,k,+br.chapter,v):[];
 if(f){const z=f.e[0]||f.s;h+=comGrp(f.c,f.s,z)+`<blockquote class="com-q"><b>${esc(comLocalLabel(f.c,f.s,z))}</b><span>${esc(comVText(f.c,f.s,z))}</span></blockquote>${comParas(f.e)}`}
 else h+=`<blockquote class="com-q"><b>${esc(row?.label||String(v))}</b><span>${esc(row?displayedRefText(refText(br.mode,row)):noRef())}</span></blockquote><div class="com-none">${esc(!canon.length||canon.length>1?noRef():comX('nov'))}</div><button type="button" class="com-go">${esc(comX('all'))}</button>`;
 q('#brComPos').textContent=`${v} / ${vs.length||'—'}`;q('#brComPrev').disabled=adjacentComVerse(vs,v,-1,d)===null;q('#brComNext').disabled=adjacentComVerse(vs,v,1,d)===null}

else{const keys=Object.keys(ch).map(Number).sort((a,b)=>a-b),pre=(d.p||[]).filter((p,i)=>i!==0||p.replace(/^~/,'').trim()!==comX('pre',locale));
   if(br.chapter===1&&pre.length)h+=`<details class="com-pre"><summary>${esc(comX('pre'))}</summary>${comParas([0,...pre])}</details>`;
   h+=comChapterEntries(d).map(({c,s,e})=>{const z=e[0]||s,local=comLocalRefs(c,s,z).find(r=>r.c===+br.chapter&&readLocalRef(br.mode,r));return `<section class="com-v"${local?' data-v="'+local.v+'"':''}><button type="button" class="com-vn"${local?' data-v="'+local.v+'"':' disabled'}>${esc(comLocalLabel(c,s,z))}</button>${comGrp(c,s,z)}<div class="com-qt">${esc(comVText(c,s,z))}</div>${comParas(e)}</section>`}).join('')||`<div class="com-none">${esc(T('noCommentary'))}</div>`;
   q('#brComPos').textContent=`${comX('chap')} ${br.chapter}`;q('#brComPrev').disabled=br.chapter<=1;q('#brComNext').disabled=br.chapter>=chapterCount(B())}
  body.innerHTML=h+'</div>';body.scrollTop=0;
  if(locale==='ru'&&authorKey==='default'){const f=vm?comEntry(d,br.verse||1):null,c=f?f.c:br.chapter;if(!vm||f)audioLibrary.commentary(body,locale,k==='rev'?'andrew-caesarea':'theophylact',k,c,f?f.s:null,null,d.c[c]||null)}
  else if(locale==='ru'&&authorKey==='chrysostom')audioLibrary.commentary(body,locale,'chrysostom',k,br.chapter);
  if(!vm&&br.verse){const t=[...body.querySelectorAll('.com-v')].filter(s=>+s.dataset.v<=br.verse).pop();if(t){t.classList.add('cur');body.scrollTop=Math.max(0,t.offsetTop-12)}}
  if(searchBook)revealChrysHit(k);
 }).catch(()=>{if(seq!==comSeq)return;foot.hidden=true;body.innerHTML=`<div class="com-empty">${esc(comX('err'))}<br><button type="button" class="com-retry">${esc(comX('retry'))}</button></div>`})}
function openCommentary(v=null){if(!q('#brCommentary')?.classList.contains('open'))selectedComAuthor='default';selectedHomilies.delete(br.book);if(v!==null){br.verse=v;br.comMode='verse';focusVerse(v)}else br.comMode='chapter';ensureOverlays();q('#brCommentary').classList.add('open');q('#brCommentary').setAttribute('aria-hidden','false');q('#brScrim').classList.add('on');updateCommentary()}
function closeCommentary(){if(q('#brCommentary')){clearComSearch();q('#brCommentary').classList.remove('open');q('#brCommentary').setAttribute('aria-hidden','true')}if(q('#brSearch')&&!q('#brSearch').classList.contains('open'))q('#brScrim')?.classList.remove('on')}
const SEARCH_CLEAR_LABEL={ru:'Очистить поиск',en:'Clear search',hy:'Մաքրել որոնումը',de:'Suche leeren'};
// On iOS the keyboard can pan and shrink the visual viewport without resizing 100dvh.
const searchViewport=/iPhone|iPad|iPod/.test(navigator.userAgent)||
 (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1) ? window.visualViewport : null;
let searchViewportFrame=0;
function syncSearchViewport(){
 const panel=q('#brSearch.open');
 if(!panel||!searchViewport)return;
 panel.style.setProperty('--search-viewport-top',searchViewport.offsetTop+'px');
 panel.style.setProperty('--search-viewport-height',searchViewport.height+'px');
}
function queueSearchViewport(){
 if(searchViewportFrame||!q('#brSearch.open'))return;
 searchViewportFrame=requestAnimationFrame(()=>{
  searchViewportFrame=0;
  syncSearchViewport();
 });
}
searchViewport?.addEventListener('resize',queueSearchViewport);
searchViewport?.addEventListener('scroll',queueSearchViewport);
let searchCleanupTimer=0;
function openSearch(){
 clearTimeout(searchCleanupTimer);searchCleanupTimer=0;
 ensureOverlays();
 if(q('#brSearch.open')){q('#brSearchInput').focus({preventScroll:true});return}
 closeCommentary();
 const search=q('#brSearch'),input=q('#brSearchInput');
 search.inert=false;
 search.setAttribute('aria-hidden','false');
 search.classList.add('open');
 q('#brScrim').classList.add('on');
 q('#brSearchClear').hidden=true;
 const results=q('#brSearchResults');
 results.innerHTML='';
 results.scrollTop=0;
 input.value='';
 syncSearchViewport();
 search.setAttribute('aria-label',T('search'));
 input.focus({preventScroll:true});
}
function closeSearch(){
 searchGeneration++;
 clearTimeout(searchCleanupTimer);searchCleanupTimer=0;
 const search=q('#brSearch');
 if(search){
  search.classList.remove('open');
  search.inert=true;
  search.setAttribute('aria-hidden','true');
  const results=q('#brSearchResults');
  if(results?.childElementCount)searchCleanupTimer=setTimeout(()=>{
   searchCleanupTimer=0;
   if(!search.classList.contains('open'))results.replaceChildren();
  },260);
 }
 if(!q('#brCommentary.open'))q('#brScrim')?.classList.remove('on');
}
function closeOverlays(){closeSearch();closeCommentary()}
/* Умный поиск: слова в любом порядке, без учёта окончаний, регистра, ё/е, диакритики (ä→a, ß→ss) */
const SW_RE=/[\p{L}\p{N}]+/gu;
const swNorm=s=>String(s).toLocaleLowerCase().replace(/ё/g,'е').replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ʼ|’|՚/g,'');
function swStem(w){const n=w.length,cut=n>=9?3:n>=7?2:n>=5?1:n>=4?1:0;return n-cut>=3?w.slice(0,n-cut):w}
function queryStems(t){return (swNorm(t).match(SW_RE)||[]).map(w=>({w,s:swStem(w)}))}
function smartMatch(text,qs,phrase){
 if(!qs.length)return null;const words=[];let m;SW_RE.lastIndex=0;while((m=SW_RE.exec(text)))words.push({i:m.index,n:swNorm(m[0])});
 let score=0,pos=-1;
 for(const q of qs){let hit=-1,exact=false;for(let k=0;k<words.length;k++){const w=words[k].n;if(w===q.w){hit=k;exact=true;break}if(hit<0&&w.startsWith(q.s))hit=k}if(hit<0)return null;score+=exact?3:1;if(pos<0||words[hit].i<pos)pos=words[hit].i}
 const flat=words.map(x=>x.n).join(' '),ph=qs.map(x=>x.w).join(' ');if(flat.includes(ph))score+=20;if(swNorm(text).includes(swNorm(phrase)))score+=30;
 return {score,pos:Math.max(0,pos)}}
function hlHtml(sn,qs){let out='',last=0,m;SW_RE.lastIndex=0;while((m=SW_RE.exec(sn))){const n=swNorm(m[0]);out+=esc(sn.slice(last,m.index));out+=qs.some(q=>n.startsWith(q.s))?'<mark>'+esc(m[0])+'</mark>':esc(m[0]);last=m.index+m[0].length}return out+esc(sn.slice(last))}
/* ===== Умный поиск (v2): ссылки «Ин 3:16», морфология, опечатки, фразы в кавычках, ранжирование ===== */
const TOK=/[\p{L}\p{N}]+(?:['’ʼ՚][\p{L}]+)*/gu;
const nz=s=>String(s).toLocaleLowerCase().replace(/ё/g,'е').replace(/ß/g,'ss').replace(/եւ/g,'և').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/['’ʼ՚]/g,'');
const toks=s=>(String(s).match(TOK)||[]).map(nz);
const STOP={ru:'и в во на с со к по о об от до за из у не но а же ли бы то что как это он она они его её их был была были есть я ты мы вы мне тебе нам вам',en:'the a an and of to in on at for by with from is was are were be he she it they his her their i you we that this as but not or',de:'der die das und den dem des ein eine einer eines in im zu zum zur von mit auf an für ist war sind waren er sie es ich du wir ihr nicht auch aber als wie so da dass daß',hy:'և եւ է էր են էին ու որ թե այս այն նա նրա իր մի ի է՝ չէ'};
const STOPSET={};for(const k in STOP)STOPSET[k]=new Set(STOP[k].split(' ').map(nz));
const SUF={
ru:/(?:ировать|ывать|ивать|ость|ение|ания|ание|ения|ами|ями|ого|его|ому|ему|ыми|ими|ией|ой|ей|ий|ый|ая|яя|ое|ее|ые|ие|ых|их|ым|им|ом|ем|ую|юю|ов|ев|ам|ям|ах|ях|ою|ею|ешь|ишь|ете|ите|ет|ут|ют|ит|ат|ят|ла|ли|ло|ся|сь|ть|а|я|о|е|и|ы|у|ю|ь|й|л)$/,
en:/(?:ingly|edly|ness|ing|ed|es|ly|s)$/,
de:/(?:ungen|ung|heit|keit|lich|en|er|em|es|st|te|e|n|s|t)$/,
hy:/(?:ներից|ներին|ներով|ների|ներ|երի|ից|ին|ում|ով|ը|ի|ն|ս|դ)$/};
function stemW(w,L,latin){if(w.length<4)return w;if(latin&&L==='hy')return w;const re=SUF[L]||SUF.en;let s=w;for(let i=0;i<2;i++){const t=s.replace(re,'');if(t.length>=3&&t!==s)s=t;else break}return s}
// Fuzzy matching only asks whether the original adjacent-transposition
// distance is within 1 or 2. Cells outside that diagonal band cannot qualify.
// Reuse the three short rows for the entire vocabulary scan (UTF-16 as before).
function withinEdits(a,b,max,rows){
 const m=a.length,n=b.length,miss=max+1,mid=max+1;
 if(Math.abs(m-n)>max)return false;
 let older=rows[0],prev=rows[1],cur=rows[2];
 prev.fill(miss);
 for(let j=0;j<=Math.min(n,max);j++)prev[mid+j]=j;
 for(let i=1;i<=m;i++){
  cur.fill(miss);
  if(i<=max)cur[mid-i]=i;
  const c=a.charCodeAt(i-1),earlier=a.charCodeAt(i-2);
  for(let j=Math.max(1,i-max),end=Math.min(n,i+max);j<=end;j++){
   const d=mid+j-i,x=b.charCodeAt(j-1);
   let v=Math.min(prev[d+1]+1,cur[d-1]+1,prev[d]+(c===x?0:1));
   if(i>1&&j>1&&c===b.charCodeAt(j-2)&&earlier===x)v=Math.min(v,older[d]+1);
   cur[d]=v;
  }
  const reuse=older;older=prev;prev=cur;cur=reuse;
 }
 return prev[mid+n-m]<=max;
}
let searchGeneration=0;
const SIDX={};
const indexJobs=new Map();
const yieldSearch=()=>window.scheduler?.yield?.()??new Promise(resolve=>setTimeout(resolve,0));
function searchIndex(kind,data,L,HL){
 const key=kind+(HL?'/L':'');
 if(SIDX[key])return SIDX[key];
 if(!indexJobs.has(key)){
  indexJobs.set(key,buildIndex(kind,data,L,HL).finally(()=>indexJobs.delete(key)));
 }
 return indexJobs.get(key);
}
async function buildIndex(kind,data,L,HL){const key=kind+(HL?'/L':''),old=SIDX[key];if(old)return old;const verses=[],df=new Map(),stems=new Map();
 const notes=new Set(REF_AUDIT.noteOnlyLocal[kind]||[]),prefixes=REF_AUDIT.optionalEditorialPrefix[kind]||{};
 let deadline=performance.now()+9;
 for(const b of BOOKS){const bd=data[b.k];if(!bd)continue;for(const ch of Object.keys(bd)){
  if(performance.now()>deadline){await yieldSearch();deadline=performance.now()+9}
  const vv=bd[ch];for(const v of Object.keys(vv)){
   const key=refKey(b.k,ch,v);if(notes.has(key))continue;
   const raw=vv[v],prefix=prefixes[key];
   let t=verseSearchText(prefix&&raw.startsWith(prefix)?raw.slice(prefix.length):raw,kind);if(HL)t=String(HyLatin.conv(t));const w=toks(t);verses.push({bk:b.k,ch,v:displayRange(kind,b.k,ch,v)||v,t,w});const seen=new Set(w);seen.forEach(x=>{df.set(x,(df.get(x)||0)+1)})}}}
 for(const w of df.keys()){
  if(stems.size%128===0&&performance.now()>deadline){await yieldSearch();deadline=performance.now()+9}
  stems.set(w,stemW(w,L,HL));
 }
 return SIDX[key]={verses,df,stems,N:verses.length,L,HL,vocab:[...df.keys()]}}
/* расширение слова запроса до слов словаря с весами */
function expand(tok,ix){const m=new Map(),st=stemW(tok,ix.L,ix.HL);let strong=false;
 for(const w of ix.vocab){let wt=0;if(w===tok)wt=3;else{const s2=ix.stems.get(w);if(st.length>=3&&s2===st)wt=2.3;else if(tok.length>=3&&w.length>tok.length&&w.startsWith(tok))wt=1.9;else if(st.length>=4&&s2.length>=4&&(s2.startsWith(st)||st.startsWith(s2)))wt=1.5}if(wt){m.set(w,wt);strong=true}}
 if(!m.has(tok)&&tok.length>=5){
  const mx=tok.length>=9?2:1,rows=Array.from({length:3},()=>new Uint8Array(2*mx+3));
  for(const w of ix.vocab)if(Math.abs(w.length-tok.length)<=mx&&!m.has(w)&&withinEdits(tok,w,mx,rows))m.set(w,1.1);
 }
 return m}
/* ---------- ссылки на стихи ---------- */
const ABBR={gen:'быт бытие gen genesis 1mo 1mose',ex:'исх исход ex exo exodus 2mo 2mose',lev:'лев левит lev leviticus 3mo 3mose',num:'чис числа num numbers 4mo 4mose',deut:'втор deut dt deuteronomy 5mo 5mose',josh:'нав иисусновин josh joshua jos',judg:'суд судей judg judges ri',ruth:'руф руфь ruth rut',
'1sam':'1цар 1сам 1sam 1samuel','2sam':'2цар 2сам 2sam 2samuel','1kgs':'3цар 1kgs 1kings 1kon','2kgs':'4цар 2kgs 2kings 2kon','1chr':'1пар 1par 1chr 1chronicles 1chron','2chr':'2пар 2par 2chr 2chronicles',ezra:'езд ездра ezra esr',neh:'неем неемия neh nehemiah',esth:'есф есфирь esth esther est',job:'иов job hiob ijob',ps:'пс псалом псалтирь psalm psalms ps psa',prov:'притч притчи prov proverbs spr',eccl:'еккл екклесиаст eccl ecclesiastes pred',song:'песн песнь песнейпеснь song sos hld',isa:'ис исаия isa isaiah jes',jer:'иер иеремия jer jeremiah',lam:'плач плачиеремии lam klgl',ezek:'иез иезекииль ezek ezekiel hes',dan:'дан даниил dan daniel',hos:'ос осия hos hosea',joel:'иоил иоиль joel',amos:'ам амос amos',obad:'авд авдий obad obadiah ob',jonah:'ион иона jonah jon',mic:'мих михей mic micah mi',nah:'наум nah nahum na',hab:'авв аввакум hab habakkuk',zeph:'соф софония zeph zephaniah zef',hag:'агг аггей hag haggai',zech:'зах захария zech zechariah sach',mal:'мал малахия mal malachi',
mt:'мф мат матф матфей mt matt matthew',mk:'мк мр мар марк mk mr mark',lk:'лк лук лука lk luke luk',jn:'ин иоан иоанн jn john joh',acts:'деян деяния acts apg ac',jas:'иак иаков jas james jak',
'1pet':'1пет 1петр 1pet 1peter 1petr','2pet':'2пет 2петр 2pet 2peter 2petr','1jn':'1ин 1иоан 1jn 1john 1joh','2jn':'2ин 2иоан 2jn 2john 2joh','3jn':'3ин 3иоан 3jn 3john 3joh',jude:'иуд иуда jude jud',
rom:'рим римлянам rom romans röm',  '1cor':'1кор 1коринфянам 1cor 1corinthians','2cor':'2кор 2коринфянам 2cor 2corinthians',gal:'гал галатам gal galatians',eph:'еф ефесянам eph ephesians',phil:'флп фил филиппийцам phil philippians',col:'кол колоссянам col colossians kol',
'1th':'1фес 1фессалоникийцам 1th 1thess 1thessalonians','2th':'2фес 2фессалоникийцам 2th 2thess 2thessalonians','1tim':'1тим 1тимофею 1tim 1timothy','2tim':'2тим 2тимофею 2tim 2timothy',tit:'тит титу tit titus',phlm:'флм филимону phlm philemon phm',heb:'евр евреям heb hebrews hebr',rev:'откр откровение rev revelation offb apk'};
let ALIAS=null;
function aliasMap(){if(ALIAS)return ALIAS;ALIAS={};const norm=s=>nz(s).replace(/[\s.\-]/g,'');for(const k in ABBR)ABBR[k].split(' ').forEach(a=>{ALIAS[norm(a)]=k});BOOKS.forEach(b=>{ALIAS[norm(b.k)]=ALIAS[norm(b.k)]||b.k});const fullRevelation=norm(REVELATION_FULL_RU);ALIAS[fullRevelation]='rev';ALIAS._names=[[fullRevelation,'rev']];BOOKS.forEach(b=>{for(const L of Object.keys(BRBN)){const n=(BRBN[L]||{})[b.k];if(n){const nn=norm(n);ALIAS[nn]=ALIAS[nn]||b.k;ALIAS._names.push([nn,b.k])}}});return ALIAS}
function resolveBook(s){const A=aliasMap(),n=nz(s).replace(/[\s.\-]/g,'');if(!n)return null;if(A[n]&&n!=='_names')return A[n];if(n.length>=3){const hit=A._names.find(([nn])=>nn.startsWith(n));if(hit)return hit[1]}return null}
function parseRef(raw){
 const m=raw.trim().match(/^((?:[1-5]\s*\.?\s*)?[\p{L}][\p{L}.\s]*?)\s*[.,]?\s*(\d+)(?:\s*[:։.,\s]\s*(\d+)(?:\s*[-–—]\s*(\d+))?)?\s*$/u);
 if(!m)return null;
 const bk=resolveBook(m[1]);
 return bk?{bk,ch:+m[2],v1:m[3]?+m[3]:null,v2:m[4]?+m[4]:(m[3]?+m[3]:null)}:null;
}
function refVerses(data,kind,r){
 const chapter=data[r.bk]?.[r.ch]||{},out=[];
 let foundStart=r.v1===null,foundEnd=foundStart;
 for(const key of Object.keys(chapter)){
  const label=displayRange(kind,r.bk,r.ch,key)||key,nums=String(label).match(/\d+/g);
  if(!nums)continue;
  const a=+nums[0],z=+nums[nums.length-1];
  if(r.v1!==null){
   if(z<r.v1||a>r.v2)continue;
   if(a<=r.v1&&r.v1<=z)foundStart=true;
   if(a<=r.v2&&r.v2<=z)foundEnd=true;
  }
  out.push({v:label,a:parseInt(key,10),t:verseSearchText(chapter[key],kind)});
 }
 return foundStart&&foundEnd?out.sort((x,y)=>x.a-y.a):[];
}
/* ---------- поиск ---------- */
const SRCH_I18N={ru:{found:'Найдено',full:'Совпадают все слова',partial:'Совпадают не все слова',of:'из',words:'слов',none:'Точных совпадений нет — показаны близкие',more:'Показаны первые',ref:'Открыть главу',book:'Книга'},en:{found:'Found',full:'All words match',partial:'Not all words match',of:'of',words:'words',none:'No exact matches — showing close ones',more:'Showing the first',ref:'Open chapter',book:'Book'},hy:{found:'Գտնվել է',full:'Բոլոր բառերը համընկնում են',partial:'Ոչ բոլոր բառերն են համընկնում',of:'՝',words:'բառից',none:'Ճշգրիտ համընկնում չկա․ ցուցադրված են մոտավորները',more:'Ցուցադրված են առաջին',ref:'Բացել գլուխը',book:'Գիրք'},de:{found:'Gefunden',full:'Alle Wörter stimmen überein',partial:'Nicht alle Wörter stimmen überein',of:'von',words:'Wörtern',none:'Keine exakten Treffer — ähnliche werden angezeigt',more:'Angezeigt werden die ersten',ref:'Kapitel öffnen',book:'Buch'}};
function runSearch(raw,ix){const phrases=[];let rest=raw.replace(/["«“„]([^"»”“]+)["»”]/g,(_,p)=>{phrases.push(toks(p));return' '});const L=ix.L,stop=STOPSET[L]||STOPSET.en;let tk=toks(rest);const nonStop=tk.filter(w=>!stop.has(w));const need=nonStop.length?nonStop:tk;const optional=tk.filter(w=>!need.includes(w));
 const groups=need.map(w=>{const m=expand(w,ix);let idf=1;let best=0;m.forEach((wt,x)=>{if(wt>=3)best=ix.df.get(x)||0});const d=best||Math.min(...[...m.keys()].map(x=>ix.df.get(x)||1),1);return {w,m,idf:1+Math.log(1+ix.N/Math.max(1,d))/5}});
 const pgs=phrases.map(p=>p.map(w=>({w,m:new Map([[w,3]])})));
 const hl=new Set();groups.forEach(g=>g.m.forEach((_,x)=>hl.add(x)));phrases.forEach(p=>p.forEach(w=>hl.add(w)));optional.forEach(w=>hl.add(w));
 if(!groups.length&&!phrases.length)return {full:[],part:[],hl};
 const full=[],part=[],n=groups.length,miss=(n>=4?2:n>=2?1:0);
 for(const vs of ix.verses){const w=vs.w;if(!w.length)continue;
  let ok=true;let score=0,hitN=0;const pos=[];
  for(const p of phrases){const L2=p.length;let f=false;for(let i=0;i+L2<=w.length&&!f;i++){f=true;for(let j=0;j<L2;j++)if(w[i+j]!==p[j]){f=false;break}}if(!f){ok=false;break}score+=25}
  if(!ok)continue;
  for(const g of groups){let bw=0,bp=-1;for(let i=0;i<w.length;i++){const x=g.m.get(w[i]);if(x&&x>bw){bw=x;bp=i}}if(bw){hitN++;score+=bw*g.idf;pos.push(bp)}else pos.push(-1)}
  if(hitN<n&&!(n>=2&&hitN>=n-miss&&hitN>=1))continue;
  const got=pos.filter(p=>p>=0);
  if(got.length>1){let adj=0;for(let i=1;i<pos.length;i++)if(pos[i]>=0&&pos[i-1]>=0&&pos[i]===pos[i-1]+1)adj++;score+=adj*2.5;if(adj===n-1&&n>1)score+=8;const span=Math.max(...got)-Math.min(...got);score+=Math.max(0,4-Math.max(0,span-(got.length-1))*.4);let ord=1;for(let i=1;i<got.length;i++)if(got[i]<got[i-1])ord=0;score+=ord*1.2}
  for(const o of optional)if(w.includes(o))score+=.4;
  score-=w.length*.012;
  (hitN===n?full:part).push({vs,score,pos:got.length?Math.min(...got):0,hit:hitN,n});
 }
 return {full,part,hl,miss:n-0}}
function snippetOf(vs,pos){const t=vs.t;let idx=0,c=0;TOK.lastIndex=0;let m,at=0;while((m=TOK.exec(t))){if(c===pos){at=m.index;break}c++}const a0=Math.max(0,at-55),z=Math.min(t.length,at+110);let a=a0;if(a>0){const sp=t.indexOf(' ',a);if(sp>=0&&sp<at)a=sp+1}return (a?'…':'')+t.slice(a,z)+(z<t.length?'…':'')}
function hl2(sn,hl){let out='',last=0,m;TOK.lastIndex=0;while((m=TOK.exec(sn))){out+=esc(sn.slice(last,m.index));out+=hl.has(nz(m[0]))?'<mark>'+esc(m[0])+'</mark>':esc(m[0]);last=m.index+m[0].length}return out+esc(sn.slice(last))}

function showSearchItems(out,items){
 const hits=items.filter(x=>!x.head);
 let i=0;
 out.innerHTML=hits.length?items.map(x=>x.head?x.html:`<button class="br-result${x.part?' part':' full'}" data-ri="${i++}">${x.html}</button>`).join(''):`<div class="br-empty" style="padding:1rem">${esc(T('nothing'))}</div>`;
 qa('#brSearchResults [data-ri]').forEach(btn=>btn.onclick=()=>{const x=hits[+btn.dataset.ri];br.book=x.bk;br.chapter=+x.ch;br.mode=x.kind;br.verse=x.a||1;mount(false);closeSearch();setTimeout(()=>focusVerse(br.verse),100)});
}
function referenceItems(data,kind,ref,names,SI){
 const vs=refVerses(data,kind,ref);if(!vs.length)return [];
 const nm=names[ref.bk]||BRBN.ru[ref.bk],chapterOnly=ref.v1===null;
 const addr=nm+' '+ref.ch+(chapterOnly?'':':'+ref.v1+(ref.v2===ref.v1?'':'–'+ref.v2));
 const items=[{head:true,html:`<div class="br-sect">${esc(addr)}</div>`}];
 for(const x of chapterOnly?vs.slice(0,6):vs){
  items.push({bk:ref.bk,ch:ref.ch,a:x.a,kind,html:`<b>${esc(nm)} ${ref.ch}:${esc(x.v)} · ${esc(sourceLabel(kind))}</b><span>${esc(x.t.length>240?x.t.slice(0,240)+'…':x.t)}</span>`});
 }
 if(chapterOnly&&vs.length>6)items.push({bk:ref.bk,ch:ref.ch,a:vs[0].a,kind,html:`<b>${esc(SI.ref)}: ${esc(nm)} ${ref.ch}</b><span>${vs.length} …</span>`});
 return items;
}
async function doSearch(){
 const generation=++searchGeneration;
 if(!q('#brSearch.open'))return;
 const inp=q('#brSearchInput'),out=q('#brSearchResults');if(!inp||!out)return;
 const raw0=inp.value.trim(),HL=window.HyLatin&&HyLatin.on(),raw=HL?String(HyLatin.conv(raw0)):raw0;
 if(raw.replace(/[^\p{L}\p{N}]/gu,'').length<2){out.innerHTML='';return}
 const Lg=lang(),SI=SRCH_I18N[Lg]||SRCH_I18N.ru,kind=br.mode,data=dataOf(kind),names=BRBN[Lg]||BRBN.ru;
 const current=()=>generation===searchGeneration&&br.mode===kind&&inp.value.trim()===raw0&&!!q('#brSearch.open');
 const ref=parseRef(raw0);
 if(ref){
  const book=BOOKS.find(b=>b.k===ref.bk);
  if(!bookAvailable(book,kind)||ref.ch<1||ref.ch>chapterCount(book,kind)||(ref.v1!==null&&(ref.v1<1||ref.v2<ref.v1))){
   showSearchItems(out,[]);return;
  }
 }
 // A reference is an address in one book, not a text query for the book name and numbers.
 const key=ref?kind+'/'+ref.bk:'',ready=()=>ref?NTBK[key]===true:NTLOADED[kind];
 if(!ready()){
  out.innerHTML='<div class="br-empty">'+esc(NTWAIT[Lg]||NTWAIT.ru)+'</div>';
  await loadBible(kind,ref?.bk);
  if(!current())return;
  if(!ready()){
   showRetry(out,()=>{
    for(const book of ref?[ref.bk]:ntBooks(kind))if(NTBK[kind+'/'+book]?.err)delete NTBK[kind+'/'+book];
    doSearch();
   });
   return;
  }
 }
 if(ref){showSearchItems(out,referenceItems(data,kind,ref,names,SI));return}
 const ix=await searchIndex(kind,data,Lg,!!HL);
 if(!current())return;
 const items=[];
 const bk=resolveBook(raw0);
 if(bk&&nz(raw0).replace(/[\s.]/g,'').length>=3){const bo=BOOKS.find(b=>b.k===bk),nm=names[bk]||BRBN.ru[bk];if(bo&&data[bk])items.push({bk,ch:1,v:'1',a:1,kind,html:`<b>${esc(SI.book)}: ${esc(nm)}</b><span>${chapterCount(bo)} · ${esc(SI.ref)} 1</span>`})}
 const R=runSearch(raw,ix);const cmp=(x,y)=>y.score-x.score;R.full.sort(cmp);R.part.sort(cmp);
 const total=R.full.length;const mk=(x,part)=>{const sn=snippetOf(x.vs,x.pos),nm=names[x.vs.bk]||BRBN.ru[x.vs.bk];const chip=part&&x.n?`<i class="br-chip">${x.hit} ${esc(SI.of)} ${x.n} ${esc(SI.words)}</i>`:'';return {bk:x.vs.bk,ch:x.vs.ch,v:x.vs.v,a:+(String(x.vs.v).match(/\d+/)||[1])[0],kind,part:!!part,html:`<b>${esc(nm)} ${x.vs.ch}:${esc(x.vs.v)} · ${esc(sourceLabel(kind))}${chip}</b><span>${hl2(sn,R.hl)}</span>`}};
 const sect=(cls,label,cnt,sub)=>({head:true,html:`<div class="br-sect ${cls}"><span class="br-sect-i" aria-hidden="true"></span><span class="br-sect-t">${esc(label)}</span><span class="br-sect-n">${cnt}</span></div>${sub?`<div class="br-sect-sub">${esc(sub)}</div>`:''}`});
 if(total){items.push(sect('full',SI.full,total));R.full.slice(0,150).forEach(x=>items.push(mk(x,false)))}
 if(R.part.length&&total<12){const shown=Math.min(R.part.length,40);items.push(sect('part',SI.partial,R.part.length,total?'':SI.none));R.part.slice(0,40).forEach(x=>items.push(mk(x,true)));if(R.part.length>shown)items.push({head:true,html:`<div class="br-sect-sub br-sect-more">${esc(SI.more)} ${shown} ${esc(SI.of)} ${R.part.length}</div>`})}
 showSearchItems(out,items);
}
function hookDockSearch(){const f=q('#bFind');if(f){f.onclick=e=>{e.stopPropagation();openSearch()};f.title=f.ariaLabel=T('search')}}
function mount(scroll=false){ensureOverlays();updateHero();const body=q('#bookBody');if(!body)return;body.innerHTML=shell();
 q('#brReflectionCards').innerHTML=reflections();
 q('#brReflectionCards').onclick=e=>e.target.closest('.br-reflection-cover')?.parentElement.querySelector('dialog').showModal();
 wire();const ready=render();hookDockSearch();ensureRail();buildRail();updateOverlayLabels();
 if(q('#brHist').classList.contains('open'))openHist();
 if(q('#brSearch').classList.contains('open'))doSearch();
 if(q('#hpanel')?.classList.contains('open'))renderLikes();
 if(scroll)toTop();
 return ready}
const HL={history:{ru:'История',en:'History',hy:'Պատմություն',de:'Geschichte'},hit:{ru:'Как Писание пришло на Русь',en:'How the Bible came to England',hy:'Ինչպես է Աստվածաշունչը թարգմանվել հայերեն',de:'Wie die Bibel ins Deutsche kam'}};
const hl=k=>HL[k][lang()]||HL[k].en;
const HIST={"ru":["Для славян Евангелие зазвучало на родном языке в IX веке. Братья Константин (в монашестве Кирилл) и Мефодий из Солуни создали славянскую азбуку и перевели с греческого богослужебные чтения; в 863 году они отправились с этим в Моравию. Так у славян появился первый письменный язык, церковнославянский, а вместе с ним — Писание.","На Русь христианство пришло при князе Владимире в 988 году. Самая древняя датированная русская книга — Остромирово Евангелие, переписанное в Новгороде в 1056–1057 годах для посадника Остромира: красные заглавные буквы, миниатюры евангелистов, золото. Писание здесь читали по рукописям, и каждая была событием.","Первую полную Библию на церковнославянском собрали в Новгороде в 1499 году по приказу архиепископа Геннадия. В 1581 году в Остроге Иван Фёдоров напечатал по заказу князя Константина Острожского первую полную печатную Библию, а в 1751-м вышла Елизаветинская — сверенная с греческим текстом; в храмах её читают до сих пор.","Но церковнославянский с каждым веком становился для русского человека всё менее понятным. В 1812 году при Александре I основали Российское Библейское общество: оно издало Евангелие по-русски, а в 1821 году — весь Новый Завет на русском языке. Спустя пять лет, в 1826-м, общество закрыли, и работа остановилась больше чем на тридцать лет.","Продолжил её Святейший Синод, по настоянию митрополита Московского Филарета (Дроздова). Над Синодальным переводом работали профессора четырёх духовных академий — Петербургской, Московской, Киевской и Казанской. Новый Завет вышел в 1862 году, вся Библия — в 1876-м. На этом тексте выросло несколько поколений русских читателей.","Достоевский получил Новый Завет в январе 1850 года в Тобольске, по дороге на каторгу, от жён декабристов — единственная книга, которую разрешили оставить в остроге. Он не расставался с ней до конца жизни: открывал наугад, перечитывал, делал пометы. В «Преступлении и наказании» Соня читает Раскольникову историю воскрешения Лазаря.","После 1917 года Библия почти исчезла из книжных лавок: десятилетиями её передавали из рук в руки, перепечатывали, привозили из-за границы. Свободно издавать Священное Писание в России стало возможно лишь в самом конце 1980-х — в 1990-х годах. Сегодня оно издаётся открыто и в разных переводах."],"en":["Britain first met the Bible in Latin. When Augustine landed in Kent in 597, the Scriptures he brought were in Latin, and they stayed that way for some seven hundred years. But English was already finding its way in between the lines: about the year 700 the Lindisfarne Gospels were written in Latin, and in the tenth century a priest named Aldred wrote an Old English translation above every line — the oldest Gospels in English.","The scholar Bede, in the monastery at Jarrow, died in 735. His pupil Cuthbert wrote that on his last day Bede was dictating a translation of the Gospel of John into English, saying that he did not want his pupils to read a falsehood after his death.","The first complete English Bible appeared around 1382, the work of the Oxford scholar John Wycliffe and his followers. It was translated from the Latin and copied by hand; more than two hundred of those manuscripts survive. The Church saw danger in an English Bible: in 1409 reading one without permission was forbidden, and in 1428 Wycliffe’s bones were dug up and burned.","William Tyndale decided to translate from the Greek itself. England would not allow it, so he printed his New Testament abroad, in Worms in 1526, and it was smuggled in bales of cloth. The Bishop of London bought copies to burn them. In 1536 Tyndale was strangled and burned at Vilvoorde, near Brussels, with the prayer, as tradition remembers it: “Lord, open the King of England’s eyes.” He had given English phrases such as “the powers that be”, “my brother’s keeper” and “let there be light”.","The king’s eyes did open. In 1535 Miles Coverdale printed the first complete Bible in English, and in 1538 Henry VIII ordered a copy to be set up in every parish church — the Great Bible of 1539, chained to the reading desk so that people could read it aloud to one another. Mary’s reign sent English Protestants into exile, and in Geneva they produced the Bible of 1560, with verse numbers and notes in the margin, which Shakespeare knew and the Pilgrims carried to America.","In 1604 King James I, at Hampton Court, ordered a new translation to replace the competing ones. Forty-seven scholars, in six companies at Westminster, Oxford and Cambridge, built the King James Version of 1611 chiefly on Tyndale’s foundation. For three centuries it was the book read aloud in English churches, and its rhythm entered the language.","Meanwhile the manuscripts kept coming. Codex Alexandrinus, a fifth-century Greek Bible, was given to Charles I in 1627, and in 1933 the British Museum bought Codex Sinaiticus from the Soviet government for £100,000. Both now lie in the British Library. The Revised Version of 1881–85 was the first official reply to what had come to light since 1611."],"hy":["Հայաստանը աշխարհում առաջին պետությունն է, որ քրիստոնեությունը ընդունեց պետական կրոն՝ 301 թվականին, Տրդատ Գ թագավորի և Գրիգոր Լուսավորչի օրոք։ Սակայն հարյուր տարուց ավելի եկեղեցում Սուրբ Գիրքը կարդում էին հունարեն կամ ասորերեն, իսկ թարգմանիչը տեղում բանավոր փոխադրում էր հայերեն։","Այդ բացը լրացրեց Մեսրոպ Մաշտոցը։ Մոտ 405 թվականին Սահակ Պարթև կաթողիկոսի և Վռամշապուհ թագավորի աջակցությամբ նա ստեղծեց հայոց գրերը։ Ավանդության համաձայն՝ նոր այբուբենով գրված առաջին նախադասությունը Սողոմոնի Առակների սկիզբն էր. «Ճանաչել իմաստություն և խրատ, իմանալ խոհեմության խոսքերը»։","Հետո սկսվեց աշխատանքը։ Մաշտոցը և Սահակը իրենց աշակերտներին ուղարկեցին Եդեսիա, Կոստանդնուպոլիս, Աղեքսանդրիա, Աթենք՝ սովորելու հունարեն ու ձեռագրեր ձեռք բերելու։ Երբ 431 թվականին Եփեսոսի ժողովից հետո հունական ճշգրիտ օրինակները հասան Հայաստան, թարգմանությունը ստուգվեց և ավարտվեց։ Մոտ 436 թվականին ամբողջ Աստվածաշունչը արդեն հայերեն էր։ Այդ մարդկանց հայերը կոչում են Սուրբ Թարգմանիչներ և ամեն տարի աշնանը նրանց տոն են անում։","Հայերեն Աստվածաշունչն այնքան կատարյալ էր, որ եվրոպացի գիտնականներն այն անվանեցին «թարգմանությունների թագուհի»։ Գրաբար Աստվածաշունչը հայերը կարդացել են մոտ տասնչորս դար. նրանով են աղոթել, նրանով են սովորել գրել, և հինգերորդ դարի Ոսկե դարից սկսած այն դարձավ հայ գրավոր մշակույթի հիմքը։","Ավետարանը հայերի ամենաշատ արտագրված և զարդարված գիրքն էր. վանքերի գրչատներում ստեղծվել են մանրանկարներով և ոսկով Ավետարաններ։ Երևանի Մատենադարանը, որ կրում է Մաշտոցի անունը, պահում է հազարավոր ձեռագրեր, իսկ Մլքե թագուհու Ավետարանը (862 թ.)՝ հայկական ամենահին թվագրված Ավետարաններից մեկը, պահվում է Վենետիկում՝ Մխիթարյանների մոտ։","Առաջին հայերեն տպագիր Աստվածաշունչը լույս տեսավ Ամստերդամում 1666 թվականին. այն պատրաստել և տպագրել էր Օսկան Երևանցի եպիսկոպոսը։ 1805 թվականին Վենետիկում՝ Սուրբ Ղազար կղզում, Մխիթարյան միաբանները հրատարակեցին Աստվածաշնչի քննական հրատարակությունը՝ Հովհաննես Զոհրապի աշխատությամբ։","Այսօր Աստվածաշունչը կարդում են երկու ձևով՝ գրաբար՝ եկեղեցական ընթերցանության մեջ, և աշխարհաբար՝ տանը։ Թե ինչպես ստեղծվեց ժամանակակից թարգմանությունը, պատմվում է «Թարգմանության մասին» ներդիրում։"],"de":["Die älteste Bibel in einer germanischen Sprache ist nicht deutsch, sondern gotisch. Im 4. Jahrhundert übersetzte Wulfila, Bischof der Goten, die Bibel aus dem Griechischen und erfand dafür eine eigene Schrift. Eine prächtige Abschrift auf purpurnem Pergament, der „Codex argenteus“ (die Silberbibel, 6. Jahrhundert), liegt heute in Uppsala.","Auf Althochdeutsch begegnen uns die Evangelien zuerst in Klöstern. Mönche in Fulda übertrugen um 830 die Evangelienharmonie des Tatian, und um 870 schrieb Otfrid von Weißenburg das Leben Jesu in gereimten deutschen Versen: das „Evangelienbuch“, die erste große gereimte Dichtung in deutscher Sprache.","Dann kam der Buchdruck. 1455 druckte Gutenberg in Mainz die lateinische Bibel, und 1466 brachte Johannes Mentelin in Straßburg die erste gedruckte deutsche Bibel heraus. Vor Luther wurde sie viele Male nachgedruckt; aber sie folgte der lateinischen Vulgata.","Dann kam Martin Luther. Auf der Wartburg, im Winter 1521/22, übersetzte er das Neue Testament in etwa elf Wochen — erstmals nach dem griechischen Text des Erasmus. Das „Septembertestament“ erschien im September 1522; die ganze Bibel folgte 1534, mit Hilfe von Melanchthon und anderen. Sein Grundsatz stand 1530 in seinem „Sendbrief vom Dolmetschen“: man müsse „dem Volk aufs Maul schauen“. Sein Deutsch half, aus den vielen Mundarten eine gemeinsame Schriftsprache zu machen.","Aber Luther blieb nicht der einzige. Schon 1531 erschien in Zürich die Froschauer-Bibel, 1534 in Mainz die katholische Übersetzung von Johann Dietenberger. Das Land, in dem die Reformation begann, wurde auch ein Land vieler Bibeln.","Und eines der ersten Länder der Bibelgesellschaften: 1710 gründete Carl Hildebrand von Canstein in Halle die Cansteinsche Bibelanstalt, die erste Bibelgesellschaft der Welt. Sie druckte die Bibel bewusst billig, damit auch einfache Leute sie kaufen konnten.","Ein deutscher Gelehrter fand auch die vielleicht kostbarste Handschrift: Constantin von Tischendorf aus Leipzig entdeckte 1844 im Katharinenkloster am Sinai die ersten Blätter des Codex Sinaiticus und erwarb 1859 den größten Teil für den Zaren. Die jüngere Geschichte ist ökumenisch: 1980 erschien die katholische Einheitsübersetzung, deren Neues Testament und Psalmen gemeinsam mit evangelischen Fachleuten erarbeitet wurden; 2017, zum 500. Jahrestag der Reformation, die neu durchgesehene Lutherbibel."]};

const IC={book:'<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/>',chap:'<path d="M5 7h14M5 12h14M5 17h9"/>',tr:'<path d="M4 6h8M8 4v2M6 6c0 4 3 7 6 8M11 6c0 3-2 6-6 8M13 20l4-9 4 9M14.5 17h5"/>',find:'<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',hist:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',com:'<path d="M5 5h14v10h-8l-4 4v-4H5z"/>'};
function fire(s,v){const e=q(s);e.value=v;e.dispatchEvent(new Event('change'))}
function closePop(){const p=q('#brPop');if(p){p.classList.remove('open');p.removeAttribute('aria-busy')}}
function openHist(){q('#brHb').innerHTML='<div class="bh-orn">✦</div><h3 id="brHistTitle">'+esc(hl('hit'))+'</h3>'+(HIST[lang()]||HIST.ru).map((t,i)=>`<p style="--i:${i}">${t}</p>`).join('');q('#brHist').classList.add('open')}
function closeHist(){const h=q('#brHist');h&&h.classList.remove('open')}
function ensureRail(){if(q('#brRail'))return;
document.body.insertAdjacentHTML('beforeend','<div id="brRailVeil" aria-hidden="true"></div><nav id="brRail" class="ui"><button id="brRt" type="button" aria-label="Menu" aria-controls="brRb" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></button><div id="brRb"></div></nav><div id="brPop" class="ui" inert></div><div id="brHist" role="dialog" aria-modal="true" aria-labelledby="brHistTitle" inert><div class="bh-card"><button data-ui-dismiss class="br-search-close" id="brHx" type="button"><span class="ui-dismiss-fallback" aria-hidden="true">×</span></button><div id="brHb"></div></div></div>');
for(const event of ['pointerdown','wheel','keydown']){
 q('#brPop').addEventListener(event,stopNavScroll,{passive:true,capture:true});
}
new MutationObserver(fitTitle).observe(q("#brRail"),{attributes:true,attributeFilter:["class"]});
q('#brRt').onclick=e=>{e.stopPropagation();const R=q('#brRail');R.classList.toggle('open');if(!R.classList.contains('open'))closePop()};
q('#brHx').onclick=closeHist;q('#brHist').onclick=e=>{if(e.target.id==='brHist')closeHist()};
document.addEventListener('click',e=>{if(e.target.closest('#brRail,#brPop'))return;closePop();q('#brRail').classList.remove('open')})}
window.__planAPI={
 mode:()=>br.mode,
 localModes:()=>modeOptions().map(([mode])=>mode),
 translations:()=>Object.keys(CMPLANG).map(mode=>({mode,label:cmpName(mode)})),
 translationLabel:sourceLabel,
 books:mode=>BOOKS.filter(b=>mode?bookAvailable(b,mode):!b.ot)
  .map(b=>({k:b.k,group:b.group,n:chapterCount(b,mode||'cass')})),
 name:k=>(BRBN[lang()]||BRBN.ru)[k]||BRBN.ru[k]||k,
 go:(b,c,mode)=>{
  br.book=b;br.chapter=+c;br.verse=null;
  if(mode&&CMPLANG[mode]){
   br.mode=mode;
   if(CMPLANG[mode]!==lang()){
    state.set('lang',CMPLANG[mode]);originalI18n();mount(true);return;
   }
  }
  render();toTop();
 }
};
let zenAt=0;
function zenOn(){document.body.classList.add('zen');zenAt=Date.now();try{const s=getSelection();s&&s.removeAllRanges()}catch(e){}}
function zenOff(){document.body.classList.remove('zen')}
/* Режим чтения: выключается тройным касанием в любой области экрана (кроме кнопок и полей ввода).
   Одиночные касания ничего не закрывают, поэтому толкования, номера стихов и т.д. работают как обычно. */
(function(){let n=0,lt=0,lx=0,ly=0,dn=null,swallow=0;
const SKIP='button,a,input,select,textarea,label,[role="button"]';
document.addEventListener('pointerdown',e=>{if(!document.body.classList.contains('zen')){n=0;dn=null;return}dn={x:e.clientX,y:e.clientY,t:Date.now(),id:e.pointerId}},{capture:true,passive:true});
document.addEventListener('pointerup',e=>{if(!document.body.classList.contains('zen')||!dn||dn.id!==e.pointerId)return;const d=dn;dn=null;
 if(Date.now()-zenAt<400)return;
 if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>12||Date.now()-d.t>500){n=0;return}
 if(e.target.closest&&e.target.closest(SKIP)){n=0;return}
 const now=Date.now();if(n&&now-lt<450&&Math.hypot(e.clientX-lx,e.clientY-ly)<48)n++;else n=1;
 lt=now;lx=e.clientX;ly=e.clientY;
 if(n>=3){n=0;swallow=now;zenOff();try{navigator.vibrate&&navigator.vibrate(10)}catch(x){}}},{capture:true,passive:true});
document.addEventListener('click',e=>{if(Date.now()-swallow<500&&e.isTrusted){e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('scroll',()=>{n=0},{passive:true,capture:true})})();
// A single Back/Escape dismisses the reader sheet, not the reading mode below it.
// Check both live sheets and the consumed event: handlers may run in either order.
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||e.defaultPrevented||e.isComposing||!document.body.classList.contains('zen'))return;
 if(q('dialog[open],#modal.open,#brCommentary.open,#brSearch.open'))return;
 e.preventDefault();zenOff();
});
// The bound modal is created only on demand. Back traverses life → shelf → Bible.
const saintKey='vaheSaintsFolio', saintRoute=()=>history.state?.[saintKey];
let saintShell, saintBody, saintTitle, saintBack, saintOrigin, saintPending, saintTicket=0, saintRetry=0;
function saintVisit(r){
 if(lang()!=='ru')return;
 history.pushState({...history.state,[saintKey]:r},'');saintPaint()
}
function saintLaunch(trigger){if(lang()!=='ru'||saintRoute())return;saintOrigin=trigger;saintVisit({view:'shelf',id:'mary'})}
function saintPaint(){
 const r=saintRoute(),ticket=++saintTicket;
 if(!r||lang()!=='ru'){
  if(saintShell?.open){saintShell.close();saintBody.replaceChildren();const target=[saintOrigin,q('#mbMore'),q('#brRt')].find(n=>n?.getClientRects().length);target?.focus({preventScroll:true})}
  return
 }
 if(!saintShell){
  saintShell=document.createElement('dialog');saintShell.id='vaheSaintsFolio';saintShell.lang='ru';saintShell.setAttribute('aria-labelledby','saintFolioTitle');
  const bar=document.createElement('header');bar.className='vp-bar';
  saintTitle=document.createElement('h2');saintTitle.id='saintFolioTitle';
  saintBack=document.createElement('button');saintBack.type='button';saintBack.className='vp-close';saintBack.onclick=()=>history.back();bar.append(saintTitle,saintBack);
  saintBody=document.createElement('div');saintBody.className='vp-scroll';saintBody.setAttribute('role','region');saintBody.setAttribute('aria-label','Содержимое раздела «Святые»');saintBody.tabIndex=0;
  saintShell.addEventListener('cancel',e=>{e.preventDefault();history.back()});saintShell.append(bar,saintBody);document.body.append(saintShell);
  new MutationObserver(()=>{if(saintRoute()&&lang()!=='ru'){const n=saintRoute().view==='life'?2:1;saintPaint();history.go(-n)}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 }
 const style=document.getElementById('saintFolioStyle');if(!style){const l=document.createElement('link');l.rel='stylesheet';l.id='saintFolioStyle';l.href='assets/saints/folio-v2/reader.css';l.onerror=()=>l.remove();document.head.append(l)}
 saintShell.dataset.theme=['ice','warm-parchment'].includes(document.documentElement.dataset.theme)?'day':'night';
 saintShell.dataset.saint=r.id;
 saintTitle.textContent=r.view==='life'?(({mary:'Мария Египетская',george:'Георгий Победоносец',mark:'Марк Евангелист'}[r.id]||'Житие')):'Лик и слово';saintBack.textContent=r.view==='life'?'К святым':'Закрыть';
 if(!saintShell.open)saintShell.showModal();saintBack.focus({preventScroll:true});
 const msg=document.createElement('p');msg.setAttribute('role','status');msg.textContent='Открывается раздел «Святые»…';saintBody.replaceChildren(msg);
 const live=()=>ticket===saintTicket&&saintShell.open&&lang()==='ru';
 const failure=()=>{if(!live())return;++saintTicket;msg.textContent=navigator.onLine?'Не удалось открыть раздел. Чтение Библии сохранено.':'Без сети этот раздел ещё недоступен. Чтение Библии сохранено.';const retry=document.createElement('button');retry.type='button';retry.textContent='Повторить';retry.onclick=saintPaint;saintBody.replaceChildren(msg,retry);retry.focus({preventScroll:true})};
 let timer;
 saintPending??=import(new URL('assets/saints/folio-v2/reader.mjs',document.baseURI).href+(saintRetry?'?retry='+saintRetry:'')).catch(e=>{saintPending=null;saintRetry++;throw e});
 Promise.race([saintPending.then(m=>m.render({r,body:saintBody,dialog:saintShell,live,visit:saintVisit,select(id){history.replaceState({...history.state,[saintKey]:{view:'shelf',id}},'');saintPaint()}})),new Promise((_,bad)=>{timer=setTimeout(()=>bad(Error('timeout')),15000)})]).catch(failure).finally(()=>clearTimeout(timer))
}
addEventListener('popstate',()=>{if(saintRoute()||saintShell?.open)saintPaint()});
if(saintRoute())addEventListener('load',saintPaint,{once:true});
function buildRail(){const b=q('#brRb');if(!b)return;{const t=q('#brRt');if(t)t.setAttribute('aria-label',tr('a_menu'))}const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ZL={ru:'Чтение',en:'Reading',hy:'Ընթերցում',de:'Lesen'};const it=[['nav',svg(IC.book),NV('go')],...(modeOptions().length>1?[['mode',svg(IC.tr),T('translation')]]:[]),['cmp',svg('<rect x="3" y="4" width="8" height="16" rx="1.6"/><rect x="13" y="4" width="8" height="16" rx="1.6"/>'),CL('btn')],['find',svg(IC.find),T('search')],['hist',svg(IC.hist),hl('history')],['zen',svg('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),ZL[lang()]||ZL.en],...(lang()==='ru'?[['atlas',svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>'),'Атлас главы']]:[])];
if(lang()==='ru')it.push(['saints',svg(IC.book),'Святые']);
b.innerHTML='<div id="brRpos"></div>'+it.map(([a,i,l])=>`<button type="button" class="br-rb" data-a="${a}">${i}<span>${esc(l)}</span></button>`).join('');
b.querySelector('[data-a="saints"]')?.setAttribute('aria-haspopup','dialog');
b.onclick=e=>{const x=e.target.closest('[data-a]');if(!x)return;e.stopPropagation();rail(x.dataset.a)};railSync();cmpRail();actSync();syncChapterControls();const pp=q('#brPop');if(pp&&!pp._ao){pp._ao=1;new MutationObserver(actSync).observe(pp,{attributes:true,attributeFilter:['class','data-k']})}}
function actSync(){const p=q('#brPop'),k=p&&p.classList.contains('open')?p.dataset.k:'';document.querySelectorAll('#brRb .br-rb').forEach(b=>b.classList.toggle('act',!!k&&b.dataset.a===k))}
function rail(a){const R=q('#brRail');
if(a==='saints'){closePop();R.classList.remove('open');saintLaunch([q('#mbMore'),q('#brRt')].find(n=>n?.getClientRects().length));return}
if(a==='atlas'){closePop();R.classList.remove('open');window.__showParallels?.(br.book,br.chapter,Array.from(q('#brReader').querySelectorAll('.br-vnum[data-v]'),e=>+e.dataset.v),(BRBN[lang()]||BRBN.ru)[br.book]+' '+br.chapter,2);return}
if(a==='zen'){closePop();R.classList.remove('open');zenOn();return}
if(a==='notes'){closePop();R.classList.remove('open');const d=document.getElementById('dock');if(d&&!d.classList.contains('open'))document.getElementById('dt').click();document.getElementById('bNotes').click();return}
if(a==='find'||a==='hist'){closePop();R.classList.remove('open');a==='find'?openSearch():openHist();return}
popToggle(a)}
/* Единая вкладка «Перейти»: книга → глава → стих одним потоком (как в мобильных читалках) */
const NVL={go:{ru:'Книги',en:'Books',hy:'Գրքեր',de:'Bücher'},verse:{ru:'Стих',en:'Verse',hy:'Համար',de:'Vers'},all:{ru:'Вся глава',en:'Whole chapter',hy:'Ամբողջ գլուխը',de:'Ganzes Kapitel'}};
const NV=k=>NVL[k][lang()]||NVL[k].en;
let nav={step:'book',book:'mt',ch:1,vs:[]};
const reducedNav=matchMedia('(prefers-reduced-motion: reduce)');
let navFrame=0,navResize;
function stopNavScroll(){
 cancelAnimationFrame(navFrame);
 navFrame=0;
}
function positionNav(panel,step,animate){
 stopNavScroll();
 const selected=step.querySelector('.on');
 const height=panel.clientHeight;
 const center=selected ? selected.getBoundingClientRect().top-panel.getBoundingClientRect().top+panel.scrollTop+selected.offsetHeight/2 : 0;
 const target=Math.max(0,Math.min(panel.scrollHeight-height,center-height/2));
 // Limit travel on long lists so the reader can follow the last few rows.
 const distance=animate ? Math.min(target,height*.9) : 0;
 panel.scrollTop=target-distance;
 if(distance>1){
  const start=performance.now();
  function advance(now){
   if(!panel.classList.contains('open')||!step.isConnected||!selected.isConnected)return;
   const progress=Math.max(0,Math.min(1,(now-start)/800));
   // Start with a little velocity so the list responds as it opens, then ease to a stop.
   const initialSpeed=.35;
   const eased=progress*progress*(3-2*progress)+initialSpeed*progress*(1-progress)**2;
   panel.scrollTop=target-distance*(1-eased);
   navFrame=progress<1 ? requestAnimationFrame(advance) : 0;
  }
  navFrame=requestAnimationFrame(advance);
 }
 window.__fadePop?.(panel);
}
function showNavStep(panel,html,dir){
 const animate=!reducedNav.matches&&!document.body.classList.contains('calm');
 const previousHeight=dir ? panel.offsetHeight : 0;
 navResize?.cancel();
 panel.innerHTML=html;
 const step=panel.querySelector('.nv-step');
 positionNav(panel,step,animate&&!dir);
 if(!animate)return;
 const easing='cubic-bezier(.2,.75,.25,1)';
 if(dir){
  const height=panel.offsetHeight;
  if(height!==previousHeight){
   navResize=panel.animate([{height:previousHeight+'px'},{height:height+'px'}],{duration:240,easing});
  }
 }
 for(const layer of panel.children){
  layer.animate([
   {opacity:0,transform:'translateX('+dir*18+'px)'},
   {opacity:1,transform:'translateX(0)'}
  ],{duration:dir?270:180,easing});
 }
}
const navLive=()=>{const p=q('#brPop');return p&&p.dataset.k==='nav'&&p.classList.contains('open')};
function navVerses(book,ch){const d=dataOf(br.mode)[book],c=d&&d[ch];return c?Object.keys(c).map(Number).filter(Number.isFinite).sort((a,b)=>a-b):[]}
function navGo(book,ch,v){br.book=book;br.chapter=ch;br.verse=v||null;closePop();q('#brRail').classList.remove('open');render();if(!v)toTop()}
function navPickCh(c){const p=q('#brPop');nav.ch=c;
 if(!bookReady(br.mode,nav.book)){
  const pending=nav,book=nav.book,mode=br.mode;
  const current=()=>navLive()&&nav===pending&&nav.book===book&&nav.ch===c&&br.mode===mode;
  // Keep the chapter choices available while the book loads.
  p.setAttribute('aria-busy','true');
  loadBible(mode,book).then(()=>{
   if(current()){p.removeAttribute('aria-busy');navPickCh(c)}
  });
  return
 }
 nav.vs=navVerses(nav.book,c);if(!nav.vs.length){navGo(nav.book,c,0);return}
 nav.step='v';navDraw(1)}
function navOpen(){const p=q('#brPop');nav={step:'book',book:br.book,ch:br.chapter,vs:[]};
 p.onclick=e=>{const x=e.target.closest('button');if(!x)return;e.stopPropagation();const d=x.dataset;
  if(d.nvs){nav={...nav,step:d.nvs};navDraw(-1)}
  else if(d.nb){nav.book=d.nb;if(chapterCount(BOOKS.find(b=>b.k===d.nb)||B())===1)navPickCh(1);else{nav.step='ch';navDraw(1)}}
  else if(d.nc)navPickCh(+d.nc);
  else if(d.nv)navGo(nav.book,nav.ch,+d.nv);
  else if(d.all)navGo(nav.book,nav.ch,0)};
 p.classList.add('open');navDraw(0)}
function navDraw(dir){const p=q('#brPop'),names=BRBN[lang()]||BRBN.ru,nm=k=>names[k]||BRBN.ru[k]||k,bo=BOOKS.find(b=>b.k===nav.book)||B(),single=chapterCount(bo)===1;if(nav.step!=='book'&&!bookReady(br.mode,nav.book))loadBible(br.mode,nav.book);
 p.removeAttribute('aria-busy');
 const crumb=(s,t)=>`<button type="button" class="nv-c" data-nvs="${s}">${esc(t)}</button><i>›</i>`,here=t=>`<span class="nv-c on">${esc(t)}</span>`;
 let cr='',body='';
 if(nav.step==='book'){cr=here(T('book'));
  for(const g of GROUPS){const arr=BOOKS.filter(b=>b.group===g&&bookOk(b));if(!arr.length)continue;body+=`<h5>${esc(T(g))}</h5><div class="bp-list">`+arr.map(b=>`<button type="button" class="bp-i${b.k===br.book?' on':''}" data-nb="${b.k}">${esc(lang()==='ru'&&b.k==='rev'?REVELATION_FULL_RU:nm(b.k))}</button>`).join('')+'</div>'}}
 else if(nav.step==='ch'){cr=crumb('book',nm(nav.book))+here(T('chapter'));
  body='<div class="bp-grid">'+Array.from({length:chapterCount(bo)},(_,i)=>`<button type="button" class="bp-n${nav.book===br.book&&i+1===br.chapter?' on':''}" data-nc="${i+1}">${i+1}</button>`).join('')+'</div>'}
 else{cr=crumb('book',nm(nav.book))+(single?'':crumb('ch',nm(nav.book).length>14?nav.ch:T('chapter')+' '+nav.ch))+here(NV('verse'));
  body=`<button type="button" class="nv-all" data-all="1">${esc(NV('all'))}${single?'':' '+nav.ch}</button><div class="bp-grid nv-v">`+nav.vs.map(v=>`<button type="button" class="bp-n${nav.book===br.book&&nav.ch===br.chapter&&v===br.verse?' on':''}" data-nv="${v}">${esc(displayRange(br.mode,nav.book,nav.ch,v)||v)}</button>`).join('')+'</div>'}
 const header=nav.step==='book'?'':`<div class="nv-top">${cr}</div>`;
 showNavStep(p,header+`<div class="nv-step">${body}</div>`,dir);
 if(dir)p.querySelector('.nv-step button.on,.nv-step button')?.focus({preventScroll:true});
}
function popToggle(k){const p=q('#brPop');if(p.classList.contains('open')&&p.dataset.k===k){closePop();return}
navResize?.cancel();
p.removeAttribute('aria-busy');p.dataset.k=k;if(k==='nav'){navOpen();return}const names=BRBN[lang()]||BRBN.ru;let h='';
if(k==='book'){for(const g of GROUPS)if(BOOKS.some(b=>b.group===g&&bookOk(b)))h+=`<h5>${esc(T(g))}</h5><div class="bp-list">`+BOOKS.filter(b=>b.group===g&&bookOk(b)).map(b=>`<button type="button" class="bp-i${b.k===br.book?' on':''}" data-b="${b.k}">${esc(names[b.k]||BRBN.ru[b.k])}</button>`).join('')+'</div>'}
else if(k==='chap'){h=`<h5>${esc(names[br.book]||BRBN.ru[br.book])}</h5><div class="bp-grid">`+Array.from({length:chapterCount(B())},(_,i)=>`<button type="button" class="bp-n${i+1===br.chapter?' on':''}" data-c="${i+1}">${i+1}</button>`).join('')+'</div>'}
else if(k==='cmp')h=cmpPop();
else h=`<h5>${esc(T('translation'))}</h5><div class="bp-list">`+modeOptions().map(([m])=>`<button type="button" class="bp-i${br.mode===m?' on':''}" data-m="${m}">${esc(modeLabel(m))}</button>`).join('')+`</div>`;
p.innerHTML=h;p.classList.add('open');
p.onclick=e=>{const x=e.target.closest('button');if(!x)return;e.stopPropagation();if(x.dataset.x){cmpAct(x.dataset.x,x.dataset.v);p.innerHTML=cmpPop();
 const replacement=[...p.querySelectorAll('[data-x]')].find(y=>y.dataset.x===x.dataset.x&&y.dataset.v===x.dataset.v);
 (replacement||p.querySelector('button'))?.focus({preventScroll:true});return}
if(x.dataset.b)fire('#brBook',x.dataset.b);else if(x.dataset.c)fire('#brChapter',x.dataset.c);else if(x.dataset.m)q('#brModes [data-mode="'+x.dataset.m+'"]').click();
closePop();q('#brRail').classList.remove('open')};
positionNav(p,p,!reducedNav.matches&&!document.body.classList.contains('calm'))}
function railSync(){const p=q('#brRpos');if(!p)return;const n=(BRBN[lang()]||BRBN.ru)[br.book]||'';p.innerHTML=`<b>${br.chapter}</b><small>${esc(n)}</small>`;const r=q('#brReader');if(r){r.classList.remove('swap');void r.offsetWidth;r.classList.add('swap')}shareBtns()}
function shareBtns(){const sl={ru:'Поделиться',en:'Share',hy:'Կիսվել',de:'Teilen'}[lang()]||'Share';
qa('#brReader .br-verse').forEach(a=>{const n=a.querySelector('.br-vnum'),t=a.querySelector('.br-vtext');if(n&&t)addShare(a,n.textContent.trim(),displayedVerse(t),a.querySelector('.br-src'),sl)});
qa('#brReader .br-cassv').forEach(p=>{const b=p.querySelector('b');if(b)addShare(p,b.textContent.trim(),p.textContent.slice(b.textContent.length),null,sl)});try{window.__markNotes&&window.__markNotes()}catch(e){}}
function addShare(el,ref,text,src,label){if(el.querySelector('.br-share'))return;const b=document.createElement('button');b.type='button';b.className='br-share';b.title=label;b.setAttribute('aria-label',label);
b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/></svg>';
b.onclick=e=>{e.stopPropagation();shareVerse(ref,text.trim(),src?src.textContent.trim():T('cass'))};el.append(b)}
async function shareVerse(ref,text,src){try{await document.fonts.load('400 48px "Optima Local"')}catch(e){}const cs=getComputedStyle(document.documentElement),g=k=>cs.getPropertyValue(k).trim(),bg=g('--bg')||'#4a4c50',fg=g('--fg')||'#eee',ac=g('--head')||g('--accent')||'#969aa0',dim=g('--dim')||'#aaa';
const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
x.fillStyle=bg;x.fillRect(0,0,W,H);const gr=x.createRadialGradient(W/2,H*.38,40,W/2,H*.38,H*.75);gr.addColorStop(0,ac);gr.addColorStop(1,'rgba(0,0,0,0)');x.globalAlpha=.16;x.fillStyle=gr;x.fillRect(0,0,W,H);x.globalAlpha=1;
x.fillStyle=ac;x.fillRect(W/2-4,70,8,110);x.fillRect(W/2-22,86,44,6);x.fillRect(W/2-34,112,68,8);x.save();x.translate(W/2,166);x.rotate(.2);x.fillRect(-22,-3,44,7);x.restore();
const F="'Optima Local','Lora',Georgia,serif",wrap=(t,sz)=>{x.font=`400 ${sz}px ${F}`;const w=t.split(/\s+/),L=[];let l='';for(const a of w){const m=l?l+' '+a:a;if(x.measureText(m).width>840&&l){L.push(l);l=a}else l=m}L.push(l);return L};
const q='«'+text+'»';let sz=68,L=wrap(q,sz);while(sz>32&&L.length*sz*1.42>780){sz-=2;L=wrap(q,sz)}
const mx=Math.floor(780/(sz*1.42));if(L.length>mx){L=L.slice(0,mx);L[mx-1]=L[mx-1].replace(/[\s,.;:]*$/,'')+'…»'}
x.font=`400 ${sz}px ${F}`;x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const h=L.length*sz*1.42,y0=620-h/2+sz*.71;L.forEach((l,i)=>x.fillText(l,W/2,y0+i*sz*1.42));
const nm=(BRBN[lang()]||BRBN.ru)[br.book]||'';x.fillStyle=ac;x.font="700 40px Manrope,'Segoe UI',sans-serif";x.fillText(`${nm} ${br.chapter}:${ref}`,W/2,1085);
x.fillStyle=dim;x.font="500 28px Manrope,'Segoe UI',sans-serif";x.fillText(src,W/2,1140);x.fillText(T('title'),W/2,1260);
const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob)return;const fn=`verse-${br.book}-${br.chapter}-${String(ref).replace(/\D+/g,'_')}.png`,file=new File([blob],fn,{type:'image/png'});
if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:`${nm} ${br.chapter}:${ref}`});return}catch(e){if(e&&e.name==='AbortError')return}}
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
window.__shareVerse=shareVerse;
window.__verseInfo=a=>{if(!q('#brReader')?.contains(a))return null;const v=a.id.slice(4),n=a.querySelector('.br-vnum'),t=a.querySelector('.br-vtext'),nm=(BRBN[lang()]||BRBN.ru)[br.book]||'';return{mode:br.mode,k:br.book+'.'+br.chapter+'.'+v,ref:`${nm} ${br.chapter}:${n?n.textContent.trim():v}`,text:displayedVerse(t||a).trim()}};
window.__bookNames=()=>BRBN[lang()]||BRBN.ru;
/* Active translation bridge. Atlas/parallel keys remain Synodal; explicit
   exceptions are generated from reviewed edition data, not verse counts. */
const REF_MISSING={ru:'В выбранном переводе нет этого места или соответствие не проверено.',en:'This passage is unavailable or its correspondence is unverified in the selected translation.',hy:'Այս հատվածը բացակայում է ընտրված թարգմանության մեջ կամ համապատասխանությունը ստուգված չէ։',de:'Diese Stelle fehlt in der gewählten Übersetzung oder ihre Entsprechung ist nicht geprüft.'};
const REF_CANON={ru:'синодальная ссылка',en:'Synodal reference',hy:'Սինոդալ համարակալում',de:'Synodale Referenz'};
const noRef=()=>REF_MISSING[lang()]||REF_MISSING.en;
window.__referenceUnavailable=noRef;
window.__activeTranslation=()=>br.mode;
const refKey=(b,c,v)=>b+'.'+c+'.'+v;
const unpackRef=k=>{const [b,c,v]=k.split('.');return {b,c:+c,v:+v}};
const REF_AUDIT={"canonicalToLocal":{"syn":{},"cass":{"rom.14.24":["rom.16.25"],"rom.14.25":["rom.16.26"],"rom.14.26":["rom.16.27"],"2cor.11.32":["2cor.11.32","2cor.11.33"],"phil.1.16":["phil.1.17"],"phil.1.17":["phil.1.16"],"rev.20.7":["rev.20.7","rev.20.8"],"rev.20.8":["rev.20.9"],"rev.20.9":["rev.20.9"],"rev.13.1":["rev.12.18","rev.13.1"],"rev.20.5":["rev.20.5","rev.20.6"],"rev.20.6":["rev.20.5","rev.20.6"],"mt.21.28":null,"mt.21.29":null,"mt.21.30":null,"mt.21.31":null,"mk.7.16":null,"mk.9.44":null,"mk.9.46":null,"mk.11.26":null,"mk.15.28":null,"rom.16.24":null,"lk.17.36":null,"acts.24.7":null,"acts.28.29":null,"mt.17.21":null,"mt.18.11":null,"mt.23.14":null},"rbo":{"rom.14.24":["rom.16.25"],"rom.14.25":["rom.16.26"],"rom.14.26":["rom.16.27"],"2cor.11.32":["2cor.11.32","2cor.11.33"],"phil.1.16":["phil.1.17"],"phil.1.17":["phil.1.16"],"rev.20.7":["rev.20.7","rev.20.8"],"rev.20.8":["rev.20.9"],"rev.20.9":["rev.20.9"],"rev.13.1":["rev.12.18","rev.13.1"],"mt.1.1":["mt.1.1"],"mt.1.2":["mt.1.1"],"mt.1.3":["mt.1.1"],"mt.1.4":["mt.1.1"],"mt.1.5":["mt.1.1"],"mt.1.6":["mt.1.1","mt.1.6"],"mt.1.7":["mt.1.6"],"mt.1.8":["mt.1.6"],"mt.1.9":["mt.1.6"],"mt.1.10":["mt.1.6"],"mt.1.11":["mt.1.6"],"mt.1.12":["mt.1.12"],"mt.1.13":["mt.1.12"],"mt.1.14":["mt.1.12"],"mt.1.15":["mt.1.12"],"mt.1.16":["mt.1.12"],"mk.3.14":["mk.3.14"],"mk.3.15":["mk.3.14"],"mk.3.16":["mk.3.14"],"lk.5.9":["lk.5.9"],"lk.5.10":["lk.5.9"],"lk.23.50":["lk.23.50"],"lk.23.51":["lk.23.50"],"acts.5.12":["acts.5.12"],"acts.5.13":["acts.5.12"],"acts.5.14":["acts.5.12"],"acts.5.15":["acts.5.12"],"2cor.8.3":["2cor.8.3"],"2cor.8.4":["2cor.8.3"],"eph.3.6":["eph.3.6"],"eph.3.7":["eph.3.6"],"phil.1.3":["phil.1.3"],"phil.1.4":["phil.1.3"],"tit.1.1":["tit.1.1"],"tit.1.2":["tit.1.1"],"tit.1.3":["tit.1.1"],"tit.1.4":["tit.1.1"],"jas.1.7":["jas.1.7"],"jas.1.8":["jas.1.7"],"gen.18.2":["gen.18.2"],"gen.18.3":["gen.18.2"],"gen.19.1":["gen.19.1"],"gen.19.2":["gen.19.1"],"gen.23.5":["gen.23.5"],"gen.23.6":["gen.23.5"],"gen.23.17":["gen.23.17"],"gen.23.18":["gen.23.17"],"gen.24.2":["gen.24.2"],"gen.24.3":["gen.24.2"],"gen.24.26":["gen.24.26"],"gen.24.27":["gen.24.26"],"gen.24.29":["gen.24.29"],"gen.24.30":["gen.24.29"],"gen.26.2":["gen.26.2"],"gen.26.3":["gen.26.2"],"gen.38.3":["gen.38.3"],"gen.38.4":["gen.38.3"],"gen.40.7":["gen.40.7"],"gen.40.8":["gen.40.7"],"ex.10.4":["ex.10.4"],"ex.10.5":["ex.10.4"],"num.16.1":["num.16.1"],"num.16.2":["num.16.1"],"num.16.4":["num.16.4"],"num.16.5":["num.16.4"],"num.32.24":["num.32.24"],"num.32.25":["num.32.24"],"num.34.4":["num.34.4"],"num.34.5":["num.34.4"],"deut.1.34":["deut.1.34"],"deut.1.35":["deut.1.34"],"deut.28.36":["deut.28.36"],"deut.28.37":["deut.28.36"],"judg.4.4":["judg.4.4"],"judg.4.5":["judg.4.4"],"judg.16.24":["judg.16.24"],"judg.16.25":["judg.16.24"],"1sam.1.9":["1sam.1.9"],"1sam.1.10":["1sam.1.9"],"1sam.13.4":["1sam.13.4"],"1sam.13.5":["1sam.13.4"],"2sam.1.8":["2sam.1.8"],"2sam.1.9":["2sam.1.8"],"2sam.13.8":["2sam.13.8"],"2sam.13.9":["2sam.13.8"],"2sam.20.7":["2sam.20.7"],"2sam.20.8":["2sam.20.7"],"2sam.21.8":["2sam.21.8"],"2sam.21.9":["2sam.21.8"],"1kgs.15.6":["1kgs.15.6"],"1kgs.15.7":["1kgs.15.6"],"1kgs.6.4":["1kgs.6.4"],"1kgs.6.5":["1kgs.6.4"],"1kgs.10.1":["1kgs.10.1"],"1kgs.10.2":["1kgs.10.1"],"1kgs.11.4":["1kgs.11.4"],"1kgs.11.5":["1kgs.11.4"],"2kgs.4.6":["2kgs.4.6"],"2kgs.4.7":["2kgs.4.6"],"2kgs.18.6":["2kgs.18.6"],"2kgs.18.7":["2kgs.18.6"],"1chr.28.11":["1chr.28.11"],"1chr.28.12":["1chr.28.11"],"1chr.12.5":["1chr.12.5"],"1chr.12.6":["1chr.12.5"],"2chr.8.4":["2chr.8.4"],"2chr.8.5":["2chr.8.4"],"2chr.36.7":["2chr.36.7"],"2chr.36.8":["2chr.36.7"],"job.36.27":["job.36.27"],"job.36.28":["job.36.27"],"job.39.24":["job.39.24"],"job.39.25":["job.39.24"],"ps.17.1":["ps.17.1"],"ps.17.2":["ps.17.1"],"ps.50.1":["ps.50.1"],"ps.50.2":["ps.50.1"],"ps.51.1":["ps.51.1"],"ps.51.2":["ps.51.1"],"ps.53.1":["ps.53.1"],"ps.53.2":["ps.53.1"],"prov.13.13":["prov.13.13"],"prov.13.14":["prov.13.13"],"prov.18.7":["prov.18.7"],"prov.18.8":["prov.18.7"],"isa.30.5":["isa.30.5"],"isa.30.6":["isa.30.5"],"isa.30.7":["isa.30.5"],"isa.30.8":["isa.30.5"],"isa.30.9":["isa.30.5"],"isa.30.10":["isa.30.5"],"ezek.40.8":["ezek.40.8"],"ezek.40.9":["ezek.40.8"],"ezek.40.14":["ezek.40.14"],"ezek.40.15":["ezek.40.14"],"ezek.40.30":["ezek.40.30"],"ezek.40.31":["ezek.40.30"],"ezek.47.7":["ezek.47.7"],"ezek.47.8":["ezek.47.7"],"hag.1.9":["hag.1.9"],"hag.1.10":["hag.1.9"],"zeph.3.19":["zeph.3.19"],"zeph.3.20":["zeph.3.19"],"dan.3.24":null,"dan.3.25":null,"dan.3.26":null,"dan.3.27":null,"dan.3.28":null,"dan.3.29":null,"dan.3.30":null,"dan.3.31":null,"dan.3.32":null,"dan.3.33":null,"dan.3.34":null,"dan.3.35":null,"dan.3.36":null,"dan.3.37":null,"dan.3.38":null,"dan.3.39":null,"dan.3.40":null,"dan.3.41":null,"dan.3.42":null,"dan.3.43":null,"dan.3.44":null,"dan.3.45":null,"dan.3.46":null,"dan.3.47":null,"dan.3.48":null,"dan.3.49":null,"dan.3.50":null,"dan.3.51":null,"dan.3.52":null,"dan.3.53":null,"dan.3.54":null,"dan.3.55":null,"dan.3.56":null,"dan.3.57":null,"dan.3.58":null,"dan.3.59":null,"dan.3.60":null,"dan.3.61":null,"dan.3.62":null,"dan.3.63":null,"dan.3.64":null,"dan.3.65":null,"dan.3.66":null,"dan.3.67":null,"dan.3.68":null,"dan.3.69":null,"dan.3.70":null,"dan.3.71":null,"dan.3.72":null,"dan.3.73":null,"dan.3.74":null,"dan.3.75":null,"dan.3.76":null,"dan.3.77":null,"dan.3.78":null,"dan.3.79":null,"dan.3.80":null,"dan.3.81":null,"dan.3.82":null,"dan.3.83":null,"dan.3.84":null,"dan.3.85":null,"dan.3.86":null,"dan.3.87":null,"dan.3.88":null,"dan.3.89":null,"dan.3.90":null,"dan.3.91":["dan.3.24"],"dan.3.92":["dan.3.25"],"dan.3.93":["dan.3.26"],"dan.3.94":["dan.3.27"],"dan.3.95":["dan.3.28"],"dan.3.96":["dan.3.29"],"dan.3.97":["dan.3.30"],"dan.3.98":["dan.3.31"],"dan.3.99":["dan.3.32"],"dan.3.100":["dan.3.33"],"jn.20.19":["jn.20.19","jn.20.20"],"jn.20.20":["jn.20.21"],"jn.20.21":["jn.20.21"],"mk.7.16":null,"mk.9.44":null,"mk.9.46":null,"mk.11.26":null,"mk.15.28":null,"rom.16.24":null,"jn.5.4":null,"prov.4.28":null,"prov.4.29":null,"lk.17.36":null,"lk.23.17":null,"acts.8.37":null,"acts.15.34":null,"acts.24.7":null,"acts.28.29":null,"josh.24.34":null,"josh.24.35":null,"josh.24.36":null,"ps.151.1":null,"ps.151.2":null,"ps.151.3":null,"ps.151.4":null,"ps.151.5":null,"ps.151.6":null,"ps.151.7":null,"mt.17.21":null,"mt.18.11":null,"mt.21.44":null,"mt.23.14":null,"dan.13.1":null,"dan.13.2":null,"dan.13.3":null,"dan.13.4":null,"dan.13.5":null,"dan.13.6":null,"dan.13.7":null,"dan.13.8":null,"dan.13.9":null,"dan.13.10":null,"dan.13.11":null,"dan.13.12":null,"dan.13.13":null,"dan.13.14":null,"dan.13.15":null,"dan.13.16":null,"dan.13.17":null,"dan.13.18":null,"dan.13.19":null,"dan.13.20":null,"dan.13.21":null,"dan.13.22":null,"dan.13.23":null,"dan.13.24":null,"dan.13.25":null,"dan.13.26":null,"dan.13.27":null,"dan.13.28":null,"dan.13.29":null,"dan.13.30":null,"dan.13.31":null,"dan.13.32":null,"dan.13.33":null,"dan.13.34":null,"dan.13.35":null,"dan.13.36":null,"dan.13.37":null,"dan.13.38":null,"dan.13.39":null,"dan.13.40":null,"dan.13.41":null,"dan.13.42":null,"dan.13.43":null,"dan.13.44":null,"dan.13.45":null,"dan.13.46":null,"dan.13.47":null,"dan.13.48":null,"dan.13.49":null,"dan.13.50":null,"dan.13.51":null,"dan.13.52":null,"dan.13.53":null,"dan.13.54":null,"dan.13.55":null,"dan.13.56":null,"dan.13.57":null,"dan.13.58":null,"dan.13.59":null,"dan.13.60":null,"dan.13.61":null,"dan.13.62":null,"dan.13.63":null,"dan.13.64":null,"dan.14.1":null,"dan.14.2":null,"dan.14.3":null,"dan.14.4":null,"dan.14.5":null,"dan.14.6":null,"dan.14.7":null,"dan.14.8":null,"dan.14.9":null,"dan.14.10":null,"dan.14.11":null,"dan.14.12":null,"dan.14.13":null,"dan.14.14":null,"dan.14.15":null,"dan.14.16":null,"dan.14.17":null,"dan.14.18":null,"dan.14.19":null,"dan.14.20":null,"dan.14.21":null,"dan.14.22":null,"dan.14.23":null,"dan.14.24":null,"dan.14.25":null,"dan.14.26":null,"dan.14.27":null,"dan.14.28":null,"dan.14.29":null,"dan.14.30":null,"dan.14.31":null,"dan.14.32":null,"dan.14.33":null,"dan.14.34":null,"dan.14.35":null,"dan.14.36":null,"dan.14.37":null,"dan.14.38":null,"dan.14.39":null,"dan.14.40":null,"dan.14.41":null,"dan.14.42":null},"arar":{"rom.14.24":["rom.16.25"],"rom.14.25":["rom.16.26"],"rom.14.26":["rom.16.27"],"2cor.11.32":["2cor.11.32","2cor.11.33"],"phil.1.16":["phil.1.17"],"phil.1.17":["phil.1.16"],"rev.20.7":["rev.20.7","rev.20.8"],"rev.20.8":["rev.20.9"],"rev.20.9":["rev.20.9"],"rev.13.1":["rev.12.18","rev.13.1"],"rom.16.24":null,"lk.17.36":null,"acts.24.7":null,"acts.28.29":null},"elb":{"rom.14.24":["rom.16.25"],"rom.14.25":["rom.16.26"],"rom.14.26":["rom.16.27"],"2cor.11.32":["2cor.11.32","2cor.11.33"],"phil.1.16":["phil.1.17"],"phil.1.17":["phil.1.16"],"rev.20.7":["rev.20.7","rev.20.8"],"rev.20.8":["rev.20.9"],"rev.20.9":["rev.20.9"],"rev.13.1":["rev.12.18","rev.13.1"],"acts.19.40":["acts.19.40","acts.19.41"],"lk.17.36":null,"lk.17.37":["lk.17.36"],"mt.23.14":null,"acts.8.37":null,"acts.15.34":null},"nasb":{"rom.14.24":["rom.16.25"],"rom.14.25":["rom.16.26"],"rom.14.26":["rom.16.27"],"2cor.11.32":["2cor.11.32","2cor.11.33"],"phil.1.16":["phil.1.17"],"phil.1.17":["phil.1.16"],"rev.20.7":["rev.20.7","rev.20.8"],"rev.20.8":["rev.20.9"],"rev.20.9":["rev.20.9"],"acts.19.40":["acts.19.40","acts.19.41"],"2cor.13.12":["2cor.13.12","2cor.13.13"],"2cor.13.13":["2cor.13.14"]}},"localToCanonical":{"syn":{},"cass":{"mk.7.16":null,"mk.9.44":null,"mk.9.46":null,"mk.11.26":null,"mk.15.28":null,"rom.16.24":null,"rom.16.25":["rom.14.24"],"rom.16.26":["rom.14.25"],"rom.16.27":["rom.14.26"],"2cor.11.33":["2cor.11.32"],"rev.12.18":["rev.13.1"],"rev.20.5":["rev.20.5","rev.20.6"],"rev.20.6":["rev.20.5","rev.20.6"],"rev.20.8":["rev.20.7"],"rev.20.9":["rev.20.8","rev.20.9"],"lk.17.36":null,"acts.24.7":null,"acts.28.29":null,"mt.17.21":null,"mt.18.11":null,"mt.21.28":null,"mt.21.29":null,"mt.21.30":null,"mt.21.31":null,"mt.23.14":null,"phil.1.16":["phil.1.17"],"phil.1.17":["phil.1.16"]},"rbo":{"1chr.12.5":["1chr.12.5","1chr.12.6"],"1chr.28.11":["1chr.28.11","1chr.28.12"],"mk.3.14":["mk.3.14","mk.3.15","mk.3.16"],"judg.4.4":["judg.4.4","judg.4.5"],"judg.16.24":["judg.16.24","judg.16.25"],"jas.1.7":["jas.1.7","jas.1.8"],"eph.3.6":["eph.3.6","eph.3.7"],"rom.16.25":["rom.14.24"],"rom.16.26":["rom.14.25"],"rom.16.27":["rom.14.26"],"2cor.8.3":["2cor.8.3","2cor.8.4"],"2cor.11.33":["2cor.11.32"],"ezek.40.8":["ezek.40.8","ezek.40.9"],"ezek.40.14":["ezek.40.14","ezek.40.15"],"ezek.40.30":["ezek.40.30","ezek.40.31"],"ezek.47.7":["ezek.47.7","ezek.47.8"],"rev.12.18":["rev.13.1"],"rev.20.8":["rev.20.7"],"rev.20.9":["rev.20.8","rev.20.9"],"jn.20.20":["jn.20.19"],"jn.20.21":["jn.20.20","jn.20.21"],"job.36.27":["job.36.27","job.36.28"],"job.39.24":["job.39.24","job.39.25"],"prov.13.13":["prov.13.13","prov.13.14"],"prov.18.7":["prov.18.7","prov.18.8"],"lk.5.9":["lk.5.9","lk.5.10"],"lk.23.50":["lk.23.50","lk.23.51"],"gen.18.2":["gen.18.2","gen.18.3"],"gen.19.1":["gen.19.1","gen.19.2"],"gen.23.5":["gen.23.5","gen.23.6"],"gen.23.17":["gen.23.17","gen.23.18"],"gen.24.2":["gen.24.2","gen.24.3"],"gen.24.26":["gen.24.26","gen.24.27"],"gen.24.29":["gen.24.29","gen.24.30"],"gen.26.2":["gen.26.2","gen.26.3"],"gen.38.3":["gen.38.3","gen.38.4"],"gen.40.7":["gen.40.7","gen.40.8"],"num.16.1":["num.16.1","num.16.2"],"num.16.4":["num.16.4","num.16.5"],"num.32.24":["num.32.24","num.32.25"],"num.34.4":["num.34.4","num.34.5"],"2chr.8.4":["2chr.8.4","2chr.8.5"],"2chr.36.7":["2chr.36.7","2chr.36.8"],"hag.1.9":["hag.1.9","hag.1.10"],"zeph.3.19":["zeph.3.19","zeph.3.20"],"2kgs.4.6":["2kgs.4.6","2kgs.4.7"],"2kgs.18.6":["2kgs.18.6","2kgs.18.7"],"deut.1.34":["deut.1.34","deut.1.35"],"deut.28.36":["deut.28.36","deut.28.37"],"acts.5.12":["acts.5.12","acts.5.13","acts.5.14","acts.5.15"],"ex.10.4":["ex.10.4","ex.10.5"],"tit.1.1":["tit.1.1","tit.1.2","tit.1.3","tit.1.4"],"ps.17.1":["ps.17.1","ps.17.2"],"ps.50.1":["ps.50.1","ps.50.2"],"ps.51.1":["ps.51.1","ps.51.2"],"ps.53.1":["ps.53.1","ps.53.2"],"mt.1.1":["mt.1.1","mt.1.2","mt.1.3","mt.1.4","mt.1.5","mt.1.6"],"mt.1.6":["mt.1.6","mt.1.7","mt.1.8","mt.1.9","mt.1.10","mt.1.11"],"mt.1.12":["mt.1.12","mt.1.13","mt.1.14","mt.1.15","mt.1.16"],"isa.30.5":["isa.30.5","isa.30.6","isa.30.7","isa.30.8","isa.30.9","isa.30.10"],"1sam.1.9":["1sam.1.9","1sam.1.10"],"1sam.13.4":["1sam.13.4","1sam.13.5"],"dan.3.24":["dan.3.91"],"dan.3.25":["dan.3.92"],"dan.3.26":["dan.3.93"],"dan.3.27":["dan.3.94"],"dan.3.28":["dan.3.95"],"dan.3.29":["dan.3.96"],"dan.3.30":["dan.3.97"],"dan.3.31":["dan.3.98"],"dan.3.32":["dan.3.99"],"dan.3.33":["dan.3.100"],"phil.1.3":["phil.1.3","phil.1.4"],"phil.1.16":["phil.1.17"],"phil.1.17":["phil.1.16"],"1kgs.6.4":["1kgs.6.4","1kgs.6.5"],"1kgs.10.1":["1kgs.10.1","1kgs.10.2"],"1kgs.11.4":["1kgs.11.4","1kgs.11.5"],"1kgs.15.6":["1kgs.15.6","1kgs.15.7"],"2sam.1.8":["2sam.1.8","2sam.1.9"],"2sam.13.8":["2sam.13.8","2sam.13.9"],"2sam.20.7":["2sam.20.7","2sam.20.8"],"2sam.21.8":["2sam.21.8","2sam.21.9"]},"arar":{"rom.16.25":["rom.14.24"],"rom.16.26":["rom.14.25"],"rom.16.27":["rom.14.26"],"2cor.11.33":["2cor.11.32"],"rev.12.18":["rev.13.1"],"rev.20.8":["rev.20.7"],"rev.20.9":["rev.20.8","rev.20.9"],"phil.1.16":["phil.1.17"],"phil.1.17":["phil.1.16"]},"elb":{"rom.16.25":["rom.14.24"],"rom.16.26":["rom.14.25"],"rom.16.27":["rom.14.26"],"2cor.11.33":["2cor.11.32"],"rev.12.18":["rev.13.1"],"rev.20.8":["rev.20.7"],"rev.20.9":["rev.20.8","rev.20.9"],"lk.17.36":["lk.17.37"],"acts.8.37":null,"acts.19.41":["acts.19.40"],"mt.23.14":null,"phil.1.16":["phil.1.17"],"phil.1.17":["phil.1.16"]},"nasb":{"rom.16.25":["rom.14.24"],"rom.16.26":["rom.14.25"],"rom.16.27":["rom.14.26"],"2cor.11.33":["2cor.11.32"],"2cor.13.13":["2cor.13.12"],"2cor.13.14":["2cor.13.13"],"rev.20.8":["rev.20.7"],"rev.20.9":["rev.20.8","rev.20.9"],"acts.19.41":["acts.19.40"],"phil.1.16":["phil.1.17"],"phil.1.17":["phil.1.16"]}},"localLabels":{"rbo":{"mt.1.1":"1–6а","mt.1.6":"6б–11","mt.1.12":"12–16","mk.3.14":"14–16","lk.5.9":"9–10","lk.23.50":"50–51","acts.5.12":"12–15","2cor.8.3":"3–4","eph.3.6":"6–7","phil.1.3":"3–4","tit.1.1":"1–4","jas.1.7":"7–8","gen.18.2":"2–3","gen.19.1":"1–2","gen.23.5":"5–6","gen.23.17":"17–18","gen.24.2":"2–3","gen.24.26":"26–27","gen.24.29":"29–30","gen.26.2":"2–3","gen.38.3":"3–4","gen.40.7":"7–8","ex.10.4":"4–5","num.16.1":"1–2","num.16.4":"4–5","num.32.24":"24–25","num.34.4":"4–5","deut.1.34":"34–35","deut.28.36":"36–37","judg.4.4":"4–5","judg.16.24":"24–25","1sam.1.9":"9–10","1sam.13.4":"4–5","2sam.1.8":"8–9","2sam.13.8":"8–9","2sam.20.7":"7–8","2sam.21.8":"8–9","1kgs.15.6":"6–7","1kgs.6.4":"4–5","1kgs.10.1":"1–2","1kgs.11.4":"4–5","2kgs.4.6":"6–7","2kgs.18.6":"6–7","1chr.28.11":"11–12","1chr.12.5":"5–6","2chr.8.4":"4–5","2chr.36.7":"7–8","job.36.27":"27–28","job.39.24":"24–25","ps.17.1":"1–2","ps.50.1":"1–2","ps.51.1":"1–2","ps.53.1":"1–2","prov.13.13":"13–14","prov.18.7":"7–8","isa.30.5":"5–10","ezek.40.8":"8–9","ezek.40.14":"14–15","ezek.40.30":"30–31","ezek.47.7":"7–8","hag.1.9":"9–10","zeph.3.19":"19–20"}},"noteOnlyLocal":{"cass":["mk.7.16","mk.9.44","mk.9.46","mk.11.26","mk.15.28","rom.16.24","lk.17.36","acts.24.7","acts.28.29","mt.17.21","mt.18.11","mt.23.14"],"elb":["mt.23.14","acts.8.37"]},"wholePassageExceptions":[{"mode":"cass","canonical":["mt.21.28","mt.21.29","mt.21.30","mt.21.31"],"local":["mt.21.28","mt.21.29","mt.21.30","mt.21.31"],"reason":"complete parable same subject, narrative first/last order differs; only if requested range contains all four"}],"modeBooks":{"syn":["1chr","1cor","1jn","1kgs","1macc","1pet","1sam","1th","1tim","2chr","2cor","2ezra","2jn","2kgs","2macc","2pet","2sam","2th","2tim","3ezra","3jn","3macc","acts","amos","bar","col","dan","deut","eccl","eph","epjer","esth","ex","ezek","ezra","gal","gen","hab","hag","heb","hos","isa","jas","jdt","jer","jn","job","joel","jonah","josh","jude","judg","lam","lev","lk","mal","mic","mk","mt","nah","neh","num","obad","phil","phlm","prov","ps","rev","rom","ruth","sir","song","tit","tob","wis","zech","zeph"],"cass":["1cor","1jn","1pet","1th","1tim","2cor","2jn","2pet","2th","2tim","3jn","acts","col","eph","gal","heb","jas","jn","jude","lk","mk","mt","phil","phlm","rev","rom","tit"],"rbo":["1chr","1cor","1jn","1kgs","1pet","1sam","1th","1tim","2chr","2cor","2jn","2kgs","2pet","2sam","2th","2tim","3jn","acts","amos","col","dan","deut","eccl","eph","esth","ex","ezek","ezra","gal","gen","hab","hag","heb","hos","isa","jas","jer","jn","job","joel","jonah","josh","jude","judg","lam","lev","lk","mal","mic","mk","mt","nah","neh","num","obad","phil","phlm","prov","ps","rev","rom","ruth","song","tit","zech","zeph"],"arar":["1cor","1jn","1pet","1th","1tim","2cor","2jn","2pet","2th","2tim","3jn","acts","col","eph","gal","heb","jas","jn","jude","lk","mk","mt","phil","phlm","rev","rom","tit"],"elb":["1cor","1jn","1pet","1th","1tim","2cor","2jn","2pet","2th","2tim","3jn","acts","col","eph","gal","heb","jas","jn","jude","lk","mk","mt","phil","phlm","rev","rom","tit"],"nasb":["1cor","1jn","1pet","1th","1tim","2cor","2jn","2pet","2th","2tim","3jn","acts","col","eph","gal","heb","jas","jn","jude","lk","mk","mt","phil","phlm","rev","rom","tit"]},"optionalEditorialPrefix":{"cass":{"mk.16.9":"Стихи 9–20 отсутствуют в древнейших рукописях Мк. ","mk.16.10":"Стихи 9–20 отсутствуют в древнейших рукописях Мк. ","mk.16.11":"Стихи 9–20 отсутствуют в древнейших рукописях Мк. ","mk.16.12":"Стихи 9–20 отсутствуют в древнейших рукописях Мк. ","mk.16.13":"Стихи 9–20 отсутствуют в древнейших рукописях Мк. ","mk.16.14":"Стихи 9–20 отсутствуют в древнейших рукописях Мк. ","mk.16.15":"Стихи 9–20 отсутствуют в древнейших рукописях Мк. ","mk.16.16":"Стихи 9–20 отсутствуют в древнейших рукописях Мк. ","mk.16.17":"Стихи 9–20 отсутствуют в древнейших рукописях Мк. ","mk.16.18":"Стихи 9–20 отсутствуют в древнейших рукописях Мк. ","mk.16.19":"Стихи 9–20 отсутствуют в древнейших рукописях Мк. ","mk.16.20":"Стихи 9–20 отсутствуют в древнейших рукописях Мк. "}}};
const REF_MAP=REF_AUDIT.canonicalToLocal;
window.__noteEditionLabel=mode=>REF_AUDIT.modeBooks[mode]?sourceLabel(mode):'';
function refGroup(mode,b,c,v){const label=REF_AUDIT.localLabels[mode]?.[refKey(b,c,v)]||String(v),nums=String(label).match(/\d+/g).map(Number);return{label,start:nums[0],end:nums.at(-1)}}
function canonicalRefs(mode,b,c,v){if(!REF_AUDIT.modeBooks[mode]?.includes(b))return[];const id=refKey(b,c,v),table=REF_MAP[mode]||{},keys=Object.hasOwn(table,id)?table[id]:[id];return (keys||[]).map(k=>{const r=unpackRef(k);return {...r,label:refGroup(mode,r.b,r.c,r.v).label}})}
function localCanonical(mode,b,c,v){const key=refKey(b,c,v),table=REF_AUDIT.localToCanonical[mode]||{};const keys=Object.hasOwn(table,key)?table[key]:[key];return (keys||[]).map(unpackRef).filter(r=>canonicalRefs(mode,r.b,r.c,r.v).some(x=>x.b===b&&x.c===+c&&x.v===+v))}
function validBibleText(raw,mode,b,c,v){return typeof raw==='string'&&!!raw.trim()&&!(REF_AUDIT.noteOnlyLocal[mode]||[]).includes(refKey(b,c,v))}
function readLocalRef(mode,r){const book=BOOKS.find(x=>x.k===r.b);if(!REF_AUDIT.modeBooks[mode]?.includes(r.b)||!bookAvailable(book,mode)||r.c<1||r.c>chapterCount(book,mode)||!bookReady(mode,r.b))return null;const raw=NTDATA[mode]?.[r.b]?.[r.c]?.[r.v];return validBibleText(raw,mode,r.b,r.c,r.v)?{...r,raw,label:r.label||refGroup(mode,r.b,r.c,r.v).label}:null}
function refText(mode,r){let raw=r.raw;const pref=REF_AUDIT.optionalEditorialPrefix?.[mode]?.[refKey(r.b,r.c,r.v)];if(pref&&raw.startsWith(pref))raw=raw.slice(pref.length);return mode==='elb'?verseSearchText(raw,mode):raw}
function uniqueRefs(rs){return [...new Map(rs.map(r=>[refKey(r.b,r.c,r.v),r])).values()].sort((a,b)=>a.b.localeCompare(b.b)||a.c-b.c||a.v-b.v)}
function canonicalGroup(mode,keys){const requested=new Set(keys),results=[];for(const key of keys){const {b,c,v}=unpackRef(key);let refs=canonicalRefs(mode,b,c,v);if(!refs.length){const group=REF_AUDIT.wholePassageExceptions.find(g=>g.mode===mode&&g.canonical.includes(key)&&g.canonical.every(k=>requested.has(k)));if(!group)return null;refs=group.local.map(unpackRef).map(r=>({...r,label:refGroup(mode,r.b,r.c,r.v).label}))}results.push(...refs)}return uniqueRefs(results)}
window.__canonicalSelection=(b,c,vs)=>{const mode=br.mode,requested=new Set(vs.map(v=>refKey(b,+c,+v))),whole=REF_AUDIT.wholePassageExceptions.filter(g=>g.mode===mode&&g.local.every(k=>requested.has(k))),groups=vs.map(v=>{if(!readLocalRef(mode,{b,c:+c,v:+v}))return[];const g=whole.find(x=>x.local.includes(refKey(b,+c,+v)));return g?g.canonical.map(unpackRef):localCanonical(mode,b,+c,+v)});if(groups.some(a=>!a.length))return null;const refs=uniqueRefs(groups.flat());if(!refs.length||refs.some(r=>r.b!==b||r.c!==refs[0].c))return null;return {book:b,ch:refs[0].c,vs:refs.map(r=>r.v)}};
window.__canonicalRefLabel=(b,c1,v1,c2,v2)=>{const names=BRBN[lang()]||BRBN.ru,name=names[b]||BRBN.ru[b]||b,base=name+' '+c1+':'+v1+(c1!==c2?'–'+c2+':'+v2:v1!==v2?'–'+v2:'');let refs;if(+c1===+c2&&+v2>=+v1&&+v2-+v1<500){refs=canonicalGroup(br.mode,Array.from({length:+v2-+v1+1},(_,i)=>refKey(b,+c1,+v1+i)))}else{const a=canonicalRefs(br.mode,b,+c1,+v1),z=canonicalRefs(br.mode,b,+c2,+v2);refs=a.length&&z.length?uniqueRefs([...a,...z]):null}if(!refs?.length)return base+' ('+(REF_CANON[lang()]||REF_CANON.en)+')';const left=refs[0],right=refs.at(-1);return name+' '+left.c+':'+left.label+(left.c!==right.c?'–'+right.c+':'+right.label:left.v!==right.v?'–'+right.label:'')};
window.__canonicalVerseText=async(b,c1,v1,c2,v2)=>{const mode=br.mode,book=BOOKS.find(x=>x.k===b);if(!bookAvailable(book,mode)||!REF_AUDIT.modeBooks[mode]?.includes(b))return noRef();await Promise.all([loadBook('syn',b),loadBook(mode,b)]);if(br.mode!==mode)return noRef();const source=NTDATA.syn?.[b],keys=[];for(let c=+c1;c<=+c2;c++){const ch=source?.[c];if(!ch)return noRef();for(let v=Math.max(1,c===+c1?+v1:1),end=c===+c2?+v2:Math.max(...Object.keys(ch).map(Number));v<=end;v++){if(!Object.hasOwn(ch,v))return noRef();keys.push(refKey(b,c,v))}}const requested=new Set(keys),whole=REF_AUDIT.wholePassageExceptions.filter(g=>g.mode===mode&&g.canonical.every(k=>requested.has(k))),available=[],missing=[];for(const key of keys){const {b,c,v}=unpackRef(key),group=whole.find(g=>g.canonical.includes(key));const refs=group?group.local.map(unpackRef):canonicalRefs(mode,b,c,v),rows=refs.map(r=>readLocalRef(mode,r));if(!rows.length||rows.some(r=>!r)){missing.push(c+':'+v);continue}available.push(...rows)}const rows=uniqueRefs(available);if(!rows.length)return noRef();const text=rows.map(r=>((r.label!==String(r.v)||r.c!==+c1||r.v!==+v1||rows.length>1)?'['+r.c+':'+r.label+'] ':'')+refText(mode,r)).join(' ');return text+(missing.length?' ['+noRef()+' '+missing.join(', ')+']':'')};
window.__verseText=async(b,c1,v1,c2,v2)=>{const mode=br.mode,book=BOOKS.find(x=>x.k===b);if(!bookAvailable(book,mode)||!REF_AUDIT.modeBooks[mode]?.includes(b))return noRef();await loadBook(mode,b);if(br.mode!==mode)return noRef();const out=[];for(let c=+c1;c<=+c2;c++){let ch=NTDATA[mode]?.[b]?.[c];if(!ch)return noRef();for(const v of Object.keys(ch).map(Number).sort((a,b)=>a-b)){if(c===+c1&&v<+v1||c===+c2&&v>+v2)continue;const r=readLocalRef(mode,{b,c,v});if(!r)return noRef();out.push(refText(mode,r))}}return out.join(' ')||noRef()};
window.__readerNav=async(b,c,v)=>{const mode=br.mode,book=BOOKS.find(x=>x.k===b);if(!REF_AUDIT.modeBooks[mode]?.includes(b)||!bookAvailable(book,mode)||+c<1||+c>chapterCount(book,mode))return false;await loadBook(mode,b);if(br.mode!==mode||!bookReady(mode,b)||!NTDATA[mode]?.[b]?.[c]||(v&&!readLocalRef(mode,{b,c:+c,v:+v})))return false;br.book=b;br.chapter=+c;br.verse=v?+v:null;closePop();q('#brRail')?.classList.remove('open');await render();if(br.mode===mode&&br.book===b&&br.chapter===+c){if(v)focusVerse(+v,true);else toTop();return true}return false};
async function canonicalTarget(b,c,v,c2=c,v2=v,localTarget){const mode=br.mode,book=BOOKS.find(x=>x.k===b);c=+c;v=+v;c2=+c2;v2=+v2;if(![c,v,c2,v2].every(Number.isSafeInteger)||c<1||v<1||v2<1||c2<c||(c2===c&&v2<v)||!bookAvailable(book,mode)||!REF_AUDIT.modeBooks[mode]?.includes(b))return null;await Promise.all([loadBook('syn',b),loadBook(mode,b)]);if(br.mode!==mode)return null;const keys=[];for(let ch=c;ch<=c2;ch++){const src=NTDATA.syn?.[b]?.[ch];if(!src)return null;for(let n=ch===c?v:1,end=ch===c2?v2:Math.max(...Object.keys(src).map(Number));n<=end;n++){if(!Object.hasOwn(src,n))return null;keys.push(refKey(b,ch,n))}}const refs=canonicalGroup(mode,keys);if(!refs?.length||refs.some(r=>!readLocalRef(mode,r)))return null;
 if(!localTarget)return refs[0];
 // An exact Atlas search targets a displayed verse inside the validated range.
 // Merged/local labels are resolved only from the edition's existing audit.
 const {c:chapter,v:verse}=localTarget;
 if(![chapter,verse].every(Number.isSafeInteger)||chapter<1||verse<1)return null;
 return refs.find(r=>{if(r.c!==chapter)return false;const label=refGroup(mode,r.b,r.c,r.v);return verse>=label.start&&verse<=label.end})||null;
}
window.__canonicalCanOpen=async(b,c,v,c2=c,v2=v,localTarget)=>!!await canonicalTarget(b,c,v,c2,v2,localTarget);
// Thematic dataset addresses have been validated against the Synodal corpus.
// This is a local-edition mapping hint, not permission to open the passage:
// canonicalCanOpen and canonicalReaderNav still validate every loaded verse.
window.__canonicalAvailabilityHint=(b,c1,v1,c2,v2,audited=false)=>{
 const mode=br.mode,book=BOOKS.find(x=>x.k===b);
 c1=+c1;v1=+v1;c2=+c2;v2=+v2;
 if(!bookAvailable(book,mode)||!REF_AUDIT.modeBooks[mode]?.includes(b))return 'unavailable';
 if(![c1,v1,c2,v2].every(Number.isSafeInteger)||c1<1||v1<1||v2<1||c2<c1||(c2===c1&&v2<v1))return 'unavailable';
 const source=NTDATA.syn?.[b],keys=[];
 if(!source&&(!audited||c1!==c2))return 'unknown';
 for(let c=c1;c<=c2;c++){
  const ch=source?.[c];if(source&&!ch)return 'unavailable';
  const start=c===c1?v1:1,end=c===c2?v2:Math.max(...Object.keys(ch).map(Number));
  for(let v=start;v<=end;v++){if(ch&&!Object.hasOwn(ch,v))return 'unavailable';keys.push(refKey(b,c,v))}
 }
 const localOK=r=>!bookReady(mode,r.b)||!!readLocalRef(mode,r);
 const full=canonicalGroup(mode,keys);if(full?.length&&full.every(localOK))return 'available';
 const available=keys.some(k=>{const p=unpackRef(k),refs=canonicalRefs(mode,p.b,p.c,p.v);return refs.length&&refs.every(localOK)});
 return available?'partial':'unavailable'
};

window.__canonicalReaderNav=async(b,c,v,c2=c,v2=v,localTarget)=>{const first=await canonicalTarget(b,c,v,c2,v2,localTarget);return first?window.__readerNav(first.b,first.c,first.v):false};

window.__markNotes=()=>{const marks=new Set();try{for(const x of window.__noteEntries?.()||[]){for(const key of x.ks?.length?x.ks:[x.k]){if(!/^\w+\.\d+\.\d+$/.test(key||''))continue;const r=unpackRef(key);if(x.mode===br.mode){if(r.b===br.book&&r.c===+br.chapter&&readLocalRef(br.mode,r))marks.add(r.v);continue}const canon=favoriteCanon({...r,mode:x.mode});for(const c of canon){for(const t of canonicalRefs(br.mode,c.b,c.c,c.v)){if(t.b===br.book&&t.c===+br.chapter&&readLocalRef(br.mode,t))marks.add(t.v)}}}}}catch(e){}qa('#brReader .br-verse').forEach(a=>a.classList.toggle('has-note',marks.has(+a.id.slice(4))))};
// Replace the original content after the original interface has initialized.
const originalI18n=ui.i18n.bind(ui);
let languageChange=0;
const RU_EDITION_KEY='vahe-primary-ru-v1';
ui.i18n=function(){
 const revision=++languageChange,book=br.book,chapter=br.chapter;
 const from=document.documentElement.lang,to=lang();
 // The globe changes UI language; a temporary visit to another language
 // does not revoke the reader's selected Russian edition.
 try{
  if(from==='ru'&&to!=='ru'&&CMPLANG[br.mode]==='ru')localStorage.setItem(RU_EDITION_KEY,br.mode);
  if(from!=='ru'&&to==='ru'){
   const remembered=localStorage.getItem(RU_EDITION_KEY);
   if(CMPLANG[remembered]==='ru'&&bookAvailable(B(),remembered)&&chapter<=chapterCount(B(),remembered))br.mode=remembered;
  }
 }catch(e){}
 const line=Math.min(innerHeight*.4,320);
 const visibleVerse=qa('#brReader .br-verse').find(verse=>{
  const rect=verse.getBoundingClientRect();
  return rect.bottom>line && rect.top<innerHeight*.65;
 });
 const offset=visibleVerse?.getBoundingClientRect().top;
 br.verse=null;
 originalI18n();
 const ready=mount(false);
 if(!visibleVerse){toTop();return}
 Promise.resolve(ready).then(()=>{
  if(revision!==languageChange||br.book!==book||br.chapter!==chapter||br.verse)return;
  const verse=document.getElementById(visibleVerse.id);
  if(verse){
   // The old chapter DOM was replaced. Restore its reading anchor in one
   // step instead of visibly traveling through unrelated verses.
   suppressPlace();
   scrollTo({top:scrollY+verse.getBoundingClientRect().top-offset,behavior:'instant'});
  }else toTop();
 });
};
// Keep the four-language interface (ru, en, hy, de), prayer, notes, themes, particles, light/candle, audio, nature dock, fullscreen and all original controls.
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||q('dialog[open]')||q('#modal.open'))return;
// Closing settings consumes Escape; an installed Android CloseWatcher would
// otherwise receive the same key after the panel has closed and reset reading.
if(q('#panel.open'))e.preventDefault();
if(!q('#brPop.open'))q('#brRail')?.classList.remove('open');
const f=q('#fold');if(f&&f.classList.contains('open')){f.classList.remove('open');q('#fb').setAttribute('aria-expanded',false)}['panel','npanel','ppanel','hpanel','rpanel','xp'].forEach(k=>{const n=q('#'+k);n&&n.classList.remove('open')});const lm=q('#lm');lm&&lm.classList.remove('open');const m=q('#modal');m&&m.classList.remove('open');closeHist();closePop()});
/* ===== избранные стихи: двойное касание = сердце ===== */
const LKEY='theo-likes-v1';
function readLikes(){
 let raw;try{raw=localStorage.getItem(LKEY)}catch(e){return null}
 try{const list=JSON.parse(raw||'[]');return Array.isArray(list)?list.filter(x=>x&&typeof x==='object'):[]}
 catch(e){return []}
}
let likes=readLikes()||[];
const sameLike=(a,b)=>{if(a.mode&&a.mode===b.mode)return a.b===b.b&&+a.c===+b.c&&+a.v===+b.v;if(!a.mode&&!b.mode&&a.b===b.b&&+a.c===+b.c&&+a.v===+b.v)return true;const aa=favoriteCanon(a),bb=favoriteCanon(b);return !!aa.length&&!!bb.length&&aa.map(r=>refKey(r.b,r.c,r.v)).join()===bb.map(r=>refKey(r.b,r.c,r.v)).join()};
const isL=(b,c,v)=>likes.some(x=>sameLike(x,{b,c,v,mode:br.mode}));
function writeLike(ref,on){
 // Apply just this verse's change to the newest stored list, not a tab's stale copy.
 const stored=readLikes();if(!stored)return false;
 const exists=stored.some(x=>sameLike(x,ref));
 const next=on===exists?stored:on?[ref,...stored]:stored.filter(x=>!sameLike(x,ref));
 try{if(next!==stored)localStorage.setItem(LKEY,JSON.stringify(next));likes=next;return true}
 catch(e){return false}
}
const LT={ru:{t:'Избранные стихи',rm:'Убрать',save:'Сохранить стих в избранном'},en:{t:'Favorite verses',rm:'Remove',save:'Save verse to favorites'},hy:{t:'Ընտրյալ համարներ',rm:'Հեռացնել',save:'Պահել համարն ընտրյալներում'},de:{t:'Lieblingsverse',rm:'Entfernen',save:'Vers als Favoriten speichern'}};
const lt=()=>LT[lang()]||LT.en;
function favoriteUnsafe(x){return ['cass','arar','nasb','elb','rbo'].some(m=>Object.hasOwn(REF_MAP[m],refKey(x.b,x.c,x.v))||Object.values(REF_MAP[m]).some(a=>a?.includes(refKey(x.b,x.c,x.v))))}
function favoriteCanon(x){if(x.mode)return localCanonical(x.mode,x.b,+x.c,+x.v);return favoriteUnsafe(x)?[]:[{b:x.b,c:+x.c,v:+x.v}]}
function favoriteRows(x){if(x.mode&&x.mode===br.mode){const b=x.b,c=+x.c,v=+x.v;return [{b,c,v,label:refGroup(br.mode,b,c,v).label}]}const canon=favoriteCanon(x);if(!canon.length)return[];const sets=canon.map(r=>canonicalRefs(br.mode,r.b,r.c,r.v));return sets.some(x=>!x.length)?[]:uniqueRefs(sets.flat())}
function displayedRefText(raw){const e=document.createElement('div');e.innerHTML=txt(raw);return e.textContent.trim()}
function verseText(x){const mode=br.mode,book=BOOKS.find(b=>b.k===x.b),refs=favoriteRows(x);if(!refs.length||!bookAvailable(book,mode))return noRef();if(!bookReady(mode,x.b)){loadBible(mode,x.b).then(()=>{if(br.mode===mode&&bookReady(mode,x.b))renderLikes()});return NTWAIT[lang()]||NTWAIT.ru}const rows=refs.map(r=>readLocalRef(mode,r));if(rows.some(r=>!r))return noRef();return rows.map(r=>(r.label!==String(r.v)||rows.length>1?'['+r.c+':'+r.label+'] ':'')+displayedRefText(refText(mode,r))).join(' ')}
function favoriteLabel(x){const refs=favoriteRows(x);if(!refs.length)return likeRef(x);const a=refs[0],z=refs.at(-1),name=(BRBN[lang()]||BRBN.ru)[a.b]||BRBN.ru[a.b]||a.b;return name+' '+a.c+':'+a.label+(a.c!==z.c?'–'+z.c+':'+z.label:a.v!==z.v?'–'+z.label:'')}
function likeRef(x){const names=BRBN[lang()]||BRBN.ru;return (names[x.b]||BRBN.ru[x.b]||x.b)+' '+x.c+':'+x.v}
function ensureLikeBtn(a){if(a.querySelector('.br-like'))return;const b=document.createElement('button');b.type='button';b.className='br-like';b.innerHTML='<svg viewBox="0 0 32 29" aria-hidden="true"><path d="M23.6 0c-2.7 0-5.1 1.4-6.6 3.6C15.5 1.4 13.1 0 10.4 0 4.7 0 .5 4.4.5 9.9c0 7.6 8.4 12.4 14.2 18.5.4.4 1.1.4 1.5 0C22 22.3 31.5 17.5 31.5 9.9 31.5 4.4 27.3 0 23.6 0z"/></svg>';b.onclick=e=>{e.stopPropagation();const r=b.getBoundingClientRect();b.classList.remove('pop');void b.offsetWidth;toggleLike(a,r.left+r.width/2,r.top+r.height/2);b.classList.add('pop')};a.append(b)}
function markLikes(){qa('#brReader .br-verse').forEach(a=>{ensureLikeBtn(a);const on=isL(br.book,+br.chapter,+a.id.slice(4));a.classList.toggle('liked',on);const lb=a.querySelector('.br-like');if(lb){lb.ariaLabel=lt().save+' · '+likeRef({b:br.book,c:+br.chapter,v:+a.id.slice(4)});lb.setAttribute('aria-pressed',on)}});
 const n=document.getElementById('hc'),h=document.getElementById('bHeart');if(n){n.textContent=likes.length;n.style.display=likes.length?'':'none'}if(h){h.classList.toggle('has',likes.length>0);h.title=h.ariaLabel=lt().t}}
function renderLikes(){const box=document.getElementById('hlist');if(!box)return;
 const empty={ru:'Чтобы добавить стих, нажмите на сердечко рядом с ним.',en:'To add a verse, select the heart next to it.',hy:'Համար ավելացնելու համար սեղմեք դրա կողքի սրտիկը։',de:'Wählen Sie das Herz neben einem Vers, um ihn hinzuzufügen.'};
 box.innerHTML='<h4>'+esc(lt().t)+'</h4>'+(!likes.length?'<p class="br-likes-empty">'+esc(empty[lang()])+'</p>':'')+likes.map((x,i)=>`<div class="note hv"><button type="button" class="hv-go" data-i="${i}"><b>${esc(favoriteLabel(x))}</b><span>${esc(verseText(x))}</span></button><button type="button" class="hv-del" data-i="${i}" aria-label="${esc(lt().rm+" · "+likeRef(x))}" title="${esc(lt().rm)}">×</button></div>`).join('')}
// Clicking another saved verse, leaving this panel or navigating elsewhere
// invalidates unfinished favorite navigation, but not a routine list repaint.
let favoriteGoIntent=0;
const favoritePanel=q('#hpanel');
if(favoritePanel)new MutationObserver(changes=>{
 const open=favoritePanel.classList.contains('open');
 if(changes.some(m=>(m.oldValue||'').split(/\s+/).includes('open')!==open))favoriteGoIntent++;
}).observe(favoritePanel,{attributes:true,attributeOldValue:true,attributeFilter:['class']});
document.addEventListener('click',e=>{const box=e.target.closest&&e.target.closest('#hlist');if(!box)return;
 const del=e.target.closest('.hv-del'),go=e.target.closest('.hv-go');
 if(!del&&!go)return;
 const intent=++favoriteGoIntent;
 if(del){
  const index=+del.dataset.i,owned=document.activeElement===del;
  const ref=likes[index];if(!ref||!writeLike(ref,false))return;
  renderLikes();markLikes();
  if(owned){
   const links=box.querySelectorAll('.hv-go');
   (links[Math.min(index,links.length-1)]||q('#dock.open #bHeart')||q('#dt'))?.focus({preventScroll:true});
  }
  return;
 }
 if(go){
  const x=likes[+go.dataset.i];if(!x)return;
  const refs=favoriteRows(x),mode=br.mode,request=renderId;
  if(!refs.length){go.querySelector('span').textContent=noRef();return}
  loadBook(mode,x.b).then(async()=>{
   if(intent!==favoriteGoIntent||!favoritePanel?.classList.contains('open')||request!==renderId||
      mode!==br.mode||!likes.some(y=>sameLike(x,y)))return;
   if(refs.some(r=>!readLocalRef(mode,r))||!await window.__readerNav(refs[0].b,refs[0].c,refs[0].v)){
    if(intent===favoriteGoIntent)go.querySelector('span').textContent=noRef();return
   }
   if(intent===favoriteGoIntent)favoritePanel.classList.remove('open');
  });
 }
});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#bHeart'))setTimeout(renderLikes,0)});
addEventListener('storage',e=>{
 if(e.key!==LKEY||e.storageArea!==localStorage)return;
 const latest=readLikes();if(!latest)return;
 const focused=q('#hpanel.open #hlist :focus'),oldIndex=Number(focused?.dataset.i),oldItem=likes[oldIndex],wasDelete=focused?.classList.contains('hv-del');
 likes=latest;markLikes();
 if(!q('#hpanel.open'))return;
 renderLikes();
 if(!oldItem)return;
 const index=likes.findIndex(x=>sameLike(x,oldItem));
 const buttons=qa('#hlist .hv-go');
 const target=index>=0?(wasDelete?qa('#hlist .hv-del')[index]:buttons[index]):buttons[Math.min(oldIndex,buttons.length-1)];
 (target||q('#dock.open #bHeart')||q('#dt'))?.focus({preventScroll:true});
});

function likeAt(el,x,y){const a=el.closest&&el.closest('#brReader .br-verse');if(!a)return;toggleLike(a,x,y)}
function toggleLike(a,x,y){const v=+a.id.slice(4),b=br.book,c=+br.chapter,on=!isL(b,c,v);
 if(!writeLike({b,c,v,mode:br.mode,t:Date.now()},on))return;
 markLikes();if(q('#hpanel.open'))renderLikes();
 if(!on){try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}
 else{try{navigator.vibrate&&navigator.vibrate(14)}catch(e){}{const lb=a.querySelector('.br-like');if(lb){lb.classList.remove('pop');void lb.offsetWidth;lb.classList.add('pop')}}
  const dt=document.getElementById('dt');if(dt&&!document.getElementById('dock').classList.contains('open')){dt.classList.remove('hpulse');void dt.offsetWidth;dt.classList.add('hpulse')}
 }
 [0,60,160].forEach(d=>setTimeout(()=>{try{getSelection().removeAllRanges()}catch(e){}},d))}
let tapT=0,tapX=0,tapY=0,touchLike=0;
document.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'||e.button>0||document.body.classList.contains('zen'))return;const t=e.target;if(!t.closest||!t.closest('#brReader')||t.closest('button,a'))return;
 const now=performance.now();if(now-tapT<320&&Math.hypot(e.clientX-tapX,e.clientY-tapY)<42){tapT=0;touchLike=now;likeAt(t,e.clientX,e.clientY)}else{tapT=now;tapX=e.clientX;tapY=e.clientY}},{passive:true});
document.addEventListener('mousedown',e=>{if(e.detail>1&&e.target.closest&&e.target.closest('#brReader .br-verse')&&!e.target.closest('button,a'))e.preventDefault()});
document.addEventListener('dblclick',e=>{if(document.body.classList.contains('zen')||performance.now()-touchLike<700)return;const t=e.target;if(!t.closest||!t.closest('#brReader')||t.closest('button,a'))return;likeAt(t,e.clientX,e.clientY)});
/* ---- compare translations: tap-to-reveal and side-by-side ---- */
const CMPKEY='nt-cmp-v1';
const cmp={on:false,stat:false,k:null};
try{Object.assign(cmp,JSON.parse(localStorage.getItem(CMPKEY)||'{}'))}catch(e){}
const CMPL={
 ru:{btn:'Сравнение',title:'Сравнение переводов',on:'Включить сравнение',second:'Второй перевод',always:'Показывать сразу, рядом',hintTap:'Коснитесь стиха — под ним раскроется второй перевод. Коснитесь ещё раз, чтобы скрыть.',hintStat:'Второй перевод виден всегда: на компьютере в две колонки, на телефоне под каждым стихом.'},
 en:{btn:'Compare',title:'Compare translations',on:'Turn on comparison',second:'Second translation',always:'Show side by side right away',hintTap:'Tap a verse to open the second translation under it. Tap again to hide.',hintStat:'The second translation is always visible: two columns on desktop, below each verse on a phone.'},
 hy:{btn:'Համեմատություն',title:'Թարգմանությունների համեմատություն',on:'Միացնել համեմատությունը',second:'Երկրորդ թարգմանություն',always:'Միանգամից ցույց տալ կողք կողքի',hintTap:'Հպեք համարին՝ երկրորդ թարգմանությունը կբացվի ներքևում։ Կրկին հպեք՝ թաքցնելու համար։',hintStat:'Երկրորդ թարգմանությունը միշտ երևում է՝ համակարգչում երկու սյունակով, հեռախոսում՝ համարի տակ։'},
 de:{btn:'Vergleich',title:'Übersetzungen vergleichen',on:'Vergleich einschalten',second:'Zweite Übersetzung',always:'Sofort nebeneinander anzeigen',hintTap:'Tippen Sie auf einen Vers. Darunter erscheint die zweite Übersetzung. Tippen Sie erneut, um sie auszublenden.',hintStat:'Die zweite Übersetzung ist immer sichtbar: am Computer zwei Spalten, am Handy unter dem Vers.'}
};
const CL=k=>(CMPL[lang()]||CMPL.ru)[k];
const CMPLANG={cass:'ru',arar:'hy',nasb:'en',elb:'de',rbo:'ru',syn:'ru'};
const COMPARE_LANGUAGES={
 ru:{ru:'Русский',en:'English',hy:'Հայերեն',de:'Deutsch'},
 en:{ru:'Russian',en:'English',hy:'Armenian',de:'German'},
 hy:{ru:'Ռուսերեն',en:'Անգլերեն',hy:'Հայերեն',de:'Գերմաներեն'},
 de:{ru:'Russisch',en:'Englisch',hy:'Armenisch',de:'Deutsch'}
};
const cmpName=kind=>COMPARE_LANGUAGES[lang()][CMPLANG[kind]]+' · '+(lang()==='ru'&&kind==='arar'?'Նոր Արարատ 2018':sourceLabel(kind));
const dataOf=k=>k==='cass'?CASSIAN:k==='arar'?ARARAT:k==='nasb'?NASB:k==='rbo'?RBO:k==='syn'?SYNODAL:ELB1905;
function cmpOptions(){return Object.keys(CMPLANG).filter(k=>k!==br.mode&&bookAvailable(B(),k)&&br.chapter<=chapterCount(B(),k))}
function cmpKey(){
 const options=cmpOptions(),preferred=br.mode==='cass'?'arar':'cass';
 return options.includes(cmp.k)?cmp.k:options.includes(preferred)?preferred:options[0]
}
function saveCmp(){try{localStorage.setItem(CMPKEY,JSON.stringify(cmp))}catch(e){}}
function cmpRail(){const b=q('#brRb [data-a="cmp"]');if(b)b.classList.toggle('on',!!cmp.on)}
function toggleAlt(a){
 const d=a.querySelector(':scope>.br-alt'),button=a.querySelector('.br-alt-toggle');
 if(!d||!button||cmp.stat)return;
 const expanded=a.classList.toggle('alt-open');
 button.setAttribute('aria-expanded',String(expanded));
 d.inert=!expanded;
}
function applyCmp(){const r=q('#brReader');if(!r)return;
 document.body.classList.toggle('br-cmp',!!cmp.on);document.body.classList.toggle('br-cmp-static',!!(cmp.on&&cmp.stat));cmpRail();
 r.querySelector('.br-compare-labels')?.remove();
 const k=cmpKey();
 qa('#brReader .br-alt,#brReader .br-alt-toggle').forEach(x=>x.remove());
 qa('#brReader .has-alt,#brReader .alt-open').forEach(x=>x.classList.remove('has-alt','alt-open'));
 if(!cmp.on||!k)return;
 const b=br.book,c=br.chapter;
 if(!bookReady(k,b)){loadBible(k,b).then(()=>{if(cmp.on&&cmpKey()===k&&br.book===b&&br.chapter===c)applyCmp()});return}
 const ch=(dataOf(k)[br.book]||{})[br.chapter]||{},lg=CMPLANG[k],nm=cmpName(k);
 if(cmp.stat&&r.querySelector('.br-verse')){
  const labels=document.createElement('div');labels.className='br-compare-labels';
  labels.innerHTML='<span>'+esc(cmpName(br.mode))+'</span><span>'+esc(nm)+'</span>';
  r.prepend(labels);
 }
 qa('#brReader .br-verse').forEach(a=>{const v=+a.id.slice(4),canon=localCanonical(br.mode,b,c,v),sets=canon.map(r=>canonicalRefs(k,r.b,r.c,r.v)),mapped=uniqueRefs(sets.flat()),rows=mapped.map(r=>readLocalRef(k,r)),t=canon.length&&sets.every(x=>x.length)&&mapped.length&&rows.every(Boolean)?rows.map(r=>((r.label!==String(r.v)||r.c!==c||r.v!==v)?'['+r.c+':'+r.label+'] ':'')+r.raw).join(' '):'';
  const d=document.createElement('div');d.className='br-alt';d.id='br-alt-'+v;d.inert=!cmp.stat;
  d.innerHTML='<div class="br-alt-in"><div class="br-alt-box"><div class="br-src alt">'+esc(nm)+'</div><div class="br-vtext" lang="'+lg+'">'+(t?verseMarkup(t,k):'<i class="br-alt-no">'+esc(noRef())+'</i>')+'</div></div></div>';
  a.appendChild(d);a.classList.add('has-alt');
  if(!cmp.stat){
   const button=document.createElement('button');
   button.type='button';button.className='br-alt-toggle';
   button.setAttribute('aria-label',CL('second')+': '+nm+' · '+NV('verse')+' '+v);
   button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',d.id);
   button.innerHTML='<svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M5 2v12m-3-3 3 3 3-3M11 14V2m-3 3 3-3 3 3"/></svg>';
   button.onclick=()=>toggleAlt(a);
   a.querySelector(':scope>.br-vtext')?.appendChild(button);
  }
 })
}
function cmpPop(){const k=cmpKey();
 let h='<h5>'+esc(CL('title'))+'</h5><div class="bp-list"><button type="button" class="bp-i'+(cmp.on?' on':'')+'" data-x="on" aria-pressed="'+cmp.on+'">'+'<span class="cmp-check" aria-hidden="true">\u2713</span><span>'+esc(CL('on'))+'</span>'+'</button></div>';
 if(cmp.on&&k){h+='<h5>'+esc(CL('second'))+'</h5><div class="bp-list">'+cmpOptions().map(x=>'<button type="button" class="bp-i'+(x===k?' on':'')+'" data-x="lang" aria-pressed="'+(x===k)+'" data-v="'+x+'">'+esc(cmpName(x))+'</button>').join('')+'</div><div class="bp-list"><button type="button" class="bp-i'+(cmp.stat?' on':'')+'" data-x="stat" aria-pressed="'+cmp.stat+'">'+'<span class="cmp-check" aria-hidden="true">\u2713</span><span>'+esc(CL('always'))+'</span>'+'</button></div><p class="bp-h">'+esc(cmp.stat?CL('hintStat'):CL('hintTap'))+'</p>'}
 return h}
function cmpAct(a,v){
 // Inline comparison expands every preceding verse. Keep the primary text
 // that was being read in place while changing that layout.
 const line=Math.min(innerHeight*.35,140);
 const row=a==='stat'||(a==='on'&&cmp.stat)?qa('#brReader .br-verse').find(verse=>{
  const rect=verse.getBoundingClientRect();return rect.bottom>line&&rect.top<innerHeight*.65;
 }):null;
 const anchor=row?.querySelector(':scope>.br-vtext'),offset=anchor?.getBoundingClientRect().top;
 if(a==='on')cmp.on=!cmp.on;else if(a==='lang')cmp.k=v;else if(a==='stat')cmp.stat=!cmp.stat;
 saveCmp();applyCmp();
 if(anchor?.isConnected){
  const delta=anchor.getBoundingClientRect().top-offset;
  if(Math.abs(delta)>.5){suppressPlace();scrollBy({top:delta,behavior:'instant'})}
 }
}
/* tap on a verse toggles the second translation; delayed so a double-tap (like) does not flicker it */
document.addEventListener('click',e=>{if(!cmp.on||cmp.stat||q('#brPop.open[data-k="cmp"]'))return;const t=e.target;if(!t.closest)return;const a=t.closest('#brReader .br-verse');if(!a||t.closest('button,a'))return;
 try{if(String(getSelection()).length)return}catch(x){}
 if(a._ct){clearTimeout(a._ct);a._ct=0;return}
 a._ct=setTimeout(()=>{a._ct=0;toggleAlt(a)},340)});
markLikes();

window.vaheAudioOpenText=async function(book,chapter,collection,unit){
 if(!BOOKS.some(b=>b.k===book))return false;
 const mode={synodal:'syn',cassian:'cass',rbo:'rbo'}[collection];
 if(!await window.__readerNav(book,chapter||1,null))return false;
 if(!mode){openCommentary(null);selectedComAuthor=collection==='chrysostom'?'chrysostom':'default';
 if(collection==='chrysostom'&&Number.isInteger(unit)&&CHRYSOSTOM_CATALOGS.has(book)){const data=await comLoad(book,'ru','chrysostom');const index=data.h.findIndex(x=>x.n===unit);if(index>=0)selectedHomilies.set(book,index)}updateCommentary()}
 return true;
};

window.readerMounted=Promise.resolve(mount(false));
document.addEventListener('reader-visible',()=>{
 // Reloading at the end should show the settled illustration without replaying the quake.
 const skull=q('#end .skull').getBoundingClientRect();
 if(scrollY>0 && skull.top>=0 && skull.top+skull.height*.85<=innerHeight){
  q('#end').classList.add('in','restored');
 }else initReflectionAnimation();
},{once:true});
})();

/* Затухание у краёв списка книг. */
(()=>{const fade=window.__fadePop=p=>{p.classList.toggle('sb-t',p.scrollTop>6);p.classList.toggle('sb-b',p.scrollTop+p.clientHeight<p.scrollHeight-6)};
document.addEventListener('scroll',e=>{const p=e.target;if(!p||p.id!=='brPop')return;fade(p)},true)})();
