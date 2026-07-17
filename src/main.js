(function () {
  var line = "whoami";
  var el = document.getElementById('typed-line');
  var cursor = document.getElementById('cursor');
  var heroOut = document.getElementById('hero-out');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduced) {
    el.textContent = line;
    heroOut.style.opacity = 1;
    return;
  }

  var i = 0;
  function type() {
    if (i <= line.length) {
      el.textContent = line.slice(0, i);
      i++;
      setTimeout(type, 90);
    } else {
      setTimeout(function () {
        cursor.style.display = 'none';
        heroOut.style.animation = 'none';
        heroOut.style.opacity = 1;
      }, 300);
    }
  }
  setTimeout(type, 400);
})();