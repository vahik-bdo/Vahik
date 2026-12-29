const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const fade=require('../js/audio-virtual-fades.js'),core=global.audioV2Core=require('../js/audio-v2-core.js'),ranges=require('../js/audio-premium-ranges.js');
const root=path.join(__dirname,'../audio-v2');
const json=n=>JSON.parse(fs.readFileSync(path.join(root,n),'utf8'));
const manifest=json('manifest.json');
const vm=require('node:vm'),crypto=require('node:crypto');
const source=n=>fs.readFileSync(path.join(__dirname,'../js',n),'utf8');
const sha256=data=>crypto.createHash('sha256').update(data).digest('hex');
const liveCoverage=()=>new Set(vm.runInNewContext(source('audio-fade-coverage.js')+'\nArray.from(audioFadeCoverage)'));
const fadeFileNames=()=>fs.readdirSync(path.join(root,'fades')).filter(f=>f.endsWith('.json'));
const detail=w=>{const d=json('works/'+w.id+'.json');d.tl=core.timeline(d.work,d.files);return d};
test('every unreviewed anchor chapter keeps gain full across voice, at all playback rates',()=>{
 const counts={}; for(const item of manifest.works){
  const d=detail(item),rs=ranges.get(d);
  for(const span of d.tl.spans){
   if(!fade.spanHasVirtual(rs,span))continue;
   counts[d.work.collectionKey]=(counts[d.work.collectionKey]||0)+1;
   assert.deepEqual(fade.windows(d,rs,span),[]);
   for(const rate of [.75,1,1.25,1.5,1.75,2]){
    const p=fade.plan([],span.globalStart,span.globalEnd,rate);
    assert(p.every(([,g])=>g===1));
   }
  }
 }
 assert.equal(counts.synodal,undefined); // physical mastered chapters are not old virtual spans
 assert(counts.chrysostom>0&&counts['andrew-caesarea']>0);
 assert.equal(counts.rbo,undefined);assert.equal(counts.cassian,undefined);assert.equal(counts.theophylact,undefined);
 console.log('virtual audio spans',counts)
});
test('reviewed window stays strictly within speech-free recording interval at 0.75–2×',()=>{
 const z=[{before:9.4,at:10,after:10.4}];
 for(const rate of [.75,1,2]){
  const p=fade.plan(z,8,12,rate);
  assert.deepEqual(p.map(([t,g])=>[Math.round((8+t*rate)*1000),g]),[[8000,1],[9400,1],[10000,0],[10400,1],[12000,1]]);
  assert.equal(fade.gainAt(z,8.5),1);assert.equal(fade.gainAt(z,10.5),1);
  assert.equal(fade.gainAt(z,10),0);assert.equal(fade.plan(z,10,12,rate)[0][1],0)
 }
});
test('reviewed metadata cannot apply to another revision, draft, hash or nonmatching marker',()=>{
 const d=detail(manifest.works.find(x=>x.collectionKey==='andrew-caesarea')),rs=ranges.get(d);
 const boundary=rs.chapterBoundaries.find(c=>c.exact&&c.position.access==='anchor'&&c.position.localSec>1&&d.tl.spans[c.position.queueIndex].endSec-c.position.localSec>1);
 assert.ok(boundary);
 const span=d.tl.spans[boundary.position.queueIndex],file=d.files[span.fileId],r=file.revision,at=Math.round(boundary.position.localSec*1000);
 const record={status:'ear-reviewed',fileRevision:r.id,sha256:r.sha256,windows:[{reviewed:true,beforeMs:at-350,atMs:at,afterMs:at+250}]};
 d.speechFades={schema:'vahe.speech-fades/1',catalogRevision:d.revisionId,workId:d.work.id,files:{[span.fileId]:record}};
 assert.deepEqual(fade.windows(d,rs,span),[],'no immutable cache id');
 file.cacheVersion=r.sha256;assert.equal(fade.windows(d,rs,span).length,1);
 record.status='machine-review';assert.deepEqual(fade.windows(d,rs,span),[]);record.status='ear-reviewed';
 record.windows[0].atMs+=1000;assert.deepEqual(fade.windows(d,rs,span),[]);record.windows[0].atMs-=1000;
 record.sha256='0'.repeat(64);assert.deepEqual(fade.windows(d,rs,span),[]);
});
test('explicit timer still soft-stops without creating ordinary chapter fades',()=>{
 const points=fade.plan([],10,40,2,{explicitStop:20});
 assert.deepEqual(points.map(([t,g])=>[Math.round(t*1000),g]),[[0,1],[4900,1],[5000,0]]);
});
test('complete machine-consensus sidecars match the active catalog, exact immutable revision, machine consensus',()=>{
 let paired=0,matches=0,records=0;const dir=path.join(root,'fades');
 const coverage=liveCoverage(),seen=new Set();
 for(const f of fadeFileNames()){const m=json('fades/'+f),item=manifest.works.find(x=>x.id===m.workId);assert(item);
  if(!coverage.has(m.workId))continue; // archived sidecars are validated by the separate inactive regression
  assert.equal(f,m.workId+'.json');seen.add(m.workId);const d=detail(item),r=ranges.get(d);
  fade.attach(d,{...m,catalogRevision:'stale'});assert.equal(d.speechFades,undefined,'must not attach wrong catalog revision');
  {
   fade.attach(d,m);assert(d.speechFades);
   for(const [id,rec] of Object.entries(d.speechFades.files)){records++;assert.equal(d.files[id].cacheVersion,rec.sha256);
    for(const w of rec.windows){paired++;assert.equal(w.reviewed,false);assert(w.machineEvidence.guardMs>=250);assert(w.beforeMs>=w.machineEvidence.priorSpeechEndMs+w.machineEvidence.guardMs);assert(w.afterMs<=w.machineEvidence.nextSpeechStartMs-w.machineEvidence.guardMs)}
   }
   for(const span of d.tl.spans)matches+=fade.windows(d,r,span).length;
  }
 }
 assert.deepEqual([...seen].sort(),[...coverage].sort(),'every live referenced sidecar is validated');
 assert.equal(paired,14);assert.equal(records,14);console.log('validated preserved Andrew paired windows',paired,'usable span matches',matches,'exact files',records);assert.equal(matches,14);
});

test('all 76 exact retired Synodal sidecars are preserved but inaccessible to runtime chapter fades',async()=>{
 const coverage=liveCoverage(),archived=[],ids=[],calls=[];
 const context={URL,AbortSignal,document:{baseURI:'https://vahe.app/'},fetch:async url=>{
  calls.push(url.pathname);const name=url.pathname.split('/').pop();
  return {ok:true,json:async()=>json('fades/'+name)};
 }};
 const runtime=vm.runInNewContext(source('audio-fade-coverage.js')+'\n'+source('audio-virtual-fades.js')+'\naudioVirtualFades',context);
 for(const f of fadeFileNames()){
  const raw=fs.readFileSync(path.join(root,'fades',f)),m=JSON.parse(raw);
  if(coverage.has(m.workId))continue;
  assert.equal(f,m.workId+'.json');
  const item=manifest.works.find(x=>x.id===m.workId);assert(item);
  assert.equal(item.collectionKey,'synodal');
  assert.equal(m.catalogRevision,'d5913f22-f3db-4482-9bbb-5d25906f6b5d');
  const d=detail(item),r=ranges.get(d);
  assert.notEqual(m.catalogRevision,d.revisionId);
  for(const id of Object.keys(m.files))assert.equal(d.files[id],undefined,'old whole-book file id must be absent');
  fade.attach(d,m);assert.equal(d.speechFades,undefined,'archived revision must not attach');
  for(const span of d.tl.spans){
   assert.equal(fade.spanHasVirtual(r,span),false);
   assert.deepEqual(fade.windows(d,r,span),[]);
   const file=d.files[span.fileId],master=file.mastering;
   assert(['synodal-rendered-tail-5s-2s-v1','synodal-rendered-owner-approved-short-tail-v1'].includes(master.profile));
   assert.equal(master.digitalSilenceSamples,2*master.masterSampleRateHz);
   assert.equal(master.sha256,file.revision.sha256);
  }
  archived.push(f+':'+sha256(raw));ids.push(m.workId);
  assert.equal(await runtime.fetchFor(m.workId),null,'runtime must not request archived sidecar');
 }
 assert.equal(archived.length,76);assert.equal(new Set(ids).size,76);
 assert.equal(sha256(archived.sort().join('\n')),'3ebb24daee7fbf00e33696fad680e732de4a54c90219c6e7828fb761b4245e18');
 assert.equal(calls.length,0,'no retired sidecar URL was requested');
 for(const id of coverage){const m=await runtime.fetchFor(id);assert.equal(m.workId,id);assert.equal(m.catalogRevision,manifest.revisionId);}
 assert.deepEqual(calls.sort(),[...coverage].sort().map(id=>'/audio-v2/fades/'+id+'.json'));
});
