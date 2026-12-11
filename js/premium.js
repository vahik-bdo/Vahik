(() => {
  if (document.documentElement.classList.contains('ios-safari')) return;
  // Современные браузеры привязывают прозрачность к прокрутке в premium.css.
  if (window.CSS?.supports('animation-timeline', 'scroll(root block)')
      && CSS.supports('animation-range', '30px 290px')) return;

  const edge = document.getElementById('ebT');
  if (!edge) return;
  let timer = 0, opacity = -1;
  function updateEdge() {
    timer = 0;
    const progress = Math.max(0, Math.min(1, (scrollY - 30) / 260));
    const next = progress * progress * (3 - 2 * progress);
    if (next === opacity) return;
    opacity = next;
    edge.style.opacity = next;
  }

  function updateAfterScroll() {
    clearTimeout(timer);
    timer = setTimeout(updateEdge, 160);
  }
  updateEdge();
  addEventListener('scroll', updateAfterScroll, { passive: true });
  addEventListener('pageshow', updateAfterScroll);
})();
