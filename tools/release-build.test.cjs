const {test} = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), cp = require('node:child_process');
const put = (p,s) => {fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
function fixture(t) {
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'vahe-build-'));
 t.after(()=>fs.rmSync(home,{recursive:true,force:true}));
 const src=path.join(home,'repo'), out=path.join(src,'preview');
 const write=(name,data)=>put(path.join(src,name),data);
 for(const f of ['build.js','bump.js','offline-sizes.cjs']) write('tools/'+f,fs.readFileSync(path.join(__dirname,f)));
 write('index.html','<!doctype html><link rel="stylesheet" href="css/base.css"><script src="js/offline.js"></script>');
 write('css/base.css','body { color: black; }');
 write('js/offline.js','/*GEN:sizes*/const SIZES={};/*GEN:end*/console.log(SIZES);');
 write('sw.js',"const BUILD = 'stub';\n/* GEN:start */\n/* GEN:end */\n");
 write('audio-v2/manifest.json','{"version":1}');
 write('data/cass/mt.js','abc');write('node_modules/dummy/build-only.txt','test');
 write('local-notes.txt','not a public asset');
 const run=(script,...args)=>cp.spawnSync(process.execPath,[path.join(src,'tools',script),...args],{cwd:src,encoding:'utf8'});
 const must=(script,...args)=>{const r=run(script,...args);assert.equal(r.status,0,r.stderr);return r.stdout};
 return {home,src,out,run,must};
}
test('build publishes only site assets, supports a custom in-tree output and repeat builds',t=>{
 const {out,must}=fixture(t);
 for(let i=0;i<2;i++) {
  must('build.js',out);
  for (const p of ['index.html','css/app.css','data/cass/mt.js','audio-v2/manifest.json']) assert.ok(fs.existsSync(path.join(out,p)),p);
  for (const p of ['tools','node_modules','local-notes.txt','preview']) assert.ok(!fs.existsSync(path.join(out,p)),p);
  assert.match(fs.readFileSync(path.join(out,'js/offline.js'),'utf8'),/["']?cass["']?\s*:\s*3\b/);
 }
});
test('builder refuses a source ancestor, source folder and unrelated nonempty target without changing them',t=>{
 const {home,src,run}=fixture(t), notes=path.join(home,'notes');
 put(path.join(notes,'keep'),'preserved');
 for(const dir of [src,home,path.join(src,'data'),notes]) {
  const r=run('build.js',dir);assert.notEqual(r.status,0);assert.ok(fs.existsSync(path.join(src,'data/cass/mt.js')));
  assert.equal(fs.readFileSync(path.join(notes,'keep'),'utf8'),'preserved');
 }
});
test('unchanged builds are stable; equal-length text, catalogue and SW changes each get a distinct version',t=>{
 const {out,must}=fixture(t); must('build.js',out);
 const version=()=>{must('bump.js',out);return /const BUILD = '([0-9a-f]{10})'/.exec(fs.readFileSync(path.join(out,'sw.js'),'utf8'))[1]};
 const seen=new Set([version()]);assert.ok(seen.has(version()));
 for (const [p,data] of [['data/cass/mt.js','def'],['audio-v2/manifest.json','{"version":2}'],['sw.js',null]]) {
  if(data===null) fs.appendFileSync(path.join(out,p),'\nvoid 0;');else put(path.join(out,p),data);
  const id=version();assert.ok(!seen.has(id),p);seen.add(id);assert.equal(version(),id);
 }
});
