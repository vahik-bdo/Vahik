(() => {
  const strings = {
    saved:['В избранном','Saved','Պահված է','Gespeichert'],
    edit:['Изменить','Edit','Փոխել','Ändern'],
    all:['Все стихи','All verses','Բոլոր համարները','Alle Verse'],
    folders:['Коллекции','Collections','Հավաքածուներ','Sammlungen'],
    add:['Новая коллекция','New collection','Նոր հավաքածու','Neue Sammlung'],
    name:['Название','Name','Անուն','Name'],
    rename:['Переименовать','Rename','Վերանվանել','Umbenennen'],
    remove:['Удалить коллекцию','Delete collection','Ջնջել հավաքածուն','Sammlung löschen'],
    keep:['Стихи останутся в избранном.','Verses will stay in Favorites.','Համարները կմնան ընտրյալներում։','Verse bleiben in den Favoriten.'],
    done:['Готово','Done','Պատրաստ է','Fertig'],
    back:['Назад','Back','Հետ','Zurück'],
    empty:['Выберите закладку у стиха, чтобы добавить его сюда.','Use the bookmark by a verse to add it here.','Ընտրեք համարի էջանիշը՝ այն այստեղ ավելացնելու համար։','Über das Lesezeichen am Vers fügst du ihn hier hinzu.'],
    close:['Закрыть','Close','Փակել','Schließen'],
    duplicate:['Такое название уже есть','Name already taken','Անունն արդեն կա','Name bereits vergeben'],
    copy:['Скопировать текст','Copy text','Պատճենել տեքստը','Text kopieren'],
    link:['Скопировать ссылку','Copy link','Պատճենել հղումը','Link kopieren'],
    copied:['Скопировано','Copied','Պատճենված է','Kopiert'],
    send:['Отправить текст','Share text','Ուղարկել տեքստը','Text teilen'],
    image:['Поделиться картинкой','Share image','Կիսվել որպես պատկեր','Bild teilen'],
    download:['Скачать картинку','Download image','Ներբեռնել պատկերը','Bild herunterladen'],
    error:['Не удалось выполнить действие','Action failed','Գործողությունը ձախողվեց','Aktion fehlgeschlagen'],
    unavailable:['Стих недоступен в этом переводе','Verse unavailable in this translation','Համարը հասանելի չէ այս թարգմանությամբ','Vers in dieser Übersetzung nicht verfügbar']
  };
  const tr=k=>strings[k][{ru:0,en:1,hy:2,de:3}[document.documentElement.lang]??1];
  const paths={
    ribbon:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z',
    plus:'M12 5v14M5 12h14',close:'m6 6 12 12M6 18 18 6',check:'m4 13 5 5L20 6',
    more:'M5 12h.1m6.9 0h.1m6.9 0h.1',edit:'m4 16-1 5 5-1L21 7l-4-4zM14 6l4 4',
    copy:'M9 8h11v13H9zM5 16H3V3h11v2',
    link:'m10 14 4-4m-5-1 4-4a4.25 4.25 0 0 1 6 6l-3 3m-1 1-4 4a4.25 4.25 0 0 1-6-6l3-3',
    image:'M3 4h18v16H3zM3 16l6-6 5 5 3-3 4 4M16 8h.1',
    send:'M5 12v8h14v-8M8 7l4-4 4 4M12 3v12',
    remove:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7'
  };
  function el(tag,cls,text){
    const e=document.createElement(tag);e.className=cls||'';
    if(text!=null)e.textContent=text;return e;
  }
  function icon(name){
    const s=el('span','vt-icon');
    s.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(name==='more'?3:1.65)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
    return s;
  }
  function button(key,glyph,fn,cls='vt-row',label=tr(key)){
    const b=el('button',cls);b.type='button';
    if(glyph)b.append(icon(glyph));
    b.append(el('span','vt-label',label));b.onclick=fn;return b;
  }
  const dialog=el('dialog','vt-glass ui'), toast=el('div','vt-toast ui');
  dialog.id='verseActions';toast.hidden=true;toast.setAttribute('role','status');
  document.body.append(dialog,toast);
  let timer,anchor;
  function hide(){clearTimeout(timer);toast.hidden=true}
  function notify(msg,action){
    hide();toast.replaceChildren(icon(action?'ribbon':msg===tr('copied')?'check':'close'),el('span','',msg));
    if(action)toast.append(button('edit',null,()=>{const rect=toast.getBoundingClientRect();hide();action(rect)},'vt-change'));
    toast.hidden=false;
    timer=setTimeout(()=>{if(!toast.matches(':focus-within')&&(!matchMedia('(hover:hover)').matches||!toast.matches(':hover')))hide()},action?4200:1800);
  }
  toast.onfocusout=toast.onpointerleave=()=>{if(!toast.matches(':focus-within,:hover')){clearTimeout(timer);timer=setTimeout(hide,1600)}};
  function close(){dialog.close()}
  dialog.addEventListener('click',e=>{
    e.stopPropagation();
    if(e.target===dialog){
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
    }
  });
  dialog.onkeydown=e=>e.stopPropagation();
  function place(){
    if(!dialog.open)return;
    const vh=window.visualViewport?.height||innerHeight;
    const offset=window.visualViewport?.offsetTop||0;
    dialog.style.maxHeight=Math.max(110,vh-36)+'px';
    const w=dialog.offsetWidth,h=dialog.offsetHeight;
    const a=anchor?.width?anchor:{x:innerWidth/2,y:innerHeight*.8,width:0,height:0};
    const x=a.x+a.width/2,y=a.y+a.height/2;
    const left=Math.max(12,Math.min(innerWidth-w-12,x-w/2));
    const editing=dialog.querySelector('input')&&matchMedia('(pointer:coarse)').matches;
    const top=offset+Math.max(12,Math.min(vh-h-18,editing?vh*.09:(y>vh/2?y-h+18:y-18)));
    dialog.style.left=left+'px';dialog.style.top=top+'px';
    dialog.style.transformOrigin=Math.max(8,Math.min(w-8,x-left))+'px '+Math.max(8,Math.min(h-8,y-top))+'px';
  }
  window.visualViewport?.addEventListener('resize',place);
  addEventListener('resize',place);
  function show(title,origin,...content){
    hide();
    const head=el('div','vt-head');
    head.append(el('strong','',title),button('close','close',close,'vt-mini'));
    dialog.setAttribute('aria-label',title);
    dialog.replaceChildren(head,...content);
    const opening=!dialog.open;
    if(opening){
      anchor=origin?.getBoundingClientRect?.()||origin;
      dialog.showModal();
    }
    dialog.scrollTop=0;
    place();
    if(opening&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!document.body.classList.contains('calm')){
      dialog.animate([{opacity:.2,transform:'scale(.44)',borderRadius:'56px'},{opacity:1,transform:'scale(1)'}],{duration:235,easing:'cubic-bezier(.22,.85,.24,1)'});
    }
    (dialog.querySelector('input,.vt-row')||head.lastChild).focus({preventScroll:true});
  }
  function problem(){
    if(!dialog.open)return notify(tr('error'));
    if(!dialog.querySelector('[role=alert]')){
      const p=el('p','vt-hint',tr('error'));p.role='alert';dialog.append(p);
    }
  }
  async function copy(value){
    try{await navigator.clipboard.writeText(value)}
    catch{
      dialog.querySelector('.vt-copy')?.remove();const field=el('textarea','vt-copy');field.value=value;field.readOnly=true;
      dialog.append(field);field.select();
      if(!document.execCommand('copy')){problem();return}
    }
    close();notify(tr('copied'));
  }
  function share({title,text,src,origin,link,image}){
    const value='«'+text+'»\n'+title+(src?' · '+src:'');
    const actions=[button('copy','copy',()=>copy(value))];
    if(link)actions.push(button('link','link',()=>copy(link)));
    if(navigator.share)actions.push(button('send','send',async()=>{
      try{await navigator.share({title,text:value});close()}
      catch(e){if(e.name!=='AbortError')problem()}
    }));
    actions.push(button(navigator.canShare?'image':'download','image',async()=>{
      try{await image();close()}catch{problem()}
    }));
    show(title,origin,...actions);
  }

  // Membership is separate from the reader's original cross-edition list.
  const key='vahik-collections-v1',colors=['#d8b36e','#76b6be','#b19bdd','#dd9388','#8ab999'];
  const idOf=v=>[v.mode||'',v.b,v.c,v.v,v.t||0].join('.');
  let current='',repaint=()=>{};
  function read(){
    try{
      const list=JSON.parse(localStorage.getItem(key)||'[]');
      if(Array.isArray(list)&&list.every(x=>typeof x?.name==='string'&&Array.isArray(x.items)&&typeof x.id==='string'))return list;
    }catch{}
    return null;
  }
  function change(fn){
    const groups=read();
    if(!groups){problem();return false}
    fn(groups);
    try{localStorage.setItem(key,JSON.stringify(groups))}
    catch{problem();return false}
    repaint();return true;
  }
  function form(v,group){
    const wrap=el('form','vt-form'),field=el('input','vt-name');
    field.required=true;field.maxLength=48;field.autocomplete='off';field.placeholder=tr('name');
    field.setAttribute('aria-label',tr('name'));field.value=group?.name||'';
    field.oninput=()=>field.setCustomValidity('');
    const done=button('done','check',null,'vt-row vt-accent');done.type='submit';
    wrap.append(field,done,button('back',null,()=>organize(v)));
    if(group)wrap.append(button('remove','remove',()=>{
      show(group.name,null,el('p','vt-hint',tr('keep')),button('remove','remove',()=>{
        if(change(gs=>{const i=gs.findIndex(g=>g.id===group.id);if(i>=0)gs.splice(i,1)}))organize(v);
      },'vt-row vt-danger'),button('back',null,()=>organize(v)));
    },'vt-row vt-danger'));
    wrap.onsubmit=e=>{
      e.preventDefault();
      const name=field.value.trim();
      if(!name||read()?.some(g=>g.id!==group?.id&&g.name.toLowerCase()===name.toLowerCase())){
        field.setCustomValidity(tr(name?'duplicate':'name'));field.reportValidity();return;
      }
      if(change(gs=>{
        if(group){const g=gs.find(g=>g.id===group.id);if(g)g.name=name}
        else gs.push({id:Date.now().toString(36),name,items:v?[idOf(v)]:[],color:gs.length%colors.length});
      }))organize(v);
    };
    show(tr(group?'rename':'add'),null,wrap);
  }
  function organize(v,origin){
    if(v&&!(read())){problem();return}
    const list=el('div','vt-list');
    for(const group of read()||[]){
      const row=el('div','vt-group');
      const toggle=button('folders','ribbon',()=>{
        if(!v){form(null,group);return}
        if(change(gs=>{
          const g=gs.find(g=>g.id===group.id);if(!g)return;
          const id=idOf(v);g.items=g.items.includes(id)?g.items.filter(k=>k!==id):[...g.items,id];
          toggle.setAttribute('aria-pressed',String(g.items.includes(id)));
        }))toggle.focus({preventScroll:true});
      },'vt-row',group.name);
      toggle.style.setProperty('--tab-color',colors[group.color]||colors[0]);
      if(v){toggle.setAttribute('aria-pressed',String(group.items.includes(idOf(v))));toggle.append(icon('check'))}
      row.append(toggle,button('rename','edit',()=>form(v,group),'vt-mini'));
      list.append(row);
    }
    show(tr('folders'),origin,list,button('add','plus',()=>form(v),'vt-row vt-accent'),button('done',null,close,'vt-row vt-done'));
  }
  function decorate(box,likes,redraw){
    repaint=redraw;
    const gs=read()||[];
    if(!gs.some(g=>g.id===current))current='';
    const filters=el('div','vt-filters'),select=el('select','vt-select');
    select.setAttribute('aria-label',tr('folders'));
    select.add(new Option(tr('all')+' · '+likes.length,''));
    for(const g of gs)select.add(new Option(g.name+' · '+likes.filter(v=>g.items.includes(idOf(v))).length,g.id));
    select.value=current;
    const empty=el('p','vt-hint',tr('empty'));
    const rows=[...box.querySelectorAll('.hv')];
    function filter(){
      current=select.value;
      const group=gs.find(g=>g.id===current);
      rows.forEach((row,i)=>row.hidden=!!group&&!group.items.includes(idOf(likes[i])));
      empty.hidden=!group||rows.some(r=>!r.hidden);
    }
    select.onchange=filter;
    filters.append(select,button('folders','more',e=>organize(null,e.currentTarget),'vt-mini'));
    box.querySelector('h4').after(filters,empty);
    rows.forEach((row,i)=>{
      const mark=button('folders','ribbon',e=>organize(likes[i],e.currentTarget),'vt-mini vt-mark');
      const g=gs.find(g=>g.items.includes(idOf(likes[i])));
      if(g){mark.classList.add('vt-filled');mark.style.color=colors[g.color]||colors[0];mark.title=g.name}
      row.append(mark);
    });
    filter();
  }
  addEventListener('storage',e=>{if(e.key===key)repaint()});
  window.verseTools={
    share,decorate,
    saved:v=>notify(tr('saved'),origin=>organize(v,origin)),
    removed(v){
      hide();
      if(read()?.some(g=>g.items.includes(idOf(v))))change(gs=>gs.forEach(g=>g.items=g.items.filter(k=>k!==idOf(v))));
    },
    unavailable:()=>notify(tr('unavailable'))
  };
})();
