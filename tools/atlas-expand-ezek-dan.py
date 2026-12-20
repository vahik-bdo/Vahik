import collections,hashlib,json,pathlib,subprocess,sys
P=pathlib.Path
args=json.load(sys.stdin);b=args['book'];R=args['review']
assert b in ('ezek','dan') and R['base']=='5780b13bb172671121669f843637d8af4002d805'
url='https://raw.githubusercontent.com/openbibleinfo/Bible-Geocoding-Data/7eb18a5ee62f27b9b93bd6689ea272d76dd23b8f/data/ancient.jsonl'
raw=subprocess.check_output(['curl','-fLsS','--max-time','40',url]);assert hashlib.sha256(raw).hexdigest()==R['sourceSHA256']=='b8187aa4737e8517ccc090f765d2be11da4c548cd2a59d3cdcb62e952cb8c0f2'
D={x['id']:x for x in map(json.loads,raw.splitlines())}
s=P('data/syn/'+b+'.js').read_bytes();textsha=hashlib.sha256(s).hexdigest();assert textsha==R['localTextSHA256']
s=s.decode();text=json.JSONDecoder().raw_decode(s[s.index('{',s.index('["'+b+'"]')):])[0]
names={'ezek':'Иезекииль','dan':'Даниил'};osis={'ezek':'Ezek','dan':'Dan'}
marks=collections.defaultdict(list);counts=collections.Counter();localcounts=collections.Counter();seen=set();seenrefs=set();remaps=set()
adapt=R.get('adapt',{})
for row in R['table'].splitlines():
 ident,label,kind,refs=row.split('|');d=D[ident];ii=d['identifications'];first=ii[0]
 assert kind in ('P','U','A','C')
 src={v['osis'] for v in d['verses']};chapters=collections.defaultdict(list);sources={}
 for r in refs.split(','):
  c,v=r.split('.');local=b+'.'+r;actual=adapt.get(ident+'|'+local,osis[b]+'.'+r)
  assert text[c][v] and actual in src,(ident,local,actual)
  if actual!=osis[b]+'.'+r:sources[local]=actual;remaps.add(ident+'|'+local)
  assert (ident,local,'ob') not in seenrefs;seenrefs.add((ident,local,'ob'));chapters[int(c)].append(local)
 for c,rr in chapters.items():
  assert (c,ident,'ob') not in seen,(b,c,ident);seen.add((c,ident,'ob'))
  m=dict(label=label,site=label,ref=rr[0],refs=rr,id=ident,url='https://www.openbible.info/geo/ancient/'+ident,kind=kind,score=first['score']['time_total'],alt=len(ii),anchor=[0,0])
  if b=='ezek' and c>=38:assert kind!='P',(c,ident)
  if kind=='P':
   res=first['resolutions'];assert len(ii)==1 and len(res)==1 and res[0]['lonlat_type']=='point',(ident,res)
   xy=[float(x) for x in res[0]['lonlat'].split(',')];assert -10<xy[0]<60 and 15<xy[1]<60,(ident,xy)
   m.update(xy=xy,confidence='Уверенная локализация города',note='Названный город — географический ориентир. Точка не устанавливает место пророчества, исторического события или маршрута.')
  elif kind=='U':m.update(confidence='Спорная локализация',note='Точное местоположение не установлено или спорно. Географическая точка не нанесена.')
  elif kind=='A':m.update(confidence='Область или водный объект',note='Историческая область или водный объект. Точные древние границы не реконструированы.')
  else:m.update(confidence='Контекст главы',note='Название, пророческий образ или исторический контекст. Точное место события или маршрута не обозначено.')
  if b=='ezek' and c>=38:m['note']+=' Условные образы и границы видения не являются историческими координатами.'
  if any(r in sources for r in rr):
   m['sourceRef']=[sources[r] for r in rr if r in sources];m['note']+=' Адрес источника отличается от Синодального: '+', '.join(m['sourceRef'])+'.'
  marks[c].append(m);counts['cards']+=1;counts['refs']+=len(rr);counts['points']+=int('xy'in m)
assert remaps==set(adapt)
counts['chapters']=len(marks);e=R['stats'];assert counts=={'chapters':e['chapters'],'cards':e['cards'],'refs':e['refs'],'points':e['pointCards']}
if b=='dan':
 S=R['supplemental'];localchap=set()
 for row in S['table'].splitlines():
  ident,label,kind,refs=row.split('|');assert ident in D and kind in ('U','A','C')
  chapters=collections.defaultdict(list)
  for r in refs.split(','):
   c,v=r.split('.');ref=b+'.'+r;assert text[c][v] and (ident,ref,'local') not in seenrefs and (ident,ref,'ob') not in seenrefs
   seenrefs.add((ident,ref,'local'));chapters[int(c)].append(ref)
  for c,rr in chapters.items():
   assert (c,ident,'local') not in seen;seen.add((c,ident,'local'))
   m=dict(label=label,site=label,ref=rr[0],refs=rr,id=ident,kind=kind,anchor=[0,0],anchorSource='vahe-synodal-text',anchorUrl=S['anchorUrl'],geoSource={'id':ident,'url':'https://www.openbible.info/geo/ancient/'+ident,'role':'identity-only'})
   m['confidence']='Область или водный объект' if kind=='A' else 'Контекст главы' if kind=='C' else 'Спорная локализация'
   m['note']='Географическое название в греческих добавлениях к книге Даниила. Привязка к местному Синодальному тексту; OpenBible не индексирует этот стих. Точное место события не установлено.'
   marks[c].append(m);localchap.add(c);localcounts['cards']+=1;localcounts['refs']+=len(rr)
 localcounts['chapters']=len(localchap);localcounts['points']=0;e=S['stats'];assert localcounts=={'chapters':e['chapters'],'cards':e['cards'],'refs':e['refs'],'points':e['pointCards']}
M={}
for c,ms in sorted(marks.items()):
 ms.sort(key=lambda m:(int(m['ref'].rsplit('.',1)[1]),m['label']));pts=[m['xy'] for m in ms if 'xy' in m]
 if pts:
  lo,hi=min(p[0] for p in pts),max(p[0] for p in pts);bot,top=min(p[1] for p in pts),max(p[1] for p in pts);cx,cy=(lo+hi)/2,(bot+top)/2;dx,dy=max(.075,(hi-lo)*.65),max(.075,(top-bot)*.65);bounds=[cx-dx,cy-dy,cx+dx,cy+dy]
 else:bounds=[34.85,31.68,35.75,32.93]
 bounds=[max(-10,bounds[0]),max(15,bounds[1]),min(60,bounds[2]),min(60,bounds[3])]
 for x,y in pts:assert bounds[0]<=x<=bounds[2] and bounds[1]<=y<=bounds[3]
 land='galilee' if bounds[0]>=30.3 and bounds[2]<=39.7 and bounds[1]>=30.3 and bounds[3]<=34.7 else 'med'
 if any(not (30.3<=x<=39.7 and 30.3<=y<=34.7) for x,y in pts):assert land=='med'
 g=dict(id=b+str(c),label=names[b]+' '+str(c),area='',sea=[35.6,32.8],land=land,bounds=bounds,marks=ms,unplaced=not bool(pts),context='prophetic-mentions')
 if b=='dan' and all(m.get('anchorSource')=='vahe-synodal-text' for m in ms):g['anchorSource']='vahe-synodal-text'
 elif any(m.get('anchorSource')=='vahe-synodal-text' for m in ms):g['anchorMode']='mixed'
 if b=='ezek' and c>=38:assert g['unplaced']
 M[b+'.'+str(c)]=g
assert len(M)==(41 if b=='ezek' else 13)
print(json.dumps({'stats':counts,'supplementalStats':localcounts,'maps':M,'textSHA256':textsha},ensure_ascii=False,separators=(',',':')))
