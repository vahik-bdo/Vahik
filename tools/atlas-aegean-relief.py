#!/usr/bin/python3
"""Rebuild the four static regional rasters, offline, from verified Natural Earth archives.
Usage: tools/atlas-aegean-relief.py /path/to/source-zips /path/to/js/atlas-terrain
Needs GDAL 3, NumPy and Pillow. No external calls, arbitrary coordinates or routes.
"""
import argparse, hashlib, math, tempfile, zipfile
from pathlib import Path
from osgeo import gdal
import numpy as np
from PIL import Image

SOURCES = {
 'SR_HR': 'b2619fff2fc73c17152983c066adfaa25c4b626916b822bad2fae8bcd9be41a5',
 'ne_10m_land': 'e547d749445eaa0964aba76738090ec88f5e63c4585122170f98c67a7ea922dc',
 'ne_10m_lakes': '0803a06f9c3cb4671d89b68c48b142aad9366ba40f665245e12a913fbc61722a',
}
W,H,EARTH=780,460,6378137
FRAMES=[
 ('aegean-overview',19.7,30.7,39.1,[(25.15,38.6,False),(23.45,37.72,False),(22.1,39.25,True),(22.2,37.55,True),(28.47,38.57,True),(26.546,37.324,True)]),
 ('west-anatolia',25.4,30.6,38.31,[(26.4,38.10,False),(26.546,37.324,True),(28.47,38.57,True),(29.1075,37.835833,True)]),
]
def merc_y(lat): return EARTH*math.asinh(math.tan(math.radians(lat)))
def inv(y): return math.degrees(math.atan(math.sinh(y/EARTH)))
def run(src,out):
 gdal.UseExceptions()
 with tempfile.TemporaryDirectory() as td:
  td=Path(td)
  for n,h in SOURCES.items():
   z=src/(n+'.zip')
   if hashlib.sha256(z.read_bytes()).hexdigest()!=h: raise ValueError('Unexpected input: '+n)
   with zipfile.ZipFile(z) as archive:
    for suffix in (['.tif','.tfw','.prj'] if n=='SR_HR' else ['.shp','.shx','.dbf','.prj']):
     member=n+suffix
     with archive.open(member) as s,(td/member).open('wb') as d:
      import shutil
      shutil.copyfileobj(s,d)
  for region,L,R,MID,checks in FRAMES:
   l,r=EARTH*math.radians(L),EARTH*math.radians(R)
   d=(r-l)*H/W/2; b,t=merc_y(MID)-d,merc_y(MID)+d
   # Warp and burn on the same pixel grid as the browser's Mercator projector.
   width,height=W*2,H*2
   relief_ds=gdal.Warp('',str(td/'SR_HR.tif'),format='MEM',dstSRS='EPSG:3857',outputBounds=[l,b,r,t],width=width,height=height,resampleAlg='bilinear')
   relief=relief_ds.GetRasterBand(1).ReadAsArray().astype(float)
   mask=gdal.GetDriverByName('MEM').Create('',width,height,1,gdal.GDT_Byte)
   mask.SetProjection(relief_ds.GetProjection()); mask.SetGeoTransform(relief_ds.GetGeoTransform())
   for name,burn in [('ne_10m_land',1),('ne_10m_lakes',0)]:
    # Clip in source CRS before projecting: do not transform entire polar polygons.
    clip=[str(x) for x in (L-1,inv(b)-1,R+1,inv(t)+1)]
    v=gdal.VectorTranslate('',str(td/(name+'.shp')),format='Memory',options=['-clipsrc',*clip,'-t_srs','EPSG:3857'])
    gdal.RasterizeLayer(mask,[1],v.GetLayer(0),burn_values=[burn]); v=None
   land=mask.GetRasterBand(1).ReadAsArray().astype(bool)
   # Fail closed on output alignment with several independently identifiable bodies:
   # open Aegean and Saronic Gulf, central mainland, Peloponnese, western Anatolia.
   def pixel(lon,lat):
    return int((t-merc_y(lat))/(t-b)*height),int((EARTH*math.radians(lon)-l)/(r-l)*width)
   for lon,lat,is_land in checks:
    assert bool(land[pixel(lon,lat)])==is_land,(lon,lat)
   assert .3<land.mean()<.85
   # Color is styling only; shading is the measured Natural Earth land relief.
   # White lowlands in the source should remain paper-toned, not bright white.
   base=np.clip((relief-202.0)/53,-2,1)
   out.mkdir(exist_ok=True,parents=True)
   for theme,paper,water,ampl in [('light',(223,211,187),(171,200,206),(18,17,14)),('dark',(66,73,69),(37,67,78),(18,19,16))]:
    landcolor=np.array(paper)+base[:,:,None]*np.array(ampl)
    rgb=np.where(land[:,:,None],landcolor,np.array(water))
    im=Image.fromarray(np.clip(np.rint(rgb),0,255).astype(np.uint8)).resize((W,H),Image.Resampling.LANCZOS)
    im.save(out/(region+'-'+theme+'.webp'),quality=90,method=6)
   print(region,'mercator bounds lon/lat:',[L,inv(b),R,inv(t)],'central ground m/pixel:',(r-l)*math.cos(math.radians(MID))/W,'land fraction',round(float(land.mean()),4),'land shade P10,50,90',np.percentile(relief[land],[10,50,90]).tolist())
if __name__=='__main__':
 p=argparse.ArgumentParser(); p.add_argument('sources',type=Path); p.add_argument('out',type=Path); a=p.parse_args(); run(a.sources,a.out)
