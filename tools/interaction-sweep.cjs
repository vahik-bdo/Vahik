/* Read-only UI measurement, isolated local fixtures. npm install playwright externally.
 Usage: node control-sweep.cjs <site-checkout> <results> [quick|sweep|touch] */
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),zlib=require('node:zlib');
if(process.argv.length<4)throw Error('Usage: AUDIT_CHROME=/path/chromium node tools/interaction-sweep.cjs <checkout> <output> [quick|representative|sweep|touch|onboard]');
const root=path.resolve(process.argv[2]),dest=path.resolve(process.argv[3]), mode=process.argv[4]||'quick';
const only=new Set((process.env.AUDIT_SCENES||'').split(',').filter(Boolean));
const src=fs.readFileSync(path.join(root,'tools/audio-audit-player.cjs'),'utf8');
const {types,fixtures,silence}=new Function('fs','path','root',src.slice(src.indexOf('const json ='),src.indexOf('const host ='))+'return {types,fixtures,silence};')(fs,path,root);
const init='('+src.split('await ctx.addInitScript(')[1].split('});\n  const p=')[0]+'})();';
const server=http.createServer((q,r)=>{const f=path.resolve(root,'.'+new URL(q.url,'http://local').pathname.replace(/^\/$/,'/index.html'));if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.writeHead(404).end();r.setHeader('Content-Type',types[path.extname(f)]||({'.mjs':'text/javascript','.jpg':'image/jpeg','.txt':'text/plain'})[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r)});
const injection=()=>{
 const props=['transform','translate','scale','rotate','marginTop','marginLeft','marginBottom','marginRight','width','height','top','left','right','bottom','paddingTop','paddingRight','paddingBottom','paddingLeft','fontWeight','fontSize','lineHeight','borderTopWidth','borderLeftWidth','borderBottomWidth','borderRightWidth','outlineStyle','outlineWidth','outlineOffset','outlineColor','opacity','color','backgroundColor','borderColor','filter','boxShadow','transitionProperty','transitionDuration','visibility','pointerEvents','display','animationName'];
 const semantic='button,a[href],input:not([type=hidden]),textarea,select,summary,[role=button],[role=tab],[role=slider],[role=menuitem],[role=switch],[role=checkbox],[tabindex]:not([tabindex="-1"]),[contenteditable=true],label:has(>input)';
 const ecss=e=>{const q=getComputedStyle(e);return props.map(k=>q[k]);};
 const xy=e=>{const q=e.getBoundingClientRect();return[q.x,q.y,q.width,q.height].map(x=>Math.round(x*10000)/10000)};
 const desc=(e,includeId)=>{
  if(e.id&&includeId)return '#'+CSS.escape(e.id);
  const keep=[...e.classList].filter(a=>!['on','open','active','act','lit','ready','current','playing','done','in','pick','is-done','move','focused','hidden','dark','rnd'].includes(a)).slice(0,3);
  const a=['data-a','data-tab','data-act','data-l','data-ct','data-act-id','data-s'].find(a=>e.hasAttribute(a));const th=a?'['+a+'="'+CSS.escape(e.getAttribute(a))+'"]':'';
  return e.localName+keep.map(c=>'.'+CSS.escape(c)).join('')+th+(e.localName==='input'?'[type="'+(e.getAttribute('type')||'text')+'"]':'');
 };
 const canonical=e=>{
   const root=e.getRootNode(),near=e.parentElement?.closest('[id]:not([id^="brv-"]):not([id^="br-alt-"])');
   const cut=(e.id||'').match(/^(brv-|br-alt-)/);
   return (root.host?desc(root.host,true)+'::shadow ':'')+(e.id&&!cut?'':near?'#'+CSS.escape(near.id)+' ':'')+desc(e,!cut);
 };
 window.vaheSweep={
  props,
  build(scope){
   const list=[],seen=new Set();
   const visit=(node,prefix)=>{
    const target=scope?node.querySelector(scope):null;
    const area=target||(!scope?node:null);
    if(area){
     const nodes=[...(area.matches?.(semantic)?[area]:[]),...area.querySelectorAll(semantic)];
     for(const e of nodes)if(!seen.has(e)){seen.add(e);list.push(e)}
    }
    for(const child of (target?target:node).querySelectorAll('*')){
     if(child.shadowRoot)visit(child.shadowRoot,prefix+desc(child,true)+'::shadow ');
    }
    if(target?.shadowRoot)visit(target.shadowRoot,prefix+desc(target,true)+'::shadow ');
   };
   if(scope?.startsWith('@audio'))visitShadow(document.querySelector('#vahePremiumHost')?.shadowRoot);
   else if(scope==='@cross')visitShadow(document.querySelector('.cross-relief')?.shadowRoot);
   else visit(document,'');
   function visitShadow(r){if(!r)return;for(const e of r.querySelectorAll(semantic))list.push(e)}
   this.list=list;
   return list.map((e,i)=>{
    const c=getComputedStyle(e),r=e.getBoundingClientRect(),isHidden=e.closest('[hidden],[inert],[aria-hidden=true]')||e.getRootNode().host?.closest('[hidden],[inert],[aria-hidden=true]');
    const dis=e.disabled||e.getAttribute('aria-disabled')==='true';
    let why=isHidden?'hidden-inert':!r.width||!r.height||c.display==='none'||c.visibility==='hidden'?'no-box':c.pointerEvents==='none'&&e.tabIndex<0?'noninteractive':dis?'disabled':null;
    if(!why){for(let n=e;n;n=n.parentElement)if(getComputedStyle(n).opacity==='0'){why='opacity-zero';break}}
    const z=e.getRootNode(),inside=r.bottom>0&&r.right>0&&r.left<innerWidth&&r.top<innerHeight;
    const hit=inside&&(z.elementFromPoint?.(Math.max(0,Math.min(innerWidth-1,r.x+r.width/2)),Math.max(0,Math.min(innerHeight-1,r.y+r.height/2)))||null);
    return {i,type:canonical(e),kind:e.getAttribute('role')||e.localName,detail:e.localName==='input'?e.type:'',label:(e.getAttribute('aria-label')||e.title||(e.localName==='textarea'||e.localName==='input'?'':e.textContent)).trim().replace(/\s+/g,' ').slice(0,100),hasTab:e.tabIndex>=0,inside,hit:!!hit&&(e===hit||e.contains(hit)),why,root:z.host?desc(z.host,true):'light'};
   })
  },
  read(i,key){
   const e=this.list[i];if(!e?.isConnected)return null;
   // Dampen only interaction transitions in the measurement harness. Entry
   // motion finishes naturally; this gets the endpoint of the forced pseudo.
   getComputedStyle(e).opacity;
   for(const a of e.getAnimations({subtree:true}))if(a.constructor.name==='CSSTransition')try{a.finish()}catch{}
   const s=(p)=>{const c=getComputedStyle(e,p);return[c.content,c.opacity,c.transform,c.translate,c.scale,c.width,c.height,c.backgroundColor,c.color,c.boxShadow,c.borderTopWidth]};
   const descendants=[...e.querySelectorAll('svg,svg>path,svg>g,svg>use,.bar,.nature-sigil,.br-reflection-summary,.at-sw i')].slice(0,7);
   return {r:xy(e),css:ecss(e),before:s('::before'),after:s('::after'),kids:descendants.map(x=>[desc(x,true),xy(x),getComputedStyle(x).transform,getComputedStyle(x).translate,getComputedStyle(x).scale]),pseudo:commandsHere.map(x=>e.matches(':'+x)),focused:e===document.activeElement||e===e.getRootNode().activeElement};
  }
 };const commandsHere=['hover','active','focus','focus-visible'];
};
async function sweep(browser,url,[w,lang,theme,touch]){
 const ptag=[w,lang,theme,touch?'touch':'mouse'].join('-'),output=path.join(dest,ptag+'.json.gz');
 const rows=[],sceneLog=[],attempt=[];
 const save=value=>{const f=output+'.part';fs.writeFileSync(f,zlib.gzipSync(JSON.stringify(value)));fs.renameSync(f,output)};
 const ctx=await browser.newContext({viewport:{width:w,height:w===360?800:w===768?1024:900},deviceScaleFactor:2,locale:lang,isMobile:touch,hasTouch:touch,serviceWorkers:'block'});
 const doc=await ctx.newPage();
 try{
 await ctx.route(u=>u.origin!==url,r=>{const u=new URL(r.request().url());if(u.hostname==='audio.vahe.app'){let d=fixtures.get(decodeURIComponent(u.pathname.slice(1)));return d?silence(r,d):r.abort()}return r.abort()});
 await ctx.addInitScript(mode==='onboard'?init.replace("localStorage.setItem('langChosen','1');",''):init);await ctx.addInitScript(({lang,theme,touch})=>{
  localStorage.setItem('theo-reader-v1',JSON.stringify({lang,autoMig:1,autoTheme:false,theme}));
  localStorage.setItem('nt-reader-integrated-v2',JSON.stringify({book:'jn',chapter:3,mode:({ru:'syn',en:'nasb',hy:'arar',de:'elb'})[lang]}));
 },{lang,theme,touch});await ctx.addInitScript(injection);
 let cd;await doc.goto(url+'/?lite=0',{waitUntil:'domcontentloaded',timeout:22000});await doc.locator('#brv-1').waitFor({timeout:14000});await doc.evaluate(()=>document.fonts.ready.then(()=>null));
 const act=async(sel,action='click')=>{
  const l=doc.locator(sel).first();if(!await l.count())return false;
  if(action==='click'||action==='tap'){
   try{await l.waitFor({state:'visible',timeout:1000})}catch{}
   if(await l.isVisible()){try{if(touch)await l.tap({timeout:1250});else await l.click({timeout:1250});attempt.push([sel,'native']);return true}catch{}}
   if(await l.evaluate(e=>!e.closest('[hidden],[inert]')&&e.getClientRects().length&&getComputedStyle(e).visibility==='visible')){
    await l.evaluate(e=>e.click());attempt.push([sel,'dom-click']);return true;
   }return false
  }
  return false;
 };
 const close=async()=>{for(let i=0;i<2;i++)await doc.keyboard.press('Escape').catch(()=>{});await doc.waitForTimeout(290);if(await doc.locator('#ctm.open .ct-x').isVisible())await act('#ctm.open .ct-x')};
 const dock=async()=>{if(!await doc.locator('#dock.open').count()){await act('#dt');await doc.waitForTimeout(490)}return !!await doc.locator('#dock.open').count()};
 const rail=async()=>{const btn=doc.locator('#brRt');if(await btn.isVisible()&&!await doc.locator('#brRail.open').count())await act('#brRt');await doc.waitForTimeout(260)};
 const wait=async(sel,ms=1800)=>{try{await doc.locator(sel).first().waitFor({state:'visible',timeout:ms});return true}catch{return false}};
 const diagnostic=async(scene,scope,method=null)=>{
  if(!cd){cd=await ctx.newCDPSession(doc);await cd.send('DOM.enable');await cd.send('CSS.enable');await cd.send('DOM.getDocument',{depth:0,pierce:true})}
  await doc.mouse.move(1,1).catch(()=>{});
  await doc.evaluate(()=>{const e=document.activeElement;e?.blur?.()}).catch(()=>{});
  const list=await doc.evaluate(s=>window.vaheSweep.build(s),scope);
  const start=rows.length,multi={};
  for(const m of list){
   const occurrence=(multi[m.type]=(multi[m.type]||0)+1);
   const rec={scene,scope,method:'CDP-only',occurrence,...m};
   rows.push(rec);
   if(m.why)continue;
   const idx=m.i;
   const h=await cd.send('Runtime.evaluate',{expression:'window.vaheSweep.list['+idx+']'});
   if(!h.result.objectId){rec.why='no-object';continue}
   const {nodeId}=await cd.send('DOM.requestNode',{objectId:h.result.objectId});
   if(!nodeId){rec.why='no-CDP-node';continue}
   const read=async()=>{const x=await cd.send('Runtime.evaluate',{expression:'window.vaheSweep.read('+idx+')',returnByValue:true});return x.result.value||null};
   const force=forcedPseudoClasses=>cd.send('CSS.forcePseudoState',{nodeId,forcedPseudoClasses});
   try{
    rec.rest=await read();
    if(!touch){await force(['hover']);rec.hover=await read();await force(['hover','active']);rec.active=await read();}
    else{await force(['active']);rec.active=await read();await force(['hover']);rec.sticky=await read();}
    if(m.hasTab){await force(['focus','focus-visible']);rec.focus=await read();}
    await force([]);rec.restEnd=await read();
    rec.drift=rec.rest&&rec.restEnd?Math.max(...rec.rest.r.map((x,i)=>Math.abs(x-rec.restEnd.r[i]))):null;
   }catch(e){rec.why='CDP '+e.message.split('\n')[0]}
   finally{await force([]).catch(()=>{});await cd.send('Runtime.releaseObject',{objectId:h.result.objectId}).catch(()=>{})}
  }
  sceneLog.push({scene,scope,reachable:true,subjects:rows.length-start,caseMethod:method});
  // Write each completed scene so a reconnect cannot erase the sweep.
  save({ptag,w,lang,theme,touch,rows,scenes:sceneLog,actions:attempt,props:await doc.evaluate(()=>window.vaheSweep.props)});
 };
 const scene=async(name,selector,opening,settle=340)=>{
  try{if(opening)await opening();let actual=selector==='@audio:orb'?'#vahePremiumHost #orb':selector==='@audio'?'#vahePremiumHost #pl':selector==='@cross'?'.cross-relief #panel':selector;
   if(actual&&!await wait(actual))throw Error('surface not reached');await doc.waitForTimeout(settle);
   // Reader navigation may still be auto-scrolling the selected row. A wheel
   // event of zero distance cancels the existing navigation animation.
   if(selector?.startsWith('#brPop'))await doc.locator(selector).first().dispatchEvent('wheel',{deltaY:0});
   if(!only.size||only.has(name))await diagnostic(name,selector);
   else sceneLog.push({scene:name,scope:selector,reachable:true,subjects:0,caseMethod:'navigation only'});
  }catch(e){sceneLog.push({scene:name,scope:selector,reachable:false,error:e.message.split('\n')[0]})}
 };
 if(mode==='onboard'){await scene('first-run-language','#lpk.on',null,1350);console.log(ptag,'onboard',rows.length);return}
 await scene('reader',null,null,520);
 await scene('language','#lm.open',()=>act('#lb'));await close();
 await scene('rail','#brRail',rail);
 await scene('book-picker','#brPop.open',async()=>{await rail();await act('#brRb [data-a=nav]')});
 await scene('chapter-picker','#brPop.open',()=>act('#brPop [data-nb=jn]'),560);
 await scene('verse-picker','#brPop.open',()=>act('#brPop [data-nc="3"]'),560);await close();
 if(await doc.locator('#brRail.open').count())await act('#brRt');await close();
 await scene('compare','#brPop.open[data-k=cmp]',async()=>{await rail();await act('#brRb [data-a=cmp]')});
 await scene('compare-enabled','#brPop.open[data-k=cmp]',()=>act('#brPop [data-x=on]'));await close();if(await doc.locator('#brRail.open').count())await act('#brRt');await close();
 await scene('history','#brHist.open',async()=>{await rail();await act('#brRb [data-a=hist]')});await close();
 await scene('commentary','#brCommentary.open',()=>act('#brv-1 .br-vnum'),650);await close();
 await scene('search-rail','#brSearch.open',async()=>{await rail();await act('#brRb [data-a=find]');const field=doc.locator('#brSearchInput');if(await field.isVisible()){await field.fill(({ru:'Иоанн 3:16',en:'John 3:16',hy:'Հովհաննես 3:16',de:'Johannes 3:16'})[lang]);await doc.waitForTimeout(420)}});await close();
 await scene('search','#brSearch.open',async()=>{await dock();await act('#bFind');const field=doc.locator('#brSearchInput');if(await field.isVisible()){await field.fill(({ru:'Иоанн 3:16',en:'John 3:16',hy:'Հովհաննես 3:16',de:'Johannes 3:16'})[lang]);await doc.waitForTimeout(400)}},480);await close();
 await scene('dock','#dock.open',dock);
 await scene('settings-view','#panel.open',async()=>{await dock();await act('#bSet');await act('#panel [data-tab=view]')},530);
 await scene('settings-atmosphere','#panel.open',()=>act('#panel [data-tab=atm]'),530);
 await scene('settings-sound','#panel.open',()=>act('#panel [data-tab=snd]'),530);
 await scene('settings-offline','#panel.open',()=>act('#panel [data-tab=off]'),530);
 await scene('hint-help','#hlp',async()=>{await act('#panel [data-tab=view]');await act('#bHelp')});
 await scene('hint-tour','#hna',()=>act('#hlp .hlp-again'),680);await close();
 await scene('note-list','#npanel.open',async()=>{await dock();await act('#bNotes')});
 await scene('note-edit','#modal.open',()=>act('#bNew'));
 if(await doc.locator('#modal.open textarea').isVisible()){await doc.locator('#modal.open textarea').fill('VAHE audit fixture');await act('#modal #ms');await doc.waitForTimeout(420)}
 await close();
 await scene('note-saved','#npanel.open',async()=>{await dock();await act('#bNotes')});await close();
 await scene('prayers','#ppanel.open',async()=>{await dock();await act('#bPr')});await close();
 const v=doc.locator('#brv-1 .br-vtext').first();
 if(!touch&&await v.isVisible())await v.dblclick({timeout:950}).catch(()=>{});
 await scene('favorites','#hpanel.open',async()=>{await dock();await act('#bHeart')});await close();
 await scene('plan-setup','#rpanel.open',async()=>{await dock();await act('#bPlan')});
 await scene('plan-expanded','#rpanel.open',async()=>{await act('#rpanel .pl-books > summary');await act('#rpanel .pl-presets > summary')});
 await scene('plan-active','#rpanel.open',()=>act('#rpanel [data-act=pick]'),500);await close();
 await scene('contact','#ctm.open',async()=>{await dock();await act('#bContact')});await close();
 await scene('install','#instBox',async()=>{await dock();await act('#bInst')});await close();
 await scene('parallels','#pvSheet',async()=>{await doc.evaluate(()=>window.__showParallels?.('jn',3,[16],document.querySelector('#brChapterTitle')?.textContent+' :16'))});await close();
 if(lang==='ru'){await scene('translation-guide','.tri-ov',async()=>doc.evaluate(()=>window.TrInfo?.open('cass')));await close();}
 await scene('reflection-dialog','.br-reflection-detail[open]',()=>act('.br-reflection-cover'));await close();
 if(await doc.locator('#dock.open').count())await act('#dt');await close();
 if(lang==='ru'){
  await scene('audio-compact','@audio',async()=>{const l=doc.locator('#brMeta .listen-inline');if(await l.isVisible()){await l.focus();await l.press('Enter');await doc.waitForFunction(()=>window.testAudio?.some(a=>!a.paused&&a.currentTime>0),undefined,{timeout:6000})}},650);
  await scene('audio-expanded','@audio',()=>act('#vahePremiumHost .label'),1300);
  await scene('audio-folded','@audio:orb',async()=>{await doc.locator('#vahePremiumHost #handle').press('Enter').catch(()=>{});await act('#vahePremiumHost #fold')},800);
 }else sceneLog.push({scene:'audio-compact/expanded',reachable:false,error:'RU Synodal WAV fixture only; controls share the shadow template'});
 await scene('cross-macro','@cross',async()=>{await doc.waitForFunction(()=>!!document.querySelector('.cross-relief')?.shadowRoot?.querySelector('#study'),undefined,{timeout:8500});await doc.evaluate(()=>window.__openCrossDetails?.());await doc.waitForFunction(()=>document.querySelector('.cross-relief').shadowRoot.querySelector('#study').classList.contains('settled'),undefined,{timeout:13000});},450);
 if(await wait('.cross-relief dialog[open] #home',600))await act('.cross-relief dialog[open] #home');
 save({ptag,w,lang,theme,touch,rows,scenes:sceneLog,actions:attempt,props:await doc.evaluate(()=>window.vaheSweep.props)});
 console.log(ptag,rows.length,rows.filter(r=>r.rest).length,sceneLog.filter(s=>s.reachable).length,sceneLog.filter(s=>!s.reachable).map(s=>s.scene).join(','));
 }catch(e){console.error(ptag,e.message.split('\n')[0]);fs.writeFileSync(path.join(dest,ptag+'.error'),e.stack)}
 finally{await ctx.close()}
}
(async()=>{fs.mkdirSync(dest,{recursive:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
 const b=await chromium.launch({executablePath:process.env.AUDIT_CHROME||(fs.existsSync(path.join(__dirname,'chromium'))?path.join(__dirname,'chromium'):undefined),args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
 try{const all=mode==='representative'?[[360,'ru','dark-black',false],[768,'en','warm-parchment',false],[1440,'hy','dark-black',false],[1440,'de','warm-parchment',false]]:mode==='sweep'?[360,768,1440].flatMap(w=>['ru','en','hy','de'].flatMap(l=>['dark-black','warm-parchment'].map(t=>[w,l,t,false]))):mode==='touch'?[[360,'ru','dark-black',true],[360,'hy','warm-parchment',true]]:mode==='onboard'?[[360,'ru','dark-black',true],[768,'ru','dark-black',false]]:[[768,'ru','dark-black',false]];
 for(let i=0;i<all.length;i+=4)await Promise.all(all.slice(i,i+4).map(p=>sweep(b,url,p)));
 }finally{await b.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
