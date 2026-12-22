const test=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'..'), dir=path.join(root,'assets/saints/folio-v1');
const read=name=>fs.readFileSync(path.join(dir,name),'utf8'), load=n=>JSON.parse(read(n+'.json'));
test('saints folios contain two identified museum reproductions and no facsimile or recording',()=>{
 const c=load('cards');assert.deepEqual(c.map(v=>v.id),['mary','george']);
 for(const s of c){assert.equal(s.iconLicense,'https://creativecommons.org/licenses/by-sa/3.0/');assert.match(s.iconSource,/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);assert.match(s.calendar,/^https:\/\/www\.calendar\.rop\.ru\//);assert.ok(s.facts.length>=2);assert.match(s.memory,/ст\. ст\./);assert.equal(fs.readFileSync(path.join(dir,s.id+'.webp')).toString('ascii',8,12),'WEBP')}
 const credit=read('CREDITS.md');assert.match(credit,/Museum of the Russian icon/);assert.match(credit,/CC BY-SA 3.0/);
 assert.deepEqual(fs.readdirSync(dir).sort(),['CREDITS.md','cards.json','george.json','george.webp','mary.json','mary.webp','reader.css','reader.mjs'].sort())
});
test('selected historic folios retain their checked completeness and liturgical texts',()=>{
 const m=load('mary').parts,g=load('george').parts;
 assert.deepEqual([m.length,m.flatMap(x=>x.blocks||[]).length,m.flatMap(x=>x.notes||[]).length,m.at(-1).hymns.length],[5,116,20,2]);
 assert.deepEqual(g.map(x=>x.start),Array.from({length:37},(_,i)=>358+i));assert.equal(g.flatMap(x=>x.blocks||[]).length,348);assert.equal(g.flatMap(x=>x.notes||[]).length,29);assert.equal(g.at(-1).hymns.length,3);
});
