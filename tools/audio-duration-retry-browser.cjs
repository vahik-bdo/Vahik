/* Native Chromium on actual VAHE reader/catalogue/player. Synthetic seekable silence only;
   simulate a John Synodal file 60s shorter than manifest, reject retry, then recover matching duration.
   Usage: node tools/audio-duration-retry-browser.cjs [built-site] */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const req=process.env.AUDIT_NODE_MODULES
 ? require('node:module').createRequire(path.join(process.env.AUDIT_NODE_MODULES,'audit.cjs')) : require;
const { chromium } = req('playwright');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const site = 'https://vahe.test', audio = 'https://audio.vahe.app';
const json = file => JSON.parse(fs.readFileSync(path.join(root,file), 'utf8'));
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json',
 '.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
const fixtures = new Map();
for (const w of json('audio-v2/manifest.json').works.filter(w=>w.bookKey==='jn'&&['synodal','theophylact'].includes(w.collectionKey))) {
 for (const f of Object.values(json('audio-v2/works/'+w.id+'.json').files)) fixtures.set(f.objectKey,f.revision.durationSec);
}
function silence(route,duration) {
 const hz=8000,n=Math.round(hz*duration),size=44+n;
 const range=/^bytes=(\d+)-(\d*)$/.exec(route.request().headers().range||'');
 const a=range?+range[1]:0,b=range?Math.min(a+262143,range[2]?+range[2]:size-1,size-1):size-1;
 const headers={'Access-Control-Allow-Origin':'*','Accept-Ranges':'bytes','Content-Type':'audio/wav'};
 if(a>b)return route.fulfill({status:416,headers:{...headers,'Content-Range':'bytes */'+size}});
 const body=Buffer.alloc(b-a+1,128);
 if(a<44){
  const h=Buffer.alloc(44);h.write('RIFF');h.writeUInt32LE(size-8,4);h.write('WAVEfmt ',8);
  h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(hz,24);h.writeUInt32LE(hz,28);
  h.writeUInt16LE(1,32);h.writeUInt16LE(8,34);h.write('data',36);h.writeUInt32LE(n,40);h.copy(body,0,a,Math.min(b+1,44));
 }
 if(range)headers['Content-Range']=`bytes ${a}-${b}/${size}`;
 return route.fulfill({status:range?206:200,headers,body});
}
const host = '#vahePremiumHost';

async function check(browser,width){
 const ctx=await browser.newContext({viewport:{width,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1,locale:'ru',serviceWorkers:'block',reducedMotion:'reduce'});
 let good=false,requests=0;
 const errors=[];
 try {
  await ctx.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.origin===audio){
    const d=fixtures.get(decodeURIComponent(u.pathname.slice(1)));
    if(!d)return route.abort();
    requests++;
    return silence(route,good?d:d-60);
   }
   if(u.origin!==site)return route.abort();
   const file=path.resolve(root,'.'+decodeURIComponent(u.pathname==='/'?'/index.html':u.pathname));
   if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.fulfill({status:404});
   return route.fulfill({path:file,contentType:types[path.extname(file)]||'application/octet-stream'});
  });
  await ctx.addInitScript(()=>{
   for(const [k,v] of Object.entries({'vahik-first-run-reset-20261211':'1',langChosen:'1','nt-cass-default':'1',tourDone:'1','theo-reader-v1':JSON.stringify({lang:'ru',autoMig:1,autoTheme:false,theme:'dark-black'}),'nt-reader-integrated-v2':JSON.stringify({book:'jn',chapter:3,mode:'syn'})}))localStorage.setItem(k,v);
   sessionStorage.setItem('prayed','1');
   window.testAudio=[];window.Audio=new Proxy(Audio,{construct(T,args){const a=new T(...args);window.testAudio.push(a);return a}});
  });
  const p=await ctx.newPage();p.setDefaultTimeout(10000);p.on('pageerror',e=>errors.push(e.message));
  const el=css=>p.locator(host+' '+css);
  const status=()=>el('#ms').textContent();
  const state=()=>p.evaluate(()=>({media:window.testAudio.filter(a=>a.src.includes('audio.vahe.app')).map(a=>({paused:a.paused,currentTime:a.currentTime,duration:a.duration,readyState:a.readyState})),history:JSON.parse(localStorage.getItem('vahe-listening-v2')||'{}').history||[]}));
  await p.goto(site+'?lite=0');await p.locator('#brv-1 .br-vnum').waitFor();
  await p.locator('#brMeta .chapter-listen').click();
  await p.waitForFunction(()=>document.querySelector('#vahePremiumHost').shadowRoot.querySelector('#ms').textContent.includes('Длительность не совпадает'));
  await p.waitForFunction(()=>window.testAudio.every(a=>a.paused));
  console.log('initial rejection',JSON.stringify({status:await status(),...await state(),requests}));
  if(process.env.AUDIO_EDGE_SHOTS)await p.screenshot({path:process.env.AUDIO_EDGE_SHOTS+'/initial-'+width+'.png'});
  await el('#mplay').click();
  await p.waitForTimeout(1600);
  const retry={status:await status(),...await state(),requests};
  console.log('second attempt',JSON.stringify(retry));
  if(process.env.AUDIO_EDGE_SHOTS)await p.screenshot({path:process.env.AUDIO_EDGE_SHOTS+'/retry-'+width+'.png'});
  assert.match(retry.status,/Длительность не совпадает/);
  assert.ok(retry.media.every(m=>m.paused),'rejected recording started playing');
  assert.equal(retry.history.length,0,'rejected recording entered history');
  good=true;
  await el('#mplay').click();
  await p.waitForFunction(()=>window.testAudio.some(a=>!a.paused&&!a.seeking&&a.currentTime>1&&a.duration>8100));
  const recovered={status:await status(),...await state(),requests}; console.log('recovered',JSON.stringify(recovered));
  assert.match(recovered.status,/Глава 3/);
  const core=require('../js/audio-v2-core.js');
  const item=json('audio-v2/manifest.json').works.find(w=>w.bookKey==='jn'&&w.collectionKey==='synodal');
  const data=json('audio-v2/works/'+item.id+'.json');
  const tl=core.timeline(data.work,data.files);
  const start=core.chapterEntry(data.work,tl,3).position.localSec;
  const expectedDuration=data.files[core.chapterEntry(data.work,tl,3).position.fileId].revision.durationSec;
  assert.ok(recovered.media.some(m=>!m.paused&&Math.abs(m.currentTime-start)<2&&Math.abs(m.duration-expectedDuration)<.001));
  await el('#mplay').click();
  await p.waitForFunction(()=>window.testAudio.every(a=>a.paused));
  // A normal paused transport operation must keep the clock and reader independent.
  await el('#next').click();
  await p.waitForFunction(()=>document.querySelector('#vahePremiumHost').shadowRoot.querySelector('#ms').textContent.includes('Глава 4'));
  await p.waitForFunction(()=>window.testAudio.every(a=>a.paused&&!a.seeking));
  const stepped=await state(),chapter4=core.chapterEntry(data.work,tl,4).position.localSec;
  assert.ok(stepped.media.some(m=>m.paused&&Math.abs(m.currentTime-chapter4)<.1));
  assert.equal(await p.locator('#brChapterTitle').textContent(),'Иоанн 3');
  console.log('paused navigation',JSON.stringify({status:await status(),...stepped}));
  assert.deepEqual(errors,[]);
 }finally{await ctx.close()}
}
(async()=>{const b=await chromium.launch({...(process.env.AUDIT_CHROME?{executablePath:process.env.AUDIT_CHROME}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});try{await check(b,390);await check(b,430)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
