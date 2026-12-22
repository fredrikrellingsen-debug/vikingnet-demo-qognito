/* Autostyring AS – demoside
   Mobilmeny og demonstrasjon av kontaktskjemaet. Ingen eksterne kall. */

(function () {
  var toggles = document.querySelectorAll('[data-menu-toggle]');

  toggles.forEach(function (btn) {
    var targetId = btn.getAttribute('aria-controls');
    var drawer = targetId ? document.getElementById(targetId) : null;
    if (!drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Lukk meny' : 'Åpne meny');
    }

    btn.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('is-open'));
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        btn.focus();
      }
    });
  });

  var forms = document.querySelectorAll('form[data-demo-form]');

  forms.forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var hp = form.querySelector('input[name="website_url"]');
      if (hp && hp.value.trim() !== '') return;

      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      var box = form.querySelector('[data-form-feedback]');
      if (box) {
        var company = form.getAttribute('data-company') || 'bedriften';
        box.textContent =
          'Takk for henvendelsen! Dette er en interaktiv forhåndsvisning for ' +
          company +
          '. Skjemaet sender ikke e-post i demoen – ta kontakt på telefon eller e-post.';
        box.classList.add('is-visible');
        box.setAttribute('tabindex', '-1');
        box.focus();
      }

      form.reset();
      window.setTimeout(function () {
        if (submitBtn) submitBtn.disabled = false;
      }, 900);
    });
  });
})();
