/**
 * Archive cabinet: sealed vs open drawer art.
 * Non-blank drawers start with DPA wax seal (playable + named locked).
 * Blank/zatvoren: brass frame only, wood inside, no seal.
 * Playable: sealed until code success → localStorage unlock → seal off, direct open.
 */
(function () {
  var CASES = [
    {
      id: "c1",
      title: "Ubistvo na psihijatriji",
      playable: true,
      code: "ST119-GB",
      href: "case1/slucaj1.html",
      intro:
        "Ubistvo medicinske sestre u Specijalnoj bolnici za psihijatrijske bolesti „Kovin“."
    },
    { id: "c2", title: "Slučaj zatvoren", playable: false, blank: true },
    {
      id: "c3",
      title: "Ubistvo na Alpima",
      playable: true,
      code: "ALPS-303",
      href: "case3/slucaj3.html",
      intro:
        "Ubistvo na Alpima (šifra ALPS-303). Hotel Amadeo — Gestling na Ibsu. Telo Jelene Branković pronađeno u sobi 233."
    },
    {
      id: "c4",
      title: "Nestali profesor",
      playable: true,
      code: "DENZ-121",
      href: "case4/slucaj4.html",
      intro:
        "Nestali profesor — ubistvo Dejana Jovanovića (šifra DENZ-121). Svi dokazi na stolu; rešenje tekstom / izborom osumnjičenog."
    },
    { id: "c5", title: "Slučaj zatvoren", playable: false, blank: true },
    { id: "c6", title: "Ubistvo u parku", playable: false },
    { id: "c7", title: "Slučaj zatvoren", playable: false, blank: true },
    {
      id: "c8",
      title: "Nestala Sandra Suzanova",
      playable: true,
      code: "FPI-477",
      href: "case8/slucaj8.html",
      intro:
        "Nestala Sandra Suzanova — predmet nestanka (šifra FPI-477)."
    },
    { id: "c9", title: "Slučaj zatvoren", playable: false, blank: true },
    { id: "c10", title: "Mafijaški obračun", playable: false },
    {
      id: "c11",
      title: "Serijski ubica ruža",
      playable: true,
      code: "ROSE-922",
      href: "case11/slucaj11.html",
      intro: "Serijski ubica ruža — vikend naselje „Omorika“."
    },
    { id: "c12", title: "Ubistvo Marije G.", playable: false }
  ];

  var OPEN_LABEL = "Kod";
  var INTRO_ACCESS_NOTE =
    "Dodatno: treba ti pristup fajlovima. Ako ti je slučaj dodeljen, verovatno ti je šifra prosleđena mejlom ili SMS-om.";
  /* FPI-477 (Sandra): personalized access note instead of email/SMS line */
  var INTRO_ACCESS_NOTE_SANDRA = "igra personalizovana posebna dozvola";
  /* Plain faces only — wax seal is always the overlay (never baked into art) */
  var ART_PLAIN = "img/drawer-face-plain.png";
  var ART_SEALED = ART_PLAIN;
  var ART_OPEN = ART_PLAIN;
  var ART_BLANK = "img/drawer-blank-v2.png";
  var ART_SEAL = "img/drawer-seal-dpa.png";
  var ART_HAND = "img/hand-paper.png";
  var STORAGE_KEY = "dpaArchiveUnlocked";
  var placeholder = null;
  var introPanel = null;

  function isClosedPlaceholder(title) {
    var t = String(title || "").toLowerCase().replace(/\s+/g, " ").trim();
    return (
      t === "slučaj zatvoren" ||
      t === "slucaj zatvoren" ||
      t.indexOf("zatvoren") === 0 ||
      t === "case closed"
    );
  }

  function readUnlocked() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function isUnlocked(id) {
    return readUnlocked().indexOf(id) !== -1;
  }

  function markUnlocked(id) {
    var list = readUnlocked();
    if (list.indexOf(id) === -1) {
      list.push(id);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      } catch (e) {
        /* ignore quota / private mode */
      }
    }
  }

  function removeSeal(drawer) {
    var seal = drawer.querySelector(".drawer-seal");
    if (seal && seal.parentNode) {
      seal.parentNode.removeChild(seal);
    }
    drawer.classList.add("is-unlocked");
    drawer.classList.remove("is-sealed");
  }

  function ensureBackdrop() {
    var el = document.getElementById("drawer-zoom-backdrop");
    if (el) {
      return el;
    }
    el = document.createElement("div");
    el.id = "drawer-zoom-backdrop";
    el.className = "drawer-zoom-backdrop";
    el.setAttribute("aria-hidden", "true");
    el.addEventListener("click", function () {
      closeAllDrawers();
    });
    document.body.appendChild(el);
    return el;
  }

  function closeAllDrawers(exceptId) {
    var drawers = document.querySelectorAll(".drawer");
    for (var i = 0; i < drawers.length; i++) {
      var d = drawers[i];
      if (exceptId && d.getAttribute("data-id") === exceptId) {
        continue;
      }
      resetDrawer(d);
    }
  }

  function clearPlaceholder() {
    if (placeholder && placeholder.parentNode) {
      placeholder.parentNode.removeChild(placeholder);
    }
    placeholder = null;
  }

  function clearIntroPanel() {
    if (introPanel && introPanel.parentNode) {
      introPanel.parentNode.removeChild(introPanel);
    }
    introPanel = null;
  }

  function showIntroPanel(caseInfo) {
    clearIntroPanel();
    introPanel = document.createElement("aside");
    introPanel.className = "drawer-zoom-intro";
    introPanel.setAttribute("aria-label", "Uvod u predmet");
    introPanel.innerHTML =
      '<img class="drawer-zoom-hand" src="' +
      ART_HAND +
      '" alt="">' +
      '<div class="drawer-zoom-intro-copy">' +
      '<p class="drawer-zoom-intro-lead"></p>' +
      '<p class="drawer-zoom-intro-ps"><span class="drawer-zoom-intro-ps-label">P.S.</span> <span class="drawer-zoom-intro-ps-body"></span></p>' +
      "</div>";
    introPanel.querySelector(".drawer-zoom-intro-lead").textContent =
      caseInfo.intro || caseInfo.title;
    introPanel.querySelector(".drawer-zoom-intro-ps-body").textContent =
      caseInfo.id === "c8" ? INTRO_ACCESS_NOTE_SANDRA : INTRO_ACCESS_NOTE;
    document.body.appendChild(introPanel);
  }

  function resetDrawer(d) {
    d.classList.remove("is-open");
    var title = d.querySelector(".drawer-title");
    var original = d.getAttribute("data-title");
    if (title && original) {
      title.hidden = false;
      title.textContent = original;
    }
    var prompt = d.querySelector(".drawer-title-prompt");
    if (prompt) {
      prompt.hidden = true;
    }
    var err = d.querySelector(".drawer-error");
    if (err) {
      err.textContent = "";
    }
    var input = d.querySelector(".drawer-label-code input");
    if (input) {
      input.value = "";
    }
    if (!document.querySelector(".drawer.is-open")) {
      document.body.classList.remove("drawer-zoom-active");
      clearPlaceholder();
      clearIntroPanel();
    }
  }

  function openCase(href) {
    window.location.href = href;
  }

  function fitTitle(el) {
    if (!el) {
      return;
    }
    var slot = el.parentNode;
    if (!slot) {
      return;
    }
    /* Shrink until both lines of the full title fit inside the white plate */
    var sizes = [0.5, 0.46, 0.42, 0.38, 0.34, 0.3, 0.28, 0.26, 0.24];
    for (var i = 0; i < sizes.length; i++) {
      el.style.fontSize = sizes[i] + "rem";
      el.style.lineHeight = "1.1";
      if (el.scrollHeight <= slot.clientHeight + 1) {
        break;
      }
    }
  }

  function buildDrawer(caseInfo) {
    var isPlayable = !!caseInfo.playable;
    var isBlank =
      !isPlayable &&
      (!!caseInfo.blank || isClosedPlaceholder(caseInfo.title));
    var unlocked = isPlayable && isUnlocked(caseInfo.id);
    /* Seal on every non-blank drawer until playable is unlocked */
    var showSeal = !isBlank && !unlocked;

    var drawer = document.createElement("article");
    drawer.className =
      "drawer " +
      (isPlayable ? "is-playable" : "is-locked") +
      (isBlank ? " is-blank" : "") +
      (showSeal ? " is-sealed" : "") +
      (unlocked ? " is-unlocked" : "");
    drawer.setAttribute("data-id", caseInfo.id);
    drawer.setAttribute("data-title", caseInfo.title);

    var face = document.createElement("img");
    face.className = "drawer-face";
    face.src = isPlayable ? ART_OPEN : isBlank ? ART_BLANK : ART_SEALED;
    face.alt = "";
    face.draggable = false;
    drawer.appendChild(face);

    if (showSeal) {
      var seal = document.createElement("img");
      seal.className = "drawer-seal";
      seal.src = ART_SEAL;
      seal.alt = "";
      seal.draggable = false;
      drawer.appendChild(seal);
    }

    var slot = document.createElement("div");
    slot.className = "drawer-label-slot";
    slot.setAttribute("role", isPlayable ? "button" : "img");
    slot.setAttribute("tabindex", isPlayable ? "0" : "-1");
    slot.setAttribute(
      "aria-label",
      isPlayable
        ? unlocked
          ? caseInfo.title + " — otvori predmet"
          : caseInfo.title + " — unesi pristupni kod"
        : isBlank
          ? "Prazna fioka — zaključano"
          : caseInfo.title + " — zaključano"
    );

    var title = null;
    if (!isBlank) {
      title = document.createElement("h3");
      title.className = "drawer-title";
      title.textContent = caseInfo.title;
      slot.appendChild(title);
    }

    if (isPlayable) {
      var codeFrame = document.createElement("div");
      codeFrame.className = "drawer-label-code";
      codeFrame.innerHTML =
        '<p class="drawer-title-prompt" hidden>' + OPEN_LABEL + "</p>" +
        '<input type="text" autocomplete="off" spellcheck="false" placeholder="kod" aria-label="Pristupni kod">' +
        '<div class="plate-actions">' +
        '<button type="button" class="submit-code">Otvori</button>' +
        "</div>" +
        '<p class="drawer-error" role="alert" aria-live="polite"></p>';

      var prompt = codeFrame.querySelector(".drawer-title-prompt");
      var input = codeFrame.querySelector("input");
      var submit = codeFrame.querySelector(".submit-code");
      var error = codeFrame.querySelector(".drawer-error");

      function tryUnlock() {
        var value = (input.value || "").trim().toUpperCase();
        if (value === String(caseInfo.code).toUpperCase()) {
          error.textContent = "";
          markUnlocked(caseInfo.id);
          removeSeal(drawer);
          openCase(caseInfo.href);
          return;
        }
        error.textContent = "Pogrešan kod.";
        input.focus();
        input.select();
      }

      function openDrawer() {
        closeAllDrawers(caseInfo.id);
        ensureBackdrop();
        clearPlaceholder();
        clearIntroPanel();
        placeholder = document.createElement("div");
        placeholder.className = "drawer-placeholder";
        placeholder.setAttribute("aria-hidden", "true");
        drawer.parentNode.insertBefore(placeholder, drawer);
        document.body.classList.add("drawer-zoom-active");
        drawer.classList.add("is-open");
        /* Keep full title visible in the brass frame; code UI below (no redundant prompt) */
        if (title) {
          title.hidden = false;
        }
        if (prompt) {
          prompt.hidden = true;
        }
        showIntroPanel(caseInfo);
        setTimeout(function () {
          input.focus();
        }, 30);
      }

      function closeDrawer() {
        resetDrawer(drawer);
      }

      submit.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        tryUnlock();
      });
      input.addEventListener("click", function (e) {
        e.stopPropagation();
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          tryUnlock();
        } else if (e.key === "Escape") {
          e.preventDefault();
          closeDrawer();
        }
      });

      function onActivate(e) {
        if (e && e.type === "keydown" && e.key !== "Enter" && e.key !== " ") {
          return;
        }
        if (e) {
          e.preventDefault();
        }
        /* Already unlocked → open case directly, no code zoom */
        if (isUnlocked(caseInfo.id)) {
          removeSeal(drawer);
          openCase(caseInfo.href);
          return;
        }
        if (drawer.classList.contains("is-open")) {
          return;
        }
        openDrawer();
      }

      slot.addEventListener("click", onActivate);
      slot.addEventListener("keydown", onActivate);
      face.addEventListener("click", onActivate);
      drawer.addEventListener("click", function (e) {
        if (drawer.classList.contains("is-open")) {
          return;
        }
        if (
          e.target === drawer ||
          e.target === face ||
          e.target === slot ||
          e.target === title
        ) {
          onActivate(e);
        }
      });

      slot.appendChild(codeFrame);
    }

    drawer.appendChild(slot);
    return drawer;
  }

  function init() {
    ensureBackdrop();
    var rail = document.getElementById("archive-rail");
    if (!rail) {
      return;
    }
    rail.innerHTML = "";
    for (var i = 0; i < CASES.length; i++) {
      rail.appendChild(buildDrawer(CASES[i]));
    }

    requestAnimationFrame(function () {
      var titles = rail.querySelectorAll(".drawer-title");
      for (var t = 0; t < titles.length; t++) {
        fitTitle(titles[t]);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("drawer-zoom-active")) {
        closeAllDrawers();
      }
    });

    var params = new URLSearchParams(window.location.search || "");
    var openId = params.get("open");
    if (openId) {
      var target = rail.querySelector('.drawer[data-id="' + openId + '"]');
      if (target) {
        var slot = target.querySelector(".drawer-label-slot");
        if (slot) {
          slot.click();
        }
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
