// Две вкладки с общим localStorage: заметки и настройки не должны затирать друг друга.
const {test} = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const VAHETheme = require('../js/theme-policy.js');
const src = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
const m = /class State\{[\s\S]*?\n\}\n/.exec(src);
assert.ok(m, 'class State not found');
function tabs() {
  const mem = new Map();
  const localStorage = {getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v))};
  const make = new Function('localStorage', 'matchMedia', 'navigator', 'screen', 'VAHETheme', m[0] + '; return State;');
  const State = make(localStorage, () => ({matches: false}), {language: 'en'}, {width: 1000, height: 800}, VAHETheme);
  return {State, mem, read: () => JSON.parse(mem.get(State.KEY))};
}
test('note A in tab 1 and note B in tab 2 both survive', () => {
  const {State, read} = tabs();
  const t1 = new State(), t2 = new State();      // обе вкладки открыты с пустым списком
  t1.d.notes.push({id: 1, q: '', t: 'A'}); t1.save();
  t2.d.notes.push({id: 2, q: '', t: 'B'}); t2.save();
  assert.deepEqual(read().notes.map(n => n.t), ['A', 'B']);
  assert.deepEqual(t2.d.notes.map(n => n.t), ['A', 'B']);
});
test('a settings change from a stale tab does not erase notes', () => {
  const {State, read} = tabs();
  const t1 = new State(), t2 = new State();
  t1.d.notes.push({id: 1, q: '', t: 'A'}); t1.save();
  t2.set('size', 24);
  assert.equal(read().notes.length, 1);
  assert.equal(read().size, 24);
});
test('settings changed in another tab are not reverted by a stale tab', () => {
  const {State, read} = tabs();
  const t1 = new State(), t2 = new State();
  t1.set('theme', 'ice'); t2.set('size', 30);
  assert.equal(read().theme, 'ice'); assert.equal(read().size, 30);
});
test('delete and edit in one tab are kept, other tab additions survive', () => {
  const {State, read} = tabs();
  const t1 = new State(); t1.d.notes.push({id: 1, t: 'A'}, {id: 2, t: 'B'}); t1.save();
  const t2 = new State();
  t1.d.notes = t1.d.notes.filter(n => n.id !== 1); t1.save();     // удалили A
  t2.d.notes.find(n => n.id === 2).t = 'B2'; t2.d.notes.push({id: 3, t: 'C'}); t2.save();
  assert.deepEqual(read().notes.map(n => n.t), ['B2', 'C']);
});
test('sync() picks up another tab without losing anything', () => {
  const {State} = tabs();
  const t1 = new State(), t2 = new State();
  t1.d.notes.push({id: 1, t: 'A'}); t1.save();
  t2.sync();
  assert.deepEqual(t2.d.notes.map(n => n.t), ['A']);
});

test('day/night theme preferences merge independently across stale tabs', () => {
  const {State,read}=tabs(), t1=new State(),t2=new State();
  Object.assign(t1.d,VAHETheme.palettePatch('day','ice'));t1.save();
  Object.assign(t2.d,VAHETheme.palettePatch('night','dusk'));t2.save();
  assert.equal(read().dayPalette,'ice');assert.equal(read().nightPalette,'dusk');
  t1.sync();Object.assign(t1.d,VAHETheme.palettePatch('day',''));t1.save();
  assert.equal(read().dayPalette,'');assert.equal(read().nightPalette,'dusk');
});
