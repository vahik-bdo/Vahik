/* UI projections only; never split or mutate the canonical audio queue. */
const audioPremiumRanges=(()=>{
 const cache=new WeakMap();
 const groupData=new WeakMap();
 const chapterRoles=new Set(['chapter','chapter_part','commentary_chapter']);
 function get(d){if(cache.has(d))return cache.get(d);const {work:w,tl}=d;
  const chapters=w.chapters.map(c=>{const e=audioV2Core.chapterEntry(w,tl,c.number);const end=audioV2Core.chapterEnd(w,tl,c.number);return {...e,id:c.chapterId,start:e.position?.globalSec??null,end,exact:!!e.position&&!e.fallbackReason&&end!=null&&end>e.position.globalSec}});
  const units=w.order.map(id=>w.units[id]).filter(u=>u&&!['whole_book','article'].includes(u.role)).map(u=>{const a=audioV2Core.unitEntry(w,tl,u.id),end=audioV2Core.unitEnd(w,tl,u.id);return {u,id:u.id,position:a,start:a?.globalSec??null,end,exact:!!a&&end!=null&&end>a.globalSec}});
  const chapterQueue=chapters.filter(c=>c.position);
  const unitQueue=units.filter(u=>u.position);
  const chapterBoundaries=chapterQueue.filter(c=>!c.fallbackReason&&
    (c.position.access==='anchor'||chapterRoles.has(w.units[c.position.unitId]?.role)))
    .sort((a,b)=>a.start-b.start||a.chapter-b.chapter);
  const r={chapters,units,chapterQueue,unitQueue,chapterBoundaries};
  cache.set(d,r);return r;
 }
 function active(ranges,pos,total){return ranges.filter(r=>r.exact&&pos>=r.start&&(pos<r.end||pos===total&&Math.abs(r.end-total)<1e-5)).sort((a,b)=>b.start-a.start||a.end-b.end)[0]||null}
 function view(d,p,bookScale=false,context=null){
  const r=get(d),time=p.globalSec,total=d.tl.total;
  const selected=r.chapters.find(c=>c.chapter===context?.chapter);
  const bounded=selected?.exact&&time>=selected.start&&(time<selected.end||time===total&&selected.end===total);
  const chapter=bounded||context?.fallback&&selected?selected:active(r.chapters,time,total);
  const unit=active(r.units,time,total);
  const range=bookScale?null:(chapter?.exact?chapter:unit);
  const start=range?.start??0,end=range?.end??total;
  return {chapter,unit,range,start,end,duration:end-start,elapsed:Math.max(0,Math.min(end-start,time-start))};
 }
 function seekWithin(d,view,globalSec){
  const limit=view.end<d.tl.total?Math.max(view.start,view.end-.01):view.end;
  return Math.max(view.start,Math.min(limit,globalSec));
 }
 function chapterProgress(d,p,context){
  const v=view(d,p,false,context);
  return v.chapter?.exact&&v.range===v.chapter?{id:v.chapter.id,offsetSec:v.elapsed,durationSec:v.duration}:null;
 }
 function chapterContext(c){
  return {chapter:c.chapter,fallback:!!c.fallbackReason,entryGlobal:c.start};
 }
 function linkedChapter(d,unit){
  return unit&&d.work.chapters.find(c=>c.links.some(l=>l.unitId===unit.id))?.number;
 }
 function textTarget(d,p,context){
  if(!d||!p)return null;
  const v=view(d,p);
  const unit=d.work.units[context?.unitId]||v.unit?.u;
  const chapter=context?.chapter??v.chapter?.chapter??linkedChapter(d,unit);
  if(chapter==null)return null;
  const row=d.work.chapters.find(c=>c.number===chapter);
  const linkedUnit=row?.links.some(l=>l.unitId===unit?.id)?unit:undefined;
  const entryUnit=row?.links[row.preferredLinkIndex]?.unitId;
  return {chapter,unit:linkedUnit||d.work.units[entryUnit]};
 }
 // Stay in the selected work and its chapter/unit order. Unpublished files
 // cannot be transport targets, but remain untouched in the canonical queue.
 function neighbor(d,queue,index,direction){
  for(let i=index+direction;i>=0&&i<queue.length;i+=direction){
   const item=queue[i];
   if(d.files[item.position.fileId]?.available===true)return item;
  }
  return null;
 }
 function step(d,p,context,direction,v){
  if(!d||!p||direction!==1&&direction!==-1)return null;
  const r=get(d);
  v??=view(d,p);
  const explicitUnit=context?.unitId;
  const chapter=context?.chapter??v.chapter?.chapter??
    (chapterRoles.has(v.unit?.u.role)?linkedChapter(d,v.unit.u):undefined);
  if(!explicitUnit&&chapter!=null){
   const i=r.chapterQueue.findIndex(c=>c.chapter===chapter);
   const next=i<0?null:neighbor(d,r.chapterQueue,i,direction);
   return next?{position:next.position,context:chapterContext(next)}:null;
  }
  const unit=explicitUnit||v.unit?.id;
  if(unit){
   const i=r.unitQueue.findIndex(u=>u.id===unit);
   const next=i<0?null:neighbor(d,r.unitQueue,i,direction);
   return next?{position:next.position,context:{unitId:next.id}}:null;
  }
  // At the beginning of a whole recording, before its first chapter marker.
  const queue=r.chapterQueue.length?r.chapterQueue:r.unitQueue;
  const first=direction===1?neighbor(d,queue,-1,1):null;
  if(first&&p.globalSec<first.start){
   return {position:first.position,context:first.chapter!=null?chapterContext(first):{unitId:first.id}};
  }
  return null;
 }
 function follow(d,from,to,context){
  if(!context||!from||!to||from.globalSec===to.globalSec)return context;
  const r=get(d);
  if(context.unitId){
   const unit=active(r.units,to.globalSec,d.tl.total);
   return unit&&unit.id!==context.unitId?{unitId:unit.id}:context;
  }
  if(context.chapter==null)return context;
  const a=from.globalSec,b=to.globalSec;
  let chapter;
  if(b>a){
   // A fallback can land in an earlier chapter. Keep the selection until
   // playback crosses a confirmed entry for a later chapter.
   chapter=r.chapterBoundaries.findLast(c=>a<c.start&&c.start<=b&&c.chapter>context.chapter);
  }else if(r.chapterBoundaries.some(c=>b<c.start&&c.start<=a)){
   chapter=r.chapterBoundaries.findLast(c=>c.start<=b&&c.chapter<context.chapter);
   if(!chapter&&b<r.chapterBoundaries[0].start)return null;
  }
  return chapter?chapterContext(chapter):context;
 }
 function commentaryScopeLabel(anchors,writtenBlocks){
  const spans=[...new Set(anchors)].filter(v=>Number.isSafeInteger(v)&&v>0).map(start=>{
   const row=writtenBlocks?.[start],end=Array.isArray(row)&&Number.isSafeInteger(row[0])&&row[0]>=start?row[0]:start;
   return [start,end];
  }).sort((a,b)=>a[0]-b[0]);
  const merged=[];
  for(const span of spans){
   const last=merged.at(-1);
   if(last&&span[0]<=last[1]+1)last[1]=Math.max(last[1],span[1]);
   else merged.push(span);
  }
  return merged.map(([start,end])=>start===end?String(start):start+'–'+end).join(', ');
 }
 // Group rows are verified starts, not measured speech end intervals.
 function groupState(d){
  const state=d&&groupData.get(d);
  return state&&state.workId===d.work.id&&state.catalogRevision===d.revisionId?state:null;
 }
 function setGroupCues(d,rows,writtenChapters=null){
  if(!d||d.extra||d.work?.collectionKey!=='theophylact'||!d.revisionId||
     !rows||typeof rows!=='object'||Array.isArray(rows))return false;
  const before=groupState(d),written=writtenChapters??before?.written??null;
  if(before?.rows===rows&&before.written===written)return true;
  groupData.set(d,{workId:d.work.id,catalogRevision:d.revisionId,rows,written,chapters:new Map()});
  return true;
 }
 function hasGroupCues(d){return !!groupState(d)}
 function groupClockIndex(file,sec){
  const matches=[];
  for(const [i,q] of (file?.revision?.timeMap||[]).entries()){
   if(Number.isFinite(q.readyStartSec)&&Number.isFinite(q.readyEndSec)&&
      q.readyStartSec<=sec&&sec<q.readyEndSec)matches.push(i);
  }
  return matches.length===1?matches[0]:-1;
 }
 function groupLinkedSpans(d,descriptor){
  return (descriptor?.links||[]).filter(l=>l.access!=='unavailable')
   .flatMap(l=>d.work.units[l.unitId]?.spans||[]);
 }
 function groupLinkedAt(d,descriptor,file,seconds){
  return groupLinkedSpans(d,descriptor).some(s=>s.fileId===file.id&&s.startSec<=seconds&&
   seconds<(s.endSec??file.revision.durationSec));
 }
 function groupMissingBlock(descriptor,block){
  return (descriptor?.missingRanges||[]).some(r=>Number.isSafeInteger(r.fromVerse)&&
   Number.isSafeInteger(r.toVerse)&&r.fromVerse<=block&&block<=r.toVerse);
 }
 function groupProjection(d,chapter){
  const state=groupState(d);
  if(!state||!Number.isSafeInteger(chapter)||chapter<1)return null;
  if(state.chapters.has(chapter))return state.chapters.get(chapter);
  const rows=state.rows[chapter],descriptor=d.work.chapters.find(c=>c.number===chapter);
  const entry=get(d).chapters.find(c=>c.chapter===chapter);
  if(!rows||typeof rows!=='object'||!descriptor||!entry?.position){
   state.chapters.set(chapter,null);return null;
  }
  const unique=new Map();
  for(const [key,row] of Object.entries(rows)){
   const block=Number(key);
   if(!Number.isSafeInteger(block)||block<1||groupMissingBlock(descriptor,block)||!Array.isArray(row)||row.length!==3)continue;
   const [fileId,seconds,revisionId]=row,file=d.files[fileId];
   if(typeof fileId!=='string'||!Number.isFinite(seconds)||!file?.available||
      !file.publicationApproved||file.revision?.id!==revisionId)continue;
   if(!groupLinkedAt(d,descriptor,file,seconds))continue;
   // An exact file timestamp is not a unique queue position if its range repeats.
   const spans=d.tl.spans.map((s,i)=>({s,i})).filter(({s})=>s.fileId===fileId&&s.startSec<=seconds&&seconds<s.endSec);
   if(spans.length!==1)continue;
   const position=d.tl.global(fileId,seconds,spans[0].i),clock=groupClockIndex(file,seconds);
   if(!position||clock<0||Math.abs(position.localSec-seconds)>1e-6||
      entry.exact&&(position.globalSec<entry.start||position.globalSec>=entry.end))continue;
   const id=JSON.stringify(row);let cue=unique.get(id);
   if(!cue){cue={id,chapter,position,at:position.globalSec,fileId,revisionId,clock,workId:state.workId,catalogRevision:state.catalogRevision,blocks:[]};unique.set(id,cue)}
   cue.blocks.push(block);
  }
  const cues=[...unique.values()].sort((a,b)=>a.at-b.at||a.blocks[0]-b.blocks[0]),byBlock=new Map();
  const written=state.written?.[chapter];
  for(const cue of cues){
   cue.label=commentaryScopeLabel(cue.blocks,written);
   for(const block of cue.blocks)byBlock.set(block,cue);
  }
  const projection={cues,byBlock,verseCues:cues.map(c=>({at:c.at,label:c.label}))};
  state.chapters.set(chapter,projection);return projection;
 }
 function validGroupCue(d,cue){
  if(!cue||cue.workId!==d.work.id||cue.catalogRevision!==d.revisionId)return false;
  const f=d.files[cue.fileId],s=d.tl.spans[cue.position.queueIndex];
  return !!(f?.available&&f.publicationApproved&&f.revision?.id===cue.revisionId&&
    s?.fileId===cue.fileId&&s.startSec<=cue.position.localSec&&cue.position.localSec<s.endSec&&
    groupClockIndex(f,cue.position.localSec)===cue.clock);
 }
 function groupCueAt(d,p,context=null){
  if(!d||!p||!groupState(d))return null;
  const s=d.tl.spans[p.queueIndex],f=d.files[p.fileId];
  if(!s||s.fileId!==p.fileId||!f?.available||!f.publicationApproved||
     !Number.isFinite(p.localSec)||!Number.isFinite(p.globalSec)||
     p.globalSec<s.globalStart||p.globalSec>=s.globalEnd||p.localSec>=s.endSec)return null;
  // tl.at reconstructs localSec with two floating additions/subtractions. At
  // exact starts of long queues this can be 1e-13 below startSec. Reconstruct
  // from the exact half-open global span, with a tiny consistency guard only.
  // Never forgive an end overshoot or move a clock across an unverified gap.
  const local=s.startSec+(p.globalSec-s.globalStart);
  if(local<s.startSec||local>=s.endSec||Math.abs(p.localSec-local)>1e-7)return null;
  // A proven global/file position may use the tiny start underflow correction;
  // actual out-of-span local positions above the strict end remain rejected.
  if(p.localSec<s.startSec&&s.startSec-p.localSec>1e-7)return null;
  const clock=groupClockIndex(f,local);
  if(clock<0)return null;
  const c=view(d,p,false,context).chapter;
  let chapter;
  if(c?.exact&&!c.fallbackReason&&c.start<=p.globalSec&&p.globalSec<c.end){
   const descriptor=d.work.chapters.find(row=>row.number===c.chapter);
   if(!groupLinkedAt(d,descriptor,f,local))return null;
   chapter=c.chapter;
  }else{
   // Some commentary chapters lack a verified chapter end but have exact
   // recorded parts. Permit a verified group START only when exactly one
   // partial chapter owns this explicit file span. Do not widen chapter view,
   // derive a chapter duration, or create labels for missing written ranges.
   if(c?.fallbackReason||context?.fallback)return null;
   const owners=d.work.chapters.filter(row=>row.status!=='missing_audio'&&groupLinkedAt(d,row,f,local));
   if(owners.length!==1||owners[0].status!=='partial')return null;
   const entry=get(d).chapters.find(row=>row.chapter===owners[0].number);
   if(!entry?.position||entry.fallbackReason)return null;
   chapter=owners[0].number;
  }
  const projection=groupProjection(d,chapter);
  if(!projection)return null;
  // Last verified start of this file/queue/clock occurrence; no lookahead,
  // synthetic speech ending or inferred chapter duration for a partial part.
  const cue=projection.cues.findLast(cue=>cue.fileId===p.fileId&&cue.position.queueIndex===p.queueIndex&&
   cue.clock===clock&&cue.at<=p.globalSec);
  return validGroupCue(d,cue)?cue:null;
 }
 return {get,view,textTarget,step,follow,seekWithin,chapterProgress,setGroupCues,hasGroupCues,groupProjection,validGroupCue,groupCueAt};
})();
if(typeof module==='object'&&module.exports)module.exports=audioPremiumRanges;
