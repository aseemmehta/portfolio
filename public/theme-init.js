// Runs before the page is painted so there is no flash of the wrong theme.
// The key "theme" is shared by every app on aseemmehta.github.io. When it is
// unset, follow the operating system; only an explicit choice is stored.
(function () {
  var d = document.documentElement;
  d.classList.add('js');

  function systemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function apply(t) {
    d.dataset.theme = t === 'light' || t === 'dark' ? t : systemTheme();
  }

  var stored;
  try { stored = localStorage.getItem('theme'); } catch (e) { /* storage blocked */ }
  apply(stored);

  // Another tab/site on the same origin changed the shared choice.
  window.addEventListener('storage', function (e) {
    if (e.key === 'theme') apply(e.newValue);
  });
})();
