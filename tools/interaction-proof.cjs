/* Small real-input regression around stages the bulk CDP sweep found. */
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert/strict'),{chromium}=require('playwright');
const siteRoot=path.resolve(process.argv[2]),prefix=process.argv[3],target=path.resolve(process.argv[4]||'.');
const src=fs.readFileSync(path.join(siteRoot,'tools/audio-audit-player.cjs'),'utf8');
const init='('+src.split('await ctx.addInitScript(')[1].split('});\n  const p=')[0]+'})();';
const server=http.createServer((q,r)=>{const f=path.join(siteRoot,new URL(q.url,'http://local').pathname.replace(/^\/$/,'/index.html'));if(!fs.existsSync(f)||!fs.statSync(f).isFile())return r.writeHead(404).end();r.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2','.jpg':'image/jpeg','.webp':'image/webp'})[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r)});
const info=e=>{const box=x=>{const r=x.getBoundingClientRect();return [r.x,r.y,r.width,r.height]};const s=getComputedStyle(e),p=getComputedStyle(e,'::before');return {rect:box(e),svg:e.querySelector('svg')?box(e.querySelector('svg')):null,transform:s.transform,scale:s.scale,translate:s.translate,bg:s.backgroundColor,color:s.color,outline:s.outlineStyle,animation:s.animationName,pseudo:[e.matches(':hover'),e.matches(':active'),e.matches(':focus-visible')],before:[p.transform,p.width,p.height],body:document.body.className}};
const diff=(x,y)=>Math.max(...x.map((v,i)=>Math.abs(v-y[i])));
(async()=>{fs.mkdirSync(target,{recursive:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));let url='http://127.0.0.1:'+server.address().port;
const b=await chromium.launch({executablePath:process.env.AUDIT_CHROME||(fs.existsSync(path.join(__dirname,'chromium'))?path.join(__dirname,'chromium'):undefined),args:['--disable-gpu','--no-sandbox','--disable-dev-shm-usage']});const lines=[];
try{
 const profiles=[[360,1,true],[360,2,true],[360,3,true],[768,1,false],[768,1.25,false],[768,1.5,false],[768,2,false],[768,3,false],[1440,1,false],[1440,2,false],[1440,3,false]];
 for(const profile of (process.env.AUDIT_SAMPLE==='1'?profiles.filter(p=>p[1]===2):profiles)){
  const [w,d,t]=profile;const h=w===360?800:w===768?1024:900;
  const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:d,hasTouch:t,isMobile:t,serviceWorkers:'block'});
  const p=await c.newPage();p.setDefaultTimeout(6500);
  const run={w,d,t};
  try{
   await c.route(u=>u.origin!==url,r=>r.abort());await c.addInitScript(init);
   await p.goto(url+'/?lite=0',{waitUntil:'domcontentloaded',timeout:25000});await p.locator('#brv-1').waitFor();await p.evaluate(()=>document.fonts.ready.then(()=>null));
   const wait=ms=>p.waitForTimeout(ms), el=s=>p.locator(s).first();
   const sample=async(s,key)=>{
    const q=el(s);await q.scrollIntoViewIfNeeded();await wait(450);await p.mouse.move(1,1);await wait(300);
    const rest=await q.evaluate(info);
    if(t){
     await q.tap();await wait(450);
     const release=await q.evaluate(info);run[key]={rest,release};return;
    }
    // Focus is measured before releasing a held pointer outside the menu;
    // the site's real outside-click handler can close settings on release.
    await q.focus();await p.keyboard.press('Shift+Tab');await p.keyboard.press('Tab');await wait(300);const focus=await q.evaluate(info);
    assert.equal(focus.pseudo[2],true,key+' did not get keyboard focus');
    await q.evaluate(e=>e.blur());await q.hover();await wait(350);const hover=await q.evaluate(info);
    await p.mouse.down();await wait(450);const hold=await q.evaluate(info);
    if(!t&&w===768&&d===2&&key==='tab'){const x=Math.floor(rest.rect[0])-8,y=Math.floor(rest.rect[1])-8;await p.screenshot({path:path.join(target,'settings-held-'+prefix+'.png'),clip:{x,y,width:Math.ceil(rest.rect[2])+16,height:Math.ceil(rest.rect[3])+16},scale:'device'});}
    assert.ok(hover.pseudo[0]&&hold.pseudo[1],key+' mouse states not achieved');
    await p.mouse.move(1,1);await p.mouse.up();await wait(350);
    run[key]={rest,hover,hold,focus};
    if(prefix==='after'){for(const s of [hover,hold,focus])assert.ok(diff(rest.rect,s.rect)<=.01,key+' moved'); if(key==='launch')assert.deepEqual(hold.before,['none','34px','34px']);}
   };
   if(t){
     await el('#dt').tap();await wait(500);await el('#bSet').tap();await wait(550);
     await sample('#panel [data-tab="view"]','tab'); // currently selected: compare release without a selection change
     assert.ok(diff(run.tab.rest.rect,run.tab.release.rect)<=.01);
   }else{
     await sample('#brMeta .chapter-listen','launch');
     await el('#dt').click();await wait(550);await el('#bSet').click();await wait(600);
     await sample('#panel [data-tab="atm"]','tab');
     if(w===768&&d===2)await p.screenshot({path:path.join(target,'settings-'+prefix+'.png'),scale:'css'});
     await p.keyboard.press('Escape');await wait(650);
     const verse=el('#brv-1 .br-vtext');await verse.scrollIntoViewIfNeeded();await wait(480);
     run.like=await p.evaluate(()=>{const e=document.querySelector('#brv-1 .br-like svg');return [e.getBoundingClientRect().width,e.getBoundingClientRect().height]});
     const track=p.evaluate(async()=>{const a=[];for(let i=0;i<18;i++){await new Promise(r=>requestAnimationFrame(r));const s=document.querySelector('#brv-1 .br-like svg'),r=s.getBoundingClientRect();a.push([s.parentElement.classList.contains('pop'),r.width,r.height,getComputedStyle(s).transform]);}return a});
     await verse.dblclick();run.likeFrames=await track;
   }
  }catch(e){run.error=e.message.split('\n')[0]}
  finally{await c.close();lines.push(run);console.log(prefix,w,d,t,run.error||'ok')}
 }
 const c=await b.newContext({viewport:{width:768,height:1024},serviceWorkers:'block'});try{
  await c.route(u=>u.origin!==url,r=>r.abort());await c.addInitScript(init.replace("localStorage.setItem('langChosen','1');",''));
  const p=await c.newPage();await p.goto(url+'/?lite=0',{waitUntil:'domcontentloaded',timeout:25000});const pick=p.locator('#lpk .lpl button');
  await pick.first().waitFor();await p.waitForTimeout(1300);
  const rest=await pick.nth(1).evaluate(info);
  await pick.first().click();await p.waitForTimeout(350);
  const dim=await pick.nth(1).evaluate(info);
  lines.push({w:768,d:1,t:false,picker:{rest,dim}});if(prefix==='after')assert.ok(diff(rest.rect,dim.rect)<=.01,'Non-selected picker button moved');
 }finally{await c.close()}
 }finally{fs.writeFileSync(path.join(target,'proof-'+prefix+'.json'),JSON.stringify(lines,null,2));await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
