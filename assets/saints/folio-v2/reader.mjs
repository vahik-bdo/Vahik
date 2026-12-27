/* VAHE: an on-demand reading surface for source-checked historical and Russian editions. */
const url=name=>new URL(name,import.meta.url).href, memo=new Map;
async function load(name){if(memo.has(name))return memo.get(name);const c=new AbortController,t=setTimeout(()=>c.abort(),12000);
 const job=fetch(url(name),{signal:c.signal,credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('Unavailable');return r.json()}).finally(()=>clearTimeout(t)).catch(e=>{memo.delete(name);throw e});memo.set(name,job);return job}
const el=(tag,attrs={},...children)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))if(k==='text')n.textContent=v;else if(k==='class')n.className=v;else if(k==='click')n.onclick=v;else if(v!==false)n.setAttribute(k,v===true?'':String(v));n.append(...children);return n};
const btn=(t,f,a={})=>el('button',{type:'button',text:t,click:f,...a}), par=t=>el('p',{text:t});
const link=(src,t)=>el('a',{href:src,text:t,target:'_blank',rel:'noopener noreferrer'});
const readerRights='https://creativecommons.org/licenses/by-sa/4.0/';
function source(d){if(d.files)return el('details',{},el('summary',{text:'Об издании и источниках'}),par(d.ed),link(url(d.files.credits),d.id==='mark'?'14 точных версий и история авторства':'Источники, авторство и права'), ' · ',link(d.source,'Скан печатного издания'),' · ',link(d.calendar,'Церковный календарь'),...(d.biblio?[' · ',link(d.biblio,d.biblioLabel||'Библиографическая запись')]:[]),...(d.files.original?[' · ',link(url(d.files.original),'Исторический набор (JSON)')]:[]));return el('details',{},el('summary',{text:'Об издании и источниках'}),par('Жития святых. Книга восьмая: апрель. Московская Синодальная типография, 1906. Русское изложение по Четьим-Минеям святителя Димитрия Ростовского, с дополнениями и примечаниями. Пояснения старого издания не являются современной исторической справкой.'),par(d.id==='mark'?d.ed:d.ed+' Старая орфография прозы сохранена.'),...(d.id==='mark'?[par('Транскрипция: участники русской Викитеки, вычитка Lozman. Переоформлены разбивка по страницам, ссылки и сноски; песнопения переданы гражданским шрифтом. Эта версия набора доступна на тех же условиях CC BY-SA 4.0.'),link(readerRights,'CC BY-SA 4.0'), ' · ',link(url('mark-credits.html'),'14 точных версий и история авторства'),' · ']:[]),link(d.source,'Скан апрельской книги (1906)'),' · ',link(d.calendar,'Православный церковный календарь'),...(d.dateSource?[' · ',link(d.dateSource,'О датировке 303 годом')]:[]),' · ',link('https://lib.herzen.spb.ru/catalog/6484','Библиографическая запись'))}
function credit(d){return el('details',{},el('summary',{text:d.imageCreditTitle||(d.imageLabel?'О миниатюре':'Об иконе')}),par(d.identity.replace(/\.$/,'')+'. '+(d.imageCredit||'Museum of the Russian icon. PNG преобразован VAHE в WebP; полный кадр, без ретуши. Эта версия изображения также распространяется по CC BY-SA 3.0 Unported.')),link(d.iconSource,'Оригинал изображения'),' · ',link(d.iconLicense,d.iconLicenseName||'CC BY-SA 3.0 — лицензия изображения'))}
const preview=new Map;
function saved(id){try{return JSON.parse(sessionStorage.getItem('vahe-folio-v1:'+id)||'null')||{part:0,y:0}}catch{return {part:0,y:0}}}
function store(id,pos){try{sessionStorage.setItem('vahe-folio-v1:'+id,JSON.stringify(pos))}catch{}}
function marked(text,page){
 const frag=document.createDocumentFragment();let at=0;
 for(const m of text.matchAll(/\{([^}]+)\}|\[(\d+)\]/g)){frag.append(text.slice(at,m.index));if(m[1])frag.append(el('i',{lang:'cu',text:m[1]}));else{const idx=m[2],id='sf-note-'+page+'-'+idx;const a=el('a',{href:'#'+id,'aria-label':'Сноска '+idx,text:idx});a.onclick=e=>{e.preventDefault();const li=document.getElementById(id);if(li){li.closest('details').open=true;li.tabIndex=-1;li.focus({preventScroll:true});li.scrollIntoView({block:'nearest'})}};frag.append(el('sup',{},a))}at=m.index+m[0].length}frag.append(text.slice(at));return frag}
function italics(root,literals){for(const s of literals||[]){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(n.parentElement?.closest('i'))continue;const i=n.data.indexOf(s);if(i<0)continue;const word=n.splitText(i);word.splitText(s.length);word.replaceWith(el('i',{text:s}));break}}}
export async function render({r,body,dialog,live,visit,select}){
 const [historic,readings]=await Promise.all([load('cards.json'),load('readings.json')]);if(!live())return;
 const modern=new Map(readings.map(card=>[card.id,card])), seen=new Set(historic.map(card=>card.id));
 const list=[...historic.map(card=>modern.get(card.id)||card),...readings.filter(card=>!seen.has(card.id))];
 const d=list.find(x=>x.id===r.id)||list[0];
 const edition=d.files?(d.editionKind==='editorial-narrative'?'Редакционный рассказ VAHE по историческому изданию. Не дословное житие.':'Русское чтение'):'Историческое издание. Сохранены старая орфография и церковнославянские песнопения.';
 if(r.view==='life')dialog.querySelector('#saintFolioTitle').textContent=d.title;
 body.onscroll=null;body.scrollTop=0;
 if(r.view!=='life'){
  const tabs=el('div',{class:'vp-carousel',role:'group','aria-label':'Выбор святого'});
  function choose(id){
   if(id===d.id)return;
   preview.set('focus','tab');select(id)
  }
  list.forEach((x,i)=>{
   const active=x.id===d.id;
   const b=btn(x.title,()=>choose(x.id),{'aria-pressed':String(active),'data-saint-id':x.id,tabindex:active?0:-1});
   b.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();
    const j=e.key==='Home'?0:e.key==='End'?list.length-1:(i+(e.key==='ArrowRight'?1:-1)+list.length)%list.length;
    choose(list[j].id)
   };
   tabs.append(b)
  });
  const img=el('img',{src:url(d.files?.image||((d.fileRoot||'')+d.id+'.webp')),alt:(d.imageLabel||'Икона')+': '+d.title,class:'vp-icon',width:d.imageWidth||497,height:d.imageHeight||(d.id==='mary'?604:692)});img.onerror=()=>{img.hidden=true};
  const facts=el('dl',{class:'vf-facts'});for(const [key,value] of d.facts)facts.append(el('dt',{text:key}),el('dd',{text:value}));
  const open=btn('Открыть житие',()=>{preview.set('focus','open');visit({view:'life',id:d.id})},{class:'vp-primary'});
  const lane=el('article',{class:'vp-folio'},el('figure',{},img,el('figcaption',{},credit(d))),el('div',{class:'vf-heading'},el('p',{class:'vp-meta',text:d.meta}),el('h3',{text:d.title}),par(d.era),el('p',{class:'vf-memory',text:'Память: '+d.memory}),open),el('div',{class:'vf-prose'},par(edition),...d.text.map(par),el('details',{},el('summary',{text:'Жизнь по церковному преданию'}),facts),source(d)));
  let touch;const start=e=>{const p=e.changedTouches[0];touch=[p.clientX,p.clientY]},end=e=>{if(!touch)return;const p=e.changedTouches[0],dx=p.clientX-touch[0],dy=p.clientY-touch[1];touch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.8){const j=Math.min(list.length-1,Math.max(0,list.indexOf(d)+(dx<0?1:-1)));if(list[j].id!==d.id)select(list[j].id)}};
  for(const node of [lane,tabs]){node.addEventListener('touchstart',start,{passive:true});node.addEventListener('touchend',end,{passive:true});node.addEventListener('touchcancel',()=>{touch=null},{passive:true})}
  const guide=el('p',{class:'vf-carousel-guide',id:'vfCarouselGuide',text:(list.indexOf(d)+1)+' из '+list.length+' · Листайте влево или вправо'});
  if(list.length>2)tabs.setAttribute('aria-describedby',guide.id);
  body.replaceChildren(...(list.length>2?[guide,tabs,lane]:[tabs,lane]));
  const chosen=tabs.querySelector('[aria-pressed=true]');
  if(chosen&&tabs.scrollWidth>tabs.clientWidth)tabs.scrollLeft=chosen.offsetLeft-(tabs.clientWidth-chosen.offsetWidth)/2;
  const target=preview.get('focus');preview.delete('focus');
  if(target==='tab')chosen.focus({preventScroll:true});
  if(target==='open')open.focus({preventScroll:true});
  return
 }
 const book=await load(d.files?.reading||((d.fileRoot||'')+d.id+'.json'));if(!live())return;
 const pos=saved(d.id);
 function page(i,focus=false){
  if(!live())return;i=Math.max(0,Math.min(book.parts.length-1,Math.trunc(i)||0));if(pos.part!==i){pos.part=i;pos.y=0}store(d.id,pos);const part=book.parts[i],y=Number(pos.y)||0;
  const pick=el('select',{'aria-label':'Раздел жития'});book.parts.forEach((v,j)=>pick.append(el('option',{value:j,text:v.label})));pick.value=String(i);pick.onchange=()=>page(+pick.value,true);
  const article=el('article',{class:'vp-text','aria-label':part.label}), headings=book.printedHeadings?.[part.start];if(headings)article.append(par(headings.day),el('h3',{text:headings.title}));
  if(part.readingNote)article.append(par(part.readingNote));
  if(part.hymns){if(!part.readingNote)article.append(par(d.files?'Русский смысловой перевод VAHE. Не богослужебный текст.':'Церковнославянские песнопения. Переданы гражданским шрифтом для чтения; это не факсимиле.'));
   part.hymns.forEach(([title,t],j)=>{article.append(el('h3',{text:title}),el('p',{lang:d.files?'ru':'cu'},marked(t+(part.hymnNoteMarkers?.[j]||[]).map(n=>'['+n+']').join(''),part.start)))})}
  else{part.blocks.forEach((s,j)=>{if(part.blockHeadings?.[j])article.append(el('h3',{text:part.blockHeadings[j]}));const block=el(j===part.printedHeadingBlockIndex?'h3':'p',{'data-print-block':j},marked(s,part.start));italics(block,part.italicLiterals?.filter(v=>v.blockIndex===j).map(v=>v.t));article.append(block)});
   if(part.illustration?.captionExpandedCivil)article.append(par('Подпись в издании: '+part.illustration.captionExpandedCivil+'.'))}
  if(book.separateLiturgy&&i===book.parts.length-1){const lit=book.separateLiturgy;article.append(el('details',{},el('summary',{text:lit.part+' · церковнославянский оригинал'}),el('p',{lang:'cu',text:lit.text})))}
  if(part.notes?.length){const list=el('ol'),counts={};for(const note of part.notes){const n=note.n||(counts[note.page]=(counts[note.page]||0)+1),li=el('li',{id:'sf-note-'+note.page+'-'+n,text:'С. '+note.page+' · '+note.t});italics(li,note.italicLiterals);list.append(li)}article.append(el('details',{},el('summary',{text:'Печатные примечания'}),list))}
  body.onscroll=null;const line=el('div',{class:'vp-turn'},btn('‹',()=>page(i-1,true),{disabled:!i,'aria-label':'Предыдущий раздел'}),pick,btn('›',()=>page(i+1,true),{disabled:i===book.parts.length-1,'aria-label':'Следующий раздел'}));
  const next=book.parts[i+1];
  const onward=next?[btn('Далее: '+next.label,()=>page(i+1,true),{class:'vf-continue'})]:[];
  body.replaceChildren(el('p',{class:'vp-meta',text:d.range+' · '+edition}),line,article,...onward,source(d));body.scrollTop=y;if(focus)pick.focus({preventScroll:true});
  body.onscroll=()=>{if(!live()||body.querySelector('select')!==pick)return;pos.y=body.scrollTop;store(d.id,pos)};
 }
 page(pos.part)
}
