"""Pinned OpenBible geographic inventory for the NT letters and Revelation.
Each selected reference was compared with the actual Russian Synodal text.
No point for a symbolic setting, a region or an uncertain identification.
"""
import collections, hashlib, json, pathlib, sys
P=pathlib.Path
atlas=P('js/atlas-data.js')
raw=atlas.read_text()
A=json.JSONDecoder().raw_decode(raw[raw.index('=',raw.index('window.__VAHE_ATLAS'))+1:])[0]
rawdata=P(sys.argv[1]).read_bytes()
assert hashlib.sha256(rawdata).hexdigest()=="b8187aa4737e8517ccc090f765d2be11da4c548cd2a59d3cdcb62e952cb8c0f2"
D={x['id']:x for x in map(json.loads,rawdata.splitlines())}
names=dict(zip('rom 1cor 2cor gal eph phil col 1th 2th 1tim 2tim tit heb 1pet 2pet jude rev'.split(),['Римлянам','1 Коринфянам','2 Коринфянам','Галатам','Ефесянам','Филиппийцам','Колоссянам','1 Фессалоникийцам','2 Фессалоникийцам','1 Тимофею','2 Тимофею','Титу','Евреям','1 Петра','2 Петра','Иуды','Откровение']))
osis=dict(zip(names,'Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Heb 1Pet 2Pet Jude Rev'.split()))
texts={}
for b in names:
 s=P('data/syn/'+b+'.js').read_text();texts[b]=json.JSONDecoder().raw_decode(s[s.index('{',s.index('["'+b+'"]')):])[0]
adapt={('aef4242','rom.16.5'):'Rom.15.26',('a11bbbe','col.2.1'):'Col.4.13'}
marksets=collections.defaultdict(list)
for line in P('tools/atlas-expand-letters.tsv').read_text().strip().splitlines():
 ident,label,kind,refs=line.split('|');d=D[ident];ii=d['identifications'];src={v['osis'] for v in d['verses']};chapters=collections.defaultdict(list)
 for r in refs.split(','):
  b,c,v=r.split('.');o=osis[b]+'.'+c+'.'+v
  assert texts[b][c][v],r
  assert o in src or adapt.get((ident,r)) in src,(ident,r,o,src)
  chapters[(b,int(c))].append(r)
 for (b,c),rr in chapters.items():
  first=ii[0];m=dict(label=label,site=label,ref=rr[0],refs=rr,id=ident,url='https://www.openbible.info/geo/ancient/'+ident,kind=kind,score=first['score']['time_total'],alt=len(ii),anchor=[0,0])
  if kind in ('P','V'):
   res=first['resolutions'];assert len(res)==1 and res[0]['lonlat_type']=='point',(ident,res)
   m['xy']=[float(x) for x in res[0]['lonlat'].split(',')]
   m['confidence']='Уверенная локализация' if kind=='P' else 'Одна из версий'
   m['note']='Место названо в тексте; это не означает присутствие автора или точное место описанного события.'
  elif kind=='U':m['confidence']='Спорная локализация';m['note']='Без точной метки: идентификация или историческая локализация спорна.'
  elif kind=='A':m['confidence']='Область или водный объект';m['note']='Название области или водного объекта; точная географическая граница не реконструирована.'
  else:m['confidence']='Контекст главы';m['note']='Историческая или богословская ссылка; точное место не обозначается.'
  if ident=='ae5ede9':m['note']='Вавилон в заключении послания: возможны разные толкования места, без точки.'
  if ident=='af43cde':m['note']='Традиционная локализация Никополя в Эпире; не утверждаем фактического места зимовки Павла.'
  if ident=='a197f19':m['note']='Асия — древнеримская провинция, а не весь континент Азия.'
  if ident=='a62dec4':m['note']='Евфрат упомянут в видении; точное место описанного события не утверждается.'
  if ident=='a8f60f3':m['note']='Остров Патмос; точная точка пребывания Иоанна не установлена.'
  if ident=='aad7e4e':m['note']='Салим упомянут в историческом контексте Мелхиседека; точное место события не обозначаем.'
  if ident=='a15257a' and b=='gal' and c==4:m['note']='Назван «нынешний Иерусалим» в иносказании; небесный Иерусалим не нанесён.'
  if any((ident,r) in adapt for r in rr):
   m['sourceRef']=[adapt[(ident,r)] for r in rr if (ident,r) in adapt]
   m['note']+=' Это название непосредственно присутствует в Синодальном тексте; адрес в англоязычном справочнике отличается.'
  marksets[(b,c)].append(m)
old=len(A['maps'])
for (b,c),marks in sorted(marksets.items()):
 marks.sort(key=lambda m:(int(m['ref'].rsplit('.',1)[1]),m['label']))
 pts=[m['xy'] for m in marks if 'xy' in m]
 if pts:
  lo,hi=min(p[0] for p in pts),max(p[0] for p in pts);bot,top=min(p[1] for p in pts),max(p[1] for p in pts)
  cx,cy=(lo+hi)/2,(bot+top)/2;dx,dy=max(.075,(hi-lo)*.65),max(.075,(top-bot)*.65)
  bounds=[cx-dx,cy-dy,cx+dx,cy+dy]
 else:bounds=[34.85,31.68,35.75,32.93]
 if b=='rev' and c==1:bounds=[26.15,36.95,29.65,39.55]
 land='galilee' if bounds[0]>=30.3 and bounds[2]<=39.7 and bounds[1]>=30.3 and bounds[3]<=34.7 else 'med'
 A['maps'][b+'.'+str(c)]=dict(id=b+str(c),label=names[b]+' '+str(c),area='',sea=[35.6,32.8],land=land,bounds=bounds,marks=marks,unplaced=not bool(pts))
assert old==98 and len(marksets)==49 and len(A['maps'])==147
print('chapters',len(marksets),'cards',sum(map(len,marksets.values())),'points',sum('xy' in m for ms in marksets.values() for m in ms),'verse/place links',sum(len(m['refs']) for ms in marksets.values() for m in ms))
atlas.write_text('/* Adapted verified subset: OpenBible.info CC BY 4.0; OSM contributors ODbL; Natural Earth public domain. See tools/atlas-sources.md. */\nwindow.__VAHE_ATLAS='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
