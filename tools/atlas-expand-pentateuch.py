"""Conservative pinned OpenBible geographic survey of the Pentateuch.
The reviewed TSV rows were selected against actual Synodal verses.
Coordinates are never used for disputed narrative events or entire regions.
"""
import collections, hashlib, json, pathlib, sys
P=pathlib.Path; atlas=P('js/atlas-data.js')
raw=atlas.read_text(); A=json.JSONDecoder().raw_decode(raw[raw.index('=',raw.index('window.__VAHE_ATLAS'))+1:])[0]
rawdata=P(sys.argv[1]).read_bytes()
assert hashlib.sha256(rawdata).hexdigest()=="b8187aa4737e8517ccc090f765d2be11da4c548cd2a59d3cdcb62e952cb8c0f2"
D={x['id']:x for x in map(json.loads,rawdata.splitlines())}
names={'gen':'Бытие','ex':'Исход','lev':'Левит','num':'Числа','deut':'Второзаконие'}
osis=dict(zip(names,['Gen','Exod','Lev','Num','Deut']))
texts={}
for b in names:
 s=P('data/syn/'+b+'.js').read_text();texts[b]=json.JSONDecoder().raw_decode(s[s.index('{',s.index('["'+b+'"]')):])[0]
adapt={('ac71e65','ex.13.17'):'Exod.15.14',('acd9137','ex.1.11'):'Gen.41.45',('a513646','deut.34.1'):'Gen.14.14',('ae686c9','deut.34.8'):'Deut.32.47',('a231f80','deut.34.8'):'Deut.34.1'}
# Explicit audited shifted verse addresses in Numbers; no generic chapter offset.
for x in ('13.3','13.18','13.23','13.22','13.24','13.25','13.27','13.4','13.30','21.15'):
 c,v=map(int,x.split('.'))
 # Apply only if pinned source has this exact address and this exact reviewed row.
 adapt[('shift','num.'+x)]=f'Num.{c}.{v-1}'
adapt[('shift','num.13.1')]='Num.12.16'
marksets=collections.defaultdict(list);counts=collections.defaultdict(collections.Counter)
for b in names:
 for row in P('tools/atlas/geo-'+b+'.tsv').read_text().strip().splitlines():
  ident,label,kind,refs=row.split('|');d=D[ident];ii=d['identifications'];src={v['osis'] for v in d['verses']};chapters=collections.defaultdict(list);refsources={}
  for r in refs.split(','):
   c,v=r.split('.');key=b+'.'+r;o=osis[b]+'.'+r
   assert texts[b][c][v],(ident,key)
   if (ident,key) in adapt:actual=adapt[(ident,key)]
   elif ('shift',key) in adapt and adapt[('shift',key)] in src:actual=adapt[('shift',key)]
   else:actual=o
   assert actual in src,(ident,key,actual,src)
   if actual!=o:refsources[key]=actual
   chapters[int(c)].append(key)
  for c,rr in chapters.items():
   first=ii[0];m=dict(label=label,site=label,ref=rr[0],refs=rr,id=ident,url='https://www.openbible.info/geo/ancient/'+ident,kind=kind,score=first['score']['time_total'],alt=len(ii),anchor=[0,0])
   if kind in ('P','V'):
    res=first['resolutions'];assert len(res)==1 and res[0]['lonlat_type']=='point',(ident,res)
    xy=[float(x) for x in res[0]['lonlat'].split(',')]
    assert -10<xy[0]<60 and 15<xy[1]<60,(ident,xy)
    m['xy']=xy;m['confidence']='Уверенная локализация' if kind=='P' else 'Одна из версий'
    m['note']='Это географический ориентир, не точное место описанного события или остановки.'
    if kind=='V':m['note']='Одна из локализаций OpenBible; точное место описанного события не установлено.'
   elif kind=='U':m['confidence']='Спорная локализация';m['note']='Точное местоположение не установлено или спорно. Не ставим географическую точку.'
   elif kind=='A':m['confidence']='Область или водный объект';m['note']='Историческая область или водный объект: точные древние границы не реконструированы.'
   else:m['confidence']='Контекст главы';m['note']='Название, исторический или географический контекст; точный маршрут/место не обозначены.'
   if ident in ('af3daeb','a1ad8e1','a19b076','a71d79b','a74ee0d','ad7e819') and b=='gen':m['note']='География Эдема и окружающих мест неизвестна; нельзя утверждать точное современное местоположение.'
   if b=='gen' and c==2 and ident in ('a38ebfd','a62dec4','a3d1321'):m['note']='Название упомянуто в повествовании о Эдеме; не устанавливает точную локализацию Эдема.'
   if ident=='ab89be9':m['note']='В тексте сказано о горах Араратских, не о доказанной высадке на конкретную современную вершину.'
   if b=='gen' and ident=='ab8fdbc':m['note']='Местоположение древнего города — ориентир; точное место башни не установлено.'
   if b=='gen' and ident=='ae00861':m['note']='Традиционная локализация пещеры Махпела; не утверждаем точное место каждого эпизода.'
   if b=='gen' and ident=='a112427':m['note']='Город как ориентир; точное место гробницы Рахили не устанавливается.'
   if b=='gen' and ident=='a012705':m['note']='Река во сне фараона; традиционная идентификация с Нилом, не географическая точка события.'
   if b=='ex' and ident=='a012705':m['note']='Река в Египте отождествляется с Нилом по контексту; точное место встречи или события не установлено.'
   if b=='ex' and ident=='ac71e65' and c==13:m['note']='Текст говорит о дороге Филистимской земли, по которой народ не был поведён.'
   if ident in ('abfba2a','a9bb03e'):m['note']='Локализации Синая или Хорива различаются; не обозначаем конкретную современную гору как доказанную.'
   if b=='num' and c==33:m['note']+=' Не реконструируем путь исхода между остановками.'
   if b=='num' and c==34:m['note']+=' Упоминание границ в тексте не реконструирует их точный полигон.'
   if b=='num' and ident=='a231f80':m['note']='Иерихон служит ориентиром по другую сторону Иордана, а не точкой стоянки.'
   if b=='num' and c==13 and ident in ('a85151a','ac31fee'):m['note']='Город упомянут в описании и историческом сопоставлении; не утверждаем точный путь разведчиков.'
   if b=='deut' and c==34:m['note']+=' Место погребения Моисея неизвестно (Втор. 34:6); его точку не ставим.'
   if any(r in refsources for r in rr):m['sourceRef']=[refsources[r] for r in rr if r in refsources];m['note']+=' Адрес англоязычного источника отличается от Синодального.'
   marksets[(b,c)].append(m)
   counts[b]['cards']+=1;counts[b]['refs']+=len(rr);counts[b]['points']+=int('xy' in m)
for (b,c),marks in sorted(marksets.items()):
 marks.sort(key=lambda m:(int(m['ref'].rsplit('.',1)[1]),m['label']));pts=[m['xy'] for m in marks if 'xy' in m]
 if pts:
  lo,hi=min(p[0] for p in pts),max(p[0] for p in pts);bot,top=min(p[1] for p in pts),max(p[1] for p in pts);cx,cy=(lo+hi)/2,(bot+top)/2;dx,dy=max(.075,(hi-lo)*.65),max(.075,(top-bot)*.65);bounds=[cx-dx,cy-dy,cx+dx,cy+dy]
 else:bounds=[34.85,31.68,35.75,32.93]
 if b=='gen' and c==10:bounds=[32,28.6,47,37.8]
 if b=='num' and c==13:bounds=[31.3,30.5,35.6,32.0]
 for x,y in pts:assert bounds[0]<=x<=bounds[2] and bounds[1]<=y<=bounds[3],(b,c,pts,bounds)
 land='galilee' if bounds[0]>=30.3 and bounds[2]<=39.7 and bounds[1]>=30.3 and bounds[3]<=34.7 else 'med'
 A['maps'][b+'.'+str(c)]=dict(id=b+str(c),label=names[b]+' '+str(c),area='',sea=[35.6,32.8],land=land,bounds=bounds,marks=marks,unplaced=not bool(pts));counts[b]['chapters']+=1
print(json.dumps({k:dict(v) for k,v in counts.items()},ensure_ascii=False))
assert len(marksets)==135
atlas.write_text('/* Adapted verified subset: OpenBible.info CC BY 4.0; OSM contributors ODbL; Natural Earth public domain. See tools/atlas-sources.md. */\nwindow.__VAHE_ATLAS='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
