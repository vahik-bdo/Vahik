/* refine.js: мелкие доработки поверх остальных скриптов (подключается последним). */
(function(){
'use strict';
var D=document; /* локальная переменная внутри функции, глобальный D не трогаем */

/* ---- эмодзи: картинки из assets/emoji/<имя>.png; если файла нет, показывается обычный эмодзи ---- */
var EMO={wind:'\u{1F32C}️',bird:'\u{1F426}',bolt:'⚡',rain:'\u{1F327}️',fire:'\u{1F525}',choir:'\u{1F3B6}',wave:'\u{1F30A}',bell:'\u{1F514}',candle:'\u{1F56F}️',score:'\u{1F3BC}',storm:'⛈️',folder:'\u{1F4C2}',heart:'❤️'};
function emo(n){var c=EMO[n]||'';return '<img class="emo" src="assets/emoji/'+n+'.png" alt="'+c+'" draggable="false" onerror="this.replaceWith(document.createTextNode(this.alt))">'}
var LAMP={wind:'wind',birds:'bird',bolt:'bolt',lRain:'rain',lFire:'fire',lChoir:'choir',lSea:'wave',lBell:'bell',lCandle:'candle',lClassic:'score',lStorm:'storm',lOwn:'folder'};
function lamp(){var all=true;Object.keys(LAMP).forEach(function(id){var b=D.getElementById(id);if(!b){all=false;return}if(b.dataset.emo)return;b.dataset.emo=LAMP[id];b.innerHTML=emo(LAMP[id])});return all}
var tries=0,iv=setInterval(function(){if(lamp()||++tries>40)clearInterval(iv)},250);
/* все кнопки лампочки ведут себя одинаково: нажатие не закрывает меню */
var fm=D.getElementById('fm');if(fm)fm.addEventListener('click',function(e){e.stopPropagation()});

/* ---- лайк: сердечко вылетает из точки двойного касания (следим за появлением класса .liked) ---- */
var G={t:0,x:0,y:0,el:null};
function note(e){var p=e.changedTouches&&e.changedTouches[0]||e;G={t:performance.now(),x:p.clientX,y:p.clientY,el:e.target}}
D.addEventListener('pointerup',note,true);D.addEventListener('dblclick',note,true);
function burst(a){
  var x=G.x,y=G.y,e=D.createElement('div');e.className='lk-burst';e.style.left=x+'px';e.style.top=y+'px';e.innerHTML=emo('heart');
  D.body.appendChild(e);setTimeout(function(){e.remove()},1000);
  a.classList.add('lk-flash');setTimeout(function(){a.classList.remove('lk-flash')},900);
}
new MutationObserver(function(ms){ms.forEach(function(m){var a=m.target;
  if(!a.classList||!a.classList.contains('br-verse')||!a.classList.contains('liked'))return;
  if((m.oldValue||'').split(/\s+/).indexOf('liked')>-1)return;
  if(performance.now()-G.t<900&&G.el&&a.contains(G.el))burst(a)})
}).observe(D.body,{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});

/* ---- поиск закрывается касанием по пустой зоне и клавишей Esc ---- */
function closeSearch(){var s=D.getElementById('brSearch'),b=D.getElementById('brSearchClose');if(s&&s.classList.contains('open')&&b)b.click()}
D.addEventListener('keydown',function(e){if(e.key==='Escape')closeSearch()});
D.addEventListener('click',function(e){if(e.target&&e.target.id==='brScrim')closeSearch()},true);
})();
