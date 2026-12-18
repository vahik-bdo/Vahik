import test from 'node:test';
import assert from 'node:assert/strict';
import {zones} from '../assets/reflections/cross/zones.js';
import {shot,project} from '../assets/reflections/cross/camera.js';
import {BASE_EDGE,BORDER,PLATE_HEIGHT,STUDY_WIDTH,STUDY_EDGE,STUDY_DENSITY,MAX_SAMPLES,
  visiblePlate,studyRegion,settledDensity} from '../assets/reflections/cross/plate-lod.js';

const sizes=[[1440,900,1,false],[390,844,3,true],[844,390,3,false],[1920,1080,2,false]];
function framing(index,w,h,phone){
  const [x,y,W,H]=zones[index].b,span=Math.max(W,H),context=Math.min(150,Math.max(64,56+span*.55));
  const right=phone?w:w*.62,bottom=phone?h*.65:h;
  return {...shot(index),x:x+W/2,y:y+H/2,cx:right*(.51+(x+W/2-190)*.00056),
    cy:bottom*(.49+(y+H/2-348)*.00029),f:Math.max(h,w*.78)*1.6,
    scale:Math.min(right/Math.max(context,W*1.18),bottom/Math.max(context,H*1.26),span<64?8.2:6.4)};
}

test('macro density aligns with physical pixels when possible and stays memory-bounded',()=>{
  assert.equal(BASE_EDGE,2048);assert.equal(STUDY_WIDTH,4473);
  assert.equal(STUDY_DENSITY*PLATE_HEIGHT,STUDY_EDGE);
  for(const software of [false,true]){
    assert.equal(settledDensity(390,844,3,true,software,4096),3);
    assert.equal(settledDensity(1440,900,1,false,software,4096),2);
  }
  const d=settledDensity(3840,2160,3,false,false,4096);
  assert.ok(3840*d<=4096&&3840*2160*d*d<=8300000.01);
});

test('one bounded camera window resolves visible neighbours as well as all 20 subjects',()=>{
  // Sample the real plate, including its outermost edges and raised relief.
  const bands=[[136,0,247,62],[71,62,309,166],[135,166,247,188],[0,188,380,298],
    [136,298,246,696],[95,437,136,537],[246,482,288,582]];
  let higherThan8K=false;
  for(const [w,h,d,phone] of sizes)for(let i=0;i<zones.length;i++){
    const v=framing(i,w,h,phone),r=studyRegion(v,w,h,settledDensity(w,h,d,phone,true,4096),zones[i].b);
    const [l,t,W,H]=visiblePlate(v,w,h);
    higherThan8K ||= r.density>=STUDY_DENSITY;
    let hits=0;
    for(const [x0,y0,x1,y1] of bands)for(const z of [0,7.8])
      for(let ix=0;ix<=9;ix++)for(let iy=0;iy<=9;iy++){
        const x=x0+(x1-x0)*ix/9,y=y0+(y1-y0)*iy/9;
        const q=project(v,x,y,z);
        if(q.cx<0||q.cx>w||q.cy<0||q.cy>h)continue;
        ++hits;
        assert.ok(x>=l&&x<=l+W&&y>=t&&y<=t+H);
        assert.ok(x*r.density>=r.left+1&&x*r.density<=r.left+r.width-1);
        assert.ok(y*r.density>=r.top+1&&y*r.density<=r.top+r.height-1);
      }
    assert.ok(hits>0);
    let area=0;
    for(const [n,tile] of r.tiles.entries()){
      assert.equal(tile.left+BORDER,r.left+(n%r.cols)*r.stepX);
      assert.equal(tile.top+BORDER,r.top+Math.floor(n/r.cols)*r.stepY);
      assert.ok(tile.width<=1024&&tile.height<=1024);
      assert.equal(tile.width%8,0);assert.equal(tile.height%8,0);
      assert.ok(tile.innerWidth>0&&tile.innerHeight>0);
      area+=tile.innerWidth*tile.innerHeight;
    }
    assert.equal(area,r.width*r.height);
    assert.ok(r.width*r.height<MAX_SAMPLES*1.01);
    const bytes=r.tiles.length*r.tiles[0].width*r.tiles[0].height*4/3;
    assert.ok(bytes<9*1024**2,'camera window and mips must stay below 9 MiB');
    assert.ok((r.inset||r).density>=STUDY_DENSITY,'never reduce the selected carving below 8K');
    if(r.inset){
      const extra=r.inset.tiles.length*r.inset.tiles[0].width*r.inset.tiles[0].height*4/3;
      assert.ok(bytes+extra<12*1024**2,'both R8 windows and mips stay below 12 MiB');
    }
  }
  assert.ok(higherThan8K);
});
