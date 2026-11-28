(() => {
  const desktop = matchMedia('(hover:hover) and (pointer:fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion:reduce)');
  const veil = document.getElementById('veil');
  const body = document.body;
  const width = 180, height = 244, wickX = 90, wickY = 99;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const layers = document.createElement('div');

  function makeCanvas(id) {
    const canvas = document.createElement('canvas');
    canvas.id = id;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const context = canvas.getContext('2d');
    if (!context) return null;
    context.scale(dpr, dpr);
    layers.append(canvas);
    return context;
  }

  layers.id = 'torchScene';
  layers.setAttribute('aria-hidden', 'true');
  layers.inert = true;
  const handleLayer = makeCanvas('torchHandle');
  if (!handleLayer) return;
  body.append(layers);

  let sprites, fire, fallback, loading;
  let frame = 0;
  let pointerInside = true;
  let lastTime = 0;
  let elapsed = 0;
  let pointerX, pointerY, anchorX, anchorY;
  let velocityX = 0, velocityY = 0;
  let airflow = 0, tilt = 0, angularVelocity = 0;
  let lastLight = '';
  let nextEmber = 0;
  const embers = new Set();
  const noiseValues = Array.from({length:128}, () => Math.random() * 2 - 1);
  const active = () => desktop.matches && body.classList.contains('candle');
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function noise(t) {
    const index = Math.floor(t);
    const fraction = t - index;
    const weight = fraction * fraction * (3 - 2 * fraction);
    const current = noiseValues[index & 127];
    return current + (noiseValues[(index + 1) & 127] - current) * weight;
  }

  async function loadSprite(name) {
    const image = new Image();
    image.src = new URL('assets/torch/' + name + '.webp', document.baseURI);
    await image.decode();
    return image;
  }

  function paintFire(sprite, time, wind, energy, still) {
    const gust = Math.abs(wind) / 26;
    const length = still ? 69 : 68 + 9 * noise(time * 4.7 + 19) - 9 * gust;
    const breadth = still ? 39 : 39 + 3 * noise(time * 5.9 + 51) + 5 * gust;
    if (fire?.draw(time, wind, energy, still, breadth, length)) return;

    fallback ??= makeCanvas('torchFireFallback');
    if (!fallback) return;
    fallback.clearRect(0, 0, width, height);
    const top = wickY + 10 - length;
    if (still) {
      fallback.drawImage(sprite, wickX - breadth / 2, top, breadth, length);
      return;
    }
    // Sample the same moving air farther back in time for rows higher up the flame.
    const bands = 44;
    for (let i = 0; i < bands; i++) {
      const row = i / bands;
      const rise = 1 - row;
      const phase = time * 4.6 - rise * 3.1;
      const sway = wind * rise ** 1.68 + 8.6 * noise(phase) * rise ** 1.3;
      const stripWidth = breadth * (1 + .14 * noise(phase * 1.7 + 29) * rise);
      const strip = Math.min(sprite.height * (1 - row), sprite.height / bands + 1);
      fallback.drawImage(sprite, 0, row * sprite.height, sprite.width, strip,
        wickX - stripWidth / 2 + sway, top + row * length,
        stripWidth, strip / sprite.height * length);
    }
  }

  function releaseEmber(time, x, y) {
    if (time < nextEmber) return;
    nextEmber = time + .68 + Math.random() * .9;
    const spark = document.createElement('span');
    spark.className = 'torch-ember';
    spark.setAttribute('aria-hidden', 'true');
    spark.style.left = (x + (Math.random() - .5) * 13).toFixed(1) + 'px';
    spark.style.top = (y - 29 - Math.random() * 12).toFixed(1) + 'px';
    body.append(spark);

    const drift = airflow * .55 + (Math.random() - .5) * 22;
    const rise = 34 + Math.random() * 26;
    const glow = spark.animate([
      {offset:0, opacity:0, transform:'none'},
      {offset:.16, opacity:.7, transform:'translate(' + drift * .24 + 'px,' + -rise * .18 + 'px)'},
      {offset:1, opacity:0, transform:'translate(' + drift + 'px,' + -rise + 'px) scale(.35)'},
    ], {duration:640 + Math.random() * 340, easing:'ease-out'});
    embers.add(glow);
    glow.onfinish = glow.oncancel = () => {
      spark.remove();
      embers.delete(glow);
    };
  }

  /* два статичных слоя внутри #veil: большой градиент затемнения и маленькое тёплое пятно */
  let vs = null, vsKey = '';
  function ensureVeil() {
    if (!veil) return null;
    const R = Math.round(clamp(LC.st.d.lsize * .57, 135, 265));
    const key = R + '/' + innerWidth + '/' + innerHeight;
    if (vs && key === vsKey) return vs;
    vsKey = key;
    if (!vs) {
      const mk = cls => { const e = document.createElement('i'); e.className = cls; e.setAttribute('aria-hidden', 'true'); veil.append(e); return e; };
      vs = {main: mk('tv-main'), warm: mk('tv-warm'), mw: 0, mh: 0, ww: 0, wh: 0};
    }
    vs.mw = Math.ceil(innerWidth * 2.4); vs.mh = Math.ceil(innerHeight * 2.4);
    vs.ww = Math.round(R * 1.2); vs.wh = Math.round(R * 1.62);
    const m = vs.main.style, w = vs.warm.style, sh = 'rgba(var(--torch-shade),';
    m.width = vs.mw + 'px'; m.height = vs.mh + 'px';
    m.background = 'radial-gradient(ellipse ' + (R * 1.25).toFixed(1) + 'px ' + (R * 1.28).toFixed(1) + 'px at 50% 50%,transparent 0%,'
      + sh + '.025) 26%,' + sh + '.12) 48%,' + sh + '.32) 76%,' + sh + '.51) 100%)';
    w.width = vs.ww + 'px'; w.height = vs.wh + 'px';
    w.background = 'radial-gradient(ellipse 50% 50% at 50% 50%,rgb(248,171,96) 0%,transparent 100%)';
    return vs;
  }

  function paint(now) {
    frame = 0;
    if (!active() || !sprites || !pointerInside || document.hidden) return;
    const still = reducedMotion.matches || body.classList.contains('calm');
    const dt = lastTime ? clamp((now - lastTime) / 1000, .001, .04) : 1 / 60;
    lastTime = now;
    elapsed += dt;

    const x = LC.tx, y = LC.ty;
    const velocityWeight = 1 - Math.exp(-dt * 14);
    const rawX = clamp((x - (pointerX ?? x)) / dt, -1850, 1850);
    const rawY = clamp((y - (pointerY ?? y)) / dt, -1850, 1850);
    velocityX += (rawX - velocityX) * velocityWeight;
    velocityY += (rawY - velocityY) * velocityWeight;
    pointerX = x;
    pointerY = y;

    // Very short travel keeps the flame usable as a pointer while the handle carries its own inertia.
    const settle = Math.exp(-dt * 29);
    anchorX = still ? x : x + clamp(((anchorX ?? x) - x) * settle, -6, 6);
    anchorY = still ? y : y + clamp(((anchorY ?? y) - y) * settle, -6, 6);
    const wantedAirflow = clamp(-velocityX * .036, -25, 25);
    airflow += (wantedAirflow - airflow) * (1 - Math.exp(-dt * 10));
    const wind = still ? 0 : airflow;

    const angularRest = clamp(velocityX * .00025, -.21, .21) + .026 * noise(elapsed * .77 + 8);
    angularVelocity += ((angularRest - tilt) * 61 - angularVelocity * 12) * dt;
    tilt += angularVelocity * dt;
    const scale = innerHeight < 470 ? .82 : 1;
    const originX = anchorX;
    const originY = anchorY + 6 * scale;
    layers.style.transform = 'translate3d(' + originX.toFixed(1) + 'px,' + originY.toFixed(1)
      + 'px,0) scale(' + scale + ')';

    const energy = still ? .77 : .77 + .15 * noise(elapsed * 5.2 + 63)
      + .09 * noise(elapsed * 9.6 - .6) - .17 * Math.abs(wind) / 25;
    layers.style.setProperty('--torch-glow', (.44 + energy * .48).toFixed(3));
    layers.style.setProperty('--torch-bloom-size', (.9 + energy * .13).toFixed(3));
    layers.style.setProperty('--torch-bloom-drift', (wind * .35).toFixed(1) + 'px');
    /* затемнение вокруг факела: градиенты рисуются ОДИН раз и дальше только двигаются через transform
       (раньше их пересчитывали через CSS-переменные на каждом кадре — это полная перерисовка экрана) */
    const lightX = Math.round(originX + wind * .58 * scale);
    const lightY = Math.round(originY - 68 * scale);
    const flareY = Math.round(originY - 45 * scale);
    const tint = (.018 + energy * .048).toFixed(2);
    const flick = clamp(.76 + energy * .31, .9, 1.1) * scale;
    const vs = ensureVeil();
    if (vs) {
      vs.main.style.transform = 'translate3d(' + (lightX - vs.mw / 2) + 'px,' + (lightY - vs.mh / 2) + 'px,0) scale(' + flick.toFixed(3) + ')';
      vs.warm.style.transform = 'translate3d(' + (lightX - vs.ww / 2) + 'px,' + (flareY - vs.wh / 2) + 'px,0) scale(' + flick.toFixed(3) + ')';
      vs.warm.style.opacity = tint;
    }

    const [handle, flame] = sprites;
    const handleHeight = 123;
    const handleWidth = handle.width / handle.height * handleHeight * 1.4;
    handleLayer.clearRect(0, 0, width, height);
    handleLayer.save();
    handleLayer.translate(wickX, wickY + 4);
    if (!still) {
      handleLayer.rotate(tilt);
      handleLayer.scale(1, 1 + clamp(velocityY * .000035, -.031, .031));
    }
    /* ctx.filter убран: фильтр на canvas каждый кадр считается на CPU и режет FPS */
    handleLayer.drawImage(handle, -handleWidth * .5, -4, handleWidth, handleHeight);
    handleLayer.restore();
    paintFire(flame, elapsed, wind, energy, still);
    if (!still) releaseEmber(elapsed, originX, originY);
    else for (const ember of embers) ember.cancel();
    frame = requestAnimationFrame(paint);
  }

  function sync() {
    if (active() && !loading) {
      loading = Promise.all([loadSprite('handle'), loadSprite('flame')])
        .then(images => {
          sprites = images;
          fire = window.createTorchFlame?.(sprites[1], width, height, dpr, wickX, wickY);
          if (fire) {
            layers.append(fire.canvas);
            fire.canvas.addEventListener('webglcontextlost', () => {
              fire.canvas.remove();
              fire = null;
            }, {once:true});
          }
          sync();
        })
        .catch(() => { /* The existing light remains available if an asset fails to load. */ });
    }

    const ready = active() && !!sprites;
    const visible = ready && pointerInside && !document.hidden;
    body.classList.toggle('desktop-torch', ready);
    layers.classList.toggle('is-visible', visible);
    if (visible && !frame) frame = requestAnimationFrame(paint);
    if (!visible && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      pointerX = pointerY = anchorX = anchorY = undefined;
      lastTime = velocityX = velocityY = airflow = tilt = angularVelocity = 0;
      nextEmber = elapsed + .35;
      for (const ember of embers) ember.cancel();
    }
  }

  document.documentElement.addEventListener('mouseleave', () => { pointerInside = false; sync(); });
  document.documentElement.addEventListener('mouseenter', () => { pointerInside = true; sync(); });
  document.addEventListener('visibilitychange', sync);
  desktop.addEventListener('change', sync);
  new MutationObserver(sync).observe(body, {attributes:true, attributeFilter:['class']});
  sync();
})();
