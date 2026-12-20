import sys,json,pathlib,collections
P=pathlib.Path('js/atlas-data.js'); raw=P.read_text(); A=json.JSONDecoder().raw_decode(raw[raw.index('=',raw.index('window.__VAHE_ATLAS'))+1:])[0]
D={x['id']:x for x in map(json.loads,sys.stdin)}
sections=pathlib.Path('tools/atlas-expand-mark-luke.tsv').read_text().split('# Luke\n')
for book,osis,title,rows in [('mk','Mark','Марк',sections[0].split('# Mark\n')[1]),('lk','Luke','Лука',sections[1])]:
 B=pathlib.Path(f'data/syn/{book}.js').read_text(); B=json.JSONDecoder().raw_decode(B[B.index('{',B.index(f'["{book}"]')):])[0]
 marksets=collections.defaultdict(list)
 for row in rows.strip().splitlines():
  ident,label,kind,refs=row.split('|'); d=D[ident]; ii=d['identifications']; src={v['osis'] for v in d['verses']}; chapters=collections.defaultdict(list)
  for r in refs.split(','):
   c,v=r.split(':'); source_ref='Luke.23.50' if book=='lk' and ident=='af3d9fc' and r=='23:51' else osis+'.'+c+'.'+v; assert source_ref in src and B[c][v],(book,ident,r,source_ref); chapters[int(c)].append(book+'.'+c+'.'+v)
  for c,rr in chapters.items():
   first=ii[0]; m=dict(label=label,site=label,ref=rr[0],refs=rr,id=ident,url='https://www.openbible.info/geo/ancient/'+ident,kind=kind,score=first['score']['time_total'],alt=len(ii),anchor=[0,0])
   if kind in ('P','V'):
    res=first['resolutions']; assert len(res)==1 and res[0]['lonlat_type']=='point',(ident,res); m['xy']=[float(x) for x in res[0]['lonlat'].split(',')]; m['confidence']='Уверенная локализация' if kind=='P' else 'Одна из версий'; m['note']='Положение относится к месту как ориентиру, а не к точному месту действия.' if kind=='P' else 'Выбрана одна из локализаций OpenBible; не установленное место события. Другие варианты см. в источнике.'
   elif kind=='U': m['confidence']='Спорная локализация';m['note']='Метка не поставлена: источник содержит конкурирующие локализации.'
   elif kind=='A': m['confidence']='Область или водный объект';m['note']='Не ставим отдельную точку для протяжённой территории или водного объекта.'
   else: m['confidence']='Контекст главы';m['note']='Не обозначаем отдельной точкой: название или географическая идентификация относится к контексту стиха.'
   if ident=='a217d18':m['note']='Вавилон упомянут в родословии как место переселения. Это исторический контекст; отдельная точка вне нынешней подложки не показана.'
   if ident=='a581f0c':m['note']='Происхождение женщины, а не точное место встречи.'
   if ident=='a81cdb5':m['note']='Происхождение Симона, не место распятия.'
   if ident=='a70fd5d':m['note']='Ниневитяне упоминаются в примере, не как место сцены.'
   if ident=='afed46a':m['note']='Синодальный текст называет страну Гергесинскую. Запись OpenBible связывает её с вариантами, точное место не установлено.'
   if ident=='ad14067':m['note']='Синодальный текст называет пределы Магдалинские. Каталог OpenBible рассматривает варианты локализации Magadan; отдельной точки нет.'
   if ident=='a42418f':m['note']='Показан традиционный ориентир; источники расходятся о точном положении сада.'
   if ident=='a6d57ed':m['note']='Пророческая цитата; показана одна версия локализации, не место описываемой сцены.'
   if ident in ('a98e4d7','a160272') and kind=='P':m['note']='Город упоминается в сравнении в речи, не как место события главы.'
   if ident=='ab7bf48':m['note']='Стих говорит об окрестностях, точка города — географический ориентир.'
   if ident=='af20c46':m['note']='Образное именование; не отмечается отдельной точкой.'
   if ident=='a9fc13a':m['note']='Источник указывает несколько вариантов положения Вифсаиды; точной метки нет.'
   if ident=='ada6b64':m['note']='Синодальный текст называет страну Гадаринскую. Источник связывает её с несколькими версиями района; точное место не установлено.'
   if ident=='ae8d09d':m['note']='Для Далмануфы у источника несколько конкурирующих вариантов; точная точка не отмечена.'
   if ident=='ae7274b':m['note']='Источники предлагают несколько локализаций Эммауса; точное место не установлено.'
   if ident=='a294859':m['note']='Стих о башне Силоамской; координаты купальни не заменяют неизвестное положение башни.'
   if ident=='ab60a74':m['note']='Речь о храме; не отмечаем точку отдельного внутреннего помещения.'
   if '(притча)' in label:m['note']='Названный реальный город служит ориентиром географии притчи, это не реконструкция путешествия.'
   if ident=='a6fa2d3':m['note']='Исторический пример из жизни Илии, а не место действия главы.'
   if ident=='a33d53e':m['note']='Происхождение женщины, а не место события.'
   if ident=='a9cf1e8' and book=='mk' and c==6:m['note']='Галилея названа в связи с происхождением старейшин, а не как место пира.'
   if ident=='a9cf1e8' and '(происхождение' in label:m['note']='Происхождение людей, не место происшествия.'
   if ident=='af3d9fc' and book=='lk':
    m['sourceRef']='Luke.23.50'; m['note']='Синодальный текст прямо называет Аримафею в 23:51; в каталоге OpenBible соответствующая ссылка 23:50. Точное место не установлено.'
   marksets[c].append(m)
 for c,marks in sorted(marksets.items()):
  marks.sort(key=lambda m:(int(m['ref'].rsplit('.',1)[1]),m['label'])); pts=[m['xy'] for m in marks if 'xy' in m]
  if pts:
   lo,hi=min(p[0] for p in pts),max(p[0] for p in pts);bot,top=min(p[1] for p in pts),max(p[1] for p in pts);cx=(lo+hi)/2;cy=(bot+top)/2;dx=max(.075,(hi-lo)*.65);dy=max(.075,(top-bot)*.65);bounds=[cx-dx,cy-dy,cx+dx,cy+dy]
  else:bounds=[34.85,31.68,35.75,32.93]
  A['maps'][book+'.'+str(c)]=dict(id=osis.lower()+str(c),label=title+' '+str(c),area='',sea=[35.6,32.8],land='galilee',bounds=bounds,marks=marks,unplaced=not bool(pts))
 print(osis,len(marksets),'chapters;',sum(map(len,marksets.values())),'cards;',sum('xy' in m for ms in marksets.values() for m in ms),'points;',sum(len(m['refs']) for ms in marksets.values() for m in ms),'verse links')
P.write_text('/* Adapted verified subset: OpenBible.info CC BY 4.0; OSM contributors ODbL; Natural Earth public domain. See tools/atlas-sources.md. */\nwindow.__VAHE_ATLAS='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
