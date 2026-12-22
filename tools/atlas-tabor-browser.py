"""python tools/atlas-tabor-browser.py PATH_TO_BUILT_SITE [--chrome /usr/bin/chromium]"""
import argparse,functools,json,re,threading
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
p=argparse.ArgumentParser();p.add_argument('site');p.add_argument('--scenes',action='store_true');p.add_argument('--review40',action='store_true');p.add_argument('--review55',action='store_true');p.add_argument('--letters54',action='store_true');p.add_argument('--hymns55',action='store_true');p.add_argument('--ps53',action='store_true');p.add_argument('--wis51',action='store_true');p.add_argument('--close51',action='store_true');p.add_argument('--final62',action='store_true');p.add_argument('--gallery-smoke',action='store_true');p.add_argument('--chrome',default='/usr/bin/chromium');opt=p.parse_args()
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
http=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(Path(opt.site).resolve())))
threading.Thread(target=http.serve_forever,daemon=True).start();url='http://127.0.0.1:'+str(http.server_port)
cases=[('mt',17,1),('mk',9,2),('lk',9,28),('hos',5,1),('ps',88,13),('jer',46,18)]
if opt.scenes:cases=[('gen',34,20),('mt',22,1),('mt',25,1),('mk',12,35),('lk',20,1),('ruth',3,2),('esth',5,1),('esth',6,11),('esth',7,7),('neh',5,16),('hag',1,14),('ps',62,1)]
if opt.review40:
 cases=[('mt',18,2),('tob',12,1),('3ezra',4,1),('num',12,15),('ex',25,40),('ezek',2,1),('dan',12,5),('ezek',34,13),('ezek',40,2)]
if opt.review55:
 cases=[('deut',19,2),('zech',4,9),('wis',9,8),('joel',1,14),('ps',151,4),('ps',33,1),('isa',26,1),('rev',22,1),('wis',11,7),('wis',17,2),('lev',1,1)]
if opt.letters54:
 letter={('1cor',2):(1,'Коринф'),('1cor',3):(6,'Коринф'),('1cor',4):(17,'Коринф'),('1cor',11):(18,'Коринф'),('2cor',3):(13,'Синай'),('2cor',13):(1,'Коринф'),('1tim',3):(14,'Ефес'),('2pet',1):(18,'Святая гора'),('phil',2):(25,'Филиппы'),('2th',3):(8,'Фессалоника')}
 cases=[(b,c,v) for (b,c),(v,_) in letter.items()]
if opt.hymns55:
 hymns={('ps',15):(10,'Иерусалим'),('ps',65):(6,'Древний Иерихон'),('ps',76):(20,'Путь через море'),('ps',141):(1,'Пещера Давида'),('ps',142):(3,'Иерусалим'),('ps',143):(1,'Долина дуба (Эла)'),('sir',44):(21,'Земля Мориа'),('sir',45):(5,'Гора Синай')}
 cases=[(b,c,v) for (b,c),(v,_) in hymns.items()]
if opt.ps53:
 latter={81:(6,'Иерусалим'),84:(2,'Возвращение из плена'),90:(11,'Иерусалим'),95:(1,'Иерусалим'),102:(8,'Гора Синай'),108:(8,'Иерусалим'),117:(22,'Иерусалим'),120:(1,'Горы в Песни восхождения')}
 cases=[('ps',c,v) for c,(v,_) in latter.items()]
if opt.wis51:
 wise={('job',3):(1,'Земля Уц'),('sir',16):(9,'Содом в рассказе о Лоте'),('sir',17):(11,'Гора Синай')}
 cases=[(b,c,v) for (b,c),(v,_) in wise.items()]
if opt.close51:cases=[('sir',38,5),('sir',51,19)]
if opt.final62:
 final_cases=[['1cor', 10, 1, 'Переход через море', False, 0], ['2macc', 7, 1, 'Антиохия в церковной памяти', False, 1], ['ex', 40, 17, 'Скиния в Синайской пустыне', False, 0], ['isa', 32, 14, 'Офел и башня', False, 0], ['jn', 13, 2, 'Иерусалим', True, 0], ['jn', 17, 1, 'Поток Кедрон после молитвы', False, 0], ['mk', 4, 35, 'Галилейское море', False, 1], ['mt', 7, 28, 'Гора Нагорной проповеди', False, 1], ['mt', 9, 1, 'Капернаум', True, 1], ['neh', 10, 39, 'Иерусалим', True, 0], ['ps', 51, 2, 'Номва', False, 0], ['ps', 53, 2, 'Пустыня Зиф', False, 0], ['ps', 72, 28, 'Врата дщери Сионовой', False, 0], ['gen', 9, 18, 'Горы Араратские', False, 0], ['gen', 30, 25, 'Месопотамия в рассказе об Иакове', False, 0], ['jer', 45, 1, 'Иерусалим', True, 0], ['num', 2, 2, 'Станы вокруг скинии', False, 0], ['sir', 49, 15, 'Иерусалим', True, 0], ['heb', 12, 22, 'Небесный Иерусалим', False, 0], ['ezek', 37, 12, 'Земля Израилева в обещании', False, 0], ['rev', 21, 2, 'Новый Иерусалим', False, 0], ['ps', 3, 1, 'Иерусалим', True, 0], ['ps', 56, 1, 'Пещера при бегстве от Саула', False, 0], ['jn', 20, 1, 'Иерусалим и гроб в саду', False, 0], ['jas', 2, 25, 'Древний Иерихон', True, 1], ['jas', 5, 18, 'Гора Кармил', False, 0]]
 final_rows={(b,c):(v,n,p,a) for b,c,v,n,p,a in final_cases};cases=[(b,c,v) for b,c,v,_,_,_ in final_cases]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=opt.chrome,args=['--disable-gpu','--disable-dev-shm-usage'])
 print('Chromium',b.version,flush=True)
 for w,h in [(390,844),(1440,900)]:
  cx=b.new_context(viewport={'width':w,'height':h},is_mobile=w==390,has_touch=w==390,reduced_motion='reduce',locale='ru-RU',service_workers='block')
  cx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url+'/') else r.abort())
  for bk,ch,v in cases:
   pp=cx.new_page();pp.set_default_timeout(12000);errors=[];pp.on('pageerror',lambda err:errors.append(str(err)))
   pp.add_init_script("""for(const k of ['vahik-first-run-reset-20261211','defMig3','fontMig2','langChosen','tourDone','nt-cass-default'])localStorage[k]='1';localStorage['theo-reader-v1']=JSON.stringify({lang:'ru',theme:'dark-black',particles:'off',autoMig:1,autoTheme:false,notes:[]});localStorage.removeItem('theo-pos');localStorage['nt-reader-integrated-v2']=JSON.stringify(%s);sessionStorage.prayed='1';sessionStorage.hintShown='1';localStorage['hintsDone-v1']=JSON.stringify({zen:true,cross:true,rail:true,dock:true,com:true});"""%json.dumps({'book':bk,'chapter':ch,'mode':'syn'}))
   pp.goto(url,wait_until='domcontentloaded');pp.locator('#brv-1 .br-vtext').wait_for();pp.wait_for_function("document.documentElement.classList.contains('rdy')")
   if w==390:pp.locator('#mbMore').click();pp.locator('[data-action=atlas]').click()
   else:pp.locator('#brRt').click();pp.locator('#brRb [data-a=atlas]').click()
   expect(pp.locator('.pv-title')).to_have_text('Атлас главы')
   name='Гора Преображения' if bk in ['mt','mk','lk'] else 'Гора Фавор'
   if opt.scenes:name={'gen':'Сихем (город)','esth':'Сузы','ruth':'Вифлеем','ps':'Иудейская пустыня'}.get(bk,'Гора Елеонская' if ch==25 else 'Иерусалим')
   if opt.review40:name={'mt':'Капернаум','tob':'Ниневия','3ezra':'Вавилон','num':'Асироф','ex':'Гора Синай','dan':'Тигр'}.get(bk,{2:'Река Ховар',34:'Горы земли Израилевой',40:'Земля Израилева в видении'}.get(ch))
   if opt.review55:name={('deut',19):'Сихем',('zech',4):'Иерусалим',('wis',9):'Иерусалим',('joel',1):'Иерусалим',('ps',151):'Вифлеем',('ps',33):'Геф',('isa',26):'Земля Иудина',('rev',22):'Река воды жизни',('wis',11):'Река в Египте и вода из скалы',('wis',17):'Египет в рассказе о тьме',('lev',1):'Скиния в Синайской пустыне'}[(bk,ch)]
   if opt.letters54:name=letter[(bk,ch)][1]
   if opt.hymns55:name=hymns[(bk,ch)][1]
   if opt.ps53:name=latter[ch][1]
   if opt.wis51:name=wise[(bk,ch)][1]
   if opt.close51:name='Мерра' if ch==38 else 'Иерусалим'
   if opt.final62:name=final_rows[(bk,ch)][1]
   (pp.locator('.at-places').get_by_role('button',name=name,exact=True) if opt.ps53 and name=='Иерусалим' else pp.locator('.at-places button').filter(has_text=name)).click();expect(pp.locator('.at-detail h4')).to_have_text(name)
   expect(pp.locator('.at-detail .at-verse')).to_have_text(pp.locator(f'#brv-{v} .br-vtext').inner_text(),use_inner_text=True)
   links=pp.locator('.at-detail .at-source-aliases a')
   expect(links).to_have_count(final_rows[(bk,ch)][3] if opt.final62 else 0 if opt.close51 else (1 if ch==17 else 0) if opt.wis51 else (1 if ch in (84,120) else 0) if opt.ps53 else (2 if ch==65 else 0) if opt.hymns55 else (2 if bk=='2pet' else 0 if (bk,ch)==('2cor',3) else 1) if opt.letters54 else (1 if (bk,ch)==('ps',33) else 0) if opt.review55 else (1 if bk in ('mt','tob','3ezra','ex') else 0) if opt.review40 else (2 if not opt.scenes and bk in ['mt','mk','lk'] else 1))
   # Check real wheel + two-contact pinch on a known terrain sheet rather than the browser's own page zoom.
   zoom='-'
   if (bk=='mt' and ch in (17,18,22)) or (opt.review55 and bk=='deut') or (opt.letters54 and (bk,ch)==('1cor',2)) or (opt.hymns55 and (bk,ch)==('ps',65)) or (opt.ps53 and ch==81) or (opt.close51 and ch==51) or (opt.final62 and (bk,ch)==('mt',9)):
    svg=pp.locator('.at-terrain svg');svg.scroll_into_view_if_needed();box=svg.bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2;base=svg.locator(':scope > g').first;before=base.get_attribute('transform')
    if w==390:
     cdp=cx.new_cdp_session(pp)
     for typ,d in [('touchStart',16),('touchMove',30),('touchMove',45),('touchEnd',0)]:
      cdp.send('Input.dispatchTouchEvent',{'type':typ,'touchPoints':[{'x':x-d,'y':y,'id':1},{'x':x+d,'y':y,'id':2}] if d else []})
     zoom='pinch'
    else:pp.mouse.move(x,y);pp.mouse.wheel(0,-310);zoom='wheel'
    expect(base).not_to_have_attribute('transform',before);after=base.get_attribute('transform');assert float(re.search(r'scale\(([^)]+)\)',after)[1])>1
    pp.get_by_role('button',name='Весь регион').click();expect(base).to_have_attribute('transform',before)
   # Chapter photo/scripts not injected on clicking place; sheet can close and reopen from actual reader buttons.
   if opt.scenes:
    if bk=='ps':expect(pp.locator('.at-unplaced')).to_be_visible()
    elif bk=='esth':expect(pp.locator('.at-map svg')).to_be_visible()
    else:expect(pp.locator('.at-terrain svg')).to_be_visible()
   if opt.review40:
    if bk=='mt':expect(pp.locator('.at-terrain svg')).to_be_visible()
    elif bk in ('tob','3ezra'):expect(pp.locator('.at-map svg')).to_be_visible()
    else:expect(pp.locator('.at-unplaced')).to_be_visible()
   if opt.review55:
    expect(pp.locator('[data-at-context=linked-text]')).to_be_visible()
    if (bk,ch) in [('deut',19),('zech',4),('wis',9),('joel',1),('ps',151)]:expect(pp.locator('.at-terrain svg')).to_be_visible()
    else:expect(pp.locator('.at-unplaced')).to_be_visible()
    if bk=='deut' or (bk,ch)==('ps',151):
     extra=[('Хеврон',2),('Кедес Неффалимов',2)] if bk=='deut' else [('Долина дуба (Эла)',6)]
     for text,sv in extra:
      pp.locator('.at-places button').filter(has_text=text).click()
      expect(pp.locator('.at-detail h4')).to_have_text(text)
      expect(pp.locator('.at-detail .at-verse')).to_have_text(pp.locator(f'#brv-{sv} .br-vtext').inner_text(),use_inner_text=True)
      v=sv
   if opt.letters54:
    expect(pp.locator('[data-at-context=linked-text]')).to_be_visible()
    if (bk,ch) in [('2cor',3),('2pet',1)]:expect(pp.locator('.at-unplaced')).to_be_visible()
    else:expect(pp.locator('.at-terrain svg')).to_be_visible()
   if opt.hymns55:
    expect(pp.locator('[data-at-context=linked-text]')).to_be_visible()
    if (bk,ch) in [('ps',15),('ps',65),('ps',142)]:expect(pp.locator('.at-terrain svg')).to_be_visible()
    else:expect(pp.locator('.at-unplaced')).to_be_visible()
    second={('ps',65):('Море в рассказе об исходе',6),('ps',142):('Кедрон и Елеонская гора',3),('sir',45):('Ситтим',28)}.get((bk,ch))
    if second:
     title,v=second;pp.locator('.at-places button').filter(has_text=title).click()
     expect(pp.locator('.at-detail h4')).to_have_text(title)
     expect(pp.locator('.at-detail .at-verse')).to_have_text(pp.locator(f'#brv-{v} .br-vtext').inner_text(),use_inner_text=True)
   if opt.ps53:
    expect(pp.locator('[data-at-context=linked-text]')).to_be_visible()
    if ch in (81,90,95,108,117):expect(pp.locator('.at-terrain svg')).to_be_visible()
    else:expect(pp.locator('.at-unplaced')).to_be_visible()
    if ch==117:
     title='На подходе к Иерусалиму';v=26;pp.locator('.at-places button').filter(has_text=title).click()
     expect(pp.locator('.at-detail h4')).to_have_text(title)
     expect(pp.locator('.at-detail .at-verse')).to_have_text(pp.locator('#brv-26 .br-vtext').inner_text(),use_inner_text=True)
   if opt.wis51:expect(pp.locator('.at-unplaced')).to_be_visible();expect(pp.locator('.at-terrain svg')).to_have_count(0)
   if opt.close51:expect(pp.locator('.at-unplaced' if ch==38 else '.at-terrain svg')).to_be_visible()
   if opt.final62:expect(pp.locator('.at-terrain svg' if final_rows[(bk,ch)][2] else '.at-unplaced')).to_be_visible()
   if (opt.final62 and (bk,ch) in [('jn',17),('mt',9),('jas',2),('2macc',7),('sir',49)]) or (opt.close51 and ch==38) or (opt.wis51 and ch==17) or (opt.ps53 and ch in (95,117,120)) or (opt.hymns55 and (bk,ch) in [('ps',142),('ps',143),('sir',45)]) or (opt.letters54 and bk in ('2cor','2pet','phil')) or (opt.review55 and bk in ('ps','deut','lev','zech','rev')) or (opt.scenes and bk in ('hag','esth','ps')) or (opt.review40 and bk in ('ezek','tob','3ezra')):
    pp.locator('.at-detail .at-open').click()
    expect(pp.locator(f'#brv-{v}')).to_have_class(re.compile('target'))
   elif w==390:pp.locator('.pv-grab').click()
   else:pp.keyboard.press('Escape')
   expect(pp.locator('html')).not_to_have_class(re.compile('pv-open'));assert not errors,errors
   if opt.gallery_smoke and opt.hymns55 and (bk,ch)==('ps',65):
    trigger=pp.locator('#mbMore' if w==390 else '#brRt');trigger.click()
    pp.locator('#vaheMobileMore [data-action=saints]' if w==390 else '#brRb [data-a=saints]').click()
    shelf=pp.locator('#vaheSaintsFolio');expect(shelf.get_by_role('heading',name='Мария Египетская')).to_be_visible()
    shelf.locator('[data-saint-id=mark]').click();shelf.get_by_role('button',name='Открыть житие').click()
    expect(shelf.get_by_role('heading',name='Марк Евангелист')).to_be_visible();expect(shelf.locator('.vp-text')).to_be_visible()
    shelf.get_by_role('button',name='К святцам').click();shelf.get_by_role('button',name='Закрыть').click();expect(shelf).not_to_be_visible()
    expect(pp.locator('#brv-6 .br-vtext')).to_contain_text('море в сушу')
    print(f'PASS gallery {w}: Atlas → Saints → Mark life → same reader',flush=True);assert not errors,errors
   print(f'PASS {w} {bk}.{ch}:{v} {zoom}',flush=True);pp.close()
  cx.close()
 b.close()
http.shutdown()
