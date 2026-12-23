'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{K,H,inventory}=require('./atlas-complete-inventory.cjs'),files=path.join(__dirname,'..');
const expected={'1kgs.5':'плотами','1kgs.17':'Хораф','1chr.22':'поставщиков','isa.23':'торговлей','ezek.28':'пророка'};
test('Public denominator preserved; exactly five Nineveh-baseline overviews qualify for the Phoenician coastal landscape',()=>{
 let changes=[],prior={};for(const [key]of inventory()){const [b,c]=key.split('.'),g=K.map(H.__VAHE_ATLAS.maps,b,+c),kind=g?K.throughCoast(g,b,+c)?'terrain':g.marks.some(m=>m.xy)?'vector':'text':'none',prev=g?K.throughNineveh(g,b,+c)?'terrain':g.marks.some(m=>m.xy)?'vector':'text':'none';prior[prev]=(prior[prev]||0)+1;if(kind===prev)continue;changes.push(key);a.equal(prev,'vector');a.equal(kind,'terrain');const r=K.display(g,b,+c);a.equal(r.id,'phoenician-coast');a(r.story.includes(expected[key]));a.equal(r.reliefLabel[2],'Хребет Ливан');a(r.mpp>270&&r.mpp<285)}
 a.deepEqual(prior,{terrain:440,vector:158,text:419,none:344});a.deepEqual(changes.sort(),Object.keys(expected).sort());
});
test('Modern coast/range must not verify an ancient island, an origin or a long journey; every existing point must still fit',()=>{
 const V=K.map(H.__VAHE_ATLAS.maps,'1kgs',5);a.equal(V.marks.find(m=>m.id==='a9a2541').kind,'V');a.deepEqual([...V.marks.find(m=>m.id==='a9a2541').xy],[35.645833,34.119167]);a.equal(K.display({...V,unplaced:true},'1kgs',5),null);
 a.equal(K.display({...V,marks:V.marks.map(m=>m.xy?{...m,xy:[m.xy[0]+.01,m.xy[1]]}:m)},'1kgs',5),null);a.equal(K.display({...V,marks:[...V.marks,{id:'unrelated',xy:[41,44]}]},'1kgs',5),null);
 for(const key of ['joel.3','judg.10','ezra.3','ezek.27']){const[b,c]=key.split('.');a.equal(K.display(K.map(H.__VAHE_ATLAS.maps,b,+c),b,+c),null)}
 for(const k of ['light','dark']){const f=fs.readFileSync(path.join(files,'js/atlas-terrain/phoenician-coast-'+k+'.webp'));a.equal(f.toString('ascii',8,12),'WEBP');a(f.length<23000)}
 const src=JSON.parse(fs.readFileSync(path.join(files,'tools/atlas/coast-sources.json')));a.equal(Object.keys(src).length,20);a.equal(Object.keys(src).filter(k=>k.endsWith('.tif')).length,2);for(const x of Object.values(src))a.match(x.sha256,/^[0-9a-f]{64}$/);
});
