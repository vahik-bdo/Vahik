/* node tools/audio-audit-player.cjs [built-site-or-checkout] [--compact-controls]
   Requires Playwright/Chromium (AUDIT_CHROME may name an installed binary).
   The real reader, catalogue, audio engine and native media clock run locally.
   Only media bytes are substituted: seekable silence with each file's real duration. */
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
async function check(browser,source,width,desktop=false) {
 const ctx=await browser.newContext({viewport:{width,height:width===320?568:844},hasTouch:!desktop,isMobile:!desktop,
  deviceScaleFactor:1,locale:'ru',serviceWorkers:'block',reducedMotion:width===320?'reduce':'no-preference'});
 const errors=[];
 try {
  await ctx.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.origin===audio){const d=fixtures.get(decodeURIComponent(u.pathname.slice(1)));return d?silence(route,d):route.abort()}
   if(u.origin!==site)return route.abort();
   const file=path.resolve(root,'.'+decodeURIComponent(u.pathname==='/'?'/index.html':u.pathname));
   if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.fulfill({status:404});
   return route.fulfill({path:file,contentType:types[path.extname(file)]||'application/octet-stream'});
  });
  await ctx.addInitScript(()=>{
   localStorage.setItem('vahik-first-run-reset-20261211','1');localStorage.setItem('langChosen','1');
   localStorage.setItem('nt-cass-default','1');localStorage.setItem('tourDone','1');sessionStorage.setItem('prayed','1');
   if(!localStorage.getItem('theo-reader-v1'))localStorage.setItem('theo-reader-v1',JSON.stringify({lang:'ru',autoMig:1,autoTheme:false,theme:'dark-black'}));
   if(!localStorage.getItem('nt-reader-integrated-v2'))localStorage.setItem('nt-reader-integrated-v2',JSON.stringify({book:'jn',chapter:3,mode:'syn'}));
   if(!localStorage.getItem('vahe-listening-v2'))localStorage.setItem('vahe-listening-v2',JSON.stringify({version:2,works:{},history:[],settings:{rate:1.25,volume:1}}));
   window.testAudio=[];window.Audio=new Proxy(Audio,{construct(T,args){const a=new T(...args);window.testAudio.push(a);return a}});
  });
  const p=await ctx.newPage(); p.setDefaultTimeout(10000);p.on('pageerror',e=>errors.push(e.message));
  const el=css=>p.locator(host+' '+css);
  const title=()=>p.locator('#brChapterTitle').textContent();
  const textIs=(css,part)=>p.waitForFunction(([css,part])=>document.querySelector('#vahePremiumHost')?.shadowRoot?.querySelector(css)?.textContent.includes(part),[css,part]);
  const media=()=>p.evaluate(()=>window.testAudio.find(a=>a.src.includes('audio.vahe.app'))?.currentTime);
  async function visibleSource(css,state) {
   await el('#pl').evaluate(async e=>{
    await Promise.all(e.getAnimations().filter(a=>Number.isFinite(a.effect.getComputedTiming().endTime)).map(a=>a.finished.catch(()=>{})));
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
   });
   const fits=await el(css).evaluate(e=>{
    const box=e.getBoundingClientRect(),parent=e.parentElement.getBoundingClientRect(),r=document.createRange();
    r.setStart(e.firstChild,0);r.setEnd(e.firstChild,e.firstChild.textContent.split(' ')[0].length);
    const word=r.getBoundingClientRect();
    return box.top>=0&&box.bottom<=innerHeight+1&&box.left>=parent.left-1&&box.right<=parent.right+1&&box.left>=0&&box.right<=innerWidth+1&&
     word.left>=box.left-1&&word.right<=box.right+1;
   });
   assert.ok(fits,'Distinct source name must be visible in '+state);
   if(process.env.AUDIO_AUDIT_SHOTS){
    fs.mkdirSync(process.env.AUDIO_AUDIT_SHOTS,{recursive:true});
    await p.screenshot({path:path.join(process.env.AUDIO_AUDIT_SHOTS,source+'-'+state+'.png')});
   }
  }
  await p.goto(site+'?lite=0');await p.locator('#brv-1 .br-vnum').waitFor();
  assert.equal(await title(),'Иоанн 3');
  if(source==='synodal'){
   const launch=p.locator('#brMeta .listen-inline');
   assert.match(await launch.getAttribute('aria-label'),/Слушать главу.*Иоанн 3.*Синодальный перевод/);
   assert.equal(await launch.innerText(),'');
   assert.equal(await launch.locator('svg[aria-hidden=true]').count(),1);
   const target=await launch.boundingBox();
   assert.ok(target&&target.width>=44&&target.height>=44,'Chapter icon needs a 44px touch target');
   await launch.focus();await launch.press('Enter');
  }
  else {await p.locator('#brv-1 .br-vnum').click();await p.locator('#brComBody .com-group-listen.single').click()}
  const label=source==='synodal'?'Синодальный перевод':'Феофилакт Болгарский';
  await textIs('#msource',label);assert.ok(await el('#msource').isVisible());
  await p.waitForFunction(()=>window.testAudio.some(a=>!a.paused&&a.currentTime>0&&a.playbackRate===1.25));
  await visibleSource('#msource','bar');
  if(desktop){
   // Measure settled controls, not the existing lift transition on the host.
   await p.evaluate(async()=>{
    await document.fonts.ready;
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    await Promise.all(document.querySelector('#vahePremiumHost').getAnimations().map(a=>a.finished.catch(()=>{})));
   });
   const transport=['prev','mplay','next'];
   const state=id=>el('#'+id).evaluate(b=>{
    const svg=b.querySelector('svg'),st=getComputedStyle(b),p=getComputedStyle(b,'::before');
    const a=svg.getBoundingClientRect(),r=b.getBoundingClientRect();
    return {scale:st.transform==='none'?1:new DOMMatrix(st.transform).a,
     hover:b.matches(':hover'),pressed:b.matches(':active'),svg:[svg.clientWidth,svg.clientHeight],
     center:[a.x+a.width/2-r.x-r.width/2,a.y+a.height/2-r.y-r.height/2],
     disc:[p.width,p.height,p.transform]};
   });
   assert.deepEqual((await state('mplay')).svg,[17,18]);
   assert.deepEqual((await state('mplay')).disc,['34px','34px','none']);
   for(const id of transport){
    const button=el('#'+id);
    const box=await button.boundingBox();
    const stable=async()=>{
     const next=await button.boundingBox();
     for(const axis of ['x','y','width','height'])assert.ok(Math.abs(box[axis]-next[axis])<=.01,`${id}: ${axis} moved`);
     const current=await state(id);
     assert.equal(current.scale,1);
     assert.ok(current.center.every(d=>Math.abs(d)<.001));
     return current;
    };
    await button.hover();
    assert.equal((await stable()).hover,true);
    await p.mouse.down();
    const held=await stable();
    assert.equal(held.hover&&held.pressed,true);
    // Release outside to avoid changing chapter or playback.
    await p.mouse.move(0,0);await p.mouse.up();
    await button.focus();await p.keyboard.press('Shift+Tab');await p.keyboard.press('Tab');
    assert.equal(await button.evaluate(e=>e.matches(':focus-visible')),true);
    await stable();
   }
   await el('#mplay').press('Enter');
   await p.waitForFunction(()=>window.testAudio.every(a=>a.paused));
   assert.deepEqual((await state('mplay')).disc,['34px','34px','none']);
   assert.deepEqual(errors,[]);
   console.log('OK compact transport: 17×18 SVG, centred, unchanged disc, static hover, hold and focus states on all 3 controls');
   return;
  }
  await el('.label').click();await el('#openChapter').waitFor();
  await visibleSource('#msource','expanded');
  assert.ok((await el('#openChapter').getAttribute('aria-label')).endsWith('Иоанн 3'));
  if(source==='theophylact'){
   const nav=await p.locator('#brComNext').boundingBox(),sheet=await el('#pl').boundingBox();
   assert.ok(nav&&sheet&&nav.y+nav.height<=p.viewportSize().height+1&&sheet.y+sheet.height<=nav.y,'Commentary navigation stays visible below the expanded player');
   const ref=await p.locator('#brComRef').textContent();await el('#seek').press('ArrowRight');
   assert.equal(await p.locator('#brComRef').textContent(),ref);
  }
  // Keyboard End seeks to the end of the active chapter. Its own remaining
  // samples trigger natural continuation, both within one file and across files.
  await el('#seek').press('End');await textIs('#ms','Глава 4');
  assert.equal(await title(),'Иоанн 3');
  await el('#next').click();await textIs('#ms','Глава 5');
  await p.waitForFunction(()=>window.testAudio.some(a=>!a.paused&&!a.seeking&&a.playbackRate===1.25));
  await el('#mplay').click();await p.waitForFunction(()=>window.testAudio.every(a=>a.paused));
  await el('#seek').evaluate(e=>{e.value=17;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))});
  await p.waitForFunction(()=>document.querySelector('#vahePremiumHost').shadowRoot.querySelector('#elapsed').textContent==='00:17');
  assert.equal(await title(),'Иоанн 3');
  const position=await media();
  await el('#openChapter').click();assert.equal(await title(),'Иоанн 5');
  await p.waitForFunction(()=>document.activeElement?.id==='brChapterTitle');
  assert.equal(await p.locator('#brCommentary').evaluate(e=>e.classList.contains('open')),false);
  assert.ok(Math.abs((await media())-position)<.1);
  await el('#fold').click();await el('#orbCaption').waitFor();
  await visibleSource('#orbCaption','folded');
  if(source==='synodal'){
   for(const toggle of ['#dt','#brRt']){
    await p.locator(toggle).click();
    await p.locator(host).waitFor({state:'hidden'});
    await p.locator(toggle).click();
    await el('#orb').waitFor({state:'visible'});
   }
  }
  const sheen=el('#orb .orb-sheen');
  await sheen.waitFor({state:'visible'});
  const motion=await sheen.evaluate(e=>{
   const s=getComputedStyle(e,'::before');
   return {name:s.animationName,transform:s.transform};
  });
  assert.equal(motion.name,width===320?'none':'orb-waterline');
  if(width!==320){
   await p.waitForTimeout(350);
   assert.notEqual(await sheen.evaluate(e=>getComputedStyle(e,'::before').transform),motion.transform);
  }
  assert.ok((await el('#orb').getAttribute('aria-label')).includes(label));
  assert.ok((await el('#orbCaption').textContent()).includes(label));
  await p.reload();await el('#orbCaption').waitFor();
  assert.ok((await el('#orbCaption').textContent()).includes(label));
  await el('#orb').click();await el('.label').click();await textIs('#ms','Глава 5');await textIs('#elapsed','00:17');
  assert.ok(await p.evaluate(()=>window.testAudio.every(a=>a.paused)));
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('vahe-listening-v2')).settings.rate),1.25);
  for(const [locale,word,chapter] of [
   ['en',source==='synodal'?'Synodal':'Theophylact','Chapter 5'],['hy',source==='synodal'?'Սինոդական':'Թեոփիլակտ','Գլուխ 5'],['de',source==='synodal'?'Synodal':'Theophylakt','Kapitel 5']]){
   await p.locator('#lb').click();await p.locator('#lm [data-l='+locale+']').click();await textIs('#msource',word);await textIs('#ms',chapter);
   assert.ok((await el('#orb').getAttribute('aria-label')).includes(word));
  }
  // Use the explicit action in German too: it must not switch the site to Russian.
  await el('#openChapter').click();assert.equal(await p.locator('html').getAttribute('lang'),'de');assert.equal(await title(),'Johannes 5');
  assert.deepEqual(errors,[]);
  console.log(`OK ${source}, ${width}px: real reader entry, source RU/EN/HY/DE, seek, auto-next, manual next, 1.25×, explicit text jump, paused resume at 00:17`);
 } finally {await ctx.close()}
}
(async()=>{const b=await chromium.launch({...(process.env.AUDIT_CHROME?{executablePath:process.env.AUDIT_CHROME}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});
 try{if(process.argv.includes('--compact-controls'))await check(b,'synodal',768,true);else{await check(b,'synodal',390);await check(b,'theophylact',320)}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
