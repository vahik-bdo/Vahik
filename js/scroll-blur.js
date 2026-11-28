/* Плавная прокрутка на ПК.
   1) Блюр у верхнего/нижнего края (.eb i, 8 слоёв backdrop-filter) пересчитывается каждый кадр, пока под ним едет текст — это главная причина «неплавности».
      Поэтому на время прокрутки слои гаснут (класс html.sb), а через ~0,25 с после остановки мягко проявляются обратно. Мягкое растворение текста в фон (.eb b) работает всегда.
   2) Полноэкранный блюр при быстрой прокрутке (#sbl) выключен: это самый дорогой слой (весь экран). Вернуть: SBL=true и убрать #sbl{display:none} в css/cross-perf.css. */
(()=>{if(matchMedia('(hover:none) and (pointer:coarse)').matches)return;
const R=document.documentElement,SBL=false;
let on=false,t=0;
addEventListener('scroll',()=>{if(!on){on=true;R.classList.add('sb')}clearTimeout(t);t=setTimeout(()=>{on=false;R.classList.remove('sb')},240)},{passive:true});
if(!SBL)return;
const o=document.createElement('div');o.id='sbl';document.body.appendChild(o);
let last=scrollY,tm=performance.now(),v=0,idle=0,raf=0;
function tick(){raf=0;const now=performance.now(),y=scrollY,dt=Math.max(16,now-tm);v=v*.6+(Math.abs(y-last)/dt*1000)*.4;last=y;tm=now;
o.style.opacity=Math.max(0,Math.min(.6,(v-200)/1800)).toFixed(2);clearTimeout(idle);idle=setTimeout(()=>{v=0;o.style.opacity=0},160)}
addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(tick)},{passive:true})})();
document.addEventListener('click',e=>{const pf=e.target.closest&&e.target.closest('.br-preface');if(pf&&(e.target.closest('h2')||!pf.classList.contains('open')))pf.classList.toggle('open')});
