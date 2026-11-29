/* Подсказки о функциях сайта. Принцип: не обучать всему сразу, а подсказывать по одной, один раз и вовремя.
   · Не больше одной подсказки за заход; каждая показывается один раз и больше не возвращается.
   · Подсказка гасится сама, если человек уже воспользовался функцией.
   · Режим чтения: при входе показывается, как из него выйти (первые 4 раза).
   · Кнопка «Подсказки» в меню ⋯ открывает список всех функций и позволяет заново пройти обучение. */
(function(){
var D=document,B=D.body,R=D.documentElement;
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function ssGet(k){try{return sessionStorage.getItem(k)}catch(e){return null}}
function ssSet(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}
var KEY='hintsDone-v1';
function done(){try{return JSON.parse(lsGet(KEY)||'{}')||{}}catch(e){return {}}}
function mark(k,v){var d=done();d[k]=v===undefined?1:v;lsSet(KEY,JSON.stringify(d))}
var coarse=false;try{coarse=matchMedia('(pointer:coarse)').matches}catch(e){}

var L={
 ru:{ok:'Понятно',help:'Подсказки',close:'Закрыть',again:'Показать обучение заново',
  com:'Коснитесь номера стиха — откроется толкование.',
  swipe:'Смахните стих вправо — поделиться, влево — заметка.',
  rail:'Стрелка у левого края открывает поиск, режим чтения и сравнение переводов.',
  cross:'Коснитесь деталей креста — появится пояснение.',
  zen:'Чтобы выйти из режима чтения, коснитесь экрана три раза.',
  h:'Что здесь есть',
  rows:[['Толкование','Коснитесь номера стиха слева от текста.'],['Поделиться','Смахните стих вправо или коснитесь значка рядом со стихом.'],['Заметка','Смахните стих влево.'],['Избранное','Дважды коснитесь стиха — появится сердце.'],['Поиск и режим чтения','Откройте стрелку у левого края: там лупа и глаз. Из режима чтения выход — три касания экрана.'],['Крест','В начале страницы коснитесь деталей креста — появится пояснение.']]},
 en:{ok:'Got it',help:'Hints',close:'Close',again:'Show the tour again',
  com:'Tap a verse number to open its commentary.',
  swipe:'Swipe a verse right to share it, left to add a note.',
  rail:'The arrow on the left edge opens search, reading mode and translation comparison.',
  cross:'Tap parts of the cross to see an explanation.',
  zen:'To leave reading mode, tap the screen three times.',
  h:'What you can do here',
  rows:[['Commentary','Tap the verse number beside the text.'],['Share','Swipe a verse right, or tap the icon next to it.'],['Note','Swipe a verse left.'],['Favorites','Double-tap a verse to give it a heart.'],['Search and reading mode','Open the arrow on the left edge: the magnifier and the eye. To leave reading mode, tap the screen three times.'],['The cross','At the top of the page, tap parts of the cross to see an explanation.']]},
 hy:{ok:'Հասկանալի է',help:'Հուշումներ',close:'Փակել',again:'Ցույց տալ ուղեցույցը նորից',
  com:'Հպեք համարին՝ կբացվի մեկնությունը։',
  swipe:'Սահեցրեք համարը աջ՝ կիսվելու, ձախ՝ գրառման համար։',
  rail:'Ձախ եզրի սլաքը բացում է որոնումը, ընթերցման ռեժիմը և թարգմանությունների համեմատումը։',
  cross:'Հպեք խաչի մասերին՝ կհայտնվի բացատրությունը։',
  zen:'Ընթերցման ռեժիմից դուրս գալու համար երեք անգամ հպեք էկրանին։',
  h:'Ինչ կա այստեղ',
  rows:[['Մեկնություն','Հպեք տեքստի կողքի համարին։'],['Կիսվել','Սահեցրեք համարը աջ կամ հպեք նրա կողքի պատկերակին։'],['Գրառում','Սահեցրեք համարը ձախ։'],['Ընտրյալներ','Կրկնակի հպեք համարին՝ սիրտ կհայտնվի։'],['Որոնում և ընթերցման ռեժիմ','Բացեք ձախ եզրի սլաքը՝ այնտեղ խոշորացույցն է և աչքը։ Ռեժիմից դուրս գալու համար երեք անգամ հպեք էկրանին։'],['Խաչ','Էջի սկզբում հպեք խաչի մասերին՝ կհայտնվի բացատրությունը։']]},
 de:{ok:'Verstanden',help:'Hinweise',close:'Schließen',again:'Einführung erneut zeigen',
  com:'Tippen Sie auf eine Versnummer – die Auslegung öffnet sich.',
  swipe:'Vers nach rechts wischen: teilen, nach links: Notiz.',
  rail:'Der Pfeil am linken Rand öffnet Suche, Lesemodus und Übersetzungsvergleich.',
  cross:'Tippen Sie auf Teile des Kreuzes – eine Erklärung erscheint.',
  zen:'Um den Lesemodus zu beenden, tippen Sie dreimal auf den Bildschirm.',
  h:'Was Sie hier tun können',
  rows:[['Auslegung','Tippen Sie auf die Versnummer neben dem Text.'],['Teilen','Vers nach rechts wischen oder das Symbol neben dem Vers antippen.'],['Notiz','Vers nach links wischen.'],['Favoriten','Vers doppelt antippen – ein Herz erscheint.'],['Suche und Lesemodus','Pfeil am linken Rand öffnen: Lupe und Auge. Den Lesemodus beenden Sie mit dreimaligem Tippen auf den Bildschirm.'],['Das Kreuz','Am Seitenanfang auf Teile des Kreuzes tippen – eine Erklärung erscheint.']]}
};
function T(){return L[R.lang]||L.en}

/* ---------- стили ---------- */
var st=D.createElement('style');
st.textContent=
'#hnt{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 92px);z-index:99990;width:min(420px,calc(100vw - 28px));box-sizing:border-box;padding:1rem 1.1rem;border:1px solid var(--line,rgba(255,255,255,.2));border-radius:20px;background:var(--panel,rgba(24,26,32,.97));color:var(--fg,#eee);box-shadow:0 18px 50px -14px rgba(0,0,0,.6);opacity:0;transform:translate(-50%,14px);transition:opacity .45s ease,transform .55s cubic-bezier(.22,1,.36,1);pointer-events:none}'+
'#hnt.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}'+
'#hnt p{margin:0 0 .8rem;font:500 1.12rem/1.5 var(--ff,Literata,serif)}'+
'#hnt button{display:block;margin-left:auto;min-height:46px;padding:.55rem 1.4rem;border:0;border-radius:999px;background:var(--head,#8fd3c8);color:#10131a;font:700 1rem system-ui,-apple-system,sans-serif;cursor:pointer;touch-action:manipulation}'+
'#hnt.zen-h{bottom:calc(env(safe-area-inset-bottom,0px) + 40px)}'+
'#hnt.zen-h button{display:none}'+
'.hn-pulse{animation:hnPulse 1.5s ease-out 3}'+
'@keyframes hnPulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--head,#8fd3c8) 70%,transparent)}100%{box-shadow:0 0 0 16px transparent}}'+
'#hlp{position:fixed;inset:0;z-index:99995;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(6,7,10,.7);opacity:0;pointer-events:none;transition:opacity .35s ease}'+
'#hlp.on{opacity:1;pointer-events:auto}'+
'#hlp .hc{width:min(460px,100%);max-height:calc(100dvh - 28px);overflow:auto;overscroll-behavior:contain;box-sizing:border-box;padding:1.2rem 1.2rem 1rem;border:1px solid var(--line,rgba(255,255,255,.2));border-radius:22px;background:var(--panel,rgba(24,26,32,.98));color:var(--fg,#eee)}'+
'#hlp h3{margin:0 0 .8rem;color:var(--head,#8fd3c8);font:600 1.35rem/1.3 var(--ff,serif)}'+
'#hlp dl{margin:0}#hlp dt{margin:.8rem 0 .15rem;color:var(--head,#8fd3c8);font:700 1.02rem/1.3 system-ui,-apple-system,sans-serif}'+
'#hlp dd{margin:0;font:400 1.05rem/1.5 var(--ff,serif)}'+
'#hlp .hf{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:space-between;align-items:center;margin-top:1.1rem}'+
'#hlp .hf button{min-height:46px;padding:.5rem 1.2rem;border-radius:999px;font:700 1rem system-ui,-apple-system,sans-serif;cursor:pointer;touch-action:manipulation}'+
'#hlp .hx{border:0;background:var(--head,#8fd3c8);color:#10131a}'+
'#hlp .ha{border:1px solid var(--line,rgba(255,255,255,.25));background:none;color:var(--dim,#aaa)}'+
'@media(prefers-reduced-motion:reduce){.hn-pulse{animation:none}#hnt{transition:opacity .2s}}';
D.head.appendChild(st);

var card=null,cur=null,hideT=0,pulseEl=null,engaged=0;
/* ---------- сцена: «рукописная» стрелка + прожектор + призрачный палец ---------- */
var S={
 ru:{com:['Номер стиха','Коснитесь — откроется толкование','Нажмите — откроется толкование'],
  swipe:['Любой стих','Смахните вправо — поделиться, влево — заметка'],
  like:['Любой стих','Дважды коснитесь — стих попадёт в избранное ♥','Дважды щёлкните — стих попадёт в избранное ♥'],
  rail:['Левая стрелка','Здесь поиск, режим чтения и сравнение переводов','Здесь поиск (Ctrl+F), режим чтения и сравнение переводов'],
  cross:['Крест','Коснитесь любой детали — появится пояснение','Наведите курсор или щёлкните по детали — появится пояснение']},
 en:{com:['Verse number','Tap it to open the commentary','Click it to open the commentary'],
  swipe:['Any verse','Swipe right to share, left to add a note'],
  like:['Any verse','Double-tap to add it to favorites ♥','Double-click to add it to favorites ♥'],
  rail:['Left arrow','Search, reading mode and translation comparison live here','Search (Ctrl+F), reading mode and translation comparison live here'],
  cross:['The cross','Tap any part to see an explanation','Hover or click a part to see an explanation']},
 hy:{com:['Համարը','Հպեք՝ կբացվի մեկնությունը','Սեղմեք՝ կբացվի մեկնությունը'],
  swipe:['Ցանկացած համար','Սահեցրեք աջ՝ կիսվելու, ձախ՝ գրառման համար'],
  like:['Ցանկացած համար','Կրկնակի հպեք՝ կհայտնվի ընտրյալներում ♥','Կրկնակի սեղմեք՝ կհայտնվի ընտրյալներում ♥'],
  rail:['Ձախ սլաքը','Այստեղ են որոնումը, ընթերցման ռեժիմը և թարգմանությունների համեմատումը','Այստեղ են որոնումը (Ctrl+F), ընթերցման ռեժիմը և թարգմանությունների համեմատումը'],
  cross:['Խաչը','Հպեք ցանկացած մասի՝ կհայտնվի բացատրությունը','Մոտեցրեք կուրսորը կամ սեղմեք մասի վրա՝ կհայտնվի բացատրությունը']},
 de:{com:['Versnummer','Antippen – die Auslegung öffnet sich','Anklicken – die Auslegung öffnet sich'],
  swipe:['Jeder Vers','Nach rechts wischen: teilen, nach links: Notiz'],
  like:['Jeder Vers','Doppelt antippen – Vers kommt in die Favoriten ♥','Doppelklick – Vers kommt in die Favoriten ♥'],
  rail:['Pfeil links','Hier: Suche, Lesemodus und Übersetzungsvergleich','Hier: Suche (Strg+F), Lesemodus und Übersetzungsvergleich'],
  cross:['Das Kreuz','Beliebigen Teil antippen – eine Erklärung erscheint','Mit der Maus darüberfahren oder klicken – eine Erklärung erscheint']}
};
function stext(k){var s=(S[R.lang]||S.en)[k];return [s[0],(coarse||!s[2])?s[1]:s[2]]}
var X={ru:{go:'Выполните — и подсказка закроется',ok:'Отлично!',skip:'Пропустить · удерживайте',tryb:'Попробовать подсказки'},
 en:{go:'Try it — the hint closes when you do',ok:'Well done!',skip:'Skip · press and hold',tryb:'Try the hints'},
 hy:{go:'Կատարեք՝ հուշումը կփակվի',ok:'Գերազանց է։',skip:'Բաց թողնել · պահեք',tryb:'Փորձել հուշումները'},
 de:{go:'Probieren Sie es – dann schließt sich der Hinweis',ok:'Sehr gut!',skip:'Überspringen · gedrückt halten',tryb:'Hinweise ausprobieren'}};
function XT(){return X[R.lang]||X.en}
var testQ=null,rbT=0;
var STYLE={com:'loop',rail:'loop',swipe:'dash',like:'dash',cross:'dash'};

var sc=null,scKey=null,scT0=0,scY=0,scW=0,scH=0,scRing=null,scEl=null,scClick=false;
function accent(){var e=D.createElement('i');e.style.cssText='position:absolute;visibility:hidden;color:var(--head,#8fd3c8)';B.appendChild(e);
 var c=getComputedStyle(e).color;e.remove();var m=c.match(/[\d.]+/g)||[143,211,200],r=+m[0],g=+m[1],b=+m[2],l=(.2126*r+.7152*g+.0722*b)/255;
 if(l<.6){var t=.62-l*.4;r=r+(255-r)*t;g=g+(255-g)*t;b=b+(255-b)*t}return 'rgb('+Math.round(r)+','+Math.round(g)+','+Math.round(b)+')'}
function RO(r){return {x:r.left,y:r.top,w:r.width,h:r.height}}
function resolve(key){var vw=innerWidth,vh=innerHeight,r,el,i;
 if(key==='com'){el=vnumInView();return el?{el:el,r:RO(el.getBoundingClientRect()),pad:9,click:true,tap:true}:null}
 if(key==='rail'){el=D.getElementById('brRt');if(el){r=RO(el.getBoundingClientRect());if(r.w>0&&r.h>0)return{el:el,r:r,pad:8,click:true,tap:true}}
  el=D.getElementById('brRb');if(el){r=RO(el.getBoundingClientRect());if(r.w>0&&r.h>0)return{el:el,r:r,pad:6,click:false,tap:false}}return null}
 if(key==='swipe'||key==='like'){var vs=D.querySelectorAll('#brReader .br-verse'),best=null,bd=1e9;
  for(i=0;i<vs.length;i++){r=RO(vs[i].getBoundingClientRect());if(!r.w)continue;var y0=Math.max(r.y,90),y1=Math.min(r.y+r.h,vh-84);if(y1-y0<50)continue;
   var d=Math.abs((y0+y1)/2-vh*.45);if(d<bd){bd=d;best={y0:y0,y1:y1,r:r,el:vs[i]}}}
  if(!best)return null;var h=Math.min(best.y1-best.y0,130),cy=(best.y0+best.y1)/2,x=Math.max(12,best.r.x),w=Math.min(best.r.w,vw-24);
  return {el:best.el,r:{x:x,y:cy-h/2,w:w,h:h},pad:0,click:false,tap:false,swipe:key==='swipe'}}
 if(key==='cross'){var hs=D.querySelectorAll('.hero .crossw .hs');
  for(i=0;i<hs.length;i++){r=RO(hs[i].getBoundingClientRect());if(r.w>10&&r.h>10&&r.y>70&&r.y+r.h<vh-110&&r.x>0&&r.x+r.w<vw)return{el:hs[i],r:r,pad:8,click:false,tap:true}}
  var cw=D.querySelector('.hero .crossw');if(cw){r=RO(cw.getBoundingClientRect());if(r.w>0&&r.y>70&&r.y+r.h<vh-110)return{el:cw,r:{x:r.x+r.w/2-35,y:r.y+r.h/2-35,w:70,h:70},pad:0,click:false,tap:true}}}
 return null}
function pick(){var d=done(),ord=coarse?['com','swipe','rail','cross']:['com','like','rail','cross'];
 for(var i=0;i<ord.length;i++){var k=ord[i];if(d[k])continue;if(k!=='com'&&!d.com)continue;
  if(k==='cross'&&(window.scrollY||0)>=160)continue;if(resolve(k))return k}return null}

function layout(rr,lw,lh,vw,vh){var M=16,bl=vh-92,cx=rr.x+rr.w/2,cy=rr.y+rr.h/2,ord=[],g,i,s;
 if(cx<vw*.28)ord.push('right');if(cx>vw*.72)ord.push('left');
 ord.push(cy<vh*.5?'below':'above',cy<vh*.5?'above':'below','right','left');
 function at(s,G){var x,y;
  if(s==='below'){x=cx-lw/2;y=rr.y+rr.h+G}else if(s==='above'){x=cx-lw/2;y=rr.y-G-lh}
  else if(s==='right'){x=rr.x+rr.w+G;y=cy-lh/2}else{x=rr.x-G-lw;y=cy-lh/2}
  if(s==='below'||s==='above')x=Math.max(M,Math.min(vw-M-lw,x));else y=Math.max(M,Math.min(bl-lh,y));
  return {s:s,x:x,y:y,ok:x>=M&&x+lw<=vw-M&&y>=M&&y+lh<=bl}}
 for(g=0;g<3;g++)for(i=0;i<ord.length;i++){s=at(ord[i],[130,100,78][g]);if(s.ok)return s}
 var up=rr.y>vh-(rr.y+rr.h);s=at(up?'above':'below',70);s.y=Math.max(M,Math.min(bl-lh,s.y));return s}

function bez(a,b,c,d,n,o){for(var i=0;i<=n;i++){var t=i/n,u=1-t;o.push([u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]])}}
function frame(L,loop){var o=[],i;
 if(!loop){for(i=0;i<=40;i++){var t=i/40;o.push([t,.4*t*(1-t)])}return o}
 bez([0,0],[.12,.05],[.36,.038],[.49,.113],22,o);
 for(i=1;i<=60;i++){var a=(-60+300*i/60)*Math.PI/180;o.push([.44+.1*Math.cos(a),.2+.1*Math.sin(a)])}
 bez([.39,.113],[.56,.013],[.8,-.03],[1,0],30,o);return o}
function pd(p){var s='M';for(var i=0;i<p.length;i++)s+=(i?'L':'')+p[i][0].toFixed(1)+' '+p[i][1].toFixed(1);return s}
function cum(p){var c=[0],i;for(i=1;i<p.length;i++)c.push(c[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return c}
function mk(Sx,Sy,Ex,Ey,side,L,loop){var ux=(Ex-Sx)/L,uy=(Ey-Sy)/L,px=-uy*side,py=ux*side,f=frame(L,loop),o=[];
 for(var i=0;i<f.length;i++)o.push([Sx+L*(f[i][0]*ux+f[i][1]*px),Sy+L*(f[i][0]*uy+f[i][1]*py)]);return o}
function arrow(style,pts,vw,vh){var c=cum(pts),tot=c[c.length-1],i,h='',n,e,ang,tip=pts[pts.length-1];
 if(style==='dash'){var cut=13,k=pts.length-1;while(k>2&&tot-c[k]<cut)k--;pts=pts.slice(0,k+1);}
 n=pts.length;e=tip;var q=pts[Math.max(0,n-4)],z=pts[n-1];ang=Math.atan2(tip[1]-q[1],tip[0]-q[0]);
 c=cum(pts);tot=c[c.length-1];
 function idx(f){for(var j=0;j<c.length;j++)if(c[j]>=f*tot)return j;return c.length-1}
 if(style==='loop'){h+='<path class="hnpa" pathLength="1" d="'+pd(pts)+'" style="stroke-width:2.2;--d:1.2s"/>';
  [[.2,5.4],[.34,4.3],[.48,3.2]].forEach(function(a){h+='<path class="hnpa" pathLength="1" d="'+pd(pts.slice(0,idx(a[0])+1))+'" style="stroke-width:'+a[1]+';--d:'+(1.2*a[0]).toFixed(2)+'s"/>'});
  h+='<g transform="translate('+e[0].toFixed(1)+' '+e[1].toFixed(1)+') rotate('+(ang*180/Math.PI).toFixed(1)+')"><path class="hnpv" pathLength="1" d="M-14.1 -7.5L0 0L-14.1 7.5"/></g>'}
 else{var id='hm'+(Date.now()%1e6);
  h+='<defs><mask id="'+id+'" maskUnits="userSpaceOnUse" x="0" y="0" width="'+vw+'" height="'+vh+'"><path class="hnpm" pathLength="1" d="'+pd(pts)+'"/></mask></defs>';
  h+='<path class="hnpdsh" d="'+pd(pts)+'" mask="url(#'+id+')"/>';
  h+='<g transform="translate('+e[0].toFixed(1)+' '+e[1].toFixed(1)+') rotate('+(ang*180/Math.PI).toFixed(1)+')"><polygon class="hnpt" points="1,0 -17,-8.5 -17,8.5"/></g>'}
 return h}

var cssS=D.createElement('style');
cssS.textContent=[
'#hna{position:fixed;inset:0;z-index:99990;pointer-events:none;transition:opacity .42s ease;-webkit-tap-highlight-color:transparent;color:#f3efe6}',
'#hna.out{opacity:0;pointer-events:none}',
'#hna .hnhr{position:absolute;box-sizing:border-box;border:2px solid var(--ha);border-radius:18px;color:var(--ha);box-shadow:0 0 0 200vmax rgba(5,6,10,.66),0 0 26px -2px var(--ha);animation:hrIn .75s cubic-bezier(.22,1,.36,1) backwards,hrPulse 2.6s ease-in-out 1.3s infinite}',
'@keyframes hrIn{from{opacity:0;transform:scale(1.35)}}',
'@keyframes hrPulse{0%,100%{box-shadow:0 0 0 200vmax rgba(5,6,10,.66),0 0 26px -2px currentColor,0 0 0 0 currentColor}60%{box-shadow:0 0 0 200vmax rgba(5,6,10,.66),0 0 26px -2px currentColor,0 0 0 14px transparent}}',
'#hna .hnhl{position:absolute;pointer-events:none;animation:hlIn .85s cubic-bezier(.22,1,.36,1) .75s backwards}',
'#hna .hnhl b{display:block;margin:0 0 .35rem;color:var(--ha);font:700 .8rem/1.2 system-ui,-apple-system,sans-serif;letter-spacing:.2em;text-transform:uppercase}',
'#hna .hnhl span{display:block;font:italic 500 1.4rem/1.35 var(--ff,Literata,Georgia,serif);text-shadow:0 2px 16px rgba(0,0,0,.7)}',
'#hna .hnhl.r{text-align:right}',
'@keyframes hlIn{from{opacity:0;filter:blur(6px);transform:translateY(8px)}}',
'#hna .hnhsv{position:absolute;left:0;top:0;pointer-events:none;overflow:visible;fill:none;stroke:var(--ha);stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 3px var(--ha));filter:drop-shadow(0 0 5px color-mix(in srgb,var(--ha) 45%,transparent));animation:hFloat 3.2s ease-in-out 2.6s infinite}',
'@keyframes hFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}',
'#hna .hnpa,#hna .hnpm,#hna .hnpv{stroke-dasharray:1 2;stroke-dashoffset:0;animation:hDraw var(--d,1.2s) linear 1.15s backwards}',
'#hna .hnpv{stroke-width:3.4;animation:hDraw .28s ease-out 2.3s backwards}',
'#hna .hnpm{stroke:#fff;stroke-width:12;--d:1.25s}',
'#hna .hnpdsh{stroke-width:3.6;stroke-dasharray:7 11}',
'@keyframes hDraw{0%{stroke-dashoffset:1;opacity:0}2%{opacity:1}100%{stroke-dashoffset:0;opacity:1}}',
'#hna .hnpt{fill:var(--ha);stroke:none;animation:hPop .4s cubic-bezier(.34,1.6,.5,1) 2.3s backwards}',
'@keyframes hPop{from{transform:scale(0);opacity:0}}',
'#hna .hnhd{position:absolute;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.62) 0,rgba(255,255,255,.2) 58%,rgba(255,255,255,0) 72%);box-shadow:0 0 0 1.5px rgba(255,255,255,.55);opacity:.9;animation:hTap 3.2s ease-in-out 2.7s infinite backwards}',
'#hna .hnhd:after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--ha);opacity:0;animation:hRip 3.2s ease-out 2.7s infinite backwards}',
'#hna .hnhd.sw{animation:hSw 4.6s ease-in-out 2.7s infinite backwards}#hna .hnhd.sw:after{display:none}',
'@keyframes hTap{0%{opacity:0;transform:translateY(16px) scale(1.25)}14%{opacity:.95;transform:none}26%{transform:scale(.8)}38%{transform:none}62%{opacity:.95}78%,100%{opacity:0}}',
'@keyframes hRip{0%,24%{opacity:0;transform:scale(.7)}27%{opacity:.85}58%{opacity:0;transform:scale(2.3)}100%{opacity:0}}',
'@keyframes hSw{0%{opacity:0;transform:scale(1.2)}7%{opacity:.95;transform:none}11%{transform:scale(.82)}30%{transform:translateX(var(--dx)) scale(.82)}34%{opacity:.95;transform:translateX(var(--dx))}38%,44%{opacity:0;transform:translateX(0)}50%{opacity:.95;transform:scale(.82)}70%{transform:translateX(calc(var(--dx) * -1)) scale(.82)}74%{opacity:.95}80%,100%{opacity:0}}',
'#hna .hnhb{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 26px);transform:translateX(-50%);min-height:52px;padding:.6rem 2.2rem;border:0;border-radius:999px;background:var(--ha);color:#10131a;font:700 1.1rem system-ui,-apple-system,sans-serif;cursor:pointer;touch-action:manipulation;box-shadow:0 10px 30px -10px rgba(0,0,0,.7);animation:hBtn .7s ease 2.6s backwards}',
'@keyframes hBtn{from{opacity:0;transform:translate(-50%,12px)}}',
'#hna .hnbk{position:absolute;pointer-events:auto;touch-action:none}',
'#hna .hnhl em{display:block;margin-top:.75rem;color:var(--ha);font:600 .98rem/1.35 system-ui,-apple-system,sans-serif;opacity:.92}',
'#hna.nudge .hnhr{animation:hNudge .5s ease}',
'@keyframes hNudge{0%,100%{transform:none}20%{transform:scale(1.07)}45%{transform:scale(.98)}70%{transform:scale(1.04)}}',
'#hna.ok .hnhr{border-color:#7fe3a0;color:#7fe3a0;animation:none;box-shadow:0 0 0 200vmax rgba(5,6,10,.66),0 0 34px 2px #7fe3a0}',
'#hna.ok .hnhsv,#hna.ok .hnhd{opacity:0;transition:opacity .25s}',
'#hna.ok .hnhl b{color:#7fe3a0}',
'#hna.q *{animation:none!important}',
'#hna .hnhb{pointer-events:auto;overflow:hidden;min-height:44px;padding:.5rem 1.4rem;background:rgba(255,255,255,.1);color:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.28);font:600 .92rem system-ui,-apple-system,sans-serif;animation:hBtn .7s ease 8s backwards;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;box-shadow:none}',
'#hna .hnhb:after{content:"";position:absolute;left:0;top:0;bottom:0;width:0;background:rgba(255,255,255,.28)}',
'#hna .hnhb.hold:after{width:100%;transition:width 1.5s linear}',
'#hlp .hz{border:1px solid var(--head,#8fd3c8);background:none;color:var(--head,#8fd3c8)}',
'@media(prefers-reduced-motion:reduce){#hna *,#hna{animation:none!important}#hna .hnhd{display:none}}'
].join('');
D.head.appendChild(cssS);

function scene(key){var tg=resolve(key);if(!tg)return false;
 var vw=innerWidth,vh=innerHeight,r=tg.r,p=tg.pad,rr={x:r.x-p,y:r.y-p,w:r.w+2*p,h:r.h+2*p},t=stext(key),loop=STYLE[key]==='loop';
 if(rr.w<54){rr.x-=(54-rr.w)/2;rr.w=54}if(rr.h<54){rr.y-=(54-rr.h)/2;rr.h=54}
 sc=D.createElement('div');sc.id='hna';sc.setAttribute('role','dialog');sc.setAttribute('aria-label',t[0]+'. '+t[1]);sc.style.setProperty('--ha',accent());
 sc.innerHTML='<div class="hnhr"></div><div class="hnhl"><b></b><span></span><em></em></div><svg class="hnhsv" width="'+vw+'" height="'+vh+'" viewBox="0 0 '+vw+' '+vh+'" aria-hidden="true"></svg><button class="hnhb" type="button"></button>';
 var ring=sc.querySelector('.hnhr'),lab=sc.querySelector('.hnhl'),svg=sc.querySelector('svg'),btn=sc.querySelector('button');
 ring.style.cssText='left:'+rr.x+'px;top:'+rr.y+'px;width:'+rr.w+'px;height:'+rr.h+'px';
 lab.querySelector('b').textContent=t[0];lab.querySelector('span').textContent=t[1];btn.textContent=XT().skip;lab.querySelector('em').textContent=XT().go;
 var lw=Math.min(300,vw-40);lab.style.width=lw+'px';lab.style.left='-9999px';lab.style.top='0';B.appendChild(sc);
 var lh=lab.offsetHeight,Ls=layout(rr,lw,lh,vw,vh);lab.style.left=Ls.x+'px';lab.style.top=Ls.y+'px';if(Ls.s==='left')lab.classList.add('r');
 var cx=rr.x+rr.w/2,cy=rr.y+rr.h/2,Sx,Sy;
 if(Ls.s==='below'){Sx=Math.max(Ls.x+26,Math.min(Ls.x+lw-26,cx));Sy=Ls.y-6}
 else if(Ls.s==='above'){Sx=Math.max(Ls.x+26,Math.min(Ls.x+lw-26,cx));Sy=Ls.y+lh+6}
 else if(Ls.s==='right'){Sx=Ls.x-8;Sy=Math.max(Ls.y+16,Math.min(Ls.y+lh-16,cy))}
 else{Sx=Ls.x+lw+8;Sy=Math.max(Ls.y+16,Math.min(Ls.y+lh-16,cy))}
 var dx=Sx-cx,dy=Sy-cy,tt=Math.min(rr.w/2/Math.max(Math.abs(dx),.001),rr.h/2/Math.max(Math.abs(dy),.001)),dl=Math.hypot(dx,dy)||1,
  Ex=cx+dx*tt+dx/dl*9,Ey=cy+dy*tt+dy/dl*9,L=Math.hypot(Ex-Sx,Ey-Sy),useLoop=loop&&L>=90,best=null,bs=-1e9;
 [1,-1].forEach(function(sd){var ux=(Ex-Sx)/L,uy=(Ey-Sy)/L,lx=Sx+L*(.44*ux+.2*-uy*sd),ly=Sy+L*(.44*uy+.2*ux*sd),
  s=Math.min(lx,vw-lx,ly,vh-ly);if(lx>rr.x-30&&lx<rr.x+rr.w+30&&ly>rr.y-30&&ly<rr.y+rr.h+30)s-=400;
  if(lx>Ls.x-20&&lx<Ls.x+lw+20&&ly>Ls.y-20&&ly<Ls.y+lh+20)s-=400;if(s>bs){bs=s;best=sd}});
 svg.innerHTML=arrow(useLoop?'loop':(loop?'loop':'dash'),mk(Sx,Sy,Ex,Ey,best,L,useLoop),vw,vh);
 if(tg.tap||tg.swipe){var f=D.createElement('div'),fx=cx,fy=cy;f.className='hnhd'+(tg.swipe?' sw':'');f.style.left=fx+'px';f.style.top=fy+'px';
  if(tg.swipe)f.style.setProperty('--dx',Math.min(110,vw/2-50)+'px');if(coarse)sc.insertBefore(f,btn)}
 cur=key;scKey=key;scT0=Date.now();scY=window.scrollY||0;scW=vw;scH=vh;scRing=rr;scEl=tg.el;scClick=!!tg.click;
 var hy=Math.max(0,rr.y-2),hx=Math.max(0,rr.x-2),hw=rr.w+4,hh=rr.h+4,bx=[[0,0,vw,hy],[0,hy+hh,vw,vh-hy-hh],[0,hy,hx,hh],[hx+hw,hy,vw-hx-hw,hh]];
 bx.forEach(function(q){var d=D.createElement('div');d.className='hnbk';d.style.cssText='left:'+q[0]+'px;top:'+q[1]+'px;width:'+Math.max(0,q[2])+'px;height:'+Math.max(0,q[3])+'px';
  d.addEventListener('click',nudge);d.addEventListener('wheel',function(e){e.preventDefault()},{passive:false});sc.insertBefore(d,svg)});
 var hT=0;function hs(){clearTimeout(hT);btn.classList.add('hold');hT=setTimeout(function(){hide(!testQ);nextTest()},1500)}function he(){clearTimeout(hT);btn.classList.remove('hold')}
 btn.addEventListener('pointerdown',function(e){e.stopPropagation();hs()});['pointerup','pointercancel','pointerleave'].forEach(function(n){btn.addEventListener(n,he)});
 btn.addEventListener('contextmenu',function(e){e.preventDefault()});btn.addEventListener('click',function(e){e.stopPropagation()});
 return true}
function nudge(){if(!sc||sc.classList.contains('ok'))return;sc.classList.remove('nudge');void sc.offsetWidth;sc.classList.add('nudge')}
function success(){if(!sc||sc.classList.contains('ok'))return;sc.classList.add('ok');var b=sc.querySelector('.hnhl b');if(b)b.textContent=XT().ok;
 var em=sc.querySelector('.hnhl em');if(em)em.style.visibility='hidden';var btn=sc.querySelector('.hnhb');if(btn)btn.style.display='none';
 setTimeout(function(){hide(!testQ);nextTest()},1000)}
function rebuild(){if(!sc||sc.classList.contains('ok'))return;var k=scKey;if(!resolve(k)){hide(false);return}
 sc.remove();sc=null;if(scene(k))sc.classList.add('q');else hide(false)}
addEventListener('scroll',function(){if(!sc)return;clearTimeout(rbT);rbT=setTimeout(rebuild,260)},{passive:true});
function geo(){if(!sc)return;clearTimeout(rbT);rbT=setTimeout(rebuild,300)}
addEventListener('resize',geo);addEventListener('orientationchange',geo);
D.addEventListener('keydown',function(e){if(e.key==='Escape'&&sc){e.preventDefault();e.stopImmediatePropagation()}},true);
function nextTest(){if(!testQ||sc)return;if(!testQ.length){testQ=null;return}
 if(!calm()){setTimeout(nextTest,700);return}
 var k=testQ[0];if(k==='cross'&&(window.scrollY||0)>4){scrollTo(0,0);setTimeout(nextTest,1000);return}
 if(!resolve(k)){testQ.shift();nextTest();return}
 testQ.shift();if(!scene(k))nextTest()}
function startTest(){hide(false);testQ=coarse?['com','swipe','rail','cross']:['com','like','rail','cross'];setTimeout(nextTest,450)}

/* ---------- карточка подсказки (режим чтения) ---------- */
function ensure(){if(card)return card;card=D.createElement('div');card.id='hnt';card.setAttribute('role','status');card.setAttribute('aria-live','polite');
 card.innerHTML='<p></p><button type="button"></button>';B.appendChild(card);
 card.querySelector('button').onclick=function(){hide(true)};return card}
function unpulse(){if(pulseEl){pulseEl.classList.remove('hn-pulse');pulseEl=null}}
function show(key,zen){if(zen){var c=ensure();cur=key;clearTimeout(hideT);c.classList.toggle('zen-h',true);c.querySelector('p').textContent=T()[key];c.querySelector('button').textContent=T().ok;void c.offsetWidth;c.classList.add('on');hideT=setTimeout(function(){hide(false)},8000);return true}return scene(key)}
function hide(markDone){var k=cur;cur=null;clearTimeout(hideT);if(card)card.classList.remove('on');unpulse();
 if(sc){var el=sc;sc=null;el.classList.add('out');setTimeout(function(){el.remove()},480)}
 if(markDone&&k&&k!=='zen')mark(k)}

/* ---------- когда можно показывать ---------- */
function calm(){
 if(!B.classList.contains('br-mode')||B.classList.contains('tour-on')||B.classList.contains('zen')||B.classList.contains('msel-on'))return false;
 if(D.hidden||D.getElementById('lpk')||D.getElementById('pfm'))return false;
 if(!lsGet('tourDone')||!lsGet('langChosen'))return false;
 var rail=D.getElementById('brRail');if(!rail||+getComputedStyle(rail).opacity<.5)return false;
 if(D.querySelector('#brCommentary.open,#brSearch.open,#brHist.open,#modal.open,#panel.open,#npanel.open,#ppanel.open,#hpanel.open,#xp.open,#brPop.open,#hlp.on'))return false;
 var rt=D.getElementById('brRt');if(rail.classList.contains('open')&&rt&&rt.getBoundingClientRect().width>0)return false;
 return true}
function vnumInView(){var a=D.querySelectorAll('#brReader .br-vnum');for(var i=0;i<a.length;i++){var r=a[i].getBoundingClientRect();if(r.top>90&&r.bottom<innerHeight-120&&r.width)return a[i]}return null}
setInterval(function(){
 if(ssGet('hintShown')||cur||testQ)return;
 if(!calm()){return}
 engaged++;if(engaged<14)return;
 var k=pick();if(!k)return;
 if(show(k,false))ssSet('hintShown','1')
},1000);

/* ---------- отметки «человек уже сам этим пользуется» ---------- */
function used(k){var d=done();if(!testQ&&!d[k])mark(k);if(cur===k){if(sc)success();else hide(false)}}
D.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
 if(t.closest('.br-vnum'))used('com');
 if(t.closest('#brRt'))used('rail');
 if(t.closest('.hero .crossw'))used('cross')},true);
D.addEventListener('dblclick',function(e){var t=e.target;if(t&&t.closest&&t.closest('#brReader'))used('like')},true);
D.addEventListener('pointerup',function(e){var t=e.target;if(t&&t.closest&&t.closest('.hero .crossw'))used('cross')},true);
new MutationObserver(function(ms){ms.forEach(function(m){var t=m.target;
 if(t.classList&&t.classList.contains('swfire'))used('swipe');
 if(t.id==='brCommentary'&&t.classList.contains('open'))used('com');
 if(t.id==='brRail'&&t.classList.contains('open')&&!sc)used('rail');
 if(cur&&!sc&&cur!=='zen'&&t.id&&/^(brCommentary|brSearch|brHist|brRail|panel|npanel|ppanel|hpanel|modal)$/.test(t.id)&&t.classList.contains('open'))hide(true)})
}).observe(D.documentElement,{subtree:true,attributes:true,attributeFilter:['class']});

/* ---------- режим чтения: как выйти ---------- */
var zenWas=false;
new MutationObserver(function(){var z=B.classList.contains('zen');
 if(z&&!zenWas){var n=+(done().zen||0);if(n<4){mark('zen',n+1);setTimeout(function(){if(B.classList.contains('zen'))show('zen',true)},500)}}
 if(!z&&zenWas&&cur==='zen')hide(false);
 zenWas=z}).observe(B,{attributes:true,attributeFilter:['class']});

/* ---------- экран «Что здесь есть» ---------- */
var hlp=null;
function build(){if(hlp)hlp.remove();var t=T();hlp=D.createElement('div');hlp.id='hlp';hlp.setAttribute('role','dialog');hlp.setAttribute('aria-modal','true');
 var rows=t.rows.map(function(r){return '<dt></dt><dd></dd>'}).join('');
 hlp.innerHTML='<div class="hc"><h3></h3><dl>'+rows+'</dl><div class="hf"><button type="button" class="hz"></button><button type="button" class="ha"></button><button type="button" class="hx"></button></div></div>';
 hlp.querySelector('h3').textContent=t.h;
 var dts=hlp.querySelectorAll('dt'),dds=hlp.querySelectorAll('dd');t.rows.forEach(function(r,i){dts[i].textContent=r[0];dds[i].textContent=r[1]});
 hlp.querySelector('.hz').textContent=XT().tryb;hlp.querySelector('.hz').onclick=function(){closeHelp();startTest()};hlp.querySelector('.hx').textContent=t.close;hlp.querySelector('.ha').textContent=t.again;
 hlp.querySelector('.hx').onclick=closeHelp;
 hlp.querySelector('.ha').onclick=function(){try{localStorage.removeItem('tourDone');localStorage.removeItem(KEY);sessionStorage.removeItem('hintShown')}catch(e){}location.reload()};
 hlp.addEventListener('click',function(e){if(e.target===hlp)closeHelp()});
 hlp.addEventListener('touchmove',function(e){if(!e.target.closest('.hc'))e.preventDefault()},{passive:false});
 B.appendChild(hlp)}
function openHelp(){hide(false);build();void hlp.offsetWidth;hlp.classList.add('on')}
function closeHelp(){if(hlp)hlp.classList.remove('on')}
D.addEventListener('keydown',function(e){if(e.key==='Escape'&&hlp&&hlp.classList.contains('on')){closeHelp();e.stopImmediatePropagation()}},true);

function addBtn(){var sec=D.querySelector('#panel section[data-s="view"]');if(!sec)return;var b=D.getElementById('bHelp');
 if(!b){b=D.createElement('button');b.type='button';b.className='btn';b.id='bHelp';b.style.cssText='width:100%;margin:0 0 1rem;min-height:46px';
  b.onclick=function(e){e.stopPropagation();var pn=D.getElementById('panel');if(pn)pn.classList.remove('open');openHelp()};sec.insertBefore(b,sec.firstChild)}
 b.textContent='? '+T().help}
addBtn();
new MutationObserver(addBtn).observe(R,{attributes:true,attributeFilter:['lang']});
})();
