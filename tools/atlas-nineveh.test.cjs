'use strict';
const test=require('node:test'),A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{K,H,inventory}=require('./atlas-complete-inventory.cjs');
const six=['jonah.3','jonah.4','nah.1','nah.2','tob.11','tob.12'];
test('Six source-identified Nineveh chapters gain terrain only; every other map and the 1017/1361 denominator survive',()=>{
 const rows=inventory();let changes=[],sum={};const old={};
 for(const[k] of rows){const[b,c]=k.split('.');const g=K.map(H.__VAHE_ATLAS.maps,b,+c);const t=g?K.throughNineveh(g,b,+c)?'terrain':g.marks.some(m=>m.xy)?'vector':'text':'none';const before=g?K.terrain(g)?'terrain':g.marks.some(m=>m.xy)?'vector':'text':'none';old[before]=(old[before]||0)+1;sum[t]=(sum[t]||0)+1;if(t!==before){A.equal(before,'vector');A.equal(t,'terrain');changes.push(k);
 const pin=g.marks.filter(m=>m.xy);A.equal(pin.length,1);A.deepEqual([...pin[0].xy],[43.1528,36.3594]);A.equal(pin[0].id,'a70fd5d');A.equal(K.display(g,b,+c).id,'nineveh-tigris');}}
 A.deepEqual(old,{terrain:434,vector:164,text:419,none:344});A.deepEqual(sum,{terrain:440,vector:158,text:419,none:344});A.deepEqual(changes.sort(),six.slice().sort());
});
test('Broader itinerary/origin/destination retain overview; moved, uncertain, additional or missing pin cannot enter the source-tied frame',()=>{
 for(const k of ['jdt.2','tob.7','tob.10']){const[b,c]=k.split('.');const g=K.map(H.__VAHE_ATLAS.maps,b,+c);A(g.marks.some(m=>m.label==='Ниневия'));A.equal(K.display(g,b,+c),null);}
 const g=K.map(H.__VAHE_ATLAS.maps,'jonah',3);
 for(const x of [{...g,unplaced:true},{...g,marks:[{id:'fake',xy:[43.1528,36.3594]}]},{...g,marks:[{...g.marks[0],xy:[43.16,36.3594]}]},{...g,marks:[...g.marks,{id:'elsewhere',xy:[48,32]}]},{...g,marks:[{id:'a70fd5d'}]}])A.equal(K.display(x,'jonah',3),null);
 const r=K.display(g,'jonah',3);A(r.riverPath.startsWith('M'));A.equal((r.riverPath.match(/L/g)||[]).length,60);A.equal(r.water[2],'Тигр');A(Math.abs(r.mpp-138.02)<.1);
 for(const t of ['light','dark']){const b=fs.readFileSync(path.join(__dirname,'../js/atlas-terrain/nineveh-tigris-'+t+'.webp'));A.equal(b.toString('ascii',0,4),'RIFF');A.equal(b.toString('ascii',8,12),'WEBP');A(b.length<24000);}
});
