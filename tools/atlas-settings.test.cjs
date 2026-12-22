'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict'),{test}=require('node:test');
const read=n=>fs.readFileSync(path.join(__dirname,'..',n),'utf8'),raw={};raw.window=raw;vm.runInNewContext(read('js/atlas-data.js'),raw);
const maps=raw.__VAHE_ATLAS.maps,script=read('js/atlas.js'),ctx={};vm.runInNewContext(script.slice(script.indexOf('const sceneSources='),script.indexOf('// Archaeological context for'))+script.slice(script.indexOf('const terrainRegions='),script.indexOf('// Only the wider central region'))+';this.get=narrativeMap;this.terrain=terrainRegion;this.list=narrativeScenes',ctx);
const expect={
 'gen.34':[20,/воротам города/],'mt.22':[1,/продолжая/i],'mt.25':[1,/девам/],'mk.12':[35,/учить в храме/],'lk.20':[1,/в храме/],
 'ruth.3':[2,/гумне/],'esth.5':[1,/внутреннем дворе/],'esth.6':[11,/городскую площадь/],'esth.7':[7,/сад при дворце/],
 'neh.5':[16,/работы на стене/],'hag.1':[14,/работы в доме/],'ps.62':[1,/в пустыне Иудейской/]
};
const corroboration={'gen.33.18':/город Сихем/,'mt.21.23':/в храм/,'mt.24.1':/от храма/,'mt.24.3':/горе Елеонской/,'mt.26.1':/окончил все слова/,'mk.11.27':/в Иерусалим/,'lk.19.28':/в Иерусалим/,'lk.19.47':/в храме/,'ruth.1.22':/в Вифлеем/,'ruth.2.4':/из Вифлеема/,'esth.4.16':/в Сузах/,'esth.8.15':/Сузы/,'neh.4.7':/стены Иерусалимские/,'neh.5.14':/земле Иудейской/,'ezra.5.2':/в Иерусалиме/,'hag.1.8':/стройте храм/};
function vs(b,c,v){if(!raw.NTDATA?.syn?.[b])vm.runInNewContext(read('data/syn/'+b+'.js'),raw);return raw.NTDATA.syn[b][c][v]}
test('exactly twelve previously absent chapters, 940/1361; same physical pins, zero event coordinates',()=>{
 let totals={terrain:0,vector:0,text:0},seen=[],all=0;
 for(const file of fs.readdirSync(path.join(__dirname,'../data/syn')).filter(x=>x.endsWith('.js'))){
  const b=file.slice(0,-3);vm.runInNewContext(read('data/syn/'+file),raw);
  for(const c of Object.keys(raw.NTDATA.syn[b])){all++;const k=b+'.'+c,old=maps[k],g=ctx.get(maps,b,+c,'syn');if(g){
   assert.ok(!old);seen.push(k);assert.equal(ctx.get(maps,b,+c,'rbo'),undefined);
   const m=g.marks[0],[v,re]=expect[k];assert.equal(m.ref,k+'.'+v);assert.match(vs(b,c,v),re);
   if(k==='ps.62'){assert(!m.xy);assert(g.unplaced)}else{
    const [from,id]=ctx.list[k],donor=maps[from].marks.find(x=>x.id===id);assert.equal(m.xy,donor.xy);assert.equal(m.url,donor.url);
    assert.equal(g.context,'narrative-setting');assert(m.sourceAliases.length===1);
    if(k==='hag.1')assert.equal(JSON.stringify(ctx.get({},b,+c,'syn')),JSON.stringify(g));
   }
  }let map=old||g;if(map)totals[ctx.terrain(map)?'terrain':map.marks.some(m=>m.xy)?'vector':'text']++;}
 }
 assert.equal(all,1361);assert.deepEqual(seen.sort(),Object.keys(expect).sort());assert.deepEqual(totals,{terrain:404,vector:162,text:374});
});
test('adjacent/corroborating Synodal verses locate a city or mountain, not an individual room',()=>{for(const [k,re]of Object.entries(corroboration)){assert.match(vs(...k.split('.')),re,k)}});
