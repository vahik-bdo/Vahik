/* Меню языка и левая колонка: закрываются при прокрутке фона на сенсорных экранах.
   Колонка сворачивается так же мягко, как список книг/глав: плавно гаснет и чуть уходит влево,
   затем так же плавно появляется свёрнутый язычок. */
(function(){
  var D=document,Y=window.scrollY||0;
  var touchScreen=matchMedia('(pointer:coarse), (hover:none)');
  var smallTouch=matchMedia('(max-width:880px) and (pointer:coarse), (max-width:880px) and (hover:none)');
  var reduced=matchMedia('(prefers-reduced-motion:reduce)');
  var T=true,OUT=T?110:360,IN=T?300:450;
  function $(s){return D.querySelector(s)}
  function inUI(t){return !!(t&&t.closest&&t.closest('#brRail,#brPop,#lm,#lb'))}
  var st=D.createElement('style');
  st.textContent=
   'html body #brRail.rc-closing.open{opacity:0!important;translate:-5px -50%!important;pointer-events:none!important;transition:opacity '+OUT+'ms ease-out,translate '+OUT+'ms cubic-bezier(.22,1,.36,1)!important}'+
   'html body #brRail.rc-closing.open #brRb{animation:none!important;opacity:1!important;visibility:visible!important;transform:none!important;transition:none!important}'+
   'html body #brRail.rc-hold{opacity:0!important;transition:none!important}'+
   'html body #brRail.rc-hold #brRb,html body #brRail.rc-fadein #brRb{opacity:0!important;visibility:hidden!important;transition:none!important;animation:none!important}'+
   'html body #brRail.rc-fadein{transition:opacity '+IN+'ms ease!important}'+
   '@media '+smallTouch.media+'{'+
     'html body #brRail.rc-closing.open{opacity:1!important;translate:0 -50%!important;transition:none!important}'+
     'html body #brRail.rc-closing.open #brRb{opacity:0!important;transition:opacity '+OUT+'ms ease-out!important}'+
   '}'+
   '@media(prefers-reduced-motion:reduce){html body #brRail.rc-closing.open #brRb{transition:none!important}}';
  D.head.appendChild(st);

  var closing=false,wasOpen=false,triggerMotion=null;
  function watch(){
    var R=$('#brRail');if(!R||R._rc)return !!R;R._rc=1;wasOpen=R.classList.contains('open');
    new MutationObserver(function(){
      var now=R.classList.contains('open');
      if(closing){if(!now)R.classList.add('open');return}
      if(now&&!wasOpen){
        triggerMotion?.cancel();triggerMotion=null;
        R.classList.remove('rc-fadein','rc-hold');
      }
      if(wasOpen&&!now){
        /* закрытие: возвращаем .open на время анимации (до отрисовки кадра) */
        if(smallTouch.matches&&(reduced.matches||D.body.classList.contains('calm'))){wasOpen=false;return}
        closing=true;R.classList.add('rc-closing','open');
        setTimeout(function(){
          if(smallTouch.matches){
            // Close the list only. Keep the same trigger visible and animate
            // its real hit box between the two unchanged layout positions.
            var trigger=$('#brRt'),start=trigger?.getBoundingClientRect();
            R.classList.remove('rc-closing');closing=false;wasOpen=false;R.classList.remove('open');
            var end=trigger?.getBoundingClientRect();
            if(start&&end&&trigger.animate&&!reduced.matches&&getComputedStyle(R).visibility==='visible'){
              var dx=(start.left+start.right-end.left-end.right)/2,dy=(start.top+start.bottom-end.top-end.bottom)/2;
              if(dx||dy)triggerMotion=trigger.animate([{translate:dx+'px '+dy+'px'},{translate:'0px 0px'}],
                {duration:180,easing:'cubic-bezier(.22,1,.36,1)'});
            }
            return;
          }
          R.classList.add('rc-hold');R.classList.remove('rc-closing');closing=false;wasOpen=false;R.classList.remove('open');
          requestAnimationFrame(function(){requestAnimationFrame(function(){
            R.classList.add('rc-fadein');R.classList.remove('rc-hold');
            setTimeout(function(){R.classList.remove('rc-fadein')},IN+60)
          })})
        },OUT+30);
        return;
      }
      wasOpen=now;
    }).observe(R,{attributes:true,attributeFilter:['class']});
    return true;
  }
  if(!watch()){var mo=new MutationObserver(function(){if(watch())mo.disconnect()});mo.observe(D.body||D.documentElement,{childList:true,subtree:true})}

  function anyOpen(){var lm=$('#lm'),R=$('#brRail'),P=$('#brPop');
    return (lm&&lm.classList.contains('open'))||(R&&R.classList.contains('open')&&!R.classList.contains('rc-closing'))||(P&&P.classList.contains('open'))}
  function closeAll(){
    if(D.body.classList.contains('tour-on'))return;
    var lm=$('#lm'),R=$('#brRail'),P=$('#brPop');
    if(lm)lm.classList.remove('open');
    if(P)P.classList.remove('open');
    if(R&&R.classList.contains('open'))R.classList.remove('open');
  }
  // A few momentum scroll events can arrive after a tap on the rail.
  var fromMenu=false;
  function origin(e){fromMenu=inUI(e.target)}
  for(const type of ['pointerdown','touchstart','wheel','keydown']){
    D.addEventListener(type,origin,{capture:true,passive:true});
  }
  D.addEventListener('scroll',function(e){
    if(!touchScreen.matches)return;
    var y=window.scrollY||0,dy=Math.abs(y-Y);Y=y;
    if(!fromMenu&&dy>3&&anyOpen()&&!inUI(e.target&&e.target.nodeType===1?e.target:null))closeAll()
  },{capture:true,passive:true});
  var sx=0,sy=0;
  D.addEventListener('touchstart',function(e){var p=e.touches[0];if(p){sx=p.clientX;sy=p.clientY}},{capture:true,passive:true});
  D.addEventListener('touchmove',function(e){
    if(!anyOpen()||inUI(e.target))return;var p=e.touches[0];
    if(p&&Math.hypot(p.clientX-sx,p.clientY-sy)>8)closeAll()
  },{capture:true,passive:true});
})();
