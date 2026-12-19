import test from 'node:test';
import assert from 'node:assert/strict';
import {zones} from '../assets/reflections/cross/zones.js';
import {outlineFor,opticalZone,outlinePoints} from '../assets/reflections/cross/object-outlines.js';

test('every existing cross target has an independent bounded optical contour',()=>{
  assert.equal(zones.length,20);
  for(const [i,zone] of zones.entries()){
    const original=zone.p;
    const mask=opticalZone(zone,i);
    assert.equal(zone.p,original);
    assert.strictEqual(mask.b,zone.b,'the camera and touch bounds must stay the same');
    assert.equal(mask.precise,true);
    assert.match(outlineFor(i),/^M[\d .LZM-]+Z$/);
    const [x,y,w,h]=zone.b,margin=.45;
    let count=0;
    for(const component of outlinePoints(i)){
      assert.ok(component.length>=3);
      for(const [u,v] of component){
        assert.ok(Number.isFinite(u)&&Number.isFinite(v));
        assert.ok(u>=x-margin&&v>=y-margin&&u<=x+w+margin&&v<=y+h+margin,'outline escapes target '+i);
        count++;
      }
    }
    assert.ok(count>=12);
    assert.strictEqual(outlinePoints(i),outlinePoints(i),'projection can reuse parsed vertices');
  }
});
