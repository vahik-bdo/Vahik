"""Build a static regional physical coastline from Natural Earth public-domain land.
Input: ne_50m_land.geojson (see source URL and hash in atlas-sources.md).
Requires shapely. No borders, routes or geocoding inference."""
import sys,json,pathlib
from shapely.geometry import shape,box
P=pathlib.Path('js/atlas-data.js');s=P.read_text();A=json.JSONDecoder().raw_decode(s[s.index('=',s.index('window.__VAHE_ATLAS'))+1:])[0]
g=json.load(open(sys.argv[1]));pieces=[]
def ring(coords):
 pts=list(coords);return 'M'+'L'.join(f'{x:.3f},{-y:.3f}' for x,y,*_ in pts)+'Z'
def paths(p):
 if p.is_empty:return
 if p.geom_type=='Polygon':
  pieces.append(ring(p.exterior.coords))
  for r in p.interiors:pieces.append(ring(r.coords))
 elif p.geom_type in ('MultiPolygon','GeometryCollection'):
  for x in p.geoms:paths(x)
for f in g['features']:
 geom=shape(f['geometry']).intersection(box(-10,15,60,60)).simplify(.018,preserve_topology=True)
 paths(geom)
A['land']['med']=''.join(pieces)
P.write_text('/* Adapted verified subset: OpenBible.info CC BY 4.0; OSM contributors ODbL; Natural Earth public domain. See tools/atlas-sources.md. */\nwindow.__VAHE_ATLAS='+json.dumps(A,ensure_ascii=False,separators=(',',':'))+';\n')
print('med coastline',len(pieces),'rings',len(A['land']['med']),'characters')
