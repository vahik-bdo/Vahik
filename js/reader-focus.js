/* Focus follows the visible UI state without altering the panels' animations. */
(() => {
  const byId=id=>document.getElementById(id);
  const open=id=>byId(id)?.classList.contains('open');
  const targets={
    prayer:{live:e=>!e.classList.contains('off'),modal:true,initial:'#pb',fallback:'#brChapterTitle'},
    lpk:{live:()=>true,modal:true,initial:'button',fallback:'#pb'},
    brCommentary:{modal:true,initial:'#brComClose',fallback:'#brChapterTitle'},
    brSearch:{modal:true,initial:'#brSearchInput',fallback:'#brRt,#bFind,#brChapterTitle'},
    brHist:{modal:true,initial:'#brHx',fallback:'#brRt,#brChapterTitle'},
    modal:{modal:true,initial:'#mt',fallback:'#bNew,#dt'},
    panel:{initial:'.tabs .on,.tabs button',fallback:'#bSet,#dt'},
    npanel:{initial:'#bNew',fallback:'#bNotes,#dt'},
    ppanel:{fallback:'#bPr,#dt'},
    hpanel:{fallback:'#bHeart,#dt'},
    rpanel:{fallback:'#dt'},
    xp:{initial:'#xq',fallback:'#bFind,#dt'},
    lm:{fallback:'#lb'},
    ctm:{modal:true,initial:'.ct-x',fallback:'#bContact,#dt'},
    instBox:{live:()=>true,modal:true,initial:'button.on,button',fallback:'#bInst,#dt'},
    brPop:{initial:'button.on,button',fallback:'#brRt,#brChapterTitle'},
    dm:{live:()=>open('dock'),noFocus:true},
    fm:{live:()=>open('fold'),noFocus:true},
    brRb:{live:()=>open('brRail')&&!byId('brRail')?.classList.contains('rc-closing'),noFocus:true,restore:true,fallback:'#brRt'},
    msBar:{live:e=>e.classList.contains('on'),noFocus:true}
  };
  const focusables='button,input,select,textarea,a[href],[tabindex],[contenteditable=true],summary';
  const live=new Map();
  const owned=new Set();
  let modal=null,lastTrigger=null;
  const shown=e=>e&&e.isConnected&&!e.disabled&&!e.closest('[hidden],[inert],[aria-hidden=true]')&&
    e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
  const focusEl=e=>{
    if(!shown(e))return false;
    if(!e.matches(focusables))e.tabIndex=-1;
    e.focus({preventScroll:true});
    return document.activeElement===e;
  };
  const list=e=>[...e.querySelectorAll(focusables)].filter(x=>x.tabIndex>=0&&shown(x));
  const companion=e=>e?.id==='brCommentary'?byId('vahePremiumHost'):null;
  const active=()=>document.activeElement?.shadowRoot?.activeElement||document.activeElement;
  const pick=(root,sel)=>sel?.split(',').map(s=>[...root.querySelectorAll(s)].find(shown)).find(Boolean);
  const initial=(e,d)=>focusEl(pick(e,e.id==='prayer'&&!e.classList.contains('ready')?null:d.initial)||list(e)[0]||e);
  document.addEventListener('click',event=>{
    const trigger=event.target.closest?.(focusables);
    if(!trigger)return;
    lastTrigger=trigger;
    queueMicrotask(()=>queueMicrotask(()=>{if(lastTrigger===trigger)lastTrigger=null}));
  },true);
  function sync(){
    byId('brRt')?.setAttribute('aria-expanded',String(targets.brRb.live()));
    const nextModal=['lpk','prayer','modal','ctm','instBox','brSearch','brCommentary','brHist']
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
      if(!owned.has(el)&&el.inert===active)el.inert=!active;
      if(id==='prayer'){
        const button=byId('pb');
        if(button)button.inert=!el.classList.contains('ready');
      }
      if(active&&!prev){
        live.set(id,{el,trigger:lastTrigger||document.activeElement});
        if(!d.noFocus)opening.push([el,d]);
      }else if(!active&&prev){
        if(!d.noFocus||d.restore)closing.push([prev,d]);
        live.delete(id);
      }
    }
    if(modal)for(const e of document.body.children){
      if(e===modal||e===companion(modal)||e.contains(modal)||e.matches('script,style,#brScrim')||e.inert)continue;
      e.inert=true;owned.add(e);
    }
    for(const [el,d] of opening){
      if((!modal||el===modal)&&!el.contains(document.activeElement))initial(el,d);
    }
    if(modal&&!document.querySelector('dialog[open]')&&!modal.contains(document.activeElement)&&document.activeElement!==companion(modal))initial(modal,targets[modal.id]);
    if(!opening.length&&!modal)for(const [{el,trigger},d] of closing){
      const focused=document.activeElement;
      if(!focused||focused===document.body||el.contains(focused)||focused.closest('[inert]')){
        if(!focusEl(trigger))focusEl(pick(document,d.fallback));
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
    if(e.key!=='Tab'||!modal||document.querySelector('dialog[open]'))return;
    const options=list(modal), audio=companion(modal);
    if(shown(audio)&&audio.shadowRoot)options.push(...list(audio.shadowRoot));
    const i=options.indexOf(active());
    if(!options.length||i<0||e.shiftKey&&i===0||!e.shiftKey&&i===options.length-1){
      e.preventDefault();focusEl(e.shiftKey?options.at(-1)||modal:options[0]||modal);
    }
  },true);
  attach();
})();
