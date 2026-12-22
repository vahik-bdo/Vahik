'use strict';
// Exercise the helper from the reader, not an independent navigation model.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const src=fs.readFileSync(path.join(__dirname,'../js/reader.js'),'utf8');
const start=src.indexOf('function adjacentComVerse('),end=src.indexOf('function comStep(',start);
assert.ok(start>=0&&end>start);
const step=vm.runInNewContext('('+src.slice(start,end).trim()+')',{comEntry:(d,v)=>d[v]??null});
const keys=[1,2,3,4,5];const A={c:8,s:1},B={c:8,s:3},C={c:9,s:3};
test('commentary arrows stop at actual block boundaries, not verse counts',()=>{
 const d={1:A,2:A,3:B,4:B,5:B};
 assert.equal(step(keys,2,-1,d),null);assert.equal(step(keys,4,1,d),null);
 assert.equal(step(keys,2,1,d),3);assert.equal(step(keys,5,-1,d),2);
});
test('commentary remains navigable through unannotated verses and shifted chapter keys',()=>{
 const d={1:A,2:A,4:B,5:C};assert.equal(step(keys,2,1,d),3);assert.equal(step(keys,3,1,d),4);
 assert.equal(step(keys,4,1,d),5);assert.equal(step([1],1,1,d),null);assert.equal(step(keys,9,-1,d),null);
});
