// node --test tools/audio-catalog.test.cjs
// Optional: AUDIO_MANIFEST=/path/outside/repo/manifest.json node --test tools/audio-catalog.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {parse} = vm.runInNewContext(fs.readFileSync(require.resolve('../js/audio-catalog.js'),'utf8')+';audioCatalog',{URL});
const sample = (id, overrides={})=>({
  collection:'c', book:'Book', bookId:'book', bookNumber:1, chapter:1, id,
  codec:'opus', bytes:1024, decodeVerified:true, relativePath:id+'.opus', seconds:12, ...overrides
});
const manifest = (...files)=>({schemaVersion:1,pathBase:'relative_to_manifest',mimeType:'audio/ogg; codecs=opus',
  files,collectionTotals:{c:{name:'Sample'}}});
test('allows playback regardless of distribution metadata',()=>{
  for (const publicDistribution of [undefined,false,true]) {
    const m = manifest(sample('a',{publicDistribution}));
    m.publicDistribution=false;
    assert.ok(parse(m).tracks.get('a').url);
  }
});
test('uses only encoded relative paths on the audio origin',()=>{
  const url = relativePath=>parse(manifest(sample('a',{publicDistribution:true,relativePath}))).tracks.get('a').url;
  assert.equal(url('Путь/А %20#?%.opus'),'https://audio.vahe.app/%D0%9F%D1%83%D1%82%D1%8C/%D0%90%20%20%23%3F%25.opus');
  for (const path of ['/a.opus','../a.opus','https://evil.test/a.opus','%2e%2e/a.opus','a%2fb.opus','x.html']) assert.throws(()=>url(path));
});
test('rejects malformed data, duplicate IDs and invalid durations',()=>{
  assert.throws(()=>parse({}));
  assert.throws(()=>parse(manifest(sample('id'),sample('id'))));
  assert.equal(parse(manifest(sample('a'),sample('b',{seconds:Infinity}),sample('c',{available:false}))).rejected,2);
});
test('sorts numerically with supplements at the end of their own book',()=>{
  const c = parse(manifest(sample('z',{bookId:'other',bookNumber:2}),sample('s',{completeness:'edition_supplement'}),
    sample('c',{chapter:10}),sample('b',{chapter:2,part:10}),sample('a',{chapter:2,part:2}))).collections.get('c');
  assert.equal(c.queue.map(a=>a.row.id).join(''),'abcsz');
  assert.equal(c.books[0].seconds,48);
});
test('compare all metadata with supplied manifest', {skip:!process.env.AUDIO_MANIFEST},()=>{
  const m = JSON.parse(fs.readFileSync(process.env.AUDIO_MANIFEST,'utf8'));
  const {collections,tracks,rejected} = parse(m);
  assert.equal(rejected,0);
  assert.equal(tracks.size,m.files.length);
  for (const [key,total] of Object.entries(m.collectionTotals)) {
    const c=collections.get(key);
    assert.equal(c?.queue.length || 0,total.files);
    assert.equal(c?.books.length || 0,total.booksWithFiles);
    if (total.seconds != null) assert.ok(Math.abs((c?.seconds || 0)-total.seconds)<.001);
    for (const a of c?.queue || []) {
      assert.ok(a.url);
      assert.equal(a.book.collection.queue[a.index],a);
    }
  }
});
test('RBO uses the verified R2 directories for legacy and updated paths',()=>{
  for (const folder of ['Псалтирь','Книга притчей Соломоновых','Книга Екклесиаста']) {
    const file = folder==='Псалтирь'?'Псалом 023.opus':'Глава 001.opus';
    const expected = 'Библия/РБО/'+folder.replace('Псалтирь','Псалтырь')+'/'+file;
    for (const relativePath of ['Библия/РБО/Ветхий Завет/'+folder+'/'+file,expected,encodeURI(expected)]) {
      const m = manifest(sample('track',{collection:'rbo',relativePath}));
      m.collectionTotals.rbo = {name:'РБО'};
      assert.equal(decodeURI(parse(m).tracks.get('track').url),'https://audio.vahe.app/'+expected);
    }
  }
});

test('indexes Synodal whole-book recordings separately from chapters',()=>{
  const row = sample('synodal.mt',{
    collection:'synodal', bookId:'mt', chapter:null, homily:null,
    codec:undefined, decodeVerified:undefined, bytes:undefined, seconds:undefined
  });
  const m = manifest(row,sample('invalid',{chapter:null}));
  m.collectionTotals.synodal = {name:'Синодальный перевод'};
  const {tracks,rejected} = parse(m);
  const track = tracks.get(row.id);
  assert.equal(rejected,1);
  assert.equal(track.wholeBook,true);
  assert.equal(track.seconds,0);
  assert.equal(track.book.units.get('book')[0],track);
  assert.equal(track.book.units.has(1),false);
});
