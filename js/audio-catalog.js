// Schema v1. Only the manifest can supply a file path.
const audioCatalog = (() => {
  const endpoint = 'https://audio.vahe.app/manifest.json';
  const validText = s => typeof s === 'string' && s.trim() && s.length <= 1024 && !/[\x00-\x1f]/.test(s);
  const number = n => Number.isSafeInteger(n) && n > 0;
  const sum = rows => rows.reduce((n,row) => n + row.seconds, 0);
  const list = v => Array.isArray(v) ? v : [];
  function pathURL(path,collection) {
    if (!validText(path)) return null;
    try {
      const parts = path.split('/').map(part => {
        // Preserve literal percent signs as well as already escaped segments.
        const s = decodeURIComponent(part.replace(/%(?![\da-f]{2})/gi,'%25'));
        if (!validText(s) || /^\.{1,2}$/.test(s) || /[\\/:]/.test(s)) throw Error();
        return s;
      });
      // RBO's original manifest includes a testament folder absent in R2.
      if (collection === 'rbo') {
        if (parts[0] === 'Библия' && parts[1] === 'РБО') {
          if (parts[2] === 'Ветхий Завет' && ['Псалтирь','Псалтырь','Книга притчей Соломоновых','Книга Екклесиаста'].includes(parts[3])) {
            parts.splice(2,1);
          }
          if (parts[2] === 'Псалтирь') parts[2] = 'Псалтырь';
        }
      }
      if (!/\.opus$/i.test(parts.at(-1))) return null;
      return new URL(parts.map(encodeURIComponent).join('/'),endpoint).href;
    } catch { return null; }
  }
  function parse(m) {
    if (m?.schemaVersion !== 1 || m.pathBase !== 'relative_to_manifest' ||
        !Array.isArray(m.files) || !m.collectionTotals || typeof m.collectionTotals !== 'object' ||
        !/^audio\/ogg\s*;\s*codecs="?opus"?$/i.test(m.mimeType)) throw Error('manifest');
    const tracks = new Map(), collections = new Map(), urls = new Set();
    let rejected = 0;
    for (const row of m.files) {
      const url = pathURL(row?.relativePath,row?.collection);
      const unit = row?.homily ?? row?.chapter;
      const wholeBook = row?.collection === 'synodal' && unit == null && row.part == null;
      const extra = row?.completeness === 'edition_supplement' ||
        (unit == null && row?.group === 'Введение');
      if (!url || ![row.id,row.collection,row.bookId,row.book].every(validText) ||
          !number(row.bookNumber) || (!wholeBook && !extra && !number(unit)) ||
          (row.part != null && !number(row.part)) || (row.seconds != null && (!Number.isFinite(row.seconds) || row.seconds <= 0)) ||
          (row.codec != null && row.codec !== 'opus') || row.decodeVerified === false ||
          row.available === false || (row.bytes != null && !number(row.bytes))) { rejected++; continue; }
      if (tracks.has(row.id) || urls.has(url)) throw Error('duplicate');
      urls.add(url);
      const info = m.collectionTotals[row.collection];
      if (!validText(info?.name)) throw Error('collection');
      if (!collections.has(row.collection)) collections.set(row.collection,{
        id:row.collection, name:info.name, books:new Map(), info
      });
      const collection = collections.get(row.collection);
      if (!collection.books.has(row.bookId)) collection.books.set(row.bookId,{
        id:row.bookId, name:row.book, number:row.bookNumber, tracks:[], collection
      });
      const book = collection.books.get(row.bookId);
      if (book.number !== row.bookNumber || book.name !== row.book) throw Error('book');
      const track = {row, book, url, seconds:row.seconds || 0,
        extra, wholeBook, unit:unit ?? null, part:row.part || 0};
      book.tracks.push(track);
      tracks.set(row.id,track);
    }
    if (!tracks.size && m.files.length) throw Error('empty');
    for (const c of collections.values()) {
      const coverage = list(m.bookCoverage?.[c.id]);
      c.books = [...c.books.values()].sort((a,b) => a.number-b.number);
      c.missing = coverage.filter(x => x?.readyFiles === 0 && validText(x.book));
      for (const b of c.books) {
        b.tracks.sort((a,z) => a.extra-z.extra || a.unit-z.unit || a.part-z.part);
        b.seconds = sum(b.tracks);
        b.coverage = coverage.find(x => x?.id ? x.id===b.id : x?.book===b.name);
        b.units = new Map();
        for (const t of b.tracks) {
          const key = t.wholeBook ? 'book' : t.extra ? 'extra' : t.unit;
          if (!b.units.has(key)) b.units.set(key,[]);
          b.units.get(key).push(t);
        }
      }
      c.seconds = sum(c.books);
      c.queue = c.books.flatMap(b => b.tracks);
      c.queue.forEach((t,i) => t.index = i);
    }
    const empty = Object.values(m.collectionTotals).filter(x => x?.files === 0 && validText(x.name));
    return {collections,tracks,empty,rejected};
  }
  return {endpoint, parse};
})();
