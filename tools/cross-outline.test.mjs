import test from 'node:test';
import assert from 'node:assert/strict';
import {zones} from '../assets/reflections/cross/zones.js';
import {outlineFor,opticalZone,opticalBounds,outlinePoints} from '../assets/reflections/cross/object-outlines.js';
import {maskField} from '../assets/reflections/cross/mask-field.js';
import {graphiteFor} from '../assets/reflections/cross/materials.js';

const near=(a,b,t=.085)=>Math.abs(a-b)<=t;
const inside=(parts,x,y)=>parts.some(p=>p.reduce((on,[a,b],i)=>{
  const [c,d]=p[(i+1)%p.length];
  return (b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a?!on:on;
},false));
const area=(p)=>Math.abs(p.reduce((v,[x,y],i)=>{
  const [a,b]=p[(i+1)%p.length];return v+x*b-y*a;
},0)/2);
const exterior=(p,x,y)=>!inside(p,x,y);
const bounds=parts=>{
  const ps=parts.flat(),x=ps.map(q=>q[0]),y=ps.map(q=>q[1]);
  return [Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)];
};

test('every hotspot has an independent bounded vector and four clear sampling borders',()=>{
  assert.equal(zones.length,20);
  const counts=[1,1,1,4,1,16,1,1,1,2,2,67,3,2,1,6,1,1,1,1];
  for (const [i,hit] of zones.entries()){
    const optical=opticalZone(i);
    assert.notEqual(optical.p,hit.p);
    assert.notStrictEqual(optical.b,hit.b);
    assert.strictEqual(optical.b,opticalBounds(i));
    assert.match(outlineFor(i),/^M[\d .LZM-]+Z$/);
    const lines=outlinePoints(i);
    assert.equal(lines.length,counts[i]);
    if(i===6){
      // One close-fitting halo silhouette: metal stays inside, the face and surrounding air outside.
      for(const [x,y] of [[188,199],[161,226],[211,222]]) assert.ok(inside(lines,x,y));
      for(const [x,y] of [[188,223],[198,234],[155,201],[218,241]]) assert.ok(exterior(lines,x,y));
      assert.ok(near(area(lines[0]),1433.4,.2));
    }
    let size=0;
    const [x,y,w,h]=optical.b;
    for(const component of lines){
      assert.ok(component.length>=3);
      assert.ok(area(component)>1,i);
      for(const [u,v] of component){
        assert.ok(Number.isFinite(u)&&Number.isFinite(v));
        assert.ok(u>=x+5.98&&v>=y+5.98&&u<=x+w-5.98&&v<=y+h-5.98,'sampling border crosses engraving '+i);
        size++;
      }
    }
    assert.ok(size>=12);
    assert.strictEqual(outlinePoints(i),lines);
  }
  assert.throws(()=>outlinePoints(20),/Missing engraved contour/);
});
test('the INBI perimeter wraps the carved wood only, not the angels, halo or hairs',()=>{
  const p=outlinePoints(4);
  const [x,y,X,Y]=bounds(p);
  assert.ok(near(x,151.02)&&near(y,130.64)&&near(X,229.23)&&near(Y,191.21));
  for(const [a,b] of [[151.2,189.4],[166,148],[182,135],[223,172],[190,180]]) assert.ok(inside(p,a,b),[a,b]);
  for(const [a,b] of [[194,124],[201,128],[155,137],[149.2,149],[231.4,149],[170,192],[188,200],[194,215],[212,223]]) assert.ok(exterior(p,a,b),[a,b]);
  // Short vertical line is the wooden board seam; no distant triangle.
  assert.ok(near(area(p[0]),4200,260));
});
test('four headings consist of their glyphs and titlos only, with open space between adjacent objects',()=>{
  const p=outlinePoints(5),[x,y,X,Y]=bounds(p);
  assert.ok(x>=66.58&&y>=199.58&&X<=323.34&&Y<=223.17);
  for (const [a,b] of [[66,210],[64,212],[82,201.7],[114.2,215],[130,216],[152,221],[153,216],[186,203],[254,218],[268,218],[319,201.0]]) assert.ok(exterior(p,a,b),[a,b]);
  for (const [a,b] of [[68,209],[79.2,213],[94,213],[134.4,213],[141,210],[231,221],[236,215],[282.5,218],[307,213],[321,214]]) assert.ok(inside(p,a,b),[a,b]);
});
test('elongated masks measure the same physical distance along each axis',()=>{
  const b=[0,0,252,20],quad=[27,4,225,16];
  const surface={getContext:()=>({
    scale(){},translate(){},fill(){},
    getImageData(_a,_b,cols,rows){const png=new Uint8Array(4*cols*rows);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      const x=(c+.5)*b[2]/cols,y=(r+.5)*b[3]/rows;
      if(x>quad[0]&&x<quad[2]&&y>quad[1]&&y<quad[3])png[(r*cols+c)*4+3]=255;
    }return {data:png}}
  })};
  const previous=globalThis.Path2D;
  try{
    globalThis.Path2D=class{};
    const m=maskField({b,p:''},surface),d=(x,y)=>{
      const c=Math.floor(x/b[2]*m.cols),r=Math.floor(y/b[3]*m.rows),at=(r*m.cols+c)*2;
      return ((m.data[at]*256+m.data[at+1])/65535-.5)*b[3];
    };
    assert.ok(near(d(25,10),2,.35));
    assert.ok(near(d(100,2),2,.35));
    assert.ok(near(d(29,10),-2,.35));
    assert.ok(near(d(100,6),-2,.35));
    assert.ok(d(1,10)>0&&d(100,19.5)>0);
  }finally{
    if(previous)globalThis.Path2D=previous;else delete globalThis.Path2D;
  }
});
test('dark and light optical facets stay neutral, theme-aware and independent of the heading accent',()=>{
  for(const t of ['dark-black','dark-sky','warm-parchment','ice']){
    const m=graphiteFor(t,null,'#9fb8ff','#f2a25c');
    assert.deepEqual(m.facet,graphiteFor(t,null,'#9fb8ff','#0000ff').facet);
    for(const channels of Object.values(m.facet)){
      assert.ok(channels.every(c=>c>=0&&c<=1));
      assert.ok(Math.max(...channels)-Math.min(...channels)<=.05);
    }
    assert.ok(m.facet.edge[2]>m.facet.edge[0] === (t!=='warm-parchment'));
    assert.ok(m.facet.edge[0]-m.facet.cut[0]>.48);
  }
});
test('Jerusalem roof seams do not add branches on the neighboring footrest or Golgotha',()=>{
  const left=outlinePoints(16),right=outlinePoints(17);
  for(const [x,y] of [[160,475],[160,484],[153,490],[162,515]])assert.ok(exterior(left,x,y),[x,y]);
  for(const [x,y] of [[225,490],[225,503],[224.5,512],[228.7,566.5],[231,568]])assert.ok(exterior(right,x,y),[x,y]);
  for(const [x,y] of [[132,480],[111,505]])assert.ok(inside(left,x,y),[x,y]);
  for(const [x,y] of [[250,524],[270,502],[267.3,572]])assert.ok(inside(right,x,y),[x,y]);
});
