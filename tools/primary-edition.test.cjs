/* Node behavioral tests; reads the actual reader and book files, with UI elements/network isolated. */
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(process.env.VAHE_SOURCE||path.join(__dirname,'..')),dataRoot=path.resolve(process.env.VAHE_DATA_ROOT||root);
const src=process.env.VAHE_BASELINE==='1'?require('node:child_process').execFileSync('git',['show','HEAD:js/reader.js'],{cwd:dataRoot,encoding:'utf8'}):fs.readFileSync(path.join(root,'js/reader.js'),'utf8');
const sl=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert.ok(i>=0&&j>i,a+' / '+b);return src.slice(i,j)};
const master={},files=vm.createContext({NTDATA:master,window:{NTDATA:master}});
for(const m of ['syn','cass','rbo','arar','nasb','elb'])for(const f of fs.readdirSync(path.join(dataRoot,'data',m)).filter(x=>x.endsWith('.js')))vm.runInContext(fs.readFileSync(path.join(dataRoot,'data',m,f),'utf8'),files);
const books=JSON.parse(src.match(/const BOOKS=(.*);\n/)[1]);
function fx(){
 const br={book:'phil',chapter:1,verse:16,mode:'cass'},dom={},held={},focus=[],NTBK={},data=Object.fromEntries(Object.entries(master).map(([m,b])=>[m,{...b}]));
 for(const [m,bs] of Object.entries(data))for(const b in bs)NTBK[m+'/'+b]=true;
 const node=k=>dom[k]??={textContent:'',innerHTML:'',offsetHeight:300,value:0,style:{removeProperty(){}},classList:{contains:()=>false},setAttribute(k,v){this[k]=v},getAttribute(k){return this[k]},removeAttribute(k){delete this[k]},replaceChildren(){this.innerHTML=''},append(){}};
 const rbody=()=>data[br.mode][br.book]?.[br.chapter]?.[br.verse||1]||'';
 const st={br,NTDATA:data,NTBK,BOOKS:books,window:{TrInfo:{label:()=>''}},navigator:{onLine:true},document:{createElement:()=>({})},BRBN:{ru:Object.fromEntries(books.map(b=>[b.k,b.k]))},q:node,qa:()=>[],
  bookReady:(m,b)=>!!NTBK[m+'/'+b],loadBible:(m,b)=>new Promise(r=>{(held[m+'/'+b]??=[]).push(r)}),COMBK:[],focusVerse:v=>{if(data[br.mode]?.[br.book]?.[br.chapter]?.[v]&&!NTBK[br.mode+'/'+br.book]?.err)focus.push([br.mode,br.book,br.chapter,v])},toTop(){},resetPlace(){},normalizeMode(){},buildBooks(){},fitTitle(){},esc:String,T:x=>x,modeLabel:x=>x,sourceLabel:x=>x,lang:()=>'ru',renderCass:rbody,renderRbo:rbody,renderSynodal:rbody,renderNasb:rbody,renderArar:rbody,renderElb:rbody,applyCmp(){},save(){},railSync(){},markLikes(){},mountPlace(){},showRetry:(c,f)=>{c.innerHTML='RETRY';c.retry=f},openSearch(){},openCommentary(){},closePop(){},audioLibrary:{chapter(){}},};
 const ctx=vm.createContext(st);const ev=s=>vm.runInContext(s,ctx);
 ev([sl('function bookAvailable','function save()'),sl('function buildChapters','function renderCass'),sl('function render(){','/* выбор книги'),
 sl(src.includes('let pendingPrimaryAnchor')?'let pendingPrimaryAnchor':'function wire(){','function focusVerse'),sl('/* Active translation bridge.','window.__markNotes='),"let renderId=0;wire();"].join('\n'));
 // buildChapters requires the select's dataset; this is never externally persisted.
 node('#brChapter').dataset={};
 const click=m=>node('#brModes').onclick({target:{closest:()=>({dataset:{mode:m}})}});
 const cold=(m,b)=>{delete data[m][b];delete NTBK[m+'/'+b]};
 const resolve=(m,b,success)=>{if(success){data[m][b]=master[m][b];NTBK[m+'/'+b]=true}else NTBK[m+'/'+b]={err:Date.now()};held[m+'/'+b].splice(0).forEach(r=>r());};
 return {br,ev,click,node,focus,cold,resolve,st,data};
}
test('Philippians 1:16–17 swaps in both directions, including correct words after the real mode handler',()=>{
 for(const [from,v,to,z] of [['cass',16,'syn',17],['cass',17,'syn',16],['syn',17,'cass',16],['syn',16,'cass',17]]){
  const f=fx();Object.assign(f.br,{mode:from,verse:v});f.click(to);assert.equal(f.br.verse,z);assert.equal(f.node('#brReader').innerHTML,master[to].phil[1][z]);assert.equal(f.focus.at(-1)[3],z);}
});
test('Romans doxology changes chapter in both directions, without changing book or words',()=>{
 for(const [m,c,v,to,c2,v2] of [['cass',16,26,'syn',14,25],['syn',14,25,'cass',16,26]]){
  const f=fx();Object.assign(f.br,{mode:m,book:'rom',chapter:c,verse:v});f.click(to);assert.deepEqual([f.br.book,f.br.chapter,f.br.verse],['rom',c2,v2]);assert.equal(f.node('#brReader').innerHTML,master[to].rom[c2][v2]);}
});
test('unambiguous, merged, unavailable and note-only addresses do not invent a target',()=>{
 const cases=[
  ['jn',3,16,'cass','syn',16],['mk',3,15,'syn','rbo',14],['mk',3,14,'rbo','syn',null],
  ['mt',21,28,'cass','syn',null],['mk',7,16,'cass','syn',null],['mk',7,16,'syn','cass',null],['jn',3,null,'cass','syn',null],
 ];
 for(const [b,c,v,m,to,w] of cases){const f=fx();Object.assign(f.br,{mode:m,book:b,chapter:c,verse:v});f.click(to);assert.equal(f.br.verse,w,[b,c,v,m,to]);assert.equal(f.br.chapter,c);if(w===null)assert.equal(f.focus.length,0);}
 const f=fx();Object.assign(f.br,{mode:'syn',book:'gen',chapter:42,verse:5});f.click('cass');assert.deepEqual([f.br.book,f.br.chapter,f.br.verse],['mt',1,null]);
});
test('cold target hides old words while loading, then focuses confirmed shifted verse; failure is retryable',async()=>{
 for(const fail of [false,true]){const f=fx();f.node('#brReader').innerHTML='old';f.cold('syn','phil');f.click('syn');assert.equal(f.node('#brReader').innerHTML,'');assert.equal(f.node('#brReader')['aria-busy'],'true');
  f.resolve('syn','phil',!fail);await new Promise(setImmediate);
  if(fail){assert.equal(f.node('#brReader').innerHTML,'RETRY');assert.equal(f.focus.length,0);f.node('#brReader').retry();f.resolve('syn','phil',true);await new Promise(setImmediate);}
  assert.deepEqual(f.focus.at(-1),['syn','phil',1,17]);assert.equal(f.node('#brReader').innerHTML,master.syn.phil[1][17]);}
});
test('newer navigation wins over late target; manual chapter switch clears stale selected verse',async()=>{
 const f=fx();f.cold('syn','phil');f.click('syn');f.node('#brChapter').onchange({target:{value:2}});f.resolve('syn','phil',true);
 // A simple coalesced loader: both .then callbacks must run; stale render IDs lose.
 await new Promise(setImmediate);assert.equal(f.br.chapter,2);assert.equal(f.br.verse,null);assert.equal(f.node('#brReader').innerHTML,master.syn.phil[2][1]);assert.equal(f.focus.length,0);
});
test('all available chapter transitions in both directions and terminal buttons across all six menus',()=>{
 let moves=0;
 for(const mode of ['syn','cass','rbo','arar','nasb','elb']){const f=fx();const seq=books.filter(b=>master[mode][b.k]).flatMap(b=>Object.keys(master[mode][b.k]).map(c=>[b.k,+c]));for(let i=0;i<seq.length;i++)for(const step of [-1,1]){
  Object.assign(f.br,{book:seq[i][0],chapter:seq[i][1],mode,verse:null});const next=seq[i+step];f.ev('syncChapterControls()');assert.equal(f.node(step<0?'#brPrev':'#brNext').disabled,!next);const ok=f.ev('stepChapter('+step+')');assert.equal(ok,!!next);
  if(next){assert.deepEqual([f.br.book,f.br.chapter],next);moves++;}
 } }assert.equal(moves,7168);
});

test('rapid primary changes preserve verified selection during a delayed intermediate load, without a stale return',async()=>{
 const f=fx();f.cold('syn','phil');f.click('syn');f.click('cass');assert.deepEqual([f.br.mode,f.br.chapter,f.br.verse],['cass',1,16]);f.resolve('syn','phil',true);await new Promise(setImmediate);assert.deepEqual([f.br.mode,f.br.chapter,f.br.verse],['cass',1,16]);assert.equal(f.node('#brReader').innerHTML,master.cass.phil[1][16]);
});
test('chapter selector clamps outside boundaries for the actual edition, including Psalm 151',()=>{
 const f=fx();for(const [m,c,want] of [['syn',999,151],['rbo',999,150],['rbo',0,1],['syn',-5,1]]){Object.assign(f.br,{mode:m,book:'ps',chapter:c,verse:null});f.ev('buildChapters()');assert.equal(f.br.chapter,want);}
});
test('reading mode: one tap or button tap does not exit; three taps exit, and Escape keeps the underlying mode under an open sheet',()=>{
 const callbacks={},active=new Set(),list={add:k=>active.add(k),remove:k=>active.delete(k),contains:k=>active.has(k)},timer={now:()=>10000};let sheet=false;
 const ctx=vm.createContext({Date:timer,document:{body:{classList:list},addEventListener:(e,f)=>(callbacks[e]??=[]).push(f)},navigator:{},getSelection:()=>null,q:()=>sheet?{}:null});
 // The independently lazy saints module follows this keyboard listener on newer builds.
 const end='e.preventDefault();zenOff();\n});',start=src.indexOf('let zenAt='),stop=src.indexOf(end,start);
 assert.ok(start>=0&&stop>start);vm.runInContext(src.slice(start,stop+end.length),ctx);
 const run=(type,event)=>callbacks[type].forEach(f=>f(event));
 let t=10000;timer.now=()=>t;const tap=button=>{t+=180;const e={clientX:45,clientY:55,pointerId:1,target:{closest:()=>button?{}:null}};run('pointerdown',e);run('pointerup',e)};
 vm.runInContext('zenOn()',ctx);t+=500;tap(false);assert.ok(active.has('zen'));tap(true);assert.ok(active.has('zen'));tap(false);tap(false);assert.ok(active.has('zen'));tap(false);assert.ok(!active.has('zen'));
 vm.runInContext('zenOn()',ctx);sheet=true;run('keydown',{key:'Escape',preventDefault(){},isComposing:false});assert.ok(active.has('zen'));sheet=false;run('keydown',{key:'Escape',preventDefault(){},isComposing:false});assert.ok(!active.has('zen'));
});
