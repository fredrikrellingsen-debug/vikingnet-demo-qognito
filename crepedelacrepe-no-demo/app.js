/* Crêpe de la Crêpe – demoside: mobilmeny og demo-skjema. */
(function () {
  "use strict";

  var toggle = document.querySelector("[data-menu-toggle]");
  var mobileNav = document.getElementById("mobile-nav");

  function setMenuOpen(open) {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Lukk meny" : "Åpne meny");
    mobileNav.classList.toggle("is-open", open);
    var icon = toggle.querySelector("[data-menu-icon]");
    if (icon) icon.textContent = open ? "✕" : "☰";
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenuOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) setMenuOpen(false);
    });
  }

  var form = document.querySelector("[data-demo-form]");
  var status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var data = new FormData(form);
      if (String(data.get("website_url") || "").trim()) {
        // Honeypot feltet er fylt ut – ignorer innsendingen.
        return;
      }

      var navn = String(data.get("navn") || "").trim();
      var epost = String(data.get("epost") || "").trim();
      var tema = String(data.get("tema") || "").trim();
      var epostOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(epost);

      if (!navn || !epost || !tema) {
        status.textContent = "Fyll ut navn, e-post og tema, så kan vi ta kontakt.";
        status.className = "form-status is-error";
        var firstMissing = !navn ? form.elements.namedItem("navn") : !epost ? form.elements.namedItem("epost") : form.elements.namedItem("tema");
        if (firstMissing && typeof firstMissing.focus === "function") firstMissing.focus();
        return;
      }

      if (!epostOk) {
        status.textContent = "Skriv inn en gyldig e-postadresse.";
        status.className = "form-status is-error";
        var epostFelt = form.elements.namedItem("epost");
        if (epostFelt && typeof epostFelt.focus === "function") epostFelt.focus();
        return;
      }

      status.textContent =
        "Takk for forespørselen! Dette er en forhåndsvisning – ingen melding er sendt. I den ferdige nettsiden går forespørselen til Crêpe de la Crêpe, som følger opp innen 24–48 timer.";
      status.className = "form-status is-ok";
      form.reset();
    });
  }
})();
