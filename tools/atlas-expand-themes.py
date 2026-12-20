"""Generate rated thematic suggestions, not doctrinal claims or exact Gospel parallels.
Input: pinned OpenBible CC BY 4.0 cross-references.zip (2026-12-14).
OT and NT source/targets with audited English-to-Synodal verse mapping, and all actual Synodal verse numbers present. Existing reviewed
pilot is preserved separately, and existing VAHE parallels are excluded.
"""
import collections, gzip, hashlib, json, pathlib, re, sys, zipfile
P=pathlib.Path
mapping=dict(zip("Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev".split(),"mt mk lk jn acts rom 1cor 2cor gal eph phil col 1th 2th 1tim 2tim tit phlm heb jas 1pet 2pet 1jn 2jn 3jn jude rev".split()))
ot_mapping=dict(zip("Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal".split(),"gen ex lev num deut josh judg ruth 1sam 2sam 1kgs 2kgs 1chr 2chr ezra neh esth job ps prov eccl song isa jer lam ezek dan hos joel amos obad jonah mic nah hab zeph hag zech mal".split()))
nt_books=set(mapping.values());ot_books=set(ot_mapping.values());mapping.update(ot_mapping);sources=set(mapping.values())
crosswalk=json.loads(P(sys.argv[2]).read_text());assert len(crosswalk['mapping'])==22568 and len(crosswalk['excluded'])==577
def parse_addr(s):
 b,c,v=s.split('.');return b,int(c),int(v)
ot_exact={parse_addr(k):parse_addr(v) for k,v in crosswalk['mapping'].items()}
assert len(set(ot_exact.values()))==len(ot_exact)

books={}
for b in mapping.values():
 s=P('data/syn/'+b+'.js').read_text();start=s.index('{',s.index('["'+b+'"]'));book=json.JSONDecoder().raw_decode(s[start:])[0]
 books[b]={int(c):{int(v) for v in vs if v.isdigit()} for c,vs in book.items()}
def real(ref):
 b,c,v=ref;return v in books.get(b,{}).get(c,())
def expand(b,c1,v1,c2,v2):
 if b not in books or c1>c2:return []
 return [(b,c,v) for c in range(c1,c2+1) for v in sorted(books[b].get(c,())) if (c>c1 or v>=v1) and (c<c2 or v<=v2)]
def local(s):
 m=re.fullmatch(r'(\w+) (\d+):(\d+)(?:-(?:(\d+):)?(\d+))?',s.strip())
 if not m:return []
 b,c,v,c2,v2=m.groups();return expand(b,int(c),int(v),int(c2 or c),int(v2 or v))
existing=collections.defaultdict(set)
p=P('js/parallels.js').read_text();g=json.JSONDecoder().raw_decode(p[p.index('[',p.index('var GROUPS=')):])[0]
p=P('js/parallels-verses.js').read_text()
rows=[]
for sym in ('__PV_VERSES','__PV_MAYBE'):
 for m in re.finditer(r'window\.'+sym+r'\s*=.*?\.concat\(\[',p):
  rows.extend(json.JSONDecoder().raw_decode(p[m.end()-1:])[0])
for arr,sep in [(g,'|'),(rows,'=')]:
 for row in arr:
  refs=[local(s) for s in row.split('::',1)[1].split(' — ',1)[0].split(sep)]
  refs=[r for r in refs if r]
  for i,group in enumerate(refs):
   for ref in group:
    if ref[0] in sources:
     for j,other in enumerate(refs):
      if i!=j:existing[ref].update(other)
def osis(s):
 parts=s.strip().split('.')
 if len(parts)!=3 or parts[0] not in mapping:return None
 try:return mapping[parts[0]],int(parts[1]),int(parts[2])
 except ValueError:return None
def key(r):return '.'.join(map(str,r))
# SIL International libpalaso a977360528a8fb27722d88a625eef7b126448238:
# eng.vrs SHA256 003981c7f43c69b73b60d40a3f35f72e7ee017a686a6fb206f19a1b721157541
# rso.vrs SHA256 36dd088244fc5b41fa8f3d0dcce58412e3b944c9bdc8bbce818abdfb03df3072
# Audited against all 27 VAHE Synodal chapter counts and moved verse text.
# Strict full-verse map. Ambiguous partial/merged verses are not imported.
REMAP={('rom',16,25):('rom',14,24),('rom',16,26):('rom',14,25),('rom',16,27):('rom',14,26),('2cor',13,14):('2cor',13,13)}
EXCLUDE={('rom',14,24),('rom',14,25),('rom',14,26),('2cor',11,32),('2cor',11,33),('2cor',13,12),('2cor',13,13),('acts',19,40),('acts',19,41),('rev',12,17),('rev',12,18),('rev',13,1),('rev',20,7),('rev',20,8),('rev',20,9),('phil',1,16),('phil',1,17)}
def to_syn(ref):
 if ref[0] in ot_books:return ot_exact.get(ref)
 if ref in EXCLUDE:return None
 return REMAP.get(ref,ref)

zip_bytes=P(sys.argv[1]).read_bytes()
assert hashlib.sha256(zip_bytes).hexdigest()=='ab02b3c0e5d53cdeafcf7328026dddfd75ca3be661f6e61d8e3bb26f940decd8'
with zipfile.ZipFile(sys.argv[1]) as z:t=z.read('cross_references.txt')
assert hashlib.sha256(t).hexdigest()=='c450ed9d9afd87f08e53738fbe0c49bae47ab82596ff56e8488ad82d793f75e9'
lines=t.decode().splitlines();assert '2026-12-14' in lines[0]
candidates=collections.defaultdict(dict);reject=collections.Counter()
for row in lines[1:]:
 try:fr,to,votes=row.split('\t')[:3];vote=int(votes)
 except ValueError:continue
 orig=osis(fr)
 if orig is None or orig[0] not in sources:continue
 s=to_syn(orig)
 if s is None or not real(s):reject['ambiguous/nonexistent source']+=1;continue
 if vote<1:reject['below threshold']+=1;continue
 parts=to.split('-');a=osis(parts[0]);b=osis(parts[-1])
 if not a or not b:reject['noncanonical or unsupported']+=1;continue
 if a[:2]!=b[:2] or not 0<=b[2]-a[2]<20:reject['span unsupported']+=1;continue
 translated=[to_syn((a[0],a[1],v)) for v in range(a[2],b[2]+1)]
 if any(x is None or not real(x) for x in translated):reject['ambiguous/nonexistent target']+=1;continue
 a,b=translated[0],translated[-1]
 if a[:2]!=b[:2] or translated!=[(a[0],a[1],v) for v in range(a[2],b[2]+1)]:reject['noncontiguous mapped target']+=1;continue
 span=set(translated)
 if s in span or span&existing[s]:reject['self/parallel overlap']+=1;continue
 old=candidates[s].get((a,b),-10**9);candidates[s][a,b]=max(old,vote)
# Existing hand-reviewed pilot is separate and retained in atlas-data.js.
# A generated suggestion must not duplicate it, including overlapping ranges.
raw=P('js/atlas-data.js').read_text();A=json.JSONDecoder().raw_decode(raw[raw.index('=',raw.index('window.__VAHE_ATLAS'))+1:])[0]
pilot=A['edges']
gen=collections.defaultdict(dict);tot=0
for s,c in sorted(candidates.items()):
 used=set()
 for target in pilot.get(key(s),[]):used.add(target)
 picked=[]
 for (a,b),vote in sorted(c.items(),key=lambda x:(-x[1],x[0])):
  name=key(a)+(('-'+str(b[2])) if a!=b else '')
  if name in used:continue
  picked.append(name);used.add(name)
 if picked:gen[s[0]][key(s)]=picked;tot+=len(picked)
out=P('js/atlas-links');out.mkdir(exist_ok=True)
counts={}
for b in sorted(gen):
 data=json.dumps(gen[b],ensure_ascii=False,separators=(',',':')).encode();(out/(b+'.json')).write_bytes(data+b'\n')
 counts[b]={'verses':len(gen[b]),'links':sum(map(len,gen[b].values())),'bytes':len(data),'gzip':len(gzip.compress(data))}
print(json.dumps({'filtered':counts,'total_generated_links':tot,'pilot_refs':sum(map(len,pilot.values())),'reject':dict(reject)},ensure_ascii=False,indent=2))
