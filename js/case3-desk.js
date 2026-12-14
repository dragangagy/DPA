/**
 * ALPS-303 — Ubistvo na Alpima (scaffold / stub).
 * Template shape follows case4 desk shell; plot/suspects/solution NOT locked.
 * TODO(Dragan): victim, Alpine location, evidence packs, win condition.
 */
(function () {
  var HUB = "../index-main.html";
  var CASE_CODE = "ALPS-303";
  var CACHE = "alps1";

  /* TODO: replace placeholders with real evidence paths under case3/k1..k5 */
  var PLACEHOLDER_SLOTS = [
    { id: "k1", label: "Faza 1 — TODO dokazi", folder: "k1" },
    { id: "k2", label: "Faza 2 — TODO dokazi", folder: "k2" },
    { id: "k3", label: "Faza 3 — TODO dokazi", folder: "k3" },
    { id: "k4", label: "Faza 4 — TODO dokazi", folder: "k4" },
    { id: "k5", label: "Faza 5 — TODO dokazi", folder: "k5" }
  ];

  /* TODO: do not invent canon — leave empty until Dragan confirms */
  var SUSPECTS = [];
  var SOLUTION = null;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function mount() {
    var root = document.getElementById("alps-desk-root");
    if (!root) return;

    var scene = el("section", "alps-stub");
    scene.appendChild(el("p", "alps-stub__code", CASE_CODE));
    scene.appendChild(el("h1", "alps-stub__title", "Ubistvo na Alpima"));
    scene.appendChild(
      el(
        "p",
        "alps-stub__lead",
        "Predmet je otvoren u arhivi, ali radni sto još nema zaključane činjenice. " +
          "Ovo je scaffolding (šablon kao DENZ sto) — žrtva, lokacija, dokazi i rešenje dolaze od Dragana."
      )
    );

    var list = el("ul", "alps-stub__slots");
    PLACEHOLDER_SLOTS.forEach(function (slot) {
      var li = el("li", "alps-stub__slot");
      li.appendChild(el("strong", null, slot.label));
      li.appendChild(
        el("span", "alps-stub__path", "case3/" + slot.folder + "/ (prazno · " + CACHE + ")")
      );
      list.appendChild(li);
    });
    scene.appendChild(list);

    var todos = el("div", "alps-stub__todos");
    todos.appendChild(el("h2", null, "TODO (nije kanon)"));
    var ul = el("ul");
    [
      "Ime žrtve i osnovni faktografski profil",
      "Alpska lokacija (država / planina / skijalište / chalet…)",
      "Lista osumnjičenih (SUSPECTS[]) — prazno do odobrenja",
      "Dokazi po fazama k1–k5 + asset putanje",
      "Uslovi za optužbu / SOLUTION — ne izmišljati unapred",
      "Intro mejl / P.S. na tabli ako treba posebna dozvola"
    ].forEach(function (t) {
      ul.appendChild(el("li", null, t));
    });
    todos.appendChild(ul);
    scene.appendChild(todos);

    var back = el("a", "alps-stub__back", "← Nazad na tablu");
    back.href = HUB;
    scene.appendChild(back);

    /* Silence unused until plot lands — keeps hooks visible to greppers */
    void SUSPECTS;
    void SOLUTION;

    root.appendChild(scene);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
