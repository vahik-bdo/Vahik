'use strict';
const $=s=>document.querySelector(s);
const study=$('#study'),panel=$('#panel'),copy=$('#copy'),parts=$('#parts');
const hitMap=$('#zones'),list=$('#list'),browse=$('#browse'),focusButton=$('#focus');
const less=matchMedia('(prefers-reduced-motion: reduce)');
const stacked=matchMedia('(max-width:760px) and (orientation:portrait),(max-aspect-ratio:4/5)');
const host=window.frameElement?.crossData;
const strings={
  ru:['Толкования','Слева','Справа','Солнце','Луна','Назад','Общий план','Скрыть интерфейс','Показать интерфейс'],
  en:['Commentary','Left','Right','Sun','Moon','Back','Overview','Hide controls','Show controls'],
  hy:['Մեկնություններ','Ձախ','Աջ','Արև','Լուսին','Հետ','Ընդհանուր տեսք','Թաքցնել','Ցույց տալ'],
  de:['Deutungen','Links','Rechts','Sonne','Mond','Zurück','Übersicht','Ausblenden','Einblenden']
};
const ui=strings[host?.lang] || (host?strings.en:strings.ru);
if(host){
  document.documentElement.lang=host.lang;
  zones.forEach((z,i)=>{z.ru=host.captions[i]||z.ru});
  $('#back').hidden=false;
  $('#back').onclick=()=>window.frameElement.parentElement.close();
  $('#back').setAttribute('aria-label',ui[5]);
  $('#home').setAttribute('aria-label',ui[6]);
  focusButton.setAttribute('aria-label',ui[7]);
  ['prev','next','dismiss'].forEach((id,i)=>$('#'+id).setAttribute('aria-label',host.labels[i]));
  $('#listTitle').textContent=ui[0];
  browse.lastChild.textContent=ui[0];
  picker.hidden=true;
  const theme={'warm-parchment':2,ice:1,forest:3,bordeaux:4,dusk:5,'dark-sky':6,'blue-dark':6};
  material=finishes[theme[host.theme]??0];
  study.classList.toggle('paper',material.room[1]>.43);
}
const pairs=new Map([
  [1,ui.slice(1,3)], [7,ui.slice(3,5)], [9,['NI','KA']], [16,ui.slice(1,3)]
]);
const primary=i=>pairs.has(i-1)?i-1:i;
const order=zones.map((_,i)=>i).filter(i=>primary(i)===i);
const clamp=t=>Math.min(1,Math.max(0,t));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
function interpolate(a,b,t){
  const result={};
  for(const key of Object.keys(b))result[key]=mix(a[key],b[key],t);
  return result;
}
let selected=-1,quiet=false,view,motion,frame,width,height,pressed;
let lensState={cx:0,cy:0,width:1,height:1,index:0,amount:0,morph:1};
let renderer;
function setup(){
  try{renderer=createRenderer($('#scene'))}
  catch(error){console.error(error);renderer=flatRenderer($('#scene'))}
}
setup();
const scene=$('#scene');
scene.addEventListener('webglcontextlost',event=>event.preventDefault());
scene.addEventListener('webglcontextrestored',()=>{setup();size()});

const paths=zones.map((zone,index)=>{
  const node=document.createElementNS('http://www.w3.org/2000/svg','path');
  node.setAttribute('d',zone.p);
  node.setAttribute('role','button');
  node.setAttribute('tabindex','0');
  const pair=pairs.get(primary(index));
  node.setAttribute('aria-label',zone.ru[0]+(pair?' · '+pair[index-primary(index)]:''));
  node.dataset.index=index;
  hitMap.append(node);
  return node;
});
for(const i of order){
  const button=document.createElement('button');
  button.textContent=zones[i].ru[0];
  button.onclick=()=>{list.close();openDetail(i)};
  $('#choices').append(button);
}
function fillPanel(index){
  const {ru:[title,text],o}=zones[index];
  $('#title').textContent=title;
  document.title=title+' · VAHE';
  copy.replaceChildren();
  // Show the source inscription only if the explanation doesn't already quote it.
  const lines=index===4||index===11?o:index===5||index===3?o:[];
  for(const line of lines){
    const quote=document.createElement('blockquote');
    quote.textContent=line;
    copy.append(quote);
  }
  const p=document.createElement('p');
  p.textContent=text;copy.append(p);copy.scrollTop=0;
  parts.replaceChildren();
  const key=primary(index);
  if(!pairs.has(key)){
    const menu=document.createElement('button');
    menu.textContent=ui[0];
    menu.onclick=()=>list.showModal();
    parts.append(menu);
  }
  pairs.get(key)?.forEach((name,k)=>{
    const b=document.createElement('button');
    b.textContent=name;b.setAttribute('aria-pressed',String(index===key+k));
    b.onclick=()=>{if(selected!==key+k)openDetail(key+k)};
    parts.append(b);
  });
}

function overview(){
  const space=height<500?72:124;
  const scale=Math.min((height-space-18)/696,(width-44)/380);
  return {x:190,y:348,cx:width/2,cy:(height-space*.48)*.5,
    f:Math.max(height,width*.78)*1.6,scale,yaw:0,pitch:0,detail:0,focus:0,light:0,exposure:1,accent:0,phase:1};
}
// Keep the full artwork on the same plane as the SVG touch map.
function placeMap(){
  const v=overview();
  Object.assign(hitMap.style,{width:380*v.scale+'px',height:696*v.scale+'px',
    left:v.cx-190*v.scale+'px',top:v.cy-348*v.scale+'px'});
  paths.forEach((path,i)=>{
    const size=Math.min(...zones[i].b.slice(2))*v.scale;
    path.style.strokeWidth=Math.max(1,Math.min(12,(32-size)/v.scale));
  });
}
function sourceLens(index){
  const [x,y,w,h]=zones[index].b,v=overview();
  return {index,cx:v.cx+(x+w/2-190)*v.scale,cy:v.cy+(y+h/2-348)*v.scale,
    width:w*v.scale,height:h*v.scale,amount:1,morph:0};
}
function panelLens(index){
  panel.style.transform="";
  const r=panel.getBoundingClientRect();
  return {index,cx:r.left+r.width/2,cy:r.top+r.height/2,width:r.width,height:r.height,amount:1,morph:1};
}
function layout(index,glass){
  const v=overview();
  if(index<0)return v;
  const [x,y,w,h]=zones[index].b;
  const right=stacked.matches||quiet?width:glass.cx-glass.width*.5;
  const bottom=stacked.matches&&!quiet?glass.cy-glass.height*.5:height;
  const lower=index>=12&&index<=18;
  const scale=Math.min(right/Math.max(lower?138:166,w*1.18),
    (bottom-(lower?74:0))/Math.max(lower?119:162,h*1.2),lower?5:4.4);
  const angle=[.23,.32,-.32,.17,-.22,.08,.18,.39,-.39,.34,-.34,.09,.095,-.095,.08,-.045,.13,-.13,.085,-.28];
  const tilt=[.15,.11,.11,.12,.09,-.16,.13,.13,.13,-.11,-.11,-.21,-.035,-.035,-.06,-.025,-.055,-.055,-.055,-.21];
  return {...v,x:x+w*.5,y:y+h*.5,cx:right*(.51+(x+w/2-190)*.00056),cy:lower?bottom*.5+24:bottom*(.49+(y+h/2-348)*.00029),
    scale,accent:quiet?0:1,yaw:angle[index],pitch:tilt[index],detail:1,focus:index===0||index===19?5:1};
}
function render(){
  renderer(view,width,height,lensState);
}
function finish(){
  const focus=motion?.focus;motion=null;
  study.classList.remove('moving');
  hitMap.toggleAttribute("hidden",selected>=0||quiet);
  panel.hidden=selected<0||quiet;
  panel.inert=panel.hidden;
  panel.style.transform='';
  panel.style.opacity=panel.hidden?0:1;
  browse.disabled=selected>=0||quiet;
  focus?.focus({preventScroll:true});
}
function animate(time){
  if(!motion)return;
  const {start,duration,from,to,source,dest,enter,exit,box}=motion;
  const t=clamp((time-start)/duration);
  // One acceleration and one long deceleration. No intermediate stop or orbit.
  const u=1-(1-t)**3*(1+3*t);
  const aim=u*to.scale/(from.scale*(1-u)+to.scale*u);
  view=interpolate(from,to,u);
  view.x=mix(from.x,to.x,aim);view.y=mix(from.y,to.y,aim);
  view.scale=Math.exp(mix(Math.log(from.scale),Math.log(to.scale),u));
  view.light+=.22*Math.sin(u*Math.PI);
  if(to.accent){
    view.accent=ease(clamp((t-.22)/.32));
    view.phase=ease(clamp((t-.34)/.64));
  }
  const g=enter?clamp((t-.035)/.83):exit?clamp(t/.9):u;
  const k=enter||exit?ease(g):ease(clamp(t*2.4));
  lensState=interpolate(source,dest,k);
  lensState.index=dest.index;
  if(enter||exit){
    // A small elastic stretch along the direction of travel.
    const stretch=Math.sin(k*Math.PI)*.085;
    const vertical=Math.abs(dest.cy-source.cy)>Math.abs(dest.cx-source.cx);
    lensState.width*=1+(vertical?-stretch:stretch);
    lensState.height*=1+(vertical?stretch:-stretch);
    if(exit&&!quiet)lensState.amount=source.amount*(1-ease(clamp((t-.8)/.2)));
    panel.style.opacity=enter?ease(clamp((t-.53)/.3)):1-ease(clamp(t/.2));
  }
  // Keep the DOM text and controls locked to the optical surface, including
  // changes of height when navigating from a short to a long explanation.
  const dx=lensState.cx-box.cx,dy=lensState.cy-box.cy;
  const base=stacked.matches?'translateX(50%)':'translateY(-50%)';
  const scale=Math.min(lensState.width/box.width,lensState.height/box.height);
  panel.style.transform=base+' translate('+dx+'px,'+dy+'px) scale('+scale+')';
  render();
  if(t<1)frame=requestAnimationFrame(animate);
  else{view=to;lensState=dest;finish()}
}
function transition(index,enter=false,exit=false){
  cancelAnimationFrame(frame);
  const box=panelLens(index);
  const dest=index<0?sourceLens(lensState.index):{...box};
  if(index<0||quiet)dest.amount=0;
  const to=layout(index,dest);
  if(less.matches){
    view=to;lensState=dest;finish();render();return;
  }
  const distance=Math.hypot(to.x-view.x,to.y-view.y);
  motion={from:view,to,source:lensState,dest,box,start:performance.now(),enter,exit,
    duration:enter?1120:exit?860:Math.min(1240,560+distance*1.34)};
  hitMap.setAttribute("hidden","");
  study.classList.add('moving');
  panel.inert=enter||exit;
  frame=requestAnimationFrame(animate);
}
function size(){
  width=study.clientWidth;height=study.clientHeight;
  const density=Math.min(Math.max(1.65,devicePixelRatio),2.5,Math.sqrt(8294400/(width*height)));
  scene.width=Math.round(width*density);scene.height=Math.round(height*density);
  cancelAnimationFrame(frame);
  placeMap();
  if(selected>=0)panel.hidden=false;
  lensState=selected<0?{...lensState,amount:0}:panelLens(selected);
  if(quiet)lensState.amount=0;
  view=layout(selected,lensState);
  finish();render();
}
function openDetail(index){
  if(index===selected)return;
  const enter=selected<0,exit=index<0;
  panel.getAnimations().forEach(a=>a.cancel());
  const previous=selected;
  const keyboard=document.activeElement?.matches(':focus-visible');
  selected=index;quiet=false;
  study.classList.remove('quiet');
  study.classList.toggle('detail',!exit);
  focusButton.setAttribute('aria-label',ui[7]);
  panel.hidden=false;
  panel.style.opacity=enter?0:1;
  browse.disabled=true;
  if(enter)lensState=sourceLens(index);
  if(!exit){
    if(!enter&&primary(previous)===primary(index)){
      [...parts.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(primary(index)+i===index)));
    }else{
      fillPanel(index);
      if(!enter&&!less.matches){
        panel.animate([{opacity:0},{opacity:1}],{delay:145,duration:215,fill:'backwards'});
      }
    }
  }else document.title='Крест Господень · VAHE';
  transition(index,enter,exit);
  if(keyboard){
    if(motion)motion.focus=exit?paths[previous]:$('#home');
    else (exit?paths[previous]:$('#home')).focus({preventScroll:true});
  }
}
function step(dir){
  const pos=order.indexOf(primary(selected));
  openDetail(order[(pos+dir+order.length)%order.length]);
}
function toggleQuiet(){
  quiet=!quiet;
  study.classList.toggle('quiet',quiet);
  focusButton.setAttribute('aria-label',quiet?ui[8]:ui[7]);
  if(selected<0){size();return}
  panel.hidden=false;
  transition(selected,!quiet,quiet);
}
focusButton.onclick=toggleQuiet;
$('#home').onclick=()=>openDetail(-1);
$('#prev').onclick=()=>step(-1);
$('#next').onclick=()=>step(1);
browse.onclick=()=>list.showModal();
$('#dismiss').onclick=()=>list.close();
list.onclick=e=>{
  const r=list.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)list.close();
};
// A second SVG path paints the original outline. The touch target stays
// larger than the artwork and never changes size while hovering.
const highlightPath=document.createElementNS('http://www.w3.org/2000/svg','path');
highlightPath.setAttribute('class','lit');
highlightPath.setAttribute('aria-hidden','true');
hitMap.append(highlightPath);
function highlight(index){
  highlightPath.setAttribute('d',index<0?'':zones[index].p);
}
function zoneAt(event){
  if(event.target.dataset.index!==undefined)return Number(event.target.dataset.index);
  const v=overview();
  const x=(event.clientX-v.cx)/v.scale+190,y=(event.clientY-v.cy)/v.scale+348;
  let best=event.pointerType==='touch'?12:5,index=-1;
  zones.forEach(({b:[left,top,w,h]},i)=>{
    const dx=Math.max(0,left-x,x-left-w),dy=Math.max(0,top-y,y-top-h);
    const distance=Math.hypot(dx,dy)*v.scale;
    if(distance<best){best=distance;index=i}
  });
  return index;
}
function cancelPress(){
  pressed=null;
  highlight(-1);
  if(selected<0&&!motion&&lensState.amount){lensState.amount=0;render()}
}
hitMap.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return;
  const index=zoneAt(e);
  if(index<0)return;
  e.target.setPointerCapture(e.pointerId);
  pressed={id:e.pointerId,x:e.clientX,y:e.clientY,index};
  lensState=sourceLens(index);
  highlight(scene.dataset.render==='2d'?index:-1);render();
};
hitMap.onpointermove=e=>{
  if(pressed&&Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)>10)cancelPress();
};
hitMap.onpointercancel=cancelPress;
hitMap.onpointerup=e=>{
  if(!pressed||pressed.id!==e.pointerId)return;
  const {index}=pressed;
  pressed=null;highlight(-1);openDetail(index);
};
hitMap.onpointerover=e=>{
  if(!pressed&&e.pointerType==='mouse'&&e.target.dataset.index!==undefined)highlight(+e.target.dataset.index);
};
hitMap.onpointerout=()=>{if(!pressed)highlight(-1)};
hitMap.onclick=e=>{
  if(e.detail===0&&e.target.dataset.index!==undefined)openDetail(+e.target.dataset.index);
};
let swipe;
const handle=$('#handle');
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
  if(selected<0||motion||quiet||less.matches)return;
  cancelAnimationFrame(frame);
  const start=performance.now();
  function tick(now){
    view.phase=ease(clamp((now-start)/900));
    render();
    if(view.phase<1)frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
}
const replayTitle=$('#title');
replayTitle.title='Подсветить деталь';
replayTitle.tabIndex=0;
replayTitle.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();replay()}
};
window.addEventListener('keydown',e=>{
  if(list.open||palette.open)return;
  if(e.key==='Escape'){if(quiet)toggleQuiet();else if(selected>=0)openDetail(-1);else if(host)$('#back').click()}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    const dir=e.key==='ArrowLeft'?-1:1;
    if(selected<0)openDetail(dir===1?0:19);else step(dir);
  }
  if((e.key==='Enter'||e.key===' ')&&e.target.dataset?.index!==undefined){
    e.preventDefault();openDetail(+e.target.dataset.index);
  }
});
window.addEventListener('resize',size);
less.addEventListener('change',size);
size();
if(!less.matches)scene.animate([{opacity:.2},{opacity:1}],{duration:650,easing:'ease-out'});

if(host){
  window.frameElement.sceneReady();
  requestAnimationFrame(()=>openDetail(host.index));
}
