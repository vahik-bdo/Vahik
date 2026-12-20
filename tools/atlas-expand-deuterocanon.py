import collections,hashlib,json,pathlib,subprocess,sys
P=pathlib.Path
args=json.load(sys.stdin); b=args['book']; S=args['review']['standard']; L=args['review']['local']
islocal=b in L['tables']; data=L if islocal else S
raw=subprocess.check_output(['curl','-fLsS','--max-time','40',L['geoSourceUrl']])
assert hashlib.sha256(raw).hexdigest()==L['geoSHA256']
D={x['id']:x for x in map(json.loads,raw.splitlines())}
s=P('data/syn/'+b+'.js').read_text();text=json.JSONDecoder().raw_decode(s[s.index('{',s.index('["'+b+'"]')):])[0]
names={'esth':'Есфирь','job':'Иов','tob':'Товит','jdt':'Иудифь'}
osis={'esth':'Esth','job':'Job'}
adapt={(x['id'],x['local']):x['source'] for x in S['adapt']}
marks=collections.defaultdict(list);counts=collections.Counter()
for row in data['tables'][b].splitlines():
 ident,label,kind,refs=row.split('|'); d=D.get(ident); assert d or islocal and ident.startswith('local-'+b+'-')
 assert kind in 'PUAVC';assert not islocal or kind!='V'
 if d:
  ii=d['identifications']; first=ii[0];src={x['osis'] for x in d['verses']}
 else:ii=[];first=None;src=set()
 chapters=collections.defaultdict(list);sources={}
 for r in refs.split(','):
  c,v=r.split('.'); key=b+'.'+r;assert text[c][v],(ident,key)
  if not islocal:
   o=osis[b]+'.'+r;actual=adapt.get((ident,key),o);assert actual in src,(ident,key,actual); 
   if actual!=o:sources[key]=actual
  chapters[int(c)].append(key)
 for c,rr in chapters.items():
  m=dict(label=label,site=label,ref=rr[0],refs=rr,id=ident,kind=kind,anchor=[0,0])
  if not islocal:
   m.update(url='https://www.openbible.info/geo/ancient/'+ident,score=first['score']['time_total'],alt=len(ii))
  else:
   m.update(anchorSource='vahe-synodal-text',anchorUrl=L['anchorUrls'][b])
   if d:m['geoSource']={'id':ident,'url':'https://www.openbible.info/geo/ancient/'+ident,'role':'identity-and-coordinate' if kind=='P' else 'identity-only'}
   if ident in L['additionalEvidence']:m['externalEvidence']=L['additionalEvidence'][ident]
  if kind in ('P','V'):
   res=first['resolutions'];assert len(res)==1 and res[0]['lonlat_type']=='point',(ident,res)
   xy=[float(x) for x in res[0]['lonlat'].split(',')]
   assert -10<xy[0]<60 and 15<xy[1]<60
   if islocal:
    assert ident in L['verifiedPoints'] and all(abs(x-y)<1e-7 for x,y in zip(xy,L['verifiedPoints'][ident]['xy']))
    m['externalEvidence']=L['verifiedPoints'][ident]['externalEvidence']
   m['xy']=xy;m['confidence']='Уверенная локализация города' if islocal else 'Уверенная локализация' if kind=='P' else 'Одна из версий'
   m['note']='Точка показывает географический ориентир, а не точное место описанного события.'
   if islocal:m['note']='Локализация древнего города не подтверждает историчность описанного события или маршрута.'
  elif kind=='U':m['confidence']='Спорная локализация';m['note']='Точное местоположение не установлено или спорно. Географическая точка не нанесена.'
  elif kind=='A':m['confidence']='Область или водный объект';m['note']='Историческая область или водный объект. Точные древние границы не реконструированы.'
  else:m['confidence']='Контекст главы';m['note']='Название, литературный, исторический или географический контекст. Точный маршрут или место действия не обозначены.'
  if any(r in sources for r in rr):m['sourceRef']=[sources[r] for r in rr if r in sources];m['note']+=' Адрес англоязычного источника отличается от Синодального.'
  marks[c].append(m);counts['cards']+=1;counts['refs']+=len(rr);counts['points']+=int('xy' in m)
M={}
for c,ms in sorted(marks.items()):
 ms.sort(key=lambda m:(int(m['ref'].rsplit('.',1)[1]),m['label']));pts=[m['xy'] for m in ms if 'xy' in m]
 if pts:
  lo,hi=min(p[0] for p in pts),max(p[0] for p in pts);bot,top=min(p[1] for p in pts),max(p[1] for p in pts);cx,cy=(lo+hi)/2,(bot+top)/2;dx,dy=max(.075,(hi-lo)*.65),max(.075,(top-bot)*.65);bounds=[cx-dx,cy-dy,cx+dx,cy+dy]
 else:bounds=[34.85,31.68,35.75,32.93]
 bounds=[max(-10,bounds[0]),max(15,bounds[1]),min(60,bounds[2]),min(60,bounds[3])]
 for x,y in pts:assert bounds[0]<=x<=bounds[2] and bounds[1]<=y<=bounds[3]
 land='galilee' if bounds[0]>=30.3 and bounds[2]<=39.7 and bounds[1]>=30.3 and bounds[3]<=34.7 else 'med'
 # Remote eastern cities must use existing broad physical map, never clamped to Galilee.
 if any(p[0]>39.7 for p in pts):assert land=='med'
 g=dict(id=b+str(c),label=names[b]+' '+str(c),area='',sea=[35.6,32.8],land=land,bounds=bounds,marks=ms,unplaced=not bool(pts))
 if islocal:g['anchorSource']='vahe-synodal-text'
 M[b+'.'+str(c)]=g;counts['chapters']+=1
print(json.dumps({'stats':counts,'maps':M},ensure_ascii=False,separators=(',',':')))
