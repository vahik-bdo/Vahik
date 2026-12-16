/* Переключатель «день / ночь» в правом верхнем углу: значок из точек рассыпается и собирается заново */
(()=>{
const btn=document.getElementById('dn');if(!btn)return;
const R=document.documentElement,box=btn.querySelector('.dn-dots');
const L={ru:['Включить день','Включить ночь'],en:['Switch to day','Switch to night'],hy:['Միացնել ցերեկը','Միացնել գիշերը'],de:['Tagmodus einschalten','Nachtmodus einschalten']};

/* рисунки по клеткам 11×11: ночь — полумесяц и крестик-звезда, день — солнце с лучами крестом */
const cells=rows=>rows.flatMap((r,y)=>[...r].flatMap((c,x)=>c==='#'?[[x,y]]:[]));
const MOON=cells([
'...........',
'...###..#..',
'..##...###.',
'.###....#..',
'.###.......',
'.###.......',
'.####......',
'.#####..##.',
'..#######..',
'...#####...',
'...........']);
const SUN=cells([
'.....#.....',
'.....#.....',
'..#.....#..',
'....###....',
'...#####...',
'##.#####.##',
'...#####...',
'....###....',
'..#.....#..',
'.....#.....',
'.....#.....']);
const N=Math.max(MOON.length,SUN.length);
const dots=Array.from({length:N},()=>box.appendChild(document.createElement('i')));
/* лишние точки прячутся поверх соседних */
const at=(shape,i)=>{const [x,y]=shape[i%shape.length];return `translate(${x*2}px,${y*2}px)`};

const isNight=()=>{
  const d=state.d;
  if(d.autoTheme){const h=new Date().getHours();return h<8||h>=19}
  const p=ui.presets.get(d.theme);
  return p?p.night:d.theme!=='ice'&&d.theme!=='warm-parchment';
};
let shown=null;
function sync(){
  const night=isNight(),l=L[R.lang]||L.ru;
  btn.setAttribute('aria-checked',night);
  btn.title=btn.ariaLabel=l[night?0:1];
  if(night===shown)return;
  const first=shown===null;shown=night;
  const from=night?SUN:MOON,to=night?MOON:SUN;
  const still=first||state.d.calm||matchMedia('(prefers-reduced-motion:reduce)').matches;
  dots.forEach((dot,i)=>{
    dot.style.transform=at(to,i);
    dot.getAnimations().forEach(a=>a.cancel());
    if(still)return;
    const a=Math.random()*Math.PI*2,r=5+Math.random()*9;
    dot.animate([{transform:at(from,i)},{transform:`translate(${10+Math.cos(a)*r}px,${10+Math.sin(a)*r}px) scale(.7)`,offset:.45},{transform:at(to,i)}],
      {duration:720,delay:Math.random()*90,easing:'cubic-bezier(.45,0,.25,1)',fill:'backwards'});
  });
}

btn.addEventListener('click',e=>{
  e.stopPropagation();
  const d=state.d,was=isNight(),h=new Date().getHours();
  /* запоминаем тему этой половины суток, чтобы потом вернуть именно её */
  const memo={...d.dn,[was?'night':'day']:{theme:d.theme,auto:d.autoTheme,color:d.color,head:d.head}};
  const back=memo[was?'day':'night'];
  d.dn=memo;
  if(back&&back.auto&&(h<8||h>=19)!==was)d.autoTheme=true;
  else if(back&&!back.auto)Object.assign(d,{autoTheme:false,theme:back.theme,color:back.color,head:back.head});
  else Object.assign(d,{autoTheme:false,theme:(was?'day-':'night-')+new Date().getDate(),color:'',head:''});
  state.save();
  ui.activePalette=null;
  ui.applyTheme();
  ui.filterThemes(was?'day':'night');
  sync();
});
new MutationObserver(sync).observe(R,{attributes:true,attributeFilter:['data-theme','style','lang']});
sync();
})();
