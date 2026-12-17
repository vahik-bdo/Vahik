import {zones} from './zones.js';
import {camera} from './camera.js';
import {engraving} from './engraving.js';
import {engravedGradient,rgb} from './materials.js';
import {BASE_EDGE,STUDY_EDGE,STUDY_DENSITY,BORDER,regionFor} from './plate-lod.js';
export {createRenderer,flatRenderer,outline};
'use strict';
// All distances are in the reader's 380 x 696 coordinate system, +Z toward the eye.
const outline = [[136,0],[247,0],[247,62],[309,62],[309,166],[247,166],
  [247,188],[380,188],[380,298],[246,298],[246,470],[288,482],[288,593],
  [247,582],[247,696],[136,696],[136,548],[95,537],[95,426],[136,437],
  [136,298],[0,298],[0,188],[135,188],[135,166],[71,166],[71,62],[136,62]];

let traced;
function plate(scale,{left=0,top=0,width=Math.round(380*scale),height=Math.round(696*scale),readback=true}={}) {
  const sheet=document.createElement('canvas');
  sheet.width=width;sheet.height=height;
  const ctx=sheet.getContext('2d',readback?{willReadFrequently:true}:undefined);
  ctx.translate(-left,-top);
  ctx.scale(scale/3,scale/3);
  ctx.fillStyle='white';
  ctx.fill(traced ||= new Path2D(engraving),'evenodd');
  // Exact arcs keep the two tiny symbols continuous under magnification.
  ctx.scale(3,3);
  ctx.clearRect(11.5,199.5,29,28);
  ctx.clearRect(346.5,199.6,21.1,26.4);
  ctx.strokeStyle='white';ctx.lineWidth=1.24;
  ctx.beginPath();ctx.arc(25.8,213,12,0,2*Math.PI);ctx.stroke();
  ctx.stroke(new Path2D('M349.5 202.2 A11.5 11.5 0 1 1 349.5 223.9 A11.55 11.55 0 0 0 349.5 202.2Z'));
  // Engraved strokes inside the veil. These fine contours otherwise merge
  // when tracing the small source mask. Coordinates follow the first JPG.
  ctx.save();
  ctx.scale(1/1.62,1/1.62);ctx.translate(-65,-74);
  const cut=(d,w)=>{
    ctx.globalCompositeOperation='destination-out';ctx.lineWidth=w;
    ctx.stroke(new Path2D(d));
  };
  const gleam=(d,w)=>{
    ctx.globalCompositeOperation='source-over';ctx.lineWidth=w;
    ctx.stroke(new Path2D(d));
  };
  ctx.lineJoin='round';ctx.lineCap='round';
  // Brow, eyes and the short narrow strokes of the nose and moustache.
  gleam('M363 152H387',9);
  for(let mirror of [false,true]){
    ctx.save();
    if(mirror){ctx.translate(750,0);ctx.scale(-1,1)}
    cut('M358 149Q363 144.4 370 147Q372 148 372.6 150',1.8);
    cut('M360.7 151.8 Q365.3 148.8 370.5 152.2 M361 152 Q365 155.6 370.3 152.3',1.08);
    cut('M365.7 151.2 L365.7 152.8',2.65);
    cut('M372.8 151.4 Q373.6 157.8 371.3 161.1 Q370.4 162.3 372.6 162.7 L375 163.7',.87);
    cut('M356.4 144.4Q360 135.4 368.2 133',.9);
    gleam('M352 145Q353 132 368 126 M349 151Q349 136 358 129 M354 156Q354.5 165 359 170',.93);
    gleam('M347 169Q349 179 347 183 M352 167Q359 178 351 186 M359 175Q362 181 360 186 M366 183Q367 188 370 190',1.08);
    cut('M342 169Q344 179 335 188 M337 173Q339 183 331 189',1);
    ctx.restore();
  }
  cut('M370 171Q375 169 380 171 M372 173Q375 174.8 378 173',1);
  ctx.restore();
  detailPlate(ctx);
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

// The base relief can be shown immediately. Refine a settled shot one tile per
// idle task, cancel superseded work and discard the detail on return to reading.
function makeFocus(canvas,{start,write,complete,clear}){
  let index=-1,pending=0;
  const idle='requestIdleCallback' in window;
  const later=f=>idle?window.requestIdleCallback(f,{timeout:180}):setTimeout(f,16);
  return (next,redraw)=>{
    if(next===index)return;
    if(pending){if(idle)window.cancelIdleCallback(pending);else clearTimeout(pending);pending=0;}
    clear();
    delete canvas.dataset.detailEdge;
    index=next;
    if(next<0)return;
    const region=regionFor(zones[next].b);
    let i=0;
    const run=()=>{
      pending=0;
      try{
        if(i===0)start(region);
        const tile=region.tiles[i];
        write(i,tile,plate(STUDY_DENSITY,tile));
        if(++i<region.tiles.length){pending=later(run);return;}
        complete(region);
        canvas.dataset.detailEdge=String(STUDY_EDGE);
        redraw();
      }catch(error){
        clear(); // Keep the overview plate usable if the browser cannot allocate a detail.
        console.warn('Cross detail kept at overview resolution',error);
      }
    };
    pending=later(run);
  };
}

function mesh() {
  const points=[],indices=[];
  const vertex=(x,y,z,nx,ny,nz,kind)=>points.push(x,y,z,nx,ny,nz,kind);
  function quad(a,b,c,d){indices.push(a,b,c,c,d,a)}
  // Upper surface in horizontal strips, following the diagonal footrest.
  const relief=(x,y)=>{
    const mound=(cx,cy,w,h,z)=>z*Math.exp(-(((x-cx)/w)**2+((y-cy)/h)**2));
    // Smoothly superpose the relief so a change of subject cannot cast a horizontal seam.
    return mound(192,50,25,32,4.3)+mound(192,51,8,14,1.3)
      +mound(120,116,24,26,1.7)+mound(260,116,24,26,1.7)
      +mound(187,233,25,24,2.6)+mound(191,310,23,90,2.3)
      +mound(190,247,119,10,1.35)+mound(188,430,16,57,1.5)
      +mound(193,651,19,19,4.7);
  };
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
        vertex(x,y,relief(x,y),(relief(x-1,y)-relief(x+1,y))*.5,(relief(x,y-1)-relief(x,y+1))*.5,1,0);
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
    float height=textureLod(art,uv,3.75+biasLevel).r*.8;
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
const fragmentShader=`#version 300 es
precision highp float;
uniform sampler2D art,grain,selection;
uniform highp sampler2DArray studyArt;
uniform vec4 studyRect;
uniform vec3 studyGrid;
uniform highp float biasLevel;
uniform vec4 bounds;
uniform float accent,hover,phase,roughness,daylight;
uniform vec3 finish,edgeTint,faceCut,faceGlint,faceInk[3];
uniform vec2 aim;
uniform vec3 camera;
uniform float detail,light,scale,exposure;
in vec3 p,n;
in float side,depth;
out vec4 color;
float ink(vec2 uv,float lod){return textureLod(art,uv,lod+biasLevel).r;}
float bell(float v){return exp(-v*v);}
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
 float mark=ink(uv,lod);
 // Sample the actual vector coverage at its pixel footprint, without the
 // overview's softness floor. Relief/lighting keep their object-space radius.
 if(detail>0. && side<.5 && studyRect.z>0.){
   vec2 local=p.xy*${STUDY_DENSITY.toFixed(8)}-studyRect.xy;
   vec2 margin=min(local,studyRect.zw-local);
   float blend=smoothstep(0.,48.,min(margin.x,margin.y))*(1.-smoothstep(.38,.82,footprint));
   if(blend>0.){
     vec2 cell=floor(local/studyGrid.xy);
     vec2 q=(local-cell*studyGrid.xy+${BORDER.toFixed(1)})/(studyGrid.xy+${(BORDER*2).toFixed(1)});
     float level=clamp(log2(max(.0001,${STUDY_DENSITY.toFixed(8)}*footprint)),0.,3.);
     float fineMark=textureLod(studyArt,vec3(q,cell.x+cell.y*studyGrid.z),level).r;
     mark=mix(mark,fineMark,blend);
   }
 }
 float groove=ink(uv,max(2.2,lod+.2));
 float broad=ink(uv,max(3.55,lod+.5));
 vec2 dx=vec2(.34/380.,0.),dy=vec2(0.,.34/696.);
 float l=max(2.05,lod);
 vec2 slope=vec2(ink(uv-dx,l)-ink(uv+dx,l),ink(uv-dy,l)-ink(uv+dy,l));
 vec2 roll=vec2(ink(uv-dx*3.,3.)-ink(uv+dx*3.,3.),ink(uv-dy*3.,3.)-ink(uv+dy*3.,3.));
 vec3 N=normalize(n);
 if(side<.5) N=normalize(vec3(n.xy+slope*mix(.42,1.02,macro)+roll*.30+irregular*(.32+.6*macro),1.));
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
 float shadow=clamp(1.+(mark-groove)*.47+(mark-broad)*.29,.33,1.);
 float pearl=smoothstep(.38,.95,abs(R.x+.21*R.y));
 vec3 metal=mix(finish,edgeTint,pearl);
 metal*=1.+.15*(mark-broad);
 float raised=clamp(mark*.83+groove*.27,0.,1.);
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
 float cavity=1.-.56*max(broad-mark,0.);
 radiance+=satin*fill*mix(1.,2.45,raised)*cavity*(1.+fine.z*.12);
 // A satin cut edge with two polished bevels. Never sample engraving
 // brightness for the side wall, or letters appear to bleed onto it.
 if(side>.5){
   float bevel=bell((p.z+1.1)*1.42)+.65*bell((p.z+15.9)*1.65);
   float line=bell((p.z+5.)*2.1);
   float wall=.048+.094*daylight+.12*diff+.095*soft+.035*rim;
   radiance=satin*grainVar*(wall+.31*bevel+.17*line+.18*strip)*(.63+.37*cone);
 }
 // The same signed distance field drives both the glass and the light on the metal.
 float selected=max(accent,hover);
 float contour=1e4;
 if(selected>0. && side<.5){
   vec2 local=(p.xy-bounds.xy)/bounds.zw;
   float sd=(textureLod(selection,local,0.).r-.5)*min(bounds.z,bounds.w);
   sd+=length(max(abs(local-.5)-.5,0.)*bounds.zw);
   contour=sd*scale;
   float inside=1.-smoothstep(-max(.22,.65/scale),0.,sd);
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
   // Trace the selected engraving after blending the metal, not underneath it.
   // A dark keyline keeps the fine highlight readable over silver strokes.
   if(selected>0.){
     float aa=clamp(.55*fwidth(contour),.40,1.1);
     float cutLine=1.-smoothstep(1.5-aa,1.5+aa,abs(contour));
     float glintLine=1.-smoothstep(.60-aa,.60+aa,abs(contour));
     lighted=mix(lighted,faceCut,cutLine*.88*selected);
     lighted=mix(lighted,faceGlint,glintLine*.96*selected);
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
uniform float detail,density,amount,morph,daylight;
uniform vec4 card;
in vec2 uv;
out vec4 color;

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
  float contour=(textureLod(mask,sampleAt,0.).r-.5)*min(card.z,card.w);
  contour+=length(max(abs(pt)-halfSize,0.));
  return mix(contour,rounded,smoothstep(.0,.24,morph));
}
void main(){
  vec4 layer=textureLod(film,uv,0.);
  vec4 edge=textureLod(film,uv,1.);
  layer=mix(layer,edge,min(1.,abs(edge.a-layer.a)*8.)*.52);

  // Ease out of focus with the camera angle and keep a generous sharp area
  // around the selected engraving. Filter the original pixels without
  // dropping to a coarser mip level, which creates blocky strokes.
  vec2 offset=(uv-focusPoint)*viewport;
  float focusDistance=abs(dot(offset,focusSlope))+.14*length(offset);
  float frameSize=min(viewport.x,viewport.y);
  float defocus=detail*smoothstep(.13*frameSize,.54*frameSize,focusDistance);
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
  if(masks.has(zone))return masks.get(zone);
  const [x,y,w,h]=zone.b,span=Math.min(w,h);
  const cols=Math.min(768,Math.round(192*w/span)),rows=Math.min(768,Math.round(192*h/span));
  const surface=document.createElement('canvas');
  surface.width=cols;surface.height=rows;
  const ctx=surface.getContext('2d');
  ctx.scale(cols/w,rows/h);ctx.translate(-x,-y);
  ctx.fill(new Path2D(zone.p));
  const pixels=ctx.getImageData(0,0,cols,rows).data;
  const inside=new Uint8Array(cols*rows),dist=new Float32Array(cols*rows);
  const dx=w/cols,dy=h/rows,diag=Math.hypot(dx,dy);
  for(let i=0;i<inside.length;i++)inside[i]=Number(pixels[i*4+3]>127);
  dist.fill(span);
  function visit(i,j,step){
    dist[i]=Math.min(dist[i],inside[i]===inside[j]?dist[j]+step:step*.5);
  }
  for(const sign of [1,-1]){
    for(let k=0;k<inside.length;k++){
      const i=sign>0?k:inside.length-1-k;
      const col=i%cols,row=Math.floor(i/cols);
      if(col===0||col===cols-1||row===0||row===rows-1){
        if(inside[i])dist[i]=(col===0||col===cols-1?dx:dy)*.5;
      }
      const left=col-sign>=0&&col-sign<cols;
      if(left)visit(i,i-sign,dx);
      if(row-sign<0||row-sign>=rows)continue;
      const up=i-sign*cols;
      visit(i,up,dy);
      if(left)visit(i,up-sign,diag);
      if(col+sign>=0&&col+sign<cols)visit(i,up+sign,diag);
    }
  }
  const data=new Uint8Array(dist.length);
  for(let i=0;i<data.length;i++)
    data[i]=Math.round(255*(.5+(inside[i]?-1:1)*Math.min(.5,dist[i]/span)));
  const mask={cols,rows,data};
  masks.set(zone,mask);
  return mask;
}
function warmMasks(){
  const pending=zones.filter(zone=>!masks.has(zone));
  function schedule(){
    if(!pending.length)return;
    if(window.requestIdleCallback)window.requestIdleCallback(next);
    else setTimeout(next,80);
  }
  function next(){
    makeMask(pending.shift());
    schedule();
  }
  schedule();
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
  gl.texImage2D(tex,0,gl.R8,1,1,0,gl.RED,gl.UNSIGNED_BYTE,new Uint8Array([255]));
  let maskIndex=-1;
  warmMasks();
  const film=texture(2);
  const fbo=gl.createFramebuffer(),depth=gl.createRenderbuffer();
  gl.bindRenderbuffer(gl.RENDERBUFFER,depth);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,tex,film,0);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
  const array=gl.TEXTURE_2D_ARRAY;
  function bindArray(handle){gl.activeTexture(gl.TEXTURE4);gl.bindTexture(array,handle);}
  function newArray(w,h,layers){
    const handle=gl.createTexture();
    bindArray(handle);
    gl.texParameteri(array,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(array,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(array,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(array,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texImage3D(array,0,gl.R8,w,h,layers,0,gl.RED,gl.UNSIGNED_BYTE,null);
    gl.activeTexture(gl.TEXTURE2);
    return handle;
  }
  // Always bind a complete sampler. The larger array exists for one shot only.
  const blank=newArray(1,1,1);
  let target=blank,activeRegion=null;
  gl.uniform1i(gl.getUniformLocation(program,'studyArt'),4);
  const focus=makeFocus(canvas,{
    clear(){
      activeRegion=null;
      if(target!==blank){gl.deleteTexture(target);target=blank;bindArray(blank);gl.activeTexture(gl.TEXTURE2);}
    },
    start(r){const t=r.tiles[0];target=newArray(t.width,t.height,r.tiles.length);},
    write(i,t,sheet){
      const alpha=coverage(sheet);
      bindArray(target);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
      gl.texSubImage3D(array,0,0,0,i,t.width,t.height,1,gl.RED,gl.UNSIGNED_BYTE,alpha);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
      gl.activeTexture(gl.TEXTURE2);
    },
    complete(r){
      bindArray(target);
      gl.generateMipmap(array);
      gl.texParameteri(array,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.activeTexture(gl.TEXTURE2);
      if(gl.getError()!==gl.NO_ERROR)throw new Error('Study texture allocation failed');
      activeRegion=r;
    }
  });
  let lastW=0,lastH=0,painted;
  const loc={},post={};
  for(const name of ['daylight','finish','edgeTint','roughness','faceCut','faceGlint','faceInk[0]','bounds','accent','hover','phase','focalLength','aim','viewport','camera','axes','center','range','detail','light','scale','exposure','studyRect','studyGrid'])loc[name]=gl.getUniformLocation(program,name);
  for(const name of ['room','haze','edgeTint','glassBase','daylight','film','density','viewport','focusPoint','focusSlope','detail','amount','card','mask','morph'])post[name]=gl.getUniformLocation(lens,name);
  canvas.dataset.render='3d';canvas.dataset.baseEdge=String(rows);
  const draw=(v,w,h,lensState,material)=>{
    const W=canvas.width,H=canvas.height;
    const overview=v.detail===0 && lensState.amount===0;
    gl.bindFramebuffer(gl.FRAMEBUFFER,overview?null:fbo);
    if(!overview&&(W!==lastW||H!==lastH)){
      gl.texImage2D(tex,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,W,H);
      lastW=W;lastH=H;
    }
    const {index,amount,morph,cx,cy,width,height}=lensState;
    if((amount>0&&morph<1||v.accent>0||v.hover>0)&&index!==maskIndex){
      gl.activeTexture(gl.TEXTURE3);
      const {cols,rows,data}=makeMask(zones[index]);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
      gl.texImage2D(tex,0,gl.R8,cols,rows,0,gl.RED,gl.UNSIGNED_BYTE,data);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
      gl.activeTexture(gl.TEXTURE2);
      maskIndex=index;
    }
    gl.useProgram(program);
    if(activeRegion){
      const {left,top,width,height,stepX,stepY,cols}=activeRegion;
      gl.uniform4f(loc.studyRect,left,top,width,height);
      gl.uniform3f(loc.studyGrid,stepX,stepY,cols);
    }else gl.uniform4f(loc.studyRect,0,0,0,0);
    if(painted!==material){
      const {cut,ink,glint,finish,edgeTint,roughness}=material.metal;
      gl.uniform1f(loc.daylight,material.daylight?1:0);
      gl.uniform3fv(loc.finish,finish);
      gl.uniform3fv(loc.edgeTint,edgeTint);
      gl.uniform1f(loc.roughness,roughness);
      gl.uniform3fv(loc.faceCut,cut);
      gl.uniform3fv(loc.faceGlint,glint);
      gl.uniform3fv(loc['faceInk[0]'],ink.flat());
      painted=material;
    }
    gl.uniform4fv(loc.bounds,zones[index].b);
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
    gl.uniform2f(post.focusPoint,v.cx/w,1-v.cy/h);
    gl.uniform2f(post.focusSlope,axes[2]/axes[8],-axes[5]/axes[8]);
    gl.drawArrays(gl.TRIANGLES,0,3);
  };
  draw.software=software;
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
  let painted,patch=null,ready=false;
  const focus=makeFocus(canvas,{
    clear(){if(patch)patch.sheet.width=0;patch=null;ready=false;},
    start(r){
      const image=document.createElement('canvas');image.width=r.width;image.height=r.height;
      patch={sheet:image,r,ink:image.getContext('2d')};
    },
    write(i,t,tile){
      const {r,ink}=patch;
      ink.drawImage(tile,BORDER,BORDER,t.innerWidth,t.innerHeight,
        t.left+BORDER-r.left,t.top+BORDER-r.top,t.innerWidth,t.innerHeight);
      tile.width=0;
    },
    complete(){ready=true;}
  });
  function tint(surface,scale,left,top,material){
    const ink=surface.getContext('2d');
    ink.save();ink.setTransform(scale,0,0,scale,-left,-top);
    const {x,y,mid}=engravedGradient;
    const gradient=ink.createLinearGradient(0,0,x,y);
    material.metal.ink.forEach((c,i)=>gradient.addColorStop([0,mid,1][i],rgb(c)));
    ink.globalCompositeOperation='source-in';ink.fillStyle=gradient;ink.fillRect(-1,-1,382,698);
    ink.restore();
  }
  function front(material){
    if(!ready){ctx.drawImage(sheet,0,0,380,696);return;}
    const {left,top,width,height}=patch.r,s=STUDY_DENSITY;
    if(patch.material!==material){tint(patch.sheet,s,left,top,material);patch.material=material;}
    // Replace, don't overprint, the coarse coverage under antialiased incisions.
    ctx.save();ctx.beginPath();ctx.rect(-1,-1,382,698);ctx.rect(left/s,top/s,width/s,height/s);
    ctx.clip('evenodd');ctx.drawImage(sheet,0,0,380,696);ctx.restore();
    ctx.drawImage(patch.sheet,left/s,top/s,width/s,height/s);
  }
  const regions=zones.map(zone=>new Path2D(zone.p));
  const draw=(v,w,h,lensState,material)=>{
    if(painted!==material){
      tint(sheet,baseScale,0,0,material);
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
    ctx.globalAlpha=v.exposure;ctx.fillStyle=rgb(material.metal.cut);ctx.strokeStyle=rgb(material.metal.rim);ctx.lineWidth=1;
    ctx.stroke(shape);ctx.fill(shape);
    ctx.globalAlpha=v.exposure*(1-.12*v.accent);
    front(material);
    const pressed=lensState.morph===0?lensState.amount:0;
    if(v.hover>0||pressed>0){
      ctx.save();
      ctx.globalAlpha=.24*v.hover+.3*pressed;ctx.fillStyle=rgb(material.metal.glint);
      ctx.fill(regions[lensState.index]);
      ctx.restore();
    }
    if(v.accent>0){
      const path=regions[lensState.index];
      const [x,y,width,height]=zones[lensState.index].b;
      ctx.save();
      ctx.globalAlpha=v.accent;
      ctx.clip(path);
      front(material);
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
    if(selected>0){
      const path=regions[lensState.index];
      ctx.save();
      ctx.clip(shape);
      ctx.lineJoin='round';
      ctx.globalAlpha=.88*selected;
      ctx.lineWidth=3/v.scale;ctx.strokeStyle=rgb(material.metal.cut);
      ctx.stroke(path);
      ctx.globalAlpha=.96*selected;
      ctx.lineWidth=1.2/v.scale;ctx.strokeStyle=rgb(material.metal.glint);
      ctx.stroke(path);
      ctx.restore();
    }
  };
  draw.focus=focus;draw.software=true;
  return draw;
}

// Recut small features in plate coordinates before the height map is sampled.
function detailPlate(ctx){
  ctx.save();
  ctx.lineJoin='round';
  ctx.lineCap='round';
  const fill=(path,cut=false)=>{
    ctx.globalCompositeOperation=cut?'destination-out':'source-over';
    ctx.fill(new Path2D(path),'evenodd');
  };
  const stroke=(path,width,cut=false)=>{
    ctx.globalCompositeOperation=cut?'destination-out':'source-over';
    ctx.lineWidth=width;
    ctx.stroke(new Path2D(path));
  };

  // Remove isolated pinholes left by the raster trace.
  for(const [x,y,r] of [[186.6,78.7,1.6],[197.3,83.5,1.4],[210,19.5,1.45],
      [131.5,133.4,1],[124.9,144,.9],[126.1,140.7,1.4],[127.2,138.5,1.2],[245.6,130.9,1],[111.5,113.2,1.25],[259.2,116,1.1],
      [272.7,106.7,1],[260,103.8,1],[181.8,242.5,.75]]){
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }

  // The mount, tablet and four separate titla.
  ctx.clearRect(162,129.5,56,18);
  ctx.clearRect(153,148.5,74,41.5);
  stroke('M155 147.65H169.2V133Q169.2 131.5 170.7 131.5H213Q214.5 131.5 214.5 133V147.65H225',1.45);
  fill('M171.35 133.8H208V148H171.35Z M209.55 133.8H211.75V148H209.55Z');
  fill('M154.2 150.15H226V184.2H154.2Z M154.2 186.05H226V188.15H154.2Z');
  const stem='M166.1 156.7H171.4Q172.2 156.7 171.5 157.5Q170.85 158 170.85 159.55V178.5Q170.85 179.8 171.6 180.45Q172.4 181.2 171.5 181.2H166Q165.1 181.2 165.9 180.45Q166.65 179.8 166.65 178.5V159.55Q166.65 158 166 157.5Q165.3 156.7 166.1 156.7Z';
  fill(stem,true);
  ctx.save();ctx.translate(44.4,0);fill(stem,true);ctx.restore();
  fill('M175 156.7H181Q180.1 157.7 180.1 159.2V160.5C180.1 164 182.2 167.9 184.85 169.5V159.2Q184.85 157.7 183.85 156.7H189.6Q188.65 157.7 188.65 159.2V178.7Q188.65 180.1 189.6 181.2H183.85Q184.85 180.1 184.85 178.7V178C184.85 174.2 182.75 171.1 180.1 169.65V178.7Q180.1 180.1 181.1 181.2H175Q176.1 180.1 176.1 178.7V159.2Q176.1 157.7 175 156.7Z',true);
  fill('M192 156.7H202Q206.25 156.7 206.25 160.8V163.45Q206.25 166.3 204.35 166.95Q206.35 167.85 206.35 171.2V177Q206.35 181.2 202 181.2H192Q193.15 180.1 193.15 178.7V159.2Q193.15 157.7 192 156.7Z M197.7 158.1V165.1H199.2Q202.2 165.1 202.2 162.4V160.9Q202.2 158.1 199.6 158.1Z M197.7 166.75V179.8H199.5Q202.2 179.8 202.2 176.7V170.7Q202.2 166.75 199.5 166.75Z',true);
  fill('M165 154.6Q167.3 152 169.5 152.9Q171.4 153.5 173 153.2Q171.7 155.1 169.8 154.9Q167.1 154.4 165 154.6Z M174.5 154.85Q178.6 151.1 182.2 152.65Q186 154 190.2 152.8Q188.5 155.6 183.3 154.9Q178 154.05 174.5 154.85Z M191.8 154.7Q195.2 151.1 199.3 152.7Q202.9 154 205.7 153.05Q204.1 155.8 199.6 154.75Q195.9 153.75 191.8 154.7Z M209.45 154.9Q210.9 152.15 213.7 153.3Q215.4 154 218.5 153.35L215.2 155.64Q212 154.35 209.45 154.9Z',true);

  // Retain the two original outer rims. Cut matching vanes and facial features.
  for(const left of [false,true]){
    ctx.save();
    if(left){ctx.translate(381,0);ctx.scale(-1,1)}
    fill('M239 103L244 91L274 70H282L283 80L261 103L253 102L250 105L244 104Z',true);
    stroke('M238 103.5Q240.5 103.4 240.5 103C246 89 261 86 275 74.4Q277.5 72.6 279 75Q282 77.5 279.4 80.3Q276 84 274.5 87.3Q269 96 261 101',1.5);
    fill('M244.8 103Q248 94.7 258.8 88.7Q268 83.1 276.6 76.6Q277.9 76 277 77.5L273.7 81L277.3 78.8Q279 78 277.6 79.9Q272.4 86 270.5 88.7Q267 94 261.3 98.6L259 98.2L255.1 101L254 100.1L250 105Z');
    for(const d of [
      'M273.8 80.5Q266 86.6 260.4 89.7',
      'M275 82.4Q268 88.7 262 91.9',
      'M272.5 85.4Q266.4 91.3 262.2 94.1',
      'M267.8 92Q265 94.4 262.5 96',
      'M260.4 89.7Q263.5 90.5 262.3 93Q263.9 94 261.4 97.3',
      'M247 100Q249 97.5 251.8 96.8L250 99.2Q253 97.2 254.5 98.6L252.9 100.7',
      'M258.7 90L255.9 93.5L260 91.9L258.1 95'
    ])stroke(d,.76,true);
    // A downcast eye and short nose within the existing head covering.
    fill('M237.6 120.5Q242 116.6 247 118.8L247.6 121.3Q247 125 243.2 125.8L240.6 125.1L239.7 123L237.6 122Z');
    stroke('M240 119.6Q241.3 120.8 242.9 120.2 M239.85 122L240.3 121.35 M241.2 123.2L242.3 123.4',.65,true);
    ctx.restore();
  }
  // Preserve the contours of the feet while replacing the broken hatch marks.
  fill('M161 471L187 478L183 483L175 490L171 497L156 494Z M198 507L224 505L222 516L198 509Z');
  for(let i=0;i<4;i++){
    const y=476+i*4;
    stroke('M'+(161-i)+' '+y+'l'+(18-i*2)+' '+(4.8-i*.52),.52,true);
  }
  stroke('M152 499L222.4 519.2',1.7);
  // Straighten the stems, retaining the gaps where the robe covers them.
  for(const [x,y,X,Y] of [[156,312,156.8,329],[157,353,160.5,467],[225.6,306,221.2,482]]){
    const d='M'+x+' '+y+'L'+X+' '+Y;
    stroke(d,4,true);stroke(d,1.65);
  }
  fill('M223 285Q226 281 229 286L230 297L222 298L220 292Z');
  stroke('M221.8 291Q225 288 228.6 291M223 294Q225 292 227 294',.68,true);
  // The three paired inscriptions МЛ / РБ / ГГ.
  fill('M181 519L198 523V559H181Z');
  ctx.save();
  ctx.transform(1,.19,0,1,184,521);
  stroke('M0 7V0L2.25 4L4.5 0V7 M7 7L9 0H11.6V7 M0 18V11H2.4C5.6 11 5.6 15 2.4 15H0 M11.7 11H7.6V18H10C13 18 13 14.4 10 14.4H7.6 M0 29V22H4 M7.6 29V22H11.6',1.65,true);
  ctx.restore();
  // Courses of stone follow the two walls and the slope of the hill.
  fill('M108 510L126 516L134 528L114 528L108 525Z M244 540L257 536V548L245 555Z M262 529H275V545H262Z M253 561L275 553V578L250 571Z');
  for(const [x,y,w,slope] of [[108,519,19,4],[245,542,11,-4],[262,534,13,-1],[142,518,16,3]]){
    for(let i=0;i<2;i++){
      const h=y+i*5,offset=i?.68:.36;
      stroke('M'+x+' '+h+'l'+w+' '+slope+'M'+(x+w*offset)+' '+(h+slope*offset)+'v4.8',.55,true);
    }
  }
  fill('M184 590L194 594L194 608L186 615L183 612Z M214 593L219 597L218 609L214 609Z');
  stroke('M191.6 579.5L186.4 589.3L184 600.8 M198 594L202 601L204 609 M174 602L166 613L161 615',.85,true);
  ctx.restore();
}
