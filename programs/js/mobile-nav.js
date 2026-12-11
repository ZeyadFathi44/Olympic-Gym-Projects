/* ── Mobile navigation drawer ─────────────────────────────────
   The Programs app has no shell wrapper when opened on its own,
   so it owns the hamburger + overlay behaviour here. When the app
   runs inside the Projects shell, shell.js exposes the same API
   and this file stands out of the way. */
(function () {
  if (typeof window.ogToggleSb !== 'function') {
    window.ogToggleSb = function () {
      if (window.innerWidth < 1020) {
        var open = document.body.classList.toggle('sb-open');
        var ov = document.getElementById('og-sb-overlay');
        if (ov) ov.classList.toggle('show', open);
        var btn = document.querySelector('.og-burger');
        if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
          var first = document.querySelector('.sidebar .ni');
          if (first) first.setAttribute('tabindex', '0');
        }
      } else {
        document.body.classList.toggle('sb-collapsed');
      }
    };
  }
  if (typeof window.ogCloseSb !== 'function') {
    window.ogCloseSb = function () {
      document.body.classList.remove('sb-open');
      var ov = document.getElementById('og-sb-overlay');
      if (ov) ov.classList.remove('show');
      var btn = document.querySelector('.og-burger');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    };
  }

  var sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    sidebar.addEventListener('click', function (e) {
      if (window.innerWidth >= 1020) return;
      var item = e.target && e.target.closest ? e.target.closest('.ni') : null;
      if (item) setTimeout(window.ogCloseSb, 60);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') window.ogCloseSb();
  });
})();
