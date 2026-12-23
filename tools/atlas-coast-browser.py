"""Real browser: python tools/atlas-nineveh-browser.py BUILT-SITE CHROMIUM QA-out."""
from pathlib import Path
import sys,json,threading,re,time
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from playwright.sync_api import sync_playwright,expect
site,exe,out=map(lambda a:Path(a).resolve(),sys.argv[1:4]);out.mkdir(exist_ok=True,parents=True)
class H(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def copyfile(self,*a):
  try:return super().copyfile(*a)
  except (ConnectionResetError,BrokenPipeError):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=str(site)));threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:%d/'%server.server_port
YES=[('1kgs',5,1),('1kgs',17,9),('1chr',22,4),('isa',23,1),('ezek',28,2)];NO=[('judg',10,6),('joel',3,4),('ezra',3,7),('ezek',27,2)]
NAMES={'1kgs.5':'Тир','1kgs.17':'Сарепта','1chr.22':'Сидон','isa.23':'Тир','ezek.28':'Тир (названный город)','judg.10':'Сидон','joel.3':'Сидон','ezra.3':'Сидон','ezek.27':'Тир (названный город)'}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(exe),args=['--disable-gpu','--disable-dev-shm-usage'])
 print('Chromium',b.version,flush=True)
 for w,h in [(390,844),(1440,900)]:
  for bk,ch,v,failure in [(a,b,c,False) for a,b,c in YES+NO]+[('1kgs',5,1,True)]:
   cx=b.new_context(viewport={'width':w,'height':h},is_mobile=w==390,has_touch=w==390,locale='ru-RU',service_workers='block',reduced_motion='reduce')
   # Block network unless it is the built app on localhost. Failure case explicitly refuses both region images.
   def route(r):
    if not r.request.url.startswith(url):return r.abort()
    if failure and 'phoenician-coast-' in r.request.url:return r.fulfill(status=503,body='unavailable')
    return r.continue_()
   cx.route('**/*',route);p=cx.new_page();p.set_default_timeout(16000);errors=[];assets=[]
   p.on('request',lambda r:assets.append(r.url) if 'phoenician-coast-' in r.url else None);p.on('pageerror',lambda e:errors.append(str(e)))
   init="""for(const k of ['vahik-first-run-reset-20261211','defMig3','fontMig2','langChosen','tourDone','nt-cass-default'])localStorage[k]='1';localStorage['theo-reader-v1']=JSON.stringify({lang:'ru',themeMode:'DAY',dayPalette:'warm-parchment',nightPalette:'dark-black',particles:'off',autoMig:1});localStorage['nt-reader-integrated-v2']=JSON.stringify(BOOK);sessionStorage.prayed='1';sessionStorage.hintShown='1';localStorage['hintsDone-v1']=JSON.stringify({zen:true,cross:true,rail:true,dock:true,com:true});""".replace('DAY','day' if w==390 else 'night').replace('BOOK',json.dumps({'book':bk,'chapter':ch,'mode':'syn'}))
   p.add_init_script(init);p.goto(url,wait_until='domcontentloaded');p.locator('#brv-1 .br-vtext').wait_for();p.wait_for_function("document.documentElement.classList.contains('rdy')");assert not assets
   if w==390:p.locator('#mbMore').click();p.locator('[data-action=atlas]').click()
   else:p.locator('#brRt').click();p.locator('#brRb [data-a=atlas]').click()
   p.locator('.at-places button').filter(has_text=NAMES[f'{bk}.{ch}']).click();expect(p.locator('.at-detail .at-verse')).to_have_text(p.locator(f'#brv-{v} .br-vtext').inner_text(),use_inner_text=True)
   positive=(bk,ch,v) in YES and not failure
   svg=p.locator('.at-terrain svg')
   if positive:
    expect(svg).to_be_visible();expect(p.locator('[data-map-context=phoenicia]')).to_contain_text('Берег показан современный');expect(svg.locator('text.at-terrain-water')).to_have_text('Средиземное море')
    assert {u.split('?')[0].split('/')[-1] for u in assets}=={'phoenician-coast-light.webp','phoenician-coast-dark.webp'}
    expect(svg.locator('text.at-landform-label')).to_have_text('Хребет Ливан')
    # Fail if any two geographic labels actually overlap in the rendered report.
    tags=[n.bounding_box() for n in svg.locator('text.at-landform-label, text.at-terrain-water, [data-terrain-marker] text').all()];assert len(tags)>=3 and all(tags)
    for ii,u in enumerate(tags):
     for vbox in tags[ii+1:]:assert u['x']+u['width']<=vbox['x']+1 or u['y']+u['height']<=vbox['y']+1 or vbox['x']+vbox['width']<=u['x']+1 or vbox['y']+vbox['height']<=u['y']+1,(u,vbox)
    if (bk,ch)==('1kgs',5):
     svg.scroll_into_view_if_needed();svg.screenshot(path=str(out/f'relief-{w}.png'));box=svg.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2;base=svg.locator(':scope > g').first;zero=base.get_attribute('transform')
     if w==390:
      cd=cx.new_cdp_session(p)
      for name,dx in [('touchStart',14),('touchMove',30),('touchMove',48),('touchEnd',0)]:cd.send('Input.dispatchTouchEvent',{'type':name,'touchPoints':[{'x':x-dx,'y':y,'id':1},{'x':x+dx,'y':y,'id':2}] if dx else []})
     else:p.mouse.move(x,y);p.mouse.wheel(0,-310)
     expect(base).not_to_have_attribute('transform',zero);assert float(re.search(r'scale\(([^)]+)\)',base.get_attribute('transform'))[1])>1
     p.get_by_role('button',name='Весь регион').click();expect(base).to_have_attribute('transform',zero)
     expect(svg.locator('[aria-label*="Гевла"][aria-label*="одна из версий"]')).to_be_visible()
     p.locator('.at-places button').filter(has_text='Гевла').click();expect(p.locator('.at-detail .at-verse')).to_have_text(p.locator('#brv-18 .br-vtext').inner_text(),use_inner_text=True);p.locator('.at-places button').filter(has_text='Тир').first.click()
     print('PASS version+zoom',w, 'pinch' if w==390 else 'wheel',p.locator('html').get_attribute('data-theme'),flush=True)
   else:
    expect(p.locator('.at-map svg')).to_be_visible()
    if failure:p.wait_for_function("performance.getEntriesByType('resource').some(e=>e.name.includes('phoenician-coast-'))");p.wait_for_timeout(150)
    if not failure:assert not assets
    expect(svg).to_have_count(0)
   p.locator('.at-detail .at-open').click();expect(p.locator(f'#brv-{v}')).to_have_class(re.compile('target'));expect(p.locator('html')).not_to_have_class(re.compile('pv-open'));assert not errors,errors
   print('PASS',w,f'{bk}.{ch}:{v}','terrain' if positive else '503 fallback' if failure else 'overview retained',flush=True);cx.close()
 b.close()
server.shutdown()
