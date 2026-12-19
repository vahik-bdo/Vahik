import {camera,plateHeight} from './camera.js';
import {outlinePoints} from './object-outlines.js';

// A small projected vector mask and a moving compositor layer. No canvas
// readback, full-plate re-rasterization, render loop, or 8K texture upload.
export function makeReplayLight(study,less){
  const layer=document.createElement('div'),beam=document.createElement('div');
  layer.id='replay-light';layer.setAttribute('aria-hidden','true');layer.hidden=true;
  beam.className='replay-beam';layer.append(beam);study.insertBefore(layer,study.querySelector('#panel'));
  let animation=null,pose=null;
  function clear(){
    animation?.cancel();animation=null;layer.hidden=true;layer.removeAttribute('data-effect');
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()});
  less.addEventListener('change',()=>{if(less.matches)clear()});
  function available(){
    return !less.matches&&!document.hidden&&!!layer.animate
      &&(CSS.supports('mask-image','linear-gradient(white,white)')||CSS.supports('-webkit-mask-image','linear-gradient(white,white)'));
  }
  function place(index,v,render){
    if(pose?.index===index&&pose.view===v&&pose.render===render)return true;
    const lines=outlinePoints(index),{axes:m}=camera(v),perspective=render==='3d';
    if(!lines.length)return false;
    let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity;
    const screen=lines.map(line=>line.map(([x,y])=>{
      const dx=x-v.x,dy=y-v.y,dz=perspective?plateHeight(x,y)-v.focus:0;
      const depth=dx*m[6]+dy*m[7]+dz*m[8];
      const scale=perspective?v.f/(v.f/v.scale-depth):v.scale;
      const px=v.cx+(dx*m[0]+dy*m[1]+dz*m[2])*scale,py=v.cy+(dx*m[3]+dy*m[4]+dz*m[5])*scale;
      l=Math.min(l,px);t=Math.min(t,py);r=Math.max(r,px);b=Math.max(b,py);
      return [px,py];
    }));
    const sw=study.clientWidth,sh=study.clientHeight;
    if(!Number.isFinite(l+t+r+b)||r<0||b<0||l>sw||t>sh)return false;
    // Use only the on-screen extent. Never allocate a full-scene mask when a
    // long inscription is partly off screen at high zoom.
    l=Math.max(0,Math.floor(l-3));t=Math.max(0,Math.floor(t-3));
    r=Math.min(sw,Math.ceil(r+3));b=Math.min(sh,Math.ceil(b+3));
    const w=r-l,h=b-t;
    if(w<2||h<2)return false;
    const d=screen.map(line=>'M'+line.map(([x,y])=>(x-l).toFixed(2)+' '+(y-t).toFixed(2)).join('L')+'Z').join('');
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><path fill="none" stroke="white" stroke-linejoin="round" stroke-width="1.85" d="'+d+'"/></svg>';
    layer.style.left=l+'px';layer.style.top=t+'px';layer.style.width=w+'px';layer.style.height=h+'px';
    layer.style.maskImage=layer.style.webkitMaskImage='url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
    pose={index,view:v,render};return true;
  }
  function animate(target,keyframes,timing){
    animation=target.animate(keyframes,timing);
    const thisRun=animation;
    animation.onfinish=()=>{if(animation===thisRun)clear()};
  }
  function play(index,v,render){
    if(!available()||!place(index,v,render))return false;
    clear();layer.hidden=false;layer.dataset.effect='sheen';
    animate(beam,[
      {transform:'translateX(-98%) skewX(-16deg)',opacity:0,offset:0},
      {opacity:.66,offset:.22},
      {opacity:.61,offset:.68},
      {transform:'translateX(98%) skewX(-16deg)',opacity:0,offset:1}
    ],{duration:1060,easing:'cubic-bezier(.24,.09,.69,.94)',fill:'both'});
    return true;
  }
  return {play,clear};
}
