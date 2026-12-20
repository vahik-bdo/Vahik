import collections,hashlib,json,pathlib,subprocess,sys
P=pathlib.Path
args=json.load(sys.stdin);b=args['book'];R=args['review']
assert b in ('isa','jer') and R['base']=='5780b13bb172671121669f843637d8af4002d805'
url='https://raw.githubusercontent.com/openbibleinfo/Bible-Geocoding-Data/7eb18a5ee62f27b9b93bd6689ea272d76dd23b8f/data/ancient.jsonl'
raw=subprocess.check_output(['curl','-fLsS','--max-time','40',url]);assert hashlib.sha256(raw).hexdigest()==R['sourceSHA256']=='b8187aa4737e8517ccc090f765d2be11da4c548cd2a59d3cdcb62e952cb8c0f2'
D={x['id']:x for x in map(json.loads,raw.splitlines())}
s=P('data/syn/'+b+'.js').read_bytes();textsha=hashlib.sha256(s).hexdigest()
assert textsha=={'isa':'83ebf51a5e488291c9add56e1ce421669ca6ff1674eb26e65a1216938b2a4e44','jer':'487f1d336907374b73ec07aae17d2989dfed64ee4d56b8871eb24f0402ad989f'}[b]
s=s.decode();text=json.JSONDecoder().raw_decode(s[s.index('{',s.index('["'+b+'"]')):])[0]
if b=='jer':assert sum(len(ch) for ch in text.values())==1364
names={'isa':'Исаия','jer':'Иеремия'};osis={'isa':'Isa','jer':'Jer'}
marks=collections.defaultdict(list);counts=collections.Counter();seen=set();seenrefs=set()
for row in R['table'].splitlines():
 ident,label,kind,refs=row.split('|');d=D[ident];ii=d['identifications'];first=ii[0]
 assert kind in ('P','U','A','C')
 src={v['osis'] for v in d['verses']};chapters=collections.defaultdict(list)
 for r in refs.split(','):
  c,v=r.split('.');local=b+'.'+r;assert text[c][v] and osis[b]+'.'+r in src,(ident,local)
  assert (ident,local) not in seenrefs;seenrefs.add((ident,local));chapters[int(c)].append(local)
 for c,rr in chapters.items():
  assert (c,ident) not in seen,(b,c,ident);seen.add((c,ident))
  m=dict(label=label,site=label,ref=rr[0],refs=rr,id=ident,url='https://www.openbible.info/geo/ancient/'+ident,kind=kind,score=first['score']['time_total'],alt=len(ii),anchor=[0,0])
  if kind=='P':
   res=first['resolutions'];assert len(ii)==1 and len(res)==1 and res[0]['lonlat_type']=='point',(ident,res)
   xy=[float(x) for x in res[0]['lonlat'].split(',')];assert -10<xy[0]<60 and 15<xy[1]<60,(ident,xy)
   m.update(xy=xy,confidence='Уверенная локализация города',note='Названный город — географический ориентир. Точка не устанавливает место пророчества, исторического события или маршрута.')
  elif kind=='U':m.update(confidence='Спорная локализация',note='Точное местоположение не установлено или спорно. Географическая точка не нанесена.')
  elif kind=='A':m.update(confidence='Область или водный объект',note='Историческая область или водный объект. Точные древние границы не реконструированы.')
  else:m.update(confidence='Контекст главы',note='Название, пророческий образ или исторический контекст. Точное место события или маршрута не обозначено.')
  marks[c].append(m);counts['cards']+=1;counts['refs']+=len(rr);counts['points']+=int('xy'in m)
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
 M[b+'.'+str(c)]=dict(id=b+str(c),label=names[b]+' '+str(c),area='',sea=[35.6,32.8],land=land,bounds=bounds,marks=ms,unplaced=not bool(pts),context='prophetic-mentions');counts['chapters']+=1
e=R['stats'];assert counts=={'chapters':e['chapters'],'cards':e['cards'],'refs':e['refs'],'points':e['pointCards']}
print(json.dumps({'stats':counts,'maps':M,'textSHA256':textsha},ensure_ascii=False,separators=(',',':')))
