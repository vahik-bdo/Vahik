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
  // Крест матовый, «резная кость» в цветах сайта (на главной и в 3D):
  // finish — цвет фона в углублениях, edgeTint — цвет выпуклого рисунка.
  const base = materials.get(theme) ?? fallback;
  const paper = fromHex(palette?.background);
  const background = paper ?? base.room;
  const accent = fromHex(palette?.accent) ?? base.finish;
  const day = paper ? luminance(paper) > .58 : base.daylight;
  const room = paper ? mixColor(paper, day ? [1,1,1] : [.1,.1,.12], day ? .12 : .24) : base.room;
  const recess = day ? mixColor(accent, [.16,.12,.11], .22) : mixColor(background, accent, .17);
  const raised = day ? mixColor(background, accent, .10) : mixColor([.90,.88,.84], accent, .16);
  return finishMaterial(recess, raised, room,
    accent.map(channel => channel*(day ? .05 : .15)), day ? 1.24 : 1.12);
}

export const rgb = channels => 'rgb(' + channels.map(c => Math.round(c*255)).join(',') + ')';
