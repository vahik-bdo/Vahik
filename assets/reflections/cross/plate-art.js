import {engraving} from './engraving.js';

// The same positive and negative vector strokes form the face in the reader,
// the overview texture, the inspected 8K tiles and the Canvas2D fallback.
// Shapes stay in plate coordinates; never enlarge an overview bitmap for detail.
const art=[];
let list=art;
function group(matrix,draw){
  if(!matrix){draw();return;}
  const parent=list,children=[];list.push({matrix,children});list=children;
  draw();list=parent;
}
const fill=(d,cut=false)=>list.push({d,cut});
const stroke=(d,w,cut=false)=>list.push({d,w,cut});
const clear=(x,y,w,h)=>fill('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',true);
const circle=(x,y,r)=>'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 -'+(2*r)+' 0Z';
group([1/3,0,0,1/3,0,0],()=>fill(engraving));
// Hand-cut corrections of the previous master were removed: the new engraving is complete.

export function paintPlate(ctx){
  const paint=shapes=>{
    for(const op of shapes){
      if(op.children){
        ctx.save();ctx.transform(...op.matrix);paint(op.children);ctx.restore();
      }else{
        const path=op.path??=new Path2D(op.d);
        ctx.globalCompositeOperation=op.cut?'destination-out':'source-over';
        if(op.w){ctx.lineWidth=op.w;ctx.stroke(path);}else ctx.fill(path,'evenodd');
      }
    }
  };
  ctx.save();
  ctx.lineCap=ctx.lineJoin='round';ctx.fillStyle=ctx.strokeStyle='white';
  paint(art);ctx.restore();
}

export function mountPlateMask(mask){
  const ns='http://www.w3.org/2000/svg';
  const append=(shapes,parent)=>{
    for(const op of shapes){
      const el=document.createElementNS(ns,op.children?'g':'path');
      if(op.children){
        el.setAttribute('transform','matrix('+op.matrix.join(' ')+')');append(op.children,el);
      }else{
        el.setAttribute('d',op.d);
        const tone=op.cut?'black':'white';
        if(op.w){
          el.setAttribute('fill','none');el.setAttribute('stroke',tone);
          el.setAttribute('stroke-width',op.w);
        }else el.setAttribute('fill',tone);
      }
      parent.append(el);
    }
  };
  append(art,mask);
}
