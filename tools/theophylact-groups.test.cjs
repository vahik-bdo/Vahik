const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');
const core = require('../js/audio-v2-core');
const data = path.resolve(process.env.AUDIO_V2_DIR || path.join(__dirname,'../audio-v2'));
const overlay = process.env.AUDIO_V2_OVERLAY;
function read(file) {
 const candidate = overlay && path.join(overlay,file);
 const target = candidate && fs.existsSync(candidate) ? candidate : path.join(data,file);
 return JSON.parse(fs.readFileSync(target,'utf8'));
}
test('Verse entries identify a revision of a queued chapter part',()=>{
 const groups=read('theophylact-groups.json');
 const index=read('manifest.json');
 let entries=0;
 for(const [id,chapters] of Object.entries(groups)){
  assert.equal(index.works.find(w=>w.id===id)?.collectionKey,'theophylact');
  const {work,files}=read('works/'+id+'.json');
  const tl=core.timeline(work,files);
  for(const [chapter,verses] of Object.entries(chapters)){
   const descriptor=work.chapters.find(c=>c.number===Number(chapter));
   assert.ok(descriptor);
   const chapterFileIds=new Set(descriptor.links.flatMap(link=>work.units[link.unitId]?.spans?.map(s=>s.fileId)||[]));
   let previous=-1;
   for(const [verse,[fileId,seconds,revision]] of Object.entries(verses)){
    assert.ok(Number(verse)>0);
    assert.ok(chapterFileIds.has(fileId));
    assert.equal(files[fileId].revision.id,revision);
    const pos=tl.global(fileId,seconds);
    assert.ok(pos);
    assert.ok(pos.localSec<tl.spans[pos.queueIndex].endSec);
    assert.ok(pos.globalSec>=previous);
    previous=pos.globalSec;
    entries++;
   }
  }
 }
 assert.ok(entries>0);
 const luke=index.works.find(w=>w.collectionKey==='theophylact'&&w.bookKey==='lk');
 const blocks=groups[luke.id]['1'];
 for(const verse of [32,33])assert.deepEqual(blocks['31'],blocks[verse]);
});

// Test production group-button binding with actual catalogue/text metadata and a deterministic DOM.
const vm=require('node:vm');
global.audioV2Core=core;const ranges=require('../js/audio-premium-ranges');
const sourceRoot=path.resolve(__dirname,'..');
const librarySource=fs.readFileSync(path.join(sourceRoot,'js/audio-library-v2.js'),'utf8');
const groupSource=librarySource.slice(librarySource.indexOf(' async function verseGroups('),librarySource.indexOf(' function commentary(body,'));
const readerSource=fs.readFileSync(path.join(sourceRoot,'js/reader.js'),'utf8');
const john=read('manifest.json').works.find(w=>w.collectionKey==='theophylact'&&w.bookKey==='jn');
const johnGroups=read('theophylact-groups.json')[john.id];
const written=JSON.parse(fs.readFileSync(path.join(sourceRoot,'data/comm/jn.json'),'utf8')).c;
const audit=JSON.parse(readerSource.slice(readerSource.indexOf('const REF_AUDIT=')+'const REF_AUDIT='.length,readerSource.indexOf('const REF_MAP=')).trim().replace(/;\s*$/,''));
async function bindGroups(sectionSpecs,chapter=20,selected=null,mutate=null){
 const detail=read('works/'+john.id+'.json');detail.tl=core.timeline(detail.work,detail.files);
 if(mutate)mutate(detail);
 const buttons=[],calls=[];
 const sections=sectionSpecs.map(spec=>{
  let button;
  const section={...spec,isConnected:true,dataset:spec.dataset,
   querySelector:sel=>sel==='.com-vn'?{after:x=>{button=x;buttons.push({section,button:x})}}:sel==='.com-group-listen'?button:null,
   append:x=>{button=x;buttons.push({section,button:x})}};
  return section;
 });
 const body={querySelectorAll:()=>sections,contains:()=>true,querySelector:()=>({})};
 const env={audioCatalogV2:{find:async()=>john,groups:async()=>({[john.id]:johnGroups}),get:async()=>detail},
  audioV2Core:core,audioPremiumRanges:ranges,btn:(_,__,handler)=>({classList:{add(){}},handler}),listenIcon(){},
  request:0,previewOpen:false,fold(){},labels(){},player:{select:(...args)=>calls.push(args)}};
 const run=vm.runInNewContext(groupSource+'\nverseGroups',env);
 await run(body,'jn',chapter,selected,written);
 return {buttons,calls};
}
test('chapter commentary buttons use canonical blocks even when RBO display verses collapse together',async()=>{
 assert.match(readerSource,/data-audio-chapter="\$\{c\}" data-audio-block="\$\{s\}"/);
 assert.deepEqual(audit.canonicalToLocal.rbo['jn.20.20'],['jn.20.21']);
 assert.deepEqual(audit.canonicalToLocal.rbo['jn.20.21']||['jn.20.21'],['jn.20.21']);
 assert.ok(written[20][20]&&written[20][21]);
 const h=await bindGroups([
  {dataset:{v:'21',audioChapter:'20',audioBlock:'20'}},
  {dataset:{v:'21',audioChapter:'20',audioBlock:'21'}}
 ]);
 assert.equal(h.buttons.length,2);
 for(const {button} of h.buttons)button.handler();
 assert.equal(h.calls[0][1].localSec,johnGroups[20][20][1]);assert.equal(h.calls[1][1].localSec,johnGroups[20][21][1]);
 assert.notEqual(h.calls[0][1].localSec,h.calls[1][1].localSec);
 assert.equal(h.calls[0][2].context.chapter,20);
});
test('identity mapping, single commentary block and canonical chapter scope are preserved',async()=>{
 const h=await bindGroups([{dataset:{v:'20',audioChapter:'20',audioBlock:'20'}}]);
 assert.equal(h.buttons.length,1);h.buttons[0].button.handler();assert.equal(h.calls[0][1].localSec,johnGroups[20][20][1]);
 const s=await bindGroups([{dataset:{}}],20,20);
 assert.equal(s.buttons.length,1);s.buttons[0].button.handler();assert.equal(s.calls[0][1].localSec,johnGroups[20][20][1]);
 const k=Object.keys(johnGroups[21])[0];const other=await bindGroups([{dataset:{v:k,audioChapter:'21',audioBlock:k}}],20);
 assert.equal(other.buttons.length,1);other.buttons[0].button.handler();assert.equal(other.calls[0][2].context.chapter,21);
 assert.equal(other.calls[0][1].localSec,johnGroups[21][k][1]);
});
test('chapter commentary never guesses canonical identity from a local verse or uses stale revisions',async()=>{
 const h=await bindGroups([{dataset:{v:'21'}},{dataset:{v:'21',audioChapter:'20',audioBlock:'NaN'}}]);
 assert.equal(h.buttons.length,0);
 const stale=await bindGroups([{dataset:{v:'21',audioChapter:'20',audioBlock:'20'}}],20,null,d=>{d.files[johnGroups[20][20][0]].revision.id='stale'});
 assert.equal(stale.buttons.length,0);
});
