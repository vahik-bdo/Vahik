'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const core=global.audioV2Core=require('../js/audio-v2-core');
const ranges=require('../js/audio-premium-ranges'),fade=require('../js/audio-virtual-fades');
const root=path.join(__dirname,'..'),json=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const manifest=json('audio-v2/manifest.json'),groups=json('audio-v2/theophylact-groups.json');
function detail(book){
 const item=manifest.works.find(w=>w.collectionKey==='theophylact'&&w.bookKey===book);
 const d=json('audio-v2/works/'+item.id+'.json');d.tl=core.timeline(d.work,d.files);
 for(const f of Object.values(d.files))f.url='https://media.invalid/'+f.id;
 return d;
}
function attach(d){assert(ranges.setGroupCues(d,groups[d.work.id],json('data/comm/'+d.work.bookKey+'.json').c));return d}
function at(d,chapter,block){return ranges.groupProjection(d,chapter).byBlock.get(block)}
test('all existing exact published rows and unique reconstructed cue boundaries retain labels',()=>{
 let checked=0,distinct=0;
 for(const [id,chapters] of Object.entries(groups)){
  const item=manifest.works.find(w=>w.id===id),d=attach(detail(item.bookKey));
  for(const [chapter,blocks] of Object.entries(chapters)){
   const unique=new Set();
   for(const [block,[fileId,seconds,revisionId]] of Object.entries(blocks)){
    const cue=at(d,Number(chapter),Number(block));
    assert(cue, item.bookKey+':'+chapter+':'+block);
    assert.equal(cue.fileId,fileId);assert.equal(cue.position.localSec,seconds);assert.equal(cue.revisionId,revisionId);
    const direct=ranges.groupCueAt(d,cue.position,null);
    assert.equal(direct?.id,cue.id,item.bookKey+':'+chapter+':'+block+' direct');
    assert.equal(direct?.chapter,Number(chapter));
    if(!unique.has(cue.id)){
     unique.add(cue.id);distinct++;
     const reconstructed=d.tl.at(cue.at),active=ranges.groupCueAt(d,reconstructed,null);
     assert.equal(active?.id,cue.id,item.bookKey+':'+chapter+':'+block+' reconstructed');
     assert.equal(active?.chapter,Number(chapter));
     assert.equal(active?.fileId,fileId);
    }
    checked++;
   }
  }
 }
 assert.equal(checked,Object.values(groups).flatMap(Object.values).reduce((n,b)=>n+Object.keys(b).length,0));
 assert.equal(distinct,Object.values(groups).flatMap(Object.values).reduce((n,b)=>n+new Set(Object.values(b).map(r=>JSON.stringify(r))).size,0));
 console.log('exact direct rows',checked,'distinct reconstructed boundaries',distinct);
});
test('real Luke chapter play, chapter crossing, previous and seek derive cues without selection context',()=>{
 const d=attach(detail('lk')),p1=at(d,1,1).position,p2=at(d,2,1).position;
 const c1={chapter:1},c2=ranges.follow(d,p1,p2,c1);
 assert.equal(ranges.groupCueAt(d,p1,null).chapter,1);
 assert.equal(c2.chapter,2);assert.equal(c2.verseCues,undefined);
 assert.equal(ranges.groupCueAt(d,p2,c2).chapter,2);
 const back=ranges.follow(d,p2,p1,c2);
 assert.equal(ranges.groupCueAt(d,p1,back).chapter,1);
 const step=ranges.step(d,p2,c2,-1);
 assert.equal(step.context.chapter,1);assert.equal(ranges.groupCueAt(d,p1,step.context).chapter,1);
 assert.equal(ranges.groupCueAt(d,d.tl.at(d.tl.total),null),null);
});
function synthetic(){
 const mk=(id,duration,map)=>({id,url:'https://media.invalid/'+id,available:true,publicationApproved:true,
  revision:{id:'rev-'+id,sha256:id,mimeType:'audio/webm; codecs=opus',durationSec:duration,timeMap:map}});
 const files={a:mk('a',60,[{readyStartSec:0,readyEndSec:25},{readyStartSec:30,readyEndSec:55}]),b:mk('b',30,[{readyStartSec:0,readyEndSec:30}])};
 const s=(fileId,startSec,endSec)=>({fileId,startSec,endSec});
 const unit=(id,spans)=>({id,role:'commentary_chapter',status:'available',spans});
 const link=(n,id)=>({chapterId:'ch'+n,number:n,status:'available',preferredLinkIndex:0,links:[{access:'unit_start',unitId:id}]});
 const work={id:'test',collectionKey:'theophylact',title:'Test',anchors:{},units:{u1:unit('u1',[s('a',0,30)]),u2:unit('u2',[s('a',30,60),s('b',0,30)])},
  order:['u1','u2'],chapters:[link(1,'u1'),link(2,'u2')],queue:[s('a',0,60),s('b',0,30)]};
 const d={revisionId:'catalog-r',work,files};d.tl=core.timeline(work,files);
 const rows={1:{1:['a',10,'rev-a'],2:['a',20,'rev-a']},2:{1:['a',35,'rev-a'],2:['a',39,'obsolete'],3:['a',58,'rev-a']}};
 assert(ranges.setGroupCues(d,rows));return {d,rows};
}
test('same-file chapter boundary, missing first cue, known clock gap/tail and next part do not inherit prior cue',()=>{
 const {d}=synthetic(),cue=(t,ctx=null)=>ranges.groupCueAt(d,d.tl.at(t),ctx);
 assert.equal(cue(9),null);assert.equal(cue(10).chapter,1);assert.equal(cue(19.99).blocks[0],1);assert.equal(cue(20).blocks[0],2);
 assert.equal(cue(25),null);assert.equal(cue(30,{chapter:1}),null);assert.equal(cue(34),null);
 assert.equal(cue(35,{chapter:1}).chapter,2);assert.equal(cue(40).blocks[0],1,'last verified start, not invalid cue');
 assert.equal(ranges.groupProjection(d,2).byBlock.has(2),false);assert.equal(ranges.groupProjection(d,2).byBlock.has(3),false);
 assert.equal(cue(55),null);assert.equal(cue(58),null);assert.equal(cue(60),null);assert.equal(cue(75),null);assert.equal(cue(90),null);
 assert.equal(cue(19,{chapter:2}).chapter,1);
});
test('missing group sidecar, wrong file/revision/catalog, extras and uncertain chapter fail closed',()=>{
 const {d,rows}=synthetic();assert(ranges.groupCueAt(d,d.tl.at(15)));
 const a=d.files.a;a.revision.id='different';assert.equal(ranges.groupCueAt(d,d.tl.at(15)),null);a.revision.id='rev-a';
 d.revisionId='changed';assert.equal(ranges.groupCueAt(d,d.tl.at(15)),null);
 assert(ranges.setGroupCues(d,{}));assert.equal(ranges.groupCueAt(d,d.tl.at(15)),null);
 assert(ranges.setGroupCues(d,{1:{1:['b',10,'rev-b']}}));assert.equal(ranges.groupProjection(d,1).byBlock.size,0);
 assert(ranges.setGroupCues(d,rows));const p=d.tl.at(15);assert.equal(ranges.groupCueAt(d,{...p,fileId:'b'}),null);
 assert.equal(ranges.groupCueAt(d,{...p,globalSec:p.globalSec+4}),null);
 assert.equal(ranges.setGroupCues({...d,extra:true},rows),false);
 const fresh=synthetic().d;fresh.work.chapters[0].links[0].fallbackReason='unknown';
 // New detail identity keeps cached navigation from masking the metadata change.
 const uncertain={...fresh};ranges.setGroupCues(uncertain,rows);
 assert.equal(ranges.groupCueAt(uncertain,uncertain.tl.at(15),{chapter:1,fallback:true}),null);
});
function playerHarness(storage=new Map()){
 const media=[];
 class Audio extends EventTarget{
  constructor(){super();Object.assign(this,{paused:true,currentTime:0,currentSrc:'',volume:1,readyState:0});media.push(this)}
  setAttribute(){} removeAttribute(){this.src=''} canPlayType(){return 'probably'}
  load(){this.currentSrc=this.src;this.error=null;this.ended=false;this.currentTime=0;this.readyState=0;this.paused=true}
  play(){this.paused=false;return new Promise(()=>{})} pause(){this.paused=true}
  emit(name){this.dispatchEvent(new Event(name))}
  metadata(duration){this.duration=duration;this.readyState=4;this.emit('loadedmetadata')}
  start(){this.paused=false;this.emit('playing')}
  tick(t){this.currentTime=t;this.emit('timeupdate')}
 }
 const win=new EventTarget(),doc=new EventTarget(),env=vm.createContext({Audio,Event,document:doc,window:win,navigator:{connection:{saveData:true}},location:{href:'https://vahe.test/'},URL,performance,requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout,clearTimeout,AbortSignal,fetch:async()=>({status:404}),localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},audioV2Core:core,audioVirtualFades:fade});
 for(const n of ['audio-progress','audio-player-v2'])vm.runInContext(fs.readFileSync(path.join(root,'js/'+n+'.js'),'utf8'),env);
 const api=vm.runInContext('createAudioPlayerV2',env)(()=>{},ranges),progress=vm.runInContext('audioProgress',env);
 return {api,a:media[0],progress,storage};
}
test('real player derives labels after same-file crossing, seeks and reload/resume without mutable cue array',()=>{
 const {d}=synthetic(),h=playerHarness();
 h.api.select(d,d.tl.at(10),{context:{chapter:1}});h.a.metadata(60);h.a.start();
 h.a.tick(34);let s=h.api.snapshot();assert.equal(s.context.chapter,2);assert.equal(ranges.groupCueAt(d,s.p,s.context),null);
 h.a.tick(35);s=h.api.snapshot();assert.equal(ranges.groupCueAt(d,s.p,s.context).chapter,2);
 h.api.seek(20);s=h.api.snapshot();assert.equal(ranges.groupCueAt(d,s.p,s.context).chapter,1);
 h.api.pause();const fresh=synthetic().d,reloaded=playerHarness(h.storage),resume=reloaded.progress.resolve(fresh);
 assert(resume);reloaded.api.select(fresh,resume,{auto:false,checkpoint:false});s=reloaded.api.snapshot();
 assert.equal(s.context,null);assert.equal(ranges.groupCueAt(fresh,s.p,s.context).chapter,1);
});
const turn=()=>new Promise(resolve=>setImmediate(resolve));
test('nonblocking optional metadata loader deduplicates, does not render stale active work, and retries on later chapter',async()=>{
 const src=fs.readFileSync(path.join(root,'js/audio-library-v2.js'),'utf8');
 const fragment=src.slice(src.indexOf(' const groupCueLoads='),src.indexOf(' function renderPlayer(s)'));
 const a=detail('lk'),b=detail('jn'),c=detail('mt');let current={d:a},loads=[],renders=[];
 const env={request:0,audioPremiumRanges:ranges,audioCatalogV2:{groups:()=>new Promise((resolve,reject)=>loads.push({resolve,reject}))},player:{snapshot:()=>current},hasPlayerView:()=>true,renderPlayer:s=>renders.push(s.d)};
 const ensure=vm.runInNewContext(fragment+'\nensureGroupCues',env),v={chapter:{chapter:1}};
 ensure({d:a},v);ensure({d:a},v);assert.equal(loads.length,1);current={d:b};loads[0].resolve(groups);await turn();
 assert(ranges.hasGroupCues(a));assert.deepEqual(renders,[]);
 ensure({d:b},v);loads[1].resolve(groups);await turn();assert.deepEqual(renders,[b]);
 current={d:c};ensure({d:c},v);loads[2].reject(Error('offline'));await turn();
 ensure({d:c},v);assert.equal(loads.length,3);assert.equal(ranges.hasGroupCues(c),false);
 ensure({d:c},{chapter:{chapter:2}});assert.equal(loads.length,4);loads[3].resolve({});await turn();
 assert(ranges.hasGroupCues(c));assert.equal(ranges.groupCueAt(c,c.tl.at(0)),null);
});
test('actual floating queue-start underflow is normalized only from exact global geometry',()=>{
 const d=attach(detail('mt')),cue=at(d,3,1),p=d.tl.at(cue.at),span=d.tl.spans[p.queueIndex];
 assert(p.localSec<span.startSec&&span.startSec-p.localSec<=1e-7,'fixture exercises actual start precision underflow');
 assert.equal(ranges.groupCueAt(d,p)?.id,cue.id);
 assert.equal(ranges.groupCueAt(d,{...p,localSec:span.startSec-2e-7}),null);
 assert.equal(ranges.groupCueAt(d,{...p,globalSec:span.globalStart-1e-7}),null);
 assert.equal(ranges.groupCueAt(d,{...p,globalSec:span.globalEnd}),null);
 assert.equal(ranges.groupCueAt(d,{...p,localSec:span.endSec+1e-12}),null);
});
test('actual partial Mt1 keeps exactly its linked group starts but never makes full chapter clock or fills missing blocks',()=>{
 const d=attach(detail('mt')),desc=d.work.chapters.find(c=>c.number===1),proj=ranges.groupProjection(d,1);
 assert.equal(desc.status,'partial');assert(proj.cues.length===13);
 assert.equal(ranges.get(d).chapters.find(c=>c.chapter===1).exact,false);
 for(const cue of proj.cues){
  assert.equal(ranges.groupCueAt(d,cue.position)?.id,cue.id);
  assert.equal(ranges.groupCueAt(d,d.tl.at(cue.at))?.id,cue.id);
  assert.equal(ranges.chapterProgress(d,cue.position,null),null);
 }
 for(const n of [18,19,20])assert.equal(proj.byBlock.has(n),false);
 const rows=structuredClone(groups[d.work.id]);for(const n of [18,19,20])rows[1][n]=rows[1][17];
 ranges.setGroupCues(d,rows);
 for(const n of [18,19,20])assert.equal(ranges.groupProjection(d,1).byBlock.has(n),false);
 const start=at(d,1,1).position;assert.equal(ranges.groupCueAt(d,start,{chapter:1,fallback:true}),null);
 // Duplicated partial ownership makes the otherwise exact file/queue clock ambiguous.
 const other=detail('mt'),original=other.work.chapters.find(c=>c.number===1);
 other.work.chapters.push({...original,number:99,chapterId:'ambiguous'});
 ranges.setGroupCues(other,groups[other.work.id]);
 assert.equal(ranges.groupCueAt(other,at(other,1,1).position),null);
 // A changed file revision or wrong physical queue occurrence invalidates partial labels too.
 const changed=attach(detail('mt')),bad=at(changed,1,17);
 changed.files[bad.fileId].revision.id='wrong';
 assert.equal(ranges.groupCueAt(changed,bad.position),null);
 assert.equal(ranges.groupCueAt(d,{...start,queueIndex:start.queueIndex+1}),null);
});
