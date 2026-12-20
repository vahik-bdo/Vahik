import sys,json,pathlib,collections
P=pathlib.Path('js/atlas-data.js'); raw=P.read_text(); A=json.JSONDecoder().raw_decode(raw[raw.index('=',raw.index('window.__VAHE_ATLAS'))+1:])[0]
B=pathlib.Path('data/syn/mt.js').read_text(); B=json.JSONDecoder().raw_decode(B[B.index('{',B.index('["mt"]')):])[0]
D={x['id']:x for x in map(json.loads,sys.stdin)}
rows='''a040ba5|Земля крови (Акелдама)|U|27:8
af3d9fc|Аримафея|U|27:57
a217d18|Вавилон|C|1:11,1:12,1:17
a4f35bc|Вифания|P|21:17,26:6
a112427|Вифлеем|P|2:1,2:5,2:6,2:8,2:16
abff59d|Виффагия|V|21:1
a91b732|Вифсаида|U|11:21
ab7bf48|Кесария Филиппова|P|16:13
a581f0c|Ханаан|C|15:22
af2161c|Капернаум|V|4:13,8:5,11:23,17:24
a593a48|Хоразин|P|11:21
a81cdb5|Кирена|C|27:32
ae733a2|Десятиградие|A|4:25
af301ca|Египет|A|2:13,2:14,2:15,2:19
afed46a|Гергесинская страна|U|8:28
a9cf1e8|Галилея|A|2:22,3:13,4:12,4:15,4:23,4:25,17:22,19:1,21:11,26:32,27:55,28:7,28:10,28:16
a7de69e|Земля Геннисаретская|A|14:34
a42418f|Гефсимания|V|26:36
a631d35|Голгофа|U|27:33
aa572e2|Гоморра|U|10:15
ab60a74|Святое место|C|24:15
aaf03fa|Иерихон|P|20:29
a15257a|Иерусалим|P|2:1,2:3,3:5,4:25,5:35,15:1,16:21,20:17,20:18,21:1,21:10,23:37
a15257a|Святый град (Иерусалим)|C|27:53
ae686c9|Иордан|A|3:5,3:6,3:13,4:15,4:25,19:1
a149f13|Иудея|A|2:1,2:5,2:22,3:1,3:5,4:25,19:1,24:16
ad14067|Пределы Магдалинские|U|15:39
ac2c4c5|Гора Елеонская|P|21:1,24:3,26:30
af5884f|Назарет|P|2:23,4:13,21:11
af5884f|Назарет (отечество Иисуса)|C|13:54
a70fd5d|Ниневия|C|12:41
a6d57ed|Рама|V|2:18
a562fcc|Галилейское море|A|4:18,15:29
a98e4d7|Сидон|P|11:21,11:22
a98e4d7|Сидонская страна|A|15:21
a0aa664|Содом|U|10:15,11:23,11:24
a890adf|Сирия|A|4:24
a160272|Тир|P|11:21,11:22
a160272|Тирская страна|A|15:21
af20c46|Сион|C|21:5'''
marksets=collections.defaultdict(list)
for row in rows.splitlines():
 ident,label,kind,refs=row.split('|'); d=D[ident]; ii=d['identifications']; src={v['osis'] for v in d['verses']}; chapters=collections.defaultdict(list)
 for r in refs.split(','):
  c,v=r.split(':'); assert 'Matt.'+c+'.'+v in src and B[c][v],(ident,r); chapters[int(c)].append('mt.'+c+'.'+v)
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
  marksets[c].append(m)
for c,marks in sorted(marksets.items()):
 marks.sort(key=lambda m:(int(m['ref'].rsplit('.',1)[1]),m['label'])); pts=[m['xy'] for m in marks if 'xy' in m]
 if pts:
  lo,hi=min(p[0] for p in pts),max(p[0] for p in pts);bot,top=min(p[1] for p in pts),max(p[1] for p in pts);cx=(lo+hi)/2;cy=(bot+top)/2;dx=max(.075,(hi-lo)*.65);dy=max(.075,(top-bot)*.65);bounds=[cx-dx,cy-dy,cx+dx,cy+dy]
 else:bounds=[34.85,31.68,35.75,32.93]
 A['maps']['mt.'+str(c)]=dict(id='matt'+str(c),label='Матфей '+str(c),area='',sea=[35.6,32.8],land='galilee',bounds=bounds,marks=marks,unplaced=not bool(pts))
assert len(marksets)>15; print('Matthew',len(marksets),'chapters;',sum(map(len,marksets.values())),'chapter-place cards;',sum('xy' in m for ms in marksets.values() for m in ms),'with coordinates;',sum(len(m['refs']) for ms in marksets.values() for m in ms),'verified verse/place links')
P.write_text('/* Adapted verified subset: OpenBible.info CC BY 4.0; OSM contributors ODbL; Natural Earth public domain. See tools/atlas-sources.md. */\nwindow.__VAHE_ATLAS='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
