const {test}=require('node:test'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),ctx={};ctx.window=ctx;
vm.runInNewContext(fs.readFileSync(path.join(root,'js/atlas-data.js'),'utf8'),ctx);
const A=ctx.__VAHE_ATLAS,texts={};function verse(r){const [b,c,v]=r.split('.');if(!texts[b]){vm.runInNewContext(fs.readFileSync(path.join(root,'data/syn',b+'.js'),'utf8'),ctx);texts[b]=ctx.NTDATA.syn[b]}return texts[b][c][v]}
test('Pentateuch: 135 chapters, bounded real points, null geographic markers for uncertainty',()=>{
 const maps=Object.entries(A.maps).filter(([key])=>['gen','ex','lev','num','deut'].includes(key.split('.')[0]));let count=0,points=0,cards=0;
 assert.equal(maps.length,135);
 for(const [key,m] of maps){for(const mark of m.marks){cards++;assert(mark.url.includes(mark.id));for(const ref of mark.refs){count++;assert(ref.startsWith(key+'.'));assert(verse(ref));}
 if(mark.xy){points++;assert(['P','V'].includes(mark.kind));const [x,y]=mark.xy,[l,b,r,t]=m.bounds;assert(x>=l&&x<=r&&y>=b&&y<=t)}else assert(!['P','V'].includes(mark.kind));}assert.equal(m.unplaced,!m.marks.some(x=>x.xy))}
 assert.equal(cards,700);assert.equal(points,68);assert.equal(count,1234);
 assert(A.maps['gen.2'].unplaced);assert(A.maps['ex.14'].unplaced);
 assert(!A.maps['gen.2'].marks.find(x=>x.id==='af3daeb').xy);
 const hebron=A.maps['num.13'].marks.find(x=>x.id==='a85151a');assert(hebron.sourceRef.includes('Num.13.22'));assert(verse(hebron.ref).includes('Хеврон'));
 assert(A.maps['deut.34'].marks.every(m=>m.note.includes('Место погребения Моисея неизвестно')));
});
