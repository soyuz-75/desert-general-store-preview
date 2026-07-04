// Prototype interactions — mobile nav + newsletter demo (no backend).

// Mobile nav toggle
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
})();

// Newsletter signup demo
(function () {
  var form = document.getElementById('signupForm');
  var msg = document.getElementById('formMsg');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = document.getElementById('email').value.trim();
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok) {
      msg.textContent = 'Please enter a valid email address.';
      msg.style.color = '#3a2b12';
      return;
    }
    msg.textContent = 'Merci! You’re on the list. (Demo — no email is actually stored.)';
    msg.style.color = '#fff';
    form.reset();
  });
})();

// Shop category filter (used on shop.html)
(function () {
  var chips = document.querySelectorAll('.chip');
  if (!chips.length) return;
  var cards = document.querySelectorAll('[data-cat]');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');
      var filter = chip.getAttribute('data-filter');
      cards.forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-cat') === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });
})();
