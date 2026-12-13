'use strict';
const finishes=[
  ['Чёрная','Полированное серебро',[.74,.755,.765],[.62,.72,.84],[.022,.026,.037],[.122,.147,.19]],
  ['Светлая','Графит',[.32,.35,.39],[.75,.79,.83],[.78,.79,.81],[.15,.15,.15]],
  ['Пергамент','Состаренная бронза',[.64,.38,.23],[.86,.65,.46],[.73,.66,.55],[.2,.21,.21]],
  ['Изумрудная','Чернёное серебро',[.47,.59,.54],[.25,.78,.61],[.014,.049,.044],[.085,.195,.16]],
  ['Бордовая','Тёмная медь',[.72,.36,.28],[.98,.65,.52],[.062,.018,.032],[.202,.101,.11]],
  ['Фиолетовая','Платина',[.69,.64,.78],[.65,.46,.94],[.036,.026,.065],[.155,.12,.24]],
  ['Голубая','Холодный титан',[.38,.56,.74],[.52,.8,1],[.027,.062,.105],[.14,.22,.3]]
].map(([theme,name,finish,edgeTint,room,haze])=>({theme,name,finish,edgeTint,room,haze,sweep:0}));
const rgb=channels=>'rgb('+channels.map(c=>Math.round(c*255)).join(',')+')';
const palette=document.querySelector('#palette'),picker=document.querySelector('#material');
let material=finishes[0],materialFrame;
picker.onclick=()=>palette.showModal();
palette.querySelector('button').onclick=()=>palette.close();
palette.onclick=e=>{
  const box=palette.getBoundingClientRect();
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)palette.close();
};
const options=finishes.map((f,i)=>{
  const button=document.createElement('button');
  button.innerHTML='<i></i><span>'+f.theme+'<small>'+f.name+'</small></span>';
  button.style.setProperty('--sample','linear-gradient(135deg,'+rgb(f.room)+' 10%,'+rgb(f.edgeTint)+' 42%,'+rgb(f.finish)+' 53%,'+rgb(f.room)+' 90%)');
  button.onclick=()=>{palette.close();selectMaterial(i)};
  document.querySelector('#finishes').append(button);
  return button;
});
function showChoice(index){
  options.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  picker.style.setProperty('--sample',options[index].style.getPropertyValue('--sample'));
  picker.querySelector('span').textContent=finishes[index].theme;
  picker.setAttribute('aria-label','Выбрать тему. Сейчас '+finishes[index].theme);
}
showChoice(0);
function selectMaterial(index){
  const from=material,to=finishes[index];
  if(from===to)return;
  showChoice(index);
  cancelAnimationFrame(materialFrame);
  const start=performance.now();
  function update(now){
    const t=less.matches?1:clamp((now-start)/860);
    material=to;
    if(t<1){
      const k=ease(t);
      material={sweep:from.sweep*(1-k)+.62*Math.sin(Math.PI*k)};
      for(const key of ['room','haze','edgeTint','finish']){
        material[key]=from[key].map((c,i)=>mix(c,to[key][i],k));
      }
      materialFrame=requestAnimationFrame(update);
    }
    study.classList.toggle('paper',material.room[1]>.43);
    render();
  }
  update(start);
}
