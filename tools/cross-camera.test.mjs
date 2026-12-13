import test from 'node:test';
import assert from 'node:assert/strict';
import {camera, project, shot} from '../assets/reflections/cross/camera.js';
import {zones} from '../assets/reflections/cross/zones.js';

const front={x:190,y:348,focus:0,cx:95,cy:174,scale:.5,f:1400,yaw:0,pitch:0};
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8, `${x} differs from ${y}`);

test('the front view stays aligned with all 20 hit regions',()=>{
  assert.equal(zones.length,20);
  for(const {b:[x,y,w,h]} of zones){
    const p=project(front,x+w/2,y+h/2,0);
    near(p.cx,(x+w/2)/2);
    near(p.cy,(y+h/2)/2);
  }
});

test('the glass tracks the perspective of the fixed plate on the way to each shot',()=>{
  for(const [index,{b:[x,y,w,h]}] of zones.entries()){
    const {yaw,pitch,focus}=shot(index);
    const target=[x+w/2,y+h/2,focus];
    for(let i=0;i<=30;i++){
      const t=i/30;
      const v={...front,x:190+t*(target[0]-190),y:348+t*(target[1]-348),focus:focus*t,
        scale:.5+3.9*t,yaw:yaw*t,pitch:pitch*t};
      const {axes,eye}=camera(v);
      const along=k=>target.reduce((sum,value,j)=>sum+(value-eye[j])*axes[k+j],0);
      const distance=-along(6);
      assert.ok(distance>0);
      const p=project(v,...target);
      near(p.cx,v.cx+v.f*along(0)/distance);
      near(p.cy,v.cy+v.f*along(3)/distance);
      if(i===30){
        near(p.cx,v.cx);
        near(p.cy,v.cy);
      }
    }
  }
});

test('the sun and moon expose opposite rims, and Adam shows the lower edge',()=>{
  function edge(index){
    const v={...front,...shot(index),scale:2.3};
    return project(v,v.x,v.y,-16.95);
  }
  assert.ok(edge(7).cx<front.cx-10);
  assert.ok(edge(8).cx>front.cx+10);
  assert.ok(edge(19).cy>front.cy+6);
});
