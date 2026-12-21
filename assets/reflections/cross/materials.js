const finishes = {
  // Metal, reflected tint, ambient colour, fill light, and highlight spread.
  'dark-black': [[.76,.77,.79], [.68,.73,.8], [.022,.026,.034], [.12,.14,.17], 1],
  'nardo-grey': [[.45,.47,.50], [.75,.76,.77], [.29,.30,.32], [.13,.13,.14], 1.35],
  'warm-parchment': [[.60,.39,.26], [.85,.68,.55], [.89,.84,.75], [.095,.08,.06], 1.32],
  ice: [[.54,.66,.79], [.77,.88,.98], [.85,.90,.95], [.065,.07,.07], 1.24],
  forest: [[.37,.53,.42], [.55,.76,.64], [.032,.073,.051], [.104,.165,.121], 1.26],
  bordeaux: [[.72,.40,.38], [.91,.65,.66], [.08,.035,.05], [.19,.10,.14], 1.12],
  dusk: [[.69,.64,.78], [.65,.46,.94], [.036,.026,.065], [.155,.12,.24], 1],
  'dark-sky': [[.37,.56,.76], [.61,.83,1], [.037,.073,.119], [.122,.18,.25], 1.08],
  'blue-dark': [[.33,.52,.52], [.52,.81,.78], [.021,.036,.060], [.102,.17,.19], 1.22],
};

const luminance = ([r,g,b]) => .2126*r + .7152*g + .0722*b;
const mixColor = (from,to,amount) => from.map((value,i) => value + (to[i] - value)*amount);
const fromHex = value => /^#[0-9a-f]{6}$/i.test(value)
  ? [1,3,5].map(offset => parseInt(value.slice(offset,offset+2),16)/255)
  : null;

function finishMaterial(finish, edgeTint, room, haze, roughness) {
  const daylight = luminance(room) > .58;
  const glass = mixColor(daylight ? [.91,.93,.95] : [.082,.083,.094], room, daylight ? .56 : .22);
  return {finish, edgeTint, room, haze, roughness, daylight, glass};
}

const materials = new Map(Object.entries(finishes).map(([theme,values]) => [theme,finishMaterial(...values)]));
const fallback = materials.get('dark-black');

export function materialFor(theme, palette) {
  const base = materials.get(theme) ?? fallback;
  if (!palette) return base;

  const background = fromHex(palette.background);
  const accent = fromHex(palette.accent);
  if (!background || !accent) return base;

  // Normalize the accent brightness before using it on metal. This keeps
  // engravings legible against both pale paper and near-black backgrounds.
  const light = luminance(background) > .58;
  const accentLight = luminance(accent);
  const hue = accent.map(channel => channel - accentLight);
  const finish = hue.map(channel => Math.max(.12,Math.min(.96,(light ? .57 : .64) + channel*1.38)));
  const edgeTint = hue.map(channel => Math.min(1,.84 + channel*.86));
  const room = light ? mixColor(background,[1,1,1],.12) : mixColor(background,[.1,.1,.12],.24);
  const haze = edgeTint.map(channel => channel*(light ? .055 : .18));
  return finishMaterial(finish,edgeTint,room,haze,light ? 1.24 : 1.10);
}

// The same diagonal and middle stop are used by the SVG and both study renderers.
export const engravedGradient = {x:340, y:650, mid:.56};

export function graphiteFor(theme, palette, heading, warmth) {
  const room = materialFor(theme, palette);
  const source = fromHex(heading) ?? room.edgeTint;
  const neutral = luminance(source);
  // Borrow the reader's hue, not its saturation or brightness. Even an
  // amber accent leaves a charcoal plate and readable silver engraving.
  const hue = source.map(channel => Math.max(-.13, Math.min(.13, channel-neutral)));
  const tone = (gray, tint) => hue.map(channel => gray + channel*tint);
  const metal = {
    cut:tone(.155,.17),
    rim:tone(.445,.31),
    ink:[tone(room.daylight ? .845 : .828,.30), tone(.751,.33), tone(.661,.36)],
    glint:tone(.956,.18),
    finish:tone(.775,.26),
    edgeTint:tone(.853,.30),
    roughness:1.24
  };
  // Neutral optical glass, not the warm/yellow UI accent. A very small
  // room-reflection bias follows the theme without colouring the engraving.
  const glassHue=room.edgeTint.map(c=>Math.max(-.035,Math.min(.035,c-luminance(room.edgeTint))));
  const glassTone=(gray,tint=1)=>glassHue.map(c=>Math.max(0,Math.min(1,gray+c*tint)));
  const facet={
    cut:glassTone(room.daylight?.26:.12,.7),
    mid:glassTone(room.daylight?.65:.74,.6),
    edge:glassTone(room.daylight?.84:.91,.6),
    glint:glassTone(.98,.24)
  };
  return {...room, metal, facet};
}

export const rgb = (channels, alpha) => {
  const values = channels.map(c => Math.round(c*255)).join(',');
  return alpha === undefined ? 'rgb(' + values + ')' : 'rgba(' + values + ',' + alpha + ')';
};
