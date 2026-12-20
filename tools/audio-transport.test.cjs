const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'../audio-v2');
const json=name=>JSON.parse(fs.readFileSync(path.join(root,name),'utf8'));
const core=global.audioV2Core=require('../js/audio-v2-core.js');
const ranges=require('../js/audio-premium-ranges.js');
const manifest=json('manifest.json');

function detail(item){
 const d=json('works/'+item.id+'.json');
 d.tl=core.timeline(d.work,d.files);
 return d;
}
function assertNeighbors(d,rows,key){
 for(const [i,current] of rows.entries()){
  for(const direction of [-1,1]){
   const context={[key]:key==='chapter'?current.chapter:current.id};
   const expected=rows[i+direction]?.position??null;
   const step=ranges.step(d,current.position,context,direction);
   assert.deepEqual(step?.position??null,expected);
   const view=ranges.view(d,current.position,false,context);
   assert.deepEqual(ranges.step(d,current.position,context,direction,view),step);
  }
 }
}

test('transport keeps both boundaries and all published neighbors inside each work',()=>{
 for(const item of manifest.works){
  const d=detail(item);
  const q=ranges.get(d);
  assertNeighbors(d,q.chapterQueue,'chapter');
  assertNeighbors(d,q.unitQueue,'unitId');
  for(const u of Object.values(d.work.units)){
   if(d.work.order.includes(u.id)||u.status!=='available'||!u.spans?.length)continue;
   const work={...d.work,queue:u.spans,order:[u.id],chapters:[]};
   const extra={...d,extra:true,work,tl:core.timeline(work,d.files)};
   const p=extra.tl.at(0);
   for(const direction of [-1,1])assert.equal(ranges.step(extra,p,{unitId:u.id},direction),null);
  }
 }
});

test('transport bypasses unavailable files, but leaves the canonical timeline intact',()=>{
 const d=detail(manifest.works.find(w=>w.collectionKey==='cassian'&&w.bookKey==='jn'));
 const [one,two,three]=ranges.get(d).chapterQueue;
 d.files[two.position.fileId].available=false;
 assert.deepEqual(ranges.step(d,one.position,{chapter:1},1)?.position,three.position);
 assert.deepEqual(ranges.step(d,three.position,{chapter:3},-1)?.position,one.position);
 d.files[three.position.fileId].available=false;
 assert.equal(ranges.step(d,d.tl.at(ranges.get(d).chapterQueue[3].start),{chapter:4},-1)?.context.chapter,1);
 d.files[one.position.fileId].available=false;
 assert.equal(ranges.step(d,three.position,{chapter:3},-1),null);
 assert.equal(d.tl.at(two.start).fileId,two.position.fileId);
});

test('chapter context continues after seeking and natural playback; end does not wrap',()=>{
 const d=detail(manifest.works.find(w=>w.collectionKey==='cassian'&&w.bookKey==='jn'));
 const q=ranges.get(d).chapterQueue;
 const p1=q[0].position,p2=d.tl.at(q[1].start+.03),pend=d.tl.at(d.tl.total);
 const context=ranges.follow(d,p1,p2,{chapter:1});
 assert.equal(context.chapter,2);
 assert.equal(ranges.step(d,p2,context,-1).context.chapter,1);
 assert.equal(ranges.step(d,pend,null,1),null);
 assert.equal(ranges.step(d,pend,null,-1).context.chapter,20);
});
