/* vahe.app — pure v2 navigation core. No media, network, DOM or storage side effects. */
const audioV2Core = (() => {
  'use strict';
  const require = (ok, msg) => { if (!ok) throw new Error(msg); };
  const finite = n => typeof n === 'number' && Number.isFinite(n);
  const eps = .0001;
  function timeline(work, files) {
    let total = 0;
    const spans = (work.queue || []).map(s => {
      const file = files[s.fileId];
      require(file, 'Missing file: '+s.fileId);
      const duration = file.revision.durationSec;
      const start = s.startSec, end = s.endSec ?? duration;
      require(finite(start) && finite(end) && finite(duration) && start >= 0 && end > start && end <= duration + eps, 'Invalid queue span');
      const span = {fileId:s.fileId, startSec:start, endSec:end, globalStart:total, globalEnd:total+end-start};
      total = span.globalEnd;
      return span;
    });
    function at(position) {
      if (!spans.length || !finite(position)) return null;
      const time = Math.max(0, Math.min(total, position));
      let lo=0, hi=spans.length-1;
      while(lo<hi) { const mid=(lo+hi)>>1; if(time >= spans[mid].globalEnd) lo=mid+1; else hi=mid; }
      const s=spans[lo];
      return {fileId:s.fileId, localSec: Math.min(s.endSec,s.startSec+time-s.globalStart), globalSec:time, queueIndex:lo};
    }
    function global(fileId, localSec, preferIndex) {
      if (!finite(localSec)) return null;
      const matches = spans.map((s,i)=>({s,i})).filter(({s})=>s.fileId===fileId && localSec>=s.startSec-eps && localSec<=s.endSec+eps);
      if (!matches.length) return null;
      const {s,i} = matches.find(x=>x.i===preferIndex) || matches.find(x=>localSec<x.s.endSec-eps) || matches[0];
      return {fileId,localSec:Math.min(s.endSec,Math.max(s.startSec,localSec)),globalSec:s.globalStart+Math.min(s.endSec-s.startSec,Math.max(0,localSec-s.startSec)),queueIndex:i};
    }
    return {spans,total,at,global,jump:(position,delta)=>finite(delta)?at(position+delta):null};
  }
  function unitEntry(work, tl, id, visited=new Set()) {
    if (!id || visited.has(id)) return null;
    visited.add(id);
    const u=work.units[id];
    if(!u || u.status!=='available') return null;
    const a=work.anchors[u.anchorId];
    if(a?.status==='confirmed') {const p=tl.global(a.fileId,a.readySec);if(p)return {...p,access:'anchor',unitId:id};}
    const s=u.spans?.[0];
    if(s) {const p=tl.global(s.fileId,s.startSec);return p?{...p,access:'unit_start',unitId:id}:null;}
    return u.parentUnitId?unitEntry(work,tl,u.parentUnitId,visited):null;
  }
  function chapterEntry(work,tl,number) {
    const c=work.chapters.find(x=>x.number===number);
    if(!c || c.status==='missing_audio') return {status:c?.status||'missing_audio',position:null,chapter:number};
    const link=c.links[c.preferredLinkIndex];
    let position=null;
    if(link?.access==='anchor') {
      const a=work.anchors[link.anchorId];
      if(a?.status==='confirmed') {const p=tl.global(a.fileId,a.readySec);if(p)position={...p,access:'anchor',unitId:link.unitId};}
    }
    if(!position && link && link.access!=='unavailable') {
      const p=unitEntry(work,tl,link.unitId);
      if(p)position={...p,access:'unit_start',unitId:link.unitId};
    }
    return {status:c.status,chapter:number,position,confidence:link?.confidence??null,missingRanges:c.missingRanges||[],fallbackReason:link?.fallbackReason??null};
  }
  function chapterEnd(work,tl,number) {
    // Never treat an unverified next chapter entry as a precise stop.
    const c=work.chapters.find(x=>x.number===number);
    const next=work.chapters.find(x=>x.number===number+1);
    if(!c || c.status!=='available')return null;
    if(!next) return number===Math.max(...work.chapters.map(x=>x.number))?tl.total:null;
    const a=chapterEntry(work,tl,number), b=chapterEntry(work,tl,number+1);
    if(!a.position||!b.position||b.status==='missing_audio'||b.position.globalSec<=a.position.globalSec) return null;
    if(b.position.access==='anchor')return b.position.globalSec;
    // Distinct full units in chapter-part/chapter editions have a known boundary.
    const u=work.units[b.position.unitId];
    return ['chapter','chapter_part','commentary_chapter'].includes(u?.role) && !b.fallbackReason?b.position.globalSec:null;
  }
  function unitEnd(work,tl,id) {
    const u=work.units[id]; if(!u||u.status!=='available'||!u.spans?.length)return null;
    const s=u.spans.at(-1), q=tl.spans.filter(x=>x.fileId===s.fileId && s.startSec>=x.startSec-eps && s.startSec<x.endSec);
    if(q.length!==1)return null;
    return tl.global(s.fileId,s.endSec??q[0].endSec)?.globalSec??null;
  }
  function migrate(file,saved) {
    const current=file.revision;
    if(!finite(saved.position)||saved.position<0)return {status:'clock_unverified',fileId:file.id,position:null};
    const revisions=[current,...(file.previousRevisions||[])];
    const oldById=saved.revisionId?revisions.find(r=>saved.revisionId===r.id):null;
    const oldByHash=saved.hash?revisions.find(r=>saved.hash===r.sha256):null;
    if(saved.revisionId&&(!oldById||(saved.hash&&saved.hash!==oldById.sha256)))return {status:'clock_unverified',fileId:file.id,position:null};
    const old=oldById||oldByHash;
    const sourceMatch=saved.hash && saved.hash===current.sourceSha256;
    if(!old && !sourceMatch)return {status:'clock_unverified',fileId:file.id,position:null};
    if(old?.id===current.id)return {status:'exact',fileId:file.id,position:Math.min(saved.position,current.durationSec)};
    if(old && old.sourceSha256!==current.sourceSha256)return {status:'source_changed',fileId:file.id,position:null};
    let source=saved.position;
    if(old) {
      const p=Math.min(saved.position,old.durationSec);
      const s=old.timeMap.find((x,i)=>p>=x.readyStartSec-eps&&(p<x.readyEndSec || i===old.timeMap.length-1&&p<=x.readyEndSec+eps));
      if(!s)return {status:'clock_unverified',fileId:file.id,position:null};
      source=p+s.sourceMinusReadySec;
    }
    for(const s of current.timeMap) {
      if(source<s.sourceStartSec)return {status:'removed_interval',fileId:file.id,position:s.readyStartSec};
      if(source<s.sourceEndSec)return {status:'mapped',fileId:file.id,position:Math.max(s.readyStartSec,Math.min(s.readyEndSec,source-s.sourceMinusReadySec))};
    }
    return {status:'end',fileId:file.id,position:current.durationSec};
  }
  function publicURL(file,rights,origin) {
    // Planned keys and unknown object bytes MUST NOT become playable public URLs.
    if(!rights?.publicationApproved || file.distribution?.observationStatus!=='observed')return null;
    const key=file.distribution.plannedKey;
    if(typeof key!=='string'||!key.split('/').every(p=>p && p!=='.'&&p!=='..'&&!/[\\:\x00-\x1f]/.test(p)))return null;
    const obj=file.distribution.observedObjects?.find(o=>o.key===key&&o.sha256===file.revision.sha256);
    if(!obj)return null;
    const base=new URL(origin);if(base.protocol!=='https:'||base.username||base.password)return null;
    return new URL('/'+key.split('/').map(encodeURIComponent).join('/'),base.origin).href;
  }
  return {timeline,unitEntry,chapterEntry,chapterEnd,unitEnd,migrate,publicURL};
})();
if(typeof module==='object' && module.exports)module.exports=audioV2Core;
