function initTapFeedback(store,audio){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const reading=[
  '#audioLibrary', '#brRail', '#brPop', '#brRoot', '#brSearch', '#brHist', '#brCommentary',
  '#brInfo', '#bFind', '#pvSheet', '#msPar', '#reflections',
  '.hero .crossw', '#crossTip', '.tri-ov', '.br-guide', '.br-preface',
  '.hv-go', '#rpanel [data-act="go"]', '#rpanel [data-act="read"]'
 ].join(',');
 const utility='#bHelp,#hlp,#hna,.br-share,.br-like';
 const wood=[390,.64,.075,2.64,.35];
 const drop=[620,.47,.15,1.5,.09];
 function play(b){
  if(!store.d.click)return;
  try{
   const ctx=audio.c,t=ctx.currentTime;
   const isReading=b.closest(reading)&&!b.closest(utility);
   const [hz,bend,decay,harmonic,mix]=isReading?wood:drop;
   for(const [ratio,weight,length] of [[1,1,decay],[harmonic,mix,decay*.45]]){
    const tone=ctx.createOscillator(),gain=ctx.createGain(),f=hz*ratio;
    tone.frequency.setValueAtTime(f,t);
    tone.frequency.exponentialRampToValueAtTime(f*bend,t+length);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.048*weight,t+.004);
    gain.gain.exponentialRampToValueAtTime(.00001,t+length);
    tone.connect(gain).connect(ctx.destination);
    tone.start(t);tone.stop(t+length);
   }
  }catch{/* Audio may be unavailable. Controls must still work. */}
 }
 $('#clk').addEventListener('click',e=>play(e.currentTarget));
 document.addEventListener('change',e=>{
  // A native selector activates on confirmation, including with the keyboard.
  if(e.isTrusted&&e.target.matches('select'))play(e.target);
 },true);
 // Only defer ordinary UI buttons. System actions retain the original user gesture.
 const safe='#lb,#lm button,#dock button,#panel button,#brRail button,#brPop button,.br-nav button,.br-reflection-cover,#bNew,#brSearchBtn,#brChrysBtn,.br-mode,#bFind';
 const native='#bFs,#tracks,#play,#bgp,#bHelp,[type=submit],form,[data-src],#xsnd';
 const duration=100;
 const enabled=()=>!reduced.matches&&!document.body.classList.contains('calm');
 const pending=new WeakMap();
 let press;
 // A stationary press keeps its original hit area, even near a button edge.
 function pulse(b){
  return b.animate([{opacity:1},{opacity:.72}],{duration:65,fill:'forwards',easing:'ease-out'});
 }
 function release(){
  if(!press)return;
  const {animation}=press;
  press=null;
  animation.cancel();
 }
 document.addEventListener('pointerdown',e=>{
  release();
  const b=e.target.closest?.('button,[role=button]');
  if(e.button||!e.isPrimary||!b||b.disabled||!enabled()||!b.animate)return;
  press={b,start:performance.now(),animation:pulse(b)};
 },{capture:true,passive:true});
 document.addEventListener('pointercancel',release,true);
 window.addEventListener('blur',release);
 document.addEventListener('pointerup',()=>{
  const current=press;
  if(current)setTimeout(()=>{if(press===current)release()},120);
 },true);
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('button,summary,a[href],[role=button]');
  if(!b||b.disabled||e.defaultPrevented||(!e.isTrusted&&!b.closest('#lpk')))return;
  if(b.id!=='clk')play(b);
  const held=press?.b===b?performance.now()-press.start:0;
  release();
  if(!enabled()||!b.matches(safe)||b.closest(native)||!b.animate||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  if(held>=duration)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(pending.has(b))return;
  b.animate([{opacity:held ? .72 : 1},{opacity:.72,offset:.45},{opacity:1}],{duration:duration-held});
  pending.set(b,setTimeout(()=>{
   pending.delete(b);
   if(b.isConnected&&!b.disabled&&!b.closest('[inert]')&&b.getClientRects().length)b.click();
  },duration-held));
 },true);
}
