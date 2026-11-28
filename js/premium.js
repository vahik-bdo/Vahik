(()=>{var R=document.documentElement,raf=0;
/* сила верхнего размытия растёт с прокруткой. Пишем прозрачность ПРЯМО в #ebT, а не переменной на <html>:
   унаследованная переменная на корне заставляла браузер пересчитывать стили всего документа на каждом кадре (5 fps, пока на экране крест).
   Значение округляем до 0.05 и пишем только когда оно изменилось. */
var ebT=null,lastV=-1;
function etp(){raf=0;ebT=ebT||document.getElementById('ebT');if(!ebT)return;var t=Math.max(0,Math.min(1,(scrollY-30)/260)),v=Math.round(t*t*(3-2*t)*20)/20;if(v!==lastV){lastV=v;ebT.style.opacity=v}}
addEventListener('scroll',function(){raf||(raf=requestAnimationFrame(etp))},{passive:true});etp();addEventListener('load',etp);
})();
