/* Elektriker på hjul AS – demoside: mobilmeny og demoskjema. */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");

  if (header && toggle && mobileNav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Lukk meny" : "Åpne meny");
      header.classList.toggle("menu-open", open);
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
      if (window.innerWidth >= 920) {
        setOpen(false);
      }
    });
  }

  var form = document.getElementById("kontakt-skjema");
  if (form) {
    var feedback = document.getElementById("form-feedback");

    var visTilbakemelding = function (type, tekst) {
      if (!feedback) {
        return;
      }
      feedback.classList.remove("success", "error");
      feedback.classList.add(type);
      feedback.textContent = tekst;
    };

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var honeypot = form.querySelector('input[name="website_url"]');
      if (honeypot && honeypot.value.trim() !== "") {
        return;
      }

      if (!form.checkValidity()) {
        visTilbakemelding("error", "Fyll ut navn, e-post, tema og melding før du sender.");
        var firstInvalid = form.querySelector(":invalid");
        if (firstInvalid && typeof firstInvalid.focus === "function") {
          firstInvalid.focus();
        }
        return;
      }

      visTilbakemelding(
        "success",
        "Takk! Dette er en forhåndsvisning, så meldingen er ikke sendt eller lagret. På den ferdige nettsiden kan skjemaet kobles til deres egen mottaker."
      );
      form.reset();
    });
  }
})();
