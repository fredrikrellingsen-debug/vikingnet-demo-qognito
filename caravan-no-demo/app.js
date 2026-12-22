/* Caravan.no — demoside. Liten og avhengighetsfri: mobilmeny og demo-skjema. */
(function () {
  'use strict';

  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('mobile-nav');

  if (toggle && nav) {
    var closeMenu = function () {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Åpne meny');
      toggle.classList.remove('is-open');
    };

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Lukk meny' : 'Åpne meny');
      toggle.classList.toggle('is-open', open);
    });

    nav.addEventListener('click', function (event) {
      var target = event.target;
      if (target && target.closest && target.closest('a')) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      closeMenu();
    });
  }

  var form = document.querySelector('.demo-form');
  if (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var honeypot = form.querySelector('input[name="website_url"]');
      if (honeypot && honeypot.value) {
        return;
      }
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (status) {
        status.textContent = 'Takk for henvendelsen! Dette er en forhåndsvisning, så ingenting er sendt. Vil dere ta kontakt med Caravan.no, ring +47 97 97 11 88 eller send e-post til post@icaravan.no.';
        status.classList.add('is-visible');
      }
      form.reset();
    });
  }
})();
