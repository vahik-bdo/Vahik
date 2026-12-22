'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict'),{test}=require('node:test'),{execFileSync}=require('node:child_process');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),e={};e.window=e;vm.runInNewContext(read('js/atlas-data.js'),e);for(const f of fs.readdirSync(path.join(root,'data/syn')))vm.runInNewContext(read('data/syn/'+f),e);
const A=e.__VAHE_ATLAS,s=read('js/atlas.js'),ctx={};vm.runInNewContext(s.slice(s.indexOf('const geo55='),s.indexOf('// Archaeological context for'))+s.slice(s.indexOf('const terrainRegions='),s.indexOf('// Only the wider central region'))+';this.now=reviewed55Map;this.prev=reviewed40Map;this.base=narrativeMap;this.terr=terrainRegion;this.rows=notes55;this.geo=geo55',ctx);
const rows=read('tools/atlas/gap55-review.tsv').trim().split('\n').slice(1).map(l=>l.split('\t')),old40=read('tools/atlas/gap40-review.tsv').trim().split('\n').slice(1).map(l=>l.split('\t')[0]);
const verse=k=>{const [b,c,v]=k.split('.');return e.NTDATA.syn[b][c][v].replace(/<[^>]+>/g,'')};
test('55 unique decisions come from the 319 unreviewed, not any prior manual decision; textual anchor and corroboration exist',()=>{
 const prior=execFileSync(process.execPath,[path.join(__dirname,'atlas-gap-inventory.cjs')],{encoding:'utf8'}).split('\n').map(x=>x.split('\t')).filter(x=>x[2]?.startsWith('нет установленной привязки:')&&!old40.includes(x[0])).map(x=>x[0]);assert.equal(prior.length,319);assert.equal(rows.length,55);assert.equal(new Set(rows.map(x=>x[0])).size,55);for(const [k,decision,v,match,note]of rows){assert.ok(prior.includes(k),k);assert.equal(!!ctx.rows[k],decision==='add',k);assert.ok(note.length>20);assert.ok(verse(k+'.'+v).includes(match),k)}
 for(const [k,w]of Object.entries({'josh.20.7':'И отделили Кедес','josh.20.8':'за Иорданом','ezra.5.2':'в Иерусалиме','2chr.3.1':'Соломон строить дом Господень в Иерусалиме','joel.2.1':'на Сионе','joel.2.32':'в Иерусалиме','1sam.16.4':'пришел он в Вифлеем','1sam.16.13':'помазал его','1sam.17.2':'долине дуба','1sam.17.23':'Голиаф','1sam.21.10':'к Анхусу, царю Гефскому','1sam.21.13':'притворился безумным','rev.21.2':'Иерусалим, новый','ex.7.20':'вода в реке превратилась в кровь','ex.17.6':'на скале в Хориве','ex.10.21':'тьма на земле Египетской','lev.7.38':'в пустыне Синайской','num.1.1':'в пустыне Синайской, в скинии собрания'}))assert.ok(verse(k).includes(w),k);
});
test('960/1361: existing 949 unaffected; every displayed coordinate matches a pre-existing reliable pin; six region/vision entries stay text',()=>{
 let n=0,oldN=0,delta=0,cards=0,pins=0;const totals=[0,0,0];const get=(k,id)=>A.maps[k].marks.find(m=>m.id===id);
 const ref={jer:'2chr.3',beth:'1sam.17',shechem:'josh.20',hebron:'josh.20',kedesh:'josh.20',elah:'1sam.17',gath:'ps.55'};
 for(const [key,[label,id,xy]]of Object.entries(ctx.geo)){const m=get(ref[key],id);assert(m);assert.equal(JSON.stringify(xy),JSON.stringify(m.xy));if(xy)assert.equal(m.kind,'P');}
 for(const [b,cs]of Object.entries(e.NTDATA.syn))for(const c of Object.keys(cs)){n++;const k=b+'.'+c,old=A.maps[k]||ctx.base(A.maps,b,+c,'syn')||ctx.prev(A.maps,b,+c,'syn'),fresh=ctx.now(b,+c,'syn'),g=old||fresh;if(old)oldN++;if(fresh){
  assert(!old,k);delta++;assert.equal(ctx.now(b,+c,'rbo'),undefined);assert.equal(fresh.context,'linked-text');for(const m of fresh.marks){cards++;assert(verse(m.ref));if(m.xy){pins++;assert.equal(m.kind,'P');}else assert.ok(m.kind!=='P')}
 }if(g)totals[ctx.terr(g)?0:g.marks.some(m=>m.xy)?1:2]++;}
 assert.equal(n,1361);assert.equal(oldN,949);assert.equal(delta,11);assert.equal(cards,14);assert.equal(pins,6);assert.deepEqual(totals,[410,164,386]);
 const d=ctx.now('deut',19,'syn').marks;assert.equal(d[2].label,'Кедес Неффалимов');assert.equal(d[2].kind,'U');assert(!d[2].xy);
 const ps=ctx.now('ps',151,'syn').marks;assert.equal(ps[1].label,'Долина дуба (Эла)');assert.equal(ps[1].ref,'ps.151.6');assert(!ps[1].xy);
});
