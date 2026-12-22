/* lskdjf */
(function () {
  var stage = document.querySelector('.stage');
  if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var waiting = false;
  function update() {
    stage.style.transform = 'translate3d(0,' + (-window.scrollY * 0.6) + 'px,0)';
    waiting = false;
  }
  window.addEventListener('scroll', function () {
    if (!waiting) {
      waiting = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
})();

/* fjfjfjkd */
(function () {
  var wrap = document.querySelector('.itch-wrap');
  var frame = document.querySelector('.itch-embed');
  if (!wrap || !frame) return;
  function fit() {
    frame.style.transform = 'scale(' + (wrap.clientWidth / 552) + ')';
  }
  window.addEventListener('resize', fit);
  fit();
})();
