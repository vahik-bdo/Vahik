/* Local SW build vs. build check. bash: AUDIT_CHROME=/path/to/chromium node tools/sw-core-cache.cjs /built/a /built/b */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const sites=process.argv.slice(2).map(p=>path.resolve(p));assert.equal(sites.length,2);
const version=sites.map(p=>/const BUILD = '([^']+)'/.exec(fs.readFileSync(path.join(p,'sw.js'),'utf8'))[1]);
let choice=0, hits=new Map();
const mime={js:'text/javascript',html:'text/html',css:'text/css',json:'application/json',webmanifest:'application/manifest+json',woff2:'font/woff2',svg:'image/svg+xml',webp:'image/webp',png:'image/png'};
const server=http.createServer((q,r)=>{
 const u=new URL(q.url,'http://fixture');
 if(!u.pathname.startsWith('/reader/'))return r.writeHead(404).end();
 const name=u.pathname.slice(8)||'index.html',f=path.resolve(sites[choice],name);
 if(name==='test-entry.html')return r.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html><title>Fixture</title>');
 if(!f.startsWith(sites[choice]+path.sep)||!fs.statSync(f,{throwIfNoEntry:false})?.isFile())return r.writeHead(404).end();
 hits.set(name+u.search,1+(hits.get(name+u.search)||0));
 r.writeHead(200,{'Content-Type':mime[name.split('.').at(-1)]||'application/octet-stream','Cache-Control':'no-store'});
 fs.createReadStream(f).pipe(r);
});
const clean=async ctx=>ctx.addInitScript(()=>{
 localStorage['vahik-first-run-reset-20261211']='1';localStorage.langChosen='1';localStorage.tourDone='1';localStorage['nt-cass-default']='1';
 sessionStorage.prayed='1';sessionStorage.hintShown='1';
 localStorage['theo-reader-v1']=JSON.stringify({lang:'ru',theme:'dark-black',autoMig:1,autoTheme:false});
 localStorage['nt-reader-integrated-v2']=JSON.stringify({book:'mt',chapter:5,mode:'cass'});
});
(async()=>{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 const origin='http://127.0.0.1:'+server.address().port,base=origin+'/reader/';
 const b=await chromium.launch({executablePath:process.env.AUDIT_CHROME||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
 const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});await clean(ctx);
 try{
  const p=await ctx.newPage();p.setDefaultTimeout(40000);await p.goto(base+'test-entry.html');
  await p.evaluate(async()=>{await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});await navigator.serviceWorker.ready});
  await p.waitForFunction(()=>navigator.serviceWorker.controller);
  const cacheNames=()=>p.evaluate(()=>caches.keys());
  const inventory=build=>p.evaluate(async build=>{
   const c=await caches.open('nz-core-'+build),keys=await c.keys();let bytes=0,duplicateBytes=0,duplicates=0;
   for(const req of keys){const n=(await (await c.match(req)).arrayBuffer()).byteLength;bytes+=n;if(new URL(req.url).search==='?v='+build){duplicates++;duplicateBytes+=n;}}
   return {entries:keys.length,bytes,duplicates,duplicateBytes};
  },build);
  const checkUrl=async url=>{
   const seen=hits.get(url)||0;
   const value=await p.evaluate(async x=>{
    const r=await fetch(x,{cache:'no-store'}),buf=await r.arrayBuffer();
    const sum=[...new Uint8Array(await crypto.subtle.digest('SHA-256',buf))].map(b=>b.toString(16).padStart(2,'0')).join('');
    return {status:r.status,sum};
   },url);
   return {...value,network:(hits.get(url)||0)-seen};
  };
  const a=await inventory(version[0]);assert.ok(a.duplicates>0);
  choice=1;
  await p.evaluate(()=>new Promise(async(ok,err)=>{
   const r=await navigator.serviceWorker.ready;
   const timeout=setTimeout(()=>err(new Error('no upgraded controller')),20000);
   navigator.serviceWorker.addEventListener('controllerchange',()=>{clearTimeout(timeout);ok();},{once:true});
   try{await r.update()}catch(e){err(e)}
  }));
  await p.waitForFunction(async(a)=>(await caches.keys()).every(key=>key!=='nz-core-'+a),version[0]);
  const testBeforeAlias=await inventory(version[1]);assert.equal(testBeforeAlias.duplicates,0);
  assert.equal(a.entries-a.duplicates,testBeforeAlias.entries);
  const typical=['css/app.css','js/reader.js','js/app.js','assets/reflections/cross/relief.js'];
  for(const u of typical)for(const s of ['', '?v='+version[1]]){
   const got=await checkUrl(u+s);assert.equal(got.status,200);assert.equal(got.network,0,u+s);
   assert.equal(got.sum,crypto.createHash('sha256').update(fs.readFileSync(path.join(sites[1],u))).digest('hex'),u+s);
  }
  for(const s of ['?v='+version[0], '?v='+version[1]+'&extra=1','?external=1']){
   assert.equal((await checkUrl('js/reader.js'+s)).network,1,s);
  }
  assert.ok((await cacheNames()).includes('nz-data-v1'));
  await p.goto(base,{waitUntil:'domcontentloaded'});await p.locator('#brv-1 .br-vtext').waitFor();
  const text=await p.locator('#brv-1 .br-vtext').textContent();
  await p.waitForFunction(async()=>!!(await(await caches.open('nz-data-v1')).match(new URL('data/cass/mt.js',document.baseURI))));
  await ctx.setOffline(true);
  for(const u of typical)for(const s of ['', '?v='+version[1]])assert.equal((await checkUrl(u+s)).status,200,u+s);
  await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(t=>document.querySelector('#brv-1 .br-vtext')?.textContent===t,text);
  console.log(JSON.stringify({a,candidate:testBeforeAlias,bytesSaved:a.bytes-testBeforeAlias.bytes,offlineFirstVerseMatches:true,updateAndMismatchedAliases: true},null,2));
 }finally{await b.close();server.closeAllConnections();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
