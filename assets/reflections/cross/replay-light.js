import {camera} from './camera.js';
import {paintPlate} from './plate-art.js';
import {rgb} from './materials.js';

// A little reflected light over the selected carving; the stationary native
// WebGL/vector frame stays untouched. Only the light moves, not the plate.
export function makeReplayLight(study,zones){
  const layer=document.createElement('div'),beam=document.createElement('div');
  layer.id='replay-light';layer.setAttribute('aria-hidden','true');layer.hidden=true;
  beam.className='replay-beam';layer.append(beam);study.insertBefore(layer,study.querySelector('#panel'));
  let key,animation,image='';
  function clear(){
    animation?.cancel();animation=null;layer.hidden=true;key=null;image='';
    layer.style.maskImage=layer.style.webkitMaskImage='';
  }
  function play(index,v,material,useLayer){
    // Small, fast hardware surfaces can keep the original full-light shader.
    // Large or late frames and software paths only need the local light.
    if(!useLayer||!beam.animate||!CSS.supports('mask-image','linear-gradient(white,white)')&&!CSS.supports('-webkit-mask-image','linear-gradient(white,white)'))return false;
    const zone=zones[index],[x,y,w,h]=zone.b;
    // Project the original plate coordinates, including the tilted focal
    // plane. The optical addition is masked by the very same signed cuts.
    if(key!==v){
      try{
        const d=Math.min(Math.max(1,v.scale*Math.min(devicePixelRatio,3)),16,Math.sqrt(260000/(w*h)));
        const tile=document.createElement('canvas');tile.width=Math.ceil(w*d);tile.height=Math.ceil(h*d);
        const ctx=tile.getContext('2d');
        ctx.setTransform(tile.width/w,0,0,tile.height/h,-x*tile.width/w,-y*tile.height/h);
        ctx.clip(new Path2D(zone.p));paintPlate(ctx);
        image='url("'+tile.toDataURL('image/png')+'")';tile.width=0;
      }catch{return false;}
      const {axes:m}=camera(v),dx=x-v.x,dy=y-v.y;
      const qx=-v.scale*m[6]/v.f,qy=-v.scale*m[7]/v.f,q0=1+qx*dx+qy*dy;
      const matrix=[v.cx*qx+v.scale*m[0],v.cy*qx+v.scale*m[3],0,qx,
        v.cx*qy,v.cy*qy+v.scale*m[4],0,qy,0,0,1,0,
        v.cx*q0+v.scale*m[0]*dx,v.cy*q0+v.scale*(m[3]*dx+m[4]*dy),0,q0];
      layer.style.width=w+'px';layer.style.height=h+'px';layer.style.transform='matrix3d('+matrix.join(',')+')';
      layer.style.maskImage=layer.style.webkitMaskImage=image;
      beam.style.color=rgb(material.metal.glint,material.daylight?.19:.27);key=v;
    }
    animation?.cancel();layer.hidden=false;
    // Same diagonal band and smoothstep trajectory as the 3D light:
    // x + .26*y + .28 - 1.82*phase. Gaussian samples in the CSS gradient.
    const skew=' skewX('+(-Math.atan(.26*w/h))+'rad)';
    animation=beam.animate([{transform:'translateX(-91%)'+skew},{transform:'translateX(91%)'+skew}],
      {duration:900,easing:'cubic-bezier(.3333333333,0,.6666666667,1)'});
    animation.onfinish=()=>{layer.hidden=true;animation=null;};
    return true;
  }
  return {play,clear};
}
