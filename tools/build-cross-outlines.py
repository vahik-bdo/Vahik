"""Regenerate the independent optical outlines from the original engraving.

Run from this checkout with Python 3 (stdlib only). This does not read the
click zones. Indices refer to its M subpaths, then their original draw commands.
Where two objects share one ink path, the specifications crop the exact
engraved edge at its joint and bridge across that joint, not across open space.
"""
from pathlib import Path
import hashlib, math, re

ROOT = Path(__file__).resolve().parents[1]
CROSS = ROOT / 'assets/reflections/cross'
raw = (CROSS / 'engraving.js').read_text().split('export const engraving = "', 1)[1].split('";', 1)[0]
source = re.findall(r'M[^M]+', raw)

def pt(a): return complex(a[0]/3, a[1]/3)
def decode(p):
    start = at = None
    seg = []
    for cmd, data in re.findall(r'([MCLZ])([^MCLZ]*)', p):
        f = list(map(float, re.findall(r'-?\d+(?:\.\d+)?', data)))
        if cmd == 'M':
            start = at = pt(f)
        elif cmd == 'C':
            end = pt(f[4:6])
            seg.append((at, pt(f[0:2]), pt(f[2:4]), end))
            at = end
        elif cmd == 'L':
            end = pt(f)
            seg.append((at, end))
            at = end
        elif abs(start-at)>1e-9:
            seg.append((at, start))
    return seg

def dist(p,a,b):
    c=b-a
    t=max(0,min(1,((p-a)*c.conjugate()).real/(abs(c)**2))) if c else 0
    return abs(p-a-t*c)
def flatten(s):
    if len(s)==2:return list(s)
    a,b,c,d=s
    if max(dist(b,a,d),dist(c,a,d))<.028:return [a,d]
    ab=(a+b)/2;bc=(b+c)/2;cd=(c+d)/2
    ac=(ab+bc)/2;bd=(bc+cd)/2;mid=(ac+bd)/2
    return flatten((a,ab,ac,mid))[:-1]+flatten((mid,bd,cd,d))
def simplify(ps):
    if len(ps)<3:return ps
    d,k=max((dist(p,ps[0],ps[-1]),i) for i,p in enumerate(ps[1:-1],1))
    return [ps[0],ps[-1]] if d<.035 else simplify(ps[:k+1])[:-1]+simplify(ps[k:])
def raw_path(i,start=None,end=None,reverse=False):
    seq=decode(source[i])
    if start is not None:seq=seq[start:end+1]
    result=[t for s in seq for t in flatten(s)[:-1]]+[seq[-1][-1]]
    return result[::-1] if reverse else result
def close(ps):
    # Close before simplifying to preserve an independent path for each object.
    ps=list(dict.fromkeys(ps)) if len(ps)<3 else [p for i,p in enumerate(ps) if i==0 or abs(p-ps[i-1])>1e-6]
    if abs(ps[0]-ps[-1])>.00001:ps.append(ps[0])
    return simplify(ps)[:-1]
def area(ps):return sum((p.conjugate()*ps[(i+1)%len(ps)]).imag for i,p in enumerate(ps))/2
def square(ps):
    pts='L'.join(f'{p.real:.2f} {p.imag:.2f}' for p in ps)
    return 'M'+pts+'Z'
def q(x,y):return complex(x,y)
def parts(ids):return [raw_path(i) for i in ids]

# The hymn uses the two runs of separate exterior glyphs only, not counters
# (interior cutouts) or the adjoining letters on the neighbouring panels.
song=[]
for i in range(797,894):
    ps=raw_path(i)
    x=min(p.real for p in ps); X=max(p.real for p in ps)
    y=min(p.imag for p in ps); Y=max(p.imag for p in ps)
    if ((16.5<x and X<146) or (219<x and X<369)) and 270.5<y<285.5 and Y<287.1 and area(ps)>1.1:song.append(i)

# INBI: original raised border, with two ink-shared joins (left angel and
# the post below the plaque) separated across the actual wooden seam.
inbi=raw_path(375,1142,1163)+raw_path(375,879,884)
# Initial of ML: physically touches a nearby engraved stroke above.
initial=raw_path(180,75,114)
# Jerusalem reliefs have common boundaries with the cross rail and the footrest.
# Reuse their carved roof curves and the deliberately short contact seams.
city_l=(raw_path(425,42,70)+list(reversed(raw_path(375,525,567)))
        +raw_path(344,349,354,True)+raw_path(344,318,332,True)
        +[q(149.76,497.13),q(150.06,499.25),q(160.98,502.72),q(161.02,543.80),q(159.03,542.25),
          q(143.60,538.72),q(106.39,529.31),q(106.25,493.81)])
# Path 378 is the shared darker footrest border, not the lighter texture
# panels from path 344. Skip the internal engraved plank cuts at the join.
city_r=(raw_path(375,1400,1470)+[q(276.82,576.42),q(241.04,566.81),q(232.48,564.98)]
        +raw_path(212,3,5)+[q(222.18,532.10),q(222.72,519.25)]
        +raw_path(378,184,189,True)+raw_path(378,164,167,True)
        +raw_path(378,151,159,True)+raw_path(378,134,137,True)+raw_path(378,128,131,True))

design = [
    parts([1338]),                      # 0: Holy Face
    parts([1219]),parts([1218]),        # 1,2: Angel silhouettes
    parts([1274,1275,1276,1277]),      # 3: Light of the World, four carved runs
    [inbi],                           # 4: INBI plaque
    parts([1076,1069,1067,1070,1091,1059,1058,1092,1060,1061,1094,1063,1064,1065,1066,1090]),
    parts([1057,1083,1055,1021,1003,1085,1053]), # 6: individually carved nimbus fields
    parts([1051]),parts([1056]),       # 7,8: Sun and Moon
    parts([936,937]), parts([934,935]),# 9,10: NI and KA
    parts(song),                     # 11: Hymn, independent engraved glyphs
    parts([716,659,519]),parts([726,460]), # 12,13: Spear and Reed, visible engraved fragments
    parts([344]),                    # 14: Footrest
    [initial]+parts([308,291,274,253,249]), # 15: Six glyphs; no rectangular surround
    [city_l],[city_r],                # 16,17: Jerusalem
    parts([88]),parts([40])           # 18,19: Golgotha and Adam
]
design=[[close(c) for c in components] for components in design]
for i, components in enumerate(design):
    assert components and all(len(c)>=3 for c in components), i

banner="""// Generated by tools/build-cross-outlines.py from engraving.js.
// The optical path is never built from a hit zone, hull, or letter envelope.
// Each M...Z winds a separate carved part. The mask tile includes clear
// padding, so its distance field cannot extrude where a finger target ends.
const shapes=[
"""
runtime=r"""];
export const outlineFor=index=>shapes[index]||null;
const geometry=new Map();
const EDGE_GUARD=6;
function resolve(index){
  if(!geometry.has(index)){
    const p=outlineFor(index);
    if(!p)throw new RangeError('Missing engraved contour '+index);
    const parts=p.match(/M[^M]+/g);
    let x=Infinity,y=Infinity,X=-Infinity,Y=-Infinity;
    const lines=parts.map(part=>{
      const numbers=part.match(/-?\d+(?:\.\d+)?/g).map(Number),points=[];
      for(let i=0;i<numbers.length;i+=2){
        const u=numbers[i],v=numbers[i+1];points.push([u,v]);
        x=Math.min(x,u);y=Math.min(y,v);X=Math.max(X,u);Y=Math.max(Y,v);
      }
      return points;
    });
    const b=[x-EDGE_GUARD,y-EDGE_GUARD,X-x+2*EDGE_GUARD,Y-y+2*EDGE_GUARD];
    geometry.set(index,{lines,zone:{b,p}});
  }
  return geometry.get(index);
}
export const outlinePoints=index=>resolve(index).lines;
export const opticalZone=index=>resolve(index).zone;
export const opticalBounds=index=>opticalZone(index).b;
"""
paths=[''.join(square(p) for p in parts) for parts in design]
# Accepted, single-mask nimbus joined at 12x with a 2.6-unit closing.
# Pin it to the seven specific source fields; never silently reuse if the engraving changes.
if hashlib.sha256(paths[6].encode()).hexdigest()!='e085ac5dc5e2b470a3e868fc7a476e3fd048ee8ab7c552f77c9f484463b599ea':
    raise ValueError('Nimbus source changed: regenerate and verify its optical contour')
paths[6]='M186.25 193.42L190.33 193.58L193.42 194.17L197.42 195.25L200.08 196.42L200.67 197.00L203.42 198.25L204.92 199.25L207.83 201.67L210.08 203.92L213.08 207.83L214.42 209.83L215.25 211.50L215.33 212.17L216.08 213.42L216.17 214.33L216.58 215.08L217.17 216.92L218.08 222.75L218.00 229.25L216.33 235.92L215.75 237.00L215.08 237.00L214.08 235.75L213.08 234.92L211.50 234.25L209.42 233.83L209.58 233.17L209.42 231.50L208.42 229.67L206.92 227.75L204.33 225.33L203.00 224.92L202.25 224.42L201.58 224.33L200.75 223.33L199.92 221.67L198.50 220.08L194.67 217.83L192.83 216.00L192.83 215.83L189.83 213.00L186.42 211.83L184.50 211.58L183.83 211.33L183.08 211.33L182.42 211.58L181.83 211.58L180.92 211.25L180.00 211.33L175.75 212.25L172.50 213.42L169.42 215.08L168.17 216.17L167.00 217.67L166.75 218.33L165.83 219.50L164.92 221.50L164.58 223.17L164.17 224.25L164.25 225.33L163.92 227.42L164.00 233.67L164.50 235.83L165.58 237.92L162.50 241.17L160.92 241.92L159.67 242.08L158.58 240.50L156.33 235.67L155.25 231.67L154.67 227.83L154.75 220.50L155.17 219.42L155.42 217.42L157.00 213.00L159.08 208.75L160.08 207.17L162.42 204.25L165.50 201.17L167.50 199.58L169.25 198.50L170.00 198.75L170.67 198.75L171.83 198.33L172.67 197.50L173.00 196.75L173.00 196.33L173.25 196.17L175.50 195.17L178.67 194.25L182.42 193.58Z'
(CROSS/'object-outlines.js').write_text(banner+''.join('  "'+path+'",\n' for path in paths)+runtime)
print('Components per detail:',[path.count('M') for path in paths])
