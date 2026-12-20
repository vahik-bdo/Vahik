import collections,hashlib,json,pathlib,subprocess,sys
P=pathlib.Path
args=json.load(sys.stdin); b=args['book']; L=args['review']
assert b in ('1macc','2macc','3macc') and L['base']=='cfde2892b3fa7e42d342e4c628a5cd94b24b4f1f'
raw=subprocess.check_output(['curl','-fLsS','--max-time','40',L['geoSourceUrl']])
assert hashlib.sha256(raw).hexdigest()==L['geoSHA256']
D={x['id']:x for x in map(json.loads,raw.splitlines())}
s=P('data/syn/'+b+'.js').read_text();text=json.JSONDecoder().raw_decode(s[s.index('{',s.index('["'+b+'"]')):])[0]
names={'1macc':'1 Маккавейская','2macc':'2 Маккавейская','3macc':'3 Маккавейская'}
marks=collections.defaultdict(list);counts=collections.Counter()
for row in L['tables'][b].splitlines():
 ident,label,kind,refs=row.split('|');d=D.get(ident);assert d or ident.startswith('local-macc-'),ident
 assert kind in ('P','V','U','A','C')
 if kind=='V':assert ident=='local-macc-raphia'
 chapters=collections.defaultdict(list)
 for r in refs.split(','):
  c,v=r.split('.');assert text[c][v],(ident,b+'.'+r);chapters[int(c)].append(b+'.'+r)
 for c,rr in chapters.items():
  m=dict(label=label,site=label,ref=rr[0],refs=rr,id=ident,kind=kind,anchor=[0,0],anchorSource='vahe-synodal-text',anchorUrl=L['anchorUrls'][b])
  if d:m['geoSource']={'id':ident,'url':'https://www.openbible.info/geo/ancient/'+ident,'role':'identity-only'}
  if ident in L['additionalEvidence']:m['externalEvidence']=L['additionalEvidence'][ident]
  if kind in ('P','V'):
   point=L['verifiedPoints'][ident];xy=point['xy'];assert len(xy)==2 and -10<xy[0]<60 and 15<xy[1]<60
   m['externalEvidence']=point['externalEvidence'];assert m['externalEvidence']
   if point.get('geoSource'):
    assert ident in ('afc8e7a','local-macc-persepolis','local-macc-raphia')
    m['coordinateSource']={'label':'NYU ISAW / Oxford (ориентир)' if ident=='local-macc-raphia' else 'UNESCO','url':m['externalEvidence'][0],'note':point['geoSource']}
   else:
    assert d,ident
    res=d['identifications'][0]['resolutions'];assert len(res)==1 and res[0]['lonlat_type']=='point'
    actual=[float(x) for x in res[0]['lonlat'].split(',')];assert all(abs(x-y)<1e-7 for x,y in zip(xy,actual)),(ident,xy,actual)
    m['geoSource']['role']='identity-and-coordinate'
   m['xy']=xy;m['confidence']='Ориентировочная локализация' if kind=='V' else 'Уверенная локализация города'
   m['note']='Локализация древнего города не подтверждает историчность описанного события, точное место действия или маршрут.'
   if kind=='V':m['note']='Приблизительное положение названного древнего поселения. Не локализация места битвы и не подтверждение описанного события.'
   if ident=='aee7248':m['note']+=' Географический ориентир древней Александрии, не точное место отдельного сооружения.'
  elif kind=='U':m['confidence']='Спорная локализация';m['note']='Точное местоположение не установлено или спорно. Географическая точка не нанесена.'
  elif kind=='A':m['confidence']='Область или водный объект';m['note']='Историческая область или водный объект. Точные древние границы не реконструированы.'
  else:m['confidence']='Контекст главы';m['note']='Название, литературный, исторический или географический контекст. Точный маршрут или место действия не обозначены.'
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
 if any(not (30.3<=x<=39.7 and 30.3<=y<=34.7) for x,y in pts):assert land=='med'
 M[b+'.'+str(c)]=dict(id=b+str(c),label=names[b]+' '+str(c),area='',sea=[35.6,32.8],land=land,bounds=bounds,marks=ms,unplaced=not bool(pts),anchorSource='vahe-synodal-text')
 counts['chapters']+=1
expect=L['stats'][b];assert counts=={'chapters':expect['chapters'],'cards':expect['cards'],'refs':expect['refs'],'points':expect['pointCards']}
print(json.dumps({'stats':counts,'maps':M},ensure_ascii=False,separators=(',',':')))
