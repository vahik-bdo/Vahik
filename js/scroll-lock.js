/* Фон не двигается, пока открыт список книг/глав/настроек и т.п.
   Жест прокрутки внутри окна не «протекает» на текст под ним (в т.ч. на краях списка и при скольжении пальцем по списку). */
(function(){
var PANELS='#panel,#npanel,#ppanel,#hpanel,#rpanel,#xp,#brSearch,#brHist,#brCommentary,#modal,#brPop';
var OPEN=':is('+PANELS+').open,#lpk';
var BOX='#brPop,#panel,#npanel,#ppanel,#hpanel,#rpanel,.pl-book-list,#xp,#brSearch,#brHist,#brCommentary,.br-com-body,#modal,.br-search-results,.bh-card,.br-guide-scroll';
var MOBILE=matchMedia('(max-width:880px),(pointer:coarse)');
var android=document.documentElement.classList.contains('android');
var startX=0,startY=0,lastY=0,touchOptions={passive:false,capture:true};
function locked(){try{return !!document.querySelector(OPEN)}catch(e){return false}}
function scroller(t){var boxes=MOBILE.matches?BOX+',#modal .nm-card,#mt':BOX;
 for(var e=t&&t.nodeType===1?t:t&&t.parentElement;e&&e!==document.body;e=e.parentElement){
 if(e.matches&&e.matches(boxes)&&e.scrollHeight>e.clientHeight+1){var o=getComputedStyle(e).overflowY;if(o==='auto'||o==='scroll')return e}}return null}
document.addEventListener('touchstart',function(e){startX=e.touches[0].clientX;startY=lastY=e.touches[0].clientY},{passive:true,capture:true});
function lockTouchMove(e){
 if(MOBILE.matches&&!e.cancelable)return;
 if(!locked()||e.touches.length>1)return;
 var t=e.target,y=e.touches[0].clientY,dy=y-lastY;lastY=y;
 if(t.closest('#audioLibrary,#verseActions'))return;
 if(t.closest('#themes')&&Math.abs(e.touches[0].clientX-startX)>Math.abs(y-startY))return;
 var pop=t.closest&&t.closest('#brPop.drag');
 if(pop){e.preventDefault();return}                 /* скольжение пальцем по списку: страница стоит */
 // The audio settings are a scroller inside a shadow root; the event target
 // outside that root is the host, not the element that needs to scroll.
 var s=(t.id==='vahePremiumHost'&&e.composedPath().find(n=>n.id==='options'&&n.getRootNode().host===t))||scroller(t);
 if(!s){e.preventDefault();return}                  /* жест вне прокручиваемого окна */
 var atTop=s.scrollTop<=0,atBot=s.scrollTop+s.clientHeight>=s.scrollHeight-1;
 if((atTop&&dy>0)||(atBot&&dy<0))e.preventDefault(); /* край списка: не передаём странице */
}
if(android&&CSS.supports("selector(html:has(body))"))return;
if(android){
 // Android Chrome can scroll on the compositor whenever no overlay needs to cancel a gesture.
 var watching=false;
 function syncTouchLock(){
  var open=locked();
  if(open===watching)return;
  watching=open;
  if(open)document.addEventListener('touchmove',lockTouchMove,touchOptions);
  else document.removeEventListener('touchmove',lockTouchMove,touchOptions);
 }
 var overlayObserver=new MutationObserver(syncTouchLock);
 document.querySelectorAll(PANELS).forEach(function(panel){
  overlayObserver.observe(panel,{attributes:true,attributeFilter:['class']})
 });
 // The language picker is mounted directly on the body.
 overlayObserver.observe(document.body,{childList:true});
 syncTouchLock();
}else document.addEventListener('touchmove',lockTouchMove,touchOptions);
})();

/* Без зума и «ёрзанья» страницы двумя пальцами (iOS Safari игнорирует user-scalable=no) */
(function(){
var o={passive:false};
function stop(e){e.preventDefault()}
['gesturestart','gesturechange','gestureend'].forEach(function(n){document.addEventListener(n,stop,o)});
if(!document.documentElement.classList.contains('android')){
 document.addEventListener('touchstart',function(e){if(e.touches.length>1)e.preventDefault()},{passive:false,capture:true});
 document.addEventListener('touchmove',function(e){if(e.touches.length>1)e.preventDefault()},{passive:false,capture:true});
}
document.addEventListener('wheel',function(e){if(e.ctrlKey)e.preventDefault()},o);
})();
