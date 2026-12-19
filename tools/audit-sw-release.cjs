// node tools/audit-sw-release.cjs /path/to/built-site  (requires Playwright + Chromium)
// No live services: exercise the real deployed worker, on a Pages-style subpath.
const fs = require('node:fs/promises'), path = require('node:path'), http = require('node:http');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const root = path.resolve(process.argv[2] || '_site');
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.woff2':'font/woff2','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png'};
async function main() {
 let release, unavailable = false;
 const server = http.createServer(async (req,res) => {
  try {
   const url = new URL(req.url, 'http://local');
   if (!url.pathname.startsWith('/reader/')) { res.writeHead(404).end(); return }
   const file = url.pathname.slice(8) || 'index.html';
   if (file === 'start.html') { res.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html><title>Test host</title>');return }
   if (unavailable && file === 'index.html') { res.writeHead(503).end('maintenance');return }
   const target = path.resolve(root,file);
   if (!target.startsWith(root+path.sep)) {res.writeHead(404).end();return}
   let body = await fs.readFile(target);
   if (release && file==='audio-v2/manifest.json') {
    const m=JSON.parse(body); m.revisionId=release; body=JSON.stringify(m);
   }
   res.writeHead(200, {'Content-Type':types[path.extname(file)] || 'application/octet-stream','Cache-Control':'no-store'}).end(body);
  } catch {res.writeHead(404).end()}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r)); let browser;
 try {
  const base='http://127.0.0.1:'+server.address().port+'/reader/';
  browser=await chromium.launch({executablePath:process.env.AUDIT_CHROME || undefined,args:['--no-sandbox','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});
  const ctx=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
  const p=await ctx.newPage();p.setDefaultTimeout(15000);
  await p.goto(base+'start.html'); await p.evaluate(async()=>{await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready});
  await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
  const failures=[];
  async function check(name,fn) { try {await fn(); console.log('PASS',name)} catch(e){failures.push(name);console.error('FAIL',name,e.message)} }
  const read=()=>p.evaluate(async()=>{const r=await fetch('audio-v2/manifest.json',{cache:'no-cache'});return (await r.json()).revisionId});
  const original=await read(); release='local-catalog-release-B';
  assert.notEqual(original,release);
  await check('catalog-only update is visible on a subsequent request',async()=>assert.equal(await read(),release));
  await ctx.setOffline(true);
  await check('cached current catalogue survives network loss',async()=>assert.equal(await read(),release));
  await check('installed torch asset works offline before first view',async()=>{
   const [s,t]=await p.evaluate(async()=>{const r=await fetch('assets/torch/flame.webp');return [r.status,r.headers.get('Content-Type')]});
   assert.equal(s,200);assert.equal(t,'image/webp');
  });
  await ctx.setOffline(false);
  await p.goto(base+'manifest.webmanifest'); // ordinary navigation to another published document
  await ctx.setOffline(true);
  await check('a direct manifest visit cannot replace the offline reader',async()=>{
   const r=await p.goto(base+'index.html?launch=offline',{waitUntil:'domcontentloaded'});
   assert.match(r.headers()['content-type'],/text\/html/);await p.locator('#brReader').waitFor({state:'attached'});
  });
  await ctx.setOffline(false); unavailable=true;
  await check('a transient 503 at launch uses the installed reader',async()=>{
   const r=await p.goto(base,{waitUntil:'domcontentloaded'});assert.equal(r.status(),200);await p.locator('#brReader').waitFor({state:'attached'});
  });
  assert.deepEqual(failures,[],'regressions: '+failures.join('; '));
 } finally {await browser?.close();server.closeAllConnections();await new Promise(r=>server.close(r))}
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
