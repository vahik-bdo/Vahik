'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=n=>fs.readFileSync(path.join(__dirname,'..',n),'utf8'),data={window:{}};
vm.runInNewContext(read('js/atlas-data.js'),data);const maps=data.window.__VAHE_ATLAS.maps,script=read('js/atlas.js'),ctx={};
vm.runInNewContext(script.slice(script.indexOf('const taborPark='),script.indexOf('function geography('))+';this.apply=withTaborContext',ctx);
const gospel={'mt.17':1,'mk.9':2,'lk.9':28},poems={'jer.46':18,'hos.5':1,'ps.88':13};
test('bounded overlay: six chapters, three context entries, no coordinates or routes introduced',()=>{
 const changed=[],N=Object.keys(maps).length;assert.equal(N,928);
 for(const [k,g] of Object.entries(maps)){
  const [b,c]=k.split('.'),before=JSON.stringify(g),out=ctx.apply(g,b,+c);
  if(out!==g)changed.push(k);
  assert.equal(JSON.stringify(g),before);assert.equal(out.bounds,g.bounds);
  assert.deepEqual(out.marks.filter(x=>x.xy),g.marks.filter(x=>x.xy));
  if(k in gospel){assert.deepEqual(out.marks.slice(0,-1),g.marks);const m=out.marks.at(-1);assert.equal(m.ref,k+'.'+gospel[k]);assert.equal(m.kind,'C');assert.match(m.note,/Православное предание/);assert.equal(m.sourceAliases.length,2);assert.ok(!m.xy)}
  if(k in poems){assert.equal(g.marks.length,out.marks.length);const i=g.marks.findIndex(m=>m.id==='acd63ee');assert.ok(i>=0);const m=out.marks[i];assert.equal(m.kind,'C');assert.equal(m.label,'Гора Фавор');assert.equal(m.ref,k+'.'+poems[k]);assert.equal(m.sourceRef,g.marks[i].sourceRef);assert.equal(m.url,g.marks[i].url);assert.ok(!m.xy);assert.ok(g.marks.every((x,j)=>j===i||out.marks[j]===x))}
 }
 assert.deepEqual(changed.sort(),Object.keys({...gospel,...poems}).sort());assert.equal(ctx.apply(undefined,'mk',9),undefined);
});
test('Russian reader anchors mention the unnamed mountain or Tabor, across actual available editions',()=>{
 for(const [k,v] of Object.entries({...gospel,...poems})){const [b,c]=k.split('.');for(const edition of k in gospel?['syn','cass','rbo']:['syn','rbo']){
  const env={};env.window=env;vm.runInNewContext(read('data/'+edition+'/'+b+'.js'),env);const t=env.NTDATA[edition][b][+c][v];
  if(k in gospel){assert.match(t,/гору/);assert.doesNotMatch(t,/Фавор/)}else assert.match(t,/Фавор/);
 }}
 assert.equal(maps['ps.88'].marks.find(m=>m.id==='acd63ee').sourceRef[0],'Ps.89.12');
});
