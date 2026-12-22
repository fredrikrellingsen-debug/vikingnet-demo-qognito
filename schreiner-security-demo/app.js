/* Schreiner Security AS – demoside: mobilmeny og demoskjema. */
(function () {
  "use strict";

  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");

  if (toggle && mobileNav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Lukk meny" : "Åpne meny");
      mobileNav.classList.toggle("open", open);
    };

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) {
        setOpen(false);
      }
    });
  }

  var form = document.getElementById("kontakt-skjema");
  if (form) {
    var feedback = document.getElementById("form-feedback");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var honeypot = form.querySelector('input[name="website_url"]');
      if (honeypot && honeypot.value.trim() !== "") {
        return;
      }

      if (feedback) {
        feedback.classList.remove("error");
        feedback.textContent = "";
      }

      if (!form.checkValidity()) {
        if (feedback) {
          feedback.classList.add("error");
          feedback.textContent = "Fyll ut navn, e-post, tema og melding før dere sender.";
        }
        var firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      if (feedback) {
        feedback.textContent =
          "Takk! Dette er en forhåndsvisning, så meldingen er ikke sendt. I den ferdige nettsiden ville den gått til deres valgte mottaker.";
      }
      form.reset();
    });
  }
})();
