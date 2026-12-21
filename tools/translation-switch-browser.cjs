/* Offline/local regression: deliberately delay the selected edition's book. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),site=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const baseline=process.env.EXPECT_BASELINE==='1';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp'};
const server=http.createServer((q,r)=>{const u=new URL(q.url,'http://localhost'),f=path.resolve(site,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!f.startsWith(site+path.sep)||!fs.statSync(f,{throwIfNoEntry:false})?.isFile())return r.writeHead(404).end();r.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r)});
(async()=>{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.AUDIT_CHROME||'/tmp/chromium',args:['--disable-dev-shm-usage','--disable-gpu','--no-sandbox','--no-proxy-server']});
 try{
 const ctx=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce',locale:'ru-RU',serviceWorkers:'block'});
 await ctx.route(u=>u.origin!==origin,r=>r.abort());
 await ctx.addInitScript(()=>{for(const k of ['vahik-first-run-reset-20261211','defMig3','fontMig2','langChosen','tourDone','nt-cass-default'])localStorage[k]='1';localStorage['theo-reader-v1']=JSON.stringify({lang:'ru',theme:'dark-black',particles:'off',autoMig:1,autoTheme:false,notes:[]});localStorage['nt-reader-integrated-v2']=JSON.stringify({book:'rom',chapter:16,mode:'cass'});sessionStorage.prayed='1';sessionStorage.hintShown='1';localStorage['hintsDone-v1']=JSON.stringify({zen:true,cross:true,rail:true,dock:true,com:true})});
 let permit,requestArrived;const pending=new Promise(r=>permit=r),requested=new Promise(r=>requestArrived=r);
 await ctx.route('**/data/syn/rom.js',async r=>{requestArrived();await pending;await r.continue()});
 const p=await ctx.newPage();p.setDefaultTimeout(12000);await p.goto(origin,{waitUntil:'domcontentloaded'});await p.locator('#brv-25 .br-vtext').waitFor();await p.waitForFunction(()=>document.documentElement.classList.contains('rdy'));
 const info=()=>p.evaluate(()=>{const a=document.querySelector('#brv-25');return {active:window.__activeTranslation(),count:document.querySelectorAll('#brReader .br-verse').length,source:document.querySelector('#brMeta')?.innerText,verse:a?window.__verseInfo(a):null,reader:document.querySelector('#brReader')?.innerText.slice(0,100)}});
 await p.evaluate(()=>window.__oldVerse=document.querySelector('#brv-25'));
 const before=await info(); assert.equal(before.active,'cass');assert.equal(before.verse.mode,'cass');
 await p.locator('#brRt').click();await p.locator('#brRb [data-a=mode]').click();await p.locator('#brPop [data-m=syn]').click();
 await requested;const during=await info();console.log(JSON.stringify({before,during},null,2));
 if(baseline){assert.equal(during.active,'syn');assert.equal(during.verse?.mode,'syn');assert.equal(during.verse?.text,before.verse.text);assert(during.count>0)}
 else{assert.equal(during.active,'syn');assert.equal(during.count,0);assert.equal(during.verse,null);assert.match(during.reader,/Загрузка текста/);assert.match(during.source,/Синодальный/);assert.equal(await p.evaluate(()=>window.__verseInfo(window.__oldVerse)),null)}
 permit();await p.waitForFunction(()=>document.querySelector('#brReader .br-src.syn'));
 const after=await info();console.log(JSON.stringify({after},null,2));assert.equal(after.active,'syn');assert.equal(after.verse,null);assert(after.count>0);
 if(!baseline){
  let release,seen;const held=new Promise(r=>release=r),arrived=new Promise(r=>seen=r);
  await ctx.route('**/data/rbo/rom.js',async r=>{seen();await held;await r.continue()});
  const switchTo=async mode=>{await p.locator('#brRt').click();await p.locator('#brRb [data-a=mode]').click();await p.locator('#brPop [data-m='+mode+']').click()};
  await switchTo('rbo');await arrived;assert.equal((await info()).count,0);
  await switchTo('cass');await p.locator('#brv-25 .br-src.cass').waitFor({state:'attached'});
  release();await p.waitForFunction(()=>!!window.NTDATA.rbo.rom);const recovered=await info();
  assert.equal(recovered.active,'cass');assert.equal(recovered.count,27);assert.equal(recovered.verse.text,before.verse.text);
  console.log('PASS rapid Synodal → pending RBO → Cassian; late RBO does not overwrite current edition.');
  // A new tab with a deliberately withheld initial book must not trigger
  // the saints gallery's existing reader-ready title gate before load.
  let startRelease,startSeen;const startHeld=new Promise(r=>startRelease=r),startArrived=new Promise(r=>startSeen=r);
  await ctx.route('**/data/cass/rom.js',async r=>{startSeen();await startHeld;await r.continue()},{times:1});
  const fresh=await ctx.newPage();fresh.setDefaultTimeout(12000);
  await fresh.goto(origin,{waitUntil:'domcontentloaded'});await startArrived;
  const startup=await fresh.evaluate(()=>({title:document.querySelector('#brChapterTitle').textContent,hidden:document.querySelector('#vaheSaints')?.hidden??null,verses:document.querySelectorAll('#brReader .br-verse').length}));
  assert.equal(startup.title,'');assert.equal(startup.verses,0);assert.ok(startup.hidden===true||startup.hidden===null);startRelease();
  await fresh.waitForFunction(()=>document.querySelector('#brv-25')&&!document.querySelector('#vaheSaints')?.hidden);
  console.log('PASS startup: empty pending reader, optional saints gallery remains hidden until real reader render.');
  await ctx.route('**/data/rbo/rom.js',r=>r.abort(),{times:1});
  await fresh.locator('#brRt').click();await fresh.locator('#brRb [data-a=mode]').click();await fresh.locator('#brPop [data-m=rbo]').click();
  await fresh.locator('#brReader button').filter({hasText:'Ошибка загрузки. Повторить'}).waitFor();
  assert.equal(await fresh.locator('#brReader .br-verse').count(),0);
  assert.equal(await fresh.evaluate(()=>window.__activeTranslation()),'rbo');
  await fresh.locator('#brReader button').filter({hasText:'Ошибка загрузки. Повторить'}).click();
  await fresh.locator('#brReader .br-src.rbo').first().waitFor({state:'attached'});assert.equal(await fresh.evaluate(()=>window.__activeTranslation()),'rbo');
  console.log('PASS selected RBO load failure stays honest, retry renders RBO.');
 }
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
