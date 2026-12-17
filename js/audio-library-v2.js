/* Premium view: Claude visual assets; real v2 catalog, engine and progress. */
const audioLibrary=(()=>{
 const S={title:['Аудиобиблиотека','Audio library','Ձայնադարան','Audiothek'],back:['Назад','Back','Հետ','Zurück'],close:['Закрыть','Close','Փակել','Schließen'],chapter:['Глава','Chapter','Գլուխ','Kapitel'],homily:['Беседа','Homily','Ճառ','Homilie'],section:['Отдел','Section','Բաժին','Abschnitt'],part:['Часть','Part','Մաս','Teil'],play:['Слушать','Play','Լսել','Abspielen'],pause:['Пауза','Pause','Դադար','Pause'],resume:['Продолжить','Resume','Շարունակել','Fortsetzen'],start:['С начала','From start','Սկզբից','Von Anfang'],history:['История','History','Պատմություն','Verlauf'],clear:['Очистить историю','Clear history','Մաքրել պատմությունը','Verlauf löschen'],previous:['Предыдущая позиция','Previous position','Նախորդ դիրքը','Vorherige Position'],written:['К русскому тексту','Open Russian text','Դեպի ռուսերեն տեքստը','Zum russischen Text'],sleep:['Таймер сна','Sleep timer','Քնի ժամաչափ','Schlaftimer'],off:['Выключен','Off','Անջատված','Aus'],minutes:['мин','min','ր','Min.'],endChapter:['До конца главы','End of chapter','Մինչև գլխի վերջը','Kapitelende'],endUnit:['До конца беседы / отдела','End of unit','Մինչև բաժնի վերջը','Abschnittsende'],endBook:['До конца книги','End of book','Մինչև գրքի վերջը','Buchende'],waiting:['Загрузка…','Loading…','Բեռնվում է…','Laden…'],missingFile:['Прослушивание откроется после подтверждения прав на публикацию.','Playback awaits distribution clearance.','Լսումը հասանելի կլինի իրավունքների հաստատումից հետո։','Wiedergabe nach Freigabe der Rechte.'],missing:['Нет аудио','No audio','Ձայնագրություն չկա','Keine Aufnahme'],partial:['Неполная запись','Partial recording','Մասնակի ձայնագրություն','Unvollständige Aufnahme'],fallback:['Вход с начала раздела, не точная граница главы','Starts at unit, not exact chapter boundary','Բաժնի սկիզբը, ոչ գլխի ճշգրիտ սահմանը','Abschnittsbeginn, keine exakte Kapitelgrenze'],failed:['Не удалось воспроизвести или загрузить','Unable to play or load','Չհաջողվեց բեռնել կամ նվագարկել','Laden oder Wiedergabe fehlgeschlagen'],gesture:['Нажмите ▶ ещё раз','Press ▶ again','Կրկին սեղմեք ▶','Erneut ▶ drücken'],unsupported:['Формат не поддерживается браузером','Format not supported','Ձևաչափը չի աջակցվում','Format nicht unterstützt'],durationMismatch:['Длительность не совпадает с каталогом','Duration differs from catalogue','Տևողությունը չի համապատասխանում','Dauer weicht vom Katalog ab'],sleepDone:['Таймер завершён','Sleep timer ended','Ժամաչափն ավարտվել է','Schlaftimer beendet'],complete:['Прослушивание завершено','Finished','Ավարտված է','Abgeschlossen'],unknown:['Старая позиция не подтверждена; выберите главу','Old position unverified; select a chapter','Հին դիրքը հաստատված չէ. ընտրեք գլուխ','Alte Position ungeprüft; Kapitel wählen'],extra:['Вступления и приложения','Introductions and appendices','Նախաբաններ և հավելվածներ','Einleitungen und Anhänge'],units:['Авторские разделы','Author’s units','Հեղինակային բաժիններ','Autorenabschnitte'],speed:['Скорость','Speed','Արագություն','Tempo'],volume:['Громкость','Volume','Ձայն','Lautstärke'],seek:['Позиция','Position','Դիրք','Position'],prev:['Предыдущая запись','Previous track','Նախորդ ձայնագրություն','Vorherige Aufnahme'],next:['Следующая запись','Next track','Հաջորդ ձայնագրություն','Nächste Aufnahme']};
 Object.assign(S,{collections:['Коллекции','Collections','Հավաքածուներ','Sammlungen'],books:['Книги','Books','Գրքեր','Bücher'],recordings:['записей','recordings','ձայնագրություններ','Aufnahmen'],works:['произведений','works','ստեղծագործություններ','Werke'],group:['коллекций','collections','հավաքածուներ','Sammlungen'],continueListening:['Продолжить слушать','Continue listening','Շարունակել լսել','Weiterhören'],allChapters:['Главы','Chapters','Գլուխներ','Kapitel'],collapse:['Свернуть','Minimize','Փոքրացնել','Minimieren'],theme:['Сменить тему','Switch theme','Փոխել թեման','Design wechseln'],lite:['Облегчённые эффекты','Reduced effects','Թեթև էֆեկտներ','Reduzierte Effekte'],bookScale:['Шкала книги','Book timeline','Գրքի ժամանակագիծ','Buch-Zeitleiste'],chapterScale:['Шкала главы / раздела','Chapter / unit timeline','Գլխի / բաժնի ժամանակագիծ','Kapitel-/Abschnittszeitleiste'],decor:['Декоративная шкала, не анализ звука','Decorative timeline, not audio analysis','Դեկորատիվ ժամանակագիծ','Dekorative Zeitleiste, keine Audioanalyse'],noHistory:['История пока пуста','No listening history yet','Պատմությունը դատարկ է','Noch kein Verlauf'],minus:['Назад на 15 секунд','Back 15 seconds','Հետ 15 վրկ','15 Sekunden zurück'],plus:['Вперёд на 15 секунд','Forward 15 seconds','Առաջ 15 վրկ','15 Sekunden vor'],loading:['Загрузка каталога…','Loading catalogue…','Բեռնվում է…','Katalog wird geladen…']});
 S.remoteMissing=['Запись отсутствует на сервере. Попробуйте позже.','Recording missing on the server. Try again later.','Ձայնագրությունը սերվերում բացակայում է։ Փորձեք ավելի ուշ։','Aufnahme auf dem Server nicht gefunden. Bitte später erneut versuchen.'];
 const hues={synodal:195,theophylact:42,chrysostom:24,'andrew-caesarea':350,cassian:150,rbo:220};
 const order=['synodal','theophylact','chrysostom','andrew-caesarea','cassian','rbo'];
 let lang=0,player,voice,dialog,host,root,shell,body,scope=[],idx,trigger,request=0,activeView=0,bookScale=false,trayKind='',drag=null,lastWave='',lastActive='',lastTitle='',lastStatus='',lastTray='',currentState=null;
 const t=k=>S[k]?.[lang]||k;
 const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)];
 const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;return x};
 const btn=(cls,text,fn)=>{const x=el('button',cls,text);x.type='button';if(fn)x.onclick=fn;return x};
 const fmt=n=>{n=Math.max(0,Math.floor(n||0));return(n>=3600?Math.floor(n/3600)+':':'')+String(Math.floor(n/60)%60).padStart(2,'0')+':'+String(n%60).padStart(2,'0')};
 const coll=k=>Object.values(idx?.collections||{}).find(c=>c.key===k)?.title||k;
 const name=(u,d)=>{const n=audioCatalogV2.unitNumber(u),kind={homily:'homily',introductory_homily:'homily',commentary_chapter:'chapter',chapter:'chapter',chapter_part:'chapter',section:'section'}[u.role];return kind&&n!=null?t(kind)+' '+n+(u.part?' · '+t('part')+' '+u.part:''):u.title||d.files[u.spans?.[0]?.fileId]?.title||t('extra')};
 function icon(n){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','i');svg.setAttribute('aria-hidden','true');const use=document.createElementNS(svg.namespaceURI,'use');use.setAttribute('href','#i-'+n);svg.append(use);return svg}
 function setIcon(x,n){if(x.matches('#fplay,#mplay')){if(!x.querySelector('i'))x.innerHTML='<i aria-hidden="true"><b></b><b></b></i>';x.dataset.icon=n;return}if(x.dataset.icon!==n){x.replaceChildren(icon(n));x.dataset.icon=n}}
 function cover(k){const x=el('div','cov');x.style.setProperty('--h',hues[k]??195);const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 100 200');svg.setAttribute('aria-hidden','true');const u=document.createElementNS(svg.namespaceURI,'use');u.setAttribute('href','#cross');svg.append(u);x.append(svg);return x}
 function wave(k,n){let seed=2166136261;for(const c of String(k))seed=Math.imul(seed^c.charCodeAt(0),16777619);const v=el('div','wv'),a=el('div','wb');v.setAttribute('aria-hidden','true');v.title=t('decor');for(let i=0;i<n;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const x=el('i');x.style.height=(16+seed/4294967296*72*(.45+Math.sin((i+.5)/n*Math.PI)*.55))+'%';a.append(x)}const b=a.cloneNode(true);b.classList.add('wf');const mask=el('div','reveal');mask.append(b);v.append(a,mask);return v}
 function textPair(a,b){const x=el('span');x.append(el('b',null,a));if(b)x.append(el('small',null,b));return x}
 function note(v){if(body)body.append(el('p','note',v))}
 function heading(v){body.append(el('h3','sh',v))}
 function toast(v){const n=$('#toast');n.textContent=v;n.classList.add('on');clearTimeout(toast.timer);toast.timer=setTimeout(()=>n.classList.remove('on'),3000)}
 function pref(k,f){try{return localStorage.getItem('vahe-premium-'+k)??f}catch{return f}}
 function savePref(k,v){try{localStorage.setItem('vahe-premium-'+k,v)}catch{}}
 function setLanguage(l){const n=Math.max(0,['ru','en','hy','de'].indexOf(l));if(n!==lang){lang=n;if(root){labels();if(dialog.open)draw();if(currentState)renderPlayer(currentState)}}}
 function labels(){const a={back:'back',exit:'close',th:'theme',lt:'lite',collapse:'collapse',grab:'collapse',wave:'seek',vol:'volume',mplay:'play',fplay:'play',mini:'resume'};for(const [id,k] of Object.entries(a)){const x=$('#'+id);if(x){x.setAttribute('aria-label',t(k));x.title=t(k)}}for(const [a,k] of Object.entries({prev:'prev',next:'next',b15:'minus',f15:'plus',spd:'speed',slp:'sleep'}))for(const x of $$('[data-a='+a+']'))x.setAttribute('aria-label',t(k));for(const [a,k] of Object.entries({tx:'written',chs:'allChapters'})){const b=$('[data-a='+a+']');b.replaceChildren(icon(a==='tx'?'book':'list'),document.createTextNode(t(k)))}$('#previousPosition').textContent=t('previous');$('#scale').textContent=t(bookScale?'chapterScale':'bookScale');$('#pl').setAttribute('aria-label',t('title'));dialog.setAttribute('aria-label',t('title'));}
 function init(){if(player)return;
  dialog=document.createElement('dialog');dialog.id='audioLibrary';dialog.setAttribute('aria-label',t('title'));dialog.style.cssText='position:fixed;inset:0;width:100%;height:100%;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:transparent;box-shadow:none;';
  host=el('div');host.id='vahePremiumHost';host.hidden=true;host.classList.add('floating');root=host.attachShadow({mode:'open'});root.innerHTML=vahePremiumTemplate;body=$('#view');new MutationObserver(()=>{let i=0;for(const row of $$('.row'))if(!row.style.animationDelay)row.style.animationDelay=Math.min(i++,14)*35+'ms'}).observe(body,{childList:true,subtree:true});shell=$('.premium-shell');const syncSite=()=>{
 shell.dataset.theme=['warm-parchment','ice'].includes(document.documentElement.dataset.theme)?'light':'dark';
 setIcon($('#th'),shell.dataset.theme==='dark'?'sun':'moon')
};
new MutationObserver(syncSite).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});syncSite();shell.classList.toggle('lite',pref('lite','0')==='1');setIcon($('#th'),shell.dataset.theme==='dark'?'sun':'moon');$('#lt').setAttribute('aria-pressed',String(shell.classList.contains('lite')));labels();
  document.body.append(dialog,host);dialog.addEventListener('close',()=>{if(dialog.open)return;activeView++;request++;setO(false);host.classList.add('floating');document.body.append(host);host.hidden=!player.snapshot().d;updateGradient();trigger?.focus?.({preventScroll:true})});dialog.addEventListener('cancel',e=>{if($('#pl').dataset.o==='1'){e.preventDefault();setO(false)}});
  root.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;const fn={back:()=>{scope.pop();draw(-1)},exit:()=>dialog.close(),open:()=>{if(!dialog.open)open(currentState?.d?[{type:'work',id:currentState.d.work.id}]:[],host);setO(true)},close:()=>setO(false),tog:()=>player.toggle(),prev:()=>player.skip(-1),next:()=>player.skip(1),b15:()=>jump(-15),f15:()=>jump(15),spd:()=>toggleTray('speed'),slp:()=>toggleTray('sleep'),tx:()=>openText(),chs:()=>{if(currentState?.d){scope=[{type:'work',id:currentState.d.work.id}];setO(false);draw()}},previousPosition:returnPrevious,scale:()=>{bookScale=!bookScale;labels();renderPlayer(player.snapshot())},th:()=>{const shade=shell.dataset.theme==='dark'?'day':'night';document.querySelector('#themes [data-shade="'+shade+'"]')?.click();syncSite()},lt:()=>{const on=shell.classList.toggle('lite');voice.sync();updateGradient();savePref('lite',on?'1':'0');$('#lt').setAttribute('aria-pressed',String(on));}}[a];if(fn){e.stopPropagation();Promise.resolve().then(fn).catch(()=>toast(t('failed')))}});
  $('#mini').addEventListener('keydown',e=>{if(e.target===$('#mini')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();$('#mini').click()}});
  $('#vol').oninput=e=>player.volume(+e.target.value);
  const W=$('#wave');W.onpointerdown=e=>{if(!currentState?.d)return;const v=display(currentState);if(v.duration<=0)return;W.setPointerCapture(e.pointerId);drag={start:v.start,end:v.end,target:v.start,detail:currentState.d};dragMove(e)};
  function dragMove(e){if(!drag)return;const r=W.getBoundingClientRect();if(!r.width)return;const f=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));drag.target=drag.start+f*(drag.end-drag.start);W.style.setProperty('--p',f*100+'%');$('#te').textContent=fmt(drag.target-drag.start);$('#tr').textContent='−'+fmt(drag.end-drag.target)}
  W.onpointermove=dragMove;W.onpointerup=e=>{if(!drag)return;dragMove(e);const {target,detail}=drag;drag=null;if(currentState?.d===detail)seekVisible(target)};W.onpointercancel=()=>{drag=null;renderPlayer(player.snapshot())};W.onkeydown=e=>{if(!currentState?.d)return;const v=display(currentState);let n={ArrowLeft:currentState.p.globalSec-5,ArrowRight:currentState.p.globalSec+5,Home:v.start,End:v.end}[e.key];if(n!==undefined){e.preventDefault();e.stopPropagation();seekVisible(n)}};
  const G=$('#grab');let gy=null;G.onpointerdown=e=>{G.setPointerCapture(e.pointerId);gy={y:e.clientY,t:e.timeStamp};$('#pl').style.transition='none'};G.onpointermove=e=>{if(gy){const dy=Math.max(0,e.clientY-gy.y);$('#pl').style.transform=`translateY(${dy}px) scale(${Math.max(.9,1-dy/3000)})`}};G.onpointerup=G.onpointercancel=e=>{if(!gy)return;const dy=e.clientY-gy.y;$('#pl').style.transition='';$('#pl').style.transform='';if(dy>110||dy>25&&dy/Math.max(1,e.timeStamp-gy.t)>.6)setO(false);gy=null};
  let my=null;$('#mini').onpointerdown=e=>{if(!e.target.closest('button'))my=e.clientY};$('#mini').onpointerup=e=>{if(my!=null&&my-e.clientY>24)$('#mini').click();my=null};
  let raf=0;root.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||raf||shell.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const g=e.target.closest('.glass');raf=requestAnimationFrame(()=>{raf=0;if(!g||!g.isConnected)return;const r=g.getBoundingClientRect();if(!r.width||!r.height)return;shell.style.setProperty('--px',e.clientX/innerWidth-.5);shell.style.setProperty('--py',e.clientY/innerHeight-.5);g.style.setProperty('--mx',e.clientX-r.left+'px');g.style.setProperty('--my',e.clientY-r.top+'px');if(g.classList.contains('card'))g.style.transform=`perspective(700px) rotateX(${-(e.clientY/r.height-r.top/r.height-.5)*8}deg) rotateY(${(e.clientX/r.width-r.left/r.width-.5)*10}deg)`})});root.addEventListener('pointerout',e=>{const c=e.target.closest('.card');if(c&&!c.contains(e.relatedTarget))c.style.transform=''});
  document.addEventListener('visibilitychange',updateGradient);matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',updateGradient);updateGradient();
  voice=createVoiceWave(shell,$('.voice'),$('#voice-bars'));
  player=createAudioPlayerV2(renderPlayer,audioPremiumRanges,voice);
  audioCatalogV2.index().then(i=>{idx=i;if(currentState)renderPlayer(currentState)}).catch(()=>{});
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
  const visible=()=>!document.hidden&&$('#pl').dataset.o!=='1';
  function prepare(media,node,c){
 if(!node||source)return;audio=c;source=node;analyser=c.createAnalyser();analyser.fftSize=1024;analyser.smoothingTimeConstant=.48;bins=new Uint8Array(analyser.frequencyBinCount);node.connect(analyser);sync()
 }
 function draw(){
   const pitch=width/levels.length;
   const lines=levels.map((height,i)=>{
    const x=((i+.5)*pitch).toFixed(1);
    return 'M'+x+' '+(10-height).toFixed(1)+'V'+(10+height).toFixed(1);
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
   if(now-last<32){frame=requestAnimationFrame(tick);return}
   const dt=Math.min(250,now-last);
   last=now;
   const live=playing&&source&&audio.state==='running';
   if(live)analyser.getByteFrequencyData(bins);
   let settling=false;
   for(let i=0;i<levels.length;i++){
    // Repeat mirrored speech bands across the strip to keep the voice legible on wide screens.
    const band=Math.abs(1-(i%48)/24);
    const index=Math.round(2*Math.pow(48,band));
    const energy=live?Math.max(0,(bins[index]-50)/205):0;
    const target=rest[i]+(8.4-rest[i])*energy;
    const tau=target>levels[i]?30:115;
    levels[i]+=(target-levels[i])*(1-Math.exp(-dt/tau));
    if(Math.abs(levels[i]-rest[i])>.025)settling=true;
   }
   draw();
   if(live||settling)frame=requestAnimationFrame(tick);
  }
  function sync(){
   if(frame)cancelAnimationFrame(frame);
   frame=0;
   if(!visible()||!enabled()||!source){levels=rest.slice();draw();return}
   if(playing||levels.some((value,i)=>value!==rest[i]))frame=requestAnimationFrame(tick);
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
  return {prepare,setPlaying,sync,resetProgress};
 }
 function updateGradient(){
  const svg=shell.querySelector('svg');
  if(document.hidden||!dialog.open||shell.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches)svg.pauseAnimations?.();
  else svg.unpauseAnimations?.();
 }
  const motion=()=>!shell.classList.contains('lite')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 function enter(el){if(motion())el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'})}
 function titles(){
  if(!lastTitle||!motion())return;
  for(const node of $$('#mt,#ms,#ft,#fs')){
   if(!node.offsetWidth)continue;
   const old=node.cloneNode(true);old.removeAttribute('id');old.setAttribute('aria-hidden','true');const r=node.getBoundingClientRect(),parent=node.parentNode;
   old.style.cssText='position:absolute;pointer-events:none;margin:0;width:'+r.width+'px;top:'+node.offsetTop+'px;left:'+node.offsetLeft+'px;font:'+getComputedStyle(node).font+';color:'+getComputedStyle(node).color;
   parent.append(old);old.animate([{opacity:1},{opacity:0,transform:'translateY(-6px)'}],220).onfinish=()=>old.remove();enter(node)
  }
 }
 let flight=[];
 function setO(on){
  const pl=$('#pl');
  if((pl.dataset.o==='1')===on)return;
  const pair=full=>full?[$('#fc'),$('#wave')]:[$('#mc'),$('.voice')];
  const animate=dialog.open&&motion()&&!pl.hidden;
  const before=animate?pair(!on).map(n=>n.getBoundingClientRect()):[];
  for(const animation of flight)animation.cancel();
  flight=[];
  pl.style.overflow='';
  swapO(on);
  if(on)$('.full').scrollTop=0;
  if(!animate)return;

  // The shared elements live inside a shadow root. Measure both before writing transforms.
  const targets=pair(on),after=targets.map(n=>n.getBoundingClientRect());
  pl.style.overflow='visible';
  const current=flight;
  targets.forEach((node,index)=>{
   const from=before[index],to=after[index];
   if(!from.width||!from.height||!to.width||!to.height)return;
   const move='translate('+(from.x-to.x)+'px,'+(from.y-to.y)+'px)';
   const scale='scale('+from.width/to.width+','+from.height/to.height+')';
   current.push(node.animate([
    {transformOrigin:'top left',transform:move+' '+scale},
    {transformOrigin:'top left',transform:'none'}
   ],{duration:410,easing:'cubic-bezier(.21,.86,.23,1.07)'}));
  });
  Promise.allSettled(current.map(a=>a.finished)).then(()=>{
   if(flight===current){pl.style.overflow='';flight=[]}
  });
 }
 function swapO(on){$('#pl').dataset.o=on?'1':'0';voice?.sync();if(!on){trayKind='';$('#tray').classList.remove('on')}else $('#collapse').focus({preventScroll:true})}
 function open(newScope=[],node){init();trigger=node;scope=newScope;host.hidden=false;host.classList.remove('floating');dialog.append(host);if(!dialog.open){dialog.showModal();enter(shell)};updateGradient();draw()}
 function display(s){return audioPremiumRanges.view(s.d,s.p,bookScale,s.context)}
 function seekVisible(globalSec){
  const s=player.snapshot();
  if(s.p)player.seek(audioPremiumRanges.seekWithin(s.d,display(s),globalSec));
 }
 function jump(n){const s=player.snapshot();if(s.p)seekVisible(s.p.globalSec+n)}
 function updateText(selector,value){
  const node=$(selector);
  if(node.textContent!==value)node.textContent=value;
 }
 function renderPlayer(s){currentState=s;const has=!!s.d&&!!s.p;$('#pl').hidden=!has;if(!dialog.open)host.hidden=!has;document.documentElement.classList.toggle('library-playing',s.playing);shell.toggleAttribute('data-play',s.playing);voice.setPlaying(s.playing&&!s.status);if(!has)return;const {d,p}=s,v=display(s);const q=d.work;const chapter=v.chapter?.chapter,unit=v.unit?.u;const tag=chapter?t('chapter')+' '+chapter:unit?name(unit,d):t('bookScale');const cue=s.context?.verseCues?.findLast(c=>c.at<=p.globalSec+.015);
  const positionTag=cue?'Гл. '+s.context.chapter+' · от ст. '+cue.label:tag;
  const sub=coll(q.collectionKey)+' · '+positionTag;
  shell.style.setProperty('--hue',hues[q.collectionKey]??195);for(const x of $$('#mc,#fc'))x.style.setProperty('--h',hues[q.collectionKey]??195);
  const titleKey=q.id+'|'+sub+'|'+v.duration;if(titleKey!==lastTitle){titles();lastTitle=titleKey;$('#mt').textContent=$('#ft').textContent=q.title;$('#fs').textContent=sub+' · '+fmt(v.duration)}
  for(const x of $$('#mplay,#fplay')){setIcon(x,s.desired?'pause':'play');x.setAttribute('aria-label',t(s.desired?'pause':'play'))}updateText('#bspd',s.rate+'×');$('#vol').value=s.volume;$('#vol').style.setProperty('--v',s.volume*100+'%');$('#vol').parentElement.hidden=!s.volumeSupported;
  const key=q.id+'|'+v.start+'|'+v.end;if(key!==lastWave){lastWave=key;voice.resetProgress();$('#wave').replaceChildren(wave(key,72),el('div','knob'));$('#wave').title=t('decor');$('#wave').setAttribute('aria-valuemax',String(v.duration));
   if(motion())$('#wave').animate([{opacity:.4,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
  }
  const failed=['failed','remoteMissing','unsupported','durationMismatch','gesture'].includes(s.status);
  updateText('#ms',failed?t(s.status):(v.range===v.chapter&&v.chapter?positionTag:sub)+' · '+fmt(v.elapsed)+' / '+fmt(v.duration));
  if(failed)$('#ms').setAttribute('title',t(s.status));
  else $('#ms').removeAttribute('title');
  const f=v.duration?v.elapsed/v.duration:0;$('#pl').style.setProperty('--f',f);if(!drag){$('#wave').style.setProperty('--p',f*100+'%');updateText('#te',fmt(v.elapsed));updateText('#tr','−'+fmt(v.duration-v.elapsed));$('#wave').setAttribute('aria-valuenow',String(Math.floor(v.elapsed)));$('#wave').setAttribute('aria-valuetext',fmt(v.elapsed)+' / '+fmt(v.duration))}
  $('#book-progress').hidden=!bookScale;updateText('#book-progress',t('bookScale')+' · '+fmt(p.globalSec)+' / '+fmt(d.tl.total));
  const msg=[s.status?t(s.status):'',s.context?.fallback&&Math.abs(p.globalSec-s.context.entryGlobal)<1?t('fallback'):''].filter(Boolean).join(' · ');if(msg!==lastStatus){lastStatus=msg;$('#player-status').textContent=msg}
  updateText('#slpl',s.timer?.kind==='time'?fmt(Math.max(0,(s.timer.deadline-Date.now())/1000)):s.timer?.kind==='boundary'?t('sleep')+' · '+fmt(Math.max(0,s.timer.end-p.globalSec)):t('sleep'));$('#bslp').setAttribute('aria-pressed',String(!!s.timer));$('#previousPosition').disabled=!audioProgress.get().history.length;$('[data-a=tx]').disabled=!audioPremiumRanges.textTarget(d,p,s.context);
  if(trayKind)renderTray(s);
  markRows();
 }
 function markRows(){if(!currentState?.d)return;const s=currentState,v=display(s),key=s.d.work.id+'|'+(v.chapter?.chapter??'')+'|'+(v.unit?.id??'');if(key!==lastActive){lastActive=key;const oldY=$(".row.act")?.getBoundingClientRect().top;for(const row of $$('[data-work]')){const on=row.dataset.work===s.d.work.id&&(row.dataset.chapter?+row.dataset.chapter===v.chapter?.chapter:row.dataset.unit===v.unit?.id);row.classList.toggle('act',on);if(on&&oldY!=null&&motion()){row.style.setProperty('--delta',oldY-row.getBoundingClientRect().top+'px');void row.offsetWidth;requestAnimationFrame(()=>row.style.setProperty('--delta','0px'))}if(on)row.setAttribute('aria-current','true');else row.removeAttribute('aria-current')}}for(const row of $$('.row.act')){const start=+row.dataset.start,end=+row.dataset.end;if(end>start)row.querySelector('.rw')?.style.setProperty('--p',Math.max(0,Math.min(100,100*(s.p.globalSec-start)/(end-start)))+'%')}}
 function toggleTray(k){trayKind=trayKind===k?'':k;$('#tray').classList.toggle('on',!!trayKind);lastTray='';if(trayKind)renderTray(player.snapshot())}
 function renderTray(s){if(!s.d||!s.p)return;const c=$('#trayc'),v=display(s),r=audioPremiumRanges.view(s.d,s.p);const opts=trayKind==='speed'?player.rates.map(n=>[n+'×',()=>player.speed(n),n===s.rate]):[[t('off'),()=>player.setTimer('off'),!s.timer],...[15,30,45,60,90].map(n=>[n+' '+t('minutes'),()=>player.setTimer('time',n),false]),...(r.chapter?.end>s.p.globalSec?[[t('endChapter'),()=>player.setTimer('boundary',r.chapter.end),s.timer?.end===r.chapter.end]]:[]),...(r.unit?.end>s.p.globalSec?[[t('endUnit'),()=>player.setTimer('boundary',r.unit.end),s.timer?.end===r.unit.end]]:[]),[t('endBook'),()=>player.setTimer('boundary',s.d.tl.total),s.timer?.end===s.d.tl.total]];const sig=trayKind+JSON.stringify(opts.map(x=>[x[0],x[2]]))+s.d.work.id+'|'+r.chapter?.end+'|'+r.unit?.end;if(sig===lastTray)return;lastTray=sig;c.replaceChildren(...opts.map(([label,fn,on])=>btn('chip'+(on?' on':''),label,()=>{fn();toggleTray(trayKind)})))}
 async function activate(id,resolve,opts={},unitId=null){const n=++request;try{const work=await audioCatalogV2.get(id);if(n!==request)return;const d=unitId?audioCatalogV2.extraDetail(work,unitId):work;const target=d&&resolve(d);if(!target){toast(t('missing'));return}if(!d.files[target.fileId]?.available){toast(t("missingFile"));return}if(opts.context?.chapter!=null&&bookScale){bookScale=false;labels()}await player.select(d,target,opts);if(n===request)markRows()}catch{toast(t('failed'))}}
 async function activateUnit(d,u){const p=audioV2Core.unitEntry(d.work,d.tl,u.id);if(p)return activate(d.work.id,()=>p,{context:{unitId:u.id}});if(u.spans?.length)return activate(d.work.id,extra=>{const saved=audioProgress.resolve(extra);return saved&&!saved.unknown?saved:extra.tl.at(0)},{},u.id)}
 async function openText(){
  const {d,p,context}=player.snapshot();
  if(!window.vaheAudioOpenText)return;
  const target=audioPremiumRanges.textTarget(d,p,context);
  if(!target){toast(t('missing'));return}
  dialog.close();
  await window.vaheAudioOpenText(d.work.bookKey,target.chapter,d.work.collectionKey,
    target.unit&&audioCatalogV2.unitNumber(target.unit));
 }
 async function returnPrevious(){const old=audioProgress.get().history[0];if(!old)return;const d=await audioCatalogV2.get(old.workId);if(audioProgress.get().history[0]!==old)return;const p=audioProgress.resolve(d,old);if(p&&!p.unknown){audioProgress.popHistory();await player.select(d,p,{checkpoint:false})}else toast(t('unknown'))}
 function go(v){scope.push(v);draw()}
 function simpleRow(label,sub,action,k){const b=btn('row',null,action);b.style.gridTemplateColumns='44px minmax(0,1fr) auto';b.disabled=!action;b.append(k?cover(k):el('span','num','·'),textPair(label,sub),icon(action?'chev':'x'));body.append(b);return b}
 function hero(title,k,sub){const b=el('div','glass bh'),content=el('div');content.append(el('small','k',coll(k)),el('h2',null,title),el('small',null,sub));b.append(cover(k),content);body.append(b);return content}
 function rowRange(d,r,label,sub,action){const b=btn('row',null,action);b.disabled=!action||!d.files[r.position?.fileId]?.available;b.dataset.work=d.work.id;if(r.chapter!=null)b.dataset.chapter=r.chapter;else b.dataset.unit=r.id;const num=el('span','num');num.append(el('span','n',String(r.chapter??(audioCatalogV2.unitNumber(r.u)||'·'))));const eq=el('span','eq');eq.append(el('s'),el('s'),el('s'));num.append(eq);b.append(num,textPair(label,sub));const bar=el('span','rw');bar.append(wave(d.work.id+'|'+r.id,36));const valid=r.exact&&r.end>r.start;let fraction=0;if(valid){b.dataset.start=r.start;b.dataset.end=r.end;const saved=audioProgress.resolve(d);if(saved&&!saved.unknown)fraction=Math.max(0,Math.min(1,(saved.globalSec-r.start)/(r.end-r.start)))}bar.style.setProperty('--p',fraction*100+'%');b.append(bar,el('span','rd',valid?fmt(r.end-r.start):'—'));body.append(b);return b}
 function historyRow(s,asContinue=false){const w=idx.works.find(w=>w.id===s.workId);if(!w)return;const title=s.title||w.title;const action=()=>activate(w.id,d=>{const p=audioProgress.resolve(d,s);return p&&!p.unknown?p:null},{},s.unitId);if(asContinue){const b=btn('glass cont',null,action);const pair=textPair(title,coll(w.collectionKey)+' · '+fmt(s.globalSec));pair.className='m';const pb=el('span','pb');pb.append(icon('play'));b.append(cover(w.collectionKey),pair,pb);body.append(b)}else simpleRow(title,coll(w.collectionKey)+' · '+fmt(s.globalSec),action,w.collectionKey)}
 async function draw(dir=1){const n=++activeView;body.replaceChildren();$('#crumb').textContent=t('title');$('#back').hidden=!scope.length;body.style.setProperty('--dir',dir);$('#app').scrollTop=0;note(t('loading'));try{idx=await audioCatalogV2.index();if(n!==activeView)return;body.replaceChildren();const view=scope.at(-1);if(!view){const h=el('section','hero'),cross=cover('synodal');cross.className='cx';cross.querySelector('svg').style.fill='url(#cg)';h.append(cross,el('h1',null,t('title')));const st=el('div','stats');for(const [k,l] of [['files','recordings'],['works','works'],['collections','group']]){const z=el('span');z.append(el('b',null,String(idx.totals[k])),document.createTextNode(' '+t(l)));st.append(z)}h.append(st);body.append(h);if(!idx.playableFiles)note(t("missingFile"));const data=audioProgress.get(),saved=[...Object.values(data.works),...Object.values(data.extras)].sort((a,b)=>b.at-a.at);if(saved.length){heading(t('continueListening'));historyRow(saved[0],true)}heading(t('collections'));const grid=el('div','grid');for(const k of order){const c=Object.values(idx.collections).find(c=>c.key===k);if(!c)continue;const b=btn('glass card',null,()=>go({type:'collection',key:k}));const counts=idx.counts[k];b.append(cover(k),textPair(c.title,counts.works+' '+t('works')+' · '+counts.files+' '+t('recordings')));grid.append(b)}body.append(grid);heading(t('history'));if(data.recent.length)data.recent.slice(0,4).forEach(s=>historyRow(s));else note(t('noHistory'));simpleRow(t('history'),null,()=>go({type:'history'}));return}
  if(view.type==='collection'){const k=view.key;$('#crumb').textContent=coll(k);const counts=idx.counts[k];hero(coll(k),k,counts.works+' '+t('works')+' · '+counts.files+' '+t('recordings'));heading(t('books'));for(const w of idx.works.filter(w=>w.collectionKey===k))simpleRow(w.title,null,()=>go({type:'work',id:w.id}),k);return}
  if(view.type==='history'){$('#crumb').textContent=t('history');heading(t('history'));const data=audioProgress.get();if(!data.recent.length)note(t('noHistory'));data.recent.forEach(s=>historyRow(s));if(data.legacy?.unknown)note(t('unknown'));heading(t('previous'));data.history.forEach(s=>historyRow(s));simpleRow(t('clear'),null,()=>{audioProgress.clearHistory();renderPlayer(player.snapshot());draw()});return}
  const d=await audioCatalogV2.get(view.id);if(n!==activeView)return;const r=audioPremiumRanges.get(d);$('#crumb').textContent=d.work.title;const content=hero(d.work.title,d.work.collectionKey,fmt(d.tl.total));const acts=el('div','acts'),saved=audioProgress.resolve(d);if(saved&&!saved.unknown)acts.append(btn('btn p',t('resume')+' · '+fmt(saved.globalSec),()=>activate(d.work.id,()=>saved)));else if(saved?.unknown)content.append(el('p','note',t('unknown')));acts.append(btn('btn',t('start'),()=>activate(d.work.id,d=>d.tl.at(0))));if(Object.values(d.files).some(f=>f.available))content.append(acts);else content.append(el('p','note',t('missingFile')));heading(t('allChapters'));
  for(const c of r.chapters){const sub=[c.status==='partial'?t('partial'):c.status==='missing_audio'?t('missing'):'',c.fallbackReason?t('fallback'):'',c.exact?'00:00 — '+fmt(c.end-c.start):''].filter(Boolean).join(' · ');rowRange(d,c,t('chapter')+' '+c.chapter,sub,c.position?()=>activate(d.work.id,()=>c.position,{context:{chapter:c.chapter,fallback:!!c.fallbackReason,entryGlobal:c.position.globalSec}}):null)}
  const units=r.units.filter(x=>!['chapter','chapter_part','commentary_chapter'].includes(x.u.role));if(units.length){heading(t('units'));for(const u of units)rowRange(d,u,name(u.u,d),u.u.status==='missing_audio'?t('missing'):'',u.u.status==='available'&&u.position?()=>activateUnit(d,u.u):null)}
  const extra=Object.values(d.work.units).filter(u=>u.status==='available'&&u.spans?.length&&!audioV2Core.unitEntry(d.work,d.tl,u.id));if(extra.length||d.work.externalAppendices?.length){heading(t('extra'));for(const u of extra)simpleRow(name(u,d),null,d.files[u.spans[0].fileId]?.available?()=>activateUnit(d,u):null);for(const a of d.work.externalAppendices||[]){const owner=await audioCatalogV2.get(a.ownerWorkId);if(n!==activeView)return;const u=owner.work.units[a.unitId];if(u)simpleRow(name(u,owner),coll(owner.work.collectionKey),owner.files[a.fileId]?.available?()=>activateUnit(owner,u):null)}}
  lastActive='';markRows();
 }catch{if(n===activeView){body.replaceChildren();note(t('failed'));simpleRow(t('loading'),null,()=>draw())}}}
 function inline(node,action,kind='headphones'){if(!node)return;node.querySelector('.listen-inline')?.remove();const b=btn('listen-inline','♫',action);b.title=b.ariaLabel=t('title');if(kind==='headphones'&&node.querySelector('.br-src-l'))node.querySelector('.br-src-l').after(b);else node.append(b);return b}
 function link(node,collection,key,n,kind,mode){
  let b;
  const run=async()=>{
   if(!collection){open([],b);return}
   const token=++request;
   try{
    const work=await audioCatalogV2.find(collection,key);
    if(token!==request||!b.isConnected)return;
    if(!work){open([],b);toast(t('missing'));return}
    const d=await audioCatalogV2.get(work.id);
    if(token!==request||!b.isConnected)return;
    if(!Object.values(d.files).some(f=>f.available)){open([{type:'work',id:work.id}],b);return}if(mode==='unit'){
     const unit=audioCatalogV2.unitFor(d.work,n);
     if(unit)await activateUnit(d,unit);
     else{open([{type:'work',id:work.id}],b);toast(t('missing'))}
     return;
    }
    const e=audioV2Core.chapterEntry(d.work,d.tl,n);
    if(!e.position){open([{type:'work',id:work.id}],b);toast(t('missing'));return}
    bookScale=false;
    labels();
    await player.select(d,e.position,{context:{chapter:n,fallback:!!e.fallbackReason,entryGlobal:e.position.globalSec}});
   }catch{
    if(token===request&&b.isConnected){open([],b);toast(t('failed'))}
   }
  };
  b=inline(node,run,kind);
  if(b&&kind==='volume'&&collection){
   audioCatalogV2.find(collection,key).then(work=>{
    if(!work&&b.isConnected)b.remove();
   }).catch(()=>{}); // A failed lookup can be retried with the button.
  }
 }
 function chapter(node,locale,mode,key,n){setLanguage(locale);init();link(node,{cass:'cassian',syn:'synodal',rbo:'rbo'}[mode],key,n,'headphones')}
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
    const button=btn('listen-inline com-group-listen','♫',()=>{
     request++;
     bookScale=false;
     labels();
     player.select(detail,position,{context:{chapter,verseCues,fallback:false,entryGlobal:position.globalSec}});
    });
    button.ariaLabel=button.title='Слушать толкование · '+label;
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
  if(!grouped||v==null)link(body.querySelector('.com-auth'),collection,key,n,'volume',mode);
  if(grouped&&v!==0)verseGroups(body,key,n,v);
 }
 function books(panel,mode){const c={cass:'cassian',syn:'synodal',rbo:'rbo'}[mode];if(!c)return;audioCatalogV2.index().then(i=>{if(!panel.isConnected)return;for(const b of panel.querySelectorAll('[data-nb]'))if(i.works.some(w=>w.collectionKey===c&&w.bookKey===b.dataset.nb)&&!b.querySelector('.v2-audio-hint')){const x=document.createElement('span');x.className='v2-audio-hint';x.textContent=' ♫';b.append(x)}}).catch(()=>{})}
 return {chapter,commentary,books,open};
})();
