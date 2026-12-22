/* Tjøme Golfklubb – interaksjon for demoen.
   Mobilmeny og et skjema som bare viser en bekreftelse i nettleseren.
   Ingenting sendes eller lagres. */
(function () {
  'use strict';

  /* Mobilmeny: aria-expanded, lukking ved lenkeklikk og Escape. */
  var toggle = document.querySelector('[data-menu-toggle]');
  var mobileNav = document.getElementById('mobile-nav');

  if (toggle && mobileNav) {
    var setOpen = function (open) {
      mobileNav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Lukk meny' : 'Åpne meny');
      var label = toggle.querySelector('[data-menu-label]');
      if (label) label.textContent = open ? 'Lukk' : 'Meny';
      var icon = toggle.querySelector('[data-menu-icon]');
      if (icon) icon.textContent = open ? '✕' : '☰';
    };

    toggle.addEventListener('click', function () {
      setOpen(!mobileNav.classList.contains('is-open'));
    });

    mobileNav.addEventListener('click', function (event) {
      if (event.target && event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* Demoskjema: validering skjer i nettleseren, og bekreftelsen vises i aria-live.
     Skjemaet sender ingenting – det er en forhåndsvisning. */
  var forms = document.querySelectorAll('form[data-demo-form]');

  forms.forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var honeypot = form.querySelector('input[name="website_url"]');
      if (honeypot && honeypot.value.trim() !== '') return;

      var feedback = form.querySelector('[data-form-feedback]');
      var submit = form.querySelector('button[type="submit"]');
      var original = submit ? submit.textContent : '';

      if (feedback) {
        feedback.textContent =
          'Takk for henvendelsen! Dette er en forhåndsvisning – meldingen er ikke sendt. ' +
          'Vil dere ta kontakt nå, bruk post@tjomegolfklubb.no eller ring 33 39 15 10.';
        feedback.classList.add('is-visible');
        feedback.focus();
      }

      form.reset();

      if (submit) {
        submit.disabled = true;
        submit.textContent = 'Takk!';
        window.setTimeout(function () {
          submit.disabled = false;
          submit.textContent = original;
        }, 2400);
      }
    });
  });
})();
