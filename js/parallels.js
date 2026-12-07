/* Параллельные места. Вызывается из панели выбора стихов (зажать стих → кнопка «⇄»).
   Сейчас в таблице — параллели четырёх Евангелий (синоптическая таблица и места из Иоанна); формат расширяем: одна строка = одна группа параллельных мест.
   Запись: «книга глава:стих-стих», через «|»; диапазон может переходить в следующую главу: «mk 8:31-9:1». */
(function(){
var GROUPS=[
/* начало служения */
'Проповедь Иоанна Крестителя::mt 3:1-12|mk 1:1-8|lk 3:1-18|jn 1:19-28',
'Крещение Господне::mt 3:13-17|mk 1:9-11|lk 3:21-22|jn 1:32-34',
'Искушение в пустыне::mt 4:1-11|mk 1:12-13|lk 4:1-13',
'Начало проповеди в Галилее::mt 4:12-17|mk 1:14-15|lk 4:14-15',
'Призвание первых учеников::mt 4:18-22|mk 1:16-20|lk 5:1-11',
'Исцеление бесноватого в капернаумской синагоге::mk 1:21-28|lk 4:31-37',
'Исцеление тёщи Петра::mt 8:14-17|mk 1:29-34|lk 4:38-41',
'Проповедь по городам Галилеи::mt 4:23-25|mk 1:35-39|lk 4:42-44',
'Исцеление прокажённого::mt 8:1-4|mk 1:40-45|lk 5:12-16',
'Исцеление расслабленного::mt 9:1-8|mk 2:1-12|lk 5:17-26',
'Призвание Матфея (Левия)::mt 9:9-13|mk 2:13-17|lk 5:27-32',
'Вопрос о посте::mt 9:14-17|mk 2:18-22|lk 5:33-39',
'Срывание колосьев в субботу::mt 12:1-8|mk 2:23-28|lk 6:1-5',
'Исцеление человека с сухой рукой::mt 12:9-14|mk 3:1-6|lk 6:6-11',
'Исцеления у моря::mt 12:15-21|mk 3:7-12|lk 6:17-19',
'Избрание двенадцати апостолов::mt 10:1-4|mk 3:13-19|lk 6:12-16',
'Родословие Иисуса Христа::mt 1:1-17|lk 3:23-38',
/* нагорная проповедь и речи */
'Заповеди блаженства::mt 5:3-12|lk 6:20-26',
'Любовь к врагам::mt 5:38-48|lk 6:27-36',
'О суде над ближним::mt 7:1-5|lk 6:37-42',
'Дерево познаётся по плодам::mt 7:15-20|lk 6:43-45',
'Дом на камне и дом на песке::mt 7:24-29|lk 6:46-49',
'Молитва «Отче наш»::mt 6:9-13|lk 11:1-4',
'Просите, и дано будет::mt 7:7-11|lk 11:9-13',
'О заботе и уповании на Бога::mt 6:25-34|lk 12:22-34',
'Исцеление слуги сотника::mt 8:5-13|lk 7:1-10',
'Цена следования за Христом::mt 8:18-22|lk 9:57-62',
'Жатва многа::mt 9:37-38|lk 10:2',
'Вопрос Иоанна Крестителя::mt 11:2-19|lk 7:18-35',
'Горе непокаявшимся городам::mt 11:20-24|lk 10:13-15',
'Благодарение Отцу::mt 11:25-27|lk 10:21-22',
'Не бойтесь людей::mt 10:26-33|lk 12:2-9',
'Не мир, но меч::mt 10:34-39|lk 12:51-53',
'Обвинение в союзе с Вельзевулом::mt 12:22-32|mk 3:20-30|lk 11:14-23',
'Знамение Ионы::mt 12:38-42|lk 11:29-32',
'Истинные родные Иисуса::mt 12:46-50|mk 3:31-35|lk 8:19-21',
/* притчи */
'Притча о сеятеле::mt 13:1-9|mk 4:1-9|lk 8:4-8',
'Зачем Христос говорит притчами::mt 13:10-17|mk 4:10-12|lk 8:9-10',
'Объяснение притчи о сеятеле::mt 13:18-23|mk 4:13-20|lk 8:11-15',
'Притча о горчичном зерне::mt 13:31-32|mk 4:30-32|lk 13:18-19',
'Притча о закваске::mt 13:33|lk 13:20-21',
'Притча о заблудшей овце::mt 18:12-14|lk 15:3-7',
'Притча о званых на пир::mt 22:1-14|lk 14:15-24',
'Притча о талантах::mt 25:14-30|lk 19:11-27',
'Притча о злых виноградарях::mt 21:33-46|mk 12:1-12|lk 20:9-19',
/* чудеса и путь в Иерусалим */
'Усмирение бури::mt 8:23-27|mk 4:35-41|lk 8:22-25',
'Исцеление бесноватого в стране Гергесинской::mt 8:28-34|mk 5:1-20|lk 8:26-39',
'Дочь Иаира и кровоточивая женщина::mt 9:18-26|mk 5:21-43|lk 8:40-56',
'Отвержение Иисуса в Назарете::mt 13:53-58|mk 6:1-6|lk 4:16-30',
'Послание двенадцати::mt 10:5-15|mk 6:7-13|lk 9:1-6',
'Смерть Иоанна Крестителя::mt 14:1-12|mk 6:14-29|lk 9:7-9',
'Насыщение пяти тысяч::mt 14:13-21|mk 6:30-44|lk 9:10-17|jn 6:1-14',
'Хождение по водам::mt 14:22-33|mk 6:45-52|jn 6:15-21',
'О предании старцев::mt 15:1-20|mk 7:1-23',
'Вера хананеянки::mt 15:21-28|mk 7:24-30',
'Насыщение четырёх тысяч::mt 15:32-39|mk 8:1-10',
'Требование знамения::mt 16:1-4|mk 8:11-13',
'О закваске фарисейской::mt 16:5-12|mk 8:14-21',
'Исповедание Петра::mt 16:13-20|mk 8:27-30|lk 9:18-21',
'Предсказание страданий и несение креста::mt 16:21-28|mk 8:31-9:1|lk 9:22-27',
'Преображение Господне::mt 17:1-13|mk 9:2-13|lk 9:28-36',
'Исцеление бесноватого отрока::mt 17:14-21|mk 9:14-29|lk 9:37-43',
'Второе предсказание о страданиях::mt 17:22-23|mk 9:30-32|lk 9:43-45',
'Кто больше в Царстве Небесном::mt 18:1-5|mk 9:33-37|lk 9:46-48',
'Чужой изгоняет бесов::mk 9:38-41|lk 9:49-50',
'О соблазнах::mt 18:6-9|mk 9:42-48|lk 17:1-2',
'О прощении брата::mt 18:21-22|lk 17:3-4',
'О разводе::mt 19:1-12|mk 10:1-12',
'Благословение детей::mt 19:13-15|mk 10:13-16|lk 18:15-17',
'Богатый юноша::mt 19:16-30|mk 10:17-31|lk 18:18-30',
'Третье предсказание о страданиях::mt 20:17-19|mk 10:32-34|lk 18:31-34',
'Просьба сыновей Зеведеевых::mt 20:20-28|mk 10:35-45',
'Исцеление слепых у Иерихона::mt 20:29-34|mk 10:46-52|lk 18:35-43',
'Наибольшая заповедь::mt 22:34-40|mk 12:28-34|lk 10:25-28',
/* Иерусалим */
'Вход Господень в Иерусалим::mt 21:1-11|mk 11:1-11|lk 19:28-40|jn 12:12-19',
'Изгнание торгующих из храма::mt 21:12-17|mk 11:15-19|lk 19:45-48|jn 2:13-22',
'Бесплодная смоковница::mt 21:18-22|mk 11:12-26',
'Вопрос о власти Христа::mt 21:23-27|mk 11:27-33|lk 20:1-8',
'Вопрос о подати кесарю::mt 22:15-22|mk 12:13-17|lk 20:20-26',
'Вопрос саддукеев о воскресении::mt 22:23-33|mk 12:18-27|lk 20:27-40',
'Вопрос о Сыне Давидовом::mt 22:41-46|mk 12:35-37|lk 20:41-44',
'Обличение книжников и фарисеев::mt 23:1-36|mk 12:38-40|lk 20:45-47',
'Плач об Иерусалиме::mt 23:37-39|lk 13:34-35',
'Лепта вдовицы::mk 12:41-44|lk 21:1-4',
'Беседа на Елеонской горе::mt 24:1-51|mk 13:1-37|lk 21:5-36',
'Как во дни Ноя::mt 24:37-41|lk 17:26-37',
/* страсти */
'Заговор против Иисуса::mt 26:1-5|mk 14:1-2|lk 22:1-2|jn 11:47-53',
'Помазание в Вифании::mt 26:6-13|mk 14:3-9|jn 12:1-8',
'Предательство Иуды::mt 26:14-16|mk 14:10-11|lk 22:3-6',
'Приготовление пасхи::mt 26:17-19|mk 14:12-16|lk 22:7-13',
'Тайная вечеря::mt 26:20-29|mk 14:17-25|lk 22:14-23|1cor 11:23-26',
'Предсказание об отречении Петра::mt 26:30-35|mk 14:26-31|lk 22:31-34|jn 13:36-38',
'Молитва в Гефсимании::mt 26:36-46|mk 14:32-42|lk 22:39-46',
'Взятие Иисуса под стражу::mt 26:47-56|mk 14:43-52|lk 22:47-53|jn 18:2-11',
'Суд синедриона::mt 26:57-68|mk 14:53-65|lk 22:66-71|jn 18:19-24',
'Отречение Петра::mt 26:69-75|mk 14:66-72|lk 22:54-62|jn 18:15-18',
'Суд Пилата::mt 27:11-26|mk 15:1-15|lk 23:1-25|jn 18:28-19:16',
'Поругание воинами::mt 27:27-31|mk 15:16-20|jn 19:2-3',
'Распятие::mt 27:32-44|mk 15:21-32|lk 23:26-43|jn 19:17-27',
'Смерть Иисуса на кресте::mt 27:45-56|mk 15:33-41|lk 23:44-49|jn 19:28-37',
'Погребение::mt 27:57-61|mk 15:42-47|lk 23:50-56|jn 19:38-42',
'Воскресение Христово::mt 28:1-10|mk 16:1-8|lk 24:1-12|jn 20:1-10',
'Явление ученикам и посылание на проповедь::mt 28:16-20|mk 16:14-20|lk 24:36-53'
];
var RX=/^(\w+) (\d+):(\d+)(?:-(?:(\d+):)?(\d+))?$/,PAR=null;
function parse(){PAR=[];GROUPS.forEach(function(g){var tt=g.split('::');var m=tt[1].split('|').map(function(s){var r=RX.exec(s);if(!r)return null;var c1=+r[2],v1=+r[3],c2=r[4]?+r[4]:c1,v2=r[5]?+r[5]:v1;return{b:r[1],c1:c1,v1:v1,c2:c2,v2:v2}}).filter(Boolean);m.t=tt[0];PAR.push(m)})}
function inside(s,c,v){return (c>s.c1||(c===s.c1&&v>=s.v1))&&(c<s.c2||(c===s.c2&&v<=s.v2))}
function find(book,ch,vs){if(!PAR)parse();var seen={},out=[];
 PAR.forEach(function(g){var mine=g.filter(function(s){return s.b===book&&vs.some(function(v){return inside(s,ch,v)})});if(!mine.length)return;
  var items=g.filter(function(s){return !(s.b===book&&mine.some(function(m){return m.c1===s.c1&&m.v1===s.v1}))});
  if(items.length)out.push({t:g.t,items:items})});
 return out}
var T={ru:{t:'Параллельные места',none:'Для выбранных стихов параллельных мест не найдено.',open:'Открыть',load:'Загрузка…',hint:'Параллели Евангелий (синоптическая таблица и места из Иоанна).'},
 en:{t:'Parallel passages',none:'No parallel passages found for the selected verses.',open:'Open',load:'Loading…',hint:'Gospel parallels (synoptic table and passages in John).'},
 hy:{t:'Զուգահեռ հատվածներ',none:'Ընտրված համարների համար զուգահեռ հատվածներ չեն գտնվել։',open:'Բացել',load:'Բեռնվում է…',hint:'Ավետարանների զուգահեռները։'},
 de:{t:'Parallelstellen',none:'Für die gewählten Verse wurden keine Parallelstellen gefunden.',open:'Öffnen',load:'Wird geladen…',hint:'Evangelien-Parallelen (Synopse und Stellen bei Johannes).'}};
function L(){var l=document.documentElement.lang;return T[l]||T.ru}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function plain(s){return String(s==null?'':s).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()}
function names(b){var n=window.__bookNames&&window.__bookNames();return(n&&n[b])||b}
function label(s){var r=names(s.b)+' '+s.c1+':'+s.v1;if(s.c2!==s.c1)r+='–'+s.c2+':'+s.v2;else if(s.v2!==s.v1)r+='–'+s.v2;return r}
var sh=null,sc=null,tok=0;
function mk(){if(sh)return;sc=document.createElement('div');sc.id='pvScrim';sh=document.createElement('section');sh.id='pvSheet';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');
 sh.innerHTML='<div class="pv-grab" aria-hidden="true"></div><header class="pv-head"><h3 class="pv-title"></h3><p class="pv-sub"></p></header><div class="pv-list"></div>';
 document.body.appendChild(sc);document.body.appendChild(sh);sc.onclick=close;
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sh.classList.contains('open'))close()});
 sh.querySelector('.pv-list').addEventListener('click',function(e){var b=e.target.closest('[data-i]');if(!b)return;var s=cur[+b.dataset.i];close();if(s&&window.__readerNav)window.__readerNav(s.b,s.c1,s.v1)})}
var cur=[];
function close(){if(!sh)return;sh.classList.remove('open');sc.classList.remove('on');document.documentElement.classList.remove('pv-open')}
function text(s){var f=window.__verseText;return f?f(s.b,s.c1,s.v1,s.c2,s.v2):Promise.resolve('')}
window.__parallelsFor=function(book,ch,vs){return find(book,ch,vs).length};
window.__showParallels=function(book,ch,vs,refLabel){mk();var l=L(),groups=find(book,ch,vs),my=++tok,list=[];
 groups.forEach(function(g){g.items.forEach(function(x){list.push(x)})});cur=list;
 sh.querySelector('.pv-title').textContent=l.t;sh.querySelector('.pv-sub').textContent=refLabel||'';
 var box=sh.querySelector('.pv-list'),i=0;
 box.innerHTML=groups.map(function(g){return'<h4 class="pv-story">'+esc(g.t)+'</h4>'+g.items.map(function(s){var n=i++;return'<article class="pv-item"><div class="pv-top"><b class="pv-ref">'+esc(label(s))+'</b><button type="button" class="pv-go" data-i="'+n+'">'+esc(l.open)+'</button></div><p class="pv-text" data-t="'+n+'">'+esc(l.load)+'</p></article>'}).join('')}).join('');
 box.scrollTop=0;sc.classList.add('on');document.documentElement.classList.add('pv-open');requestAnimationFrame(function(){sh.classList.add('open')});
 list.forEach(function(s,i){text(s).then(function(t){if(my!==tok)return;var p=box.querySelector('[data-t="'+i+'"]');if(p)p.textContent=plain(t)||'—'}).catch(function(){var p=box.querySelector('[data-t="'+i+'"]');if(p)p.textContent='—'})})}
})();
