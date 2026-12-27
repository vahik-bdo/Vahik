(()=>{
const R=document.documentElement;
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return v===undefined?'1':0}};
const NAMES={ru:'Русский',en:'English',hy:'Հայերեն',de:'Deutsch'};
function picker(){
 if(LS('langChosen'))return;
 const m=document.createElement('div');m.id='lpk';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','lpkTitle');
 m.innerHTML='<img class="vh-light" src="css/dawn.png" alt="" decoding="async" aria-hidden="true"><div class="lpc"><div class="lpt" id="lpkTitle">Выберите язык<small>Choose your language · Ընտրեք լեզուն · Sprache wählen</small></div><div class="lpl"></div></div>';
 const box=m.querySelector('.lpl');
 Object.keys(NAMES).forEach(l=>{const b=document.createElement('button');b.type='button';b.textContent=NAMES[l];
  const lit=(e)=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px');b.classList.add('lit')},unlit=()=>b.classList.remove('lit');
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')lit(e)});
  b.addEventListener('pointermove',e=>{if(b.classList.contains('lit'))lit(e)});
  b.addEventListener('pointerdown',lit);
  b.addEventListener('pointerleave',unlit);b.addEventListener('pointercancel',unlit);
  b.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')unlit()});
  b.addEventListener('contextmenu',e=>e.preventDefault());
  b.onclick=()=>{if(m.dataset.busy)return;m.dataset.busy='1';box.querySelectorAll('button').forEach(x=>{if(x!==b)x.classList.add('dim')});b.classList.add('lit','pick');const t=document.querySelector('#lm button[data-l="'+l+'"]');setTimeout(()=>{if(t)t.click();LS('langChosen','1');window.dispatchEvent(new Event('langchosen'));m.classList.remove('on');setTimeout(()=>m.remove(),650)},520)};box.appendChild(b)});
 document.body.appendChild(m);requestAnimationFrame(()=>requestAnimationFrame(()=>m.classList.add('on')));setTimeout(()=>m.classList.add('ready'),1100);
}
setTimeout(picker,250);
})();
