import sys,json,pathlib,collections
P=pathlib.Path('js/atlas-data.js'); raw=P.read_text(); A=json.JSONDecoder().raw_decode(raw[raw.index('=',raw.index('window.__VAHE_ATLAS'))+1:])[0]
B=pathlib.Path('data/syn/acts.js').read_text(); B=json.JSONDecoder().raw_decode(B[B.index('{',B.index('["acts"]')):])[0]
D={x['id']:x for x in map(json.loads,sys.stdin)}
rows=pathlib.Path('tools/atlas-expand-acts.tsv').read_text().strip()
marksets=collections.defaultdict(list)
for row in rows.splitlines():
 ident,label,kind,refs=row.split('|'); d=D[ident]; ii=d['identifications']; src={v['osis'] for v in d['verses']}; chapters=collections.defaultdict(list)
 for r in refs.split(','):
  c,v=r.split(':'); assert 'Acts.'+c+'.'+v in src and B[c][v],(ident,r); chapters[int(c)].append('acts.'+c+'.'+v)
 for c,rr in chapters.items():
  first=ii[0]; m=dict(label=label,site=label,ref=rr[0],refs=rr,id=ident,url='https://www.openbible.info/geo/ancient/'+ident,kind=kind,score=first['score']['time_total'],alt=len(ii),anchor=[0,0])
  if kind in ('P','V'):
   res=first['resolutions']; assert len(res)==1 and res[0]['lonlat_type']=='point',(ident,res); m['xy']=[float(x) for x in res[0]['lonlat'].split(',')]; m['confidence']='Уверенная локализация' if kind=='P' else 'Одна из версий'; m['note']='Положение относится к месту как ориентиру, а не к точному месту действия.' if kind=='P' else 'Выбрана одна из локализаций OpenBible; не установленное место события. Другие варианты см. в источнике.'
  elif kind=='U': m['confidence']='Спорная локализация';m['note']='Метка не поставлена: источник содержит конкурирующие локализации.'
  elif kind=='A': m['confidence']='Область или водный объект';m['note']='Не ставим отдельную точку для протяжённой территории или водного объекта.'
  else: m['confidence']='Контекст главы';m['note']='Не обозначаем отдельной точкой: название или географическая идентификация относится к контексту стиха.'
  if ident=='a184f3a':m['note']='Корабль назван Адрамитским, посещение Адрамиттия не описано.'
  if ident=='a81cdb5':m['note']='Киринея и киринейцы обозначают происхождение людей, не место путешествия.'
  if ident=='aee7248':m['note']='Происхождение людей или корабля, не остановка апостольского путешествия.'
  if ident=='ae41ab4' and kind=='P':m['note']='Сирийская Антиохия, не Антиохия Писидийская.'
  if ident=='a815d89':m['note']='Ареопаг может означать место или орган; показан традиционный холм, точное место речи не установлено.'
  if ident in ('a5c37fd','a47c817'):m['note']='Упоминание сооружения в храме; координаты города не заменяют точное положение сооружения.'
  if ident=='a197f19':m['note']='Асия — древнеримская провинция, не континент. Отдельная точка не обозначает область.'
  if ident=='a69c1d4':m['note']='Город — ориентир, точное место обращения Савла на дороге неизвестно.'
  if ident=='aa401a9' and kind=='V':m['note']='Одна из версий расположения Дервии из нескольких вариантов.'
  if ident=='ab45bd3':m['note']='Древняя Эфиопия в описании происхождения евнуха, не точная область современной страны.'
  if ident=='aa8edd2':m['note']='Направление дороги к Газе, а не точная точка встречи с евнухом.'
  if ident in ('a6d9af3','a217d18','adf74d4'):m['note']='Место исторической речи Стефана, не этап путешествия апостолов.'
  if ident=='a15257a':
   m['note']='Город упомянут в главе, включая планы или воспоминания; точка не утверждает присутствие Павла в каждом стихе.'
   if c==28:
    m.pop('xy',None);m['kind']='C';m['confidence']='Контекст главы';m['note']='Павел в Риме вспоминает события в Иерусалиме; это не место действия главы.'
  if ident=='a56788c':m['note']='Город рядом с пристанью; посещение самого города не указано.'
  if ident=='a57835d':m['note']='Мелит — остров, по источнику современная Мальта; конкретная точка высадки не установлена.'
  if ident=='abfba2a':m['note']='Историческое воспоминание о Синае; источник содержит несколько локализаций.'
  if ident=='a9ee958':m['note']='Одна из предполагаемых критских гаваней; не утверждается, что путешественники туда прибыли.'
  if ident=='af23dbb':m['note']='Протяжённая Прямая улица; точное положение дома Иуды не установлено.'
  if ident=='a3d18b2':m['note']='Историческая речь об исходе; источник содержит несколько версий, без GPS-точки.'
  if ident=='a282dce':m['note']='Область Самарии; координата области не устанавливает точного города Самарийского.'
  if ident=='a6a7150':m['note']='Эгейский Неаполь (Кавала), не итальянский Неаполь.'
  if ident=='adc77fb':m['note']='Древнее наименование моря; конкретный путь корабля и границы не реконструированы.'
  if ident in ('a1c44ea','a6f61d3'):m['note']='Мыс, а не утверждённая точка остановки корабля.'
  if ident=='afc8e7a' and kind=='C':m['note']='Упоминание происхождения, намерения или обетования, не прибытие в Рим.'
  if ident=='af301ca' and c in (7,13):m['note']='Историческое воспоминание об исходе; отдельной точки нет.'
  if c==7 and kind=='A':m['note']='Географическая область в исторической речи Стефана, не маршрут апостолов.'
  if 'происхождение' in label:m['note']='Происхождение людей, не место описываемой сцены.'
  marksets[c].append(m)
for c,marks in sorted(marksets.items()):
 marks.sort(key=lambda m:(int(m['ref'].rsplit('.',1)[1]),m['label'])); pts=[m['xy'] for m in marks if 'xy' in m]
 if pts:
  lo,hi=min(p[0] for p in pts),max(p[0] for p in pts);bot,top=min(p[1] for p in pts),max(p[1] for p in pts);cx=(lo+hi)/2;cy=(bot+top)/2;dx=max(.075,(hi-lo)*.65);dy=max(.075,(top-bot)*.65);bounds=[cx-dx,cy-dy,cx+dx,cy+dy]
 else:bounds=[34.85,31.68,35.75,32.93]
 if c==28:bounds=[11.8,35.4,16.3,42.8] # include Malta as an island, not an inferred landing point
 land='galilee' if bounds[0]>=30.3 and bounds[2]<=39.7 and bounds[1]>=30.3 and bounds[3]<=34.7 else 'med'
 A['maps']['acts.'+str(c)]=dict(id='acts'+str(c),label='Деяния '+str(c),area='',sea=[35.6,32.8],land=land,bounds=bounds,marks=marks,unplaced=not bool(pts))
assert len(marksets)>15; print('Acts',len(marksets),'chapters;',sum(map(len,marksets.values())),'chapter-place cards;',sum('xy' in m for ms in marksets.values() for m in ms),'with coordinates;',sum(len(m['refs']) for ms in marksets.values() for m in ms),'verified verse/place links')
P.write_text('/* Adapted verified subset: OpenBible.info CC BY 4.0; OSM contributors ODbL; Natural Earth public domain. See tools/atlas-sources.md. */\nwindow.__VAHE_ATLAS='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
