'use strict';
/* sound files: assets/audio/*.mp3, fetched on first use (an old-style .js with a data: URI is still understood) */
const NTAudioSrc=(k,src)=>/^data:|\.(mp3|ogg|m4a)$/.test(src)?Promise.resolve(src):new Promise((ok,no)=>{window.NTAUDIO=window.NTAUDIO||{};if(NTAUDIO[k])return ok(NTAUDIO[k]);const s=document.createElement('script');s.src=src;s.onload=()=>NTAUDIO[k]?ok(NTAUDIO[k]):no();s.onerror=no;document.head.appendChild(s)});
const $=s=>document.querySelector(s);

class State{
  static KEY='theo-reader-v1';
  static def={theme:'dark-black',font:(matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<600)?'Literata':'Montserrat',size:20,particles:'off',track:0,vol:.4,click:true,mode:'full',notes:[],secs:0,lsize:340,lcolor:'',bg:'glow',autoTheme:true,lang:/^hy/.test(navigator.language)?'hy':/^ru/.test(navigator.language)?'ru':/^de/.test(navigator.language)?'de':'en',color:'',head:'',light:false,calm:false,candle:false};
  constructor(){let s={};try{s=JSON.parse(localStorage.getItem(State.KEY))||{}}catch(e){}this.d={...State.def,...s};this.base=JSON.parse(JSON.stringify(this.d));if(!this.d.autoMig){this.d.autoMig=1;this.d.autoTheme=true;this.save()}}
  set(k,v){this.d[k]=v;this.save()}
  /* Две вкладки: пишем не свою старую копию целиком, а только то, что изменили сами.
     Заметки сливаются по id (трёхстороннее слияние: что было при загрузке / что у нас / что сейчас в хранилище). */
  static mergeNotes(base,ours,stored){
    const bm=new Map(base.map(n=>[n.id,JSON.stringify(n)])),om=new Map(ours.map(n=>[n.id,n])),res=new Map(stored.map(n=>[n.id,n]));
    for(const id of bm.keys())if(!om.has(id))res.delete(id);
    for(const[id,n]of om)if(bm.get(id)!==JSON.stringify(n))res.set(id,n);
    return[...res.values()].sort((a,b)=>a.id-b.id)}
  merge(){let s={};try{s=JSON.parse(localStorage.getItem(State.KEY))||{}}catch(e){}
    const b=this.base||{},out={...s};
    for(const k of Object.keys(this.d))if(k!=='notes'&&JSON.stringify(this.d[k])!==JSON.stringify(b[k]))out[k]=this.d[k];
    out.notes=State.mergeNotes(Array.isArray(b.notes)?b.notes:[],Array.isArray(this.d.notes)?this.d.notes:[],Array.isArray(s.notes)?s.notes:[]);
    return out}
  apply(out){Object.assign(this.d,out);this.base=JSON.parse(JSON.stringify(this.d))}
  save(){try{const out=this.merge();localStorage.setItem(State.KEY,JSON.stringify(out));this.apply(out);return true}catch(e){return false}}
  sync(){try{this.apply(this.merge())}catch(e){}}
}

class ParticleEngine{
  constructor(c){this.c=c;this.x=c.getContext('2d');this.mode='off';this.p=[];this.s=[];this.t=0;addEventListener('resize',()=>this.fit());this.fit();requestAnimationFrame(t=>this.loop(t))}
  fit(){const r=matchMedia('(pointer:coarse)').matches?1:Math.min(devicePixelRatio||1,1.25);this.W=innerWidth;this.H=innerHeight;this.c.width=this.W*r;this.c.height=this.H*r;this.x.setTransform(r,0,0,r,0,0);this.seed()}
  seed(){const n=(({snow:170,rain:130,incense:70}[this.mode]||0)*(this.q||1))|0;this.p=Array.from({length:n},()=>this.make(true))}
  sprite(dark){this.sc=this.sc||{};const k=dark?1:0;if(this.sc[k])return this.sc[k];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32),col=dark?'235,243,255':'110,130,165';[[0,1],[.25,.75],[.6,.18],[1,0]].forEach(([o,a])=>gr.addColorStop(o,`rgba(${col},${a})`));g.fillStyle=gr;g.fillRect(0,0,64,64);return this.sc[k]=c}
  wake(){if(this.idle){this.idle=0;requestAnimationFrame(t=>this.loop(t))}}
  spark(x,y){this.wake();if(this.s.length<80)this.s.push({x:x+Math.random()*10-5,y,vx:(Math.random()-.5)*.6,vy:-.4-Math.random()*.9,l:1,r:.8+Math.random()*1.6})}
  setMode(m){this.mode=m;this.seed();this.wake()}
  make(init){const W=this.W,H=this.H,r=Math.random;
    if(this.mode==='snow'){const z=r(),L=z<.5?0:z<.85?1:2,P=[[.8,1.6,.35,.7,.3,.6],[1.8,3.2,.8,1.4,.55,.85],[4,8,1.8,2.6,.25,.5]][L];return{L,x:r()*(W+200)-100,y:init?r()*H:-14,s:P[0]+r()*(P[1]-P[0]),v:P[2]+r()*(P[3]-P[2]),a:P[4]+r()*(P[5]-P[4]),ph:r()*6.28,d:.5+r()*1.2,sw:.2+r()*.5}}
    if(this.mode==='rain')return{x:r()*(W+200),y:init?r()*H:-40,l:14+r()*22,v:14+r()*10,a:.15+r()*.3};
    return{x:r()*W,y:init?r()*H:H+10,s:.8+r()*2.2,v:.25+r()*.6,ph:r()*6.28,f:.5+r()*2}}
  loop(t){const x=this.x,W=this.W,H=this.H,dark=!['warm-parchment','ice'].includes(document.documentElement.dataset.theme);
    x.clearRect(0,0,W,H);if(this.mode==='off'&&!this.s.length){this.idle=1;return}this.t=t/1000;
    this.fr=(this.fr||0)+1;if(this.fr%60===1)this.gold=getComputedStyle(document.documentElement).getPropertyValue('--lamp').trim();const gold=this.gold;
    const RP=this.mode==='rain'?[new Path2D(),new Path2D(),new Path2D()]:null;
    for(const q of this.p){
      if(this.mode==='snow'){const wd=(Math.sin(this.t*.13)*.7+Math.sin(this.t*.41)*.35+.15)*(.5+q.L*.5);q.y+=q.v;q.x+=wd+Math.sin(this.t*q.d+q.ph)*q.sw*(q.L+1)*.5;x.globalAlpha=q.a;const R=q.s*2.4;x.drawImage(this.sprite(dark),q.x-R,q.y-R,R*2,R*2);x.globalAlpha=1;if(q.y>H+20||q.x>W+120||q.x<-120)Object.assign(q,this.make())}
      else if(this.mode==='rain'){q.y+=q.v;q.x-=q.v*.22;const P=RP[q.a<.28?0:q.a<.4?1:2];P.moveTo(q.x,q.y);P.lineTo(q.x+q.l*.22,q.y-q.l);if(q.y>H+40)Object.assign(q,this.make())}
      else if(this.mode==='incense'){q.y-=q.v;q.x+=Math.sin(this.t*.7+q.ph+q.y*.01)*.6;const a=.35+.55*Math.abs(Math.sin(this.t*q.f+q.ph)),g=x.createRadialGradient(q.x,q.y,0,q.x,q.y,q.s*5);x.globalAlpha=a*(q.y<H*.25?q.y/(H*.25):1);g.addColorStop(0,gold);g.addColorStop(1,'transparent');x.fillStyle=g;x.beginPath();x.arc(q.x,q.y,q.s*5,0,6.28);x.fill();x.globalAlpha=1;if(q.y<-10)Object.assign(q,this.make())}
    }
    if(RP){x.lineWidth=1;[.2,.34,.46].forEach((a,i)=>{x.strokeStyle=dark?`rgba(170,195,235,${a})`:`rgba(70,90,130,${a+.1})`;x.stroke(RP[i])})}
    for(let i=this.s.length-1;i>=0;i--){const q=this.s[i];q.x+=q.vx+Math.sin(this.t*3+i)*.2;q.y+=q.vy;q.l-=.014;if(q.l<=0){this.s.splice(i,1);continue}x.globalAlpha=q.l*.85;x.fillStyle=gold;x.beginPath();x.arc(q.x,q.y,q.r,0,6.28);x.fill()}x.globalAlpha=1;
    requestAnimationFrame(t=>this.loop(t))}
}

class AudioController{
  static TRACKS=[{n:'Дождь'},{n:'Камин'},{n:'Хор'},{n:'Классика'},{n:'Метель'},{n:'Свой трек'}];
  constructor(st){this.st=st;this.ctx=null;this.timers=[];this.src=[];this.out=null;this.playing=false}
  get c(){if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;try{this.ctx=new AC({latencyHint:'playback'})}catch(e){this.ctx=new AC()}this.master=this.ctx.createGain();this.master.gain.value=this.st.d.vol;this.master.connect(this.ctx.destination)}if(this.ctx.state==='suspended')this.ctx.resume();return this.ctx}
  noise(brown){const c=this.c,n=c.sampleRate*4,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(brown){l=(l+.02*w)/1.02;d[i]=l*3.5}else d[i]=w}const s=c.createBufferSource();s.buffer=b;s.loop=true;s.start();this.src.push(s);return s}
  chain(src,nodes,dest){let p=src;for(const n of nodes){p.connect(n);p=n}p.connect(dest);return p}
  filt(t,f,q=.7){const x=this.c.createBiquadFilter();x.type=t;x.frequency.value=f;x.Q.value=q;return x}
  gain(v){const g=this.c.createGain();g.gain.value=v;return g}
  every(fn,min,max){const go=()=>{fn();this.timers.push(setTimeout(go,min+Math.random()*(max-min)))};go()}
  reverb(dest){const c=this.c,i=this.gain(1),d=c.createDelay(1),fb=this.gain(.42),lp=this.filt('lowpass',1800),w=this.gain(.5);d.delayTime.value=.37;i.connect(dest);i.connect(d);d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(w);w.connect(dest);return i}
  note(f,dur,v,dest,type='sine'){const c=this.c,t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.1)}
  build(i){const c=this.c,o=this.out;
    if(i===0){ // дождь
      this.chain(this.noise(),[this.filt('highpass',900),this.filt('lowpass',7000),this.gain(.16)],o);
      this.chain(this.noise(1),[this.filt('lowpass',300),this.gain(.35)],o);
      this.every(()=>this.note(1400+Math.random()*1800,.12,.025,o),250,900)}
    else if(i===1){ // камин
      this.chain(this.noise(1),[this.filt('lowpass',420),this.gain(.7)],o);
      this.every(()=>{const t=c.currentTime,b=this.noise(),g=this.gain(0),h=this.filt('bandpass',1500+Math.random()*2500,1.5);b.connect(h);h.connect(g);g.connect(o);g.gain.setValueAtTime(.2+Math.random()*.3,t);g.gain.exponentialRampToValueAtTime(.0001,t+.04+Math.random()*.05);setTimeout(()=>{try{b.stop();b.disconnect()}catch(e){}},300)},90,520)}
    else if(i===2){ // хор / эмбиент-пад
      const rv=this.reverb(o),lp=this.filt('lowpass',1100);lp.connect(rv);
      const ch=[[146.8,220,293.7,349.2],[116.5,174.6,233.1,293.7],[174.6,261.6,349.2,440],[130.8,196,261.6,329.6]];let k=0;
      const pad=()=>{const t=c.currentTime;ch[k++%4].forEach((f,j)=>{[0,.4,-.4].forEach(dt=>{const os=c.createOscillator(),g=c.createGain();os.type=j%2?'triangle':'sine';os.frequency.value=f*(1+dt/100);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.025,t+3);g.gain.linearRampToValueAtTime(.0001,t+8.5);os.connect(g);g.connect(lp);os.start(t);os.stop(t+9)})})};
      pad();this.timers.push(setInterval(pad,7000))}
    else if(i===4){ // метель со свистом ветра
      this.chain(this.noise(),[this.filt('lowpass',900),this.gain(.4)],o);this.chain(this.noise(1),[this.filt('lowpass',160),this.gain(.55)],o);
      const gust=this.gain(.6),wf=this.filt('bandpass',500,.6),wn=this.noise();gust.connect(o);wn.connect(wf);wf.connect(gust);
      const whistle=(f0,q,v)=>{const w=this.noise(),b=this.filt('bandpass',f0,q),g=this.gain(v);w.connect(b);b.connect(g);g.connect(o);const go=()=>{const t=c.currentTime;b.frequency.setTargetAtTime(f0*(.6+Math.random()*1.3),t,2+Math.random()*2);g.gain.setTargetAtTime(v*(.2+Math.random()*1.4),t,2.5)};go();this.timers.push(setInterval(go,3500+Math.random()*3000))};
      whistle(900,14,.2);whistle(1500,20,.15);whistle(2400,26,.1);
      const gu=()=>{const t=c.currentTime;gust.gain.setTargetAtTime(.15+Math.random()*1.1,t,1.8);wf.frequency.setTargetAtTime(350+Math.random()*900,t,2.2)};gu();this.timers.push(setInterval(gu,4000))}
    else if(i===5){ // свой файл (например, Seeing Is Believing)
      if(!this.file)return;const a=new Audio(URL.createObjectURL(this.file));a.loop=true;this.c.createMediaElementSource(a).connect(o);a.play();this.src.push({stop(){a.pause()}})}
    else{ // классика: тихое пианино-арпеджио
      const rv=this.reverb(o),sc=[146.8,174.6,220,261.6,293.7,349.2,440,523.3];let n=2;
      this.every(()=>{n=Math.max(0,Math.min(7,n+Math.round(Math.random()*4-2)));const f=sc[n];this.note(f,2.4,.07,rv);this.note(f*2,1.2,.015,rv);if(Math.random()<.2)this.note(sc[0]/2,3,.06,rv)},650,1500)}}
  start(i){this.stop();const c=this.c;this.out=c.createGain();this.out.gain.value=0;this.out.connect(this.master);this.out.gain.setTargetAtTime(1,c.currentTime,1.6);this.build(i);this.playing=true}
  stop(){this.timers.forEach(t=>{clearTimeout(t);clearInterval(t)});this.timers=[];const o=this.out,s=this.src;this.out=null;this.src=[];this.playing=false;if(!o)return;o.gain.cancelScheduledValues(0);o.gain.setTargetAtTime(0,this.c.currentTime,1.3);setTimeout(()=>{s.forEach(x=>{try{x.stop()}catch(e){}});o.disconnect()},8000)}
  load(i){this.st.set('track',i);this.start(i)}
  toggle(){this.playing?this.stop():this.start(this.st.d.track);return this.playing}
  vol(v){this.st.set('vol',v);if(this.master)this.master.gain.value=v}

}

class LightController{
  constructor(st,fx){this.st=st;this.fx=fx;this.el=$('#light');this.vs=$('#veil').style;this.x=this.tx=innerWidth/2;this.y=this.ty=innerHeight/3;this.on=st.d.light!==false;
    addEventListener('pointermove',e=>{this.tx=e.clientX;this.ty=e.clientY;if(this.on){this.el.style.opacity=1;if(Math.random()<.3)fx.spark(e.clientX,e.clientY)}},{passive:true});
    document.documentElement.addEventListener('mouseleave',()=>this.el.style.opacity=0);
    $('#lt').onclick=()=>this.toggle();this.cd=!!st.d.candle;$('#cd').onclick=()=>{this.cd=!this.cd;this.st.set('candle',this.cd);this.apply()};this.apply()}
  syncAnimation(){
    if(this.cd && !this.frame)this.frame=requestAnimationFrame(t=>this.loop(t));
    if(!this.cd && this.frame){
      cancelAnimationFrame(this.frame);
      this.frame=0;
    }
  }
  toggle(){this.on=!this.on;this.st.set('light',this.on);this.apply()}
  apply(){this.syncAnimation();this.el.style.display=this.on?'block':'none';$('#lt').classList.toggle('on',this.on);$('#lt').textContent=tr('light')+': '+tr(this.on?'on':'off');document.body.classList.toggle('candle',this.cd);$('#cd').classList.toggle('on',this.cd);$('#cd').textContent=lightModeName()+': '+tr(this.cd?'on':'off');$('#lCandle')?.setAttribute('aria-pressed',String(this.cd))}
}

// The iOS keyboard can shrink only the visual viewport. Keep editing and
// note actions above it without changing the closed-keyboard layout.
const noteViewport=/iPhone|iPad|iPod/.test(navigator.userAgent)||
  (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1) ? window.visualViewport : null;
function syncNoteViewport(){
  const modal=$('#modal');
  if(!modal?.classList.contains('open')||!noteViewport)return;
  const editing=document.activeElement===$('#mt');
  if(editing&&Math.abs(noteViewport.scale-1)<.02&&innerHeight-noteViewport.height>100){
    modal.style.setProperty('--note-viewport-top',noteViewport.offsetTop+'px');
    modal.style.setProperty('--note-viewport-height',noteViewport.height+'px');
    modal.setAttribute('data-note-viewport','');
  }else if(innerHeight-noteViewport.height<=100||Math.abs(noteViewport.scale-1)>=.02){
    modal.removeAttribute('data-note-viewport');
  }
}
noteViewport?.addEventListener('resize',syncNoteViewport);
noteViewport?.addEventListener('scroll',syncNoteViewport);

class SelectionHandler{
  constructor(st,ui){this.st=st;this.ui=ui;this.btn=$('#sel');this.range=null;
    const chk=()=>setTimeout(()=>this.check(),10);
    $('#text').addEventListener('mouseup',chk);$('#text').addEventListener('touchend',chk);
    document.addEventListener('selectionchange',()=>{if(getSelection().isCollapsed)this.btn.style.display='none'});
    this.btn.addEventListener('mousedown',e=>e.preventDefault());
    this.btn.addEventListener('click',()=>{const row=this.range?.startContainer?.parentElement?.closest('#brReader .br-verse'),end=this.range?.endContainer?.parentElement?.closest('#brReader .br-verse'),info=row&&row===end?window.__verseInfo?.(row):null;this.editId=null;this.ref=info?.ref||'';this.vk=info?.k||'';this.vks=info?[info.k]:[];this.noteMode=info?.mode||'';this.open()});
    this.editId=null;const md=$('#modal'),mt=$('#mt'),cnt=()=>{const n=mt.value.length,info=$('#mcnt');info.removeAttribute('role');info.textContent=n?n+' / '+mt.maxLength:'';$('#ms').disabled=!mt.value.trim()};
    mt.addEventListener('input',cnt);this.cnt=cnt;
    $('#mc').onclick=()=>this.close();$('#mx').onclick=()=>this.close();
    md.addEventListener('click',e=>{if(e.target===md)this.close()});
    document.addEventListener('keydown',e=>{if(!md.classList.contains('open'))return;if(e.key==='Escape')this.close();else if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();this.save()}});
    $('#ms').onclick=()=>this.save();}
  close(){const md=$('#modal');if(!md.classList.contains('open'))return;md.classList.add('closing');setTimeout(()=>{md.classList.remove('open','closing');md.removeAttribute('data-note-viewport')},180)}
  check(){const s=getSelection();if(s.isCollapsed||s.toString().trim().length<3)return;
    this.range=s.getRangeAt(0);this.text=s.toString().trim();
    const r=this.range.getBoundingClientRect();
    this.btn.style.display='block';this.btn.style.left=(r.left+r.width/2+scrollX)+'px';this.btn.style.top=(r.top+scrollY)+'px'}
  newNote(text='',ref='',k='',mode='',keys=[]){this.text=text||'';this.ref=ref||'';this.vk=k||'';this.noteMode=mode||'';this.vks=Array.isArray(keys)?keys.slice():[];this.editId=null;this.open()}
  edit(id){const n=this.st.d.notes.find(x=>x.id==id);if(!n)return;this.text=n.q||'';this.ref=n.r||'';this.vk=n.k||'';this.noteMode=n.mode||'';this.vks=Array.isArray(n.ks)?n.ks.slice():[];this.editId=id;this.open(n.t)}
  open(v=''){const mq=$('#mq');mq.textContent=this.text?'«'+this.text+'»':'';mq.dataset.ref=this.text&&this.ref?this.ref+(this.noteMode&&window.__noteEditionLabel?' · '+window.__noteEditionLabel(this.noteMode):''):'';$('#mh').textContent=tr(this.editId?'n_edit':'a_note');$('#mt').value=v;this.cnt();$('#modal').classList.remove('closing');$('#modal').classList.add('open');this.btn.style.display='none';setTimeout(()=>{const t=$('#mt');t.focus({preventScroll:true});t.setSelectionRange(t.value.length,t.value.length);syncNoteViewport()},60)}
  save(){const body=$('#mt').value.trim();if(!body)return;
    const previous=this.st.d.notes,ns=previous.slice(),index=this.editId?ns.findIndex(x=>x.id==this.editId):-1;let nid;
    if(index>=0){const ed=ns[index];nid=ed.id;ns[index]={...ed,t:body,u:Date.now()}}
    else{nid=Date.now();const o={id:nid,q:this.text,t:body};if(this.ref)o.r=this.ref;if(this.vk)o.k=this.vk;if(this.text&&this.noteMode)o.mode=this.noteMode;if(this.vks?.length>1)o.ks=this.vks;ns.push(o)}
    this.st.d.notes=ns;
    if(!this.st.save()){
      this.st.d.notes=previous;
      const info=$('#mcnt');info.setAttribute('role','status');info.textContent=tr('n_savefail');
      $('#mt').focus({preventScroll:true});return;
    }
    this.close();this.editId=null;getSelection().removeAllRanges();this.ui.renderNotes(nid)}
}

class UIManager{
  constructor(st,fx,au){this.st=st;this.fx=fx;this.au=au;this.idleT=setTimeout(()=>document.body.classList.add('idle'),3000);this.init()}
  init(){
    const d=this.st.d,R=document.documentElement;
    this.initThemes();
    const checkTheme=()=>{
      if(d.autoTheme)this.applyTheme();
    };
    document.addEventListener('visibilitychange',()=>{
      if(document.visibilityState==='visible')checkTheme();
    });
    addEventListener('pageshow',checkTheme);
    addEventListener('focus',checkTheme);
    const tick=()=>{
      checkTheme();
      setTimeout(tick,60000-Date.now()%60000);
    };
    tick();
    $('#parts').onclick=e=>{const p=e.target.dataset.p;if(p)this.part(p)};
    $('#tracks').onclick=e=>{const i=e.target.dataset.i;if(+i===5&&!this.au.file){$('#af').click();return}if(i!==undefined){this.au.load(+i);this.sync();this.mark()}};
    const mk=(id,key,list)=>{const el=$(id);el.innerHTML=list.map(v=>v?`<div class="sw" role="button" tabindex="0" aria-label="${v}" data-c="${v}" style="background:${v}"></div>`:'<button class="btn" data-c="" data-t="auto">Авто</button>').join('')+'<input type="color" value="#e0c27a" data-ta="a_cc">';const um=()=>{if((key==='head'||key==='color')&&d.autoTheme){this.st.set('autoTheme',false);this.applyTheme()}};el.onclick=e=>{if(e.target.dataset.c!==undefined){um();this.color(key,e.target.dataset.c)}};el.querySelector('input').oninput=e=>{um();this.color(key,e.target.value)}};
    mk('#colors','color',['','#f1e9d2','#e0c27a','#bcd4f5','#b9cdb0','#e3b9b3','#2e2518']);
    mk('#heads','head',['','#b6b9c4','#c9a0dc','#8fd3c8','#e8836b','#9fb8ff','#8c5a1c']);
    mk('#lcolors','lcolor',['','#ffd27a','#ffffff','#8fb8ff','#ff9a76','#b08cff']);
    $('#bgs').onclick=e=>{const b=e.target.dataset.b;if(b)this.bg(b)};$('#ls').oninput=e=>this.lsize(+e.target.value);
    document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>this.tab(b.dataset.tab));
    const languageButton=$('#lb'),languageMenu=$('#lm');
    const phoneLanguage=matchMedia('(hover:none) and (pointer:coarse) and (max-width:600px), (hover:none) and (pointer:coarse) and (max-height:500px) and (max-width:960px)');
    let languageTimeout;
    const syncLanguagePivot=()=>{
      if(phoneLanguage.matches&&languageMenu.offsetWidth){
        // offsetWidth is untransformed: the menu and suspension thread share one anchor.
        languageMenu.parentElement.style.setProperty('--lang-suspend-x',languageMenu.offsetWidth/2+'px');
      }
    };
    const armLanguageTimeout=()=>{
      clearTimeout(languageTimeout);
      languageTimeout=setTimeout(()=>languageMenu.classList.remove('open'),5000);
    };
    if(typeof ResizeObserver!=='undefined')new ResizeObserver(syncLanguagePivot).observe(languageMenu);
    ['pointerdown','keydown','scroll'].forEach(type=>languageMenu.addEventListener(type,()=>{
      if(phoneLanguage.matches&&languageMenu.classList.contains('open'))armLanguageTimeout();
    },{passive:true}));
    const syncLanguageMenu=()=>{
      const open=languageMenu.classList.contains('open');
      languageMenu.inert=!open;
      languageButton.setAttribute('aria-expanded',String(open));
      if(open&&phoneLanguage.matches){
        syncLanguagePivot();
        if(languageTimeout===undefined)armLanguageTimeout();
      }else{
        clearTimeout(languageTimeout);
        languageTimeout=undefined;
      }
    };
    phoneLanguage.addEventListener('change',syncLanguageMenu);
    new MutationObserver(syncLanguageMenu).observe(languageMenu,{attributes:true,attributeFilter:['class']});
    languageButton.onclick=e=>{e.stopPropagation();languageMenu.classList.toggle('open')};document.addEventListener('click',()=>languageMenu.classList.remove('open'));
    $('#lm').onclick=e=>{const l=e.target.dataset.l;if(l){this.st.set('lang',l);this.i18n()}};
    $('#cm').onclick=()=>this.calm(!this.st.d.calm);
    $('#af').onchange=e=>{const f=e.target.files[0];if(f){this.au.file=f;this.au.load(5);this.sync();this.mark()}};
    const pr=$('#prayer');wr($('#pt'));wr($('#bl'));
    let prayed=false,needLang=false;
    try{
      prayed=!!sessionStorage.getItem('prayed');
      needLang=!localStorage.getItem('langChosen');
    }catch{}
    const startPrayer=()=>{
      const motion=!matchMedia('(prefers-reduced-motion:reduce)').matches && !document.body.classList.contains('calm');
      const textDelay=motion&&needLang?990:700;
      setTimeout(()=>{$('#pt').classList.add('in');pr.classList.add('go')},textDelay);
    };
    if(prayed)pr.classList.add('off');
    else if(needLang)addEventListener('langchosen',startPrayer,{once:true});
    else if(document.documentElement.classList.contains('rdy'))startPrayer();
    else document.addEventListener('reader-revealed',startPrayer,{once:true});
    $('#pb').onclick=()=>{pr.classList.add('off');try{sessionStorage.setItem('prayed',1)}catch(e){}};$('#pr').onclick=()=>{$('#panel').classList.remove('open');pr.classList.remove('off')};
    $('#fonts').innerHTML=['Optima','Literata','Lora','EB Garamond','PT Serif','Montserrat'].map(k=>`<button class="btn" data-font="${k}" style="font-family:${FONTS[k]}">${k}</button>`).join('');$('#fonts').onclick=e=>{const b=e.target.closest('[data-font]');if(b)this.font(b.dataset.font)};
    $('#fs').oninput=e=>this.size(+e.target.value);
    $('#vol').oninput=e=>this.au.vol(+e.target.value);
    $('#play').onclick=()=>{this.au.toggle();this.sync()};
    $('#clk').onclick=()=>{this.st.set('click',!this.st.d.click);this.mark()};
    const tg=id=>['panel','npanel','ppanel','hpanel','rpanel'].forEach(k=>{const e=$('#'+k);e.classList.toggle('open',k===id&&!e.classList.contains('open'))});$('#bSet').onclick=()=>tg('panel');$('#bNotes').onclick=()=>{tg('npanel');if($('#npanel').classList.contains('open'))this.renderNotes()};$('#bPr').onclick=()=>tg('ppanel');$('#bHeart').onclick=()=>tg('hpanel');$('#dt').onclick=()=>{const o=$('#dock').classList.toggle('open');if(!o)['panel','npanel','ppanel','hpanel','rpanel'].forEach(k=>$('#'+k).classList.remove('open'))};$('#fb').onclick=e=>{e.stopPropagation();const o=$('#fold').classList.toggle('open');$('#fb').setAttribute('aria-expanded',o)};document.addEventListener('click',e=>{const f=$('#fold');if(f.classList.contains('open')&&!f.contains(e.target)&&!atmoQuickRoute){f.classList.remove('open');$('#fb').setAttribute('aria-expanded',false)}});
    this.color('lcolor',d.lcolor);this.bg(d.bg);this.lsize(d.lsize);this.tab('view');this.calm(!!d.calm);this.applyTheme();this.font(d.font);this.size(d.size);this.part(d.particles);this.mode('full');document.querySelectorAll('.mode button').forEach(b=>b.onclick=()=>this.mode(b.dataset.m));this.mark();
    $('#vol').value=d.vol;this.renderNotes();
    // Появление глав
    this.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');this.io.unobserve(e.target)}}),{threshold:.12});
    this.io.observe($('.hero'));
    initTapFeedback(this.st,this.au);
    // Zen
    const wake=()=>{document.body.classList.remove('idle');clearTimeout(this.idleT);this.idleT=null};
    ['mousemove','touchstart','scroll','keydown'].forEach(ev=>addEventListener(ev,wake,{passive:true}));wake();
    // На телефоне книга и глава восстанавливаются в читалке, а экран начинается с креста.
    if(!matchMedia('(max-width:880px), (pointer:coarse)').matches){
      let pt;addEventListener('scroll',()=>{clearTimeout(pt);pt=setTimeout(()=>{try{localStorage.setItem('theo-pos',scrollY)}catch(e){}},250)},{passive:true});
    }
  }
  mode(m){document.body.dataset.mode=m;this.st.set('mode',m);document.querySelectorAll('.mode button').forEach(b=>b.classList.toggle('on',b.dataset.m===m))}
  ripple(x,y){for(let i=0;i<2;i++){const r=document.createElement('div');r.className='rip'+(i?' b':'');r.style.left=x+'px';r.style.top=y+'px';document.body.appendChild(r);r.addEventListener('animationend',()=>r.remove())}}
  sync(){const on=this.au.playing;$('#play').classList.toggle('on',on);$('#play').textContent=tr(on?'pause':'play')}
  color(k,c){
    this.st.set(k,c);
    if(k!=='lcolor'){
      this.applyTheme();
      return;
    }
    document.documentElement.style.setProperty('--lc',c);
    document.querySelectorAll('#lcolors [data-c]').forEach(e=>e.classList.toggle('on',e.dataset.c===c));
  }
  bg(b){document.documentElement.dataset.bg=b;this.st.set('bg',b);this.mark()}
  lsize(v){document.documentElement.style.setProperty('--ls',v+'px');$('#ls').value=v;this.st.set('lsize',v)}
  tab(k){$('#panel').scrollTop=0;document.querySelectorAll('[data-s]').forEach(e=>e.classList.toggle('on',e.dataset.s===k));document.querySelectorAll('.tabs button').forEach(e=>e.classList.toggle('on',e.dataset.tab===k))}
  labels(){$('#parts').innerHTML=[['off','p0'],['snow','p1'],['rain','p2'],['incense','p3']].map(([k,n])=>`<button class="btn" data-p="${k}">${tr(n)}</button>`).join('');
    $('#tracks').innerHTML=['rain','fire','choir','classic','storm','own'].map((n,i)=>`<button class="btn" data-i="${i}">${tr('s_'+n)}</button>`).join('');
    $('#bgs').innerHTML=['none','glow','fog','stars'].map(k=>`<button class="btn" data-b="${k}">${tr('bg_'+k)}</button>`).join('');this.mark()}
  i18n(){const supported=['ru','en','hy','de'],l=supported.includes(this.st.d.lang)?this.st.d.lang:'ru',langIndex={ru:0,en:1,hy:2,de:4};if(this.st.d.lang!==l){this.st.d.lang=l;this.st.save()}
    LANG=langIndex[l]??0;document.documentElement.lang=l;
    document.querySelectorAll('[data-t]').forEach(e=>{const v=D[e.dataset.t];if(v)e.textContent=v[LANG]});xLabels();
    $('#plist').innerHTML=PR.map(p=>`<details><summary>${p.title[l]||p.title.ru}</summary><p>${p.text[l]||p.text.ru}</p></details>`).join('');document.querySelectorAll('[data-ta]').forEach(e=>{const v=D[e.dataset.ta];if(v)e.setAttribute('aria-label',v[LANG])});$('#mt').placeholder=tr('ph');
    [['#pt','prayer'],['#bl','bless']].forEach(([q,k])=>{const e=$(q),w=e.classList.contains('in');e.classList.remove('in');e.textContent=tr(k);wr(e);if(w)e.classList.add('in')});
    this.observeBook();
    this.labels();this.sync();
    const labels={
      ru:['Предыдущие темы','Следующие темы','День','Ночь'],
      en:['Previous themes','Next themes','Day','Night'],
      hy:['Նախորդ թեմաները','Հաջորդ թեմաները','Ցերեկ','Գիշեր'],
      de:['Vorherige Designs','Weitere Designs','Tag','Nacht']
    }[l];
    $('#themesPrev').ariaLabel=labels[0];
    $('#themesNext').ariaLabel=labels[1];
    $('#themesDay').ariaLabel=labels[2];
    $('#themesNight').ariaLabel=labels[3];$('#themesAuto').ariaLabel=tr('autoth');
    for(const swatch of $('#themes').children){
      const key=swatch.dataset.th;
      const preset=this.presets.get(key);
      swatch.ariaLabel=preset ? labels[preset.night?3:2]+' '+preset.day : themeNames[key][l];
    }
    if($('#modal').classList.contains('open'))$('#mh').textContent=tr(sh.editId?'n_edit':'a_note');this.calm(this.st.d.calm);this.renderNotes();if(LC)LC.apply();
    $('#fold').dataset.label=tr('a_camp');document.querySelectorAll('#lm button').forEach(b=>b.classList.toggle('on',b.dataset.l===l))}
  observeBook(){if(!this.io)this.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');this.io.unobserve(e.target);if(e.target.id==='end')setTimeout(()=>$('#bl').classList.add('in'),3200)}}),{threshold:.12});document.querySelectorAll('#bookBody .rv,#bookBody h2').forEach(n=>this.io.observe(n))}
  calm(v){document.body.classList.toggle('calm',v);this.st.set('calm',v);$('#cm').classList.toggle('on',!v);$('#cm').textContent=tr('anim')+': '+tr(v?'off':'on')}
  // One row per local day. Each triplet is background, text, heading and cross accent.
  static MONTH=[
    ['#f1e8d6','#392e22','#784828', '#16110e','#dfd1bc','#e6b47d'],
    ['#e2ebe9','#233937','#205f60', '#08191b','#cadeda','#82cec5'],
    ['#eae5ef','#342d42','#604575', '#171221','#dbd2e6','#c5a5e0'],
    ['#e5ebdc','#283525','#426035', '#0f1a12','#d2dcc8','#a9cf91'],
    ['#f1e1dc','#412e2b','#893e39', '#200f13','#e4ceca','#ef9f92'],
    ['#e0e8f1','#25344a','#305688', '#0c1525','#d0dbea','#90baf1'],
    ['#efe7d7','#393123','#715323', '#141516','#ded9cd','#e6c484'],
    ['#dfeae4','#253c35','#20614a', '#091915','#c8ded5','#80c9ad'],
    ['#eee2e9','#422d3b','#803f61', '#1d111c','#e0ccd9','#df9dc3'],
    ['#e1e7e9','#28383e','#38596b', '#0e171e','#cddae1','#98c5d9'],
    ['#f3e6ce','#423322','#845020', '#1b140d','#e3d5c1','#e7b673'],
    ['#e4e5f1','#30324a','#494f87', '#101227','#d1d4eb','#a2acf3'],
    ['#e8ebdf','#30372a','#555e2d', '#14180e','#d9ddc6','#bccd88'],
    ['#f1e2d9','#452e26','#85402a', '#20130f','#e4cfc3','#efab83'],
    ['#dee9eb','#21363d','#215d70', '#091820','#c9dfe4','#86cbdc'],
    ['#ebe4dc','#392f2b','#6e4941', '#1b1413','#e0d1ca','#d9aa94'],
    ['#e7e3ed','#382d41','#644365', '#191120','#dbd1e3','#d1a6d1'],
    ['#dfe9df','#253629','#386344', '#0c1911','#cde0cf','#90caa0'],
    ['#ede7da','#3f3224','#785127', '#171311','#dbd4c3','#d5b489'],
    ['#dfe6ef','#27374c','#3c5481', '#0b1320','#cdd8e6','#a1bae2'],
    ['#efe1e1','#442b33','#853756', '#1e0e16','#e3cdd2','#eb99b4'],
    ['#e3ebe6','#243934','#296252', '#0d1c19','#c8ddd5','#96d0bd'],
    ['#eae6de','#373530','#62523b', '#141517','#d6d5cd','#d7bb91'],
    ['#e4e6ee','#303444','#42577a', '#111623','#cfd6e8','#a4bce8'],
    ['#f0e3d4','#3f3023','#75432b', '#1c120f','#e1d0c1','#e6a781'],
    ['#e2ebed','#233941','#295870', '#0a1821','#c7dce5','#8cc3e0'],
    ['#eae8d9','#373522','#5e5b24', '#19180d','#dcd9c1','#d6cb83'],
    ['#ede2eb','#402f41','#77426e', '#1b1020','#e1d1e1','#d8a4cc'],
    ['#e1e8e4','#273a33','#365f54', '#0c1917','#ceddd7','#97c4b7'],
    ['#e7e5f0','#34304a','#584488', '#141126','#d6d2e8','#b6a6ed'],
    ['#f2e9d9','#3b2f23','#774722', '#110f10','#dfd4c4','#ebbe85']
  ];
  static BAR={'blue-dark':'#070b14','dark-black':'#000000','nardo-grey':'#4a4c50','warm-parchment':'#f4ebd8','forest':'#08130e','bordeaux':'#16080d','dusk':'#120d1f','ice':'#e3ecf3','dark-sky':'#08182a'};
  static HEAD={'blue-dark':'#8fd3c8','dark-black':'#b6b9c4','nardo-grey':'#f2c4a8','warm-parchment':'#8c5a1c','forest':'#a8d98f','bordeaux':'#e8836b','dusk':'#c9a0dc','ice':'#2d5f8b','dark-sky':'#7fd0ff'};/* цвет заголовков и креста в авто-режиме, контраст ≥4.5:1 */
  initThemes(){
    const list=$('#themes'),prev=$('#themesPrev'),next=$('#themesNext');
    this.presets=new Map();
    const add=(key,bg,night)=>{
      const button=document.createElement('button');
      button.type='button';
      button.dataset.th=key;
      button.style.setProperty('--sample-bg',bg);
      button.dataset.shade=night?'night':'day';
      list.append(button);
    };
    for(const key of Object.keys(themeNames)){
      add(key,UIManager.BAR[key],key!=='ice'&&key!=='warm-parchment');
    }
    for(const day of [1,2,3,4,5,6,8,9,10,11,12,13,14,17,18,21,23,26,27,29,31]){
      for(const night of day===31?[false]:[false,true]){
        const key=(night?'night-':'day-')+day;
        const [bg,fg,head]=UIManager.MONTH[day-1].slice(night?3:0);
        this.presets.set(key,{day,night,bg,fg,head});
        add(key,bg,night);
      }
    }
    const sync=()=>{
      prev.disabled=list.scrollLeft<=1;
      next.disabled=list.scrollLeft+list.clientWidth>=list.scrollWidth-1;
    };
    const dayFilter=$('#themesDay'),nightFilter=$('#themesNight');
    const saved=list.querySelector('[data-th="'+CSS.escape(String(this.st.d.theme))+'"]');
    this.filterThemes=shade=>{
      const mode=this.st.d.autoTheme?'auto':shade;
      const toggle=dayFilter.parentElement;
      toggle.dataset.mode=mode;
      [dayFilter,$('#themesAuto'),nightFilter].forEach((b,i)=>b.setAttribute('aria-pressed',String(['day','auto','night'][i]===mode)));
      if(list.dataset.shade===shade)return;
      list.dataset.shade=shade;
      for(const swatch of list.children)swatch.hidden=swatch.dataset.shade!==shade;
      list.scrollTo({left:0,behavior:'instant'});
      this.markThemeSelection();
      sync();
    };
    const auto=$('#themesAuto'),toggle=auto.parentElement;
    const choose=mode=>{
      if(mode==='auto'){
        this.st.set('autoTheme',true);
        this.applyTheme();
        return;
      }
      const swatches=Array.from(list.children).filter(b=>b.dataset.shade===mode);
      const target=swatches.find(b=>b.dataset.th===this.st.d.theme)||swatches.find(b=>b.dataset.th===list.dataset[mode])||swatches[0];
      if(target)target.click();
    };
    const modes=['day','auto','night'];
    let gesture;
    const indexAt=x=>{const r=toggle.getBoundingClientRect();return Math.max(0,Math.min(2,Math.floor(3*(x-r.left)/r.width)))};
    [dayFilter,auto,nightFilter].forEach((b,i)=>{
      b.onclick=()=>choose(modes[i]);
      b.onkeydown=e=>{
        if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
        e.preventDefault();const j=Math.max(0,Math.min(2,i+(e.key==='ArrowRight'?1:-1)));
        toggle.children[j].focus();choose(modes[j]);
      };
    });
    toggle.onpointerdown=e=>{
      if(e.isPrimary&&e.button===0)gesture={x:e.clientX,id:e.pointerId};
    };
    toggle.onpointermove=e=>{
      if(!gesture||gesture.id!==e.pointerId)return;
      if(!gesture.drag&&Math.abs(e.clientX-gesture.x)>5){
        gesture.drag=true;toggle.setPointerCapture(e.pointerId);
      }
      if(gesture.drag)toggle.dataset.preview=modes[indexAt(e.clientX)];
    };
    toggle.onpointerup=e=>{
      if(!gesture||gesture.id!==e.pointerId)return;
      if(gesture.drag)choose(modes[indexAt(e.clientX)]);
      gesture=null;delete toggle.dataset.preview;
    };
    toggle.onpointercancel=()=>{gesture=null;delete toggle.dataset.preview};

    const behavior=()=>this.st.d.calm||matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth';
    this.revealTheme=button=>{
      const left=button.offsetLeft;
      const right=left+button.offsetWidth;
      if(left<list.scrollLeft||right>list.scrollLeft+list.clientWidth){
        list.scrollTo({left:left-(list.clientWidth-button.offsetWidth)/2,behavior:behavior()});
      }
    };
    const page=direction=>list.scrollBy({left:direction*Math.max(1,list.clientWidth-(list.querySelector('button:not([hidden])')?.offsetWidth||40)),behavior:behavior()});
    prev.onclick=()=>page(-1);
    next.onclick=()=>page(1);
    list.addEventListener('scroll',sync,{passive:true});
    new ResizeObserver(()=>{
      if(list.clientWidth){
        const slots=Math.max(1,Math.min(5,Math.floor(list.clientWidth/36)));
        list.style.setProperty('--swatch-width',list.clientWidth/slots+'px');
      }
      const selected=list.querySelector('[aria-pressed=true]:not([hidden])');
      if(selected&&list.clientWidth)list.scrollLeft=selected.offsetLeft-(list.clientWidth-selected.offsetWidth)/2;
      sync();
    }).observe(list);
    list.onkeydown=e=>{
      const visible=[...list.children].filter(button=>!button.hidden);
      const index=visible.indexOf(e.target);
      const target={ArrowLeft:visible[index-1],ArrowRight:visible[index+1],
                    Home:visible[0],End:visible.at(-1)}[e.key];
      if(!target||e.altKey||e.metaKey)return;
      e.preventDefault();
      target.focus({preventScroll:true});
      this.revealTheme(target);
    };
    list.onclick=e=>{
      const theme=e.target.dataset.th;
      if(!theme)return;
      list.dataset[e.target.dataset.shade]=theme;
      Object.assign(this.st.d,{autoTheme:false,theme,color:'',head:''});
      this.st.save();
      this.applyTheme();
    };
    this.filterThemes(saved?.dataset.shade||'night');
  }
  markThemeSelection(){
    const {theme,autoTheme}=this.st.d;
    const list=$('#themes');
    const selected=autoTheme?null:[...list.children].find(button=>button.dataset.th===theme);
    const focusable=selected&&!selected.hidden?selected:list.querySelector('button:not([hidden])');
    for(const swatch of list.children){
      swatch.setAttribute('aria-pressed',swatch===selected);
      swatch.tabIndex=swatch===focusable?0:-1;
    }
    if(selected&&!selected.hidden&&selected.offsetWidth)this.revealTheme(selected);
  }
  applyTheme(now=new Date()){
    const d=this.st.d,root=document.documentElement;
    const day=now.getDate()-1;
    const night=now.getHours()<8||now.getHours()>=19;
    const key=d.autoTheme ? day+'-'+night : null;
    if(key&&this.activePalette===key)return;
    this.activePalette=key;
    const manual=this.presets.get(d.theme);
    if(!manual&&!Object.prototype.hasOwnProperty.call(UIManager.BAR,d.theme))d.theme='dark-black';
    const palette=d.autoTheme||!!manual;
    const [bg,fg,head]=d.autoTheme ? UIManager.MONTH[day].slice(night?3:0)
      : manual ? [manual.bg,manual.fg,manual.head] : [UIManager.BAR[d.theme],'',UIManager.HEAD[d.theme]];
    const dark=d.autoTheme?night:manual?.night;
    const chosen=$('#themes').querySelector('[data-th="'+CSS.escape(d.theme)+'"]');
    this.filterThemes?.(d.autoTheme?(night?'night':'day'):chosen?.dataset.shade||'night');
    const lightBase=parseInt(bg.slice(1,3),16)>parseInt(bg.slice(5,7),16)?'warm-parchment':'ice';
    root.dataset.theme=palette ? (dark?'blue-dark':lightBase) : d.theme;
    root.toggleAttribute('data-calendar',palette);
    const style=root.style;
    style.setProperty('--bg',palette?bg:'');
    style.setProperty('--fg',d.autoTheme?fg:d.color||fg);
    style.setProperty('--head',d.autoTheme?head:d.head||head);
    const meta=document.querySelector('meta[name=theme-color]');
    if(meta){
      meta.dataset.readerColor=bg;
      if(!root.classList.contains('launching'))meta.content=bg;
    }
    this.markThemeSelection();
    for(const [id,key] of [['colors','color'],['heads','head']]){
      document.querySelectorAll('#'+id+' [data-c]').forEach(button=>{
        button.classList.toggle('on',button.dataset.c===(d.autoTheme?'':d[key]));
      });
    }
    this.mark();
  }
  font(f){if(!['Optima','Literata','Lora','EB Garamond','PT Serif','Montserrat'].includes(f))f='Literata';loadFont(f);document.documentElement.style.setProperty('--ff',FONTS[f]);document.body.style.fontFamily=FONTS[f];this.st.set('font',f);this.mark()}
  size(n){document.documentElement.style.setProperty('--base-font-size',n+'px');$('#fs').value=n;$('#fsv').textContent=n;this.st.set('size',n)}
  part(p){this.fx.setMode(p);this.st.set('particles',p);this.mark()}
  mark(){const d=this.st.d;
    document.querySelectorAll('[data-font]').forEach(e=>e.classList.toggle('on',e.dataset.font===d.font));
    document.querySelectorAll('[data-p]').forEach(e=>e.classList.toggle('on',e.dataset.p===d.particles));
    document.querySelectorAll('[data-i]').forEach(e=>e.classList.toggle('on',+e.dataset.i===d.track));
    $('#clk').setAttribute('aria-pressed',!!d.click);$('#clk').classList.toggle('on',d.click);$('#clk').textContent=tr('click')+': '+tr(d.click?'on':'off');document.querySelectorAll('[data-b]').forEach(e=>e.classList.toggle('on',e.dataset.b===d.bg))}
  renderNotes(hot){const n=this.st.d.notes,nb=$('#bNew');$('#nc').textContent=n.length;try{window.__markNotes&&window.__markNotes()}catch(e){}
    if(nb){nb.dataset.l=tr('a_note');nb.setAttribute('aria-label',tr('a_note'))}
    const loc=['ru','en','hy','pl','de','hu'][LANG]||'en',fmt=id=>{try{return new Date(+id).toLocaleDateString(loc,{day:'numeric',month:'short',year:'numeric'})}catch(e){return ''}};
    const I=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
    const ic={edit:I('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16z"/>'),copy:I('<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/>'),del:I('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>')};
    $('#notes').innerHTML=(n.length?n.slice().reverse().map((x,k)=>`<article class="note nn${x.id==hot?' fresh':''}" data-id="${x.id}" style="--i:${Math.min(k,8)}"><div class="nn-top"><time>${esc(fmt(x.id))}${x.u?' · ✎':''}</time><div class="nn-act"><button type="button" data-edit="${x.id}" title="${esc(tr('n_edit'))}" aria-label="${esc(tr('n_edit'))}">${ic.edit}</button><button type="button" data-copy="${x.id}" title="${esc(tr('n_copy'))}" aria-label="${esc(tr('n_copy'))}">${ic.copy}</button><button type="button" data-del="${x.id}" title="${esc(tr('del'))}" aria-label="${esc(tr('del'))}">${ic.del}</button></div></div>${x.r?`<b class="nn-ref">${esc(x.r+(x.mode&&window.__noteEditionLabel?' · '+window.__noteEditionLabel(x.mode):''))}</b>`:''}${x.q?`<q>«${esc(x.q.slice(0,160))}${x.q.length>160?'…':''}»</q>`:''}<p class="nn-t">${esc(x.t)}</p></article>`).join(''):
      '');
    const nt=$('#notes'),find=id=>this.st.d.notes.find(x=>x.id==id);
    nt.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>sh.edit(b.dataset.edit));
    nt.querySelectorAll('.nn-t,.nn>q').forEach(e=>e.onclick=()=>sh.edit(e.closest('.nn').dataset.id));
    nt.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{const x=find(b.dataset.copy);if(!x)return;const t=(x.q?'«'+x.q+'»'+(x.mode&&window.__noteEditionLabel?' · '+window.__noteEditionLabel(x.mode):'')+'\n':'')+x.t;try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(_){}a.remove()}
      b.classList.add('ok');b.title=tr('n_copied');setTimeout(()=>{b.classList.remove('ok');b.title=tr('n_copy')},1300)});
    nt.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const c=b.closest('.nn');const go=()=>{const prev=this.st.d.notes;this.st.d.notes=prev.filter(x=>x.id!=b.dataset.del);if(this.st.save())this.renderNotes();else{this.st.d.notes=prev;c?.classList.remove('gone')}};if(c){c.classList.add('gone');setTimeout(go,260)}else go()})}
}
const wr=el=>{el.classList.add('wr');el.innerHTML=el.textContent.split(' ').map((w,i)=>`<span style="--i:${i}">${w}</span>`).join(' ')};
const D={"title":["","","","","",""],"sub":["","","","","",""],"prayer":["Господи Иисусе Христе, Сыне Божий, помилуй меня, грешного.","Lord Jesus Christ, Son of God, have mercy on me, a sinner.","Տեր Հիսուս Քրիստոս, Աստծո Որդի, ողորմիր ինձ՝ մեղավորիս։","Panie Jezu Chryste, Synu Boży, zmiłuj się nade mną, grzesznym.","Herr Jesus Christus, Sohn Gottes, erbarme Dich meiner, des Sünders.","Uram, Jézus Krisztus, Isten Fia, könyörülj rajtam, bűnösön."],"amen":["Аминь","Amen","Ամեն","Amen","Amen","Ámen"],"bless":["Да благословит каждого, читающего это, Господь Бог наш Иисус Христос. Аминь.","May our Lord God Jesus Christ bless everyone who reads this. Amen.","Թող մեր Տեր Աստված Հիսուս Քրիստոսը օրհնի յուրաքանչյուրին, ով կարդում է սա։ Ամեն։","Niech Pan, nasz Bóg Jezus Chrystus, błogosławi każdemu, kto to czyta. Amen.","Möge unser Herr und Gott Jesus Christus jeden segnen, der dies liest. Amen.","Áldjon meg minden olvasót a mi Urunk és Istenünk, Jézus Krisztus. Ámen."],"t_view":["Вид","Appearance","Տեսք","Wygląd","Ansicht","Megjelenés"],"t_atm":["Атмосфера","Atmosphere","Մթնոլորտ","Atmosfera","Atmosphäre","Hangulat"],"t_snd":["Звук","Sound","Ձայն","Dźwięk","Klang","Hang"],"t_more":["Ещё","More","Ավելին","Więcej","Mehr","Továbbiak"],"theme":["Тема","Theme","Թեմա","Motyw","Thema","Téma"],"bg":["Фон","Background","Ֆոն","Tło","Hintergrund","Háttér"],"font":["Шрифт","Font","Տառատեսակ","Krój pisma","Schrift","Betűtípus"],"serif":["С засечками","With serifs","Ելուստներով","Szeryfowy","Mit Serifen","Talpas"],"sans":["Без засечек","Without serifs","Առանց ելուստների","Bezszeryfowy","Ohne Serifen","Talpatlan"],"ctext":["Цвет текста","Text color","Տեքստի գույն","Kolor tekstu","Textfarbe","Szöveg színe"],"chead":["Цвет заголовков и креста","Heading and cross color","Վերնագրերի և խաչի գույն","Kolor nagłówków i krzyża","Farbe der Überschriften und des Kreuzes","Címek és kereszt színe"],"size":["Размер","Size","Չափ","Rozmiar","Größe","Méret"],"auto":["Авто","Auto","Ավտո","Auto","Auto","Automatikus"],"parts":["Частицы","Particles","Մասնիկներ","Cząsteczki","Partikel","Részecskék"],"p0":["Нет","None","Չկա","Brak","Keine","Nincs"],"p1":["Снег","Snow","Ձյուն","Śnieg","Schnee","Hó"],"p2":["Дождь","Rain","Անձրև","Deszcz","Regen","Eső"],"p3":["Фимиам","Incense","Խունկ","Kadzidło","Weihrauch","Tömjén"],"light":["Свет курсора","Cursor light","Կուրսորի լույս","Światło kursora","Cursor-Licht","Kurzor fénye"],"lsize":["Размер света","Light size","Լույսի չափ","Rozmiar światła","Lichtgröße","Fény mérete"],"lcolor":["Цвет света","Light color","Լույսի գույն","Kolor światła","Lichtfarbe","Fény színe"],"autoth":["Автосмена тем","Switch themes automatically","Թեմաների ավտոմատ փոփոխություն","Automatyczna zmiana motywów","Automatischer Themenwechsel","Automatikus témaváltás"],"on":["вкл","on","միաց.","wł.","an","be"],"off":["выкл","off","անջ.","wył.","aus","ki"],"candle":["Свеча","Candle","Մոմ","Świeca","Kerze","Gyertya"],"bg_none":["Чистый","Plain","Պարզ","Czyste","Schlicht","Tiszta"],"bg_glow":["Сияние","Glow","Փայլ","Blask","Schein","Ragyogás"],"bg_fog":["Туман","Fog","Մառախուղ","Mgła","Nebel","Köd"],"bg_stars":["Звёзды","Stars","Աստղեր","Gwiazdy","Sterne","Csillagok"],"s_rain":["Дождь","Rain","Անձրև","Deszcz","Regen","Eső"],"s_fire":["Камин","Fireplace","Բուխարի","Kominek","Kamin","Kandalló"],"s_choir":["Хор","Choir","Երգչախումբ","Chór","Chor","Kórus"],"s_classic":["Классика","Classical","Դասական","Klasyka","Klassik","Klasszikus"],"s_storm":["Метель","Blizzard","Բուք","Zamieć","Schneesturm","Hóvihar"],"s_own":["Свой трек","Your own track","Սեփական ձայնագրություն","Własny utwór","Eigene Audiodatei","Saját zene"],"play":["Играть","Play","Միացնել","Odtwórz","Abspielen","Lejátszás"],"pause":["Пауза","Pause","Դադար","Pauza","Pause","Szünet"],"click":["Клик","Click","Կտտոց","Klik","Klick","Kattintás"],"vol":["Громкость","Volume","Ձայնի ուժգնություն","Głośność","Lautstärke","Hangerő"],"anim":["Анимации","Animations","Անիմացիաներ","Animacje","Animationen","Animációk"],"prayerbtn":["Молитва","Prayer","Աղոթք","Modlitwa","Gebet","Ima"],"notes":["Заметки","Notes","Նշումներ","Notatki","Notizen","Jegyzetek"],"settings":["Настройки","Settings","Կարգավորումներ","Ustawienia","Einstellungen","Beállítások"],"refl":["Размышления","Reflections","Խորհրդածություններ","Refleksje","Gedanken","Elmélkedések"],"empty":["Смахните стих влево, чтобы добавить размышление.","Swipe left across a verse to add a reflection.","Սահեցրեք համարի տեքստի վրայով ձախ՝ խորհրդածություն ավելացնելու համար։","Przesuń werset w lewo, aby dodać refleksję.","Wischen Sie auf einem Vers nach links, um einen Gedanken hinzuzufügen.","Húzd balra a verset, hogy elmélkedést adj hozzá."],"addn":["Добавить размышление","Add reflection","Ավելացնել խորհրդածություն","Dodaj refleksję","Gedanken hinzufügen","Elmélkedés hozzáadása"],"ph":["Ваше размышление…","Your reflection…","Ձեր խորհրդածությունը…","Twoja refleksja…","Ihr Gedanke…","Az elmélkedésed…"],"cancel":["Отмена","Cancel","Չեղարկել","Anuluj","Abbrechen","Mégse"],"save":["Сохранить","Save","Պահպանել","Zapisz","Speichern","Mentés"],"del":["удалить","delete","ջնջել","usuń","löschen","törlés"],"m_full":["Развернуто","Expanded","Ընդլայնված","Rozszerzony","Erweitert","Részletes"],"prayers":["Молитвы","Prayers","Աղոթքներ","Modlitwy","Gebete","Imák"],"a_camp":["Звуки природы","Sounds of nature","Բնության ձայներ","Dźwięki natury","Naturklänge","Természet hangjai"],"a_menu":["Меню","Menu","Ընտրացանկ","Menu","Menü","Menü"],"figcap":["Крестом радость пришла всему миру.","Through the Cross joy has come to all the world.","Խաչով ուրախություն եկավ ամբողջ աշխարհին։","Przez Krzyż radość przyszła na cały świat.","Durch das Kreuz kam Freude in die ganze Welt.","A Kereszt által öröm jött az egész világra."],"figcap2":["Сын Божий стал Человеком, чтобы коснуться нас и исцелить.","The Son of God became Man to touch and heal us.","Աստծո Որդին մարդ դարձավ, որպեսզի դիպչի մեզ և բժշկի։","Syn Boży stał się Człowiekiem, aby nas dotknąć i uzdrowić.","Der Sohn Gottes wurde Mensch, um uns zu berühren und zu heilen.","Isten Fia emberré lett, hogy megérinthessen és meggyógyítson minket."],"m_min":["Минимализм","Minimal","Նվազագույն","Minimalnie","Minimalistisch","Minimalista"],"a_cross":["Православный крест","Orthodox cross","Ուղղափառ խաչ","Krzyż prawosławny","Orthodoxes Kreuz","Ortodox kereszt"],"a_wind":["Ветер","Wind","Քամի","Wiatr","Wind","Szél"],"a_birds":["Пение птиц","Birdsong","Թռչունների երգ","Śpiew ptaków","Vogelgesang","Madárdal"],"a_bolt":["Гроза","Thunderstorm","Ամպրոպ","Burza","Gewitter","Zivatar"],"a_note":["Новая заметка","New note","Նոր նշում","Nowa notatka","Neue Notiz","Új jegyzet"],"a_lang":["Язык","Language","Լեզու","Język","Sprache","Nyelv"],"a_cc":["Свой цвет","Custom color","Սեփական գույն","Własny kolor","Eigene Farbe","Egyéni szín"],"close":["Закрыть","Close","Փակել","","Schließen"],"a_textsize":["Размер текста","Text size","Տեքստի չափ","","Textgröße"]};
const TH='assets/audio/bolt.mp3';
const PR=[{"title": {"ru": "Отче наш", "en": "Our Father", "de": "Vaterunser", "hy": "Հայր մեր"}, "text": {"ru": "Отче наш, Который на небесах! Да святится имя Твое.<br>Да придет Царство Твое. Да будет воля Твоя и на земле, как на небе.<br>Хлеб наш насущный дай нам сегодня.<br>И прости нам долги наши, как и мы простили должникам нашим.<br>И не введи нас во искушение. Но избавь нас от лукавого.<br>Ибо Твое есть Царство и сила и слава во веки. Аминь.", "en": "Our Father who is in heaven, Hallowed be Your name.<br>Your kingdom come. Your will be done, on earth as it is in heaven.<br>Give us this day our daily bread.<br>And forgive us our debts, as we also have forgiven our debtors.<br>And do not lead us into temptation, but deliver us from evil.<br>For Yours is the kingdom and the power and the glory forever. Amen.", "de": "Unser Vater, der du bist in den Himmeln, geheiligt werde dein Name;<br>dein Reich komme; dein Wille geschehe, wie im Himmel also auch auf Erden.<br>Unser nötiges Brot gib uns heute;<br>und vergib uns unsere Schulden, wie auch wir unseren Schuldnern vergeben;<br>und führe uns nicht in Versuchung, sondern errette uns von dem Bösen.", "hy": "Հա՛յր մեր, որ երկնքում ես, սուրբ լինի քո անունը.<br>քո արքայությունը գա, քո կամքը լինի ինչպես երկնքում, այնպես էլ երկրի վրա։<br>Տո՛ւր մեզ այսօր մեր հանապազօրյա հացը։<br>Եվ ների՛ր մեզ մեր պարտքերը, ինչպես մենք ենք ներում մեր պարտապաններին։<br>Եվ մի՛ տար մեզ փորձության, այլ ազատի՛ր մեզ չարից։"}}, {"title": {"ru": "Иисусова молитва", "en": "The Jesus Prayer", "de": "Jesusgebet", "hy": "Հիսուսի աղոթք"}, "text": {"ru": "Господи Иисусе Христе, Сыне Божий, помилуй меня, грешного.", "en": "Lord Jesus Christ, Son of God, have mercy on me, a sinner.", "de": "Herr Jesus Christus, Sohn Gottes, erbarme dich meiner, des Sünders.", "hy": "Տեր Հիսուս Քրիստոս, Աստծո Որդի, ողորմիր ինձ՝ մեղավորիս։"}}];
let LC=null,LANG=0;Object.assign(D,{n_savefail:['Не удалось сохранить. Текст остался в поле; попробуйте ещё раз.','Could not save. Your text is still here; try again.','Չհաջողվեց պահպանել։ Տեքստը մնացել է դաշտում, նորից փորձեք։','Nie udało się zapisać. Tekst pozostał w polu. Spróbuj ponownie.','Speichern fehlgeschlagen. Der Text bleibt im Feld. Versuchen Sie es erneut.','A mentés sikertelen. A szöveg megmaradt a mezőben; próbálja újra.'],n_edit:['Изменить заметку','Edit note','Խմբագրել նշումը','Edytuj notatkę','Notiz bearbeiten','Jegyzet szerkesztése'],n_copy:['Копировать','Copy','Պատճենել','Kopiuj','Kopieren','Másolás'],n_copied:['Скопировано','Copied','Պատճենվեց','Skopiowano','Kopiert','Másolva']});
const tr=k=>D[k][LANG];
const FONTS={"Optima":"'Optima Local','Noto Sans Armenian',sans-serif","Montserrat":"'Montserrat','Noto Sans Armenian',sans-serif","Lora":"'Lora','Noto Serif Armenian',serif","Cormorant":"'Cormorant Garamond','Noto Serif Armenian',serif","EB Garamond":"'EB Garamond','Noto Serif Armenian',serif","Playfair":"'Playfair Display','Noto Serif Armenian',serif","Literata":"'Literata','Literata Local','Noto Serif Armenian','PT Serif',Georgia,'Times New Roman',serif","PT Serif":"'PT Serif','Noto Serif Armenian',serif","Spectral":"'Spectral','Noto Serif Armenian',serif","Alegreya":"'Alegreya','Noto Serif Armenian',serif","Philosopher":"'Philosopher','Noto Serif Armenian',serif","Old Standard":"'Old Standard TT','Noto Serif Armenian',serif","Marck Script":"'Marck Script','Noto Serif Armenian',serif","Inter":"'Inter','Noto Sans Armenian',sans-serif","Manrope":"'Manrope','Noto Sans Armenian',sans-serif"};
/* Literata и армянские шрифты грузятся сразу (index.html); остальные из списка — только когда читатель их выбрал */
const FONT_GF={Lora:'Lora:ital,wght@0,400;0,600;1,400',Cormorant:'Cormorant+Garamond:ital,wght@0,400;0,600;1,400','EB Garamond':'EB+Garamond:ital,wght@0,400;0,600;1,400',Playfair:'Playfair+Display:ital,wght@0,400;0,600;1,400','PT Serif':'PT+Serif:ital,wght@0,400;0,700;1,400',Spectral:'Spectral:ital,wght@0,400;0,600;1,400',Alegreya:'Alegreya:ital,wght@0,400;0,600;1,400',Philosopher:'Philosopher:ital,wght@0,400;0,700;1,400','Old Standard':'Old+Standard+TT:ital,wght@0,400;0,700;1,400','Marck Script':'Marck+Script',Inter:'Inter:wght@400;500'},FONT_LOADED={};
function loadFont(f){if(!FONT_GF[f]||FONT_LOADED[f])return;FONT_LOADED[f]=1;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+FONT_GF[f]+'&display=swap';document.head.appendChild(l)}
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

class Flame{constructor(){
if(document.documentElement.classList.contains('android')&&CSS.supports('animation-timeline','scroll(root block)'))return;
this.b=$('#bf');this.t=0;const u=()=>{const h=document.documentElement.scrollHeight-innerHeight;this.t=h>0?Math.min(1,Math.max(0,scrollY/h)):0;this.kick&&this.kick()};addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u();this.cur=this.t;const f=()=>{this.cur+=(this.t-this.cur)*.12;if(Math.abs(this.t-this.cur)<.0004)this.cur=this.t;this.b.style.transform=`scaleX(${this.cur})`;if(this.cur!==this.t)requestAnimationFrame(f);else this.run=0};this.kick=()=>{if(!this.run){this.run=1;requestAnimationFrame(f)}};this.kick()}}
const WN='assets/audio/wind.mp3',BD='assets/audio/birds.mp3';
class Weather{
constructor(au){this.au=au;this.c=$('#fx2');this.x=this.c.getContext('2d');this.w=[];this.b=null;this.run=0;this.alloc=()=>{const r=matchMedia('(pointer:coarse)').matches?1:Math.min(devicePixelRatio||1,2);this.c.width=this.W*r;this.c.height=this.H*r;this.x.setTransform(r,0,0,r,0,0)};const f=()=>{this.W=innerWidth;this.H=innerHeight;if(this.run)this.alloc()};f();addEventListener('resize',f);$('#wind').onclick=()=>this.windPlay();$('#bolt').onclick=()=>this.stormPlay();$('#birds').onclick=()=>this.birdsPlay()}
go(){if(this.run)return;this.run=1;this.alloc();const f=()=>{this.draw();if(this.w.length||this.b)requestAnimationFrame(f);else{this.run=0;this.x.clearRect(0,0,this.W,this.H);this.c.width=this.c.height=1}};requestAnimationFrame(f)}
nz(d){const c=this.au.c,n=c.sampleRate*d|0,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;return s}
snd(d,type,f0,f1,t0,v,q=.7,att=.05){const c=this.au.c,s=this.nz(d+.2),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+t0;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*att);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(c.destination);s.start(t);s.stop(t+d+.2)}
gust(){const R=Math.random,H=this.H,d=2.6+R()*2.2;for(let i=0,n=22+R()*14|0;i<n;i++)this.w.push({x:-R()*500,y:H*(.1+.8*R()),v:7+R()*9,l:160+R()*340,m:14+R()*60,f:.01+R()*.03,ph:R()*6.28,s:1+R()*3.5,a:.08+R()*.22});this.go();
 $('#text').animate([{transform:'none'},{transform:`translateX(${5+R()*7}px) skewX(-.8deg)`,offset:.3},{transform:'none'}],{duration:2800,easing:'ease-out'})}
async windPlay(){const d=await this.oneShot('wind',WN,.32);if(!d)return;this.gust();this.windUntil=performance.now()+d*1000;this.windVisualLoop()}
windVisualLoop(){clearTimeout(this.wt);if(!this.windUntil||performance.now()>=this.windUntil)return;this.wt=setTimeout(()=>{if(performance.now()<this.windUntil){this.gust();this.windVisualLoop()}},6500+Math.random()*7000)}
async birdsPlay(){await this.oneShot('birds',BD,.42)}
async stormPlay(){const d=await this.oneShot('bolt',TH,.9);if(d)this.strike(false);else this.strike(true)}
foldState(){const on=!!(this.a&&Object.values(this.a).some(Boolean));$('#fold').classList.toggle('atmo-active',on);this.ring()}
ring(){const A=this.a||{};let b=null;for(const k in A){const o=A[k];if(o&&(!b||o.start+o.dur>b.start+b.dur))b=o}const e=$('#bulb');if(!e)return;const p=b?Math.max(0,Math.min(1,(this.au.c.currentTime-b.start)/b.dur)):0;e.style.setProperty('--prog',(p*360).toFixed(1)+'deg')}
progress(k){const A=this.a||{},o=A[k],b=$('#'+k);if(!o||!b)return;const tick=()=>{const cur=(this.a||{})[k];if(!cur||cur!==o)return;const p=Math.max(0,Math.min(1,(this.au.c.currentTime-o.start)/o.dur));b.style.setProperty('--prog',(p*360).toFixed(1)+'deg');this.ring();if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
async oneShot(k,src,vol){const c=this.au.c,A=this.a=this.a||{},btn=$('#'+k);if(A[k])return 0;this.bu=this.bu||{};try{if(!this.bu[k]){const q=await fetch(await NTAudioSrc(k,src));this.bu[k]=await c.decodeAudioData(await q.arrayBuffer())}}catch(e){return 0}
const s=c.createBufferSource(),g=c.createGain();s.buffer=this.bu[k];s.loop=false;g.gain.setValueAtTime(0,c.currentTime);g.gain.linearRampToValueAtTime(vol,c.currentTime+.18);s.connect(g);if(window.NTRemaster)NTRemaster(this.au,g,k);else g.connect(c.destination);const start=c.currentTime,dur=Math.max(.01,s.buffer.duration);A[k]={s,g,start,dur};btn.classList.add('on','playing');btn.disabled=true;btn.style.setProperty('--prog','0deg');s.onended=()=>{const cur=(this.a||{})[k];if(cur&&cur.s===s){A[k]=null;btn.classList.remove('on','playing');btn.disabled=false;btn.style.setProperty('--prog','0deg');this.foldState()}};const fo=Math.min(4,dur*.4),T=start+dur;g.gain.setValueAtTime(vol,Math.max(start+.3,T-fo));g.gain.linearRampToValueAtTime(0,T);s.start();if(window.NTLive)try{NTLive(this.au,k,dur)}catch(e){}this.progress(k);this.foldState();return dur}
nb(){if(!this._nb){const c=this.au.c,n=c.sampleRate*8,b=c.createBuffer(2,n,c.sampleRate);for(let h=0;h<2;h++){const d=b.getChannelData(h);let l=0;for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}}this._nb=b}return this._nb}
ir(){if(!this._ir){const c=this.au.c,n=c.sampleRate*3.5|0,b=c.createBuffer(2,n,c.sampleRate);for(let h=0;h<2;h++){const d=b.getChannelData(h);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3)}this._ir=b}return this._ir}
thunder(){const c=this.au.c,r=Math.random,dist=r(),t0=c.currentTime+.06+dist*1.8,D=4+dist*3+r()*2,air=1-dist*.7,out=c.createGain(),cv=c.createConvolver(),wet=c.createGain(),dry=c.createGain(),end=c.createGain(),cp=c.createDynamicsCompressor(),pan=c.createStereoPanner?c.createStereoPanner():null;
cv.buffer=this.ir();wet.gain.value=.35+dist*.4;dry.gain.value=.75;out.connect(dry);out.connect(cv);cv.connect(wet);dry.connect(end);wet.connect(end);let n=end;if(pan){pan.pan.value=r()*1.2-.6;n.connect(pan);n=pan}n.connect(cp);cp.connect(c.destination);
const env=(g,a,pk,ti,len)=>{g.gain.setValueAtTime(0,ti);g.gain.linearRampToValueAtTime(pk,ti+a);g.gain.exponentialRampToValueAtTime(.001,ti+len)};
if(dist<.6){const k=this.nz(.9),b=c.createBiquadFilter(),g=c.createGain();b.type='bandpass';b.Q.value=.6;b.frequency.setValueAtTime(5000*air,t0);b.frequency.exponentialRampToValueAtTime(500,t0+.35);env(g,.002,(1-dist)*1.2,t0,.4);k.connect(b);b.connect(g);g.connect(out);k.start(t0);k.stop(t0+.9);
const sn=c.sampleRate*2|0,sb=c.createBuffer(1,sn,c.sampleRate),sd=sb.getChannelData(0);for(let i=0;i<sn;i++)sd[i]=r()<.005*(1-i/sn)?r()*2-1:0;const ss=c.createBufferSource(),sf=c.createBiquadFilter(),sg=c.createGain();ss.buffer=sb;sf.type='bandpass';sf.frequency.value=1800;sf.Q.value=.8;env(sg,.01,(1-dist)*1.3,t0,1.7);ss.connect(sf);sf.connect(sg);sg.connect(out);ss.start(t0)}
if(dist<.8){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(58,t0);o.frequency.exponentialRampToValueAtTime(32,t0+1.6);env(g,.01,1.1,t0,1.8);o.connect(g);g.connect(out);o.start(t0);o.stop(t0+2)}
const B=(ti,len,amp,f0)=>{const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nb();s.loop=true;f.type='lowpass';f.Q.value=.8;f.frequency.setValueAtTime(f0,ti);f.frequency.exponentialRampToValueAtTime(48,ti+len);env(g,.03+r()*.25,amp,ti,len);s.connect(f);f.connect(g);g.connect(out);s.start(ti,r()*5);s.stop(ti+len+.1)};
B(t0,D,1.6,300*air+80);for(let i=0,m=4+r()*5|0;i<m;i++)B(t0+.1+i/m*D*.85+r()*.4,1.2+r()*2.2,(1.4-i/m*.8)*(.5+r()*.5)*2*(1.1-dist*.5),(380+r()*260)*air+60)}
seg(a,b,c,d,j,o){if(j<5){o.push([a,b,c,d]);return}const R=Math.random,mx=(a+c)/2+(R()-.5)*j,my=(b+d)/2+(R()-.5)*j*.3;this.seg(a,b,mx,my,j/2,o);this.seg(mx,my,c,d,j/2,o)}
strike(sound=true){const R=Math.random,W=this.W,H=this.H,s=[],r=[],x0=W*(.12+.76*R());this.seg(x0,0,x0+(R()-.5)*W*.4,H*(.5+R()*.45),H*.22,s);s.forEach(g=>{if(R()<.15)this.seg(g[2],g[3],g[2]+(R()-.5)*340,g[3]+70+R()*230,70,r)});
 this.b={s,r,t:performance.now(),d:380+R()*450,fl:1+R()*3,w:1.4+R()*2.2,c:['#e8f0ff','#dcd2ff','#fff4d6','#cfe8ff'][R()*4|0]};this.go();
 if(sound)this.clap()}
draw(){const x=this.x,W=this.W,H=this.H;x.clearRect(0,0,W,H);x.lineCap='round';x.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--fg').trim()||'#fff';
 for(let i=this.w.length-1;i>=0;i--){const q=this.w[i];q.x+=q.v;q.ph+=q.f;if(q.x-q.l>W+40){this.w.splice(i,1);continue}
  for(let k=0;k<14;k++){const a=q.x-q.l*k/14,b=q.x-q.l*(k+1)/14;x.globalAlpha=Math.max(0,q.a*(1-k/14)*Math.min(1,q.x/300));x.lineWidth=q.s*(1-k/20);x.beginPath();x.moveTo(a,q.y+Math.sin(a*.012+q.ph)*q.m);x.lineTo(b,q.y+Math.sin(b*.012+q.ph)*q.m);x.stroke()}}
 const B=this.b;if(B){const age=performance.now()-B.t;if(age>B.d)this.b=null;else{const a=(1-age/B.d)*(.55+.45*Math.abs(Math.sin(age/55*B.fl)));x.globalAlpha=a*.22;x.fillStyle=B.c;x.fillRect(0,0,W,H);x.globalAlpha=a;x.strokeStyle=B.c;x.shadowColor=B.c;x.shadowBlur=22;[[B.s,B.w],[B.r,B.w*.5]].forEach(([L,w])=>{x.lineWidth=w;x.beginPath();L.forEach(g=>{x.moveTo(g[0],g[1]);x.lineTo(g[2],g[3])});x.stroke()});x.shadowBlur=0}}x.globalAlpha=1}
}
// Keep the existing reading-surface policy, but do not block normal editing
// of the visitor's own text in a search field or note.
const readerEditable=e=>{
  const el=e.composedPath()[0];
  return el?.matches?.('textarea,input[type="search"],input[type="text"],input:not([type])')||el?.isContentEditable;
};
['copy','cut','contextmenu','dragstart','selectstart'].forEach(type=>document.addEventListener(type,e=>{
  if(!readerEditable(e))e.preventDefault();
}));
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&'cxaspu'.includes(e.key.toLowerCase())&&!readerEditable(e))e.preventDefault();
});
$('#bulb').onclick=e=>{e.stopPropagation();$('#fb').click()};
{const P=ParticleEngine.prototype,L=P.loop,mob=matchMedia('(pointer:coarse)').matches||innerWidth<700,low=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4;let last=0,slow=0;
P.loop=function(t){if(this.q===undefined){this.q=(mob?.6:1)*(low?.6:1);this.seed()}if(last){const d=t-last;slow=d>30?slow+1:Math.max(0,slow-1);if(slow>40&&this.q>.25){this.q*=.6;slow=0;this.seed()}}last=t;return L.call(this,t)};
}

var XT={"find": ["Поиск", "Search", "Որոնում", "Szukaj", "Suche", "Keresés"], "ph": ["Найти в книге…", "Search the book…", "Որոնել գրքում…", "Szukaj w książce…", "Im Buch suchen…", "Keresés a könyvben…"], "res": ["Продолжить чтение", "Continue reading", "Շարունակել ընթերցումը", "Wróć do czytania", "Weiterlesen", "Olvasás folytatása"], "none": ["Ничего не найдено", "Nothing found", "Ոչինչ չի գտնվել", "Nic nie znaleziono", "Nichts gefunden", "Nincs találat"], "sea": ["Море", "Sea", "Ծով", "Morze", "Meer", "Tenger"], "bell": ["Колокол", "Bell", "Զանգ", "Dzwon", "Glocke", "Harang"]},XS=null;
XT.more=['Дополнительно','More options','Հավելյալ ընտրանքներ','','Weitere Optionen'];
function xl(k){const a=XT[k];return a?(a[LI()]||a[1]):''}
function LI(){return ({ru:0,en:1,hy:2,de:4}[state.d.lang]??0)}
const torchPointer=matchMedia('(hover:hover) and (pointer:fine)');
function lightModeName(){return torchPointer.matches?(xl('torch')||tr('candle')):tr('candle')}
torchPointer.addEventListener('change',()=>xLabels());
const themeNames={
  'blue-dark':{ru:'Тёмно-синяя',en:'Dark blue',hy:'Մուգ կապույտ',de:'Dunkelblau'},
  forest:{ru:'Лесная',en:'Forest',hy:'Անտառ',de:'Wald'},
  'dark-sky':{ru:'Ночное небо',en:'Night sky',hy:'Գիշերային երկինք',de:'Nachthimmel'},
  'nardo-grey':{ru:'Серая',en:'Gray',hy:'Մոխրագույն',de:'Grau'},
  bordeaux:{ru:'Бордовая',en:'Burgundy',hy:'Բորդո',de:'Bordeauxrot'},
  dusk:{ru:'Сумерки',en:'Dusk',hy:'Մթնշաղ',de:'Dämmerung'},
  'warm-parchment':{ru:'Тёплый пергамент',en:'Warm parchment',hy:'Տաք մագաղաթ',de:'Warmes Pergament'},
  'dark-black':{ru:'Чёрная',en:'Black',hy:'Սև',de:'Schwarz'},
  ice:{ru:'Ледяная',en:'Ice',hy:'Սառույց',de:'Eis'}
};
function xLabels(){const t=(i,k)=>{const e=document.getElementById(i);if(e)e.title=e.ariaLabel=xl(k)};t('dt','more');t('bFind','find');t('lSea','sea');t('lBell','bell');t('lCandle',torchPointer.matches?'torch':'candle');if(LC){document.getElementById('lCandle')?.setAttribute('aria-pressed',String(LC.cd));document.getElementById('cd').textContent=lightModeName()+': '+tr(LC.cd?'on':'off')}t('bNotes','notes');t('bPr','prayers');t('bSet','settings');t('bNew','newnote');t('bFs','fs');const q=document.getElementById('xq');if(q)q.placeholder=xl('ph');document.querySelectorAll('#xsnd .btn').forEach(b=>{b.textContent=xl(b.dataset.k)});[['lClassic','classic'],['lStorm','storm'],['lOwn','own'],['lRain','rain'],['lFire','fire'],['lChoir','choir']].forEach(([i,n])=>{const e=document.getElementById(i);if(e)try{e.title=e.ariaLabel=tr('s_'+n)}catch(x){}})}
function xSea(btn){const c=audio.c;if(XS){const s=XS;XS=null;
XT.more=['Дополнительно','More options','Հավելյալ ընտրանքներ','','Weitere Optionen'];s.g.gain.setTargetAtTime(0,c.currentTime,1.6);setTimeout(()=>{try{s.n.stop();s.l.stop()}catch(e){}},9000);return}
const n=c.createBufferSource(),len=c.sampleRate*6,bf=c.createBuffer(2,len,c.sampleRate);for(let h=0;h<2;h++){const d=bf.getChannelData(h);let l=0;for(let i=0;i<len;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.2}}
n.buffer=bf;n.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=900;const w=c.createGain(),g=c.createGain(),l=c.createOscillator(),ld=c.createGain();w.gain.value=.55;l.frequency.value=.11;ld.gain.value=.4;l.connect(ld);ld.connect(w.gain);l.start();n.connect(f);f.connect(w);w.connect(g);g.connect(c.destination);g.gain.setValueAtTime(0,c.currentTime);g.gain.linearRampToValueAtTime(.6,c.currentTime+3);n.start();XS={n,l,g}}
let XBELL=null,XBELLP=null,XBELLT=0;
function xBellLoad(){const c=audio.c;if(!XBELLP)XBELLP=fetch('assets/audio/bell.mp3').then(r=>r.arrayBuffer()).then(b=>c.decodeAudioData(b)).then(b=>XBELL=b).catch(e=>{XBELLP=null});return XBELLP}
async function xBell(btn){const c=audio.c;if(c.state==='suspended')c.resume();btn.classList.add('on');clearTimeout(XBELLT);XBELLT=setTimeout(()=>btn.classList.remove('on'),160);if(!XBELL)await xBellLoad();if(!XBELL)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=XBELL;g.gain.value=1;s.connect(g);g.connect(c.destination);s.start()}
function xInit(){const $$=s=>document.querySelector(s);
$$('#bSet').insertAdjacentHTML('beforebegin','<button class="btn rnd" id="bFind"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg></button>');
document.body.insertAdjacentHTML('beforeend','<aside id="xp" class="xp ui" inert><input id="xq" type="search" autocomplete="off"><div id="xl"></div></aside>');
$$('#fm').insertAdjacentHTML('beforeend','<button class="btn rnd" id="lRain" style="--i:3">\u{1F327}</button><button class="btn rnd" id="lFire" style="--i:4">\u{1F525}</button><button class="btn rnd" id="lChoir" style="--i:5">\u{1F3B6}</button><button class="btn rnd" id="lSea" style="--i:6">\u{1F30A}</button><button class="btn rnd" id="lBell" style="--i:7">\u{1F514}</button>');
const xp=$$('#xq').parentNode,list=$$('#xl'),mode={m:'find'};
const close=()=>xp.classList.remove('open'),sync=()=>{try{ui.sync();ui.mark()}catch(e){}};
[['#lRain',0],['#lFire',1],['#lChoir',2]].forEach(([q,i])=>$$(q).onclick=e=>{e.stopPropagation();audio.playing&&state.d.track===i?audio.stop():audio.load(i);sync()});
$$('#lSea').onclick=e=>{e.stopPropagation();xSea()};{const bb=$$('#lBell');bb.onpointerdown=e=>{e.stopPropagation();if(e.pointerType==='mouse'&&e.button!==0)return;xBell(bb)};bb.onclick=e=>{e.stopPropagation();if(e.detail===0)xBell(bb)}}
const go=(el,blk)=>{close();el.scrollIntoView({behavior:'smooth',block:blk});el.classList.add('xf');setTimeout(()=>el.classList.remove('xf'),2600)};
function find(){const q=$$('#xq').value.trim().toLowerCase();list.textContent='';if(q.length<2)return;let n=0;for(const el of document.querySelectorAll('#bookBody p,#bookBody li,#bookBody blockquote,#bookBody h3,#bookBody td')){const t=el.textContent,i=t.toLowerCase().indexOf(q);if(i<0)continue;const b=document.createElement('button'),s=Math.max(0,i-30);b.className='xi';b.append((s?'…':'')+t.slice(s,i));const m=document.createElement('b');m.textContent=t.slice(i,i+q.length);b.append(m,t.slice(i+q.length,i+q.length+50)+'…');b.onclick=()=>go(el,'center');list.append(b);if(++n>=40)break}if(!n){const d=document.createElement('div');d.className='xe';d.textContent=xl('none');list.append(d)}}
const open=m=>{if(xp.classList.contains('open')&&mode.m===m){close();return}mode.m=m;['panel','npanel','ppanel','hpanel','rpanel'].forEach(k=>$$('#'+k).classList.remove('open'));$$('#fold').classList.remove('open');xp.classList.add('open');$$('#xq').style.display='block';$$('#xq').value='';list.textContent='';setTimeout(()=>$$('#xq').focus({preventScroll:true}),60)};
$$('#bFind').onclick=e=>{e.stopPropagation();open('find')};let dt;$$('#xq').oninput=()=>{clearTimeout(dt);dt=setTimeout(find,180)};
['#bSet','#bNotes','#bPr','#dt'].forEach(q=>$$(q).addEventListener('click',close));
document.addEventListener('click',e=>{if(xp.classList.contains('open')&&!e.target.closest('#xp,#bFind'))close()});
let wl=null;const lock=async()=>{try{if(navigator.wakeLock&&!wl&&document.visibilityState==='visible'){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}}catch(e){wl=null}};lock();['click','touchstart','keydown'].forEach(ev=>addEventListener(ev,lock,{passive:true}));document.addEventListener('visibilitychange',lock);
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};document.addEventListener('click',e=>{if(e.target.closest('#pb'))vib([30,70,30]);else if(e.target.closest('#ms'))vib([18,50,18])});
const K='xr_'+state.d.lang;let sv;addEventListener('scroll',()=>{clearTimeout(sv);sv=setTimeout(()=>{const m=document.documentElement.scrollHeight-innerHeight;if(m>0&&scrollY>300)try{localStorage.setItem('xr_'+state.d.lang,(scrollY/m).toFixed(4))}catch(e){}},500)},{passive:true});
let r=0;try{r=+localStorage.getItem(K)||0}catch(e){}
xLabels()}

LightController.prototype.loop=function(t){
this.frame=0;
if(!this.cd)return;
if(matchMedia('(pointer:coarse)').matches){this.tx=innerWidth/2;this.ty=innerHeight*.42}
this.x+=(this.tx-this.x)*.1;this.y+=(this.ty-this.y)*.1;const f=1+Math.sin(t/230)*.03+Math.sin(t/97)*.02;
if(this.cd)this.el.style.transform=`translate3d(${this.x}px,${this.y}px,0) translate(-50%,-50%) scale(${f})`;
if(this.cd&&!document.body.classList.contains('desktop-torch')){if(!this.nt||t>this.nt){this.fT=.9+Math.random()*.16;this.nt=t+70+Math.random()*180}this.fl=(this.fl||1)+(this.fT-(this.fl||1))*.18;
const V=this.vs;V.setProperty('--lx',this.x+'px');V.setProperty('--ly',this.y+'px');V.setProperty('--lr',(this.st.d.lsize*.8*f*this.fl)+'px');V.setProperty('--vo',(.9+(1-this.fl)*.4).toFixed(3));
if(!this.wk)this.wk=document.getElementById('wick');if(this.wk)this.wk.style.translate=this.x+'px '+this.y+'px'}
this.syncAnimation()};
var PN=null,CT=null;
function pgNoise(){const c=audio.ctx;if(!PN){const n=c.sampleRate*1.2|0;PN=c.createBuffer(1,n,c.sampleRate);const d=PN.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.35+(Math.random()*2-1)*.65;d[i]=l}}return PN}
function candleSnd(on){clearTimeout(CT);if(!on)return;const tick=()=>{if(audio.ctx&&audio.ctx.state==='running'){const c=audio.ctx,t=c.currentTime,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),d=.015+Math.random()*.03;s.buffer=pgNoise();f.type='highpass';f.frequency.value=2500+Math.random()*3000;g.gain.setValueAtTime(.4*(.05+Math.random()*.1),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(c.destination);s.start(t,Math.random());s.stop(t+d+.02)}CT=setTimeout(tick,300+Math.random()*2200)};tick()}
var XC=false;
(()=>{const og=Object.getOwnPropertyDescriptor(AudioController.prototype,'c').get,ov=AudioController.prototype.vol;
Object.defineProperty(AudioController.prototype,'c',{configurable:true,get(){const had=!!this.ctx,c=og.call(this);if(!had){const bus=c.createGain();bus.connect(c.destination);Object.defineProperty(c,'destination',{value:bus,configurable:true});this.bus=bus;this.busv()}return c}});
AudioController.prototype.busv=function(){if(this.bus)this.bus.gain.value=this.st.d.vol/.4};
AudioController.prototype.vol=function(v){ov.call(this,v);this.busv()}})();
/* One outline icon family for the lamp menu. Keep the original buttons,
   translated names, handlers, track IDs and playback indicators. */
function atmosphereIcons(){
 const paths={
  wind:'<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5"/>',
  birds:'<path d="M3 15c3.5 0 5-1.5 6-4 1.5 2 3 3 5 3 1.7-3.5 4.3-5.5 7-5.5-1.3 5.2-4.4 8.5-9 8.5H5"/><path d="m4 15-2-1"/>',
  bolt:'<path d="m13 2-8 12h7l-1 8 8-12h-7l1-8Z"/>',
  lRain:'<path d="M6 15a4 4 0 1 1 .7-7.9 5.5 5.5 0 0 1 10.5 1.4A3.3 3.3 0 1 1 18 15"/><path d="m8 17-1 3m5-3-1 3m5-3-1 3"/>',
  lFire:'<path d="M12 3c1 4-2 5.5-2 8 2.5-.6 3.5-2.5 4-4 3.3 3 5 5.5 5 8.5A7 7 0 0 1 5 15c0-3 1.7-5.4 4-8 0 2.2 1 3 1 3"/><path d="M12 21c-2.5 0-3.5-1.8-3-3.5.4-1.3 1.7-2.2 3-4 1.5 1.8 3 3 3 4.7A3 3 0 0 1 12 21Z"/>',
  lChoir:'<path d="M9 17V5l10-2v12M9 9l10-2"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5"/><ellipse cx="16" cy="15.5" rx="3" ry="2.5"/>',
  lSea:'<path d="M2 15c4 0 4-3 7-3 1.5 0 2.5 1 3.5 2.2C14 8.5 17.5 6 21 8c-2.5 0-3.5 2-3 4.5.4 1.8 1.4 2.5 4 2.5M2 20c2.5 0 2.5-1.5 5-1.5S9.5 20 12 20s2.5-1.5 5-1.5 2.5 1.5 5 1.5"/>',
  lBell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-2 7-3 9h18c-1-2-3-2-3-9M10 20a2 2 0 0 0 4 0M12 2V1"/>',
  lCandle:'<g class="atmo-candle"><path d="M8 21h8M9 21V11h6v10M12 11V9M12 2c-2 2.5-3 3.8-3 5a3 3 0 1 0 6 0c0-1.2-1-2.5-3-5Z"/></g><g class="atmo-torch"><path d="m9 12 2 9h2l2-9M8 12h8M10 9l-2-3 3 1 1-5 3 5 1-1v2a4 4 0 0 1-8 0"/></g>',
  lClassic:'<path d="M3 5h18v14H3zM7 5v14M12 5v14M17 5v14M6 5v7h2V5M11 5v7h2V5M16 5v7h2V5"/>',
  lStorm:'<path d="M7 14a4 4 0 1 1 .4-7.9A5.5 5.5 0 0 1 18 7.5 3.3 3.3 0 0 1 18 14h-2M7 17l-1 3m12-3-1 3m-6-8-3 5h4l-1 5 5-7h-4l1-3"/>',
  lOwn:'<path d="M3 6a2 2 0 0 1 2-2h4l2.5 3H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 9h18"/>'
 };
 for(const [id,path] of Object.entries(paths)){
  const button=document.getElementById(id);
  if(button)button.innerHTML='<svg class="atmo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+path+'</svg>';
 }
 // Preserve the settings routes (they call the existing controls) while
 // putting the visible keyboard order in the same order as the grid.
 const grid=document.getElementById('fm');
 for(const id of ['bolt','lBell','lCandle','lClassic','lStorm','lOwn'])document.getElementById(id).hidden=true;
 for(const [i,id] of ['lRain','lFire','birds','lSea','lChoir','wind'].entries()){
  const b=document.getElementById(id);b.style.setProperty('--i',i);grid.append(b);
 }
}
/* A fixed ring and a rigid, damped seal. Sample the interpolated pose once
   when the reader acts; the compositor/CSS handles the rest of the motion. */
// The quick atmosphere control delegates to its existing Settings track.
// Only that synchronous nested click is exempt from outside-click dismissal.
var atmoQuickRoute=0;
function initSealMotion(){
 const fold=document.getElementById('fold'),fm=document.getElementById('fm'),rig=document.getElementById('lampRig');
 if(!fold||!fm||!rig)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),typed=typeof CSS.registerProperty==='function';
 if(!typed)rig.classList.add('seal-no-angle');
 const choices=new Set(['lRain','lFire','birds','lSea','lChoir','wind']);
 let motion=null,rigMotion=null,returnMotion=null,wasOpen=fold.classList.contains('open');
 const html=document.documentElement;let wasAway=html.classList.contains('cross-lamp-away');
 const pose=()=>{
  const s=getComputedStyle(fm);
  return {offset:s.getPropertyValue('--seal-offset').trim()||'0deg',counter:s.getPropertyValue('--seal-counter').trim()||'.65'};
 };
 function move(frames,duration,easing='linear'){
  motion?.cancel();motion=null;
  if(reduce.matches||!fm.animate)return;
  const mapped=typed?frames.map(f=>({'--seal-offset':f.angle,'--seal-counter':String(f.counter??.65),offset:f.at})):
   frames.map(f=>({transform:'rotate('+f.angle+')',offset:f.at}));
  motion=fm.animate(mapped,{duration,easing});
 }
 new MutationObserver(()=>{
  const open=fold.classList.contains('open');
  if(open===wasOpen)return;wasOpen=open;
  const current=pose();
  if(open){
   fold.classList.remove('seal-stable');rigMotion?.cancel();rigMotion=null;
   const counter=Number(current.counter);
   move([{angle:current.offset,counter,at:0},{angle:'-5deg',at:.17},{angle:'3.6deg',at:.36},{angle:'-1.9deg',at:.57},{angle:'.7deg',at:.78},{angle:'0deg',at:1}],1320,'ease-in-out');
  }else{
   move([{angle:current.offset,counter:Number(current.counter),at:0},{angle:'-4deg',counter:Number(current.counter),at:1}],250,'ease-out');
  }
 }).observe(fold,{attributes:true,attributeFilter:['class']});
 // Separate, one-shot release of the pendant. The underlying idle sway keeps
 // its original phase. Both angles are inherited by the same ring/plate pivot.
 new MutationObserver(()=>{
  const away=html.classList.contains('cross-lamp-away');
  if(away===wasAway)return;wasAway=away;
  const angle=getComputedStyle(rig).getPropertyValue('--lamp-return-angle').trim()||'0deg';
  returnMotion?.cancel();returnMotion=null;
  if(away){motion?.cancel();motion=null;}
  if(reduce.matches||!typed||!rig.animate)return;
  const keys=away?[[angle,0],['0deg',1]]:
   [[angle,0],['-.3deg',.23],['-2.8deg',.43],['1.55deg',.62],['-.65deg',.80],['.22deg',.92],['0deg',1]];
  returnMotion=rig.animate(keys.map(([a,offset],i)=>({'--lamp-return-angle':a,offset,easing:i?'ease-in-out':'ease-out'})),{duration:away?180:1850});
  // An untouched seal trails the pendulum by ~80ms. A selected seal remains
  // perfectly upright, including through the additional return motion.
  if(!away&&wasOpen&&!fold.classList.contains('seal-stable')){
   const p=pose(),counter=Number(p.counter);
   move([{angle:p.offset,counter,at:0},{angle:p.offset,counter,at:.055},{angle:'1.4deg',at:.48},{angle:'-.7deg',at:.67},{angle:'.25deg',at:.85},{angle:'0deg',at:1}],1850);
  }
 }).observe(html,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener?.('change',()=>{if(reduce.matches){returnMotion?.cancel();returnMotion=null;motion?.cancel();motion=null;rigMotion?.cancel();rigMotion=null;}});
 fm.addEventListener('click',e=>{
  const button=e.target.closest?.('button');
  if(!button||!choices.has(button.id)||button.disabled||!fold.classList.contains('open')||fold.classList.contains('seal-stable'))return;
  const current=pose(),oldRig=!typed?getComputedStyle(rig).transform:null;
  fold.classList.add('seal-stable');
  move([{angle:current.offset,counter:Number(current.counter),at:0},{angle:'0deg',counter:1,at:1}],520,'cubic-bezier(.22,.75,.25,1)');
  if(!typed&&!reduce.matches&&rig.animate){rigMotion?.cancel();rigMotion=rig.animate([{transform:oldRig},{transform:'none'}],{duration:520,easing:'ease-out'})}
 },true);
}
function xInit2(){const $$=s=>document.querySelector(s);
Object.assign(XT,{torch:['Факел','Torch','Ջահ','Pochodnia','Fackel','Fáklya'],candle:['Свеча','Candle','Մոմ','Świeca','Kerze','Gyertya'],wind:['Ветер','Wind','Քամի','Wiatr','Wind','Szél'],birds:['Птицы','Birds','Թռչուններ','Ptaki','Vögel','Madarak'],thunder:['Удар грома','Thunderclap','Որոտ','Grzmot','Donner','Mennydörgés']});
$$('#fm').insertAdjacentHTML('beforeend','<button class="btn rnd" id="lCandle" style="--i:8">\u{1F56F}</button><button class="btn rnd" id="lClassic" style="--i:9">\u{1F3BC}</button><button class="btn rnd" id="lStorm" style="--i:10">\u26C8\uFE0F</button><button class="btn rnd" id="lOwn" style="--i:11">\u{1F4C1}</button>');
$$('#lCandle').onclick=e=>{e.stopPropagation();try{audio.c}catch(x){}LC.cd=!LC.cd;LC.st.set('candle',LC.cd);LC.apply()};
const TR=[['#lRain',0],['#lFire',1],['#lChoir',2],['#lClassic',3],['#lStorm',4],['#lOwn',5]],same=i=>audio.playing&&state.d.track===i&&!(i===5&&!audio.file),sy=()=>{try{ui.sync();ui.mark()}catch(x){}};
TR.forEach(([q,i])=>$$(q).onclick=e=>{e.stopPropagation();if(same(i))audio.stop();else{const b=document.querySelector('#tracks [data-i="'+i+'"]');if(b){atmoQuickRoute++;try{b.click()}finally{atmoQuickRoute--}}}sy()});
$$('#tracks').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b&&same(+b.dataset.i)){e.stopImmediatePropagation();audio.stop();sy()}},true);
const row=document.createElement('div');row.className='row';row.id='xsnd';row.style.marginTop='.7rem';
[['wind','#wind'],['birds','#birds'],['thunder','#bolt'],['sea','#lSea'],['bell','#lBell']].forEach(([k,sel])=>{const b=document.createElement('button');b.className='btn';b.dataset.k=k;b.dataset.src=sel;b.onclick=()=>{try{audio.c}catch(x){}$$(sel).click()};row.append(b)});$$('#tracks').after(row);
const wake=()=>{try{audio.c}catch(e){}};['pointerup','touchend','keydown','click'].forEach(ev=>addEventListener(ev,wake,{passive:true}));
new MutationObserver(()=>{const on=document.body.classList.contains('candle');if(on!==XC){XC=on;candleSnd(on)}}).observe(document.body,{attributes:true,attributeFilter:['class']});if(document.body.classList.contains('candle')){XC=true;candleSnd(true)}
setInterval(()=>{TR.forEach(([q,i])=>$$(q).classList.toggle('on',!!same(i)));$$('#lSea').classList.toggle('on',!!XS);$$('#lCandle').classList.toggle('on',!!LC.cd);$$('#fold').classList.toggle('xon',!!XS||!!audio.playing);document.querySelectorAll('#xsnd .btn').forEach(b=>{const e=$$(b.dataset.src);b.classList.toggle('on',e.classList.contains('on'));b.disabled=!!e.disabled})},500);xLabels()}

function xInit3(){const $$=s=>document.querySelector(s),ic=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
Object.assign(XT,{notes:['Заметки','Notes','Նշումներ','Notatki','Notizen','Jegyzetek'],prayers:['Молитвы','Prayers','Աղոթքներ','Modlitwy','Gebete','Imák'],settings:['Настройки','Settings','Կարգավորումներ','Ustawienia','Einstellungen','Beállítások'],newnote:['Новая заметка','New note','Նոր նշում','Nowa notatka','Neue Notiz','Új jegyzet'],fs:['Во весь экран','Fullscreen','Ամբողջ էկրան','Pełny ekran','Vollbild','Teljes képernyő']});
const n0=($$('#nc')||{}).textContent||'0',bn=$$('#bNotes');bn.classList.add('rnd');bn.innerHTML=ic('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16z"/>')+'<i id="nc">'+n0+'</i>';
const nc=$$('#nc'),vis=()=>{nc.style.display=nc.textContent.trim()==='0'?'none':''};vis();new MutationObserver(vis).observe(nc,{childList:true,characterData:true,subtree:true});
const bp=$$('#bPr');bp.removeAttribute('data-t');bp.classList.add('rnd');bp.innerHTML=ic('<path d="M12 3v18M7.5 8.5h9"/>');
const bs=$$('#bSet');bs.removeAttribute('data-t');bs.classList.add('rnd');bs.innerHTML=ic('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>');
$$('#bFind').classList.add('rnd');$$('#npanel').prepend($$('#bNew'));
const de=document.documentElement,rq=de.requestFullscreen||de.webkitRequestFullscreen,ex=document.exitFullscreen||document.webkitExitFullscreen;
if(rq){$$('#dm').insertAdjacentHTML('afterbegin','<button class="btn rnd" id="bFs"></button>');const b=$$('#bFs'),E=ic('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),X=ic('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),up=()=>{b.innerHTML=(document.fullscreenElement||document.webkitFullscreenElement)?X:E};up();
b.onclick=()=>{try{(document.fullscreenElement||document.webkitFullscreenElement)?ex.call(document):rq.call(de,{navigationUI:'hide'})}catch(e){}};document.addEventListener('fullscreenchange',up);document.addEventListener('webkitfullscreenchange',up)}
const pr=$$('#prayer'),st=()=>{const on=!pr.classList.contains('off');de.style.overflow=document.body.style.overflow=on?'hidden':'';if(pr.classList.contains('go')&&!pr.classList.contains('ready'))setTimeout(()=>pr.classList.add('ready'),4700)};
new MutationObserver(st).observe(pr,{attributes:true,attributeFilter:['class']});st();
const tt=(i,k)=>{const e=$$('#'+i);if(e)e.title=e.ariaLabel=xl(k)};tt('bNotes','notes');tt('bPr','prayers');tt('bSet','settings');tt('bNew','newnote');tt('bFs','fs');tt('bFind','find')}
const state=new State(),fx=new ParticleEngine($('#fx')),audio=new AudioController(state),ui=new UIManager(state,fx,audio);
addEventListener('storage',e=>{if(e.key===State.KEY){state.sync();try{ui.renderNotes()}catch(_){}}});
const sh=new SelectionHandler(state,ui);$('#bNew').onclick=()=>sh.newNote();window.__noteVerse=(t,r,k,mode,keys)=>sh.newNote(t,r,k,mode,keys);window.__noteEntries=()=>state.d.notes.filter(x=>x.k).map(x=>({k:x.k,ks:x.ks,mode:x.mode}));new Weather(audio);new Flame();LC=new LightController(state,fx);ui.i18n();xInit();xInit2();atmosphereIcons();initSealMotion();xInit3();

;(function(){document.addEventListener('click',function(e){if(e.target!==document.documentElement)return;['panel','npanel','ppanel','hpanel','rpanel'].forEach(function(id){var p=document.getElementById(id);if(p)p.classList.remove('open')})})})();
