import test from 'node:test';
import assert from 'node:assert/strict';
import {engraving} from '../assets/reflections/cross/engraving.js';
import {paintPlate,mountPlateMask} from '../assets/reflections/cross/plate-art.js';

// Compare the two real exporters in drawing order, including cuts, transforms
// and stroke widths. A sharp but different icon in hover/overview is a regression.
test('native SVG and the master used for Canvas/WebGL replay the same engraving',()=>{
  class Element {
    constructor(tag){this.tag=tag;this.children=[];this.attrs={};}
    setAttribute(k,v){this.attrs[k]=String(v);}
    append(el){this.children.push(el);}
  }
  const savedDocument=globalThis.document,savedPath=globalThis.Path2D;
  try{
    globalThis.document={createElementNS:(_,tag)=>new Element(tag)};
    globalThis.Path2D=class {constructor(d){this.d=d}};
    const mask=new Element('mask');mountPlateMask(mask);
    const svg=[];
    function flatten(node,transforms){
      const a=node.attrs;
      if(node.tag==='path')svg.push([a.d,+(a['stroke-width']||0),(a.stroke||a.fill)==='black',transforms]);
      else{
        const stack=a.transform?[...transforms,a.transform]:transforms;
        for(const child of node.children)flatten(child,stack);
      }
    }
    flatten(mask,[]);
    const canvas=[],stack=[];let transforms=[];
    const ctx={
      save(){stack.push(transforms);},
      restore(){transforms=stack.pop();},
      transform(...m){transforms=[...transforms,'matrix('+m.join(' ')+')'];},
      stroke(p){canvas.push([p.d,this.lineWidth,this.globalCompositeOperation==='destination-out',transforms]);},
      fill(p,rule){assert.equal(rule,'evenodd');canvas.push([p.d,0,this.globalCompositeOperation==='destination-out',transforms]);}
    };
    paintPlate(ctx);
    assert.equal(svg[0][0],engraving);
    assert.ok(svg.some(([,width,cut])=>width>0&&width<.5&&cut));
    assert.ok(svg.some(([,width,cut])=>width===0&&cut));
    assert.deepEqual(canvas,svg);
  }finally{
    if(savedDocument===undefined)delete globalThis.document;else globalThis.document=savedDocument;
    if(savedPath===undefined)delete globalThis.Path2D;else globalThis.Path2D=savedPath;
  }
});
