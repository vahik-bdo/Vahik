/* Focus follows the visible UI state without altering the panels' animations. */
(() => {
  const byId=id=>document.getElementById(id);
  const open=id=>byId(id)?.classList.contains('open');
  const railOverlay=matchMedia('(max-width:560px), (max-width:880px) and (max-height:560px) and (pointer:coarse)');
  const mobileSheet=matchMedia('(max-width:560px), (max-width:880px) and (pointer:coarse)');
  const pinned=matchMedia('(min-width:561px) and (pointer:fine) and (hover:hover)');
  const railOpen=()=>open('brRail')&&!byId('brRail')?.classList.contains('rc-closing');
  const targets={
    prayer:{live:e=>!e.classList.contains('off'),modal:true,initial:'#pb',fallback:'#brChapterTitle'},
    lpk:{live:()=>true,modal:true,initial:'button',fallback:'#pb'},
    brCommentary:{modal:true,initial:'#brComClose',fallback:'#brChapterTitle'},
    // The atlas/parallels sheet is a mobile modal, mounted outside the reader.
    pvSheet:{live:e=>mobileSheet.matches&&e.classList.contains('open'),modal:true,initial:'#pvTitle',fallback:'#mbMore,#brRt,#brChapterTitle',managedInert:false},
    brSearch:{modal:true,initial:'#brSearchInput',fallback:'#mbSearch,#brRt,#bFind,#brChapterTitle'},
    brHist:{modal:true,initial:'#brHx',fallback:'#mbMore,#brRb [data-a=more],#brRt,#brChapterTitle'},
    modal:{modal:true,initial:'#mt',fallback:'#bNew,#dt'},
    panel:{initial:'.tabs .on,.tabs button',fallback:'#mbMore,#bSet,#dt'},
    npanel:{initial:'#bNew',fallback:'#mbMore,#bNotes,#dt'},
    ppanel:{fallback:'#mbMore,#bPr,#dt'},
    hpanel:{fallback:'#mbMore,#bHeart,#dt'},
    rpanel:{fallback:'#mbMore,#dt'},
    xp:{initial:'#xq',fallback:'#bFind,#dt'},
    lm:{fallback:'#lb'},
    ctm:{modal:true,initial:'.ct-x',fallback:'#bContact,#dt'},
    instBox:{live:()=>true,modal:true,initial:'button.on,button',fallback:'#bInst,#dt'},
    brPop:{initial:'button.on,button',fallback:'#mbBooks,#brRb [data-a=more],#brRt,#brChapterTitle'},
    dm:{live:()=>open('dock'),noFocus:true},
    fm:{live:()=>open('fold')&&byId('fold')?.classList.contains('tag-ready'),noFocus:true},
    brRail:{live:()=>railOverlay.matches&&railOpen(),modal:true,initial:'#brRt',fallback:'#brRt',managedInert:false},
    brRb:{live:()=>pinned.matches||railOpen(),noFocus:true,restore:true,fallback:'#brRt'},
    msBar:{live:e=>e.classList.contains('on'),noFocus:true}
  };
  const focusables='button,input,select,textarea,a[href],[tabindex],[contenteditable=true],summary';
  const live=new Map();
  const owned=new Set();
  let modal=null,lastTrigger=null,searchShortcutTrigger=null;
  const shown=e=>e&&e.isConnected&&!e.disabled&&!e.closest('[hidden],[inert],[aria-hidden=true]')&&
    e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
  const focusEl=(e,preventScroll=true)=>{
    if(!shown(e))return false;
    if(!e.matches(focusables))e.tabIndex=-1;
    e.focus({preventScroll});
    return document.activeElement===e;
  };
  const list=e=>[...e.querySelectorAll(focusables)].filter(x=>x.tabIndex>=0&&shown(x));
  const companion=e=>e?.id==='brCommentary'?byId('vahePremiumHost'):e?.id==='brRail'&&open('brPop')?byId('brPop'):null;
  const inModal=e=>modal?.contains(e)||companion(modal)?.contains(e);
  const active=()=>document.activeElement?.shadowRoot?.activeElement||document.activeElement;
  const pick=(root,sel)=>sel?.split(',').map(s=>[...root.querySelectorAll(s)].find(shown)).find(Boolean);
  const initial=(e,d)=>e.id==='brSearch'&&matchMedia('(any-pointer:coarse)').matches
    ? focusEl(e)
    : focusEl(pick(e,e.id==='prayer'&&!e.classList.contains('ready')?null:d.initial)||list(e)[0]||e);
  function rememberTrigger(trigger){
    if(!trigger)return;
    lastTrigger=trigger;
    queueMicrotask(()=>queueMicrotask(()=>{if(lastTrigger===trigger)lastTrigger=null}));
  }
  document.addEventListener('click',event=>rememberTrigger(event.target.closest?.(focusables)),true);
  function sync(){
    byId('brRt')?.setAttribute('aria-expanded',String(targets.brRb.live()));
    const rail=byId('brRail');
    if(rail){
      if(targets.brRail.live()){
        rail.setAttribute('role','dialog');rail.setAttribute('aria-modal','true');rail.setAttribute('aria-labelledby','brRt');
        if(open('brPop'))rail.setAttribute('aria-owns','brPop');else rail.removeAttribute('aria-owns');
      }else for(const a of ['role','aria-modal','aria-labelledby','aria-owns'])rail.removeAttribute(a);
    }
    const nextModal=['lpk','prayer','modal','ctm','instBox','pvSheet','brSearch','brCommentary','brHist','brRail']
      .map(byId).find(x=>x&&(targets[x.id].live?.(x)??open(x.id)))||null;
    // Release only the background inertness set by this controller. The per-panel
    // below recalculates its own closed state even when a top-level modal closes.
    if(modal!==nextModal){
      for(const e of owned)e.inert=false;
      owned.clear();
      modal=nextModal;
    }
    const opening=[],closing=[];
    for(const [id,d] of Object.entries(targets)){
      const el=byId(id),prev=live.get(id);
      if(!el){if(prev){closing.push([prev,d]);live.delete(id)}continue}
      const active=d.live?.(el)??open(id);
      if(d.managedInert!==false&&!owned.has(el)&&el.inert===active)el.inert=!active;
      if(id==='prayer'){
        const button=byId('pb');
        if(button)button.inert=!el.classList.contains('ready');
      }
      if(active&&!prev){
        const shortcut=id==='brSearch'?searchShortcutTrigger:null;
        if(id==='brSearch')searchShortcutTrigger=null;
        live.set(id,{el,trigger:lastTrigger||shortcut||document.activeElement});
        if(!d.noFocus)opening.push([el,d]);
      }else if(!active&&prev){
        if(!d.noFocus||d.restore)closing.push([prev,d]);
        live.delete(id);
      }
    }
    if(modal)for(const e of document.body.children){
      if(e===modal||e===companion(modal)||e.contains(modal)||e.matches('script,style,#brScrim,#vahePortraitGuard')||modal.id==='brRail'&&e.id==='brRailVeil'||modal.id==='pvSheet'&&e.id==='pvScrim'||e.inert)continue;
      e.inert=true;owned.add(e);
    }
    // The book/translation panel is a sibling; opening it must release only the inertness we own.
    const attached=companion(modal);
    if(attached&&owned.delete(attached))attached.inert=false;
    for(const [el,d] of opening){
      if((!modal||el===modal||el===companion(modal))&&!el.contains(document.activeElement))initial(el,d);
    }
    if(modal&&!document.querySelector('dialog[open]')&&!inModal(document.activeElement)&&document.activeElement!==companion(modal))initial(modal,targets[modal.id]);
    if(!opening.length&&!modal)for(const [{el,trigger},d] of closing){
      const focused=document.activeElement;
      if(!focused||focused===document.body||el.contains(focused)||focused.closest('[inert]')){
        // Notes are rebuilt on save and cross-tab updates. Restore the semantic
        // edit/copy/delete control rather than a detached DOM node.
        let replacement=null;
        if(el.id==='modal'&&trigger?.closest('.nn')&&!trigger.isConnected){
          const action=['edit','copy','del'].find(k=>trigger.hasAttribute('data-'+k));
          if(action)replacement=[...document.querySelectorAll('#npanel.open #notes [data-'+action+']')].find(b=>b.dataset[action]===trigger.dataset[action]);
        }
        if(el.id==='brPop'&&mobileSheet.matches&&['mode','cmp'].includes(el.dataset.k)&&focusEl(byId('mbMore')))break;
        if(!focusEl(trigger)&&!focusEl(replacement))focusEl(pick(document,d.fallback));
        if(document.activeElement!==document.body)break;
      }
    }
  }
  const observed=new Set([...Object.keys(targets),'dock','fold','brRail']);
  const attach=()=>{
    sync();
    new MutationObserver(records=>{
      if(records.some(m=>observed.has(m.target.id)||m.type==='childList'&&m.target===document.body))sync();
    }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  };
  document.addEventListener('keydown',e=>{
    // The shortcut focuses the search field before the observer can record
    // its origin. Capture the initiating control before the reader handles it.
    if(!e.defaultPrevented&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'&&!open('brSearch')){
      const trigger=active();
      if(trigger?.matches(focusables)&&shown(trigger)){
        searchShortcutTrigger=trigger;
        // Native input can checkpoint microtasks between capture and bubble.
        // Keep this origin through the event, but never carry it to a later search.
        setTimeout(()=>{if(searchShortcutTrigger===trigger)searchShortcutTrigger=null},0);
      }
    }
    const language=byId('lm');
    if(language?.classList.contains('open')){
      if(e.key==='Escape'){
        e.preventDefault();e.stopImmediatePropagation();
        language.classList.remove('open');
        focusEl(byId('lb'));
        return;
      }
      // The language popover is non-modal. Tab leaves it normally, but it
      // must not stay open over a different focused control.
      if(e.key==='Tab'&&language.contains(document.activeElement))
        requestAnimationFrame(()=>{
          if(!language.contains(document.activeElement))language.classList.remove('open');
        });
    }
    if(modal?.id==='pvSheet'&&e.key==='Escape'){
      // Use the same authoritative dismiss path as a backdrop tap. Do not run
      // reader-wide Escape handlers underneath this modal.
      e.preventDefault();e.stopImmediatePropagation();
      byId('pvScrim')?.click();
      return;
    }
    if(modal?.id==='brRail'&&e.key==='Escape'){
      e.preventDefault();e.stopImmediatePropagation();
      const popup=companion(modal);
      if(popup){const key=popup.dataset.k;popup.classList.remove('open');focusEl([...modal.querySelectorAll('[data-a]')].find(b=>b.dataset.a===key)||byId('brRt'));}
      else {modal.classList.remove('open');focusEl(byId('brRt'));}
      return;
    }
    if(e.key!=='Tab'||!modal||document.querySelector('dialog[open]'))return;
    const options=list(modal), audio=companion(modal);
    if(shown(audio))options.push(...list(audio.shadowRoot||audio));
    const i=options.indexOf(active());
    // The sheet contains dynamically rendered links, SVG controls and details.
    // Native traversal can hand focus to the browser from a closed details
    // boundary; cycle only within the sheet and skip non-focusable candidates.
    if(modal.id==='pvSheet'){
      e.preventDefault();
      const step=e.shiftKey?-1:1,start=i<0?(e.shiftKey?0:-1):i;
      for(let n=1;n<=options.length;n++){
        const index=(start+n*step+options.length)%options.length;
        if(focusEl(options[index],false))return;
      }
      focusEl(modal);
      return;
    }
    if(!options.length||i<0||e.shiftKey&&i===0||!e.shiftKey&&i===options.length-1){
      e.preventDefault();focusEl(e.shiftKey?options.at(-1)||modal:options[0]||modal);
    }
  },true);
  pinned.addEventListener?.("change",sync);
  railOverlay.addEventListener?.('change',sync);
  mobileSheet.addEventListener?.('change',sync);
  attach();
})();
