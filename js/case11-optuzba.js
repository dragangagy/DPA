/**
 * ROSE-922 accusation helpers.
 * Portrait click + Podnesi only (no name bar). Attempts shown in selected frame.
 * Podnesi disabled until all corkboard docs reviewed.
 */
(function (global) {
  var STORAGE_ATTEMPTS = "case11-acc-attempts";
  var STORAGE_WIN_TRY = "case11-acc-win-try";

  var PEOPLE = {
    victims: [
      { name: "Ana Korać", src: "../img/lica/ana-korac.jpg" },
      { name: "Nada Cvejović", src: "../img/lica/nada-cvejovic.jpg" },
      { name: "Ema Šarić", src: "../img/lica/ema-saric.jpg" }
    ],
    witnesses: [
      { name: "Sinan Ašćerić", src: "../img/lica/sinan-asceric.jpg" },
      { name: "Natalija Melnik", src: "../img/lica/natalija-melnik.jpg" },
      { name: "Kosta Ivković", src: "../img/lica/kosta-ivkovic.jpg" },
      { name: "Emir Tanasković", src: "../img/lica/emir-tanaskovic.jpg" },
      { name: "Jovan Korać", src: "../img/lica/jovan-korac.jpg" },
      { name: "Jasmin Lutovac", src: "../img/lica/jasmin-lutovac.jpg" },
      { name: "Filip Kecmanović", src: "../img/lica/filip-kecmanovic.jpg" },
      { name: "Goran Kecmanović", src: "../img/lica/goran-kecmanovic.jpg" },
      { name: "Bojana Krneta", src: "../img/lica/bojana-krneta.jpg" },
      { name: "Jelena Gajić", src: "../img/lica/jelena-gajic.jpg" }
    ]
  };

  var modal = null;
  var selectedCard = null;
  var submitBtn = null;
  var selectedName = "";

  function foldSerbian(s) {
    return String(s || "")
      .toUpperCase()
      .replace(/Đ/g, "DJ")
      .replace(/[ŠŚ]/g, "S")
      .replace(/[ĆČÇ]/g, "C")
      .replace(/[ŽŹ]/g, "Z");
  }

  function normalize(name) {
    return foldSerbian(name)
      .replace(/[^A-Z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isCorrectAccusation(name) {
    var n = normalize(name);
    return n === "SINAN ASCERIC" || n === "KARSU INCE";
  }

  function readAttempts() {
    try {
      var n = parseInt(global.localStorage.getItem(STORAGE_ATTEMPTS), 10);
      return !n || n < 0 ? 0 : n;
    } catch (e) {
      return 0;
    }
  }

  function writeAttempts(n) {
    try {
      global.localStorage.setItem(STORAGE_ATTEMPTS, String(n));
    } catch (e) {}
  }

  function nextAttemptNumber() {
    return readAttempts() + 1;
  }

  function boardReady() {
    return !!(
      global.case11Chronology &&
      typeof global.case11Chronology.allBoardDocsReviewed === "function" &&
      global.case11Chronology.allBoardDocsReviewed()
    );
  }

  function cardHtml(person) {
    return (
      '<button type="button" class="case11-acc__card" data-name="' +
      person.name.replace(/"/g, "&quot;") +
      '">' +
      '<span class="case11-acc__frame">' +
      '<img src="' +
      person.src +
      '" alt="">' +
      '<span class="case11-acc__tries" aria-live="polite"></span>' +
      "</span>" +
      "<span class=\"case11-acc__label\">" +
      person.name +
      "</span>" +
      "</button>"
    );
  }

  function updateTriesOnSelected() {
    if (!modal) {
      return;
    }
    var cards = modal.querySelectorAll(".case11-acc__card");
    var n = nextAttemptNumber();
    for (var i = 0; i < cards.length; i++) {
      var tries = cards[i].querySelector(".case11-acc__tries");
      if (!tries) {
        continue;
      }
      if (cards[i] === selectedCard) {
        tries.textContent = "Pokušaj " + n;
        tries.hidden = false;
      } else {
        tries.textContent = "";
        tries.hidden = true;
      }
    }
  }

  function syncSubmitEnabled() {
    var ready = boardReady();
    if (submitBtn) {
      submitBtn.disabled = !ready || !selectedName;
      submitBtn.title = ready
        ? selectedName
          ? "Podnesi optužnicu"
          : "Izaberite osobu klikom na sliku"
        : "Prvo pregledajte sve dokumente na policijskom panou";
    }
    var triggers = document.querySelectorAll("[data-case11-accuse]");
    for (var i = 0; i < triggers.length; i++) {
      var t = triggers[i];
      t.disabled = !ready;
      t.classList.toggle("is-disabled", !ready);
      t.title = ready
        ? "Podnesi optužnicu"
        : "Prvo pregledajte sve dokumente na policijskom panou";
    }
  }

  function ensureModal() {
    if (modal) {
      return modal;
    }
    modal = document.createElement("div");
    modal.className = "case11-acc";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Optužnica");

    var victims = PEOPLE.victims.map(cardHtml).join("");
    var witnesses = PEOPLE.witnesses.map(cardHtml).join("");

    modal.innerHTML =
      '<div class="case11-acc__panel">' +
      '<div class="case11-acc__head">' +
      '<h2 class="case11-acc__title">Podnesi optužnicu</h2>' +
      '<button type="button" class="case11-acc__close" aria-label="Zatvori">×</button>' +
      "</div>" +
      '<p class="case11-acc__hint">Kliknite na sliku osumnjičenog, zatim Podnesi.</p>' +
      '<div class="case11-acc__section">Žrtve</div>' +
      '<div class="case11-acc__grid">' +
      victims +
      "</div>" +
      '<div class="case11-acc__section">Svedoci</div>' +
      '<div class="case11-acc__grid">' +
      witnesses +
      "</div>" +
      '<div class="case11-acc__actions">' +
      '<button type="button" class="case11-acc__submit">Podnesi</button>' +
      "</div>" +
      "</div>";

    document.body.appendChild(modal);
    submitBtn = modal.querySelector(".case11-acc__submit");

    modal.querySelector(".case11-acc__close").addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });

    var cards = modal.querySelectorAll(".case11-acc__card");
    for (var i = 0; i < cards.length; i++) {
      cards[i].addEventListener("click", onSelectCard);
    }

    submitBtn.addEventListener("click", function (e) {
      e.preventDefault();
      resolveAccusation(selectedName);
    });

    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("is-open")) {
        return;
      }
      if (e.key === "Escape") {
        closeModal();
      }
    });

    return modal;
  }

  function onSelectCard(e) {
    var card = e.currentTarget;
    if (selectedCard) {
      selectedCard.classList.remove("is-selected");
    }
    selectedCard = card;
    card.classList.add("is-selected");
    selectedName = card.getAttribute("data-name") || "";
    updateTriesOnSelected();
    syncSubmitEnabled();
  }

  function openModal() {
    if (!boardReady()) {
      alert("Prvo pregledajte sve dokumente na policijskom panou.");
      syncSubmitEnabled();
      return;
    }
    ensureModal();
    if (selectedCard) {
      selectedCard.classList.remove("is-selected");
      selectedCard = null;
    }
    selectedName = "";
    updateTriesOnSelected();
    syncSubmitEnabled();
    modal.classList.add("is-open");
    document.body.classList.add("case11-acc-open");
  }

  function closeModal() {
    if (!modal) {
      return;
    }
    modal.classList.remove("is-open");
    document.body.classList.remove("case11-acc-open");
  }

  function resolveAccusation(answer) {
    if (!boardReady()) {
      alert("Prvo pregledajte sve dokumente na policijskom panou.");
      return false;
    }
    if (!String(answer || "").trim()) {
      alert("Izaberite osobu klikom na sliku.");
      return false;
    }
    var tryNo = nextAttemptNumber();
    if (isCorrectAccusation(answer)) {
      try {
        global.localStorage.setItem(STORAGE_WIN_TRY, String(tryNo));
      } catch (e) {}
      if (selectedCard) {
        var tries = selectedCard.querySelector(".case11-acc__tries");
        if (tries) {
          tries.textContent = "Otkriven u pokušaju " + tryNo;
          tries.hidden = false;
        }
      }
      window.location.href = "slucaj11-kraj.html";
      return true;
    }
    writeAttempts(tryNo);
    updateTriesOnSelected();
    syncSubmitEnabled();
    alert("Pogrešna optužnica (pokušaj " + tryNo + "). Nastavite istragu u Omorici.");
    return false;
  }

  function submitAccusation(event) {
    if (event) {
      event.preventDefault();
    }
    openModal();
    return false;
  }

  function initAccuseTriggers() {
    syncSubmitEnabled();
    global.addEventListener("case11-board-doc-reviewed", syncSubmitEnabled);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAccuseTriggers);
  } else {
    initAccuseTriggers();
  }

  global.submitRoseAccusation = submitAccusation;
  global.isCorrectRoseAccusation = isCorrectAccusation;
  global.normalizeRoseAccusation = normalize;
  global.syncRoseAccusationButtons = syncSubmitEnabled;
})(window);
