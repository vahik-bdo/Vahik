// A single media element survives changes of chapter, panel and language.
function createLibraryPlayer(view) {
  const media = new Audio();
  media.preload = 'none';
  media.crossOrigin = 'anonymous';
  const session = navigator.mediaSession;
  const key = 'vahe-listening-v1';
  const rates = [.75,1,1.25,1.5,1.75,2];
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  let track, awaitingMetadata = false, position = 0, lastWrite = 0, attempt = 0, status = '';
  let rate = rates.includes(saved.rate) ? saved.rate : 1;
  const limit = (n,max) => Number.isFinite(n) ? Math.max(0,Math.min(n,max)) : 0;
  const duration = () => Number.isFinite(media.duration) && media.readyState ? media.duration : track?.seconds || 0;
  const volumeSupported = (() => {
    try { media.volume = .6; return media.volume === .6; } catch { return false; }
  })();
  if (volumeSupported) media.volume = limit(saved.volume ?? 1,1);
  function save() {
    lastWrite = Date.now();
    saved = {id:track?.row.id, position, rate, volume:media.volume, hash:track?.row.sha256};
    try { localStorage.setItem(key,JSON.stringify(saved)); } catch {}
  }
  function neighbor(step) {
    const next = track?.book.collection.queue[track.index+step];
    return next?.url ? next : null;
  }
  function update() {
    view.render({track, position, duration:duration(), rate, rates, volume:media.volume,
      volumeSupported, playing:!media.paused, status, prev:neighbor(-1), next:neighbor(1)});
  }
  function progress() {
    view.time(position,duration());
    if (window.librarySessionActive && duration()) {
      try { session?.setPositionState({duration:duration(),position:limit(position,duration()),playbackRate:rate}); } catch {}
    }
  }
  function seek(n) {
    if (!track) return;
    position = limit(n,duration());
    if (media.readyState && !awaitingMetadata) media.currentTime = position;
    progress();
    save();
  }
  function skip(step) { const next = neighbor(step); if (next) select(next); }
  const actions = {
    play:play, pause:pause, previoustrack:()=>skip(-1), nexttrack:()=>skip(1),
    seekto:e=>seek(e.seekTime), seekbackward:e=>seek(position-(e.seekOffset||15)),
    seekforward:e=>seek(position+(e.seekOffset||15))
  };
  function claim() {
    window.librarySessionActive = true;
    document.dispatchEvent(new Event('library-play'));
    if (!session) return;
    try {
      session.metadata = new MediaMetadata({title:view.label(track), artist:track.row.performer || track.row.author || track.book.collection.name,
        album:track.book.name, artwork:[{src:'icons/bible-512.png',sizes:'512x512',type:'image/png'}]});
    } catch {}
    for (const [name,handler] of Object.entries(actions)) {
      try { session.setActionHandler(name,handler); } catch {}
    }
  }
  function release() {
    if (!window.librarySessionActive) return;
    window.librarySessionActive = false;
    for (const name of Object.keys(actions)) {
      try { session?.setActionHandler(name,null); } catch {}
    }
    if (session) { session.metadata = null; session.playbackState = 'none'; }
    document.dispatchEvent(new Event('library-idle'));
  }
  function pause() {
    attempt++;
    media.pause();
    if (status === 'waiting') status = '';
    if (track) save();
    update();
  }
  function fail(reason) {
    status = reason;
    pause();
    release();
  }
  async function play() {
    if (!track?.url) return;
    if (!media.canPlayType('audio/ogg; codecs="opus"')) return fail('unsupported');
    const token = ++attempt;
    if (media.error || media.src !== track.url) {
      awaitingMetadata = true;
      media.src = track.url;
    }
    if (media.ended || (duration() > 0 && position >= duration())) seek(0);
    media.defaultPlaybackRate = media.playbackRate = rate;
    status = 'waiting';
    claim();
    try {
      const promise = media.play();
      update();
      await promise;
    } catch (error) {
      if (token === attempt) fail(error.name === 'NotAllowedError' ? 'gesture' : 'failed');
    }
  }
  function select(t) {
    if (!t?.url) return;
    if (track === t) return media.paused ? play() : pause();
    attempt++;
    media.pause();
    track = t;
    position = 0;
    save();
    play();
  }
  function restore(data) {
    const next = data.tracks.get(saved.id);
    if (next?.url && next.row.sha256 === saved.hash && (!track || track.url === next.url)) {
      if (!track) position = limit(saved.position,next.seconds || Infinity);
      track = next;
    } else if (track || saved.id) {
      pause();
      release();
      track = null;
      media.removeAttribute('src');
      media.load();
      position = 0;
      status = '';
      save();
    }
    update();
  }
  media.onloadedmetadata = () => {
    if (!track || media.currentSrc !== track.url) return;
    awaitingMetadata = false;
    position = limit(position,duration());
    if (position > 0) media.currentTime = position;
    media.playbackRate = rate;
    update();
  };
  media.ontimeupdate = () => {
    if (awaitingMetadata || !track || !media.readyState || media.currentSrc !== track.url) return;
    // WebKit can resume after a seek without a second playing event.
    if (status === 'waiting' && !media.paused && !media.seeking && media.currentTime > position) {
      status = '';
      update();
    }
    position = media.currentTime;
    progress();
    if (Date.now()-lastWrite > 4000) save();
  };
  media.onplaying = () => {
    if (media.paused) return;
    document.dispatchEvent(new Event('library-play'));
    status = '';
    if (session && window.librarySessionActive) session.playbackState = 'playing';
    update();
  };
  media.onwaiting = () => { if (!media.paused) { status='waiting'; update(); } };
  media.onpause = () => {
    if (!media.paused) return;
    document.dispatchEvent(new Event('library-idle'));
    if (session && window.librarySessionActive) session.playbackState = 'paused';
    if (status === 'waiting') status = '';
    if (track) save();
    update();
  };
  media.onerror = () => {
    if (track && media.error) fail(media.error.code === 3 ? 'decode' : 'failed');
  };
  media.onended = () => {
    if (!media.ended) return;
    if (neighbor(1)) skip(1);
    else { position = 0; pause(); }
  };
  document.addEventListener('visibilitychange',()=>{ if (document.hidden && track) save(); });
  addEventListener('pagehide',()=>{ if (track) save(); });
  return {
    select, restore, update, seek, skip,
    toggle:()=>media.paused ? play() : pause(),
    jump:n=>seek(position+n),
    speed:n=>{ if (rates.includes(n)) { rate = media.playbackRate = n; save(); progress(); } },
    volume:n=>{ if (volumeSupported) { media.volume = limit(n,1); save(); } }
  };
}
