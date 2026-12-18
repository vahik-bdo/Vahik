import {camera} from './camera.js';

// Virtual plate dimensions, in the coordinates of the original vector master.
// No renderer allocates this full plate. The reader uses its unmodified SVG.
export const PLATE_WIDTH=380, PLATE_HEIGHT=696, BASE_EDGE=2048, STUDY_EDGE=8192;
export const STUDY_DENSITY=STUDY_EDGE/PLATE_HEIGHT;
export const STUDY_WIDTH=Math.round(PLATE_WIDTH*STUDY_DENSITY);
export const BORDER=8;
const TILE_LIMIT=1024, CORE=TILE_LIMIT-2*BORDER;
// R8 coverage; reserve headroom for aligned cores, gutters and mip levels.
export const MAX_SAMPLES=6*1024*1024;
function tilesFor(left,top,width,height,density){
  const cols=Math.ceil(width/CORE),rows=Math.ceil(height/CORE);
  // All tile origins and dimensions share a grid through mip 3.
  const stepX=Math.ceil(width/(8*cols))*8,stepY=Math.ceil(height/(8*rows))*8;
  const tiles=Array.from({length:cols*rows},(_,i)=>{
    const dx=(i%cols)*stepX,dy=Math.floor(i/cols)*stepY;
    return {left:left+dx-BORDER,top:top+dy-BORDER,width:stepX+2*BORDER,height:stepY+2*BORDER,
      innerWidth:Math.min(stepX,width-dx),innerHeight:Math.min(stepY,height-dy)};
  });
  return {left,top,width,height,density,cols,stepX,stepY,tiles};
}

// Dimensions of the settled backing store; never upscale a phone's 2.25×
// buffer to its 3× physical screen just because the renderer is software.
// A 1× screen can take exactly 2 samples per axis when the budget allows.
export function settledDensity(w,h,dpr,portable,software,maxSide){
  const native=Math.max(1,Math.min(3,dpr));
  const budget=Math.min(Math.sqrt((portable?4200000:software?5400000:8300000)/(w*h)),maxSide/Math.max(w,h));
  return Math.min(native<1.5&&2*native<=budget?2*native:native,budget);
}

// Budget for *travel*, never a limit on the device's animation refresh.
// Every shot (also detail → detail) starts on its movement surface; the
// stationary renderer still uses settledDensity() and the original vectors.
export function travelDensity(w,h,dpr,software,maxSide,factor=1){
  const target=Math.max(1,Math.min(1.5,dpr));
  const budget=software?165000:1500000;
  return Math.min(target,Math.sqrt(budget/(w*h)),maxSide/Math.max(w,h))*factor;
}

// Inverse-project the frame at both ends of the face's shallow relief.
// Sampling the camera window, not the selected hot spot, also resolves the
// adjacent stems, letters and the engraved border visible around that spot.
const bands=[[136,0,247,62],[71,62,309,166],[135,166,247,188],[0,188,380,298],
             [136,298,247,696],[95,426,136,548],[246,470,288,594]];
export function visiblePlate(v,w,h){
  const {axes:m,eye}=camera(v);
  let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity;
  for(const sx of [-3,w+3])for(const sy of [-3,h+3]){
    const u=(sx-v.cx)/v.f,d=(sy-v.cy)/v.f;
    const dx=m[0]*u+m[3]*d-m[6],dy=m[1]*u+m[4]*d-m[7],dz=m[2]*u+m[5]*d-m[8];
    for(const z of [0,8]){
      const s=(z-eye[2])/dz,x=eye[0]+s*dx,y=eye[1]+s*dy;
      l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);
    }
  }
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
  for(const [a,c,e,f] of bands){
    const x=Math.max(a,l),y=Math.max(c,t),X=Math.min(e,r),Y=Math.min(f,b);
    if(X<=x||Y<=y)continue;
    x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,X);y1=Math.max(y1,Y);
  }
  // Pad outside even the physical plate edge so a real outline never falls
  // into a coarse-to-fine fade. The material is clipped by the original mesh.
  return x0<x1&&y0<y1?[x0-3,y0-3,x1-x0+6,y1-y0+6]:null;
}
export function studyRegion(v,w,h,screenDensity,subject){
  const frame=visiblePlate(v,w,h);
  if(!frame)return null;
  const [x,y,width,height]=frame;
  // Start at 8K source density. When a tight shot on a Retina screen can
  // actually see finer samples, rasterize the same curves at that footprint.
  // A wide shot trades unused supersampling for a bounded resident window.
  const density=Math.min(Math.max(STUDY_DENSITY,v.scale*screenDensity*1.3),
    Math.sqrt(MAX_SAMPLES/(width*height)));
  const left=Math.floor(x*density),top=Math.floor(y*density);
  const r=tilesFor(left,top,Math.ceil((x+width)*density)-left,Math.ceil((y+height)*density)-top,density);
  // A long detail may have lots of visible surroundings. Even when that wide
  // window needs fewer samples, keep the selected engraving itself at 8K.
  if(subject&&density<STUDY_DENSITY){
    const [a,b,W,H]=subject,s=STUDY_DENSITY;
    const l=Math.floor(Math.max(x,a-5)*s),t=Math.floor(Math.max(y,b-5)*s);
    const R=Math.ceil(Math.min(x+width,a+W+5)*s),B=Math.ceil(Math.min(y+height,b+H+5)*s);
    if(R>l&&B>t)r.inset=tilesFor(l,t,R-l,B-t,s);
  }
  return r;
}
