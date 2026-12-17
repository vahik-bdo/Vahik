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

// Keep the thin outlines of sun and moon continuous at all scales.
clear(11.5,199.5,29,28);clear(346.5,199.6,21.1,26.4);
stroke(circle(25.8,213,12),1.24);
stroke('M349.5 202.2 A11.5 11.5 0 1 1 349.5 223.9 A11.55 11.55 0 0 0 349.5 202.2Z',1.24);
group([1/1.62,0,0,1/1.62,-65/1.62,-74/1.62],()=>{
  const gleam=(d,w)=>stroke(d,w);
  const cut=(d,w)=>stroke(d,w,true);
  // Brow, eyes and the short narrow strokes of the nose and moustache.
  gleam('M363 152H387',9);
  for(const mirror of [false,true])group(mirror?[-1,0,0,1,750,0]:null,()=>{
    cut('M358 149Q363 144.4 370 147Q372 148 372.6 150',1.8);
    cut('M360.7 151.8 Q365.3 148.8 370.5 152.2 M361 152 Q365 155.6 370.3 152.3',1.08);
    cut('M365.7 151.2 L365.7 152.8',2.65);
    cut('M372.8 151.4 Q373.6 157.8 371.3 161.1 Q370.4 162.3 372.6 162.7 L375 163.7',.87);
    cut('M356.4 144.4Q360 135.4 368.2 133',.9);
    gleam('M352 145Q353 132 368 126 M349 151Q349 136 358 129 M354 156Q354.5 165 359 170',.93);
    gleam('M347 169Q349 179 347 183 M352 167Q359 178 351 186 M359 175Q362 181 360 186 M366 183Q367 188 370 190',1.08);
    cut('M342 169Q344 179 335 188 M337 173Q339 183 331 189',1);
  });
  cut('M370 171Q375 169 380 171 M372 173Q375 174.8 378 173',1);
});
// Hand-cut corrections retained from the macro master.
// Remove isolated pinholes left by the raster trace.
for(const [x,y,r] of [[186.6,78.7,1.6],[197.3,83.5,1.4],[210,19.5,1.45],
    [131.5,133.4,1],[124.9,144,.9],[126.1,140.7,1.4],[127.2,138.5,1.2],[245.6,130.9,1],[111.5,113.2,1.25],[259.2,116,1.1],
    [272.7,106.7,1],[260,103.8,1],[181.8,242.5,.75]]){
  fill(circle(x,y,r));
}

// The mount, tablet and four separate titla.
clear(162,129.5,56,18);
clear(153,148.5,74,41.5);
stroke('M155 147.65H169.2V133Q169.2 131.5 170.7 131.5H213Q214.5 131.5 214.5 133V147.65H225',1.45);
fill('M171.35 133.8H208V148H171.35Z M209.55 133.8H211.75V148H209.55Z');
fill('M154.2 150.15H226V184.2H154.2Z M154.2 186.05H226V188.15H154.2Z');
const stem='M166.1 156.7H171.4Q172.2 156.7 171.5 157.5Q170.85 158 170.85 159.55V178.5Q170.85 179.8 171.6 180.45Q172.4 181.2 171.5 181.2H166Q165.1 181.2 165.9 180.45Q166.65 179.8 166.65 178.5V159.55Q166.65 158 166 157.5Q165.3 156.7 166.1 156.7Z';
fill(stem,true);
group([1,0,0,1,44.4,0],()=>fill(stem,true));
fill('M175 156.7H181Q180.1 157.7 180.1 159.2V160.5C180.1 164 182.2 167.9 184.85 169.5V159.2Q184.85 157.7 183.85 156.7H189.6Q188.65 157.7 188.65 159.2V178.7Q188.65 180.1 189.6 181.2H183.85Q184.85 180.1 184.85 178.7V178C184.85 174.2 182.75 171.1 180.1 169.65V178.7Q180.1 180.1 181.1 181.2H175Q176.1 180.1 176.1 178.7V159.2Q176.1 157.7 175 156.7Z',true);
fill('M192 156.7H202Q206.25 156.7 206.25 160.8V163.45Q206.25 166.3 204.35 166.95Q206.35 167.85 206.35 171.2V177Q206.35 181.2 202 181.2H192Q193.15 180.1 193.15 178.7V159.2Q193.15 157.7 192 156.7Z M197.7 158.1V165.1H199.2Q202.2 165.1 202.2 162.4V160.9Q202.2 158.1 199.6 158.1Z M197.7 166.75V179.8H199.5Q202.2 179.8 202.2 176.7V170.7Q202.2 166.75 199.5 166.75Z',true);
fill('M165 154.6Q167.3 152 169.5 152.9Q171.4 153.5 173 153.2Q171.7 155.1 169.8 154.9Q167.1 154.4 165 154.6Z M174.5 154.85Q178.6 151.1 182.2 152.65Q186 154 190.2 152.8Q188.5 155.6 183.3 154.9Q178 154.05 174.5 154.85Z M191.8 154.7Q195.2 151.1 199.3 152.7Q202.9 154 205.7 153.05Q204.1 155.8 199.6 154.75Q195.9 153.75 191.8 154.7Z M209.45 154.9Q210.9 152.15 213.7 153.3Q215.4 154 218.5 153.35L215.2 155.64Q212 154.35 209.45 154.9Z',true);

// Retain the two original outer rims. Cut matching vanes and facial features.
for(const left of [false,true])group(left?[-1,0,0,1,381,0]:null,()=>{
  fill('M239 103L244 91L274 70H282L283 80L261 103L253 102L250 105L244 104Z',true);
  stroke('M238 103.5Q240.5 103.4 240.5 103C246 89 261 86 275 74.4Q277.5 72.6 279 75Q282 77.5 279.4 80.3Q276 84 274.5 87.3Q269 96 261 101',1.5);
  fill('M244.8 103Q248 94.7 258.8 88.7Q268 83.1 276.6 76.6Q277.9 76 277 77.5L273.7 81L277.3 78.8Q279 78 277.6 79.9Q272.4 86 270.5 88.7Q267 94 261.3 98.6L259 98.2L255.1 101L254 100.1L250 105Z');
  for(const d of [
    'M273.8 80.5Q266 86.6 260.4 89.7',
    'M275 82.4Q268 88.7 262 91.9',
    'M272.5 85.4Q266.4 91.3 262.2 94.1',
    'M267.8 92Q265 94.4 262.5 96',
    'M260.4 89.7Q263.5 90.5 262.3 93Q263.9 94 261.4 97.3',
    'M247 100Q249 97.5 251.8 96.8L250 99.2Q253 97.2 254.5 98.6L252.9 100.7',
    'M258.7 90L255.9 93.5L260 91.9L258.1 95'
  ])stroke(d,.76,true);
  // A downcast eye and short nose within the existing head covering.
  fill('M237.6 120.5Q242 116.6 247 118.8L247.6 121.3Q247 125 243.2 125.8L240.6 125.1L239.7 123L237.6 122Z');
  stroke('M240 119.6Q241.3 120.8 242.9 120.2 M239.85 122L240.3 121.35 M241.2 123.2L242.3 123.4',.65,true);
});
// Preserve the contours of the feet while replacing the broken hatch marks.
fill('M161 471L187 478L183 483L175 490L171 497L156 494Z M198 507L224 505L222 516L198 509Z');
for(let i=0;i<4;i++){
  const y=476+i*4;
  stroke('M'+(161-i)+' '+y+'l'+(18-i*2)+' '+(4.8-i*.52),.52,true);
}
stroke('M152 499L222.4 519.2',1.7);
// Straighten the stems, retaining the gaps where the robe covers them.
for(const [x,y,X,Y] of [[156,312,156.8,329],[157,353,160.5,467],[225.6,306,221.2,482]]){
  const d='M'+x+' '+y+'L'+X+' '+Y;
  stroke(d,4,true);stroke(d,1.65);
}
fill('M223 285Q226 281 229 286L230 297L222 298L220 292Z');
stroke('M221.8 291Q225 288 228.6 291M223 294Q225 292 227 294',.68,true);
// The central flute of the spear and the sponge's original two short cuts
// pick up the same fine bevel as the lettering; leave the robe and text alone.
stroke('M154.9 286.4Q155.1 294.8 156.8 304.2',.42,true);
stroke('M224.1 287.1Q225.7 286.4 226.7 287.4 M222.6 297.6Q224.5 299.2 227.1 297.6',.42,true);
// The three paired inscriptions МЛ / РБ / ГГ.
fill('M181 519L198 523V559H181Z');
group([1,.19,0,1,184,521],()=>{
  stroke('M0 7V0L2.25 4L4.5 0V7 M7 7L9 0H11.6V7 M0 18V11H2.4C5.6 11 5.6 15 2.4 15H0 M11.7 11H7.6V18H10C13 18 13 14.4 10 14.4H7.6 M0 29V22H4 M7.6 29V22H11.6',1.65,true);
});
// Courses of stone follow the two walls and the slope of the hill.
fill('M108 510L126 516L134 528L114 528L108 525Z M244 540L257 536V548L245 555Z M262 529H275V545H262Z M253 561L275 553V578L250 571Z');
for(const [x,y,w,slope] of [[108,519,19,4],[245,542,11,-4],[262,534,13,-1],[142,518,16,3]]){
  for(let i=0;i<2;i++){
    const h=y+i*5,offset=i?.68:.36;
    stroke('M'+x+' '+h+'l'+w+' '+slope+'M'+(x+w*offset)+' '+(h+slope*offset)+'v4.8',.55,true);
  }
}
fill('M184 590L194 594L194 608L186 615L183 612Z M214 593L219 597L218 609L214 609Z');
stroke('M191.6 579.5L186.4 589.3L184 600.8 M198 594L202 601L204 609 M174 602L166 613L161 615',.85,true);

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
