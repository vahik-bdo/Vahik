(() => {
  'use strict';
  const coarse = matchMedia('(pointer: coarse) and (hover: none)');
  const view = matchMedia('(orientation: landscape)');
  function handset() {
    const {width, height} = screen, shorter = Math.min(width, height), longer = Math.max(width, height);
    return coarse.matches && shorter > 0 && shorter <= 500 && longer <= 1200;
  }
  function landscape() {
    if (!handset() || !view.matches) return false;
    // Viewport height alone is insufficient: a portrait software keyboard can make it wide.
    return screen.width > screen.height || /^landscape/.test(screen.orientation?.type || '') ||
      (typeof window.orientation === 'number' && Math.abs(window.orientation) === 90);
  }
  function manifest(path) {
    return handset() ? path.replace(/^manifest(?=[.-])/, 'manifest-phone') : path;
  }
  window.VAHEPhone = {landscape, manifest};
  const ml=document.querySelector('link[rel=manifest]');
  if(ml && handset()) ml.setAttribute('href',manifest(ml.getAttribute('href')));
  if(!handset()) return;

  const copy = {
    ru:['Поверните телефон','VAHE открывается вертикально. Вы вернётесь на то же место.'],
    en:['Turn your phone upright','VAHE is read in portrait. Your place is saved.'],
    hy:['Հեռախոսը պահեք ուղղահայաց','VAHE-ն բացվում է ուղղահայաց։ Դուք կվերադառնաք նույն տեղը։'],
    de:['Telefon hochkant halten','VAHE wird im Hochformat gelesen. Ihre Lesestelle bleibt erhalten.'],
    pl:['Obróć telefon do pionu','VAHE działa w pionie. Wrócisz do tego samego miejsca.'],
    hu:['Fordítsd álló helyzetbe a telefont','A VAHE álló nézetben olvasható. Ugyanott folytathatod.']
  };
  let guard, focusBefore, mainVerse, top = scrollY, guardOpen = false, restoreFrame = 0, repairFrame = 0;
  const scrolls=new Map();
  function deepestFocus() {
    let e=document.activeElement;
    while(e?.shadowRoot?.activeElement) e=e.shadowRoot.activeElement;
    return e;
  }
  function remember(e) {
    if (guardOpen || restoreFrame || landscape()) return;
    if (!e || e.target===document || e.target===window) {
      top=scrollY; mainVerse=document.querySelector('#brReader .br-verse'); return;
    }
    const el=e.target;
    if(el instanceof HTMLElement && el.scrollHeight>el.clientHeight && el.closest('#brCommentary,#brSearch,#panel,#brPop,#vaheSaintsFolio,#pvSheet')) {
      for (const k of scrolls.keys()) if (!k.isConnected) scrolls.delete(k);
      scrolls.set(el,el.scrollTop);
    }
  }
  function build() {
    if(guard) return;
    guard=document.createElement('dialog');
    guard.id='vahePortraitGuard';guard.setAttribute('closedby','none');
    guard.setAttribute('aria-labelledby','portraitTitle');guard.setAttribute('aria-describedby','portraitHint');
    guard.innerHTML='<div class="portrait-card"><svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="15" y="5" width="20" height="37" rx="4"/><path d="M23 36.5h4M8 28a17 17 0 0 1 3-15m-5 1 5-2 1 5"/></svg><div role="heading" aria-level="2" id="portraitTitle" tabindex="-1" autofocus></div><p id="portraitHint"></p></div>';
    guard.addEventListener('cancel',e=>e.preventDefault());
    guard.addEventListener('wheel',e=>{if(!e.ctrlKey)e.preventDefault()},{passive:false});
    const style=document.createElement('style');
    style.textContent=`/* Native modal sits over the reader, including other modal dialogs. Neither route nor audio is replaced. */
#vahePortraitGuard:not([open]){display:none}
#vahePortraitGuard[open]{position:fixed;inset:0;margin:0;padding:max(16px,env(safe-area-inset-top)) max(20px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left));width:100%;height:100%;max-width:none;max-height:none;box-sizing:border-box;border:0;background:var(--bg,#f3eee4);color:var(--fg,#39362f);display:grid;place-items:center;overflow:auto;overscroll-behavior:contain}
#vahePortraitGuard::backdrop{background:var(--bg,#f3eee4)}
#vahePortraitGuard .portrait-card{text-align:center;max-width:31rem;line-height:1.45}
#vahePortraitGuard svg{display:block;width:42px;height:42px;margin:0 auto 12px;color:var(--head,currentColor)}
#vahePortraitGuard #portraitTitle{margin:0;font:500 clamp(23px,4vw,32px)/1.2 'Literata Local',Georgia,serif;letter-spacing:normal;text-transform:none;color:inherit;outline:0}
#vahePortraitGuard p{margin:.65rem 0 0;font:400 15px/1.45 Manrope,system-ui,sans-serif;color:inherit}`;
    document.head.append(style);document.body.append(guard);
  }
  function words() {
    if(!guard) return;
    const [title,hint]=copy[(document.documentElement.lang||'ru').split('-')[0]]||copy.ru;
    guard.querySelector('#portraitTitle').textContent=title;guard.querySelector('p').textContent=hint;
  }
  function present() {
    if(!landscape() || !guardOpen) return;
    if(!guard.open) guard.showModal();
    guard.querySelector('#portraitTitle').focus({preventScroll:true});
  }
  function sync() {
    if(landscape()){
      cancelAnimationFrame(restoreFrame);restoreFrame=0;
      if(guardOpen) return;
      build();words();
      focusBefore=deepestFocus();guardOpen=true;present();
    }else if(guardOpen){
      guardOpen=false;cancelAnimationFrame(repairFrame);
      if(guard.open)guard.close();
      const old=focusBefore;focusBefore=null;
      restoreFrame=requestAnimationFrame(()=>{restoreFrame=requestAnimationFrame(()=>{
        restoreFrame=0;if(landscape())return;
        if(mainVerse?.isConnected && Math.abs(scrollY-top)>1) window.scrollTo({top,behavior:'instant'});
        for(const [e,y] of scrolls){if(e.isConnected)e.scrollTop=y;else scrolls.delete(e)}
        if(old?.isConnected && !old.closest?.('[inert]') && old.getClientRects().length)old.focus({preventScroll:true});
      })});
    }
  }
  // A restored saints dialog can open asynchronously above the rotation notice on first load.
  document.addEventListener('beforetoggle',e=>{
    if(!guardOpen||e.target===guard||!(e.target instanceof HTMLDialogElement)||e.newState!=='open') return;
    cancelAnimationFrame(repairFrame);repairFrame=requestAnimationFrame(()=>{
      if(!guardOpen||!landscape()||!guard.open)return;
      guard.close();present();
    });
  },true);
  window.addEventListener('keydown',e=>{
    if(!guardOpen)return;
    // Do not pass shortcuts through to a hidden panel. Browser/system shortcuts keep their defaults.
    e.stopImmediatePropagation();
    if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&['Tab','Escape',' ','Home','End','PageUp','PageDown','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();
  },true);
  window.addEventListener('scroll',remember,{passive:true});
  document.addEventListener('scroll',remember,{passive:true,capture:true});
  for(const m of [coarse,view])m.addEventListener?.('change',sync);
  window.addEventListener('resize',sync,{passive:true});window.addEventListener('orientationchange',sync,{passive:true});
  screen.orientation?.addEventListener?.('change',sync);
  new MutationObserver(()=>{if(guardOpen)words()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  remember();sync();
})();
