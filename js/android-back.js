(() => {
  const installed = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches ||
    document.referrer.startsWith('android-app://');
  if (!document.documentElement.classList.contains('android') || !installed || !window.CloseWatcher) return;

  const message = {
    ru:'Нажмите «Назад» ещё раз, чтобы выйти.',
    en:'Press Back again to exit.',
    hy:'Դուրս գալու համար կրկին սեղմեք «Հետ»։',
    de:'Drücken Sie erneut auf „Zurück“, um die App zu verlassen.'
  };
  let watcher, toast, timer;
  function clearExit() {
    clearTimeout(timer);
    timer = null;
    toast?.remove();
    toast = null;
  }
  // CSS panels do not register a native close request. Hand Android Back
  // to the existing Escape path before resetting scroll or offering exit.
  const overlays = [
    '#brSearch.open','#brCommentary.open','#brHist.open','#brPop.open','#brRail.open',
    '#panel.open','#npanel.open','#ppanel.open','#hpanel.open','#rpanel.open','#xp.open',
    '#vaheMobileMore:not([hidden])','#hlp','#hna.on:not(.leaving)','#modal.open','#lm.open','#ctm.open','#pvSheet.open','#fold.open','#instBox',
    '.tri-ov','#msBar.on','body.zen',
  ].join(',');
  function closeInterface() {
    const audioHost = document.getElementById('vahePremiumHost');
    const audio = audioHost?.checkVisibility?.() && audioHost.shadowRoot?.querySelector('#options:not([hidden]) #rate, .shell:not(.folded) #fold');
    const shadows = [...document.querySelectorAll('.crossw .cross-relief')].map(el=>el.shadowRoot);
    const native = [...document.querySelectorAll('dialog[open]'), ...shadows.flatMap(root=>[...(root?.querySelectorAll('dialog[open]')||[])])]
      .filter(el=>el.getClientRects().length && getComputedStyle(el).visibility!=='hidden').at(-1);
    if (native?.requestClose) { native.requestClose(); return true; }
    if (document.querySelector(overlays) || audio) {
      let active = document.activeElement;
      while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
      const target = document.querySelector(overlays) ? active || document : audio;
      target.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape',code:'Escape',bubbles:true,cancelable:true,composed:true}));
      return true;
    }
    const dock = document.querySelector('#dock.open #dt');
    if (dock) { dock.click(); return true; }
    return false;
  }
  function arm() {
    if (watcher || timer !== null || document.hidden) return;
    watcher = new CloseWatcher();
    watcher.onclose = () => {
      watcher = null;
      if (closeInterface()) { arm(); return; }
      if (scrollY > 2) {
        scrollTo({top:0, behavior:'instant'});
        arm();
        return;
      }
      toast = document.createElement('div');
      toast.id = 'back-exit-message';
      toast.setAttribute('role','status');
      toast.textContent = message[document.documentElement.lang] || message.ru;
      document.body.append(toast);
      // Leave the next Back press to Android while the exit prompt is active.
      timer = setTimeout(() => {
        clearExit();
        arm();
      }, 3000);
    };
  }
  function resetExit() {
    clearExit();
    arm();
  }
  timer = null;
  addEventListener('scroll', () => {
    if (timer !== null && scrollY > 2) resetExit();
  }, {passive:true});
  document.addEventListener('visibilitychange', resetExit);
  arm();
})();
