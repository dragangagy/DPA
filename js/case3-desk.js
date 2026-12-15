/**
 * ALPS-303 — Ubistvo na Alpima
 * Flat desk on grand piano (DENZ-style click → lightbox). SOLUTION not locked.
 */
(function () {
  var CACHE = "alps3";
  var HUB = "../index-main.html";
  var DESK_BG = "../img/alps-piano-desk.jpg?v=" + CACHE;
  var SOLUTION = null; /* filled only after Dragan approves ANSWER */

  var PAPER = {
    a4: { w: 11.2, h: 15.8 },
    a5: { w: 8.4, h: 11.8 },
    photo: { w: 9.2, h: 6.2 },
    wide: { w: 14.5, h: 10.5 },
    card: { w: 8.5, h: 5.2 }
  };

  var DOCS = [
    {
      id: "pismo",
      label: "Pismo Lee Dukić",
      src: "k1/pismo-lea.png?v=" + CACHE,
      paper: "a4"
    },
    {
      id: "novine",
      label: "Alpske novosti — 02.11.2022.",
      src: "k1/novine-alpske-sr.jpg?v=" + CACHE,
      paper: "a4"
    },
    {
      id: "portreti",
      label: "Portreti lica",
      src: "k1/portreti-sheet.jpg?v=" + CACHE,
      paper: "wide"
    },
    {
      id: "izvestaj",
      label: "Policijski izveštaj — Matija Galić",
      src: "k2/izvestaj-galic.jpg?v=" + CACHE,
      paper: "a4"
    },
    {
      id: "dokazi",
      label: "Lista dokaza E1–E7",
      src: "k2/spisak-dokaza.jpg?v=" + CACHE,
      paper: "a4"
    },
    {
      id: "plan",
      label: "Plan sobe 233",
      src: "k2/plan-soba-233.png?v=" + CACHE,
      paper: "a5"
    },
    {
      id: "emil",
      label: "Saslušanje — Emil Bilić",
      src: "k3/saslusanje-emil.jpg?v=" + CACHE,
      paper: "a4"
    },
    {
      id: "robert",
      label: "Saslušanje — Robert Branković",
      src: "k3/saslusanje-robert.jpg?v=" + CACHE,
      paper: "a4"
    },
    {
      id: "kaznena",
      label: "Kaznena evidencija — Emil",
      src: "k3/kaznena-emil.jpg?v=" + CACHE,
      paper: "a5"
    },
    {
      id: "lea",
      label: "Izjava svedoka — Lea Dukić",
      src: "k4/izjava-lea.jpg?v=" + CACHE,
      paper: "a4"
    },
    {
      id: "mona",
      label: "Izjava svedoka — Mona Horvat",
      src: "k4/izjava-mona.jpg?v=" + CACHE,
      paper: "a4"
    },
    {
      id: "autopsija",
      label: "Autopsija / toksikologija (privremeno)",
      src: "k5/autopsija-sr.jpg?v=" + CACHE,
      paper: "a4"
    },
    {
      id: "fotoA",
      label: "Foto A / scena",
      src: "k5/foto-scena-a.jpg?v=" + CACHE,
      paper: "photo"
    },
    {
      id: "fotoB",
      label: "Foto B — kanta E5",
      src: "k5/foto-kanta-e5.jpg?v=" + CACHE,
      paper: "photo"
    },
    {
      id: "fotoC",
      label: "Foto tragovi",
      src: "k5/foto-tragovi.jpg?v=" + CACHE,
      paper: "photo"
    },
    {
      id: "vizitka",
      label: "Vizitkarta — Stevan Arsić",
      src: "k5/vizitka-stevan.jpg?v=" + CACHE,
      paper: "card"
    }
  ];

  /* left/top/width/height in % of scene; rotate deg */
  var POSES = {
    pismo: { left: 3.2, top: 8, width: 10.5, height: 28, rotate: -8, z: 12 },
    novine: { left: 14.5, top: 6, width: 12, height: 30, rotate: 4, z: 11 },
    portreti: { left: 28, top: 10, width: 14, height: 20, rotate: -2, z: 10 },
    izvestaj: { left: 44, top: 7, width: 11, height: 29, rotate: 6, z: 13 },
    dokazi: { left: 57, top: 9, width: 10.5, height: 28, rotate: -5, z: 12 },
    plan: { left: 70, top: 12, width: 11, height: 18, rotate: 3, z: 14 },
    emil: { left: 5, top: 42, width: 10.5, height: 28, rotate: 5, z: 15 },
    robert: { left: 17.5, top: 44, width: 10.5, height: 28, rotate: -4, z: 14 },
    kaznena: { left: 30, top: 48, width: 9, height: 20, rotate: 7, z: 13 },
    lea: { left: 42, top: 42, width: 10.5, height: 28, rotate: -6, z: 16 },
    mona: { left: 55, top: 45, width: 10.5, height: 28, rotate: 4, z: 15 },
    autopsija: { left: 68, top: 40, width: 11, height: 29, rotate: -3, z: 17 },
    fotoA: { left: 82, top: 12, width: 12, height: 14, rotate: 8, z: 18 },
    fotoB: { left: 83, top: 32, width: 12, height: 14, rotate: -7, z: 18 },
    fotoC: { left: 82, top: 52, width: 12, height: 14, rotate: 5, z: 18 },
    vizitka: { left: 72, top: 72, width: 10, height: 10, rotate: -12, z: 20 }
  };

  var zTop = 30;
  var activeLb = null;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function applyPose(node, pose, scene) {
    var rect = scene.getBoundingClientRect();
    var sw = Math.max(rect.width, 1);
    var sh = Math.max(rect.height, 1);
    var paper = PAPER[node._paper] || PAPER.a4;
    var wPct = pose.width != null ? pose.width : paper.w;
    var hPct = pose.height != null ? pose.height : paper.h;
    node.style.left = pose.left + "%";
    node.style.top = pose.top + "%";
    node.style.width = (wPct / 100) * sw + "px";
    node.style.height = (hPct / 100) * sh + "px";
    node.style.zIndex = String(pose.z || 10);
    var face = node.querySelector(".denz-doc__face");
    if (face) {
      face.style.transform = "rotate(" + (pose.rotate || 0) + "deg)";
    }
  }

  function closeLightbox() {
    if (!activeLb) return;
    if (activeLb._onKey) {
      document.removeEventListener("keydown", activeLb._onKey);
    }
    if (activeLb.parentNode) activeLb.parentNode.removeChild(activeLb);
    activeLb = null;
    document.documentElement.classList.remove("denz-lb-open");
    document.body.classList.remove("denz-lb-open");
  }

  function openLightbox(src, label) {
    closeLightbox();
    var overlay = el("div", "denz-lb");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", label || "Dokaz");

    var close = el("button", "denz-lb__close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Zatvori");
    close.addEventListener("click", function (e) {
      e.preventDefault();
      closeLightbox();
    });

    var stage = el("div", "denz-lb__stage");
    var viewport = el("div", "denz-lb__viewport");
    var img = el("img", "denz-lb__img");
    img.draggable = false;
    img.src = src;
    img.alt = label || "";
    if (/\.png(\?|$)/i.test(src)) img.classList.add("is-transparent");

    var scale = 1;
    var tx = 0;
    var ty = 0;
    var pan = null;

    function applyView() {
      img.style.transform =
        "translate(" + tx + "px, " + ty + "px) scale(" + scale + ")";
    }
    applyView();

    viewport.addEventListener(
      "wheel",
      function (e) {
        e.preventDefault();
        scale = Math.max(0.25, Math.min(12, scale + (e.deltaY > 0 ? -0.18 : 0.18)));
        applyView();
      },
      { passive: false }
    );

    var panMoved = false;
    viewport.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button !== 0) return;
      if (e.target && e.target.closest && e.target.closest(".denz-lb__close")) {
        return;
      }
      panMoved = false;
      pan = { id: e.pointerId, x: e.clientX, y: e.clientY, tx: tx, ty: ty };
      viewport.classList.add("is-panning");
      try {
        viewport.setPointerCapture(e.pointerId);
      } catch (err) {
        /* ignore */
      }
    });
    viewport.addEventListener("pointermove", function (e) {
      if (!pan || e.pointerId !== pan.id) return;
      var dx = e.clientX - pan.x;
      var dy = e.clientY - pan.y;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) panMoved = true;
      tx = pan.tx + dx;
      ty = pan.ty + dy;
      applyView();
    });
    function endPan(e) {
      if (!pan || (e && e.pointerId !== pan.id)) return;
      pan = null;
      viewport.classList.remove("is-panning");
      if (!panMoved && scale <= 1.02) closeLightbox();
    }
    viewport.addEventListener("pointerup", endPan);
    viewport.addEventListener("pointercancel", endPan);

    var cap = el("p", "denz-lb__cap", label || "");
    var hint = el(
      "p",
      "denz-lb__hint",
      "Skrol = zum · prevuci = pomeri · Esc / × = zatvori"
    );

    viewport.appendChild(img);
    stage.appendChild(viewport);
    overlay.appendChild(close);
    overlay.appendChild(stage);
    overlay.appendChild(cap);
    overlay.appendChild(hint);
    document.body.appendChild(overlay);
    document.documentElement.classList.add("denz-lb-open");
    document.body.classList.add("denz-lb-open");
    activeLb = overlay;

    overlay._onKey = function (e) {
      if (e.key === "Escape") closeLightbox();
    };
    document.addEventListener("keydown", overlay._onKey);
  }

  function makeDoc(doc, scene) {
    var pose = POSES[doc.id] || { left: 10, top: 10, width: 10, height: 15, z: 10 };
    var btn = el("button", "denz-doc denz-doc--photo is-layout-locked");
    btn.type = "button";
    btn.setAttribute("data-doc-key", doc.id);
    btn.setAttribute("aria-label", doc.label);
    btn.title = doc.label;
    btn._paper = doc.paper || "a4";

    var face = el("span", "denz-doc__face");
    var img = el("img");
    img.src = doc.src;
    img.alt = doc.label;
    img.draggable = false;
    face.appendChild(img);
    btn.appendChild(face);

    var down = null;
    btn.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button !== 0) return;
      zTop += 1;
      btn.style.zIndex = String(zTop);
      down = { x: e.clientX, y: e.clientY };
    });
    btn.addEventListener("pointerup", function (e) {
      if (!down) return;
      var dx = Math.abs(e.clientX - down.x);
      var dy = Math.abs(e.clientY - down.y);
      down = null;
      if (dx < 6 && dy < 6) {
        openLightbox(doc.lightboxSrc || doc.src, doc.label);
      }
    });

    applyPose(btn, pose, scene);
    return btn;
  }

  function mountDesk(root) {
    root.innerHTML = "";
    root.className = "denz-desk-root alps-desk-root";

    var scene = el("div", "denz-desk-scene alps-piano-scene");
    scene.style.backgroundImage = 'url("' + DESK_BG + '")';
    scene.setAttribute("aria-label", "Radni sto — veliki klavir ALPS-303");

    var layer = el("div", "denz-docs-layer");
    DOCS.forEach(function (doc) {
      layer.appendChild(makeDoc(doc, scene));
    });
    scene.appendChild(layer);

    var badge = el("div", "alps-desk-badge");
    badge.appendChild(el("strong", null, "ALPS-303"));
    badge.appendChild(
      el("span", null, "Ubistvo na Alpima · Hotel Amadeo · soba 233")
    );
    var back = el("a", "alps-desk-back", "← tabla");
    back.href = HUB;
    badge.appendChild(back);
    root.appendChild(badge);
    root.appendChild(scene);

    void SOLUTION;

    function relayout() {
      DOCS.forEach(function (doc) {
        var node = layer.querySelector('[data-doc-key="' + doc.id + '"]');
        if (node) applyPose(node, POSES[doc.id], scene);
      });
    }
    window.addEventListener("resize", relayout);
    if (window.ResizeObserver) {
      new ResizeObserver(relayout).observe(scene);
    }
  }

  function boot() {
    var root = document.getElementById("alps-desk-root");
    if (!root) return;
    mountDesk(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
