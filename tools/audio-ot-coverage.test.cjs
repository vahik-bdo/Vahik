const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const core=require('../js/audio-v2-core');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const {works}=JSON.parse(read('audio-v2/manifest.json'));
const books=new Map(JSON.parse(read('js/reader.js').match(/const BOOKS=(\[.*?\]);\n/)[1]).map(b=>[b.k,b]));
test('each catalogued Old Testament audio chapter matches the book and chapter selectable in the same edition',()=>{
 const seen={synodal:0,rbo:0};
 for(const item of works){
  const mode={synodal:'syn',rbo:'rbo'}[item.collectionKey];
  if(!mode)continue;
  const b=books.get(item.bookKey);
  assert.ok(b,`Unknown reader book ${item.bookKey}`);
  if(!b.ot)continue;
  if(mode==='rbo')assert.equal(Boolean(b.synOnly),false);
  const scene={};scene.window=scene;
  vm.runInNewContext(read('data/'+mode+'/'+b.k+'.js'),scene);
  const text=scene.NTDATA[mode][b.k],d=JSON.parse(read('audio-v2/works/'+item.id+'.json'));
  const total=mode==='syn'?b.synChapters||b.chapters:b.chapters;
  const tl=core.timeline(d.work,d.files);
  const chapters=Object.keys(text).map(Number).sort((a,b)=>a-b);
  assert.deepEqual(d.work.chapters.map(c=>c.number),chapters,`same chapter order: ${mode}/${b.k}`);
  for(const n of chapters){
   const e=core.chapterEntry(d.work,tl,n);
   assert.ok(n>=1&&n<=total&&Object.keys(text[n]).length,`selectable text: ${mode}/${b.k}/${n}`);
   assert.equal(e.status,'available');
   assert.equal(e.fallbackReason,null);
   const f=d.files[e.position?.fileId];
   assert.ok(f?.available&&f.publicationApproved,`approved media: ${mode}/${b.k}/${n}`);
   seen[item.collectionKey]++;
  }
 }
 assert.deepEqual(seen,{synodal:1101,rbo:193});
});
