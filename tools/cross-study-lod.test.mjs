import test from 'node:test';
import assert from 'node:assert/strict';
import {zones} from '../assets/reflections/cross/zones.js';
import {BASE_EDGE,BORDER,PLATE_HEIGHT,STUDY_WIDTH,STUDY_EDGE,STUDY_DENSITY,regionFor} from '../assets/reflections/cross/plate-lod.js';

test('all 20 engraved subjects fit their 8K-native crop on the original coordinate grid',()=>{
  assert.equal(BASE_EDGE,2048);
  assert.equal(STUDY_EDGE,8192);
  assert.equal(STUDY_WIDTH,4473);
  assert.equal(STUDY_DENSITY*PLATE_HEIGHT,STUDY_EDGE);
  assert.equal(zones.length,20);
  for(const {b:[x,y,w,h]} of zones){
    const r=regionFor([x,y,w,h]);
    assert.ok(r.left<=x*STUDY_DENSITY&&r.top<=y*STUDY_DENSITY);
    assert.ok(r.left+r.width>=(x+w)*STUDY_DENSITY&&r.top+r.height>=(y+h)*STUDY_DENSITY);
    assert.ok(r.left>=0&&r.top>=0&&r.left+r.width<=STUDY_WIDTH&&r.top+r.height<=STUDY_EDGE);
  }
});

test('the cores cover each crop exactly once, with registered filter gutters and a bounded allocation',()=>{
  for(const {b} of zones){
    const r=regionFor(b);
    let area=0;
    for(const [i,t] of r.tiles.entries()){
      assert.equal(t.left+BORDER,r.left+(i%r.cols)*r.stepX);
      assert.equal(t.top+BORDER,r.top+Math.floor(i/r.cols)*r.stepY);
      assert.equal(t.width,r.stepX+2*BORDER);
      assert.equal(t.height,r.stepY+2*BORDER);
      assert.ok(t.width<=1024&&t.height<=1024);
      assert.equal(t.innerWidth,Math.min(r.stepX,r.left+r.width-(t.left+BORDER)));
      assert.equal(t.innerHeight,Math.min(r.stepY,r.top+r.height-(t.top+BORDER)));
      area+=t.innerWidth*t.innerHeight;
    }
    assert.equal(area,r.width*r.height);
    const byteUpperBound=r.tiles[0].width*r.tiles[0].height*r.tiles.length*4/3;
    assert.ok(byteUpperBound<5*1024**2,'8-bit detail+mips should fit in 5 MiB per shot');
  }
});
