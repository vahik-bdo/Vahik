/* Premium view: Claude visual assets; real v2 catalog, engine and progress. */
const audioLibrary=(()=>{
 const S={title:['Аудиобиблиотека','Audio library','Ձայնադարան','Audiothek'],back:['Назад','Back','Հետ','Zurück'],close:['Закрыть','Close','Փակել','Schließen'],chapter:['Глава','Chapter','Գլուխ','Kapitel'],homily:['Беседа','Homily','Ճառ','Homilie'],section:['Отдел','Section','Բաժին','Abschnitt'],part:['Часть','Part','Մաս','Teil'],play:['Слушать','Play','Լսել','Abspielen'],pause:['Пауза','Pause','Դադար','Pause'],resume:['Продолжить','Resume','Շարունակել','Fortsetzen'],start:['С начала','From start','Սկզբից','Von Anfang'],history:['История','History','Պատմություն','Verlauf'],clear:['Очистить историю','Clear history','Մաքրել պատմությունը','Verlauf löschen'],previous:['Предыдущая позиция','Previous position','Նախորդ դիրքը','Vorherige Position'],written:['К русскому тексту','Open Russian text','Դեպի ռուսերեն տեքստը','Zum russischen Text'],sleep:['Таймер сна','Sleep timer','Քնի ժամաչափ','Schlaftimer'],off:['Выключен','Off','Անջատված','Aus'],minutes:['мин','min','ր','Min.'],endChapter:['До конца главы','End of chapter','Մինչև գլխի վերջը','Kapitelende'],endUnit:['До конца беседы / отдела','End of unit','Մինչև բաժնի վերջը','Abschnittsende'],endBook:['До конца книги','End of book','Մինչև գրքի վերջը','Buchende'],waiting:['Загрузка…','Loading…','Բեռնվում է…','Laden…'],missingFile:['Прослушивание откроется после подтверждения прав на публикацию.','Playback awaits distribution clearance.','Լսումը հասանելի կլինի իրավունքների հաստատումից հետո։','Wiedergabe nach Freigabe der Rechte.'],missing:['Нет аудио','No audio','Ձայնագրություն չկա','Keine Aufnahme'],partial:['Неполная запись','Partial recording','Մասնակի ձայնագրություն','Unvollständige Aufnahme'],fallback:['Вход с начала раздела, не точная граница главы','Starts at unit, not exact chapter boundary','Բաժնի սկիզբը, ոչ գլխի ճշգրիտ սահմանը','Abschnittsbeginn, keine exakte Kapitelgrenze'],failed:['Не удалось воспроизвести или загрузить','Unable to play or load','Չհաջողվեց բեռնել կամ նվագարկել','Laden oder Wiedergabe fehlgeschlagen'],gesture:['Нажмите ▶ ещё раз','Press ▶ again','Կրկին սեղմեք ▶','Erneut ▶ drücken'],unsupported:['Формат не поддерживается браузером','Format not supported','Ձևաչափը չի աջակցվում','Format nicht unterstützt'],durationMismatch:['Длительность не совпадает с каталогом','Duration differs from catalogue','Տևողությունը չի համապատասխանում','Dauer weicht vom Katalog ab'],sleepDone:['Таймер завершён','Sleep timer ended','Ժամաչափն ավարտվել է','Schlaftimer beendet'],complete:['Прослушивание завершено','Finished','Ավարտված է','Abgeschlossen'],unknown:['Старая позиция не подтверждена; выберите главу','Old position unverified; select a chapter','Հին դիրքը հաստատված չէ. ընտրեք գլուխ','Alte Position ungeprüft; Kapitel wählen'],extra:['Вступления и приложения','Introductions and appendices','Նախաբաններ և հավելվածներ','Einleitungen und Anhänge'],units:['Авторские разделы','Author’s units','Հեղինակային բաժիններ','Autorenabschnitte'],speed:['Скорость','Speed','Արագություն','Tempo'],volume:['Громкость','Volume','Ձայն','Lautstärke'],seek:['Позиция','Position','Դիրք','Position'],prev:['Предыдущая запись','Previous track','Նախորդ ձայնագրություն','Vorherige Aufnahme'],next:['Следующая запись','Next track','Հաջորդ ձայնագրություն','Nächste Aufnahme']};
 Object.assign(S,{collections:['Коллекции','Collections','Հավաքածուներ','Sammlungen'],books:['Книги','Books','Գրքեր','Bücher'],recordings:['записей','recordings','ձայնագրություններ','Aufnahmen'],works:['произведений','works','ստեղծագործություններ','Werke'],group:['коллекций','collections','հավաքածուներ','Sammlungen'],continueListening:['Продолжить слушать','Continue listening','Շարունակել լսել','Weiterhören'],allChapters:['Главы','Chapters','Գլուխներ','Kapitel'],collapse:['Свернуть','Minimize','Փոքրացնել','Minimieren'],theme:['Сменить тему','Switch theme','Փոխել թեման','Design wechseln'],lite:['Облегчённые эффекты','Reduced effects','Թեթև էֆեկտներ','Reduzierte Effekte'],bookScale:['Шкала книги','Book timeline','Գրքի ժամանակագիծ','Buch-Zeitleiste'],chapterScale:['Шкала главы / раздела','Chapter / unit timeline','Գլխի / բաժնի ժամանակագիծ','Kapitel-/Abschnittszeitleiste'],decor:['Декоративная шкала, не анализ звука','Decorative timeline, not audio analysis','Դեկորատիվ ժամանակագիծ','Dekorative Zeitleiste, keine Audioanalyse'],noHistory:['История пока пуста','No listening history yet','Պատմությունը դատարկ է','Noch kein Verlauf'],minus:['Назад на 15 секунд','Back 15 seconds','Հետ 15 վրկ','15 Sekunden zurück'],plus:['Вперёд на 15 секунд','Forward 15 seconds','Առաջ 15 վրկ','15 Sekunden vor'],loading:['Загрузка каталога…','Loading catalogue…','Բեռնվում է…','Katalog wird geladen…']});
 S.catalogRetry=['Не удалось загрузить каталог. Нажмите «Аудио» ещё раз.','Could not load the catalogue. Tap Audio to retry.','Չհաջողվեց բեռնել կատալոգը։ Նորից սեղմեք «Աուդիո»։','Katalog konnte nicht geladen werden. Zum Wiederholen auf Audio tippen.'];
 S.remoteMissing=['Запись отсутствует на сервере. Попробуйте позже.','Recording missing on the server. Try again later.','Ձայնագրությունը սերվերում բացակայում է։ Փորձեք ավելի ուշ։','Aufnahme auf dem Server nicht gefunden. Bitte später erneut versuchen.'];
 Object.assign(S,{
  settings:['Настройки воспроизведения','Playback settings','Նվագարկման կարգավորումներ','Wiedergabeeinstellungen'],
  stop:['Завершить прослушивание','Stop listening','Ավարտել լսումը','Wiedergabe beenden'],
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
 const transport=[['prev',-1],['next',1]];
 let curtainCtl,lang=0,player,voice,host,root,shell,request=0,lastWave='',lastTitle='',currentState=null;
 // A restored position is not an active listening session. Keep the bookmark, not the curtain.
 let listeningSession=false,heardAudio=false,previewOpen=false,mobilePreviewTrigger=null;
 const chapterPreviews=new WeakMap();
 const t=k=>S[k]?.[lang]||k;
 const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)];
 const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;return x};
 const btn=(cls,text,fn)=>{const x=el('button',cls,text);x.type='button';if(fn)x.onclick=fn;return x};
 const fmt=n=>{n=Math.max(0,Math.floor(n||0));return(n>=3600?Math.floor(n/3600)+':':'')+String(Math.floor(n/60)%60).padStart(2,'0')+':'+String(n%60).padStart(2,'0')};
 const name=(u,d)=>{const n=audioCatalogV2.unitNumber(u),kind={homily:'homily',introductory_homily:'homily',commentary_chapter:'chapter',chapter:'chapter',chapter_part:'chapter',section:'section'}[u.role];return kind&&n!=null?t(kind)+' '+n+(u.part?' · '+t('part')+' '+u.part:''):u.title||d.files[u.spans?.[0]?.fileId]?.title||t('extra')};
 function toast(v){host.hidden=false;const n=$('#toast');n.textContent=v;n.classList.add('on');clearTimeout(toast.timer);toast.timer=setTimeout(()=>{n.classList.remove('on');if(!listeningSession&&!previewOpen&&!currentState?.desired)host.hidden=true},3000)}
 function setLanguage(l){const n=Math.max(0,['ru','en','hy','de'].indexOf(l));if(n!==lang){lang=n;if(root){labels();if(currentState)renderPlayer(currentState)}}}
 function labels(){
  for(const [id,key] of Object.entries({prev:'prev',next:'next',rewind:'minus',forward:'plus',fold:'collapse',seek:'seek',pl:'title'})){
   $('#'+id).ariaLabel=t(key);
  }
  $('#playerOptions').ariaLabel=t('settings');$('#rateLabel').textContent=t('speed');$('#volumeLabel').textContent=t('volume');
  $('#stopPlayer').textContent=t('stop');$('#rate').ariaLabel=t('speed');$('#volume').ariaLabel=t('volume');
  $('#fold').ariaLabel=t('collapse');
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
 function options(on,focus=false){
  const pane=$('#options');
  pane.hidden=!on;
  for(const node of [$('.label'),$('#playerOptions')])node.setAttribute('aria-expanded',String(on));
  if(focus)(on?$('#rate'):$('#playerOptions')).focus({preventScroll:true});
  armIdle();
 }
 function bindCurtain(){
  const folded=()=>shell.classList.contains('folded');
 
  // Folding always lands on the curtain; there is no intermediate state.
  function sync(){
   shell.classList.toggle('curtain',folded());
   $('#curtain').inert=!folded();
   place();
  }
  curtainCtl={sync};
  const cur=$('#curtain');let cy0=null;
  cur.onclick=()=>fold(false);
  cur.onpointerdown=e=>{cy0=e.clientY;cur.setPointerCapture(e.pointerId)};
  cur.onpointermove=e=>{if(cy0!=null&&cy0-e.clientY>12){cy0=null;fold(false)}};
  cur.onpointerup=cur.onpointercancel=()=>{cy0=null};
 }
 function listenIcon(button,chapter=false){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
  // The primary listening action has one clear play glyph and a localized
  // text label. Verse-group actions stay glyph-only to keep the text uncluttered.
  svg.innerHTML='<path fill="currentColor" stroke="none" d="M7 5.5a1.1 1.1 0 0 1 1.7-.92l10.2 6.5a1.1 1.1 0 0 1 0 1.84l-10.2 6.5A1.1 1.1 0 0 1 7 18.5z"/>';
  button.replaceChildren(svg);
  if(!button.classList.contains('com-group-listen')||button.classList.contains('single')){
   button.append(el('span','listen-label',['Слушать','Listen','Լսել','Anhören'][lang]));
  }
 }
 function bindSheet(){
  const seek=$('#seek'),foldButton=$('#fold');
  $('.label').onclick=$('#playerOptions').onclick=()=>options($('#options').hidden);
  $('#openChapter').onclick=openPlayingChapter;
  root.addEventListener('keydown',e=>{
   if(e.target===seek&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))e.stopPropagation();
   if(e.key==='Escape'&&!$('#options').hidden){e.stopPropagation();options(false,true)}
   else if(e.key==='Escape'&&!shell.classList.contains('folded')){e.stopPropagation();fold(true)}
  });
  document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(host)&&!$('#options').hidden)options(false)});
  let start=null,suppress=false;
  foldButton.onclick=e=>{if(!suppress||!e.detail)fold(true);suppress=false};
  foldButton.onpointerdown=e=>{start=e.clientY;suppress=false;foldButton.setPointerCapture(e.pointerId)};
  foldButton.onpointerup=foldButton.onpointercancel=e=>{
   if(e.type==='pointerup'&&start!==null&&e.clientY-start>16){suppress=true;fold(true)}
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
   idle=setTimeout(()=>{if($('#options').hidden)fold(true)},20000);
 }
 function fold(on,instant){
  if(on&&!listeningSession&&!currentState?.desired){
   const back=root.activeElement&&mobilePreviewTrigger;
   mobilePreviewTrigger=null;previewOpen=false;if(currentState)renderPlayer(currentState);
   if(back?.isConnected&&back.offsetWidth)back.focus({preventScroll:true});
   return
  }
  const hadFocus=root.activeElement;
  if(on&&!$('#options').hidden)options(false);
  const change=on!==shell.classList.contains('folded');
  shell.classList.toggle('folded',on);
  $('#pl').inert=on;
  if(change)curtainCtl?.sync();
  if(change&&hadFocus)(on?$('#curtain'):$('#mplay')).focus({preventScroll:true});
  voice?.sync();place();armIdle();
 }
 function place(){
  if(host.hidden||$('#pl').hidden||!host.offsetWidth)return;
  const compact=shell.classList.contains('folded');
  const panel=document.querySelector('#brCommentary.open');
  host.classList.toggle('panel',!!panel);
  host.style.setProperty('--panel-width',panel?panel.offsetWidth+'px':'100%');
  if(panel){
   const head=panel.querySelector('.br-com-head');
   host.style.setProperty('--commentary-head-edge',Math.ceil(head?.getBoundingClientRect().bottom||0)+'px');
   host.style.setProperty('--player-layout-height',shell.offsetHeight+'px');
  }
  const rect=shell.getBoundingClientRect();
  let bottom=12;
  const navigation=document.getElementById('vaheMobileNav');
  if(!panel&&navigation?.offsetWidth)bottom=Math.max(bottom,Math.ceil(innerHeight-navigation.getBoundingClientRect().top)+8);
  for(const id of panel?['brComTop','brComPrev','brComNext']:['dock','dt','brRt','fold','lamp','lang']){
   const e=document.getElementById(id);
   if(!e||!e.offsetWidth||getComputedStyle(e).visibility==='hidden')continue;
   const r=e.getBoundingClientRect();
   if((panel||r.top>innerHeight*.55)&&r.top<innerHeight&&(panel||r.right>(rect.left-10)&&r.left<(rect.right+10)))
    bottom=Math.max(bottom,Math.ceil(innerHeight-r.top)+10);
  }
  host.style.setProperty('--lift',bottom+'px');
  shell.style.setProperty('--fold-x',Math.min(1,112/Math.max(112,$('#pl').offsetWidth)));
  const lift=innerHeight-host.getBoundingClientRect().bottom;
  document.documentElement.style.setProperty('--listen-gap',(lift+(compact?($('#curtain').offsetHeight+6):$('#pl').offsetHeight+16))+'px');
 }
 function init(){
  if(player)return;
  host=el('div');host.id='vahePremiumHost';host.hidden=true;
  root=host.attachShadow({mode:'open'});root.innerHTML=vahePremiumTemplate;
  shell=$('.shell');document.body.append(host);
  let lastSiteTheme,lastSitePlaying,lastSiteHidden;
  const syncSite=()=>{
   const html=document.documentElement,theme=html.dataset.theme;
   const playing=html.classList.contains('library-playing'),hidden=host.hidden;
   if(theme===lastSiteTheme&&playing===lastSitePlaying&&hidden===lastSiteHidden)return;
   lastSiteTheme=theme;lastSitePlaying=playing;lastSiteHidden=hidden;
   shell.classList.toggle('light',['warm-parchment','ice'].includes(theme));
   voice?.sync();
  };
  syncSite();labels();$('#curtain').inert=true;
  new MutationObserver(syncSite).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','class']});
  const resize=new ResizeObserver(place);
  for(const x of document.querySelectorAll('#dock,#dt,#brComTop,.br-com-head,.br-com-foot,#brCommentary,#brRt,#vahePremiumHost,#vaheMobileNav'))resize.observe(x);
  new MutationObserver(place).observe(document.body,{attributes:true,attributeFilter:['class']});
  window.addEventListener('resize',place);
  const panel=document.getElementById('brCommentary');
  if(panel)new MutationObserver(place).observe(panel,{attributes:true,attributeFilter:['class']});
  $('#stopPlayer').onclick=()=>{
   options(false);
   listeningSession=heardAudio=previewOpen=false;player.pause();
   const more=document.getElementById('mbMore');
   (more?.offsetWidth?more:document.querySelector('#brMeta .chapter-listen'))?.focus({preventScroll:true});
  };
  bindCurtain();
  for(const [id,seconds] of [['rewind',-15],['forward',15]]){
   $('#'+id).onclick=()=>{const s=player.snapshot();if(s.p)seekVisible(s.p.globalSec+seconds)};
  }
  $('#mplay').onclick=()=>player.toggle();
  for(const [id,direction] of transport){
   const button=$('#'+id);
   button.onclick=()=>{if(button.ariaDisabled!=='true')player.skip(direction)};
  }
  root.addEventListener('pointerdown',()=>{holding=true;clearTimeout(idle)});
  for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,()=>{
   if(holding){holding=false;armIdle()}
  });
  for(const event of ['pointermove','keydown','focusin','input','click'])root.addEventListener(event,armIdle);
  bindSheet();
  voice=createVoiceWave(shell,$('.voice'),$('#voice-bars'),$('.curtain-wave'));
  player=createAudioPlayerV2(renderPlayer,audioPremiumRanges,voice);
  for(const rate of player.rates){const option=el('option','',rate+'×');option.value=rate;$('#rate').append(option)}
  $('#rate').onchange=()=>player.speed(Number($('#rate').value));
  $('#volume').oninput=()=>player.volume(Number($('#volume').value));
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
 function createVoiceWave(shell,svg,path,curtain){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let audio,media,source,analyser,bins,playing=false,muted=false,frame=0,last=0,pageLive=true;
  let width=0,levels=[],rest=[];
  const folded=()=>shell.classList.contains('folded');
  const enabled=()=>!reduced.matches;
  const visible=()=>pageLive&&!document.hidden&&!host.hidden;
  // Reuse the analyser already connected for the open player. No new
  // AudioContext, media source, audio connection or media request.
  const curtainPath=curtain?.querySelector('path'),strip=curtain?.parentElement;
  const trail=[],historyMs=180,points=15;
  let presence=0,quietSince=null;
  let waveform=null,curtainJob=null,curtainLast=0,previousPath='',curtainFailed=false;
  function prepare(element,node,c){
   if(!node||source)return;
   try{
    const listener=c.createAnalyser();
    listener.fftSize=1024;listener.smoothingTimeConstant=.48;
    const values=new Uint8Array(listener.frequencyBinCount);
    node.connect(listener);
    audio=c;media=element;source=node;analyser=listener;bins=values;
   }catch{return} // Visualisation must never prevent native playback.
   try{
    if(curtainPath&&strip&&typeof analyser.getFloatTimeDomainData==='function')waveform=new Float32Array(analyser.fftSize);
    for(const ev of ['playing','canplay','seeking','seeked','emptied','ended','volumechange'])element.addEventListener(ev,syncCurtain);
    c.addEventListener?.('statechange',syncCurtain);
   }catch{waveform=null;curtainFailed=true}
   sync();
  }
  function canReadCurtain(){
   return waveform&&!curtainFailed&&visible()&&enabled()&&folded()&&playing&&!muted
    &&audio.state==='running'&&!media.paused&&!media.seeking&&!media.ended&&!media.error&&!media.muted&&media.readyState>=3;
  }
  function flatCurtain(){
   presence=0;trail.length=0;
   if(previousPath){previousPath='';curtainPath.removeAttribute('d');strip.removeAttribute('data-live')}
  }
  function clearCurtain(){
   if(curtainJob!==null)clearTimeout(curtainJob);
   curtainJob=null;curtainLast=0;quietSince=null;
   flatCurtain();
  }
  function syncCurtain(){
   if(!canReadCurtain()){clearCurtain();return}
   if(curtainJob===null)curtainJob=setTimeout(curtainTick,0);
  }
  function roundedEdge(coords){
   const f=n=>n.toFixed(2);let d='';
   for(let i=1;i<coords.length-1;i++){
    const [ax,ay]=coords[i-1],[x,y,q]=coords[i],[bx,by]=coords[i+1];
    d+='L'+f(x+(ax-x)*q)+' '+f(y+(ay-y)*q)+'Q'+f(x)+' '+f(y)+' '+f(x+(bx-x)*q)+' '+f(y+(by-y)*q);
   }
   const [x,y]=coords.at(-1);return d+'L'+f(x)+' '+f(y);
  }
  const softLevel=rms=>Math.tanh(17*Math.max(0,rms-.004));
  function measureSpeech(time){
   const step=waveform.length/4,hz=audio.sampleRate||48000;
   let loudest=0;
   // Each analyser window gives four actual time slices. Half a syllable's
   // energy, crest and roughness change shape, not just the whole strip's size.
   for(let start=0;start<waveform.length;start+=step){
    let sum=0,power=0,flux=0,lo=0,hi=0,prev=waveform[start];
    const end=start+step;
    for(let i=start;i<end;i++){
     const v=waveform[i],dv=v-prev;prev=v;sum+=v;power+=v*v;flux+=dv*dv;
     lo=Math.min(lo,v);hi=Math.max(hi,v);
    }
    const dc=sum/step,rms=Math.sqrt(Math.max(0,power/step-dc*dc)),energy=softLevel(rms);
    loudest=Math.max(loudest,energy);
    const rise=Math.min(1,Math.sqrt(flux/step)/(rms+.008));
    const crest=Math.min(1,Math.max(0,((hi-lo)*.5/(rms+.008)-1.25)/3.4));
    const bias=Math.max(-1,Math.min(1,(hi+lo-2*dc)/(.025+hi-lo)));
    const stamp=time-(waveform.length-end+step/2)*1000/hz;
    if(!trail.length||stamp>trail[0][0])trail.unshift([stamp,energy,rise,crest,bias]);
   }
   while(trail.length>2&&trail.at(-2)[0]<time-historyMs-50)trail.pop();
   if(trail.length>48)trail.length=48;
   return loudest;
  }
  function sampleSpeech(at){
   for(let i=0;i<trail.length;i++){
    const a=trail[i];
    if(a[0]>at)continue;
    const b=trail[i-1]||a,t=a===b?0:(at-a[0])/(b[0]-a[0]);
    return a.slice(1).map((v,k)=>v+(b[k+1]-v)*t);
   }
   return [0,0,0,0];
  }
  // The entire capsule becomes one thin voice contour. Equal-time points
  // have no slot weights, repeated peaks, oscillator or baked timeline.
  function liquidOutline(energy,time,dt){
   presence+=(energy-presence)*(1-Math.exp(-dt/(energy>presence?34:115)));
   if(presence<(previousPath ? .035:.07))return '';
   const a=Math.min(1,presence*1.4),r=4.5-3.27*a,f=n=>n.toFixed(2);
   const upper=[[r,8.5-r]],lower=[[r,8.5+r]];
   const latest=trail[0]?.[0]??time;
   for(let i=0;i<points;i++){
    const u=i/(points-1);
    const [signal,texture,crest,bias]=sampleSpeech(latest-(1-u)*historyMs);
    const taper=Math.min(1,u*4.7,(1-u)*4.7);
    const peak=taper*signal*(.79+.21*crest);
    const x=13+86*u+.8*taper*signal*bias;
    const half=4.5*(1-a)+a*(1.16+4.45*peak);
    const centre=8.5+.55*a*taper*signal*bias;
    // Sharp consonants soften less than sustained vowels; both edges round.
    const round=.28-.12*texture;
    upper.push([x,centre-half,round]);
    lower.push([x,centre+half*(1-.13*a*peak),round]);
   }
   upper.push([112-r,8.5-r]);lower.push([112-r,8.5+r]);lower.reverse();
   const cap='A'+f(r)+' '+f(r)+' 0 0 1 ';
   return 'M'+f(r)+' '+f(8.5-r)+roundedEdge(upper)+cap+f(112-r)+' '+f(8.5+r)
    +roundedEdge(lower)+cap+f(r)+' '+f(8.5-r)+'Z';
  }
  function curtainTick(){
   curtainJob=null;
   if(!canReadCurtain()){clearCurtain();return}
   try{
    analyser.getFloatTimeDomainData(waveform);
    const time=performance.now(),dt=curtainLast?Math.min(135,time-curtainLast):34;
    curtainLast=time;
    const energy=measureSpeech(time);
    quietSince=energy>.02?null:quietSince??time;
    // Speech releases gently; true silence clears all history and restores
    // exactly the flat paint. Continue only the low-rate input probe.
    const d=quietSince!==null&&time-quietSince>=102?(flatCurtain(),''):liquidOutline(energy,time,dt);
    if(d!==previousPath){
     if(d)curtainPath.setAttribute('d',d);else curtainPath.removeAttribute('d');
     if(Boolean(d)!==Boolean(previousPath))strip.toggleAttribute('data-live',!!d);
     previousPath=d;
    }
   }catch{curtainFailed=true;clearCurtain();return}
   // A single ~29 Hz task, only while the closed strip is playing and visible.
   curtainJob=setTimeout(curtainTick,34);
  }
  let focus=null;
 function point(value){
  if(focus===value)return;
  focus=value;
  if(folded())return;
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
   const count=Math.max(1,Math.floor(width/5));
   rest=Array.from({length:count},(_,i)=>.55+1.5*Math.abs(Math.sin(i*1.77)*Math.cos(i*.21)));
   levels=rest.slice();draw();sync();
  }
  function tick(now){
   frame=0;
   if(!visible()||!enabled()||!width)return;

   const dt=Math.min(250,now-last);
   last=now;
   const live=playing&&source&&audio.state==='running';
   if(folded())return;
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
   syncCurtain();
   if(folded())return;
   if(!visible()||!enabled()||!source){levels=rest.slice();draw();return}
   if(playing||levels.some((value,i)=>value!==rest[i]))frame=requestAnimationFrame(tick);
  }
  function setPlaying(on,quiet){
   if(playing===on&&muted===quiet)return;
   playing=on;muted=quiet;sync();
  }
  function resetProgress(){
   const fill=svg.querySelector('.heard-bars');
   fill.getAnimations().forEach(animation=>animation.cancel());
   fill.style.transition='none';
   requestAnimationFrame(()=>requestAnimationFrame(()=>fill.style.removeProperty('transition')));
  }
  new ResizeObserver(resize).observe(svg);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',()=>{pageLive=false;sync()});
  window.addEventListener('pageshow',()=>{pageLive=true;sync()});
  reduced.addEventListener('change',sync);
  return {prepare,setPlaying,sync,resetProgress,point};
 }
  const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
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
  // Audio keeps its recording edition; opening text preserves the reader's translation.
  const selected=api.mode();
  return api.books(selected).some(b=>b.k===book&&chapter<=b.n)?{book,chapter,mode:selected}:null;
 }
 function refreshReadAction(s,v){
  const target=readerTarget(s,v),action=$('#openChapter');
  action.hidden=!target;
  if(target){
   const book=window.__bookNames?.()[s.d.work.bookKey]||s.d.work.title;
   action.textContent=t('readChapter');action.ariaLabel=t('readChapter')+': '+book+' '+target.chapter;
  }
 }
 function openPlayingChapter(){
  const s=player.snapshot(),target=s.p&&readerTarget(s,display(s));
  if(!target)return;
  document.querySelector('#brCommentary.open #brComClose')?.click();
  window.__planAPI.go(target.book,target.chapter,target.mode);
  options(false);
  requestAnimationFrame(()=>{
   const heading=document.getElementById('brChapterTitle');
   if(heading){
    heading.tabIndex=-1;heading.focus({preventScroll:true});
    heading.scrollIntoView({block:'start',behavior:motion()?'smooth':'instant'});
   }
  });
 }
 // A retained playback cursor is not an open listening session.
 function hasPlayerView(s){return !!(s?.d&&s.p&&(listeningSession||previewOpen||s.desired))}
 function renderPlayer(s){
  const previous=currentState;
  currentState=s;
  if(s.desired){listeningSession=true;previewOpen=false;mobilePreviewTrigger=null}
  if(s.playing)heardAudio=true;
  if(!s.desired&&['complete','sleepDone'].includes(s.status)&&previous?.status!==s.status){
   listeningSession=heardAudio=previewOpen=false;
  }
  if(!s.desired&&!heardAudio&&previous?.desired&&['failed','remoteMissing','unsupported','durationMismatch','gesture','missingFile'].includes(s.status)){
   listeningSession=false;previewOpen=true;
  }
  const has=hasPlayerView(s),first=host.hidden&&has;
  $('#pl').hidden=host.hidden=!has;
  document.documentElement.classList.toggle('library-playing',s.playing);
  shell.toggleAttribute('data-play',s.playing);
  voice.setPlaying(s.playing&&!s.status,s.volume===0);
  if(!has){
   clearTimeout(idle);options(false);
   shell.classList.remove('folded','curtain');
   $('#pl').inert=false;$('#curtain').inert=true;
   document.documentElement.style.removeProperty('--listen-gap');return
  }
  if(first)fold(false,true);
  $('#rate').value=s.rate;$('#volume').value=s.volume;$('#volumeRow').hidden=!s.volumeSupported;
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
   updateText('#msource',fullSource);updateText('#sourceInfo',fullSource);
   $('.label').ariaLabel=summary;
   refreshReadAction(s,v);
  }
  // Keep keyboard focus if a press reaches the boundary; the action becomes inert.
  for(const [id,direction] of transport){
   const button=$('#'+id),disabled=String(!audioPremiumRanges.step(d,p,s.context,direction,v));
   if(button.ariaDisabled!==disabled)button.ariaDisabled=disabled;
  }
  const play=$('#mplay');
  play.dataset.icon=s.desired?'pause':'play';
  play.ariaLabel=t(play.dataset.icon);
  const key=q.id+'|'+v.start+'|'+v.end;
  if(key!==lastWave){lastWave=key;voice.resetProgress();
   if(motion())$('.voice').animate([{opacity:.35,transform:'translateY(3px)'},{opacity:1,transform:'none'}],240)
  }
  const error=['failed','remoteMissing','unsupported','durationMismatch','gesture','missingFile'].includes(s.status);
  updateText('#ms',error?t(s.status):positionTag);
  if(key!==seekKey){seekKey=key;preview=hover=null}
  clock(v);if(preview!==null)return;
  $('#pl').style.setProperty('--f',v.duration?v.elapsed/v.duration:0);
  const seek=$('#seek');seek.max=v.duration;
  seek.value=v.elapsed;
  seek.setAttribute('aria-valuetext',fmt(v.elapsed)+' / '+fmt(v.duration));
 }
 async function activate(id,resolve,opts={},unitId=null){const n=++request;try{const work=await audioCatalogV2.get(id);if(n!==request)return;const d=unitId?audioCatalogV2.extraDetail(work,unitId):work;const target=d&&resolve(d);if(!target){toast(t('missing'));return}if(!d.files[target.fileId]?.available){toast(t("missingFile"));return}previewOpen=true;fold(false);await player.select(d,target,opts);}catch{toast(t('failed'))}}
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
  const run=async(asPreview=false)=>{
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
    previewOpen=true;
    fold(false);
    labels();
    await player.select(d,e.position,{auto:!asPreview,checkpoint:!asPreview,preview:asPreview,context:{chapter:n,fallback:!!e.fallbackReason,entryGlobal:e.position.globalSec}});

   }catch{
    if(token===request&&b.isConnected){toast(t('failed'))}
   }finally{
    if(pending===token)b.removeAttribute('aria-busy');
   }
  };
  b=inline(node,()=>run(false),kind);
  if(b&&kind==='chapter')chapterPreviews.set(b,()=>run(true));
  // A work can have audio for some, but not all, of its written homilies.
  if(b&&kind==='commentary'&&collection==='chrysostom'&&mode==='unit'){
   const info=document.createElement('small');info.className='audio-unit-state';info.setAttribute('role','status');b.replaceWith(info);
   const verify=async()=>{
    info.textContent=t('loading');info.dataset.state='loading';
    try{
     const work=await audioCatalogV2.find(collection,key);
     const d=work&&info.isConnected?await audioCatalogV2.get(work.id):null;
     if(!info.isConnected)return;
     const u=d&&audioCatalogV2.unitFor(d.work,n),p=u&&audioV2Core.unitEntry(d.work,d.tl,u.id);
     if(p&&d.files[p.fileId]?.available){info.replaceWith(b);return}
     if(u){info.dataset.state='unavailable';info.textContent=t('missing');return}
     info.dataset.state='missing';
     info.textContent=['Для этого текста нет аудио в каталоге','No recording in the catalogue for this text','Այս հատվածի ձայնագրությունը ձայնադարանում չկա','Für diesen Text ist keine Aufnahme im Katalog'][lang];
    }catch{
     if(!info.isConnected)return;
     info.dataset.state='error';const retry=btn('btn',['Проверить аудио ещё раз','Retry audio lookup','Նորից ստուգել ձայնագրությունը','Audio erneut prüfen'][lang],verify);
     info.replaceChildren(retry);
    }
   };
   verify();return;
  }
  if(b&&kind==='commentary'&&collection){
   audioCatalogV2.find(collection,key).then(work=>{
    if(!work&&b.isConnected)b.remove();
   }).catch(()=>{}); // A failed lookup can be retried with the button.
  }
 }
 function chapter(node,locale,mode,key,n,isCurrent,eager=false){
  const collection={cass:'cassian',syn:'synodal',rbo:'rbo'}[mode];
  setLanguage(locale);
  if(eager)init(); // Preserve the NT path's existing player restoration.
  // Reader changes can occur while paused, when the player emits no updates.
  if(root&&currentState?.p)refreshReadAction(currentState,display(currentState));
  const bind=()=>{init();link(node,collection,key,n,'chapter')};
  if(!collection||!node||!isCurrent)return;
  const source=node.querySelector('.br-src-l');
  if(!source)return;
  // The mobile menu can be used before the verified inline button is ready.
  // Keep the probe on this render's source element, not on the reusable header.
  const probe={state:'pending',live:()=>isCurrent()&&source.isConnected&&source.parentElement===node};
  chapterAvailability.set(source,probe);
  probe.load=()=>{
   probe.state='pending';
   probe.ready=(async()=>{
    try{
     const item=await audioCatalogV2.find(collection,key);
     if(!probe.live())return;
     if(!item){probe.state='missing';return}
     const detail=await audioCatalogV2.get(item.id);
     if(!probe.live())return;
     const entry=audioV2Core.chapterEntry(detail.work,detail.tl,n);
     if(entry.status==='available'&&!entry.fallbackReason&&detail.files[entry.position?.fileId]?.available){
      bind();probe.state='ready';
     }else probe.state='missing';
    }catch{probe.state='failed'}
   })();
  };
  probe.load();
 }
 const chapterAvailability=new WeakMap();
 let catalogWait=null;
 async function openMobileWhenReady(){
  catalogWait?.abort();init();
  if(hasPlayerView(currentState)||document.querySelector('#brMeta .chapter-listen'))return mobileOpen();
  const source=document.querySelector('#brMeta .br-src-l'),probe=chapterAvailability.get(source);
  if(!probe){toast(t(document.querySelector('#brReader[aria-busy="true"]')?'loading':'missing'));return}
  if(probe.state==='failed')probe.load();
  if(probe.state==='missing'){toast(t('missing'));return}
  if(probe.state!=='pending')return mobileOpen();
  const controller=new AbortController(),{signal}=controller;
  catalogWait=controller;
  const message=t('loading'),note=$('#toast');
  toast(message);clearTimeout(toast.timer);
  const cancel=()=>controller.abort();
  for(const name of ['pointerdown','click','keydown'])document.addEventListener(name,cancel,{capture:true,signal});
  window.addEventListener('pagehide',cancel,{signal});
  signal.addEventListener('abort',()=>{
   if(catalogWait!==controller)return;
   catalogWait=null;
   if(note.textContent===message){note.classList.remove('on');if($('#pl').hidden)host.hidden=true}
  },{once:true});
  await probe.ready;
  if(signal.aborted)return;
  controller.abort();
  if(!probe.live())return;
  if(probe.state==='ready')return mobileOpen();
  toast(t(probe.state==='failed'?'catalogRetry':'missing'));

 }
 // group keys are written block starts, not necessarily individual verses.
 function commentaryScopeLabel(anchors,writtenBlocks){
  const spans=[...new Set(anchors)].filter(v=>Number.isSafeInteger(v)&&v>0).map(start=>{
   const row=writtenBlocks?.[start],end=Array.isArray(row)&&Number.isSafeInteger(row[0])&&row[0]>=start?row[0]:start;
   return [start,end];
  }).sort((a,b)=>a[0]-b[0]);
  const merged=[];
  for(const span of spans){
   const last=merged.at(-1);
   if(last&&span[0]<=last[1]+1)last[1]=Math.max(last[1],span[1]);
   else merged.push(span);
  }
  return merged.map(([start,end])=>start===end?String(start):start+'–'+end).join(', ');
 }
 async function verseGroups(body,key,chapter,selected=null,writtenChapters=null){
  const single=selected!=null;
  const sections=Array.from(body.querySelectorAll(single?'.com-auth':'.com-v[data-v]'));
  if(!sections.length)return;
  try{
   const [work,groups]=await Promise.all([audioCatalogV2.find('theophylact',key),audioCatalogV2.groups()]);
   const byChapter=work&&groups[work.id];
   if(!byChapter||!sections.some(section=>section.isConnected&&body.contains(section)))return;
   const detail=await audioCatalogV2.get(work.id);
   // The displayed verse may merge or renumber canonical commentary blocks.
   // Build cue projections from the recording's canonical chapter, never data-v.
   const projections=new Map();
   function projection(c){
    if(projections.has(c))return projections.get(c);
    const entries=byChapter[c],entry=audioV2Core.chapterEntry(detail.work,detail.tl,c);
    if(!entries||!entry.position){projections.set(c,null);return null}
    const ranges=new Map();
    const writtenBlocks=writtenChapters?.[c];
    for(const [verse,row] of Object.entries(entries)){
     if(!Array.isArray(row))continue;
     const id=JSON.stringify(row);
     const range=ranges.get(id)||[];
     range.push(Number(verse));
     ranges.set(id,range);
    }
    const verseCues=[];
    for(const [id,verses] of ranges){
     const [fileId,seconds,revisionId]=JSON.parse(id);
     const file=detail.files[fileId];
     const cue=detail.tl.global(fileId,seconds);
     if(!cue||!file?.available||file.revision.id!==revisionId||
        seconds>=detail.tl.spans[cue.queueIndex].endSec)continue;
     const label=commentaryScopeLabel(verses,writtenBlocks);
     verseCues.push({at:cue.globalSec,label});
    }
    verseCues.sort((a,b)=>a.at-b.at);
    const value={entries,ranges,verseCues,writtenBlocks};
    projections.set(c,value);
    return value;
   }
   const rendered=new Set();
   for(const section of sections){
    if(!section.isConnected||!body.contains(section))continue;
    const canonicalChapter=single?Number(chapter):Number(section.dataset.audioChapter);
    const canonicalBlock=single?Number(selected):Number(section.dataset.audioBlock);
    if(!Number.isSafeInteger(canonicalChapter)||canonicalChapter<1||
       !Number.isSafeInteger(canonicalBlock)||canonicalBlock<1)continue;
    const projected=projection(canonicalChapter);
    const row=projected?.entries[canonicalBlock];
    if(!Array.isArray(row))continue;
    const [fileId,seconds,revisionId]=row;
    const file=detail.files[fileId];
    if(!file?.available||file.revision.id!==revisionId)continue;
    const position=detail.tl.global(fileId,seconds);
    if(!position||seconds>=detail.tl.spans[position.queueIndex].endSec)continue;
    const verse=single?body.querySelector('.com-q b'):section.querySelector('.com-vn');
    const id=JSON.stringify(row),renderKey=canonicalChapter+':'+id;
    if(!verse||rendered.has(renderKey)||section.querySelector('.com-group-listen'))continue;
    const range=projected.ranges.get(id);
    const label=commentaryScopeLabel(range,projected.writtenBlocks);
    const button=btn('listen-inline com-group-listen','',()=>{
     request++;
     previewOpen=true;
     fold(false);
     labels();
     player.select(detail,position,{context:{chapter:canonicalChapter,verseCues:projected.verseCues,fallback:false,entryGlobal:position.globalSec}});
    });
    if(single)button.classList.add('single');listenIcon(button);button.ariaLabel='Слушать толкование · '+label;
    if(single)section.append(button);
    else verse.after(button);
    rendered.add(renderKey);
   }
  }catch{} // Chapter playback remains available if the additional index cannot load.
 }
 function commentary(body,locale,collection,key,n,v,mode,writtenChapters=null){
  setLanguage(locale);
  init();
  const grouped=locale==='ru'&&collection==='theophylact'&&!mode;
  if(!grouped||v==null)link(body.querySelector('.com-auth'),collection,key,n,'commentary',mode);
  if(grouped&&v!==0)verseGroups(body,key,n,v,writtenChapters);
 }
 async function mobileOpen(){
  init();
  const trigger=document.getElementById('mbMore'),origin=document.activeElement;
  if(hasPlayerView(currentState)){previewOpen=true;renderPlayer(currentState);fold(false)}
  else{
   const chapter=document.querySelector('#brMeta .chapter-listen');
   const preview=chapter&&chapterPreviews.get(chapter);
   if(!preview){toast(t('missing'));return}
   const pending=preview(),token=request;
   await pending;
   if(token!==request)return;
  }
  // More hides its action before the audio catalog resolves. Move focus to the
  // opened player, unless the reader has since moved on to another control.
  if(!host.offsetWidth||$('#pl').hidden||!trigger||
     (document.activeElement!==origin&&document.activeElement!==document.body))return;
  mobilePreviewTrigger=trigger;
  $('#mplay').focus({preventScroll:true});
 }
 return {chapter,commentary,mobileOpen:openMobileWhenReady};
})();
