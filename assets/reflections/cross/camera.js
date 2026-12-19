// VAHE-Engraved framing in radians, keyed by the same indices as zones.
// The observer moves around the selected point. The plate stays in world space.
const shots=[
  [.23,.15], [.32,.11], [-.32,.11], [.17,.12], [-.22,.09],
  [.08,-.16], [.18,.13], [.39,.13], [-.39,.13], [.34,-.11],
  [-.34,-.11], [.09,-.21], [.29,-.10], [-.29,-.10], [.21,-.14],
  [-.18,-.12], [.34,-.13], [-.34,-.13], [.17,-.14], [-.28,-.21]
];

export function shot(index){
  const [yaw,pitch]=shots[index];
  return {yaw,pitch,focus:index===0||index===19?5:1};
}

// Columns are camera right, down and towards the viewer (Y points down).
// Off-centre framing lets the text sit beside or below the focal point
// without changing the angle at which the viewer sees the metal.
export function camera(v){
  const a=Math.cos(v.yaw),b=Math.sin(v.yaw),c=Math.cos(v.pitch),d=Math.sin(v.pitch);
  const axes=[a,0,b, -b*d,c,a*d, -b*c,-d,a*c];
  const range=v.f/v.scale;
  const eye=[v.x+axes[6]*range,v.y+axes[7]*range,v.focus+axes[8]*range];
  return {axes,eye};
}

// The glass uses the same perspective division as the vertex shader.
export function project(v,x,y,z){
  const {axes:m}=camera(v);
  const dx=x-v.x,dy=y-v.y,dz=z-v.focus;
  const depth=dx*m[6]+dy*m[7]+dz*m[8];
  const scale=v.f/(v.f/v.scale-depth);
  return {cx:v.cx+(dx*m[0]+dz*m[2])*scale,cy:v.cy+(dx*m[3]+dy*m[4]+dz*m[5])*scale,
    widthScale:scale*m[0],heightScale:scale*m[4]};
}

// The page is a plane at z=0 in the same world as the relief. The transform
// origin on each layer is the original centre of the cross, in CSS pixels.
export function pageMatrix(v,home){
  const {axes:m}=camera(v);
  const sx=v.scale/home.scale, dx=190-v.x, dy=348-v.y;
  const x=v.scale*(m[0]*dx-m[2]*v.focus);
  const y=v.scale*(m[3]*dx+m[4]*dy-m[5]*v.focus);
  const w=1-v.scale*(m[6]*dx+m[7]*dy-m[8]*v.focus)/v.f;
  const matrix=new DOMMatrix([
    m[0]*sx,m[3]*sx,0,-m[6]*sx/v.f,
    0,m[4]*sx,0,-m[7]*sx/v.f,
    0,0,1,0, x,y,0,w
  ]);
  return matrix.preMultiplySelf(new DOMMatrix().translate(v.cx-home.cx,v.cy-home.cy));
}

// The projected edge light uses the exact same low relief as the plate mesh.
export function plateHeight(x,y){
    const mound=(cx,cy,w,h,z)=>z*Math.exp(-(((x-cx)/w)**2+((y-cy)/h)**2));
    // Smoothly superpose the relief so a change of subject cannot cast a horizontal seam.
    return mound(192,50,25,32,4.3)+mound(192,51,8,14,1.3)
      +mound(120,116,24,26,1.7)+mound(260,116,24,26,1.7)
      +mound(187,233,25,24,2.6)+mound(191,310,23,90,2.3)
      +mound(190,247,119,10,1.35)+mound(188,430,16,57,1.5)
      +mound(193,651,19,19,4.7);
  }
