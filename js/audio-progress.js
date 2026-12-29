/* Work positions, standalone extras, recent listening and navigation checkpoints. */
const audioProgress=(()=>{
 const key='vahe-listening-v2',legacyKey='vahe-listening-v1';
 let storageOK=true,canWrite=true,lastRaw,data,existing;
 function read(k){try{return JSON.parse(localStorage.getItem(k))||null}catch{return null}}
 // A storage event can arrive after pagehide. Rebase each synchronous edit
 // on the latest persisted snapshot, including the shared clear generation.
 function refresh(){
  let saved;
  try{
   const raw=localStorage.getItem(key)??null;
   canWrite=true;
   if(data&&lastRaw===raw)return data;
   saved=JSON.parse(raw);
   lastRaw=raw;
  }catch{
   storageOK=canWrite=false;
   if(data)return data;
  }
  existing=saved?.version===2&&saved.works&&Array.isArray(saved.history);
  data=existing?saved:{version:2,works:{},history:[],last:null,legacy:null};
  data.settings??={rate:1,volume:1};
  data.extras??={};
  data.historyVersion??=0;
  // Seed the new history once from the list earlier previews displayed.
  if(!Array.isArray(data.recent)){
   data.recent=Object.values(data.works).filter(s=>s?.workId&&Number.isFinite(s.at))
    .sort((a,b)=>b.at-a.at).slice(0,100);
  }
  return data;
 }
 refresh();

 function write(){
  if(!canWrite)return;
  try{const raw=JSON.stringify(data);localStorage.setItem(key,raw);lastRaw=raw;storageOK=true}catch{storageOK=false}
 }
 function location(d){refresh();return d.extraUnitId?data.extras[d.extraUnitId]:data.works[d.work.id]}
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
  refresh();
  if(d.extraUnitId)data.extras[d.extraUnitId]=savedEntry;
  else{data.works[d.work.id]=savedEntry;data.last=d.work.id}
  const recent=data.recent.findIndex(x=>sameListening(x,savedEntry));
  if(recent>=0)data.recent[recent]={...savedEntry,at:data.recent[recent].at};
  write();
 }
 function remember(d,p,version,extra){
  const savedEntry=entry(d,p,extra);
  if(!savedEntry||version!==refresh().historyVersion)return;
  data.recent=[savedEntry,...data.recent.filter(x=>!sameListening(x,savedEntry))].slice(0,100);
  write();
 }
 function checkpoint(d,p,extra){
  const savedEntry=entry(d,p,extra);
  if(!savedEntry)return;
  refresh();
  data.history.unshift(savedEntry);data.history=data.history.slice(0,100);write();
 }
 // Old Synodal whole-book clocks are immutable and explicitly pinned in the new work.
 function resolveBookClock(d,s){
  const old=d.bookClockPredecessors?.[s.fileId];
  if(!old||d.extra||d.work?.collectionKey!=='synodal')return null;
  const unknown={unknown:true,fileId:s.fileId},isFinite=Number.isFinite;
  if(!isFinite(s.position)||s.position<0)return unknown;
  let source=null;
  const sameRevision=s.revisionId?s.revisionId===old.revisionId&&(!s.hash||s.hash===old.sha256):s.hash===old.sha256;
  if(sameRevision){
   if(!isFinite(old.durationSec)||s.position>old.durationSec)return unknown;
   const spans=old.timeMap.filter(q=>q.readyStartSec<=s.position&&s.position<q.readyEndSec);
   if(spans.length!==1)return unknown;source=s.position+spans[0].sourceMinusReadySec;
  }else if(!s.revisionId&&s.hash&&s.hash===old.sourceSha256){
   if(!isFinite(old.sourceDurationSec)||s.position>=old.sourceDurationSec)return unknown;
   source=s.position;
  }
  if(!isFinite(source))return unknown;
  const candidates=[];
  for(const f of Object.values(d.files)){
   if(!f.available||!f.publicationApproved||f.revision.sourceSha256!==old.sourceSha256)continue;
   for(const q of f.revision.timeMap||[]){
    if(source<q.sourceStartSec||source>=q.sourceEndSec)continue;
    const local=source-q.sourceMinusReadySec;
    if(!isFinite(local)||local<q.readyStartSec-1e-7||local>=q.readyEndSec)continue;
    const x=d.tl.global(f.id,local);
    if(x&&Math.abs(x.localSec-local)<1e-6)candidates.push(x);
   }
  }
  // Removed music, inserted silence, unmapped or duplicate/mismatched clocks are not guessed.
  return candidates.length===1?candidates[0]:unknown;
 }
 function resolve(d,s=location(d)){
  if(!s)return null;
  const previousBook=resolveBookClock(d,s);
  if(previousBook)return previousBook;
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
  if(refresh().legacy)return data.legacy;
  const s=read(legacyKey);
  if(!s?.id)return null;
  const ids=await audioCatalogV2.legacy(s.id);
  if(!ids?.workId)return null;
  const work=await audioCatalogV2.get(ids.workId);
  const detail=ids.unitId?audioCatalogV2.extraDetail(work,ids.unitId):work;
  const input={...s,fileId:ids.fileId};
  const p=detail&&(ids.unitId?legacyExtraPosition(detail,input):resolve(detail,input));
  if(refresh().legacy)return data.legacy;
  data.legacy={...ids,unknown:!p||!!p.unknown};
  if(!existing){
   if([.75,1,1.25,1.5,1.75,2].includes(s.rate))data.settings.rate=s.rate;
   if(Number.isFinite(s.volume))data.settings.volume=Math.max(0,Math.min(1,s.volume));
  }
  write();
  if(p&&!p.unknown&&!location(detail))record(detail,p);
  return data.legacy;
 }
 function clearHistory(){refresh();data.historyVersion++;data.history=[];data.recent=[];write()}
 return {record,remember,checkpoint,resolve,migrateLegacy,get:refresh,
  historyVersion:()=>refresh().historyVersion,settings:s=>{Object.assign(refresh().settings,s);write()},
  popHistory:()=>{refresh().history.shift();write()},clearHistory,storageOK:()=>storageOK};
})();
