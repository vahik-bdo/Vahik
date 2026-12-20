/* Run only against an isolated local fixture: node tools/persistence-browser.cjs <site root>. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),site=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const baseline=process.env.EXPECT_BASELINE==='1',offline=process.env.OFFLINE==='1';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp','.webmanifest':'application/manifest+json','.png':'image/png'};
const KEYS={likes:'theo-likes-v1',notes:'theo-reader-v1',pos:'theo-pos',reader:'nt-reader-integrated-v2'};
const server=http.createServer((q,r)=>{const u=new URL(q.url,'http://localhost'),f=path.resolve(site,'.'+(u.pathname==='/'?'/index.html':u.pathname));
 if(!f.startsWith(site+path.sep)||!fs.statSync(f,{throwIfNoEntry:false})?.isFile())return r.writeHead(404).end();
 r.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r);
});
(async()=>{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.AUDIT_CHROME||'/tmp/chromium',args:['--disable-dev-shm-usage','--disable-gpu','--no-sandbox','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
 const c=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce',locale:'ru-RU',serviceWorkers:offline?'allow':'block'});
 try{
 await c.route(u=>u.origin!==origin,r=>r.abort());
 await c.addInitScript(()=>{
  for(const k of ['vahik-first-run-reset-20261211','defMig3','fontMig2','langChosen','tourDone','nt-cass-default'])localStorage[k]='1';
  if(!localStorage['theo-reader-v1'])localStorage['theo-reader-v1']=JSON.stringify({lang:'ru',theme:'dark-black',particles:'off',autoMig:1,autoTheme:false,notes:[]});
  if(!localStorage['nt-reader-integrated-v2'])localStorage['nt-reader-integrated-v2']=JSON.stringify({book:'jn',chapter:3,mode:'cass'});
  sessionStorage.prayed='1';sessionStorage.hintShown='1';localStorage['hintsDone-v1']=JSON.stringify({zen:true,cross:true,rail:true,dock:true,com:true});
  window.addEventListener('storage',event=>{if(window.__delayFavorites&&event.key==='theo-likes-v1')event.stopImmediatePropagation();});
 });
 const errors=[];
 async function tab(){const p=await c.newPage();p.setDefaultTimeout(16000);p.on('pageerror',e=>errors.push(e.message));await p.goto(origin,{waitUntil:'domcontentloaded'});await ready(p);return p;}
 async function ready(p){await p.locator('#brv-1 .br-vtext').waitFor();await p.waitForFunction(()=>document.documentElement.classList.contains('rdy'));assert.equal(await p.locator('#brChapterTitle').textContent(),'Иоанн 3');}
 const a=await tab(),b=await tab();
 const get=(p,key)=>p.evaluate(name=>JSON.parse(localStorage.getItem(name)),key);
 const likes=async p=>(await get(p,KEYS.likes)||[]).map(x=>x.v).sort((a,b)=>a-b);
 const notes=async p=>(await get(p,KEYS.notes)).notes.map(x=>x.t).sort();
 const setFavorite=async(p,v)=>{
  const verse=p.locator('#brv-'+v);await verse.scrollIntoViewIfNeeded();await verse.hover();
  await verse.locator('.br-vtext').dblclick();
 };
 async function openList(p,kind){
  const ids=kind==='notes'?['npanel','bNotes']:['hpanel','bHeart'];
  if(!(await p.locator('#'+ids[0]).getAttribute('class')||'').split(/\s+/).includes('open')){
    if(!(await p.locator('#dock').getAttribute('class')||'').split(/\s+/).includes('open'))await p.locator('#dt').click();
    await p.locator('#'+ids[1]).click();
  }
  await p.locator('#'+ids[0]+'.open').waitFor();
 }
 async function beginNote(p,value){await openList(p,'notes');await p.locator('#bNew').click();await p.waitForFunction(()=>document.activeElement===document.querySelector('#modal #mt'));await p.locator('#modal #mt').fill(value);}
 async function note(p,value){await beginNote(p,value);await p.locator('#modal #ms').click();await p.locator('#modal:not(.open)').waitFor({state:'attached'});}
 const one='Тест <cite>сноска</cite> & «кавычки»',two='Вторая синтетическая заметка',draft='Черновик при исчерпании хранилища',other='Новое из другой вкладки во время отказа записи';
 await setFavorite(a,1);
 assert.deepEqual(await likes(a),[1]);
 if(!baseline)await b.waitForFunction(()=>document.querySelector('#brv-1 .br-like')?.getAttribute('aria-pressed')==='true');
 await setFavorite(b,2);
 assert.deepEqual(await likes(a),baseline?[2]:[1,2]);
 console.log(baseline?'BASE loss: B overwrote A favorite with old list':'PASS both bookmarks and cross-tab indicator');
 if(!baseline){
  // Keep B stale while A writes, so this checks the write path as well as the storage event.
  await b.evaluate(()=>{window.__delayFavorites=true;});
  await setFavorite(a,3);
  assert.equal(await b.locator('#brv-3 .br-like').getAttribute('aria-pressed'),'false');
  await setFavorite(b,4);assert.deepEqual(await likes(b),[1,2,3,4]);
  await b.evaluate(()=>{window.__delayFavorites=false;});
  await setFavorite(b,4);await a.waitForFunction(()=>document.querySelector('#brv-4 .br-like')?.getAttribute('aria-pressed')==='false');
  await setFavorite(a,3);await b.waitForFunction(()=>document.querySelector('#brv-3 .br-like')?.getAttribute('aria-pressed')==='false');
  console.log('PASS latest stored list is merged even when tab notification is delayed');
  await openList(b,'favorites');await b.locator('.hv-del').last().click();
  await a.waitForFunction(()=>document.querySelector('#brv-1 .br-like')?.getAttribute('aria-pressed')==='false');
  assert.deepEqual(await likes(a),[2]);
  console.log('PASS list deletion preserves other tab favorite and updates live');
 }
 await note(a,one);await note(b,two);await a.waitForFunction(()=>document.querySelectorAll('#notes .nn-t').length===2);
 assert.deepEqual(await notes(a),[one,two].sort());
 assert.equal(await a.locator('#notes .nn-t').filter({hasText:one}).textContent(),one);
 assert.equal(await a.locator('#notes .nn-t cite').count(),0);
 console.log('PASS ordinary note merge in two tabs, literal harmless markup');
 const blockNotes=p=>p.evaluate(k=>{
  const old=Storage.prototype.setItem;window.__restoreStorage=()=>{Storage.prototype.setItem=old};
  Storage.prototype.setItem=function(key,v){if(this===localStorage&&key===k)throw new DOMException('fixture quota limit','QuotaExceededError');return old.call(this,key,v);};
 },KEYS.notes);
 await beginNote(a,draft);
 await blockNotes(a);
 await a.locator('#modal #ms').click();
 if(baseline)await a.locator('#modal:not(.open)').waitFor({state:'attached'});
 else{
  await a.locator('#modal.open').waitFor();assert.equal(await a.locator('#modal #mt').inputValue(),draft);
  assert.match(await a.locator('#modal #mcnt').textContent(),/Не удалось сохранить/);
  assert.equal(await a.locator('#modal #ms').isEnabled(),true);
 }
 assert.equal((await notes(a)).includes(draft),false);
 console.log(baseline?'BASE loss: modal hid the draft despite no persistent save':'PASS quota failure keeps the draft and offers retry');
 if(!baseline){
  await note(b,other);
  assert.equal(await a.locator('#modal #mt').inputValue(),draft);
 }
 await a.evaluate(()=>window.__restoreStorage());
 if(!baseline){
  await a.locator('#modal #ms').click();await a.locator('#modal:not(.open)').waitFor({state:'attached'});
  assert.deepEqual(await notes(b),[one,two,draft,other].sort());
  console.log('PASS draft persists and merges after retry');
  await openList(a,'notes');
  await a.locator('#notes .nn-t').filter({hasText:one}).click();
  await a.waitForFunction(()=>document.activeElement===document.querySelector('#modal #mt'));
  // The uncommitted edit must not mutate the saved note in place.
  const edited=one+' (правка)';
  await a.locator('#modal #mt').fill(edited);await blockNotes(a);
  await a.locator('#modal #ms').click();
  assert.equal(await a.locator('#modal #mt').inputValue(),edited);
  assert.deepEqual(await notes(b),[one,two,draft,other].sort());
  await a.evaluate(()=>window.__restoreStorage());
  await a.locator('#modal #ms').click();await a.locator('#modal:not(.open)').waitFor({state:'attached'});
  assert.deepEqual(await notes(b),[edited,two,draft,other].sort());
  console.log('PASS failed edit leaves the old stored note intact, and retry replaces it once');
 }
 const search=await tab();
 if(await search.locator('#brSearchBtn').isVisible())await search.locator('#brSearchBtn').click();
 else {
  if(!(await search.locator('#brRail').getAttribute('class')||'').split(/\s+/).includes('open'))await search.locator('#brRt').click();
  await search.locator('#brRb [data-a=find]').click();
 }
 const query='"<cite>контрольнаястрокавахе</cite>"';
 await search.locator('#brSearchInput').fill(query);
 await search.waitForFunction(()=>/Ничего не найдено/.test(document.querySelector('#brSearchResults')?.textContent));
 assert.equal(await search.locator('#brSearchInput').inputValue(),query);
 assert.equal(await search.locator('#brSearchResults cite').count(),0);
 console.log('PASS search query with harmless markup was not parsed as DOM');
 await search.close();
 if(offline){
  await a.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:35000});
  await a.waitForFunction(async()=>!!(await(await caches.open('nz-data-v1')).match(new URL('data/cass/jn.js',document.baseURI))));
 }
 await a.keyboard.press('Escape');await a.evaluate(()=>scrollTo({top:1070,behavior:'instant'}));
 await a.waitForFunction(k=>+(localStorage.getItem(k)||0)>800,KEYS.pos);
 const y=await a.evaluate(()=>scrollY);
 if(offline)await c.setOffline(true);
 const res=await a.reload({waitUntil:'domcontentloaded'});assert.equal(res.status(),200);await ready(a);
 await a.waitForFunction(y=>Math.abs(y-scrollY)<=2,y);
 assert.deepEqual(await likes(a),[2]);
 const restored=await a.locator('#notes .nn-t').allTextContents();
 assert.deepEqual(restored.sort(),(baseline?[one,two]:[one+' (правка)',two,draft,other]).sort());
 assert.deepEqual(errors,[]);
 console.log('PASS chapter, desktop reading position, notes and favorites after '+(offline?'offline':'normal')+' reload',y);
 }finally{await browser.close();server.closeAllConnections();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
