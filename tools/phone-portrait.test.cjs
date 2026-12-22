'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),js=read('js/phone-portrait.js');
test('phone manifests request portrait without changing application identity or non-phone orientation',()=>{
 for(const locale of ['','-en','-hy','-de']){
  const common=JSON.parse(read('manifest'+locale+'.webmanifest')),phone=JSON.parse(read('manifest-phone'+locale+'.webmanifest'));
  assert.equal(common.orientation,'any');assert.equal(phone.orientation,'portrait');
  assert.deepEqual({...phone,orientation:'any'},common);
 }
 assert.doesNotMatch(js,/\.lock\s*\(|requestFullscreen\s*\(/);
});
test('phone variants are packaged for offline use but existing non-phone routes stay available',()=>{
 const rx=/\^manifest\(\?:-phone\)\?/;
 for(const tool of ['tools/build.js','tools/bump.js'])assert.match(read(tool),rx);
 assert.ok(read('index.html').includes('phone-portrait.js'));assert.ok(read('assets/saints/folio-v2/mark-credits.html').includes('phone-portrait.js'));
 assert.match(read('js/reader.js'),/VAHEPhone\?\.manifest/);
});
test('the saints shelf keeps its existing buttons, adds a count from the actual catalogue and a descriptive label',()=>{
 const file=read('assets/saints/folio-v2/reader.mjs');assert.match(file,/list\.indexOf\(d\)\+1/);assert.match(file,/'aria-describedby',guide\.id/);
 assert.match(file,/data-saint-id/);assert.match(file,/ArrowRight/);
});
