/* UI projections only; never split or mutate the canonical audio queue. */
const audioPremiumRanges=(()=>{
 const cache=new WeakMap();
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
 return {get,view,textTarget,step,follow,seekWithin,chapterProgress};
})();
if(typeof module==='object'&&module.exports)module.exports=audioPremiumRanges;
