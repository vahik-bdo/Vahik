/* Optional reader atlas. Uses the existing reader's text/navigation, never a second Bible. */
(function(){
const A=window.__VAHE_ATLAS, esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ref=k=>{let [b,c,v]=k.split('.'),[v1,v2]=v.split('-').map(Number);return {b,c1:+c,c2:+c,v1,v2:v2||v1}};
const fmt=s=>((window.__bookNames?.()||{})[s.b]||s.b)+' '+s.c1+':'+s.v1+(s.c2!==s.c1?'–'+s.c2+':'+s.v2:s.v2!==s.v1?'–'+s.v2:'');
const src=(title,body)=>'<section class="at-footer"><details><summary>'+title+'</summary>'+body+'</details></section>';
const thematicSources=src('Источники тематических связей','<p>Выборка из <a href="https://www.openbible.info/labs/cross-references/" target="_blank" rel="noopener">OpenBible.info Cross References</a> (CC BY 4.0), отобрано и переведено для VAHE. Тематические связи не являются синоптическими параллелями.</p>');
const geoSources=src('Источники карты','<p>OpenBible.info Bible Geocoding Data, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>; © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, ODbL. <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener">Natural Earth</a> (public domain), береговая линия обрезана и упрощена. Современная физическая подложка, не реконструкция древних границ или маршрута.</p>');
function plain(s){return String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()}
let session=0;
function detail(box,e,title,note,source,open){const id=++session;
 box.innerHTML='<h4>'+esc(title)+'</h4><b>'+esc(fmt(e))+'</b><p class="at-verse" aria-live="polite">Загрузка…</p>'+(note?'<p class="at-note">'+esc(note)+'</p>':'')+(source?'<a class="at-source" href="'+esc(source)+'" target="_blank" rel="noopener">Источник и версии ↗</a>':'')+'<button class="pv-go at-open" type="button">Открыть стих</button>';
 box.querySelector('button').onclick=()=>open(e);
 Promise.resolve(window.__verseText?.(e.b,e.c1,e.v1,e.c2,e.v2)).then(t=>{if(id===session&&box.isConnected)box.querySelector('.at-verse').textContent=plain(t)||'Текст недоступен.'}).catch(()=>{if(id===session&&box.isConnected)box.querySelector('.at-verse').textContent='Текст недоступен.'});
}
function themes(b,c,vs){return vs.flatMap(v=>{const k=b+'.'+c+'.'+v;return A.edges[k]?[{t:'Тематические связи · '+fmt(ref(k)),src:fmt(ref(k)),thematic:true,items:A.edges[k].map(ref)}]:[]})}
function graph(box,groups,sourceLabel,open){
 let gi=0,pg=0,sel=0;
 if(!groups.length){box.innerHTML='<p class="pv-nt">Для выбранного места нет проверенных связей в атласе. Данные пока неполные.</p>';return}
 box.innerHTML='<div class="at-choose"><label>Группа <select></select></label></div><div class="at-graph"></div><div class="at-pages"></div><div class="at-detail"></div><div class="at-credit"></div>';
 const choose=box.querySelector('select'),stage=box.querySelector('.at-graph'),pages=box.querySelector('.at-pages'),card=box.querySelector('.at-detail'),credit=box.querySelector('.at-credit');
 groups.forEach((g,i)=>choose.add(new Option(g.t,i)));choose.onchange=()=>{gi=+choose.value;pg=0;sel=0;draw()};
 function draw(){let g=groups[gi],items=g.items.slice(pg*6,pg*6+6),root=g.src||sourceLabel;
 stage.innerHTML='<svg viewBox="0 0 300 220" aria-hidden="true"><defs><pattern id="atDust" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".6" fill="currentColor" opacity=".17"/></pattern></defs><rect width="300" height="220" fill="url(#atDust)"/><ellipse cx="150" cy="110" rx="110" ry="68" fill="none" stroke="currentColor" opacity=".15"/><ellipse cx="150" cy="110" rx="70" ry="44" fill="none" stroke="currentColor" opacity=".3" stroke-dasharray="2 5"/>'+items.map((s,i)=>{let a=2*Math.PI*i/items.length-Math.PI/2,x=150+106*Math.cos(a),y=110+82*Math.sin(a);return '<path d="M150 110 Q'+((150+x)/2+12)+' '+((110+y)/2-9)+' '+x+' '+y+'" stroke="currentColor" stroke-width="'+(sel===i?'1.8':'1')+'" opacity="'+(sel===i?'.9':'.35')+'" fill="none" '+(s.maybe?'stroke-dasharray="4 4"':'')+'/>'}).join('')+'</svg><div class="at-hub"><span>✧</span><b>'+esc(root)+'</b></div>';
 items.forEach((s,i)=>{let a=2*Math.PI*i/items.length-Math.PI/2,btn=document.createElement('button');btn.type='button';btn.className='at-node';btn.style.left=(50+35*Math.cos(a))+'%';btn.style.top=(50+37*Math.sin(a))+'%';btn.textContent=fmt(s);btn.setAttribute('aria-pressed',String(i===sel));btn.title=s.maybe?'Возможная параллель':g.thematic?'Тематическая связь':'Параллель VAHE';btn.onclick=()=>{sel=i;draw();stage.querySelectorAll('button')[i]?.focus({preventScroll:true})};stage.appendChild(btn)});
 pages.innerHTML='';if(g.items.length>6){for(const [name,d] of [['←',-1],['→',1]]){const btn=document.createElement('button');btn.className='pv-go';btn.textContent=name;btn.disabled=pg+d<0||(pg+d)*6>=g.items.length;btn.onclick=()=>{pg+=d;sel=0;draw()};pages.appendChild(btn)}}
 if(items[sel])detail(card,items[sel],g.thematic?'Тематическая связь':items[sel].maybe?'Возможная параллель':'Параллель VAHE',items[sel].note,'',open);
 credit.innerHTML=g.thematic?thematicSources:'<p class="at-note">Евангельская таблица VAHE. Пунктир — возможная параллель.</p>';
 }draw()
}
function geography(box,b,c,open){
 let g=A.maps[b+'.'+c];if(!g){box.innerHTML='<p class="at-empty">Карта этой главы пока не подготовлена.</p><p class="at-note">Подготовлены выборки для 70 глав четырёх Евангелий, а также Деян 17. Отсутствие точки не означает, что место неизвестно.</p>'+geoSources;return}
 box.innerHTML='<p class="at-note">Места главы · проверенная выборка ('+g.marks.length+')</p><div class="at-map"></div><div class="at-places"></div><div class="at-detail"></div>'+geoSources;
 let stage=box.querySelector('.at-map'),list=box.querySelector('.at-places'),card=box.querySelector('.at-detail');
 function draw(i){let m=g.marks[i];if(g.unplaced){stage.innerHTML='<div class="at-unplaced"><b>Нет подтверждённой точки</b><span>Географические области и спорные места описаны в карточках ниже.</span></div>'}
 else {const [lo,bot,hi,top]=g.bounds,cx=(lo+hi)/2,cy=(bot+top)/2,k=Math.cos(cy*Math.PI/180),p=Math.min(268/((hi-lo)*k),182/(top-bot)),X=x=>150+(x-cx)*p*k,Y=y=>110-(y-cy)*p;
 stage.innerHTML='<svg viewBox="0 0 300 220" aria-label="Современная физическая карта"><rect width="300" height="220" class="at-sea"/><g transform="matrix('+[p*k,0,0,p,150-cx*p*k,110+cy*p].join(' ')+')"><path d="'+A.land[g.land]+'" class="at-land" vector-effect="non-scaling-stroke" fill-rule="evenodd"/>'+(g.land==='galilee'?'<path d="'+A.land.lakes+'" class="at-sea" vector-effect="non-scaling-stroke" fill-rule="evenodd"/>':'')+'</g><path d="M284 34V14m-4 6 4-6 4 6" stroke="currentColor" fill="none"/><text x="280" y="11" fill="currentColor" font-size="8">С</text>'+g.marks.map((x,j)=>x.xy?'<g data-place="'+j+'" style="cursor:pointer"><circle cx="'+X(x.xy[0])+'" cy="'+Y(x.xy[1])+'" r="'+(j===i?8:4)+'" class="'+(j===i?'at-marker-active':'at-marker')+'" '+(x.kind==='V'||(!x.kind&&x.alt>2)?'stroke-dasharray="2 2"':'')+'/><title>'+esc(x.label)+'</title>'+(j===i?'<text x="'+Math.max(34,Math.min(266,X(x.xy[0])))+'" y="'+Math.max(13,Y(x.xy[1])-12)+'" text-anchor="middle" fill="currentColor" font-size="9" class="at-map-label">'+esc(x.label)+'</text>':'')+'</g>':'').join('')+'</svg>';stage.querySelectorAll('[data-place]').forEach(el=>el.addEventListener('click',()=>draw(+el.dataset.place)))}
 list.querySelectorAll('button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));let r=ref(m.ref);detail(card,r,m.label,m.confidence+'. '+m.note,m.url,open);
 if(m.refs?.length>1){const more=document.createElement('div');more.className='at-more-refs';const cap=document.createElement('span');cap.textContent='Также в этой главе';more.append(cap);for(const k of m.refs.slice(1)){const e=ref(k),b=document.createElement('button');b.type='button';b.className='pv-go';b.textContent=fmt(e);b.onclick=()=>open(e);more.append(b)}card.append(more)}
 }
 g.marks.forEach((m,i)=>{let btn=document.createElement('button');btn.type='button';btn.textContent=m.label+(m.kind==='A'?' · область':m.kind==='U'?' · спорно':m.kind==='C'?' · контекст':m.xy?'':' ?');btn.onclick=()=>draw(i);list.appendChild(btn)});draw(Math.max(0,g.marks.findIndex(m=>m.xy)))
}
window.__atlas={themes,graph,geography};
})();
