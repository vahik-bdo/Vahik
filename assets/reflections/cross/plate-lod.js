// The coordinates belong to the original icon and its traced Bézier plate.
// The study uses a 4,473 × 8,192 virtual plate, not an enlarged 380 × 696 image.
export const PLATE_WIDTH=380, PLATE_HEIGHT=696, BASE_EDGE=2048, STUDY_EDGE=8192;
export const STUDY_DENSITY=STUDY_EDGE/PLATE_HEIGHT;
export const STUDY_WIDTH=Math.round(PLATE_WIDTH*STUDY_DENSITY);
export const BORDER=8; // Enough neighbouring samples for the three useful mip levels.
const TILE_LIMIT=1024;

// Register every crop to the same integer texel grid. The selected subject and
// some surrounding metal are all that's needed, even for a full-width inscription.
export function regionFor([x,y,w,h]){
  const s=STUDY_DENSITY,padding=24;
  const left=Math.max(0,Math.floor((x-padding)*s));
  const top=Math.max(0,Math.floor((y-padding)*s));
  const width=Math.min(STUDY_WIDTH,Math.ceil((x+w+padding)*s))-left;
  const height=Math.min(STUDY_EDGE,Math.ceil((y+h+padding)*s))-top;
  const cols=Math.ceil(width/(TILE_LIMIT-2*BORDER));
  const rows=Math.ceil(height/(TILE_LIMIT-2*BORDER));
  const stepX=Math.ceil(width/cols),stepY=Math.ceil(height/rows);
  const tiles=Array.from({length:cols*rows},(_,i)=>{
    const dx=(i%cols)*stepX,dy=Math.floor(i/cols)*stepY;
    return {left:left+dx-BORDER,top:top+dy-BORDER,width:stepX+2*BORDER,height:stepY+2*BORDER,
      innerWidth:Math.min(stepX,width-dx),innerHeight:Math.min(stepY,height-dy)};
  });
  return {left,top,width,height,cols,stepX,stepY,tiles};
}
