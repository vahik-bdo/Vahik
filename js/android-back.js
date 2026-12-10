(() => {
  const installed = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches ||
    document.referrer.startsWith('android-app://');
  if (!/Android/i.test(navigator.userAgent) || !installed || !window.CloseWatcher) return;

  const message = {
    ru:'Нажмите «Назад» ещё раз, чтобы выйти.',
    en:'Press Back again to exit.',
    hy:'Դուրս գալու համար կրկին սեղմեք «Հետ»։',
    de:'Drücken Sie erneut auf „Zurück“, um die App zu verlassen.'
  };
  let watcher, toast, timer;
  function arm(event) {
    if (!event.isTrusted || watcher || !navigator.userActivation?.isActive) return;
    clearTimeout(timer);
    toast?.remove();
    watcher = new CloseWatcher();
    watcher.onclose = () => {
      watcher = null;
      toast = document.createElement('div');
      toast.id = 'back-exit-message';
      toast.setAttribute('role','status');
      document.body.append(toast);
      toast.textContent = message[document.documentElement.lang] || message.ru;
      timer = setTimeout(() => toast.remove(), 3000);
    };
  }
  document.addEventListener('click',arm,true);
  document.addEventListener('keydown',arm,true);
  document.addEventListener('pointerup',arm,true);
})();
