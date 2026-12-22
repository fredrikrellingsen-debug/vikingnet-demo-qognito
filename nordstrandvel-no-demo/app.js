/* Nordstrand Vel – demoside: mobilmeny og demoskjema. Ingen innsending, ingen sporing. */
(function () {
  "use strict";

  /* Mobilmeny */
  var toggle = document.querySelector("[data-menu-toggle]");
  var mobileNav = document.getElementById("mobile-nav");

  if (toggle && mobileNav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      mobileNav.hidden = !open;
    };

    setOpen(false);

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open);
    });

    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
      }
    });
  }

  /* Årstall i footer */
  var yearEls = document.querySelectorAll("[data-year]");
  if (yearEls.length) {
    var year = String(new Date().getFullYear());
    for (var i = 0; i < yearEls.length; i += 1) {
      yearEls[i].textContent = year;
    }
  }

  /* Demoskjema – validerer og viser bekreftelse, sender ingenting */
  var form = document.getElementById("demo-form");
  if (form) {
    var message = document.getElementById("form-message");
    var honeypot = form.querySelector('input[name="website_url"]');

    var setError = function (field, hasError) {
      if (!field) return;
      if (hasError) {
        field.setAttribute("aria-invalid", "true");
      } else {
        field.removeAttribute("aria-invalid");
      }
    };

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (honeypot && honeypot.value.trim() !== "") {
        form.reset();
        if (message) {
          message.classList.remove("error");
          message.textContent = "Takk for henvendelsen! Dette er en forhåndsvisning – skjemaet sender ingen melding ennå.";
        }
        return;
      }

      var navn = form.querySelector("#navn");
      var epost = form.querySelector("#epost");
      var melding = form.querySelector("#melding");
      var tema = form.querySelector("#tema");
      var epostOk = epost && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(epost.value.trim());
      var navnOk = navn && navn.value.trim().length >= 2;
      var meldingOk = melding && melding.value.trim().length >= 5;

      setError(navn, !navnOk);
      setError(epost, !epostOk);
      setError(melding, !meldingOk);
      if (tema) setError(tema, false);

      if (!navnOk || !epostOk || !meldingOk) {
        if (message) {
          message.classList.add("error");
          message.textContent = "Fyll ut navn, en gyldig e-postadresse og en kort melding.";
        }
        var firstInvalid = !navnOk ? navn : !epostOk ? epost : melding;
        if (firstInvalid && typeof firstInvalid.focus === "function") {
          firstInvalid.focus();
        }
        return;
      }

      form.reset();
      setError(navn, false);
      setError(epost, false);
      setError(melding, false);
      if (message) {
        message.classList.remove("error");
        message.textContent = "Takk for henvendelsen! Dette er en forhåndsvisning – skjemaet sender ingen melding ennå.";
      }
    });
  }
})();
