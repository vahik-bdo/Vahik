/* Optional reader atlas. Uses the existing reader's text/navigation, never a second Bible. */
(function(){
const A=window.__VAHE_ATLAS, themeData=new Map(),themeJobs=new Map(),themeBooks=new Set('gen ex lev num deut josh judg ruth 1sam 2sam 1kgs 2kgs 1chr 2chr ezra neh job ps prov eccl song isa jer lam ezek dan hos joel amos obad jonah mic nah hab zeph hag zech mal mt mk lk jn acts rom 1cor 2cor gal eph phil col 1th 2th 1tim 2tim tit phlm heb jas 1pet 2pet 1jn 2jn 3jn jude rev'.split(' '));
const ownScript=new URL(document.currentScript?.src||'js/atlas.js',location.href);
async function loadThemes(book){
 if(!themeBooks.has(book)||themeData.has(book))return;
 if(!themeJobs.has(book))themeJobs.set(book,(async()=>{
  const url=new URL('atlas-links/'+book+'.json',ownScript);
  const version=ownScript.searchParams.get('v');if(version)url.searchParams.set('v',version);
  const response=await fetch(url,{credentials:'same-origin'});if(!response.ok)throw new Error('Atlas '+response.status);
  const data=await response.json();if(!data||typeof data!=='object'||Array.isArray(data))throw new Error('Atlas schema');
  themeData.set(book,data);
 })().catch(e=>{themeJobs.delete(book);throw e}));
 return themeJobs.get(book);
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ref=k=>{let [b,c,v]=k.split('.'),[v1,v2]=v.split('-').map(Number);return {b,c1:+c,c2:+c,v1,v2:v2||v1}};
const fmt=s=>window.__canonicalRefLabel?.(s.b,s.c1,s.v1,s.c2,s.v2)||((window.__bookNames?.()||{})[s.b]||s.b)+' '+s.c1+':'+s.v1+(s.c2!==s.c1?'–'+s.c2+':'+s.v2:s.v2!==s.v1?'–'+s.v2:'');
const src=(title,body)=>'<section class="at-footer"><details><summary>'+title+'</summary>'+body+'</details></section>';
const thematicSources=src('Источники тематических связей','<p>Автоматически отобранные связи по темам, словам и событиям; не толкование и не доказательство тождества событий. Выборка из <a href="https://www.openbible.info/labs/cross-references/" target="_blank" rel="noopener">OpenBible.info Cross References</a> (CC BY 4.0), отобрано и переведено для VAHE. Тематические связи не являются синоптическими параллелями. Нумерация сверена с Синодальным переводом; неоднозначные и неохваченные источником места пропущены.</p>');
const geoSources=src('Источники карты','<p>OpenBible.info Bible Geocoding Data, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>; © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, ODbL. <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener">Natural Earth</a> (public domain), береговая линия обрезана и упрощена. Современная физическая подложка, не реконструкция древних границ или маршрута.</p>');
function plain(s){return String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()}
let session=0;
function detail(box,e,title,note,source,open){const id=++session;
 box.innerHTML='<h4>'+esc(title)+'</h4><b>'+esc(fmt(e))+'</b><p class="at-verse" aria-live="polite">Загрузка…</p>'+(note?'<p class="at-note">'+esc(note)+'</p>':'')+(source?'<a class="at-source" href="'+esc(source)+'" target="_blank" rel="noopener">Источник и версии ↗</a>':'')+'<button class="pv-go at-open" type="button">Открыть стих</button>';
 const button=box.querySelector('button');button.disabled=true;button.onclick=async()=>{if(!await open(e)){button.disabled=true;button.title=window.__referenceUnavailable?.()||'Текст недоступен.'}};Promise.resolve(window.__canonicalCanOpen?.(e.b,e.c1,e.v1,e.c2,e.v2)).then(ok=>{if(id===session&&button.isConnected){button.disabled=!ok;if(!ok){button.textContent='Место недоступно полностью';button.title=window.__referenceUnavailable?.()||'Текст недоступен.'}}}).catch(()=>{if(id===session&&button.isConnected)button.textContent='Место недоступно полностью'});
 Promise.resolve(window.__canonicalVerseText?.(e.b,e.c1,e.v1,e.c2,e.v2)).then(t=>{if(id===session&&box.isConnected)box.querySelector('.at-verse').textContent=plain(t)||'Текст недоступен.'}).catch(()=>{if(id===session&&box.isConnected)box.querySelector('.at-verse').textContent='Текст недоступен.'});
}
function themes(b,c,vs){const data=themeData.get(b)||{};return [...new Set(vs)].flatMap(v=>{const k=b+'.'+c+'.'+v,items=[...new Set([...(A.edges[k]||[]),...(data[k]||[])])];return items?.length?[{t:'Тематические подсказки · '+fmt(ref(k)),src:fmt(ref(k)),thematic:true,items:items.map(ref)}]:[]})}
/* Full constellation: every reference remains reachable. At overview we
   draw every star/edge, then let the reader filter by canonical book and
   inspect individual verses. Zoom is a view, not a result limit. */
const canonical='gen ex lev num deut josh judg ruth 1sam 2sam 1kgs 2kgs 1chr 2chr ezra neh job ps prov eccl song isa jer lam ezek dan hos joel amos obad jonah mic nah hab zeph hag zech mal mt mk lk jn acts rom 1cor 2cor gal eph phil col 1th 2th 1tim 2tim tit phlm heb jas 1pet 2pet 1jn 2jn 3jn jude rev'.split(' ');
function constellation(stage,pages,card,credit,g,source,open){
 let book='',selected=0,zoom=1,cx=150,cy=110,drag=null;
 const indexed=g.items.map((r,i)=>({r,i})),ordered=indexed.slice().sort((a,b)=>(canonical.indexOf(a.r.b)-canonical.indexOf(b.r.b))||a.r.c1-b.r.c1||a.r.v1-b.r.v1||a.i-b.i);
 const groups=new Map();for(const x of ordered){if(!groups.has(x.r.b))groups.set(x.r.b,[]);groups.get(x.r.b).push(x)}
 const nm=b=>(window.__bookNames?.()||{})[b]||b;
 pages.classList.add('at-network-controls');pages.innerHTML='<div class="at-network-toolbar"><span class="at-network-count"></span><div class="at-zoom"><button type="button" data-z="-1" aria-label="Уменьшить">−</button><button type="button" data-z="0" aria-label="Показать всё">⌂</button><button type="button" data-z="1" aria-label="Приблизить">+</button></div></div><div class="at-book-filters" aria-label="Книги со связями"></div><details class="at-network-ref"><summary></summary><div class="at-ref-buttons"></div></details>';
 const filters=pages.querySelector('.at-book-filters'),refs=pages.querySelector('.at-ref-buttons'),count=pages.querySelector('.at-network-count'),list=pages.querySelector('details'),summary=pages.querySelector('summary');
 function visible(){return book?groups.get(book):ordered}
 function reset(){zoom=1;cx=150;cy=110;applyView()}
 function applyView(){const svg=stage.querySelector('svg');if(!svg)return;const w=300/zoom,h=220/zoom;cx=Math.max(w/2,Math.min(300-w/2,cx));cy=Math.max(h/2,Math.min(220-h/2,cy));svg.setAttribute('viewBox',[cx-w/2,cy-h/2,w,h].join(' '));svg.style.touchAction=zoom>1?'none':'pan-y'}
 function updateControls(){
  count.textContent=(book?visible().length+' из ':'')+indexed.length+' связей';
  summary.textContent=book?'Все '+visible().length+' ссылок в книге':'Все '+indexed.length+' ссылок';
  [...filters.querySelectorAll('button')].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.book===book)));
 }
 function select(i){selected=i;drawStars();[...refs.querySelectorAll('button')].forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.ref===selected)));const e=g.items[i];detail(card,e,g.thematic?'Тематическая подсказка':'Параллель VAHE',e.note,g.thematic?'https://www.openbible.info/labs/cross-references/':'',open)}
 function drawStars(){
  const listItems=visible(),n=listItems.length;
  const points=listItems.map((x,k)=>{const a=2*Math.PI*k/n-Math.PI/2,ring=n>30?1-(k%3)*.16:n>15?1-(k%2)*.14:1;return {...x,x:150+122*ring*Math.cos(a),y:110+88*ring*Math.sin(a)}});
  const paths=points.map(p=>'<path class="at-thread'+(p.i===selected?' at-thread-active':'')+'" d="M150 110 Q'+((150+p.x)/2+9)+' '+((110+p.y)/2-7)+' '+p.x.toFixed(2)+' '+p.y.toFixed(2)+'" '+(p.r.maybe?'stroke-dasharray="3 3"':'')+'/>').join('');
  const stars=points.map(p=>'<g data-star="'+p.i+'"><circle cx="'+p.x.toFixed(2)+'" cy="'+p.y.toFixed(2)+'" r="'+(p.i===selected?5:n>30?2.5:3.5)+'" class="at-star'+(p.i===selected?' at-star-active':'')+'"/><title>'+esc(fmt(p.r))+'</title></g>').join('');
  let active=points.find(p=>p.i===selected);
  stage.classList.add('at-full-constellation');stage.innerHTML='<svg viewBox="0 0 300 220" role="img" aria-label="'+esc('Созвездие: '+n+' связей')+'"><defs><pattern id="atFullDust" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".5" fill="currentColor" opacity=".18"/></pattern><radialGradient id="atFullGlow"><stop stop-color="currentColor" stop-opacity=".17"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs><rect width="300" height="220" fill="url(#atFullDust)"/><ellipse cx="150" cy="110" rx="105" ry="72" fill="url(#atFullGlow)"/><ellipse cx="150" cy="110" rx="122" ry="88" class="at-orbit"/><ellipse cx="150" cy="110" rx="91" ry="64" class="at-orbit at-orbit-inner"/>'+paths+stars+'<circle cx="150" cy="110" r="16" class="at-star-hub"/><text x="150" y="114" text-anchor="middle" class="at-hub-symbol">✧</text>'+(active?'<text x="'+Math.max(50,Math.min(250,active.x))+'" y="'+Math.max(15,Math.min(210,active.y-9))+'" text-anchor="middle" class="at-star-label">'+esc(short(active.r))+'</text>':'')+'</svg>';
  const svg=stage.querySelector('svg');applyView();
  svg.addEventListener('click',e=>{if(drag?.moved)return;const point=e.target.closest('[data-star]');if(point)select(+point.dataset.star)});
  svg.addEventListener('pointerdown',e=>{if(zoom<=1)return;drag={x:e.clientX,y:e.clientY,cx,cy,moved:false};svg.setPointerCapture(e.pointerId)});
  svg.addEventListener('pointermove',e=>{if(!drag||zoom<=1)return;const b=svg.getBoundingClientRect(),dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true;if(drag.moved){cx=drag.cx-dx*300/zoom/b.width;cy=drag.cy-dy*220/zoom/b.height;applyView()}});
  svg.addEventListener('pointerup',()=>{setTimeout(()=>{drag=null},0)});svg.addEventListener('pointercancel',()=>{drag=null});
 }
 function short(r){const abbr={gen:'Быт',ex:'Исх',lev:'Лев',num:'Числ',deut:'Втор',josh:'Нав',judg:'Суд',ruth:'Руф','1sam':'1 Цар','2sam':'2 Цар','1kgs':'3 Цар','2kgs':'4 Цар','1chr':'1 Пар','2chr':'2 Пар',ezra:'Езд',neh:'Неем',job:'Иов',ps:'Пс',prov:'Притч',eccl:'Еккл',song:'Песн',isa:'Ис',jer:'Иер',lam:'Плач',ezek:'Иез',dan:'Дан',hos:'Ос',joel:'Иоил',amos:'Ам',obad:'Авд',jonah:'Ион',mic:'Мих',nah:'Наум',hab:'Авв',zeph:'Соф',hag:'Агг',zech:'Зах',mal:'Мал',mt:'Мф',mk:'Мк',lk:'Лк',jn:'Ин',acts:'Деян',rom:'Рим','1cor':'1 Кор','2cor':'2 Кор',gal:'Гал',eph:'Еф',phil:'Флп',col:'Кол','1th':'1 Фес','2th':'2 Фес','1tim':'1 Тим','2tim':'2 Тим',tit:'Тит',phlm:'Флм',heb:'Евр',jas:'Иак','1pet':'1 Пет','2pet':'2 Пет','1jn':'1 Ин','2jn':'2 Ин','3jn':'3 Ин',jude:'Иуд',rev:'Откр'};const full=fmt(r),name=nm(r.b);return full.startsWith(name+' ')?(abbr[r.b]||name)+full.slice(name.length):full}
 function drawRefs(){refs.innerHTML='';for(const x of visible()){const b=document.createElement('button');b.type='button';b.dataset.ref=x.i;b.ariaLabel=fmt(x.r);b.textContent=fmt(x.r);b.setAttribute('aria-pressed',String(x.i===selected));b.onclick=()=>select(x.i);refs.append(b)}}
 function selectBook(value){book=value;const a=visible();if(!a.some(x=>x.i===selected))selected=a[0].i;updateControls();drawRefs();reset();select(selected);if(book)list.open=true}
 for(const [b,a] of [['',ordered],...groups]){const btn=document.createElement('button');btn.type='button';btn.dataset.book=b;btn.textContent=(b?nm(b):'Все')+' · '+a.length;btn.onclick=()=>selectBook(b);filters.append(btn)}
 pages.querySelector('.at-zoom').onclick=e=>{const b=e.target.closest('button');if(!b)return;const z=+b.dataset.z;if(!z)reset();else{zoom=Math.max(1,Math.min(3,zoom+z*.5));applyView()}};
 updateControls();drawRefs();select(selected);credit.innerHTML=(g.thematic?thematicSources:'<p class="at-note">Евангельская таблица VAHE. Пунктир — возможная параллель.</p>')+'<p class="at-note">Все связи доступны. Выберите книгу, звезду или ссылку; + приближает карту, ⌂ возвращает общий вид.</p>';
}
function graph(box,groups,sourceLabel,open){
 let gi=0,pg=0,sel=0;
 if(!groups.length){box.innerHTML='<p class="pv-nt">Для выбранного места нет проверенных связей в атласе. Данные пока неполные.</p>';return}
 box.innerHTML='<div class="at-choose"><label>Группа <select></select></label></div><div class="at-graph"></div><div class="at-pages"></div><div class="at-detail"></div><div class="at-credit"></div>';
 const choose=box.querySelector('select'),stage=box.querySelector('.at-graph'),pages=box.querySelector('.at-pages'),card=box.querySelector('.at-detail'),credit=box.querySelector('.at-credit');
 groups.forEach((g,i)=>choose.add(new Option(g.thematic?'Тема · '+g.src:g.t,i)));choose.onchange=()=>{gi=+choose.value;pg=0;sel=0;draw()};
 function draw(){let g=groups[gi],items=g.items.slice(pg*6,pg*6+6),root=g.src||sourceLabel;stage.classList.remove('at-full-constellation');pages.classList.remove('at-network-controls');if(g.thematic||g.items.length>6){constellation(stage,pages,card,credit,g,root,open);return}
 stage.innerHTML='<svg viewBox="0 0 300 220" aria-hidden="true"><defs><pattern id="atDust" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".6" fill="currentColor" opacity=".17"/></pattern></defs><rect width="300" height="220" fill="url(#atDust)"/><ellipse cx="150" cy="110" rx="110" ry="68" fill="none" stroke="currentColor" opacity=".15"/><ellipse cx="150" cy="110" rx="70" ry="44" fill="none" stroke="currentColor" opacity=".3" stroke-dasharray="2 5"/>'+items.map((s,i)=>{let a=2*Math.PI*i/items.length-Math.PI/2,x=150+106*Math.cos(a),y=110+82*Math.sin(a);return '<path d="M150 110 Q'+((150+x)/2+12)+' '+((110+y)/2-9)+' '+x+' '+y+'" stroke="currentColor" stroke-width="'+(sel===i?'1.8':'1')+'" opacity="'+(sel===i?'.9':'.35')+'" fill="none" '+(s.maybe?'stroke-dasharray="4 4"':'')+'/>'}).join('')+'</svg><div class="at-hub"><span>✧</span><b>'+esc(root)+'</b></div>';
 items.forEach((s,i)=>{let a=2*Math.PI*i/items.length-Math.PI/2,btn=document.createElement('button');btn.type='button';btn.className='at-node';btn.style.left=(50+35*Math.cos(a))+'%';btn.style.top=(50+37*Math.sin(a))+'%';btn.textContent=fmt(s);btn.setAttribute('aria-pressed',String(i===sel));btn.title=s.maybe?'Возможная параллель':g.thematic?'Тематическая подсказка':'Параллель VAHE';btn.onclick=()=>{sel=i;draw();stage.querySelectorAll('button')[i]?.focus({preventScroll:true})};stage.appendChild(btn)});
 pages.innerHTML='';if(g.items.length>6){for(const [name,d] of [['←',-1],['→',1]]){const btn=document.createElement('button');btn.className='pv-go';btn.textContent=name;btn.disabled=pg+d<0||(pg+d)*6>=g.items.length;btn.onclick=()=>{pg+=d;sel=0;draw()};pages.appendChild(btn)}}
 if(items[sel])detail(card,items[sel],g.thematic?'Тематическая подсказка':items[sel].maybe?'Возможная параллель':'Параллель VAHE',items[sel].note,'',open);
 credit.innerHTML=g.thematic?thematicSources:'<p class="at-note">Евангельская таблица VAHE. Пунктир — возможная параллель.</p>';
 }draw()
}
function geography(box,b,c,open){
 let g=A.maps[b+'.'+c];if(g&&window.__activeTranslation?.()!=='syn'){const denied={'aef4242':new Set(['rom.16.5']),'a11bbbe':new Set(['col.2.1'])};const marks=g.marks.flatMap(m=>{const blocked=denied[m.id];if(!blocked)return[m];const refs=(m.refs||[m.ref]).filter(r=>!blocked.has(r));return refs.length?[{...m,ref:refs[0],refs}]:[]});g={...g,marks,unplaced:!marks.some(m=>Array.isArray(m.xy))};if(!marks.length)g=null}if(!g){box.innerHTML='<p class="at-empty">Карта этой главы пока не подготовлена.</p><p class="at-note">Подготовлены выборки для 70 глав четырёх Евангелий и 28 глав Деяний. Отсутствие точки не означает, что место неизвестно.</p>'+geoSources;return}
 box.innerHTML='<p class="at-note">Места главы · проверенная выборка ('+g.marks.length+')</p><div class="at-map"></div><div class="at-places"></div><div class="at-detail"></div>'+geoSources;
 let stage=box.querySelector('.at-map'),list=box.querySelector('.at-places'),card=box.querySelector('.at-detail');
 function draw(i){let m=g.marks[i];if(g.unplaced){stage.innerHTML='<div class="at-unplaced"><b>Нет подтверждённой точки</b><span>Географические области и спорные места описаны в карточках ниже.</span></div>'}
 else {const [lo,bot,hi,top]=g.bounds,cx=(lo+hi)/2,cy=(bot+top)/2,k=Math.cos(cy*Math.PI/180),p=Math.min(268/((hi-lo)*k),182/(top-bot)),X=x=>150+(x-cx)*p*k,Y=y=>110-(y-cy)*p;
 stage.innerHTML='<svg viewBox="0 0 300 220" aria-label="Современная физическая карта"><rect width="300" height="220" class="at-sea"/><g transform="matrix('+[p*k,0,0,p,150-cx*p*k,110+cy*p].join(' ')+')"><path d="'+A.land[g.land]+'" class="at-land" vector-effect="non-scaling-stroke" fill-rule="evenodd"/>'+(g.land==='galilee'?'<path d="'+A.land.lakes+'" class="at-sea" vector-effect="non-scaling-stroke" fill-rule="evenodd"/>':'')+'</g><path d="M284 34V14m-4 6 4-6 4 6" stroke="currentColor" fill="none"/><text x="280" y="11" fill="currentColor" font-size="8">С</text>'+g.marks.map((x,j)=>x.xy?'<g data-place="'+j+'" style="cursor:pointer"><circle cx="'+X(x.xy[0])+'" cy="'+Y(x.xy[1])+'" r="'+(j===i?8:4)+'" class="'+(j===i?'at-marker-active':'at-marker')+'" '+(x.kind==='V'||(!x.kind&&x.alt>2)?'stroke-dasharray="2 2"':'')+'/><title>'+esc(x.label)+'</title>'+(j===i?'<text x="'+Math.max(34,Math.min(266,X(x.xy[0])))+'" y="'+Math.max(13,Y(x.xy[1])-12)+'" text-anchor="middle" fill="currentColor" font-size="9" class="at-map-label">'+esc(x.label)+'</text>':'')+'</g>':'').join('')+'</svg>';stage.querySelectorAll('[data-place]').forEach(el=>el.addEventListener('click',()=>draw(+el.dataset.place)))}
 list.querySelectorAll('button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));let r=ref(m.ref);detail(card,r,m.label,m.confidence+'. '+m.note,m.url,open);
 if(m.refs?.length>1){const more=document.createElement('div');more.className='at-more-refs';const cap=document.createElement('span');cap.textContent='Также в этой главе';more.append(cap);for(const k of m.refs.slice(1)){const e=ref(k),b=document.createElement('button');b.type='button';b.className='pv-go';b.textContent=fmt(e);b.onclick=async()=>{if(!await open(e))b.title=window.__referenceUnavailable?.()||'Текст недоступен.'};more.append(b)}card.append(more)}
 }
 g.marks.forEach((m,i)=>{let btn=document.createElement('button');btn.type='button';btn.textContent=m.label+(m.kind==='A'?' · область':m.kind==='U'?' · спорно':m.kind==='C'?' · контекст':m.xy?'':' ?');btn.onclick=()=>draw(i);list.appendChild(btn)});draw(Math.max(0,g.marks.findIndex(m=>m.xy)))
}
window.__atlas={themes,loadThemes,graph,geography};
})();
