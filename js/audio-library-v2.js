/* Premium view: Claude visual assets; real v2 catalog, engine and progress. */
const audioLibrary=(()=>{
 const S={title:['Аудиобиблиотека','Audio library','Ձայնադարան','Audiothek'],back:['Назад','Back','Հետ','Zurück'],close:['Закрыть','Close','Փակել','Schließen'],chapter:['Глава','Chapter','Գլուխ','Kapitel'],homily:['Беседа','Homily','Ճառ','Homilie'],section:['Отдел','Section','Բաժին','Abschnitt'],part:['Часть','Part','Մաս','Teil'],play:['Слушать','Play','Լսել','Abspielen'],pause:['Пауза','Pause','Դադար','Pause'],resume:['Продолжить','Resume','Շարունակել','Fortsetzen'],start:['С начала','From start','Սկզբից','Von Anfang'],history:['История','History','Պատմություն','Verlauf'],clear:['Очистить историю','Clear history','Մաքրել պատմությունը','Verlauf löschen'],previous:['Предыдущая позиция','Previous position','Նախորդ դիրքը','Vorherige Position'],written:['К русскому тексту','Open Russian text','Դեպի ռուսերեն տեքստը','Zum russischen Text'],sleep:['Таймер сна','Sleep timer','Քնի ժամաչափ','Schlaftimer'],off:['Выключен','Off','Անջատված','Aus'],minutes:['мин','min','ր','Min.'],endChapter:['До конца главы','End of chapter','Մինչև գլխի վերջը','Kapitelende'],endUnit:['До конца беседы / отдела','End of unit','Մինչև բաժնի վերջը','Abschnittsende'],endBook:['До конца книги','End of book','Մինչև գրքի վերջը','Buchende'],waiting:['Загрузка…','Loading…','Բեռնվում է…','Laden…'],missingFile:['Прослушивание откроется после подтверждения прав на публикацию.','Playback awaits distribution clearance.','Լսումը հասանելի կլինի իրավունքների հաստատումից հետո։','Wiedergabe nach Freigabe der Rechte.'],missing:['Нет аудио','No audio','Ձայնագրություն չկա','Keine Aufnahme'],partial:['Неполная запись','Partial recording','Մասնակի ձայնագրություն','Unvollständige Aufnahme'],fallback:['Вход с начала раздела, не точная граница главы','Starts at unit, not exact chapter boundary','Բաժնի սկիզբը, ոչ գլխի ճշգրիտ սահմանը','Abschnittsbeginn, keine exakte Kapitelgrenze'],failed:['Не удалось воспроизвести или загрузить','Unable to play or load','Չհաջողվեց բեռնել կամ նվագարկել','Laden oder Wiedergabe fehlgeschlagen'],gesture:['Нажмите ▶ ещё раз','Press ▶ again','Կրկին սեղմեք ▶','Erneut ▶ drücken'],unsupported:['Формат не поддерживается браузером','Format not supported','Ձևաչափը չի աջակցվում','Format nicht unterstützt'],durationMismatch:['Длительность не совпадает с каталогом','Duration differs from catalogue','Տևողությունը չի համապատասխանում','Dauer weicht vom Katalog ab'],sleepDone:['Таймер завершён','Sleep timer ended','Ժամաչափն ավարտվել է','Schlaftimer beendet'],complete:['Прослушивание завершено','Finished','Ավարտված է','Abgeschlossen'],unknown:['Старая позиция не подтверждена; выберите главу','Old position unverified; select a chapter','Հին դիրքը հաստատված չէ. ընտրեք գլուխ','Alte Position ungeprüft; Kapitel wählen'],extra:['Вступления и приложения','Introductions and appendices','Նախաբաններ և հավելվածներ','Einleitungen und Anhänge'],units:['Авторские разделы','Author’s units','Հեղինակային բաժիններ','Autorenabschnitte'],speed:['Скорость','Speed','Արագություն','Tempo'],volume:['Громкость','Volume','Ձայն','Lautstärke'],seek:['Позиция','Position','Դիրք','Position'],prev:['Предыдущая запись','Previous track','Նախորդ ձայնագրություն','Vorherige Aufnahme'],next:['Следующая запись','Next track','Հաջորդ ձայնագրություն','Nächste Aufnahme']};
 Object.assign(S,{collections:['Коллекции','Collections','Հավաքածուներ','Sammlungen'],books:['Книги','Books','Գրքեր','Bücher'],recordings:['записей','recordings','ձայնագրություններ','Aufnahmen'],works:['произведений','works','ստեղծագործություններ','Werke'],group:['коллекций','collections','հավաքածուներ','Sammlungen'],continueListening:['Продолжить слушать','Continue listening','Շարունակել լսել','Weiterhören'],allChapters:['Главы','Chapters','Գլուխներ','Kapitel'],collapse:['Свернуть','Minimize','Փոքրացնել','Minimieren'],theme:['Сменить тему','Switch theme','Փոխել թեման','Design wechseln'],lite:['Облегчённые эффекты','Reduced effects','Թեթև էֆեկտներ','Reduzierte Effekte'],bookScale:['Шкала книги','Book timeline','Գրքի ժամանակագիծ','Buch-Zeitleiste'],chapterScale:['Шкала главы / раздела','Chapter / unit timeline','Գլխի / բաժնի ժամանակագիծ','Kapitel-/Abschnittszeitleiste'],decor:['Декоративная шкала, не анализ звука','Decorative timeline, not audio analysis','Դեկորատիվ ժամանակագիծ','Dekorative Zeitleiste, keine Audioanalyse'],noHistory:['История пока пуста','No listening history yet','Պատմությունը դատարկ է','Noch kein Verlauf'],minus:['Назад на 15 секунд','Back 15 seconds','Հետ 15 վրկ','15 Sekunden zurück'],plus:['Вперёд на 15 секунд','Forward 15 seconds','Առաջ 15 վրկ','15 Sekunden vor'],loading:['Загрузка каталога…','Loading catalogue…','Բեռնվում է…','Katalog wird geladen…']});
 S.remoteMissing=['Запись отсутствует на сервере. Попробуйте позже.','Recording missing on the server. Try again later.','Ձայնագրությունը սերվերում բացակայում է։ Փորձեք ավելի ուշ։','Aufnahme auf dem Server nicht gefunden. Bitte später erneut versuchen.'];
 Object.assign(S,{
  openPlayer:['Открыть плеер','Open player','Բացել նվագարկիչը','Player öffnen'],
  listenChapter:['Слушать главу','Listen to chapter','Լսել գլուխը','Kapitel anhören'],
  readChapter:['Открыть текст главы','Read this chapter','Կարդալ այս գլուխը','Kapitel lesen'],
  fromVerse:['от ст.','from v.','համարից՝','ab Vers'],
  commentary:['толкование','commentary','մեկնություն','Auslegung']
 });
 const sources={
  cassian:['Кассиан','Cassian','Կասիան','Kassian'],
  synodal:['Синодальный перевод','Synodal translation','Սինոդական թարգմանություն','Synodalübersetzung'],
  rbo:['РБО','RBO','ՌԲՕ','RBO'],
  theophylact:['Феофилакт Болгарский','Theophylact of Ohrid','Թեոփիլակտ Բուլղարացի','Theophylakt von Ohrid'],
  chrysostom:['Иоанн Златоуст','John Chrysostom','Հովհան Ոսկեբերան','Johannes Chrysostomus'],
  'andrew-caesarea':['Андрей Кесарийский','Andrew of Caesarea','Անդրեաս Կեսարացի','Andreas von Caesarea']
 };
 const scriptureMode={cassian:'cass',synodal:'syn',rbo:'rbo'};
 let curtainCtl,lang=0,player,voice,host,root,shell,request=0,lastWave='',lastTitle='',currentState=null;
 const t=k=>S[k]?.[lang]||k;
 const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)];
 const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;return x};
 const btn=(cls,text,fn)=>{const x=el('button',cls,text);x.type='button';if(fn)x.onclick=fn;return x};
 const fmt=n=>{n=Math.max(0,Math.floor(n||0));return(n>=3600?Math.floor(n/3600)+':':'')+String(Math.floor(n/60)%60).padStart(2,'0')+':'+String(n%60).padStart(2,'0')};
 const name=(u,d)=>{const n=audioCatalogV2.unitNumber(u),kind={homily:'homily',introductory_homily:'homily',commentary_chapter:'chapter',chapter:'chapter',chapter_part:'chapter',section:'section'}[u.role];return kind&&n!=null?t(kind)+' '+n+(u.part?' · '+t('part')+' '+u.part:''):u.title||d.files[u.spans?.[0]?.fileId]?.title||t('extra')};
 function toast(v){host.hidden=false;const n=$('#toast');n.textContent=v;n.classList.add('on');clearTimeout(toast.timer);toast.timer=setTimeout(()=>{n.classList.remove('on');if(!currentState?.p)host.hidden=true},3000)}
 function pref(k,f){try{return localStorage.getItem('vahe-premium-'+k)??f}catch{return f}}
 function setLanguage(l){const n=Math.max(0,['ru','en','hy','de'].indexOf(l));if(n!==lang){lang=n;if(root){labels();if(currentState)renderPlayer(currentState)}}}
 function labels(){
  for(const [id,key] of Object.entries({prev:'prev',next:'next',rewind:'minus',forward:'plus',handle:'collapse',fold:'collapse',orb:'resume',seek:'seek',pl:'title'})){
   const x=$('#'+id); if(id!=='orb'||!currentState?.p)x.ariaLabel=id==='orb'?t('openPlayer'):t(key);
  }
  $('#curtain').ariaLabel=['Показать плеер','Show player','Ցույց տալ նվագարկիչը','Player zeigen'][lang];
 }
 let seekKey,preview=null,hover=null;
 function aim(fraction){
  const track=$('.track');
  track.classList.toggle('aim',fraction!=null);
  if(fraction!=null)track.style.setProperty('--aim',fraction*100+'%');
  voice?.point(fraction);
 }
 function clock(v){
  const elapsed=preview??v.elapsed;
  updateText('#elapsed',fmt(elapsed));updateText('#remaining','−'+fmt(v.duration-elapsed));
  aim(preview==null?hover:elapsed/Math.max(.01,v.duration));
 }
 let sheetMotion;
 function expand(on,drag=0,automatic=false){
  if(!on&&!shell.classList.contains('expanded'))return;
  if(shell.classList.contains('expanded')===on&&!sheetMotion)return;
  sheetMotion?.cancel();sheetMotion=null;
  const pl=$('#pl');
  const apply=()=>{
   shell.classList.toggle('expanded',on);
   $('.label').setAttribute('aria-expanded',String(on));
   $('.label').tabIndex=on?-1:0;
   hover=preview=null;
   if(currentState?.p)clock(display(currentState));
   voice?.sync();place();if(on)armIdle();
  };
  if(!motion()){apply();if(!automatic&&root.activeElement)(on?$('#handle'):$('.label')).focus({preventScroll:true});return}
  const enter=()=>{
   const offset=innerHeight-pl.getBoundingClientRect().top+8;
   sheetMotion=pl.animate([{transform:'translateY('+offset+'px)',opacity:.4},{transform:'translateY(0)',opacity:1}],{duration:on?470:380,easing:'cubic-bezier(.19,.85,.22,1.04)'});
   sheetMotion.onfinish=()=>{sheetMotion=null};
  };
  const offset=innerHeight-pl.getBoundingClientRect().top+8;
  sheetMotion=pl.animate([{transform:'translateY('+drag+'px)'},{transform:'translateY('+offset+'px)'}],{duration:on?175:Math.max(110,300*(1-drag/offset)),fill:'forwards',easing:'cubic-bezier(.48,0,.77,.4)'});
  sheetMotion.onfinish=()=>{
   sheetMotion.cancel();sheetMotion=null;apply();enter();
   if(!automatic&&root.activeElement)(on?$('#handle'):$('.label')).focus({preventScroll:true});
  };
 }
 function morph(on){
  const pl=$('#pl'),orb=$('#orb');
  if(!motion()||host.hidden||pl.hidden)return;
  const w=pl.offsetWidth,h=pl.offsetHeight;
  const clip=(width,height)=>'inset('+(h-height)+'px '+((w-width)/2)+'px 0px round '+(height/2)+'px)';
  const frames=[
   {clipPath:clip(w,h),borderRadius:'32px',offset:0},
   {clipPath:clip(w*.78,h*.89),borderRadius:'42px',offset:.34},
   {clipPath:clip(106,49),borderRadius:'48px',offset:.72},
   {clipPath:clip(51,56),borderRadius:'50px',offset:.91},
   {clipPath:clip(54,54),borderRadius:'50px',offset:1}
  ];
  const timing={duration:620,direction:on?'normal':'reverse',easing:'cubic-bezier(.35,.04,.24,1)'};
  $('.glint').animate([{transform:'translateX(-70%)',opacity:0},{opacity:.82,offset:.5},{transform:'translateX(35%)',opacity:0}],timing);
  pl.animate(frames.map(f=>({...f,visibility:'visible',opacity:1,transform:'none'})),timing);
  for(const part of [$('.row'),$('.track')])part.animate([{opacity:1},{opacity:0,offset:.42},{opacity:0}],timing);
  orb.animate([{opacity:0,transform:'scale(.55)'},{opacity:0,transform:'scale(.65)',offset:.54},{opacity:1,transform:'scale(1.08)',offset:.88},{opacity:1,transform:'scale(1)'}].map(f=>({...f,visibility:'visible'})),timing);
 }
 function bindOrb(){
  const orb=$('#orb');
  bindOrbVisibility(orb);
  let press=null,block=false,frame=0,time=0;
  let x=0,y=0,vx=0,vy=0,targetX=0,targetY=0;
  function spring(now){
   frame=0;
   const dt=Math.min(.032,(now-time)/1000||.016);time=now;
   const held=press?.active;
   const k=held?250:150,d=held?18:10;
   for(let t=dt;t>0;t-=.005){
    const step=Math.min(.005,t);
    vx+=((targetX-x)*k-vx*d)*step;vy+=((targetY-y)*k-vy*d)*step;
    x+=vx*step;y+=vy*step;
   }
   const speed=Math.hypot(vx,vy);
   const stretch=motion()?Math.min(.36,speed/5200):0;
   const ar=held&&motion()?Math.max(0,Math.min(1,(targetY-6)/22)):0;
   if(held&&targetY>=28&&!press.armed){press.armed=true;shell.classList.add('zone-armed');try{navigator.vibrate?.(8)}catch{}}else if(held&&targetY<18){press.armed=false;shell.classList.remove('zone-armed')}
   const angle=Math.atan2(vy,vx);
   orb.style.translate=x+'px '+y+'px';
   orb.style.transform='scale('+(1+ar*.16)+','+(1-ar*.24)+') rotate('+angle+'rad) scale('+(1+stretch)+','+(1-stretch*.68)+') rotate('+(-angle)+'rad)';
   if(Math.hypot(targetX-x,targetY-y)>.08||speed>.6)frame=requestAnimationFrame(spring);
   else if(!held){x=y=vx=vy=0;orb.style.translate=orb.style.transform='';orb.classList.remove('moving')}
  }
  // Symmetric drag pad centred on the orb's home: ~400px wide, ~250px tall, down to the screen edge.
  const soft=(v,lo,hi)=>v<lo?lo-Math.min(22,(lo-v)*.25):v>hi?hi+Math.min(22,(v-hi)*.25):v;
  function pad(){const w=Math.min(400,innerWidth-24),h=Math.min(250,innerHeight*.5);return{w,h,l:press.cx-w/2,t:innerHeight-h}}
  function showZone(){
   const z=pad(),e=$('#zone');
   e.style.cssText='left:'+z.l+'px;top:'+z.t+'px;width:'+z.w+'px;height:'+z.h+'px';
   shell.classList.add('zone-on');
  }
  function aim(){
   const z=pad(),r=27;
   targetX=soft(press.x,z.l+r,z.l+z.w-r)-press.cx;
   targetY=soft(press.y,z.t+r,innerHeight-8)-press.cy;
  }
  function pickUp(){
   if(!press||press.active)return;
   clearTimeout(press.timer);clearTimeout(curTimer);
   press.active=true;orb.classList.add('moving','dragging');
   showZone();aim();chase();
  }
  // Orb -> curtain. sx/sy: where the orb currently is, relative to its home.
  function melt(sx,sy){
   cancelAnimationFrame(frame);frame=0;x=y=vx=vy=targetX=targetY=0;
   orb.style.translate=orb.style.transform='';orb.classList.remove('moving','dragging');
   setCurtain(true);
   if(!motion())return;
   orb.animate([
    {translate:sx+'px '+sy+'px',scale:sy?'1.5':'1',transform:'scale(1.12,.72)',opacity:1,offset:0},
    {translate:'0px 20px',scale:'1',transform:'scale(1.55,.28)',opacity:1,offset:.6},
    {translate:'0px 24px',scale:'1',transform:'scale(2.2,.08)',opacity:0,offset:1}
   ].map(f=>({...f,visibility:'visible',transformOrigin:'50% 100%'})),{duration:430,easing:'cubic-bezier(.45,0,.2,1)'});
  }
  function emerge(){
   if(!motion())return;
   orb.animate([
    {transform:'translateY(26px) scale(2.1,.08)',opacity:0,offset:0},
    {transform:'translateY(0) scale(.78,1.3)',opacity:1,offset:.5},
    {transform:'translateY(-5px) scale(1.12,.9)',offset:.72},
    {transform:'translateY(0) scale(.97,1.03)',offset:.88},
    {transform:'none',opacity:1,offset:1}
   ].map(f=>({...f,visibility:'visible',transformOrigin:'50% 100%'})),{duration:600,easing:'cubic-bezier(.2,.8,.25,1)'});
  }
  let curTimer=0;
  const folded=()=>shell.classList.contains('folded');
  const isCurtain=()=>shell.classList.contains('curtain');
  function arm(){
   clearTimeout(curTimer);
   if(!folded()||isCurtain())return;
   curTimer=setTimeout(()=>{if(press?.active||!folded()||isCurtain())return arm();setCurtain(true);melt(0,0)},30000);
  }
  function setCurtain(on){
   if(on===isCurtain())return;
   if(on&&!folded())return;
   clearTimeout(curTimer);
   const focus=root.activeElement;
   shell.classList.toggle('curtain',on);
   orb.inert=on;$('#curtain').inert=!on;
   if(focus)(on?$('#curtain'):orb).focus({preventScroll:true});
   if(!on){emerge();arm()}
   place();
  }
  // Called by fold(): a fresh orb always restarts from the orb state.
  function sync(){
   clearTimeout(curTimer);shell.classList.remove('curtain');
   $('#curtain').inert=true;orb.inert=!folded();arm();
  }
  curtainCtl={arm,sync,isCurtain};
  const cur=$('#curtain');let cy0=null;
  cur.onclick=()=>setCurtain(false);
  cur.onpointerdown=e=>{cy0=e.clientY};
  cur.onpointermove=e=>{if(cy0!=null&&cy0-e.clientY>12){cy0=null;setCurtain(false)}};
  cur.onpointerup=cur.onpointercancel=()=>{cy0=null};
  function chase(){
   if(!motion()){x=targetX;y=targetY;orb.style.translate=x+'px '+y+'px';if(!press){orb.style.translate='';orb.classList.remove('moving')}return}
   if(!frame){time=performance.now();frame=requestAnimationFrame(spring)}
  }
  function move(e){
   if(!press||press.id!==e.pointerId)return;
   press.x=e.clientX;press.y=e.clientY;
   if(!press.active){if(Math.hypot(press.x-press.sx,press.y-press.sy)>7)pickUp();else return}
   aim();chase();
  }
  function finish(e){
   if(!press||(e.pointerId!=null&&e.pointerId!==press.id))return;
   shell.classList.remove('zone-on','zone-armed');
   clearTimeout(press.timer);block=press.active;const armed=press.active&&press.armed;press=null;
   orb.classList.remove('dragging');
   if(armed){melt(x,y);return}
   if(block){targetX=targetY=0;chase();curtainCtl.arm()}
  }
  orb.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||press)return;
   block=false;
   const r=orb.getBoundingClientRect();
   press={id:e.pointerId,cx:r.left+r.width/2-x,cy:r.top+r.height/2-y,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY};
   orb.setPointerCapture(e.pointerId);
   press.timer=setTimeout(pickUp,210);
  };  orb.onpointermove=move;
  orb.onpointerup=orb.onpointercancel=orb.onlostpointercapture=finish;
  orb.oncontextmenu=e=>e.preventDefault();
  window.addEventListener('blur',finish);
  window.addEventListener('resize',finish);
  orb.onclick=e=>{if(!block||!e.detail)fold(false);block=false};
 }
 function listenIcon(button,chapter=false){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
  svg.innerHTML=chapter
   ? '<path fill="currentColor" stroke="none" d="M4.8 4.6a1.15 1.15 0 0 1 1.75-.99l11 7.36a1.22 1.22 0 0 1 0 2.06l-11 7.36a1.15 1.15 0 0 1-1.75-.99z"/><path d="M17.6 8a6 6 0 0 1 0 8m2-10.3a9.3 9.3 0 0 1 0 12.6" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" opacity=".68"/>'
   : '<path fill="currentColor" stroke="none" d="M6 4.6a1.25 1.25 0 0 1 1.88-1.08l12 7.4a1.26 1.26 0 0 1 0 2.16l-12 7.4A1.25 1.25 0 0 1 6 19.4z"/>';
  button.replaceChildren(svg);
  if(!chapter&&(!button.classList.contains('com-group-listen')||button.classList.contains('single'))){
   button.append(el('span',null,['Слушать','Listen','Լսել','Anhören'][lang]));
  }
 }
 function bindSheet(){
  const handle=$('#handle'),seek=$('#seek');
  $('.label').onclick=()=>expand(true);
  $('#openChapter').onclick=openPlayingChapter;
  let suppress=false;handle.onclick=e=>{if(!suppress||!e.detail)expand(false);suppress=false};
  root.addEventListener('keydown',e=>{
   // In the commentary panel, its own left/right shortcuts must not also
   // turn the page when an arrow key is adjusting the playback position.
   if(e.target===seek&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))e.stopPropagation();
   if(e.key==='Escape'&&shell.classList.contains('expanded')){e.stopPropagation();handle.click()}
  });
  let start=null;
  handle.onpointerdown=e=>{suppress=false;start=e.clientY;handle.setPointerCapture(e.pointerId)};
  handle.onpointermove=e=>{
   if(start!==null&&motion())$('#pl').style.transform='translateY('+Math.max(0,Math.min(innerHeight,e.clientY-start))+'px)';
  };
  handle.onpointerup=handle.onpointercancel=e=>{
   $('#pl').style.transform='';
   if(e.type==='pointerup'&&start!==null&&e.clientY-start>20){suppress=true;expand(false,e.clientY-start)}
   start=null;
  };

  seek.onpointermove=e=>{
   if(!currentState?.p||e.pointerType==='touch'||holding)return;
   const r=seek.getBoundingClientRect();hover=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));aim(hover);
  };
  seek.onpointerleave=()=>{hover=null;if(currentState?.p)clock(display(currentState))};
  seek.oninput=()=>{
   if(!currentState?.p)return;
   hover=null;preview=Number(seek.value);
   const v=display(currentState);clock(v);
   seek.setAttribute('aria-valuetext',fmt(preview)+' / '+fmt(v.duration));
   $('#pl').style.setProperty('--f',preview/Math.max(.01,v.duration));
  };
  seek.onchange=()=>{
   const offset=Number(seek.value);preview=hover=null;aim(null);
   if(currentState?.p)seekVisible(display(currentState).start+offset);
  };
  seek.onpointercancel=()=>{preview=hover=null;if(currentState?.p)renderPlayer(currentState)};
 }
 let idle,holding=false;
 function armIdle(){
  clearTimeout(idle);
  if(!holding&&!host.hidden&&!shell.classList.contains('folded'))
   idle=setTimeout(()=>{
    if(shell.classList.contains('expanded')){
     expand(false,0,true);clearTimeout(idle);
     idle=setTimeout(()=>fold(true),1500);
    }else fold(true);
   },20000);
 }
 function fold(on){
  const hadFocus=root.activeElement;if(on)expand(false);
  const change=on!==shell.classList.contains('folded');
  if(change)morph(on);
  shell.classList.toggle('folded',on);
  $('#pl').inert=on;
  $('#orb').inert=!on||!!curtainCtl?.isCurtain();
  if(change)curtainCtl?.sync();
  if(hadFocus)(on?$('#orb'):$('#mplay')).focus({preventScroll:true});
  voice?.sync();place();armIdle();
 }
 function place(){
  if(host.hidden||!host.offsetWidth)return;
  const compact=shell.classList.contains('folded');
  const panel=document.querySelector('#brCommentary.open');
  host.classList.toggle('panel',!!panel);
  host.style.setProperty('--panel-width',panel?panel.offsetWidth+'px':'100%');
  const rect=shell.getBoundingClientRect();
  const center=rect.left+rect.width/2;
  let bottom=compact?18:12;
  for(const id of panel?['brComTop','brComPrev','brComNext']:[compact?'dt':'dock','brRt','fold','lamp','lang']){
   const e=document.getElementById(id);
   if(!e||!e.offsetWidth||getComputedStyle(e).visibility==='hidden')continue;
   const r=e.getBoundingClientRect();
   if((panel||r.top>innerHeight*.55)&&r.top<innerHeight&&(panel||r.right>(compact?center-58:rect.left-10)&&r.left<(compact?center+58:rect.right+10)))
    bottom=Math.max(bottom,Math.ceil(innerHeight-r.top)+10);
  }
  host.style.setProperty('--lift',bottom+'px');
  const lift=innerHeight-host.getBoundingClientRect().bottom;
  document.documentElement.style.setProperty('--listen-gap',(lift+(compact?(shell.classList.contains('curtain')?$('#curtain').offsetHeight+6:$('#orb').offsetHeight+18):$('#pl').offsetHeight+16))+'px');
 }
 function init(){
  if(player)return;
  host=el('div');host.id='vahePremiumHost';host.hidden=true;
  root=host.attachShadow({mode:'open'});root.innerHTML=vahePremiumTemplate;
  shell=$('.shell');document.body.append(host);
  const syncSite=()=>{
   shell.classList.toggle('light',['warm-parchment','ice'].includes(document.documentElement.dataset.theme));
   shell.classList.toggle('lite',document.documentElement.classList.contains('lite')||pref('lite','0')==='1');
   voice?.sync();
  };
  syncSite();labels();$('#orb').inert=true;$('#curtain').inert=true;
  new MutationObserver(syncSite).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','class']});
  const resize=new ResizeObserver(place);
  for(const x of document.querySelectorAll('#dock,#dt,#brComTop,.br-com-foot,#brCommentary,#brRt,#vahePremiumHost'))resize.observe(x);
  new MutationObserver(place).observe(document.body,{attributes:true,attributeFilter:['class']});
  window.addEventListener('resize',place);
  const panel=document.getElementById('brCommentary');
  if(panel)new MutationObserver(place).observe(panel,{attributes:true,attributeFilter:['class']});
  $('#fold').onclick=()=>fold(true);
  bindOrb();
  for(const [id,seconds] of [['rewind',-15],['forward',15]]){
   $('#'+id).onclick=()=>{const s=player.snapshot();if(s.p)seekVisible(s.p.globalSec+seconds)};
  }
  $('#mplay').onclick=()=>player.toggle();
  $('#prev').onclick=()=>player.skip(-1);
  $('#next').onclick=()=>player.skip(1);
  root.addEventListener('pointerdown',()=>{holding=true;clearTimeout(idle)});
  for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,()=>{
   if(holding){holding=false;armIdle()}
  });
  for(const event of ['pointermove','keydown','focusin','input','click'])root.addEventListener(event,armIdle);
  bindSheet();
  voice=createVoiceWave(shell,$('.voice'),$('#voice-bars'));
  player=createAudioPlayerV2(renderPlayer,audioPremiumRanges,voice);
  const restoreRequest=request;
  audioProgress.migrateLegacy().catch(()=>{}).then(async legacy=>{
   const mainId=audioProgress.get().last;
   const id=mainId||legacy?.workId;
   if(!id||request!==restoreRequest||player.snapshot().d)return;
   const work=await audioCatalogV2.get(id);
   const d=!mainId&&legacy?.unitId?audioCatalogV2.extraDetail(work,legacy.unitId):work;
   const p=d&&audioProgress.resolve(d);
   if(p&&!p.unknown&&d.files[p.fileId]?.available&&request===restoreRequest&&!player.snapshot().d)await player.select(d,p,{auto:false,checkpoint:false});
  }).catch(()=>{});
 }
 // A read-only tap keeps the native media element in charge of audible playback.
 function createVoiceWave(shell,svg,path){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let audio,stream,source,analyser,bins,playing=false,frame=0,last=0;
  let width=0,levels=[],rest=[];
  const enabled=()=>!reduced.matches&&!shell.classList.contains('lite');
  const visible=()=>!document.hidden&&!host.hidden;
  function prepare(media,node,c){
 if(!node||source)return;audio=c;source=node;analyser=c.createAnalyser();analyser.fftSize=1024;analyser.smoothingTimeConstant=.48;bins=new Uint8Array(analyser.frequencyBinCount);node.connect(analyser);sync()
 }
 const orb=$('#orb');
 const samples=new Float32Array(1024);
 let pulse=0,reference=.1;
 function meter(live,dt){
  let target=0;
  if(live){
   analyser.getFloatTimeDomainData(samples);
   let power=0;
   for(const sample of samples)power+=sample*sample;
   const rms=Math.sqrt(power/samples.length);
   // Adapt to the narrator's level, keeping quiet gaps still.
   reference=Math.max(.035,rms,reference*Math.exp(-dt/2100));
   target=Math.min(1,Math.max(0,(rms-.005)/reference))**.8;
  }
  pulse+=(target-pulse)*(1-Math.exp(-dt/(target>pulse?36:165)));
  if(pulse<.002)pulse=0;
  orb.style.setProperty('--pulse',pulse.toFixed(3));
 }
 let focus=null;
 function point(value){
  if(focus===value)return;
  focus=value;
  if(!enabled()){levels=rest.map((h,i)=>targetHeight(i,0));draw();return}
  if(!frame&&visible())frame=requestAnimationFrame(tick);
 }
 function targetHeight(i,energy){
  const gap=focus==null?Infinity:Math.abs(i+.5-focus*levels.length);
  const near=Math.max(0,1-gap/5);
  const base=rest[i]+(8.4-rest[i])*energy;
  return base+(8.6-base)*near;
 }
 function draw(){
   const pitch=width/levels.length,mid=svg.clientHeight/2;
   const lines=levels.map((height,i)=>{
    const x=((i+.5)*pitch).toFixed(1);height*=mid/10;
    return 'M'+x+' '+(mid-height).toFixed(1)+'V'+(mid+height).toFixed(1);
   });
   path.setAttribute('d',lines.join(''));
  }
  function resize(){
   width=svg.clientWidth;
   if(!width)return;
   const count=Math.max(1,Math.floor(width/(shell.classList.contains('expanded')?8:5)));
   rest=Array.from({length:count},(_,i)=>.55+1.5*Math.abs(Math.sin(i*1.77)*Math.cos(i*.21)));
   levels=rest.slice();draw();sync();
  }
  function tick(now){
   frame=0;
   if(!visible()||!enabled()||!width)return;

   const dt=Math.min(250,now-last);
   last=now;
   const live=playing&&source&&audio.state==='running';
   if(shell.classList.contains('folded')){
    meter(live,dt);
    if(live||pulse)frame=requestAnimationFrame(tick);
    return;
   }
   if(live)analyser.getByteFrequencyData(bins);
   let settling=false;
   for(let i=0;i<levels.length;i++){
    // Repeat mirrored speech bands across the strip to keep the voice legible on wide screens.
    const band=Math.abs(1-(i%48)/24);
    const index=Math.round(2*Math.pow(48,band));
    const energy=live?Math.max(0,(bins[index]-50)/205):0;
    const target=targetHeight(i,energy);
    const tau=target>levels[i]?30:115;
    levels[i]+=(target-levels[i])*(1-Math.exp(-dt/tau));
    if(Math.abs(levels[i]-target)>.025)settling=true;
   }
   draw();
   if(live||settling)frame=requestAnimationFrame(tick);
  }
  function sync(){
   if(frame)cancelAnimationFrame(frame);
   frame=0;
   if(!shell.classList.contains('folded')||!enabled()){pulse=0;orb.style.removeProperty('--pulse')}
   if(!visible()||!enabled()||!source){levels=rest.slice();draw();return}
   if(playing||pulse||levels.some((value,i)=>value!==rest[i]))frame=requestAnimationFrame(tick);
  }
  function setPlaying(on){
   if(playing===on)return;
   playing=on;sync();
  }
  function resetProgress(){
   const fill=svg.querySelector('.heard-bars');
   fill.getAnimations().forEach(animation=>animation.cancel());
   fill.style.transition='none';
   requestAnimationFrame(()=>requestAnimationFrame(()=>fill.style.removeProperty('transition')));
  }
  new ResizeObserver(resize).observe(svg);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
  return {prepare,setPlaying,sync,resetProgress,point};
 }
  const motion=()=>!shell.classList.contains('lite')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 function enter(el){if(motion())el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'})}
 function titles(){
  if(!lastTitle||!motion())return;
  for(const node of $$('#mt,#ms')){
   if(!node.offsetWidth)continue;
   const old=node.cloneNode(true);old.removeAttribute('id');old.setAttribute('aria-hidden','true');const r=node.getBoundingClientRect(),parent=node.parentNode;
   old.style.cssText='position:absolute;pointer-events:none;margin:0;width:'+r.width+'px;top:'+node.offsetTop+'px;left:'+node.offsetLeft+'px;font:'+getComputedStyle(node).font+';color:'+getComputedStyle(node).color;
   parent.append(old);old.animate([{opacity:1},{opacity:0,transform:'translateY(-6px)'}],220).onfinish=()=>old.remove();enter(node)
  }
 }
 function display(s){return audioPremiumRanges.view(s.d,s.p,false,s.context)}
 function seekVisible(globalSec){
  const s=player.snapshot();
  if(s.p)player.seek(audioPremiumRanges.seekWithin(s.d,display(s),globalSec));
 }
 function updateText(selector,value){
  const node=$(selector);
  if(node.textContent!==value)node.textContent=value;
 }
 // Only offer a chapter the current recording can identify. A homily can span
 // several chapters, and an approximate catalogue entry is not a chapter clock.
 function readerTarget(s,v){
  const api=window.__planAPI;
  if(!api||s.d.extra)return null;
  let chapter=v.chapter?.exact?v.chapter.chapter:null;
  if(chapter==null&&v.unit&&!v.chapter?.fallbackReason){
   const linked=s.d.work.chapters.filter(c=>c.links.some(l=>l.unitId===v.unit.id&&l.access!=='unavailable'));
   if(linked.length===1)chapter=linked[0].number;
  }
  if(chapter==null)return null;
  const book=s.d.work.bookKey,mode=scriptureMode[s.d.work.collectionKey];
  // Prefer the recording's edition if it belongs to the current UI language.
  // Otherwise keep the reader's translation; never change the language silently.
  const selected=api.localModes().includes(mode)?mode:api.mode();
  return api.books(selected).some(b=>b.k===book&&chapter<=b.n)?{book,chapter,mode:selected}:null;
 }
 function openPlayingChapter(){
  const s=player.snapshot(),target=s.p&&readerTarget(s,display(s));
  if(!target)return;
  document.querySelector('#brCommentary.open #brComClose')?.click();
  window.__planAPI.go(target.book,target.chapter,target.mode);
  expand(false,0,true);
  requestAnimationFrame(()=>{
   const heading=document.getElementById('brChapterTitle');
   if(heading){
    heading.tabIndex=-1;heading.focus({preventScroll:true});
    heading.scrollIntoView({block:'start',behavior:motion()?'smooth':'instant'});
   }
  });
 }
 function renderPlayer(s){
  currentState=s;
  const has=!!s.d&&!!s.p,first=host.hidden&&has;
  $('#pl').hidden=host.hidden=!has;
  document.documentElement.classList.toggle('library-playing',s.playing);
  shell.toggleAttribute('data-play',s.playing);
  voice.setPlaying(s.playing&&!s.status);
  if(!has){clearTimeout(idle);document.documentElement.style.removeProperty('--listen-gap');return}
  if(first)fold(!s.desired);
  const {d,p}=s,v=display(s),q=d.work,chapter=v.chapter?.chapter,unit=v.unit?.u;
  const tag=chapter?t('chapter')+' '+chapter:unit?name(unit,d):t('bookScale');
  const cue=s.context?.verseCues?.findLast(c=>c.at<=p.globalSec+.015);
  const positionTag=cue?t('chapter')+' '+s.context.chapter+' · '+t('fromVerse')+' '+cue.label:tag;
  const titleKey=[q.id,lang,positionTag,v.duration,window.__planAPI?.mode()].join('|');
  if(titleKey!==lastTitle){
   titles();lastTitle=titleKey;
   const book=window.__bookNames?.()[q.bookKey]||q.title;
   const source=sources[q.collectionKey]?.[lang]||q.collectionKey;
   const fullSource=sources[q.collectionKey]&&!scriptureMode[q.collectionKey]?source+' · '+t('commentary'):source;
   const summary=fullSource+' · '+book+' · '+positionTag;
   updateText('#mt',book);
   $('#mt').title=q.title;
   updateText('#msource',fullSource);
   updateText('#orbCaption',source+' · '+(chapter?book+' '+chapter:tag));
   $('.label').ariaLabel=summary;
   $('#orb').title=$('#orb').ariaLabel=t('openPlayer')+' · '+summary;
   const target=readerTarget(s,v),action=$('#openChapter');
   action.hidden=!target;
   if(target){action.textContent=t('readChapter');action.ariaLabel=t('readChapter')+': '+book+' '+target.chapter}
  }
  const play=$('#mplay');
  play.dataset.icon=s.desired?'pause':'play';
  play.ariaLabel=t(play.dataset.icon);
  const key=q.id+'|'+v.start+'|'+v.end;
  if(key!==lastWave){lastWave=key;voice.resetProgress();
   if(motion())$('.voice').animate([{opacity:.35,transform:'translateY(3px)'},{opacity:1,transform:'none'}],240)
  }
  const error=['failed','remoteMissing','unsupported','durationMismatch','gesture','missingFile'].includes(s.status);
  updateText('#ms',error?t(s.status):positionTag+' · '+fmt(v.elapsed)+' / '+fmt(v.duration));
  if(key!==seekKey){seekKey=key;preview=hover=null}
  clock(v);if(preview!==null)return;
  $('#pl').style.setProperty('--f',v.duration?v.elapsed/v.duration:0);
  const seek=$('#seek');seek.max=v.duration;
  seek.value=v.elapsed;
  seek.setAttribute('aria-valuetext',fmt(v.elapsed)+' / '+fmt(v.duration));
 }
 async function activate(id,resolve,opts={},unitId=null){const n=++request;try{const work=await audioCatalogV2.get(id);if(n!==request)return;const d=unitId?audioCatalogV2.extraDetail(work,unitId):work;const target=d&&resolve(d);if(!target){toast(t('missing'));return}if(!d.files[target.fileId]?.available){toast(t("missingFile"));return}fold(false);await player.select(d,target,opts);}catch{toast(t('failed'))}}
 async function activateUnit(d,u){const p=audioV2Core.unitEntry(d.work,d.tl,u.id);if(p)return activate(d.work.id,()=>p,{context:{unitId:u.id}});if(u.spans?.length)return activate(d.work.id,extra=>{const saved=audioProgress.resolve(extra);return saved&&!saved.unknown?saved:extra.tl.at(0)},{},u.id)}
 function inline(node,action,kind){
  if(!node)return;
  node.querySelector('.listen-inline')?.remove();
  const chapter=kind==='chapter',source=node.querySelector('.br-src-l');
  const b=btn(chapter?'listen-inline chapter-listen':'listen-inline','',action);
  listenIcon(b,chapter);
  if(chapter){
   const heading=document.getElementById('brChapterTitle')?.textContent.trim();
   b.title=b.ariaLabel=[t('listenChapter'),heading,source?.textContent.trim()].filter(Boolean).join(' · ');
  }else b.ariaLabel=t('play');
  if(chapter&&source)source.after(b);else node.append(b);
  return b;
 }
 function link(node,collection,key,n,kind,mode){
  let b,pending;
  const run=async()=>{
   if(!collection)return;
   const token=++request;
   if(kind==='chapter'){pending=token;b.setAttribute('aria-busy','true')}
   try{
    const work=await audioCatalogV2.find(collection,key);
    if(token!==request||!b.isConnected)return;
    if(!work){toast(t('missing'));return}
    const d=await audioCatalogV2.get(work.id);
    if(token!==request||!b.isConnected)return;
    if(!Object.values(d.files).some(f=>f.available)){toast(t('missingFile'));return}if(mode==='unit'){
     const unit=audioCatalogV2.unitFor(d.work,n);
     if(unit)await activateUnit(d,unit);
     else{toast(t('missing'))}
     return;
    }
    const e=audioV2Core.chapterEntry(d.work,d.tl,n);
    if(!e.position){toast(t('missing'));return}
    fold(false);
    labels();
    await player.select(d,e.position,{context:{chapter:n,fallback:!!e.fallbackReason,entryGlobal:e.position.globalSec}});
   }catch{
    if(token===request&&b.isConnected){toast(t('failed'))}
   }finally{
    if(pending===token)b.removeAttribute('aria-busy');
   }
  };
  b=inline(node,run,kind);
  if(b&&kind==='commentary'&&collection){
   audioCatalogV2.find(collection,key).then(work=>{
    if(!work&&b.isConnected)b.remove();
   }).catch(()=>{}); // A failed lookup can be retried with the button.
  }
 }
 function chapter(node,locale,mode,key,n){setLanguage(locale);init();const c={cass:'cassian',syn:'synodal',rbo:'rbo'}[mode];if(c)link(node,c,key,n,'chapter')}
 async function verseGroups(body,key,chapter,selected=null){
  const single=selected!=null;
  const sections=Array.from(body.querySelectorAll(single?'.com-auth':'.com-v[data-v]'));
  if(!sections.length)return;
  try{
   const [work,groups]=await Promise.all([audioCatalogV2.find('theophylact',key),audioCatalogV2.groups()]);
   const entries=work&&groups[work.id]?.[chapter];
   if(!entries||!sections.some(section=>section.isConnected&&body.contains(section)))return;
   const detail=await audioCatalogV2.get(work.id);
   const entry=audioV2Core.chapterEntry(detail.work,detail.tl,chapter);
   if(!entry.position)return;
   const ranges=new Map();
   for(const [verse,row] of Object.entries(entries)){
    if(!Array.isArray(row))continue;
    const id=JSON.stringify(row);
    const range=ranges.get(id)||[];
    range.push(Number(verse));
    ranges.set(id,range);
   }
   const verseCues=[];
   for(const [key,verses] of ranges){
    const [fileId,seconds,revisionId]=JSON.parse(key);
    const file=detail.files[fileId];
    const cue=detail.tl.global(fileId,seconds);
    if(!cue||!file?.available||file.revision.id!==revisionId||
       seconds>=detail.tl.spans[cue.queueIndex].endSec)continue;
    verses.sort((a,b)=>a-b);
    const consecutive=verses.every((v,i)=>v===verses[0]+i);
    const label=consecutive&&verses.length>1?verses[0]+'–'+verses.at(-1):String(verses[0]);
    verseCues.push({at:cue.globalSec,label});
   }
   verseCues.sort((a,b)=>a.at-b.at);
   const rendered=new Set();
   for(const section of sections){
    if(!section.isConnected||!body.contains(section))continue;
    const row=entries[single?selected:section.dataset.v];
    if(!Array.isArray(row))continue;
    const [fileId,seconds,revisionId]=row;
    const file=detail.files[fileId];
    if(!file?.available||file.revision.id!==revisionId)continue;
    const position=detail.tl.global(fileId,seconds);
    if(!position||seconds>=detail.tl.spans[position.queueIndex].endSec)continue;
    const verse=single?body.querySelector('.com-q b'):section.querySelector('.com-vn');
    const id=JSON.stringify(row);
    if(!verse||rendered.has(id)||section.querySelector('.com-group-listen'))continue;
    const range=ranges.get(id);
    const label=range.length>1?range[0]+'–'+range.at(-1):verse.textContent.trim();
    const button=btn('listen-inline com-group-listen','',()=>{
     request++;
     fold(false);
     labels();
     player.select(detail,position,{context:{chapter,verseCues,fallback:false,entryGlobal:position.globalSec}});
    });
    if(single)button.classList.add('single');listenIcon(button);button.ariaLabel='Слушать толкование · '+label;
    if(single)section.append(button);
    else verse.after(button);
    rendered.add(id);
   }
  }catch{} // Chapter playback remains available if the additional index cannot load.
 }
 function commentary(body,locale,collection,key,n,v,mode){
  setLanguage(locale);
  init();
  const grouped=locale==='ru'&&collection==='theophylact'&&!mode;
  if(!grouped||v==null)link(body.querySelector('.com-auth'),collection,key,n,'commentary',mode);
  if(grouped&&v!==0)verseGroups(body,key,n,v);
 }
 return {chapter,commentary};
})();
