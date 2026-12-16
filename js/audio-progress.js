/* Work positions, standalone extras, recent listening and navigation checkpoints. */
const audioProgress=(()=>{
 const key='vahe-listening-v2',legacyKey='vahe-listening-v1';
 let storageOK=true,historyVersion=0;
 function read(k){try{return JSON.parse(localStorage.getItem(k))||null}catch{return null}}
 const saved=read(key);
 const existing=saved?.version===2&&saved.works&&Array.isArray(saved.history);
 const data=existing?saved:{version:2,works:{},history:[],settings:{rate:1,volume:1},last:null,legacy:null};
 data.extras??={};
 // Seed the new history once from the list earlier previews displayed.
 if(!Array.isArray(data.recent)){
  data.recent=Object.values(data.works).filter(s=>s?.workId&&Number.isFinite(s.at))
   .sort((a,b)=>b.at-a.at).slice(0,100);
 }

 function write(){try{localStorage.setItem(key,JSON.stringify(data))}catch{storageOK=false}}
 function location(d){return d.extraUnitId?data.extras[d.extraUnitId]:data.works[d.work.id]}
 function entry(d,p,extra={}){
  const f=d?.files[p?.fileId];
  if(!f||!Number.isFinite(p.localSec))return null;
  return {workId:d.work.id,fileId:f.id,revisionId:f.revision.id,hash:f.revision.sha256,
   position:p.localSec,globalSec:p.globalSec,at:Date.now(),
   ...(d.extraUnitId?{unitId:d.extraUnitId,title:d.work.units[d.extraUnitId].title||f.title}:{}),...extra};
 }
 function sameListening(a,b){return a.workId===b.workId&&a.unitId===b.unitId}
 function record(d,p,extra={}){
  const savedEntry=entry(d,p,extra);
  if(!savedEntry)return;
  if(d.extraUnitId)data.extras[d.extraUnitId]=savedEntry;
  else{data.works[d.work.id]=savedEntry;data.last=d.work.id}
  const recent=data.recent.findIndex(x=>sameListening(x,savedEntry));
  if(recent>=0)data.recent[recent]={...savedEntry,at:data.recent[recent].at};
  write();
 }
 function remember(d,p,version,extra){
  const savedEntry=entry(d,p,extra);
  if(!savedEntry||version!==historyVersion)return;
  data.recent=[savedEntry,...data.recent.filter(x=>!sameListening(x,savedEntry))].slice(0,100);
  write();
 }
 function checkpoint(d,p,extra){
  const savedEntry=entry(d,p,extra);
  if(!savedEntry)return;
  data.history.unshift(savedEntry);data.history=data.history.slice(0,100);write();
 }
 function resolve(d,s=location(d)){
  if(!s)return null;
  const file=d.files[s.fileId];
  if(file){
   const m=audioV2Core.migrate(file,s);
   if(m.position!==null){
    const p=d.tl.global(s.fileId,m.position);
    if(p)return p;
    // A verified resume point may now be inside a skipped intro.
    if(d.work?.collectionKey==='theophylact'&&!d.extra){
     const first=d.tl.spans.find(span=>span.fileId===s.fileId);
     if(first&&m.position>=0&&m.position<first.startSec)return d.tl.at(first.globalStart);
    }
   }
  }
  // A future edition can explicitly authorize chapter-clock migration from replaced files.
  if(!d.extra&&s.chapterPosition){
   const saved=s.chapterPosition;
   const predecessors=d.chapterClockPredecessors?.[saved.id];
   if(!predecessors?.some(r=>r.fileId===s.fileId&&r.revisionId===s.revisionId))return {unknown:true,fileId:s.fileId};
   const chapter=d.work.chapters.find(c=>c.chapterId===saved.id);
   const entry=chapter&&audioV2Core.chapterEntry(d.work,d.tl,chapter.number);
   const end=chapter&&audioV2Core.chapterEnd(d.work,d.tl,chapter.number);
   if(entry?.position&&!entry.fallbackReason&&Number.isFinite(end)&&Number.isFinite(saved.offsetSec)&&
      Number.isFinite(saved.durationSec)&&saved.offsetSec>=0&&saved.offsetSec<end-entry.position.globalSec&&
      Math.abs(end-entry.position.globalSec-saved.durationSec)<.1){
    return d.tl.at(entry.position.globalSec+saved.offsetSec);
   }
  }
  return file||s.chapterPosition?{unknown:true,fileId:s.fileId}:null;
 }
 function legacyExtraPosition(d,s){
  const f=d.files[s.fileId];
  if(!f||!Number.isFinite(s.position)||s.position<0)return null;
  const revision=[f.revision,...(f.previousRevisions||[])].find(r=>
   s.revisionId?r.id===s.revisionId:!!s.hash&&r.sha256===s.hash);
  const duration=revision?.durationSec??(!s.revisionId&&s.hash&&s.hash===f.revision.sourceSha256?f.sourceDurationSec:null);
  if(!Number.isFinite(duration)||s.position>duration)return null;
  const result=audioV2Core.migrate(f,s);
  if(!['exact','mapped'].includes(result.status))return null;
  return d.tl.global(s.fileId,result.position);
 }
 async function migrateLegacy(){
  if(data.legacy)return data.legacy;
  const s=read(legacyKey);
  if(!s?.id)return null;
  const ids=await audioCatalogV2.legacy(s.id);
  if(!ids?.workId)return null;
  const work=await audioCatalogV2.get(ids.workId);
  const detail=ids.unitId?audioCatalogV2.extraDetail(work,ids.unitId):work;
  const input={...s,fileId:ids.fileId};
  const p=detail&&(ids.unitId?legacyExtraPosition(detail,input):resolve(detail,input));
  data.legacy={...ids,unknown:!p||!!p.unknown};
  if(p&&!p.unknown&&!location(detail))record(detail,p);
  if(!existing){
   if([.75,1,1.25,1.5,1.75,2].includes(s.rate))data.settings.rate=s.rate;
   if(Number.isFinite(s.volume))data.settings.volume=Math.max(0,Math.min(1,s.volume));
  }
  write();return data.legacy;
 }
 function clearHistory(){historyVersion++;data.history=[];data.recent=[];write()}
 return {record,remember,checkpoint,resolve,migrateLegacy,get:()=>data,
  historyVersion:()=>historyVersion,settings:s=>{Object.assign(data.settings,s);write()},
  popHistory:()=>{data.history.shift();write()},clearHistory,storageOK:()=>storageOK};
})();
