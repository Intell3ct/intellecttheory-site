// Homepage header logo scroll zoom (AJ approved the homepage-logo-zoom-preview
// artifact and picked the Dramatic strength). The sticky header logo scales
// with scroll position: 100% at the top up to 150% over the first ~520px of
// scroll, fully reversible both ways, smoothed with a lerped scroll listener.
// Loaded only on the homepage. Honors prefers-reduced-motion: no zoom at all.
(function () {
  var logo = document.querySelector('.site-header .brand-text');
  if (!logo) return;
  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  var RANGE = 520;      // px of scrolling over which the zoom completes
  var STRENGTH = 0.50;  // Dramatic: 100% -> 150%
  var current = 1, target = 1, raf = null;

  logo.style.willChange = 'transform';

  function targetFromScroll() {
    var p = Math.min(1, Math.max(0, window.scrollY / RANGE));
    return 1 + p * STRENGTH;
  }
  function render() {
    logo.style.transform = 'scale(' + current.toFixed(4) + ')';
  }
  function tick() {
    current += (target - current) * 0.18;
    if (Math.abs(target - current) < 0.0005) {
      current = target; render(); raf = null; return;
    }
    render();
    raf = requestAnimationFrame(tick);
  }
  function kick() {
    target = targetFromScroll();
    if (!raf) raf = requestAnimationFrame(tick);
  }
  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick);
  kick();
})();
