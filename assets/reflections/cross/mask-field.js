// Identical distance field for the shader and the travelling 2D glass.
export function maskField(zone,surface){
  const [x,y,w,h]=zone.b,span=Math.min(w,h);
  const cols=Math.min(768,Math.round(192*w/span)),rows=Math.min(768,Math.round(192*h/span));
  surface.width=cols;surface.height=rows;
  const ctx=surface.getContext('2d',{willReadFrequently:true});
  ctx.scale(cols/w,rows/h);ctx.translate(-x,-y);
  ctx.fill(new Path2D(zone.p));
  const pixels=ctx.getImageData(0,0,cols,rows).data;
  const inside=new Uint8Array(cols*rows),dist=new Float32Array(cols*rows);
  const dx=w/cols,dy=h/rows,diag=Math.hypot(dx,dy);
  for(let i=0;i<inside.length;i++)inside[i]=Number(pixels[i*4+3]>127);
  dist.fill(span);
  function visit(i,j,step){
    dist[i]=Math.min(dist[i],inside[i]===inside[j]?dist[j]+step:step*.5);
  }
  for(const sign of [1,-1]){
    for(let k=0;k<inside.length;k++){
      const i=sign>0?k:inside.length-1-k;
      const col=i%cols,row=Math.floor(i/cols);
      if(col===0||col===cols-1||row===0||row===rows-1){
        if(inside[i])dist[i]=(col===0||col===cols-1?dx:dy)*.5;
      }
      const left=col-sign>=0&&col-sign<cols;
      if(left)visit(i,i-sign,dx);
      if(row-sign<0||row-sign>=rows)continue;
      const up=i-sign*cols;
      visit(i,up,dy);
      if(left)visit(i,up-sign,diag);
      if(col+sign>=0&&col+sign<cols)visit(i,up+sign,diag);
    }
  }
  const data=new Uint8Array(2*dist.length);
  for(let i=0;i<dist.length;i++){
    const value=Math.round(65535*(.5+(inside[i]?-1:1)*Math.min(.5,dist[i]/span)));
    data[2*i]=value>>>8;data[2*i+1]=value&255;
  }
  return {cols,rows,data};
}
