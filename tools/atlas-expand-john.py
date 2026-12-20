import sys,json,pathlib,collections
P=pathlib.Path('js/atlas-data.js'); raw=P.read_text(); A=json.JSONDecoder().raw_decode(raw[raw.index('=',raw.index('window.__VAHE_ATLAS'))+1:])[0]
B=pathlib.Path('data/syn/jn.js').read_text(); B=json.JSONDecoder().raw_decode(B[B.index('{',B.index('["jn"]')):])[0]
D={x['id']:x for x in map(json.loads,sys.stdin)}
rows='''a112fe3|Енон|U|3:23
af3d9fc|Аримафея|U|19:38
a4f35bc|Вифания|P|11:1,11:18,12:1
a6e060d|Вифавара|U|1:28
a0aa8cf|Вифезда|P|5:2
a112427|Вифлеем|P|7:42
a91b732|Вифсаида|U|1:44,12:21
a031bda|Кана|V|2:1,2:11,4:46,21:2
af2161c|Капернаум|V|2:12,4:46,6:17,6:24,6:59
ad14500|Ефраим|U|11:54
aec23b1|Гаввафа (Лифостротон)|U|19:13
a9cf1e8|Галилея|A|1:43,2:1,2:11,4:3,4:43,4:45,4:46,4:47,4:54,7:1,7:9,7:41,7:52,12:21,21:2
a631d35|Голгофа|U|19:17
a15257a|Иерусалим|P|1:19,2:13,2:23,4:20,4:21,4:45,5:1,5:2,10:22,11:18,11:55,12:12
ae686c9|Иордан|A|1:28,3:26,10:40
a149f13|Иудея|A|3:22,4:3,4:47,4:54,7:1,7:3,11:7
a553110|Кедрон|A|18:1
a30e967|Гора Гаризим|C|4:20
ac2c4c5|Гора Елеонская|P|8:1
af5884f|Назарет|P|1:45,1:46
a86e0b0|Салим|U|3:23
a282dce|Самария|A|4:4,4:5,4:7
a562fcc|Галилейское (Тивериадское) море|A|6:1,21:1
aa3d425|Овечьи ворота|C|5:2
a294859|Силоам|P|9:7,9:11
a47c817|Притвор Соломонов|C|10:23
a27b472|Сихарь|U|4:5
ac9adc9|Тивериада|P|6:23
af20c46|Сион|C|12:15'''
marksets=collections.defaultdict(list)
for row in rows.splitlines():
 ident,label,kind,refs=row.split('|'); d=D[ident]; ii=d['identifications']; src={v['osis'] for v in d['verses']}; chapters=collections.defaultdict(list)
 for r in refs.split(','):
  c,v=r.split(':'); assert 'John.'+c+'.'+v in src and B[c][v],(ident,r); chapters[int(c)].append('jn.'+c+'.'+v)
 for c,rr in chapters.items():
  first=ii[0]; m=dict(label=label,site=label,ref=rr[0],refs=rr,id=ident,url='https://www.openbible.info/geo/ancient/'+ident,kind=kind,score=first['score']['time_total'],alt=len(ii),anchor=[0,0])
  if kind in ('P','V'):
   res=first['resolutions']; assert len(res)==1 and res[0]['lonlat_type']=='point',(ident,res); m['xy']=[float(x) for x in res[0]['lonlat'].split(',')]; m['confidence']='Уверенная локализация' if kind=='P' else 'Одна из версий'; m['note']='Положение относится к месту как ориентиру, а не к точному месту действия.' if kind=='P' else 'Выбрана одна из локализаций OpenBible; не установленное место события. Другие варианты см. в источнике.'
  elif kind=='U': m['confidence']='Спорная локализация';m['note']='Метка не поставлена: источник содержит конкурирующие локализации.'
  elif kind=='A': m['confidence']='Область или водный объект';m['note']='Не ставим отдельную точку для протяжённой территории или водного объекта.'
  else: m['confidence']='Контекст главы';m['note']='Не обозначаем отдельной точкой: название или географическая идентификация относится к контексту стиха.'
  if ident=='a6e060d':m['note']='Синодальный перевод — Вифавара; в OpenBible запись называется Bethany 2. Локализация за Иорданом спорна.'
  if ident=='a30e967':m['note']='В Синодальном переводе «эта гора», идентификация как Гаризим приведена в географическом каталоге.'
  if ident in ('aa3d425','a47c817'):m['note']='Каталог привязывает объект к городу, не даёт точку объекта. Не показываем центр города вместо сооружения.'
  if ident=='af20c46':m['note']='В стихе «дщерь Сионова» — образное именование; не отмечаем отдельную точку.'
  marksets[c].append(m)
for c,marks in sorted(marksets.items()):
 marks.sort(key=lambda m:(int(m['ref'].rsplit('.',1)[1]),m['label'])); pts=[m['xy'] for m in marks if 'xy' in m]
 if pts:
  lo,hi=min(p[0] for p in pts),max(p[0] for p in pts);bot,top=min(p[1] for p in pts),max(p[1] for p in pts);cx=(lo+hi)/2;cy=(bot+top)/2;dx=max(.075,(hi-lo)*.65);dy=max(.075,(top-bot)*.65);bounds=[cx-dx,cy-dy,cx+dx,cy+dy]
 else:bounds=[34.85,31.68,35.75,32.93]
 A['maps']['jn.'+str(c)]=dict(id='john'+str(c),label='Иоанн '+str(c),area='',sea=[35.6,32.8],land='galilee',bounds=bounds,marks=marks,unplaced=not bool(pts))
assert set(marksets)==set([1,2,3,4,5,6,7,8,9,10,11,12,18,19,21]); print('John',len(marksets),'chapters;',sum(map(len,marksets.values())),'chapter-place cards;',sum('xy' in m for ms in marksets.values() for m in ms),'with coordinates;',sum(len(m['refs']) for ms in marksets.values() for m in ms),'verified verse/place links')
P.write_text('/* Adapted verified subset: OpenBible.info CC BY 4.0; OSM contributors ODbL; Natural Earth public domain. See tools/atlas-sources.md. */\nwindow.__VAHE_ATLAS='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
