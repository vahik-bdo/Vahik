/* Local browser regression for exact Bible addresses and editorial notes.
   node search-references.cjs <site root>; optionally set AUDIT_CHROME. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const req=process.env.AUDIT_NODE_MODULES?require('node:module').createRequire(path.join(process.env.AUDIT_NODE_MODULES,'audit.cjs')):require;
const { chromium }=req('playwright');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),local=http.createServer((req,res)=>{
  const p=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname),f=p===root?path.join(root,'index.html'):p;
  if(!f.startsWith(root+path.sep)||!fs.statSync(f,{throwIfNoEntry:false})?.isFile()){res.writeHead(404).end();return}
  const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp','.mp3':'audio/mpeg','.webmanifest':'application/manifest+json'}[path.extname(f)];
  res.writeHead(200,{'Content-Type':type||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(res);
});
(async()=>{
 await new Promise((ok,bad)=>{local.on('error',bad);local.listen(0,'127.0.0.1',ok)});
 const url='http://127.0.0.1:'+local.address().port+'/', errors=[];
 const browser=await chromium.launch({headless:true,...(process.env.AUDIT_CHROME?{executablePath:process.env.AUDIT_CHROME}:{}),args:['--disable-dev-shm-usage','--no-sandbox']});
 try{
 const results='#brSearchResults', input='#brSearchInput';
 async function start(lang,mode,clean=false){
  const ctx=await browser.newContext({locale:lang,viewport:{width:1440,height:900},reducedMotion:'reduce',serviceWorkers:'block'});
  await ctx.route(u=>!u.href.startsWith(url),r=>r.abort());
  if(!clean)await ctx.addInitScript(({lang,mode})=>{
   localStorage.setItem('vahik-first-run-reset-20261211','1');localStorage.setItem('nt-cass-default','1');
   localStorage.setItem('langChosen','1');localStorage.setItem('tourDone','1');sessionStorage.setItem('prayed','1');sessionStorage.setItem('hintShown','1');
   localStorage.setItem('theo-reader-v1',JSON.stringify({lang,autoMig:1,autoTheme:false,theme:'dark-black'}));
   localStorage.setItem('nt-reader-integrated-v2',JSON.stringify({book:'mt',chapter:1,mode}));
  },{lang,mode});
  const page=await ctx.newPage();page.setDefaultTimeout(9000);
  page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(url,{waitUntil:'domcontentloaded'});
  if(clean){
   await page.locator('#lpk').getByRole('button',{name:'Deutsch',exact:true}).click();
   await page.locator('#pb').click();
  }
  await page.locator('#brReader #brv-1').waitFor();
  await page.waitForFunction(l=>document.documentElement.lang===l,lang);
  return {ctx,page};
 }
 async function search(p){
  if(await p.locator('#brSearchBtn').isVisible())await p.locator('#brSearchBtn').click();
  else {
   if(!(await p.locator('#brRail').getAttribute('class')||'').split(/\s+/).includes('open'))await p.locator('#brRt').click();
   await p.locator('#brRb [data-a=find]').click();
  }
  await p.locator('#brSearch.open').waitFor();
 }
 async function query(p,s,check){
  if(await p.locator(input).inputValue()){await p.locator('#brSearchClear').click();await p.waitForFunction(()=>document.querySelector('#brSearchResults').children.length===0)}
  await p.locator(input).fill(s);await p.waitForFunction(check,undefined,{timeout:20000});
 }
 const hasHit=()=>!!document.querySelector('#brSearchResults .br-result'), none=()=>document.querySelector('#brSearchResults .br-empty')?.textContent==='Nichts gefunden';
 async function exact(p,s,refs){
  await query(p,s,hasHit);
  const titles=await p.locator(results+' .br-result > b').allTextContents();
  assert.deepEqual(titles.map(x=>x.split(' · ')[0]),refs,s);
  assert.equal(await p.locator(results+' .part').count(),0,s);assert.equal(await p.locator(results+' .br-sect-sub').count(),0,s);
 }
 const {ctx,page}=await start('de','elb',true);
 await search(page);
 const bookRequests=[];page.on('request',r=>{const m=/\/data\/elb\/(\w+)\.js/.exec(r.url());if(m)bookRequests.push(m[1]);});
 await exact(page,'Johannes 3:16',['Johannes 3:16']);
 // A cold address fetches John, not all 27 books.
 assert.deepEqual([...new Set(bookRequests)],['jn']);
 await exact(page,'Johannes 3,16',['Johannes 3:16']);
 await exact(page,'Johannes3:16',['Johannes 3:16']);
 await exact(page,'Johannes 3:15–17',['Johannes 3:15','Johannes 3:16','Johannes 3:17']);
 for(const invalid of ['Johannes 3:99','Johannes 3:0','Johannes 3:16–99','Johannes 3:17–16','Johannes 45:1','Johannes 0:1']){
  await query(page,invalid,none);assert.equal(await page.locator(results+' .br-result').count(),0,invalid);
 }
 await query(page,'Johannes 3',hasHit);assert.equal(await page.locator(results+' .br-result').count(),7);
 assert.equal(await page.locator(results+' .br-result').last().locator('b').textContent(),'Kapitel öffnen: Johannes 3');
 await exact(page,'Johannes 3:16',['Johannes 3:16']);
 await page.locator(results+' .br-result').click();
 await page.waitForFunction(()=>document.querySelector('#brChapterTitle').textContent==='Johannes 3'&&document.querySelector('#brv-16.target'));
 assert.match(await page.locator('#brv-16 .br-vtext').textContent(),/Denn also hat Gott/);
 console.log('PASS DE entry: onboarding → search; colon, compact, comma, range, chapter, 6 invalid references, navigation; cold fetch',bookRequests);
 await search(page);
 await exact(page,'Galater 2:16',['Galater 2:16']);
 assert.doesNotMatch(await page.locator(results+' .br-result span').textContent(),/Grundsatz|\{/);
 await page.locator(results+' .br-result').click();
 await page.waitForFunction(()=>document.querySelector('#brChapterTitle').textContent==='Galater 2'&&document.querySelector('#brv-16.target'));
 const noteCounts=await page.evaluate(async()=>{
  const out=[];
  for(const v of [2,6,8,16]){
   const row=document.querySelector('#brv-'+v),raw=NTDATA.elb.gal[2][v],main=row.querySelector('.br-ed-text'),line=main.textContent,note=row.querySelector('[role=note]');
   const originals=[...raw.matchAll(/\{([^{}]+)\}/g)].map(m=>m[1]);
   const shown=[...note.querySelectorAll('.br-ed-item')].map(x=>x.textContent.replace(/^\d+\s*/,''));
   const clean=raw.replace(/\{[^{}]+\}/g,' ').replace(/\s+/g,' ').replace(/\s+([,.;:!?)])/g,'$1').trim();
   const expected=clean===line&&JSON.stringify(shown)===JSON.stringify(originals)&&main.querySelectorAll('.br-ed-mark').length===originals.length&&getComputedStyle(note).display==='block'&&window.__verseInfo(row).text===clean&&await window.__verseText('gal',2,v,2,v)===clean;
   out.push([v,shown.length,expected]);
  }
  return out;
 });
 assert.deepEqual(noteCounts,[[2,1,true],[6,1,true],[8,2,true],[16,4,true]]);
 console.log('PASS Gal 2 canonical words, note order & contents, reference cues, sharing and parallel display',JSON.stringify(noteCounts));
 await search(page);
 await query(page,'"getrennt von den übrigen"',none);
 await query(page,'"auf dem Grundsatz"',none);
 await query(page,'Gnade',hasHit);
 assert.match(await page.locator(results+' mark').first().textContent(),/gnad/i);
 console.log('PASS two Elberfelder editorial-only phrase queries return no results; Gnade results:',await page.locator(results+' .br-sect-n').first().textContent());
 await ctx.close();
 const {page:retry,ctx:rc}=await start('en','nasb');
 let first=true;
 await rc.route('**/data/nasb/jn.js',r=>{if(!first)return r.continue();first=false;return r.abort();});
 await search(retry);
 await query(retry,'John 3:16',()=>!!document.querySelector('#brSearchResults .btn'));
 assert.match(await retry.locator(results+' .btn').textContent(),/Retry/);
 await retry.locator(results+' .btn').click();
 await retry.waitForFunction(hasHit);
 assert.equal(await retry.locator(results+' .br-result > b').textContent(),'John 3:16 · NASB');
 // A stale single-book fetch must not overwrite the newer, already-loaded address.
 let release;const delayed=new Promise(ok=>release=ok);
 await rc.route('**/data/nasb/gal.js',async r=>{await delayed;await r.continue()});
 const requested=retry.waitForRequest('**/data/nasb/gal.js');
 await retry.locator(input).fill('Galatians 2:16');await requested;
 const response=retry.waitForResponse('**/data/nasb/gal.js');
 await exact(retry,'John 3:17',['John 3:17']);release();await response;
 await retry.waitForFunction(()=>!!window.NTDATA?.nasb?.gal);
 assert.equal(await retry.locator(results+' .br-result > b').textContent(),'John 3:17 · NASB');
 await rc.close();
 console.log('PASS exact-reference retry and stale query suppression');
 for(const [lang,mode,q,expect] of [['ru','cass','Иоанн 3:16','Иоанн 3:16'],['en','nasb','John 3:16','John 3:16'],['hy','arar','Հովհաննես 3:16','Հովհաննես 3:16'],['ru','rbo','Марк 3:15','Марк 3:14–16']]){
  const {page:p,ctx:c}=await start(lang,mode);await search(p);await exact(p,q,[expect]);await p.locator(results+' .br-result').click();
  await p.waitForFunction(v=>!!document.querySelector('#brv-'+v+'.target'),mode==='rbo'?14:16);
  console.log('PASS',lang,mode,q,'→',expect);
  if(mode!=='rbo'){
   const word={ru:'любовь',en:'grace',hy:'սեր'}[lang];
   await search(p);await query(p,word,hasHit);assert.ok(await p.locator(results+' mark').count()>0,word);
   console.log('PASS',lang,'ordinary word query:',word);
  }
  await c.close();
 }
 assert.deepEqual(errors,[]);console.log('PASS no JS errors in tested flows');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>local.close());
