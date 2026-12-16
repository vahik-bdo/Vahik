const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const core = require('../js/audio-v2-core');
global.audioV2Core = core;
const ranges = require('../js/audio-premium-ranges');
test('Production uses v2 and uses confirmed R2 keys', () => {
  const page = read('index.html');
  assert.ok(page.includes('js/audio-library-v2.js'));
  assert.ok(!page.includes('js/audio-library.js'));
  const index = JSON.parse(read('audio-v2/manifest.json'));
  const ids = new Set();
  let chapters = 0;
  for (const item of index.works) {
    const raw = read('audio-v2/works/' + item.id + '.json');
    assert.doesNotMatch(raw, /https?:|localPath|plannedKey|sourceRecording|legacyKeyHint/i);
    const d = JSON.parse(raw);
    assert.equal(d.revisionId, index.revisionId);
    assert.equal(d.work.id, item.id);
    for (const [id, f] of Object.entries(d.files)) {
      assert.equal(f.id, id);
      assert.equal(f.available, true);
      assert.match(f.objectKey, /^[^/]+\/.+[.](opus|mp3)$/i);
      assert.equal(f.url, null);
      assert.equal(f.publicationApproved, true);
      ids.add(id);
    }
    d.tl = core.timeline(d.work, d.files);
    const r = ranges.get(d);
    if (item.collectionKey === 'synodal') {
      for (const c of r.chapters) assert.ok(c.exact && c.end > c.start);
      chapters += r.chapters.length;
    }
  }
  assert.equal(ids.size, index.totals.files);
  assert.equal(index.playableFiles, ids.size);
  assert.equal(index.totals.files, 1887);
  assert.equal(index.works.length, 136);
  assert.equal(chapters, 1361);
});
