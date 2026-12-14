/**
 * ROSE-922 — left dossier lepeza (fan) + fullscreen lightbox.
 * Desk-fan style: compact peek stack; click always opens sheet 1.
 * Lightbox: wheel / pinch / buttons zoom + drag pan (Case 4 pattern).
 */
(function (global) {
  var lb = null;
  var lbImg = null;
  var lbViewport = null;
  var btnPrev = null;
  var btnNext = null;
  var hintEl = null;
  var pages = [];
  var index = 0;

  var scale = 1;
  var tx = 0;
  var ty = 0;
  var pan = null;
  var panMoved = false;
  var ZOOM_MIN = 0.35;
  var ZOOM_MAX = 12;
  /* Autopsy sheets: asset 1088×1445; open at 50%; zoom up to full (scale 1) */
  var AUTOPSY_SCALE_START = 0.5;
  var AUTOPSY_ZOOM_MAX = 1;
  var pinch = null;
  var autopsyMode = false;

  function zoomMin() {
    return autopsyMode ? 0.35 : ZOOM_MIN;
  }

  function zoomMax() {
    return autopsyMode ? AUTOPSY_ZOOM_MAX : ZOOM_MAX;
  }

  function applyView() {
    if (!lbImg) {
      return;
    }
    lbImg.style.transform =
      "translate(" + tx + "px, " + ty + "px) scale(" + scale + ")";
  }

  function resetView() {
    scale = autopsyMode ? AUTOPSY_SCALE_START : 1;
    tx = 0;
    ty = 0;
    applyView();
  }

  function zoomBy(delta) {
    scale = Math.max(zoomMin(), Math.min(zoomMax(), scale + delta));
    applyView();
  }

  function ensureLightbox() {
    if (lb) {
      return lb;
    }
    lb = document.createElement("div");
    lb.className = "case11-lb";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML =
      '<button type="button" class="case11-lb__close" aria-label="Zatvori">×</button>' +
      '<div class="case11-lb__zoom" role="group" aria-label="Zum">' +
      '<button type="button" class="case11-lb__zbtn" data-z="in" aria-label="Uvećaj">+</button>' +
      '<button type="button" class="case11-lb__zbtn" data-z="out" aria-label="Umanji">−</button>' +
      '<button type="button" class="case11-lb__zbtn" data-z="reset" aria-label="Resetuj zum">1:1</button>' +
      "</div>" +
      '<button type="button" class="case11-lb__nav case11-lb__nav--prev" aria-label="Prethodna" hidden>‹</button>' +
      '<button type="button" class="case11-lb__nav case11-lb__nav--next" aria-label="Sledeća" hidden>›</button>' +
      '<div class="case11-lb__stage">' +
      '<div class="case11-lb__viewport">' +
      '<img class="case11-lb__img" alt="" draggable="false">' +
      "</div></div>" +
      '<p class="case11-lb__hint">Skrol / štipaljka = zum · prevuci = pomeri · +/− · Esc</p>';

    document.body.appendChild(lb);
    lbImg = lb.querySelector(".case11-lb__img");
    lbViewport = lb.querySelector(".case11-lb__viewport");
    btnPrev = lb.querySelector(".case11-lb__nav--prev");
    btnNext = lb.querySelector(".case11-lb__nav--next");
    hintEl = lb.querySelector(".case11-lb__hint");

    lb.querySelector(".case11-lb__close").addEventListener("click", function (e) {
      e.stopPropagation();
      closeLightbox();
    });

    lb.querySelectorAll(".case11-lb__zbtn").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var z = btn.getAttribute("data-z");
        if (z === "in") {
          zoomBy(0.25);
        } else if (z === "out") {
          zoomBy(-0.25);
        } else {
          resetView();
        }
      });
    });

    lb.addEventListener("click", function (e) {
      if (e.target === lb || e.target === lb.querySelector(".case11-lb__stage")) {
        if (scale <= 1.02 && !panMoved) {
          closeLightbox();
        }
      }
    });

    btnPrev.addEventListener("click", function (e) {
      e.stopPropagation();
      showPage(index - 1);
    });
    btnNext.addEventListener("click", function (e) {
      e.stopPropagation();
      showPage(index + 1);
    });

    function onWheelZoom(e) {
      if (!lb.classList.contains("is-open")) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      var delta = e.deltaY > 0 ? -0.18 : 0.18;
      zoomBy(delta);
    }
    lbViewport.addEventListener("wheel", onWheelZoom, { passive: false });
    lb.querySelector(".case11-lb__stage").addEventListener("wheel", onWheelZoom, {
      passive: false,
    });

    lbViewport.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button !== 0) {
        return;
      }
      if (e.target && e.target.closest && e.target.closest(".case11-lb__zbtn")) {
        return;
      }
      e.preventDefault();
      panMoved = false;
      pan = { id: e.pointerId, x: e.clientX, y: e.clientY, tx: tx, ty: ty };
      lbViewport.classList.add("is-panning");
      try {
        lbViewport.setPointerCapture(e.pointerId);
      } catch (err) {
        /* ignore */
      }
    });
    lbViewport.addEventListener("pointermove", function (e) {
      if (!pan || e.pointerId !== pan.id) {
        return;
      }
      var dx = e.clientX - pan.x;
      var dy = e.clientY - pan.y;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        panMoved = true;
      }
      tx = pan.tx + dx;
      ty = pan.ty + dy;
      applyView();
    });
    function endPan(e) {
      if (!pan || (e && e.pointerId !== pan.id)) {
        return;
      }
      pan = null;
      lbViewport.classList.remove("is-panning");
    }
    lbViewport.addEventListener("pointerup", endPan);
    lbViewport.addEventListener("pointercancel", endPan);

    /* Pinch zoom */
    lbViewport.addEventListener(
      "touchstart",
      function (e) {
        if (e.touches.length === 2) {
          e.preventDefault();
          var a = e.touches[0];
          var b = e.touches[1];
          var dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
          pinch = { dist: dist, scale: scale };
          pan = null;
        }
      },
      { passive: false }
    );
    lbViewport.addEventListener(
      "touchmove",
      function (e) {
        if (e.touches.length === 2 && pinch) {
          e.preventDefault();
          var a = e.touches[0];
          var b = e.touches[1];
          var dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
          var next = pinch.scale * (dist / pinch.dist);
          scale = Math.max(zoomMin(), Math.min(zoomMax(), next));
          applyView();
        }
      },
      { passive: false }
    );
    lbViewport.addEventListener("touchend", function () {
      if (!pinch) {
        return;
      }
      if (arguments[0].touches.length < 2) {
        pinch = null;
      }
    });

    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) {
        return;
      }
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        showPage(index - 1);
      } else if (e.key === "ArrowRight") {
        showPage(index + 1);
      } else if (e.key === "+" || e.key === "=") {
        zoomBy(0.25);
      } else if (e.key === "-" || e.key === "_") {
        zoomBy(-0.25);
      } else if (e.key === "0") {
        resetView();
      }
    });
    return lb;
  }

  function isAutopsySheet(src) {
    return /(^|\/)(ana|nada|ema)\d*\.png/i.test(String(src || ""));
  }

  function isPaperSheet(src) {
    var s = String(src || "").toLowerCase();
    /* Cutout evidence (novine, letters, photos) → no cream frame */
    if (/novine-|poruka|pismo|cipela|spomenik|hover-|bg-ana|bg-nada|bg-ema|polaroid/i.test(s)) {
      return false;
    }
    /* Autopsy sheets — no white/cream lightbox matte (rose11dd) */
    if (isAutopsySheet(s)) {
      return false;
    }
    /* Witness fascikle PNGs are opaque paper */
    return /\.png(\?|$)/i.test(s);
  }

  function showPage(i) {
    if (!pages.length) {
      return;
    }
    index = (i + pages.length) % pages.length;
    lbImg.src = pages[index];
    autopsyMode = isAutopsySheet(pages[index]);
    lbImg.classList.toggle("case11-lb__img--paper", isPaperSheet(pages[index]));
    lbImg.classList.toggle("case11-lb__img--portrait", autopsyMode);
    var multi = pages.length > 1;
    btnPrev.hidden = !multi;
    btnNext.hidden = !multi;
    resetView();
    if (hintEl) {
      hintEl.textContent = multi
        ? "← → stranica · skrol / štipaljka = zum · prevuci · +/− · Esc"
        : "Skrol / štipaljka = zum · prevuci = pomeri · +/− · Esc";
    }
  }

  function openLightbox(srcs) {
    ensureLightbox();
    pages = srcs.slice();
    /* Always open first sheet */
    showPage(0);
    lb.classList.add("is-open");
    document.body.classList.add("case11-lb-open");
    document.documentElement.classList.add("case11-lb-open");
  }

  function closeLightbox() {
    if (!lb) {
      return;
    }
    lb.classList.remove("is-open");
    document.body.classList.remove("case11-lb-open");
    document.documentElement.classList.remove("case11-lb-open");
    resetView();
    if (lbImg) {
      lbImg.removeAttribute("src");
    }
  }

  /**
   * Left-side fan: sheet 0 on top; later sheets peek clearly to the RIGHT
   * (toward scene center) so the stack reads as multi-page.
   */
  function layoutFan(fan) {
    var sheets = Array.prototype.slice.call(
      fan.querySelectorAll(".case11-fan__sheet")
    );
    var n = sheets.length;
    if (!n) {
      return;
    }
    var srcs = sheets.map(function (sheet) {
      return sheet.getAttribute("data-src") || (sheet.querySelector("img") || {}).src;
    });

    sheets.forEach(function (sheet, i) {
      /* Landscape stack: later sheets peek right so multi-page is obvious */
      var rot = i === 0 ? -2 : 4 + i * 4;
      var txPeek = i === 0 ? 0 : 22 + (i - 1) * 16;
      var tyPeek = i === 0 ? 0 : 3 + (i - 1) * 2;
      var z = 20 - i;
      sheet.style.zIndex = String(z);
      sheet.style.transform =
        "translate(" + txPeek + "px, " + tyPeek + "px) rotate(" + rot + "deg)";
      sheet.classList.toggle("is-front", i === 0);

      sheet.addEventListener("mouseenter", function () {
        if (i === 0) {
          sheet.style.transform =
            "translate(0px, -6px) rotate(-2deg) scale(1.04)";
        } else {
          sheet.style.transform =
            "translate(" +
            (txPeek + 4) +
            "px, " +
            (tyPeek - 4) +
            "px) rotate(" +
            rot +
            "deg)";
        }
        sheet.style.zIndex = "30";
      });
      sheet.addEventListener("mouseleave", function () {
        sheet.style.transform =
          "translate(" + txPeek + "px, " + tyPeek + "px) rotate(" + rot + "deg)";
        sheet.style.zIndex = String(z);
      });
      sheet.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        openLightbox(srcs);
        markBoardDocFrom(fan);
      });
    });
  }

  function markBoardDocFrom(el) {
    if (!el) {
      return;
    }
    var id = el.getAttribute("data-case11-doc");
    if (!id) {
      return;
    }
    if (
      global.case11Chronology &&
      typeof global.case11Chronology.markBoardDoc === "function"
    ) {
      global.case11Chronology.markBoardDoc(id);
    }
  }

  function initPolaroids() {
    var pols = document.querySelectorAll("[data-case11-polaroid]");
    for (var i = 0; i < pols.length; i++) {
      (function (el) {
        el.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          var src =
            el.getAttribute("data-src") ||
            (el.querySelector("img") || {}).src;
          if (src) {
            openLightbox([src]);
          }
        });
      })(pols[i]);
    }
  }

  /** Groblje rollover images: click → Case 11 lightbox (+ optional mark). */
  function initGrobljeLightbox() {
    var buttons = document.querySelectorAll(".conteiner2 .case11-groblje-lb");
    if (!buttons.length) {
      return;
    }
    for (var i = 0; i < buttons.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          var src =
            btn.getAttribute("data-src") ||
            (btn.querySelector("img") || {}).src;
          if (!src) {
            return;
          }
          openLightbox([src]);
          if (
            btn.hasAttribute("data-case11-mark-groblje") &&
            global.case11Chronology &&
            typeof global.case11Chronology.markVisited === "function"
          ) {
            global.case11Chronology.markVisited("groblje");
          }
        });
      })(buttons[i]);
    }
  }

  /** Policija corkboard pins: click → Case 11 lightbox (full popup src when set). */
  function initCorkboardPins() {
    var board = document.querySelector(".conteiner13");
    if (!board) {
      return;
    }
    bindPinfileClicks(board.querySelectorAll(".pinfile1"));
  }

  function pinSrcFrom(pin) {
    var popup = pin.nextElementSibling;
    var fullImg =
      popup && popup.classList.contains("pinfile1-popup")
        ? popup.querySelector("img")
        : null;
    var thumb = pin.querySelector("img");
    return (
      pin.getAttribute("data-src") ||
      (fullImg && (fullImg.getAttribute("src") || fullImg.src)) ||
      (thumb && (thumb.getAttribute("src") || thumb.src)) ||
      ""
    );
  }

  var camPinEl = null;
  var camPinInput = null;
  var camPinMsg = null;
  var camPinScreen = null;
  var camPinFeed = null;
  var camPinPending = null;
  var DVR_SRC = "../img/case11-jovan-dvr.jpg?v=rose11dd";

  function ensureCamPin() {
    if (camPinEl) {
      return camPinEl;
    }
    camPinEl = document.createElement("div");
    camPinEl.className = "case11-cam-pin";
    camPinEl.setAttribute("role", "dialog");
    camPinEl.setAttribute("aria-modal", "true");
    camPinEl.setAttribute("aria-label", "Nadzorna kamera — DVR");
    camPinEl.innerHTML =
      '<div class="case11-cam-pin__stage">' +
      '<button type="button" class="case11-cam-pin__close" aria-label="Zatvori" data-case11-cam-pin-cancel>×</button>' +
      '<img class="case11-cam-pin__dvr" src="' +
      DVR_SRC +
      '" alt="DVR monitor">' +
      '<div class="case11-cam-pin__screen" data-case11-cam-pin-screen>' +
      '<div class="case11-cam-pin__gate">' +
      "<h2>Unesi code</h2>" +
      '<p class="case11-cam-pin__hint">Pristup snimku nadzorne kamere</p>' +
      '<form class="case11-cam-pin__row" data-case11-cam-pin-form>' +
      '<input type="password" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="••••" aria-label="Code" data-case11-cam-pin-input>' +
      '<button type="submit">OK</button>' +
      "</form>" +
      '<p class="case11-cam-pin__msg" data-case11-cam-pin-msg"></p>' +
      "</div>" +
      '<img class="case11-cam-pin__feed" alt="Snimak nadzorne kamere" data-case11-cam-pin-feed>' +
      "</div></div>";
    document.body.appendChild(camPinEl);
    camPinInput = camPinEl.querySelector("[data-case11-cam-pin-input]");
    camPinMsg = camPinEl.querySelector("[data-case11-cam-pin-msg]");
    camPinScreen = camPinEl.querySelector("[data-case11-cam-pin-screen]");
    camPinFeed = camPinEl.querySelector("[data-case11-cam-pin-feed]");

    camPinEl.addEventListener("click", function (e) {
      if (e.target === camPinEl) {
        closeCamPin();
      }
    });
    camPinEl
      .querySelector("[data-case11-cam-pin-cancel]")
      .addEventListener("click", function (e) {
        e.preventDefault();
        closeCamPin();
      });
    camPinEl
      .querySelector("[data-case11-cam-pin-form]")
      .addEventListener("submit", function (e) {
        e.preventDefault();
        if (!camPinPending) {
          return;
        }
        var expected = String(camPinPending.pass || "");
        var got = String(camPinInput.value || "").trim();
        if (got === expected) {
          try {
            sessionStorage.setItem(camPinPending.key, "1");
          } catch (err) {}
          showCamFeed(camPinPending.src);
          markBoardDocFrom(camPinPending.pin);
        } else {
          camPinMsg.textContent = "Pogrešan code.";
          camPinInput.select();
        }
      });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && camPinEl && camPinEl.classList.contains("is-open")) {
        closeCamPin();
      }
    });
    return camPinEl;
  }

  function showCamFeed(src) {
    if (!camPinScreen || !camPinFeed) {
      return;
    }
    camPinFeed.src = src || "";
    camPinScreen.classList.add("is-unlocked");
    if (camPinMsg) {
      camPinMsg.textContent = "";
    }
    if (camPinInput) {
      camPinInput.value = "";
    }
  }

  function resetCamScreen() {
    if (camPinScreen) {
      camPinScreen.classList.remove("is-unlocked");
    }
    if (camPinFeed) {
      camPinFeed.removeAttribute("src");
    }
    if (camPinMsg) {
      camPinMsg.textContent = "";
    }
    if (camPinInput) {
      camPinInput.value = "";
    }
  }

  function closeCamPin() {
    if (!camPinEl) {
      return;
    }
    camPinEl.classList.remove("is-open");
    camPinPending = null;
    resetCamScreen();
  }

  function openCamDvr(pin, pass, src) {
    ensureCamPin();
    camPinPending = {
      pin: pin,
      pass: pass,
      src: src,
      key: "case11-cam-unlock-" + pass
    };
    resetCamScreen();
    var unlocked = false;
    try {
      unlocked = sessionStorage.getItem(camPinPending.key) === "1";
    } catch (err) {}
    camPinEl.classList.add("is-open");
    if (unlocked) {
      showCamFeed(src);
      markBoardDocFrom(pin);
    } else {
      setTimeout(function () {
        if (camPinInput) {
          camPinInput.focus();
        }
      }, 30);
    }
  }

  /** House cameras: hover popup + click lightbox; locked cam → DVR + code. */
  function initHouseCams() {
    var wraps = document.querySelectorAll("[data-case11-cams]");
    for (var w = 0; w < wraps.length; w++) {
      bindCamClicks(wraps[w]);
    }
  }

  function bindCamClicks(wrap) {
    var pins = wrap.querySelectorAll(".pinfile1");
    for (var i = 0; i < pins.length; i++) {
      (function (pin) {
        if (!pin.getAttribute("tabindex")) {
          pin.setAttribute("tabindex", "0");
          pin.setAttribute("role", "button");
        }
        function openFromPin(e) {
          e.preventDefault();
          e.stopPropagation();
          var src = pinSrcFrom(pin);
          if (!src) {
            return;
          }
          var cam = pin.closest
            ? pin.closest(".case11-cam")
            : pin.parentNode;
          var pass =
            cam && cam.getAttribute
              ? cam.getAttribute("data-case11-cam-lock")
              : null;
          if (pass) {
            openCamDvr(pin, pass, src);
            return;
          }
          openLightbox([src]);
          markBoardDocFrom(pin);
        }
        pin.addEventListener("click", openFromPin);
        pin.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            openFromPin(e);
          }
        });
      })(pins[i]);
    }
  }

  function bindPinfileClicks(pins) {
    for (var i = 0; i < pins.length; i++) {
      (function (pin) {
        if (!pin.getAttribute("tabindex")) {
          pin.setAttribute("tabindex", "0");
          pin.setAttribute("role", "button");
        }
        function openFromPin(e) {
          e.preventDefault();
          e.stopPropagation();
          var src = pinSrcFrom(pin);
          if (src) {
            openLightbox([src]);
            markBoardDocFrom(pin);
          }
        }
        pin.addEventListener("click", openFromPin);
        pin.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            openFromPin(e);
          }
        });
      })(pins[i]);
    }
  }

  function init() {
    var fans = document.querySelectorAll("[data-case11-fan]");
    for (var i = 0; i < fans.length; i++) {
      layoutFan(fans[i]);
    }
    initPolaroids();
    initCorkboardPins();
    initHouseCams();
    initGrobljeLightbox();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
