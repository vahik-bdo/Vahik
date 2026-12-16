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
