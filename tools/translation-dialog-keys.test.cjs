const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(process.env.VAHE_SOURCE||path.join(__dirname,'..')),base=path.resolve(process.env.VAHE_DATA_ROOT||root);
const guide=process.env.VAHE_BASELINE==='1'?require('child_process').execFileSync('git',['show','HEAD:js/translation-info.js'],{cwd:base,encoding:'utf8'}):fs.readFileSync(path.join(root,'js/translation-info.js'),'utf8');
const reader=fs.readFileSync(path.join(base,'js/reader.js'),'utf8');const start=reader.indexOf(" document.addEventListener('keydown',e=>{\n  if(e.defaultPrevented||e.isComposing"),end=reader.indexOf('\n}',start);
const keys=reader.slice(start,end);
function fx(){
 let modal=null,search=false,chapter=3;const handlers={capture:[],bubble:[]},classes=new Set(),actions=[],doc={documentElement:{lang:'ru',classList:{add:v=>classes.add(v),remove:v=>classes.delete(v)}},body:{appendChild:e=>{modal=e}},createElement:()=>({addEventListener(){},querySelector:()=>x,remove:()=>{modal=null}}),
  addEventListener:(type,f,c)=>{if(type==='keydown')handlers[c?'capture':'bubble'].push(f)},removeEventListener:(type,f,c)=>{if(type==='keydown')handlers[c?'capture':'bubble']=handlers[c?'capture':'bubble'].filter(g=>g!==f)},querySelector:()=>null,};
 const mk=name=>({name,isConnected:true,focus(){doc.activeElement=this},closest:()=>null,matches:()=>false});const x=mk('close'),trigger=mk('trigger'),elsewhere=mk('outside');trigger.focus();
 const st={document:doc,window:{},q:()=>null,openSearch(){search=true;actions.push('search')},stepChapter(d){chapter+=d;actions.push('chapter');return true},console};
 const ctx=vm.createContext(st);vm.runInContext(keys,ctx);vm.runInContext(guide,ctx);
 function press(key,mods={}){
  const e={key,preventDefault(){this.defaultPrevented=true},stopPropagation(){this.stopped=true},composedPath:()=>[doc.activeElement],target:doc.activeElement,...mods};
  for(const f of [...handlers.capture])f(e);
  if(!e.stopped)for(const f of [...handlers.bubble])f(e);
  if(key==='Tab'&&!e.defaultPrevented)elsewhere.focus();return e;
 }
 return {open:()=>st.window.TrInfo.open('cass'),press,actions,status:()=>[!!modal,search,chapter,doc.activeElement.name]};
}
test('guide keeps forward and reverse tab inside its one focus stop',()=>{
 const f=fx();f.open();for(const shiftKey of [false,true,false]){f.press('Tab',{shiftKey});assert.deepEqual(f.status(),[true,false,3,'close']);}
});
test('both Find shortcuts retain browser default while avoiding a second internal search',()=>{
 for(const key of ['ctrlKey','metaKey']){const f=fx();f.open();const e=f.press('f',{[key]:true});assert.deepEqual(f.status(),[true,false,3,'close']);assert.ok(!e.defaultPrevented);}
});
test('reader navigation keys cannot silently change a chapter under the guide',()=>{
 for(const mod of ['altKey','metaKey'])for(const key of ['ArrowLeft','ArrowRight']){const f=fx();f.open();f.press(key,{[mod]:true});assert.deepEqual(f.status(),[true,false,3,'close']);}
});
test('one Escape closes guide, restores opener; reader shortcuts then work normally',()=>{
 const f=fx();f.open();f.press('Escape');assert.deepEqual(f.status(),[false,false,3,'trigger']);f.press('ArrowLeft',{altKey:true});f.press('f',{ctrlKey:true});assert.deepEqual(f.actions,['chapter','search']);
});
test('guide leaves plain reading keys and composition untouched',()=>{
 const f=fx();f.open();for(const key of ['PageDown','ArrowDown','Home','End',' ']){const e=f.press(key);assert.ok(!e.stopped&&!e.defaultPrevented);}
 f.press('Escape',{isComposing:true});assert.deepEqual(f.status(),[true,false,3,'close']);
});
