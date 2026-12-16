/* Глубокое свечение креста на главной: слои света повторяют его силуэт.
   Рисуется один раз в canvas, «дышит» только прозрачностью и масштабом (без перерисовки кадров). */
(()=>{
const host=document.querySelector('.hero .crossw');if(!host)return;
const box=document.createElement('div');box.className='cross-glow';box.setAttribute('aria-hidden','true');
const far=document.createElement('canvas'),near=document.createElement('canvas');
far.className='cg-far';near.className='cg-near';box.append(far,near);host.prepend(box);

/* поле свечения в долях размера креста: по бокам и сверху/снизу */
const PX=1.3,PY=.45;
const mask=new Image();
function paint(){
  const w=host.clientWidth,h=host.clientHeight;
  if(!w||!h||!mask.complete||!mask.naturalWidth)return;
  const R=document.documentElement,bg=getComputedStyle(R).getPropertyValue('--bg').trim();
  const day=/^#[0-9a-f]{6}$/i.test(bg)&&parseInt(bg.slice(1,3),16)>140;
  const W=w*(1+PX*2),H=h*(1+PY*2),x=w*PX,y=h*PY,k=Math.min(devicePixelRatio||1,1.5);
  const prep=c=>{c.width=Math.round(W*k);c.height=Math.round(H*k);const g=c.getContext('2d');g.scale(k,k);return g};
  /* тень силуэта без самого силуэта: картинка рисуется далеко за краем, а тень возвращается на место */
  const bloom=(g,blur,color,times)=>{
    g.save();g.shadowColor=color;g.shadowBlur=blur*k;g.shadowOffsetX=10000*k;
    for(let i=0;i<times;i++)g.drawImage(mask,x-10000,y,w,h);
    g.restore();
  };
  const aura=(g,cx,cy,rx,ry,stops)=>{
    g.save();g.translate(cx,cy);g.scale(rx,ry);
    const r=g.createRadialGradient(0,0,0,0,0,1);
    stops.forEach(([at,c])=>r.addColorStop(at,c));
    g.fillStyle=r;g.fillRect(-1,-1,2,2);g.restore();
  };
  const c=day?['224,160,62','232,178,92','240,196,120']:['255,226,170','240,170,80','190,108,44'];
  const a=(i,o)=>`rgba(${c[i]},${o})`;

  const f=prep(far);
  aura(f,W/2,y+h*.42,W*.5,H*.5,[[0,a(2,day?.34:.34)],[.3,a(2,day?.2:.19)],[.62,a(2,.06)],[1,a(2,0)]]);
  bloom(f,w*.85,a(2,day?.5:.75),2);
  bloom(f,w*.42,a(1,day?.45:.55),2);

  const n=prep(near);
  aura(n,W/2,y+h*.2,w*.72,w*.72,[[0,a(0,day?.55:.42)],[.45,a(1,day?.22:.14)],[1,a(1,0)]]);
  bloom(n,w*.17,a(1,day?.6:.62),2);
  bloom(n,w*.05,a(0,day?.55:.68),1);
}
let raf=0;const later=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(paint)};
mask.onload=()=>{later();box.classList.add('on')};
mask.src='icons/cross.webp';
new ResizeObserver(later).observe(host);
new MutationObserver(later).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','style']});
})();
