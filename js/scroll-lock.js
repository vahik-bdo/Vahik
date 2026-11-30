(() => {
  const css = window.CSS;
  const nativePanelLock = css?.supports('overscroll-behavior-y', 'contain')
    && css.supports('selector(:has(*))');

  // В браузерах с поддержкой этих правил прокрутку панелей сдерживает CSS.
  // Обработчики всего документа нужны только для старых браузеров.
  if (!nativePanelLock) {
    const open = '#panel.open,#npanel.open,#ppanel.open,#hpanel.open,#rpanel.open,#xp.open,#brSearch.open,#brHist.open,#brCommentary.open,#modal.open,#brPop.open,#pfm,#lpk';
    const boxes = '#brPop,#panel,#npanel,#ppanel,#hpanel,#rpanel,#xp,#brSearch,#brHist,#brCommentary,.br-com-body,#modal,.br-search-results,.bh-card,.br-guide-scroll';
    let lastY = 0;

    function findScroller(target) {
      for (let el = target; el && el !== document.body; el = el.parentElement) {
        if (!el.matches?.(boxes) || el.scrollHeight <= el.clientHeight + 1) continue;
        if (/^(auto|scroll)$/.test(getComputedStyle(el).overflowY)) return el;
      }
      return null;
    }

    document.addEventListener('touchstart', event => {
      lastY = event.touches[0]?.clientY ?? 0;
    }, { passive: true, capture: true });
    document.addEventListener('touchmove', event => {
      if (!event.cancelable || event.touches.length !== 1 || !document.querySelector(open)) return;
      const y = event.touches[0].clientY;
      const dy = y - lastY;
      lastY = y;
      const target = event.target;
      const scroller = target.closest?.('#brPop.drag') ? null : findScroller(target);
      if (!scroller || (dy > 0 && scroller.scrollTop <= 0)
          || (dy < 0 && scroller.scrollTop >= scroller.scrollHeight - scroller.clientHeight - 1)) {
        event.preventDefault();
      }
    }, { passive: false, capture: true });
  }

  const stop = event => { if (event.cancelable) event.preventDefault(); };
  // Safari сообщает о масштабировании отдельными событиями gesture*.
  for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
    document.addEventListener(type, stop, { passive: false });
  }
  if (!css?.supports('touch-action', 'pan-y')) {
    const stopPinch = event => { if (event.touches.length > 1) stop(event); };
    for (const type of ['touchstart', 'touchmove']) {
      document.addEventListener(type, stopPinch, { passive: false, capture: true });
    }
  }
  document.addEventListener('wheel', event => { if (event.ctrlKey) stop(event); }, { passive: false });
})();
