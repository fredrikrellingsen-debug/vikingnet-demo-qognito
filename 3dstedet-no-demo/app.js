/* 3D Stedet – demoside: mobilmeny og demo-skjema. Ingen sporing, ingen innsending. */
(function () {
  'use strict';

  function setupMenu() {
    var toggle = document.querySelector('[data-menu-toggle]');
    var nav = document.getElementById('mobile-nav');
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Lukk meny' : '\u00c5pne meny');
      var icon = toggle.querySelector('[data-menu-icon]');
      if (icon) icon.textContent = open ? '\u2715' : '\u2630';
    }

    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('open'));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (nav.classList.contains('open') && !event.target.closest('.site-header')) {
        setOpen(false);
      }
    });
  }

  function setupForm() {
    var form = document.getElementById('kontakt-skjema');
    if (!form) return;

    var status = document.getElementById('form-status');
    var felt = {
      navn: form.querySelector('#navn'),
      epost: form.querySelector('#epost'),
      telefon: form.querySelector('#telefon'),
      tema: form.querySelector('#tema'),
      melding: form.querySelector('#melding')
    };

    function visFeil(input, melding) {
      var feil = document.getElementById('feil-' + input.id);
      if (feil) {
        feil.textContent = melding;
        feil.classList.add('show');
      }
      input.setAttribute('aria-invalid', 'true');
    }

    function fjernFeil(input) {
      var feil = document.getElementById('feil-' + input.id);
      if (feil) {
        feil.textContent = '';
        feil.classList.remove('show');
      }
      input.removeAttribute('aria-invalid');
    }

    function visStatus(type, tekst) {
      if (!status) return;
      status.textContent = tekst;
      status.classList.remove('ok', 'err');
      status.classList.add(type, 'show');
    }

    Object.keys(felt).forEach(function (key) {
      if (felt[key]) {
        felt[key].addEventListener('input', function () { fjernFeil(felt[key]); });
        felt[key].addEventListener('change', function () { fjernFeil(felt[key]); });
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var forsteFeil = null;
      var epostMonster = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!felt.navn.value.trim()) {
        visFeil(felt.navn, 'Skriv inn navnet ditt.');
        forsteFeil = forsteFeil || felt.navn;
      }
      if (!felt.epost.value.trim()) {
        visFeil(felt.epost, 'Skriv inn e-postadressen din.');
        forsteFeil = forsteFeil || felt.epost;
      } else if (!epostMonster.test(felt.epost.value.trim())) {
        visFeil(felt.epost, 'Skriv inn en gyldig e-postadresse.');
        forsteFeil = forsteFeil || felt.epost;
      }
      if (!felt.tema.value) {
        visFeil(felt.tema, 'Velg hva henvendelsen gjelder.');
        forsteFeil = forsteFeil || felt.tema;
      }
      if (!felt.melding.value.trim()) {
        visFeil(felt.melding, 'Skriv en kort melding.');
        forsteFeil = forsteFeil || felt.melding;
      }

      if (forsteFeil) {
        visStatus('err', 'Sjekk feltene som er markert, og pr\u00f8v igjen.');
        forsteFeil.focus();
        return;
      }

      /* Honeypot: fylles den ut, later vi som om alt gikk bra uten \u00e5 gj\u00f8re noe. */
      var honning = form.querySelector('#website_url');
      if (honning && honning.value.trim()) {
        form.reset();
        visStatus('ok', 'Takk! Dette er en forh\u00e5ndsvisning, s\u00e5 ingenting er sendt.');
        return;
      }

      form.reset();
      visStatus(
        'ok',
        'Takk for meldingen! Dette er en forh\u00e5ndsvisning av skjemaet, s\u00e5 meldingen er ikke sendt. ' +
          'I den ferdige l\u00f8sningen kobles skjemaet til 3D Stedets e-post. ' +
          'Vil du ta kontakt n\u00e5, ring 411 41 697 eller send e-post til kontakt@3dstedet.no.'
      );
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupMenu();
    setupForm();
  });
})();
