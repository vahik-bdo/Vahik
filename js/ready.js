(async function(){
 const root=document.documentElement;
 const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
 const timeout=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const mobile=matchMedia('(max-width:880px), (pointer:coarse)').matches;
 let top=0;
 try{if(!mobile)top=Number(localStorage.getItem('theo-pos'))||0}catch{}
 try{
  // Measure the saved position only after the first chapter has laid out.
  await Promise.race([window.readerMounted,timeout(1800)]);
  await frame();
  await Promise.race([document.fonts.ready,timeout(320)]);
  if(!root.classList.contains('rdy') && top>0 && document.querySelector('#brReader .br-verse')){
   scrollTo({top,behavior:'instant'});
   const covers=[...document.querySelectorAll('.br-reflection-cover img')].filter(img=>{
    const box=img.getBoundingClientRect();
    return box.bottom>0 && box.top<innerHeight;
   });
   if(covers.length){
    const images=covers.map(img=>{img.loading='eager';return img.decode()});
    await Promise.race([Promise.allSettled(images),timeout(650)]);
   }
  }
  await frame();
 }finally{
  clearTimeout(window.readerFallback);
  document.dispatchEvent(new Event('reader-visible'));
  window.revealReader();
 }
})();
