const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const evidence=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'atlas/odr-supplemental-evidence.json'))),web=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'atlas/web-supplemental-evidence.json')));
const additional=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'atlas/odr-additional-reviewed.json')));
const root=require('node:path').resolve(__dirname,'..');
let fetched=[],edition='syn';
const ctx={window:{__activeTranslation:()=>edition,__VAHE_ATLAS:{edges:{'wis.2.13':['mt.5.1'],'jn.1.1':['mt.1.1']}}},document:{currentScript:{src:'https://example.test/js/atlas.js?v=proof'}},location:{href:'https://example.test'},URL,fetch:async url=>{fetched.push(url.pathname+url.search);return {ok:true,json:async()=>JSON.parse(fs.readFileSync(root+url.pathname,'utf8'))}}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(root+'/js/atlas.js','utf8'),ctx);
const a=ctx.window.__atlas;assert.deepEqual(fetched,[]);
const addr=r=>[r.b,r.c1,r.v1+(r.v1===r.v2?'':'-'+r.v2)].join('.');
(async()=>{
 for(const b of ['2ezra','3ezra','wis','2macc','tob','bar','sir','1macc'])await a.loadThemes(b);
 assert.deepEqual(fetched,[
 '/js/atlas-web-links/2ezra.json?v=proof','/js/atlas-web-links/3ezra.json?v=proof',
 '/js/atlas-odr-links/wis.json?v=proof','/js/atlas-odr-links/2macc.json?v=proof',
 '/js/atlas-odr-links/tob.json?v=proof','/js/atlas-odr-links/bar.json?v=proof','/js/atlas-odr-links/sir.json?v=proof','/js/atlas-odr-links/1macc.json?v=proof'
 ]);
 for(const b of ['2ezra','3ezra','wis','2macc','tob','bar','sir','1macc'])await a.loadThemes(b);
 assert.equal(fetched.length,8);await a.loadThemes('3macc');assert.equal(fetched.length,8);
 for(const r of evidence.accepted){let[b,c,v]=r.source.split('.');let group=a.themes(b,+c,[+v]).find(g=>g.provenance==='odr');assert(group&&group.thematic);assert.deepEqual(Array.from(group.items,addr),r.targets.map(t=>t.normalized));}
 for(const r of web.records){let[b,c,v]=r.source.split('.');let group=a.themes(b,+c,[+v]).find(g=>g.provenance==='web');assert(group&&group.thematic);assert.deepEqual(Array.from(group.items,addr),r.targets);}
 for(const r of additional.records){let[b,c,v]=r.source.split('.');const group=a.themes(b,+c,[+v]).find(g=>g.provenance==='odr');assert(group&&group.thematic);assert.deepEqual(Array.from(group.items,addr),[r.target]);}
 const overlap=a.themes('wis',2,[13]);assert.equal(overlap.length,2);assert.equal(overlap[0].provenance,undefined);assert.equal(overlap[1].provenance,'odr');assert.equal(addr(overlap[0].items[0]),'mt.5.1');assert.equal(addr(overlap[1].items[0]),'mt.27.43');
 assert.equal(a.themes('jn',1,[1])[0].provenance,undefined);
 assert.equal(a.themes('wis',6,[1]).length,0);assert.equal(a.themes('2macc',7,[6]).length,0);
 edition='rbo';await a.loadThemes('wis');assert.equal(a.themes('wis',2,[13]).filter(g=>g.provenance==='odr').length,0);assert.equal(fetched.length,8);
 console.log('Lazy loader passed: no startup request, eight distinct on-demand source files and cached repeat, no extra requests for unverified 3 Macc; all 51 exact refs, overlap separates provenance.');
})().catch(e=>{console.error(e);process.exit(1)});
