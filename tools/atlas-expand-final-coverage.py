import collections,concurrent.futures,hashlib,json,pathlib,subprocess,sys
P=pathlib.Path
R=json.load(sys.stdin);S=R['poetic'];L=R['local']
base='5780b13bb172671121669f843637d8af4002d805'
assert S['base']==L['base']==base
url='https://raw.githubusercontent.com/openbibleinfo/Bible-Geocoding-Data/7eb18a5ee62f27b9b93bd6689ea272d76dd23b8f/data/ancient.jsonl'
def fetch(url):return subprocess.check_output(['curl','-fLsS','--retry','2','--retry-delay','1','--max-time','40',url])
raw=fetch(url);assert hashlib.sha256(raw).hexdigest()==S['sourceSHA256']==L['geoSHA256']=='b8187aa4737e8517ccc090f765d2be11da4c548cd2a59d3cdcb62e952cb8c0f2'
D={x['id']:x for x in map(json.loads,raw.splitlines())}
hashes={**S['localTextSHA256'],**L['localTextSHA256'],**{k:v['sha256'] for k,v in L['noNamedPlaces'].items()}}
def get_text(b):
 file=P('data/syn/'+b+'.js');s=file.read_bytes() if file.is_file() else fetch('https://raw.githubusercontent.com/vahik-bdo/Vahik/'+base+'/data/syn/'+b+'.js')
 assert hashlib.sha256(s).hexdigest()==hashes[b],b
 s=s.decode();return b,json.JSONDecoder().raw_decode(s[s.index('{',s.index('["'+b+'"]')):])[0]
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:texts=dict(pool.map(get_text,hashes))
noneOSIS={'1jn':'1John','2jn':'2John','3jn':'3John','jas':'Jas','phlm':'Phlm'}
for b,meta in L['noNamedPlaces'].items():
 assert len(texts[b])==meta['chapters'] and sum(len(ch) for ch in texts[b].values())==meta['verses']
 assert not any(v['osis'].split('.')[0]==noneOSIS[b] for d in D.values() for v in d.get('verses',[]))
names={'ps':'Псалом','lam':'Плач Иеремии','prov':'Притчи','eccl':'Екклесиаст','song':'Песнь Песней','2ezra':'2 Ездры','3ezra':'3 Ездры','bar':'Варух','epjer':'Послание Иеремии','sir':'Сирах','wis':'Премудрость'}
osis={'ps':'Ps','lam':'Lam','prov':'Prov','eccl':'Eccl','song':'Song'}
adapt=S['adapt'];used=set();M={};stats={}
for b,table in {**S['tables'],**L['tables']}.items():
 local=b in L['tables'];R=L if local else S;text=texts[b];marks=collections.defaultdict(list);counts=collections.Counter();seen=set();seenrefs=set()
 for row in table.splitlines():
  ident,label,kind,refs=row.split('|');d=D.get(ident);assert d or local and ident.startswith('local-'),ident;assert kind in ('P','U','A','C')
  ii=d['identifications'] if d else [];first=ii[0] if ii else None
  src={v['osis'] for v in d.get('verses',[])} if d else set();chapters=collections.defaultdict(list);sources={}
  for r in refs.split(','):
   c,v=r.split('.');rkey=b+'.'+r;assert text[c][v],(ident,rkey)
   if not local:
    actual=adapt.get(ident+'|'+rkey,osis[b]+'.'+r);assert actual in src,(ident,rkey,actual)
    if actual!=osis[b]+'.'+r:sources[rkey]=actual;used.add(ident+'|'+rkey)
   assert (ident,rkey) not in seenrefs;seenrefs.add((ident,rkey));chapters[int(c)].append(rkey)
  for c,rr in chapters.items():
   assert (c,ident) not in seen,(b,c,ident);seen.add((c,ident))
   m=dict(label=label,site=label,ref=rr[0],refs=rr,id=ident,kind=kind,anchor=[0,0])
   if local:
    m.update(anchorSource='vahe-synodal-text',anchorUrl=L['anchorUrls'][b])
    if d:m['geoSource']={'id':ident,'url':'https://www.openbible.info/geo/ancient/'+ident,'role':'identity-and-coordinate' if kind=='P' else 'identity-only'}
   else:m.update(url='https://www.openbible.info/geo/ancient/'+ident,score=first['score']['time_total'],alt=len(ii))
   if b in ('song','sir','wis'):assert kind!='P'
   if b=='3ezra' and c!=3:assert kind!='P'
   if kind=='P':
    res=first['resolutions'];assert len(ii)==1 and len(res)==1 and res[0]['lonlat_type']=='point',(ident,res)
    xy=[float(x) for x in res[0]['lonlat'].split(',')];assert -10<xy[0]<60 and 15<xy[1]<60,(ident,xy)
    if local:
     p=L['verifiedPoints'][ident];assert all(abs(x-y)<1e-7 for x,y in zip(xy,p['xy'])) and p['externalEvidence'];m['externalEvidence']=p['externalEvidence']
    m.update(xy=xy,confidence='Уверенная локализация города',note='Названный город — географический ориентир. Точка не устанавливает точное место описанного события или маршрута.')
   elif kind=='U':m.update(confidence='Спорная локализация',note='Точное местоположение не установлено или спорно. Географическая точка не нанесена.')
   elif kind=='A':m.update(confidence='Область или водный объект',note='Историческая область или водный объект. Точные древние границы не реконструированы.')
   else:m.update(confidence='Контекст главы',note='Название, образ или историко-географический контекст. Точное место события или маршрута не обозначено.')
   if any(r in sources for r in rr):
    m['sourceRef']=[sources[r] for r in rr if r in sources];m['note']+=' Адрес источника отличается от Синодального: '+', '.join(m['sourceRef'])+'.'
   marks[c].append(m);counts['cards']+=1;counts['refs']+=len(rr);counts['points']+=int('xy'in m)
 for c,ms in sorted(marks.items()):
  ms.sort(key=lambda m:(int(m['ref'].rsplit('.',1)[1]),m['label']));pts=[m['xy'] for m in ms if 'xy' in m]
  if pts:
   lo,hi=min(p[0] for p in pts),max(p[0] for p in pts);bot,top=min(p[1] for p in pts),max(p[1] for p in pts);cx,cy=(lo+hi)/2,(bot+top)/2;dx,dy=max(.075,(hi-lo)*.65),max(.075,(top-bot)*.65);bounds=[cx-dx,cy-dy,cx+dx,cy+dy]
  else:bounds=[34.85,31.68,35.75,32.93]
  bounds=[max(-10,bounds[0]),max(15,bounds[1]),min(60,bounds[2]),min(60,bounds[3])]
  for x,y in pts:assert bounds[0]<=x<=bounds[2] and bounds[1]<=y<=bounds[3]
  land='galilee' if bounds[0]>=30.3 and bounds[2]<=39.7 and bounds[1]>=30.3 and bounds[3]<=34.7 else 'med'
  if any(not (30.3<=x<=39.7 and 30.3<=y<=34.7) for x,y in pts):assert land=='med'
  g=dict(id=b+str(c),label=names[b]+' '+str(c),area='',sea=[35.6,32.8],land=land,bounds=bounds,marks=ms,unplaced=not bool(pts))
  if not local or b in ('sir','wis'):g['context']='poetic-mentions'
  if b=='3ezra':g['context']='prophetic-mentions'
  if local:g['anchorSource']='vahe-synodal-text'
  M[b+'.'+str(c)]=g;counts['chapters']+=1
 e=R['stats'][b];assert counts=={'chapters':e['chapters'],'cards':e['cards'],'refs':e['refs'],'points':e['pointCards']},(b,counts,e)
 stats[b]=counts
assert used==set(adapt) and len(used)==170
assert len(M)==108 and sum(x['cards'] for x in stats.values())==345 and sum(x['refs'] for x in stats.values())==551 and sum(x['points'] for x in stats.values())==30
print(json.dumps({'stats':stats,'maps':M,'noNamedPlaces':list(L['noNamedPlaces'])},ensure_ascii=False,separators=(',',':')))
