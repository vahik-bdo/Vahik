"""Check the folio's native interactions in a local built site. Args: BUILT CHROMIUM QA-OUT."""
from pathlib import Path
import json,sys,threading
from functools import partial
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright,expect
site,exe,out=map(lambda f:Path(f).resolve(),sys.argv[1:4]);out.mkdir(exist_ok=True,parents=True)
class H(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def copyfile(self,a,b):
  try:super().copyfile(a,b)
  except (BrokenPipeError,ConnectionResetError):pass
host=ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=str(site)));threading.Thread(target=host.serve_forever,daemon=True).start()
url='http://127.0.0.1:%d/'%host.server_port;R={};errors=[]
init="""for(const k of ['vahik-first-run-reset-20261211','defMig3','fontMig2','langChosen','tourDone','nt-cass-default'])localStorage[k]='1';localStorage['hintsDone-v1']=JSON.stringify({zen:true,cross:true,rail:true,dock:true,com:true});sessionStorage.prayed='1';sessionStorage.hintShown='1';localStorage['theo-reader-v1']=JSON.stringify({lang:'ru',themeMode:MODE,dayPalette:'warm-parchment',nightPalette:'dark-black',size:20,particles:'off',autoMig:1});localStorage['nt-reader-integrated-v2']=JSON.stringify({book:'jn',chapter:3,mode:'syn'});"""
def stage(k,v=True):R[k]=v;(out/'folio-ux.json').write_text(json.dumps(R,indent=2,ensure_ascii=False));print('PASS',k,flush=True)
def geom(e):return e.evaluate('e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)}')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(exe),args=['--disable-gpu','--disable-dev-shm-usage','--disable-background-networking']);stage('chromium',b.version)
 def start(w,osmode='light'):
  m=w<600;c=b.new_context(viewport=dict(width=w,height=844 if m else 900),is_mobile=m,has_touch=m,device_scale_factor=1,locale='ru-RU',color_scheme=osmode,service_workers='block',reduced_motion='reduce');c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort());return c
 def openapp(w,mode,osmode):
  c=start(w,osmode);c.add_init_script(init.replace('MODE',json.dumps(mode)));p=c.new_page();p.on('pageerror',lambda e:errors.append(str(e)));p.goto(url,wait_until='domcontentloaded');p.wait_for_function("document.documentElement.classList.contains('rdy') && document.querySelector('#brReader .br-vtext')");p.evaluate('document.fonts.ready');m=w<600;p.locator('#mbMore' if m else '#brRt').click();a=p.locator('#vaheMobileMore [data-action=saints]' if m else '#brRb [data-a=saints]');assert 'Святые' in (a.inner_text()+(a.get_attribute('aria-label') or ''));a.click();d=p.locator('#vaheSaintsFolio');d.locator('figure').wait_for();return c,p,d
 for w in (320,390,430,1440):
  for mo in (['day','night'] if w in (390,1440) else ['day']):
   om='dark' if mo=='day' else 'light';c,p,d=openapp(w,mo,om);sc=d.locator('.vp-scroll');bar=geom(d.locator('.vp-bar'));bodyY=p.evaluate('scrollY')
   for sid in ('mary','george','mark'):
    d.locator('[data-saint-id='+sid+']').click();p.wait_for_function("document.querySelector('#vaheSaintsFolio figure img')?.naturalWidth>0");p.evaluate('document.fonts.ready');t=d.locator('.vf-heading');go=d.get_by_role('button',name='Открыть житие');t0=geom(t);g0=geom(go);cap=d.locator('figcaption summary');cap.focus();p.keyboard.press('Enter');expect(cap.locator('..')).to_have_attribute('open','');t1=geom(t);g1=geom(go);detail=d.locator('figcaption details');area=geom(detail);figlinks=detail.locator('a');assert figlinks.count()==2 and figlinks.first.is_visible();p.keyboard.press('Tab');expect(figlinks.first).to_be_focused();assert bar==geom(d.locator('.vp-bar'));over=sc.evaluate('e=>e.scrollWidth-e.clientWidth');assert over<=1
    if w<600:
     assert area[2]>w*.8,(w,sid,area);assert abs(t0[1]-t1[1])<=3 and abs(g0[1]-g1[1])<=3,(sid,t0,t1,g0,g1)
    if (w==390 and sid=='mary' and mo=='day'):p.screenshot(path=str(out/'2-credit-after.png'))
    cap.focus();p.keyboard.press('Space');expect(cap.locator('..')).not_to_have_attribute('open','');assert geom(t)==t0 and geom(go)==g0
    if sid=='mark':
     d.get_by_text('Об издании и источниках',exact=True).click();a=d.get_by_role('link',name='14 точных версий и история авторства')
     with p.expect_popup() as pop:a.click()
     q=pop.value;q.get_by_role('heading',name='Марк Евангелист').wait_for();v=q.evaluate("()=>[document.documentElement.dataset.folioTheme,getComputedStyle(document.body).backgroundColor]");assert v==[mo,'rgb(49, 41, 35)' if mo=='night' else 'rgb(244, 233, 209)'],v
     assert q.locator('li a[href*="oldid="]').count()==14 and q.locator('a[href="https://creativecommons.org/licenses/by-sa/4.0/"]').count()==1
     if w==390 and mo=='night':q.screenshot(path=str(out/'3-theme-after.png'))
     q.close();d.get_by_text('Об издании и источниках',exact=True).click()
    go.click();pick=d.get_by_role('combobox',name='Раздел жития');pick.wait_for();n=pick.locator('option').count();assert n in (5,15,37)
    # Real scrolling from beginning to the end in the actual reading container.
    sc.evaluate('e=>e.scrollTo(0,e.scrollHeight)');onward=d.locator('.vf-continue');assert onward.inner_text()=='Далее: '+pick.locator('option').nth(1).inner_text();expect(onward).to_be_in_viewport()
    if w==390 and mo=='day' and sid=='mary':p.screenshot(path=str(out/'1-continue-after.png'))
    if w<600:onward.tap()
    else:onward.focus();p.keyboard.press('Enter')
    expect(pick).to_have_value('1');expect(pick).to_be_focused();assert sc.evaluate('e=>e.scrollTop')<=2
    d.get_by_role('button',name='Предыдущий раздел').click();expect(pick).to_have_value('0')
    pick.select_option(str(n-2));last=pick.locator('option').last.inner_text();sc.evaluate('e=>e.scrollTo(0,e.scrollHeight)');expect(onward).to_have_text('Далее: '+last);onward.click();expect(pick).to_have_value(str(n-1));assert onward.count()==0
    d.get_by_role('button',name='К святым').click();expect(d.get_by_role('button',name='Открыть житие')).to_be_focused()
    stage(f'{w}/{mo}/{sid}',dict(captionWidth=area[2],headerBefore=t0,headerAfter=t1,closedRestored=True,topBarUnchanged=True,nextToSecondAndLast=True,noNextAtEnd=True,sourceTheme=mo if sid=='mark' else None))
   d.get_by_role('button',name='Закрыть').click();assert p.evaluate('scrollY')==bodyY;c.close()
 for osmode,bg in [('dark','rgb(49, 41, 35)'),('light','rgb(244, 233, 209)')]:
  c=start(390,osmode);q=c.new_page();q.goto(url+'assets/saints/folio-v2/mark-credits.html');assert q.locator('body').evaluate('e=>getComputedStyle(e).backgroundColor')==bg;assert not q.locator('html').get_attribute('data-folio-theme');stage('unconfigured direct source uses OS '+osmode);c.close()
 b.close()
assert not errors,errors;stage('pageErrors',errors);host.shutdown()
