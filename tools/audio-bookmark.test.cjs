'use strict';
// Run the real player and progress store with deterministic media events.
const {test}=require('node:test');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const core=require('../js/audio-v2-core.js');
function setup(storage=new Map()){
 const media=[];
 class Audio extends EventTarget{
  constructor(){super();Object.assign(this,{paused:true,currentTime:0,currentSrc:'',volume:1,readyState:0});media.push(this)}
  setAttribute(){} removeAttribute(){this.src=''} canPlayType(){return 'probably'}
  load(){this.currentSrc=this.src;this.error=null;this.ended=false;this.currentTime=0;this.readyState=0;this.paused=true}
  play(){this.paused=false;return new Promise(()=>{})} pause(){this.paused=true}
  emit(name){this.dispatchEvent(new Event(name))}
  metadata(duration=60){this.duration=duration;this.readyState=4;this.emit('loadedmetadata')}
  start(){this.paused=false;this.emit('playing')}
  tick(t){this.currentTime=t;this.emit('timeupdate')}
 }
 const win=new EventTarget(),doc=new EventTarget(),env=vm.createContext({Audio,Event,document:doc,window:win,navigator:{connection:{saveData:true}},location:{href:'https://vahe.test/'},URL,performance,requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout,clearTimeout,AbortSignal,
  fetch:async()=>({status:404}),localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},audioV2Core:core,audioVirtualFades:{spanHasVirtual:()=>false}});
 const run=s=>vm.runInContext(s,env);
 for(const n of ['audio-progress','audio-player-v2'])run(fs.readFileSync(path.join(__dirname,'../js/'+n+'.js'),'utf8'));
 const nav={get:()=>({chapterBoundaries:[]}),follow:(_d,_p,_q,c)=>c};
 const api=run('createAudioPlayerV2')(()=>{},nav),work={id:'john',title:'John',queue:['ch3','ch4'].map(fileId=>({fileId,startSec:0,endSec:60}))},files={};
 for(const id of ['ch3','ch4'])files[id]={id,url:'https://media.test/'+id,revision:{id:'v-'+id,sha256:id,mimeType:'audio/wav',durationSec:60}};
 const d={work,files,tl:core.timeline(work,files)},a=media[0],progress=run('audioProgress');
 const read=()=>JSON.parse(storage.get('vahe-listening-v2')||'{}');
 const select=(time,opts)=>api.select(d,d.tl.at(time),opts);
 const heard=()=>{select(0);a.metadata();a.start();a.tick(23);api.pause()};
 const flush=()=>win.dispatchEvent(new Event('pagehide'));
 return {api,a,storage,progress,d,read,select,heard,flush};
}
const turn=()=>new Promise(resolve=>setImmediate(resolve));
for(const reason of ['404','duration mismatch'])test(reason+': rejected file cannot replace Resume, recent listening or previous position',async()=>{
 const h=setup();h.heard();
 for(let i=0;i<2;i++){
  if(i===0)h.select(60);else h.api.toggle(true);
  if(reason==='404'){h.a.error={code:4};h.a.emit('error');await turn()}
  else h.a.metadata(17);
  assert.equal(h.api.snapshot().status,reason==='404'?'remoteMissing':'durationMismatch');
  h.api.seek(64);h.api.pause();h.flush();
  const v=h.read();assert.equal(v.last,'john');assert.equal(v.works.john.fileId,'ch3');assert.equal(v.works.john.position,23);
  assert.equal(v.recent.length,1);assert.equal(v.recent[0].fileId,'ch3');assert.ok(v.history.every(x=>x.fileId==='ch3'));
 }
 const restored=setup(h.storage);assert.equal(restored.progress.resolve(restored.d).localSec,23);
 h.select(60);h.a.metadata();h.flush();assert.equal(h.read().works.john.fileId,'ch3');
 h.a.start();assert.equal(h.read().works.john.fileId,'ch4');assert.equal(h.read().recent[0].fileId,'ch4');
});
test('automatic handoff keeps the last playable instant of the previous file until the next starts',async()=>{
 const h=setup();h.select(0);h.a.metadata();h.a.start();h.a.tick(56);h.a.ended=true;h.a.currentTime=60;h.a.emit('ended');
 h.a.error={code:4};h.a.emit('error');await turn();h.flush();
 let v=h.read().works.john;assert.equal(v.fileId,'ch3');assert.ok(v.position>59.98&&v.position<=60);
 assert.equal(h.d.tl.at(v.globalSec).fileId,'ch3');
 h.api.toggle(true);h.a.metadata();h.a.start();v=h.read().works.john;assert.equal(v.fileId,'ch4');assert.equal(v.position,0);
});
test('a confirmed paused recording still saves a deliberate same-file seek and its checkpoint',()=>{
 const h=setup();h.heard();h.api.seek(11);h.flush();
 assert.equal(h.read().works.john.position,11);assert.equal(h.read().history[0].position,23);
});
test('same-file explicit Listen must also start before it replaces Resume',()=>{
 const h=setup();h.heard();h.select(41);h.api.pause();h.flush();
 assert.equal(h.read().works.john.position,23);h.api.toggle(true);h.a.start();assert.equal(h.read().works.john.position,41);
});
test('metadata alone and a dismissed silent preview never create listening progress',()=>{
 const h=setup();h.select(60,{preview:true,auto:false});h.a.metadata();h.flush();h.api.pause();
 assert.deepEqual(h.read(),{});h.api.toggle(true);h.a.start();assert.equal(h.read().works.john.fileId,'ch4');
});
