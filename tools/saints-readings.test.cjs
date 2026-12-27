'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{fileURLToPath,pathToFileURL}=require('node:url');
const folio=path.resolve(__dirname,'../assets/saints/folio-v2'),json=f=>JSON.parse(fs.readFileSync(f,'utf8')),cards=json(path.join(folio,'readings.json'));
const expected={mary:5,mark:15,nicholas:39,basil:44,'gregory-theologian':25,'antony-great':37,'macarius-egypt':37,nina:7,seraphim:62};
test('independent Russian catalog has eight full texts and an explicitly editorial Nina, with usable rights and source files',()=>{
 a.deepEqual(cards.map(c=>c.id),Object.keys(expected));
 for(const c of cards){
  a.equal(c.editionKind,c.id==='nina'?'editorial-narrative':'full-russian-reading');
  const read=json(path.join(folio,c.files.reading));a.equal(read.parts.length,expected[c.id]);
  const img=fs.readFileSync(path.join(folio,c.files.image));a.equal(img.toString('ascii',8,12),'WEBP');a.match(c.iconLicense,/^https:/);a.match(c.iconSource,/^https:/);
  const credit=fs.readFileSync(path.join(folio,c.files.credits),'utf8');a.match(credit,/folioTheme/);a.ok(credit.includes(c.source)&&credit.includes(c.iconSource),c.id);
  if(c.files.original)a.ok(fs.statSync(path.join(folio,c.files.original)).size);else a.equal(c.id,'nina');
 }
});
/* Headless DOM contract, not a graphical-browser or screen-reader test.
   Uses the shipping module and real catalog data; fetch is confined to the two public folio directories. */
class N{
 constructor(tag){this.tag=tag;this.attrs={};this.children=[];this._text='';this.scrollWidth=0;this.clientWidth=0}
 set className(v){this.attrs.class=v}
 set textContent(v){this._text=v;this.children=[]}get textContent(){return this._text+this.children.map(n=>typeof n==='string'?n:n.textContent).join('')}
 setAttribute(k,v){this.attrs[k]=String(v)}
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this._text='';this.children=children}
 all(check){return [...(check(this)?[this]:[]),...this.children.filter(n=>typeof n==='object').flatMap(n=>n.all(check))]}
 querySelector(s){return this.all(n=>s==='select'?n.tag==='select':s==='[aria-pressed=true]'?n.attrs['aria-pressed']==='true':s==='#saintFolioTitle'?n.attrs.id==='saintFolioTitle':false)[0]}
 addEventListener(){}focus(){}
}
test('published reader module opens the historical route and each independent Russian edition, renders every section, notes, linked hymns and correct labels',async()=>{
 const old={document:global.document,NodeFilter:global.NodeFilter,fetch:global.fetch,sessionStorage:global.sessionStorage},requests=[];
 try{
  global.document={createElement:t=>new N(t),createDocumentFragment:()=>new N('#fragment'),createTreeWalker:()=>({nextNode:()=>null})};global.NodeFilter={SHOW_TEXT:4};const session=new Map;global.sessionStorage={getItem:k=>session.get(k),setItem:(k,v)=>session.set(k,v)};
  global.fetch=async u=>{const p=fileURLToPath(u);a.ok(p.startsWith(path.dirname(folio)+path.sep));requests.push(p);return {ok:true,json:async()=>json(p)}};
  const {render}=await import(pathToFileURL(path.join(folio,'reader.mjs'))),historic=json(path.join(folio,'cards.json')).find(c=>c.id==='george');
  for(const c of [historic,...cards]){
   const body=new N('div'),dialog=new N('dialog'),title=new N('h2');title.setAttribute('id','saintFolioTitle');dialog.append(title);
   const draw=(view)=>render({r:{id:c.id,view},body,dialog,live:()=>true,visit:r=>{a.equal(r.id,c.id);a.equal(r.view,'life')},select:()=>{}});
   await draw('shelf');a.equal(body.all(n=>n.attrs['data-saint-id']).length,10);
   a.equal(body.all(n=>n.attrs['aria-pressed']==='true')[0].textContent,c.title);
   a.ok(body.textContent.includes(c.id==='george'?'Историческое издание':c.id==='nina'?'Не дословное житие':'Русское чтение'));
   body.all(n=>n.tag==='button'&&n.textContent==='Открыть житие')[0].onclick();
   await draw('life');a.equal(title.textContent,c.title);
   const src=path.resolve(folio,c.files?.reading||'../folio-v1/george.json'),parts=json(src).parts;a.ok(requests.includes(src),c.id);
   for(const [i,part] of parts.entries()){
    const pick=body.querySelector('select');a.equal(pick.children.length,parts.length);pick.value=String(i);pick.onchange();
    const find=f=>body.all(f),article=find(n=>n.attrs.class==='vp-text')[0];
    const expectedText=(part.blocks||[]).map(s=>s.replace(/\[(\d+)\]/g,'$1').replace(/[{}]/g,''));
    a.deepEqual(article.all(n=>'data-print-block' in n.attrs).map(n=>n.textContent),expectedText,c.id+':'+i);
    a.equal(article.all(n=>n.tag==='li').length,(part.notes||[]).length);
    for(const ln of article.all(n=>n.tag==='a'&&(n.attrs.href||'').startsWith('#')))a.equal(article.all(n=>n.attrs.id===ln.attrs.href.slice(1)).length,1,c.id+':'+part.start);
    if(part.hymns){const lng=c.id==='george'?'cu':'ru';a.deepEqual(article.all(n=>n.tag==='p'&&n.attrs.lang===lng).map(n=>n.textContent),part.hymns.map(([,t],j)=>t+(part.hymnNoteMarkers?.[j]||[]).join('')))}
    if(part.readingNote)a.ok(article.textContent.includes(part.readingNote));
    if(part.blockHeadings)for(const h of part.blockHeadings)a.ok(article.all(n=>n.tag==='h3').some(n=>n.textContent===h));
    const next=find(n=>n.attrs.class==='vf-continue');a.equal(next.length,i+1<parts.length?1:0);
    if(next.length){a.equal(next[0].textContent,'Далее: '+parts[i+1].label);next[0].onclick();a.equal(body.querySelector('select').value,String(i+1))}
   }
  }
  a.deepEqual(requests.filter(p=>p.includes(path.sep+'george')), [path.resolve(folio,'../folio-v1/george.json')]);
 }finally{Object.assign(global,old)}
});
