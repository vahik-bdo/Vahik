// Identical distance field for the shader and the travelling 2D glass.
export function maskField(zone,surface){
  const [x,y,w,h]=zone.b,span=Math.min(w,h);
  const cols=Math.min(1024,Math.round(384*w/span)),rows=Math.min(1024,Math.round(384*h/span));
  surface.width=cols;surface.height=rows;
  const ctx=surface.getContext('2d',{willReadFrequently:true});
  ctx.scale(cols/w,rows/h);ctx.translate(-x,-y);
  ctx.fill(new Path2D(zone.p));
  const pixels=ctx.getImageData(0,0,cols,rows).data;
  const n=cols*rows,dx=w/cols,dy=h/rows,INF=1e12;
  const inside=new Uint8Array(n);
  for(let i=0;i<n;i++)inside[i]=Number(pixels[i*4+3]>127);
  // Exact Euclidean distance (Felzenszwalb) so the edge is round, not terraced.
  const f=new Float64Array(Math.max(cols,rows)),g=new Float64Array(f.length),v=new Int32Array(f.length),z=new Float64Array(f.length+1);
  function line(len,out){
    let k=0;v[0]=0;z[0]=-INF;z[1]=INF;
    for(let q=1;q<len;q++){
      let s2;
      for(;;){const p=v[k];s2=((f[q]+q*q)-(f[p]+p*p))/(2*q-2*p);if(s2<=z[k]&&k>0)k--;else break;}
      if(s2<=z[k]){v[k]=q;z[k]=-INF;z[k+1]=INF;}else{k++;v[k]=q;z[k]=s2;z[k+1]=INF;}
    }
    k=0;
    for(let q=0;q<len;q++){while(z[k+1]<q)k++;out[q]=(q-v[k])**2+f[v[k]];}
  }
  function edt(seed){ // squared pixel distance to the nearest seeded pixel
    const d=new Float64Array(n),tmp=new Float64Array(f.length);
    for(let i=0;i<n;i++)d[i]=seed[i]?0:INF;
    for(let c=0;c<cols;c++){for(let r=0;r<rows;r++)f[r]=d[r*cols+c];line(rows,tmp);for(let r=0;r<rows;r++)d[r*cols+c]=tmp[r];}
    for(let r=0;r<rows;r++){for(let c=0;c<cols;c++)f[c]=d[r*cols+c];line(cols,tmp);for(let c=0;c<cols;c++)d[r*cols+c]=tmp[c];}
    return d;
  }
  const outside=inside.map(x=>1-x),toIn=edt(inside),toOut=edt(outside);
  let sd=new Float32Array(n);
  const px=Math.sqrt(dx*dy);
  for(let i=0;i<n;i++)sd[i]=(inside[i]?-(Math.sqrt(toOut[i])-.5):(Math.sqrt(toIn[i])-.5))*px;
  // One light box pass removes the last pixel-level jitter.
  // Separable box blur, twice: rounds the hand-traced zone outline into a clean curve.
  const R=zone.precise?1:Math.max(2,Math.round(cols/110)),tmpf=new Float32Array(n);
  function blur(src,dst,horizontal){
    const len=horizontal?cols:rows,count=horizontal?rows:cols,step=horizontal?1:cols;
    for(let l=0;l<count;l++){
      const base=horizontal?l*cols:l;
      for(let q=0;q<len;q++){
        let t=0,m=0;
        for(let a=-R;a<=R;a++){const k=q+a;if(k<0||k>=len)continue;t+=src[base+k*step];m++;}
        dst[base+q*step]=t/m;
      }
    }
  }
  for(let pass=0;pass<(zone.precise?1:2);pass++){blur(sd,tmpf,true);blur(tmpf,sd,false);}
  const data=new Uint8Array(2*n);
  for(let i=0;i<n;i++){
    const value=Math.round(65535*Math.max(0,Math.min(1,.5+sd[i]/span)));
    data[2*i]=value>>>8;data[2*i+1]=value&255;
  }
  return {cols,rows,data};
}
