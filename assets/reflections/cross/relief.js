import {zones} from './zones.js';
import {camera,plateHeight} from './camera.js';
import {maskField} from './mask-field.js';
import {outlineFor,opticalZone} from './object-outlines.js';
import {paintPlate} from './plate-art.js';
import {engravedGradient,rgb} from './materials.js';
import {BASE_EDGE,PLATE_HEIGHT,STUDY_DENSITY,BORDER,studyRegion} from './plate-lod.js';
export {createRenderer,flatRenderer,outline};
'use strict';
// All distances are in the reader's 380 x 696 coordinate system, +Z toward the eye.
const outline = [[136,0],[247,0],[247,62],[309,62],[309,166],[247,166],
  [247,188],[380,188],[380,298],[246,298],[246,470],[288,482],[288,593],
  [247,582],[247,696],[136,696],[136,548],[95,537],[95,426],[136,437],
  [136,298],[0,298],[0,188],[135,188],[135,166],[71,166],[71,62],[136,62]];

function plate(scale,{left=0,top=0,width=Math.round(380*scale),height=Math.round(696*scale),readback=true}={}) {
  const sheet=document.createElement('canvas');
  sheet.width=width;sheet.height=height;
  const ctx=sheet.getContext('2d',readback?{willReadFrequently:true}:undefined);
  ctx.translate(-left,-top);
  ctx.scale(scale,scale);
  paintPlate(ctx);
  return sheet;
}

function coverage(sheet){
  const {width,height}=sheet;
  const rgba=sheet.getContext('2d').getImageData(0,0,width,height).data;
  const alpha=new Uint8Array(width*height);
  for(let i=0;i<alpha.length;i++)alpha[i]=rgba[i*4+3];
  sheet.width=0;
  return alpha;
}

// Register an idle tile job to the destination camera, even while it is
// approaching. Resize/rotation invalidates the window, not just a zone index.
export function makeFocus(canvas,{start,write,complete,clear}){
  let key='',pending=0,job=null,busy=null,worker=null,workerDisabled=false,retire=0;
  const idle='requestIdleCallback' in window;
  const later=f=>idle?window.requestIdleCallback(f,{timeout:90}):setTimeout(f,12);
  function schedule(){
    if(!job||pending||busy||((job.alpha||workerDisabled)&&!job.installable()))return;
    pending=later(run);
  }
  function failed(error){
    const failed=job;job=null;clear();
    console.warn('Cross detail kept at overview resolution',error);
    failed?.redraw(false);
  }
  function fallback(){
    worker?.terminate();worker=null;workerDisabled=true;busy=null;schedule();
  }
  function readyWorker(){
    if(workerDisabled||worker)return worker;
    if(typeof Worker==='undefined'||typeof OffscreenCanvas==='undefined'){workerDisabled=true;return null;}
    try{
      worker=new Worker(new URL('./plate-worker.js',import.meta.url),{type:'module'});
      worker.onmessage=e=>{
        const sent=busy;busy=null;
        if(!e.data?.alpha){fallback();return;}
        if(sent&&sent===job)job.alpha=e.data.alpha;
        schedule();
      };
      worker.onerror=e=>{e.preventDefault();fallback();};
      worker.onmessageerror=fallback;
    }catch{fallback();}
    return worker;
  }
  function run(){
    pending=0;
    const j=job;if(!j)return;
    try{
      const [part,slot]=j.parts[j.part],tile=part.tiles[j.tile];
      if(!j.direct&&!j.alpha&&readyWorker()){
        busy=j;worker.postMessage({density:part.density,tile});return;
      }
      // First entry can prepare one worker tile during the flight. The direct
      // detail-to-detail path retains its measured original idle schedule.
      // finish() calls focus with the same key to resume; no polling RAF.
      if(!j.installable())return;
      const alpha=j.alpha||coverage(plate(part.density,tile));
      j.alpha=null;
      if(j.tile===0)start(part,slot);
      write(j.tile,tile,alpha,slot);
      if(++j.tile===part.tiles.length){
        complete(part,slot);j.tile=0;
        if(++j.part===j.parts.length){
          canvas.dataset.detailEdge=String(Math.round(PLATE_HEIGHT*(j.region.inset?.density||j.region.density)));
          canvas.dataset.windowEdge=String(Math.round(PLATE_HEIGHT*j.region.density));
          canvas.dataset.detailSource='camera-window';
          job=null;j.redraw();return;
        }
      }
      schedule();
    }catch(error){if(busy===j){fallback();}else failed(error);}
  }
  return (index,redraw,v,w,h,dpr,installable=()=>true,direct=false)=>{
    const r=index>=0?studyRegion(v,w,h,dpr,zones[index].b):null;
    const next=r?[index,r.left,r.top,r.width,r.height,r.density].join(':'):'';
    if(key===next){schedule();return;}
    if(pending){if(idle)window.cancelIdleCallback(pending);else clearTimeout(pending);pending=0;}
    clearTimeout(retire);clear();key=next;job=null;
    delete canvas.dataset.detailEdge;delete canvas.dataset.detailSource;delete canvas.dataset.windowEdge;
    if(!r){
      if(worker)retire=setTimeout(()=>{worker?.terminate();worker=null;busy=null;},15000);
      return;
    }
    job={region:r,parts:r.inset?[[r.inset,1],[r,0]]:[[r,0]],part:0,tile:0,alpha:null,redraw,installable,direct};
    schedule();
  };
}

function mesh() {
  const points=[],indices=[];
  const vertex=(x,y,z,nx,ny,nz,kind)=>points.push(x,y,z,nx,ny,nz,kind);
  function quad(a,b,c,d){indices.push(a,b,c,c,d,a)}
  // Upper surface in horizontal strips, following the diagonal footrest.
  // Share grid lines at every junction. Fine incisions are shaded from the
  // original plate texture, so triangles only need to carry the low relief.
  const grid=(start,end,joints)=>{
    const line=[start];
    for(const stop of [...joints,end]){
      const a=line.at(-1),steps=Math.ceil((stop-a)/3);
      for(let i=1;i<=steps;i++)line.push(a+(stop-a)*i/steps);
    }
    return line;
  };
  const strip=(l,r,top,bottom,leftSkew=0,rightSkew=0)=>{
    const xs=grid(l,r,[135,136,246,247].filter(x=>x>l&&x<r));
    const ys=grid(top,bottom,[437,470,548].filter(y=>y>top&&y<bottom));
    for(const [i,row] of ys.entries()){
      for(const [j,x] of xs.entries()){
        const n=points.length/7;
        const y=row+leftSkew+(rightSkew-leftSkew)*(x-l)/(r-l);
        vertex(x,y,plateHeight(x,y),(plateHeight(x-1,y)-plateHeight(x+1,y))*.5,(plateHeight(x,y-1)-plateHeight(x,y+1))*.5,1,0);
        if(i&&j)quad(n-xs.length-1,n-xs.length,n,n-1);
      }
    }
  };
  strip(136,247,0,62);strip(71,309,62,166);strip(135,247,166,188);
  strip(0,380,188,298);strip(136,246,298,582);strip(136,247,582,696);
  strip(95,136,437,548,-11,0);
  strip(246,288,470,582,0,12);
  const normals=outline.map(([x,y],i)=>{
    const [u,v]=outline[(i+1)%outline.length],len=Math.hypot(u-x,v-y);
    return [(v-y)/len,(x-u)/len];
  });
  // Mitered rounded lip, two recessed bands, dark side wall.
  const rings=[[0,0,0],[.65,-.14,.28],[1.18,-.65,.84],[1.38,-1.15,1.38],[1.38,-2.3,1.57],
    [1.09,-2.62,2.75],[1.09,-3.2,1.57],[1.38,-3.55,.4],[1.38,-4.25,1.57],[1.65,-4.8,1.1],[1.8,-5.4,1.57],
    [1.8,-15.5,1.57],[1.5,-16.2,2.1],[.88,-16.75,2.55],[0,-16.95,3.14]];
  outline.forEach((a,i)=>{
    const j=(i+1)%outline.length,[nx,ny]=normals[i];
    rings.forEach(([ext,z,angle],k)=>{
      const n=points.length/7;
      for(const idx of [i,j]){
        const [x,y]=outline[idx],[u,v]=normals[idx===i?(i+outline.length-1)%outline.length:j];
        const m=ext/(1+u*nx+v*ny);
        vertex(x+(nx+u)*m,y+(ny+v)*m,z,nx*Math.sin(angle),ny*Math.sin(angle),Math.cos(angle),1);
      }
      if(k)quad(n-2,n-1,n+1,n);
    });
  });
  return {points:new Float32Array(points),indices:new Uint32Array(indices)};
}

const vertexShader=`#version 300 es
in vec3 pos,normal;
in float edge;
uniform float focalLength;
uniform vec2 viewport,center;
uniform mat3 axes;
uniform vec3 camera;
uniform sampler2D art;
uniform highp float biasLevel;
uniform float range;
out vec3 p,n;
out float side,depth;
void main(){
  p=pos;
  if(edge<.5){
    vec2 uv=pos.xy/vec2(380,696);
    float height=0.; // flat plate: per-vertex ink displacement made stair-stepped outlines
    // Taper displacement at the joints between the plate and the rim.
    vec2 dist=min(pos.xy,vec2(380.,696.)-pos.xy);
    if(pos.y<=62. || pos.y>=548.)dist.x=min(pos.x-136.,247.-pos.x);
    float margin=min(min(dist.x,dist.y),min(abs(pos.y-188.),abs(pos.y-298.)));
    p.z+=height*smoothstep(0.,2.,margin);
  }
  // World-space positions and normals are fixed. Project from the orbiting eye.
  vec3 eyeSpace=(p-camera)*axes;
  float w=-eyeSpace.z;
  depth=range-w;
  vec2 screen=(center-viewport*.5)*w+eyeSpace.xy*focalLength;
  gl_Position=vec4(screen*vec2(2.,-2.)/viewport,-depth*.2,w);
  n=normal;side=edge;
}`;

// Light reflected from two narrow softboxes, a black flag and a broad key.
// Keep lighting in object space so it travels over the metal as the eye moves.
// RG8 stores a linearly filterable 16-bit distance. A single R8 channel
// terraced the normal of the glass when a wide detail filled the screen.
const sampleSDF=`float glassSDF(sampler2D field,vec2 q){
  return dot(textureLod(field,q,0.).rg,vec2(256.,1.)/257.)-.5;
}`;
const fragmentShader=`#version 300 es
precision highp float;
uniform sampler2D art,grain,selection;
uniform highp sampler2DArray studyArt,insetArt;
uniform vec4 studyRect,insetRect;
uniform float studyDensity;
uniform vec3 studyGrid,insetGrid;
uniform highp float biasLevel;
uniform vec4 bounds;
uniform bool previewOutline;
uniform float accent,hover,phase,roughness,daylight;
uniform vec3 finish,edgeTint,faceCut,faceGlint,glassTint,faceInk[3];
uniform vec2 aim;
uniform vec3 camera;
uniform float detail,light,scale,exposure;
in vec3 p,n;
in float side,depth;
out vec4 color;
float ink(vec2 uv,float lod){return textureLod(art,uv,lod+biasLevel).r;}
float bell(float v){return exp(-v*v);}
float contourBand(float d,float center,float width,float aa){return 1.-smoothstep(max(0.,width-aa*.55),width+aa*.55,abs(d-center));}
${sampleSDF}
float distanceToGlass(vec2 q){
  float d=glassSDF(selection,q)*min(bounds.z,bounds.w);
  return d+length(max(abs(q-.5)-.5,0.)*bounds.zw);
}
// Camera-registered coverage. The optional smaller inner window never
// sacrifices the selected detail's 8K density to pay for its surroundings.
float windowMark(highp sampler2DArray sheet,vec4 rect,vec3 grid,float density,
                 float prior,vec2 pos,float footprint){
 if(rect.z<=0.)return prior;
 vec2 local=pos*density-rect.xy;
 vec2 margin=min(local,rect.zw-local);
 float blend=smoothstep(0.,4.,min(margin.x,margin.y));
 if(blend<=0.)return prior;
 vec2 cell=floor(local/grid.xy);
 vec2 q=(local-cell*grid.xy+${BORDER.toFixed(1)})/(grid.xy+${(BORDER*2).toFixed(1)});
 // Coverage is already antialiased: filter at the physical footprint.
 float level=clamp(log2(max(.0001,density*footprint))-.30,0.,3.);
 return mix(prior,textureLod(sheet,vec3(q,cell.x+cell.y*grid.z),level).r,blend);
}
float plateMark(vec2 pos,float lod,float footprint){
 float mark=ink(pos/vec2(380.,696.),max(lod-1.25,0.)); // sample the overview a mip level finer: crisp strokes while the 8K tile is still loading
 if(detail>0. && side<.5){
   mark=windowMark(studyArt,studyRect,studyGrid,studyDensity,mark,pos,footprint);
   mark=windowMark(insetArt,insetRect,insetGrid,${STUDY_DENSITY.toFixed(8)},mark,pos,footprint);
 }
 return mark;
}
void main(){
 vec2 uv=p.xy/vec2(380,696);
 vec2 delta=p.xy-aim;
 float dist=length(delta)*scale;
 // Filter engraved strokes at the screen footprint, including tilted surfaces.
 float footprint=max(length(dFdx(p.xy)),length(dFdy(p.xy)));
 float lod=max(log2(5.88*footprint)+.28,.62);
 float macro=smoothstep(1.1,3.8,scale);
 vec2 surf=side>.5?vec2(p.x+p.y,p.z):p.xy;
 vec3 fine=texture(grain,surf/31.).rgb-.5;
 vec3 casting=texture(grain,surf/113.).rgb-.5;
 vec3 worn=texture(grain,surf/320.).rgb-.5;
 vec2 irregular=fine.xy*.09+casting.xy*.12+worn.xy*.085;
 float selected=max(accent,hover),sd=1e4,inside=0.,lip=0.;
 vec2 local=(p.xy-bounds.xy)/bounds.zw,bevelN=vec2(0.);
 float px=1./scale;
 vec2 samplePos=p.xy;
 if(selected>0. && side<.5){
   sd=distanceToGlass(local);
   inside=1.-smoothstep(-.52*footprint,.52*footprint,sd);
   if(inside>0. && (!previewOutline || sd>-2.65*px)){
     vec2 stepUV=max(vec2(.22, .22)/bounds.zw,.8/vec2(textureSize(selection,0)));
     vec2 normal=vec2(distanceToGlass(local+vec2(stepUV.x,0.))-distanceToGlass(local-vec2(stepUV.x,0.)),
                      distanceToGlass(local+vec2(0.,stepUV.y))-distanceToGlass(local-vec2(0.,stepUV.y)))/(2.*stepUV*bounds.zw);
     bevelN=normal/max(length(normal),.0001);
     lip=exp(min(sd/px,0.)*.43);
     // Sample the actual graver's cut through the sloped lip; this is not
     // a coloured selection stroke. The centre remains optically clear.
     samplePos-=selected*inside*(bevelN*(.48+1.25*lip)+vec2(-.27,.19))*px*(previewOutline?lip*.65:1.);
   }
 }
 float mark=plateMark(samplePos,lod,footprint);
 float groove=ink(uv,max(1.3,lod));
 float broad=ink(uv,max(2.1,lod+.3));
 vec2 dx=vec2(.34/380.,0.),dy=vec2(0.,.34/696.);
 float l=max(.9,lod);
 vec2 slope=vec2(ink(uv-dx,l)-ink(uv+dx,l),ink(uv-dy,l)-ink(uv+dy,l));
 vec2 roll=vec2(ink(uv-dx*3.,3.)-ink(uv+dx*3.,3.),ink(uv-dy*3.,3.)-ink(uv+dy*3.,3.));
 // Resolve the narrow bevel from the same coverage as the visible engraving,
 // including the settled tile, rather than just its softer overview mip.
 vec2 pxX=dFdx(p.xy),pxY=dFdy(p.xy);
 float mx=dFdx(mark),my=dFdy(mark),det=pxX.x*pxY.y-pxX.y*pxY.x;
 if(abs(det)>.000001){
   vec2 cutSlope=vec2(mx*pxY.y-my*pxX.y,my*pxX.x-mx*pxY.x)/det;
   slope-=macro*.115*clamp(cutSlope,-2.2,2.2);
 }
 vec3 N=normalize(n);
 if(side<.5) N=normalize(vec3(n.xy+slope*mix(.42,1.02,macro)+roll*.04+irregular*(.32+.6*macro)*(1.-.8*clamp(4.*mark*(1.-mark),0.,1.)),1.));
 else N=normalize(N+vec3(irregular,fine.z*.08));
 vec3 V=normalize(camera-p);
 vec3 L=normalize(vec3(-.72+.36*light,-.8,.46));
 vec3 R=reflect(-V,N);
 float diff=max(0.,dot(N,L));
 float across=R.x*.89+R.y*.43+delta.x*.003+delta.y*.0012-light*.72;
 float soft=bell((across+.28)*2.4);
 float strip=(bell((across+.55)*9./roughness)+bell((across-.73)*11./roughness))/roughness;
 float edge=bell((R.y+.68)*6.)*bell((R.x+.09)*1.6);
 float key=bell((R.x+light*.6-.22)*2.5)*bell((R.y-.54)*3.);
 float rim=pow(1.-clamp(dot(N,V),0.,1.),4.);
 float grainVar=clamp(1.+fine.z*.27+casting.z*.28+worn.z*.23,.4,1.5);
 float reflection=(.19*soft+(.19+.81*macro)*(.62*strip+.87*edge)+.32*key)*grainVar;
 float falloff=bell((delta.x*.95+delta.y*.52)*scale*.005+light*1.9+.54);
 float reflectedWindow=.05+.95*falloff;
 float glint=bell((delta.x+.38*delta.y)*scale*.009+light*6.-1.7)*smoothstep(.01,.31,light);
 float shadow=clamp(1.+(mark-groove)*.2+(mark-broad)*.12,.6,1.);
 float pearl=smoothstep(.38,.95,abs(R.x+.21*R.y));
 vec3 metal=mix(finish,edgeTint,pearl);
 metal*=1.+.15*(mark-broad);
 float raised=smoothstep(.1,.9,mark)*.94+.06*clamp(groove,0.,1.)*mark;
 // Recesses share the metal hue but have a broader, quieter reflection.
 vec3 satin=mix(finish,edgeTint,.3);
 vec3 alloy=mix(satin*.24,metal,raised);
 float spill=bell((delta.x*.65+delta.y*.75)*.0045-light*1.2);
 vec3 radiance=alloy*(.028+.21*diff+.055*spill+reflection*reflectedWindow)*grainVar;
 radiance+=mix(vec3(.013,.014,.016),metal*.38,raised)*(reflection*reflectedWindow+rim);

 float cone=mix(.68+.32*spill,.17+.83*bell(dist*.0026),detail);
 float illumination=exposure*cone*(1.-.64*detail*smoothstep(11.,65.,abs(depth)));
 radiance*=illumination*shadow*(.29+.61*reflectedWindow+.48*(1.-detail));
 radiance+=alloy*grainVar*glint*(.12+.32*diff+.48*strip)*shadow*exposure;
 // Diffuse fill keeps the relief visible even on the unlit side.
 float fill=mix(.056,.126,daylight)*(.84+.32*spill+.08*worn.x);
 float cavity=1.-.3*max(broad-mark,0.);
 radiance+=satin*fill*mix(1.,2.45,raised)*cavity*(1.+fine.z*.12);
 // A satin cut edge with two polished bevels. Never sample engraving
 // brightness for the side wall, or letters appear to bleed onto it.
 if(side>.5){
   float bevel=bell((p.z+1.1)*1.42)+.65*bell((p.z+15.9)*1.65);
   float line=bell((p.z+5.)*2.1);
   float wall=.048+.094*daylight+.12*diff+.095*soft+.035*rim;
   radiance=satin*grainVar*(wall+.31*bevel+.17*line+.18*strip)*(.63+.37*cone);
 }
 // The original optical treatment stays intact on all untraced details.
 if(selected>0. && side<.5 && !previewOutline){
   float halo=inside*smoothstep(.06,.68,mark);
   radiance+=hover*inside*mix(edgeTint,vec3(1.),.4)*(.008+.19*raised);
   float beam=bell((local.x+.26*local.y+ .28-1.82*phase)*4.);
   radiance*=mix(1.,.69+halo*.54,accent);
   radiance+=accent*mix(edgeTint,vec3(1.),.34)*(.011*halo+raised*inside*(mix(.19,.036,smoothstep(24.,63.,min(bounds.z,bounds.w)))+.22*beam)+.055*beam*halo);
 }
 // Filmic shoulder. Keep fine engraved highlights below white.
 radiance=(radiance*(2.51*radiance+.03))/(radiance*(2.43*radiance+.59)+.14);
 vec3 lighted=pow(clamp(radiance,0.,1.),vec3(.4545));
 if(side<.5){
   // Coverage from the engraving is the contrast source, not the room light.
   // Match the reader face at camera start; add relief without washing strokes out.
   vec2 lightAxis=vec2(${engravedGradient.x.toFixed(1)},${engravedGradient.y.toFixed(1)});
   float gradient=clamp(dot(p.xy,lightAxis)/dot(lightAxis,lightAxis),0.,1.);
   float middle=${engravedGradient.mid};
   vec3 etched=gradient<middle ? mix(faceInk[0],faceInk[1],gradient/middle)
                            : mix(faceInk[1],faceInk[2],(gradient-middle)/(1.-middle));
   vec3 inked=mix(faceCut,etched,mark);
   lighted=mix(inked,lighted,.08+.26*smoothstep(.04,.9,detail));
   if(inside>0. && !previewOutline){
     // Directional Fresnel catches and a dim return on the far bevel, as
     // in the flying lens. No pair of opaque dark/white contour strokes.
     float keySide=pow(max(0.,dot(bevelN,vec2(-.57,-.8216))),2.6);
     float bounce=pow(max(0.,dot(bevelN,vec2(.72,.694))),3.);
     float sheen=clamp(.84-.51*local.x-.38*local.y,0.,1.);
     vec3 glassLight=mix(glassTint,faceGlint,.66);
     float fresh=selected*inside;
     lighted=mix(lighted,glassLight,fresh*(.035+.082*sheen+.038*lip));
     lighted*=1.-fresh*lip*(.12-.08*keySide);
     float crest=exp(-abs(sd/px+.78)*.88);
     lighted+=fresh*glassLight*(crest*(.038+.46*keySide+.24*bounce)+.09*lip*keySide);
   }
   // Reuse the existing distance field. No new texture sample or render pass.
   if(previewOutline && selected>0. && abs(sd)<4.0*px){
     float d=sd/px,aa=clamp(footprint/px*.62,.31,.71);

     float cut=contourBand(d,1.05,1.64,aa);
     float facet=contourBand(d,-.64,1.07,aa);
     float edge=contourBand(d,.66,.52,aa);
     float direction=clamp(.61-.34*local.x-.27*local.y,0.,1.);
     // The same reflected beam follows the existing camera/lens phase.
     // Once phase settles, the separate masked beam can move without this pass.
     float sweep=bell((local.x+.26*local.y+.31-1.78*phase)*5.2)
       *smoothstep(.025,.18,phase)*(1.-smoothstep(.79,1.,phase));
     vec3 spec=mix(vec3(.66,.73,.80),vec3(.98,.99,1.),min(1.,direction+sweep*.48));
     lighted=mix(lighted,vec3(.10,.12,.16),selected*cut*.57);
     lighted=mix(lighted,vec3(.73,.84,.97),selected*facet*(.12+.35*direction+.13*sweep));
     lighted=mix(lighted,spec,selected*edge*(.69+.23*direction+.09*sweep));
   }
 }
 color=vec4(lighted,1.);
}`;

const screenVS=`#version 300 es
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`;
const screenFS=`#version 300 es
precision highp float;
uniform sampler2D film,mask;
uniform vec3 room,haze,edgeTint,glassBase;
uniform vec2 viewport,focusPoint,focusSlope;
uniform float detail,density,amount,morph,daylight,resolved;
uniform vec4 card;
in vec2 uv;
out vec4 color;

${sampleSDF}
vec3 background(vec2 q){
  vec2 v=q-vec2(.48-.17*detail,.6);
  float light=exp(-dot(v*vec2(2.85,2.25),v*vec2(2.85,2.25)));
  float beam=exp(-pow(abs(q.x-.32*q.y-.16)*5.,2.))*q.y;
  return room+haze*(light+.45*beam)*(1.-.45*detail);
}
vec3 sampleScene(vec2 q,float level){
  vec4 layer=textureLod(film,q,level);
  return layer.rgb+(1.-layer.a)*background(q);
}
float lensDistance(vec2 pt){
  vec2 halfSize=card.zw*.5;
  float radius=min(34.,min(halfSize.x,halfSize.y));
  vec2 delta=abs(pt)-halfSize+radius;
  float rounded=length(max(delta,0.))+min(max(delta.x,delta.y),0.)-radius;
  if(morph>=.24)return rounded;
  vec2 sampleAt=pt/card.zw+.5;
  float contour=glassSDF(mask,sampleAt)*min(card.z,card.w);
  contour+=length(max(abs(pt)-halfSize,0.));
  return mix(contour,rounded,smoothstep(.0,.24,morph));
}
void main(){
  vec4 layer=textureLod(film,uv,0.);
  vec4 edge=textureLod(film,uv,1.);
  // Retain a light silhouette AA pass, not a coarse mip across the settled rim.
  layer=mix(layer,edge,min(1.,abs(edge.a-layer.a)*8.)*mix(.52,.19,resolved));

  // Ease out of focus with the camera angle and keep a generous sharp area
  // around the selected engraving. Filter the original pixels without
  // dropping to a coarser mip level, which creates blocky strokes.
  vec2 offset=(uv-focusPoint)*viewport;
  float focusDistance=abs(dot(offset,focusSlope))+.14*length(offset);
  float frameSize=min(viewport.x,viewport.y);
  // Keep the cinematic falloff during travel and the optical blur in the card.
  // It must not refilter the engraving once the camera window is resolved.
  float defocus=0.; // no depth-of-field blur: the engraving stays sharp throughout the flight
  if(defocus>.01){
    vec2 stepUV=(2.7*defocus)/viewport;
    vec4 surround=textureLod(film,uv+stepUV,0.)
      +textureLod(film,uv-stepUV,0.)
      +textureLod(film,uv+vec2(stepUV.x,-stepUV.y),0.)
      +textureLod(film,uv+vec2(-stepUV.x,stepUV.y),0.);
    layer=mix(layer,surround*.25,.62*defocus);
  }
  vec3 pixel=layer.rgb;
  float alpha=layer.a;
  if(amount>0.){
    vec2 pt=vec2(uv.x,1.-uv.y)*viewport-card.xy;
    float sd=lensDistance(pt);
    float aa=clamp(.65*fwidth(sd),.45/density,1.25);
    float opacity=1.-smoothstep(-aa,aa,sd);
    float shade=.22*amount*smoothstep(0.,.4,morph)*exp(-max(sd,0.)*.044);
    pixel*=1.-shade;
    alpha+=shade*(1.-alpha);
    vec2 gradient=vec2(dFdx(sd),-dFdy(sd));
    if(sd<aa){
      vec2 norm=normalize(gradient+vec2(.00001));
      float lip=exp(min(0.,sd)*.16);
      float frost=smoothstep(.09,.92,morph);
      vec2 shift=norm*(3.+frost*18.)*lip+pt*.055;
      vec2 sampleAt=uv-shift*vec2(1.,-1.)/viewport;
      float blur=mix(.7,log2(21.*density),frost)*(1.-.58*lip);
      vec3 refracted=sampleScene(sampleAt,blur);
      float sheen=clamp(.5-pt.y/card.w-.6*pt.x/card.z,0.,1.);
      vec3 tint=edgeTint*(.13+.135*sheen);
      vec3 glass=mix(refracted,tint,.19+(.49+.16*room.r)*frost);
      glass+=vec3(.68,.81,1.)*(.105*(1.-frost)+.045*lip);
      float reflection=pow(abs(dot(norm,vec2(.57,.8216))),4.);
      float spec=exp(-abs(sd+1.)*1.08)*(.115+.35*reflection)+lip*reflection*.105;
      glass+=spec*vec3(.91,.955,1.)*mix(.32,1.,smoothstep(.02,.48,morph));
      glass+=frost*.056*vec3(.72,.84,1.)*exp(-length((pt/card.zw-vec2(.28,.55))*vec2(5.,13.)));
      vec3 frostedPaper=mix(refracted,glassBase,.86)+vec3(spec*.18);
      glass=mix(glass,frostedPaper,daylight*frost);
      float coverage=opacity*amount;
      pixel=mix(pixel,glass,coverage);
      alpha=mix(alpha,1.,coverage);
    }
  }
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  color=vec4(pixel+(grain-.5)*.008*alpha,alpha);
}`;

// Signed distance to the actual engraving contour, in units of its shorter side.
// Use extra samples along long inscriptions and narrow vertical details.
const masks=new Map();
function makeMask(zone){
  if(!masks.has(zone))masks.set(zone,maskField(opticalZone(zone,zones.indexOf(zone)),document.createElement('canvas')));
  return masks.get(zone);
}
let maskWorker=null,maskBusy=-1,maskNext=-1,maskTimer=0,noMaskWorker=false;
function warmMask(index){
  if(index<0||masks.has(zones[index])||noMaskWorker||typeof Worker==='undefined'||typeof OffscreenCanvas==='undefined')return;
  clearTimeout(maskTimer);
  if(maskBusy===index)return;
  // Prepare the contour the person is actually approaching, not twenty
  // speculative jobs competing with the reader or camera on small CPUs.
  maskNext=index;
  function stop(){maskWorker?.terminate();maskWorker=null;maskBusy=-1;}
  function pump(){
    if(maskBusy>=0)return;
    if(maskNext<0){maskTimer=setTimeout(stop,12000);return;}
    const id=maskNext;maskNext=-1;
    if(masks.has(zones[id])){pump();return;}
    const {b,p,precise}=opticalZone(zones[id],id);maskBusy=id;maskWorker.postMessage({id,b,p,precise});
  }
  function fail(){stop();noMaskWorker=true;maskNext=-1;}
  try{
    if(!maskWorker){
      maskWorker=new Worker(new URL('./mask-worker.js',import.meta.url),{type:'module'});
      maskWorker.onmessage=({data:{id,cols,rows,data,error}})=>{
        if(error){fail();return;}
        if(!masks.has(zones[id]))masks.set(zones[id],{cols,rows,data});
        maskBusy=-1;pump();
      };
      maskWorker.onerror=e=>{e.preventDefault();fail();};maskWorker.onmessageerror=fail;
    }
    pump();
  }catch{fail();} // Synchronous maskField is always available for first touch/CSP.
}
// A repeatable, seamless field for brushed metal, tiny pits and worn highlights.
function metalGrain(){
  let seed=432;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const size=512,field=new Float32Array(size*size);
  const at=(x,y)=>(x&511)+((y&511)<<9);
  for(let i=0;i<field.length;i++)field[i]=(random()+random()-1)*.29;
  for(let i=0;i<4700;i++){
    const x=random()*size,y=random()*size,length=4+random()**4*110;
    const angle=i%4?random()*.22-.11:random()*Math.PI;
    const strength=random()*.22-.14;
    for(let j=0;j<length;j++)
      field[at(x+j*Math.cos(angle),y+j*Math.sin(angle))]+=strength*Math.sin(Math.PI*j/length);
  }
  const bytes=new Uint8ClampedArray(field.length*4);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=at(x,y);
    bytes[i*4]=128+260*(field[at(x-1,y)]-field[at(x+1,y)]);
    bytes[i*4+1]=128+260*(field[at(x,y-1)]-field[at(x,y+1)]);
    bytes[i*4+2]=128+320*field[i];
    bytes[i*4+3]=255;
  }
  return new Uint8Array(bytes.buffer);
}
function createRenderer(canvas){
  const gl=canvas.getContext('webgl2',{antialias:false,alpha:true,premultipliedAlpha:true});
  if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<BASE_EDGE)return flatRenderer(canvas);
  // A software context has orders of magnitude less fill rate. Keep the
  // full-quality rest frame, and only limit pixels during travel.
  const info=gl.getExtension('WEBGL_debug_renderer_info');
  const software=info&&/swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  function link(vs,fs){
    const program=gl.createProgram();
    for(const [type,code] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,code);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
    return program;
  }
  const program=link(vertexShader,fragmentShader),lens=link(screenVS,screenFS);
  gl.useProgram(program);
  const {points,indices}=mesh();
  function upload(target,data){
    gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,data,gl.STATIC_DRAW);
  }
  upload(gl.ARRAY_BUFFER,points);upload(gl.ELEMENT_ARRAY_BUFFER,indices);
  for(const [name,count,offset] of [['pos',3,0],['normal',3,3],['edge',1,6]]){
    const id=gl.getAttribLocation(program,name);
    gl.vertexAttribPointer(id,count,gl.FLOAT,false,28,offset*4);gl.enableVertexAttribArray(id);
  }
  const tex=gl.TEXTURE_2D;
  function texture(unit,repeat=false){
    gl.activeTexture(gl.TEXTURE0+unit);
    const handle=gl.createTexture();
    gl.bindTexture(tex,handle);
    gl.texParameteri(tex,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    if(!repeat)for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(tex,key,gl.CLAMP_TO_EDGE);
    return handle;
  }
  texture(0);
  // The small overview already supersamples the reader's displayed cross.
  // Only the inspected area ever needs an 8K-density plate, including on touch.
  const rows=BASE_EDGE,cols=Math.round(380*rows/696);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
  gl.texImage2D(tex,0,gl.R8,cols,rows,0,gl.RED,gl.UNSIGNED_BYTE,null);
  for(let top=0;top<rows;top+=512){
    const sheet=plate(rows/696,{top,width:cols,height:512});
    gl.texSubImage2D(tex,0,0,top,cols,512,gl.RED,gl.UNSIGNED_BYTE,coverage(sheet));
  }
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
  gl.uniform1f(gl.getUniformLocation(program,'biasLevel'),Math.log2(rows/4096));
  gl.uniform1i(gl.getUniformLocation(program,'selection'),3);
  gl.generateMipmap(tex);
  texture(1,true);
  gl.texImage2D(tex,0,gl.RGBA,512,512,0,gl.RGBA,gl.UNSIGNED_BYTE,metalGrain());
  gl.generateMipmap(tex);
  gl.uniform1i(gl.getUniformLocation(program,'grain'),1);
  texture(3);
  gl.texParameteri(tex,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texImage2D(tex,0,gl.RG8,1,1,0,gl.RG,gl.UNSIGNED_BYTE,new Uint8Array([255,255]));
  let maskIndex=-1;
  const film=texture(2);
  const fbo=gl.createFramebuffer(),depth=gl.createRenderbuffer();
  gl.bindRenderbuffer(gl.RENDERBUFFER,depth);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,tex,film,0);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
  const array=gl.TEXTURE_2D_ARRAY;
  function bindArray(handle,slot){gl.activeTexture(gl.TEXTURE4+slot);gl.bindTexture(array,handle);}
  function newArray(w,h,layers,slot){
    const handle=gl.createTexture();
    bindArray(handle,slot);
    gl.texParameteri(array,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(array,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(array,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(array,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    // The camera window samples levels 0…3 only.
    gl.texParameteri(array,gl.TEXTURE_MAX_LEVEL,Math.min(3,Math.floor(Math.log2(Math.max(w,h)))));
    gl.texImage3D(array,0,gl.R8,w,h,layers,0,gl.RED,gl.UNSIGNED_BYTE,null);
    gl.activeTexture(gl.TEXTURE2);
    return handle;
  }
  // Bind both samplers even when an inset isn't needed.
  const blank=newArray(1,1,1,0);
  bindArray(blank,1);gl.activeTexture(gl.TEXTURE2);
  const targets=[blank,blank],active=[null,null];
  gl.uniform1i(gl.getUniformLocation(program,'studyArt'),4);
  gl.uniform1i(gl.getUniformLocation(program,'insetArt'),5);
  const focus=makeFocus(canvas,{
    clear(){
      for(let slot=0;slot<2;slot++){
        active[slot]=null;
        if(targets[slot]!==blank){
          gl.deleteTexture(targets[slot]);targets[slot]=blank;bindArray(blank,slot);
        }
      }
      gl.activeTexture(gl.TEXTURE2);
    },
    start(r,slot){const t=r.tiles[0];targets[slot]=newArray(t.width,t.height,r.tiles.length,slot);},
    write(i,t,alpha,slot){
      bindArray(targets[slot],slot);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
      gl.texSubImage3D(array,0,0,0,i,t.width,t.height,1,gl.RED,gl.UNSIGNED_BYTE,alpha);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
      gl.activeTexture(gl.TEXTURE2);
    },
    complete(r,slot){
      bindArray(targets[slot],slot);
      gl.generateMipmap(array);
      gl.texParameteri(array,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.activeTexture(gl.TEXTURE2);
      if(gl.getError()!==gl.NO_ERROR)throw new Error('Study texture allocation failed');
      active[slot]=r;
    }
  });
  let lastW=0,lastH=0,painted;
  const loc={},post={};
  for(const name of ['daylight','finish','edgeTint','roughness','faceCut','faceGlint','glassTint','faceInk[0]','bounds','previewOutline','accent','hover','phase','focalLength','aim','viewport','camera','axes','center','range','detail','light','scale','exposure','studyRect','studyGrid','studyDensity','insetRect','insetGrid'])loc[name]=gl.getUniformLocation(program,name);
  for(const name of ['room','haze','edgeTint','glassBase','daylight','film','density','viewport','focusPoint','focusSlope','detail','resolved','amount','card','mask','morph'])post[name]=gl.getUniformLocation(lens,name);
  canvas.dataset.render='3d';canvas.dataset.baseEdge=String(rows);
  const draw=(v,w,h,lensState,material,settled)=>{
    const W=canvas.width,H=canvas.height;
    const overview=v.detail===0 && lensState.amount===0;
    gl.bindFramebuffer(gl.FRAMEBUFFER,overview?null:fbo);
    if(!overview&&(W!==lastW||H!==lastH)){
      // The optical card needs at most log2(21 * density) and the rim
      // needs level 1. Never allocate/regenerate the unused mip tail.
      gl.texParameteri(tex,gl.TEXTURE_MAX_LEVEL,Math.min(Math.floor(Math.log2(Math.max(W,H))),
        Math.max(1,Math.ceil(Math.log2(21*W/w)))));
      gl.texImage2D(tex,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,W,H);
      lastW=W;lastH=H;
    }
    const {index,amount,morph,cx,cy,width,height}=lensState;
    if((amount>0&&morph<1||v.accent>0||v.hover>0)&&index!==maskIndex){
      gl.activeTexture(gl.TEXTURE3);
      const {cols,rows,data}=makeMask(zones[index]);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
      gl.texImage2D(tex,0,gl.RG8,cols,rows,0,gl.RG,gl.UNSIGNED_BYTE,data);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
      gl.activeTexture(gl.TEXTURE2);
      maskIndex=index;
    }
    gl.useProgram(program);
    for(let slot=0;slot<2;slot++){
      const region=active[slot],rect=slot?loc.insetRect:loc.studyRect;
      if(!region){gl.uniform4f(rect,0,0,0,0);continue;}
      const {left,top,width,height,stepX,stepY,cols,density}=region;
      gl.uniform4f(rect,left,top,width,height);
      gl.uniform3f(slot?loc.insetGrid:loc.studyGrid,stepX,stepY,cols);
      if(!slot)gl.uniform1f(loc.studyDensity,density);
    }
    if(painted!==material){
      const {cut,ink,glint,finish,edgeTint,roughness}=material.metal;
      gl.uniform1f(loc.daylight,material.daylight?1:0);
      gl.uniform3fv(loc.finish,finish);
      gl.uniform3fv(loc.edgeTint,edgeTint);
      gl.uniform1f(loc.roughness,roughness);
      gl.uniform3fv(loc.faceCut,cut);
      gl.uniform3fv(loc.faceGlint,glint);
      gl.uniform3fv(loc.glassTint,material.edgeTint);
      gl.uniform3fv(loc['faceInk[0]'],ink.flat());
      painted=material;
    }
    gl.uniform4fv(loc.bounds,zones[index].b);
    gl.uniform1i(loc.previewOutline,Number(!!outlineFor(index)));
    gl.uniform1f(loc.accent,v.accent);
    gl.uniform1f(loc.hover,v.hover);
    gl.uniform1f(loc.phase,v.phase);
    gl.enable(gl.DEPTH_TEST);
    gl.viewport(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(loc.focalLength,v.f);
    gl.uniform2f(loc.aim,v.x,v.y);gl.uniform2f(loc.viewport,w,h);
    const {eye,axes}=camera(v);
    gl.uniform3fv(loc.camera,eye);
    gl.uniformMatrix3fv(loc.axes,false,axes);
    gl.uniform2f(loc.center,v.cx,v.cy);
    gl.uniform1f(loc.range,v.f/v.scale);
    for(const key of ['detail','light','scale','exposure'])gl.uniform1f(loc[key],v[key]);
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_INT,0);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.DEPTH_TEST);
    if(overview)return;
    gl.generateMipmap(tex);
    gl.useProgram(lens);
    gl.uniform3fv(post.room,material.room);
    gl.uniform3fv(post.haze,material.haze);
    gl.uniform3fv(post.edgeTint,material.edgeTint);
    gl.uniform3fv(post.glassBase,material.glass);
    gl.uniform1f(post.daylight,material.daylight?1:0);
    gl.uniform1i(post.film,2);gl.uniform1i(post.mask,3);
    gl.uniform1f(post.amount,amount);
    gl.uniform1f(post.morph,morph);
    gl.uniform4f(post.card,cx,cy,width,height);
    gl.uniform1f(post.density,W/w);
    gl.uniform2f(post.viewport,w,h);
    gl.uniform1f(post.detail,v.detail);
    gl.uniform1f(post.resolved,settled&&active[0]?1:0);
    gl.uniform2f(post.focusPoint,v.cx/w,1-v.cy/h);
    gl.uniform2f(post.focusSlope,axes[2]/axes[8],-axes[5]/axes[8]);
    gl.drawArrays(gl.TRIANGLES,0,3);
  };
  draw.warm=warmMask;draw.software=software;
  draw.maxSide=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),
    ...gl.getParameter(gl.MAX_VIEWPORT_DIMS));
  draw.focus=focus;
  return draw;
}
// A separate, lightweight reader for browsers without hardware acceleration.
function flatRenderer(canvas){
  if(!canvas.getContext('2d')){
    const copy=canvas.cloneNode();canvas.replaceWith(copy);canvas=copy;
  }
  const baseScale=4; // Keep the existing Canvas2D overview's coverage and downsampling.
  canvas.dataset.render='2d';canvas.dataset.baseEdge=String(baseScale*696);
  const ctx=canvas.getContext('2d'),sheet=plate(baseScale,{readback:false});
  const shape=new Path2D();
  outline.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
  let painted,focusIndex=-1,nativeLayer=null,failedIndex=-1;
  function releaseLayer(){
    if(nativeLayer){nativeLayer.image.width=0;nativeLayer=null;}
    delete canvas.dataset.detailSource;
  }
  function focus(index){
    if(index===focusIndex)return;
    releaseLayer();focusIndex=index;failedIndex=-1;
  }
  function colorInk(ink,material){
    const {x,y,mid}=engravedGradient;
    const gradient=ink.createLinearGradient(0,0,x,y);
    material.metal.ink.forEach((c,i)=>gradient.addColorStop([0,mid,1][i],rgb(c)));
    ink.globalCompositeOperation='source-in';ink.fillStyle=gradient;ink.fillRect(-1,-1,382,698);
  }
  function tint(surface,scale,material){
    const ink=surface.getContext('2d');
    ink.save();ink.setTransform(scale,0,0,scale,0,0);colorInk(ink,material);ink.restore();
  }
  // For this affine renderer, draw the actual vector operations directly
  // on the destination pixel grid. No enlarged bitmap, even for adjacent
  // engraving outside the selected contour. Negative cuts need their own
  // transparent layer; its dimensions never exceed the visible frame + gutter.
  function resolveFront(material,density){
    const m=ctx.getTransform(),W=canvas.width,H=canvas.height;
    const key=[m.a,m.b,m.c,m.d,m.e,m.f,W,H].join(':');
    if(nativeLayer?.key===key&&nativeLayer.material===material)return;
    releaseLayer();
    if(focusIndex<0||failedIndex===focusIndex)return;
    try{
      const pad=Math.ceil(2*density)+2;
      const xs=outline.map(([x,y])=>m.a*x+m.c*y+m.e),ys=outline.map(([x,y])=>m.b*x+m.d*y+m.f);
      const left=Math.max(-pad,Math.floor(Math.min(...xs))-pad),right=Math.min(W+pad,Math.ceil(Math.max(...xs))+pad);
      const top=Math.max(-pad,Math.floor(Math.min(...ys))-pad),bottom=Math.min(H+pad,Math.ceil(Math.max(...ys))+pad);
      if(left>=right||top>=bottom)return;
      const image=document.createElement('canvas');
      image.width=right-left;image.height=bottom-top;
      const ink=image.getContext('2d');
      ink.setTransform(m.a,m.b,m.c,m.d,m.e-left,m.f-top);
      paintPlate(ink);colorInk(ink,material);
      nativeLayer={key,material,image,left,top,e:m.e,f:m.f};
      canvas.dataset.detailSource='vector';
    }catch(error){
      failedIndex=focusIndex;
      console.warn('Cross detail kept at overview resolution',error);
    }
  }
  function front(){
    if(!nativeLayer){ctx.drawImage(sheet,0,0,380,696);return;}
    // Only the refraction pass translates the same affine plane. The main
    // plate is a pixel-exact blit; the existing glass clip/bend stays intact.
    const {image,left,top,e,f}=nativeLayer,m=ctx.getTransform();
    ctx.save();ctx.setTransform(1,0,0,1,m.e-e,m.f-f);
    ctx.drawImage(image,left,top);ctx.restore();
  }
  const regions=zones.map((zone,i)=>new Path2D(outlineFor(i)||zone.p));
  // The fallback shares the same optical cues: a displaced view of the
  // engraving, a clear centre and a directional return on the bevel.
  function glassOnPlate(v,idx,strength,material){
    const path=regions[idx],[x,y,w,h]=zones[idx].b,px=1/v.scale;
    if(outlineFor(idx)){
      ctx.save();ctx.clip(shape);ctx.lineJoin='round';ctx.lineCap='round';
      const paint=(width,color,alpha)=>{ctx.lineWidth=width*px;ctx.strokeStyle=color;ctx.globalAlpha=strength*alpha;ctx.stroke(path)};
    const bevel=ctx.createLinearGradient(x,y,x+w,y+h);
    bevel.addColorStop(0,'#bbc9db');bevel.addColorStop(.13+.73*v.phase,'#f4f9ff');bevel.addColorStop(1,'#bbc9db');
    paint(5.5,'#172235',.58);paint(2.9,'#adcfff',.23);paint(1.85,bevel,.91);
      ctx.restore();return;
    }
    ctx.save();ctx.clip(shape);ctx.lineJoin='round';
    ctx.save();ctx.clip(path);
    ctx.globalAlpha=strength*.85;
    ctx.translate(-.78*px,.54*px);
    ctx.fillStyle=rgb(material.metal.cut);ctx.fill(shape);front();
    ctx.restore();
    const tint=ctx.createLinearGradient(x,y,x+w*.82,y+h);
    tint.addColorStop(0,rgb(material.metal.glint,.25));tint.addColorStop(.29,rgb(material.edgeTint,.10));
    tint.addColorStop(.58,rgb(material.edgeTint,.025));tint.addColorStop(1,rgb(material.metal.glint,.16));
    ctx.fillStyle=tint;ctx.globalAlpha=strength;ctx.fill(path);
    const lip=ctx.createLinearGradient(x,y+h*.18,x+w,y+h*.8);
    for(const [stop,c,a] of [[0,material.metal.glint,.9],[.26,material.edgeTint,.3],[.51,material.metal.cut,.23],[.76,material.metal.glint,.12],[1,material.metal.glint,.72]])
      lip.addColorStop(stop,rgb(c,a));
    ctx.lineWidth=1.18*px;ctx.strokeStyle=lip;ctx.stroke(path);ctx.restore();
  }

  // Reuse the original lens's signed-distance interpolation during travel.
  // Only a small moving crop is sampled, never a full-screen software filter.
  const lensTile=document.createElement('canvas');
  const lensCtx=lensTile.getContext('2d',{willReadFrequently:true});
  // Only the transient lens is sampled below native resolution. The contour
  // and refraction keep the same signed-distance function; the 2D native
  // vector engraving and the stationary card never pass through this buffer.
  let lensEdge=176;
  function travellingGlass(v,w,h,box,material){
    const {cx,cy,width,height,amount,morph,index}=box;
    if(amount<=0||morph<=0||morph>=.88||width<1||height<1)return;
    const begin=performance.now();
    const density=Math.min(1.5,lensEdge/Math.max(width,height));
    const W=Math.max(2,Math.ceil(width*density)),H=Math.max(2,Math.ceil(height*density));
    if(lensTile.width!==W)lensTile.width=W;
    if(lensTile.height!==H)lensTile.height=H;
    const fx=canvas.width/w,fy=canvas.height/h;
    lensCtx.clearRect(0,0,W,H);
    lensCtx.drawImage(canvas,(cx-width/2)*fx,(cy-height/2)*fy,width*fx,height*fy,0,0,W,H);
    const src=lensCtx.getImageData(0,0,W,H).data,image=lensCtx.createImageData(W,H),out=image.data;
    const mask=morph<.24?makeMask(zones[index]):null;
    const sat=n=>Math.max(0,Math.min(1,n));
    const smooth=n=>{const a=sat(n);return a*a*(3-2*a)};
    const k=smooth(morph/.24),fade=amount*(1-smooth((morph-.40)/.48));
    const radius=Math.min(34,width/2,height/2);
    // A rectangle and its SDF probe the same x for every row. Precompute
    // all three x samples; y depends only on the row. In the flat part of
    // the card, rounded() is just a max, without expensive hypot calls.
    const sx=width/W,sy=height/H,span=Math.min(width,height);
    const xx=new Float64Array(3*W),mx=mask?new Int32Array(3*W):null;
    const maxCol=mask?mask.cols-1:0,maxRow=mask?mask.rows-1:0;
    for(let c=0;c<W;c++){
      const x=(c+.5)*sx,j=c*3;
      for(let k=0;k<3;k++){
        const a=x+(k===1?1:k===2?-1:0);
        xx[j+k]=Math.abs(a-width*.5)-width*.5+radius;
        if(mask)mx[j+k]=2*Math.min(maxCol,Math.max(0,Math.round(a/width*maxCol)));
      }
    }
    function rounded(dx,dy){
      if(dx<=0||dy<=0)return Math.max(dx,dy)-radius;
      return Math.sqrt(dx*dx+dy*dy)-radius;
    }
    function mixContour(d,n){
      const field=((mask.data[n]*256+mask.data[n+1])/65535-.5)*span;
      return field+(d-field)*k;
    }
    const mul=.84-.36*morph,t0=material.glass[0]*(1-mul),t1=material.glass[1]*(1-mul),t2=material.glass[2]*(1-mul);
    const [r0,r1,r2]=material.room;
    for(let row=0;row<H;row++){
      const y=(row+.5)*sy;
      const rowAt=a=>2*mask.cols*Math.max(0,Math.min(maxRow,Math.round(a/height*maxRow)));
      const i0=mask?rowAt(y):0,ip=mask?rowAt(y+1):0,im=mask?rowAt(y-1):0;
      const dy=Math.abs(y-height*.5)-height*.5+radius;
      const dyp=Math.abs(y+1-height*.5)-height*.5+radius,dym=Math.abs(y-1-height*.5)-height*.5+radius;
      for(let col=0;col<W;col++){
        const j=col*3,dx=xx[j];
        let sd=rounded(dx,dy);
        if(mask)sd=mixContour(sd,i0+mx[j]);
        if(sd>1/density)continue;
        let u=col,t=row,spec=0;
        if(sd>=-24){
          // At this depth the largest refraction is <.16 of a source pixel,
          // too small to change the nearest sample, and the glint is invisible.
          let nx,ny;
          if(!mask){
            // Exact analytic normal of the rounded rectangle.
            if(dx>0&&dy>0){
              const inv=1/Math.sqrt(dx*dx+dy*dy);
              nx=(col+.5<W*.5?-dx:dx)*inv;ny=(row+.5<H*.5?-dy:dy)*inv;
            }else if(dx>dy){nx=col+.5<W*.5?-1:1;ny=0;}
            else{nx=0;ny=row+.5<H*.5?-1:1;}
          }else{
            const xp=mixContour(rounded(xx[j+1],dy),i0+mx[j+1]),xm=mixContour(rounded(xx[j+2],dy),i0+mx[j+2]);
            const yp=mixContour(rounded(dx,dyp),ip+mx[j]),ym=mixContour(rounded(dx,dym),im+mx[j]);
            const X=xp-xm,Y=yp-ym,inv=1/(Math.sqrt(X*X+Y*Y)||1);
            nx=X*inv;ny=Y*inv;
          }
          const shift=(2+5*morph)*density*Math.exp(Math.min(sd,0)*.17);
          u=Math.min(W-1,Math.max(0,Math.round(col-nx*shift)));t=Math.min(H-1,Math.max(0,Math.round(row-ny*shift)));
          const dot=nx*.57+ny*.82,dot2=dot*dot;
          spec=Math.exp(-Math.abs(sd+.9))*(.11+.32*dot2*dot2);
        }
        const a=4*(t*W+u),b=4*(row*W+col),alpha=src[a+3]/255;
        const on=alpha*mul,off=255*(1-alpha)*mul;
        out[b]=src[a]*on+r0*off+255*(t0+spec);
        out[b+1]=src[a+1]*on+r1*off+255*(t1+spec);
        out[b+2]=src[a+2]*on+r2*off+255*(t2+spec);
        out[b+3]=255*fade*sat(.5-sd*density);
      }
    }
    lensCtx.putImageData(image,0,0);
    ctx.save();ctx.setTransform(fx,0,0,fy,0,0);ctx.globalAlpha=1;
    ctx.drawImage(lensTile,cx-width/2,cy-height/2,width,height);ctx.restore();
    // A 120 Hz frame has 8.33 ms for *all* work. Adapt only this small
    // moving glass sample, not the backing store or the final engraving.
    const cost=performance.now()-begin;
    if(cost>4&&W*H>1600)lensEdge=Math.max(92,Math.min(lensEdge,Math.round(Math.max(W,H)*Math.sqrt(3/cost))));
  }
  let lastView,lastBox,lastMaterial,lastW,lastH;
  const draw=(v,w,h,lensState,material,settled)=>{
    // Replaying the light moves only inside the selected contour. Canvas2D
    // retains its pixels: repaint a padded dirty rectangle in plate space,
    // not the whole native-DPR engraving for each frame of the sweep.
    const partial=settled&&v===lastView&&lensState===lastBox&&material===lastMaterial&&canvas.width===lastW&&canvas.height===lastH;
    if(partial){
      const [x,y,width,height]=zones[lensState.index].b,pad=3/v.scale+1;
      ctx.save();ctx.beginPath();ctx.rect(x-pad,y-pad,width+2*pad,height+2*pad);ctx.clip();
    }
    if(painted!==material){
      tint(sheet,baseScale,material);
      painted=material;
    }
    ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);ctx.clearRect(0,0,w,h);
    ctx.translate(v.cx,v.cy);ctx.scale(v.scale,v.scale);
    const {axes:m}=camera(v);
    // Orthographic fallback uses the same viewing direction, including
    // the projected thickness. Composite the front over the cut edge.
    if(v.detail>0){
      ctx.save();
      ctx.globalAlpha=1;
      ctx.fillStyle=rgb(material.metal.finish.map(c=>Math.sqrt(c)*.25));
      for(let z=-17;z<0;z+=2){
        ctx.save();
        ctx.translate(z*m[2],z*m[5]);
        ctx.transform(m[0],m[3],m[1],m[4],0,0);
        ctx.translate(-v.x,-v.y);
        ctx.fill(shape);
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.transform(m[0],m[3],m[1],m[4],0,0);
    ctx.translate(-v.x,-v.y);
    if(settled&&v.detail===1)resolveFront(material,canvas.width/w);
    ctx.globalAlpha=v.exposure;ctx.fillStyle=rgb(material.metal.cut);ctx.strokeStyle=rgb(material.metal.rim);ctx.lineWidth=1;
    ctx.stroke(shape);ctx.fill(shape);
    ctx.globalAlpha=v.exposure*(1-.12*v.accent*Number(!outlineFor(lensState.index)));
    front();
    const pressed=lensState.morph===0?lensState.amount:0;
    if(v.accent>0&&!outlineFor(lensState.index)){
      const path=regions[lensState.index];
      const [x,y,width,height]=zones[lensState.index].b;
      ctx.save();
      ctx.globalAlpha=v.accent;
      ctx.clip(path);
      front();
      const pos=x+width*(1.6*v.phase-.3);
      const glint=ctx.createLinearGradient(pos-width*.24,y,pos+width*.24,y);
      glint.addColorStop(0,'#ffffff00');
      glint.addColorStop(.5,rgb(material.metal.glint,.48));
      glint.addColorStop(1,'#ffffff00');
      ctx.fillStyle=glint;
      ctx.fillRect(x,y,width,height);
      ctx.restore();
    }
    const selected=Math.max(v.accent,v.hover,pressed*.82);
    if(selected>0)glassOnPlate(v,lensState.index,selected,material);
    travellingGlass(v,w,h,lensState,material);
    if(partial)ctx.restore();
    lastView=settled&&nativeLayer?v:null;lastBox=lensState;lastMaterial=material;lastW=canvas.width;lastH=canvas.height;
  };
  draw.warm=warmMask;draw.focus=focus;draw.software=true;
  return draw;
}
