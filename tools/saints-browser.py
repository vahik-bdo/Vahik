"""Check native shelf in a built VAHE site. python3 tools/saints-browser.py SITE CHROMIUM RESULT.json"""
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect
import json,sys,threading,os
site=Path(sys.argv[1]).resolve(); result=Path(sys.argv[3]); prefix='/assets/saints/'
v1='folio-v1/';v2='folio-v2/'
fixture="""for(const k of ['vahik-first-run-reset-20261211','defMig3','fontMig2','langChosen','tourDone','nt-cass-default'])localStorage[k]='1';if(!localStorage['theo-reader-v1'])localStorage['theo-reader-v1']=JSON.stringify({lang:'ru',theme:'dark-black',particles:'off',autoMig:1,autoTheme:false,notes:[]});if(!localStorage['nt-reader-integrated-v2'])localStorage['nt-reader-integrated-v2']=JSON.stringify({book:'jn',chapter:3,mode:'syn'});sessionStorage.prayed='1';sessionStorage.hintShown='1';localStorage['hintsDone-v1']=JSON.stringify({zen:true,cross:true,rail:true,dock:true,com:true});"""
def check(name,value=True):
 record[name]=value;result.write_text(json.dumps(record,ensure_ascii=False,indent=2));print('PASS',name,flush=True)
class H(SimpleHTTPRequestHandler):
 def do_GET(self):
  path=urlsplit(self.path).path
  if path.startswith(prefix):
   self.server.paths.append(path[len(prefix):])
   if path[len(prefix):] in self.server.fail:self.send_error(503);return
   gate=self.server.gates.get(path[len(prefix):]);gate and gate.wait(8)
  super().do_GET()
 def log_message(self,*args):pass
 def copyfile(self,a,b):
  try:super().copyfile(a,b)
  except (ConnectionResetError,BrokenPipeError):pass
record={}
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[2],args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--disable-background-networking','--proxy-server=http://127.0.0.1:9','--proxy-bypass-list=127.0.0.1'])
 check('Chromium',b.version)
 def start(width,sw=False):
  host=ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=str(site)));host.paths=[];host.fail=set();host.gates={};threading.Thread(target=host.serve_forever,daemon=True).start()
  mobile=width<600;c=b.new_context(viewport={'width':width,'height':844 if mobile else 900},locale='ru-RU',is_mobile=mobile,has_touch=mobile,reduced_motion='reduce',service_workers='allow' if sw else 'block')
  c.add_init_script(fixture.replace("dark-black","warm-parchment") if width>=600 else fixture);p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.set_default_timeout(11000);p.goto(f'http://127.0.0.1:{host.server_port}/',wait_until='domcontentloaded')
  p.locator('#brReader .br-verse').first.wait_for(timeout=25000);p.wait_for_function("document.documentElement.classList.contains('rdy')");p.evaluate("document.getElementById('prayer')?.classList.add('off');scrollTo({top:640,behavior:'instant'})");p.wait_for_timeout(200);assert not host.paths
  trigger=p.locator('#mbMore' if mobile else '#brRt')
  def enter():
   trigger.click();p.locator('#vaheMobileMore [data-action=saints]' if mobile else '#brRb [data-a=saints]').click()
  def end():assert not errs,errs;c.close();host.shutdown();host.server_close()
  return host,c,p,p.locator('#vaheSaintsFolio'),trigger,enter,end
 for width in (390,1440):
  h,c,p,d,trigger,enter,end=start(width);bg=p.evaluate('scrollY');chapter=p.locator('#brChapterTitle').inner_text();assert bg>100;enter()
  expect(d.get_by_role('heading',name='Мария Египетская')).to_be_visible();p.wait_for_function("document.querySelector('#vaheSaintsFolio img')?.naturalWidth===497")
  assert sorted(h.paths)==sorted([v2+'reader.mjs',v2+'reader.css',v2+'cards.json',v2+'readings.json',v1+'mary.webp']),h.paths
  assert d.locator('h2').evaluate('e=>Number(getComputedStyle(e).opacity)')==1;assert d.locator('.vp-scroll').evaluate('e=>e.scrollWidth<=e.clientWidth+1');expect(d.locator('.vf-memory')).to_contain_text('14 апреля')
  check(str(width)+' startup and first shelf',{'requestsBeforeOpen':0,'requestsAfterOpen':h.paths[:],'bytes':sum((site/prefix.strip('/')/n).stat().st_size for n in h.paths)})
  assert d.get_attribute('data-theme')==('night' if width<600 else 'day')
  assert 'Literata Local' in d.locator('h3').evaluate('e=>getComputedStyle(e).fontFamily')
  if os.getenv('SAINTS_QA_CAPTURE'):p.screenshot(path=str(Path(os.environ['SAINTS_QA_CAPTURE'])/('folio-'+str(width)+'.png')))
  if width<600:
   ipc=c.new_cdp_session(p);area=d.locator('.vp-folio').bounding_box();x=area['x']+area['width']*.83;y=area['y']+42
   ipc.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
   for step in (24,48,72,96):ipc.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x-step,'y':y}]})
   ipc.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
   expect(d.get_by_role('heading',name='Георгий Победоносец')).to_be_visible()
   d.locator('[data-saint-id=mary]').click();check('390 actual touch swipe across card')
  # Native selector, modal keyboard, and screen-reader accessible metadata.
  g=d.locator('[data-saint-id=george]');m=d.locator('[data-saint-id=mary]');m.focus();p.keyboard.press('ArrowRight');expect(g).to_be_focused();expect(g).to_have_attribute('aria-pressed','true');expect(d.locator('.vf-memory')).to_contain_text('6 мая')
  base=site/prefix.strip('/')/v2; cards={c['id']:c for c in json.loads((base/'readings.json').read_text())}
  assert len(cards)==9 and 'george' not in cards
  assert d.locator('[data-saint-id]').count()==10
  for id in ['george',*cards]:
   card=cards.get(id,{})
   d.locator('[data-saint-id='+id+']').click();image=d.locator('figure img');p.wait_for_function("document.querySelector('#vaheSaintsFolio img')?.naturalWidth > 0");d.locator('figcaption summary').click()
   if id in ('mary','george','mark'):expect(d.locator('figcaption')).to_contain_text('The Walters Art Museum' if id=='mark' else 'Museum of the Russian icon')
   assert d.locator('figcaption a').last.get_attribute('href')==(card.get('iconLicense') or 'https://creativecommons.org/licenses/by-sa/3.0/')
   if card:assert d.locator('figcaption a').first.get_attribute('href')==card['iconSource']
   d.locator('figcaption summary').click()
   if id=='nina':expect(d.locator('.vf-prose')).to_contain_text('Не дословное житие')
   if id=='george':expect(d.locator('.vf-prose')).to_contain_text('Историческое издание')
   if id=='mark':
    p.wait_for_function("document.querySelector('#vaheSaintsFolio img').naturalWidth===500")
    expect(d.locator('.vf-memory')).to_contain_text('8 мая');d.get_by_text('Об издании и источниках',exact=True).click()
    with c.expect_page() as opened:d.get_by_role('link',name='14 точных версий и история авторства').click()
    info=opened.value;info.wait_for_load_state();assert info.locator('li a[href*="oldid="]').count()==14;assert info.locator('a[href="https://creativecommons.org/licenses/by-sa/4.0/"]').count()==1;info.close();d.get_by_text('Об издании и источниках',exact=True).click()
   source=json.loads((base/(card['files']['reading'] if card else '../folio-v1/george.json')).read_text());d.get_by_role('button',name='Открыть житие').click();pick=d.get_by_role('combobox',name='Раздел жития');expect(pick).to_be_visible();assert pick.locator('option').count()==len(source['parts']);counts={'sections':len(source['parts']),'blocks':0,'notes':0,'hymns':0}
   for i,part in enumerate(source['parts']):
    pick.select_option(str(i));expected=[__import__('re').sub(r'\[(\d+)\]',r'\1',s).replace('{','').replace('}','') for s in part.get('blocks',[])];actual=d.locator('[data-print-block]').all_text_contents();assert expected==actual,(id,i)
    assert d.locator('.vp-text li').count()==len(part.get('notes',[]))
    assert d.locator('.vp-text > p[lang="'+('cu' if id=='george' else 'ru')+'"]').all_text_contents()==[text+''.join(str(n) for n in part.get('hymnNoteMarkers',{}).get(str(j),[])) for j,(_,text) in enumerate(part.get('hymns',[]))]
    assert d.locator('.vp-text sup a').evaluate_all("links=>links.every(a=>!!document.getElementById(a.hash.slice(1)))")
    assert (d.locator('.vf-continue').count()>0)==(i+1<len(source['parts']))
    if source.get('separateLiturgy') and i+1==len(source['parts']):assert d.locator('.vp-text details p[lang=cu]').text_content()==source['separateLiturgy']['text']
    if part.get('readingNote'):expect(d.locator('.vp-text')).to_contain_text(part['readingNote'])
    if part.get('blockHeadings'):assert all(t in d.locator('.vp-text h3').all_text_contents() for t in part['blockHeadings'])
    counts['blocks']+=len(actual);counts['notes']+=len(part.get('notes',[]));counts['hymns']+=len(part.get('hymns',[]))
   check(str(width)+' '+id+' rendered source',counts);pick.select_option('1');d.locator('.vp-scroll').evaluate('e=>e.scrollTop=300');p.wait_for_timeout(120);y=d.locator('.vp-scroll').evaluate('e=>e.scrollTop');assert y>75 or id=='nina'
   p.go_back(wait_until='commit');expect(d.get_by_role('button',name='Открыть житие')).to_be_focused();d.get_by_role('button',name='Открыть житие').click();expect(pick).to_have_value('1');assert abs(d.locator('.vp-scroll').evaluate('e=>e.scrollTop')-y)<3
   p.keyboard.press('Escape');expect(d.get_by_role('button',name='Открыть житие')).to_be_focused()
  d.get_by_role('button',name='Закрыть').click();expect(d).not_to_be_visible();expect(trigger).to_be_focused();assert abs(p.evaluate('scrollY')-bg)<3 and p.locator('#brChapterTitle').inner_text()==chapter
  check(str(width)+' browser Back, Escape, close and both reading offsets');end()
 h,c,p,d,trigger,enter,end=start(390);h.fail.add(v2+'reader.mjs');enter();expect(d.get_by_role('button',name='Повторить')).to_be_visible();h.fail.clear();d.get_by_role('button',name='Повторить').click();expect(d.locator('figure')).to_be_visible();h.fail.add(v2+'content/mary/reading.ru.json');d.get_by_role('button',name='Открыть житие').click();expect(d.get_by_role('button',name='Повторить')).to_be_visible();h.fail.clear();d.get_by_role('button',name='Повторить').click();expect(d.locator('.vp-text')).to_be_visible();check('module and text 503 recover without reload');end()
 h,c,p,d,trigger,enter,end=start(1440);gate=threading.Event();h.gates[v2+'reader.mjs']=gate;enter();expect(d.get_by_role('status')).to_be_visible();p.go_back(wait_until='commit');expect(d).not_to_be_visible();gate.set();p.wait_for_timeout(350);expect(d).not_to_be_visible();p.go_forward(wait_until='commit');expect(d.locator('.vp-folio')).to_be_visible();check('Back while loading, no ghost modal, Forward restores');end()
 h,c,p,d,trigger,enter,end=start(390,True);p.wait_for_function('!!navigator.serviceWorker.controller',timeout=45000)
 keys="""async()=>{const k=[];for(const n of await caches.keys()){for(const r of await (await caches.open(n)).keys())if(r.url.includes('/assets/saints/'))k.push(new URL(r.url).pathname.split('/assets/saints/')[1])}return k.sort()}"""
 assert p.evaluate(keys)==[] and h.paths==[];check('real SW zero startup requests and cache entries')
 c.set_offline(True);enter();expect(d.get_by_role('status')).to_contain_text('Без сети');d.get_by_role('button',name='Закрыть').click();expect(d).not_to_be_visible();expect(trigger).to_be_focused();c.set_offline(False);enter();expect(d.locator('figure')).to_be_visible();d.get_by_role('button',name='Открыть житие').click();expect(d.locator('.vp-text')).to_be_visible()
 p.wait_for_function('async()=> (await ('+keys+')()).includes("folio-v2/content/mary/reading.ru.json")');check('offline first open, online recovery and cached files',p.evaluate(keys))
 d.get_by_role('button',name='К святым').click();d.locator('[data-saint-id=mark]').click();d.get_by_role('button',name='Открыть житие').click();expect(d.get_by_role('heading',name='Марк Евангелист')).to_be_visible();expect(d.locator('.vp-text')).to_be_visible();p.wait_for_function('async()=> (await ('+keys+')()).includes("folio-v2/content/mark/reading.ru.json")');d.get_by_role('combobox').select_option('2');c.set_offline(True);p.reload(wait_until='domcontentloaded');expect(d.locator('.vp-text')).to_be_visible(timeout=20000);expect(d.get_by_role('combobox')).to_have_value('2')
 d.get_by_role('button',name='К святым').click();expect(d.locator('figure')).to_be_visible();d.locator('[data-saint-id=george]').click();d.get_by_role('button',name='Открыть житие').click();expect(d.get_by_role('status')).to_contain_text('Без сети');d.get_by_role('button',name='К святым').click();d.get_by_role('button',name='Закрыть').click();expect(d).not_to_be_visible();check('offline reload inside life, restores section; never visited life reports unavailable');end()
 b.close()
