/* Фон не двигается, пока открыт список книг/глав/настроек и т.п.
   Жест прокрутки внутри окна не «протекает» на текст под ним (в т.ч. на краях списка и при скольжении пальцем по списку). */
(function(){
var OPEN='#panel.open,#npanel.open,#ppanel.open,#hpanel.open,#rpanel.open,#xp.open,#brSearch.open,#brHist.open,#brCommentary.open,#modal.open,#brPop.open,#pfm,#lpk';
var BOX='#brPop,#panel,#npanel,#ppanel,#hpanel,#rpanel,.pl-book-list,#xp,#brSearch,#brHist,#brCommentary,.br-com-body,#modal,#pfm .pfb,.br-search-results,.bh-card,.br-guide-scroll';
var MOBILE=matchMedia('(max-width:880px),(pointer:coarse)');
var y0=0,lastY=0;
function locked(){try{return !!document.querySelector(OPEN)}catch(e){return false}}
function scroller(t){var boxes=MOBILE.matches?BOX+',#modal .nm-card,#mt':BOX;
 for(var e=t&&t.nodeType===1?t:t&&t.parentElement;e&&e!==document.body;e=e.parentElement){
 if(e.matches&&e.matches(boxes)&&e.scrollHeight>e.clientHeight+1){var o=getComputedStyle(e).overflowY;if(o==='auto'||o==='scroll')return e}}return null}
document.addEventListener('touchstart',function(e){y0=lastY=e.touches[0].clientY},{passive:true,capture:true});
document.addEventListener('touchmove',function(e){
 if(MOBILE.matches&&!e.cancelable)return;
 if(!locked()||e.touches.length>1)return;
 var t=e.target,y=e.touches[0].clientY,dy=y-lastY;lastY=y;
 var pop=t.closest&&t.closest('#brPop.drag');
 if(pop){e.preventDefault();return}                 /* скольжение пальцем по списку: страница стоит */
 var s=scroller(t);
 if(!s){e.preventDefault();return}                  /* жест вне прокручиваемого окна */
 var atTop=s.scrollTop<=0,atBot=s.scrollTop+s.clientHeight>=s.scrollHeight-1;
 if((atTop&&dy>0)||(atBot&&dy<0))e.preventDefault(); /* край списка: не передаём странице */
},{passive:false,capture:true});
})();

/* Без зума и «ёрзанья» страницы двумя пальцами (iOS Safari игнорирует user-scalable=no) */
(function(){
var o={passive:false};
function stop(e){e.preventDefault()}
['gesturestart','gesturechange','gestureend'].forEach(function(n){document.addEventListener(n,stop,o)});
document.addEventListener('touchstart',function(e){if(e.touches.length>1)e.preventDefault()},{passive:false,capture:true});
document.addEventListener('touchmove',function(e){if(e.touches.length>1)e.preventDefault()},{passive:false,capture:true});
document.addEventListener('wheel',function(e){if(e.ctrlKey)e.preventDefault()},o);
})();
