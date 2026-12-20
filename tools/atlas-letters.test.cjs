const {test}=require('node:test'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),ctx={};ctx.window=ctx;
vm.runInNewContext(fs.readFileSync(path.join(root,'js/atlas-data.js'),'utf8'),ctx);
const A=ctx.__VAHE_ATLAS,texts={};function verse(r){const [b,c,v]=r.split('.');if(!texts[b]){vm.runInNewContext(fs.readFileSync(path.join(root,'data/syn',b+'.js'),'utf8'),ctx);texts[b]=ctx.NTDATA.syn[b]}return texts[b][c][v]}
test('NT letters and Revelation: 49 chapters with 137 explicit references, no invented locations',()=>{
 const maps=Object.entries(A.maps).filter(([key])=>['rom','1cor','2cor','gal','eph','phil','col','1th','2th','1tim','2tim','tit','phlm','heb','jas','1pet','2pet','1jn','2jn','3jn','jude','rev'].includes(key.split('.')[0]));let count=0,points=0,cards=0;
 assert.equal(maps.length,49);assert(Object.keys(A.maps).length>=147);
 for(const [key,m] of maps){for(const mark of m.marks){cards++;assert(mark.url.includes(mark.id));for(const ref of mark.refs){count++;assert(ref.startsWith(key+'.'));assert(verse(ref));}if(mark.xy){points++;assert(['P','V'].includes(mark.kind));const [x,y]=mark.xy,[l,b,r,t]=m.bounds;assert(x>=l&&x<=r&&y>=b&&y<=t)}else assert(!['P','V'].includes(mark.kind));}assert.equal(m.unplaced,!m.marks.some(x=>x.xy))}
 assert.equal(cards,118);assert.equal(points,54);assert.equal(count,137);
 const achaia=A.maps['rom.16'].marks.find(x=>x.id==='aef4242'),hier=A.maps['col.2'].marks.find(x=>x.id==='a11bbbe');
 assert(verse(achaia.ref).includes('Ахаии'));assert(verse(hier.ref).includes('Иераполе'));assert(achaia.sourceRef.length&&hier.sourceRef.length);
 assert.equal(A.maps['rev.20'],undefined);assert.equal(A.maps['rev.21'],undefined);assert.equal(A.maps['rev.16'].unplaced,true);
});
