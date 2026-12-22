#!/usr/bin/env node
/* Автоверсия сайта. Запуск: node tools/bump.js [папка] (на GitHub запускается сам при каждой выкладке, см. .github/workflows/pages.yml)
   1) пересобирает в sw.js списки файлов (CORE_FILES — интерфейс, TFILES — тексты по книгам)
   2) считает хеш содержимого index.html, css/, js/, иконок, manifest и списков файлов
   3) вписывает хеш в sw.js (const BUILD) и в ?v= у локальных css/js в index.html
   Любая правка кода/стилей/иконок → новый хеш → новый service worker → у всех пользователей подтягивается свежая версия.
   Если файлы не менялись, хеш тот же и ничего не перезаписывается. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const rd = f => fs.readFileSync(path.join(root, f), 'utf8');
const strip = h => h.replace(/(<(?:script|link)[^>]*(?:src|href)="(?:css|js)\/[^"?]+)\?v=[^"]*"/g, '$1"');
const walk = d => fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d), {withFileTypes: true}).flatMap(x => x.isDirectory() ? walk(d + '/' + x.name) : [d + '/' + x.name]) : [];
const manifests = fs.readdirSync(root).filter(file => /^manifest(?:-phone)?(?:-[a-z]{2})?\.webmanifest$/.test(file));
const files = [...manifests, ...walk('css'), ...walk('js'), ...walk('icons'), ...walk('assets/torch'), ...walk('assets/reflections')].sort();

/* списки файлов для service worker */
// Reflection covers and on-demand thematic books are not needed to open the reader or finish SW installation.
// Optional atlas JSON remains in the build hash and is cached on its first request.
const optionalCovers = new Set(['assets/reflections/dttw-cover.jpg', 'assets/reflections/theosis-cover.jpg']);
const CORE = ['index.html', ...files.filter(f => !optionalCovers.has(f) && !f.startsWith('js/atlas-links/') && !f.startsWith('js/atlas-web-links/') && !f.startsWith('js/atlas-odr-links/') && !f.startsWith('js/atlas-maps/') && !f.startsWith('js/atlas-terrain/'))];
const TFILES = {};
if (fs.existsSync(path.join(root, 'data'))) for (const d of fs.readdirSync(path.join(root, 'data'), {withFileTypes: true}))
  if (d.isDirectory()) TFILES[d.name] = walk('data/' + d.name).sort();
const gen = '/* GEN:start (tools/bump.js пересобирает этот блок сам: списки файлов) */\nconst CORE_FILES = ' + JSON.stringify(CORE) + ';\nconst TFILES = ' + JSON.stringify(TFILES) + ';\n/* GEN:end */';

require('./offline-sizes.cjs')(root); // unminified/source runs; the builder already handled minified output

const h = crypto.createHash('sha1');
h.update(strip(rd('index.html')));
// Include mutable catalogues, the actual text bytes (not just their filenames)
// and worker logic without feeding generated values back into their own hash.
const worker = rd('sw.js').replace(/\/\* GEN:start[\s\S]*?\/\* GEN:end \*\//, '').replace(/const BUILD = '[^']*';/, 'const BUILD = "";');
h.update(worker);
for (const f of [...files,...walk('assets/saints'),...walk('audio-v2'),...Object.values(TFILES).flat()].sort()) { h.update(f); h.update(fs.readFileSync(path.join(root, f))); }
h.update(gen);
const build = h.digest('hex').slice(0, 10);

let sw = rd('sw.js');
const sw2 = sw.replace(/\/\* GEN:start[\s\S]*?\/\* GEN:end \*\//, () => gen).replace(/const BUILD = '[^']*';/, `const BUILD = '${build}';`);
let html = rd('index.html');
const html2 = strip(html).replace(/(<(?:script|link)[^>]*(?:src|href)="(?:css|js)\/[^"?]+)"/g, `$1?v=${build}"`);
if (sw2 !== sw) fs.writeFileSync(path.join(root, 'sw.js'), sw2);
if (html2 !== html) fs.writeFileSync(path.join(root, 'index.html'), html2);
console.log('BUILD', build, sw2 !== sw || html2 !== html ? '(обновлено)' : '(без изменений)', '· файлов интерфейса:', CORE.length, '· переводов:', Object.keys(TFILES).map(k => k + ':' + TFILES[k].length).join(' '));
