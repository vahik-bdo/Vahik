// Full visual effects remain the default; legacy adaptive quality is retired.
const {test}=require('node:test'), assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const app=read('js/app.js'),audio=read('js/audio-library-v2.js');
test('no active adaptive quality entrypoint or legacy preference',()=>{
 assert.equal(fs.existsSync(path.join(root,'js/perf.js')),false);
 for(const f of ['index.html','sw.js','js/sw.js']) assert.doesNotMatch(read(f),/js\/perf\.js/);
 assert.doesNotMatch(app,/ParticleEngine\.prototype,L=P\.loop|this\.q\b|nzLite/);
 assert.doesNotMatch(audio,/\b(?:pref\('lite'|classList\.(?:toggle|contains)\('lite'|vahe-premium-lite)/);
 assert.match(read('js/audio-player-v2.js'),/connection\?\.saveData/); // network preloading only
 assert.match(read('js/scroll-blur.js'),/classList\.add\('sb'\)/); // transient scroll treatment retained
});
test('real particle seed uses full counts regardless of old multiplier',()=>{
 const start=app.indexOf('class ParticleEngine{'),end=app.indexOf('class AudioController{',start);
 assert.ok(start>=0&&end>start);
 const Particle=vm.runInNewContext('('+app.slice(start,end).trim()+')');
 for(const q of [undefined,.36,.5,1]){
  const p=Object.create(Particle.prototype);p.q=q;p.make=()=>({});
  for(const [mode,n] of [['snow',170],['rain',130],['incense',70],['off',0]]){
   p.mode=mode;p.seed();assert.equal(p.p.length,n,mode);
  }
 }
});
test('audio waveform and motion respect only explicit OS reduced motion',()=>{
 const enabled=audio.match(/const enabled=\(\)=>([^;]+);/)?.[1];
 const motion=audio.match(/const motion=\(\)=>([^;]+);/)?.[1];
 assert.ok(enabled&&motion);
 for(const reduce of [false,true]){
  const ctx={reduced:{matches:reduce},matchMedia:q=>{assert.match(q,/prefers-reduced-motion/);return{matches:reduce}},localStorage:{getItem(){throw Error('Unexpected legacy read')}}};
  assert.equal(vm.runInNewContext(enabled,ctx),!reduce);assert.equal(vm.runInNewContext(motion,ctx),!reduce);
 }
});
