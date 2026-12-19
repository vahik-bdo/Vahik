import test from 'node:test';
import assert from 'node:assert/strict';
import {travelDensity,settledDensity,studyRegion} from '../assets/reflections/cross/plate-lod.js';
import {makeFocus} from '../assets/reflections/cross/relief.js';
import {shot} from '../assets/reflections/cross/camera.js';
import {zones} from '../assets/reflections/cross/zones.js';

test('the moving surface is bounded; neither it nor its adaptive factor limits stationary resolution',()=>{
  for(const [w,h,ratio] of [[390,844,3],[1440,900,1],[3840,2160,3]]){
    for(const cpu of [false,true]){
      const d=travelDensity(w,h,ratio,cpu,4096);
      assert.ok(w*h*d*d<=(cpu?2100000:4200000)+.01);
      assert.ok(Math.max(w,h)*d<=4096);
      assert.equal(travelDensity(w,h,ratio,cpu,4096,.82),d*.82);
      assert.ok(d<=settledDensity(w,h,ratio,w<h,cpu,4096));
    }
  }
});

test('the camera can pre-rasterize without uploading during flight; reversal cannot install a stale tile',()=>{
  const saved=new Map(['window','Worker','OffscreenCanvas'].map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
  const pending=new Map();let id=0,worker,allowed=false;
  const writes=[],redraw=[],canvas={dataset:{}};
  class FakeWorker{
    constructor(){worker=this;}
    postMessage(payload){assert.equal(this.payload,undefined,'at most one tile in flight');this.payload=payload;}
    send(n){assert.ok(this.payload);this.payload=undefined;this.onmessage({data:{alpha:new Uint8Array([n])}});}
    terminate(){}
  }
  function drain(){while(pending.size){const [k,f]=pending.entries().next().value;pending.delete(k);f();}}
  const view=i=>{const [x,y,w,h]=zones[i].b;return {...shot(i),x:x+w/2,y:y+h/2,scale:5,cx:300,cy:300,f:1600};};
  const width=900,height=700,density=2;
  try{
    globalThis.window={requestIdleCallback:f=>{pending.set(++id,f);return id;},cancelIdleCallback:i=>pending.delete(i)};
    globalThis.OffscreenCanvas=class {};globalThis.Worker=FakeWorker;
    const focus=makeFocus(canvas,{start(){},write(i,tile,alpha){writes.push(alpha[0]);},complete(){},clear(){}});
    const select=i=>focus(i,()=>redraw.push(i),view(i),width,height,density,()=>allowed);
    select(0);drain();assert.ok(worker.payload);
    select(5);drain();worker.send(99);drain(); // stale camera responds late
    const r=studyRegion(view(5),width,height,density,zones[5].b);
    const count=r.tiles.length+(r.inset?.tiles.length||0);
    worker.send(5);drain();
    assert.deepEqual(writes,[]);assert.deepEqual(redraw,[]);assert.equal(worker.payload,undefined);
    allowed=true;select(5);drain();
    for(let i=1;i<count;i++){worker.send(5);drain();}
    assert.equal(writes.length,count);assert.ok(writes.every(x=>x===5));
    assert.deepEqual(redraw,[5]);assert.ok(+canvas.dataset.detailEdge>=8192);
    assert.equal(canvas.dataset.detailSource,'camera-window');assert.equal(pending.size,0);
  }finally{
    for(const [k,desc] of saved)if(desc)Object.defineProperty(globalThis,k,desc);else delete globalThis[k];
  }
});

