const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(process.env.VAHE_SOURCE||path.join(__dirname,'..')),dataRoot=path.resolve(process.env.VAHE_DATA_ROOT||root);
const src=process.env.VAHE_BASELINE==='1'?require('node:child_process').execFileSync('git',['show','HEAD:js/reader.js'],{cwd:dataRoot,encoding:'utf8'}):fs.readFileSync(path.join(root,'js/reader.js'),'utf8');
const start=src.includes('let favoriteGoIntent')?'let favoriteGoIntent':"document.addEventListener('click',e=>{const box=e.target.closest&&e.target.closest('#hlist')";
const code=src.slice(src.indexOf(start),src.indexOf("document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#bHeart'))",src.indexOf(start)));
const later=()=>new Promise(setImmediate);
function fx(){
 let click,changed=()=>{},release,opening=true,valid=true;const gate=new Promise(r=>release=r),seen=[];
 const likes=[{mode:'cass',b:'jn',c:3,v:16},{mode:'cass',b:'mt',c:5,v:9}];
 const br={book:'mt',chapter:1,mode:'cass'},closed=()=>{const old=opening;opening=false;if(old)changed([{oldValue:'open'}])};
 const panel={classList:{contains:()=>opening,remove:closed}};
 const st={document:{addEventListener:(t,f)=>click=f},MutationObserver:class{constructor(f){changed=f}observe(){}},q:()=>panel,
  likes,br,renderId:1,favoriteRows:x=>[x],noRef:()=>'not available',sameLike:(x,y)=>x.mode===y.mode&&x.b===y.b&&x.c===y.c&&x.v===y.v,
  readLocalRef:()=>valid,loadBook:(_,b)=>b==='jn'?gate:Promise.resolve(),window:{__readerNav:async(b,c,v)=>{seen.push([b,c,v]);Object.assign(br,{book:b,chapter:c});st.renderId++;return true}}};
 vm.runInNewContext(code,st);
 const tap=i=>{const row={dataset:{i},querySelector:()=>({})};click({target:{closest:s=>s==='#hlist'?{}:s==='.hv-go'?row:null}})};
 return {st,likes,seen,tap,release,closed,isOpen:()=>opening,reopen:()=>{opening=true;changed([{oldValue:''}])},unavailable:()=>valid=false};
}
test('latest favorite wins while the older book is loading',async()=>{
 const f=fx();f.tap(0);f.tap(1);await later();assert.deepEqual(f.seen,[['mt',5,9]]);assert.equal(f.isOpen(),false);f.release();await later();assert.deepEqual(f.seen,[['mt',5,9]]);
});
test('dismissal cancels the outstanding favorite even after reopening the panel',async()=>{
 for(const reopen of [false,true]){const f=fx();f.tap(0);f.closed();if(reopen)f.reopen();f.release();await later();assert.deepEqual(f.seen,[]);}
});
test('manual chapter navigation or external removal of the favorite invalidates pending work',async()=>{
 for(const reason of ['chapter','deleted','translation']){const f=fx();f.tap(0);if(reason==='chapter'){f.st.renderId++;f.st.br.chapter=2;}else if(reason==='deleted')f.likes.shift();else f.st.br.mode='syn';f.release();await later();assert.deepEqual(f.seen,[],reason);}
});
test('legitimate slow or cached choice still opens precisely once and closes the panel',async()=>{
 for(const i of [0,1]){const f=fx();f.tap(i);f.release();await later();assert.deepEqual(f.seen,[i===0?['jn',3,16]:['mt',5,9]]);assert.equal(f.isOpen(),false);}
});
test('failure or unavailable text leaves the current chapter and panel unchanged',async()=>{
 const f=fx();f.unavailable();f.tap(0);f.release();await later();assert.deepEqual(f.seen,[]);assert.equal(f.isOpen(),true);
});
