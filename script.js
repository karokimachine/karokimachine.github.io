/* Shared script for the card scroll drift and the itch.io embed. */
/* The card is pinned to the screen. As you scroll it drifts upward at a little over half
   the speed of the page, so it moves less than the scroll and glides away. */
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

/* Scales the itch.io embed (a fixed 552px wide) to fit its box on the card, whatever the screen size. */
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
