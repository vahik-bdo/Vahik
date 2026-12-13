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
