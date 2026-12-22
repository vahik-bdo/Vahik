/* node --test tools/reader-edition-search.test.cjs
   Exercise shipping reader/search code against the real edition files. No browser/DOM rendering claims. */
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),file=path.join(root,'js/reader.js');
const src=process.env.VAHE_BASELINE==='1'?require('node:child_process').execFileSync('git',['show','HEAD:js/reader.js'],{cwd:root,encoding:'utf8'}):fs.readFileSync(file,'utf8');
const slice=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert.ok(i>=0&&j>i,[a,b]);return src.slice(i,j)};
const br={book:'mk',chapter:3,mode:'rbo'},nav={...br,step:'v',ch:3,vs:[14,17]},panel={removeAttribute(){}};
const nt={},ctx=vm.createContext({br,nav,NTDATA:nt,window:{NTDATA:nt},performance,setTimeout,console,shown:'',q:()=>panel,sourceLabel:k=>k,bookReady:()=>true,chapterCount:()=>3,T:x=>x,NV:x=>x,lang:()=>'ru'});
vm.runInContext([
  slice('const BOOKS=','const BN='),slice('const esc=','const displayedVerse='),
  slice('function renderVerseMap','const ARARAT_GAPS'),slice('const TOK=','/* ---------- ссылки на стихи'),
  slice('function refVerses','/* ---------- поиск ----------'),slice('function runSearch','function snippetOf'),
  slice('const refKey=','const REF_MAP='),slice('function navDraw','function popToggle'),
  "const BRBN={ru:{mk:'Марк',mt:'Матфей',zeph:'Софония'}};const B=()=>BOOKS.find(b=>b.k===br.book);function showNavStep(p,h){shown=h}"
].join('\n'),ctx);
for(const mode of ['rbo','cass','elb','syn'])for(const name of fs.readdirSync(path.join(root,'data',mode)).filter(x=>x.endsWith('.js'))){
  vm.runInContext(fs.readFileSync(path.join(root,'data',mode,name),'utf8'),ctx);
}
const evaluate=s=>vm.runInContext(s,ctx),labels=Object.entries(evaluate('REF_AUDIT.localLabels.rbo'));
const run=(mode,query)=>{ctx.query=query;ctx.mode=mode;return evaluate("Promise.resolve(searchIndex(mode,NTDATA[mode],mode==='elb'?'de':'ru',false)).then(ix=>runSearch(query,ix).full.map(x=>x.vs))")};
test('RBO: each audited group is printed consistently by chapter, picker and exact address; click target stays numeric',()=>{
 const wrong=[];
 for(const [k,label] of labels){
  const [b,c,v]=k.split('.');Object.assign(br,{book:b,chapter:+c,mode:'rbo'});Object.assign(nav,{book:b,ch:+c,vs:[+v]});
  const html=evaluate("renderVerseMap(NTDATA.rbo,'rbo')"),picker=evaluate('navDraw(0);shown');
  const nums=label.match(/\d+/g),last=+nums.at(-1);ctx.ref={bk:b,ch:+c,v1:last,v2:last};
  const matches=evaluate("refVerses(NTDATA.rbo,'rbo',ref)");
  if(!html.includes('data-v="'+v+'">'+label+'</button>')||!picker.includes('data-nv="'+v+'">'+label+'</button>')||!matches.some(x=>x.a===+v&&x.v===label))wrong.push(k);
 }
 assert.equal(labels.length,62);assert.deepEqual(wrong,[]);
});
test('RBO: word hit at Mark 3 and exact address 3:15 agree; normal verses unchanged',async()=>{
 const list=await run('rbo','«которых Он назвал апостолами»'),chosen=list.find(x=>x.bk==='mk'&&x.ch==='3');
 ctx.ref={bk:'mk',ch:3,v1:15,v2:15};const exact=evaluate("refVerses(NTDATA.rbo,'rbo',ref)")[0];
 assert.equal(chosen.v,exact.v);assert.equal(chosen.v,'14–16');assert.equal(exact.a,14);
 ctx.ref={bk:'mk',ch:3,v1:17,v2:17};assert.equal(evaluate("refVerses(NTDATA.rbo,'rbo',ref)")[0].v,'17');
 ctx.ref={bk:'mk',ch:3,v1:99,v2:99};assert.equal(evaluate("refVerses(NTDATA.rbo,'rbo',ref)").length,0);
});
test('RBO: Zephaniah 3:20 opens the 19–20 row, no synthetic separate verse 20',()=>{
 ctx.ref={bk:'zeph',ch:3,v1:20,v2:20};const v=evaluate("refVerses(NTDATA.rbo,'rbo',ref)");assert.equal(v.length,1);assert.equal(v[0].a,19);assert.equal(v[0].v,'19–20');assert.ok(!Object.hasOwn(nt.rbo.zeph[3],20));
});
test('Cassian: exact address still includes its textual note; word index excludes note-only rows and editorial prefixes, keeping the genuine verse',async()=>{
 const phrases=await run('cass','«прежних русских переводов»');assert.equal(phrases.length,0);
 ctx.ref={bk:'mk',ch:7,v1:16,v2:16};assert.match(evaluate("refVerses(NTDATA.cass,'cass',ref)")[0].t,/прежних русских переводов/);
 const notes=evaluate('REF_AUDIT.noteOnlyLocal.cass'),idx=await evaluate("searchIndex('cass',NTDATA.cass,'ru',false)");
 const rows=new Map(idx.verses.map(x=>[x.bk+'.'+x.ch+'.'+x.v,x.t]));for(const key of notes)assert.equal(rows.has(key),false);
 for(const [key,pre] of Object.entries(evaluate('REF_AUDIT.optionalEditorialPrefix.cass'))){const [b,c,v]=key.split('.'),raw=nt.cass[b][c][v];assert.ok(rows.get(key)?.length>0);if(raw.startsWith(pre))assert.equal(rows.get(key),raw.slice(pre.length));}
 assert.ok(rows.get('mk.7.15')?.length>0);
});
test('other editions: same address is not excluded when it has genuine verse text; ordinary German words remain searchable',async()=>{
 const syn=await run('syn','«если кто имеет уши слышать»');assert.ok(syn.some(x=>x.bk==='mk'&&x.ch==='7'&&x.v==='16'));
 const out=await run('elb','Gnade');assert.ok(out.length>0);
});
