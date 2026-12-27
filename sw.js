/* Service worker: офлайн + надёжные обновления.
   BUILD подставляется автоматически (tools/bump.js, GitHub Action) — вручную ничего поднимать не нужно. */
const BUILD = 'f3a6a17947';
const CORE = 'nz-core-' + BUILD, DATA = 'nz-data-v1', FONTS = 'nz-fonts-v1';
/* GEN:start (tools/bump.js пересобирает этот блок сам: списки файлов) */
const CORE_FILES = ["index.html","assets/reflections/cross/camera.js","assets/reflections/cross/engraving.js","assets/reflections/cross/mask-field.js","assets/reflections/cross/mask-worker.js","assets/reflections/cross/materials.js","assets/reflections/cross/object-outlines.js","assets/reflections/cross/plate-art.js","assets/reflections/cross/plate-lod.js","assets/reflections/cross/plate-worker.js","assets/reflections/cross/relief.js","assets/reflections/cross/replay-light.js","assets/reflections/cross/study.css","assets/reflections/cross/study.js","assets/reflections/cross/zones.js","assets/reflections/ic-xc-ni-ka.svg","assets/reflections/ic-xc-ni-ka.webp","assets/torch/flame.webp","assets/torch/handle.webp","css/apple.css","css/armenian.css","css/atlas.css","css/audio-library.css","css/audit-fixes.css","css/base.css","css/compare.css","css/contact.css","css/cross-perf.css","css/cross.css","css/dawn.png","css/effects.css","css/final.css","css/fixes.css","css/fonts.css","css/fonts/literata-cyrillic.woff2","css/fonts/literata-italic-cyrillic.woff2","css/fonts/literata-italic-latin.woff2","css/fonts/literata-latin-ext.woff2","css/fonts/literata-latin.woff2","css/fonts/manrope-cyrillic.woff2","css/fonts/manrope-latin-ext.woff2","css/fonts/manrope-latin.woff2","css/fonts/montserrat-400.woff2","css/fonts/montserrat-600.woff2","css/fonts/montserrat-italic-400.woff2","css/fonts/noto-sans-armenian-300.woff2","css/fonts/noto-sans-armenian-400.woff2","css/fonts/noto-sans-armenian-500.woff2","css/fonts/noto-serif-armenian-400.woff2","css/fonts/noto-serif-armenian-600.woff2","css/fonts/optima-regular.woff2","css/hy-latin.css","css/interaction.css","css/lamplight.css","css/layout.css","css/likes.css","css/mobile-nav-b.css","css/mobile-stability.css","css/offline.css","css/optima.css","css/perf.css","css/plan.css","css/polish.css","css/premium.css","css/reader.css","css/refine.css","css/smooth-edges.css","css/torch.css","css/tour.css","css/translation-guide.css","css/vahe-finish.css","css/verse-tools.css","icons/apple-touch-icon.png","icons/bible-192.png","icons/bible-512.png","icons/bible-mask.png","icons/bible-tab.png","icons/bible-tab.svg","icons/bible-touch.png","icons/cross.webp","icons/favicon-48.png","icons/icon-192.png","icons/icon-512.png","icons/jerusalem.svg","icons/maskable-512.png","js/android-back.js","js/app.js","js/apple.js","js/atlas-data.js","js/atlas.js","js/audio-catalog-v2.js","js/audio-catalog.js","js/audio-fade-coverage.js","js/audio-library-v2.js","js/audio-player-v2.js","js/audio-premium-ranges.js","js/audio-premium-template.js","js/audio-progress.js","js/audio-v2-core.js","js/audio-virtual-fades.js","js/contact.js","js/hints.js","js/hy-latin.js","js/install.js","js/lamplight.js","js/mobile-glass.js","js/mobile-nav-b.js","js/offline.js","js/parallels-i18n.js","js/parallels-verses.js","js/parallels.js","js/phone-portrait.js","js/plan.js","js/premium.js","js/rail-close.js","js/reader-focus.js","js/reader.js","js/ready.js","js/scroll-blur.js","js/scroll-lock.js","js/scroll-reveal.js","js/smooth-scroll.js","js/soundscape.js","js/sw.js","js/taps.js","js/theme-policy.js","js/torch-flame.js","js/torch.js","js/tour.js","js/translation-info.js","js/ui-polish.js","js/verse-tools.js","manifest-de.webmanifest","manifest-en.webmanifest","manifest-hy.webmanifest","manifest-phone-de.webmanifest","manifest-phone-en.webmanifest","manifest-phone-hy.webmanifest","manifest-phone.webmanifest","manifest.webmanifest"];
const TFILES = {"arar":["data/arar/1cor.js","data/arar/1jn.js","data/arar/1pet.js","data/arar/1th.js","data/arar/1tim.js","data/arar/2cor.js","data/arar/2jn.js","data/arar/2pet.js","data/arar/2th.js","data/arar/2tim.js","data/arar/3jn.js","data/arar/acts.js","data/arar/col.js","data/arar/eph.js","data/arar/gal.js","data/arar/heb.js","data/arar/jas.js","data/arar/jn.js","data/arar/jude.js","data/arar/lk.js","data/arar/mk.js","data/arar/mt.js","data/arar/phil.js","data/arar/phlm.js","data/arar/rev.js","data/arar/rom.js","data/arar/tit.js"],"cass":["data/cass/1cor.js","data/cass/1jn.js","data/cass/1pet.js","data/cass/1th.js","data/cass/1tim.js","data/cass/2cor.js","data/cass/2jn.js","data/cass/2pet.js","data/cass/2th.js","data/cass/2tim.js","data/cass/3jn.js","data/cass/acts.js","data/cass/col.js","data/cass/eph.js","data/cass/gal.js","data/cass/heb.js","data/cass/jas.js","data/cass/jn.js","data/cass/jude.js","data/cass/lk.js","data/cass/mk.js","data/cass/mt.js","data/cass/phil.js","data/cass/phlm.js","data/cass/rev.js","data/cass/rom.js","data/cass/tit.js"],"chrysostom":["data/chrysostom/1cor.json","data/chrysostom/1th.json","data/chrysostom/1tim.json","data/chrysostom/2cor.json","data/chrysostom/2th.json","data/chrysostom/2tim.json","data/chrysostom/acts.json","data/chrysostom/col.json","data/chrysostom/eph.json","data/chrysostom/gal.json","data/chrysostom/heb.json","data/chrysostom/jn.json","data/chrysostom/mt.json","data/chrysostom/phil.json","data/chrysostom/phlm.json","data/chrysostom/rom.json","data/chrysostom/tit.json"],"comm":["data/comm/1cor.json","data/comm/1jn.json","data/comm/1pet.json","data/comm/1th.json","data/comm/1tim.json","data/comm/2cor.json","data/comm/2jn.json","data/comm/2pet.json","data/comm/2th.json","data/comm/2tim.json","data/comm/3jn.json","data/comm/acts.json","data/comm/col.json","data/comm/de/1cor.json","data/comm/de/1jn.json","data/comm/de/1pet.json","data/comm/de/1th.json","data/comm/de/1tim.json","data/comm/de/2cor.json","data/comm/de/2jn.json","data/comm/de/2pet.json","data/comm/de/2th.json","data/comm/de/2tim.json","data/comm/de/3jn.json","data/comm/de/acts.json","data/comm/de/col.json","data/comm/de/eph.json","data/comm/de/gal.json","data/comm/de/heb.json","data/comm/de/jas.json","data/comm/de/jn.json","data/comm/de/jude.json","data/comm/de/lk.json","data/comm/de/mk.json","data/comm/de/mt.json","data/comm/de/phil.json","data/comm/de/phlm.json","data/comm/de/rev.json","data/comm/de/rom.json","data/comm/de/tit.json","data/comm/en/1cor.json","data/comm/en/1jn.json","data/comm/en/1pet.json","data/comm/en/1th.json","data/comm/en/1tim.json","data/comm/en/2cor.json","data/comm/en/2jn.json","data/comm/en/2pet.json","data/comm/en/2th.json","data/comm/en/2tim.json","data/comm/en/3jn.json","data/comm/en/acts.json","data/comm/en/col.json","data/comm/en/eph.json","data/comm/en/gal.json","data/comm/en/heb.json","data/comm/en/jas.json","data/comm/en/jn.json","data/comm/en/jude.json","data/comm/en/lk.json","data/comm/en/mk.json","data/comm/en/mt.json","data/comm/en/phil.json","data/comm/en/phlm.json","data/comm/en/rev.json","data/comm/en/rom.json","data/comm/en/tit.json","data/comm/eph.json","data/comm/gal.json","data/comm/heb.json","data/comm/hy/1cor.json","data/comm/hy/1jn.json","data/comm/hy/1pet.json","data/comm/hy/1th.json","data/comm/hy/1tim.json","data/comm/hy/2cor.json","data/comm/hy/2jn.json","data/comm/hy/2pet.json","data/comm/hy/2th.json","data/comm/hy/2tim.json","data/comm/hy/3jn.json","data/comm/hy/acts.json","data/comm/hy/col.json","data/comm/hy/eph.json","data/comm/hy/gal.json","data/comm/hy/heb.json","data/comm/hy/jas.json","data/comm/hy/jn.json","data/comm/hy/jude.json","data/comm/hy/lk.json","data/comm/hy/mk.json","data/comm/hy/mt.json","data/comm/hy/phil.json","data/comm/hy/phlm.json","data/comm/hy/rev.json","data/comm/hy/rom.json","data/comm/hy/tit.json","data/comm/jas.json","data/comm/jn.json","data/comm/jude.json","data/comm/lk.json","data/comm/mk.json","data/comm/mt.json","data/comm/phil.json","data/comm/phlm.json","data/comm/rev.json","data/comm/rom.json","data/comm/tit.json"],"elb":["data/elb/1cor.js","data/elb/1jn.js","data/elb/1pet.js","data/elb/1th.js","data/elb/1tim.js","data/elb/2cor.js","data/elb/2jn.js","data/elb/2pet.js","data/elb/2th.js","data/elb/2tim.js","data/elb/3jn.js","data/elb/acts.js","data/elb/col.js","data/elb/eph.js","data/elb/gal.js","data/elb/heb.js","data/elb/jas.js","data/elb/jn.js","data/elb/jude.js","data/elb/lk.js","data/elb/mk.js","data/elb/mt.js","data/elb/phil.js","data/elb/phlm.js","data/elb/rev.js","data/elb/rom.js","data/elb/tit.js"],"nasb":["data/nasb/1cor.js","data/nasb/1jn.js","data/nasb/1pet.js","data/nasb/1th.js","data/nasb/1tim.js","data/nasb/2cor.js","data/nasb/2jn.js","data/nasb/2pet.js","data/nasb/2th.js","data/nasb/2tim.js","data/nasb/3jn.js","data/nasb/acts.js","data/nasb/col.js","data/nasb/eph.js","data/nasb/gal.js","data/nasb/heb.js","data/nasb/jas.js","data/nasb/jn.js","data/nasb/jude.js","data/nasb/lk.js","data/nasb/mk.js","data/nasb/mt.js","data/nasb/phil.js","data/nasb/phlm.js","data/nasb/rev.js","data/nasb/rom.js","data/nasb/tit.js"],"rbo":["data/rbo/1chr.js","data/rbo/1cor.js","data/rbo/1jn.js","data/rbo/1kgs.js","data/rbo/1pet.js","data/rbo/1sam.js","data/rbo/1th.js","data/rbo/1tim.js","data/rbo/2chr.js","data/rbo/2cor.js","data/rbo/2jn.js","data/rbo/2kgs.js","data/rbo/2pet.js","data/rbo/2sam.js","data/rbo/2th.js","data/rbo/2tim.js","data/rbo/3jn.js","data/rbo/acts.js","data/rbo/amos.js","data/rbo/col.js","data/rbo/dan.js","data/rbo/deut.js","data/rbo/eccl.js","data/rbo/eph.js","data/rbo/esth.js","data/rbo/ex.js","data/rbo/ezek.js","data/rbo/ezra.js","data/rbo/gal.js","data/rbo/gen.js","data/rbo/hab.js","data/rbo/hag.js","data/rbo/heb.js","data/rbo/hos.js","data/rbo/isa.js","data/rbo/jas.js","data/rbo/jer.js","data/rbo/jn.js","data/rbo/job.js","data/rbo/joel.js","data/rbo/jonah.js","data/rbo/josh.js","data/rbo/jude.js","data/rbo/judg.js","data/rbo/lam.js","data/rbo/lev.js","data/rbo/lk.js","data/rbo/mal.js","data/rbo/mic.js","data/rbo/mk.js","data/rbo/mt.js","data/rbo/nah.js","data/rbo/neh.js","data/rbo/num.js","data/rbo/obad.js","data/rbo/phil.js","data/rbo/phlm.js","data/rbo/prov.js","data/rbo/ps.js","data/rbo/rev.js","data/rbo/rom.js","data/rbo/ruth.js","data/rbo/song.js","data/rbo/tit.js","data/rbo/zech.js","data/rbo/zeph.js"],"syn":["data/syn/1chr.js","data/syn/1cor.js","data/syn/1jn.js","data/syn/1kgs.js","data/syn/1macc.js","data/syn/1pet.js","data/syn/1sam.js","data/syn/1th.js","data/syn/1tim.js","data/syn/2chr.js","data/syn/2cor.js","data/syn/2ezra.js","data/syn/2jn.js","data/syn/2kgs.js","data/syn/2macc.js","data/syn/2pet.js","data/syn/2sam.js","data/syn/2th.js","data/syn/2tim.js","data/syn/3ezra.js","data/syn/3jn.js","data/syn/3macc.js","data/syn/acts.js","data/syn/amos.js","data/syn/bar.js","data/syn/col.js","data/syn/dan.js","data/syn/deut.js","data/syn/eccl.js","data/syn/eph.js","data/syn/epjer.js","data/syn/esth.js","data/syn/ex.js","data/syn/ezek.js","data/syn/ezra.js","data/syn/gal.js","data/syn/gen.js","data/syn/hab.js","data/syn/hag.js","data/syn/heb.js","data/syn/hos.js","data/syn/isa.js","data/syn/jas.js","data/syn/jdt.js","data/syn/jer.js","data/syn/jn.js","data/syn/job.js","data/syn/joel.js","data/syn/jonah.js","data/syn/josh.js","data/syn/jude.js","data/syn/judg.js","data/syn/lam.js","data/syn/lev.js","data/syn/lk.js","data/syn/mal.js","data/syn/mic.js","data/syn/mk.js","data/syn/mt.js","data/syn/nah.js","data/syn/neh.js","data/syn/num.js","data/syn/obad.js","data/syn/phil.js","data/syn/phlm.js","data/syn/prov.js","data/syn/ps.js","data/syn/rev.js","data/syn/rom.js","data/syn/ruth.js","data/syn/sir.js","data/syn/song.js","data/syn/tit.js","data/syn/tob.js","data/syn/wis.js","data/syn/zech.js","data/syn/zeph.js"]};
/* GEN:end */
/* Тексты (data/<перевод>/<книга>.js) и звуки в установке НЕ скачиваются: читаются по мере открытия и оседают в отдельном кэше.
   Скачать всё заранее можно кнопкой «Офлайн» в настройках. */
const DATA_FILES = ["assets/audio/bell.mp3", "assets/audio/birds.mp3", "assets/audio/bolt.mp3", "assets/audio/wind.mp3"];
const FONT_CORE = "https://fonts.googleapis.com/css2?family=Noto+Serif+Armenian:wght@400;600&family=Manrope:wght@400;500;600&family=Noto+Sans+Armenian:wght@400;500&display=swap";
/* для офлайн-сохранения: Literata, основной набор и шрифты из выбора в настройках */
const FONT_CSS = ["https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&display=swap", FONT_CORE, "https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=EB+Garamond:ital,wght@0,400;0,600;1,400&family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=PT+Serif:ital,wght@0,400;0,700;1,400&family=Spectral:ital,wght@0,400;0,600;1,400&family=Alegreya:ital,wght@0,400;0,600;1,400&family=Philosopher:ital,wght@0,400;0,700;1,400&family=Old+Standard+TT:ital,wght@0,400;0,700;1,400&family=Marck+Script&family=Inter:wght@400;500&display=swap"];
const KEEP = /\/\* (latin|cyrillic|armenian) \*\//;
const NAV_TIMEOUT = 4000;
const isAsset = u => /\.(css|js)$/.test(u);

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CORE);
    // The cache name already identifies the build. Store each core asset once.
    await Promise.all(CORE_FILES.map(async u => {
      const r = await fetch(new Request(u, {cache: 'reload'}));
      if (!r.ok) throw new Error(u + ' ' + r.status);
      await c.put(u, r);
    }));
    /* перенос уже скачанных данных и звуков из старых кэшей (чтобы у прежних пользователей офлайн не пропал) */
    try {
      const dc = await caches.open(DATA);
      for (const k of await caches.keys()) {
        if (!k.startsWith('nz-core-') || k === CORE) continue;
        const old = await caches.open(k);
        for (const rq of await old.keys()) {
          if (/\/(data|assets)\//.test(new URL(rq.url).pathname) && !(await dc.match(rq))) { const r = await old.match(rq); if (r) await dc.put(rq, r); }
        }
      }
    } catch (_) {}
    /* основные шрифты (Literata и армянские) кладём в кэш сразу, остальное — по мере использования */
    try { const fc2 = await caches.open(FONTS); await Promise.all(FONT_CSS.slice(0, 2).map(u => saveFontCss(fc2, u).catch(() => {}))); } catch (_) {}
    await self.skipWaiting(); /* новая версия включается сразу, а не «когда закроют все вкладки» */
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('nz-core-') && k !== CORE) await caches.delete(k);
    await self.clients.claim();
    /* переход со старой схемы (data/bible-xxx.js целиком): удаляем старые файлы и докачиваем те же переводы по книгам,
       чтобы у тех, кто сохранял тексты для офлайна, они остались сохранёнными */
    try {
      const dc = await caches.open(DATA), had = new Set();
      for (const rq of await dc.keys()) { const pn = new URL(rq.url).pathname, m = /\/data\/bible-(\w+)\.js$/.exec(pn); if (m) { had.add(m[1]); await dc.delete(rq); } else if (/\/assets\/audio\/\w+\.js$/.test(pn)) { had.add('audio'); await dc.delete(rq); } }
      if (had.has('audio')) await Promise.all(DATA_FILES.map(u => dc.add(new Request(u, {cache: 'reload'})).catch(() => {})));
      for (const g of had) if (TFILES[g]) await Promise.all(TFILES[g].map(u => dc.add(new Request(u, {cache: 'reload'})).catch(() => {})));
    } catch (_) {}
  })());
});

/* ---------- Офлайн-чтение: команды от страницы (js/offline.js) ---------- */
const TRANS = ['cass', 'rbo', 'syn', 'arar', 'nasb', 'elb'];
const META = new Request(new URL('offline-meta.json', self.registration.scope).href);
const say = async o => { for (const c of await self.clients.matchAll({includeUncontrolled: true})) c.postMessage(Object.assign({nz: 'offline'}, o)); };
const urlsOf = g => g === 'audio' ? DATA_FILES.filter(u => u.startsWith('assets/')) : TRANS.includes(g) ? (TFILES[g] || []) : [];
async function readMeta() { try { const r = await (await caches.open(DATA)).match(META); return r ? await r.json() : {groups: {}}; } catch (_) { return {groups: {}}; } }
async function writeMeta(m) { await (await caches.open(DATA)).put(META, new Response(JSON.stringify(m), {headers: {'Content-Type': 'application/json'}})); }
async function offStatus() {
  const dc = await caches.open(DATA), fc = await caches.open(FONTS), m = await readMeta(), groups = {};
  for (const g of [...TRANS, 'audio']) { const us = urlsOf(g); let ok = us.length > 0; for (const u of us) if (!(await dc.match(u))) { ok = false; break; } groups[g] = {saved: ok, date: ok ? (m.groups[g] || null) : null}; }
  groups.fonts = {saved: !!(await fc.match(FONT_CSS[0])) && !!m.groups.fonts, date: m.groups.fonts || null};
  const core = await caches.open(CORE);
  const coreReady = !!await core.match('index.html') &&
    !!await core.match('js/reader.js') && !!await core.match('js/app.js');
  return {groups, coreReady, build: BUILD, savedBuild: m.build || null};
}
async function saveFontCss(fc, url) {
  const css = await (await fetch(url)).text();
  await fc.put(url, new Response(css, {headers: {'Content-Type': 'text/css'}}));
  const blocks = css.split(/(?=\/\* [a-z-]+ \*\/)/).filter(b => KEEP.test(b));
  const urls = [...new Set(blocks.flatMap(b => [...b.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1])))];
  await Promise.all(urls.map(u => fc.add(u).catch(() => {})));
}
async function offSave(groups) {
  const dc = await caches.open(DATA), fc = await caches.open(FONTS);
  const tasks = [];
  for (const g of groups) { if (g === 'fonts') FONT_CSS.forEach(url => tasks.push({g, url, font: 1})); else urlsOf(g).forEach(url => tasks.push({g, url})); }
  let done = 0; const failed = new Set(), total = tasks.length;
  await say({type: 'progress', done, total});
  let next = 0;
  const worker = async () => {
    while (next < tasks.length) {
      const t = tasks[next++];
      try { if (t.font) await saveFontCss(fc, t.url); else await dc.add(new Request(t.url, {cache: 'reload'})); } catch (_) { failed.add(t.g); }
      done++; await say({type: 'progress', done, total});
    }
  };
  await Promise.all(Array.from({length: 6}, worker));
  const m = await readMeta(); m.build = BUILD;
  for (const g of groups) if (!failed.has(g)) m.groups[g] = Date.now();
  await writeMeta(m);
  await say({type: 'done', failed: [...failed], status: await offStatus()});
}
async function removeExtraFonts() {
  // Installation and the optional pack share two stylesheets and their font files.
  const fc = await caches.open(FONTS), keep = new Set(FONT_CSS.slice(0, 2));
  for (const url of FONT_CSS.slice(0, 2)) {
    const css = await fc.match(url);
    if (css) for (const match of (await css.text()).matchAll(/url\((https:[^)]+)\)/g)) keep.add(match[1]);
  }
  for (const req of await fc.keys()) if (!keep.has(req.url)) await fc.delete(req);
}
async function offRemove(groups) {
  const dc = await caches.open(DATA), m = await readMeta();
  const keep = new Set([...TRANS, 'audio'].filter(g => !groups.includes(g)).flatMap(urlsOf));
  for (const g of groups) {
    if (g === 'fonts') await removeExtraFonts();
    else for (const u of urlsOf(g)) if (!keep.has(u)) await dc.delete(u);
    delete m.groups[g];
  }
  await writeMeta(m);
  await say({type: 'status', removed: groups, status: await offStatus()});
}
self.addEventListener('message', e => {
  const d = e.data;
  if (d === 'SKIP_WAITING') { self.skipWaiting(); return; }
  if (!d || !d.cmd) return;
  const gs = (d.groups || []).filter(g => TRANS.includes(g) || g === 'audio' || g === 'fonts');
  e.waitUntil((async () => {
    if (d.cmd === 'status') await say({type: 'status', status: await offStatus()});
    else if (d.cmd === 'save') await offSave(gs);
    else if (d.cmd === 'remove') await offRemove(gs);
  })().catch(err => say({type: 'error', message: String(err)})));
});

/* страница: сначала сеть (свежая версия), при медленной сети или офлайне — кэш */
const scopePath = new URL(self.registration.scope).pathname;
const corePaths = new Set(CORE_FILES.map(u => new URL(u, self.registration.scope).pathname));
// Only an actual reader navigation may fall back to the version-matched entry
// written by install. Viewing a manifest, an icon or a book never replaces it.
function readerPath(p) { return p === scopePath || p === scopePath + 'index.html'; }
async function preferNetwork(e, cache, cached, timeout, {store = true} = {}) {
  const hit = await cached;
  const unavailable = () => hit || new Response('Offline', {status: 503});
  const network = fetch(e.request, {cache: 'no-cache'}).then(r => {
    if (r.status >= 500 && hit) return hit;
    if (store) {
      if (r.status === 200) e.waitUntil(cache.put(e.request, r.clone()).catch(() => {}));
      else if (r.status === 404 || r.status === 410) e.waitUntil(cache.delete(e.request).catch(() => {}));
    }
    return r;
  }).catch(unavailable);
  if (!hit) return network;
  // Keep the entire request (including the cache write) alive even when the
  // timeout wins. With no cached copy, wait for the real server response.
  e.waitUntil(network.then(() => {}));
  let timer;
  try { return await Promise.race([network, new Promise(resolve => {timer = setTimeout(() => resolve(hit), timeout);})]); }
  finally { clearTimeout(timer); }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith((async () => {
      const fc = await caches.open(FONTS);
      const hit = await fc.match(req);
      if (hit) return hit;
      try { const r = await fetch(req); if (r.ok || r.type === 'opaque') fc.put(req, r.clone()); return r; }
      catch (_) { return new Response('', {status: 504}); }
    })());
    return;
  }
  if (url.origin !== location.origin || url.pathname.endsWith('.apk') || url.pathname.endsWith('/sw.js')) return;
  const isReflection = url.pathname.includes('/assets/reflections/');
  if (req.mode === 'navigate' && readerPath(url.pathname)) {
    e.respondWith(caches.open(CORE).then(c => preferNetwork(e, c, c.match('index.html'), NAV_TIMEOUT, {store: false})));
    return;
  }
  // Catalog JSON is mutable even when the frontend has not changed.
  if (url.pathname.startsWith(scopePath + 'audio-v2/') && url.pathname.endsWith('.json')) {
    e.respondWith(caches.open(CORE).then(c => preferNetwork(e, c, c.match(req), 3000)));
    return;
  }
  e.respondWith((async () => {
    const isData = /\/(data|assets)\//.test(url.pathname) && !isReflection && !corePaths.has(url.pathname);
    const c = await caches.open(isData ? DATA : CORE);
    // Only bump.js's exact URL for this build aliases its precached base path.
    // An older/newer build or any other query still takes the usual network path.
    const ownVersion = !isData && corePaths.has(url.pathname) && isAsset(url.pathname) && url.search === '?v=' + BUILD;
    const key = ownVersion ? url.origin + url.pathname : req;
    const hit = await c.match(key);
    if (isData && /\/data\//.test(url.pathname)) {   /* тексты: онлайн — свежие сразу, офлайн/медленно — из кэша */
      return preferNetwork(e, c, hit, 3000);
    }
    if (hit) {
      if (isData) e.waitUntil(fetch(req).then(r => { if (r.ok) c.put(req, r); }).catch(() => {}));
      return hit;
    }
    try {                                          /* такого адреса нет в кэше: берём из сети (это новая версия) */
      const r = await fetch(req);
      if (r.ok) c.put(key, r.clone());
      return r;
    } catch (_) {                                  /* офлайн: пробуем без параметров */
      const any = await c.match(req, {ignoreSearch: true});
      return any || new Response('', {status: 504});
    }
  })());
});
