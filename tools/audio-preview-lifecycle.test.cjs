'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
test('reuse only an open audio preview/session, not the ended listening cursor',()=>{
 const s=fs.readFileSync(path.join(__dirname,'../js/audio-library-v2.js'),'utf8');
 const match=s.match(/^ function hasPlayerView\(s\)\{[^\n]+\}/m);assert.ok(match);
 const ctx={previewOpen:false,listeningSession:false};const has=vm.runInNewContext('('+match[0].trim()+')',ctx);
 const paused={d:{},p:{},desired:false};assert.equal(has(null),false);assert.equal(has(paused),false);
 ctx.listeningSession=true;assert.equal(has(paused),true);ctx.listeningSession=false;
 ctx.previewOpen=true;assert.equal(has(paused),true);ctx.previewOpen=false;
 assert.equal(has({...paused,desired:true}),true);assert.equal(has({...paused,p:null,desired:true}),false);
});
