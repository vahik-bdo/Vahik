/* Settings → Offline. A checkbox selects a download; only the worker can confirm
   that an entire pack is in Cache Storage. A book opened individually is not a pack. */
(()=>{
if(!('serviceWorker' in navigator)||location.protocol==='file:')return;

/* The reader may load its first book *before* window.load registers the worker.
   Keep successfully loaded book scripts from this one uncontrolled page in the same
   persistent, URL-keyed store as sw.js. Reuse the HTTP cache when available. */
if(!navigator.serviceWorker.controller&&'caches' in window){
 const base=new URL('data/',document.baseURI).href,seen=new Set();
 const bookPath=s=>s&&s.tagName==='SCRIPT'&&s.src.startsWith(base)&&/^(cass|rbo|syn|arar|nasb|elb)\/([a-z0-9]+)\.js$/.exec(s.src.slice(base.length));
 function remember(s){
  if(!bookPath(s)||seen.has(s.src))return;
  const url=s.src;seen.add(url);
  caches.open('nz-data-v1').then(async c=>{
   if(!await c.match(url))await c.add(new Request(url,{cache:'force-cache',mode:'same-origin'}));
  }).catch(()=>seen.delete(url)); // A storage failure must never prevent reading online.
 }
 const onload=e=>remember(e.target);
 function scan(claimed=false){
  for(const s of document.scripts){
   const m=bookPath(s);if(!m)continue;
   if(window.NTDATA?.[m[1]]?.[m[2]])remember(s);
   else if(claimed)s.addEventListener('load',()=>remember(s),{once:true});
  }
 }
 document.addEventListener('load',onload,true);scan();
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  document.removeEventListener('load',onload,true);
  scan(true); // Also catch an uncontrolled request that is still in flight at claim.
 },{once:true});
}

const R=document.documentElement,panel=document.getElementById('panel');if(!panel)return;
const L={
 ru:{tab:'Офлайн',title:'Чтение без интернета',note:'Галочка только выбирает пакет. Чтобы читать весь перевод без сети, отметьте его и нажмите «Сохранить выбранное». Аудиокниги и толкования в эти пакеты не входят.',core:'Интерфейс сайта',ready:'Готов',checking:'Проверяем…',unknown:'Не проверено',
  tr:{cass:'Кассиан',rbo:'РБО',syn:'Синодальный перевод',arar:'Нор Арарат 2018',nasb:'NASB',elb:'Elberfelder 1905'},audio:'Звуки природы',fonts:'Дополнительные шрифты',
  save:'Сохранить выбранное',del:'Удалить сохранённое',saved:'Доступно офлайн',notsaved:'Пакет не сохранён',saving:'Сохранение…',removing:'Удаление…',
  done:'Выбранные пакеты доступны офлайн.',update:'Сайт обновился. Чтобы обновить сохранённый пакет, выберите его и сохраните ещё раз.',err:'Не удалось сохранить: ',offline:'Нет подключения. Скачать пакеты можно только при наличии интернета.',
  used:'Занято на устройстве',persist:'Хранилище защищено от автоочистки',nopersist:'Браузер может очистить хранилище при нехватке места',offpill:'Офлайн',mb:'МБ',confirm:'Удалить все сохранённые тексты, звуки и дополнительные шрифты? Интерфейс останется.',nosw:'Не удалось проверить офлайн-хранилище. Откройте страницу ещё раз при подключении к интернету.'},
 en:{tab:'Offline',title:'Reading without internet',note:'A tick selects a pack; it does not download it. To read a whole translation offline, select it and choose “Save selected”. Audiobooks and commentaries are not included.',core:'Site interface',ready:'Ready',checking:'Checking…',unknown:'Not verified',
  tr:{cass:'Cassian',rbo:'RBO',syn:'Synodal Bible',arar:'Nor Ararat 2018',nasb:'NASB',elb:'Elberfelder 1905'},audio:'Nature sounds',fonts:'Additional fonts',
  save:'Save selected',del:'Delete saved files',saved:'Available offline',notsaved:'Pack not saved',saving:'Saving…',removing:'Removing…',
  done:'Selected packs are available offline.',update:'The site has been updated. To update a saved pack, select it and save it again.',err:'Could not save: ',offline:'No connection. Downloading packs requires internet.',
  used:'Used on this device',persist:'Storage is protected from auto-cleanup',nopersist:'The browser may clear storage when space runs low',offpill:'Offline',mb:'MB',confirm:'Delete all saved texts, sounds and additional fonts? The interface will stay.',nosw:'Could not check offline storage. Reopen this page when you are online.'},
 hy:{tab:'Օֆլայն',title:'Ընթերցում առանց ինտերնետի',note:'Նշումը միայն ընտրում է փաթեթը։ Ամբողջ թարգմանությունն առանց ինտերնետի կարդալու համար նշեք այն և սեղմեք «Պահել ընտրվածը»։ Աուդիոգրքերն ու մեկնությունները ներառված չեն։',core:'Կայքի միջերես',ready:'Պատրաստ է',checking:'Ստուգվում է…',unknown:'Ստուգված չէ',
  tr:{cass:'Կասիան',rbo:'ՌԲՕ',syn:'Սինոդական թարգմանություն',arar:'Նոր Արարատ 2018',nasb:'NASB',elb:'Elberfelder 1905'},audio:'Բնության ձայներ',fonts:'Լրացուցիչ տառատեսակներ',
  save:'Պահել ընտրվածը',del:'Ջնջել պահվածը',saved:'Հասանելի է օֆլայն',notsaved:'Փաթեթը պահված չէ',saving:'Պահվում է…',removing:'Ջնջվում է…',
  done:'Ընտրված փաթեթները հասանելի են օֆլայն։',update:'Կայքը թարմացվել է։ Պահված փաթեթը թարմացնելու համար ընտրեք այն և կրկին պահեք։',err:'Չհաջողվեց պահել․ ',offline:'Կապ չկա։ Փաթեթները ներբեռնելու համար ինտերնետ է պետք։',
  used:'Զբաղված է սարքում',persist:'Պահոցը պաշտպանված է ինքնաշխատ մաքրումից',nopersist:'Բրաուզերը կարող է մաքրել պահոցը տեղի պակասի դեպքում',offpill:'Օֆլայն',mb:'ՄԲ',confirm:'Ջնջե՞լ բոլոր պահված տեքստերը, ձայներն ու լրացուցիչ տառատեսակները։ Միջերեսը կմնա։',nosw:'Չհաջողվեց ստուգել պահոցը։ Ինտերնետին միանալուց հետո նորից բացեք այս էջը։'},
 de:{tab:'Offline',title:'Lesen ohne Internet',note:'Ein Häkchen wählt ein Paket nur aus. Um eine ganze Übersetzung offline zu lesen, wählen Sie sie aus und tippen Sie auf „Auswahl speichern“. Hörbücher und Kommentare sind nicht enthalten.',core:'Benutzeroberfläche',ready:'Bereit',checking:'Wird geprüft…',unknown:'Nicht geprüft',
  tr:{cass:'Cassian',rbo:'RBO',syn:'Russische Synodalübersetzung',arar:'Nor Ararat 2018',nasb:'NASB',elb:'Elberfelder 1905'},audio:'Naturklänge',fonts:'Zusätzliche Schriften',
  save:'Auswahl speichern',del:'Gespeichertes löschen',saved:'Offline verfügbar',notsaved:'Paket nicht gespeichert',saving:'Wird gespeichert…',removing:'Wird gelöscht…',
  done:'Die ausgewählten Pakete sind offline verfügbar.',update:'Die Website wurde aktualisiert. Um ein gespeichertes Paket zu aktualisieren, wählen Sie es aus und speichern Sie es erneut.',err:'Speichern fehlgeschlagen: ',offline:'Keine Verbindung. Zum Herunterladen der Pakete ist Internet nötig.',
  used:'Belegt auf diesem Gerät',persist:'Speicher ist vor automatischer Bereinigung geschützt',nopersist:'Der Browser kann den Speicher bei Platzmangel leeren',offpill:'Offline',mb:'MB',confirm:'Alle gespeicherten Texte, Klänge und zusätzlichen Schriften löschen? Die Oberfläche bleibt erhalten.',nosw:'Der Offline-Speicher konnte nicht geprüft werden. Öffnen Sie die Seite erneut, sobald Sie online sind.'}
};
const GROUPS=['cass','rbo','syn','arar','nasb','elb','audio','fonts'];
L.ru.removePack=n=>'Удалить офлайн-пакет «'+n+'»?';
L.en.removePack=n=>'Delete the “'+n+'” offline pack?';
L.hy.removePack=n=>'Ջնջե՞լ «'+n+'» օֆլայն փաթեթը։';
L.de.removePack=n=>'Offline-Paket „'+n+'“ löschen?';
/*GEN:sizes*/const SIZES={"arar":1562325,"cass":1468409,"chrysostom":19702771,"comm":18994613,"elb":1150844,"nasb":1015653,"rbo":6324083,"syn":7550076};/*GEN:end*/
const lg=()=>L[R.lang]||L.en;
const nav=panel.querySelector('.tabs'),tab=document.createElement('button');
tab.type='button';tab.dataset.tab='off';nav.appendChild(tab);
const sec=document.createElement('section');sec.dataset.s='off';sec.id='offSec';panel.insertBefore(sec,panel.querySelector('div[hidden]')||null);
sec.innerHTML='<h4></h4><p class="off-note"></p><div class="off-list">'
 +'<div class="off-row"><span class="off-n" id="off-core-name"></span><span class="off-s" id="off-core-status"></span></div>'
 +GROUPS.map(g=>'<div class="off-row"><label><input type="checkbox" data-g="'+g+'" aria-labelledby="off-name-'+g+'" aria-describedby="off-status-'+g+'"><span class="off-n"><span id="off-name-'+g+'"></span><small></small></span><span class="off-s" id="off-status-'+g+'"></span></label>'
  +'<button type="button" class="off-remove" data-remove="'+g+'" hidden><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button></div>').join('')
 +'</div><div class="off-bar" aria-hidden="true" hidden><i id="off-i"></i></div><div class="row"><button type="button" class="btn on" id="off-save"></button><button type="button" class="btn" id="off-del" hidden></button></div>'
 +'<p class="off-msg" id="off-msg" role="status"></p><p class="off-note" id="off-store"></p>';
const node=sel=>sec.querySelector(sel),rows=[...sec.querySelectorAll('input[data-g]')];
const selected=()=>rows.filter(r=>r.checked).map(r=>r.dataset.g);
const fmt=n=>(n/1048576).toFixed(n<1048576*10?1:0)+' '+lg().mb;
const pill=document.createElement('div');pill.id='off-pill';document.body.appendChild(pill);
let st=null,busy='',submitted=[],failed=[],notice='',progress=0,usage=null,persisted=false;

function render(){
 const t=lg(),any=GROUPS.some(g=>st?.groups[g]?.saved);
 tab.textContent=t.tab;pill.textContent=t.offpill;pill.hidden=navigator.onLine;
 node('h4').textContent=t.title;node('.off-note').textContent=t.note;
 node('#off-core-name').textContent=t.core;
 node('#off-core-status').textContent=st?.coreReady===true?'✓ '+t.ready:st||notice==='nosw'?t.unknown:t.checking;
 for(const input of rows){
  const g=input.dataset.g,s=st?.groups[g],name=node('#off-name-'+g);
  name.textContent=t.tr[g]||t[g];name.nextElementSibling.textContent=SIZES[g]?fmt(SIZES[g]):'';
  input.disabled=!!busy;
  const remove=node('[data-remove="'+g+'"]');
  remove.hidden=!s?.saved;remove.disabled=!!busy;
  remove.title=t.removePack(name.textContent);remove.setAttribute('aria-label',remove.title);
  node('#off-status-'+g).textContent=!s?(notice==='nosw'?t.unknown:t.checking):s.saved?'✓ '+t.saved+(s.date?', '+new Date(s.date).toLocaleDateString(R.lang||undefined):''):t.notsaved;
 }
 const b=node('#off-save');b.textContent=t.save;b.disabled=!!busy||!st||!navigator.onLine||!selected().length;
 const d=node('#off-del');d.textContent=t.del;d.hidden=!any;d.disabled=!!busy;
 node('.off-bar').hidden=busy!=='saving';node('#off-i').style.width=progress+'%';
 const outdated=any&&st.savedBuild&&st.savedBuild!==st.build;
 node('#off-msg').textContent=busy?t[busy]:failed.length?t.err+failed.map(g=>t.tr[g]||t[g]).join(', '):notice==='nosw'?t.nosw:!navigator.onLine?t.offline:notice?t[notice]:outdated?t.update:'';
 node('#off-store').textContent=usage?t.used+': '+fmt(usage.usage||0)+(usage.quota?' / '+fmt(usage.quota):'')+'. '+(persisted?t.persist:t.nopersist)+'.':'';
}

async function storage(){
 try{usage=await navigator.storage.estimate();persisted=!!await navigator.storage.persisted?.();render()}catch(_){}
}
async function cmd(o){
 const current=navigator.serviceWorker.controller;
 if(current){current.postMessage(o);return}
 let timer;
 try{
  const reg=await Promise.race([navigator.serviceWorker.ready,new Promise(resolve=>{timer=setTimeout(resolve,8000)})]);
  if(!reg?.active)throw new Error('worker not ready');
  reg.active.postMessage(o);
 }finally{clearTimeout(timer)}
}
function unavailable(){busy='';notice='nosw';failed=[];render()}
function refresh(){cmd({cmd:'status'}).catch(unavailable);storage()}
tab.onclick=()=>{
 panel.scrollTop=0;panel.querySelectorAll('[data-s]').forEach(e=>e.classList.toggle('on',e===sec));
 nav.querySelectorAll('button').forEach(e=>e.classList.toggle('on',e===tab));refresh();
};
sec.addEventListener('change',e=>{if(e.target.matches('input[data-g]')){notice='';failed=[];render()}});
node('#off-save').onclick=()=>{
 if(busy||!navigator.onLine||!st)return;
 submitted=selected();if(!submitted.length)return;
 busy='saving';notice='';failed=[];progress=0;render();
 navigator.storage?.persist?.().catch(()=>{});
 cmd({cmd:'save',groups:submitted}).catch(unavailable);
};
let removing=[];
function removePacks(groups,question){
 if(busy||!confirm(question))return;
 removing=groups;busy='removing';notice='';failed=[];render();cmd({cmd:'remove',groups}).catch(unavailable);
}
node('#off-del').onclick=()=>removePacks(GROUPS,lg().confirm);
for(const button of sec.querySelectorAll('[data-remove]')){
 const g=button.dataset.remove;
 button.onclick=()=>{if(st?.groups[g]?.saved)removePacks([g],button.title)};
}
navigator.serviceWorker.addEventListener('message',e=>{
 const d=e.data;if(!d||d.nz!=='offline')return;
 if(d.type==='progress'&&busy==='saving'){progress=d.total?Math.round(d.done/d.total*100):0;node('#off-i').style.width=progress+'%'}
 else if(d.type==='done'){
  st=d.status;
  if(busy==='saving'){
   failed=submitted.filter(g=>d.failed?.includes(g)||!st?.groups[g]?.saved);
   rows.forEach(r=>{if(submitted.includes(r.dataset.g)&&!failed.includes(r.dataset.g))r.checked=false});
   notice=failed.length?'':'done';busy='';submitted=[];
  }
  render();storage();
 }else if(d.type==='status'){
  st=d.status;
  if(notice==='nosw')notice='';
  if(busy==='removing'&&removing.every(g=>d.removed?.includes(g)||!st.groups[g]?.saved)){
   busy='';render();storage();
   if(sec.classList.contains('on')&&document.activeElement===document.body)
    node('[data-g="'+removing[0]+'"]').focus({preventScroll:true});
   removing=[];
  }else render();
 }else if(d.type==='error')unavailable();
});
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(sec.classList.contains('on'))refresh()});
addEventListener('online',()=>{render();if(sec.classList.contains('on'))refresh()});addEventListener('offline',render);
new MutationObserver(render).observe(R,{attributes:true,attributeFilter:['lang']});
render();
})();
