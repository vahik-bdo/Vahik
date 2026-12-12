function initTapFeedback(store,audio){
 const d=store.d, group=$('#tapGroup'), sounds=$('#tapSounds'), level=$('#tapLevel');
 const motion=$('#tapMotion'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const words={
  ru:['Отклик кнопок','С анимацией','Сразу','Раздел','Громкость нажатий','Все разделы','Чтение','Книги и главы','Вид','Атмосфера','Звук','Заметки','Меню','Дерево','Капля','Стекло','Колокол','Разные'],
  en:['Button response','Animated','Instant','Section','Tap volume','All sections','Reading','Books and chapters','Appearance','Atmosphere','Sound','Notes','Menu','Wood','Drop','Glass','Bell','Mixed'],
  de:['Tastenreaktion','Animiert','Sofort','Bereich','Tipplautstärke','Alle Bereiche','Lesen','Bücher und Kapitel','Ansicht','Atmosphäre','Ton','Notizen','Menü','Holz','Tropfen','Glas','Glocke','Gemischt'],
  hy:['Կոճակների արձագանք','Շարժումով','Անմիջապես','Բաժին','Սեղմման ձայնի ուժը','Բոլոր բաժինները','Ընթերցում','Գրքեր և գլուխներ','Տեսք','Մթնոլորտ','Ձայն','Նշումներ','Ցանկ','Փայտ','Կաթիլ','Ապակի','Զանգ','Տարբեր']
 };
 const groups=['all','read','books','view','atm','snd','notes','menu'];
 const defaults={read:0,books:3,view:2,atm:1,snd:3,notes:0,menu:1};
 const pitch={read:.85,books:.8,view:1,atm:.8,snd:1.15,notes:1.35,menu:1.12};
 function section(b){
  if(b.closest('#tapOptions,#clk,#play,#tracks,#fold,#lamp'))return 'snd';
  if(b.closest('#npanel,#modal,#bNotes,#msNote,.br-like'))return 'notes';
  if(b.closest('#brRail,#brPop,.br-nav'))return 'books';
  if(b.closest('#brRoot,#reflections,#msBar'))return 'read';
  return b.dataset.tab||b.closest('#panel [data-s]')?.dataset.s||'menu';
 }
 // Fundamental, final frequency ratio, decay, overtone and its relative gain.
 const voices=[[390,.64,.075,2.64,.35],[620,.47,.15,1.5,.09],[940,.99,.12,2.12,.16],[565,1,.26,2.72,.21]];
 function play(key){
  if(!d.click||d.tapLevel===0)return;
  try{
   const ctx=audio.c,t=ctx.currentTime;
   const [hz,bend,decay,harmonic,mix]=voices[d.tapVoices?.[key]??defaults[key]];
   for(const [ratio,weight,length] of [[1,1,decay],[harmonic,mix,decay*.45]]){
    const tone=ctx.createOscillator(),gain=ctx.createGain(),f=hz*ratio*pitch[key];
    tone.frequency.setValueAtTime(f,t);
    tone.frequency.exponentialRampToValueAtTime(f*bend,t+length);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.0012*(d.tapLevel??40)*weight,t+.004);
    gain.gain.exponentialRampToValueAtTime(.00001,t+length);
    tone.connect(gain).connect(ctx.destination);
    tone.start(t);tone.stop(t+length);
   }
  }catch{/* Audio may be unavailable. Controls must still work. */}
 }
 const shapes=[[3,7,14,6,3],[3,6,10,14,6],[12,5,15,5,12],[15,11,8,5,3]];
 sounds.innerHTML=shapes.map((bars,i)=>`<button type="button" class="btn" data-voice="${i}"><svg viewBox="0 0 20 18" aria-hidden="true">${bars.map((h,j)=>`<rect x="${1+j*4}" y="${9-h/2}" width="2" height="${h}" rx="1" fill="currentColor"/>`).join('')}</svg><span></span></button>`).join('');
 group.replaceChildren(...groups.map(k=>new Option('',k)));
 level.value=d.tapLevel??40;
 function sync(){
  const w=words[d.lang]||words.ru,on=d.tapMotion!==false;
  motion.textContent=w[0]+' · '+w[on?1:2];
  motion.setAttribute('aria-pressed',on);
  $('#clk').setAttribute('aria-pressed',!!d.click);
  $('#tapOptions').hidden=!d.click;
  group.labels[0].textContent=w[3];
  level.labels[0].textContent=w[4]+' · '+level.value+'%';
  const map={...defaults,...d.tapVoices},mixed=new Set(Object.values(map)).size>1;
  [...group.options].forEach((o,i)=>o.textContent=w[5+i]+(!i&&mixed?' · '+w[17]:''));
  const selected=group.value==='all'?(mixed?-1:map.read):map[group.value];
  [...sounds.children].forEach((b,i)=>{
   b.lastChild.textContent=w[13+i];
   b.classList.toggle('on',selected===i);
   b.setAttribute('aria-pressed',selected===i);
  });
 }
 const preview=()=>play(group.value==='all'?'read':group.value);
 group.onchange=()=>{sync();preview()};
 level.oninput=()=>{store.set('tapLevel',+level.value);sync()};
 level.onchange=preview;
 sounds.onclick=e=>{
  const b=e.target.closest('[data-voice]');
  if(!b)return;
  const next={...d.tapVoices};
  for(const k of Object.keys(defaults))if(group.value==='all'||group.value===k)next[k]=+b.dataset.voice;
  store.set('tapVoices',next);sync();preview();
 };
 motion.onclick=()=>{store.set('tapMotion',d.tapMotion===false);sync()};
 $('#clk').addEventListener('click',()=>{sync();preview()});
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 sync();

 // Only defer ordinary UI buttons. System actions retain the original user gesture.
 const safe='#dock button,#panel button,#brRail button,#brPop button,.br-nav button,.br-reflection-cover,#bNew,#brSearchBtn,#brChrysBtn,.br-mode,#bFind';
 const native='#bFs,#tracks,#play,#bgp,#bHelp,[type=submit],form,[data-src],#xsnd';
 const duration=100;
 const enabled=()=>d.tapMotion!==false&&!reduced.matches&&!document.body.classList.contains('calm');
 const pending=new WeakMap();
 let press;
 function pulse(b){
  return b.animate([{scale:'1'},{scale:'.94',offset:.55},{scale:'1'}],{duration,easing:'ease-in-out'});
 }
 document.addEventListener('pointerdown',e=>{
  const b=e.target.closest?.('button');
  press=null;
  if(e.button||!e.isPrimary||!b||b.disabled||!enabled()||!b.animate)return;
  press={b,start:performance.now(),animation:pulse(b)};
 },{capture:true,passive:true});
 document.addEventListener('pointercancel',()=>{press?.animation.cancel();press=null},true);
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('button,summary,a[href],[role=button]');
  if(!e.isTrusted||!b||b.disabled||e.defaultPrevented)return;
  if(!b.closest('#tapOptions,#clk'))play(section(b));
  if(!enabled()||!b.matches(safe)||b.closest(native)||!b.animate||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const held=e.detail&&press?.b===b?performance.now()-press.start:0;
  press=null;
  if(held>=duration)return;
  if(!held)pulse(b);
  e.preventDefault();e.stopImmediatePropagation();
  if(pending.has(b))return;
  pending.set(b,setTimeout(()=>{
   pending.delete(b);
   if(b.isConnected&&!b.disabled&&!b.closest('[inert]')&&b.getClientRects().length)b.click();
  },duration-held));
 },true);
}
