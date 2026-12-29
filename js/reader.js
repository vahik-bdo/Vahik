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
const I18N={"ru":{"title":"Библия","book":"Книга","chapter":"Глава","translation":"Перевод","cass":"Епископ Кассиан (Безобразов)","search":"Поиск","searchPh":"Текст или Матфей 1:3","settings":"Вид","theme":"Тема","font":"Размер текста","frameHelp":"Если встроенная страница не отображается из-за настроек браузера, откройте источник в новой вкладке.","openSource":"Открыть источник","close":"Закрыть","prev":"Предыдущая глава","next":"Следующая глава","sources":"Источники","law":"Пятикнижие","history":"Исторические книги","wisdom":"Книги мудрости","prophets":"Пророки","gospels":"Евангелия","acts":"Труды Апостолов","catholic":"Соборные послания","paul":"Послания Павла","rev":"Апокалипсис","results":"Результаты","nothing":"Ничего не найдено","verse":"стих","verses":"стихи","backToTop":"Наверх","loading":"Загрузка…","bookmark":"Закладка","copied":"Ссылка на место скопирована"},"en":{"title":"Bible","book":"Book","chapter":"Chapter","translation":"Translation","cass":"Cassian","search":"Search","searchPh":"Text or Matthew 1:3","settings":"View","theme":"Theme","font":"Text size","frameHelp":"If your browser settings prevent the embedded page from appearing, open the source in a new tab.","openSource":"Open source","close":"Close","prev":"Previous chapter","next":"Next chapter","sources":"Sources","law":"Pentateuch","history":"Historical Books","wisdom":"Wisdom Books","prophets":"Prophets","gospels":"Gospels","acts":"Acts","catholic":"Catholic Epistles","paul":"Pauline Epistles","rev":"Revelation","results":"Results","nothing":"Nothing found","verse":"verse","verses":"verses","backToTop":"Back to top","loading":"Loading…","bookmark":"Bookmark","copied":"Link to this passage copied"},"hy":{"title":"Աստվածաշունչ","book":"Գիրք","chapter":"Գլուխ","translation":"Թարգմանություն","cass":"Կասիան","search":"Որոնում","searchPh":"Տեքստ կամ Մատթեոս 1:3","settings":"Տեսք","theme":"Թեմա","font":"Տեքստի չափ","frameHelp":"Եթե զննարկչի կարգավորումների պատճառով ներկառուցված էջը չի երևում, բացեք աղբյուրը նոր ներդիրում։","openSource":"Բացել աղբյուրը","close":"Փակել","prev":"Նախորդ գլուխ","next":"Հաջորդ գլուխ","sources":"Աղբյուրներ","law":"Հնգամատյան","history":"Պատմական գրքեր","wisdom":"Իմաստության գրքեր","prophets":"Մարգարեներ","gospels":"Ավետարաններ","acts":"Գործք առաքելոց","catholic":"Ընդհանրական թղթեր","paul":"Պողոսի թղթեր","rev":"Հայտնություն","results":"Արդյունքներ","nothing":"Ոչինչ չի գտնվել","verse":"համար","verses":"համարներ","backToTop":"Վերև","loading":"Բեռնվում է…","bookmark":"Էջանիշ","copied":"Հատվածի հղումը պատճենված է"},"de":{"title":"Bibel","book":"Buch","chapter":"Kapitel","translation":"Übersetzung","cass":"Kassian","search":"Suche","searchPh":"Text oder Mt 1:3","settings":"Ansicht","theme":"Thema","font":"Textgröße","frameHelp":"Falls die eingebettete Seite wegen Ihrer Browsereinstellungen nicht angezeigt wird, öffnen Sie die Quelle in einem neuen Tab.","openSource":"Quelle öffnen","close":"Schließen","prev":"Vorheriges Kapitel","next":"Nächstes Kapitel","sources":"Quellen","law":"Pentateuch","history":"Geschichtsbücher","wisdom":"Weisheitsbücher","prophets":"Propheten","gospels":"Evangelien","acts":"Apostelgeschichte","catholic":"Katholische Briefe","paul":"Paulusbriefe","rev":"Offenbarung","results":"Ergebnisse","nothing":"Nichts gefunden","verse":"Vers","verses":"Verse","backToTop":"Nach oben","loading":"Laden…","bookmark":"Lesezeichen","copied":"Link zur Textstelle kopiert"}};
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
function placeIntent(e){if(!e.isTrusted||!placeContext)return;if(e.target?.closest?.('button,input,textarea,select,[contenteditable],#brRail,#brPop,#dock,#panel,#npanel,#hpanel,#ppanel,#rpanel,#vaheMobileNav,#vaheMobileMore'))return;placeIntentUntil=performance.now()+2500}
addEventListener('wheel',placeIntent,{passive:true});addEventListener('touchmove',placeIntent,{passive:true});addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key))placeIntent(e)});addEventListener('scroll',()=>{if(performance.now()>placeIntentUntil||!placeContext)return;placeTouched=true;clearTimeout(placeTimer);placeTimer=setTimeout(rememberSettledPlace,240)},{passive:true});addEventListener('pagehide',()=>{if(placeTouched&&placeTimer){clearTimeout(placeTimer);rememberSettledPlace()}});

addEventListener('online',()=>{
 if(NTBK[br.mode+'/'+br.book]?.err){
  delete NTBK[br.mode+'/'+br.book];
  render();
 }
});
function render(){
 window.closeVerseActions?.();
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
   h+=comChapterEntries(d).map(({c,s,e})=>{const z=e[0]||s,local=comLocalRefs(c,s,z).find(r=>r.c===+br.chapter&&readLocalRef(br.mode,r));return `<section class="com-v" data-audio-chapter="${c}" data-audio-block="${s}"${local?' data-v="'+local.v+'"':''}><button type="button" class="com-vn"${local?' data-v="'+local.v+'"':' disabled'}>${esc(comLocalLabel(c,s,z))}</button>${comGrp(c,s,z)}<div class="com-qt">${esc(comVText(c,s,z))}</div>${comParas(e)}</section>`}).join('')||`<div class="com-none">${esc(T('noCommentary'))}</div>`;
   q('#brComPos').textContent=`${comX('chap')} ${br.chapter}`;q('#brComPrev').disabled=br.chapter<=1;q('#brComNext').disabled=br.chapter>=chapterCount(B())}
  body.innerHTML=h+'</div>';body.scrollTop=0;
  if(locale==='ru'&&authorKey==='default'){const f=vm?comEntry(d,br.verse||1):null,c=f?f.c:br.chapter;if(!vm||f)audioLibrary.commentary(body,locale,k==='rev'?'andrew-caesarea':'theophylact',k,c,f?f.s:null,null,d.c||null)}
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
 const autoFocus=!matchMedia('(any-pointer:coarse)').matches;
 clearTimeout(searchCleanupTimer);searchCleanupTimer=0;
 ensureOverlays();
 if(q('#brSearch.open')){if(autoFocus)q('#brSearchInput').focus({preventScroll:true});return}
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
 if(autoFocus)input.focus({preventScroll:true});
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
const yieldSearch=()=>window.scheduler?.yield?.()??new Promise(resolve=>setTimeout(resolve,0));
function searchIndex(kind,data,L,HL){
 // A recovered book changes the snapshot. Keep only the latest job for each edition.
 const key=kind+'/'+L+(HL?'/L':''),scope=Object.keys(data).sort().join(',');
 if(SIDX[key]?.scope===scope)return SIDX[key].job;
 const job=buildIndex(kind,data,L,HL).catch(error=>{
  if(SIDX[key]?.job===job)delete SIDX[key];
  throw error;
 });
 SIDX[key]={scope,job};
 return job;
}
async function buildIndex(kind,data,L,HL){const verses=[],df=new Map(),stems=new Map();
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
 return {verses,df,stems,N:verses.length,L,HL,vocab:[...df.keys()]}}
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
function showSearchCoverage(out,n,m,Lg,retry){
 const [message,label]=({
  ru:['Поиск только по доступным книгам ('+n+' из '+m+').','Повторить загрузку'],
  en:['Searching available books only ('+n+' of '+m+').','Retry download'],
  hy:['Որոնում միայն հասանելի գրքերում ('+n+'՝ '+m+'-ից)։','Կրկին բեռնել'],
  de:['Suche nur in verfügbaren Büchern ('+n+' von '+m+').','Erneut laden']
 })[Lg]||[];
 const banner=document.createElement('div'),button=document.createElement('button');
 banner.id='brSearchCoverage';banner.className='br-sect-sub';banner.setAttribute('role','status');
 banner.textContent=(message||n+' / '+m)+' ';
 button.type='button';button.className='btn';button.textContent=label||'Retry';button.onclick=retry;
 banner.append(button);out.prepend(banner);out.scrollTop=0;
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
 const books=ref?[ref.bk]:ntBooks(kind);
 const retry=()=>{
  if(!current())return;
  for(const book of books)if(NTBK[kind+'/'+book]?.err)delete NTBK[kind+'/'+book];
  return doSearch();
 };
 if(!ready()){
  out.innerHTML='<div class="br-empty">'+esc(NTWAIT[Lg]||NTWAIT.ru)+'</div>';
  await loadBible(kind,ref?.bk);
  if(!current())return;
 }
 const available=books.filter(b=>NTBK[kind+'/'+b]===true&&data[b]);
 if(!available.length){showRetry(out,retry);return}
 if(ref){showSearchItems(out,referenceItems(data,kind,ref,names,SI));return}
 const snapshot=Object.fromEntries(available.map(b=>[b,data[b]]));
 const ix=await searchIndex(kind,snapshot,Lg,!!HL);
 if(!current())return;
 const items=[];
 const bk=resolveBook(raw0);
 if(bk&&nz(raw0).replace(/[\s.]/g,'').length>=3){const bo=BOOKS.find(b=>b.k===bk),nm=names[bk]||BRBN.ru[bk];if(bo&&snapshot[bk])items.push({bk,ch:1,v:'1',a:1,kind,html:`<b>${esc(SI.book)}: ${esc(nm)}</b><span>${chapterCount(bo)} · ${esc(SI.ref)} 1</span>`})}
 const R=runSearch(raw,ix);const cmp=(x,y)=>y.score-x.score;R.full.sort(cmp);R.part.sort(cmp);
 const total=R.full.length;const mk=(x,part)=>{const sn=snippetOf(x.vs,x.pos),nm=names[x.vs.bk]||BRBN.ru[x.vs.bk];const chip=part&&x.n?`<i class="br-chip">${x.hit} ${esc(SI.of)} ${x.n} ${esc(SI.words)}</i>`:'';return {bk:x.vs.bk,ch:x.vs.ch,v:x.vs.v,a:+(String(x.vs.v).match(/\d+/)||[1])[0],kind,part:!!part,html:`<b>${esc(nm)} ${x.vs.ch}:${esc(x.vs.v)} · ${esc(sourceLabel(kind))}${chip}</b><span>${hl2(sn,R.hl)}</span>`}};
 const sect=(cls,label,cnt,sub)=>({head:true,html:`<div class="br-sect ${cls}"><span class="br-sect-i" aria-hidden="true"></span><span class="br-sect-t">${esc(label)}</span><span class="br-sect-n">${cnt}</span></div>${sub?`<div class="br-sect-sub">${esc(sub)}</div>`:''}`});
 if(total){items.push(sect('full',SI.full,total));R.full.slice(0,150).forEach(x=>items.push(mk(x,false)))}
 if(R.part.length&&total<12){const shown=Math.min(R.part.length,40);items.push(sect('part',SI.partial,R.part.length,total?'':SI.none));R.part.slice(0,40).forEach(x=>items.push(mk(x,true)));if(R.part.length>shown)items.push({head:true,html:`<div class="br-sect-sub br-sect-more">${esc(SI.more)} ${shown} ${esc(SI.of)} ${R.part.length}</div>`})}
 showSearchItems(out,items);
 if(available.length<books.length)showSearchCoverage(out,available.length,books.length,Lg,retry);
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
function zenOn(){document.body.classList.remove('zen-return');document.body.classList.add('zen');zenAt=Date.now();try{const s=getSelection();s&&s.removeAllRanges()}catch(e){}}
let returnTimer;
function zenOff(){
  const body=document.body;
  body.classList.remove('zen');
  if(!body.isConnected||zenReducedMotion?.matches)return;
  clearTimeout(returnTimer);
  body.classList.add('zen-return');
  returnTimer=setTimeout(()=>body.classList.remove('zen-return'),650);
}
const ZEN_TAP_GAP = 900;
const zenReducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');

function zenGlassElement(tag, attrs){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [name,value] of Object.entries(attrs))node.setAttribute(name,value);
  return node;
}
function makeZenGlass(x,y){
  const width=document.documentElement.clientWidth;
  const height=window.innerHeight;
  const pane=zenGlassElement('svg',{
    'aria-hidden':'true',viewBox:`${-x} ${-y} ${width} ${height}`,'data-zen-glass':'',
  });
  Object.assign(pane.style,{
    position:'fixed',left:'0',top:'0',width:width+'px',height:height+'px',
    overflow:'hidden',pointerEvents:'none',zIndex:'1000',
  });
  document.body.append(pane);

  const svg=zenGlassElement;
  const perimeter=[];
  const origin=[0,0];
  const corners=[[-x,-y],[width-x,-y],[width-x,height-y],[-x,height-y]];
  function along(a,b,t){
    return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  }
  for(const [i,corner] of corners.entries()){
    const next=corners[(i+1)%4];
    const count=Math.max(4,Math.ceil(Math.hypot(next[0]-corner[0],next[1]-corner[1])/130));
    for(let j=0;j<count;j++){
      const jitter=j?(Math.random()-.5)*.64:0;
      perimeter.push(along(corner,next,(j+jitter)/count));
    }
  }
  const rings=[[],[],[],perimeter];
  for(const edge of perimeter){
    const distance=Math.max(1,Math.hypot(...edge));
    const core=Math.min(.14,(10+Math.random()*17)/distance);
    rings[0].push(along(origin,edge,core));
    rings[1].push(along(origin,edge,.18+Math.random()*.16));
    rings[2].push(along(origin,edge,.47+Math.random()*.32));
  }
  const point=p=>p.map(v=>v.toFixed(2)).join(' ');
  const tint='var(--head, #c4deee)';
  let timer;
  function remove(){
    clearTimeout(timer);
    pane.remove();
  }
  function fracture(vertices,opacity,duration,weight){
    const line=svg('path',{
      d:'M'+vertices.map(point).join(' L'),fill:'none',stroke:tint,
      'stroke-width':weight,'stroke-opacity':opacity,'stroke-dasharray':'1 1',
      'stroke-linecap':'round',pathLength:1,
    });
    pane.append(line);
    if(!zenReducedMotion?.matches){
      line.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration,easing:'ease-out'});
    }
  }
  function crack(hit){
    clearTimeout(timer);
    for(const [i,tip] of rings[0].entries()){
      const next=(i+1)%perimeter.length;
      const bend=along(tip,rings[0][next],.38);
      if(hit===1){
        if(i%4===0)fracture([origin,along(origin,bend,.56),tip],.94,130,1);
        if(i%4===1)fracture([along(origin,rings[0][i-1],.63),bend],.72,175,.65);
      }else{
        const mid=rings[1][i];
        const end=rings[2][i];
        if(i%4!==0)fracture([origin,tip],.72,95,.7);
        if(i%3!==1)fracture([tip,mid,end],.76,235,.9);
        if(i%3===0)fracture([mid,along(mid,rings[2][next],.6)],.62,270,.65);
        fracture([tip,rings[0][next]],.65,165,.65);
        if(i%2===0)fracture([mid,rings[1][next]],.52,245,.65);
      }
    }
    timer=setTimeout(heal,ZEN_TAP_GAP);
  }
  function heal(){
    clearTimeout(timer);
    if(!pane.isConnected||pane.dataset.zenGlass==='healing')return;
    pane.dataset.zenGlass='healing';
    if(zenReducedMotion?.matches){remove();return}
    for(const line of pane.querySelectorAll('path')){
      line.animate([{strokeDashoffset:0,opacity:1},{strokeDashoffset:.35,opacity:.6,offset:.58},
        {strokeDashoffset:1,opacity:0}],{duration:900,easing:'ease-in-out',fill:'forwards'});
    }
    timer=setTimeout(remove,920);
  }
  const pieces=[];
  function shard(vertices,edge,small){
    const cx=vertices.reduce((sum,p)=>sum+p[0],0)/vertices.length;
    const cy=vertices.reduce((sum,p)=>sum+p[1],0)/vertices.length;
    const path=new Path2D();
    for(const [px,py] of vertices)path.lineTo(px-cx,py-cy);
    path.closePath();
    const speed=(small?125:62)+Math.random()*74;
    const factor=speed/Math.max(1,Math.hypot(...edge));
    const dx=edge[0]*factor;
    const dy=edge[1]*factor-36;
    const spin=(Math.random()-.5)*(small?155:58);
    const tilt=35+Math.random()*46;
    pieces.push({cx,cy,path,dx,dy,spin:spin*Math.PI/180,tilt:tilt*Math.PI/180,
      duration:570+Math.random()*130,alpha:.4+Math.random()*.6});
  }
  function breakGlass(){
    clearTimeout(timer);
    if(zenReducedMotion?.matches||typeof Path2D==='undefined'){remove();return}
    const layer=document.createElement('canvas');
    const scale=Math.min(devicePixelRatio||1,2,Math.sqrt(1500000/(width*height)));
    layer.width=Math.round(width*scale);
    layer.height=Math.round(height*scale);
    layer.style.cssText=pane.style.cssText;
    layer.dataset.zenGlass='shattered';
    layer.setAttribute('aria-hidden','true');
    // Rasterize the small polygons together before compositing the overlay.
    const ctx=layer.getContext('2d',{willReadFrequently:true});
    if(!ctx){remove();return}
    const edgeColor=getComputedStyle(pane).getPropertyValue('--head').trim()||'#c4deee';
    pane.replaceWith(layer);
    for(const [i,edge] of perimeter.entries()){
      const next=(i+1)%perimeter.length;
      shard([origin,rings[0][i],rings[0][next]],edge,true);
      for(let band=1;band<rings.length;band++){
        const a=rings[band-1][i], b=rings[band][i];
        const c=rings[band][next], d=rings[band-1][next];
        if((band+i)%3===0){
          shard([a,b,c],edge,band===1);
          shard([a,c,d],perimeter[next],band===1);
        }else{
          shard([a,b,c,d],edge,band===1);
        }
      }
    }
    // One time-based pass for all fragments, with no per-frame DOM updates.
    const start=performance.now();
    function paint(now){
      const elapsed=Math.max(0,now-start);
      if(elapsed>=700){layer.remove();return}
      ctx.resetTransform();
      ctx.clearRect(0,0,layer.width,layer.height);
      ctx.strokeStyle=edgeColor;
      ctx.fillStyle='#e6f6ff';
      ctx.lineWidth=.72;
      for(const p of pieces){
        if(elapsed>=p.duration)continue;
        const t=Math.max(0,(elapsed/p.duration-.08)/.92);
        const a=Math.cos(p.spin*t)*scale,b=Math.sin(p.spin*t)*scale;
        const tilt=Math.cos(p.tilt*t);
        ctx.setTransform(a*tilt,b*tilt,-b,a,(x+p.cx+p.dx*t)*scale,(y+p.cy+p.dy*t+185*t*t)*scale);
        ctx.globalAlpha=(1-t*t)*p.alpha*(.08+.16*Math.sin(p.tilt*t*3)**2);
        ctx.fill(p.path);
        ctx.globalAlpha=(1-t*t)*.57;
        ctx.stroke(p.path);
      }
      requestAnimationFrame(paint);
    }
    paint(start);
    return true;
  }
  return {crack,heal,breakGlass,remove};
}


let zenSound;
function playZenGlass(){
  if(!zenSound)zenSound=new Audio('data:audio/wav;base64,UklGRiTCAQBXQVZFZm10IBAAAAABAAEAgLsAAAB3AQACABAAZGF0YQDCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAD//wAAAQABAAAAAAAAAAEAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAAA//8AAAEAAQAAAP//AAABAAEA//8AAAEAAQAAAP//AAABAAEAAAD//wAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAD//wAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAABAAAA/////wEAAQAAAP//AAABAAAA//8AAAEAAQD/////AQABAAAA//8AAAEAAQD//wAAAQABAAAA//8AAAEAAAD//wAAAQABAP////8AAAEAAQAAAP//AAABAAEAAAD//wAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8AAAEAAAD/////AQABAAAA//8AAAEAAAAAAAAAAAAAAAAAAAABAAAA//8AAAEAAQAAAAAAAAABAAAAAAAAAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAP//AAABAAEAAAD//wAAAQABAAAA//8AAAEAAQD/////AAABAAAA//8AAAEAAQAAAP//AAABAAAA//8AAAEAAQAAAP//AAABAAAAAAD//wAAAAAAAP//AAAAAAAA//8AAAEAAQD/////AAABAAAA/v///wEAAQD///7/AQACAAAA/v///wEAAQD/////AAABAP////8BAAEA/////wEAAgD///7/AAACAAEA/f/+/wIAAwAAAP3///8DAAIA///+////AQABAAEA///+////AQABAAAA/v///wAAAAABAAAA///+/wAAAwABAPv//P8EAAYA/P/4/wIACwABAPL/+f8MAAsA9f/v/wYAFAAAAO3/+/8SAAgA7v/z/w8ADwDx/+3/DgAaAPf/3v/+/yMADQDg/+n/GwAfAO7/3P8IACMA/v/d//3/JwAPANr/5f8gACgA7v/S/wAAKgAPAOL/7f8TABMA8v/t/wcADwD9//n/CgAHAPD/7v8LABYA+f/l//7/GAAGAOb/8P8WABYA8P/i/wUAIQAHAOD/5/8SACEAAwDl/+3/BAAIAAEACAAPAPr/3P/u/ywAOgDs/6X/2f9OAFQA0/+K//X/eABCAJn/g/8uAJoAHwB4/6T/WQB8AN3/cf/X/2UASAC//6X/GQBiABMAp/+1/xoARgAQANn/5/8KAAkA/f8NAA8A0v+j//b/hABwAJr/G//L/88AqQCC/xf/EgDsAE0ANP9o/5MAyQCm//3+2v/TAGEAVP9p/2YAnQDI/2L/EQCbABMAZ/+6/3AASwCV/5T/TQB6AL//Uf/3/7AASgBb/1r/VgDZAB4ANP9g/04ApQAEAGn/rP9WAHQA9v+e/87/GAAWAPr/BQAUAPr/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HgADAPr/+f/8/wkAAADx/wsAFgDy//b/BAAEABcAAAD7/w8A7v/t/wwA///5/wMA/P8EAAkA+/8FAP7/7f8FAAcA9v8CAAQAAwANAPz/+P8NAPn/6//+/wEADwARAPT/8P/5////FgAXAPH/9f/+/+j/BgAYAAAAAAD7//z/BgD3//n/EwAOAPT/8f/3/wgAGAD+/+z/9f/4/woAEAD4//7/EAADAPv/+v/9/xEABwD6/wQA+v/2/wUABQAAAAcABwACAAcA+f/1/wYABQAKAAwA9P/z/wMABgALAP7/7P8DAAkA8v/9/wsACAAHAPn/8f8AAAgABAALAPz/6f8EAA0ABgAEAPX/AAALAPz/AwAHAPf//v8PAAEA9P/0//7/FgAMAPT//f8BAPz/BAABAP3/BwAEAPz////3//7/EQAHAPr/+v/5///////+/w0AAwDy//7/BAAAAAEAAgAFAAMA+//4//7/BgAKAAgA+f/4/wYABgAIAAEA9v8GAA0AAgD9/wIABAD+//3/+v/1//z/CAAOAAYA9v/4/wAA//8BAAIACgAQAP//9//7//j/BQAXAA4A7//o//v/DAAVAAMA+f8JAAIAAQAGAPf/+P///wEACwADAPX//v8JAAkABwABAPz/AQD/////BAAAAAQACwD9//T/+f/8/wgABgD2////BgACAAIA//8EAAcA///3//v/AwACAAYAAQD3//3///8JABEAAAD5/wEACAANAAEA9P/1/wQADgACAPD/9/8MAA0A//8AAAUABQD6/+7/+/8LAAgABQACAPz/9v///xEAEwD+/+z/+v8GAAEACwAIAPv///8DAAQA/v/8/wgACAD7//H/AAANAAYABgAFAP3/9//3/wgADAD9//3/CwAGAPT/+P8CAAAA//8EAAkA///2/wMACAD8//r/BQALAP7/7//9/xYAEAD9//T/8f/7/wgADAAKAP///v8CAPv/+v8IABAABAD1//X/+v8BAAcABgAEAAAA///+//n/AwALAAUA/f/z//7/BwD8/wIADQAIAPn/9P8CAAwABQD7////BAD+///////9/wUACAADAPn/9/8CAAkAAgD5////BgD8//b/+/8EAAoACgAEAPn/8v8DABAABgD+//v/9//4////CAAGAPr/9v///wIA+/8BAAkABwABAPf//f8FAP//AwAGAPz/+f8AAAQABQABAAAABgACAP7/AgD+//z/BAAIAP7/+P8AAAgACQD6//r/CwADAPj/+/8DAAkAAgACAAIA+//7/wMACAACAAEABAABAAMA/P/9/wkAAgABAAQA+//3//3/CAAMAAIA+////wUAAgAAAAMA/v/+/wYAAAD8/wEABgAIAAEA/P8AAAMAAQAAAAIA/v///wMA/v8AAP7/AAAIAPr/+f8EAAEACAALAAMAAAD8////CQAIAP////8CAP7//v/8////CgAHAAAAAAD4//z/CAABAP3/AQAAAAIA///8/wIABAD//wEAAwD9/wIACAAHAAMA9f/4/wcABgAFAAIA9v/2////AgAIAAUA+v8BAAAA+f/9////BwAMAAMA+v/4//r/AAAJAAMAAAAFAAMACQAFAPv//v///wMABAD+//z//P8DAAMA/f///wcACwD8//n/AgD5//f//v8CAAsACQAFAAkA/f/w//L//v8RABwABgDh/+r/HQAnAPv/2//0/x4AEADl/+T/CwAaAAQA9//5/woAFwAAAO//8f/4/woACwD8/wAADwAJAPj//f8DAPj/+P8KABEABwD2//T/DwAQAPP/9P8CAAUAAwD8//P///8NAAgABgD9//n/DgAIAPP/8//6/wQACgAFAPz//v8DAAYABQDs/+3/FAAWAPv/8P/5/w8AEgAEAP7/+v/9/woACQD9//T/+/8LAAcA+f/4/wUACAD8//z/9//0/wUAFgAVAPL/7f8UABYAAgDt/+v//v8GABAABQDp//P/FAAdAPj/5/8GABgACADj/+v/IQAeAPn/9P/+/xEADADv//L/BAAOAA4A/f/w//z/EwALAPj//f/6//r/+P/3/xgAEwDw//T/BAAMAAEA9f8DABIABgDn//H/EgATAAsA+f/w////BwAIAPv/+P8PAAgA9v/6//v/BQAIAP7/AgAAAPb/+f8EAAkABwAEAPf/+P8AAPL/+/8PAAkA/v/o/+n/DQAYAAYA8v/y/wgAFQAEAPT/AgAKAP3/9f/5/wgADwAGAP7/AgAGAAAA8v/6/xQADADw//P//f8EAAcA+//+/w0ABADv/+//AwATABMA+//r/wIACQD9//n/8v8LABcA8P/o/wgAGAAKAPn/+/8FAAgA9v/7/xEAAwD+////+f8BAAQABAACAP7/AAD+//j/9v8IABUACQD2//D/BgAGAPn/CQALAP3/9//7/wYABwD//wIAFgAEAOP/+v8NAAgAAwDy//r/CwAFAAMAAAD4/wIACgD0//D/BwAKAAwACAD5/wEA+f/s/wYAFQADAO3/7f8HABEA+v/x/w4AGgAJAPD/1f/7/zkAJwDo/87//P8nAAwA6//0/woADgD+/+f/+P8gAA8A9v/z/+f/AAARAAcADQAEAAIADQAAAPz/AADz//7/GAAGAOf/5v/7/yEAIwDu/9n/+f8RABgA///p/wYACwD5//H/6/8PACQA///m//D/BAAOABAA+P/z/xAACAABAAIA+f8FAP7/+P8FAAcA+//p/wAAKQAhANj/vf8TAD0AFgDl/8////8cAAIA8f/z/xgAKAD5/83/6f8fACIAAgDb/+7/JwALAN7/7v8HABcAEwD9//b//v8CAAIABgD7/+v/+/8JAA4AHAD//93/8/8FAA8ACwDz/wMAIQACANL/6f8WABoADADn/+f/EgAHAPT/+v/9/wwAFgD9/+P/7/8DAAYABgADAAAA/P/0/woAIgD8/+D/AAATAAsA9v/n/wkAIgD+/9//8v8HABMADwDq/+//EwAPAPz/5//x/xgAFADy//H//f/5/wQABQD4/wkABQD1////AgAEAAIA+v/8/wQA///5/wgACwAEAPv/7P8CABQACAD4//H/BwAQAP//9f/5/wMACAAKAPb/6v///wcAAgD+////CQAJAPb/8v8KAAcAAgAJAOr/5/8EAAkAEgAIAOz/7f/9/wEADgAVAPj/+P8HAPz/AQD6//3/IQAPAOz/8f/6/wQACQAEAAMAAQD4//j//v/8/wMACwD4//D/+P/6/wkABwD5////+v/6/wkACgADAPj/8//5/wQA+//0/xIAFAD+//f/7f/4/wwAEQANAP7/8P/x////+//6/xIABwD6//r/6/8AABMABgACAPj/+v8GAAAAAgANAP7/6v/1//7/BAAOAPj/9v8JAP7/AQADAP7/EQAQAPr/9v/w//f/EAAKAP3/DAANAPX/6//4/wUADQAJAPn/+//7//n/CAAGAAYACAD0/+7//v8HAAAA//////j/BAD+//X/DwAQAP7/7//m/wIAFwAJAAIAAQDy//f/AwD3/wEADwAFAP7/8v/w/wUADwANAAgA+v/x//X//f8IAAwA/v/8/wkABAD4//n/BgAIAPj/+/////7/CQAHAP//+P/3/w0ABgD0//7/BQALAAUA9//1//z/DgANAAgACgDx/+j/AAASAAoAAAAJAP7/9/8DAPn/AgAPAAEA/v/y/+r/DwAWAPL/8v///wcACQD3//X/BAD+//n/BgD7//P/GAAWAPL/9//2//r/BQD3//7/DAADAPf//v8CAPX/BgAPAAIABgDw/+3/DwAAAPv/FQD6/+j/CgAIAPD//P8EAAgACADx//r/EgAFAAIA9//k/wAAEwAAAP//BgAAAAIAAQD2//3/DQAOAAAA8v/3//j///8PAAkA/v/4//3/BwD2//b/BQAIAAoACQD3/+X/AQAZAAMA9//t//X/FQD6/+j/CQAPAAgA+f/l//z/JAAdAO//6P/4//j/EQAIAPD/EgAIAOn///8EAAUADAD3//T/CwD6/+r/CgAJAAEADwDw/+7/EQABAPv/BwD6/wUABADg//T/GAARAAEA8f/o/wAAGgACAPL/BgD6//n/BgD1//7/FQAMAPb//P8DAP3/CQABAAAAEAD1/+7/CwAKAP3/AAD+////CgDy//D/DQADAAUAAgDp//v/FQANAPT//P8JAPv/AQD7/wIAHQAJAPP/8f/4/woAEAAKAP///P/1//j/DAAHAAQABQDv//b/CQAAAPj/+v8PABUA8f/p/wIAEQAPAPb/7v///wcABgD8//f/CAATAPv/6f/x/wAAFQAJAO////8MAPv/9v8FAA4ACgD4/+//BAD///r/CgD+//7/BgD0//T/BQALAAQA+v/t/wEAGAD7//j/CwAHAAIA6P/q/xIAHQADAPD/+P/7/wAAAwD6/wQABAD6//T/+v8QABAA///0/wYAEgD5//H//P8RAA4A7v/1/woADgAGAPH/+P8LAAUA+P/3//v/CgAPAPH/8/8NAAMA+//4//z/FgAMAOn/7v/8/wMAFAAGAPD/AgAFAPT//P8EAAIABwD4//L/BgAHAAQACwACAPz//f/2//3/BwABAAQABAD2//7/AwD8/woADgD+//j/9//2/wIACAD+/wgABQD1//j/9P8CABQABAD3//r///8DAA0ABgD1//v/AAADAP7/+P8KAAQA8f/6/wkACAAIAAgA/f/9//n/8v8AAAEACQAOAPr/9v/4//X//P8EAAkABwD8/+z/9/8LAAgAAwD3//n/CgAFAPr/+////wYACAD5//n/BwABAAEABwD3//T/BwAIAAEA/f/2//7/CQD///n/+f/+/w4ADAD7//j//P/+/wkACAD9/wQAAwD3//f/+/8AAAgAAgD5//3//f8CAAwA///4//v/BAAOAAAA/v8AAPb/AAAHAP3/9f/3/wMAGwASANn/5P8bAAwAAAADAOr/9v8MAPv/+//4//r/JAAOANj/9/8ZAAUA+//2//P/DgAKAO3//v/9//P/CQD5//j/EwABAPr/CQABAPf/8v/r/wMAHwACAOr//f///wUACgD2/wIADQD5//X/8v/2/xMABQDr//v/BwAGAAUA+//9/wcABQD4//f//f/9/w0ABwDz//r/9v/+/w8AAAAEAAoA+v/1/wQACQD5/wEADwAFAAIA9v/1/w0ACwD2//T/BQAMAAIA/P/7//z/AAD1/+v//P8NABAAAwDt//r/CwD///r/BwAXAP3/5v/7/wAABAD///X/EwARAO3/7v/9//3/BQAIAPP/AAARAPL/9v8IAAUABwDy/+3/EAAKAPD/AQAOAAQABAD2//j/EQAAAO3/9v/8/wQAAADz/wIAFwAEAPL/9P/7/xAACAD2/wUABAD5//z/+v8CAA8ABgD3//7////8/wQAAwAKAAsA8f/v/wAACAANAAgA9f/1/wEA9f/w////BgAPAAAA5//5/xMACwADAAEA+f/+//v/9P8MABQABQAAAPf/8/8AAAQAAgAJAAIA9f/6//3/BgAVAAUA+P/8//j/+f/+////DgALAPj/+f/6//3/DAAGAPb//v8EAPP//P8LAAEAAQD7//v/CAD9//v/CAAGAP//9v/x//v/DwAMAP7/AQD7//3/BwD3//n/DgANAAgA/P/2/wMAAQD7/wIABQD///b/+f8CAAcABQD8/wQA///s/wAADgADAP7/+v/6////CgANAP7/9v/7//3/AwAIAAEA/f8EAAAA9v/7//////8HAAQA/f/9//X/BAASAP///v8CAAUACADo/+n/DQAMAPz//f/+//j/+/8BAAgACgDw/+3/BwAEAP7/+v/7/wsABAD2/wAACwAGAAMA+v/v/wAADQAEAPv/9f///wsA+v/z/wQACAACAAAA+v8EAAYA+P8CAAgA///3//L//P8FAAEA8//4/w8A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AgAOABYA8v/p/+n/9f8DAAAAHgAxABEA4P/N/+D//v8mACgAAgD7//j/8f/t/9v//v8lABEAFAAIAOz/6//o/wQAEQDu//T/EwAkABUA6f/Y/+H/AgAVAAkAEAAaABAA5//E/+f/FAAlAB8A9//1/wMA9P/z/+j///8wABUA+P/z/+z/AgAAAPb//v///woADwAQAAgA8f/i/+j/CQAGAPL/CwAYABEA+v/Z/+n/AgAJABgAEAABAAEA6//o//3/BwAZABYA/f/6//j/9v/5/wMAAwD1/wMAFAAYAAoA7//x//H/8/8BAAMAEQAdABcA8v/D/+b/JQAgAAMA8v/2/wcA8//h/wgAHAAOAAUA+f/6//n//f8KAAEA+f/0//3/AwADABkACwDw/+z/7P/5/wAAHAA3AA8A5f/V/+v/HAAOAPT/+f8AABEABwDp//f/DwAPAPr/7v8IABAABQD+//n//P/w//T/EQAYABEA/////wAA4v/n/wgAJQAlAPP/6P/2//L/BwAKAPv/9v/8/xQAEwD5//P/AwAKAO3/5v8JAB8AGwDz/+D/+P/1/wAAFgAKAA8ADgD5//f/5//l/wwAHQAVAAEA6P/v/wQABAD5//v//v8AABcAFgD4//L/9v/9//D/6/8VACkAFwDz/9f/8P8HAAcADAAGAAwADgD0/+3/8f/1/w0AGwAQAP3/7//v//r/BAD7//H///8PABUACAD5//z/9f/u/+//9v8dAC0ADQDs/9j/5/8CAAgAEgAVAAcA/f/2/+//8v8CABEAFQAKAPb/8P/+/wUAAQD6//X/BgATAAwA///4/wIAAADu/+v/+P8aACYACQDz/+f/7v/+/wQAEgAXAA0AAwDs/+L/9P8NABoADgAAAP3/8v/4/wsACQD8//j/BAALAAYABgAAAP7/+P/l//P/BgARACAAEAD7/+3/5v/8/wYABwAcAB4ABADj/9v/+P8NABAADAADAP3/9f/z//n/BAAGAPr/BQAKAPf//f8EAP7/9//n//v/FQALAAoADQAEAP3/8v/t//T/AwAZACAADQDq/9//+P8JAAsADwANAP//6//q//v/BwAOAAsAAgD7//j/BQANAAcAAADp/+r/BwAUABAABQACAAUA+P/n//D/DQAhABsABQDv/+z/+f///wEACAARAA8A+P/m/+v//P8QAA4A//////7/AQAHAP//8//s//j/EwAVAAkABgAFAAAA7v/p//7/DgAUABMABgD3/+r/6//4/wYAEgAXAA4A9P/h//D/BwAPAA0AAAD3//r/BwAOAP7/6v/u/wEACQAGAAwAEgAKAPj/5f/q////DgAXABMABQD7/+7/7P/5/wsAGwARAPn/7f/u//7/BQAEAAcAAgD+/wMABAAFAP//9P/z//r///8EAA8AEQAHAPv/7v/v//j/AwAQAA8ABQD///f/9f/7////CgAPAAcA/P/y//f/BAADAPr/9//+/wUABgAFAAQAAwD2/+n/8v///xgAKAAQAPD/4f/o//n/BQASABIACQABAPD/8P/2//v/CgAOAAAA9//6/wMABwD9//H/+v8CAAEADAANAAIA+//v/+v//f8RABoAHAALAPP/6f/o//P/BgAVABUACgAEAP7/8v/p/+//DQAeAAgA+f8BAAcAAADw/+z//P8JAA8ADQAGAAMAAAD4//D/8/8DABgAHQAIAPf/7v/m//P/AgAQACIADQD7//3/8f/w//T/+v8VABoABgD9//v/+//x/+v///8PABAADAAEAP3/9f/3//j/8//5/xIAIwAFAOn/7P/r//3/CQAFABQACwD+/wgA+//v/+v/8P8NABkADQAOAAUA7f/o/+//9/8HABkAHAACAO7/8//5//f/8////xYAIAANAOr/5f/r//X/BgADAAsAEwANAAwA6v/Z//f/BQAMABMAEgALAPL/8P/0/97/7v8cACoAFwD3/+3/9f/4//n/+/8LABEABAD+//n/+//8//P//P/+/wIAFAAaAAsA5f/n//v/6/8DABcACQAVAP//7f/8/+r/8f8QABsAHQD5/97/+/8FAPH///8fAAkA6v/0/wIAHgAIANX/AgAIAPH/IAAUAP3/8f/U/wwADADi/w8AEAAMAA0A6P/5//7/8v/8/xAAKwAAAOf//P/z/////P8PACUA6v/q/wUAEwAYANb/6v8NAPr/JQAHAPH/CQDm/wcACADh/xEAGwAXAP7/5P8MAPf/3v/5/xwANgADAOn/8//m/wAABAASACUA8P/e//f/FwAXAN3/6P8LABgAKQD0/+D//P/1/woA/f/s/xwAFwAIAAkA6v8AAAkA1//s/xsAJQAoAOn/xv/6//z/AgAsABgA8f/h/+//EQAIAOj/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BgARAOD/9/8kABcA9P/O//b/TgAGAKv//v86ABoA5//T/xAAHADf/+n/GwAUAP7/BwD2/+r//f/6/xQACgDk/xYADADc/wkADwDx/+j/+/82AB4Ayv/b/ywAIADe/9z/+/8nACQA4P/u/woA+P8GAPL/8P8iABoA+P/e/9//EgAZAPv/AQAFAAAAAgD6//3/AQABAP3/8/8OAAkA5P/5/w0AFQD6/9D/BQAyAA8A6v/x/w4ABQD0/+//BAAXAPn/CwAHANH/9v8XABQADwDk//T/GgABAPv/BgD3//f/DgD9/+7//v8MACIA///K//3/JgAGAPz/AQAJAAMA4P/y/xwA///0/xgACQDx/+7/8/8fABkA5//9/wMA+P8TAP3/7v8BAPz/DQAGAOL/AgArAAcA5P/y//v/CwAMAP3/FgD7/9r/CAAHAPb/BwAEABUACgDe//T/FQAHAPf/8P/z/wsAEAABAAAA9f/2/xMA/f/j/woAFQAQAA0A5v/w/wEA7P8LACEABwDv/+n/BQAMAOz/7/8aACQA9P/d//X/CgAcAAkA4f/y/wsAEQAMAOr/9/8ZAAMA8v/m//T/JAAaAO//5v/4/wAACgAUAAEAAQD6/+7/EAD8/+f/DAANABMAAwDa//b/EQAMAAYA7//s/wYAGQANAPX/+f8MAAoA6v/e/wQAHgAaAPz/4//0////DAAWAAQABgD+//b/9//g//z/JwAZAP7/5P/p//7/AwAOABAAAgDz//b/CAAPAPr/7v8TABQA6//r//f/EgAbAPb/8f/u//L/HQAWAPb//f8FAP3/7v/j/wQAMgAXAOv/7f/u//7/DQALABYA+//g//n/AQD6/wQAEAAXAAEA6v/v//z/CAAKAAQA8//q/wMAFwAMAPD/8f8MAAcA8v/q/wYAKAANAO//6v/w/wIABAAVABIA7P/x//v//f8DAP//EwAbAPT/4//2//j/CAAYAPj/9/8FAPz/EQABAOH//P8NAAAA/P/3//3/GAAGAOb/+//7//7/GAAOAAkA9f/n///////8/wAAEQAcAPP/5f/6/wUACQD9/wYADgD6//z/BwD+//D//P8TAAkA8//w/woAFgD2//n/AwDy/wYAEQALAAYA5//1/w0A9P/5/xAAEwAOAPD/3v///w4A//8JAAIA+f8LAP//+P/+//j/DwATAPP/8P8BAAsACQD6//X/BAD+//v/DwAEAPv//v/4/wIA+//7/xEABgD//wIA9//7//n//v8LAAAA/v8IAAoA+//j//3/HQALAP///P/6//r//v8LAP//9f8CAAsAAQDv/wgAEAD0//j/+P8EABAAAgAIAPj/6f8FAAYAAgAIAAAABQACAPX/AgAAAPn/DAALAPr/+P/0//z/DQAEAPn/BwAHAP///v/v//7/EgACAP3/+v/5/w8ACgD4//z//v8AAAcAAQD//wQA/v/1//f/AgAHAA0ACgD1//v////7/wgA///+/wgAAgADAAQA+//w//3/DAAIAAIA8f/9/w0A/v8EAPn/6v8BAAkABgACAP//CwAKAOj/5P8YAB8AAwD5/+7//f/4/+n/DwAVAPv/CgANAPb/8f/2//7/EQANAPn/AgABAPH/BAADAO7/AwAYAA8A9//o/wMAGgD8/9///f8VAAkACwD6//L/AQD4/wQACgD+/woACAAAAPX/6//6/woADAD9//7/AAD//w0AAQDy//f/BgAcAAcA5//1/xEACADt//L/AgALABAACAD+//T/9v8GAAQA+P///wwACAADAPj/7f/6/wcACwAHAPT//v8UAAUA8//t//b/FAAXAP//8v/7/woABAD3//f/BwAUAP//8//9/wAABQD+//r/AAD+/woAFAAHAO//6v/+/woADwAMAPz/9P/0/wIABAD6/wIAEAAPAPr/7P/4/wwADQD1//T/BAAHAAcA/v/4////AgD9//L/8/8HABUACwD6//z//v/3//n//v8HAAoA///7/wAA+//x//7/FgAMAPr/9//5/wcABAD2//3/AAAEAAsAAAD6/wAABgD+//D//P8NAA0AAAD4/wIA/f/z//3/DQAPAPv//f8LAPj/8v/2/wIAFwAIAPb/9v/9/wYAAQD+//j//v8QAP//9P8FAAoABQD2/+3//P8PAAkABAAIAPz//P/9//T/BQAJAPz/AAADAPr/9//9/wEADQAJAPj//v8DAAYAAgDz//r/AwAHAAUA/f8BAAYAAwD3//P//P8KABMABAD8////9v/4////AwAMAAoAAgD7//f/9f/6/woADgACAPr/+f/7/wUABAD///7/+f8FAAkA+/8GAA4AAgDx/+z//f8MAAwA///7////9//9/wYACAAIAAAABQD7/+///f8DAAQABAD9/wMABAD+/wAAAwD9//X/AQAJAP////8GAAkA/f/w//j/BQAJAAQABwAFAPP/9f/+//3/BQAGAAoACwD1//H/AAAEAAIABQADAAEAAQD9/wQAAADy//z/AQACAAUAAwALAAYA9f/w//3/CAAFAAkAAgD4//7//P/+/wAABAALAAIA/f/6//j//v8BAAoAAwD+/wEA+v////7/+f///wEABQADAP3/BQAJAAYA+v/w//z/BgAFAAMABgAKAP3/9P/3//7/CgAGAAMABQD5//X/+/8DAAkAAgAAAP//AQAEAAIAAAD5/wMACAD5//3/BwAMAAMA8//3/wAAAwAAAAIACgADAP///P/4//7/AwAKAAYA+//5//r//P/9/wcACwD6//r/AAACAAEA+P///w0ABQD2//n/BwAIAAEA/P/2//z/BgAJAAcA///9/wAA+v/3//v/BgALAP3/+/8DAAEA///+/wYABgD3//3/CAADAPv/+/8BAAIA///4//v/DgAMAAAA+v/y//z/CQAIAAUA//8AAAEA+v/0//v/CAALAAYA/f/3/wAAAwD9/wEAAQAAAAUAAgAAAP3/+f8CAAMA+//4//j/CAAMAP7/+//8/wEABwABAP//AgAAAP7/+//4//z/CwANAP3/+f/8/wAAAwD9/wIABAD4//z/BgAEAP///f8FAAYA/P/w//r/EQAKAP7//P/8/wUA///7/wEAAgANAAQA8v/1////DAAGAPn//P8DAAMA/v8AAAAA/P/+////CAAFAPf///8AAPz////9/wIACAAGAAIA/v/6/wAABQD7//f/BAAKAAQA9P/1/wgADAACAPv///8DAP3/+//+/wMABQD9//n//f8CAAkABgD+/////P/1//z/CwALAAEA/P/8/wMAAgD3//7/CAAEAP//+v/7/wEAAgACAAAA//8DAAQA/f/8/wIAAwD+//z/AAAFAAIAAwAEAPn/9f/7/wEADAAKAPv//f/9//j/AQABAPv/CAALAP3//P/9/wMACQD9//j/AQD/////AgAAAAMABQD+//v/AQADAAQABwD9//f/+P/8/wMABgALAAIA+P8BAAMAAQD7//r/CQAIAP3/9//9/wQAAQD///z/AgAGAAAAAgD9//7/BQD8//n/AQALAAkA/P/7//v/9v/1/wMAEAAFAPz/+v/9/wQA+v/8/wQABQAEAPv/+/8DAAQAAwD9//n/AQAOAAgA9v/4/wAABAD9//f/BgALAAAA/f/7//z//P/6/wUACwAAAPz////+//3//v/+/wIABQACAP///v8AAAQA/v/0//n/BwAOAAUA9v/8/wcA/v/6//3/BgAPAAQA/P/4//b//v/7////CQAIAAMA///5//r/BQACAPv/AwD8//f/AQAEAAUAAAD5////BwAIAAYA/P/4/wAA/v/6/wAABAAKAAUA+P/5////AQD8////BAACAAMAAAAAAP3//f8FAAAA/f/+//7/AQAAAAgABAD3//3/AgAEAAEA/v8EAAAA+v/2/wIADgAFAAEA/v/8//7//P8FAAYAAAAAAP7/AQD/////AwD9//3///8AAAAAAQAIAAYA/v/6//v/AgAAAP7/BgAGAAMA+f/z/wEACgALAAUA+f/6//z//f8AAAMABgAAAPz///8GAAgA/////wIA+v/5//z/BAALAAMA/v/8//z/AgADAAIAAwADAAAA9//1//3/CQAPAAIA+//7//v//v/8/wIACQABAAAAAQAAAAUABAD///r/+f/8/wQACAABAP//+//4/wIABAAEAAQAAQACAAIAAAD7//z/BAAGAAIA/f/6//3/AAABAAIABQAGAAEA/P/6/wEABQD///v//P/9/wQABgADAAAA+//6//7/AwAEAAEAAAD///7/+v/7/wIABAAGAAIA/P8CAAEA+v/9/wMABwAEAP3//f8EAAIA/v8BAP//+v/6//7/BgAGAP///P/+////AAACAAIAAgADAP7/+f/7/wQACAADAPz/+v8BAAQA///+//3///8AAAEABgAEAAAA/f/7//z//f8BAAEAAAACAAMAAAD9////AAD//wIAAgABAP///f/9////AAD9//3/AQAEAAUAAgD+/wAAAAD///////8IAAkA///3//j//v///wEABQADAAIAAAD9//r//P8DAAEAAQAAAP3/AgABAPv//f8AAAMAAwAAAAMABQACAP3//f/8//z/AQAHAAgAAwD9//v//P///wIABwAEAAAA/f/6//z/AAAEAAMA/v/8////BQACAP//AQD///7/AwAFAAMA//8BAAIAAAD7//z/BwAJAAMA/f/6//z//P/+/wMABAADAAEA/f/9//7/AAADAAIA/f/+/wEAAAAAAAIAAAD9////BAAFAAEAAgAFAAMA/P/4/wAABwAHAAMA/f/8//3//P/+/wAAAQAEAAUA+//3////BQAFAAMAAQD///7/AAABAAAA/P/7/wMAAwAAAAAAAQACAP7/+//7////BgAGAAEA/P/7//////8AAP//AwAFAAAA/f/7//7/AQABAAEA/v/+/wEAAgACAP3//P///wEAAAD//wMABgAGAAEA/f/9//7/AQACAAIAAgD///7///8AAAAA//8BAAQAAgD5//f/AgAFAAEA/f///wcABAD8//r///8FAAMAAQD+////BgACAP//AAAAAP///v8DAAIAAAAAAPz////+//z/AwAEAAUAAAD6//z/AgAEAP///v/+////AwD9//3/AgADAAMA/v/+/wIABwAFAPz//P/+//3/AAADAAMAAgAAAP/////9//z/AwAFAP///v8AAAAAAQD///7//////wQABgAAAP////8CAAEA+//8/wMABQD+//3//f/8/wQAAQD//wIA/P/+/wIAAgACAAIAAQD9//3//f///wMAAgAEAAIAAQACAP7///8DAAQA///7//7/AQD9////CgAEAP3//P/5/wUABAD3//3/BQAHAAQAAAD4//r/AwACAAQA/v/7/w0ACwDz/+r/AgATAAcAAAD7//3//P/w//r/CAAGAAYACgABAPz/AwD7/wEABAD4//3////9/wMABQD5//v/EwAFAPP/8//z/w8AHgAGAOb/9/8hAAQA7v/2//3/FAD4/+P/CAAPAAgAAADy////EAADAPL/+P/8/wUAEgAAAPv/BwACAPv/9f8BAAcA9P///wsACAAHAO7/8/8KAAQACgD+//X/CwD9/+z/+/8IAAoABAD6//X/CgATAPr/9f/4/wQAEAD1//b/DwAAAPL/9/8EABMABQDv/wEAEwAAAPP/9f/9/wsABwD4//v/CAAHAPv/9v/4/woAEwD5/+z/BgARAPv/8//0////FgABAPP/AwAEAAsA///0/wMAAwAIAP//9v8BAP7/AgD4//f/DwAKAAEA/f/8//r/+v8GAAUABQAAAPL/BAAHAPj/+v8BAAwACgD6//b//v8IAAYA+f/2/wEABwAHAAEA+f/+/wQA/v/3//z/CAAPAAAA7f/5/wMAAQAMAAQA+v8BAAAABAD+//f/AQADAAAA/f8EAAUAAgAEAPz//P/8//j/CQALAPz/+f/+/wUA///4//3/BwAJAPz/+P/8/wEACgADAPv//f/9/wcAAAD0/wQACAAGAAUA+//7/wEABAAAAP7//v/5/wMABgABAAEA9v///wYA+//+/wEABgALAAMA9//4/wIAAgAFAAEA/f8DAPv///8AAPb/BwAJAPv//f/7////CQAGAPz//v/+/wAABgD+//7/AgD9/wUAAAD3/wQACgAEAPr/9//9/wIABAACAAEA/v8CAAYA/f8BAAUAAAAFAP3/9f/7////CAAJAP//+//7//7///8CAAIAAAAEAAAA/f/+////CwAHAPr//P/8/wIACQABAPj/+f8BAAMA//8BAAQACAAGAPj/9f/7/wMACgADAAEAAAD4//3/AAD9/wEABAACAAAA/v/6//7/BQADAAMA+P/5/wsABwAAAP3/+/8DAP//+////wQACQADAPn/9//8//7/AwAIAP3/+v8BAP//AAABAAAABQACAP3/AQD6//n/BQAFAP7/+v/6/wUABgD9////AQAAAAQA///6/wIACQADAPb/8P/7/wsACwD///n///8GAAAA/f8GAAEA+P/5//v/BAAFAAYACQD///j/+f8CAAYABQAKAAQA/P/6//j//f///wUACQABAPr/+f8CAAcABgAAAPr/+v/6/wIABwAEAAMA/f/8//v/+v8DAAkABwD/////AwADAAIA+//8/wEAAAACAAAA/v/+//7//P/8/wYAAgACAAkAAAD9//r/+P8BAAIA/v/+/wMABQD+//3/AAD//wIABQD///j//v8BAAAAAgD+/wEABQD9//z/AQAAAAEA///+/wEAAAAAAAIA/v/2//3/BQAAAAEAAQACAAgAAgD9//3/+f/9/wcACQD///n//v8GAAQA+f/8/wMAAQD///z/AgAGAAMA/v/3//r/BQAHAAEA/P/+/wAAAQD8//z/BgAEAP3/+////wMA//8BAAEA/f8BAAEAAQD///7////6/wEACgAFAP7/+v///wYA///8//7/BQAKAP3/9v8BAAgAAQD7//v//f8EAAIA/f8CAAEAAQAGAP///v8FAAIA+//9////AQAHAP3/9f///wQAAgABAAEAAgAAAPj/AAAOAAEA9v/8//7/AQAAAPz///8GAAYA/P/3//v/BQAGAP/////9/wIABQD7//7/BQAHAP7/+P8DAAQAAwADAP///P/4//v/AwAFAP////8CAP7/AwACAP3/AgD//////f/3/wMACAABAPz//P///wYABwD5//z/BgABAP//+f/6/wUAAwABAAIA/P///wQA/v/+/wEAAQABAP3//f//////CAAKAP///P/7//z/BAADAP///v/+/wMABQD9//n/AgACAPv//f8AAAMABQD+//3////+/wcAAgD7/wAABAD///j/+/8AAAIABQABAAEAAQD6//7/BAADAAAA+//7/wUABQD6/wMABAD4/wQAAQD4/wYABwADAP//9P/7/w4ABgDy//3/CwAHAPz/9/8MAAkA9P8CAAAA+v8AAPr/BQAFAPv/BgD9//f/AwADAAEAAAD9/wEABQD8//7/DgD///T////8/wMABQD8/wUAAQD//wUA/v/9/wEAAQACAP7//P8CAAUA///7/wYABQD6//7/BQABAPv/AAAGAAMA/f/6/wgABgD6/wMA/f/7/wQA/v8BAAEA/P8CAAIAAAACAAQA/v/+/wUA/P/7//7/AgAEAPb//f8LAAMAAwD9//j/AAABAP7//P/8/wEACgAHAPb/9/8CAAkABAD4/wEABgD9/wAAAAACAAgAAwD+//v/+f8BAAYAAAD//wAA/v8CAAMAAQADAPv/+P8EAAUAAAAAAAAAAAD8//j/+f8DAAYAAwAEAAAA//8BAPr//P8BAAQABgD+//n/AQAEAPz/+/8AAAEAAgAEAAUABQD8//f///8CAAEAAQD9/wAAAQD+/wEAAgACAAIA/v/8//v//f8DAAMAAQABAAEA/v/9/wEAAgABAAEAAwACAPf//P8FAP3//f8AAP//AwAAAP3/AQADAAAA/v/8//3/BgAEAP7////5//3/BQD+//z/AAACAAEA+//8/wUABwADAP//////////AQD///7/AgAFAAIA/f/8//7//v8AAAIAAAD+//3/AgACAP3/AAAAAAAABAAAAAAABAD+//z//////wEAAgADAAIAAQABAP7//v/9//7/BQADAAEABAD9//r/AQAFAAMA+//5/wIACAAAAPz/AAAAAAYABQD9/wEAAAD+/wMA/P/5/wUABQAAAP7//f8EAAMA+v///wAA/v8DAAIA//8AAP3/AAADAAEAAAAAAAAA///+////AAACAAIAAAD9//z/BAAGAAEA/P/6/wAABgACAP7/AAADAAAA/P/6//3/AwACAAIAAQD9/wAAAwD+/wIABQABAAEAAAD8//3/AAABAAIAAQD+////AgADAAMA/P/6/wAAAwADAAIA//8CAAAA+v/8/wEAAQAEAAIA/v/9//7/AQAFAP///P///wQABAD+//r///8GAAUA///+//3//f8CAP///P///wMABgADAP//AAACAAEA+//5//7/BAAGAAMA///9//z//v8DAAIA//8CAAQAAAD+//3//v8CAAQABAABAP7/AQABAP///v///wMAAgAAAAAA/v8AAP//+////wEABAAGAAMA///8//7/AQAEAAMA//8AAAIA///7//v/AAADAAMAAgD///7/AAAAAP//AgADAAQABQABAP3//f/8////AwACAAEA//8AAAQAAwAAAP7//v8CAAEA/v8BAAIAAAD+//r//v8CAAIABAABAP7////+////AgADAAMAAQD///3//P8BAAIAAAADAAAA/v8CAAIAAgAAAP7/AQABAAEAAgD///7/AgACAP7///8AAAAAAAAAAAAAAAD///7///8BAAMAAQD9//7/AwAEAAQABAAAAP3/+//9/wIABAACAAAAAAD//wAAAwAAAP7/AgAEAAIA/f/6////AAAAAAQAAwD///3//f8DAAUAAgD+/wAAAQD//wEAAgACAAEA/P/+/wEAAAADAAMAAAD//wEAAQD///7/AQAEAAEA/v8AAAAA//8BAAMAAwD///3/AAABAAAA/f/9/wEAAgABAP//AAADAAEAAAD7//z/BQAFAAEAAAD9///////9////AgADAAIAAgACAP///v/9/wEABAABAAIAAgD+/////v/+/wEAAQD/////AQACAAEA///8//7/AgAFAAYA///7//3//v8CAAQAAQABAAEAAAAAAP////8AAAIAAQD//wIABAABAPv/+/8AAAIAAwACAP//AAAAAP/////9/wEABQADAAEA/v/9/////v///wMABAADAAAA//8BAP///v8AAAMAAgABAAAAAQACAP///v8BAAEAAQD///3//v///wIAAgAAAAIAAQAAAAEA//8AAAAA/v///wEAAwADAP////8CAAAA//8BAAEA/////wAAAwADAP3/+v///wQABgACAP3/AAACAAEAAQAAAAAAAgACAP///v8AAAIAAAD/////AgACAP7//v///wEAAQAAAP///v/+/wAAAgABAAAAAAADAAQAAAD7//z/AAADAAIAAAABAAMAAwAAAP7//v8BAAIAAQD///////////7///8BAAIAAwAAAP3//////wEABQAEAAEA///9///////8//7/AgACAAEA/v/9/wAAAwACAAAAAQABAAMAAgD9//z//v8BAAIAAAABAAMABAABAP3//f///wIAAgD/////AAD//////v8AAAQAAQAAAP///v8BAAIAAQACAAIAAAD//wAAAQAAAP////8CAAMA//8AAAIAAQABAP7/+//+/wEAAwADAAAA/v8BAAAA/f8AAAMAAwAAAP3//f8BAAEAAAACAAIAAQABAP7//////wAAAgABAAEAAQD//wAAAgABAP///v8AAAIAAgACAAEA///+//3//v8CAAQAAwAAAP////8AAAIAAgABAAEAAAAAAAEAAAD//wAAAQAAAP////8BAAIAAAD//wEAAAD//wAAAAACAAIAAgD/////AQAAAAAA///+/wAAAQABAAAA/v8AAAEAAQACAP///v8AAAEAAgAAAP//AwACAAAAAAABAAIAAAD+//7///8AAAMABAACAP7//v8BAAMAAQD+//z//v8AAAAAAAAAAAIAAwACAP//AQACAAAA///+////AQACAAEA/v///wMABAABAP//AAADAAIAAAD+//3/AAABAAEAAQAAAP///////wAAAAD//wAAAgABAP7//v8AAAMAAwABAAAAAQABAAIAAAD+/wAABAADAAAA/v8AAAEA///+//7/AQAEAAQAAAD+//7/AAD/////AAABAAIAAAD+//7/AQACAAIAAQD/////AgABAAAAAAD/////AAABAAIAAAAAAAIAAQAAAP//AQACAAEAAAAAAAAAAgACAAAA//8AAAEAAAD///7///8CAAEAAAD/////AAAAAAAAAQABAAEAAQABAAIAAAD//////v////////8CAAIAAQD//wAAAgACAAEA/////wEAAQD+//z///8EAAQA/v/9/wIABQADAP7//f8AAAIAAQD+//7/AAADAAIA/v/+/wAA//8AAAAAAQADAAAA//8AAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAIAAgABAAAAAgACAAEAAAD///////8AAAEAAQD/////AAADAAIA/v/+////AQABAP///f///wQABQABAP3/AAACAAIAAAD9////AgACAP///f8AAAMAAgD//wAAAQABAAEA///+////AQACAAAAAAADAAMAAAD9//3/AQAEAAEA///9////BAADAAAA/v/+/wAAAgABAP7//v8AAAIAAQD+//7/AAABAAIAAgAAAAAA/////wEAAQABAAIAAQD/////AAAAAAAAAAAAAAEAAgABAAMAAQD9//7/AAABAAEAAAAAAAAA///8//z///8DAAQAAQD//wAAAAABAAEAAQADAAMAAAD9//7/AQACAP7//f8AAAIAAgADAAEAAAD///7/AAACAAEAAAD/////AAAAAAEAAQACAAEA/v/9////AQABAAEAAgACAP///v8AAAMABAACAP//+//7//7/AgABAAEAAgADAAIA/v/9/////v8AAAIAAAAAAAIABAADAP7//P///wIABAACAAAAAAAAAP7/+//9/wMABgADAP///v///wAAAAD+/wAAAwAFAAMA/v/+/////f/9////AQAEAAIA///+//7/AQACAAAA///+/wEAAwAAAP7/AAACAAMAAgAAAAAAAAABAP7//f///wEAAgABAP//AAD///7/AQACAAEA////////AQABAP7///8BAAIAAgD///3///8AAAAAAQAAAAMABAD///3///8BAAEAAAD+//7///8AAP////8AAAEAAQAAAAEAAQABAAIA/v/+/wAAAQABAAEAAQAAAP//AAAAAAAAAAABAAIAAgD///7/AQABAAEAAAD//////////wEAAQAAAAAAAgABAAEAAAAAAAAA//8AAAIAAQABAAEA/////////v/+/wAAAwABAP///f/+/wAAAQACAAEAAAABAAAA/f8AAAEAAQACAAAAAQABAAAAAAAAAP7/AAAAAP7/AAACAAEAAAD/////AgD///3///8AAAIAAgD//wAAAQAAAAAA/v///wIAAQAAAAIAAgABAP///v///wEA/////wEAAgAAAAAAAAD//wAA/////wEAAgABAAAAAAABAAEAAAAAAAAA/v8AAAAA/f8AAAEA//8BAAIAAQAAAAAAAAD//wAAAAACAAMA/v/9//7/AAACAP3//v8BAAIAAQD/////AQACAP///f8BAAEAAAAAAP3/AAAEAAAA///+//7/BAADAP////8BAAIAAAD///3///8DAP//+//8////BAABAAUADQAEAPf/9f8BAAcA/P/x/+z/CwAuAAgA5v/7/wcAAADw//n/GAAJAPX/AAAAAAAABAD0//j/FQAOAPz/+P/x////DAACAPz/AwAUAPn/4/8RABsA/P/p/+r/DQANAPz/BAD5////EQD9//b/DwASAPj/7P/t/wMAIAD4/+L/DwAYAAEA7P/5/xoAAADt//f/+P8JAAoABAAEAP7/DQAEAOf/8/8FAA4ACgD5//r/BwAGAP//+v/4/wMABwD1//f/CgAKAAcA///x//n/CwAJAP3/8f/1/xEACQDr//j/CQAPAA4A7f/q/w0ADgD8//3/BgAIAP7/+P/9//7//f8FAAMA+v8BAAIA//8DAPr/9P/6/wAAEAARAPr/7f/6/w0ABgDu//H/FgAcAPb/6//5/wAACAD7//X/DQAOAAIA/f/1//v/BgABAPn//f8IAAoAAgD5//r//v/2//3/DwAIAP7////9/wYAAADv//z/CwALAAAA8P/5/woACgD8//L/AgANAAUA+f/z/wYAEAD7//X//f8FAAoAAQD4//X/AQAKAP//AAAFAAQAAQD5////AQD2/wEADQAGAP3/+P/+/wcAAwD3//f/CAALAAMA+f/6/wgABgD8//f/+f8OAA4A9f/y/wIADQAFAPT//P8NAAYA+//9//3//v8BAPz/AwAHAP//AgAAAPv/AgAAAPn/AgAGAAIA/v/3/wIAEAAAAPP/AAAHAAQA+//3/wQACgAAAPv//P8BAAUAAAD6////BgACAP3//P/9/wcABQD5//n///8CAAIABQAJAAIA+v/5////BwACAPz//v8CAAkAAQD4/wAAAgD+//z///8IAAUA/v/+////AgAAAPr/AAAHAAQAAgD///r//v8EAP3///8HAAMA/v/5//j/CAAFAPj///8GAAMAAQD+//7/AwD///v/////////AwD9//3/AwAAAP//BAAFAAEA+//7/wIAAQD6//v/BgANAAAA7//2/wkADQD///X///8MAAgA+P/0//3/BwAFAPv//P8CAAYABQD5//r/BAADAP///f8BAAIAAQACAP7/+//9/wUABwD///3//P8BAAYAAQD8//z/BQALAAIA+//7/wAAAgD+//z/AQAHAAIA/P/7//7/BAADAAAAAQD/////AwACAPz/+v/9/wYACQAAAPv///8DAAIA/P/4////CAAHAP7/+v/+/wMA/v/3//z/CQAPAAQA8//2/wMABgAAAPv/AQAJAAMA/P/7////BAD+//v/AgAGAAQA/v/5//3/BQAAAPr/BAAHAAAA+//5/wIACAD+//n///8IAAgA/v/2//z/BQAFAAEA/f8BAAcAAgD7//z/AAAAAP//AQAAAAEA/////wIAAAD///7/AgAEAP//+f/7/wkACQD5//n/AgAIAAUA+f/3/wEABQAAAP////8CAAgAAAD5//7/AgAFAAIA//8CAP//+//+/wQAAgD7//3/BgAHAP3/+P8BAAcABQAAAPv/AAAEAAIAAAD6////BgACAP3///8GAAgA/f/4//v/AAADAAMAAwAAAP////8BAAMA/f/9/wIABAAFAP//+f/8/wIAAwD///7/AgAFAAIA/f/+/wMABAABAPr/+/8EAAgAAwD5//n/AAABAAMABAABAAAA/v/9////AAAAAAMABAD///7////9/wAA///9/wEAAwAEAAEA/P///wUABQD9//v/AQABAAAA/v/9/wAAAgACAAEAAAAAAAAA///7//3/AwACAAEAAQAAAAAA/////wAA/f/+/wIABAADAP3//v8CAAIAAAD//wEAAAABAAEA/f///wIAAAD///7/BQAGAP///P/9/wAAAgACAAEAAAD+//3///8AAP//AQACAAEAAgABAP////8BAAIA///+/wMABQABAPz/+/8CAAUA///9/wEABAADAP///f///wEA/v/+/wAAAwAFAAAA/P/+/wIAAgAAAAEAAgAAAP7//f8AAAIAAgABAAAAAgAAAP7//v8AAAMAAgD/////AQACAAAA/f8CAAUAAwD+//z/AgAFAAEA/v/8////AgAAAP7/AAAEAAEA/v/+//7/BAACAP//AAD//wIAAQD8/wAABAADAAEAAAD/////AQAAAAMAAwD9//7/AgAEAAMA/v/8////AAAAAP////8EAAUA/P/6/wEABQAEAP7//P8BAAMAAAD+//7//v8EAAMA//8AAAAAAQABAP//AQAEAAAA+////wMAAQADAP///P8AAAAAAwAFAP7//f//////AQABAP//AAABAAIAAwD///v/AgAFAP///v8AAAQAAgD8//3/AgADAAAA/v/+/wEABAD+//z//v/+/wMAAgD//wMABQAAAPz///8CAAEA/////wMAAgD8//7/AgAEAAMAAAD//wIAAgD9//3/AAACAAEA/f/9/wIABgACAPz//f8BAAMAAAD9/wAAAgACAP///P8AAAMAAgAAAP//AAACAAEA//8BAAIAAQD///7///8AAAEAAQAAAAEAAgABAP//AAAAAP7//////wAAAwAAAP//AQACAAAA/P/9/wIABgACAP3//v8AAAIAAgD+/wAABAAEAP///f///wIAAQD/////AQAAAP7///8BAAEAAAAAAAAAAgABAP//AAD//wAAAAD+/wAAAwACAP////8BAAIAAQD+////AwADAP////8AAAEAAgABAP////////////8AAAAAAQACAAEAAgACAAAA///+////AQAAAAEAAwACAP///f///wEAAQD/////AwACAAAA/f/+/wIAAgABAP//AAACAAIA///9/wAAAwACAAAAAQACAAAA///+////AgACAAAAAQAAAP///v/+/wEAAwAAAP//AQACAAAA///+/wEAAwACAP////8AAAEAAAD+/wAAAwACAAAA/v///wIAAAD+/wAAAgAAAP7/////////AAAAAAIAAgABAAAA//8AAAIAAQD/////AQACAAAA/v///wIAAQD+////AQABAAAAAAAAAP//AQABAP7/AAABAAEA///+/wAAAgABAP////////7/AAAAAAEABAABAP////8AAAAA/////wEAAgAAAP7/AAADAAQAAQD+//7///8AAAAAAQABAAEAAgD9//3/AQABAAEAAQAAAAEAAQAAAAAAAQAAAAAAAAD+/wAAAQAAAAEAAQAAAAAA//8AAAEAAAAAAAAAAQABAAEAAAAAAAEAAAD/////AAABAAEA/////wEAAwABAP7/AQABAAAAAQD/////AgACAAIAAQACAAEA/////wAAAgACAP////8BAAIAAgAAAAAAAQD///3/AAACAAEAAQAAAAAAAQAAAP//AAABAAMAAgD+////AQACAAEAAAAAAAIAAAD+/wAAAgABAAAAAAABAAEAAAABAAEAAAABAAAA//8CAAIA///+////AQABAP////8BAAMAAQD/////AQACAAAAAQAAAP7/AAD/////AgADAAEA/v/9/wAAAgACAP////8AAAEAAgACAAAAAAD//wEAAQAAAAIAAwAAAAAAAAAAAP//AAAAAP//AAAAAAIAAQD+/wAAAgABAAAA/v/+/wEAAgABAAEAAAAAAAEAAQD//wEAAwABAP7///8BAAIAAQABAAAA////////AQABAAAAAQAAAAAAAAD//wEAAgABAAAA/v/+/wEAAgABAAEAAQACAAAA/v/+/wAAAQACAAIA/////wEAAQACAP///v8BAAIAAwACAP////////7//v///wEAAgACAAAA//8AAAAAAgABAP7/AAAAAAAAAAAAAP//AAACAAEA//8AAAEAAwADAP7//v8AAAIAAgAAAP//AAD/////AQABAAEAAgAAAP7/AAD//wAAAgABAAIAAAD//wEAAgAAAP7///8BAAEA///+/wAAAwABAP////8AAAIAAgAAAP7/AAACAAEAAAAAAAEAAgAAAP//AQAAAP//AQAAAAEA/////wIAAQAAAAEAAQAAAAEAAAD//wEAAwACAP///v8AAAIAAQD/////AAABAAAA//8BAAEAAQAAAAAAAQABAAEAAQD//wAAAQABAAAAAAACAAEAAAD//wAAAAD//wEAAgABAAAA/v///wEAAgABAAAA/////wAA//8AAAIAAgACAP///v8AAAEAAQAAAAEAAgACAAEA//8AAAAAAAD///7//v8AAAEAAQACAAIAAQAAAAAAAAABAAAAAAAAAP//AAAAAAIAAwABAP//////////AAAAAAAAAQABAAAA/////wIAAgAAAP//AAABAAEAAAAAAAIAAQD///7///8BAAIAAgAAAP//AAABAAEAAAABAAEA///+/wAAAgABAP//AQABAAAA/////wEAAQAAAAEAAQABAAEAAQD//wAAAwABAP////8AAAIAAAD+/wAAAQAAAAAAAQACAAIAAAD/////AAABAAIAAAD//wAA/////wAAAwACAAEAAAAAAAAA/////wEAAgABAAAA//8BAAIAAQD///7///8BAAEAAQACAAIAAAAAAP//AQACAAAA//8AAP//AAABAAAAAAABAAEAAAAAAAAAAQABAAEAAgADAP////8AAAAAAQAAAP//AAABAAAAAAAAAP//AAABAAAAAQACAAIAAQD+//7/AgABAP////8BAAIAAwACAAAA/v/+//7/AAACAAEAAQABAAEAAgAAAP7///8AAAIAAgD//wEAAQD/////AQACAAIAAgD/////AQABAAAA///+/wIAAwACAAAA/v8AAAIAAQAAAAAAAAAAAAAAAAD//wEABAADAAEAAAAAAAAA/////wAAAAAAAAEAAQD///7/AAABAAAAAAABAAIAAgAAAAAAAAD//wAA/////wEAAgACAAAA//8BAAEAAQAAAAAAAAD//wAAAQABAAEAAAAAAAEAAQAAAAIAAQD//wAA/////wEAAgABAAAA//8BAAIAAAD//wEAAQABAAAAAAABAAAAAAABAAEAAAD//wAAAQAAAAAAAQAAAAAAAAAAAAEAAQAAAAAA//8BAAIAAgD///7/AQAAAAAAAAABAAIAAQAAAAAAAAAAAAAAAAABAAEAAAAAAAAAAQAAAAAAAAAAAAEAAAD/////AQABAAAAAAAAAAEAAQAAAAEAAQD/////AAAAAAEAAAAAAAEAAQABAAEAAAABAAIAAQD//wAAAAAAAP//AAABAAIAAQD+//7/AAABAAEA/////wEAAQABAP////8BAAIAAQAAAAEAAQAAAAAAAQABAAEAAAAAAAEAAQABAP//AAAAAAAAAQABAAIAAgAAAP7///8CAAIAAAAAAAAAAQAAAP//AAABAAEAAAAAAAEAAQABAAAAAAABAAEAAQAAAAEAAgACAAAA//8BAAEAAQABAAEAAQD///7///8BAAIAAQAAAAAAAQABAAAAAAABAAEAAAD//wAAAgACAAEAAQABAAEAAAAAAAEAAgACAAEA/////wAAAAAAAP//AAABAAEAAAAAAAEAAgAAAP////8AAAEAAgABAAAAAAAAAAAAAQABAAAAAAD//wAAAAAAAAIAAgABAAAA/////wAAAQAAAP//AQABAAEA///+/wAAAQAAAP////8AAAEAAQAAAAAAAgABAAAA/////wAAAQAAAP//AQABAAEAAQABAAEAAAAAAP//AAAAAAAAAQABAAEAAAD+////AQABAAEA/////wAAAQAAAAAAAQACAAEAAAD//wAAAQAAAAAAAAAAAAIAAAD+////AQABAAEA//8AAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAQACAAEAAAD+////AQABAAEAAQAAAAAAAAD/////AQABAAAAAAAAAAAAAQABAAEAAAD/////AAAAAAEAAQAAAAAAAQAAAAAAAAAAAAEAAAD//wAAAQABAAAA//8AAAAAAAAAAAAAAQACAAIAAAAAAAAAAAABAAEAAQABAAAA//8AAAEAAAAAAP//AAABAP////8BAAEAAAD/////AAABAAAA//8AAAIAAgABAP////8AAAEA///+/wAAAQACAAEAAAAAAAAA//8AAAEAAQAAAAAA//8AAAAA//8AAAEAAQABAAAAAQABAAEAAAD//wAAAQAAAAAA//8BAAEAAAAAAAAAAQABAAEAAAAAAAAAAAAAAAEAAQABAAAA//8AAP////8AAAEAAQAAAP//AAAAAAAAAQABAAEAAQABAAAA////////AAAAAAAAAQACAAEAAAAAAAAA//8AAP//AAABAAEAAAAAAP//AAABAAAAAQABAAEA///+/wAAAgACAAEAAAD/////AAAAAAAAAQABAAAAAAAAAP///v/+/wAAAQABAAAAAAAAAAAAAQABAAAA/////wAAAAAAAAEAAAAAAAAA//8AAAAAAAAAAAAAAAABAAIAAgABAP////8AAAEAAAAAAAAAAQAAAP///v8AAAEAAQAAAAAAAAAAAAAA/////wEAAQAAAP7///8BAAIAAQD///7/AAAAAAEAAQACAAEA////////AAAAAAAAAAAAAAAAAAD//wAAAAAAAP////8AAAEAAAAAAAAAAQAAAAAA/////wAAAQAAAAEAAAAAAAEAAAABAAAA///+////AQABAP//AAD//wAAAAD//wAAAAAAAAAAAQABAAAA/////wAAAQABAAEAAQAAAAIAAAD/////AAAAAP//AAAAAAAAAAAAAAAAAQABAAEAAAD//wAAAQABAAAAAAD//wAAAAAAAAEAAQAAAAAAAAD//wEAAQD//////v8AAAEAAgABAAAAAAD//wAAAQAAAAEAAQD/////AAAAAAAAAAAAAAEAAQABAAAAAQAAAAAAAQAAAAAA/v/+/wAAAgABAP//AAAAAAAAAQD/////AQAAAP//AAABAAIAAAD+////AAABAAAA/v///wEAAQAAAP//AAABAAAA//8AAAEAAQAAAP7/AAABAP//////////AQAAAP//AAABAAEAAAAAAAAAAAAAAP7///8BAAEA/////wEAAgABAP////8AAAAAAAAAAAAAAQAAAP///////wAAAQABAAEA///+/wAAAAABAAEAAAAAAAAAAAD//wEAAQD//wEAAAD//wAAAAAAAAAAAAAAAP//AAABAAEAAQAAAP///////wAAAQAAAP//AAAAAAAAAQABAAAAAAD+//7/AQAAAP//AAAAAAAAAQAAAP//AAAAAAAAAQAAAP//AAD/////AQAAAP////////7/AQABAP//AAD///7/AQABAAAA/////wAAAgABAP7///8AAP//AAAAAP//AgD///3/BQACAPr//P////7/AwAOAAcA9//7/wAA/v8AAAIAAAD1/wAADQD+//3/AwD//wIAAQD5//3/DQAHAPn/AgABAPj///8BAP3/AgAHAP3/9P8AAAwACgD7//f/BQD5//T/DQAJAPz/AQD4//3/DgADAPn/BAAEAPr//P/8//7/CwAEAPn///8CAP7//v///wIABQAEAP3/9v/6/wUABgD+//7/AQAAAPz/AQAEAAAAAQD7//z/BQAAAAEABAD7//r////+//7/CAAFAPv//P/+/wMABAD8//z//f8BAAMA/f/9/wMAAwD+//7/AQAAAAAA///+/wEAAgD9//v///8EAAEAAAAEAAAA/P/9//z/AQAGAAQA+f/6/wYAAgD8/wMAAwD+//3////9/wAAAQD6/wIABQAAAAMA///9//////8BAAEAAAD+////AAD//wMAAAD4//z/BgAHAP///f8BAP3//f8BAAAABAADAPz//f///wEABAACAP7//v8EAAEA9////wMA/P///wMAAgABAAAA//8BAAIA/v/9//3//v8EAAMA/f///wAA/f///wIAAwACAP//+//9/wIABAAEAP7/+f8AAAMAAAAAAAAA///+/wIABAAAAP//+//6/wQABgAAAAAAAQAAAAEAAAD7//3//v/+/wQAAwD///7//f/9/wUACAD+//z////8//3/AQACAAIABAABAP3//v///wIAAAD7/wEABAD///3///8CAAQAAQD9//7/AQAAAP3/AgAFAPv//f8FAAEA//8BAAEA+//7/wMAAQAAAAIA///+//z/AAAFAAAA//8AAP7///8AAAAA//8AAAEA///+////AAABAAAAAQACAP////8BAAEA//8BAAMA/v/9/wAAAAAEAAQA/P/7//7/AQABAAMAAgD+//3//f///wEAAQAEAAIA/P/9/wMAAQD+/wIAAQD//wEAAAAAAP//AAACAAAA/f/8/wEAAwAAAAEAAQAAAP7//f8BAAMAAAAAAAEA///8/wAABgADAP//AAD7//z/AwAAAP//AQACAP////8BAP3//v8CAAMAAgD8////AgD7//7/BQACAP//AAD+//3/AgAGAAIA/v/9//7/AwAFAAAA/v8AAP//+/8AAAUABAADAP7/+/8AAAEAAQACAAAA/v////////8DAAAA+/8AAAIAAAAAAP//AQADAAEA/f/8//7/AgAFAAIA/v8BAAAA+f/+/wYAAgAAAP3/+v8AAAQAAwD+//7/AwACAP//AAAAAP///f///wIAAQAAAAEA/v/+/wIAAQD8//7/AwAEAAIA///8//7////9/wEABgABAP7/AAD//wEABAAAAPv//f8AAAEAAgAAAAAAAQD+//7///8BAAQAAAD8//7/AwACAP3/AQACAAAAAgD+//z/AQACAAMAAgD///7//f///wAAAwAEAP///P8AAAMA/////wIAAgD///3/AQAEAAQAAAD4//3/AwABAAEAAQABAAEAAAD9//z/BQAEAP7//v/9////AgACAAIAAAD//wAAAQD///7/AwABAP//AQD+//7/BAAEAP7//v8BAAAA/////wEAAwACAP///f/+////BAAEAP//AAAAAPz//v8CAAMAAQD+//////8AAAEAAwACAP///v/9//3/BAAFAAAA/v///wAAAAAAAAEAAwABAP7//f/+////AgAFAAQAAAD8//z/AAACAAMAAwD///3//v///wAAAQADAAEA/v/8////BAADAAEA/////////v///wIAAgACAAIA///9//7/AQACAAMAAwD+//z///8BAAIAAgABAAAA///9////AgACAAEAAAD8//7/AwADAP////8AAAAAAAAAAAEAAgABAAAA///+/wAAAgABAAIAAgAAAP3///8BAAMAAgD//wAAAAD+////AQABAAIAAAD+////AQACAAIAAAD//wAAAgABAAEAAAD//wIAAQD+////AAAAAAMAAwAAAPz///8DAAEAAAABAAIAAAD9//7/AQAEAAMA/v/7////BQADAAAAAgABAAAA/v/+/wEAAgACAAAA//8AAP////8BAAMAAwAAAP3//P8AAAQAAwD///7/AQD///3/AQACAAIAAAD//wEAAgACAP///f/+/wEAAQD/////AwACAAEAAAD//////////wIAAwACAP///P/9/wIABAABAAAAAQAAAAAA/////wIAAQD+////AwACAP/////+/wAABAABAP7///8CAAIAAAAAAAEAAQAAAP//AAABAAAA///+////AwADAP////8AAP7///8BAAAAAQACAAEA/v///wEAAAAAAAAAAgABAAAA//8AAAIAAQAAAAEAAQABAAAA/////wAAAgAAAAAAAAACAAEA/f///wEAAgACAAAA//8AAAEAAQD+////AAABAAAAAQACAAEAAAD///7/AgACAAEAAQAAAP7///8BAAEAAAAAAP//AAABAAEAAAAAAAEAAgABAP7//v8AAAIAAQD//wIAAwABAAAA//8AAAAA///+/wAAAwACAAEA///+/wEAAQAAAAIAAQAAAAAAAAAAAAEAAQAAAAEAAgAAAAAAAQAAAAAAAAD//wAAAgACAAAAAAABAAEAAQD///7/AQACAAIAAAD+/wEAAgAAAP//AQABAAEAAAD//wAAAgADAAEAAAAAAAAAAAAAAAIAAgD///////8AAAAA//8AAAIAAwABAP3///8CAAIAAAD+/wAAAgABAP//AAACAAIAAQD9//z/AgAEAAEAAAD//wAAAQAAAP//AQACAAAAAAAAAP7/AAACAAEAAQAAAAAA/////wIAAwABAP//AQABAP////8AAAAAAQABAAEAAAABAAMAAQD///7///8CAAEAAAAAAAAAAAD//wAAAgABAAAAAAAAAP////8BAAIAAgABAP7///8AAAEAAgAAAAAAAgABAAAA//8AAAMAAgD/////AAACAAIAAQD//wAAAgAAAP//AAAAAAEAAQAAAP//AAACAAEAAQABAP///////wAAAgACAAIAAQAAAP////8BAAIAAgAAAP7/AAABAAEAAQAAAAEAAgAAAP//AAACAAEAAAABAAEA/////wAAAQACAAIAAAAAAAAAAQACAAIAAQAAAP////8BAAMAAgAAAP7/AAACAAAAAAAAAAEAAQAAAAAAAAACAAEA/////wEAAgABAAAAAAAAAAIAAQD//wAAAQACAAEAAQABAAAA///+////AQACAAEA/////wEAAgAAAAAAAAAAAAAAAQABAAEAAAAAAAEAAgABAAAAAQABAAEAAAD+////AQACAAIAAQAAAAAAAAAAAAEAAgACAAAA/v/+/wEAAgABAAAAAAABAAIAAgAAAP//AAABAAEAAQABAAIAAQD/////AQACAAEAAAAAAP//AQACAAIAAQD//wEAAgABAAAAAQABAAEAAQABAAEAAAAAAAIAAgACAAAA//8AAAEAAgABAP//AAAAAAEAAQACAAEAAQABAAAAAAACAAIAAQD/////AQACAAEAAAABAAIAAQAAAAEAAgABAAEAAAAAAAAAAAABAAEAAgADAAEA/////wEAAQAAAAAAAQABAAAA//8BAAMAAwABAP//AAAAAAAAAAAAAAEAAgABAAAAAAABAAIAAAABAAAAAAABAAEAAgABAAAA/////wEAAQACAAIAAQAAAP////8AAAIAAwAAAAAAAAABAAEAAAABAAEAAQABAAAAAAACAAMAAQAAAAAAAQABAAIAAgAAAAAAAQAAAAEAAQABAAEAAQAAAAAAAAAAAAEAAQAAAAAAAQABAAAAAAACAAMAAwAAAP//AAAAAAEAAAD//wEAAgACAAEAAAABAAEAAAD//wAAAQABAAEAAQABAAEAAAAAAAIAAQAAAAEAAQABAAAAAQABAAIAAQAAAAAA//8CAAMAAQAAAAAAAAAAAAAAAgACAAEA//8AAAAAAAABAAEAAQAAAAAAAQAAAAEAAQABAAEAAAAAAAAAAAACAAIAAgD/////AQABAAAAAQACAAIAAAAAAAAAAAABAAEAAAD//wAAAQABAAEAAQACAAEAAAAAAAEAAQD//wAAAQABAAEAAQABAAEAAQACAAIAAQD//wAAAAABAAEAAQABAAAAAQABAAEAAAABAAMAAgAAAP//AQABAAAAAQABAAIAAgAAAP//AAABAAEAAAAAAAAAAQABAAEAAQABAAEAAAD//wEAAgACAAEAAQAAAAAAAQABAAEAAAABAAEAAQABAAAAAQABAAEAAQAAAAAAAAABAAEAAAABAAEAAgABAAAAAQABAAAA//8AAAEAAQABAAEAAQAAAP//AQABAAEAAgABAAAAAAABAAEAAQABAAEAAAD//wAAAQACAAEAAAABAAIAAgAAAAAAAQABAAEAAAAAAAAAAQACAAEAAQAAAAAAAAAAAAIAAgABAAEAAAAAAAAAAQABAAEAAQAAAAEAAgACAAIAAQAAAP//AAABAAEAAgACAAIAAQD//wAAAQABAAEAAQABAAEAAAAAAAEAAgABAAEAAAAAAAEAAgABAAAAAQABAAAA//8AAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAQABAAIAAgAAAAAAAQABAAEAAgACAAEAAAABAAEAAAAAAAAAAQAAAAAAAQABAAEAAQABAAEAAAAAAAEAAQABAAEAAgABAAAAAQABAAIAAQABAAEAAAAAAAEAAgAAAAAAAQABAAEAAQACAAEAAAABAAAAAQABAAEAAQD//wAAAQABAAEAAQACAAIAAAAAAAEAAQABAAEAAQABAAAAAQABAAEAAgACAAAA/////wEAAgABAAAAAAABAAEAAgABAAAAAAD//wAAAQABAAIAAgABAAAAAAABAAAAAAABAAEAAgABAAEAAAAAAAEAAQACAAEA//8AAAEAAQABAAEAAAAAAAEAAgABAAAAAQACAAEAAAABAAIAAgAAAP//AAABAAIAAQABAAEAAgACAAAA//8AAAEAAQAAAAEAAQABAAEAAAABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAABAAIAAgABAAEAAAAAAAAAAAABAAEAAgABAAEAAQABAAIAAAAAAAEAAQABAAEAAQABAP//AAABAAEAAQACAAIAAQABAAAAAQABAAEAAQAAAAAAAQABAAEAAQACAAIAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAAAAAAAAAgABAAAAAAABAAIAAQABAAIAAgABAAAAAAABAAEAAQAAAAAAAQABAAEAAAABAAIAAQAAAAAAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAAAAAAEAAQABAAEAAQACAAEAAAABAAEAAgABAAAAAQABAAIAAQABAAEAAQABAAEAAAABAAEAAQABAAAAAQABAAEAAQABAAEAAAAAAAAAAQABAAEAAQAAAAEAAQABAAEAAQABAAAAAAABAAIAAgABAAEAAAABAAEAAAAAAAAAAQABAAAAAQABAAIAAQAAAAAAAQACAAAAAAAAAAEAAQAAAAAAAQABAAEAAAABAAIAAgABAAEAAQABAAAAAAAAAAAAAQABAAEAAQABAAEAAAAAAAEAAQAAAAAAAgACAAAAAAAAAAEAAQABAAIAAQABAAEAAAAAAAEAAQABAAAAAAABAAEAAQABAAIAAgABAAEAAAAAAAAAAQABAAIAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAgACAAEAAAAAAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAAAAQABAAEAAQABAAEAAgABAAAAAAABAAEAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAgABAAEAAQAAAAEAAQAAAAEAAgABAAEAAAABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAAAAAAAAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAAAAAAEAAQABAAAAAQABAAEAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAgABAAAAAAAAAAEAAQABAAEAAQABAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAAAAAAEAAQABAAEAAQABAAEAAQAAAAEAAgABAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAAAAAABAAAAAAAAAAEAAQABAAEAAAABAAEAAAAAAAAAAQABAAAAAAAAAAEAAQAAAAEAAQABAAAAAAABAAEAAQABAAAAAAAAAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAAAAAAAAAEAAgABAAAAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAAAAAAAAAEAAAAAAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQAAAAAAAQABAAAAAQABAAEAAQAAAAAAAAABAAIAAQAAAAAAAAAAAAEAAQACAAEAAQAAAAAAAAAAAAEAAQABAAEAAQABAAEAAQABAAAAAAABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQAAAAAAAQABAAEAAQABAAAAAAABAAEAAQABAAEAAQABAAEAAAAAAAAAAAABAAEAAQABAAEAAQAAAAAAAAABAAEAAAAAAAEAAQACAAEAAAAAAAAAAQABAAEAAAABAAEAAQAAAAAAAQABAAAAAAAAAAEAAQAAAAAAAQABAAEAAQAAAAAAAQABAAEAAQAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAQABAAEAAAAAAAEAAQABAAAAAAAAAAEAAQAAAAAAAQABAAAAAAABAAEAAQABAAEAAQAAAAAAAAAAAAEAAQABAAAAAAABAAEAAQAAAAEAAQAAAAAAAQABAAEAAAAAAAEAAAAAAAEAAQAAAAAAAAAAAAEAAQABAAEAAAABAAEAAQAAAAEAAQAAAAAAAQABAAEAAAAAAAEAAQABAAEAAQABAAEAAQAAAAAAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAAAAAAAAAAAAAAEAAQAAAAAAAQABAAEAAAABAAEAAQAAAAAAAQABAAEAAQAAAAAAAQABAAEAAQAAAAAAAAABAAEAAQAAAAAAAQABAAEAAAABAAIAAQAAAAAAAAABAAAAAAABAAEAAQAAAAAAAAABAAEAAQAAAAAAAQABAAAAAQABAAEAAAAAAAAAAQABAAEAAQABAAEAAAAAAAAAAAAAAAAAAQAAAAEAAQABAAEAAQAAAAAAAAABAAEAAAABAAEAAQAAAAAAAQABAAEAAQABAAAAAAABAAEAAAAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAAABAAEAAQAAAAEAAQAAAAEAAQABAAEAAAAAAAAAAAABAAEAAQABAAAAAAAAAAEAAQABAAEAAAAAAAAAAAABAAEAAQABAAAAAQABAAEAAQABAAEAAAAAAAAAAQABAAEAAQAAAAAAAQABAAEAAAABAAEA/////wAAAgABAAEAAAAAAAAAAQAAAAEAAQABAAEAAAAAAAAAAQAAAAAAAQABAAEAAQABAAEAAQABAAEAAAAAAAAAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAAAAAAAAAQABAAEAAQAAAAAAAQABAAEAAAAAAAEAAQAAAAAAAAAAAAEAAQABAAEAAQABAAAAAAAAAAEAAQAAAAEAAQABAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAAAAAAAAAEAAAABAAEAAAABAAAAAQAAAAAAAQABAAEAAAAAAAEAAQABAAAAAQABAAAAAAAAAAAAAQABAAEAAAAAAAAAAAAAAAEAAQABAAEAAQABAAEAAAABAAEAAAAAAAAAAQABAAEAAAAAAAEAAQABAAEAAQABAAEAAAAAAAAAAQABAAEAAQABAAEAAAABAAEAAQABAAAAAQAAAAAAAQABAAEAAQABAAEAAAABAAAAAAAAAAEAAQABAAEAAQABAAEAAAAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAAAAAAAAAEAAQABAAAAAAABAAEAAAAAAAEAAgABAAEAAAAAAAEAAQABAAEAAAABAAEAAQAAAAAAAQAAAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAQAAAAAAAAABAAEAAQAAAAAAAQABAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAAABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQAAAAAAAQABAAEAAAAAAAEAAQABAAAAAAABAAEAAQABAAEAAQAAAAAAAAAAAAEAAQABAAEAAAABAAEAAQABAAAAAAAAAAEAAQAAAAEAAQABAAAAAAABAAEAAQAAAAAAAQABAAEAAQABAAEAAAABAAAAAQABAAAAAQABAAEAAAAAAAAAAQABAAEAAQABAAEAAAAAAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAAAAAAEAAQABAAAAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAAAAQAAAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQAAAAEAAQABAAEAAAABAAEAAQAAAAAAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAAAAAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAAAAAABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAAAAAAEAAQABAAEAAQABAAEAAAAAAAEAAQABAAAAAAABAAEAAQABAAEAAQAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQAAAAEAAQABAAIAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQAAAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQAAAAAAAQAAAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAAAAQABAAEAAQABAAEAAQABAAAAAAABAAEAAgABAAEAAQABAAEAAAABAAIAAQABAAAAAQABAAAAAQABAAEAAQAAAAAAAQABAAEAAAAAAAEAAQACAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAIAAQABAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQACAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAIAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAABAAEAAQABAAEAAgABAAEAAQABAAEAAAAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAAAAQABAAEAAQAAAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAgABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAAABAAEAAQABAAEAAQABAAAAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQAAAAEAAQABAAEAAAABAAEAAAABAAAAAQABAAEAAQAAAAEAAQABAAEAAAABAAEAAAABAAEAAQABAAEAAQAAAAEAAQAAAAEAAQABAAEAAAABAAEAAQAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAAAAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAAAAAAAAQACAAEAAAABAAEAAAABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAAABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAAAAAEAAQABAAEAAQABAAEAAAAAAAEAAQABAAEAAQABAAEAAQAAAAAAAQABAAEAAQABAAEAAAAAAAAAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQAAAAAAAAAAAAEAAQABAAEAAQABAAEAAAAAAAEAAQABAAEAAAABAAEAAQAAAAAAAAABAAEAAQABAAEAAQAAAAAAAQABAAAAAAABAAEAAQABAAEAAQABAAEAAQAAAAAAAAABAAEAAAABAAAAAQABAAEAAQAAAAEAAQABAAEAAQABAAAAAAABAAAAAQABAAEAAQABAAEAAAABAAEAAAABAAAAAQABAAEAAQAAAAEAAAABAAEAAAABAAEAAQABAAAAAQAAAAEAAQAAAAEAAAABAAEAAQABAAEAAQAAAAAAAQAAAAEAAQABAAEAAAABAAEAAQABAAEAAQAAAAAAAQABAAEAAQAAAAEAAQABAAEAAAABAAAAAQAAAAAAAQAAAAEAAQAAAAAAAAABAAAAAQABAAAAAQAAAAAAAQAAAAIA//8AAAEAAAABAP//AQABAAAAAwAAAAAAAAAAAAIA/v8BAAEA//8BAAAAAwABAP//AwD/////AQAAAAIAAAABAAAA/v8BAAAAAgD/////AwAAAAEAAAACAAIA/f8CAAEA/v8BAP//AgAAAAAAAwD+/wAAAQAAAAIA//8CAAEAAAABAAAAAgAAAAAAAQD//wEAAQABAAEAAAACAAEA//8BAAAAAAABAAIAAgAAAAEAAgABAAAAAQABAAEAAAABAAEAAAABAAEAAQAAAAEAAgAAAAIAAgAAAAEAAAACAAEAAAABAAAAAQABAAEAAQAAAAIAAQABAAEAAAACAAAAAQACAAEAAgAAAAEAAAABAAIAAAABAAEAAQACAAAAAQABAAEAAQAAAAIAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAAABAAEAAQABAAEAAQAAAAEAAAAAAAEAAQACAAEAAQABAAAAAQABAAIAAQABAAIAAAAAAAAAAQABAAEAAgABAAEAAQABAAEAAAABAAEAAAABAAAAAgABAAAAAQABAAEAAQABAAEAAAABAAEAAAAAAAEAAgABAAEAAQAAAAEAAQABAAEAAAABAAEAAQAAAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQAAAAEAAgABAAEAAQABAAEAAAABAAEAAAABAAEAAQABAAEAAQAAAAEAAQACAAEAAAABAAAAAQABAAEAAQAAAAEAAQABAAEAAQABAAAAAQABAAEAAQAAAAEAAQABAAEAAQABAAAAAQABAAAAAQABAAEAAQAAAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAgABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAgACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgACAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQACAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAgABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAEAAQABAAEAAgACAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgACAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAIAAQABAAEAAgACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAgABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAAAAAEAAgABAAAAAQACAAIAAAAAAAIAAQABAAAAAAACAAIAAQD//wAAAwACAAAA//8CAAMAAQD//wAAAQACAAAAAAABAAIAAgD/////AQACAAEA//8AAAIAAQAAAAAAAQABAAAAAQAAAAEAAQAAAAAAAQACAAEAAAABAAIAAQAAAAAAAQABAAAAAAABAAEAAQABAAAAAAABAAEAAQAAAAAAAQABAAAAAQABAAEAAQAAAAEAAQABAAEAAAABAAEAAQABAAAAAQABAAAAAAABAAIAAQABAAEAAQABAAAAAQABAAEAAgABAAEAAQACAAEAAAABAAIAAQABAAEAAgACAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAIAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQACAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAIAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAIAAQABAAAAAgACAAEAAQABAAIAAgAAAAEAAQABAAIAAAABAAEAAQABAAAAAQACAAEAAQAAAAEAAgABAAEAAAABAAIAAAABAAEAAQACAAAAAQABAAEAAQAAAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAIAAQACAAEAAQABAAEAAgABAAEAAgABAAEAAQABAAIAAQABAAEAAQACAAEAAQACAAEAAgABAAEAAgABAAEAAQABAAIAAQACAAEAAQACAAEAAQACAAEAAgABAAEAAgABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAgABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAEAAQACAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAIAAQACAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAEAAQACAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAEAAQACAAEAAQACAAEAAgABAAEAAQABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAgABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQACAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAEAAQACAAEAAQACAAEAAgABAAEAAgABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAgABAAIAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAIAAQACAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAgABAAIAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAgAAAAIAAQABAAIAAQACAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAIAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQAAAAEAAQAAAAEAAAAAAAAAAQABAAEAAQABAAEAAQABAAAAAQABAAEAAQAAAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAAAAQAAAAAAAQAAAAEAAAABAAEAAAABAAAAAQAAAAEAAAABAAEAAQAAAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQABAAAAAAABAAAAAQAAAAAAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAAAAAAAAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAEAAAAAAAEAAAABAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAEAAAABAAEAAAABAAAAAAABAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAABAAAAAAAAAAAAAQAAAAAAAAAAAAEAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAEAAAAAAAEAAAABAAEAAAABAAAAAAABAAAAAAAAAAAAAAAAAAEAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=');
  zenSound.currentTime=0;
  zenSound.play().catch(()=>{});
}
/* Three nearby taps exit reading mode. Standalone taps still reach the reader. */
(function(){
  let hits=0,lastTap=0,lastX=0,lastY=0,down=null,swallow=0,glass=null;
  const skip='button,a,input,select,textarea,label,[role="button"],[contenteditable]';
  let breaking=false;
  const inZen=()=>document.body.classList.contains('zen');
  const passiveCapture={capture:true,passive:true};

  function cancelTaps(){
    hits=0;
    down=null;
    glass?.heal();
    glass=null;
  }

  document.addEventListener('pointerdown',e=>{
    if(breaking||!inZen())return;
    if(e.isPrimary===false||e.button>0){cancelTaps();return}
    down={x:e.clientX,y:e.clientY,time:Date.now(),id:e.pointerId,target:e.target};
  },passiveCapture);
  document.addEventListener('pointerup',e=>{
    if(!inZen()||!down||down.id!==e.pointerId)return;
    const start=down;
    down=null;
    const now=Date.now();
    if(now-zenAt<400)return;
    if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>12||now-start.time>500
      ||start.target.closest?.(skip)||e.target.closest?.(skip)||getSelection()?.type==='Range'){
      cancelTaps();
      return;
    }

    if(!hits||now-lastTap>=ZEN_TAP_GAP||Math.hypot(e.clientX-lastX,e.clientY-lastY)>=48){
      glass?.remove();
      if(document.createElementNS)glass=makeZenGlass(e.clientX,e.clientY);
      hits=0;
    }
    hits++;
    lastTap=now;
    lastX=e.clientX;
    lastY=e.clientY;
    if(hits<3){glass?.crack(hits);return}

    breaking=!!glass?.breakGlass();
    glass=null;
    hits=0;
    swallow=now;
    // Let the last fragment clear before restoring the full reader UI.
    if(breaking){
      const entry=zenAt;
      setTimeout(()=>{
        breaking=false;
        if(inZen()&&entry===zenAt){
          document.querySelector('canvas[data-zen-glass="shattered"]')?.remove();
          zenOff();
        }
      },710);
    }else zenOff();
    if(typeof Audio==='function')playZenGlass();
    try{navigator.vibrate?.(10)}catch(e){}
  },passiveCapture);
  document.addEventListener('pointercancel',cancelTaps,passiveCapture);
  document.addEventListener('scroll',cancelTaps,passiveCapture);
  document.addEventListener('click',e=>{
    if(Date.now()-swallow<500&&e.isTrusted){e.stopPropagation();e.preventDefault()}
  },true);
  if(typeof MutationObserver==='function')new MutationObserver(()=>{
    if(!inZen())cancelTaps();
  }).observe(document.body,{attributes:true,attributeFilter:['class']});
})();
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
const ZL={ru:'Чтение',en:'Reading',hy:'Ընթերցում',de:'Lesen'};const it=[['nav',svg('<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>'),NV('go')],...(modeOptions().length>1?[['mode',svg(IC.tr),T('translation')]]:[]),['cmp',svg('<rect x="3" y="4" width="8" height="16" rx="1.6"/><rect x="13" y="4" width="8" height="16" rx="1.6"/>'),CL('btn')],['find',svg(IC.find),T('search')],['hist',svg(IC.hist),hl('history')],['zen',svg('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),ZL[lang()]||ZL.en],...(lang()==='ru'?[['atlas',svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>'),'Атлас главы']]:[])];
if(lang()==='ru')it.push(['saints',svg(IC.book),'Святые']);
const more={ru:'Ещё',en:'More',hy:'Ավելին',de:'Mehr'}[lang()]||'More';
const main=['nav','find','zen'],extras=it.filter(([a])=>!main.includes(a));
const button=([a,i,l],hidden=false)=>`<button type="button" class="br-rb" title="${esc(l)}" aria-label="${esc(l)}" data-a="${a}"${hidden?' hidden':''}>${i}<span>${esc(l)}</span></button>`;
b.innerHTML='<div id="brRpos"></div>'+main.map(a=>button(it.find(item=>item[0]===a))).join('')+
 button(['more',svg('<path d="M3 6h18M3 12h18M3 18h12" stroke-width="1.6" stroke-linecap="round"/>'),more])+
 extras.map(item=>button(item,true)).join('');
const trigger=b.querySelector('[data-a="more"]');
trigger.setAttribute('aria-controls','brPop');trigger.setAttribute('aria-expanded','false');
b.querySelector('[data-a="saints"]')?.setAttribute('aria-haspopup','dialog');
b.onclick=e=>{const x=e.target.closest('[data-a]');if(!x)return;e.stopPropagation();rail(x.dataset.a)};railSync();cmpRail();actSync();syncChapterControls();const pp=q('#brPop');if(pp&&!pp._ao){pp._ao=1;new MutationObserver(actSync).observe(pp,{attributes:true,attributeFilter:['class','data-k']})}}
function actSync(){const p=q('#brPop'),k=p&&p.classList.contains('open')?p.dataset.k:'';document.querySelectorAll('#brRb .br-rb').forEach(b=>{
 const more=b.dataset.a==='more';
 b.classList.toggle('act',!!k&&(b.dataset.a===k||more&&!['nav','find','zen'].includes(k)));
 if(more)b.setAttribute('aria-expanded',String(k==='more'));
})}
function rail(a){const R=q('#brRail');
if(a==='saints'){closePop();R.classList.remove('open');saintLaunch([q('#mbMore'),q('#brRb [data-a=more]'),q('#brRt')].find(n=>n?.getClientRects().length));return}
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
else if(k==='more'){
 h='<div class="rail-options">'+qa('#brRb .br-rb[hidden]').map(el=>
  '<button type="button" class="bp-i" data-option="'+el.dataset.a+'">'+el.innerHTML+'</button>').join('')+'</div>';
}
else if(k==='cmp')h=cmpPop();
else h=`<h5>${esc(T('translation'))}</h5><div class="bp-list">`+modeOptions().map(([m])=>`<button type="button" class="bp-i${br.mode===m?' on':''}" data-m="${m}">${esc(modeLabel(m))}</button>`).join('')+`</div>`;
p.innerHTML=h;p.classList.add('open');
p.onclick=e=>{const x=e.target.closest('button');if(!x)return;e.stopPropagation();if(x.dataset.option){
  const key=x.dataset.option;rail(key);
  if(p.classList.contains('open'))p.querySelector('button.on,button')?.focus({preventScroll:true});
  return
 }if(x.dataset.x){cmpAct(x.dataset.x,x.dataset.v);p.innerHTML=cmpPop();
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
b.onclick=e=>{e.stopPropagation();offerVerse(ref,text.trim(),src?src.textContent.trim():sourceLabel(br.mode),b.offsetWidth?b:el,[+el.id.slice(4)])};el.append(b)}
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
function offerVerse(ref,text,src,origin,verses){
 const title=((BRBN[lang()]||BRBN.ru)[br.book]||br.book)+' '+br.chapter+':'+ref;
 const numbers=verses.filter(n=>Number.isInteger(n)&&n>0);
 const link=numbers.length?location.origin+location.pathname+'#verse='+[br.mode,br.book,br.chapter,numbers.join('-')].join('.'):'';
 window.verseTools.share({title,text,src,origin,link,image:()=>shareVerse(ref,text,src)});
}
window.__shareVerse=shareVerse;
window.__offerVerses=(ref,text,src,verses)=>offerVerse(ref,text,src||sourceLabel(br.mode),q('#msShare'),verses);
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
const popup=q('#brPop.open');
if(popup&&['mode','cmp'].includes(popup.dataset.k)&&q('#brRb [data-a=more]')?.getClientRects().length){
 e.preventDefault();const option=popup.dataset.k;popToggle('more');
 popup.querySelector('[data-option="'+option+'"]')?.focus({preventScroll:true});return;
}
if(!q('#brPop.open'))q('#brRail')?.classList.remove('open');
const f=q('#fold');if(f&&f.classList.contains('open')){f.classList.remove('open');q('#fb').setAttribute('aria-expanded',false)}['panel','npanel','ppanel','hpanel','rpanel','xp'].forEach(k=>{const n=q('#'+k);n&&n.classList.remove('open')});const lm=q('#lm');lm&&lm.classList.remove('open');const m=q('#modal');m&&m.classList.remove('open');closeHist();closePop()});
/* ===== избранные стихи: двойное касание = сердце ===== */
const LKEY='theo-likes-v1';
function readLikes(){
 let raw;try{raw=localStorage.getItem(LKEY)}catch(e){return null}
 try{const list=JSON.parse(raw??'[]');return Array.isArray(list)?list.filter(x=>x&&typeof x==='object'):null}
 catch(e){return null}
}
let likes=readLikes()||[];
const sameLike=(a,b)=>{if(a.mode&&a.mode===b.mode)return a.b===b.b&&+a.c===+b.c&&+a.v===+b.v;if(!a.mode&&!b.mode&&a.b===b.b&&+a.c===+b.c&&+a.v===+b.v)return true;const aa=favoriteCanon(a),bb=favoriteCanon(b);return !!aa.length&&!!bb.length&&aa.map(r=>refKey(r.b,r.c,r.v)).join()===bb.map(r=>refKey(r.b,r.c,r.v)).join()};
const isL=(b,c,v)=>likes.some(x=>sameLike(x,{b,c,v,mode:br.mode}));
let likeErrorTimer;
function likeStorageError(){
 let el=q('#brLikeError');
 if(!el){
  el=document.createElement('div');el.id='brLikeError';el.setAttribute('role','alert');
  el.style.cssText='position:fixed;z-index:2147483646;top:calc(1rem + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);width:max-content;max-width:85vw;box-sizing:border-box;padding:.8rem 1rem;border-radius:1rem;background:var(--fg);color:var(--bg);font:500 .88rem/1.4 Manrope,sans-serif;pointer-events:none';
  document.body.append(el);
 }
 el.textContent=({ru:'Не удалось обновить избранное. Проверьте доступ к хранилищу браузера и свободное место.',en:'Could not update favorites. Check browser storage permissions and free space.',de:'Favoriten konnten nicht aktualisiert werden. Speicherzugriff und freien Platz prüfen.',hy:'Չհաջողվեց թարմացնել ընտրյալները։ Ստուգեք դիտարկիչի պահեստի հասանելիությունն ու ազատ տարածքը։'})[lang()]||'Could not update favorites.';
 clearTimeout(likeErrorTimer);likeErrorTimer=setTimeout(()=>el.remove(),6000);
 return false;
}
function writeLike(ref,on){
 // Apply just this verse's change to the newest stored list, not a tab's stale copy.
 const stored=readLikes();if(!stored)return likeStorageError();
 const exists=stored.some(x=>sameLike(x,ref));
 const next=on===exists?stored:on?[ref,...stored]:stored.filter(x=>!sameLike(x,ref));
 try{if(next!==stored)localStorage.setItem(LKEY,JSON.stringify(next));likes=next;if(!on&&exists)window.verseTools?.removed(stored.find(x=>sameLike(x,ref)));q('#brLikeError')?.remove();return true}
 catch(e){return likeStorageError()}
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
function ensureLikeBtn(a){if(a.querySelector('.br-like'))return;
 const menu=document.createElement('button');
 menu.className='verse-options';menu.type='button';
 menu.title=({ru:'Действия со стихом',en:'Verse actions',hy:'Համարի գործողություններ',de:'Versaktionen'})[lang()]||'Verse actions';
 menu.ariaLabel=menu.title+' · '+a.querySelector('.br-vnum')?.textContent;
 menu.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><circle cx="4" cy="10" r="1.45"/><circle cx="10" cy="10" r="1.45"/><circle cx="16" cy="10" r="1.45"/></svg>';
 menu.onclick=e=>{e.stopPropagation();window.openVerseActions(a,menu,e.detail===0)};
 a.append(menu);
 const b=document.createElement('button');b.type='button';b.className='br-like';b.innerHTML='<svg viewBox="0 0 32 29" aria-hidden="true"><path d="M23.6 0c-2.7 0-5.1 1.4-6.6 3.6C15.5 1.4 13.1 0 10.4 0 4.7 0 .5 4.4.5 9.9c0 7.6 8.4 12.4 14.2 18.5.4.4 1.1.4 1.5 0C22 22.3 31.5 17.5 31.5 9.9 31.5 4.4 27.3 0 23.6 0z"/></svg>';b.onclick=e=>{e.stopPropagation();const r=(b.offsetWidth?b:menu).getBoundingClientRect();b.classList.remove('pop');void b.offsetWidth;toggleLike(a,r.left+r.width/2,r.top+r.height/2);b.classList.add('pop')};a.append(b)}
function markLikes(){qa('#brReader .br-verse').forEach(a=>{ensureLikeBtn(a);const on=isL(br.book,+br.chapter,+a.id.slice(4));a.classList.toggle('liked',on);const lb=a.querySelector('.br-like');if(lb){lb.ariaLabel=lt().save+' · '+likeRef({b:br.book,c:+br.chapter,v:+a.id.slice(4)});lb.setAttribute('aria-pressed',on)}});
 const n=document.getElementById('hc'),h=document.getElementById('bHeart');if(n){n.textContent=likes.length;n.style.display=likes.length?'':'none'}if(h){h.classList.toggle('has',likes.length>0);h.title=h.ariaLabel=lt().t}}
function renderLikes(){const box=document.getElementById('hlist');if(!box)return;
 const empty={ru:'Дважды нажмите на стих, чтобы добавить его в избранное.',en:'Double-tap a verse to save it.',hy:'Պահելու համար երկու անգամ սեղմեք համարի վրա։',de:'Tippen Sie zweimal auf einen Vers, um ihn zu speichern.'};
 box.innerHTML='<h4>'+esc(lt().t)+'</h4>'+(!likes.length?'<p class="br-likes-empty">'+esc(empty[lang()])+'</p>':'')+likes.map((x,i)=>`<div class="note hv"><button type="button" class="hv-go" data-i="${i}"><b>${esc(favoriteLabel(x))}</b><span>${esc(verseText(x))}</span></button><button type="button" class="hv-del" data-i="${i}" aria-label="${esc(lt().rm+" · "+likeRef(x))}" title="${esc(lt().rm)}">×</button></div>`).join('');
 window.verseTools?.decorate(box,likes,renderLikes);
}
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
 else{
  window.verseTools?.saved(likes.find(x=>sameLike(x,{b,c,v,mode:br.mode})));
  try{navigator.vibrate&&navigator.vibrate(14)}catch(e){}{const lb=a.querySelector('.br-like');if(lb){lb.classList.remove('pop');void lb.offsetWidth;lb.classList.add('pop')}}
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
// Reserve the second click for favorites and preserve click-to-compare.
const fineReader=matchMedia('(hover:hover) and (pointer:fine)');
let pendingVerse=0;
function cancelVerse(){clearTimeout(pendingVerse);pendingVerse=0}
// The selection handler toggles on pointerup. Its trailing click must not
// reopen the action bar after the last selected verse has been removed.
let selectionPress=null;
document.addEventListener('pointerdown',e=>{
 cancelVerse();
 selectionPress=document.body.classList.contains('msel-on')?e.target.closest?.('#brReader .br-verse'):null;
},true);
window.addEventListener('scroll',cancelVerse,{passive:true});
document.addEventListener('keydown',cancelVerse,true);
document.addEventListener('click',e=>{
 if(!fineReader.matches||e.detail!==1||e.button||e.pointerType==='touch'||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const a=e.target.closest?.('#brReader .br-verse');
 if(!a||a===selectionPress||e.target.closest('button,a,input,summary,[role=button]')||cmp.on&&!cmp.stat||getSelection()?.type==='Range')return;
 if(document.body.matches('.zen,.msel-on,.tour-on')||q('#brPop.open,#hna,dialog[open]'))return;
 pendingVerse=setTimeout(()=>{
   if(a.isConnected&&getSelection()?.type!=='Range'&&!document.body.matches('.zen,.msel-on'))window.openVerseActions(a,a.querySelector('.verse-options'),false);
 },280);
});
document.addEventListener('click',e=>{if(!cmp.on||cmp.stat||q('#brPop.open[data-k="cmp"]'))return;const t=e.target;if(!t.closest)return;const a=t.closest('#brReader .br-verse');if(!a||t.closest('button,a'))return;
 try{if(String(getSelection()).length)return}catch(x){}
 if(a._ct){clearTimeout(a._ct);a._ct=0;return}
 a._ct=setTimeout(()=>{a._ct=0;toggleAlt(a)},340)});
markLikes();

// Resolve shared links in the recipient's active edition using the favorites mapping.
async function followVerse(){
 const m=/^#verse=([a-z]+)\.([a-z0-9]+)\.(\d{1,3})\.(\d{1,3}(?:-\d{1,3}){0,179})$/.exec(location.hash);
 if(!m||!q('#prayer.off'))return;
 const [,mode,b,c,nums]=m;
 if(!Object.hasOwn(REF_AUDIT.modeBooks,mode)||!REF_AUDIT.modeBooks[mode].includes(b))return;
 const rows=nums.split('-').flatMap(v=>favoriteRows({mode,b,c:+c,v:+v}));
 const first=rows[0];
 if(!first||!await window.__readerNav(first.b,first.c,first.v)){window.verseTools.unavailable();return}
 for(const r of rows.slice(1)){
   if(r.b!==br.book||r.c!==+br.chapter)continue;
   const node=q('#brv-'+r.v);
   if(node){node.classList.add('target');setTimeout(()=>node.classList.remove('target'),2300)}
 }
}
addEventListener('hashchange',followVerse);
if(location.hash.startsWith('#verse=')){
 if(q('#prayer.off'))addEventListener('load',followVerse,{once:true});
 else q('#pb').addEventListener('click',()=>setTimeout(followVerse,100),{once:true});
}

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
