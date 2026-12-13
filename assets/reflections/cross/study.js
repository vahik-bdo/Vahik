import {zones} from './zones.js';
import {createRenderer,flatRenderer} from './relief.js';
import {material,setTheme} from './materials.js';

export async function mountCross(mount,host){
const root=mount.attachShadow({mode:'open'});
const css=document.createElement('link');
css.rel='stylesheet';
css.href=new URL('./study.css',import.meta.url);
const loaded=new Promise((resolve,reject)=>{css.onload=resolve;css.onerror=reject});
const dialog=document.createElement('dialog');
dialog.innerHTML=`<main id="study">
  <canvas id="scene" aria-label="Крест Господень"></canvas>
  <header><button id="focus" class="glass circle" aria-label="Скрыть интерфейс">
      <svg viewBox="0 0 24 24"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg>
    </button>
  </header>
  <dialog id="list" class="glass" aria-labelledby="listTitle">
    <div class="top"><h2 id="listTitle">Толкования</h2>
      <button class="glass circle" id="dismiss" aria-label="Закрыть список"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    </div>
    <div id="choices"></div>
  </dialog>
  <section id="panel" aria-labelledby="title" hidden>
    <div class="top" id="handle">
      <h2 id="title"></h2>
      <button class="glass circle" id="home" aria-label="Вернуться к общему плану"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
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
const study=$('#study'),panel=$('#panel'),copy=$('#copy'),parts=$('#parts');
const list=$('#list'),focusButton=$('#focus');
const less=matchMedia('(prefers-reduced-motion: reduce)');
const stacked=matchMedia('(max-width:760px) and (orientation:portrait),(max-aspect-ratio:4/5)');

const strings={
  ru:['Толкования','Слева','Справа','Солнце','Луна','Назад','Общий план','Скрыть интерфейс','Показать интерфейс'],
  en:['Commentary','Left','Right','Sun','Moon','Back','Overview','Hide controls','Show controls'],
  hy:['Մեկնություններ','Ձախ','Աջ','Արև','Լուսին','Հետ','Ընդհանուր տեսք','Թաքցնել','Ցույց տալ'],
  de:['Deutungen','Links','Rechts','Sonne','Mond','Zurück','Übersicht','Ausblenden','Einblenden']
};
let ui,pairs;
function localize(host){
  ui=strings[host.lang]||strings.en;
  dialog.lang=host.lang;
  zones.forEach((z,i)=>{z.ru=host.captions[i]||z.ru});
  $('#home').setAttribute('aria-label',ui[6]);
  focusButton.setAttribute('aria-label',ui[7]);
  ['prev','next','dismiss'].forEach((id,i)=>$('#'+id).setAttribute('aria-label',host.labels[i]));
  $('#listTitle').textContent=ui[0];
  pairs=new Map([[1,ui.slice(1,3)],[7,ui.slice(3,5)],[9,['NI','KA']],[16,ui.slice(1,3)]]);
  setTheme(host.theme);
  study.classList.toggle('paper',material.room[1]>.43);
}
localize(host);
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
let selected=-1,quiet=false,view,motion,frame,width,height;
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

for(const i of order){
  const button=document.createElement('button');
  button.textContent=zones[i].ru[0];
  button.onclick=()=>{list.close();openDetail(i)};
  $('#choices').append(button);
}
function fillPanel(index){
  const {ru:[title,text],o}=zones[index];
  $('#title').textContent=title;
  dialog.setAttribute('aria-label',title);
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
  const r=mount.getBoundingClientRect();
  return {x:190,y:348,cx:dialog.open?r.left+r.width/2:width/2,
    cy:dialog.open?r.top+r.height/2:height/2,scale:r.width/380,
    f:Math.max(height,width*.78)*1.6,yaw:0,pitch:0,detail:0,focus:0,light:0,exposure:1,accent:0,phase:1};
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
  if(dialog.open)study.style.setProperty('--veil',ease(clamp(view.detail*1.65)));
  renderer(view,width,height,lensState);
}
function finish(){
  const focus=motion?.focus;motion=null;
  study.classList.remove('moving');

  panel.hidden=selected<0||quiet;
  panel.inert=panel.hidden;
  panel.style.transform='';
  panel.style.opacity=panel.hidden?0:1;
  if(selected<0&&dialog.open){
    dialog.close();
    document.documentElement.classList.remove('cross-reading');
    size();
  }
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
  if(t<1){
    render();
    frame=requestAnimationFrame(animate);
  }else{
    view=to;lensState=dest;
    finish();
    if(dialog.open){measure();render()}
  }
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
  measure(true);
  const distance=Math.hypot(to.x-view.x,to.y-view.y);
  motion={from:view,to,source:lensState,dest,box,start:performance.now(),enter,exit,
    duration:enter?1120:exit?860:Math.min(1240,560+distance*1.34)};

  study.classList.add('moving');
  panel.inert=enter||exit;
  animate(motion.start);
}
function measure(moving=false){
  width=study.clientWidth;height=study.clientHeight;
  if(!width||!height)return false;
  const limit=moving?2100000:8294400;
  const density=Math.min(Math.max(1.65,devicePixelRatio),moving?1.35:2.5,Math.sqrt(limit/(width*height)));
  const w=Math.round(width*density),h=Math.round(height*density);
  if(scene.width!==w)scene.width=w;
  if(scene.height!==h)scene.height=h;
  return true;
}
function size(){
  if(!measure())return;
  cancelAnimationFrame(frame);

  if(selected>=0)panel.hidden=false;
  lensState=selected<0?{...lensState,amount:0}:panelLens(selected);
  if(quiet)lensState.amount=0;
  view=layout(selected,lensState);
  finish();render();
}
function openDetail(index){
  if(index===selected)return;
  const enter=selected<0,exit=index<0;
  if(enter&&!dialog.open){
    document.documentElement.classList.add('cross-reading');
    dialog.showModal();
    measure(!less.matches);
    view=overview();
  }
  panel.getAnimations().forEach(a=>a.cancel());
  const previous=selected;
  const keyboard=document.activeElement?.matches(':focus-visible');
  selected=index;quiet=false;
  study.classList.remove('quiet');
  study.classList.toggle('detail',!exit);
  focusButton.setAttribute('aria-label',ui[7]);
  panel.hidden=false;
  panel.style.opacity=enter?0:1;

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
  }
  transition(index,enter,exit);
  if(keyboard&&!exit){
    if(motion)motion.focus=$('#home');
    else $('#home').focus({preventScroll:true});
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
$('#dismiss').onclick=()=>list.close();
list.onclick=e=>{
  const r=list.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)list.close();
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
dialog.oncancel=e=>{e.preventDefault();openDetail(-1)};
dialog.onkeydown=e=>{
  e.stopPropagation();
  if(list.open)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    if(selected>=0)step(e.key==='ArrowLeft'?-1:1);
  }
};
window.addEventListener('resize',size);
less.addEventListener('change',size);
new ResizeObserver(()=>{if(!dialog.open)size()}).observe(mount);
size();
return {
  open:openDetail,
  refresh(settings){
    localize(settings);
    [...$('#choices').children].forEach((b,i)=>b.textContent=zones[order[i]].ru[0]);
    if(selected>=0)fillPanel(selected);
    if(!motion)size();
  }
};
}
