const fs = require('node:fs'), path = require('node:path');
// Called before esbuild removes generation markers. Also supports bump.js on
// an unminified site, without trying to rewrite JavaScript emitted by esbuild.
module.exports = function writeOfflineSizes(root) {
  const file = path.join(root,'js/offline.js'), source = fs.readFileSync(file,'utf8');
  const marker = /\/\*GEN:sizes\*\/[\s\S]*?\/\*GEN:end\*\//;
  if (!marker.test(source)) return;
  const entries = dir => fs.readdirSync(dir,{withFileTypes:true});
  const bytes = dir => entries(dir).reduce((n,e) => {
    const item = path.join(dir,e.name);
    return n + (e.isDirectory() ? bytes(item) : fs.statSync(item).size);
  },0);
  const data = path.join(root,'data'), sizes = {};
  for (const d of entries(data).filter(e => e.isDirectory()).map(e=>e.name).sort()) sizes[d] = bytes(path.join(data,d));
  const updated = source.replace(marker, ()=>'/*GEN:sizes*/const SIZES='+JSON.stringify(sizes)+';/*GEN:end*/');
  if (updated !== source) fs.writeFileSync(file,updated);
};
