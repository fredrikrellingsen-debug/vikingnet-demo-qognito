/* Fjordkraft – demoside: mobilmeny og demo-skjema. Ingen sporing, ingen innsending. */
(function () {
  'use strict';

  // Mobilmeny
  var toggle = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('mobile-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Lukk meny' : 'Åpne meny');
      nav.hidden = !open;
      toggle.textContent = open ? 'Lukk' : 'Meny';
      var icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = open ? '✕' : '☰';
      toggle.appendChild(document.createTextNode(' '));
      toggle.appendChild(icon);
    };
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 899 && toggle.getAttribute('aria-expanded') === 'true') setOpen(false);
    });
  }

  // Demo-skjema på kontaktsiden
  var form = document.querySelector('[data-demo-form]');
  if (form) {
    var status = document.getElementById('form-status');
    var show = function (message, ok) {
      if (!status) return;
      status.textContent = message;
      status.classList.toggle('form-status--ok', !!ok);
      status.classList.toggle('form-status--feil', !ok);
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // Honeypot: fylles bare ut av boter. Vis ingenting og send ingenting.
      var honeypot = form.querySelector('input[name="website_url"]');
      if (honeypot && honeypot.value.trim() !== '') return;
      if (!form.checkValidity()) {
        form.reportValidity();
        show('Fyll ut navn, e-post og melding før du sender.', false);
        return;
      }
      show('Takk for meldingen! Dette er en forhåndsvisning, så meldingen er ikke sendt eller lagret. Vil du ta kontakt nå, skriv til kundeservice@fjordkraft.no eller ring 23 00 61 00.', true);
      form.reset();
    });
  }
})();
