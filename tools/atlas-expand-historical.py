"""Conservative pinned OpenBible geographic survey of eleven historical books.
The reviewed TSV rows were selected against actual Synodal verses.
Coordinates are never used for disputed narrative events or entire regions.
"""
import collections, hashlib, json, pathlib, sys
P=pathlib.Path; atlas=P('js/atlas-data.js')
raw=atlas.read_text(); A=json.JSONDecoder().raw_decode(raw[raw.index('=',raw.index('window.__VAHE_ATLAS'))+1:])[0]
rawdata=P(sys.argv[1]).read_bytes()
assert hashlib.sha256(rawdata).hexdigest()=="b8187aa4737e8517ccc090f765d2be11da4c548cd2a59d3cdcb62e952cb8c0f2"
D={x['id']:x for x in map(json.loads,rawdata.splitlines())}
names={'josh':'Иисус Навин','judg':'Судьи','ruth':'Руфь','1sam':'1 Царств','2sam':'2 Царств','1kgs':'3 Царств','2kgs':'4 Царств','1chr':'1 Паралипоменон','2chr':'2 Паралипоменон','ezra':'Ездра','neh':'Неемия'}
osis=dict(zip(names,['Josh','Judg','Ruth','1Sam','2Sam','1Kgs','2Kgs','1Chr','2Chr','Ezra','Neh']))
texts={}
for b in names:
 s=P('data/syn/'+b+'.js').read_text();texts[b]=json.JSONDecoder().raw_decode(s[s.index('{',s.index('["'+b+'"]')):])[0]
adapt={('a51df0e','1sam.24.1'):'1Sam.23.29',('a51df0e','1sam.24.2'):'1Sam.24.1',('adea7b0','1sam.24.3'):'1Sam.24.2'}
source_aliases={('ruth',4,'a112427'):['af6c09e'],('2sam',5,'a84f426'):['af20c46'],('1kgs',8,'a84f426'):['af20c46'],('1kgs',7,'a8c2deb'):['a5e2c12'],('1chr',11,'a84f426'):['af20c46'],('1chr',11,'a15257a'):['a403c45'],('2chr',5,'a84f426'):['af20c46'],('2chr',20,'a51df0e'):['a887a2d'],('2chr',28,'a231f80'):['a529e92'],('ezra',2,'a95b373'):['ab3ad14','ae4d198']}
marksets=collections.defaultdict(list);counts=collections.defaultdict(collections.Counter)
for b in names:
 for row in P('tools/atlas/geo-'+b+'.tsv').read_text().strip().splitlines():
  ident,label,kind,refs=row.split('|');d=D[ident];ii=d['identifications'];src={v['osis'] for v in d['verses']};chapters=collections.defaultdict(list);refsources={}
  for r in refs.split(','):
   c,v=r.split('.');key=b+'.'+r;o=osis[b]+'.'+r
   assert texts[b][c][v],(ident,key)
   if (ident,key) in adapt:actual=adapt[(ident,key)]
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
   if (b,c,ident) in source_aliases:
    aliases=source_aliases[b,c,ident];assert all(a in D for a in aliases);m['sourceAliases']=[{'id':a,'url':'https://www.openbible.info/geo/ancient/'+a} for a in aliases];m['note']+=' Дополнительные названия учтены без второй географической точки.'
   if b=='josh' and c in (13,15,16,17,18,19,21): m['note']+=' Перечисление уделов и городов не означает точных древних границ.'
   if b=='josh' and c in (3,4,5,6):m['note']+=' Не устанавливаем точные места переправы, стоянки или событий.'
   if any(r in refsources for r in rr):m['sourceRef']=[refsources[r] for r in rr if r in refsources];m['note']+=' Адрес англоязычного источника отличается от Синодального.'
   marksets[(b,c)].append(m)
   counts[b]['cards']+=1;counts[b]['refs']+=len(rr);counts[b]['points']+=int('xy' in m)
for (b,c),marks in sorted(marksets.items()):
 marks.sort(key=lambda m:(int(m['ref'].rsplit('.',1)[1]),m['label']));pts=[m['xy'] for m in marks if 'xy' in m]
 if pts:
  lo,hi=min(p[0] for p in pts),max(p[0] for p in pts);bot,top=min(p[1] for p in pts),max(p[1] for p in pts);cx,cy=(lo+hi)/2,(bot+top)/2;dx,dy=max(.075,(hi-lo)*.65),max(.075,(top-bot)*.65);bounds=[cx-dx,cy-dy,cx+dx,cy+dy]
 else:bounds=[34.85,31.68,35.75,32.93]
 bounds=[max(-10,bounds[0]),max(15,bounds[1]),min(60,bounds[2]),min(60,bounds[3])]
 for x,y in pts:assert bounds[0]<=x<=bounds[2] and bounds[1]<=y<=bounds[3],(b,c,pts,bounds)
 land='galilee' if bounds[0]>=30.3 and bounds[2]<=39.7 and bounds[1]>=30.3 and bounds[3]<=34.7 else 'med'
 assert b+'.'+str(c) not in A['maps'],(b,c)
 A['maps'][b+'.'+str(c)]=dict(id=b+str(c),label=names[b]+' '+str(c),area='',sea=[35.6,32.8],land=land,bounds=bounds,marks=marks,unplaced=not bool(pts));counts[b]['chapters']+=1
print(json.dumps({k:dict(v) for k,v in counts.items()},ensure_ascii=False))
assert len(marksets)==233
assert sum(c['cards'] for c in counts.values())==2287
assert sum(c['refs'] for c in counts.values())==3503
assert sum(c['points'] for c in counts.values())==692
atlas.write_text('/* Adapted verified subset: OpenBible.info CC BY 4.0; OSM contributors ODbL; Natural Earth public domain. See tools/atlas-sources.md. */\nwindow.__VAHE_ATLAS='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
