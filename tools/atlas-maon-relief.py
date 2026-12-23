"""Construct the modern southern Judean hill-country sheet from source-pinned elevations.
Offline: /usr/bin/python3 tools/atlas-maon-relief.py SOURCE_DIR WEBP_DIR geometry.json
Not a reconstruction of any ancient road, path, land holding, watercourse or specific hillside.
"""
import json,sys,math,hashlib
from pathlib import Path
import numpy as np
from PIL import Image
W,H,Z=780,460,13
L,R,MID=35.065,35.220,31.419
Y=lambda lat:math.asinh(math.tan(math.radians(lat)))
t=Y(MID)+math.radians(R-L)*H/W/2;b=2*Y(MID)-t
B,T=[math.degrees(math.atan(math.sinh(k))) for k in (b,t)]
def xy(a,b):return (a+180)/360*2**Z*256,(1-Y(b)/math.pi)/2*2**Z*256
def build(src,dst,geo):
 src=Path(src);dst=Path(dst);dst.mkdir(exist_ok=True,parents=True)
 inputs=json.loads((Path(__file__).parent/'atlas/maon-sources.json').read_text())
 for k,v in inputs.items():assert hashlib.sha256((src/k).read_bytes()).hexdigest()==v['sha256'],k
 a,b,c,d=(*xy(L,T),*xy(R,B));i0,i1,j0,j1=[int(n//256) for n in (a,c,b,d)]
 h=np.full(((j1-j0+1)*256,(i1-i0+1)*256),np.nan)
 for i in range(i0,i1+1):
  for j in range(j0,j1+1):
   p=np.asarray(Image.open(src/f'{Z}-{i}-{j}.png').convert('RGB'),dtype=np.float32)
   h[(j-j0)*256:(j-j0+1)*256,(i-i0)*256:(i-i0+1)*256]=p[:,:,0]*256+p[:,:,1]+p[:,:,2]/256-32768
 xx=a+(np.arange(W)+.5)*(c-a)/W-i0*256-.5;yy=b+(np.arange(H)+.5)*(d-b)/H-j0*256-.5
 x=xx.astype(int);y=yy.astype(int);assert x.min()>=0 and y.min()>=0 and x.max()+1<h.shape[1] and y.max()+1<h.shape[0];f,g=xx-x,yy-y
 r=lambda j:(1-f)*h[j[:,None],x]+f*h[j[:,None],x+1]
 z=(1-g[:,None])*r(y)+g[:,None]*r(y+1)
 mpp=6378137*math.radians(R-L)*math.cos(math.radians(MID))/W
 dy,dx=np.gradient(z,mpp,mpp);v=1.35
 illum=(1+v*.78*dx+v*.62*dy)/np.sqrt(1+v*v*(dx*dx+dy*dy));shade=np.clip((illum-1)*1.55,-.9,.6);rel=np.clip((z-450)/500,0,1)
 west,east=map(float,(np.median(z[:,:W//5]),np.median(z[:,-W//5:])));assert west-east>100
 for theme,paper,light,hy in [('light',[218,206,181],[54,51,45],[14,15,13]),('dark',[57,65,61],[55,53,47],[16,17,16])]:
  rgb=np.array(paper)+shade[:,:,None]*np.array(light)+rel[:,:,None]*hy
  Image.fromarray(np.uint8(np.clip(rgb,0,255))).save(dst/f'maon-carmel-{theme}.webp',quality=78,method=6)
 # x/y of the two existing biblical reference locations are not snapped to local summits.
 print('20-percent strip median height from DEM, west/east',round(west),round(east),'m; domain',round(z.min()),round(z.max()),'m; nominal centre m/output pixel',round(mpp,2))
 print('WebP bytes',[(p.name,p.stat().st_size) for p in sorted(dst.glob('maon-carmel-*.webp'))])
 Path(geo).write_text(json.dumps({'id':'maon-carmel','bounds':[L,B,R,T],'mpp':mpp},separators=(',',':'))+'\n')
if __name__=='__main__':build(*sys.argv[1:])
