// IntellectTheory /card — welcome gate, sliding drawer, flowing wave lines.
// Loaded in <head> without defer so the .js class lands before first paint:
// without JavaScript the page falls back to one readable contact page.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  var body = document.body;

  /* ---------------- Flowing wave lines ---------------- */
  var cv = document.getElementById('waves');
  if (cv) {
    var ctx = cv.getContext('2d');
    var W = 0, H = 0;
    // Speeds are rad/s — the preview flow, sped up a bit at AJ's word (Dec 18, 2026).
    var lines = [
      { fy: 0.332, amp: 20, alpha: 0.16, w: 3.5, sp: 0.88, len: 0.0038 },
      { fy: 0.450, amp: 24, alpha: 0.22, w: 3.5, sp: 0.67, len: 0.0031 },
      { fy: 0.569, amp: 26, alpha: 0.30, w: 4.0, sp: 0.54, len: 0.0027 }
    ];
    var band = { fy: 0.705, amp: 30, alpha: 0.28, sp: 0.45, len: 0.0023 };

    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.round(window.innerWidth * dpr);
      H = Math.round(window.innerHeight * dpr);
      cv.width = W;
      cv.height = H;
    }
    function waveY(cfg, x, t) {
      var sx = W / 780, sy = H / 1688;
      return cfg.fy * H
        + Math.sin(x * cfg.len / sx + t * cfg.sp) * cfg.amp * sy
        + Math.sin(x * cfg.len * 0.43 / sx - t * cfg.sp * 0.62) * cfg.amp * 0.55 * sy;
    }
    function draw(t) {
      var sy = H / 1688;
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = 'round';
      for (var i = 0; i < lines.length; i++) {
        var cfg = lines[i];
        ctx.beginPath();
        for (var x = 0; x <= W; x += 8) {
          var y = waveY(cfg, x, t);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(34,96,76,' + cfg.alpha + ')';
        ctx.lineWidth = cfg.w * sy;
        ctx.stroke();
      }
      ctx.beginPath();
      for (var bx = 0; bx <= W; bx += 8) {
        var by = waveY(band, bx, t);
        if (bx === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
      }
      ctx.strokeStyle = 'rgba(34,96,76,0.45)';
      ctx.lineWidth = 4 * sy;
      ctx.stroke();
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fillStyle = 'rgba(127,191,174,' + band.alpha + ')';
      ctx.fill();
    }
    size();
    window.addEventListener('resize', function () { size(); if (reduceMotion) draw(1.2); });
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      draw(1.2); // one still frame
    } else {
      var start = performance.now();
      (function loop(now) {
        draw((now - start) / 1000);
        requestAnimationFrame(loop);
      })(start);
    }
  }

  /* ---------------- Welcome gate + drawer ---------------- */
  var enterBtn = document.getElementById('enterBtn');
  var toggleBtn = document.getElementById('toggleBtn');
  var toggleLabel = document.getElementById('toggleLabel');
  var toggleIcon = document.getElementById('toggleIcon');
  var scrim = document.getElementById('scrim');
  var drawer = document.getElementById('drawer');

  function setDrawer(open) {
    body.classList.toggle('drawer-open', open);
    if (!open) body.classList.remove('details-open');
    if (drawer) {
      // The tray always lands on the contact panel, never mid-swipe.
      if (open) drawer.scrollLeft = 0;
      else setTimeout(function () { drawer.scrollLeft = 0; }, 850);
    }
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggleLabel.textContent = open ? 'Close' : 'Menu';
    toggleIcon.textContent = open ? '×' : '≡';
    if (drawer) drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (!open && body.classList.contains('entered')) {
      // Closing the tray returns to the Welcome gate, never a blank page.
      body.classList.remove('entered');
      if (enterBtn) enterBtn.focus();
    }
  }
  if (drawer) drawer.setAttribute('aria-hidden', 'true');

  if (enterBtn) {
    enterBtn.addEventListener('click', function () {
      body.classList.add('entered');
      setDrawer(true);
      toggleBtn.focus();
    });
  }
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      setDrawer(!body.classList.contains('drawer-open'));
    });
  }
  if (scrim) {
    scrim.addEventListener('click', function () { setDrawer(false); });
  }

  /* ---------------- Details view (phones: its own full-screen view) ---------------- */
  var detailsBtn = document.getElementById('detailsBtn');
  var detailsClose = document.getElementById('detailsClose');
  function setDetails(open) {
    body.classList.toggle('details-open', open);
    if (open && detailsClose) detailsClose.focus();
    if (!open && detailsBtn) detailsBtn.focus();
  }
  if (detailsBtn) {
    detailsBtn.addEventListener('click', function (e) {
      e.preventDefault();
      setDetails(true);
    });
  }
  if (detailsClose) {
    detailsClose.addEventListener('click', function () { setDetails(false); });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (body.classList.contains('details-open')) setDetails(false);
    else if (body.classList.contains('drawer-open')) setDrawer(false);
  });
});
