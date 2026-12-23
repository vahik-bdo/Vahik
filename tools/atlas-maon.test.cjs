'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{K,H,inventory}=require('./atlas-complete-inventory.cjs'),maps=H.__VAHE_ATLAS.maps,root=path.join(__dirname,'..');
test('One additional southern Judah sheet only; 1 Samuel 25 is not northern Mt Carmel or an itinerary of 1 Samuel 30',()=>{
 let changed=[];for(const[k,now]of inventory()){const [b,c]=k.split('.'),g=K.map(maps,b,+c),old=g?K.throughCoast(g,b,+c)?'terrain':g.marks.some(m=>m.xy)?'vector':'text':'none';if(old!==now)changed.push([k,old,now])}
 a.deepEqual(changed,[['1sam.25','vector','terrain']]);a.equal(K.display(K.map(maps,'1sam',30),'1sam',30),null);
 const g=K.map(maps,'1sam',25),r=K.display(g,'1sam',25);a.equal(r.id,'maon-carmel');a(!r.riverPath&&!r.water&&!r.reliefLabel);a(r.mpp>18&&r.mpp<20);
 const pts=g.marks.filter(m=>m.xy);a.deepEqual(Array.from(pts,m=>[m.label,m.kind,Array.from(m.xy)]),[['Кармил (Иудея)','V',[35.132952,31.422876]],['Маон','V',[35.133839,31.409448]]]);
 a.deepEqual(Array.from(g.marks.filter(m=>!m.xy),m=>m.label),['Пустыня Фаран','Рама (Самуила)','Изреель (Иудея)','Галлим']);
 for(const x of [{...g,unplaced:true},{...g,marks:[...g.marks,{id:'other',xy:[40,32]}]},{...g,marks:g.marks.map(m=>m.xy?{...m,kind:'P'}:m)},{...g,marks:g.marks.map(m=>m.xy?{...m,xy:[m.xy[0]+.01,m.xy[1]]}:m)}])a.equal(K.display(x,'1sam',25),null);
 a(H.NTDATA.syn['1sam'][25][2].includes('в Маоне'));a(H.NTDATA.syn['1sam'][25][20].includes('по извилинам горы'));
});
test('Maon DEM tiles pinned, two bounded-size WebPs; no new data at runtime',()=>{
 const raw=JSON.parse(fs.readFileSync(path.join(root,'tools/atlas/maon-sources.json')));a.equal(Object.keys(raw).length,15);for(const v of Object.values(raw)){a.match(v.url,/^https:\/\/s3.amazonaws.com\/elevation-tiles-prod\/terrarium\/13\//);a.match(v.sha256,/^[0-9a-f]{64}$/)}
 for(const t of ['light','dark']){const p=fs.readFileSync(path.join(root,'js/atlas-terrain/maon-carmel-'+t+'.webp'));a.equal(p.toString('ascii',8,12),'WEBP');a(p.length<25000)}
});
