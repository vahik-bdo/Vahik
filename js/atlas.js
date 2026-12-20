/* Optional reader atlas. Uses the existing reader's text/navigation, never a second Bible. */
(function(){
const A=window.__VAHE_ATLAS, themeData=new Map(),themeJobs=new Map(),themeBooks=new Set('gen ex lev num deut josh judg ruth 1sam 2sam 1kgs 2kgs 1chr 2chr ezra neh esth job ps prov eccl song isa jer lam ezek dan hos joel amos obad jonah mic nah hab zeph hag zech mal mt mk lk jn acts rom 1cor 2cor gal eph phil col 1th 2th 1tim 2tim tit phlm heb jas 1pet 2pet 1jn 2jn 3jn jude rev'.split(' '));
const ownScript=new URL(document.currentScript?.src||'js/atlas.js',location.href);
function loadThemeSource(book,key,dir){
 if(themeData.has(key))return;
 if(!themeJobs.has(key))themeJobs.set(key,(async()=>{
  const url=new URL(dir+book+'.json',ownScript);
  const version=ownScript.searchParams.get('v');if(version)url.searchParams.set('v',version);
  const response=await fetch(url,{credentials:'same-origin'});if(!response.ok)throw new Error('Atlas '+response.status);
  const data=await response.json();if(!data||typeof data!=='object'||Array.isArray(data))throw new Error('Atlas schema');
  themeData.set(key,data);
 })().catch(e=>{themeJobs.delete(key);throw e}));
 return themeJobs.get(key);
}
async function loadThemes(book){
 const jobs=[];
 if(themeBooks.has(book))jobs.push(loadThemeSource(book,book,'atlas-links/'));
 if(window.__activeTranslation?.()==='syn')for(const source of supplementalSources)if(source.books.has(book))jobs.push(loadThemeSource(book,source.id+':'+book,source.dir));
 await Promise.all(jobs);
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ref=k=>{let [b,c,v]=k.split('.'),[v1,v2]=v.split('-').map(Number);return {b,c1:+c,c2:+c,v1,v2:v2||v1}};
const fmt=s=>window.__canonicalRefLabel?.(s.b,s.c1,s.v1,s.c2,s.v2)||((window.__bookNames?.()||{})[s.b]||s.b)+' '+s.c1+':'+s.v1+(s.c2!==s.c1?'–'+s.c2+':'+s.v2:s.v2!==s.v1?'–'+s.v2:'');
const src=(title,body)=>'<section class="at-footer"><details><summary>'+title+'</summary>'+body+'</details></section>';
const thematicSources=src('Источники тематических связей','<p>Автоматически отобранные связи по темам, словам и событиям; не толкование и не доказательство тождества событий. Выборка из <a href="https://www.openbible.info/labs/cross-references/" target="_blank" rel="noopener">OpenBible.info Cross References</a> (CC BY 4.0), отобрано и переведено для VAHE. Тематические связи не являются синоптическими параллелями. Нумерация сверена с Синодальным переводом; неоднозначные и неохваченные источником места пропущены.</p>');
// Independent public-domain historical/editorial datasets. Do not mix with OpenBible.
const supplementalSources=[
 {id:'web',books:new Set(['2ezra','3ezra']),dir:'atlas-web-links/',label:'WEB',title:'Перекрёстная ссылка WEB',url:'https://ebible.org/web/',footer:src('Источник перекрёстных ссылок WEB','<p>Редакторские перекрёстные ссылки из <a href="https://ebible.org/web/" target="_blank" rel="noopener">World English Bible</a> (public domain), исходные теги USFM. Нумерация проверена по Синодальному тексту. Отдельный источник, не OpenBible.info. Связь не является толкованием.</p>')},
 {id:'odr',books:new Set(['wis','2macc','tob','bar','sir','1macc']),dir:'atlas-odr-links/',label:'Дуэ–Реймс',title:'Историческая ссылка Дуэ–Реймс',url:'https://github.com/janvier-s/original-douay-rheims/tree/5bcc57fa20aae5acdc494c13b047b6287fec0b29/bible/raw',footer:src('Источник исторических ссылок Дуэ–Реймс','<p>Перекрёстные ссылки исторического издания 1609–1610, из <a href="https://github.com/janvier-s/original-douay-rheims/tree/5bcc57fa20aae5acdc494c13b047b6287fec0b29/bible/raw" target="_blank" rel="noopener">Original Douay-Rheims</a> (цифровая транскрипция CC0). Сверены реальные адреса стихов в Синодальном переводе; спорные, неполные и поздние добавления пропущены. Это не OpenBible.info и не толкование.</p>')}
];
const supplementalSource=g=>supplementalSources.find(s=>s.id===g.provenance);
const geoSources=src('Источники карты','<p>OpenBible.info Bible Geocoding Data, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>; © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, ODbL. <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener">Natural Earth</a> (public domain), береговая линия обрезана и упрощена. Современная физическая подложка, не реконструкция древних границ или маршрута.</p>');
function plain(s){return String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()}
let session=0;
function detail(box,e,title,note,source,open){const id=++session;
 box.innerHTML='<h4>'+esc(title)+'</h4><b>'+esc(fmt(e))+'</b><p class="at-verse" aria-live="polite">Загрузка…</p>'+(note?'<p class="at-note">'+esc(note)+'</p>':'')+(source?'<a class="at-source" href="'+esc(source)+'" target="_blank" rel="noopener">Источник и версии ↗</a>':'')+'<button class="pv-go at-open" type="button">Открыть стих</button>';
 const button=box.querySelector('button');button.disabled=true;button.onclick=async()=>{if(!await open(e)){button.disabled=true;button.title=window.__referenceUnavailable?.()||'Текст недоступен.'}};Promise.resolve(window.__canonicalCanOpen?.(e.b,e.c1,e.v1,e.c2,e.v2)).then(ok=>{if(id===session&&button.isConnected){button.disabled=!ok;if(!ok){button.textContent='Место недоступно полностью';button.title=window.__referenceUnavailable?.()||'Текст недоступен.'}}}).catch(()=>{if(id===session&&button.isConnected)button.textContent='Место недоступно полностью'});
 Promise.resolve(window.__canonicalVerseText?.(e.b,e.c1,e.v1,e.c2,e.v2)).then(t=>{if(id===session&&box.isConnected)box.querySelector('.at-verse').textContent=plain(t)||'Текст недоступен.'}).catch(()=>{if(id===session&&box.isConnected)box.querySelector('.at-verse').textContent='Текст недоступен.'});
}
function themes(b,c,vs){
 const data=themeData.get(b)||{};
 return [...new Set(vs)].flatMap(v=>{
  const k=b+'.'+c+'.'+v,label=fmt(ref(k)),groups=[];
  const group=(items,source)=>({t:(source?source.label:'Тематические подсказки')+' · '+label,src:label,thematic:true,...(source?{provenance:source.id}:{}),items:[...new Set(items)].map(ref)});
  const items=[...(A.edges[k]||[]),...(data[k]||[])];
  if(items.length)groups.push(group(items));
  if(window.__activeTranslation?.()==='syn')for(const source of supplementalSources){
   const extra=themeData.get(source.id+':'+b)?.[k]||[];
   if(extra.length)groups.push(group(extra,source));
  }
  return groups;
 });
}
/* Full constellation: every reference remains reachable. At overview we
   draw every star/edge, then let the reader filter by canonical book and
   inspect individual verses. Zoom is a view, not a result limit. */
const canonical='gen ex lev num deut josh judg ruth 1sam 2sam 1kgs 2kgs 1chr 2chr ezra neh esth job ps prov eccl song isa jer lam ezek dan hos joel amos obad jonah mic nah hab zeph hag zech mal 2ezra tob jdt wis sir epjer bar 1macc 2macc 3macc 3ezra mt mk lk jn acts rom 1cor 2cor gal eph phil col 1th 2th 1tim 2tim tit phlm heb jas 1pet 2pet 1jn 2jn 3jn jude rev'.split(' ');
function constellation(stage,pages,card,credit,g,source,open){
 let book='',selected=0,zoom=1,cx=150,cy=110,drag=null,pinch=null,ignoreClickUntil=0;
 const indexed=g.items.map((r,i)=>({r,i})),ordered=indexed.slice().sort((a,b)=>(canonical.indexOf(a.r.b)-canonical.indexOf(b.r.b))||a.r.c1-b.r.c1||a.r.v1-b.r.v1||a.i-b.i);
 const groups=new Map();for(const x of ordered){if(!groups.has(x.r.b))groups.set(x.r.b,[]);groups.get(x.r.b).push(x)}
 const nm=b=>(window.__bookNames?.()||{})[b]||b;
 pages.classList.add('at-network-controls');
 pages.innerHTML='<div class="at-network-toolbar"><div class="at-network-count" aria-live="polite"></div></div><div class="at-network-find"><label><span>Книга</span><select aria-label="Книга со связями"></select></label><label><span>Поиск</span><input type="search" placeholder="Книга, глава или стих" aria-label="Поиск по книгам и ссылкам" autocomplete="off"></label></div><details class="at-network-ref" open><summary></summary><div class="at-ref-buttons" aria-label="Список связей"></div><p class="at-network-empty" hidden>Нет совпадений. Измените поиск или книгу.</p></details>';
 const toolbar=pages.querySelector('.at-network-toolbar');
 const bookSelect=pages.querySelector('select'),search=pages.querySelector('input'),refs=pages.querySelector('.at-ref-buttons'),count=pages.querySelector('.at-network-count'),list=pages.querySelector('details'),summary=pages.querySelector('summary'),empty=pages.querySelector('.at-network-empty');
 stage.before(toolbar,pages.querySelector('.at-network-find'));
 const statusText={available:'Доступно',partial:'Частично',unavailable:'Нет в переводе',unknown:'Не проверено'};
 const norm=s=>String(s).toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/\s+/g,' ').trim();
 for(const x of indexed)x.status=window.__canonicalAvailabilityHint?.(x.r.b,x.r.c1,x.r.v1,x.r.c2,x.r.v2,!!g.thematic)||'unknown';
 for(const [b,a] of [['',ordered],...groups])bookSelect.add(new Option((b?nm(b):'Все книги')+' · '+a.length,b));
 function visible(){const query=norm(search.value);return(book?groups.get(book):ordered).filter(x=>!query||norm([fmt(x.r),short(x.r),nm(x.r.b),x.r.b].join(' ')).includes(query))}
 function statusCount(a){const n=a.filter(x=>x.status==='available').length,p=a.filter(x=>x.status==='partial').length,u=a.filter(x=>x.status==='unknown').length;return n+' из '+a.length+' доступны'+(p?' · '+p+' частично':'')+(u?' · '+u+' не проверено':'')}
 function reset(){zoom=1;cx=150;cy=110;applyView()}
 function applyView(){const svg=stage.querySelector('svg');if(!svg)return;const w=300/zoom,h=220/zoom;cx=Math.max(w/2,Math.min(300-w/2,cx));cy=Math.max(h/2,Math.min(220-h/2,cy));svg.setAttribute('viewBox',[cx-w/2,cy-h/2,w,h].join(' '));svg.style.touchAction='pan-y'}
 // Convert real viewport position to a normalized point in the SVG content (including possible letterboxing).
 function graphPoint(svg,x,y){const r=svg.getBoundingClientRect(),scale=Math.min(r.width/300,r.height/220);if(!scale)return [0,0];return [(x-r.left-r.width/2)/(300*scale),(y-r.top-r.height/2)/(220*scale)]}
 function clampZoom(z){return Math.max(1,Math.min(3,z))}
 function zoomAt(svg,z,x,y){const [u,v]=graphPoint(svg,x,y),next=clampZoom(z),worldX=cx+u*300/zoom,worldY=cy+v*220/zoom;zoom=next;cx=worldX-u*300/zoom;cy=worldY-v*220/zoom;applyView()}
 function touchPair(e,svg){return [...e.touches].filter(t=>t.target===svg||svg.contains(t.target))}
 function midpoint(a,b){return [(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)]}
 stage.tabIndex=0;stage.setAttribute('role','group');stage.setAttribute('aria-label','Созвездие. Масштаб: колесо мыши или жест двумя пальцами. Клавиши плюс и минус меняют масштаб, ноль сбрасывает.');
 stage.onkeydown=e=>{if(e.target!==stage||e.ctrlKey||e.metaKey||e.altKey)return;if(!['+','=','-','_','0'].includes(e.key))return;e.preventDefault();if(e.key==='0'){reset();return}const svg=stage.querySelector('svg');if(!svg)return;const r=svg.getBoundingClientRect();zoomAt(svg,zoom+(['+','='].includes(e.key)?.5:-.5),r.left+r.width/2,r.top+r.height/2)};

 function updateControls(){
  const a=visible();count.textContent=statusCount(indexed);
  summary.textContent='Ссылки · '+a.length+' из '+indexed.length;
  if(book||search.value)summary.textContent+=' ('+statusCount(a)+')';
  empty.hidden=!!a.length;
 }
 function select(i){selected=i;drawStars();[...refs.querySelectorAll('button')].forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.ref===selected)));const e=g.items[i];detail(card,e,supplementalSource(g)?.title||(g.thematic?'Тематическая подсказка':'Параллель VAHE'),e.note,supplementalSource(g)?.url||(g.thematic?'https://www.openbible.info/labs/cross-references/':''),open);card.querySelector('.at-verse')?.setAttribute('tabindex','0')}
 function drawStars(){
  const listItems=ordered,n=listItems.length,matching=new Set(visible().map(x=>x.i));
  const points=listItems.map((x,k)=>{const a=2*Math.PI*k/n-Math.PI/2,ring=n>30?1-(k%3)*.16:n>15?1-(k%2)*.14:1;return {...x,x:150+122*ring*Math.cos(a),y:110+88*ring*Math.sin(a)}});
  const paths=points.map(p=>'<path class="at-thread'+(p.i===selected?' at-thread-active':'')+' at-thread-'+p.status+(!matching.has(p.i)&&p.i!==selected?' at-filter-muted':'')+'" d="M150 110 Q'+((150+p.x)/2+9)+' '+((110+p.y)/2-7)+' '+p.x.toFixed(2)+' '+p.y.toFixed(2)+'" '+(p.r.maybe?'stroke-dasharray="3 3"':'')+'/>').join('');
  const stars=points.map(p=>'<g data-star="'+p.i+'"><circle cx="'+p.x.toFixed(2)+'" cy="'+p.y.toFixed(2)+'" r="'+(p.i===selected?5:n>30?2.5:3.5)+'" class="at-star'+(p.i===selected?' at-star-active':'')+' at-star-'+p.status+(!matching.has(p.i)&&p.i!==selected?' at-filter-muted':'')+'"/><title>'+esc(fmt(p.r)+' · '+statusText[p.status])+'</title></g>').join('');
  let active=points.find(p=>p.i===selected);
  stage.classList.add('at-full-constellation');stage.innerHTML='<svg viewBox="0 0 300 220" role="img" aria-label="'+esc('Созвездие: '+n+' связей')+'"><defs><pattern id="atFullDust" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".5" fill="currentColor" opacity=".18"/></pattern><radialGradient id="atFullGlow"><stop stop-color="currentColor" stop-opacity=".17"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs><rect width="300" height="220" fill="url(#atFullDust)"/><ellipse cx="150" cy="110" rx="105" ry="72" fill="url(#atFullGlow)"/><ellipse cx="150" cy="110" rx="122" ry="88" class="at-orbit"/><ellipse cx="150" cy="110" rx="91" ry="64" class="at-orbit at-orbit-inner"/>'+paths+stars+'<circle cx="150" cy="110" r="16" class="at-star-hub"/><text x="150" y="114" text-anchor="middle" class="at-hub-symbol">✧</text>'+(active?'<text x="'+Math.max(50,Math.min(250,active.x))+'" y="'+Math.max(15,Math.min(210,active.y-9))+'" text-anchor="middle" class="at-star-label">'+esc(short(active.r))+'</text>':'')+'</svg>';
  const svg=stage.querySelector('svg');applyView();
  svg.addEventListener('click',e=>{if(drag?.moved||pinch||performance.now()<ignoreClickUntil)return;const point=e.target.closest('[data-star]');if(point){const i=+point.dataset.star;if(!visible().some(x=>x.i===i)){book='';bookSelect.value='';search.value='';updateControls();drawRefs()}select(i)}});
  svg.addEventListener('wheel',e=>{if(!Number.isFinite(e.deltaY)||!e.deltaY)return;if(e.cancelable)e.preventDefault();const dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?svg.getBoundingClientRect().height:1);zoomAt(svg,zoom*Math.exp(-dy*.003),e.clientX,e.clientY)},{passive:false});
  // Keep one-finger vertical scrolling native. Only a two-touch gesture beginning inside this graph consumes touch events.
  function startPinch(e){if(pinch)return;const touches=touchPair(e,svg);if(touches.length!==2)return;const [a,b]=touches,[x,y,dist]=midpoint(a,b);if(dist<4)return;const [u,v]=graphPoint(svg,x,y);pinch={a:a.identifier,b:b.identifier,dist,zoom,wx:cx+u*300/zoom,wy:cy+v*220/zoom};ignoreClickUntil=performance.now()+300;if(e.cancelable)e.preventDefault()}
  svg.addEventListener('touchstart',e=>{if(!pinch&&touchPair(e,svg).length===1)ignoreClickUntil=0;startPinch(e)},{passive:false});
  svg.addEventListener('touchmove',e=>{if(!pinch){startPinch(e);return}const t=touchPair(e,svg),a=t.find(q=>q.identifier===pinch.a),b=t.find(q=>q.identifier===pinch.b);if(!a||!b||t.length!==2){pinch=null;ignoreClickUntil=performance.now()+300;return}if(e.cancelable)e.preventDefault();const [x,y,dist]=midpoint(a,b),[u,v]=graphPoint(svg,x,y);zoom=clampZoom(pinch.zoom*dist/pinch.dist);cx=pinch.wx-u*300/zoom;cy=pinch.wy-v*220/zoom;ignoreClickUntil=performance.now()+300;applyView()},{passive:false});
  const endPinch=e=>{if(pinch){if(e.cancelable)e.preventDefault();pinch=null;ignoreClickUntil=performance.now()+300}};
  svg.addEventListener('touchend',endPinch,{passive:false});svg.addEventListener('touchcancel',endPinch,{passive:false});
  svg.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||zoom<=1)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx,cy,moved:false}});
  svg.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId||zoom<=1)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.abs(dx)+Math.abs(dy)>4){drag.moved=true;svg.setPointerCapture(e.pointerId)}if(drag.moved){const r=svg.getBoundingClientRect(),scale=Math.min(r.width/300,r.height/220)*zoom;if(scale){cx=drag.cx-dx/scale;cy=drag.cy-dy/scale;applyView()}ignoreClickUntil=performance.now()+150}});
  svg.addEventListener('pointerup',e=>{if(drag?.id===e.pointerId){if(drag.moved)ignoreClickUntil=performance.now()+150;drag=null}});svg.addEventListener('pointercancel',e=>{if(drag?.id===e.pointerId)drag=null});svg.addEventListener('pointerleave',e=>{if(drag?.id===e.pointerId&&!drag.moved)drag=null});
 }
 function short(r){const abbr={gen:'Быт',ex:'Исх',lev:'Лев',num:'Числ',deut:'Втор',josh:'Нав',judg:'Суд',ruth:'Руф','1sam':'1 Цар','2sam':'2 Цар','1kgs':'3 Цар','2kgs':'4 Цар','1chr':'1 Пар','2chr':'2 Пар',ezra:'Езд',neh:'Неем',job:'Иов',ps:'Пс',prov:'Притч',eccl:'Еккл',song:'Песн',isa:'Ис',jer:'Иер',lam:'Плач',ezek:'Иез',dan:'Дан',hos:'Ос',joel:'Иоил',amos:'Ам',obad:'Авд',jonah:'Ион',mic:'Мих',nah:'Наум',hab:'Авв',zeph:'Соф',hag:'Агг',zech:'Зах',mal:'Мал',mt:'Мф',mk:'Мк',lk:'Лк',jn:'Ин',acts:'Деян',rom:'Рим','1cor':'1 Кор','2cor':'2 Кор',gal:'Гал',eph:'Еф',phil:'Флп',col:'Кол','1th':'1 Фес','2th':'2 Фес','1tim':'1 Тим','2tim':'2 Тим',tit:'Тит',phlm:'Флм',heb:'Евр',jas:'Иак','1pet':'1 Пет','2pet':'2 Пет','1jn':'1 Ин','2jn':'2 Ин','3jn':'3 Ин',jude:'Иуд',rev:'Откр'};const full=fmt(r),name=nm(r.b);return full.startsWith(name+' ')?(abbr[r.b]||name)+full.slice(name.length):full}
 function drawRefs(){refs.replaceChildren();for(const x of visible()){const b=document.createElement('button');b.type='button';b.dataset.ref=x.i;b.dataset.status=x.status;const label=fmt(x.r),name=document.createElement('span');name.textContent=label;b.append(name);if(x.status!=='available'){const hint=document.createElement('small');hint.textContent=statusText[x.status];b.append(hint)}b.setAttribute('aria-label',label+(x.status==='available'?'':', '+statusText[x.status]));b.setAttribute('aria-pressed',String(x.i===selected));b.onclick=()=>{select(x.i);const title=card.querySelector('h4');if(title){title.tabIndex=-1;title.focus({preventScroll:true});card.scrollIntoView({block:'nearest',behavior:'instant'})}};refs.append(b)}}
 function filter(){book=bookSelect.value;const a=visible(),previous=selected;if(a.length&&!a.some(x=>x.i===selected))selected=a[0].i;updateControls();drawRefs();refs.scrollTop=0;reset();if(previous!==selected)select(selected);else drawStars();list.open=true}
 bookSelect.onchange=filter;search.oninput=filter;
 updateControls();drawRefs();select(selected);credit.innerHTML=(g.thematic?(supplementalSource(g)?.footer||thematicSources):'<p class="at-note">Евангельская таблица VAHE. Пунктир — возможная параллель.</p>')+'<p class="at-note">Все звёзды сохранены. Пустые контуры — неполные или недоступные ссылки; поиск выделяет совпадения. Масштаб — колесо мыши или жест двумя пальцами; при фокусе графика клавиши +, − и 0 (сброс).</p>';
}
function graph(box,groups,sourceLabel,open){
 let gi=0,pg=0,sel=0;
 if(!groups.length){box.innerHTML='<p class="pv-nt">Для выбранного места нет проверенных связей в атласе. Данные пока неполные.</p>';return}
 box.innerHTML='<div class="at-choose"><label>Группа <select></select></label></div><div class="at-graph"></div><div class="at-detail"></div><div class="at-pages"></div><div class="at-credit"></div>';
 const choose=box.querySelector('select'),stage=box.querySelector('.at-graph'),pages=box.querySelector('.at-pages'),card=box.querySelector('.at-detail'),credit=box.querySelector('.at-credit');
 groups.forEach((g,i)=>choose.add(new Option(g.thematic?(supplementalSource(g)?.label||'Тема')+' · '+g.src:g.t,i)));choose.onchange=()=>{gi=+choose.value;pg=0;sel=0;draw()};
 function draw(){box.querySelector('.at-network-toolbar')?.remove();box.querySelector('.at-network-find')?.remove();let g=groups[gi],items=g.items.slice(pg*6,pg*6+6),root=g.src||sourceLabel;stage.classList.remove('at-full-constellation');stage.removeAttribute('tabindex');stage.removeAttribute('role');stage.removeAttribute('aria-label');stage.onkeydown=null;pages.classList.remove('at-network-controls');if(g.thematic||g.items.length>6){constellation(stage,pages,card,credit,g,root,open);return}
 stage.innerHTML='<svg viewBox="0 0 300 220" aria-hidden="true"><defs><pattern id="atDust" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".6" fill="currentColor" opacity=".17"/></pattern></defs><rect width="300" height="220" fill="url(#atDust)"/><ellipse cx="150" cy="110" rx="110" ry="68" fill="none" stroke="currentColor" opacity=".15"/><ellipse cx="150" cy="110" rx="70" ry="44" fill="none" stroke="currentColor" opacity=".3" stroke-dasharray="2 5"/>'+items.map((s,i)=>{let a=2*Math.PI*i/items.length-Math.PI/2,x=150+106*Math.cos(a),y=110+82*Math.sin(a);return '<path d="M150 110 Q'+((150+x)/2+12)+' '+((110+y)/2-9)+' '+x+' '+y+'" stroke="currentColor" stroke-width="'+(sel===i?'1.8':'1')+'" opacity="'+(sel===i?'.9':'.35')+'" fill="none" '+(s.maybe?'stroke-dasharray="4 4"':'')+'/>'}).join('')+'</svg><div class="at-hub"><span>✧</span><b>'+esc(root)+'</b></div>';
 items.forEach((s,i)=>{let a=2*Math.PI*i/items.length-Math.PI/2,btn=document.createElement('button');btn.type='button';btn.className='at-node';btn.style.left=(50+35*Math.cos(a))+'%';btn.style.top=(50+37*Math.sin(a))+'%';btn.textContent=fmt(s);btn.setAttribute('aria-pressed',String(i===sel));btn.title=s.maybe?'Возможная параллель':supplementalSource(g)?.title||(g.thematic?'Тематическая подсказка':'Параллель VAHE');btn.onclick=()=>{sel=i;draw();stage.querySelectorAll('button')[i]?.focus({preventScroll:true})};stage.appendChild(btn)});
 pages.innerHTML='';if(g.items.length>6){for(const [name,d] of [['←',-1],['→',1]]){const btn=document.createElement('button');btn.className='pv-go';btn.textContent=name;btn.disabled=pg+d<0||(pg+d)*6>=g.items.length;btn.onclick=()=>{pg+=d;sel=0;draw()};pages.appendChild(btn)}}
 if(items[sel])detail(card,items[sel],g.thematic?'Тематическая подсказка':items[sel].maybe?'Возможная параллель':'Параллель VAHE',items[sel].note,'',open);
 credit.innerHTML=g.thematic?(supplementalSource(g)?.footer||thematicSources):'<p class="at-note">Евангельская таблица VAHE. Пунктир — возможная параллель.</p>';
 }draw()
}
const mapJobs=new Map(),loadedMaps=new Set();
function loadGeography(book){
 if(!Array.isArray(A.mapBooks)||!A.mapBooks.includes(book)||loadedMaps.has(book))return Promise.resolve();
 if(!mapJobs.has(book))mapJobs.set(book,(async()=>{
  const url=new URL('atlas-maps/'+book+'.json',ownScript),version=ownScript.searchParams.get('v');if(version)url.searchParams.set('v',version);
  const response=await fetch(url,{credentials:'same-origin'});if(!response.ok)throw Error('Atlas map '+response.status);
  const maps=await response.json();if(!maps||Array.isArray(maps)||Object.keys(maps).some(k=>!k.startsWith(book+'.')||!Array.isArray(maps[k]?.marks)))throw Error('Atlas map schema');
  Object.assign(A.maps,maps);loadedMaps.add(book);
 })().catch(error=>{mapJobs.delete(book);throw error}));
 return mapJobs.get(book);
}
function geography(box,b,c,open){
 if(Array.isArray(A.mapBooks)&&A.mapBooks.includes(b)&&!loadedMaps.has(b)){
  const note=document.createElement('p');note.className='at-note';note.textContent='Загрузка карты…';box.replaceChildren(note);
  loadGeography(b).then(()=>{if(note.isConnected&&note.parentNode===box)geography(box,b,c,open)}).catch(()=>{if(note.isConnected&&note.parentNode===box){note.textContent='Карта пока недоступна. ';const retry=document.createElement('button');retry.className='pv-go';retry.type='button';retry.textContent='Повторить';retry.onclick=()=>geography(box,b,c,open);note.append(retry)}});return;
 }
 let g=A.maps[b+'.'+c];if(g?.anchorSource==='vahe-synodal-text'&&window.__activeTranslation?.()!=='syn'){box.innerHTML='<p class="at-empty">Географическая привязка пока проверена только по Синодальному переводу.</p><p class="at-note">Для других переводов соответствие мест ещё не установлено. Переключите перевод, чтобы открыть карту.</p>'+geoSources;return}if(g?.anchorMode==='mixed'&&window.__activeTranslation?.()!=='syn'){const marks=g.marks.filter(m=>m.anchorSource!=='vahe-synodal-text');g={...g,marks,unplaced:!marks.some(m=>m.xy)};if(!marks.length)g=null}if(g&&window.__activeTranslation?.()!=='syn'){const denied={'aef4242':new Set(['rom.16.5']),'a11bbbe':new Set(['col.2.1'])};const marks=g.marks.flatMap(m=>{const blocked=denied[m.id];if(!blocked)return[m];const refs=(m.refs||[m.ref]).filter(r=>!blocked.has(r));return refs.length?[{...m,ref:refs[0],refs}]:[]});g={...g,marks,unplaced:!marks.some(m=>Array.isArray(m.xy))};if(!marks.length)g=null}if(g&&b==='2sam'&&c===8){const a=g.marks.find(m=>m.id==='a159fa4'),alias=g.marks.find(m=>m.id==='a3e66cd');if(a&&alias){const refs=[...new Set([...a.refs,...alias.refs])].sort((x,y)=>+x.split('.').at(-1)-+y.split('.').at(-1));g={...g,marks:g.marks.filter(m=>m.id!==alias.id).map(m=>m.id===a.id?{...m,refs,ref:refs[0],sourceAliases:[{id:alias.id,url:alias.url}]}:m)}}}if(!g){if(Array.isArray(A.noNamedPlaces)&&A.noNamedPlaces.includes(b)&&window.__activeTranslation?.()==='syn'){box.innerHTML='<p class="at-empty">В этой книге нет именованных географических мест.</p><p class="at-note">Проверено по Синодальному тексту VAHE. Географическая карта не требуется.</p>'+geoSources;return}box.innerHTML='<p class="at-empty">Карта этой главы пока не подготовлена.</p><p class="at-note">Атлас постепенно пополняется. Отсутствие карты не означает, что места в главе неизвестны.</p>'+geoSources;return}
 const dense=g.marks.length>12,local=g.anchorSource==='vahe-synodal-text',mixedLocal=!local&&g.marks.some(m=>m.anchorSource==='vahe-synodal-text'),prophetic=g.context==='prophetic-mentions';const propheticContext=prophetic?'<p class="at-note" data-at-context="prophetic">Речь идёт об упоминаниях в тексте, в том числе пророчествах, а не об установленном месте события.</p>':'';const provenance=local?'<p class="at-note" data-at-provenance="local">Названия в Синодальном тексте VAHE. Привязка к стихам проверена здесь, а не в OpenBible. Локализация города не подтверждает историчность события или маршрута.</p>':mixedLocal?'<p class="at-note" data-at-provenance="mixed">В этой главе есть дополнительные названия из греческих добавлений к Синодальному тексту. Для них источник стиха указан отдельно; OpenBible не индексирует эти стихи.</p>':'';box.innerHTML='<p class="at-note">Места главы · проверенная выборка ('+g.marks.length+')</p>'+provenance+propheticContext+(g.context==='poetic-mentions'?'<p class="at-note" data-at-context="poetic">Географические названия и поэтические образы текста; не устанавливаем место события или маршрут.</p>':'')+'<div class="at-map"></div>'+(dense?'<label class="at-place-search"><span>Найти место</span><input type="search" placeholder="Название места" autocomplete="off" aria-label="Найти место в главе"><span class="at-place-count" aria-live="polite">'+g.marks.length+'</span></label>':'')+'<div class="at-places'+(dense?' at-places-dense':'')+'"></div><div class="at-detail"></div>'+geoSources;
 let stage=box.querySelector('.at-map'),list=box.querySelector('.at-places'),card=box.querySelector('.at-detail');
 function draw(i){let m=g.marks[i];if(g.unplaced){stage.innerHTML='<div class="at-unplaced"><b>Нет подтверждённой точки</b><span>Географические области и спорные места описаны в карточках ниже.</span></div>'}
 else {const [lo,bot,hi,top]=g.bounds,cx=(lo+hi)/2,cy=(bot+top)/2,k=Math.cos(cy*Math.PI/180),p=Math.min(268/((hi-lo)*k),182/(top-bot)),X=x=>150+(x-cx)*p*k,Y=y=>110-(y-cy)*p;
 stage.innerHTML='<svg viewBox="0 0 300 220" aria-label="Современная физическая карта"><rect width="300" height="220" class="at-sea"/><g transform="matrix('+[p*k,0,0,p,150-cx*p*k,110+cy*p].join(' ')+')"><path d="'+A.land[g.land]+'" class="at-land" vector-effect="non-scaling-stroke" fill-rule="evenodd"/>'+(g.land==='galilee'?'<path d="'+A.land.lakes+'" class="at-sea" vector-effect="non-scaling-stroke" fill-rule="evenodd"/>':'')+'</g><path d="M284 34V14m-4 6 4-6 4 6" stroke="currentColor" fill="none"/><text x="280" y="11" fill="currentColor" font-size="8">С</text>'+g.marks.map((x,j)=>x.xy?'<g data-place="'+j+'" style="cursor:pointer"><circle cx="'+X(x.xy[0])+'" cy="'+Y(x.xy[1])+'" r="'+(j===i?8:4)+'" class="'+(j===i?'at-marker-active':'at-marker')+'" '+(x.kind==='V'||(!x.kind&&x.alt>2)?'stroke-dasharray="2 2"':'')+'/><title>'+esc(x.label)+'</title>'+(j===i?'<text x="'+Math.max(34,Math.min(266,X(x.xy[0])))+'" y="'+Math.max(13,Y(x.xy[1])-12)+'" text-anchor="middle" fill="currentColor" font-size="9" class="at-map-label">'+esc(x.label)+'</text>':'')+'</g>':'').join('')+'</svg>';stage.querySelectorAll('[data-place]').forEach(el=>el.addEventListener('click',()=>draw(+el.dataset.place)))}
 list.querySelectorAll('button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));let r=ref(m.ref);const localCard=m.anchorSource==='vahe-synodal-text';detail(card,r,m.label,m.confidence+'. '+m.note,localCard?'':m.url,open);if(localCard){const node=document.createElement('div');node.className='at-source-aliases';node.dataset.atProvenance='local';const link=(url,label)=>{const a=document.createElement('a');a.className='at-source';a.href=url;a.target='_blank';a.rel='noopener';a.textContent=label+' ↗';node.append(a)};link(m.anchorUrl,'Источник стиха · Синодальный текст VAHE');if(m.geoSource)link(m.geoSource.url,m.geoSource.role==='identity-and-coordinate'?'География · OpenBible (локализация города)':'География · OpenBible (идентификация названия)');if(m.coordinateSource)link(m.coordinateSource.url,'Координата · '+m.coordinateSource.label);for(const [j,url] of (m.externalEvidence||[]).filter(url=>url!==m.coordinateSource?.url).entries())link(url,'Дополнительное географическое свидетельство '+(j+1));card.append(node)}if(m.sourceAliases?.length){const node=document.createElement('div');node.className='at-source-aliases';for(const a of m.sourceAliases){const link=document.createElement('a');link.className='at-source';link.href=a.url;link.target='_blank';link.rel='noopener';link.textContent='Дополнительный источник ↗';node.append(link)}card.append(node)}
 if(m.refs?.length>1){const more=document.createElement('div');more.className='at-more-refs';const cap=document.createElement('span');cap.textContent='Также в этой главе';more.append(cap);for(const k of m.refs.slice(1)){const e=ref(k),b=document.createElement('button');b.type='button';b.className='pv-go';b.textContent=fmt(e);b.onclick=async()=>{if(!await open(e))b.title=window.__referenceUnavailable?.()||'Текст недоступен.'};more.append(b)}card.append(more)}
 }
 g.marks.forEach((m,i)=>{let btn=document.createElement('button');btn.type='button';btn.textContent=m.label+(m.kind==='A'?' · область':m.kind==='U'?' · спорно':m.kind==='C'?' · контекст':m.kind==='V'?' · версия':m.xy?'':' ?');btn.onclick=()=>draw(i);list.appendChild(btn)});if(dense){const input=box.querySelector('.at-place-search input'),count=box.querySelector('.at-place-count'),normalize=v=>v.toLocaleLowerCase('ru').replace(/ё/g,'е').trim();input.addEventListener('input',()=>{const q=normalize(input.value);let visible=0;[...list.children].forEach((btn,i)=>{btn.hidden=!normalize(g.marks[i].label).includes(q);if(!btn.hidden)visible++});count.textContent=visible?visible+' / '+g.marks.length:'Нет совпадений';list.scrollTop=0})}draw(Math.max(0,g.marks.findIndex(m=>m.xy)))
}
window.__atlas={themes,loadThemes,graph,geography};
})();
