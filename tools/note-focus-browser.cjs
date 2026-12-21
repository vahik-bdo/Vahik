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
 const c=await browser.newContext({viewport:{width:Number(process.env.WIDTH||1440),height:Number(process.env.HEIGHT||900)},isMobile:Number(process.env.WIDTH||1440)<600,hasTouch:Number(process.env.WIDTH||1440)<600,reducedMotion:'reduce',locale:'ru-RU',serviceWorkers:offline?'allow':'block'});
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
    if(Number(process.env.WIDTH||1440)<600){ await p.locator('#mbMore').click();await p.locator('#vaheMobileMore [data-tab=\"1\"]').click();await p.locator('#vaheMobileMore [data-action=\"'+ids[1]+'\"]').click(); } else {
    if(!(await p.locator('#dock').getAttribute('class')||'').split(/\s+/).includes('open'))await p.locator('#dt').click();
    await p.locator('#'+ids[1]).click(); }
  }
  await p.locator('#'+ids[0]+'.open').waitFor();
 }
 async function beginNote(p,value){await openList(p,'notes');await p.locator('#bNew').click();await p.waitForFunction(()=>document.activeElement===document.querySelector('#modal #mt'));await p.locator('#modal #mt').fill(value);}
 async function note(p,value){await beginNote(p,value);await p.locator('#modal #ms').click();await p.locator('#modal:not(.open)').waitFor({state:'attached'});}
 const value='Синтетическая заметка A',other='Синтетическая заметка B';
 await a.evaluate(()=>scrollTo({top:700,behavior:'instant'}));await a.waitForFunction(()=>scrollY>500);await note(a,value);await openList(a,'notes');
 const edit=a.locator('#notes [data-edit]').first();
 await edit.focus();
 const before=await a.evaluate(()=>({focus:document.activeElement.outerHTML.slice(0,120),y:scrollY}));
 await note(b,other);await a.waitForFunction(()=>document.querySelectorAll('#notes .nn-t').length===2);
 const after=await a.evaluate(()=>({focus:document.activeElement.outerHTML.slice(0,120),y:scrollY}));
 console.log('focus update',JSON.stringify({before,after}));
 assert.equal(await a.evaluate(()=>document.activeElement.closest('.nn')?.querySelector('.nn-t').textContent),value);
 assert.equal(before.y,after.y);
 const firstId=await a.locator('#notes .nn').filter({hasText:value}).getAttribute('data-id');
 await a.locator('[data-edit="'+firstId+'"]').click();
 await a.locator('#modal #mt').fill(value+' edit');
 await a.locator('#modal #ms').click();await a.locator('#modal:not(.open)').waitFor({state:'attached'});
 await a.waitForFunction(id=>document.activeElement.dataset.edit===id,firstId);
 console.log('PASS focus returned to saved note',firstId);
 await a.locator('[data-edit="'+firstId+'"]').click();
 await a.locator('#modal #mt').fill('draft');await note(b,'C');await a.waitForFunction(()=>document.querySelectorAll('#notes .nn-t').length===3);
 await a.bringToFront();await a.locator('#modal #mc').click();await a.locator('#modal:not(.open)').waitFor({state:'attached'});
 await a.waitForFunction(id=>document.activeElement.dataset.edit===id,firstId);
 console.log('PASS cancel after another tab changes list restores original note');
 await a.locator('[data-edit="'+firstId+'"]').focus();
 await b.locator('[data-del="'+firstId+'"]').click();
 await a.waitForFunction(id=>!document.querySelector('[data-edit="'+id+'"]'),firstId);
 assert.ok(await a.evaluate(()=>document.activeElement.matches('#notes [data-edit]')));
 assert.equal(await a.evaluate(()=>scrollY),before.y);
 console.log('PASS external deletion focuses an adjacent live note; reading scroll unchanged');
 assert.deepEqual(errors,[]);
 }finally{await browser.close();server.closeAllConnections();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
