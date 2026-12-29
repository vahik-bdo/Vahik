/* One active audio element. Media URLs come from the validated catalogue. */
function createAudioPlayerV2(view,navigation,visualizer){
 const media=new Audio();media.crossOrigin='anonymous';media.preload='metadata';media.setAttribute('playsinline','');const session=navigator.mediaSession;
 let d=null,p=null,desired=false,ready=false,status='',epoch=0,lastWrite=0,timer=null,preload=null,finished=false,context=null,pendingHistory=null;
 let {rate=1,volume=1}=audioProgress.get().settings;const rates=[.25,.75,1,1.25,1.5,1.75,2];if(!rates.includes(rate))rate=1;
 let volumeSupported=false;try{media.volume=.6;volumeSupported=media.volume===.6;if(volumeSupported)media.volume=Math.max(0,Math.min(1,volume))}catch{}
 let ctx,source,fadeGain,userGain,curve=[],origin=0,frame=0,pauseJob,fresh=true,held=0,ending,unlocked=false;
 const now=()=>ctx?ctx.currentTime:performance.now()/1000;
 function level(){
  let prev=[0,held],dt=now()-origin;
  for(const q of curve){if(q[0]>dt)return prev[1]+(q[1]-prev[1])*Math.max(0,dt-prev[0])/(q[0]-prev[0]);prev=q}
  return prev[1]
 }
 function schedule(points){
  origin=now();curve=points;cancelAnimationFrame(frame);
  if(fadeGain){
   const g=fadeGain.gain;g.cancelScheduledValues(origin);g.setValueAtTime(points[0][1],origin);
   for(const [sec,v] of points.slice(1))g.linearRampToValueAtTime(v,origin+sec);
  }else if(volumeSupported){
   const tick=()=>{media.volume=Math.min(1,Math.max(0,volume*level()));if(now()-origin<curve.at(-1)[0])frame=requestAnimationFrame(tick)};tick()
  }
 }
 function unlock(){
  if(!unlocked){
   unlocked=true;
   try{
    const c=new (window.AudioContext||window.webkitAudioContext)(),g=c.createGain(),u=c.createGain();
    g.gain.value=0;u.gain.value=volume;g.connect(u);u.connect(c.destination);
    source=c.createMediaElementSource(media);source.connect(g);ctx=c;fadeGain=g;userGain=u;media.volume=1;volumeSupported=true
   }catch{}
  }
  if(ctx?.state==='suspended'||ctx?.state==='interrupted')ctx.resume().catch(()=>{});
 }
 // Resume synchronously before a user-requested track needs a network lookup.
 function onAudioGesture(event){
  if(event.composedPath().some(node=>node.matches?.('.listen-inline,#vahePremiumHost')))unlock();
 }
 for(const event of ['click','keydown','pointerdown']){
  document.addEventListener(event,onAudioGesture,true);
 }
 function arm(){
  clearTimeout(pauseJob);pauseJob=null;fresh=true;held=0;schedule([[0,0]])
 }
 function virtualFade(span=d?.tl.spans[p?.queueIndex]){
  if(!d||!span||!navigation)return null;
  const f=d.files[span.fileId],m=f?.mastering,r=f?.revision;
  // Exact accepted master: rendered 5s fade or separately approved measured short fade, +2s pause.
  // Empty virtual zones reuse the existing unity-gain curve; explicit sleep still soft-stops.
  if(d.work.collectionKey==='synodal'&&f.available&&f.publicationApproved&&
     ['synodal-rendered-tail-5s-2s-v1','synodal-rendered-owner-approved-short-tail-v1'].includes(m?.profile)&&
     Number.isSafeInteger(m.masterSampleRateHz)&&m.masterSampleRateHz>0&&
     Number.isSafeInteger(m.fadeSamples)&&Number.isSafeInteger(m.digitalSilenceSamples)&&m.digitalSilenceSamples===2*m.masterSampleRateHz&&
     (m.profile==='synodal-rendered-tail-5s-2s-v1'?m.fadeSamples===5*m.masterSampleRateHz:m.fadeSamples>0&&m.fadeSamples<5*m.masterSampleRateHz)&&m.fileRevision===r?.id&&
     m.sha256===r.sha256&&f.cacheVersion===r.sha256&&/^[a-f0-9]{64}$/.test(r.sha256)&&
     Math.abs(span.startSec)<1e-7&&Math.abs(span.endSec-r.durationSec)<1e-7)return [];
  const ranges=navigation.get(d);
  return audioVirtualFades.spanHasVirtual(ranges,span)?audioVirtualFades.windows(d,ranges,span):null;
 }
 function shape(){
  if(!ready||!desired||media.paused||media.seeking||!ownsSource()||media.readyState<3)return;
  const span=d.tl.spans[p.queueIndex],pos=span.globalEnd-span.endSec+media.currentTime;
  const ends=new Set([span.globalEnd]);
  for(const c of navigation.get(d).chapterBoundaries)if(c.exact){for(const edge of [c.start,c.end])if(edge>span.globalStart&&edge<span.globalEnd)ends.add(edge)}
  let stop=timer?.kind==='time'?pos+Math.max(0,timer.deadline-Date.now())*rate/1000:timer?.kind==='boundary'?timer.end:Infinity;
  if(stop<=pos){timerCheck();return}
  const zones=virtualFade(span);
  if(zones!==null){
   schedule(audioVirtualFades.plan(zones,pos,span.globalEnd,rate,{explicitStop:stop}));fresh=false;return;
  }
  if(stop<span.globalEnd)ends.add(stop);
  let a=span.globalStart,points=[[0,fresh?0:level()]],begin=0;
  for(const b of [...ends].sort((a,b)=>a-b)){
   if(b<=pos){a=b;continue}
   const end=(b-pos)/rate,L=Math.min(1,(b-a)/rate/2),left=end-begin;
   // Verse entry can sit a fraction of a second before the first word.
   // Keep the fade inside that lead-in and leave continuous verse audio intact.
   const verseEntry=fresh&&!begin&&context?.verseCues?.some(c=>Math.abs(c.at-pos)<.2);
   let rise=begin||fresh?Math.min(left/2,L,verseEntry ? .18 : 1):0;
   if(!rise&&left>L&&points[0][1]<1)rise=Math.min(left-L,.05);
   if(rise){
    // Bring speech forward quickly, then ease into full volume.
    if(rise>.04)points.push([begin+.02,.9]);
    points.push([begin+rise,1]);
   }
   if(end-L>begin+rise+1e-6)points.push([end-L,1]);
   points.push([end,0]);begin=end;a=b;if(b>=stop)break
  }
  if(points.length>1){schedule(points);fresh=false}
 }
 function hold(){held=level();schedule([[0,held]])}
 for(const ev of ['seeking','waiting'])media.addEventListener(ev,()=>{if(desired)hold()});
 for(const ev of ['playing','seeked','ratechange'])media.addEventListener(ev,()=>{if(fresh||ev!=='playing'||curve.length<=1)shape()});
 function soften(){
  clearTimeout(pauseJob);const v=level();
  if(media.paused||!v){media.pause();arm();return}
  schedule([[0,v],[.045,v*.6],[.1,0]]);pauseJob=setTimeout(()=>{if(!desired){media.pause();arm()}},105)
 }
 schedule([[0,0]]);
 const currentURL=()=>d?.files[p?.fileId]?.url||null;
 const ownsSource=()=>!!currentURL()&&media.currentSrc===new URL(currentURL(),location.href).href;
 const snapshot=()=>({d,p,playing:desired&&!media.paused&&ready,desired,status,rate,volume,volumeSupported,timer,finished,context});
 function notify(){view(snapshot())}
 function updatePosition(next,follow=true){
  if(follow&&navigation)context=navigation.follow(d,p,next,context);
  p=next;
 }
 // A selection or validated metadata is not yet a listening bookmark.
 let previewOnly=false,heardPosition=false;
 function progressFields(at=p){const chapterPosition=navigation?.chapterProgress?.(d,at,context);return chapterPosition?{chapterPosition}:{}}
 function save(force=false,at=p){if(heardPosition&&!previewOnly&&d&&at&&(force||Date.now()-lastWrite>4000)){lastWrite=Date.now();audioProgress.record(d,at,{completed:finished,...progressFields(at)})}}
 function confirmPlaying(){
  if(!desired||!ready||media.paused||media.seeking||!ownsSource())return false;
  if(!heardPosition||previewOnly){heardPosition=true;previewOnly=false;save(true)}
  if(pendingHistory!==null){audioProgress.remember(d,p,pendingHistory,progressFields());pendingHistory=null}
  return true
 }
 function claim(){window.librarySessionActive=true;document.dispatchEvent(new Event('library-play'));if(!session)return;try{session.metadata=new MediaMetadata({title:d.work.title,artist:d.work.collectionKey,album:d.work.title});session.playbackState='playing'}catch{};for(const [k,fn] of Object.entries({play:()=>toggle(true),pause:()=>toggle(false),previoustrack:()=>skip(-1),nexttrack:()=>skip(1),seekto:e=>sessionSeek(e.seekTime),seekbackward:e=>sessionSeek(sessionClock().elapsed-(e.seekOffset||15)),seekforward:e=>sessionSeek(sessionClock().elapsed+(e.seekOffset||15))})){try{session.setActionHandler(k,fn)}catch{}}}
 function release(){if(!window.librarySessionActive)return;window.librarySessionActive=false;if(session){for(const k of ['play','pause','previoustrack','nexttrack','seekto','seekbackward','seekforward'])try{session.setActionHandler(k,null)}catch{};try{session.playbackState='none';session.metadata=null}catch{}}document.dispatchEvent(new Event('library-idle'))}
 function sessionClock(){
  const v=navigation?.view?.(d,p,false,context);
  return v?.chapter?.exact&&v.range===v.chapter?v:{start:0,end:d.tl.total,duration:d.tl.total,elapsed:p.globalSec};
 }
 function sessionSeek(offset){
  if(!d||!p||!Number.isFinite(offset))return;
  const v=sessionClock();
  seek(navigation?.seekWithin?.(d,v,v.start+offset)??offset);
 }
 function positionState(){if(session&&window.librarySessionActive&&d?.tl.total>0&&p)try{const v=sessionClock();session.setPositionState({duration:v.duration,position:v.elapsed,playbackRate:rate})}catch{}}
 function stopPreload(){if(preload){preload.removeAttribute('src');preload.load();preload=null}}
 function prepareNext(){
  const nextId=d?.tl.spans[p.queueIndex+1]?.fileId;
  if(preload&&preload.src===d.files[nextId]?.url)return;
  stopPreload();if(navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||''))return;const next=d?.tl.spans[p.queueIndex+1];if(!next||next.fileId===p.fileId)return;const url=d.files[next.fileId]?.url;if(url){preload=new Audio();preload.crossOrigin='anonymous';preload.preload='metadata';preload.src=url}}
 function pause(reason=''){epoch++;desired=false;pendingHistory=null;soften();status=reason;save(true);release();notify()}
 function timerCheck(){if(!timer)return false;if(timer.kind==='time'&&Date.now()>=timer.deadline||timer.kind==='boundary'&&d?.work.id===timer.workId&&p&&Math.max(p.globalSec,ready?p.globalSec+media.currentTime-p.localSec:0)>=timer.end){timer=null;pause('sleepDone');return true}return false}
 async function play(){if(!d||!p)return;const url=currentURL();if(!url){pause('missingFile');return}const f=d.files[p.fileId];if(!media.canPlayType(f.revision.mimeType)){pause('unsupported');return}if(timerCheck())return;if(finished||p.globalSec>=d.tl.total){await move(d.tl.at(0),true);return}unlock();if(!desired){if(!media.paused&&pauseJob){clearTimeout(pauseJob);pauseJob=null;hold();fresh=false}else arm()}const zones=virtualFade();if(fresh&&zones!==null)schedule([[0,audioVirtualFades.gainAt(zones,p.globalSec)]]);visualizer?.prepare(media,source,ctx);desired=true;status='waiting';const token=++epoch;claim();positionState();notify();try{media.playbackRate=rate;await media.play();if(token!==epoch)return;if(!desired)media.pause();else if(confirmPlaying()&&curve.length===1){status='';shape();notify()}}catch(e){if(token===epoch)pause(e.name==='NotAllowedError'?'gesture':'failed')}}
 async function move(target,auto=desired,follow=true){if(!d||!target)return;const same=p?.fileId===target.fileId&&ownsSource()&&ready&&!media.error;if(!same||(!follow&&auto))heardPosition=false;if(!follow||!desired)arm();else if(!same){const v=level();arm();if(auto&&target.localSec>d.tl.spans[target.queueIndex].startSec){fresh=false;schedule([[0,v]])}};epoch++;desired=!!auto;finished=target.globalSec>=d.tl.total;updatePosition(target,follow);if(timerCheck())return;const url=currentURL();if(!url){ready=false;media.pause();media.removeAttribute('src');media.load();pause('missingFile');return}if(!media.canPlayType(d.files[p.fileId].revision.mimeType)){ready=false;media.pause();pause('unsupported');return}if(same){try{media.currentTime=p.localSec}catch{ready=false}}else{ready=false;media.pause();media.src=url;media.load()};save(true);prepareNext();status=desired?'waiting':'';notify();if(desired&&!finished)await play();else if(finished)pause('complete');else if(!desired){media.pause();release()}}
 async function select(detail,target,{auto=true,context:ctx=null,checkpoint=true,logListening=true,preview=false}={}){if(!target)return;save(true);if(checkpoint&&heardPosition&&!previewOnly&&d&&!d.extra&&p)audioProgress.checkpoint(d,p,progressFields());if(d?.work.id!==detail.work.id||d?.extraUnitId!==detail.extraUnitId){timer=timer?.kind==='time'?timer:null;ready=false;media.pause();stopPreload()};d=detail;context=ctx;previewOnly=!!preview;if(!auto||logListening)pendingHistory=auto?audioProgress.historyVersion():null;await move(target,auto,false)}
 function seek(n){if(d&&Number.isFinite(n)){if(heardPosition&&!previewOnly&&p&&!d.extra)audioProgress.checkpoint(d,p,progressFields());move(d.tl.at(n))}}
 function skip(direction){
  const next=navigation?.step(d,p,context,direction);
  if(next)return select(d,next.position,{auto:desired,context:next.context,logListening:false,preview:previewOnly});
 }
 // An owned URL is not a validated recording. Retry rejected metadata through move/load.
 function toggle(force){if(!d)return;const start=force??!desired;if(start){if(!desired)pendingHistory=audioProgress.historyVersion();if(media.error||!ready)move(p,true);else play()}else pause()}
 function advance(){if(!d||!p||!desired)return;const s=d.tl.spans[p.queueIndex];updatePosition({...p,localSec:s.endSec,globalSec:s.globalEnd});if(timerCheck())return;if(p.queueIndex+1<d.tl.spans.length){
  // The exact boundary maps to the next span. Resume on the outgoing recording if the next load fails.
  save(true,d.tl.at(Math.max(s.globalStart,s.globalEnd-.001)));heardPosition=false;move(d.tl.at(s.globalEnd),true)
 }else{finished=true;pause('complete')}}
 media.addEventListener('loadedmetadata',()=>{if(!d||!p||!ownsSource())return;const expected=d.files[p.fileId].revision.durationSec;if(Number.isFinite(media.duration)&&Math.abs(media.duration-expected)>Math.max(.6,expected*.001)){pause('durationMismatch');return}try{media.currentTime=Math.min(p.localSec,media.duration);media.playbackRate=rate;ready=true}catch{pause('failed');return}notify()});
 media.addEventListener('timeupdate',()=>{if(!ready||!ownsSource()||!p||media.seeking)return;const span=d.tl.spans[p.queueIndex];if(media.currentTime<span.startSec-.1)return;const pos=d.tl.global(p.fileId,Math.min(span.endSec,media.currentTime),p.queueIndex);if(pos)updatePosition(pos);if(timerCheck())return;if(desired&&media.currentTime>=span.endSec-.02&&span.endSec<media.duration-.1){advance();return}save();positionState();notify()});
 media.addEventListener('playing',()=>{if(!confirmPlaying())return;status='';if(window.librarySessionActive&&session)try{session.playbackState='playing'}catch{};notify()});
 media.addEventListener('waiting',()=>{if(desired&&ownsSource()){status='waiting';notify()}});
 media.addEventListener('pause',()=>{if(!media.paused||!ready||!ownsSource()||media.ended||status==='waiting')return;if(desired){desired=false;pendingHistory=null;release();save(true);notify()}});
 media.addEventListener('ended',()=>{if(ready&&ownsSource()&&media.ended)advance()});
 media.addEventListener('error',async()=>{
  if(!ownsSource()||!media.error)return;
  const url=currentURL();
  pause('failed');
  const token=epoch;
  // Only diagnose failed loads. A later retry may succeed after an upload.
  try{
   const response=await fetch(url,{method:'HEAD',cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(5000)});
   if(response.status===404&&token===epoch&&currentURL()===url&&status==='failed'){
    status='remoteMissing';
    notify();
   }
  }catch{}
 });
 document.addEventListener('visibilitychange',()=>{timerCheck();if(document.hidden)save(true)});window.addEventListener('pagehide',()=>save(true));
 let timerJob;
 function watchTimer(){
  clearTimeout(timerJob);
  if(!timer)return;
  const delay=timer.kind==='time'?Math.max(0,timer.deadline-Date.now()):100;
  timerJob=setTimeout(()=>{
   if(!timerCheck())watchTimer();
  },delay);
 }
 function setTimer(kind,value){if(kind==='off')timer=null;else if(kind==='time'&&value>0)timer={kind,deadline:Date.now()+value*60000};else if(kind==='boundary'&&d&&p&&Number.isFinite(value)&&value>p.globalSec)timer={kind,workId:d.work.id,end:value};else return false;watchTimer();shape();notify();return true}
 return {select,seek,skip,toggle,pause,setTimer,snapshot,rates,speed:n=>{if(rates.includes(n)){rate=n;media.defaultPlaybackRate=media.playbackRate=n;audioProgress.settings({rate:n});positionState();notify()}},volume:n=>{if(volumeSupported&&Number.isFinite(n)){volume=Math.max(0,Math.min(1,n));if(userGain)userGain.gain.setValueAtTime(volume,now());else media.volume=volume*level();audioProgress.settings({volume});notify()}}};
}
