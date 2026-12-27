const audioCatalogV2=(()=>{

 const base=new URL('audio-v2/',document.baseURI),cache=new Map();let indexPromise,legacyPromise,groupPromise;
 async function read(file){
  const r=await fetch(new URL(file,base),{cache:'no-cache',credentials:'same-origin',redirect:'error',signal:AbortSignal.timeout(15000)});
  if(!r.ok)throw Error('catalog '+r.status);
  return r.json()
 }
 async function fetchJSON(path){
  if(path==='index')return read('manifest.json');
  if(path.startsWith('legacy/')){
   const map=await (legacyPromise??=read('legacy.json').catch(e=>{legacyPromise=null;throw e}));
   const id=decodeURIComponent(path.slice(7));return Object.hasOwn(map,id)?map[id]:null;
  }
  if(!/^work\/[0-9a-f-]{36}$/.test(path))throw Error('unknown work');
  return read('works/'+path.slice(5)+'.json')
 }
  function index(){return indexPromise||(indexPromise=fetchJSON('index').then(i=>{if(i.schemaVersion!==2||!i.revisionId||!Array.isArray(i.works))throw Error('schema');return i}).catch(e=>{indexPromise=null;throw e}))}
 const mediaOrigin='https://audio.vahe.app';
 function mediaURL(key,revision){
  if(typeof key!=='string'||!/[.](opus|mp3|webm)$/i.test(key))throw Error('media key');
  // WebM is opt-in per published object. Never infer it from an Ogg key.
  if(/[.]webm$/i.test(key)&&(revision?.container!=='webm'||revision.codec!=='opus'||
     !/^audio\/webm\s*;\s*codecs=(?:opus|"opus")$/i.test(revision.mimeType)))throw Error('media revision');
  const parts=key.split('/');
  if(parts.some(part=>!part||part==='.'||part==='..'||part.includes(String.fromCharCode(92))))throw Error('media key');
  return new URL('/'+parts.map(encodeURIComponent).join('/'),mediaOrigin).href;
 }
 async function get(id){
  const i=await index();
  if(!i.works.some(w=>w.id===id))throw Error('unknown work');
  if(!cache.has(id))cache.set(id,Promise.all([fetchJSON('work/'+encodeURIComponent(id)),typeof audioVirtualFades!=='undefined'?audioVirtualFades.fetchFor(id):null]).then(([d,fades])=>{
   if(d.revisionId!==i.revisionId||d.work.id!==id)throw Error('revision');
   if(fades)audioVirtualFades.attach(d,fades);
   for(const [id,f] of Object.entries(d.files)){
    if(f.id!==id||f.url!==null)throw Error('media URL');
    f.available=f.available===true&&f.publicationApproved===true;
    if(f.available){
     const url=new URL(mediaURL(f.objectKey,f.revision));
     if(f.cacheVersion)url.searchParams.set('rev',f.cacheVersion);
     f.url=url.href;
    }
   }
   return {...d,tl:audioV2Core.timeline(d.work,d.files)};
  }).catch(e=>{cache.delete(id);throw e}));
  return cache.get(id);
 }
 async function find(collection,book){const i=await index();return i.works.find(w=>w.collectionKey===collection&&w.bookKey===(i.aliases[book]||book))}
 function unitNumber(u){return u.number??u.evidence?.number??null}
 function unitFor(w,n){return w.order.map(id=>w.units[id]).find(u=>['homily','introductory_homily','commentary_chapter'].includes(u.role)&&unitNumber(u)===n)}
 function extraDetail(detail,unitId){
  const unit=detail.work.units[unitId];
  if(unit?.status!=='available'||!unit.spans?.length||detail.work.order.includes(unitId))return null;
  const work={...detail.work,queue:unit.spans,order:[unitId],chapters:[]};
  return {...detail,extra:true,extraUnitId:unitId,work,tl:audioV2Core.timeline(work,detail.files)};
 }
 function groups(){
  return groupPromise??=read('theophylact-groups.json').catch(error=>{groupPromise=null;throw error});
 }
 return {index,get,find,unitNumber,unitFor,extraDetail,groups,legacy:id=>fetchJSON('legacy/'+encodeURIComponent(id))};
})();
