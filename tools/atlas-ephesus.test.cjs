'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),{test}=require('node:test');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const atlas={window:{}};vm.runInNewContext(read('js/atlas-data.js'),atlas);
const {maps}=atlas.window.__VAHE_ATLAS;
const script=read('js/atlas.js'),start=script.indexOf('const ephesusContext='),end=script.indexOf('function geography(');
assert(start>=0&&end>start);
const ctx={};vm.runInNewContext(script.slice(start,end)+';this.apply=mapWithEditorialContext;',ctx);
test('only Acts 19 receives two coordinate-free place cards; all old cards and the original map are preserved',()=>{
 const original=maps['acts.19'],before=JSON.stringify(original);
 for(const [key,g] of Object.entries(maps)){
  const [b,c]=key.split('.');
  if(key!=='acts.19')assert.equal(ctx.apply(g,b,+c),g,key);
 }
 assert.equal(ctx.apply(undefined,'acts',19),undefined);
 const candidate=ctx.apply(original,'acts',19),prior=candidate.marks.slice(0,8),fresh=candidate.marks.slice(8);
 assert.equal(JSON.stringify(original),before);
 assert.equal(original.marks.length,8);
 prior.forEach((mark,i)=>assert.equal(mark,original.marks[i]));
 assert.equal(candidate.bounds,original.bounds);
 assert.equal(candidate.unplaced,original.unplaced);
 assert.equal(candidate.marks.filter(m=>m.xy).length,3);
 assert.equal(new Set(candidate.marks.map(m=>m.label)).size,10);
 assert.deepEqual(JSON.parse(JSON.stringify(fresh.map(m=>m.refs))),[['acts.19.27'],['acts.19.29','acts.19.31']]);
 for(const m of fresh){
  assert.equal(m.kind,'C');
  assert.ok(m.url.startsWith('https://www.oeaw.ac.at/en/oeai/'));
  assert.ok(!Object.hasOwn(m,'xy'));
  assert.equal(m.ref,m.refs[0]);
 }
 for(const mode of ['syn','cass','rbo']){
  const vers={};vers.window=vers;vm.runInNewContext(read('data/'+mode+'/acts.js'),vers);
  const v=vers.NTDATA[mode].acts[19];
  assert.match(v[27],/Артемиды/,mode);
  assert.match(v[29],mode==='syn'?/зрелище/:/театр/,mode);
  assert.match(v[31],mode==='syn'?/зрелище/:/театр/,mode);
 }
});
