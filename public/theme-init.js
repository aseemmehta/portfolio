try {
  var d = document.documentElement;
  d.classList.add('js');
  d.dataset.theme = localStorage.getItem('theme') || 'light';
} catch (e) {}