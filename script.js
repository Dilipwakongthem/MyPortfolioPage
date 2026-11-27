(function () {
  var root = document.documentElement;

  // Light / dark switch. Remembers the choice when the browser allows it.
  document.getElementById('themeToggle').addEventListener('click', function () {
    var current = root.getAttribute('data-theme');
    if (!current) {
      current = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    var next = current === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Images: any element with data-img="assets/games/name" tries name.webp, .png, .jpg in turn.
  // If none exist, the placeholder tile stays.
  var exts = ['webp', 'png', 'jpg', 'jpeg'];
  document.querySelectorAll('[data-img]').forEach(function (slot) {
    var base = slot.getAttribute('data-img');
    var i = 0;
    function tryNext() {
      if (i >= exts.length) return;
      var img = new Image();
      img.alt = slot.getAttribute('data-alt') || '';
      img.onload = function () {
        slot.appendChild(img);
        slot.classList.add('has-img');
        // Square images are app icons: show them centred instead of filling the card
        var ratio = img.naturalWidth / img.naturalHeight;
        if (ratio > 0.9 && ratio < 1.1) slot.classList.add('is-icon');
      };
      img.onerror = function () { i++; tryNext(); };
      img.src = base + '.' + exts[i];
    }
    tryNext();
  });

  // XP bar fills once on load
  var xp = document.querySelector('.xp-bar');
  if (xp) requestAnimationFrame(function () { setTimeout(function () { xp.classList.add('filled'); }, 250); });

  // Platform filter for the game cards
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('#games .card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });
      cards.forEach(function (card) {
        var p = card.getAttribute('data-platforms').split(' ');
        card.classList.toggle('is-hidden', f !== 'all' && p.indexOf(f) === -1);
      });
      // Hide the "In development" heading when none of those cards match
      var ndaVisible = document.querySelectorAll('.card-nda:not(.is-hidden)').length > 0;
      document.querySelector('.nda-head').style.display = ndaVisible ? '' : 'none';
    });
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
