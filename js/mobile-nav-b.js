/* Existing handlers remain authoritative; new mobile controls are entry points only. */
(()=>{
 // Returned focus after closing a reader overlay should follow the input method.
 const root=document.documentElement;
 document.addEventListener('pointerdown',e=>{
  root.toggleAttribute('data-touch-input',e.pointerType==='touch'||e.pointerType==='pen');
 },{capture:true,passive:true});
 document.addEventListener('keydown',e=>{
  if(!e.metaKey&&!e.altKey&&!e.ctrlKey)root.removeAttribute('data-touch-input');
 },true);
 const compact=matchMedia('(max-width:560px),(max-width:880px) and (pointer:coarse)');
 const q=s=>document.querySelector(s), by=id=>document.getElementById(id);
 const icons={atlas:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',books:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M8 7h9M8 11h7M8 17h9"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',audio:'<path d="M4 14v-3a8 8 0 0 1 16 0v3M4 13h3v7H5a1 1 0 0 1-1-1zm16 0h-3v7h2a1 1 0 0 0 1-1z"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',mode:'<path d="M3 5h12M7 3v2m6 0c-1 5-5 8-9 10m3-5 5 5m2 5 4-9 4 9m-6-3h4"/>',cmp:'<rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/>',hist:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',zen:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',heart:'<path d="M12 20 4 12C-1 6 7 1 12 7c5-6 13-1 8 5z"/>',notes:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',plan:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',prayers:'<path d="M12 3v18M6 8h12"/>',settings:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="currentColor"/><circle cx="15" cy="17" r="2" fill="currentColor"/>',full:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',install:'<path d="M12 3v12m-5-5 5 5 5-5M4 18v3h16v-3"/>',contact:'<path d="m3 11 18-7-4 17-5-6-3 3v-6zM9 12l8-5"/>'};
 const dictionary={ru:['Книги','Поиск','Чтение','Ещё','Ещё в читалке','Читалка','Личное и настройки','Перевод','Сравнить','История','Аудио','Избранное','Заметки','План чтения','Молитвы','Настройки','Полный экран','Установка','Связь','Закрыть','Выйти из режима чтения'],en:['Books','Search','Reading','More','More in reader','Reader','Personal & settings','Translation','Compare','History','Audio','Favorites','Notes','Reading plan','Prayers','Settings','Fullscreen','Install','Contact','Close','Exit reading mode'],hy:['Գրքեր','Որոնում','Ընթերցում','Ավելին','Ավելին','Ընթերցում','Անձնական և կարգավորումներ','Թարգմանություն','Համեմատել','Պատմություն','Աուդիո','Ընտրյալներ','Նշումներ','Ընթերցման պլան','Աղոթքներ','Կարգավորումներ','Ամբողջ էկրան','Տեղադրում','Կապ','Փակել','Դուրս գալ ընթերցման ռեժիմից'],de:['Bücher','Suche','Lesen','Mehr','Mehr im Reader','Lesen','Persönliches & Einstellungen','Übersetzung','Vergleichen','Verlauf','Audio','Favoriten','Notizen','Leseplan','Gebete','Einstellungen','Vollbild','Installieren','Kontakt','Schließen','Lesemodus verlassen']};
 const svg=id=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[id]+'</svg>';
 const act=[['audio','audio',10],['mode','mode',7],['cmp','cmp',8],['hist','hist',9],['atlas','atlas',21],['heart','bHeart',11],['notes','bNotes',12],['plan','bPlan',13],['prayers','bPr',14],['settings','bSet',15],['full','bFs',16],['install','bInst',17],['contact','bContact',18]];
 const t=n=>(dictionary[document.documentElement.lang]||dictionary.ru)[n];
 let tab=0; const menu=()=>by('vaheMobileMore'),nav=()=>by('vaheMobileNav');
 function close(restore=false){if(!menu()||menu().hidden)return;menu().hidden=true;q('#mbMore').setAttribute('aria-expanded','false');if(restore)q('#mbMore').focus({preventScroll:true})}
 function render(){
  if(!nav())return;
  nav().querySelectorAll('[data-label]').forEach(e=>e.querySelector('span').textContent=t(+e.dataset.label));
  by('mbZenExit').ariaLabel=by('mbZenExit').title=t(20);
  menu().querySelector('header strong').textContent=t(4);menu().querySelector('#mbClose').ariaLabel=t(19);
  menu().querySelectorAll('[data-tab]').forEach(e=>{e.textContent=t(5+Number(e.dataset.tab));e.setAttribute('aria-pressed',String(Number(e.dataset.tab)===tab))});
  menu().querySelector('.mb-actions').innerHTML=act.filter((a,i)=>tab?i>=5:i<5).filter(a=>a[1]==='audio'||(a[1].startsWith('b')?!!by(a[1]):!!q('#brRb [data-a="'+a[1]+'"]'))).map(([icon,id,n])=>'<button data-action="'+id+'">'+svg(icon)+'<span>'+(id==='atlas'?'Атлас главы':t(n))+'</span></button>').join('');
  if(!tab&&document.documentElement.lang==='ru')menu().querySelector('.mb-actions').insertAdjacentHTML('beforeend','<button type="button" data-action="saints" aria-haspopup="dialog">'+svg('books')+'<span>Святые</span></button>');
 }
 function activate(id){
  if(id==='audio'){by('brPop')?.classList.remove('open');audioLibrary.mobileOpen();return}
  const button=id.startsWith('b')?by(id):q('#brRb [data-a="'+id+'"]');
  button?.click();
 }
 document.body.insertAdjacentHTML('beforeend','<div id="mbSurface" aria-hidden="true"></div><nav id="vaheMobileNav" aria-label="Navigation">'+['books','search','zen','more'].map((id,i)=>'<button type="button" id="mb'+id[0].toUpperCase()+id.slice(1)+'" data-label="'+i+'" '+(id==='more'?'aria-controls="vaheMobileMore" aria-expanded="false"':'')+'>'+svg(id)+'<span></span></button>').join('')+'</nav><button type="button" id="mbZenExit">'+svg('zen')+'</button><section id="vaheMobileMore" hidden aria-label="More"><header><strong></strong><button type="button" id="mbClose">×</button></header><div class="mb-tabs"><button data-tab="0"></button><button data-tab="1"></button></div><div class="mb-actions"></div></section>');
 render();
 by('mbZenExit').addEventListener('click',()=>{document.body.classList.remove('zen');by('mbZen').focus({preventScroll:true})});
 nav().addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();
  if(b.id==='mbMore'){if(!menu().hidden){close(true);return}by('brPop')?.classList.remove('open');tab=0;render();menu().hidden=false;b.setAttribute('aria-expanded','true');menu().querySelector('[data-tab="0"]').focus({preventScroll:true});return}
  close();if(b.id==='mbBooks')activate('nav');if(b.id==='mbSearch')activate('find');if(b.id==='mbZen'){activate('zen');by('mbZenExit').focus({preventScroll:true})}
 });
 menu().addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;if(b.id==='mbClose'){close(true);return}if(b.dataset.tab!=null){tab=Number(b.dataset.tab);render();return}if(b.dataset.action){close();activate(b.dataset.action)}});
 document.addEventListener('click',e=>{if(!e.target.closest('#vaheMobileMore,#vaheMobileNav'))close(e.target.id==='mbSurface')});
 document.addEventListener('keydown',e=>{
  if(menu().hidden||!compact.matches)return;
  if(e.key==='Escape'){close(true);e.preventDefault();return}
  if(e.key!=='Tab'||e.defaultPrevented)return;
  // More has a pointer-blocking backdrop. Keep its keyboard traversal inside
  // the visible controls until dismissal, including reversed traversal.
  const options=[...menu().querySelectorAll('button:not([disabled])')].filter(b=>b.getClientRects().length);
  const i=options.indexOf(document.activeElement);
  if(options.length&&(i<0||(e.shiftKey?i===0:i===options.length-1))){
   e.preventDefault();options[e.shiftKey?options.length-1:0].focus();
  }
 });
 compact.addEventListener('change',()=>{if(!compact.matches&&!window.VAHEPhone?.landscape())close()});
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 const scriptUrl=document.currentScript.src;
 let glassRequested=false;
 function loadMobileGlass(){
  if(!compact.matches||glassRequested)return;
  glassRequested=true;
  const url=new URL('mobile-glass.js',scriptUrl);
  url.search=new URL(scriptUrl).search;
  const script=document.createElement('script');
  script.src=url.href;
  script.onerror=()=>{glassRequested=false;script.remove()};
  document.head.append(script);
 }
 loadMobileGlass();
 compact.addEventListener('change',loadMobileGlass);
})();
