'use strict';
// Emits one line per Synodal chapter. A pre-existing map is distinguished
// from a freshly reviewed coverage gap; absence never implies unknown history.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),{execFileSync}=require('node:child_process'),assert=require('node:assert/strict');
const base=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(base,f),'utf8'),H={};H.window=H;
vm.runInNewContext(read('js/atlas-data.js'),H);for(const f of fs.readdirSync(path.join(base,'data/syn')))vm.runInNewContext(read('data/syn/'+f),H);
const s=read('js/atlas.js'),K={};vm.runInNewContext(s.slice(s.indexOf('const finalGeo='),s.indexOf('// Archaeological context for'))+s.slice(s.indexOf('const taborPark='),s.indexOf('const taborGospels='))+s.slice(s.indexOf('const terrainRegions='),s.indexOf('// Only the wider central region'))+`;this.geo=finalGeo;this.rows=finalRows;this.map=(A,b,c)=>A[b+'.'+c]||narrativeMap(A,b,c,'syn')||reviewed40Map(A,b,c,'syn')||reviewed55Map(b,c,'syn')||epistleMap(A,b,c,'syn')||hymnMap(b,c,'syn')||hymnMap(b,c,'syn',latterPsalmRows,latterPsalmLinks)||hymnMap(b,c,'syn',wisdomDialogueRows,wisdomDialogueLinks)||hymnMap(b,c,'syn',closingWisdomRows)||hymnMap(b,c,'syn',finalRows,finalLinks,finalGeo);this.tail=(b,c,ed)=>hymnMap(b,c,ed,finalRows,finalLinks,finalGeo);this.terrain=terrainRegion;this.display=chapterTerrain;this.throughNineveh=terrainThroughNineveh;this.throughCoast=terrainThroughCoast`,K);
const inventory=()=>{const src=new Map(),text=execFileSync(process.execPath,[path.join(__dirname,'atlas-gap-inventory.cjs')],{encoding:'utf8'}).trim().split('\n').slice(1).map(l=>l.split('\t'));
 for(const[k,,d,ref,n]of text)if(d.startsWith('НОВАЯ'))src.set(k,['940',ref,n]);assert.equal(src.size,12);
 for(const [f,tag]of [['gap40-review','949'],['gap55-review','960'],['gap54-letters','970'],['gap55-psalms-wisdom','978'],['gap53-latter-psalms','986'],['gap51-dialogue','989'],['gap51-proverbs-sirach','991'],['gap62-final','final']]){
  for(const[k,,v,,n]of read('tools/atlas/'+f+'.tsv').trim().split('\n').slice(1).map(l=>l.split('\t'))){assert(!src.has(k),k);src.set(k,[tag,k+'.'+v,n]);}}
 const rawKeys=new Set(text.map(t=>t[0]));assert.equal(rawKeys.size,433);assert.equal(src.size,433);for(const k of rawKeys)assert(src.has(k),k);
 const data=[];for(const[b,cs]of Object.entries(H.NTDATA.syn))for(const c of Object.keys(cs)){const k=b+'.'+c,old=H.__VAHE_ATLAS.maps[k],g=K.map(H.__VAHE_ATLAS.maps,b,+c),type=g?(K.display(g,b,+c)?'terrain':g.marks.some(m=>m.xy)?'vector':'text'):'none',row=src.get(k);assert.equal(!!old,!row,k);
  data.push([k,type,old?'existing-public-coverage':g?'reviewed-new-coverage':'reviewed-no-separate-card',...(row||['base','','Географическая карточка уже присутствовала в публичной базе; в этой проверке её наличие учтено, не означает повторной экспертизы всех её источников.'])]);}
 return data;};
if(require.main===module){const rows=inventory();console.log('chapter\tkind\tdisposition\treview_batch\tanchor\tdecision_or_scope');for(const r of rows)console.log(r.join('\t'));}
module.exports={H,K,inventory};
