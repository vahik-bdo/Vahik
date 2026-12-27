import {zones} from './zones.js';
import {outlineFor,opticalBounds} from './object-outlines.js';
import {pageMatrix,project,shot} from './camera.js';
export {zones};
import {createRenderer,flatRenderer,outline} from './relief.js';
import {settledDensity,travelDensity} from './plate-lod.js';
import {mountPlateMask} from './plate-art.js';
import {makeReplayLight} from './replay-light.js';
import {engravedGradient,graphiteFor,rgb} from './materials.js';

export async function mountCross(mount,host){
const root=mount.attachShadow({mode:'open'});
const css=document.createElement('link');
css.rel='stylesheet';
css.href=new URL('./study.css',import.meta.url);
const loaded=new Promise((resolve,reject)=>{css.onload=resolve;css.onerror=reject});
const dialog=document.createElement('dialog');
dialog.innerHTML=`<main id="study">
  <div id="veil"></div>
  <canvas id="scene" aria-label="Крест Господень"></canvas>
  <section id="panel" aria-labelledby="title" hidden>
    <button class="cross-grabber" id="crossGrab" hidden aria-label="Закрыть толкование"></button>
    <div class="top" id="handle">
      <h2 id="title"></h2>
      <button class="glass circle" id="home" aria-label="Вернуться к общему плану"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3 3 15"/></svg></button>
    </div>
    <div id="copy" aria-live="polite"></div>
    <nav>
      <button id="prev" class="glass circle" aria-label="Предыдущее толкование"><svg viewBox="0 0 24 24"><path d="m14 5-7 7 7 7"/></svg></button>
      <div id="parts"></div>
      <button id="next" class="glass circle" aria-label="Следующее толкование"><svg viewBox="0 0 24 24"><path d="m10 5 7 7-7 7"/></svg></button>
    </nav>
  </section>
</main>`;
root.append(css,dialog);
await loaded;
const $=s=>root.querySelector(s);
const study=$('#study'),veil=$('#veil'),panel=$('#panel'),copy=$('#copy'),parts=$('#parts');
// The ordinary reader uses the same engraving at native display resolution.
// The tilted study keeps its own renderer, materials, lighting and 8K tiles.
const face=document.createElementNS('http://www.w3.org/2000/svg','svg');
face.id='reader-engraving';
face.setAttribute('viewBox','0 0 380 696');
face.setAttribute('aria-hidden','true');
const {x:lightX,y:lightY,mid:lightMid}=engravedGradient;
// Use the master vectors, including the hand-cut corrections in the study.
// The glass bends a second copy of that same face only inside the hit contour.
face.innerHTML=`<defs>
  <linearGradient id="reader-cross-metal" gradientUnits="userSpaceOnUse" x2="${lightX}" y2="${lightY}">
    <stop stop-color="var(--face-light)"/><stop offset="${lightMid}" stop-color="var(--face-mid)"/><stop offset="1" stop-color="var(--face-shade)"/>
  </linearGradient>
  <mask id="reader-plate-ink" x="0" y="0" width="380" height="696" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse"
    style="mask-type:luminance" fill-rule="evenodd" stroke-linejoin="round" stroke-linecap="round"></mask>
  <rect id="reader-plate-print" width="380" height="696" mask="url(#reader-plate-ink)"/>
  <polygon id="reader-plate-outline" points="${outline.map(p=>p.join(',')).join(' ')}"/>
  <clipPath id="reader-plate-clip"><use href="#reader-plate-outline"/></clipPath>
  <g id="reader-plate-surface">
    <use href="#reader-plate-outline" fill="var(--face-cut)" stroke="var(--face-rim)" stroke-width="2.4" stroke-linejoin="round"/>
    <g clip-path="url(#reader-plate-clip)">
      <use href="#reader-plate-print" fill="var(--face-glint)" opacity=".34" transform="translate(.18 .58)"/>
      <use href="#reader-plate-print" fill="url(#reader-cross-metal)"/>
    </g>
  </g>
  <path id="reader-glass-shape"/>
  <clipPath id="reader-cross-zone"><use href="#reader-glass-shape"/></clipPath>
  <linearGradient id="reader-glass-bevel" x1="0" y1=".18" x2=".99" y2=".8">
    <stop stop-color="var(--facet-edge)"/><stop offset=".34" stop-color="var(--facet-glint)"/>
    <stop offset="1" stop-color="var(--facet-edge)"/>
  </linearGradient>
</defs>
<use href="#reader-plate-surface"/>
<g id="reader-cross-highlight">
  <g clip-path="url(#reader-cross-zone)"><use id="reader-refraction" href="#reader-plate-surface" opacity=".32"/></g>
  <g id="reader-outline-edge">
    <use href="#reader-glass-shape" fill="none" stroke="var(--facet-cut)" stroke-opacity=".65" stroke-width="3.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    <use href="#reader-glass-shape" fill="none" stroke="url(#reader-glass-bevel)" stroke-width="1.85" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
  </g>
</g>`;
mountPlateMask(face.querySelector('#reader-plate-ink'));
const highlight=face.querySelector('#reader-cross-highlight'),readerEdge=face.querySelector('#reader-outline-edge');
const glassShape=face.querySelector('#reader-glass-shape'),refraction=face.querySelector('#reader-refraction');
let marked=-1,glassShift='',hoverFlight,pressFlight;
function renderHighlight(index,level,pressed){
  if(index!==marked){
    glassShape.setAttribute('d',outlineFor(index)||'');marked=index;
  }
  if(level>0){
    // Match the small screen-space bend at the start of the original glass flight.
    const d=(.30+pressed*.22)/view.scale;
    const shift='translate('+(-.78*d)+' '+(.54*d)+')';
    if(shift!==glassShift){refraction.setAttribute('transform',shift);glassShift=shift;}
  }
  if(highlight.style.opacity!==String(level))highlight.style.opacity=String(level);
}
study.append(face);
const heading=$('#title');
const less=matchMedia('(prefers-reduced-motion: reduce)');
const stacked=matchMedia('(max-width:760px) and (orientation:portrait),(max-aspect-ratio:4/5)');

const strings={
  ru:['Слева','Справа','Солнце','Луна','Назад','Общий план','Крест Господень','Подсветить деталь'],
  en:['Left','Right','Sun','Moon','Back','Overview','The Lord’s Cross','Highlight the detail'],
  hy:['Ձախ','Աջ','Արև','Լուսին','Հետ','Ընդհանուր տեսք','Տիրոջ Խաչը','Լուսավորել մանրամասնը'],
  de:['Links','Rechts','Sonne','Mond','Zurück','Übersicht','Das Kreuz des Herrn','Detail hervorheben']
};
let ui,pairs,material;
function localize(host){
  ui=strings[host.lang]||strings.en;
  dialog.lang=host.lang;
  zones.forEach((z,i)=>{z.ru=host.captions[i]||z.ru});
  $('#home').setAttribute('aria-label',ui[5]);
  $('#crossGrab').setAttribute('aria-label',ui[5]);
  $('#scene').setAttribute('aria-label',ui[6]);
  heading.title=ui[7];
  ['prev','next'].forEach((id,i)=>$('#'+id).setAttribute('aria-label',host.labels[i]));
  pairs=new Map([[1,ui.slice(0,2)],[7,ui.slice(2,4)],[9,['NI','KA']],[16,ui.slice(0,2)]]);
  const uiStyle=getComputedStyle(mount);
  material=graphiteFor(host.theme,host.palette,uiStyle.getPropertyValue('--head').trim(),uiStyle.getPropertyValue('--warm').trim());
  for(const [part,channels] of Object.entries(material.facet))study.style.setProperty('--facet-'+part,rgb(channels));
  const {cut,rim,ink,glint}=material.metal;
  ['cut','rim','light','mid','shade','glint'].forEach((name,i)=>{
    face.style.setProperty('--face-'+name,rgb([cut,rim,...ink,glint][i]));
  });
  // Glass uses the theme's room light, not the muted metal's edge tint.
  study.classList.toggle('paper',material.daylight);
  study.style.setProperty('--glass-fill',rgb(material.glass));
  study.style.setProperty('--glass-tint',rgb(material.edgeTint));
}
localize(host);
const primary=i=>pairs.has(i-1)?i-1:i;
const order=zones.map((_,i)=>i).filter(i=>primary(i)===i);
const clamp=t=>Math.min(1,Math.max(0,t));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
const ramp=(a,b,t)=>ease(clamp((t-a)/(b-a)));
function interpolate(a,b,t){
  const result={};
  for(const key of Object.keys(b))result[key]=mix(a[key],b[key],t);
  return result;
}
let selected=-1,view,motion,frame,width,height;
let lensState={cx:0,cy:0,width:1,height:1,index:0,amount:0,morph:1};
let renderer,hovered=-1;
const replayLight=makeReplayLight(study,less);
function setup(){
  try{renderer=createRenderer($('#scene'))}
  catch(error){console.error(error);renderer=flatRenderer($('#scene'))}
  renderer.prime?.(material);
}
setup();
const scene=$('#scene');
scene.addEventListener('webglcontextlost',event=>{event.preventDefault();renderer.focus(-1)});
scene.addEventListener('webglcontextrestored',()=>{setup();size()});

function fillPanel(index){
  const {ru:[title,text],o}=zones[index];
  heading.textContent=title;
  dialog.setAttribute('aria-label',title);
  copy.replaceChildren();
  // Show the source inscription only if the explanation doesn't already quote it.
  const lines=index===4||index===11?o:index===5||index===3?o:[];
  for(const line of lines){
    const quote=document.createElement('blockquote');
    quote.textContent=line;quote.lang='ru';
    copy.append(quote);
  }
  const p=document.createElement('p');
  p.textContent=text;copy.append(p);copy.scrollTop=0;
  parts.replaceChildren();
  const key=primary(index);
  pairs.get(key)?.forEach((name,k)=>{
    const b=document.createElement('button');
    b.textContent=name;b.setAttribute('aria-pressed',String(index===key+k));
    b.onclick=()=>{if(selected!==key+k)openDetail(key+k);else replay()};
    parts.append(b);
  });
}

// Show the pressed glass in place while the pointer is held. A scroll or
// a cancelled tap releases it without moving the reader or the camera.
function takeHover(){
  if(!hoverFlight)return;
  const {start,from,to,animation}=hoverFlight;
  view.hover=mix(from,to,ease(clamp((performance.now()-start)/155)));
  animation.cancel();hoverFlight=null;
}
function press(index){
  if(readerLift)return;
  if(dialog.open||!view)return;
  if(index<0&&!lensState.amount)return;
  const prevOpacity=Number(getComputedStyle(highlight).opacity);
  pressFlight?.cancel();pressFlight=null;takeHover();
  if(index>=0)renderer.warm(index);
  if(index<0)lensState.amount=0;
  else{
    lensState=glassAt(view,{index},0);
    lensState.amount=.48;
  }
  render();
  if(!less.matches){const target=Number(highlight.style.opacity);pressFlight=highlight.animate([{opacity:prevOpacity},{opacity:target}],{duration:125,easing:'ease-out'});const run=pressFlight;run.onfinish=()=>{if(pressFlight===run)pressFlight=null};}
}
function hover(index){
  if(dialog.open||readerLift||hovered===index||!view)return;
  pressFlight?.cancel();pressFlight=null;takeHover();hovered=index;
  if(index>=0)renderer.warm(index);
  if(index>=0&&index!==lensState.index){
    lensState.index=index;view.hover=0;
  }
  const from=view.hover,to=index<0?0:1;
  const startLevel=Math.min(1,from*.72+lensState.amount);
  view.hover=to;render();
  if(less.matches||from===to)return;
  // The mask, refracted engraving and contour are static during a hover.
  // Let the browser animate just opacity instead of repainting JS each RAF.
  // With evenly spaced x controls this cubic is the original smoothstep.
  const animation=highlight.animate([{opacity:startLevel},{opacity:Math.min(1,to*.72+lensState.amount)}],
    {duration:155,easing:'cubic-bezier(.3333333333,0,.6666666667,1)'});
  hoverFlight={animation,start:performance.now(),from,to};
  animation.onfinish=()=>{if(hoverFlight?.animation===animation)hoverFlight=null;};
}
let home;
const layers=[];
function releasePage(){
  for(const el of layers){
    el.classList.remove('cross-layer');
    el.style.removeProperty('--cross-pivot');


    for(const [name,value,priority] of el._cameraRestore){
      if(value)el.style.setProperty(name,value,priority);else el.style.removeProperty(name);
    }
    delete el._cameraRestore;delete el._cameraBase;delete el._cameraAlpha;
  }
  layers.length=0;
  study.classList.remove('settled');
  home=null;
}
function capturePage(){
  releasePage();
  // Read layout only before movement. Measuring a transformed cross again
  // would feed the camera's own movement back into the return destination.
  home=overview();
  const elements=document.querySelectorAll('body > :is(#text,#fold,#dock,#bar,#brRail,.site-foot)');
  const initial=Array.from(elements,el=>{
    const rect=el.getBoundingClientRect();
    const {transform,opacity}=getComputedStyle(el);
    return {el,rect,base:transform,opacity};
  });
  for(const {el,rect,base,opacity} of initial){
    el._cameraRestore=['transform','opacity'].map(k=>[k,el.style.getPropertyValue(k),el.style.getPropertyPriority(k)]);
    el._cameraBase=base==='none'?'':base+' ';el._cameraAlpha=Number(opacity);
    el.style.setProperty('--cross-pivot',(home.cx-rect.left)+'px '+(home.cy-rect.top)+'px');

    el.classList.add('cross-layer');
    layers.push(el);
  }
}
function overview(){
  if(home)return home;
  const r=mount.getBoundingClientRect();
  return {x:190,y:348,cx:dialog.open?r.left+r.width/2:width/2,
    cy:dialog.open?r.top+r.height/2:height/2,scale:r.width/380,yaw:0,pitch:0,
    f:Math.max(innerHeight,innerWidth*.78)*1.6,detail:0,hover:0,focus:0,light:0,exposure:1,accent:0,phase:1};
}
// Project the part through the same camera that renders the plate. The
// glass stays attached at both ends, including a reversal mid-flight.
function glassAt(v,box,k=0){
  const [x,y,w,h]=opticalBounds(box.index);
  const {cx,cy,widthScale,heightScale}=project(v,x+w/2,y+h/2,shot(box.index).focus);
  if(k===0)return {index:box.index,cx,cy,width:w*widthScale,height:h*heightScale,amount:0,morph:0};
  return {index:box.index,cx:mix(cx,box.cx,k),cy:mix(cy,box.cy,k),
    width:mix(Math.min(w*widthScale,box.width),box.width,k),
    height:mix(Math.min(h*heightScale,box.height),box.height,k),
    amount:1,morph:k};
}
function panelLens(index){
  panel.style.transform='';
  panel.style.height='';
  const r=panel.getBoundingClientRect();
  return {index,cx:r.left+r.width/2,cy:r.top+r.height/2,width:r.width,height:r.height,amount:1,morph:1};
}
function layout(index,glass){
  const v=overview();
  if(index<0)return v;
  const [x,y,w,h]=zones[index].b;
  const right=stacked.matches?width:glass.cx-glass.width*.5;
  const bottom=stacked.matches?glass.cy-glass.height*.5:height;
  // Keep the surroundings of an inscription visible without leaving a small
  // seal or face stranded in a distant shot. Long inscriptions still fit whole.
  const span=Math.max(w,h),context=Math.min(150,Math.max(64,56+span*.55));
  const scale=Math.min(right/Math.max(context,w*1.18),bottom/Math.max(context,h*1.26),span<64?8.2:6.4);
  return {...v,...shot(index),x:x+w*.5,y:y+h*.5,cx:right*(.51+(x+w/2-190)*.00056),
    cy:bottom*(.49+(y+h/2-348)*.00029),scale,accent:1,detail:1};
}
function render(){
  if(dialog.open){
    const fade=1-ramp(.14,.72,view.detail);
    // Once the page has left the shot, don't composite the entire chapter
    // or re-blur the backdrop while switching between details.
    if(fade>0||!study.classList.contains('settled')){
      const matrix=pageMatrix(view,home).toString();
      for(const el of layers){
        el.style.setProperty('transform',el._cameraBase+matrix,'important');
        el.style.setProperty('opacity',el._cameraAlpha*fade,'important');
      }
      veil.style.opacity=ramp(.02,.46,view.detail);
      study.classList.toggle('settled',fade===0);
    }
  }
  if(dialog.open)renderer(view,width,height,lensState,material,!motion);
  else renderHighlight(lensState.index,Math.min(1,view.hover*.72+lensState.amount),lensState.amount);
}
function finish(shine=false){
  motion=null;
  study.classList.remove('moving');

  panel.hidden=selected<0;
  panel.inert=panel.hidden;
  panel.style.transform='';
  panel.style.height='';
  panel.style.opacity=panel.hidden?0:1;
  if(selected>=0){
    prepare(selected,view);
    if(shine)replayLight.play(selected,view,scene.dataset.render);
  }
  else renderer.focus(-1);
  if(selected<0&&dialog.open){
    releasePage();
    dialog.close();
    document.documentElement.classList.remove('cross-reading','cross-lamp-away');
    size();
  }
}
function animate(time){
  if(!motion)return;
  const {start,duration,from,to,source,box,enter,exit,opacity}=motion;
  if(time<start){
    frame=requestAnimationFrame(animate);
    return;
  }
  adaptTravel(time);
  const t=clamp((time-start)/duration);
  // One continuous sweep with the long, soft landing of VAHE-Engraved.
  const u=.5*(t*t*t*(t*(6*t-15)+10)+1-(1-t)**4*(1+4*t));
  const zoom=Math.exp(mix(Math.log(from.scale),Math.log(to.scale),u));
  const aim=u*to.scale/mix(from.scale,to.scale,u);
  view=interpolate(from,to,u);
  view.x=mix(from.x,to.x,aim);view.y=mix(from.y,to.y,aim);
  view.scale=zoom;
  view.light+=(.22-from.light)*Math.sin(u*Math.PI);
  if(enter||exit){
    const k=enter?ramp(.035,.865,t):source.morph*(1-ramp(0,.9,t));
    lensState=glassAt(view,exit&&source.morph===1?source:box,k);
    if(enter){
      lensState.amount=ramp(.035,.45,t);
      panel.style.opacity=ramp(.53,.83,t);
      // The selected feature remains anchored as the clear pane emerges.
      view.hover=from.hover*(1-ramp(.12,.55,t));
      view.accent=ramp(.10,.47,t);
      view.phase=ramp(.34,.98,t);
    }else{
      // A close can interrupt a change of card height or a text fade.
      lensState.amount=source.amount*(1-ramp(.74,.94,t));
      panel.style.opacity=opacity*(1-ramp(0,.2,t));
      view.accent=Math.min(from.accent,ramp(.12,.6,view.detail));
    }
  }else{
    // Change masks only while the previous highlight is fully faded.
    lensState=interpolate(source,box,ramp(0,.62,t));
    lensState.index=t<.2?source.index:box.index;
    view.accent=t<.2?from.accent*(1-ramp(0,.2,t)):ramp(.2,.62,t);
    view.phase=t<.2?from.phase:ramp(.28,1,t);
  }
  // Drive one restrained optical pulse on the existing camera clock.
  // This never owns a frame loop and is absent for reduced-motion.
  const rise=enter?ramp(.13,.39,t):ramp(0,.22,t);
  const fall=1-ramp(enter?.55:.43,.92,t);
  lensState.flow=mix(source.flow||0,rise*fall,ramp(0,.15,t));
  const sweep=ramp(.08,.86,t);
  lensState.flowX=mix(source.flowX??sweep,exit?1-sweep:sweep,ramp(0,.17,t));
  if(enter||exit){
    const dx=lensState.cx-box.cx,dy=lensState.cy-box.cy;
    const base=stacked.matches?'translateX(50%)':'translateY(-50%)';
    const scale=Math.min(lensState.width/box.width,lensState.height/box.height);
    panel.style.transform=base+' translate('+dx+'px,'+dy+'px) scale('+scale+')';
  }else{
    // The card is anchored at its centre on desktop and bottom on mobile.
    // Let only its height change, keeping text and arrows at native size.
    panel.style.height=lensState.height+'px';
  }
  if(t<1){
    render();
    frame=requestAnimationFrame(animate);
  }else{
    view=to;lensState=exit?glassAt(to,box):box;
    finish(!exit);
    if(dialog.open)settleFrame();
  }
}
function settleFrame(){
  // Land at native density immediately; the worker refines only engraving
  // coverage at that same size, without a second canvas resize or camera cut.
  measure();render();
}
function resolveDensity(){
  return settledDensity(width,height,devicePixelRatio,stacked.matches,renderer.software,renderer.maxSide||4096);
}
function prepare(index,target,betweenDetails=false){
  // Start the final camera window during the flight. A previous window is
  // cancelled on selection change; idle work never changes the reader view.
  renderer.focus(index,(ok=true)=>{
    if(dialog.open&&!motion){if(ok)settleFrame();else{measure();render();}}
  },target,width,height,resolveDensity(),()=>betweenDetails||!motion,betweenDetails,material);
}
function transition(index,enter,exit,opacity){
  replayLight.clear();cancelAnimationFrame(frame);
  const box=panelLens(exit?lensState.index:index);
  const to=layout(index,box);
  // The page is already behind the card on detail-to-detail moves. Stream
  // one original on-thread tile per idle slot during this flight; as in the
  // original study, the next sharp frame can already be ready at landing.
  if(!exit)prepare(index,to,!enter);
  if(less.matches){
    view=to;lensState=exit?glassAt(to,box):box;
    finish();if(dialog.open)settleFrame();return;
  }
  // Measure the target without exposing its height before the next camera frame.
  if(!enter&&!exit)panel.style.height=lensState.height+'px';
  if(!enter)measure(true);
  const distance=Math.hypot(to.x-view.x,to.y-view.y);
  motion={from:view,to,source:lensState,box,opacity,start:performance.now(),enter,exit,
    lastFrame:0,misses:0,resized:false,duration:enter?1550:exit?Math.max(240,1120*Math.sqrt(view.detail)):Math.min(1650,720+distance*1.5)};
  study.classList.add('moving');
  panel.inert=enter||exit;
  frame=requestAnimationFrame(animate);
}
let travelFactor=1,fastRefresh=false;
function adaptTravel(time){
  const m=motion,last=m.lastFrame;m.lastFrame=time;
  if(!last||m.resized)return;
  const dt=time-last;
  if(dt>4&&dt<12)fastRefresh=true;
  // A steady 60 Hz screen must not be mistaken for a struggling 120 Hz one.
  // Learn for the next flight. Never reallocate buffers or lower resolution
  // halfway through a visible camera move.
  if(dt<=(fastRefresh?12.5:22)){m.misses=0;return;}
  if(++m.misses>=3&&time-m.start>125&&time-m.start<m.duration*.72&&travelFactor>.85){
    travelFactor=Math.max(.85,travelFactor*.92);m.resized=true;
  }
}
function measure(moving=false){
  width=study.clientWidth;height=study.clientHeight;
  if(!width||!height)return false;
  // Keep motion economical; restore a native-density detail frame on capable
  // displays. 8K describes the engraving, not a compulsory 33 MP framebuffer.
  const maxSide=renderer.maxSide||4096;
  const density=dialog.open
    ? (moving ? travelDensity(width,height,devicePixelRatio,renderer.software,maxSide,travelFactor) : resolveDensity())
    : 0; // hidden scene; the reader is the native SVG
  const w=Math.max(1,Math.round(width*density)),h=Math.max(1,Math.round(height*density));
  if(scene.width!==w)scene.width=w;
  if(scene.height!==h)scene.height=h;
  return true;
}
function size(){
  if(!measure())return;
  replayLight.clear();cancelAnimationFrame(frame);

  takeHover();hovered=-1;
  if(dialog.open)capturePage();
  if(selected>=0)panel.hidden=false;
  lensState=selected<0?{...lensState,amount:0}:panelLens(selected);
  view=layout(selected,lensState);
  finish();render();
}
let readerLift=null,leadIndex=-1;
function cancelLead(){
  document.documentElement.classList.remove('cross-preparing');
  readerLift?.cancel();readerLift=null;leadIndex=-1;
}
// Paint the response on the reader before any cold WebGL work. Only the
// decorative SVG stroke moves; the engraved face and touch region don't.
function requestOpen(index){
  if(index<0||dialog.open||less.matches||document.hidden||!readerEdge.animate||!view){
    cancelLead();openDetail(index);return;
  }
  if(readerLift&&leadIndex===index)return;
  const prevOpacity=Number(getComputedStyle(highlight).opacity);
  pressFlight?.cancel();pressFlight=null;cancelLead();takeHover();leadIndex=index;
  // Build the page layers during the short press response, before camera motion.
  document.documentElement.classList.add('cross-preparing');
  renderer.warm(index);
  renderHighlight(index,1,.40);
  // An aligned glass response, never shifting the edge away from its object.
  const jump=highlight.animate([{opacity:prevOpacity},{opacity:1}],{duration:155,easing:'cubic-bezier(.25,.65,.35,1)'});
  readerLift=jump;
  jump.onfinish=()=>{if(readerLift===jump){cancelLead();openDetail(index)}};
}
less.addEventListener('change',()=>{
  if(!less.matches||!readerLift)return;
  const i=leadIndex;cancelLead();if(!document.hidden)openDetail(i);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&readerLift){cancelLead();renderHighlight(-1,0,0)}});
function openDetail(index){
  if(index===selected)return;
  renderer.focus(-1);
  if(index>=0)renderer.warm(index);
  const enter=selected<0,exit=index<0;
  if(enter&&!dialog.open){
    takeHover();
    document.documentElement.classList.add('cross-reading');
    dialog.showModal();
    measure(!less.matches);
    capturePage();
    const light=less.matches?0:Math.max(.72,hovered===index?view.hover:0);
    hovered=-1;
    view={...overview(),hover:light};
    lensState.index=index;
    // Draw the first canvas frame in this same task, before the browser paints the open dialog:
    // the reader face is hidden at that moment, so nothing may be missing for even one frame.
    {const keep=lensState;lensState={...keep,amount:0};try{render()}catch(_){}lensState=keep;}
  }
  const opacity=exit?Number(getComputedStyle(panel).opacity):0;
  for(const el of [heading,copy,parts])el.getAnimations().forEach(a=>a.cancel());
  const previous=selected;
  selected=index;
  document.documentElement.classList.toggle('cross-lamp-away',!exit);
  study.classList.toggle('detail',!exit);
  panel.hidden=false;
  if(!exit){
    panel.style.opacity=enter?0:1;
    if(!enter&&primary(previous)===primary(index)){
      [...parts.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(primary(index)+i===index)));
    }else{
      fillPanel(index);
      if(!enter&&!less.matches){
        for(const el of [heading,copy,parts]){
          el.animate([{opacity:0},{opacity:1}],{delay:145,duration:230,easing:'ease-in-out',fill:'backwards'});
        }
      }
    }
  }
  transition(index,enter,exit,opacity);
}
function step(dir){
  const pos=order.indexOf(primary(selected));
  openDetail(order[(pos+dir+order.length)%order.length]);
}
$('#home').onclick=()=>openDetail(-1);
$('#prev').onclick=()=>step(-1);
$('#next').onclick=()=>step(1);
let swipe;
const handle=$('#handle'),grab=$('#crossGrab');
function syncGrab(){grab.hidden=!stacked.matches;$('#home').hidden=stacked.matches;}
stacked.addEventListener('change',syncGrab);syncGrab();
let grabStart=null;
grab.onclick=()=>openDetail(-1);
grab.onpointerdown=e=>{grab.setPointerCapture(e.pointerId);grabStart=e.clientY};
grab.onpointerup=e=>{if(grabStart!==null&&e.clientY-grabStart>18)openDetail(-1);grabStart=null};
grab.onpointercancel=()=>{grabStart=null};
handle.onpointerdown=e=>{
  if(e.target.closest('button'))return;
  handle.setPointerCapture(e.pointerId);
  swipe={x:e.clientX,y:e.clientY};
};
handle.onpointercancel=()=>{swipe=null};
handle.onpointerup=e=>{
  if(!swipe)return;
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
  swipe=null;
  if(dy>30)openDetail(-1);
  else if(Math.hypot(dx,dy)<6)replay();

};
function replay(){
  if(selected<0||motion||less.matches)return;
  replayLight.play(selected,view,scene.dataset.render);
}
// Route native dialog dismissal (including mobile Back) through the return
// animation. Do not forward key presses to the reader behind the dialog.
dialog.oncancel=e=>{e.preventDefault();openDetail(-1)};
dialog.onkeydown=e=>e.stopPropagation();
window.addEventListener('resize',size);
less.addEventListener('change',size);
new ResizeObserver(()=>{if(!dialog.open)size()}).observe(mount);
size();
return {
  open:requestOpen,hover,press,
  refresh(settings){
    localize(settings);renderer.prime?.(material);
    if(selected>=0)fillPanel(selected);
    if(!motion)size();
  }
};
}
