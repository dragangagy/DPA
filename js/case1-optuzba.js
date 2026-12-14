/**
 * ST119-GB in-page accusation (no prompt/alert for success path).
 * Answers derived from SLUCAJ1/Ispovest: Jelica Bogdanić executed the act;
 * her statement names Aca / Aleksandar as possible manipulators.
 */
(function (global) {
  var ACCEPT = [
    "JELICA BOGDANIC",
    "JELICA BOGDANIĆ",
    "JELICA BOGDANIĆ",
    "JELICA",
    "ACA",
    "ALEKSANDAR"
  ];

  function normalize(name) {
    return String(name || "")
      .trim()
      .toUpperCase()
      .replace(/\s+/g, " ")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function isCorrect(name) {
    var n = normalize(name);
    for (var i = 0; i < ACCEPT.length; i++) {
      if (normalize(ACCEPT[i]) === n) {
        return true;
      }
    }
    return false;
  }

  function bindForm(formId) {
    var form = document.getElementById(formId || "st119-optuzba-form");
    if (!form) {
      return;
    }
    var input = form.querySelector('input[name="optuznica"], #st119-optuznica');
    var error = form.querySelector(".st119-error") || document.getElementById("st119-error");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = input ? input.value : "";
      if (isCorrect(value)) {
        if (error) {
          error.textContent = "";
        }
        window.location.href = "slucaj1-kraj.html";
        return;
      }
      if (error) {
        error.textContent = "Pogrešna optužnica. Nastavite istragu u arhivi, dokazima i tehnološkom centru.";
      }
      if (input) {
        input.focus();
        input.select();
      }
    });
  }

  /** Existing tech unlock code (prior prompt / form on 1-tehnologije.html). */
  var TECH_PASSWORD = "221";
  var TECH_UNLOCK_HREF = "1-tehnologije-2.html";

  function tryTechUnlock(value, errorEl) {
    var v = String(value || "").trim();
    if (v === TECH_PASSWORD) {
      window.location.href = TECH_UNLOCK_HREF;
      return true;
    }
    if (errorEl) {
      errorEl.textContent = "Pogrešna lozinka. Pokušajte ponovo.";
    }
    return false;
  }

  /** Tech center unlock to 1-tehnologije-2.html — code 221 from existing pages. */
  function bindTechLogin(formId) {
    var form = document.getElementById(formId || "st119-tech-form");
    if (!form) {
      return;
    }
    var input = form.querySelector("input");
    var error = form.querySelector(".st119-error");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      tryTechUnlock(input ? input.value : "", error);
    });
  }

  /**
   * Zoomed laptop overlay: click komp → Unos lozinke on screen → 221 unlocks tech-2.
   */
  function bindLaptopLock() {
    var overlay = document.getElementById("st119-laptop-overlay");
    var form = document.getElementById("st119-laptop-form");
    if (!overlay || !form) {
      return;
    }
    var input = form.querySelector('input[name="lozinka"], #st119-lozinka');
    var error = form.querySelector(".st119-error");
    var openers = document.querySelectorAll("[data-st119-laptop], #st119-komp-open");

    function openOverlay() {
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (input) {
        input.value = "";
        setTimeout(function () {
          input.focus();
        }, 50);
      }
      if (error) {
        error.textContent = "";
      }
    }

    function closeOverlay() {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    for (var i = 0; i < openers.length; i++) {
      openers[i].addEventListener("click", function (e) {
        e.preventDefault();
        openOverlay();
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      tryTechUnlock(input ? input.value : "", error);
      if (input) {
        input.focus();
        input.select();
      }
    });

    var cancel = overlay.querySelector(".st119-laptop-cancel, [data-st119-laptop-close]");
    if (cancel) {
      cancel.addEventListener("click", function (e) {
        e.preventDefault();
        closeOverlay();
      });
    }

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) {
        closeOverlay();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) {
        e.preventDefault();
        closeOverlay();
      }
    });

    if ((location.hash || "") === "#laptop") {
      openOverlay();
    }

    global.st119OpenLaptopLock = openOverlay;
    global.st119CloseLaptopLock = closeOverlay;
  }

  global.st119BindOptuzba = bindForm;
  global.st119BindTechLogin = bindTechLogin;
  global.st119BindLaptopLock = bindLaptopLock;
  global.st119IsCorrectAccusation = isCorrect;
  global.st119TechPassword = TECH_PASSWORD;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      bindForm();
      bindTechLogin();
      bindLaptopLock();
    });
  } else {
    bindForm();
    bindTechLogin();
    bindLaptopLock();
  }
})(window);
