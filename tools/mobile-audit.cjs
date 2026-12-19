const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const { createRequire } = require('node:module');

const req = process.env.AUDIT_NODE_MODULES
  ? createRequire(path.join(process.env.AUDIT_NODE_MODULES, 'audit.cjs'))
  : require;
const { chromium } = req('playwright');
const { PNG } = req('pngjs');
const [baseArg, patchArg, outArg, filter = ''] = process.argv.slice(2);
const base = path.resolve(baseArg);
const patch = patchArg === '-' ? null : path.resolve(patchArg);
const out = path.resolve(outArg);
fs.mkdirSync(out, { recursive: true });
const chrome = process.env.AUDIT_CHROME;
const detailed = !filter;
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json',
  '.woff2':'font/woff2', '.webp':'image/webp', '.png':'image/png', '.svg':'image/svg+xml',
  '.webmanifest':'application/manifest+json', '.mp3':'audio/mpeg' };
let usePatch = !!patch;
const server = http.createServer((request, response) => {
  const parsed = new URL(request.url, 'http://localhost');
  // /css/fonts URLs are preloaded from the origin root by index.html. Only serve
  // paths present at that address on the repository's project Pages site.
  const relative = decodeURIComponent(parsed.pathname).replace(/^\/Vahik\//, '') || 'index.html';
  if (!parsed.pathname.startsWith('/Vahik/') || !relative || relative.startsWith('/') ||
      relative.split('/').includes('..')) {
    response.writeHead(404).end();
    return;
  }
  const overlay = usePatch && path.join(patch, relative);
  const source = overlay && fs.existsSync(overlay) ? overlay : path.join(base, relative);
  if (!fs.existsSync(source) || !fs.statSync(source).isFile()) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': types[path.extname(source)] || 'application/octet-stream',
    'Content-Length': fs.statSync(source).size, 'Cache-Control': 'no-cache' });
  fs.createReadStream(source).pipe(response);
});
const profiles = [
  ['360',360,640], ['390',390,844], ['412',412,915], ['768',768,1024], ['landscape',844,390],
  ['1440',1440,900], ['1920',1920,1080]
];
const rows = [], scroll = [], consoleErrors = [], geometry = [], desktop = [], inventories = [];
let url;
const wait = (p, loc) => p.locator(loc).first().waitFor({ state: 'visible', timeout: 5500 });
const tap = (p, loc) => p.locator(loc).first().click({timeout:3500});
const isOn = (p, loc) => p.locator(loc).first().isVisible();
const norm = value => Math.round(value * 10) / 10;

async function start(browser, profile, { clean = false, offline = false, legacy = false } = {}) {
  const [name, width, height] = profile;
  const mobile = width < 1000;
  const context = await browser.newContext({viewport:{width,height}, deviceScaleFactor:1,
    isMobile:mobile, hasTouch:mobile, locale:'ru-RU',
    reducedMotion:process.env.AUDIT_DESKTOP_PROOF&&process.env.AUDIT_DESKTOP_PROOF!=='normal'?'reduce':'no-preference',
    serviceWorkers:offline?'allow':'block',
    ...(mobile ? {userAgent:'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36'} : {})});
  await context.route(u => !u.href.startsWith('http://127.0.0.1:'), r => r.abort());
  if (!clean) await context.addInitScript(() => {
    localStorage.setItem('vahik-first-run-reset-20261211','1');
    localStorage.setItem('langChosen','1');
    localStorage.setItem('tourDone','1');
    sessionStorage.setItem('prayed','1');
    sessionStorage.setItem('hintShown','1');
    if (!localStorage.getItem('theo-reader-v1')) {
      const t=Date.UTC(2026,11,8);
      const notes=Array.from({length:12},(_,i)=>({id:t+i,r:'Ин 3:'+(i+1),q:'Текст стиха',t:'Заметка '+(i+1)}));
      localStorage.setItem('theo-reader-v1',JSON.stringify({lang:'ru',autoMig:1,autoTheme:false,theme:'dark-black',notes}));
      const likes=Array.from({length:18},(_,i)=>({b:'mt',c:1,v:i+1}));
      localStorage.setItem('theo-likes-v1',JSON.stringify(likes));
    }
  });
  const p = await context.newPage();
  p.setDefaultTimeout(5000);
  p.on('pageerror', err => consoleErrors.push([name,'exception',err.message.split('\n')[0]]));
  p.on('console', msg => {
    if(msg.type()==='error' && !msg.text().startsWith('Failed to load resource'))
      consoleErrors.push([name,'console',msg.text().split('\n')[0]]);
  });
  p.on('response', res => {
    if(res.status()>=400 && res.url().includes('127.0.0.1'))
      consoleErrors.push([name,res.status(),new URL(res.url()).pathname]);
  });
  const cdp = await context.newCDPSession(p);
  if (mobile && !offline) {
    await cdp.send('Emulation.setCPUThrottlingRate', {rate:4});
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', {offline:false, latency:150,
      downloadThroughput:1.6e6/8, uploadThroughput:750e3/8, connectionType:'cellular3g'});
    if (!legacy) await cdp.send('Emulation.setSafeAreaInsetsOverride', {
      insets: name === 'landscape' ? {top:0,right:32,bottom:20,left:32} : {top:28,right:0,bottom:20,left:0}
    }).catch(() => {});
  }
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
  if (!clean) {
    await p.evaluate(() => {
      document.getElementById('prayer')?.classList.add('off');
    });
    await p.locator('#brReader .br-verse').first().waitFor({timeout:45000});
    await p.evaluate(() => document.fonts.ready.then(() => null));
  }
  return { name, p, cdp, context, mobile, width, height };
}

async function observe({p,name,mobile}, label) {
  const state = await p.evaluate(() => {
    const visible = e => e.getClientRects().length && e.checkVisibility({opacityProperty:true,visibilityProperty:true});
    const viewport = { width:innerWidth, height:innerHeight, visualHeight:visualViewport.height, offsetTop:visualViewport.offsetTop,
      document:document.documentElement.scrollWidth, body:document.body.scrollWidth };
    const scrollers = [];
    for(const e of document.querySelectorAll('*')) {
      if(!e.clientHeight || !visible(e)) continue;
      const css=getComputedStyle(e), r=e.getBoundingClientRect();
      if(!/(auto|scroll)/.test(css.overflowY+' '+css.overflowX) || r.right<0 || r.left>innerWidth ||
          r.bottom<0 || r.top>innerHeight) continue;
      const dx=e.scrollWidth-e.clientWidth, dy=e.scrollHeight-e.clientHeight;
      if(dx>2 || dy>2) {
        scrollers.push({id:e.id ? '#'+e.id : '.'+[...e.classList].join('.'), dx,dy,
          x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height), blur:css.backdropFilter});
      }
    }
    const controls=[...document.querySelectorAll('button, input:not([type="hidden"]),select,[role=button],a[href]')]
      .filter(e=>visible(e) && !e.closest('[inert]')).flatMap(e=>{
        const r=e.getBoundingClientRect();
        if(r.x<0 || r.y<0 || r.right>innerWidth+.5 || r.bottom>innerHeight+.5) return [];
        const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
        if(!hit || !e.contains(hit) || (r.width>=44 && r.height>=44))return [];
        return [[e.id?'#'+e.id:e.className.baseVal||e.className||e.tagName,Math.round(r.width),Math.round(r.height)]];
      });
    const overflow=[...document.querySelectorAll('body *')].filter(visible).flatMap(e=>{
      const r=e.getBoundingClientRect();
      return r.right>innerWidth+2&&r.bottom>=0&&r.top<innerHeight
        ? [[e.id?'#'+e.id:e.tagName+'.'+[...e.classList].join('.'),Math.round(r.right),Math.round(r.width)]] : [];
    }).sort((a,b)=>b[1]-a[1]).slice(0,14);
    const targets=[...document.querySelectorAll('#dt,#dock.open #dm>.btn,#brRail.open #brRt,#brCommentary.open #brComClose,#ctm.open .ct-x')]
      .filter(visible).map(e=>{
        const r=e.getBoundingClientRect();
        return [e.id?'#'+e.id:'.'+e.className,Math.round(r.width),Math.round(r.height),Math.round(r.top),Math.round(r.bottom)];
      });
    return {viewport, scrollers, controls, overflow, targets};
  });
  inventories.push([name,label,state.scrollers]);
  if(mobile) geometry.push([name,label,state.viewport,state.controls,state.overflow,state.targets]);
}
async function measure(env, label, sel, direction = 'y') {
  const { p,cdp,name } = env;
  if(!env.mobile) return;
  const info=await p.evaluate(({sel,direction}) => {
    const e=sel?document.querySelector(sel):document.scrollingElement;
    if(!e)return null;
    const range=direction==='x' ? e.scrollWidth-e.clientWidth : e.scrollHeight-e.clientHeight;
    if(range<8)return null;
    if(direction==='x')e.scrollLeft=0;else e.scrollTop=0;
    const r=sel?e.getBoundingClientRect():{left:0,top:0,right:innerWidth,bottom:innerHeight};
    const l=Math.max(r.left,0),t=Math.max(r.top,0),w=Math.min(innerWidth,r.right)-l,h=Math.min(innerHeight,r.bottom)-t;
    if(w<24||h<24)return null;
    for(const [x,y] of [[.55,.77],[.34,.73],[.65,.65],[.5,.52],[.82,.85]]) {
      const hit=document.elementFromPoint(l+w*x,t+h*y);
      if(hit&&(!sel||e.contains(hit)))return {x:Math.floor(l+w*x),y:Math.floor(t+h*y),distance:Math.round(Math.min(range+16, direction==='x' ? w*.42 : h*.45))};
    }
    return null;
  },{sel,direction});
  if(!info) {scroll.push({name,label,sel,status:'no-range-or-covered'});return;}
  await p.waitForTimeout(190);
  let events = [];
  const onData = ({value}) => events.push(...value);
  cdp.on('Tracing.dataCollected',onData);
  await cdp.send('Tracing.start',{categories:'devtools.timeline,blink.user_timing',transferMode:'ReportEvents'});
  try {
    await p.evaluate(() => {
      const state = window.__auditFrame = {frames:[],long:[],running:true,started:performance.now(),raf:0};
      state.observer = new PerformanceObserver(list=>state.long.push(...list.getEntries().map(e=>e.duration)));
      state.observer.observe({entryTypes:['longtask']});
      const tick=now=>{if(state.running){state.frames.push(now);state.raf=requestAnimationFrame(tick);}};
      state.raf=requestAnimationFrame(tick);
      console.timeStamp('audit-scroll-start');
    });
    const send=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,
      touchPoints:type==='touchEnd'?[]:[{x,y}]});
    await send('touchStart',info.x,info.y);
    for(let i=1;i<=14;i++) {
      const delta=info.distance*i/14;
      await send('touchMove',info.x-(direction==='x'?delta:0),info.y-(direction==='y'?delta:0));
      await new Promise(resolve=>setTimeout(resolve,17));
    }
    await send('touchEnd',info.x,info.y);
    await p.waitForTimeout(100);
    const sample=await p.evaluate(({sel,direction})=>{
      console.timeStamp('audit-scroll-end');
      const s=window.__auditFrame;
      s.running=false;cancelAnimationFrame(s.raf);s.observer.disconnect();
      const e=sel?document.querySelector(sel):document.scrollingElement;
      return {frames:s.frames.slice(1).map((v,i)=>v-s.frames[i]),long:s.long,
        movement:direction==='x'?e.scrollLeft:e.scrollTop};
    },{sel,direction});
    const done=new Promise(resolve=>cdp.once('Tracing.tracingComplete',resolve));
    await cdp.send('Tracing.end');
    await done;
    const from=events.find(e=>e.name==='TimeStamp'&&e.args?.data?.message==='audit-scroll-start')?.ts;
    const to=events.find(e=>e.name==='TimeStamp'&&e.args?.data?.message==='audit-scroll-end')?.ts;
    const counts={Layout:0,Paint:0,LayoutMs:0,PaintMs:0};
    if(from!==undefined && to!==undefined)for(const e of events) {
      if(e.ts<from||e.ts>to||e.ph!=='X'||!(e.name==='Layout'||e.name==='Paint'))continue;
      counts[e.name]++;counts[e.name+'Ms']+=(e.dur||0)/1000;
    }
    const {frames,long,movement}=sample, ordered=frames.slice().sort((a,b)=>a-b);
    scroll.push({name,label,sel,...(!movement?{status:'no-movement'}:{}),movement:norm(movement),frames:frames.length,
      p95:ordered.length?norm(ordered[Math.ceil(ordered.length*.95)-1]):null,
      max:ordered.length?norm(ordered.at(-1)):null, over:frames.filter(x=>x>16.7).length,
      missed:frames.filter(x=>x>20).length,long:long.length,
      layout:from===undefined||to===undefined?null:counts.Layout,paint:from===undefined||to===undefined?null:counts.Paint,
      layoutMs:norm(counts.LayoutMs),paintMs:norm(counts.PaintMs)});
  } finally {
    cdp.off('Tracing.dataCollected',onData);
    await cdp.send('Tracing.end').catch(()=>{});
  }
}
const measured = {
  reader:[[null]], books:[['#brPop']], chapters:[['#brPop']], verses:[['#brPop']],
  search:[['#brSearchResults']], commentary:[['#brComBody']], view:[['#panel']],
  atmosphere:[['#panel']], sound:[['#panel']], offline:[['#panel']], notes:[['#npanel']],
  favourites:[['#hpanel']], prayers:[['#ppanel']], plan:[['#rpanel']], history:[['.bh-card']],
  parallels:[['.pv-list'],['#pvSheet']], translations:[['.tri-box'],['.br-guide-scroll','x']],
  contact:[['.ctc']], install:[['#instBox > div']],
  comparison:[[null]], psalm:[[null]]
};
async function sample(env, label) {
  await env.p.waitForTimeout(env.mobile?330:460);
  await observe(env,label);
  if(env.mobile) {
    // One full set of timings on the reference phone. Additional sizes audit
    // each interaction, layout and scroll availability.
    if(!process.env.AUDIT_NO_TIMINGS&&(env.name==='390' || filter || env.name==='landscape' && ['parallels','view','plan','history','translations'].includes(label))) {
      for(const [sel,dir] of measured[label]||[]) await measure(env,label,sel,dir);
      const state=inventories.at(-1)[2];
      const tested = new Set((measured[label]||[]).map(([s])=>s));
      for(const [id, axis] of state.filter(s=>s.id.startsWith('#')||/^\.[\w-]+$/.test(s.id))
        .filter(s=>!tested.has(s.id)&&s.w>=36&&s.h>=36).map(s=>[s.id,s.dy>2?'y':'x'])) {
        await measure(env,label,id,axis);
      }
    }
  } else if (['reader','books','search','commentary','view','atmosphere','sound','offline','notes','favourites',
    'prayers','plan','history','parallels','translations','contact','install','share','comparison'].includes(label)) {
    if(process.env.AUDIT_DESKTOP_PROOF) {
      await env.p.evaluate(()=>{
        window.scrollTo({top:0,behavior:'instant'});
        for(const el of document.querySelectorAll('#panel,#npanel,#hpanel,#ppanel,#rpanel,#brPop,#brComBody,#brSearchResults,.bh-card,.pv-list,.tri-box')) {
          if(el.scrollTop)el.scrollTop=0;
        }
      });
      await env.p.waitForTimeout(900);
    }
    const file=path.join(out,env.name+'-'+label+'.png');
    await env.p.screenshot({path:file,animations:'disabled',caret:'hide',timeout:15000});
    desktop.push({name:env.name,label,file});
  }
}
async function task(env,label,fn, shouldSample = true) {
  if(filter && !new RegExp(filter).test(label) && !['reader'].includes(label))return;
  try {
    await fn();
    if(shouldSample) await sample(env,label);
    rows.push([env.name,label,'ok']);
  } catch (error) {
    rows.push([env.name,label,'fail',String(error.message).split('\n').slice(0,8).join(' ').slice(0,600)]);
    if (['390','landscape','1440','1920','first-visit'].includes(env.name)) await env.p.screenshot({path:path.join(out,env.name+'-failed-'+label+'.png'),timeout:3000}).catch(()=>{});
  }
  persist();
}
const closeTap = async (p, sel) => {
  if (await isOn(p,sel)) await tap(p,sel).catch(()=>p.keyboard.press('Escape'));
};
async function route(p,a) {
  const action='#brRb [data-a="'+a+'"]';
  await p.locator('#brRail.rc-closing, #brRail.rc-hold, #brRail.rc-fadein').waitFor({state:'detached',timeout:2500}).catch(()=>{});
  if (!await isOn(p,action)) await tap(p,'#brRt');
  await tap(p,action);
}
async function goto(p, book, chapter) {
  await p.locator('#brBook').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}));},book);
  await p.locator('#brChapter').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}));},String(chapter));
  await p.locator('#brReader .br-verse').first().waitFor({timeout:book==='ps'?24000:5500});
  await p.waitForFunction(()=>!!document.querySelector('#brReader .br-verse'));
}
async function mouseOrTouch(env, x, y, hold, dx = 0) {
  const {p,cdp,mobile}=env;
  if(!mobile) {
    await p.mouse.move(x,y);await p.mouse.down();await p.waitForTimeout(hold);await p.mouse.up();return;
  }
  const send=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
  await send('touchStart',[{x,y}]);await p.waitForTimeout(hold);
  if(dx) for(let i=1;i<=12;i++) {
    await send('touchMove',[{x:x+dx*i/12,y}]);await p.waitForTimeout(12);
  }
  await send('touchEnd',[]);
}
async function versePoint(p, verse=16) {
  const loc=p.locator('#brv-'+verse+' .br-vtext').first();
  await loc.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  await p.waitForTimeout(260);
  const {x,y,width,height}=await loc.boundingBox();
  return [Math.max(80,Math.min(x+width/2,innerBoundary(await p.evaluate(()=>innerWidth)))),y+Math.min(20,height/2)];
}
function innerBoundary(w){return w-80;}
async function scenario(env) {
  const {p,mobile}=env;
  const pop=()=>route(p,'nav'), more=async()=>{if(!await isOn(p,'#dock.open #bContact'))await tap(p,'#dt');};
  const settings=async()=>{if(await isOn(p,'#panel.open'))return;await more();await tap(p,'#bSet');};
  const closeSettings=async()=>{if(await isOn(p,'#panel.open'))await p.keyboard.press('Escape');};
  const annotation=async()=>{await closeSettings();await p.evaluate(()=>window.scrollTo(0,0));};
  const selectVerse=async verse=>{await annotation();const [x,y]=await versePoint(p,verse);await mouseOrTouch(env,x,y,1580);await wait(p,'#msBar.on');};
  const run=(label,fn,sample=true)=>task(env,label,fn,sample);

  if(mobile && (filter.includes('nav-race') || !filter && env.name==='390')) {
    await run('nav-race',async()=>{
      const luke='**/data/cass/lk.js';
      let release,notify;
      const gate=new Promise(resolve=>{release=resolve;});
      const requested=new Promise(resolve=>{notify=resolve;});
      const hold=async request=>{notify();await gate;await request.continue();};
      await p.route(luke,hold);
      try {
        await pop();
        await tap(p,'#brPop [data-nb=lk]');
        await tap(p,'#brPop [data-nc="24"]');
        await Promise.race([requested,p.waitForTimeout(4000).then(()=>{throw Error('Request for Luke did not start');})]);
        await p.keyboard.press('Escape');
        await pop();
        await wait(p,'#brPop [data-nb=jn]');
        const response=p.waitForResponse(r=>r.url().endsWith('/data/cass/lk.js'),{timeout:12000});
        release();
        await (await response).finished();
        await p.waitForTimeout(1100);
        assert(await isOn(p,'#brPop.open [data-nb=jn]'),'An earlier chapter load replaced the reopened book list');
      }finally {
        release();
        await p.unroute(luke,hold);
        await p.keyboard.press('Escape');
        if(await isOn(p,'#brRail.open #brRt'))await closeTap(p,'#brRail.open #brRt');
      }
    },false);
  }

  if(mobile && (!filter || filter.includes('rapid-controls'))) {
    await run('rapid-controls',async()=>{
      const touchButton=async sel=>{
        const r=await p.locator(sel).boundingBox();
        assert(r,sel);
        await mouseOrTouch(env,r.x+r.width/2,r.y+r.height/2,15);
      };
      await touchButton('#brRt');
      await touchButton('#lb');
      assert(await isOn(p,'#lm.open'),'Second tap, on the language control, was lost');
    });
    await p.keyboard.press('Escape');
  }
  if(mobile && (env.name==='390' || env.name==='landscape') && (!filter || filter.includes('note-scroll'))) {
    await run('note-scroll',async()=>{
      await more();await tap(p,'#bNotes');await tap(p,'#bNew');
      await wait(p,'#modal.open .nm-card');
      await p.locator('#modal #mt').fill(Array.from({length:35},(_,i)=>'Проверка строки '+i).join('\n'));
      await p.waitForTimeout(480);
      const n=scroll.length;
      await measure(env,'note-scroll','#mt');
      await measure(env,'note-scroll','.nm-card');
      assert(scroll[n].movement>0,'The textarea did not scroll with touch input');
    },false);
    await closeTap(p,'#modal.open #mc');
    if(await isOn(p,'#modal.open #mt'))await p.locator('#modal #mt').fill('');
    await p.keyboard.press('Escape');
  }

  await run('reader',async()=>{await wait(p,'#brReader .br-verse');assert.match(await p.locator('#brChapterTitle').textContent(),/1/);});
  await run('books',async()=>{await pop();await wait(p,'#brPop [data-nb=jn]');});
  await run('chapters',async()=>{if(!await isOn(p,'#brPop [data-nb=jn]'))await pop();await tap(p,'#brPop [data-nb=jn]');await wait(p,'#brPop [data-nc="3"]');});
  await run('verses',async()=>{if(!await isOn(p,'#brPop [data-nc="3"]')){await pop();await tap(p,'#brPop [data-nb=jn]');}await tap(p,'#brPop [data-nc="3"]');await wait(p,'#brPop [data-nv="16"]');});
  await run('navigation',async()=>{
    if(!await isOn(p,'#brPop [data-nv="16"]')){await pop();await tap(p,'#brPop [data-nb=jn]');await tap(p,'#brPop [data-nc="3"]');}
    await tap(p,'#brPop [data-nv="16"]');
    await p.waitForFunction(()=>document.querySelector('#brBook').value==='jn'&&document.querySelector('#brChapter').value==='3'&&!!document.querySelector('#brv-16'));
    await tap(p,'#brNext');
    await p.waitForFunction(()=>document.querySelector('#brChapter').value==='4'&&!!document.querySelector('#brv-16'));
  },false);
  await run('race',async()=>{
    const pending=await p.evaluate(()=>{const b=document.querySelector('#brBook'),c=document.querySelector('#brChapter');
      for(const [book,ch] of [['lk','24'],['mt','28'],['jn','3']]) {
        b.value=book;b.dispatchEvent(new Event('change',{bubbles:true}));
        c.value=ch;c.dispatchEvent(new Event('change',{bubbles:true}));
      }
      return [b.value,c.value];
    });
    assert.deepEqual(pending,['jn','3']);
    await p.waitForFunction(()=>document.querySelector('#brChapterTitle').textContent.includes('3')&&
      document.querySelector('#brv-16 .br-vtext')?.textContent.match(/Бог|Богъ/));
  },false);
  await run('search',async()=>{
    await goto(p,'jn',3);
    if (await isOn(p,'#brSearchBtn')) await tap(p,'#brSearchBtn'); else await route(p,'find');
    await p.locator('#brSearchInput').fill(env.name==='390' || !mobile ? 'любовь' : 'Ин 3:16');
    await p.locator('#brSearchResults [data-ri]').first().waitFor({state:'visible',timeout:24000});
  });
  await run('keyboard',async()=>{
    if(!mobile)return;
    if(!await isOn(p,'#brSearch.open'))await route(p,'find');
    const input=p.locator('#brSearchInput');
    await input.focus();
    const original=p.viewportSize();
    await p.setViewportSize({...original,height:Math.max(235,original.height-280)});
    try {
      await p.waitForTimeout(250);
      assert(await p.evaluate(()=>{const el=document.activeElement;if(el.id!=='brSearchInput')return false;
        const r=el.getBoundingClientRect(),c=document.querySelector('#brSearchClose').getBoundingClientRect();
        return r.bottom<=visualViewport.height&&c.bottom<=visualViewport.height&&r.top>=0;}));
      await observe(env,'keyboard-reduced');
    }finally{await p.setViewportSize(original);}
  },false);
  if(await isOn(p,'#brSearch.open [data-ri]')&&!filter) {
    await run('search-result',async()=>{await tap(p,'#brSearchResults [data-ri]');await wait(p,'#brReader .br-verse');assert(!(await isOn(p,'#brSearch.open')));},false);
  }
  if(await isOn(p,'#brSearch.open')) await p.keyboard.press('Escape');
  await run('commentary',async()=>{await goto(p,'jn',3);await tap(p,'#brv-16 .br-vnum');await wait(p,'#brCommentary.open #brComBody');await tap(p,'#brComChapter');
    await p.waitForFunction(()=>document.querySelector('#brComBody').innerText.length>140,undefined,{timeout:24000});});
  await run('chrysostom',async()=>{
    if(!await isOn(p,'#brCommentary.open')){await goto(p,'jn',3);await tap(p,'#brv-16 .br-vnum');}
    await tap(p,'#brComAuthors [data-com-author=chrysostom]');
    await p.waitForFunction(()=>document.querySelector('#brComBody').innerText.length>140,undefined,{timeout:24000});
    if(await isOn(p,'#brComSearchInput')){await p.locator('#brComSearchInput').fill('Бог');await p.locator('#brComSearchInput').press('Enter');}
  },false);
  await closeTap(p,'#brCommentary.open #brComClose');
  await run('comparison',async()=>{await route(p,'cmp');await tap(p,'#brPop [data-x=on]');await wait(p,'#brPop [data-x=stat]');await tap(p,'#brPop [data-x=stat]');
    await p.keyboard.press('Escape');await wait(p,'#brReader .br-alt .br-vtext');});
  if(await p.locator('body.br-cmp').count()) {
    await route(p,'cmp').catch(()=>{});
    await closeTap(p,'#brPop.open [data-x=on]');
    await p.keyboard.press('Escape');
  }
  await run('history',async()=>{await route(p,'hist');await wait(p,'#brHist.open .bh-card');});
  if(await isOn(p,'#brHist.open'))await p.keyboard.press('Escape');
  await run('translations',async()=>{await goto(p,'jn',3);await tap(p,'#brMeta .br-src-l[role=button]');await wait(p,'.tri-ov .tri-box');});
  await closeTap(p,'.tri-ov .tri-x');if(await isOn(p,'.tri-ov'))await p.keyboard.press('Escape');
  for(const label of ['view','atmosphere','sound','offline']) {
    const tab={view:'view',atmosphere:'atm',sound:'snd',offline:'off'}[label];
    await run(label,async()=>{
      await settings();
      assert(await p.locator('#panel [data-tab='+tab+']').count(),'Tab is absent');
      await tap(p,'#panel [data-tab='+tab+']');
      await wait(p,'#panel [data-s='+tab+'].on');
    });
  }
  await run('themes-font',async()=>{
    await settings();await tap(p,'#panel [data-tab=view]');
    for(const shade of ['Day','Night']) {
      await tap(p,'#themes'+shade);
      const visible=p.locator('#themes [data-th]:not([hidden])');
      assert(await visible.count());
      for(const value of await visible.evaluateAll(es=>es.map(e=>e.dataset.th))) {
        const swatch='#themes [data-th="'+value+'"]';
        await tap(p,swatch);
        assert.equal(await p.locator(swatch).getAttribute('aria-pressed'),'true');
        if(/^(day|night)-/.test(value)) {
          assert(await p.locator('html[data-calendar]').count());
          assert.equal(await p.locator('html').evaluate(e=>e.style.getPropertyValue('--bg')),
            await p.locator(swatch).evaluate(e=>e.style.getPropertyValue('--sample-bg')));
        } else assert.equal(await p.locator('html').getAttribute('data-theme'),value);
      }
    }
    await tap(p,'#themes [data-th=dark-black]');
    const fs=p.locator('#panel input#fs');
    const old=await fs.inputValue();await fs.fill(String(Number(old)+1));
    assert.notEqual(await fs.inputValue(),old);
    await fs.fill(old);
  },false);
  await run('audio-and-effects',async()=>{
    await settings();await tap(p,'#panel [data-tab=snd]');
    await tap(p,'#clk');await tap(p,'#clk');
    await tap(p,'#play');await tap(p,'#play');
    await tap(p,'#panel [data-tab=atm]');
    const option=p.locator('#parts .sw, #parts button').nth(1);
    if(await option.count()){await option.click();await p.locator('#parts .sw, #parts button').first().click();}
    async function tapBulb() {
      await wait(p,'#bulb');
      const {x,y,width,height}=await p.locator('#bulb').boundingBox();
      await mouseOrTouch(env,x+width/2,y+height/2,20);
    }
    await closeSettings();await tapBulb();await tap(p,'#lCandle');
    assert(await p.locator('body.candle').count());
    await tap(p,'#lCandle');await tapBulb();
  },false);
  await closeSettings();
  await run('notes',async()=>{await more();await tap(p,'#bNotes');await wait(p,'#npanel.open');});
  await run('edit-note',async()=>{
    if(!await isOn(p,'#npanel.open')){await more();await tap(p,'#bNotes');}
    await tap(p,'#bNew');await p.locator('#modal #mt').fill('Проверка заметки');
    await tap(p,'#modal #ms');
    assert.match(await p.evaluate(()=>localStorage.getItem('theo-reader-v1')),/Проверка заметки/);
  },false);
  await run('favourites',async()=>{await more();await tap(p,'#bHeart');await wait(p,'#hpanel.open');});
  await run('prayers',async()=>{await more();await tap(p,'#bPr');await wait(p,'#ppanel.open');});
  await run('plan',async()=>{await more();await tap(p,'#bPlan');await wait(p,'#rpanel.open');});
  for(const [panel,btn] of [['#rpanel','#bPlan'],['#ppanel','#bPr'],['#hpanel','#bHeart'],['#npanel','#bNotes']])
    if(await isOn(p,panel+'.open'))await closeTap(p,btn);
  await run('contact',async()=>{await more();await tap(p,'#bContact');await wait(p,'#ctm.open');});
  await p.keyboard.press('Escape');await closeTap(p,'#ctm.open .ct-x');
  await run('install',async()=>{await more();await tap(p,'#bInst');await wait(p,'#instBox');});
  await p.keyboard.press('Escape');
  if(await isOn(p,'#instBox')) { const close=p.locator('#instBox button').last();await close.click().catch(()=>{}); }
  await run('hold',async()=>{await goto(p,'jn',3);await selectVerse();assert(await isOn(p,'#msPar'));},false);
  await run('parallels',async()=>{
    await p.keyboard.press('Escape');await goto(p,'jn',3);
    await selectVerse(35);
    await tap(p,'#msPar');await wait(p,'#pvSheet.open .pv-list');
    await p.waitForFunction(()=>document.querySelector('#pvSheet .pv-list').textContent.trim().length>0);
  });
  await p.keyboard.press('Escape');
  await run('share',async()=>{
    await goto(p,'jn',3);await p.evaluate(()=>window.scrollTo(0,0));
    await selectVerse();
    const download = p.waitForEvent('download',{timeout:10000});
    await tap(p,'#msShare').catch(()=>{});
    const file=await download, data=PNG.sync.read(fs.readFileSync(await file.path()));
    assert.equal(data.width,1080);assert.equal(data.height,1350);
  },false);
  await p.keyboard.press('Escape');
  await run('swipe',async()=>{
    if(!mobile)return;
    await goto(p,'jn',3);
    const [x,y]=await versePoint(p);
    await mouseOrTouch(env,x,y,60,-132);await wait(p,'#modal.open #mt');
    await closeTap(p,'#mx');
    await p.locator('#modal.open').waitFor({state:'detached'});
    const right=await versePoint(p);
    await Promise.all([p.waitForEvent('download',{timeout:10000}),mouseOrTouch(env,...right,60,125)]);
  },false);
  await run('psalm',async()=>{
    await p.locator('#brModes [data-mode=rbo]').evaluate(e=>e.click());
    await goto(p,'ps',118);
    await p.waitForFunction(()=>document.querySelectorAll('#brReader .br-verse').length>=150,{},{timeout:20000});
  });
  await run('rotation',async()=>{
    if(!mobile)return;
    const original=p.viewportSize();
    await p.setViewportSize({width:original.height,height:original.width});
    try{await p.waitForTimeout(200);await observe(env,'rotation');assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));}
    finally{await p.setViewportSize(original);}
  },false);
  await run('languages',async()=>{
    for(const lang of ['en','hy','de','ru']) {
      if(!await isOn(p,'#lm.open'))await tap(p,'#lb');
      const target=p.locator('#lm [data-l="'+lang+'"], #lm [data-lang="'+lang+'"]');
      await target.first().click({timeout:5000});
      await p.waitForFunction(l=>document.documentElement.lang===l,lang);
      await wait(p,'#brReader .br-verse');
    }
  },false);
}
async function offlineRun(browser) {
  const env = await start(browser, ['offline',390,844], {offline:true});
  const {p,context}=env;
  try {
    await task(env,'service-worker',async()=>{
      await p.waitForFunction(()=>!!navigator.serviceWorker.controller,undefined,{timeout:24000});
      const check=await p.evaluate(async()=>{
        const names=await caches.keys(),versions=[...document.querySelectorAll('link[href*="?v="],script[src*="?v="]')]
          .map(e=>new URL(e.href||e.src).searchParams.get('v'));
        return [names,[...new Set(versions)]];
      });
      assert.equal(check[1].length,1);assert(check[0].includes('nz-core-'+check[1][0]));
      // Do not warm the book with an extra online reload: this checks the first visit before the worker claims it.
      await p.waitForFunction(async()=>!!await (await caches.open('nz-data-v1')).match('data/cass/mt.js'));
      await context.setOffline(true);
      try{
        await p.reload({waitUntil:'domcontentloaded'});
        await p.locator('#brReader .br-verse').first().waitFor({timeout:15000});
      }finally{await context.setOffline(false);}
    },false);
  } finally {await context.close();}
  if(!patch)return;
  usePatch=false;
  let original;
  try {
    original=await start(browser,['update',390,844],{offline:true});
    await task(original,'service-worker-update',async()=>{
      const {p}=original;
      await p.waitForFunction(()=>!!navigator.serviceWorker.controller,undefined,{timeout:24000});
      const oldVersion=await p.locator('link[href*="?v="]').first().getAttribute('href');
      await p.reload();
      await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
      usePatch=true;
      await p.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;await reg.update();});
      await p.locator('#upd-toast button').waitFor({timeout:30000});
      await Promise.all([p.waitForNavigation({waitUntil:'domcontentloaded'}),tap(p,'#upd-toast button')]);
      assert.notEqual(await p.locator('link[href*="?v="]').first().getAttribute('href'),oldVersion);
      await p.locator('#brReader .br-verse').first().waitFor({timeout:15000});
    },false);
  } finally{usePatch=true;await original?.context.close();}
}
async function cleanStart(browser) {
  const env=await start(browser,['first-visit',390,844],{clean:true});
  try {
    const {p}=env;
    await task(env,'onboarding',async()=>{
      await p.locator('#lpk').getByRole('button',{name:'Русский',exact:true}).click();
      await p.locator('#lpk').waitFor({state:'detached'});
      await p.locator('#pb').click({timeout:12000});
      await p.locator('#brReader .br-verse').first().waitFor({timeout:20000});
    },false);
  } finally {await env.context.close();}
}
async function desktopProof(env) {
  const {p}=env;
  const activate=selector=>p.locator(selector).first().evaluate(el=>el.click());
  const run=(label,fn)=>task(env,label,fn);
  const escape=()=>p.keyboard.press('Escape');
  if(process.env.AUDIT_VIEW_ONLY) {
    await goto(p,'jn',3);
    await p.waitForTimeout(3200);
    await run('view',async()=>{
      await activate('#dt');
      await activate('#bSet');
      await wait(p,'#panel.open [data-s=view].on');
    });
    return;
  }
  if(process.env.AUDIT_READER_ONLY)await p.waitForTimeout(3200);
  await run('reader',async()=>wait(p,'#brReader .br-verse'));
  await run('books',async()=>{
    await activate('#brRb [data-a=nav]');
    await wait(p,'#brPop.open [data-nb=jn]');
  });
  await escape();
  if(process.env.AUDIT_READER_ONLY)return;
  await goto(p,'jn',3);
  await run('search',async()=>{
    await activate('#brSearchBtn');
    await p.locator('#brSearchInput').fill('Ин 3:16');
    await wait(p,'#brSearchResults [data-ri]');
  });
  await escape();
  await run('commentary',async()=>{
    await activate('#brChrysBtn');
    await p.waitForFunction(()=>document.querySelector('#brComBody').innerText.length>140,undefined,{timeout:18000});
  });
  await closeTap(p,'#brCommentary.open #brComClose');
  await run('comparison',async()=>{
    await activate('#brRb [data-a=cmp]');
    await activate('#brPop [data-x=on]');
    await activate('#brPop [data-x=stat]');
    await escape();
    await wait(p,'#brReader .br-alt .br-vtext');
  });
  await activate('#brRb [data-a=cmp]');
  await activate('#brPop [data-x=on]');
  await escape();
  await run('history',async()=>{
    await activate('#brRb [data-a=hist]');await wait(p,'#brHist.open .bh-card');
  });
  await escape();
  await run('translations',async()=>{await activate('#brMeta .br-src-l[role=button]');await wait(p,'.tri-ov .tri-box');});
  await closeTap(p,'.tri-ov .tri-x');
  await run('parallels',async()=>{
    await p.evaluate(()=>window.__showParallels('jn',3,[35],'Иоанн 3:35'));
    await wait(p,'#pvSheet.open .pv-list [data-i]');
  });
  await escape();
  await p.reload({waitUntil:'domcontentloaded'});
  await wait(p,'#brReader .br-verse');
  await p.evaluate(()=>document.fonts.ready.then(()=>null));
  await activate('#dt');
  await activate('#bSet');
  for(const [label,tab] of [['view','view'],['atmosphere','atm'],['sound','snd']]){
    await run(label,async()=>{
      await activate('#panel [data-tab='+tab+']');await wait(p,'#panel.open [data-s='+tab+'].on');
    });
  }
  for(const [label,button,panel] of [['notes','#bNotes','#npanel'],['favourites','#bHeart','#hpanel'],
    ['prayers','#bPr','#ppanel'],['plan','#bPlan','#rpanel']]) {
    await run(label,async()=>{await activate(button);await wait(p,panel+'.open');});
  }
  await escape();
  await run('contact',async()=>{await activate('#bContact');await wait(p,'#ctm.open');});
  await closeTap(p,'#ctm.open .ct-x');
  await run('install',async()=>{await activate('#bInst');await wait(p,'#instBox');});
}
// Targeted regression pass for fixes to the public reader. Use AUDIT_FIX_REGRESSION=1.
async function auditFixRegression(browser) {
  const clean=await start(browser,['1440',1440,900],{clean:true});
  try{
    const {p}=clean;
    await wait(p,'#lpk button');
    for(let i=0;i<7;i++){
      await p.keyboard.press('Tab');
      assert.equal(await p.evaluate(()=>document.activeElement.closest('#lpk')?.id),'lpk');
    }
    await p.locator('#lpk button').first().click();
    await p.locator('#pb:not([inert])').waitFor({timeout:10000});
    await p.locator('#pb').click();
    await wait(p,'#brReader .br-verse');
    rows.push(['1440','first-visit focus','ok']);
  }finally{await clean.context.close();}
  for(const [name,w,h] of [['1440',1440,900],['1920',1920,1080],['320',320,568],['390',390,844],['412',412,915]]){
    const context=await browser.newContext({viewport:{width:w,height:h},isMobile:w<560,hasTouch:w<560,
      locale:'ru-RU',reducedMotion:'reduce',serviceWorkers:'block'});
    try{
      await context.route(u=>!u.href.startsWith('http://127.0.0.1:'),r=>r.abort());
      await context.addInitScript(()=>{
        localStorage.setItem('vahik-first-run-reset-20261211','1');localStorage.setItem('langChosen','1');
        localStorage.setItem('tourDone','1');localStorage.setItem('pfAck','1');sessionStorage.setItem('prayed','1');
        localStorage.setItem('theo-reader-v1',JSON.stringify({lang:'ru',autoMig:1,autoTheme:false,theme:'dark-black'}));
      });
      const p=await context.newPage();
      await p.goto(url,{waitUntil:'domcontentloaded'});
      await wait(p,'#brv-1');
      await p.evaluate(()=>document.fonts.ready.then(()=>null));
      await p.waitForFunction(()=>document.querySelector('#brRt').checkVisibility({visibilityProperty:true,opacityProperty:true}));
      const key=async selector=>{await p.locator(selector).focus();await p.keyboard.press('Enter');};
      const active=()=>p.evaluate(()=>document.activeElement.id);
      if(w<560){
        const viewport=await p.evaluate(()=>{
          const r=document.querySelector('#brv-1').getBoundingClientRect();
          return {w:innerWidth,doc:document.documentElement.scrollWidth,top:Math.round(r.top),bottom:Math.round(r.bottom)};
        });
        assert.equal(viewport.doc,viewport.w);assert(viewport.bottom<=h);
        await p.locator('#brRt').tap();
        await p.waitForFunction(()=>document.querySelector('#brRail.open #brRb')?.checkVisibility({opacityProperty:true,visibilityProperty:true}));
        const n=p.locator('#brv-1 .br-vnum');
        await n.tap();
        await wait(p,'#brCommentary.open');
        await p.keyboard.press('Escape');
        await p.locator('#brCommentary:not(.open)').waitFor({state:'attached'});
        assert.equal(await p.locator('#brRb [data-a=cross],#brRb .br-rpn').count(),0);
        const cross=p.locator('.hero .crossw');
        await cross.locator('.hs').first().scrollIntoViewIfNeeded();
        await cross.locator('.hs').first().tap();
        await p.waitForFunction(()=>document.querySelector('.hero .crossw .cross-stage')?.shadowRoot?.querySelector('dialog[open]')
          ||[...document.querySelector('.hero .crossw').children].some(e=>e.shadowRoot?.querySelector('dialog[open]'))
          ||document.querySelector('#crossTip.on'));
        rows.push([name,'verse with rail open and cross hotspot','ok',viewport]);
        continue;
      }
      await key('#brRt');
      await wait(p,'#brRb [data-a=find]');
      await key('#brRb [data-a=find]');
      await p.waitForFunction(()=>document.activeElement.id==='brSearchInput');
      await p.keyboard.type('abc');assert.equal(await p.locator('#brSearchInput').inputValue(),'abc');
      await p.keyboard.press('Escape');
      await p.waitForFunction(()=>document.activeElement.id==='brRt');
      await key('#brv-1 .br-vnum');
      await wait(p,'#brCommentary.open');
      for(let i=0;i<10;i++){
        await p.keyboard.press('Tab');
        assert.equal(await p.evaluate(()=>document.activeElement.closest('#brCommentary')?.id),'brCommentary');
      }
      await p.keyboard.press('Escape');
      await p.waitForFunction(()=>document.activeElement.classList.contains('br-vnum'));
      if(w===1440){
        const verse=p.locator('#brv-1 > .br-vtext');
        await verse.scrollIntoViewIfNeeded();
        const bounds=await verse.boundingBox();
        await p.mouse.move(bounds.x+bounds.width/2,bounds.y+bounds.height/2);
        await p.mouse.down();await p.waitForTimeout(1550);await p.mouse.up();
        const imagePromise=p.waitForEvent('download');
        await p.locator('#msShare:not(:disabled)').click();
        const image=await imagePromise;assert.match(image.suggestedFilename(),/\.png$/);
        assert.equal(await image.failure(),null);
        rows.push([name,'long press shares verse as PNG','ok']);
      }
      await key('#dt');await key('#bSet');
      const range=p.locator('#panel input[type=range]').first();
      await range.focus();const value=await range.inputValue();
      await p.keyboard.press('Escape');await p.keyboard.press('ArrowRight');
      assert.equal(await range.inputValue(),value);assert.equal(await active(),'bSet');
      await key('#brRt');await key('#brRb [data-a=cmp]');
      await p.locator('#brPop [data-x=on]').click();await p.locator('#brPop [data-v=syn]').click();
      await p.locator('#brPop [data-x=stat]').click();await p.keyboard.press('Escape');
      await wait(p,'.br-compare-labels');
      assert.match(await p.locator('.br-compare-labels').innerText(),/Кассиан[\s\S]*Синодальный/);
      if(!await p.locator('#brRail').evaluate(e=>e.classList.contains('open')))await key('#brRt');
      await key('#brRb [data-a=cmp]');await p.locator('#brPop [data-x=stat]').click();await p.keyboard.press('Escape');
      const toggle=p.locator('#brv-1 .br-alt-toggle');
      assert(await p.locator('#br-alt-1').evaluate(e=>e.inert));
      await toggle.focus();await p.keyboard.press('Space');assert.equal(await toggle.getAttribute('aria-expanded'),'true');
      assert(!(await p.locator('#br-alt-1').evaluate(e=>e.inert)));
      await p.evaluate(()=>window.__readerNav('rev',22,null));
      await p.locator('#brNext:disabled').waitFor({state:'attached'});
      assert.equal(await p.locator('#brRb [data-a=prev],#brRb [data-a=next]').count(),0);
      rows.push([name,'keyboard, comparison, chapter boundary','ok']);
    }finally{await context.close();}
  }
}
function differences() {
  const baseline=process.env.AUDIT_BASELINE;
  if(!baseline)return;
  for(const item of desktop) {
    const other=path.join(baseline,path.basename(item.file));
    if(!fs.existsSync(other))continue;
    const a=PNG.sync.read(fs.readFileSync(other)),b=PNG.sync.read(fs.readFileSync(item.file));
    assert.equal(a.width,b.width);assert.equal(a.height,b.height);
    let pixels=0; for(let i=0;i<a.data.length;i+=4) {
      if(a.data[i]!==b.data[i]||a.data[i+1]!==b.data[i+1]||a.data[i+2]!==b.data[i+2]||a.data[i+3]!==b.data[i+3])pixels++;
    }
    item.differentPixels=pixels;
  }
}
function persist() {
  fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({rows,scroll,consoleErrors,geometry,desktop,inventories},null,2));
}
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  url='http://127.0.0.1:'+server.address().port+'/Vahik/';
  let browser;
  try {
    const args=['--no-proxy-server','--autoplay-policy=no-user-gesture-required'];
    if(process.env.AUDIT_DESKTOP_PROOF)args.push('--disable-gpu','--force-color-profile=srgb');
    browser=await chromium.launch({executablePath:chrome||undefined,args});
    if(process.env.AUDIT_FIX_REGRESSION){await auditFixRegression(browser);console.log(rows.length+' audit regressions passed');return;}
    if(process.env.AUDIT_EXTRAS) {
      await cleanStart(browser);
      await offlineRun(browser);
      return;
    }
    for(const profile of profiles.filter(([name])=>!process.env.AUDIT_PROFILES||process.env.AUDIT_PROFILES.split(',').includes(name))) {
      let env;
      try{
        env=await start(browser,profile);
        if(process.env.AUDIT_DESKTOP_PROOF)await desktopProof(env);else await scenario(env);
      }
      catch(err){rows.push([profile[0],'startup','fail',String(err.message).split('\n')[0]]);}
      finally{await env?.context.close();persist();}
      const r=rows.filter(([name])=>name===profile[0]);console.log(profile[0],r.filter(x=>x[2]==='ok').length+'/'+r.length,'ok');
    }
    if(detailed&&!process.env.AUDIT_DESKTOP_PROOF){await cleanStart(browser);await offlineRun(browser);}
    differences();
  }finally {persist();await browser?.close();server.close();}
})().catch(error=>{console.error(error.message);process.exitCode=1;});
