(()=>{
const SEL='.br-preface,.br-guide,.br-head,.br-verse,.br-empty,.br-nav,.br-sources';
/* края экрана: N слоёв блюра (каждый сильнее предыдущего в RATIO раз), маски перекрываются на две полосы и спадают по smoothstep;
   сверху — слой b: текст плавно растворяется в цвет фона (var(--bg)), поэтому нет ни «каши», ни резкой границы */
const COARSE=matchMedia('(hover:none) and (pointer:coarse)').matches,N=COARSE?3:4,RATIO=COARSE?2.2:2;
const EASE=[1,.926,.741,.5,.259,.074,0],FADE=[.95,.88,.70,.475,.246,.07,0];
const ramp=(v,a,b)=>EASE.map((e,s)=>'rgba(0,0,0,'+(v?v[s]:e)+') '+(a+(b-a)*s/6).toFixed(2)+'%').join(',');
function edge(id,dir){const d=document.createElement('div');d.id=id;d.className='eb';const R=100/(N+1);
 for(let k=1;k<=N&&!COARSE;k++){const a=(N-k)*R,b=Math.min(100,(N-k+2)*R);
  const m='linear-gradient('+dir+',rgba(0,0,0,1) 0%,rgba(0,0,0,1) '+a.toFixed(2)+'%,'+ramp(null,a,b)+',rgba(0,0,0,0) 100%)',i=document.createElement('i');
  i.style.setProperty('--f',Math.pow(RATIO,k-N).toFixed(4));i.style.webkitMaskImage=m;i.style.maskImage=m;d.appendChild(i)}
 const f=document.createElement('b'),fm='linear-gradient('+dir+','+FADE.map((v,s)=>'rgba(0,0,0,'+v+') '+(s*100/6).toFixed(2)+'%').join(',')+')';
 if(COARSE)f.style.background='linear-gradient('+dir+','+FADE.map((v,s)=>'color-mix(in srgb,var(--bg) '+(v*100).toFixed(1)+'%,transparent) '+(s*100/6).toFixed(2)+'%').join(',')+')';
 else{f.style.webkitMaskImage=fm;f.style.maskImage=fm}
 d.appendChild(f);document.body.appendChild(d)}
edge('ebT','to bottom');edge('ebB','to top');
if(COARSE||!window.IntersectionObserver)return;
// The cross camera transforms the reader, not its scroll position. Do not
// let those synthetic intersections replay verse reveals on the return trip.
const tracked=new Set();
const crossOpen=()=>document.documentElement.classList.contains('cross-reading');
let suspended=crossOpen();
const io=new IntersectionObserver(es=>{if(suspended||crossOpen())return;es.forEach(e=>{const t=e.target;
 if(e.isIntersecting){t.classList.remove('sv-up');t.classList.add('sv-in');if(t.__sd){t.__sd=0;setTimeout(()=>t.style.removeProperty('--sd'),1600)}}
 else{t.classList.remove('sv-in','sv-done');t.classList.toggle('sv-up',e.boundingClientRect.top<innerHeight/2)}})},{rootMargin:'-3% 0px -3% 0px',threshold:0});
const pending=new Set();
let raf=0;
function arm(){
 raf=0;
 let order=0;
 for(const node of pending){
  if(!node.isConnected)continue;
  node.__sd=1;
  node.classList.add('sv');
  node.style.setProperty('--sd',(Math.min(order++,6)*.07).toFixed(2)+'s');
  tracked.add(node);if(!suspended&&!crossOpen())io.observe(node);
 }
 pending.clear();
}
function visit(node,callback){
 if(node.nodeType!==1)return;
 if(node.matches(SEL))callback(node);
 if(node.childElementCount)node.querySelectorAll(SEL).forEach(callback);
}
function release(node){
 pending.delete(node);
 tracked.delete(node);io.unobserve(node);
}
const reader=document.getElementById('bookBody');
if(!reader)return;
new MutationObserver(records=>{
 for(const record of records){
  for(const node of record.removedNodes)visit(node,release);
  for(const node of record.addedNodes)visit(node,n=>pending.add(n));
 }
 if(pending.size&&!raf)raf=requestAnimationFrame(arm);
}).observe(reader,{childList:true,subtree:true});
visit(reader,node=>pending.add(node));
new MutationObserver(()=>{
 const next=crossOpen();if(next===suspended)return;suspended=next;
 io.takeRecords();io.disconnect();
 if(!suspended)for(const node of tracked)if(node.isConnected)io.observe(node);
}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
document.addEventListener('transitionend',e=>{const t=e.target;if(e.propertyName==='filter'&&t.classList&&t.classList.contains('sv-in'))t.classList.add('sv-done')},true);
arm();
})();
