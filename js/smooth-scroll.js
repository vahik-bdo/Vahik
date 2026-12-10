(()=>{
/* 1) Короткое сглаживание крупных шагов колеса на странице и во внутренних окнах. */
const nativeMotion=matchMedia('(pointer:coarse), (prefers-reduced-motion: reduce)');
let active=null,frame=0;

function scroller(target){
 const root=document.scrollingElement;
 for(let el=target;el&&el!==document.body&&el!==root;el=el.parentElement){
  if(el.scrollHeight>el.clientHeight+1&&/^(auto|scroll)$/.test(getComputedStyle(el).overflowY))return el;
 }
 if(!root||[root,document.body].some(el=>/^(hidden|clip)$/.test(getComputedStyle(el).overflowY)))return null;
 return root;
}

function stopWheel(){
 cancelAnimationFrame(frame);
 frame=0;
 active=null;
}

function animateWheel(now){
 const motion=active;
 if(!motion.el.isConnected||Math.abs(motion.el.scrollTop-motion.last)>1){stopWheel();return}
 /* После задержки одного кадра не перескакиваем сразу через несколько строк. */
 motion.elapsed+=Math.max(0,Math.min(now-motion.tick,motion.elapsed===0?18:34));
 motion.tick=now;
 const progress=Math.min(1,motion.elapsed/180);
 motion.last=motion.from+(motion.to-motion.from)*(1-(1-progress)**2);
 motion.el.scrollTop=motion.last;
 if(progress===1){stopWheel();return}
 frame=requestAnimationFrame(animateWheel);
}

addEventListener('wheel',e=>{
 if(nativeMotion.matches||document.documentElement.classList.contains('hint-locked')||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||!e.cancelable||
    e.target.closest?.('select,input[type=number],input[type=range]')){stopWheel();return}
 const mode=e.deltaMode,dy=e.deltaY;
 /* Мелкие и дробные пиксельные дельты остаются у браузера для отклика тачпада. */
 if(Math.abs(dy)<=Math.abs(e.deltaX)||(mode===0&&(Math.abs(dy)<16||!Number.isInteger(dy)))){stopWheel();return}
 const el=scroller(e.target);
 if(!el){stopWheel();return}
 const from=el.scrollTop;
 const continues=active?.el===el&&Math.sign(dy)===active.direction&&Math.abs(from-active.last)<=1;
 const delta=dy*(mode===1?32:mode===2?el.clientHeight:1);
 const to=Math.max(0,Math.min(el.scrollHeight-el.clientHeight,(continues?active.to:from)+delta));
 if(to===from){stopWheel();return}
 e.preventDefault();
 if(el!==document.scrollingElement)e.stopPropagation();
 active={el,from,to,last:from,direction:Math.sign(dy),tick:performance.now(),elapsed:0};
 if(!frame)frame=requestAnimationFrame(animateWheel);
},{passive:false,capture:true});
addEventListener('pointerdown',stopWheel,{passive:true,capture:true});
nativeMotion.addEventListener?.('change',stopWheel);
/* клавиатура: PageUp/PageDown/Space/Home/End/стрелки на главной странице — плавно */
addEventListener('keydown',e=>{if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey)return;
 if(nativeMotion.matches||document.documentElement.classList.contains('hint-locked'))return;
 stopWheel();
 const a=document.activeElement,tg=a&&a.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT'||tg==='BUTTON'||(a&&a.isContentEditable))return;
 if(e.target.closest&&e.target.closest('#pfm,#panel,#npanel,#ppanel,#hpanel,#rpanel,#modal,#brSearch,#brHist,#brPop,#brCommentary'))return;
 const h=innerHeight,k=e.key;let d=null,abs=null;
 if(k==='PageDown'||(k===' '&&!e.shiftKey))d=h*.88;else if(k==='PageUp'||(k===' '&&e.shiftKey))d=-h*.88;
 else if(k==='ArrowDown')d=70;else if(k==='ArrowUp')d=-70;else if(k==='Home')abs=0;else if(k==='End')abs=document.documentElement.scrollHeight;else return;
 e.preventDefault();scrollTo({top:abs!==null?abs:scrollY+d,behavior:'smooth'})});
/* 2) iPhone: у Safari нет Fullscreen API, поэтому показываем кнопку с подсказкой (из «Домой» сайт откроется без панелей) */
const de=document.documentElement,hasFs=de.requestFullscreen||de.webkitRequestFullscreen,standalone=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
const dm=document.getElementById('dm');
if(dm&&!hasFs&&!standalone&&!document.getElementById('bFs')){
 const L={ru:['На весь экран','Safari на iPhone не умеет открывать сайты на весь экран. Нажмите «Поделиться» → «На экран “Домой”» и открывайте сайт с иконки: он запустится без адресной строки и панелей.','Понятно'],
  en:['Full screen','Safari on iPhone can’t show a page in full screen. Tap Share → Add to Home Screen, then open the site from its icon: it will launch without the browser bars.','Got it'],
  hy:['Լիաէկրան','iPhone-ի Safari-ն չի կարող կայքը բացել լիաէկրան։ Սեղմեք «Կիսվել» → «Ավելացնել հիմնական էկրանին» և բացեք կայքը պատկերակից. այն կբացվի առանց զննարկչի վահանակների։','Հասկանալի է'],
  de:['Vollbild','Safari auf dem iPhone kann Seiten nicht im Vollbild anzeigen. Tippen Sie auf „Teilen“ → „Zum Home-Bildschirm“ und öffnen Sie die Seite über das Symbol. Die Seite startet ohne Browserleisten.','Verstanden']};
 const lg=()=>L[de.lang]||L.en;
 const b=document.createElement('button');b.className='btn rnd';b.id='bFs';
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
 const lab=()=>{b.title=b.ariaLabel=lg()[0]};lab();new MutationObserver(lab).observe(de,{attributes:true,attributeFilter:['lang']});
 dm.insertAdjacentHTML('afterbegin','');dm.prepend(b);
 b.onclick=()=>{const o=document.createElement('div');o.id='fsHint';o.style.cssText='position:fixed;inset:0;z-index:100010;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(8,9,12,.72);-webkit-backdrop-filter:blur(var(--blur,12px));backdrop-filter:blur(var(--blur,12px))';
  o.innerHTML='<div style="max-width:340px;padding:1.3rem 1.2rem 1.1rem;border:1px solid var(--line,rgba(255,255,255,.2));border-radius:20px;background:var(--panel,#222);color:var(--fg,#eee);text-align:center;font:400 .95rem/1.55 var(--ff,serif)"><h4 style="margin:0 0 .5rem;color:var(--head,#8fd3c8);font:600 1.15rem var(--ff,serif)"></h4><p style="margin:0 0 1rem"></p><button class="btn on" type="button"></button></div>';
  const x=lg();o.querySelector('h4').textContent=x[0];o.querySelector('p').textContent=x[1];const ok=o.querySelector('button');ok.textContent=x[2];
  const close=()=>o.remove();ok.onclick=close;o.onclick=e=>{if(e.target===o)close()};document.body.appendChild(o)}}
})();
