const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),modes=['syn','cass','rbo','nasb','arar','elb'],refs=['jn','rom','phil','2cor','rev','acts','lk','gen','mt','num','dan','zeph','mk','ps','1tim'];
function fixture(){const data={};const ctx=vm.createContext({NTDATA:data,window:{NTDATA:data}});for(const m of modes)for(const b of refs){const f=path.join(root,'data',m,b+'.js');if(fs.existsSync(f))vm.runInContext(fs.readFileSync(f,'utf8'),ctx)}
const books=Object.keys(data.syn),br={mode:'cass',book:'jn',chapter:3},stubs={NTDATA:data,BOOKS:books.map(k=>({k,chapters:Math.max(...Object.keys(data.syn[k]).map(Number))})),BRBN:{ru:Object.fromEntries(books.map(k=>[k,k]))},bookAvailable:(b,m)=>!!b&&!!data[m]?.[b.k],chapterCount:b=>b.chapters,bookReady:(m,b)=>!!data[m]?.[b],loadBook:async()=>{},q:()=>null,closePop:()=>{},render:async()=>{},toTop:()=>{},focusVerse:()=>{},lang:()=> 'ru',verseSearchText:t=>t,sourceLabel:m=>m,br};
Object.assign(ctx,stubs);
const src=fs.readFileSync(path.join(root,'js','reader.js'),'utf8');vm.runInContext(src.slice(src.indexOf('/* Active translation bridge.'),src.indexOf('window.__markNotes=')),ctx);return {api:ctx.window,br,data}}
test('all six editions quote their actual verses and retain active mode',async()=>{const {api,br,data}=fixture();for(const m of modes){br.mode=m;assert.equal(await api.__canonicalVerseText('jn',3,16,3,16),data[m].jn[3][16],m)}br.mode='cass';assert.match(await api.__canonicalVerseText('gen',1,1,1,1),/нет этого места/);assert.equal(await api.__canonicalReaderNav('gen',1,1),false);assert.equal(br.mode,'cass');assert.equal(br.book,'jn');br.mode='rbo';assert.match(await api.__canonicalVerseText('ps',151,1,151,1),/нет этого места/);});
test('existing 1 Timothy → Romans Constellation edge converts both directions',async()=>{const {api,br,data}=fixture();const links=JSON.parse(fs.readFileSync(path.join(root,'js','atlas-links','1tim.json'),'utf8'));assert(links['1tim.6.16'].includes('rom.14.24-26'));for(const mode of ['cass','rbo','syn']){br.mode=mode;const ch=mode==='syn'?14:16,start=mode==='syn'?24:25;assert.match(api.__canonicalRefLabel('rom',14,24,14,26),new RegExp(ch+':'+start+'–'+(start+2)));const t=await api.__canonicalVerseText('rom',14,24,14,26);for(let v=start;v<=start+2;v++)assert(t.includes(data[mode].rom[ch][v]));assert.equal(await api.__canonicalReaderNav('rom',14,24),true);assert.equal(br.mode,mode);assert.equal(br.chapter,ch);assert.equal(br.verse,start);assert.equal(JSON.stringify(api.__canonicalSelection('rom',ch,[start])),JSON.stringify({book:'rom',ch:14,vs:[24]}))}});
test('split, merged, reordered and editorial verse addresses do not invent Scripture',async()=>{const {api,br}=fixture(),T=api.__canonicalVerseText;br.mode='cass';assert.match(await T('phil',1,16,1,16),/соперничать/);assert.match(await T('2cor',11,32,11,32),/\[11:33\]/);assert.match(await T('mt',17,21,17,21),/нет этого места/);assert.match(await T('mk',7,16,7,16),/нет этого места/);assert.match(await T('mt',21,28,21,28),/нет этого места/);assert.doesNotMatch(await T('mt',21,28,21,31),/нет этого места/);assert.match(await T('mt',17,20,17,22),/17:21/);br.mode='rbo';assert.match(await T('gen',18,3,18,3),/\[18:2–3\]/);assert.equal(await api.__canonicalReaderNav('gen',18,3),true);assert.equal(br.verse,2);assert.match(await T('jn',20,19,20,19),/\[20:20\]/);assert.match(await T('dan',3,24,3,24),/нет этого места/);assert.equal(await api.__canonicalReaderNav('dan',3,91),true);assert.equal(br.verse,24);assert.match(await T('zeph',3,20,3,20),/\[3:19–20\]/);br.mode='elb';assert.match(await T('lk',17,37,17,37),/Aas|Leichnam/);br.mode='nasb';assert.match(await T('2cor',13,13,13,13),/grace of the Lord/);});

test('whole range navigation respects missing local text and grouped verses',async()=>{const {api,br}=fixture();br.mode='cass';assert.equal(await api.__canonicalCanOpen('acts',24,1,24,9),false);assert.equal(await api.__canonicalReaderNav('acts',24,1,24,9),false);assert.equal(br.book,'jn');assert.equal(await api.__canonicalCanOpen('mt',21,28,21,31),true);assert.equal(await api.__canonicalReaderNav('mt',21,28,21,31),true);assert.equal(br.book,'mt');assert.equal(await api.__canonicalCanOpen('rom',14,24,14,26),true);assert.equal(await api.__canonicalReaderNav('rom',14,24,14,26),true);assert.equal(br.chapter,16);assert.equal(br.verse,25);br.mode='syn';assert.equal(await api.__canonicalReaderNav('acts',24,1,24,9),true)});

test('exact displayed targets stay inside audited ranges and handle shifted and merged verses',async()=>{
 const {api,br}=fixture(),can=api.__canonicalCanOpen,nav=api.__canonicalReaderNav;
 for(const [mode,c,v] of [['syn',14,25],['cass',16,26],['rbo',16,26]]){
  br.mode=mode;
  assert.equal(await can('rom',14,24,14,26,{c,v}),true);
  assert.equal(await can('rom',14,24,14,26,{c,v:v+2}),false);
  assert.equal(await nav('rom',14,24,14,26,{c,v}),true);
  assert.deepEqual([br.mode,br.book,br.chapter,br.verse],[mode,'rom',c,v]);
  assert.equal(await nav('rom',14,24,14,26,{c,v:v+2}),false);
  assert.deepEqual([br.chapter,br.verse],[c,v]);
 }
 br.mode='cass';
 assert.equal(await nav('2cor',11,32,11,32,{c:11,v:33}),true);
 assert.equal(br.verse,33);
 assert.equal(await can('acts',24,1,24,9,{c:24,v:2}),false);
 assert.equal(await nav('acts',24,1,24,9,{c:24,v:2}),false);
 br.mode='rbo';
 assert.equal(await nav('gen',18,3,18,3,{c:18,v:3}),true);
 assert.equal(br.verse,2);
});
