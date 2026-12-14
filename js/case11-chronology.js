/**
 * ROSE-922 — map pins unlock by police chronology (04→05→06→07→08).
 * Visit all people of the current day, then visit policija → unlock next day.
 * On map: blue hronologija paper for that next day only; X → larger new pins.
 * Murder evidence on corkboard appears only after visiting that victim location.
 * localStorage.
 */
(function (global) {
  var STORAGE_VISITED = "case11-chrono-visited";
  var STORAGE_DAY = "case11-chrono-day";
  var STORAGE_REVEALED = "case11-chrono-revealed";
  var STORAGE_BOARD_DOCS = "case11-board-reviewed";

  /** All corkboard evidence that must be opened before accusation */
  var BOARD_DOC_IDS = [
    "mihajlo",
    "polaroid-ana",
    "polaroid-nada",
    "polaroid-ema",
    "novine-ana",
    "novine-nada",
    "novine-ema",
    "cipela",
    "pismo1",
    "pismo2",
    "poruka1",
    "poruka2"
  ];

  var DAYS = [
    { day: 4, ids: ["ana", "jovan", "natalija"] },
    { day: 5, ids: ["mihajlo", "sinan", "bojana"] },
    { day: 6, ids: ["nada", "jasmin", "filip"] },
    { day: 7, ids: ["goran", "kosta"] },
    { day: 8, ids: ["ema", "jelena", "emir"] }
  ];

  var DAY_COPY = {
    4: {
      date: "04.04",
      blocks: [
        {
          label: "Izlazak policijkog službenika na teren prijava ubistva:",
          names: "Ana Korać"
        },
        {
          label: "Izlazak policijkog službenika na teren uzimanje iskaza:",
          names: "Jovan Korać, Natalija Melnik"
        }
      ]
    },
    5: {
      date: "05.04",
      blocks: [
        {
          label: "Izlazak policijkog službenika na teren uzimanje iskaza:",
          names: "Mihajlo Cvetić, Sinan Ašćerić, Bojana Krneta"
        }
      ]
    },
    6: {
      date: "06.04",
      blocks: [
        {
          label: "Izlazak policijkog službenika na teren prijava ubistva:",
          names: "Nada Cvejović"
        },
        {
          label: "Izlazak policijkog službenika na teren uzimanje iskaza:",
          names: "Jasmin Lutovac, Filip Kecmanović"
        }
      ]
    },
    7: {
      date: "07.04",
      blocks: [
        {
          label: "Izlazak policijkog službenika na teren uzimanje iskaza:",
          names: "Goran Kecmanović, Kosta Ivković"
        }
      ]
    },
    8: {
      date: "08.04",
      blocks: [
        {
          label: "Izlazak policijkog službenika na teren prijava ubistva:",
          names: "Ema Šarić"
        },
        {
          label: "Izlazak policijkog službenika na teren uzimanje iskaza:",
          names: "Jelena Gajić, Emir Tanasković"
        }
      ]
    }
  };

  var PAGE_TO_ID = {
    "ana.korac.html": "ana",
    "jovan.korac.html": "jovan",
    "natalija.melnik.html": "natalija",
    "sinan.asceric.html": "sinan",
    "bojana.krneta.html": "bojana",
    "nada.cvejovic.html": "nada",
    "jasmin.lutovac.html": "jasmin",
    "suma.html": "filip",
    "goran.kecmanovic.html": "goran",
    "kosta.ivkovic.html": "kosta",
    "ema.saric.html": "ema",
    "jelena.gajic.html": "jelena",
    "emir.tanaskovic.html": "emir"
  };
  /* groblje marked only when player opens spomenik lightbox — not on page entry */

  /** All map pins + Mihajlo + groblje/spomenik — for final letter gate */
  var ALL_REVIEW_IDS = [
    "ana",
    "jovan",
    "natalija",
    "mihajlo",
    "sinan",
    "bojana",
    "nada",
    "jasmin",
    "filip",
    "goran",
    "kosta",
    "ema",
    "jelena",
    "emir",
    "groblje"
  ];

  var lockClickWired = false;
  var paperEl = null;

  function readVisited() {
    try {
      var raw = global.localStorage.getItem(STORAGE_VISITED);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function writeVisited(list) {
    try {
      global.localStorage.setItem(STORAGE_VISITED, JSON.stringify(list));
    } catch (e) {}
  }

  function readDay() {
    try {
      var n = parseInt(global.localStorage.getItem(STORAGE_DAY), 10);
      if (!n || n < 4) {
        return 4;
      }
      if (n > 8) {
        return 8;
      }
      return n;
    } catch (e) {
      return 4;
    }
  }

  function writeDay(day) {
    try {
      global.localStorage.setItem(STORAGE_DAY, String(day));
    } catch (e) {}
  }

  /** Last day whose intro paper was closed. 3 = none yet (show 04 first). */
  function readRevealed() {
    try {
      var n = parseInt(global.localStorage.getItem(STORAGE_REVEALED), 10);
      if (!n || n < 3) {
        return 3;
      }
      if (n > 8) {
        return 8;
      }
      return n;
    } catch (e) {
      return 3;
    }
  }

  function writeRevealed(day) {
    try {
      global.localStorage.setItem(STORAGE_REVEALED, String(day));
    } catch (e) {}
  }

  function dayEntry(day) {
    for (var i = 0; i < DAYS.length; i++) {
      if (DAYS[i].day === day) {
        return DAYS[i];
      }
    }
    return null;
  }

  function allVisited(ids, visited) {
    for (var i = 0; i < ids.length; i++) {
      if (visited.indexOf(ids[i]) === -1) {
        return false;
      }
    }
    return true;
  }

  /** Unlocked day is stored; does NOT auto-advance from visits alone. */
  function unlockedDay() {
    return readDay();
  }

  /**
   * After finishing the current day's pin group, a police visit opens the next day.
   */
  function tryAdvanceAtPolice() {
    var unlocked = readDay();
    var visited = readVisited();
    var entry = dayEntry(unlocked);
    if (!entry) {
      return unlocked;
    }
    if (!allVisited(entry.ids, visited)) {
      return unlocked;
    }
    if (unlocked < 8) {
      unlocked = unlocked + 1;
      writeDay(unlocked);
    }
    return unlocked;
  }

  function markVisited(id) {
    if (!id) {
      return readDay();
    }
    var visited = readVisited();
    if (visited.indexOf(id) === -1) {
      visited.push(id);
      writeVisited(visited);
    }
    return readDay();
  }

  function pageFile() {
    var path = (global.location && global.location.pathname) || "";
    var parts = path.split(/[/\\]/);
    return (parts[parts.length - 1] || "").toLowerCase();
  }

  function syncRevealed(unlocked) {
    var revealed = readRevealed();
    if (revealed > unlocked) {
      revealed = unlocked;
      writeRevealed(revealed);
    }
    return revealed;
  }

  function pendingPaperDay(unlocked, revealed) {
    if (unlocked > revealed) {
      return revealed + 1;
    }
    return null;
  }

  function wireLockClicks() {
    if (lockClickWired) {
      return;
    }
    lockClickWired = true;
    document.addEventListener(
      "click",
      function (e) {
        var t = e.target;
        if (!t || !t.closest) {
          return;
        }
        if (t.closest(".case11-chrono-paper")) {
          return;
        }
        var lockedLink = t.closest(".case11-pin-locked a, a.case11-pin-locked");
        if (lockedLink) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true
    );
  }

  function applyMapLocks() {
    var unlocked = unlockedDay();
    var revealed = syncRevealed(unlocked);
    var visited = readVisited();
    var pending = pendingPaperDay(unlocked, revealed);
    var visibleThrough = revealed;

    var pins = document.querySelectorAll("[data-case11-pin]");
    for (var i = 0; i < pins.length; i++) {
      var pin = pins[i];
      var day = parseInt(pin.getAttribute("data-case11-day"), 10);
      var id = pin.getAttribute("data-case11-pin") || "";
      var locked = !!(day && day > visibleThrough);
      var reveal =
        !locked && day === revealed && revealed >= 4 && visited.indexOf(id) === -1;

      pin.classList.toggle("case11-pin-locked", locked);
      pin.classList.toggle("case11-pin-reveal", reveal);
      pin.classList.toggle("case11-pin-pending", !!(pending && day === pending));

      var popup = pin.nextElementSibling;
      if (popup && popup.classList.contains("pin-popup")) {
        popup.classList.toggle("case11-pin-locked", locked);
      }

      var link = pin.querySelector("a");
      if (link) {
        if (!link.getAttribute("data-case11-title")) {
          link.setAttribute("data-case11-title", link.getAttribute("title") || "");
        }
        if (locked) {
          if (!link.getAttribute("data-case11-href")) {
            link.setAttribute("data-case11-href", link.getAttribute("href") || "");
          }
          link.setAttribute("href", "#");
          link.setAttribute(
            "title",
            "Još nije dostupno — prvo završite prethodni dan i posetite policiju"
          );
          link.setAttribute("aria-disabled", "true");
        } else {
          var orig = link.getAttribute("data-case11-href");
          if (orig) {
            link.setAttribute("href", orig);
          }
          link.removeAttribute("aria-disabled");
          var ot = link.getAttribute("data-case11-title");
          if (ot !== null) {
            link.setAttribute("title", ot);
          }
        }
      }
    }

    var locs = document.querySelectorAll("[data-case11-loc]");
    for (var j = 0; j < locs.length; j++) {
      var loc = locs[j];
      var locDay = parseInt(loc.getAttribute("data-case11-day"), 10);
      var locLocked = !!(locDay && locDay > visibleThrough);
      var locId = loc.getAttribute("data-case11-loc") || "";
      var locReveal =
        !locLocked && locDay === revealed && visited.indexOf(locId) === -1;
      loc.classList.toggle("case11-pin-locked", locLocked);
      loc.classList.toggle("case11-pin-reveal", locReveal);
      var a = loc.tagName === "A" ? loc : loc.querySelector("a");
      if (a) {
        if (locLocked) {
          if (!a.getAttribute("data-case11-href")) {
            a.setAttribute("data-case11-href", a.getAttribute("href") || "");
          }
          a.setAttribute("href", "#");
          a.setAttribute("title", "Još nije dostupno (06.04 — Filip / šuma)");
        } else {
          var oh = a.getAttribute("data-case11-href");
          if (oh) {
            a.setAttribute("href", oh);
          }
        }
      }
    }

    wireLockClicks();
    return { unlocked: unlocked, revealed: revealed, pending: pending };
  }

  function allReviewed(visited) {
    return allVisited(ALL_REVIEW_IDS, visited);
  }

  function readBoardDocs() {
    try {
      var raw = global.localStorage.getItem(STORAGE_BOARD_DOCS);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function writeBoardDocs(list) {
    try {
      global.localStorage.setItem(STORAGE_BOARD_DOCS, JSON.stringify(list));
    } catch (e) {}
  }

  function markBoardDoc(id) {
    if (!id) {
      return readBoardDocs();
    }
    var list = readBoardDocs();
    if (list.indexOf(id) === -1) {
      list.push(id);
      writeBoardDocs(list);
      try {
        global.dispatchEvent(
          new CustomEvent("case11-board-doc-reviewed", { detail: { id: id } })
        );
      } catch (e) {}
      if (typeof global.syncRoseAccusationButtons === "function") {
        global.syncRoseAccusationButtons();
      }
    }
    return list;
  }

  function allBoardDocsReviewed() {
    return allVisited(BOARD_DOC_IDS, readBoardDocs());
  }

  /**
   * Corkboard gates:
   * - data-case11-board="id" → need that visit
   * - data-case11-board-day="N" → need unlocked chronology day >= N
   * - data-case11-board-all → need every pin + Mihajlo + groblje
   */
  function applyBoardGates() {
    var visited = readVisited();
    var unlocked = unlockedDay();
    var everything = allReviewed(visited);
    var items = document.querySelectorAll(
      "[data-case11-board], [data-case11-board-day], [data-case11-board-all]"
    );
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      var need = (el.getAttribute("data-case11-board") || "").toLowerCase();
      var needDay = parseInt(el.getAttribute("data-case11-board-day"), 10);
      var needAll = el.hasAttribute("data-case11-board-all");
      var visitOk = !need || visited.indexOf(need) !== -1;
      var dayOk = !needDay || unlocked >= needDay;
      var allOk = !needAll || everything;
      var locked = !visitOk || !dayOk || !allOk;
      el.classList.toggle("case11-board-locked", locked);
      var popup = el.nextElementSibling;
      if (popup && popup.classList.contains("pinfile1-popup")) {
        popup.classList.toggle("case11-board-locked", locked);
      }
    }
  }

  function ensurePaperEl() {
    if (paperEl && document.body.contains(paperEl)) {
      return paperEl;
    }
    paperEl = document.createElement("div");
    paperEl.className = "case11-chrono-paper";
    paperEl.setAttribute("role", "dialog");
    paperEl.setAttribute("aria-modal", "true");
    paperEl.innerHTML =
      '<div class="case11-chrono-paper__sheet">' +
      '<button type="button" class="case11-chrono-paper__x" aria-label="Zatvori">×</button>' +
      '<p class="case11-chrono-paper__date"></p>' +
      '<div class="case11-chrono-paper__body"></div>' +
      "</div>";
    document.body.appendChild(paperEl);
    paperEl.querySelector(".case11-chrono-paper__x").addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      closePaper();
    });
    paperEl.addEventListener("click", function (e) {
      if (e.target === paperEl) {
        closePaper();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && paperEl && paperEl.classList.contains("is-open")) {
        closePaper();
      }
    });
    return paperEl;
  }

  function fillPaper(day) {
    var copy = DAY_COPY[day];
    if (!copy) {
      return;
    }
    var el = ensurePaperEl();
    el.setAttribute("data-case11-paper-day", String(day));
    el.querySelector(".case11-chrono-paper__date").textContent = copy.date;
    var body = el.querySelector(".case11-chrono-paper__body");
    body.innerHTML = "";
    for (var i = 0; i < copy.blocks.length; i++) {
      var b = copy.blocks[i];
      var block = document.createElement("div");
      block.className = "case11-chrono-paper__block";
      var label = document.createElement("p");
      label.className = "case11-chrono-paper__label";
      label.textContent = b.label;
      var names = document.createElement("p");
      names.className = "case11-chrono-paper__names";
      names.textContent = b.names;
      block.appendChild(label);
      block.appendChild(names);
      body.appendChild(block);
    }
  }

  function openPaper(day) {
    fillPaper(day);
    var el = ensurePaperEl();
    el.classList.add("is-open");
    document.body.classList.add("case11-chrono-paper-open");
  }

  function closePaper() {
    var el = ensurePaperEl();
    var day = parseInt(el.getAttribute("data-case11-paper-day"), 10);
    if (day >= 4 && day <= 8) {
      var revealed = readRevealed();
      if (day > revealed) {
        writeRevealed(day);
      }
    }
    el.classList.remove("is-open");
    document.body.classList.remove("case11-chrono-paper-open");
    applyMapLocks();
  }

  function maybeShowPaper(state) {
    if (!state || !state.pending) {
      if (paperEl) {
        paperEl.classList.remove("is-open");
        document.body.classList.remove("case11-chrono-paper-open");
      }
      return;
    }
    openPaper(state.pending);
  }

  function wireMihajloOnPolicija() {
    if (!/policija\.html$/i.test(pageFile())) {
      return;
    }
    function mark() {
      markVisited("mihajlo");
      /* May complete day 5 while already at police — try advance again */
      tryAdvanceAtPolice();
      applyBoardGates();
    }
    var fan = document.querySelector("[data-case11-mihajlo]");
    if (fan) {
      fan.addEventListener("click", mark);
      fan.addEventListener("mouseenter", mark);
      return;
    }
    var pins = document.querySelectorAll(".conteiner13 .pinfile1");
    for (var i = 0; i < pins.length; i++) {
      (function (pin) {
        var img = pin.querySelector("img");
        var popup = pin.nextElementSibling;
        var popupImg =
          popup && popup.classList.contains("pinfile1-popup")
            ? popup.querySelector("img")
            : null;
        var src =
          (popupImg && (popupImg.getAttribute("src") || "")) +
          " " +
          (img && (img.getAttribute("src") || ""));
        if (!/mihajlo/i.test(src)) {
          return;
        }
        pin.addEventListener("click", mark);
        pin.addEventListener("mouseenter", mark);
      })(pins[i]);
    }
  }

  function init() {
    var file = pageFile();
    var id = PAGE_TO_ID[file];
    if (id) {
      markVisited(id);
    }
    if (/policija\.html$/i.test(file)) {
      tryAdvanceAtPolice();
      applyBoardGates();
      wireMihajloOnPolicija();
    }
    if (/slucaj11-1\.html$/i.test(file)) {
      var state = applyMapLocks();
      maybeShowPaper(state);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  global.case11Chronology = {
    markVisited: markVisited,
    unlockedDay: unlockedDay,
    tryAdvanceAtPolice: tryAdvanceAtPolice,
    markBoardDoc: markBoardDoc,
    allBoardDocsReviewed: allBoardDocsReviewed,
    DAYS: DAYS,
    DAY_COPY: DAY_COPY,
    BOARD_DOC_IDS: BOARD_DOC_IDS
  };
})(window);
