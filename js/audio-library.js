const audioLibrary = (() => {
  const strings = {
    title:['Аудиобиблиотека','Audio library','Ձայնադարան','Audiothek'],
    bible:['Библия','Bible','Աստվածաշունչ','Bibel'],
    commentary:['Толкования','Commentaries','Մեկնություններ','Auslegungen'],
    close:['Закрыть','Close','Փակել','Schließen'],
    back:['Назад','Back','Հետ','Zurück'],
    load:['Загружаем каталог…','Loading library…','Բեռնվում է…','Bibliothek wird geladen…'],
    retry:['Повторить','Retry','Կրկնել','Erneut versuchen'],
    error:['Не удалось загрузить каталог.','Could not load library.','Չհաջողվեց բեռնել։','Laden fehlgeschlagen.'],
    locked:['Записи с замком откроются после подтверждения прав.','Playback awaits distribution clearance.','Լսումը հասանելի կլինի իրավունքների հաստատումից հետո։','Wiedergabe nach Freigabe der Rechte.'],
    none:['Пока нет записей','No recordings yet','Ձայնագրություններ դեռ չկան','Noch keine Aufnahmen'],
    partial:['Неполная запись','Incomplete recording','Թերի ձայնագրություն','Unvollständige Aufnahme'],
    missing:['Пропуски','Missing','Բացակայում է','Fehlend'],
    books:['Книг','Books','Գրքեր','Bücher'],
    count:['Записей','Tracks','Ձայնագրություններ','Aufnahmen'],
    reader:['Читает','Narrator','Ընթերցում է','Gelesen von'],
    source:['Источник','Source','Աղբյուր','Quelle'],
    wholeBook:['Вся книга','Full book','Ամբողջ գիրքը','Ganzes Buch'],
    chapter:['Глава','Chapter','Գլուխ','Kapitel'],
    homily:['Беседа','Homily','Ճառ','Homilie'],
    part:['Часть','Part','Մաս','Teil'],
    play:['Слушать','Play','Լսել','Abspielen'],
    pause:['Пауза','Pause','Դադար','Pause'],
    prev:['Предыдущая запись','Previous track','Նախորդը','Zurück'],
    next:['Следующая запись','Next track','Հաջորդը','Weiter'],
    speed:['Скорость','Speed','Արագություն','Tempo'],
    seek:['Позиция','Position','Դիրք','Position'],
    volume:['Громкость','Volume','Ձայն','Lautstärke'],
    waiting:['Буферизация…','Buffering…','Բեռնում…','Puffern…'],
    failed:['Запись недоступна. Нажмите ▶ для повтора.','Unavailable. Press ▶ to retry.','Անհասանելի է։ Կրկնել ▶','Nicht verfügbar. Erneut mit ▶ versuchen.'],
    gesture:['Нажмите ▶ для продолжения','Press ▶ to continue','Շարունակել ▶','Weiter mit ▶'],
    decode:['Ошибка декодирования Opus','Opus decoding failed','Opus-ի սխալ','Opus-Dekodierfehler'],
    unsupported:['Браузер не поддерживает Ogg Opus','Ogg Opus is not supported','Ogg Opus չի աջակցվում','Ogg Opus wird nicht unterstützt']
  };
  let lang = 0;
  const t = key => strings[key][lang];
  function count(k,n) {
    if (lang) return t(k)+' '+n;
    const forms = k==='books' ? ['книга','книги','книг'] : ['запись','записи','записей'];
    const digit = n%10;
    const form = n%100>=11 && n%100<=14 ? 2 : digit===1 ? 0 : digit>=2 && digit<=4 ? 1 : 2;
    return n+' '+forms[form];
  }
  const text = v => typeof v === 'string' ? v.trim().slice(0,1024) : '';
  const clock = sec => {
    const n = Math.floor(sec), pad = i => String(i).padStart(2,'0');
    return (n>=3600 ? Math.floor(n/3600)+':' : '') + pad(Math.floor(n/60)%60)+':'+pad(n%60);
  };
  const paths = {
    headphones:'M3 15v-3a9 9 0 0 1 18 0v3M3 14q0-2 2-2h1q2 0 2 2v5q0 2-2 2H5q-2 0-2-2zM21 14q0-2-2-2h-1q-2 0-2 2v5q0 2 2 2h1q2 0 2-2z',
    back:'M15 5l-7 7 7 7', close:'M6 6l12 12M6 18L18 6', more:'M9 5l7 7-7 7',
    bible:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    commentary:'M4 5h16v12h-9l-5 4v-4H4zM8 9h8m-8 4h5',
    lock:'M6 10h12v10H6zM8 10V7a4 4 0 1 1 8 0v3',
    prev:'M5 5v14M19 5L8 12l11 7z', next:'M19 5v14M5 5l11 7-11 7z',
    play:'M7 4l13 8-13 8z', pause:'M7 5h3v14H7zM14 5h3v14h-3z',
    volume:'M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12'
  };
  function icon(k) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    const path = document.createElementNS(svg.namespaceURI,'path');
    path.setAttribute('d',paths[k]);
    if (k==='play' || k==='pause') path.setAttribute('fill','currentColor');
    svg.append(path);
    return svg;
  }
  function el(tag,cls,value) {
    const node = document.createElement(tag);
    if (cls) node.className = 'al-'+cls;
    if (value != null) node.textContent = value;
    return node;
  }
  const span = (v,c) => el('span',c,v);
  function button(k,action) {
    const b = el('button',k);
    b.type = 'button';
    b.onclick = action;
    if (paths[k]) b.append(icon(k));
    return b;
  }
  const resume = button('headphones',()=>listen(resume,current));
  resume.id = 'audioReturn';
  resume.hidden = true;
  const dialog = el('dialog');
  dialog.id = 'audioLibrary';
  dialog.setAttribute('aria-labelledby','alTitle');
  const head = el('div','head'), title = el('h2'), body = el('div','body'), foot = el('div','player');
  title.id = 'alTitle';
  title.className = 'in';
  title.setAttribute('aria-live','polite');
  const close = button('close',()=>dialog.close());
  const back = button('back',()=>{
    if (dialog.classList.contains('compact')) dialog.classList.remove('compact');
    else trail.pop();
    draw();
  });
  head.append(back,title,close);
  foot.hidden = true;
  dialog.append(head,body,foot);
  dialog.onclose = () => {
    dialog.classList.remove('compact');
    trigger?.focus({preventScroll:true});
  };
  dialog.onclick = e => {
    if (e.target!==dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
  };
  const label = a => {
    const r = a.row;
    if (a.wholeBook) return t('wholeBook');
    if (a.extra) return text(r.title) || text(r.group);
    const base = r.homily ? t('homily') : text(r.unitLabel) || t('chapter');
    return base+' '+a.unit+(a.part ? ' · '+t('part')+' '+a.part : '');
  };
  let data, loading = false, loaded = 0, trail = [], current, player, active;
  const now = button('now',()=>{
    dialog.classList.remove('compact');
    const b = current.book;
    trail = [b.collection.id,b.id];
    if (b.tracks.some(a=>a.part)) trail.push(current.extra?'extra':current.unit);
    draw();
    active?.scrollIntoView({block:'nearest'});
  });
  const controls = el('div','controls'), timeline = el('div','time'), elapsed = span(), total = span();
  function slider(name,fn) {
    const input = el('input',name);
    input.type = 'range';
    input.step = '.01';
    input.max = 1;
    input.oninput = () => {
      input.style.setProperty('--played',100*input.valueAsNumber/input.max+'%');
      fn(input.valueAsNumber);
    };
    return input;
  }
  const seek = slider('seek',n=>player.seek(n)), volume = slider('volume',n=>player.volume(n));
  const speed = el('select','speed'), prev = button('prev',()=>player.skip(-1)), next = button('next',()=>player.skip(1));
  const play = button('play',()=>player.toggle());
  const jumps = [-15,15].map(n=>{
    const b = button('jump',()=>player.jump(n));
    b.textContent = n<0 ? '−15' : '+15';
    return b;
  });
  const sound = el('label','sound'), message = el('div','message');
  message.setAttribute('role','status');
  sound.append(icon('volume'),volume);
  speed.onchange = () => player.speed(+speed.value);
  timeline.append(elapsed,seek,total);
  controls.append(speed,prev,jumps[0],play,jumps[1],next,sound);
  foot.append(now,timeline,controls,message);
  function time(pos,len) {
    elapsed.textContent = clock(pos);
    total.textContent = len ? clock(len) : '—';
    seek.disabled = !len;
    for (const jump of jumps) jump.disabled = !len;
    seek.max = len;
    seek.value = pos;
    seek.setAttribute('aria-valuetext',clock(pos));
    seek.style.setProperty('--played',(len ? 100*pos/len : 0)+'%');
  }
  function markActive() {
    active?.removeAttribute('aria-current');
    active = [...body.querySelectorAll('[data-track]')].find(b=>b.dataset.track===current?.row.id);
    active?.setAttribute('aria-current','true');
    body.querySelectorAll('[data-track]:enabled').forEach(b=>{
      const playing = b===active && document.documentElement.classList.contains('library-playing');
      if (b.dataset.playing !== String(playing)) {
        b.lastChild.replaceWith(icon(playing?'pause':'play'));
        b.dataset.playing = String(playing);
      }
    });
  }
  function render(s) {
    const changed = current !== s.track;
    current = s.track;
    if (changed) refreshLinks();
    resume.hidden = !s.playing;
    if (current) resume.ariaLabel = resume.title = current.book.name+' · '+label(current);
    foot.hidden = !current;
    document.documentElement.classList.toggle('library-playing',s.playing);
    markActive();
    if (!current) return;
    now.replaceChildren(span(current.book.name),span(label(current)+' · '+current.book.collection.name));
    const action = s.playing ? 'pause' : 'play';
    play.replaceChildren(icon(action));
    for (const [node,k] of [[play,action],[prev,'prev'],[next,'next'],[speed,'speed'],[volume,'volume'],[seek,'seek']]) node.ariaLabel = t(k);
    prev.disabled = !s.prev;
    next.disabled = !s.next;
    if (!speed.length) for (const n of s.rates) speed.add(new Option(n+'×',n));
    speed.value = s.rate;
    volume.value = s.volume;
    volume.style.setProperty('--played',100*s.volume+'%');
    sound.hidden = !s.volumeSupported;
    message.textContent = s.status ? t(s.status) : '';
    time(s.position,s.duration);
  }
  function note(v) { body.append(el('p','note',v)); }
  function section(v) { body.append(el('h3','section',v)); }
  function go(id) { trail.push(id); draw(); }
  function row(name,detail,seconds,action,glyph) {
    const b = button('row',action);
    const content = span(null,'content');
    content.append(span(name,'name'));
    if (detail) content.append(span(detail,'detail'));
    if (glyph) {
      const badge = span(null,'badge');
      badge.append(icon(glyph));
      b.append(badge);
    }
    b.append(content,span(seconds ? clock(seconds) : '','duration'),icon(action?'more':'lock'));
    b.disabled = !action;
    body.append(b);
    return b;
  }
  function credits(a) {
    const r = a.row, c = a.book.collection;
    const author = text(r.trackAuthor) || text(r.author);
    const source = text(r.source) || text(c.info.source);
    return [text(r.translation),author!==c.name && author,text(r.performer) && t('reader')+' '+r.performer,
      source && t('source')+' · '+source, text(r.license)||text(c.info.license),text(r.rights)||text(c.info.rights)].filter(Boolean).join(' · ');
  }
  function showTracks(rows) {
    for (const a of rows) {
      const detail = [!a.extra && a.part && text(a.row.title),credits(a)!==credits(rows[0]) && credits(a)].filter(Boolean).join(' · ');
      const b = row(label(a),detail,a.seconds,a.url ? ()=>player.select(a) : null);
      b.dataset.track = a.row.id;
    }
    markActive();
  }
  function draw() {
    body.replaceChildren();
    body.scrollTop = 0;
    back.disabled = !trail.length && !dialog.classList.contains('compact');
    back.ariaLabel = t('back');
    close.ariaLabel = t('close');
    const c = data?.collections.get(trail[0]);
    const book = c?.books.find(b=>b.id===trail[1]);
    const parts = book?.units.get(trail[2]);
    title.textContent = book?.name || c?.name || t('title');
    if (dialog.classList.contains('compact')) return;
    if (loading) { note(t('load')); return; }
    if (!data) {
      note(t('error'));
      const retry = button('retry',load);
      retry.textContent = t('retry');
      body.append(retry);
      return;
    }
    if (!c) {
      const groups = [...data.collections.values()];
      for (const type of ['bible','commentary']) {
        const items = groups.filter(x=>(x.queue[0].row.translation?'bible':'commentary')===type);
        if (!items.length) continue;
        section(t(type));
        for (const x of items) row(x.name.replace(/^Библия — /,''),count('books',x.books.length)+' · '+count('count',x.queue.length),
          x.seconds,()=>go(x.id),type);
      }
      if (!groups.length) note(t('none'));
      if (groups.some(x=>x.queue.some(a=>!a.url))) note(t('locked'));
      if (data.rejected) note(t('partial')+' · '+data.rejected);
      for (const x of data.empty) note(x.name+' · '+t('none'));
      body.append(el('div','origin',t('source')+' · '+new URL(audioCatalog.endpoint).hostname));
    } else if (!book) {
      const info = credits(c.queue[0]);
      if (info) note(info);
      for (const b of c.books) row(b.name,count('count',b.tracks.length),b.seconds,()=>go(b.id));
      if (c.missing.length) {
        section(t('none'));
        for (const x of c.missing) note(x.book);
      }
    } else {
      const rows = parts || book.tracks;
      const info = credits(rows[0]);
      if (info) note(info);
      if (rows.some(a=>!a.url)) note(t('locked'));
      const cover = book.coverage;
      if (!parts && cover) {
        const missing = [cover.missing,cover.missingHomilies,cover.missingVersesAfterAudioReview].filter(Array.isArray).flat().filter(x=>text(x)||Number.isInteger(x));
        if (missing.length) note(t('missing')+' · '+missing.join(', '));
        if (cover.expectedTracks>book.tracks.length || cover.partIssues?.length) note(t('partial'));
      }
      if (!parts && rows.some(a=>a.part)) {
        for (const [id,list] of book.units) {
          const first = list[0];
          const name = first.extra ? text(first.row.group) : t(first.row.homily?'homily':'chapter')+' '+first.unit;
          row(name,count('count',list.length),list.reduce((n,a)=>n+a.seconds,0),()=>go(id));
        }
      } else showTracks(rows);
    }
  }
  async function load() {
    if (loading) return;
    loading = true;
    draw();
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(),20000);
    try {
      const response = await fetch(audioCatalog.endpoint,{cache:'no-cache',credentials:'omit',redirect:'error',signal:controller.signal});
      if (!response.ok) throw Error('catalog');
      data = audioCatalog.parse(await response.json());
      loaded = Date.now();
      player.restore(data);
    } catch {
      loaded = 0;
    } finally {
      clearTimeout(timer);
      loading = false;
      draw();
      refreshLinks();
    }
  }
  function setLanguage(language) {
    lang = Math.max(0,['ru','en','hy','de'].indexOf(language));
  }

  const ids = {mt:'matt',mk:'mark',lk:'luke',jn:'john','1jn':'1john','2jn':'2john','3jn':'3john',
    '1th':'1thess','2th':'2thess',tit:'titus'};
  const translations = {cass:'cassian',rbo:'rbo',syn:'synodal'};
  const links = new Map();
  let trigger;
  function bookFor(collection,key) {
    return data?.collections.get(collection)?.books.find(b=>b.id===key || b.id===ids[key]);
  }
  function refreshLinks() {
    for (const [node,update] of links) {
      if (node.isConnected) update();
      else links.delete(node);
    }
  }
  function bind(node,language,update) {
    for (const key of links.keys()) if (!key.isConnected) links.delete(key);
    setLanguage(language);
    if (!player) {
      document.body.append(dialog,resume);
      player = createLibraryPlayer({time,render,label});
    }
    links.set(node,update);
    if (data) update();
    if (!loading && (!data || Date.now()-loaded>900000) && !dialog.open) load();
  }
  function listen(b,a) {
    trigger = b;
    trail = [];
    dialog.classList.toggle('compact',!!a);
    draw();
    dialog.showModal();
    if (a && current!==a) player.select(a);
    else if (a && !document.documentElement.classList.contains('library-playing')) player.toggle();
    if (a) play.focus({preventScroll:true});
  }
  function control(node,kind,a) {
    const existing = node.querySelector('.listen-inline');
    if (existing && existing.track===a) return;
    existing?.remove();
    const b = button(kind,()=>listen(b,a));
    b.track = a;
    b.classList.add('listen-inline');
    b.title = b.ariaLabel = a ? t('play')+' · '+a.book.name+' · '+label(a) : t('title');
    b.setAttribute('aria-haspopup','dialog');
    if (kind==='headphones') node.querySelector('.br-src-l').after(b);
    else node.append(b);
  }
  function chapter(node,language,mode,key,n) {
    bind(node,language,()=>{
      const book = bookFor(translations[mode],key);
      const a = book?.units.get(+n)?.[0] || book?.units.get('book')?.[0];
      if (a) control(node,'headphones',a);
      else if (!data && !loading) control(node,'headphones',null);
      else node.querySelector('.listen-inline')?.remove();
    });
  }
  function books(panel,mode) {
    links.set(panel,()=>{
      for (const b of panel.querySelectorAll('[data-nb]')) {
        b.querySelector('svg')?.remove();
        if (bookFor(translations[mode],b.dataset.nb)) b.append(icon('volume'));
      }
    });
    links.get(panel)();
  }
  function commentary(body,language,collection,key,n,v) {
    const author = body.querySelector('.com-auth');
    if (!author) return;
    bind(author,language,()=>{
      const rows = bookFor(collection,key)?.units.get(+n) || [];
      const a = v ? rows.findLast(track=>{
        const range = text(track.row.title).match(/:(\d+)[–-](\d+)/);
        if (!range) return rows.length===1;
        return v >= (track.row.verifiedStartVerse || +range[1]) && v <= +range[2];
      }) : rows[0];
      if (a) control(author,'volume',a);
    });
  }
  window.addEventListener('online',()=>{if (!data && player) load()});
  return {chapter,books,commentary};
})();
