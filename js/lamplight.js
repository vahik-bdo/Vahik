// The lift opens the panel. Only the pendant follows a drag.
(() => {
  const by = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduce.matches || document.body.classList.contains('calm');
  const cord=by('cord'),lift=by('vhLift');
  let reach=52;
  const rig=by('lampRig'), bulb=by('bulb'), fold=by('fold');
  const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
  let drag=null,frame=0,x=0,y=0,vx=0,vy=0,prev=0,skipUntil=0;
  // A flexible section between the lower ferrule and the socket.
  const ns='http://www.w3.org/2000/svg';
  const rope=document.createElementNS(ns,'svg');
  rope.setAttribute('aria-hidden','true');
  rope.innerHTML='<path stroke="#76553a" stroke-width="2.6"/><path stroke="#d1ae79" stroke-width="1.8"/><path stroke="#ffdfa2" stroke-width="1.4" stroke-dasharray="1 2.4"/>';
  cord.append(rope);
  let bend=0, vb=0, travel=false, lastLift=0;
  // Five gestures in sequence. An odd cycle alternates each one between
  // opening and closing, without resetting momentum on a quick reversal.
  const motions=[
    {kick:105, sway:1.65, spring:118, friction:9, tug:175, drag:23, wave:0}, // wide right
    {kick:0, sway:0, spring:146, friction:12, tug:345, drag:12, wave:0}, // vertical bounce
    {kick:-170, sway:-1.1, spring:165, friction:10, tug:135, drag:24, wave:0}, // left flick
    {kick:45, sway:.45, spring:146, friction:11, tug:205, drag:20, wave:1}, // travelling S
    {kick:245, sway:-.75, spring:285, friction:7, tug:140, drag:19, wave:0} // double swing
  ];
  let motion=motions[0], nextMotion=0, ripple=0;
  const liftY=()=>new DOMMatrixReadOnly(getComputedStyle(lift).transform).m42;
  function paint(){
    const drop=Math.max(18,reach+y);
    // Lag the middle of the braid, keeping both fittings pinned.
    const bow=clamp(bend,-10,10);
    const a=x/3+4*bow/3+ripple, b=2*x/3+4*bow/3-ripple;
    const d=`M0 0 C${a} ${drop/3} ${b} ${2*drop/3} ${x} ${drop}`;
    cord.classList.add('moving');
    for(const strand of rope.children)strand.setAttribute('d',d);
    const angle=-Math.atan2(x-2*bow+1.5*ripple,drop);
    bulb.style.transform='translate('+x+'px,'+y+'px) rotate('+angle*.58+'rad)';
  }
  function rest(){
    cancelAnimationFrame(frame);
    frame=x=y=vx=vy=bend=vb=ripple=0;
    cord.classList.remove('moving');
    bulb.style.transform='';
  }
  function spring(t){
    frame=0;
    if(still()){travel=false;rest();return}
    let dt=clamp((t-prev)/1000,0,.04);prev=t;
    // Sample actual travel so reversing the lift also reverses the load.
    let speed=0;
    if(travel){
      const pos=liftY();
      speed=clamp((pos-lastLift)/Math.max(dt,.008),-1200,1200);
      lastLift=pos;
      travel=lift.getAnimations().some(a=>a.transitionProperty==='transform');
    }
    const {spring:stiffness,friction,sway,drag:resistance}=motion;
    const liftSpeed=Math.abs(speed);
    while(dt>0){
      const h=Math.min(dt,1/120);dt-=h;
      ripple+=(motion.wave*speed*.02-ripple)*18*h;
      vx+=(-stiffness*x-friction*vx+liftSpeed*sway)*h;
      vy+=(-315*y-resistance*vy-speed*2.8)*h;
      vb+=(-315*bend-24*vb-8*vx-liftSpeed*sway*.55)*h;
      x+=vx*h;y+=vy*h;bend+=vb*h;
    }
    if(!travel && Math.abs(x)+Math.abs(y)+Math.abs(bend)+Math.abs(ripple)+.05*(Math.abs(vx)+Math.abs(vy)+Math.abs(vb))<.18){rest();return}
    paint();frame=requestAnimationFrame(spring);
  }
  function release(){
    if(still()){rest();return}
    if(frame||drag)return;
    prev=performance.now();frame=requestAnimationFrame(spring);
  }
  bulb.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||drag)return;
    skipUntil=0;cancelAnimationFrame(frame);frame=0;
    reach=cord.offsetHeight;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,x0:x,y0:y,anchor:cord.getBoundingClientRect().top,time:e.timeStamp,active:false};
    bulb.setPointerCapture(e.pointerId);
  });
  // A held cord loses its sideways bow as tension takes over.
  function tension(t){
    frame=0;
    if(!drag?.active)return;
    bend*=Math.exp(-24*Math.max(0,t-prev)/1000);
    prev=t;
    if(Math.abs(bend)<.05)bend=0;
    paint();
    if(bend)frame=requestAnimationFrame(tension);
  }
  function track(e){
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.active&&Math.hypot(dx,dy)<6)return;
    drag.active=true;
    rig.classList.add('vh-drag');
    const limit=(p,b)=>p>b?b+24*(1-Math.exp((b-p)/54)):p;
    const nx=clamp(limit(dx+drag.x0,Math.min(65,reach*.38)),-20,82);
    const ny=Math.max(-14,limit(dy+drag.y0+drag.anchor-cord.getBoundingClientRect().top,64));
    const dt=Math.max(6,e.timeStamp-drag.time);
    vx=clamp((nx-x)*1000/dt,-460,460);vy=clamp((ny-y)*1000/dt,-480,480);
    ripple=0;
    bend=still()?0:clamp(-vx*.009-ny*.028,-6,6);
    vb=0;
    prev=performance.now();
    if(!frame&&bend)frame=requestAnimationFrame(tension);
    x=nx;y=ny;drag.time=e.timeStamp;
    drag.pull=dy>=32||(dy>=17&&vy>=400);
    rig.classList.toggle('vh-ready',drag.pull);
    paint();
  }
  bulb.addEventListener('pointermove',track);
  function finish(e){
    if(!drag||drag.id!==e.pointerId)return;
    cancelAnimationFrame(frame);frame=0;
    const {active,pull,time}=drag;drag=null;
    rig.classList.remove('vh-drag','vh-ready');
    if(e.timeStamp-time>85)vx=vy=0;
    // A touch release during kinetic scroll may not produce a browser click.
    // Resolve it here and consume the matching synthetic click only.
    if(active || e.pointerType==='touch'){
      skipUntil=performance.now()+480;
      if(e.type==='pointerup' && (pull||!active))by('fb').click();
    }
    if(travel)lastLift=liftY();
    release();
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])bulb.addEventListener(name,finish);
  // When the lamp retracts, touch browsers can retarget the generated click
  // to the verse behind it. A new pointerdown always starts a fresh gesture.
  window.addEventListener('pointerdown',()=>{skipUntil=0},true);
  window.addEventListener('click',e=>{
    if(e.isTrusted && e.detail && performance.now()<skipUntil){
      skipUntil=0;e.preventDefault();e.stopImmediatePropagation();
    }
  },true);
  const header=document.querySelector('header.hero');
  if(header&&'IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      rig.classList.toggle('vh-margin',!entry.isIntersecting);
    }).observe(header);
  }
  const sync=()=>{
    const on=fold.classList.contains('open');
    bulb.setAttribute('aria-expanded',String(on));
    if(lift.classList.contains('down')===on)return;
    lastLift=liftY();
    lift.classList.toggle('down',on);

    if(still())return;
    motion=motions[nextMotion];
    nextMotion=(nextMotion+1)%motions.length;
    travel=true;
    reach=cord.offsetHeight;
    if(!drag){
      // A short tug releases the catch before the lift picks up speed.
      vy+=motion.tug;
      vx+=motion.kick;
      release();
    }
  };
  bulb.setAttribute('aria-controls','fm');sync();
  new MutationObserver(sync).observe(fold,{attributes:true,attributeFilter:['class']});
  // One short pulse on the selected cross-reference. Keep dashed paths legible.
  document.addEventListener('click',e=>{
    if(still()||!e.target.closest('#pvSheet [data-star],#pvSheet [data-ref],.at-node'))return;
    requestAnimationFrame(()=>{
      const p=document.querySelector('#pvSheet .at-thread-active,#pvSheet .at-link-active');
      if(!p||!p.getTotalLength)return;
      const beam=p.cloneNode(false),l=p.getTotalLength();
      beam.removeAttribute('class');beam.setAttribute('fill','none');
      beam.style.cssText='pointer-events:none;stroke:var(--head);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:'+l*.22+' '+l;
      p.after(beam);
      const a=beam.animate([{strokeDashoffset:0},{strokeDashoffset:-l,opacity:0}],{duration:280,easing:'ease-out'});
      a.onfinish=a.oncancel=()=>beam.remove();
    });
  });
})();
