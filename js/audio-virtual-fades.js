/* A virtual chapter does not imply a silent splice. Never fade a word because a
   catalogue marker happens to lie inside the recording. A reviewed transition
   may specify the exact speech-free time around that marker. */
const audioVirtualFades=(()=>{
 const sha=/^[a-f0-9]{64}$/;
 const finite=Number.isFinite,eps=.002;
 async function fetchFor(workId){
  if(typeof audioFadeCoverage==='undefined'||!audioFadeCoverage.has(workId))return null;
  try{
   const r=await fetch(new URL('audio-v2/fades/'+workId+'.json',document.baseURI),{credentials:'same-origin',cache:'no-cache',redirect:'error',signal:AbortSignal.timeout(1500)});
   return r.ok?await r.json():null;
  }catch{return null}
 }
 function attach(d,m){
  if(!m||m.schema!=='vahe.speech-fades/1'||m.status!=='machine-consensus'||m.workId!==d.work.id||m.catalogRevision!==d.revisionId)return;
  const files={};
  for(const [id,record] of Object.entries(m.files||{})){
   const f=d.files?.[id],r=f?.revision;
   if(!f?.available||!f.publicationApproved||!r||record.status!=='machine-consensus'||record.earReviewed!==false||record.fileRevision!==r.id||!sha.test(record.sha256)||record.sha256!==r.sha256||!Array.isArray(record.windows))continue;
   // The profile describes this exact byte revision, never an older CDN URL.
   f.cacheVersion=r.sha256;files[id]=record;
  }
  d.speechFades={...m,files};
 }

 const inSpan=(c,s)=>!c.fallbackReason&&c.position?.access==='anchor'&&c.position.localSec>eps&&c.position.fileId===s.fileId&&c.start>=s.globalStart-eps&&c.start<s.globalEnd-eps;
 function spanHasVirtual(ranges,span){return ranges.chapterQueue.some(c=>inSpan(c,span))}
 function windows(d,ranges,span){
  const m=d.speechFades,f=d.files[span.fileId],r=f?.revision,record=m?.files?.[span.fileId];
  const machineConsensus=m?.status==='machine-consensus'&&record?.status==='machine-consensus'&&record.earReviewed===false;
  if(d.extra||m?.schema!=='vahe.speech-fades/1'||m.catalogRevision!==d.revisionId||m.workId!==d.work.id||
    !f?.available||!f.publicationApproved||(!machineConsensus&&record?.status!=='ear-reviewed')||!r||record.fileRevision!==r.id||
    !sha.test(record.sha256)||record.sha256!==r.sha256||f.cacheVersion!==r.sha256||!Array.isArray(record.windows))return [];
  const offset=span.globalStart-span.startSec, out=[];
  for(const w of record.windows){
   const e=w.machineEvidence,validMachine=machineConsensus&&e&&e.guardMs>=250&&[e.guardMs,e.priorSpeechEndMs,e.nextSpeechStartMs].every(Number.isSafeInteger)&&w.beforeMs>=e.priorSpeechEndMs+e.guardMs&&w.afterMs<=e.nextSpeechStartMs-e.guardMs;
   if((w.reviewed!==true&&!validMachine)||![w.beforeMs,w.atMs,w.afterMs].every(Number.isSafeInteger)||
      w.beforeMs<0||w.beforeMs>w.atMs||w.afterMs<w.atMs||
      w.afterMs-w.atMs<100||w.atMs-w.beforeMs<100||w.afterMs>Math.round(r.durationSec*1000))return [];
   const at=w.atMs/1000+offset;
   if(!ranges.chapterBoundaries.some(c=>c.exact&&inSpan(c,span)&&Math.abs(c.start-at)<=eps))continue;
   const before=Math.max(span.globalStart,w.beforeMs/1000+offset,at-.65),after=Math.min(span.globalEnd,w.afterMs/1000+offset,at+.65);
   if(at-before>=.1-eps&&after-at>=.1-eps)out.push({before,at,after});
  }
  out.sort((a,b)=>a.at-b.at);
  if(out.some((w,i)=>i>0&&out[i-1].after>w.before))return [];
  return out;
 }
 function gainAt(zones,pos){
  const z=zones.find(w=>pos>=w.before&&pos<=w.after);
  return !z?1:pos<=z.at?(z.at-pos)/(z.at-z.before):(pos-z.at)/(z.after-z.at);
 }
 // The audio clock determines all boundaries. A 2× playback rate compresses
 // the ramp in wall time, not the speech-free interval in the recording.
 function plan(zones,pos,end,rate,{explicitStop=Infinity}={}){
  if(![pos,end,rate].every(finite)||rate<=0||end<pos)return [[0,1]];
  const stop=Math.min(end,explicitStop),pts=[[0,gainAt(zones,pos)]],push=(s,g)=>{
   if(s<=pos)return;
   const t=(s-pos)/rate;
   if(t<=pts.at(-1)[0]+1e-8){pts[pts.length-1]=[pts.at(-1)[0],g];return}
   pts.push([t,g])
  };
  for(const z of zones){
   if(z.after<=pos||z.before>=stop)continue;
   if(z.before<stop)push(z.before,1);
   if(z.at<stop)push(z.at,0);
   if(z.after<=stop)push(z.after,1);
  }
  if(explicitStop<=end&&explicitStop>pos){
   // A user-requested sleep timer deliberately stops sound. Don't invent a
   // chapter fade, but preserve the existing soft stop on its own clock.
   const at=Math.max(pos,stop-.1*rate, pos+rate*pts.at(-1)[0]);
   if(at<stop)push(at,gainAt(zones,at));
   push(stop,0);
  }else if(stop>pos)push(stop,gainAt(zones,stop));
  return pts;
 }
 return {fetchFor,attach,spanHasVirtual,windows,gainAt,plan};
})();
if(typeof module!=='undefined')module.exports=audioVirtualFades;
