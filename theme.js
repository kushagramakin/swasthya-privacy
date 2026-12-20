(function () {
  var key = 'swasthya-theme';
  var root = document.documentElement;

  function syncButton(btn) {
    var isLight = root.getAttribute('data-theme') === 'light';
    btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    btn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    btn.setAttribute('title', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  }

  function init() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    syncButton(btn);
    btn.addEventListener('click', function () {
      var nextIsLight = root.getAttribute('data-theme') !== 'light';
      if (nextIsLight) {
        root.setAttribute('data-theme', 'light');
      } else {
        root.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem(key, nextIsLight ? 'light' : 'dark');
      } catch (e) {}
      syncButton(btn);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
