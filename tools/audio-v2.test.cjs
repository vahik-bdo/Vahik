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
      assert.match(f.objectKey, /^[^/]+\/.+[.](opus|mp3|webm)$/i);
      assert.equal(f.url, null);
      assert.equal(f.publicationApproved, true);
      ids.add(id);
    }
    d.tl = core.timeline(d.work, d.files);
    const r = ranges.get(d);
    if (item.collectionKey === 'synodal') {
      for (const [i,c] of r.chapters.entries()) {
        assert.ok(c.exact && c.end > c.start);
        assert.equal(c.position.access,'unit_start');
        assert.equal(c.position.localSec,0);
        assert.equal(c.position.fileId,d.tl.spans[i].fileId);
        assert.ok(Math.abs(c.end-d.tl.spans[i].globalEnd)<1e-6);
      }
      chapters += r.chapters.length;
    }
  }
  assert.equal(ids.size, index.totals.files);
  assert.equal(index.playableFiles, ids.size);
  assert.equal(index.totals.files, 3171);
  assert.equal(index.works.length, 136);
  assert.equal(chapters, 1361);
});

test('Theophylact intro skips preserve chapter, part and resume positions', () => {
  const starts = require('./theophylact-starts.json');
  const progress = require('node:vm').runInNewContext(read('js/audio-progress.js') + ';audioProgress', {
    audioV2Core:core, localStorage:{getItem:()=>null, setItem:()=>{}}
  });
  const checked = new Set();
  const index = JSON.parse(read('audio-v2/manifest.json'));
  for (const item of index.works.filter(w=>w.collectionKey==='theophylact')) {
    const d = JSON.parse(read('audio-v2/works/'+item.id+'.json'));
    const tl = d.tl = core.timeline(d.work,d.files);
    for (const u of Object.values(d.work.units)) {
      for (const s of u.spans || []) {
        if (u.role==='foreword') assert.equal(s.startSec,0);
        if (u.role!=='chapter_part') continue;
        const start = starts[s.fileId] || 0;
        assert.equal(s.startSec,start);
        const p = core.unitEntry(d.work,tl,u.id);
        assert.equal(p.localSec,start);
        if (!start) continue;
        checked.add(p.fileId);
        assert.ok(d.files[p.fileId].revision.durationSec>=90);
        const span = tl.spans[p.queueIndex];
        assert.equal(span.startSec,start);
        assert.equal(p.globalSec,span.globalStart);
        assert.ok(Math.abs(tl.at(p.globalSec).localSec-start)<1e-6);
        const saved = {fileId:p.fileId,revisionId:d.files[p.fileId].revision.id};
        assert.equal(progress.resolve(d,{...saved,position:start+3}).localSec,start+3);
        assert.ok(Math.abs(progress.resolve(d,{...saved,position:0}).localSec-start)<1e-6);
        assert.equal(progress.resolve(d,{...saved,revisionId:'unknown',position:0}).unknown,true);
        const next = tl.spans[p.queueIndex+1];
        if (next) {
          const at = tl.at(span.globalEnd);
          assert.equal(at.fileId,next.fileId);
          assert.ok(Math.abs(at.localSec-next.startSec)<1e-6);
        }
      }
    }
    const chapters = ranges.get(d).chapterQueue;
    for (const [i,c] of chapters.entries()) {
      if (item.bookKey==='mt' && c.chapter===1) {
        // Matthew 1:18–20 is absent. Never report a complete chapter.
        assert.equal(c.status,'partial');
        assert.equal(c.exact,false);
        assert.equal(c.position.globalSec,0);
      } else assert.ok(c.exact && c.end>c.start);
      if (i+1 < chapters.length) {
        const next = ranges.step(d,c.position,{chapter:c.chapter},1);
        assert.equal(next.position.globalSec,chapters[i+1].start);
      }
    }
  }
  assert.equal(checked.size,Object.keys(starts).length);
});
