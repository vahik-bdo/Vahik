"""Strict English-to-Russian Orthodox verse-address crosswalk.
Pinned SIL MIT versification, independently checked against CrossWire.
See atlas-sources.md; no ambiguous or partial address is generated.
"""
import sys,re,json,pathlib,collections,hashlib
F=('eng','rso','org','cw'); HASH=('003981c7f43c69b73b60d40a3f35f72e7ee017a686a6fb206f19a1b721157541','36dd088244fc5b41fa8f3d0dcce58412e3b944c9bdc8bbce818abdfb03df3072','1caee506dc4cc2947e45861c7d2ba5b5eeca9063ee263a37f2ca08f240e457ca','76385bbd47834482c651e509e898d704cf27b5d4037ecff26ec7baf45f1edba6')
raw=dict(zip(F,map(lambda p:pathlib.Path(p).read_bytes(),sys.argv[1:5])))
assert all(hashlib.sha256(raw[k]).hexdigest()==h for k,h in zip(F,HASH))
docs={k:v.decode('utf-8-sig') for k,v in raw.items()}
M=dict(zip('GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL'.split(),'gen ex lev num deut josh judg ruth 1sam 2sam 1kgs 2kgs 1chr 2chr ezra neh esth job ps prov eccl song isa jer lam ezek dan hos joel amos obad jonah mic nah hab zeph hag zech mal'.split()))
O=dict(zip('Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal'.split(),M))
def counts(s):
 out={}
 for l in s.splitlines():
  m=re.match(r'^([0-9A-Z]{3})\s+(\d+:\d+(?:\s+\d+:\d+)*)\s*(?:#.*)?$',l)
  if m:out[m[1]]={int(c):int(v) for c,v in re.findall(r'(\d+):(\d+)',m[2])}
 return out
C={k:counts(s) for k,s in docs.items() if k!='cw'}
V={}
for k,b in M.items():
 s=pathlib.Path('data/syn',b+'.js').read_text();V[k]=json.JSONDecoder().raw_decode(s[s.index('{',s.index('["'+b+'"]')):])[0]
def valid(a,c):
 b,ch,v=a;return v>0 and v<=c.get(b,{}).get(ch,-1)
def span(x):
 m=re.fullmatch(r'([0-9A-Z]{3})\s+(\d+):(\d+)(?:-(\d+))?',x.strip())
 if m:return [(m[1],int(m[2]),v) for v in range(int(m[3]),int(m[4] or m[3])+1)]
def explicit(s):
 f=collections.defaultdict(set);bad=set()
 for l in s.splitlines():
  l=l.strip()
  if l.startswith('#') or '=' not in l:continue
  a,b=l.split('=',1);x,y=span(a),span(b)
  if not x or not y or len(x)!=len(y):
   bad.update((m[0],int(m[1])) for m in re.findall(r'([0-9A-Z]{3})\s+(\d+):',l) if m[0] in M);continue
  for u,v in zip(x,y):f[u].add(v)
 return f,bad
E,be=explicit(docs['eng']);R,br=explicit(docs['rso'])
def complete(f,c,base):
 out={}
 for b in M:
  for ch,n in c[b].items():
   for v in range(1,n+1):
    a=(b,ch,v);out[a]=f.get(a,{a} if valid(a,base) else set())
 return out
e=complete(E,C['eng'],C['org']);r=complete(R,C['rso'],C['org']);ei=collections.defaultdict(set);ri=collections.defaultdict(set)
for k,vs in e.items():
 for v in vs:ei[v].add(k)
for k,vs in r.items():
 for v in vs:ri[v].add(k)
def cwspan(x,counts):
 m=re.fullmatch(r'([1-3]?[A-Za-z]+)\.(\d+)\.(\d+)(?:-([1-3]?[A-Za-z]+)\.(\d+)\.(\d+))?',x.strip())
 if not m:return
 b,c,v,b2,d,w=m.groups()
 if b not in O or b2 not in (None,b):return
 k=O[b];c,v,d,w=int(c),int(v),int(d or c),int(w or v)
 if not(c<=d and (c<d or v<=w) and v<=counts.get(k,{}).get(c,-1) and w<=counts.get(k,{}).get(d,-1)):return
 out=[]
 for ch in range(c,d+1):out.extend((k,ch,n) for n in range(v if ch==c else 1,(w if ch==d else counts[k][ch])+1))
 return out
CW=collections.defaultdict(set);cwbad=set();impacted=set()
for l in docs['cw'].splitlines():
 l=l.strip()
 if l.startswith(('#','!')) or '=' not in l:continue
 a,b=l.split('=',1);x=cwspan(a,C['rso']);y=cwspan(b,C['eng'])
 if not x or not y:
  if x:
   for u in x:CW[u].add(('BLOCK',0,0))
  if y:impacted.update(y)
  if not ('!a' in b or '!b' in b) or not all('.0!' in t for t in b.split('-') if '!' in t):
   for o,ch in re.findall(r'([1-3]?[A-Za-z]+)\.(\d+)\.',l):
    if o in O:cwbad.add((O[o],int(ch)))
  continue
 if len(x)!=len(y):
  x1=[t for t in x if t[2]>0];y1=[t for t in y if t[2]>0]
  if len(x1)==len(y1):x,y=x1,y1
  else:
   for u in x:CW[u].add(('BLOCK',0,0))
   impacted.update(y);continue
 for u,v in zip(x,y):CW[u].add(v)
cw=complete(CW,C['rso'],C['eng']);ci=collections.defaultdict(set)
for k,vs in cw.items():
 for v in vs:ci[v].add(k)
badch=be|br|{('ISA',3),('PSA',114),('PSA',9)}
fail=collections.Counter();kept={};changed=[]
# Esther was independently text-checked against Protestant WEB EST, actual
# Synodal and RBO editions. Equal chapter counts alone are not sufficient.
# The Greek additions remain in synExtras and have no separate UI verse IDs.
ESTHER_BLOCKED={('EST',c,v) for c,vs in {
 1:[1,6,7,8,12,13], 3:[13], 4:[8,17], 5:[1,2,3,4], 8:[12], 10:[3]
}.items() for v in vs}
# 1:6-8 and 1:12-13 have split/merged boundaries. All other blocked
# anchors have Greek additions or an adjacent mixed reception narrative.
ESTHER_COUNTS=dict(enumerate([22,23,15,17,14,14,10,17,32,3],1))
assert all(C[d]['EST']==ESTHER_COUNTS for d in ('eng','rso','org'))
assert {int(c):len(vs) for c,vs in V['EST'].items()}==ESTHER_COUNTS
assert len(ESTHER_BLOCKED)==15
for a in e:
 k,ch,v=a;why=None;t=None
 if k=='EST':
  if a in ESTHER_BLOCKED:why='Esther split/Greek addition'
  elif str(v) not in V[k].get(str(ch),{}):why='VAHE missing Esther'
  else:t=a
 elif (k,ch) in badch:why='known problematic chapter'
 else:
  o=e[a]
  if len(o)!=1:why='non 1:1 ENG'
  else:
   o=next(iter(o));rr=ri[o]
   if len(rr)!=1 or len(ei[o])!=1 or not valid(o,C['org']):why='non 1:1 base'
   else:
    t=next(iter(rr))
    if t[0]!=k or o[0]!=k or len(r[t])!=1:why='non 1:1 RSO'
    elif (t[0],t[1]) in badch:why='known problematic chapter'
    elif str(t[2]) not in V.get(t[0],{}).get(str(t[1]),{}):why='VAHE missing'
    elif (k,ch) in cwbad or (t[0],t[1]) in cwbad or a in impacted:why='CrossWire unresolved'
    elif ci[a]!={t} or cw[t]!={a}:why='CrossWire disagree'
 if why:fail[why]+=1;continue
 kept[a]=t
 if a!=t:changed.append((a,t))
def key(a):return f'{M[a[0]]}.{a[1]}.{a[2]}'
assert len(kept)==22720 and len(changed)==2445,(len(kept),len(changed))
print(json.dumps({'mapping':{key(a):key(t) for a,t in sorted(kept.items())},'excluded':{key(a):True for a in sorted(set(e)-set(kept))},'provenance':dict(zip(F,HASH))},separators=(',',':')))
print('kept',len(kept),'shifted',len(changed),'rejected',dict(fail),file=sys.stderr)
