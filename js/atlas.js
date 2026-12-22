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
 {id:'web',books:new Set(['2ezra','3ezra']),dir:'atlas-web-links/',label:'WEB',note:'Редакторские перекрёстные ссылки World English Bible. Это не толкование.',title:'Перекрёстная ссылка WEB',url:'https://ebible.org/web/',footer:src('Источник перекрёстных ссылок WEB','<p>Редакторские перекрёстные ссылки из <a href="https://ebible.org/web/" target="_blank" rel="noopener">World English Bible</a> (public domain), исходные теги USFM. Нумерация проверена по Синодальному тексту. Отдельный источник, не OpenBible.info. Связь не является толкованием.</p>')},
 {id:'odr',books:new Set(['wis','2macc','tob','bar','sir','1macc']),dir:'atlas-odr-links/',label:'Дуэ–Реймс',note:'Исторические перекрёстные ссылки издания Дуэ–Реймс (1609–1610). Это не толкование.',title:'Историческая ссылка Дуэ–Реймс',url:'https://github.com/janvier-s/original-douay-rheims/tree/5bcc57fa20aae5acdc494c13b047b6287fec0b29/bible/raw',footer:src('Источник исторических ссылок Дуэ–Реймс','<p>Перекрёстные ссылки исторического издания 1609–1610, из <a href="https://github.com/janvier-s/original-douay-rheims/tree/5bcc57fa20aae5acdc494c13b047b6287fec0b29/bible/raw" target="_blank" rel="noopener">Original Douay-Rheims</a> (цифровая транскрипция CC0). Сверены реальные адреса стихов в Синодальном переводе; спорные, неполные и поздние добавления пропущены. Это не OpenBible.info и не толкование.</p>')}
];
const supplementalSource=g=>supplementalSources.find(s=>s.id===g.provenance);
// The List must credit the same edition as the Constellation for each group.
function themeAttribution(g){
 const s=supplementalSource(g);
 if(s)return {note:s.note,footer:s.footer};
 if(!g.provenance)return {note:'Автоматически отобранные связи OpenBible.info по темам, словам и событиям; не толкование.',footer:'<p class="at-footer"><a href="https://www.openbible.info/labs/cross-references/" target="_blank" rel="noopener">OpenBible.info Cross References</a> · CC BY 4.0, автоматический отбор VAHE.</p>'};
 return {note:'Источник этой группы не указан.',footer:''};
}
const geoSources=src('Источники карты','<p>OpenBible.info Bible Geocoding Data, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>; © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, ODbL. <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener">Natural Earth</a> (public domain), береговая линия обрезана и упрощена. Современная физическая подложка, не реконструкция древних границ или маршрута.</p>');
function plain(s){return String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()}
let session=0;
function detail(box,e,title,note,source,open,localTarget){const id=++session;
 box.innerHTML='<h4>'+esc(title)+'</h4><b>'+esc(fmt(e))+'</b><p class="at-verse" aria-live="polite">Загрузка…</p>'+(note?'<p class="at-note">'+esc(note)+'</p>':'')+(source?'<a class="at-source" href="'+esc(source)+'" target="_blank" rel="noopener">Источник и версии ↗</a>':'')+'<button class="pv-go at-open" type="button">Открыть стих</button>';
 const button=box.querySelector('button');button.disabled=true;if(localTarget)button.textContent='Открыть стих '+localTarget.c+':'+localTarget.v;button.onclick=async()=>{if(!await open(e,localTarget)){button.disabled=true;button.title=window.__referenceUnavailable?.()||'Текст недоступен.'}};Promise.resolve(window.__canonicalCanOpen?.(e.b,e.c1,e.v1,e.c2,e.v2,localTarget)).then(ok=>{if(id===session&&button.isConnected){button.disabled=!ok;if(!ok){button.textContent='Место недоступно полностью';button.title=window.__referenceUnavailable?.()||'Текст недоступен.'}}}).catch(()=>{if(id===session&&button.isConnected)button.textContent='Место недоступно полностью'});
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
 const norm=s=>String(s).toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[‐‑‒–—−]/g,'-').replace(/\s+/g,' ').trim();
 for(const x of indexed)x.status=window.__canonicalAvailabilityHint?.(x.r.b,x.r.c1,x.r.v1,x.r.c2,x.r.v2,!!g.thematic)||'unknown';
 for(const [b,a] of [['',ordered],...groups])bookSelect.add(new Option((b?nm(b):'Все книги')+' · '+a.length,b));
 // An exact chapter:verse query must also find a reference covering that
 // verse. Parse only the *displayed* edition address, never invent canonical
 // matches for a shifted or unavailable translation.
 function coversAddress(full,shortLabel,bookName,code,address){
  const compact=s=>norm(s).replace(/\s+/g,'');
  const wanted=compact(address[1]),chapter=+address[2],verse=+address[3];
  const prefix=s=>norm(s).match(/^(.*?)\s+\d+:/)?.[1]||'';
  const names=[bookName,prefix(full),prefix(shortLabel),code].map(compact);
  const requested=norm(address[1]);
  // Preserve a whole-word book-name suffix, e.g. Коринфянам 4:5 matched
  // 1 Коринфянам before. Numbered aliases still distinguish 1 and 2.
  if(wanted&&!names.includes(wanted)&&![prefix(full),prefix(shortLabel)].some(n=>n.endsWith(' '+requested)))return false;
  const parts=norm(full).match(/\s(\d+):(\d+)[a-zа-я]?(?:-(?:(?:\d+):)?\d+[a-zа-я]?)*(?:\s*\([^)]*\))?$/);
  if(!parts)return false;
  const tail=parts[0].trim().replace(/\s*\([^)]*\)$/,'').split('-');
  const firstChapter=+parts[1],firstVerse=+parts[2];
  let lastChapter=firstChapter,lastVerse=firstVerse;
  for(const token of tail.slice(1)){const m=/^(?:(\d+):)?(\d+)[a-zа-я]?$/.exec(token);if(!m)return false;const c=m[1]?+m[1]:lastChapter,v=+m[2];if(c<lastChapter||(c===lastChapter&&v<lastVerse))return false;lastChapter=c;lastVerse=v}
  // Same-chapter ranges are precise. For a cross-chapter label, only the
  // explicitly printed endpoints are guaranteed without loading chapter lengths.
  if(firstChapter!==lastChapter)return chapter===firstChapter&&verse===firstVerse||chapter===lastChapter&&verse===lastVerse;
  return chapter===firstChapter&&verse>=firstVerse&&verse<=lastVerse
 }
 const exactAddress=q=>/^(.*?)\s*(\d+)\s*:\s*(\d+)$/.exec(q);
 const targetKey=t=>t?t.c+':'+t.v:'';
 let shownTarget='';
 function matchingTarget(r){
  const address=exactAddress(norm(search.value));
  if(!address)return null;
  const full=fmt(r);
  return coversAddress(full,short(r,full),nm(r.b),r.b,address)?{c:+address[2],v:+address[3]}:null;
 }
 function visible(){const query=norm(search.value),address=exactAddress(query);return(book?groups.get(book):ordered).filter(x=>{if(!query)return true;const full=fmt(x.r),abbr=short(x.r,full),name=nm(x.r.b);return address?coversAddress(full,abbr,name,x.r.b,address):norm([full,abbr,name,x.r.b].join(' ')).includes(query)})}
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
 function select(i){selected=i;refreshStars();[...refs.querySelectorAll('button')].forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.ref===selected)));const e=g.items[i],target=matchingTarget(e);shownTarget=targetKey(target);detail(card,e,supplementalSource(g)?.title||(g.thematic?'Тематическая подсказка':'Параллель VAHE'),e.note,supplementalSource(g)?.url||(g.thematic?'https://www.openbible.info/labs/cross-references/':''),open,target);card.querySelector('.at-verse')?.setAttribute('tabindex','0')}
 // A selection changes only active and filtered styles, never the geometry.
 // Keep the existing SVG and its input listeners rather than rebuild every star.
 let liveSVG=null;const n=ordered.length,points=ordered.map((x,k)=>{const a=2*Math.PI*k/n-Math.PI/2,ring=n>30?1-(k%3)*.16:n>15?1-(k%2)*.14:1;return {...x,x:150+122*ring*Math.cos(a),y:110+88*ring*Math.sin(a)}});
 function refreshStars(){
  const svg=stage.querySelector('svg');if(!svg||svg!==liveSVG){drawStars();return}
  const matching=new Set(visible().map(x=>x.i)),paths=svg.querySelectorAll('.at-thread'),stars=svg.querySelectorAll('[data-star] .at-star');
  if(paths.length!==n||stars.length!==n){drawStars();return}
  points.forEach((p,k)=>{const active=p.i===selected,muted=!matching.has(p.i)&&!active;
   paths[k].classList.toggle('at-thread-active',active);paths[k].classList.toggle('at-filter-muted',muted);
   stars[k].classList.toggle('at-star-active',active);stars[k].classList.toggle('at-filter-muted',muted);
   const radius=String(active?5:n>30?2.5:3.5);if(stars[k].getAttribute('r')!==radius)stars[k].setAttribute('r',radius);
  });
  const active=points.find(p=>p.i===selected),label=svg.querySelector('.at-star-label');
  if(active&&label){label.setAttribute('x',Math.max(50,Math.min(250,active.x)));label.setAttribute('y',Math.max(15,Math.min(210,active.y-9)));label.textContent=short(active.r)}
 }
 function drawStars(){
  const matching=new Set(visible().map(x=>x.i));
  const paths=points.map(p=>'<path class="at-thread'+(p.i===selected?' at-thread-active':'')+' at-thread-'+p.status+(!matching.has(p.i)&&p.i!==selected?' at-filter-muted':'')+'" d="M150 110 Q'+((150+p.x)/2+9)+' '+((110+p.y)/2-7)+' '+p.x.toFixed(2)+' '+p.y.toFixed(2)+'" '+(p.r.maybe?'stroke-dasharray="3 3"':'')+'/>').join('');
  const stars=points.map(p=>'<g data-star="'+p.i+'"><circle cx="'+p.x.toFixed(2)+'" cy="'+p.y.toFixed(2)+'" r="'+(p.i===selected?5:n>30?2.5:3.5)+'" class="at-star'+(p.i===selected?' at-star-active':'')+' at-star-'+p.status+(!matching.has(p.i)&&p.i!==selected?' at-filter-muted':'')+'"/><title>'+esc(fmt(p.r)+' · '+statusText[p.status])+'</title></g>').join('');
  let active=points.find(p=>p.i===selected);
  stage.classList.add('at-full-constellation');stage.innerHTML='<svg viewBox="0 0 300 220" role="img" aria-label="'+esc('Созвездие: '+n+' связей')+'"><defs><pattern id="atFullDust" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".5" fill="currentColor" opacity=".18"/></pattern><radialGradient id="atFullGlow"><stop stop-color="currentColor" stop-opacity=".17"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs><rect width="300" height="220" fill="url(#atFullDust)"/><ellipse cx="150" cy="110" rx="105" ry="72" fill="url(#atFullGlow)"/><ellipse cx="150" cy="110" rx="122" ry="88" class="at-orbit"/><ellipse cx="150" cy="110" rx="91" ry="64" class="at-orbit at-orbit-inner"/>'+paths+stars+'<circle cx="150" cy="110" r="16" class="at-star-hub"/><text x="150" y="114" text-anchor="middle" class="at-hub-symbol">✧</text>'+(active?'<text x="'+Math.max(50,Math.min(250,active.x))+'" y="'+Math.max(15,Math.min(210,active.y-9))+'" text-anchor="middle" class="at-star-label">'+esc(short(active.r))+'</text>':'')+'</svg>';
  const svg=stage.querySelector('svg');liveSVG=svg;applyView();
  // A single stationary finger may land next to a painted star. Leave all
  // visible geometry and the direct mouse/painted-star interaction intact.
  // Distances are CSS pixels at the current viewBox (including letterboxing).
  let finger=null,touchClick=null;
  const closeTo=(t,x,y)=>Math.hypot(t.clientX-x,t.clientY-y)<=7;
  svg.addEventListener('touchstart',e=>{touchClick=null;const t=e.changedTouches[0];finger=e.touches.length===1&&t?{id:t.identifier,x:t.clientX,y:t.clientY}:null},{passive:true});
  svg.addEventListener('touchmove',e=>{if(!finger)return;const t=[...e.touches].find(q=>q.identifier===finger.id);if(e.touches.length!==1||!t||!closeTo(t,finger.x,finger.y))finger=null},{passive:true});
  svg.addEventListener('touchend',e=>{const t=finger&&[...e.changedTouches].find(q=>q.identifier===finger.id);if(t&&!e.touches.length&&closeTo(t,finger.x,finger.y))touchClick={x:t.clientX,y:t.clientY,time:performance.now()};finger=null},{passive:true});
  svg.addEventListener('touchcancel',()=>{finger=null;touchClick=null},{passive:true});
  function nearbyStar(x,y){
   const hit=document.elementFromPoint(x,y);
   if(!hit||!svg.contains(hit)||hit.closest('.at-star-hub,.at-hub-symbol,.at-star-label,[data-star]'))return null;
   const label=svg.querySelector('.at-star-label')?.getBoundingClientRect();
   if(label&&x>=label.left&&x<=label.right&&y>=label.top&&y<=label.bottom)return null;
   const matrix=svg.getScreenCTM();if(!matrix)return null;
   const v=svg.viewBox.baseVal,p=new DOMPoint(x,y).matrixTransform(matrix.inverse()),within=(a,b)=>a>=v.x&&a<=v.x+v.width&&b>=v.y&&b<=v.y+v.height;
   if(!within(p.x,p.y))return null;
   let nearest=null,first=Infinity,second=Infinity;
   for(const star of svg.querySelectorAll('[data-star] .at-star')){
    const sx=+star.getAttribute('cx'),sy=+star.getAttribute('cy');if(!within(sx,sy))continue;
    const q=new DOMPoint(sx,sy).matrixTransform(matrix),d=Math.hypot(q.x-x,q.y-y);
    if(d<first){second=first;first=d;nearest=star}else if(d<second)second=d;
   }
   // Muted stars still compete for nearest: a miss must never clear a filter
   // or select a more distant match over the star the reader aimed at.
   if(!nearest||first>14||second-first<4||nearest.classList.contains('at-filter-muted'))return null;
   return +nearest.closest('[data-star]').dataset.star;
  }
  svg.addEventListener('click',e=>{
   const t=touchClick;touchClick=null;
   if(drag?.moved||pinch||performance.now()<ignoreClickUntil)return;
   const point=e.target.closest('[data-star]');
   if(point){const i=+point.dataset.star;if(!visible().some(x=>x.i===i)){book='';bookSelect.value='';search.value='';updateControls();drawRefs()}select(i);return}
   if(!t||performance.now()-t.time>450||(e.pointerType&&e.pointerType!=='touch')||e.sourceCapabilities?.firesTouchEvents===false||!closeTo(e,t.x,t.y))return;
   const i=nearbyStar(t.x,t.y);if(i!==null&&i!==selected&&visible().some(q=>q.i===i))select(i);
  });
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
 function short(r,full=fmt(r)){const abbr={gen:'Быт',ex:'Исх',lev:'Лев',num:'Числ',deut:'Втор',josh:'Нав',judg:'Суд',ruth:'Руф','1sam':'1 Цар','2sam':'2 Цар','1kgs':'3 Цар','2kgs':'4 Цар','1chr':'1 Пар','2chr':'2 Пар',ezra:'Езд',neh:'Неем',job:'Иов',ps:'Пс',prov:'Притч',eccl:'Еккл',song:'Песн',isa:'Ис',jer:'Иер',lam:'Плач',ezek:'Иез',dan:'Дан',hos:'Ос',joel:'Иоил',amos:'Ам',obad:'Авд',jonah:'Ион',mic:'Мих',nah:'Наум',hab:'Авв',zeph:'Соф',hag:'Агг',zech:'Зах',mal:'Мал',mt:'Мф',mk:'Мк',lk:'Лк',jn:'Ин',acts:'Деян',rom:'Рим','1cor':'1 Кор','2cor':'2 Кор',gal:'Гал',eph:'Еф',phil:'Флп',col:'Кол','1th':'1 Фес','2th':'2 Фес','1tim':'1 Тим','2tim':'2 Тим',tit:'Тит',phlm:'Флм',heb:'Евр',jas:'Иак','1pet':'1 Пет','2pet':'2 Пет','1jn':'1 Ин','2jn':'2 Ин','3jn':'3 Ин',jude:'Иуд',rev:'Откр'};const name=nm(r.b);return full.startsWith(name+' ')?(abbr[r.b]||name)+full.slice(name.length):full}
 function drawRefs(){refs.replaceChildren();for(const x of visible()){const b=document.createElement('button');b.type='button';b.dataset.ref=x.i;b.dataset.status=x.status;const label=fmt(x.r),name=document.createElement('span');name.textContent=label;b.append(name);if(x.status!=='available'){const hint=document.createElement('small');hint.textContent=statusText[x.status];b.append(hint)}b.setAttribute('aria-label',label+(x.status==='available'?'':', '+statusText[x.status]));b.setAttribute('aria-pressed',String(x.i===selected));b.onclick=()=>{select(x.i);const title=card.querySelector('h4');if(title){title.tabIndex=-1;title.focus({preventScroll:true});card.scrollIntoView({block:'nearest',behavior:'instant'})}};refs.append(b)}}
 function filter(){book=bookSelect.value;const a=visible(),previous=selected;if(a.length&&!a.some(x=>x.i===selected))selected=a[0].i;updateControls();drawRefs();refs.scrollTop=0;reset();if(previous!==selected||targetKey(matchingTarget(g.items[selected]))!==shownTarget)select(selected);else refreshStars();list.open=true}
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

// Shared local modern relief. A chapter may reuse a regional raster only if every
// original point fits with a margin. Places and source references remain untouched.
const terrainRegions=[
 {id:'galilee',bounds:[35.09,32.581616495137965,35.97,33.017848393314566],mpp:105.56778554661734,water:[35.60,32.82,'Галилейское море']},
 {id:'jerusalem',bounds:[34.85,31.529052582545283,35.77,31.990372568799962],mpp:111.63911199545547,water:[35.49,31.72,'Мёртвое море']},
 {id:'rome',bounds:[11.925,41.66350381976061,12.955,42.115695937456714],mpp:109.43004744781209,water:[12.12,41.76,'Тирренское море']},
 {id:'central-levant',bounds:[34.05,31.37279397109039,36.15,32.4242037164224],mpp:254.44218144632052,water:[34.45,32.0,'Средиземное море'],extraWater:[[35.49,31.60,'Мёртвое море']],minSeparation:60,groupClose:true,selectedLabelOnly:true},
 {id:'levant-overview',bounds:[32.75,31.248001740265742,37.75,33.73480923446705],mpp:601.8327326171841,water:[33.9,32.6,'Средиземное море'],minSeparation:60,groupClose:true,selectedLabelOnly:true},
 {id:'west-anatolia',bounds:[25.4,37.096896759573376,30.6,39.5031460421071],mpp:582.3257532589621,water:[26.4,38.10,'Эгейское море'],minSeparation:60,groupClose:true,selectedLabelOnly:true,source:'natural-earth',wideScale:true},
 {id:'aegean-overview',bounds:[19.7,36.53819477928158,30.7,41.57199620505981],mpp:1218.3076917084247,water:[25.15,38.6,'Эгейское море'],minSeparation:60,groupClose:true,selectedLabelOnly:true,source:'natural-earth',wideScale:true}
];
function terrainRegion(g){
 const pins=g?.marks?.filter(m=>Array.isArray(m.xy))||[];
 if(g?.unplaced||!pins.length)return null;
 return terrainRegions.find(r=>{const [l,b,h,t]=r.bounds,dx=(h-l)*.07,dy=(t-b)*.07;if(!pins.every(m=>Number.isFinite(m.xy[0])&&Number.isFinite(m.xy[1])&&m.xy[0]>=l+dx&&m.xy[0]<=h-dx&&m.xy[1]>=b+dy&&m.xy[1]<=t-dy))return false;if(!r.minSeparation||r.groupClose)return true;const merc=y=>Math.asinh(Math.tan(y*Math.PI/180)),p=pins.map(m=>[(m.xy[0]-l)/(h-l)*780,(merc(t)-merc(m.xy[1]))/(merc(t)-merc(b))*460]);for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(Math.hypot(p[i][0]-p[j][0],p[i][1]-p[j][1])<r.minSeparation)return false;return true})||null;
}
// Only the wider central region uses ordinary-place grouping. Every member
// remains an original record; centroid is a display group, not a new place.
function groupTerrainPlaces(points,gap=60){
 let groups=points.map(p=>({members:[p],x:p.x,y:p.y}));
 function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
 function make(members){const sorted=members.slice().sort((a,b)=>a.i-b.i),n=sorted.length;return {members:sorted,x:sorted.reduce((s,p)=>s+p.x,0)/n,y:sorted.reduce((s,p)=>s+p.y,0)/n}}
 // Deterministic merging also catches centroids that are closer than any
 // original pair. All final display centres are at least gap units apart.
 for(;;){let hit=null;for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++){const a=groups[i],b=groups[j],d=distance(a,b);if(d<gap||a.members.some(p=>b.members.some(q=>distance(p,q)<gap))){if(!hit||d<hit.d)hit={i,j,d}}}if(!hit)return groups;const {i,j}=hit;groups[i]=make([...groups[i].members,...groups[j].members]);groups.splice(j,1)}
}
const terrainAsset=(r,theme)=>{const u=new URL('atlas-terrain/'+r.id+'-'+theme+'.webp',ownScript),v=ownScript.searchParams.get('v');if(v)u.searchParams.set('v',v);return u.href};
const terrainLoads=new Map();
function loadTerrain(r){
 if(!terrainLoads.has(r.id))terrainLoads.set(r.id,Promise.all(['light','dark'].map(theme=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>im.naturalWidth===780&&im.naturalHeight===460?resolve():reject(Error('Atlas terrain dimensions'));im.onerror=()=>reject(Error('Atlas terrain unavailable'));im.src=terrainAsset(r,theme)}))).catch(e=>{terrainLoads.delete(r.id);throw e}));
 return terrainLoads.get(r.id);
}
const tabghaTradition={label:'Табха · храм умножения хлебов',xy:[35.548943,32.873510],kind:'T',note:'Церковь чтит это место как место умножения хлебов и рыб. Точка указывает на современный храм, не точное место чуда. Название Табха в главе не встречается.',ref:'jn.6.11',url:'https://rusdm.ru/gps/',churchUrl:'https://rusdm.ru/advice/1010'};
// Independent church tradition registry: shrine coordinates, not biblical point IDs.
const churchShrines={"schema":1,"kind":"church-tradition","sites":{"holySepulchre":{"id":"church-holy-sepulchre-complex","name":"Храм Гроба Господня","marker":"Храм Гроба Господня","kind":"church-tradition","shrineXY":[35.229819,31.778165],"coordinateRole":"modern-shrine-complex","coordinateSource":{"url":"https://rusdm.ru/gps/","row":"Иерусалим. Старый город. Храм Гроба Господня","official":"Русская духовная миссия в Иерусалиме","precision":"координата храмового комплекса"},"traditionSources":[{"label":"Иерусалимский Патриархат · Голгофа","url":"https://en.jerusalem-patriarchate.info/the-holy-sepulcher-and-the-all-holy-church-of-the-resurrection/the-horrendous-golgotha/"},{"label":"Иерусалимский Патриархат · Кувуклия","url":"https://en.jerusalem-patriarchate.info/the-holy-sepulchre/the-holy-edicule/?print=print"},{"label":"Иерусалимский Патриархат · праздник Воскресения","url":"https://en.jerusalem-patriarchate.info/articles-speeches/the-feast-of-the-resurrection-at-the-patriarchate-of-jerusalem/"}],"note":"В Иерусалимском храме Воскресения Христова Церковь почитает места Распятия, погребения и Воскресения Господа. Метка обозначает храмовый комплекс, а не отдельную точку Креста или гробницы. Евангелие не называет современного адреса.","alternative":{"label":"Иная предложенная локализация — Садовая гробница","url":"https://gardentomb.com/about-us/","note":"Её хранители называют это возможным местом. Показываем принятую православную традицию, не объявляя историко-археологический спор закрытым."},"existingOpenBibleContext":"a631d35 — Голгофа остаётся U: конкурирующие локализации. Не приписывать этот ID святыне. Гроб в главах Воскресения не имеет отдельного проверенного OpenBible ID в VAHE."},"akeldama":{"id":"church-akeldama-onuphrius","name":"Акелдама · монастырь Онуфрия Великого","marker":"Монастырь Онуфрия","kind":"church-tradition","shrineXY":[35.233128,31.768382],"coordinateRole":"modern-monastery","coordinateSource":{"url":"https://rusdm.ru/gps/","row":"Иерусалим. Монастырь прп. Онуфрия Великого","official":"Русская духовная миссия в Иерусалиме","precision":"координата современного монастыря"},"traditionSources":[{"label":"Иерусалимский Патриархат · монастырь на земле крови","url":"https://en.jerusalem-patriarchate.info/articles-speeches/the-monastery-of-st-onuphrius-on-the-field-of-blood/"},{"label":"Иерусалимский Патриархат · память Онуфрия Великого","url":"https://en.jerusalem-patriarchate.info/articles-speeches/the-feast-of-saint-onuphrius-at-the-patriarchate-3/"}],"note":"По церковному преданию, монастырь преподобного Онуфрия находится в местности Акелдама — земля крови. Точка отмечает современный монастырь, а не точные границы евангельского участка или место смерти Иуды.","alternative":{"label":"OpenBible · конкурирующие локализации Акелдамы","url":"https://www.openbible.info/geo/ancient/a040ba5","note":"Существующая библейская карточка остаётся без точной точки; не подменяем её координатой монастыря."},"existingOpenBibleContext":"a040ba5 — земля крови остаётся U; независимая карточка предания."}},"chapters":{"jn.19":[{"site":"holySepulchre","scriptureRefs":["jn.19.17","jn.19.41"],"title":"Голгофа и Гроб Господень","association":"Распятие и гробница"}],"jn.20":[{"site":"holySepulchre","scriptureRefs":["jn.20.1"],"title":"Гроб Господень","association":"Приход Марии Магдалины ко гробу"}],"mt.27":[{"site":"holySepulchre","scriptureRefs":["mt.27.33","mt.27.60"],"title":"Голгофа и Гроб Господень","association":"Распятие и погребение"},{"site":"akeldama","scriptureRefs":["mt.27.8"],"title":"Акелдама · земля крови","association":"Название поля"}],"mt.28":[{"site":"holySepulchre","scriptureRefs":["mt.28.6"],"title":"Гроб Господень","association":"Весть ангела о Воскресении"}],"mk.15":[{"site":"holySepulchre","scriptureRefs":["mk.15.22","mk.15.46"],"title":"Голгофа и Гроб Господень","association":"Распятие и погребение"}],"mk.16":[{"site":"holySepulchre","scriptureRefs":["mk.16.6"],"title":"Гроб Господень","association":"Весть о Воскресении"}],"lk.23":[{"site":"holySepulchre","scriptureRefs":["lk.23.33","lk.23.53"],"title":"Голгофа и Гроб Господень","association":"Распятие и погребение"}],"lk.24":[{"site":"holySepulchre","scriptureRefs":["lk.24.3","lk.24.6"],"title":"Гроб Господень","association":"Пустая гробница и весть о Воскресении"}],"acts.1":[{"site":"akeldama","scriptureRefs":["acts.1.19"],"title":"Акелдама · земля крови","association":"Название земли"}]},"verifiedTranslations":["syn","cass","rbo"],"terrainRegion":"jerusalem","literalMention":false,"sourceBasis":"Связь евангельского места с современной святыней по церковному преданию, не источник OpenBible и не археологическая фиксация события."};
function churchChapter(b,c){if(!churchShrines.verifiedTranslations.includes(window.__activeTranslation?.()))return [];return (churchShrines.chapters[b+'.'+c]||[]).map(a=>{const s=churchShrines.sites[a.site];return {...s,...a,label:s.name,xy:s.shrineXY,kind:'T',markerId:'T:'+s.id}})}
function churchTerrainRegion(g,church){const r=terrainRegions.find(x=>x.id==='jerusalem');if(!r||!church.length)return null;const [l,b,h,t]=r.bounds,dx=(h-l)*.07,dy=(t-b)*.07;const all=[...g.marks.filter(m=>Array.isArray(m.xy)),...church];return all.every(m=>Number.isFinite(m.xy[0])&&Number.isFinite(m.xy[1])&&m.xy[0]>=l+dx&&m.xy[0]<=h-dx&&m.xy[1]>=b+dy&&m.xy[1]<=t-dy)?r:null}
const terrainCredit='<section class="at-footer at-terrain-source"><details><summary>Современный рельеф · источники</summary><p>Современная физическая география, не реконструкция древности. <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">Mapzen Terrain Tiles</a>; <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener">Natural Earth</a> (public domain). Europe terrain data produced using Copernicus data and information funded by the European Union – EU-DEM layers; Global ETOPO1 terrain data U.S. National Oceanic and Atmospheric Administration; GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey.</p></details></section>';
const aegeanTerrainCredit='<section class="at-footer at-terrain-source"><details><summary>Эгейское море · о карте</summary><p>Показаны современный рельеф, острова и берега, а не их древний облик или маршрут путешествия. <a href="https://www.naturalearthdata.com/downloads/10m-raster-data/10m-shaded-relief/" target="_blank" rel="noopener">Рельеф Natural Earth</a>, <a href="https://www.naturalearthdata.com/downloads/10m-physical-vectors/" target="_blank" rel="noopener">суша и озёра</a> (public domain). Цвета адаптированы для VAHE.</p></details></section>';
function mountTerrain(stage,g,r,selected,onSelect,tradition,onTradition,church=[],onChurch=()=>{}){
 const W=780,H=460,MIN=1,MAX=3.5,NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');
 const el=(tag,attrs={},txt)=>{const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(txt!==undefined)e.textContent=txt;return e};
 const merc=lat=>Math.asinh(Math.tan(lat*Math.PI/180)),geo=([lon,lat])=>[(lon-r.bounds[0])/(r.bounds[2]-r.bounds[0])*W,(merc(r.bounds[3])-merc(lat))/(merc(r.bounds[3])-merc(r.bounds[1]))*H];
 const clip=(v,a,b)=>Math.max(a,Math.min(b,v));let view={z:1,x:0,y:0},showTrad=false,showChurch=false,sel=selected,lastBiblical=selected,activePlaceGroups=new Map();
 const bound=v=>{const z=clip(v.z,MIN,MAX);return{z,x:clip(v.x,W*(1-z),0),y:clip(v.y,H*(1-z),0)}};
 const local=(x,y)=>{const q=svg.getBoundingClientRect();return[(x-q.left)*W/q.width,(y-q.top)*H/q.height]};
 const project=p=>[p[0]*view.z+view.x,p[1]*view.z+view.y];
 const zoom=(z,a,from=view,target=a)=>{z=clip(z,MIN,MAX);view=bound({z,x:target[0]-(a[0]-from.x)/from.z*z,y:target[1]-(a[1]-from.y)/from.z*z});render()};
 const pan=(dx,dy,from=view)=>{view=bound({z:from.z,x:from.x+dx,y:from.y+dy});render()};
 svg.setAttribute('viewBox','0 0 780 460');svg.setAttribute('tabindex','0');svg.setAttribute('role','group');svg.setAttribute('aria-label','Интерактивная физическая карта. Колесо или два пальца для приближения, плюс, минус и ноль на клавиатуре; стрелки для перемещения.');
 const base=el('g'),overlay=el('g'),scale=el('g');
 for(const theme of ['light','dark'])base.append(el('image',{href:terrainAsset(r,theme),width:W,height:H,class:'at-terrain-'+theme,'pointer-events':'none'}));
 svg.append(base,overlay,scale);
 stage.classList.add('at-terrain');stage.classList.remove('at-regional-single');stage.replaceChildren(svg);
 const controls=document.createElement('div');controls.className='at-terrain-controls';const reset=document.createElement('button');reset.type='button';reset.className='pv-go';reset.textContent='Весь регион';reset.onclick=()=>{view={z:1,x:0,y:0};render()};controls.append(reset);
 const hints=document.createElement('p');hints.className='at-note at-terrain-hint';hints.textContent='Колесо или два пальца · приблизить. Один палец · прокрутить страницу.';
 let extra=null;
 if(tradition){const lab=document.createElement('label'),ch=document.createElement('input');ch.type='checkbox';lab.append(ch,document.createTextNode(' Церковное предание'));controls.append(lab);extra=document.createElement('button');extra.type='button';extra.className='pv-go';extra.textContent='Табха · храм';extra.hidden=true;extra.onclick=()=>onTradition();controls.append(extra);ch.onchange=()=>{showTrad=ch.checked;extra.hidden=!showTrad;if(!showTrad&&sel==='T')onSelect(lastBiblical);else render()}}
 stage.after(controls,hints);hints.insertAdjacentHTML('afterend',r.source==='natural-earth'?aegeanTerrainCredit:terrainCredit);const creditNode=hints.nextElementSibling;
 function label(x,y,text,klass='at-terrain-label',anchor='start',size=25){return el('text',{x,y,'text-anchor':anchor,'font-size':size,class:klass},text)}
 function render(){
  if(!svg.isConnected)return;
  const focused=document.activeElement?.closest?.('[data-terrain-marker]')?.dataset.terrainMarker,focusedCluster=!!document.activeElement?.closest?.('[data-terrain-cluster]'),focusedPlaces=document.activeElement?.closest?.('[data-terrain-place-group]')?.dataset.terrainPlaceGroup;
  base.setAttribute('transform','translate('+view.x+' '+view.y+') scale('+view.z+')');overlay.replaceChildren();scale.replaceChildren();
  const occupied=[];
  if(!r.selectedLabelOnly)for(const water of [r.water,...(r.extraWater||[])]){const [wx,wy]=project(geo(water));if(wx>130&&wx<W-130&&wy>25&&wy<H-25){const bb=[wx-water[2].length*5.7,wy-22,wx+water[2].length*5.7,wy+3];if(!occupied.some(o=>o[0]<bb[2]+5&&o[2]>bb[0]-5&&o[1]<bb[3]+5&&o[3]>bb[1]-5)){overlay.append(label(wx,wy,water[2],'at-terrain-water','middle',21));occupied.push(bb)}}}
  const marks=g.marks.flatMap((m,i)=>Array.isArray(m.xy)?[{m,i}]:[]);if(showTrad)marks.push({m:tabghaTradition,i:'T'});if(showChurch)for(const m of church)marks.push({m,i:m.markerId});
  // Label selected first, then others; the selected exact marker is painted last.
  // Two nearby modern shrines occupy one *grouping*, never a fabricated place.
  // Use their actual projected midpoint and keep both source cards available.
  const pair=showChurch&&church.length===2?church.map(m=>({m,p:project(geo(m.xy))})):null,
   pairVisible=!!pair&&pair.every(({p:[x,y]})=>x>=0&&x<=W&&y>=0&&y<=H),
   pairDistance=pairVisible?Math.hypot(pair[0].p[0]-pair[1].p[0],pair[0].p[1]-pair[1].p[1]):Infinity,
   clustered=pairVisible&&pairDistance<34,closePair=pairVisible&&!clustered&&pairDistance<100,
   churchIds=new Set(church.map(m=>m.markerId));
  const visibleMarks=clustered?marks.filter(x=>!churchIds.has(x.i)):marks;
  activePlaceGroups=new Map();const grouped=new Set(),placeNodes=new Map();
  if(r.groupClose){
   const points=visibleMarks.filter(x=>typeof x.i==='number').flatMap(({m,i})=>{const [x,y]=project(geo(m.xy));return x>=0&&x<=W&&y>=0&&y<=H?[{m,i,x,y}]:[]});
   for(const group of groupTerrainPlaces(points,r.minSeparation)){
    if(group.members.length<2)continue;
    const key=group.members.map(p=>p.i).join(',');for(const p of group.members)grouped.add(p.i);
    const exact=group.members.every(p=>p.m.xy[0]===group.members[0].m.xy[0]&&p.m.xy[1]===group.members[0].m.xy[1]);
    const canExpand=view.z<MAX-1e-6&&!exact&&groupTerrainPlaces(group.members.map(p=>({...p,x:p.x*MAX/view.z,y:p.y*MAX/view.z})),r.minSeparation).length>1;
    activePlaceGroups.set(key,{...group,key,exact,canExpand})
   }
  }
  const dense=activePlaceGroups.size>0,displayMarks=visibleMarks.filter(m=>!grouped.has(m.i)),order=[...displayMarks].sort((a,b)=>(b.i===sel)-(a.i===sel)),groups=new Map();
  for(const {m,i} of order){
   const [x,y]=project(geo(m.xy));if(x<0||x>W||y<0||y>H)continue;
   const cls=m.kind==='V'?'at-terrain-point at-terrain-version':m.kind==='T'?'at-terrain-point at-terrain-tradition':'at-terrain-point';
   const nearChurch=closePair&&churchIds.has(i),hitR=nearChurch?Math.min(30,pairDistance/2-1):30;
   const v=el('g',{role:'button',tabindex:0,'aria-label':m.label+(m.kind==='V'?' · одна из версий':m.kind==='T'?' · церковное предание':''),'aria-pressed':String(i===sel),'data-terrain-marker':i,class:cls});v.append(el('title',{},m.label),el('circle',{cx:x,cy:y,r:hitR,fill:'transparent'}));
   if(i===sel&&!nearChurch)v.append(el('circle',{cx:x,cy:y,r:22,class:'at-terrain-ring'}));
   if(m.kind==='T'){const diamond=el('path',{d:'M'+x+' '+(y-15)+'L'+(x+15)+' '+y+' '+x+' '+(y+15)+' '+(x-15)+' '+y+'Z',class:'at-terrain-dot'});if(nearChurch&&i===sel)diamond.style.fill='currentColor';v.append(diamond)}
   else v.append(el('circle',{cx:x,cy:y,r:i===sel?12:10,class:'at-terrain-dot'}));
   if(!dense&&(i===sel||(!r.selectedLabelOnly&&occupied.length<5))&&(!nearChurch||i===sel||(!churchIds.has(sel)&&i===church[0].markerId))){
    const full=m.kind==='T'?(m.marker||'Табха'):m.label,name=full.length>32?full.slice(0,30)+'…':full,tw=name.length*13;
    for(const [tx,ty,a] of [[x+19,y-19,'start'],[x-19,y-19,'end'],[x,y-31,'middle'],[x,y+43,'middle']]){const left=a==='start'?tx:a==='end'?tx-tw:tx-tw/2,bb=[left,ty-25,left+tw,ty+6];if(bb[0]<8||bb[1]<4||bb[2]>W-8||bb[3]>H-4||occupied.some(o=>o[0]<bb[2]+5&&o[2]>bb[0]-5&&o[1]<bb[3]+5&&o[3]>bb[1]-5))continue;v.append(label(tx,ty,name));occupied.push(bb);break}
   }groups.set(i,v)
  }
  for(const {i} of displayMarks)if(i!==sel&&groups.has(i))overlay.append(groups.get(i));if(groups.has(sel))overlay.append(groups.get(sel));
  // The count badge is an aggregate, never a historical site marker.
  if(r.groupClose){
   for(const group of activePlaceGroups.values()){
    const {x,y,key,members,exact,canExpand}=group,n=members.length,active=members.some(p=>p.i===sel),names=members.map(p=>p.m.label+(p.m.kind==='V'?' · версия':'')).join('; ');
    const groupTitle=exact?'Совпадающие координаты: '+n+' (записей)':'Группа из '+n+' близких мест',instruction=canExpand?'Приблизить для отдельных меток.':'Выберите нужное место в списке.';
    const node=el('g',{role:'button',tabindex:0,class:'at-terrain-point','data-terrain-place-group':key,'data-place-group-coincident':String(exact),'data-place-group-expand':String(canExpand),'aria-label':groupTitle+': '+names+'. '+instruction,'aria-pressed':String(active),'aria-description':exact?'Координаты совпадают, это не утверждение тождества мест.':'Общая метка близких мест, не координата одного места.'});
    const dot=el('circle',{cx:x,cy:y,r:20,class:'at-terrain-dot','data-place-group-dot':''});dot.style.fill=active?'currentColor':'var(--terrain-halo)';dot.style.stroke='currentColor';dot.style.strokeWidth='3.5px';
    node.append(el('title',{},groupTitle+' · '+names),el('circle',{cx:x,cy:y,r:30,fill:'transparent'}),dot,el('text',{x,y:y+8,'text-anchor':'middle','font-size':25,'font-weight':700,fill:active?'var(--terrain-halo)':'currentColor','pointer-events':'none'},n));
    overlay.append(node);placeNodes.set(key,node)
   }
   if(dense){
    // Prefer a single selected label. Measure real SVG boxes after all
    // point/group glyphs are attached; no synthetic marker offset.
    const selectedGroup=[...activePlaceGroups.values()].find(g=>g.members.some(p=>p.i===sel)),selectedPoint=displayMarks.find(p=>p.i===sel);
    const targetNode=selectedGroup?placeNodes.get(selectedGroup.key):selectedPoint?groups.get(sel):null;
    if(targetNode){
     const [x,y]=selectedGroup?[selectedGroup.x,selectedGroup.y]:project(geo(selectedPoint.m.xy));
     const full=selectedGroup?(selectedGroup.exact?'Совпадающие координаты':'Места рядом'):(selectedPoint.m.label),name=full.length>32?full.slice(0,30)+'…':full;
     const gap=7,obstacles=[...overlay.querySelectorAll('.at-terrain-dot,.at-terrain-ring')].map(n=>n.getBBox()),intersects=(a,b)=>a.x<b.x+b.width+gap&&a.x+a.width+gap>b.x&&a.y<b.y+b.height+gap&&a.y+a.height+gap>b.y;
     for(const [tx,ty,a] of [[x,y-34,'middle'],[x+28,y-24,'start'],[x-28,y-24,'end'],[x,y+48,'middle']]){
      const text=label(tx,ty,name);text.setAttribute('text-anchor',a);targetNode.append(text);const bb=text.getBBox();
      if(bb.width&&bb.height&&bb.x>=4&&bb.y>=4&&bb.x+bb.width<=W-4&&bb.y+bb.height<=H-4&&!obstacles.some(b=>intersects(bb,b)))break;text.remove()
     }
    }
   }
   hints.textContent=dense?'Число — группа близких или совпадающих меток. Касайтесь группы либо выбирайте место в списке. Два пальца · приблизить.':'Колесо или два пальца · приблизить. Один палец · прокрутить страницу.';
  }
  let clusterNode=null;
  if(clustered){
   const x=(pair[0].p[0]+pair[1].p[0])/2,y=(pair[0].p[1]+pair[1].p[1])/2,names=church.map(m=>m.label).join('; ');
   clusterNode=el('g',{role:'button',tabindex:0,class:'at-terrain-point at-terrain-tradition','data-terrain-cluster':'2','data-terrain-members':church.map(m=>m.markerId).join('|'),'aria-label':'Две святыни рядом: '+names+'. Приблизить для просмотра отдельных меток.','aria-description':'Группировка близких мест, не точка святыни.'});
   clusterNode.append(el('title',{},'2 святыни рядом · '+names),el('circle',{cx:x,cy:y,r:30,fill:'transparent'}),el('circle',{cx:x,cy:y,r:20,class:'at-terrain-dot'}),el('text',{x,y:y+8,'text-anchor':'middle','font-size':25,'font-weight':700,fill:'currentColor','pointer-events':'none'},'2'),label(x,y-31,'Святыни рядом','at-terrain-label','middle',25));
   overlay.append(clusterNode)
  }
  // In the new wider region, place the selected real point's label first.
  // Water labels are lower-priority and stay on their actual coordinates.
  // Measure the rendered SVG glyph box (not a character-count estimate).
  if(r.selectedLabelOnly){
   const gap=9,overlap=(a,b)=>a.x<b.x+b.width+gap&&a.x+a.width+gap>b.x&&a.y<b.y+b.height+gap&&a.y+a.height+gap>b.y;
   const boxes=[...overlay.querySelectorAll('[data-terrain-marker] .at-terrain-label,[data-terrain-marker] .at-terrain-dot,[data-terrain-place-group] .at-terrain-label,[data-terrain-place-group] .at-terrain-dot')].map(n=>n.getBBox());
   for(const water of [r.water,...(r.extraWater||[])]){
    const [x,y]=project(geo(water));if(x<=130||x>=W-130||y<=25||y>=H-25)continue;
    const node=label(x,y,water[2],'at-terrain-water','middle',21);overlay.append(node);
    const bb=node.getBBox();if(!bb.width||!bb.height||boxes.some(b=>overlap(bb,b)))node.remove();else boxes.push(bb)
   }
  }
  const ppm=view.z/r.mpp,goal=135/ppm,meters=(r.wideScale?[20000,50000,100000,200000]:[1000,2000,5000,10000,20000,50000]).reduce((a,b)=>Math.abs(b-goal)<Math.abs(a-goal)?b:a),a=23,y=H-22,c=a+meters*ppm,d='M'+a+' '+(y-7)+'v14 M'+a+' '+y+'H'+c+' M'+c+' '+(y-7)+'v14';scale.append(el('path',{d,class:'at-terrain-scale-halo'}),el('path',{d,class:'at-terrain-scale-line'}),label((a+c)/2,y-13,'≈ '+(meters/1000)+' км','at-terrain-label','middle',20),label(W-22,32,'С ↑','at-terrain-label','end',20));reset.disabled=view.z===1;
  if(extra)extra.setAttribute('aria-pressed',String(sel==='T'));
  const groupFor=i=>{const g=[...activePlaceGroups.values()].find(g=>g.members.some(p=>p.i===+i));return g?placeNodes.get(g.key):null};
  if(focused!==undefined)(overlay.querySelector('[data-terrain-marker="'+focused+'"]')||groupFor(focused)||(churchIds.has(focused)?clusterNode:null)||svg).focus({preventScroll:true});else if(focusedCluster)(clusterNode||overlay.querySelector('[data-terrain-marker="'+(churchIds.has(sel)?sel:church[0]?.markerId)+'"]')||svg).focus({preventScroll:true});else if(focusedPlaces){const previous=focusedPlaces.split(',').map(Number),i=previous.includes(sel)?sel:previous[0];(placeNodes.get(focusedPlaces)||groupFor(i)||overlay.querySelector('[data-terrain-marker="'+i+'"]')||svg).focus({preventScroll:true})}
 }
 function choose(i){sel=i;if(typeof i==='number')lastBiblical=i;const m=i==='T'?tabghaTradition:typeof i==='string'?church.find(x=>x.markerId===i):g.marks[i];if(m?.xy){const q=geo(m.xy),[x,y]=project(q);if(x<35||x>W-35||y<35||y>H-35)view=bound({z:view.z,x:W/2-q[0]*view.z,y:H/2-q[1]*view.z})}render()}
 function activate(i){if(i==='T'){if(showTrad)onTradition()}else if(i.startsWith('T:')){if(showChurch)onChurch(i)}else onSelect(+i)}
 function expandCluster(){if(!showChurch||church.length!==2)return;const a=project(geo(church[0].xy)),b=project(geo(church[1].xy));zoom(MAX,[(a[0]+b[0])/2,(a[1]+b[1])/2],view,[W/2,H/2])}
 function activatePlaceGroup(key){const group=activePlaceGroups.get(key);if(!group)return;if(group.canExpand){zoom(MAX,[group.x,group.y],view,[W/2,H/2]);return}const buttons=stage.parentNode?.querySelectorAll('.at-places button'),selected=group.members.find(p=>p.i===sel&&!buttons?.[p.i]?.hidden),first=selected||group.members.find(p=>!buttons?.[p.i]?.hidden)||group.members[0];onSelect(first.i);const btn=buttons?.[first.i];if(btn&&!btn.hidden){btn.focus({preventScroll:true});btn.scrollIntoView({block:'nearest',behavior:'instant'})}}
 let mouse=null,blocked=0,pinch=null;const touches=new Set();
 svg.addEventListener('click',e=>{if(performance.now()<blocked)return;if(e.target.closest('[data-terrain-cluster]')){expandCluster();return}const pg=e.target.closest('[data-terrain-place-group]');if(pg){activatePlaceGroup(pg.dataset.terrainPlaceGroup);return}const h=e.target.closest('[data-terrain-marker]');if(h)activate(h.dataset.terrainMarker)});
 svg.addEventListener('wheel',e=>{e.preventDefault();const d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?400:1);zoom(view.z*Math.exp(-d*.0017),local(e.clientX,e.clientY))},{passive:false});
 svg.addEventListener('keydown',e=>{if(e.target.closest('[data-terrain-cluster]')&&[' ','Enter'].includes(e.key)){e.preventDefault();expandCluster();return}const pg=e.target.closest('[data-terrain-place-group]');if(pg&&[' ','Enter'].includes(e.key)){e.preventDefault();activatePlaceGroup(pg.dataset.terrainPlaceGroup);return}const h=e.target.closest('[data-terrain-marker]');if(h&&[' ','Enter'].includes(e.key)){e.preventDefault();activate(h.dataset.terrainMarker);return}const c=[W/2,H/2];if(['+','='].includes(e.key)){e.preventDefault();zoom(view.z*1.25,c)}else if(e.key==='-'){e.preventDefault();zoom(view.z/1.25,c)}else if(e.key==='0'){e.preventDefault();view={z:1,x:0,y:0};render()}else if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();pan(e.key==='ArrowLeft'?45:e.key==='ArrowRight'?-45:0,e.key==='ArrowUp'?45:e.key==='ArrowDown'?-45:0)}});
 svg.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button!==0)return;mouse={id:e.pointerId,pt:local(e.clientX,e.clientY),from:{...view},moved:false}});
 svg.addEventListener('pointermove',e=>{if(!mouse||mouse.id!==e.pointerId)return;if(e.buttons===0){mouse=null;return}const q=local(e.clientX,e.clientY),dx=q[0]-mouse.pt[0],dy=q[1]-mouse.pt[1];if(!mouse.moved&&Math.hypot(dx,dy)>8){mouse.moved=true;svg.setPointerCapture(e.pointerId);svg.classList.add('at-terrain-drag')}if(mouse.moved)pan(dx,dy,mouse.from)});
 function finish(e){if(mouse?.id!==e.pointerId)return;if(mouse.moved)blocked=performance.now()+180;mouse=null;svg.classList.remove('at-terrain-drag')}
 for(const type of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(type,finish);
 function pair(e){const ts=[...e.touches].filter(t=>touches.has(t.identifier));if(ts.length!==2)return null;const a=local(ts[0].clientX,ts[0].clientY),b=local(ts[1].clientX,ts[1].clientY);return{mid:[(a[0]+b[0])/2,(a[1]+b[1])/2],dist:Math.hypot(a[0]-b[0],a[1]-b[1])}}
 svg.addEventListener('touchstart',e=>{for(const t of e.changedTouches)touches.add(t.identifier);const q=pair(e);if(q&&q.dist>0){pinch={...q,from:{...view}};e.preventDefault()}},{passive:false});
 svg.addEventListener('touchmove',e=>{if(!pinch)return;const q=pair(e);if(!q)return;e.preventDefault();blocked=performance.now()+350;zoom(pinch.from.z*q.dist/pinch.dist,pinch.mid,pinch.from,q.mid)},{passive:false});
 for(const type of ['touchend','touchcancel'])svg.addEventListener(type,e=>{for(const t of e.changedTouches)touches.delete(t.identifier);if(!pair(e)){if(pinch)blocked=performance.now()+350;pinch=null}},{passive:true});
 render();return{choose,setChurch(on){showChurch=!!on;if(!showChurch&&typeof sel==='string'&&sel.startsWith('T:'))sel=lastBiblical;render()},dispose(){controls.remove();hints.remove();creditNode?.remove();stage.classList.remove('at-terrain');stage.replaceChildren()}};
}

// Archaeological context for the regional Acts 19 map. These cards distinguish
// the text's scene from nearby sites; they are not new coordinates or a church layer.
const ephesusContext=[
 {label:'Храм Артемиды (Артемисион)',ref:'acts.19.27',refs:['acts.19.27'],kind:'C',
  confidence:'Археологический объект · упоминание в речи',
  note:'Димитрий упоминает храм Артемиды. Это святилище за пределами римского Эфеса, отдельно от городского театра. Деяния не описывают, чтобы толпа пошла к храму.',
  url:'https://www.oeaw.ac.at/en/oeai/research/historical-archaeology/historical-archaeology-in-the-mediterranean/ephesos-transformation-of-the-artemision'},
 {label:'Большой театр Эфеса',ref:'acts.19.29',refs:['acts.19.29','acts.19.31'],kind:'C',
  confidence:'Археологический объект · место действия в рассказе',
  note:'«На зрелище» в Синодальном переводе означает «в театр». Туда толпа увела Гаия и Аристарха; Павел туда не вошёл. Большой театр сохранился, но его нынешний вид включает более поздние перестройки.',
  url:'https://www.oeaw.ac.at/en/oeai/media/press-releases/baugeschichte-des-theaters-von-ephesos-rekonstruiert-2'}
];
function mapWithEditorialContext(g,b,c){
 return g&&b==='acts'&&c===19?{...g,marks:g.marks.concat(ephesusContext)}:g;
}

function geography(box,b,c,open){
 if(Array.isArray(A.mapBooks)&&A.mapBooks.includes(b)&&!loadedMaps.has(b)){
  const note=document.createElement('p');note.className='at-note';note.textContent='Загрузка карты…';box.replaceChildren(note);
  loadGeography(b).then(()=>{if(note.isConnected&&note.parentNode===box)geography(box,b,c,open)}).catch(()=>{if(note.isConnected&&note.parentNode===box){note.textContent='Карта пока недоступна. ';const retry=document.createElement('button');retry.className='pv-go';retry.type='button';retry.textContent='Повторить';retry.onclick=()=>geography(box,b,c,open);note.append(retry)}});return;
 }
 const chapterChurch=churchChapter(b,c);let g=mapWithEditorialContext(A.maps[b+'.'+c],b,c);if(g?.anchorSource==='vahe-synodal-text'&&window.__activeTranslation?.()!=='syn'){box.innerHTML='<p class="at-empty">Географическая привязка пока проверена только по Синодальному переводу.</p><p class="at-note">Для других переводов соответствие мест ещё не установлено. Переключите перевод, чтобы открыть карту.</p>'+geoSources;return}if(g?.anchorMode==='mixed'&&window.__activeTranslation?.()!=='syn'){const marks=g.marks.filter(m=>m.anchorSource!=='vahe-synodal-text');g={...g,marks,unplaced:!marks.some(m=>m.xy)};if(!marks.length)g=null}if(g&&window.__activeTranslation?.()!=='syn'){const denied={'aef4242':new Set(['rom.16.5']),'a11bbbe':new Set(['col.2.1'])};const marks=g.marks.flatMap(m=>{const blocked=denied[m.id];if(!blocked)return[m];const refs=(m.refs||[m.ref]).filter(r=>!blocked.has(r));return refs.length?[{...m,ref:refs[0],refs}]:[]});g={...g,marks,unplaced:!marks.some(m=>Array.isArray(m.xy))};if(!marks.length)g=null}if(g&&b==='2sam'&&c===8){const a=g.marks.find(m=>m.id==='a159fa4'),alias=g.marks.find(m=>m.id==='a3e66cd');if(a&&alias){const refs=[...new Set([...a.refs,...alias.refs])].sort((x,y)=>+x.split('.').at(-1)-+y.split('.').at(-1));g={...g,marks:g.marks.filter(m=>m.id!==alias.id).map(m=>m.id===a.id?{...m,refs,ref:refs[0],sourceAliases:[{id:alias.id,url:alias.url}]}:m)}}}if(!g&&chapterChurch.length)g={marks:[],unplaced:true};if(!g){if(Array.isArray(A.noNamedPlaces)&&A.noNamedPlaces.includes(b)&&window.__activeTranslation?.()==='syn'){box.innerHTML='<p class="at-empty">В этой книге нет именованных географических мест.</p><p class="at-note">Проверено по Синодальному тексту VAHE. Географическая карта не требуется.</p>'+geoSources;return}box.innerHTML='<p class="at-empty">Карта этой главы пока не подготовлена.</p><p class="at-note">Атлас постепенно пополняется. Отсутствие карты не означает, что места в главе неизвестны.</p>'+geoSources;return}
 const dense=g.marks.length>12,local=g.anchorSource==='vahe-synodal-text',mixedLocal=!local&&g.marks.some(m=>m.anchorSource==='vahe-synodal-text'),prophetic=g.context==='prophetic-mentions';const propheticContext=prophetic?'<p class="at-note" data-at-context="prophetic">Речь идёт об упоминаниях в тексте, в том числе пророчествах, а не об установленном месте события.</p>':'';const provenance=local?'<p class="at-note" data-at-provenance="local">Названия в Синодальном тексте VAHE. Привязка к стихам проверена здесь, а не в OpenBible. Локализация города не подтверждает историчность события или маршрута.</p>':mixedLocal?'<p class="at-note" data-at-provenance="mixed">В этой главе есть дополнительные названия из греческих добавлений к Синодальному тексту. Для них источник стиха указан отдельно; OpenBible не индексирует эти стихи.</p>':'';box.innerHTML='<p class="at-note">'+(!g.marks.length&&chapterChurch.length?'Места главы · без отдельной координатной карты':'Места главы · проверенная выборка ('+g.marks.length+')')+'</p>'+provenance+propheticContext+(g.context==='poetic-mentions'?'<p class="at-note" data-at-context="poetic">Географические названия и поэтические образы текста; не устанавливаем место события или маршрут.</p>':'')+'<div class="at-map"></div>'+(dense?'<label class="at-place-search"><span>Найти место</span><input type="search" placeholder="Название места" autocomplete="off" aria-label="Найти место в главе"><span class="at-place-count" aria-live="polite">'+g.marks.length+'</span></label>':'')+'<div class="at-places'+(dense?' at-places-dense':'')+'"></div><div class="at-detail"></div>'+geoSources;
 let stage=box.querySelector('.at-map'),list=box.querySelector('.at-places'),card=box.querySelector('.at-detail');
 // Acts 28 names the island, not a bay. Clarify the toponym without moving any point.
 if(b==='acts'&&c===28)g={...g,marks:g.marks.map(m=>m.id==='a57835d'&&!m.xy?{...m,
  label:'Мелит (вероятно Мальта)',
  confidence:'Остров · наиболее распространённое отождествление',
  note:'Мелитом называли и остров Млет у берегов Далмации; его также предлагали как место крушения. Связь мальтийских островов Св. Павла с крушением основана на местном предании. Точное место крушения и точка высадки не установлены.',
  sourceAliases:[
   {label:'Плиний, «Естественная история» III, 92 и 152',url:'https://penelope.uchicago.edu/Thayer/l/roman/texts/pliny_the_elder/3%2A.html'},
   {label:'Млет: исследование Марии Бузов',url:'https://hrcak.srce.hr/en/104344'},
   {label:'Мальтийское предание: Heritage Malta',url:'https://heritagemalta.mt/news/rare-opportunity-to-visit-san-pawl-milqi-and-st-pauls-islands/'}
  ]
 }:m)};
 const region=terrainRegion(g),churchRegion=churchTerrainRegion(g,chapterChurch);let terrain=null,terrainPending=null,selectedPlace=0,churchToggle=null,churchButtons=[],churchStatus=null,churchSelected=null;const tradition=b==='jn'&&c===6&&window.__activeTranslation?.()==='syn'&&region?.id==='galilee';
 function showTradition(){if(!terrain||!tradition)return;terrain.choose('T');list.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed','false'));detail(card,ref(tabghaTradition.ref),tabghaTradition.label,'Церковное предание. '+tabghaTradition.note,'',open);const node=document.createElement('div');node.className='at-source-aliases';node.dataset.atProvenance='church-tradition';for(const [url,label] of [[tabghaTradition.url,'Русская духовная миссия · координаты храма'],[tabghaTradition.churchUrl,'Русская духовная миссия · почитаемое место']]){const a=document.createElement('a');a.href=url;a.className='at-source';a.target='_blank';a.rel='noopener';a.textContent=label+' ↗';node.append(a)}card.append(node)}
 function showChurchMark(id){if(!churchToggle?.checked)return;const m=chapterChurch.find(x=>x.markerId===id);if(!m)return;churchSelected=id;if(terrain)terrain.choose(id);list.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed','false'));churchButtons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.churchId===id)));detail(card,ref(m.scriptureRefs[0]),m.title,'Православное церковное предание. '+m.note+' '+m.alternative.note,'',open);const node=document.createElement('div');node.className='at-source-aliases';node.dataset.atProvenance='church-tradition';for(const {url,label} of [{url:m.coordinateSource.url,label:'Русская духовная миссия · координата современной святыни'},...m.traditionSources,{url:m.alternative.url,label:m.alternative.label}]){const a=document.createElement('a');a.href=url;a.className='at-source';a.target='_blank';a.rel='noopener';a.textContent=label+' ↗';node.append(a)}card.append(node);if(m.scriptureRefs.length>1){const more=document.createElement('div');more.className='at-more-refs';const cap=document.createElement('span');cap.textContent='Также в этой главе';more.append(cap);for(const k of m.scriptureRefs.slice(1)){const e=ref(k),btn=document.createElement('button');btn.type='button';btn.className='pv-go';btn.textContent=fmt(e);btn.onclick=async()=>{if(!await open(e))btn.title=window.__referenceUnavailable?.()||'Текст недоступен.'};more.append(btn)}card.append(more)}}
 function ensureTerrain(r){if(terrain)return Promise.resolve(terrain);if(!r)return Promise.resolve(null);if(!terrainPending)terrainPending=loadTerrain(r).then(()=>{if(!stage.isConnected||stage.parentNode!==box||(!region&&!churchToggle?.checked))return null;terrain=mountTerrain(stage,g,r,selectedPlace,draw,tradition,showTradition,chapterChurch,showChurchMark);if(churchToggle?.checked){terrain.setChurch(true);if(churchSelected)terrain.choose(churchSelected)}return terrain}).catch(()=>null).finally(()=>{terrainPending=null});return terrainPending}
 if(chapterChurch.length){const group=document.createElement('div');group.className='at-terrain-controls at-church-controls';group.dataset.atProvenance='church-tradition';const label=document.createElement('label');churchToggle=document.createElement('input');churchToggle.type='checkbox';label.append(churchToggle,document.createTextNode(' Православное церковное предание'));group.append(label);for(const m of chapterChurch){const btn=document.createElement('button');btn.type='button';btn.className='pv-go';btn.dataset.churchId=m.markerId;btn.textContent=m.title;btn.hidden=true;btn.setAttribute('aria-pressed','false');btn.onclick=()=>showChurchMark(m.markerId);churchButtons.push(btn);group.append(btn)}churchStatus=document.createElement('p');churchStatus.className='at-note at-terrain-hint';churchStatus.textContent='Метки святыни отделены от библейских географических мест.';stage.after(group,churchStatus);churchToggle.onchange=async()=>{const enabled=churchToggle.checked;churchButtons.forEach(btn=>{btn.hidden=!enabled;btn.setAttribute('aria-pressed','false')});if(!enabled){churchSelected=null;if(!region&&terrain){terrain.dispose();terrain=null}else if(terrain)terrain.setChurch(false);churchStatus.textContent='Метки святыни отделены от библейских географических мест.';draw(selectedPlace);return}showChurchMark(chapterChurch[0].markerId);churchStatus.textContent='Координаты современных святынь, не точные места событий.';if(churchRegion){const t=await ensureTerrain(churchRegion);if(!churchToggle.checked)return;if(t){t.setChurch(true);if(churchSelected)t.choose(churchSelected)}else churchStatus.textContent='Рельеф сейчас недоступен. Сведения о святынях сохранены в карточках.'}else churchStatus.textContent='Координаты святынь доступны в источниках; общий достоверный обзор пока не подготовлен.'}}
 function draw(i){churchSelected=null;churchButtons.forEach(btn=>btn.setAttribute('aria-pressed','false'));selectedPlace=i;let m=g.marks[i];if(terrain)terrain.choose(i);else if(g.unplaced){stage.innerHTML='<div class="at-unplaced"><b>Нет подтверждённой точки</b><span>Географические области и спорные места описаны в карточках ниже.</span></div>'}
 else {const [lo,bot,hi,top]=g.bounds,cx=(lo+hi)/2,cy=(bot+top)/2,k=Math.cos(cy*Math.PI/180),p=Math.min(268/((hi-lo)*k),182/(top-bot)),X=x=>150+(x-cx)*p*k,Y=y=>110-(y-cy)*p;
 stage.innerHTML='<svg viewBox="0 0 300 220" aria-label="Современная физическая карта"><rect width="300" height="220" class="at-sea"/><g transform="matrix('+[p*k,0,0,p,150-cx*p*k,110+cy*p].join(' ')+')"><path d="'+A.land[g.land]+'" class="at-land" vector-effect="non-scaling-stroke" fill-rule="evenodd"/>'+(g.land==='galilee'?'<path d="'+A.land.lakes+'" class="at-sea" vector-effect="non-scaling-stroke" fill-rule="evenodd"/>':'')+'</g><path d="M284 34V14m-4 6 4-6 4 6" stroke="currentColor" fill="none"/><text x="280" y="11" fill="currentColor" font-size="8">С</text>'+g.marks.map((x,j)=>x.xy?'<g data-place="'+j+'" style="cursor:pointer"><circle cx="'+X(x.xy[0])+'" cy="'+Y(x.xy[1])+'" r="'+(j===i?8:4)+'" class="'+(j===i?'at-marker-active':'at-marker')+'" '+(x.kind==='V'||(!x.kind&&x.alt>2)?'stroke-dasharray="2 2"':'')+'/><title>'+esc(x.label)+'</title>'+(j===i?'<text x="'+Math.max(34,Math.min(266,X(x.xy[0])))+'" y="'+Math.max(13,Y(x.xy[1])-12)+'" text-anchor="middle" fill="currentColor" font-size="9" class="at-map-label">'+esc(x.label)+'</text>':'')+'</g>':'').join('')+'</svg>';stage.querySelectorAll('[data-place]').forEach(el=>el.addEventListener('click',()=>draw(+el.dataset.place)));
 // Full selected label, measured in SVG coordinates. Clamp the glyph box,
 // not the marker or a fixed-width guess; keep space for the painted halo.
 const selectedLabel=stage.querySelector('.at-map-label');
 if(selectedLabel){const preferred=+selectedLabel.getAttribute('x'),fit=()=>{if(!selectedLabel.isConnected)return;selectedLabel.setAttribute('x',preferred);const bb=selectedLabel.getBBox(),pad=4;if(bb.width>0&&bb.width<=300-2*pad){const dx=Math.max(0,pad-bb.x)-Math.max(0,bb.x+bb.width-(300-pad));if(dx)selectedLabel.setAttribute('x',preferred+dx)}};fit();document.fonts?.ready.then(fit)}
 }
 list.querySelectorAll('button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));if(!m){card.innerHTML='<p class="at-note">Для этой главы нет карты именованных мест. Доступен отдельный слой церковного предания.</p>';return}let r=ref(m.ref);const localCard=m.anchorSource==='vahe-synodal-text';detail(card,r,m.label,m.confidence+'. '+m.note,localCard?'':m.url,open);if(localCard){const node=document.createElement('div');node.className='at-source-aliases';node.dataset.atProvenance='local';const link=(url,label)=>{const a=document.createElement('a');a.className='at-source';a.href=url;a.target='_blank';a.rel='noopener';a.textContent=label+' ↗';node.append(a)};link(m.anchorUrl,'Источник стиха · Синодальный текст VAHE');if(m.geoSource)link(m.geoSource.url,m.geoSource.role==='identity-and-coordinate'?'География · OpenBible (локализация города)':'География · OpenBible (идентификация названия)');if(m.coordinateSource)link(m.coordinateSource.url,'Координата · '+m.coordinateSource.label);for(const [j,url] of (m.externalEvidence||[]).filter(url=>url!==m.coordinateSource?.url).entries())link(url,'Дополнительное географическое свидетельство '+(j+1));card.append(node)}if(m.sourceAliases?.length){const node=document.createElement('div');node.className='at-source-aliases';for(const a of m.sourceAliases){const link=document.createElement('a');link.className='at-source';link.href=a.url;link.target='_blank';link.rel='noopener';link.textContent=(a.label||'Дополнительный источник')+' ↗';node.append(link)}card.append(node)}
 if(m.refs?.length>1){const more=document.createElement('div');more.className='at-more-refs';const cap=document.createElement('span');cap.textContent='Также в этой главе';more.append(cap);for(const k of m.refs.slice(1)){const e=ref(k),b=document.createElement('button');b.type='button';b.className='pv-go';b.textContent=fmt(e);b.onclick=async()=>{if(!await open(e))b.title=window.__referenceUnavailable?.()||'Текст недоступен.'};more.append(b)}card.append(more)}
 }
 g.marks.forEach((m,i)=>{let btn=document.createElement('button');btn.type='button';btn.textContent=m.label+(m.kind==='A'?' · область':m.kind==='U'?' · спорно':m.kind==='C'?' · контекст':m.kind==='V'?' · версия':m.xy?'':' ?');btn.onclick=()=>draw(i);list.appendChild(btn)});if(dense){const input=box.querySelector('.at-place-search input'),count=box.querySelector('.at-place-count'),normalize=v=>v.toLocaleLowerCase('ru').replace(/ё/g,'е').trim();input.addEventListener('input',()=>{const q=normalize(input.value);let visible=0;[...list.children].forEach((btn,i)=>{btn.hidden=!normalize(g.marks[i].label).includes(q);if(!btn.hidden)visible++});count.textContent=visible?visible+' / '+g.marks.length:'Нет совпадений';list.scrollTop=0})}draw(Math.max(0,g.marks.findIndex(m=>m.xy)));
 // Acts 26 continues the Caesarea hearing in Acts 25, while its mapped
 // cities are recalled in Paul's speech. No coordinates are added here.
 if(b==='acts'&&c===26){
  const context=document.createElement('section');context.className='at-footer';context.dataset.atContext='speech-venue';
  context.innerHTML='<p class="at-note"><strong>Место речи: Кесария Приморская.</strong> Павел говорит перед Агриппой в городе, куда тот прибыл к Фесту. Иерусалим и путь к Дамаску относятся к более ранним событиям, о которых Павел рассказывает. Конкретный зал и маршрут на карте не отмечены.</p>';
  const previous=ref('acts.25.13'),line=document.createElement('div');line.className='at-more-refs';
  const verse=document.createElement('button');verse.type='button';verse.className='pv-go';verse.textContent=fmt(previous)+' · прибытие Агриппы';
  verse.onclick=async()=>{if(!await open(previous)){verse.disabled=true;verse.title=window.__referenceUnavailable?.()||'Текст недоступен.'}};
  const source=document.createElement('a');source.className='at-source';source.href='https://en.parks.org.il/reserve-park/caesarea-national-park/';source.target='_blank';source.rel='noopener';source.textContent='Кесария: археологический парк ↗';
  line.append(verse,source);context.append(line);stage.before(context);
 }
 if(region)ensureTerrain(region);
}
window.__atlas={themes,loadThemes,graph,geography,themeAttribution};
})();
