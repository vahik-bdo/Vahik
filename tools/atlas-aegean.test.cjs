'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),{test}=require('node:test');
const root=path.resolve(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
const mapsEnv={window:{}};vm.runInNewContext(read('js/atlas-data.js'),mapsEnv);const {maps}=mapsEnv.window.__VAHE_ATLAS;
const code=read('js/atlas.js');const regionCode=code.slice(code.indexOf('const terrainRegions='),code.indexOf('function groupTerrainPlaces'));
const context={};vm.runInNewContext(regionCode+';this.regions=terrainRegions;this.pick=terrainRegion',context);
const expected='acts.17 1cor.1 1cor.15 1th.1 1th.2 1th.3 1tim.1 2cor.1 2cor.2 2th.1 2tim.4 col.1 col.2 col.4 eph.1 phil.1 phil.4 rev.1 rev.2 rev.3 rom.16 tit.3'.split(' ').sort();
function classify(){let c={terrain:0,vector:0,text:0};let r={};for(const [k,g] of Object.entries(maps)){const t=context.pick(g);const kind=t?'terrain':g.marks.some(m=>Array.isArray(m.xy))?'vector':'text';c[kind]++;r[k]=t?.id||kind}return {c,r}}
test('Aegean increases terrain coverage only for its 22 intact maps; all other decisions unchanged',()=>{
 const beforeData=JSON.stringify(maps),after=classify(),ids=new Set(['west-anatolia','aegean-overview']),previous=context.regions.slice();let before;
 context.regions.splice(0,context.regions.length,...previous.filter(r=>!ids.has(r.id)));
 try{before=classify()}finally{context.regions.splice(0,context.regions.length,...previous)}
 assert.deepEqual(before.c,{terrain:374,vector:181,text:373});
 assert.deepEqual(after.c,{terrain:396,vector:159,text:373});const differences=Object.keys(after.r).filter(k=>after.r[k]!==before.r[k]).sort();
 assert.deepEqual(differences,expected);for(const k of differences){assert.equal(before.r[k],'vector');assert.ok(ids.has(after.r[k]))}
 assert.deepEqual(differences.filter(k=>after.r[k]==='west-anatolia'),['1cor.15','1tim.1','col.1','col.2','col.4','eph.1','rev.1','rev.2','rev.3']);assert.equal(JSON.stringify(maps),beforeData);
});
test('Coordinate-free and proposed locations remain distinct, outside points cannot be cropped',()=>{
 const r=context.regions.find(x=>x.id==='west-anatolia');assert.equal(context.pick(maps['rev.1']),r);
 const patmos=maps['rev.1'].marks.find(m=>m.label==='Патмос');assert.equal(patmos.kind,'A');assert.ok(!patmos.xy);
 const hill=maps['acts.17'].marks.find(m=>m.label==='Ареопаг');assert.equal(hill.kind,'V');
 assert.equal(maps['tit.3'].marks[0].kind,'V');assert.ok(r.groupClose);
 assert.equal(context.pick({marks:[{xy:[28,38]},{xy:[35.2,31.8]}]}),null);
 assert.equal(context.pick({marks:[{xy:[NaN,38]}]}),null);assert.equal(context.pick({marks:[{}]}),null);
});
test('Unambiguous terrain assets, source credit and sensible width-matched scale',()=>{
 const {bounds:[l,b,r,t],mpp,water}=context.regions.find(r=>r.id==='aegean-overview'),rad=Math.PI/180,merc=x=>Math.asinh(Math.tan(x*rad));assert.ok(Math.abs((merc(t)-merc(b))/((r-l)*rad)-460/780)<1e-12);
 assert.ok(Math.abs(mpp-(r-l)*rad*6378137*Math.cos(39.1*rad)/780)<1e-8);assert.equal(water[2],'Эгейское море');
 for(const id of ['west-anatolia','aegean-overview'])for(const theme of ['light','dark']){const p=path.join(root,'js/atlas-terrain/'+id+'-'+theme+'.webp');const f=fs.readFileSync(p);assert.equal(f.toString('ascii',8,12),'WEBP');assert.ok(f.length<55000)}
 assert.match(code,/r.source==='natural-earth'\?aegeanTerrainCredit:terrainCredit/);
});
