'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict'),{test}=require('node:test'),{execFileSync}=require('node:child_process');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),e={};e.window=e;vm.runInNewContext(read('js/atlas-data.js'),e);for(const f of fs.readdirSync(path.join(root,'data/syn')))vm.runInNewContext(read('data/syn/'+f),e);
const A=e.__VAHE_ATLAS,s=read('js/atlas.js'),ctx={};vm.runInNewContext(s.slice(s.indexOf('const reviewed40='),s.indexOf('// Archaeological context for'))+s.slice(s.indexOf('const terrainRegions='),s.indexOf('// Only the wider central region'))+';this.newMap=reviewed40Map;this.base=narrativeMap;this.terr=terrainRegion;this.rows=reviewed40',ctx);
const input=read('tools/atlas/gap40-review.tsv').trim().split('\n').slice(1).map(line=>line.split('\t'));
const verse=k=>{const [b,c,v]=k.split('.');return e.NTDATA.syn[b][c][v].replace(/<[^>]+>/g,'')};
test('all 40 decisions belong to the old unresolved 359; evidence quotes match actual Synodal verses',()=>{
 const old=execFileSync(process.execPath,[path.join(__dirname,'atlas-gap-inventory.cjs')],{encoding:'utf8'}).split('\n').map(x=>x.split('\t')).filter(x=>x[2]?.startsWith('нет установленной привязки:')).map(x=>x[0]);assert.equal(old.length,359);assert.equal(input.length,40);assert.equal(new Set(input.map(x=>x[0])).size,40);
 for(const [k,d,vs,words,reason]of input){assert.ok(old.includes(k),k);assert.ok(reason.length>20);const present=!!ctx.rows[k];assert.equal(present,d==='add',k);const t=vs.split(',').map(v=>verse(k+'.'+v)).join(' ');for(const w of words.split('|'))assert.ok(t.includes(w),k+' '+w);}
 for(const [k,w]of Object.entries({'mk.9.33':'Капернаум','mk.9.36':'взяв дитя','mt.17.24':'Капернаум','mt.19.1':'из Галилеи','tob.11.15':'воротам Ниневии','3ezra.3.1':'в Вавилоне','num.11.35':'остановился в Асирофе','num.13.1':'двинулся из Асирофа','ezek.1.3':'при реке Ховаре','dan.10.4':'реки Тигра','ex.24.16':'гору Синай','ex.26.30':'на горе'}))assert.ok(verse(k).includes(w),k);
});
test('949/1361 in Synodal; only one proposed Galilee pin, two existing city pins, six without coordinates',()=>{
 let n=0,oldCount=0,delta=0;let totals=[0,0,0];const located=[],rough=[];
 for(const [b,chs]of Object.entries(e.NTDATA.syn))for(const c of Object.keys(chs)){n++;const k=b+'.'+c,old=A.maps[k]||ctx.base(A.maps,b,+c,'syn'),fresh=ctx.newMap(A.maps,b,+c,'syn'),g=old||fresh;if(old)oldCount++;
  if(fresh){assert.ok(!old);delta++;assert.equal(ctx.newMap(A.maps,b,+c,'rbo'),undefined);const m=g.marks[0];assert(verse(m.ref));if(m.xy){const [from,id]=ctx.rows[k],d=A.maps[from].marks.find(x=>x.id===id);assert.equal(m.xy,d.xy);assert.equal(m.kind,d.kind);assert.equal(m.url,d.url||d.geoSource.url);located.push(k);if(m.kind==='V')rough.push(k)}else assert(g.unplaced)}
  if(g)totals[ctx.terr(g)?0:g.marks.some(m=>m.xy)?1:2]++;
 }
 assert.equal(n,1361);assert.equal(oldCount,940);assert.equal(delta,9);assert.deepEqual(totals,[405,164,380]);assert.deepEqual(located.sort(),['3ezra.4','mt.18','tob.12']);assert.deepEqual(rough,['mt.18']);
});
