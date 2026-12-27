// Rasterize exactly the same vector operations as the on-thread fallback.
// One camera tile in flight; transfer just its R8 coverage, never a full 8K plate.
import {paintPlate} from './plate-art.js';
import {engravedGradient,rgb} from './materials.js';
let surface,ctx;
self.onmessage=({data})=>{
  // Canvas fallback: prepare a finished, tinted surface off the UI thread.
  if(data.matrix){
    const {id,matrix,width,height,ink}=data;
    try{
      const plate=new OffscreenCanvas(width,height),p=plate.getContext('2d');
      p.setTransform(...matrix);
      paintPlate(p);
      const {x,y,mid}=engravedGradient,grad=p.createLinearGradient(0,0,x,y);
      ink.forEach((c,i)=>grad.addColorStop([0,mid,1][i],rgb(c)));
      p.globalCompositeOperation='source-in';p.fillStyle=grad;p.fillRect(-1,-1,382,698);
      const image=plate.transferToImageBitmap();
      self.postMessage({image,id},[image]);
    }catch{self.postMessage({image:null,id});}
    return;
  }
  const {density,tile:{left,top,width,height}}=data;
  try{
    if(!surface){
      surface=new OffscreenCanvas(width,height);
      ctx=surface.getContext('2d',{willReadFrequently:true});
    }
    if(surface.width!==width)surface.width=width;
    if(surface.height!==height)surface.height=height;
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,width,height);
    ctx.setTransform(density,0,0,density,-left,-top);
    paintPlate(ctx);
    const rgba=ctx.getImageData(0,0,width,height).data,alpha=new Uint8Array(width*height);
    for(let i=0;i<alpha.length;i++)alpha[i]=rgba[i*4+3];
    self.postMessage({alpha},[alpha.buffer]);
  }catch{self.postMessage({alpha:null});}
};
