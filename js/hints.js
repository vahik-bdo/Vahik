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

/* ---------- карточка подсказки ---------- */
var card=null,cur=null,hideT=0,pulseEl=null;
function ensure(){if(card)return card;card=D.createElement('div');card.id='hnt';card.setAttribute('role','status');card.setAttribute('aria-live','polite');
 card.innerHTML='<p></p><button type="button"></button>';B.appendChild(card);
 card.querySelector('button').onclick=function(){hide(true)};return card}
function unpulse(){if(pulseEl){pulseEl.classList.remove('hn-pulse');pulseEl=null}}
function show(key,zen,target){var c=ensure();cur=key;clearTimeout(hideT);unpulse();
 c.classList.toggle('zen-h',!!zen);c.querySelector('p').textContent=T()[key];c.querySelector('button').textContent=T().ok;
 void c.offsetWidth;c.classList.add('on');
 if(target){pulseEl=target;target.classList.add('hn-pulse')}
 if(zen)hideT=setTimeout(function(){hide(false)},8000)}
function hide(markDone){if(!card)return;var k=cur;cur=null;clearTimeout(hideT);card.classList.remove('on');unpulse();if(markDone&&k&&k!=='zen')mark(k)}

/* ---------- когда можно показывать ---------- */
function calm(){
 if(!B.classList.contains('br-mode')||B.classList.contains('tour-on')||B.classList.contains('zen')||B.classList.contains('msel-on'))return false;
 if(D.hidden||D.getElementById('lpk')||D.getElementById('pfm'))return false;
 if(!lsGet('tourDone')||!lsGet('langChosen'))return false;
 var rail=D.getElementById('brRail');if(!rail||+getComputedStyle(rail).opacity<.5)return false;
 if(D.querySelector('#brCommentary.open,#brSearch.open,#brHist.open,#modal.open,#panel.open,#npanel.open,#ppanel.open,#hpanel.open,#xp.open,#brPop.open,#brRail.open,#hlp.on'))return false;
 return true}
function vnumInView(){var a=D.querySelectorAll('#brReader .br-vnum');for(var i=0;i<a.length;i++){var r=a[i].getBoundingClientRect();if(r.top>90&&r.bottom<innerHeight-120&&r.width)return a[i]}return null}
function pick(){var d=done();
 if(!d.com){var v=vnumInView();if(v)return ['com',null]}
 if(!d.swipe&&coarse&&d.com&&D.querySelector('#brReader .br-verse'))return ['swipe',null];
 if(!d.rail&&d.com){var t=D.getElementById('brRt');return ['rail',t&&t.getBoundingClientRect().width?t:null]}
 if(!d.cross&&d.com&&(window.scrollY||0)<160&&D.querySelector('.hero .crossw'))return ['cross',null];
 return null}

var engaged=0;
setInterval(function(){
 if(ssGet('hintShown')||cur)return;
 if(!calm()){return}
 engaged++;if(engaged<14)return;
 var p=pick();if(!p)return;
 ssSet('hintShown','1');show(p[0],false,p[1])
},1000);

/* ---------- отметки «человек уже сам этим пользуется» ---------- */
function used(k){var d=done();if(!d[k])mark(k);if(cur===k)hide(false)}
D.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
 if(t.closest('.br-vnum'))used('com');
 if(t.closest('#brRt'))used('rail');
 if(t.closest('.hero .crossw'))used('cross')},true);
D.addEventListener('pointerup',function(e){var t=e.target;if(t&&t.closest&&t.closest('.hero .crossw'))used('cross')},true);
new MutationObserver(function(ms){ms.forEach(function(m){var t=m.target;
 if(t.classList&&t.classList.contains('swfire'))used('swipe');
 if(t.id==='brCommentary'&&t.classList.contains('open'))used('com');
 if(t.id==='brRail'&&t.classList.contains('open'))used('rail');
 if(cur&&cur!=='zen'&&t.id&&/^(brCommentary|brSearch|brHist|brRail|panel|npanel|ppanel|hpanel|modal)$/.test(t.id)&&t.classList.contains('open'))hide(true)})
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
 hlp.innerHTML='<div class="hc"><h3></h3><dl>'+rows+'</dl><div class="hf"><button type="button" class="ha"></button><button type="button" class="hx"></button></div></div>';
 hlp.querySelector('h3').textContent=t.h;
 var dts=hlp.querySelectorAll('dt'),dds=hlp.querySelectorAll('dd');t.rows.forEach(function(r,i){dts[i].textContent=r[0];dds[i].textContent=r[1]});
 hlp.querySelector('.hx').textContent=t.close;hlp.querySelector('.ha').textContent=t.again;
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
