/**
 * ALPS-303 — Ubistvo na Alpima (SR šema / radni stub).
 * ANSWER key ostaje offline. SOLUTION nije zaključan u kodu.
 */
(function () {
  var HUB = "../index-main.html";
  var CASE_CODE = "ALPS-303";
  var CACHE = "alps2";

  var VICTIM = "Jelena Branković";
  var HOTEL = "Hotel Amadeo";
  var PLACE = "Gestling na Ibsu";

  var PHASES = [
    {
      id: "k1",
      title: "Faza 1 — Uvod i scena",
      items: [
        "Pismo Lee Dukić (klijentka DPA)",
        "Novine „Alpske novosti“ (02.11.2022.)",
        "Portreti / scene"
      ],
      assets: ["assets/novine-alpske.png", "assets/portreti-lista.png"]
    },
    {
      id: "k2",
      title: "Faza 2 — Policija i soba 233",
      items: [
        "Policijski izveštaj Matije Galića (2022-0111-A)",
        "Spisak dokaza E1–E7",
        "Plan sobe 233"
      ],
      assets: ["assets/policijski-izvestaj.jpg", "assets/plan-soba-233.png"]
    },
    {
      id: "k3",
      title: "Faza 3 — Saslušanja",
      items: [
        "Saslušanje Emila Bilića (vodoinstalater)",
        "Saslušanje Roberta Brankovića (muž / lovac)",
        "Kaznena evidencija Emila"
      ],
      assets: []
    },
    {
      id: "k4",
      title: "Faza 4 — Svedoci",
      items: [
        "Izjava Lee Dukić (kuvarica)",
        "Izjava Mone Horvat (konobarica)"
      ],
      assets: ["assets/izjava-svedoka.jpg"]
    },
    {
      id: "k5",
      title: "Faza 5 — Forenzika i tragovi",
      items: [
        "Autopsija / toksikologija",
        "Kanta E5 (bočica / lecitin iz žumanca)",
        "Telefon + SMS 13:05",
        "Smartwatch Roberta",
        "Vizitkarta Stevana Arsića / muzička zagonetka"
      ],
      assets: ["assets/autopsija.jpg"]
    }
  ];

  /* TODO(Dragan): popuniti tek posle odobrenja — ne hardcodovati ANSWER */
  var SUSPECTS = [
    { id: "robert", name: "Robert Branković" },
    { id: "emil", name: "Emil Bilić" },
    { id: "mona", name: "Mona Horvat" },
    { id: "stevan", name: "Stevan Arsić" },
    { id: "rajko", name: "Rajko Ilić" },
    { id: "lea", name: "Lea Dukić" }
  ];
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
        VICTIM +
          " pronađena mrtva u sobi 233, " +
          HOTEL +
          ", " +
          PLACE +
          ". Policija drži Emila Bilića; sestra Lea Dukić traži DPA da nađe pravog krivca. " +
          "Ispod je radna šema faza — asseti se još seku iz arhive (ANSWER nije u igri)."
      )
    );

    var people = el("div", "alps-stub__people");
    people.appendChild(el("h2", null, "Lica (radna lista)"));
    var pul = el("ul");
    SUSPECTS.forEach(function (s) {
      pul.appendChild(el("li", null, s.name));
    });
    people.appendChild(pul);
    scene.appendChild(people);

    PHASES.forEach(function (phase) {
      var box = el("section", "alps-stub__phase");
      box.appendChild(el("h2", null, phase.title));
      var ul = el("ul");
      phase.items.forEach(function (it) {
        ul.appendChild(el("li", null, it));
      });
      box.appendChild(ul);
      if (phase.assets && phase.assets.length) {
        var gallery = el("div", "alps-stub__gallery");
        phase.assets.forEach(function (src) {
          var fig = el("figure", "alps-stub__fig");
          var img = el("img");
          img.src = src + "?v=" + CACHE;
          img.alt = phase.id + " dokaz";
          img.loading = "lazy";
          fig.appendChild(img);
          gallery.appendChild(fig);
        });
        box.appendChild(gallery);
      }
      scene.appendChild(box);
    });

    var note = el(
      "p",
      "alps-stub__note",
      "Rešenje / ANSWER nije uključen. Optužba (SOLUTION) ostaje prazna do dorade sa Draganom."
    );
    scene.appendChild(note);
    void SOLUTION;

    var back = el("a", "alps-stub__back", "← Nazad na tablu");
    back.href = HUB;
    scene.appendChild(back);

    root.appendChild(scene);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
