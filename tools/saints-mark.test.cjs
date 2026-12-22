const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const base=path.resolve(__dirname,'../assets/saints/folio-v2'),read=n=>fs.readFileSync(path.join(base,n),'utf8'),j=n=>JSON.parse(read(n));
test('third folio is additive, Mark credit must not inherit the icon museum licence',()=>{
 const x=j('cards.json');assert.deepEqual(x.map(s=>s.id),['mary','george','mark']);assert.equal(x[0].fileRoot,'../folio-v1/');assert.equal(x[1].fileRoot,'../folio-v1/');assert.equal(x[2].iconLicense,'https://creativecommons.org/publicdomain/zero/1.0/');assert.equal(x[2].calendar,'https://calendar.rop.ru/?idd=128');assert.match(x[2].facts[2][1],/68.*63/);
});
test('Mark preserves fourteen distinct folios, their notes, two hymns, and fixed source revisions',()=>{
 const d=j('mark.json').parts,ref=j('mark-sources.json'),credits=read('mark-credits.html');
 assert.deepEqual(d.slice(0,-1).map(p=>p.start),Array.from({length:14},(_,i)=>403+i));assert.equal(d.length,15);assert.equal(d.at(-1).hymns.length,2);assert.equal(d.flatMap(x=>x.notes||[]).length,49);assert.equal(d.flatMap(x=>x.blocks||[]).length,49);
 for(const p of d.slice(0,-1)){const marks=p.blocks.flatMap(t=>[...t.matchAll(/\[(\d+)\]/g)].map(m=>Number(m[1])));assert.deepEqual(marks,p.notes.map(n=>n.n));assert.ok(p.notes.every(n=>n.page===p.start));}
 assert.equal(new Set(ref.map(r=>r.revision)).size,14);for(const r of ref){assert.equal(r.leaf+2,r.printPage);assert.ok(credits.includes(r.url))}assert.match(credits,/CC BY-SA 4.0/);
});
