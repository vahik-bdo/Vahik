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
  function arm() {
    if (watcher || timer !== null || document.hidden) return;
    watcher = new CloseWatcher();
    watcher.onclose = () => {
      watcher = null;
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
