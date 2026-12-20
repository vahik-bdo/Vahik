const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const fade=require('../js/audio-virtual-fades.js'),core=global.audioV2Core=require('../js/audio-v2-core.js'),ranges=require('../js/audio-premium-ranges.js');
const root=path.join(__dirname,'../audio-v2');
const json=n=>JSON.parse(fs.readFileSync(path.join(root,n),'utf8'));
const manifest=json('manifest.json');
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
 assert.equal(counts.synodal,77);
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
 const d=detail(manifest.works.find(x=>x.collectionKey==='synodal'&&x.bookKey==='jn')),rs=ranges.get(d),span=d.tl.spans[0],file=d.files[span.fileId],r=file.revision,at=Math.round(rs.chapterBoundaries[1].start*1000);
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
 for(const f of fs.readdirSync(dir)){const m=json('fades/'+f),item=manifest.works.find(x=>x.id===m.workId);assert(item);const d=detail(item),r=ranges.get(d);
  fade.attach(d,{...m,catalogRevision:'stale'});assert.equal(d.speechFades,undefined,'must not attach wrong catalog revision');
  {
   fade.attach(d,m);assert(d.speechFades);
   for(const [id,rec] of Object.entries(d.speechFades.files)){records++;assert.equal(d.files[id].cacheVersion,rec.sha256);
    for(const w of rec.windows){paired++;assert.equal(w.reviewed,false);assert(w.machineEvidence.guardMs>=250);assert(w.beforeMs>=w.machineEvidence.priorSpeechEndMs+w.machineEvidence.guardMs);assert(w.afterMs<=w.machineEvidence.nextSpeechStartMs-w.machineEvidence.guardMs)}
   }
   for(const span of d.tl.spans)matches+=fade.windows(d,r,span).length;
  }
 }
 assert.equal(paired,1178);assert.equal(records,90);console.log('validated paired windows',paired,'usable span matches',matches,'exact files',records);assert(matches>=1100);
});
