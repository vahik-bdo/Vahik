"""Build two styled hillshades and precise-to-source river path, offline. Requires GDAL 3, NumPy, Pillow.
Usage: /usr/bin/python3 tools/atlas-nineveh-relief.py SOURCE_DIR WEBP_DIR GEOMETRY.json
SOURCE_DIR files and URLs are pinned in tools/atlas/nineveh-sources.json (no runtime fetch).
"""
import json,sys,math,hashlib
from pathlib import Path
import numpy as np
from PIL import Image
from osgeo import ogr
ogr.UseExceptions()
W,H,Z=780,460,10
L,R,MID=42.58,43.78,36.30
latp=lambda lat: math.asinh(math.tan(math.radians(lat)))
y0=latp(MID)+math.radians(R-L)*(H/W)/2;y1=2*latp(MID)-y0
B,T=[math.degrees(math.atan(math.sinh(y))) for y in (y1,y0)]
def unit(lon,lat):return (lon+180)/360*2**Z*256,(1-latp(lat)/math.pi)/2*2**Z*256
def mxy(lon,lat):return (lon-L)/(R-L)*W,(y0-latp(lat))/(y0-y1)*H
def build(src,out,geof):
 hashes=json.loads((Path(__file__).parent/'atlas/nineveh-sources.json').read_text());src=Path(src);out=Path(out);out.mkdir(exist_ok=True)
 for k,v in hashes.items():assert hashlib.sha256((src/k).read_bytes()).hexdigest()==v['sha256'],k
 X0,Y0=unit(L,T);X1,Y1=unit(R,B);x0,x1,y0t,y1t=[int(n//256) for n in (X0,X1,Y0,Y1)]
 full=np.full(((y1t-y0t+1)*256,(x1-x0+1)*256),np.nan)
 for i in range(x0,x1+1):
  for j in range(y0t,y1t+1):
   v=np.asarray(Image.open(src/f'{Z}-{i}-{j}.png').convert('RGB'),dtype=np.float32)
   full[(j-y0t)*256:(j+1-y0t)*256,(i-x0)*256:(i+1-x0)*256]=v[:,:,0]*256+v[:,:,1]+v[:,:,2]/256-32768
 xx=(X0+(np.arange(W)+.5)*(X1-X0)/W)-x0*256-.5;yy=Y0+(np.arange(H)+.5)*(Y1-Y0)/H-y0t*256-.5
 ii,jj=xx.astype(int),yy.astype(int);fx,fy=xx-ii,yy-jj
 assert ii.min()>=0 and jj.min()>=0 and ii.max()+1<full.shape[1] and jj.max()+1<full.shape[0]
 def row(k):return (1-fx)*full[k[:,None],ii]+fx*full[k[:,None],ii+1]
 z=(1-fy[:,None])*row(jj)+fy[:,None]*row(jj+1)
 assert 100<z.min()<260 and 380<z.max()<1500
 mpp=6378137*math.radians(R-L)*math.cos(math.radians(MID))/W
 dy,dx=np.gradient(z,mpp,mpp);ex=3
 hill=(1-ex*dx*(-.78)-ex*dy*(-.62))/np.sqrt(1+ex*ex*(dx*dx+dy*dy));hill=np.clip((hill-1)*1.65,-.8,.65)
 elev=np.clip((z-np.percentile(z,10))/650,0,1)
 for theme,paper,amp in [('light',[222,210,184],[55,50,42]),('dark',[67,76,71],[48,45,37])]:
  rgb=np.array(paper)+hill[:,:,None]*np.array(amp)+elev[:,:,None]*np.array([6,5,6])
  Image.fromarray(np.uint8(np.clip(rgb,0,255))).save(out/f'nineveh-tigris-{theme}.webp',quality=86,method=6)
 rect=ogr.CreateGeometryFromWkt(f'POLYGON(({L} {B},{R} {B},{R} {T},{L} {T},{L} {B}))')
 def layer(k):
  d=ogr.Open('/vsizip/'+str((src/(k+'.zip')).resolve()));l=d.GetLayer();l.SetSpatialFilter(rect);return d,l
 ld,ll=layer('lakes');assert ll.GetFeatureCount()==0,'frame cannot omit mapped lakes'
 d,l=layer('rivers_lake_centerlines');fs=list(l);assert [f.GetField('name') for f in fs]==['Tigris']
 g=fs[0].GetGeometryRef().Intersection(rect);many=[g] if g.GetGeometryName()=='LINESTRING' else [g.GetGeometryRef(i) for i in range(g.GetGeometryCount())]
 path='';num=0
 for line in many:
  pts=[mxy(x,y) for x,y,*_ in line.GetPoints()];num+=len(pts)
  path+='M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in pts)
 def cross(lat):
  intersect=g.Intersection(ogr.CreateGeometryFromWkt(f'LINESTRING({L} {lat},{R} {lat})'));assert intersect.GetGeometryName()=='POINT';return intersect.GetX()
 river_at_pin=cross(36.3594);assert .003<43.1528-river_at_pin<.035
 labY=36.161;labX=cross(labY);assert 12<num<600
 result={'id':'nineveh-tigris','bounds':[L,B,R,T],'mpp':mpp,'water':[round(labX,5),labY,'Тигр'],'riverPath':path}
 Path(geof).write_text(json.dumps(result,ensure_ascii=False,separators=(',',':'))+'\n')
 print('source min/max m:',round(z.min()),round(z.max()),'ground m/px:',round(mpp,2),'points:',num,'Tigris at Nineveh latitude',river_at_pin,'label',labX,labY)
 print('land pixels:',W*H,'P10/P50/P90 m',np.percentile(z,[10,50,90]),'webp bytes',[(f.name,f.stat().st_size) for f in sorted(out.glob('nineveh-tigris*'))])
if __name__=='__main__':build(*sys.argv[1:])
