"""Rebuild the private Phoenician coast relief using pinned public sources only, from an offline directory.
Usage: /usr/bin/python3 tools/atlas-coast-relief.py SRC OUT REGION.json
No coordinates for events or ancient coastlines. GDAL 3, NumPy, Pillow; no runtime dependencies.
"""
from pathlib import Path
import math,json,hashlib,sys
from osgeo import gdal,ogr,osr
import numpy as np
from PIL import Image
gdal.UseExceptions();ogr.UseExceptions()
W,H=780,460;L,R,MID=34.45,36.80,33.70;Z=9;E=6378137
Y=lambda lat:math.asinh(math.tan(math.radians(lat)));dy=math.radians(R-L)*H/W/2
top,btm=Y(MID)+dy,Y(MID)-dy
B,T=[math.degrees(math.atan(math.sinh(y))) for y in (btm,top)]
mx=lambda x:(math.radians(x)*E)
def xy(a,b):return (a+180)/360*(1<<Z)*256,(1-Y(b)/math.pi)/2*(1<<Z)*256
def pix(a,b):return int((a-L)/(R-L)*W),int((top-Y(b))/(top-btm)*H)
def run(S,D,J):
 S=Path(S);D=Path(D);D.mkdir(exist_ok=True,parents=True);manifest=json.loads((Path(__file__).parent/'atlas/coast-sources.json').read_text())
 for n,v in manifest.items():assert hashlib.sha256((S/n).read_bytes()).hexdigest()==v['sha256'],n
 a,b=xy(L,T);c,d=xy(R,B);i0,i1,j0,j1=[int(v//256) for v in (a,c,b,d)]
 hgt=np.full(((j1-j0+1)*256,(i1-i0+1)*256),np.nan)
 for i in range(i0,i1+1):
  for j in range(j0,j1+1):
   rgb=np.asarray(Image.open(S/f'{Z}-{i}-{j}.png').convert('RGB'),dtype=np.float32)
   hgt[(j-j0)*256:(j-j0+1)*256,(i-i0)*256:(i-i0+1)*256]=256*rgb[:,:,0]+rgb[:,:,1]+rgb[:,:,2]/256-32768
 xx=a+(np.arange(W)+.5)*(c-a)/W-i0*256-.5;yy=b+(np.arange(H)+.5)*(d-b)/H-j0*256-.5;x=xx.astype(int);y=yy.astype(int)
 assert x.min()>=0 and y.min()>=0 and x.max()+1<hgt.shape[1] and y.max()+1<hgt.shape[0]
 f,g=xx-x,yy-y;row=lambda j:(1-f)*hgt[j[:,None],x]+f*hgt[j[:,None],x+1]
 z=(1-g[:,None])*row(y)+g[:,None]*row(y+1)
 # A binary modern land/water mask at 2x output resolution; do not classify land by elevation.
 nx,ny=W*4,H*4;ds=gdal.GetDriverByName('MEM').Create('',nx,ny,1,gdal.GDT_Byte)
 proj=osr.SpatialReference();proj.ImportFromEPSG(3857);ds.SetProjection(proj.ExportToWkt())
 ds.SetGeoTransform([mx(L),(mx(R)-mx(L))/nx,0,top*E,0,-(top-btm)*E/ny])
 for n,v in [('land',1),('lakes',0)]:
  u='/vsizip/'+str((S/(n+'.zip')).resolve())
  layer=gdal.VectorTranslate('',u,format='Memory',options=['-clipsrc',str(L-.05),str(B-.05),str(R+.05),str(T+.05),'-t_srs','EPSG:3857'])
  gdal.RasterizeLayer(ds,[1],layer.GetLayer(0),burn_values=[v])
 mask=ds.GetRasterBand(1).ReadAsArray()
 # WorldCover 2021: permanent water is 80. Open ocean/other no-data is 0 and falls
 # back to Natural Earth, never to "land". Neither product reconstructs ancient shores.
 gdal.SetCacheMax(96*1024*1024)
 tiles=sorted(str(p) for p in S.glob('ESA_WorldCover_10m_2021_v200_*_Map.tif'));assert len(tiles)==2
 water=gdal.Warp('',tiles,format='MEM',dstSRS='EPSG:3857',outputBounds=[mx(L),btm*E,mx(R),top*E],width=nx,height=ny,outputType=gdal.GDT_Byte,resampleAlg='near',overviewLevel='NONE',warpMemoryLimit=96,dstNodata=0).ReadAsArray()
 assert np.count_nonzero(water==80)>50000 and np.count_nonzero(water>0)>nx*ny*.4
 mask=np.where(water==0,mask,water!=80);frac=mask.reshape(H,4,W,4).mean(axis=(1,3));assert .35<frac.mean()<.85
 def stat(a,b):
  ix,iy=pix(a,b);return round(float(z[iy,ix])),float(frac[iy,ix])
 assert stat(34.95,33.70)[1]==0 and stat(35.94,33.72)[1]==1
 inland=z[frac>.99];assert inland.max()>2400 and np.percentile(inland,60)>450
 # Confidence check each pre-existing pin lies no farther than a handful of generalized coast pixels from land.
 pins=[(35.196111,33.270833),(35.645833,34.119167),(35.371944,33.560985),(35.295136,33.464227)]
 for ax,ay in pins:
  x,y=pix(ax,ay);assert np.max(frac[y-4:y+5,x-4:x+5])>0,(ax,ay)
 mpp=mx(R-L)*math.cos(math.radians(MID))/W;gy,gx=np.gradient(z,mpp,mpp);amp=1.15
 h=(1+amp*.78*gx+amp*.62*gy)/np.sqrt(1+amp**2*(gx**2+gy**2));h=np.clip((h-1)*1.6,-1.0,.8)
 e=np.clip(z/2600,0,1)
 for theme,paper,water,light in [('light',[224,212,188],[166,198,205],[53,49,42]),('dark',[67,76,71],[35,65,75],[48,46,40])]:
  land=np.array(paper)+h[:,:,None]*np.array(light)+e[:,:,None]*[12,11,9];rgb=frac[:,:,None]*land+(1-frac[:,:,None])*water
  Image.fromarray(np.uint8(np.clip(rgb,0,255))).save(D/f'phoenician-coast-{theme}.webp',quality=86,method=6)
 # Position of a range label is calculated from the publisher's polygon, not invented as a peak/site.
 u='/vsizip/'+str((S/'geography_regions_polys.zip').resolve());reg=ogr.Open(u);lay=reg.GetLayer();lay.SetAttributeFilter("name='Lebanon Mts.'");features=list(lay);assert len(features)==1
 f=features[0];assert f.GetField('FEATURECLA')=='Range/mtn' and f.GetField('NAME_RU')=='хребет Ливан'
 geom=f.GetGeometryRef();ctr=geom.Centroid();assert geom.Contains(ctr);lon,lat=ctr.GetX(),ctr.GetY();assert stat(lon,lat)[0]>500 and stat(lon,lat)[1]==1
 info=dict(reliefLabel=[round(lon,6),round(lat,6),'Хребет Ливан'],id='phoenician-coast',bounds=[L,B,R,T],mpp=mpp,water=[34.96,33.78,'Средиземное море'])
 Path(J).write_text(json.dumps(info,ensure_ascii=False,separators=(',',':'))+'\n')
 print('bounds',L,B,R,T,'ground m/px',mpp,'land fraction',round(frac.mean(),4),'terrestrial height range',round(inland.min()),round(inland.max()),'pin land fractions',[(p,stat(*p)[1]) for p in pins])
 print('WebP bytes',[(p.name,p.stat().st_size) for p in sorted(D.glob('phoenician-coast-*.webp'))])
if __name__=='__main__':run(*sys.argv[1:])
