document.getElementById('year').textContent = new Date().getFullYear();

(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  var sunIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>';
  var moonIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

  function systemPrefersDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function currentIsDark() {
    var stored = root.getAttribute('data-theme');
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
    return systemPrefersDark();
  }
  function paintIcon() {
    if (!btn) return;
    var dark = currentIsDark();
    btn.innerHTML = dark ? sunIcon : moonIcon;
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  try {
    var saved = localStorage.getItem('theme-preference');
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch (e) {}

  paintIcon();

  if (btn) {
    btn.addEventListener('click', function () {
      var next = currentIsDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme-preference', next); } catch (e) {}
      paintIcon();
    });
  }
})();
