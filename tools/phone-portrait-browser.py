"""VAHE rotation QA. python tools/phone-portrait-browser.py BUILT CHROMIUM OUT"""
import json,sys,threading,struct,re
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
src,exe,out=map(lambda x:Path(x).resolve(),sys.argv[1:4]);out.mkdir(parents=True,exist_ok=True)
class H(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def copyfile(self,a,b):
  try:super().copyfile(a,b)
  except (BrokenPipeError,ConnectionResetError):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=str(src)));threading.Thread(target=server.serve_forever,daemon=True).start();url='http://127.0.0.1:%d/'%server.server_port
init="""for(const k of ['vahik-first-run-reset-20261211','defMig3','fontMig2','langChosen','tourDone','nt-cass-default','hintsDone-v1'])localStorage[k]='1';sessionStorage.prayed='1';sessionStorage.hintShown='1';if(!localStorage['theo-reader-v1'])localStorage['theo-reader-v1']=JSON.stringify({lang:'ru',themeMode:'day',dayPalette:'warm-parchment',size:20,particles:'off',autoMig:1});if(!localStorage['nt-reader-integrated-v2'])localStorage['nt-reader-integrated-v2']=JSON.stringify({book:'jn',chapter:3,mode:'syn'});window.qaAudio=[];window.Audio=new Proxy(Audio,{construct(T,args){const a=new T(...args);window.qaAudio.push(a);return a}});"""
def read(f):return json.loads((src/f).read_text())
work=next(x for x in read('audio-v2/manifest.json')['works'] if x.get('bookKey')=='jn' and x.get('collectionKey')=='synodal')
dur={f['objectKey']:f['revision']['durationSec'] for f in read('audio-v2/works/'+work['id']+'.json')['files'].values()}
def route(r):
 u=r.request.url
 if u.startswith(url):return r.continue_()
 d=dur.get(unquote(urlparse(u).path).lstrip('/')) if urlparse(u).hostname=='audio.vahe.app' else None
 if d is None:return r.abort()
 n=round(8000*d);size=n+44;bounds=re.fullmatch(r'bytes=(\d+)-(\d*)',r.request.headers.get('range',''));a=int(bounds[1]) if bounds else 0;b=min(size-1,a+262143,int(bounds[2]) if bounds and bounds[2] else size-1) if bounds else size-1
 headers={'Access-Control-Allow-Origin':'*','Accept-Ranges':'bytes','Content-Type':'audio/wav'}
 if a>b:return r.fulfill(status=416,headers=headers|{'Content-Range':'bytes */'+str(size)})
 buf=bytearray(b'\x80'*(b-a+1));header=struct.pack('<4sI4s4sIHHIIHH4sI',b'RIFF',size-8,b'WAVE',b'fmt ',16,1,1,8000,8000,1,8,b'data',n)
 if a<44:buf[:min(44,b+1)-a]=header[a:min(44,b+1)]
 if bounds:headers['Content-Range']=f'bytes {a}-{b}/{size}'
 return r.fulfill(status=206 if bounds else 200,headers=headers,body=bytes(buf))
R={};errs=[]
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path=str(exe),args=['--disable-gpu','--disable-dev-shm-usage','--disable-background-networking'])
 def page(w,h,m,t=None):
  c=br.new_context(viewport={'width':w,'height':h},device_scale_factor=1,is_mobile=m,has_touch=m if t is None else t,locale='ru-RU',reduced_motion='reduce',service_workers='block');c.route('**/*',route);c.add_init_script(init);p=c.new_page();p.set_default_timeout(6500);p.on('pageerror',lambda e:errs.append(str(e)));p.goto(url,wait_until='domcontentloaded');p.wait_for_function("document.documentElement.classList.contains('rdy') && document.querySelector('#brReader .br-vtext')");p.evaluate('document.fonts.ready');return c,p
 def sel(p,s):p.locator(s).first.tap()
 def menu(p,id,tab=False):
  sel(p,'#mbMore')
  if tab:sel(p,'#vaheMobileMore [data-tab="1"]')
  sel(p,'#vaheMobileMore [data-action="'+id+'"]')
 def touch(p,loc):
  l,t,w,h=loc;x=l+w*.80;y=t+h*.5;cdp=p.context.new_cdp_session(p)
  for i in range(8):
   cdp.send('Input.dispatchTouchEvent',{'type':'touchMove' if i else 'touchStart','touchPoints':[{'x':x-i*w*.075,'y':y}]});p.wait_for_timeout(30)
  cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});cdp.detach();p.wait_for_timeout(450)
 def guard(p):return p.locator('#vahePortraitGuard[open]')
 def landscape(p,w,h=390):p.set_viewport_size({'width':w,'height':h});guard(p).wait_for();p.wait_for_timeout(120);assert p.locator('#portraitTitle').evaluate("e=>getComputedStyle(e).opacity==='1' && e.textContent.trim().length>0 && e.getBoundingClientRect().height>16");assert guard(p).evaluate("e=>e.contains(document.elementFromPoint(innerWidth/2,innerHeight/2)) && e.matches(':modal') && e.contains(document.activeElement)")
 def portrait(p,w,h):p.set_viewport_size({'width':w,'height':h});guard(p).wait_for(state='hidden');p.wait_for_timeout(280)
 def focus(p):return p.evaluate("()=>{let e=document.activeElement;while(e?.shadowRoot?.activeElement)e=e.shadowRoot.activeElement;return (e?.id||e?.className||e?.tagName)+'|'+(e?.getAttribute('data-tab')||'')}")
 def shot(p,n):p.screenshot(path=str(out/(n+'.png')))
 for w,h in [(320,568),(390,844),(430,932)]:
  c,p=page(w,h,True);menu(p,'saints');g=p.locator('.vf-carousel-guide');g.wait_for();assert g.inner_text().startswith('1 из 3');assert g.evaluate("e=>e.getBoundingClientRect().top>=0 && e.scrollWidth<=e.clientWidth+1")
  if w in (320,390):shot(p,f'carousel-{w}')
  tabs=p.locator('.vp-carousel');assert tabs.get_attribute('aria-describedby')==g.get_attribute('id')
  touch(p,list(tabs.bounding_box().values()));p.wait_for_function("document.querySelector('.vf-carousel-guide').innerText.startsWith('2 из 3')")
  chosen=p.locator('.vp-carousel [aria-pressed=true]');chosen.focus();p.keyboard.press('End');p.wait_for_function("document.querySelector('.vf-carousel-guide').innerText.startsWith('3 из 3')");assert chosen.get_attribute('data-saint-id')=='mark' and chosen.evaluate("b=>b===document.activeElement");c.close();R[f'carousel-{w}']='ordinal 1, 2 via touch, 3 via keyboard; visible accessible text'
 def setup(p,name):
  if name=='reading':p.locator('#brv-12').evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})");return '#brv-12'
  if name=='more':sel(p,'#mbMore');return '#vaheMobileMore:not([hidden])'
  if name=='books':sel(p,'#mbBooks');return '#brPop.open'
  if name=='search':sel(p,'#mbSearch');p.locator('#brSearchInput').fill('Ин 3:16');return '#brSearch.open'
  if name=='settings':menu(p,'bSet',True);return '#panel.open'
  if name=='comment':sel(p,'#brv-12 .br-vnum');p.locator('#brComBody .com-in p').first.wait_for();return '#brCommentary.open'
  if name=='compare':menu(p,'cmp');return '#brPop.open[data-k=cmp]'
  if name=='history':menu(p,'hist');return '#brHist.open'
  if name=='atlas':menu(p,'atlas');p.locator('#pvSheet.open .at-tabs button').first.wait_for();return '#pvSheet.open'
  if name=='constellation':menu(p,'atlas');sel(p,'#pvSheet .at-tabs [data-mode="1"]');return '#pvSheet.open .at-graph'
  if name=='saints':menu(p,'saints');p.locator('.vf-carousel-guide').wait_for();return '#vaheSaintsFolio[open]'
  if name=='life':menu(p,'saints');sel(p,'[data-saint-id=mark]');p.get_by_role('button',name='Открыть житие').tap();p.locator('.vp-text').wait_for();return '#vaheSaintsFolio .vp-text'
  if name=='zen':sel(p,'#mbZen');return 'body.zen'
  if name=='audio':sel(p,'#brMeta .chapter-listen');p.wait_for_function("qaAudio.some(a=>!a.paused&&!a.seeking&&a.currentTime>1)");return '#vahePremiumHost'
 for name in ['reading','more','books','search','settings','comment','compare','history','atlas','constellation','saints','life','zen','audio']:
  c,p=page(390,844,True);active=setup(p,name);p.locator(active).first.wait_for();p.wait_for_timeout(170)
  before={'key':p.evaluate("document.querySelector('#brChapterTitle').textContent"),'y':p.evaluate('scrollY'),'focus':focus(p),'route':p.evaluate("JSON.stringify(history.state)"),'readY':p.locator('#brv-12').evaluate('e=>e.getBoundingClientRect().top')}
  if name in ['comment','life','atlas','constellation','books']:
   target={'comment':'#brComBody','life':'.vp-scroll','atlas':'.pv-list','constellation':'.pv-list','books':'#brPop'}[name];p.locator(target).first.evaluate("e=>e.scrollTop=95");p.wait_for_timeout(200);oldPanelY=p.locator(target).first.evaluate('e=>e.scrollTop')
  if name=='audio':audioTime=p.evaluate("qaAudio.find(a=>!a.paused&&a.src.includes('audio.vahe.app')).currentTime");mediaSrc=p.evaluate("qaAudio.find(a=>!a.paused&&a.src.includes('audio.vahe.app')).src")
  landscape(p,932 if name in ['more','life','search','books'] else 844,430 if name in ['more','life','search','books'] else 390)
  if name=='comment':shot(p,'phone-portrait-notice')
  p.keyboard.press('Escape');p.keyboard.press('Tab');p.keyboard.press('ArrowRight');assert guard(p).is_visible()
  assert p.evaluate("document.querySelector('#vahePortraitGuard').contains(document.activeElement)")
  portrait(p,390,844);assert p.locator(active).first.is_visible(),name
  assert p.evaluate("document.querySelector('#brChapterTitle').textContent")==before['key'] and p.evaluate("JSON.stringify(history.state)")==before['route'],name
  if name=='search':assert p.locator('#brSearchInput').input_value()=='Ин 3:16'
  if name in ['comment','life','atlas','constellation','books']:
   afterPanelY=p.locator(target).first.evaluate('e=>e.scrollTop');assert abs(afterPanelY-oldPanelY)<2,(name,oldPanelY,afterPanelY)
  if name=='audio':
   p.wait_for_function("qaAudio.some(a=>!a.paused&&!a.seeking&&a.currentTime>1)");now=p.evaluate("qaAudio.find(a=>!a.paused&&a.src.includes('audio.vahe.app')).currentTime");assert now>audioTime and now-audioTime<8 and p.evaluate("qaAudio.find(a=>!a.paused&&a.src.includes('audio.vahe.app')).src")==mediaSrc;R['nativeAudio']={'syntheticWav':True,'deltaSeconds':now-audioTime}
  if name=='reading':
   drift=p.locator('#brv-12').evaluate('e=>e.getBoundingClientRect().top')-before['readY'];assert abs(drift)<2,drift;R['readerDriftPx']=drift
  if name in ['search','books','settings','life','saints','more','comment','atlas','zen']:assert focus(p)==before['focus'],(name,before['focus'],focus(p))
  R['rotate-'+name]='same route, panel/reader and chapter';(out/'partial.json').write_text(json.dumps(R,indent=2));c.close()
 for w,h,m,t in [(1440,900,False,False),(811,375,False,False),(1024,768,True,True),(960,600,True,True)]:
  c,p=page(w,h,m,t);assert not guard(p).count() and p.locator('link[rel=manifest]').get_attribute('href')=='manifest.webmanifest';c.close();R[f'noGate-{w}x{h}']=True
 c,p=page(844,390,True);guard(p).wait_for();shot(p,'landscape-entry');assert p.locator('link[rel=manifest]').get_attribute('href')=='manifest-phone.webmanifest';portrait(p,390,844);assert p.locator('#brReader .br-vtext').first.is_visible();c.close()
 c,p=page(390,844,True);cdp=c.new_cdp_session(p);cdp.send('Emulation.setDeviceMetricsOverride',dict(width=390,height=290,deviceScaleFactor=1,mobile=True,screenWidth=390,screenHeight=844,screenOrientation=dict(type='portraitPrimary',angle=0)));p.wait_for_timeout(150);assert not guard(p).count();R['shortPortraitKeyboard']='not blocked';c.close()
 c,p=page(844,390,True);p.goto(url+'assets/saints/folio-v2/mark-credits.html',wait_until='domcontentloaded');guard(p).wait_for();portrait(p,390,844);assert 'Марк' in p.title() and 'CC BY-SA' in p.locator('body').inner_text();c.close();R['sourcesPage']='first-party credits protected; original attribution visible in portrait'
 c,p=page(390,844,True);menu(p,'saints');p.locator('.vf-carousel-guide').wait_for();landscape(p,844);p.reload(wait_until='domcontentloaded');p.wait_for_function("document.querySelector('#vaheSaintsFolio')?.open && document.querySelector('#vahePortraitGuard')?.open");p.wait_for_timeout(250);assert guard(p).evaluate("e=>e.contains(document.elementFromPoint(innerWidth/2,innerHeight/2))");portrait(p,390,844);assert p.locator('#vaheSaintsFolio').is_visible();c.close();R['restoreNativeDialog']='cold landscape reload, guard above restored saints, intact on return'
 br.close()
R['pageErrors']=errs;assert not errs,errs;(out/'qa.json').write_text(json.dumps(R,indent=2));print(json.dumps(R,ensure_ascii=False),flush=True);server.shutdown()
