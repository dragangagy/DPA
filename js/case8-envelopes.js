/**
 * FPI-477 Nestala Sandra Suzanova — desk workspace (rokovnik / pano / gomila).
 * Serbian COPY envelopes only. Progress in localStorage.
 */
(function (global) {
  var STORAGE_MAX = "fpi477-max-envelope";
  var STORAGE_MAIL = "fpi477-mailbox-msg";
  var STORAGE_DONE = "fpi477-case-done";
  var STORAGE_VIEW = "fpi477-desk-view";
  var STORAGE_POS = "fpi477-positions-";
  var STORAGE_PINS = "fpi477-cork-pins";
  /* Layout freeze for koverte 1–4 until explicit unlock (progress unlock stays separate) */
  var STORAGE_LAYOUT_LOCK = "fpi477-layout-lock";
  var STORAGE_HOT = "fpi477-envelope-ui";
  var STORAGE_OKVIR = "fpi477-okvir-face";
  var STORAGE_INTRO = "fpi477-intro-mail-read";
  var STORAGE_OPENED = "fpi477-opened-envelopes";
  var STORAGE_BAKED_PROPS = "fpi477-baked-props";
  /* Set only after player flips zoom to couple (back). Bumped key clears stale early unlocks. */
  var STORAGE_POSTCARD = "fpi477-postcard-couple-seen";
  var OKVIR_FRONT = "../img/desk-okvir-prednja.png";
  var OKVIR_BACK = "../img/desk-okvir-zadnja.png";
  var INTRO_MAIL_SRC = "../img/desk-intro-mail.png";
  var POSTCARD_FRONT = "../img/desk-postcard-front.jpg";
  var POSTCARD_BACK = "../img/desk-postcard-back.jpg";
  var HUB = "slucaj8.html";
  var DRAG_THRESHOLD_PX = 6;
  var DEFAULT_LAYOUT_LOCK = {
    "1": true,
    "2": true,
    "3": true,
    "4": true,
    "5": true,
    okvir: true,
    prijatelji: true,
    rok: true
  };
  var PROP_LAYOUT_IDS = ["prijatelji", "rok"];
  /* Otključaj / Zaključaj — every movable desk layer */
  var ALL_LAYOUT_IDS = ["1", "2", "3", "4", "5", "okvir", "prijatelji", "rok"];

  /**
   * Circus-selfie polaroid deck „Prijatelji“ (upper-right spil).
   * Names: best-effort match from COPY izjave ↔ asset descriptions.
   */
  var PRIJATELJI = [
    { id: 1, src: "../img/prijatelji/01.png", name: "Sandra Suzanova" },
    { id: 2, src: "../img/prijatelji/02.png", name: "Katarina Petrova" },
    { id: 3, src: "../img/prijatelji/03.png", name: "Đukica Diks" },
    { id: 4, src: "../img/prijatelji/04.png", name: "Suzica Diks" },
    { id: 5, src: "../img/prijatelji/05.png", name: "Gagy Archibald" },
    { id: 6, src: "../img/prijatelji/06.png", name: "Gospođica GAGA" },
    { id: 7, src: "../img/prijatelji/07.png", name: "Aleksej Beninging" },
    { id: 8, src: "../img/prijatelji/08.png", name: "Olivie Beninging" }
  ];
  var DEFAULT_HOT = {
    gomila: { left: 0.5, top: 38, width: 28, height: 58 },
    rokovnik: { left: 66, top: 48, width: 30, height: 48 }
  };

  /**
   * Baked Edge-arranged desk/pano poses (locked layout).
   * Locked envelopes always use these; localStorage overrides only when unlocked.
   */
  var DEFAULT_DOC_POSES = {
    "1": {
      "2-mapa-cirkusa.jpg": {
        "left": 40.2522,
        "top": 8.78842,
        "width": 9.8,
        "height": 13.8826,
        "rotate": -1.2,
        "scale": 1
      },
      "1.jpg": {
        "left": 77.3732,
        "top": 18.4046,
        "width": 6.4,
        "height": 15.1002,
        "rotate": 0,
        "scale": 1
      },
      "5-pravila-cirkusa.jpg": {
        "left": 61.5004,
        "top": 11.5546,
        "width": 9.32399,
        "height": 25.746,
        "rotate": 0,
        "scale": 1
      },
      "4-poruka-o-otkupu.jpg": {
        "left": 40.8603,
        "top": 25.6964,
        "width": 9.38,
        "height": 25.618,
        "rotate": -1.2,
        "scale": 1
      },
      "3-slika-kljuca.jpg": {
        "left": 41.1973,
        "top": 22.0055,
        "width": 10.5439,
        "height": 11.3522,
        "rotate": 0,
        "scale": 1
      },
      "2.jpg": {
        "left": 82.3006,
        "top": 7.65636,
        "width": 6.4,
        "height": 15.3221,
        "rotate": 1.2,
        "scale": 1
      },
      "olivie-beninging.pdf": {
        "left": 51.1967,
        "top": 61.235,
        "width": 11.96,
        "height": 28.3019,
        "rotate": 0,
        "scale": 1
      },
      "gospodica-gaga-strongman.pdf": {
        "left": 44.6947,
        "top": 67.2856,
        "width": 11.96,
        "height": 28.3019,
        "rotate": 0,
        "scale": 1
      },
      "1-poster.jpg": {
        "left": 15.8646,
        "top": 62.4986,
        "width": 34.6561,
        "height": 20.864,
        "rotate": -36.3,
        "scale": 1
      },
      "6-kljuc-francuski.png": {
        "left": 59.8643,
        "top": 32.1136,
        "width": 28.8561,
        "height": 70,
        "rotate": 61.2,
        "scale": 1
      },
      "gaga-p1.jpg": {
        "left": 46.5471,
        "top": 61.5325,
        "width": 13.3857,
        "height": 32.3878,
        "rotate": -4,
        "scale": 1
      },
      "olivie-p1.jpg": {
        "left": 53.6799,
        "top": 55.78,
        "width": 12.7444,
        "height": 31.1139,
        "rotate": -2,
        "scale": 1
      },
      "program-februar.png": {
        "left": 51.9609,
        "top": 16.2662,
        "width": 10.8871,
        "height": 29.9941,
        "rotate": 0,
        "scale": 1
      }
    },
    "2": {
      "5-slika-2.jpg": {
        "left": 39.6675,
        "top": 8.99071,
        "width": 12.2121,
        "height": 17.0381,
        "rotate": 0,
        "scale": 1
      },
      "4-slika-1.jpg": {
        "left": 55.923,
        "top": 18.1911,
        "width": 12.451,
        "height": 14.7253,
        "rotate": -1.2,
        "scale": 1
      },
      "6-slika-3.jpg": {
        "left": 75.4293,
        "top": 1.92943,
        "width": 12.2917,
        "height": 39.9199,
        "rotate": 1.2,
        "scale": 1
      },
      "aleksej-beninging.pdf": {
        "left": 38.9056,
        "top": 57.1199,
        "width": 11.96,
        "height": 29.0255,
        "rotate": -2,
        "scale": 1
      },
      "sandra-suzanova-svlacionica.pdf": {
        "left": 32.2451,
        "top": 62.4895,
        "width": 11.96,
        "height": 29.7137,
        "rotate": -4,
        "scale": 1
      },
      "banovacke-novine-full.jpg": {
        "left": 12.5207,
        "top": 66.1787,
        "width": 42.4586,
        "height": 15.4182,
        "rotate": -51.2,
        "scale": 1
      },
      "prepiska-izjave.jpg": {
        "left": 46.149,
        "top": 61.8156,
        "width": 12.8295,
        "height": 30.9724,
        "rotate": -4,
        "scale": 1
      },
      "popisni-list.jpg": {
        "left": 53.9188,
        "top": 52.9491,
        "width": 13.6401,
        "height": 31.5386,
        "rotate": -2,
        "scale": 1
      }
    },
    "3": {
      "7-racun-3.png": {
        "left": 60.4612,
        "top": 4.2484,
        "width": 10.5401,
        "height": 12.8853,
        "rotate": 1.2,
        "scale": 1
      },
      "4-1.pdf": {
        "left": 26.1394,
        "top": 62.3692,
        "width": 11.96,
        "height": 29.7137,
        "rotate": -4,
        "scale": 1
      },
      "3-1.pdf": {
        "left": 70.275,
        "top": 67.4556,
        "width": 11.96,
        "height": 29.7137,
        "rotate": 4,
        "scale": 1
      },
      "2-2.pdf": {
        "left": 57.3247,
        "top": 52.809,
        "width": 11.96,
        "height": 29.0255,
        "rotate": 2,
        "scale": 1
      },
      "2-1.pdf": {
        "left": 57.5088,
        "top": 58.6031,
        "width": 11.96,
        "height": 28.3019,
        "rotate": 0,
        "scale": 1
      },
      "1-2.pdf": {
        "left": 43.6826,
        "top": 52.449,
        "width": 11.96,
        "height": 29.0255,
        "rotate": -2,
        "scale": 1
      },
      "1-1.pdf": {
        "left": 40.2865,
        "top": 48.9013,
        "width": 11.96,
        "height": 29.7137,
        "rotate": -4,
        "scale": 1
      },
      "5b-find-my-phone.jpg": {
        "left": 76.5438,
        "top": 6.56102,
        "width": 10.3013,
        "height": 20.5286,
        "rotate": -1.2,
        "scale": 1
      },
      "katarina-p1.jpg": {
        "left": 28.3146,
        "top": 59.2678,
        "width": 15.218,
        "height": 37.7665,
        "rotate": -4,
        "scale": 1
      },
      "aleksej-p1.jpg": {
        "left": 59.7471,
        "top": 58.3292,
        "width": 12.7499,
        "height": 34.0863,
        "rotate": -10.1,
        "scale": 1
      },
      "emailovi.jpg": {
        "left": 40.0488,
        "top": 9.26469,
        "width": 11.7613,
        "height": 30.4062,
        "rotate": 2,
        "scale": 1
      },
      "diks-p1.jpg": {
        "left": 37.9952,
        "top": 53.7984,
        "width": 14.5811,
        "height": 40.1727,
        "rotate": -2,
        "scale": 1
      },
      "6-racuni-1-2.jpg": {
        "left": 80.7503,
        "top": 75.3681,
        "width": 6.4,
        "height": 17.6716,
        "rotate": 0,
        "scale": 1
      },
      "racun-rcolor.png": {
        "left": 67.4207,
        "top": 27.2928,
        "width": 4.2084,
        "height": 16.6765,
        "rotate": -4,
        "scale": 1
      },
      "racun-dis.png": {
        "left": 59.4917,
        "top": 23.1373,
        "width": 5.2016,
        "height": 24.3199,
        "rotate": 4,
        "scale": 1
      },
      "polaroid-gagy.jpg": {
        "left": 86.0981,
        "top": 9.75936,
        "width": 6.4,
        "height": 18.7734,
        "rotate": -1.2,
        "scale": 1
      }
    },
    "4": {
      "flajer-macura-desk": {
        "left": 22.1513,
        "top": 47.2875,
        "width": 25.855,
        "height": 48.4159,
        "rotate": -2,
        "scale": 1
      },
      "4-slika-1.jpg": {
        "left": 58.4706,
        "top": 8.45651,
        "width": 10.3013,
        "height": 19.7046,
        "rotate": 1.2,
        "scale": 1
      },
      "flajer-macura-pano-2": {
        "left": 23.477,
        "top": 53.1318,
        "width": 22.6185,
        "height": 41.0636,
        "rotate": 0,
        "scale": 1
      },
      "maska-arlekin.png": {
        "left": 70.7016,
        "top": 5.01834,
        "width": 25.2181,
        "height": 34.4032,
        "rotate": 30.9,
        "scale": 1
      },
      "lovers-candy.png": {
        "left": 42.7885,
        "top": 11.9031,
        "width": 10.4092,
        "height": 21.2378,
        "rotate": 145.6,
        "scale": 1
      },
      "1-popis-stvari.pdf": {
        "left": 52.2,
        "top": 54.88,
        "width": 12.7055,
        "height": 32.1147,
        "rotate": -4,
        "scale": 1
      },
      "popisni-list.jpg": {
        "left": 50.0503,
        "top": 54.88,
        "width": 14.4697,
        "height": 39.8223,
        "rotate": -4,
        "scale": 1
      }
    },
    "okvir": {
      "front": {
        "left": 82.2006,
        "top": 26.4488,
        "width": 10.0668,
        "height": 30.5506,
        "rotate": 4,
        "scale": 1
      },
      "back": {
        "left": 79.4044,
        "top": 41.6213,
        "width": 13.3854,
        "height": 17.8865,
        "rotate": -3.6,
        "scale": 1
      }
    },
    "prijatelji": {
      "deck": {
        "left": 82.4395,
        "top": 56.8805,
        "width": 13.0923,
        "height": 35.3631,
        "rotate": 4,
        "scale": 1
      }
    },
    "rok": {
      "sealed": {
        "left": 66.5,
        "top": 62,
        "width": 26,
        "height": 40,
        "rotate": -16,
        "scale": 0.85
      }
    },
    "5": {
      "k5-prepis-izjave.jpg": {
        "left": 40.758,
        "top": 57.0463,
        "width": 14.0758,
        "height": 35.0893,
        "rotate": -3.2,
        "scale": 1
      }
    }
  };


  var DEFAULT_PIN_POSES = {
    "1": {
      "pin-01": {
        "left": 48.1401,
        "top": 9.21691
      },
      "pin-02": {
        "left": 40.75,
        "top": 9.5
      },
      "pin-03": {
        "left": 79.2197,
        "top": 19.8326
      },
      "pin-04": {
        "left": 76.6864,
        "top": 7.94307
      },
      "pin-05": {
        "left": 85.2994,
        "top": 8.08457
      },
      "pin-06": {
        "left": 44.0,
        "top": 27.5461
      },
      "pin-07": {
        "left": 53.0907,
        "top": 17.4966
      },
      "pin-08": {
        "left": 62.5796,
        "top": 17.7797
      },
      "pin-09": {
        "left": 90.2213,
        "top": 19.7613
      },
      "pin-10": {
        "left": 90.3153,
        "top": 27.6877
      }
    },
    "2": {
      "pin-01": {
        "left": 48.1401,
        "top": 9.21691
      },
      "pin-02": {
        "left": 40.75,
        "top": 9.5
      },
      "pin-03": {
        "left": 79.2197,
        "top": 19.8326
      },
      "pin-04": {
        "left": 76.6864,
        "top": 7.94307
      },
      "pin-05": {
        "left": 85.2994,
        "top": 8.08457
      },
      "pin-06": {
        "left": 44.0,
        "top": 27.5461
      },
      "pin-07": {
        "left": 53.0907,
        "top": 17.4966
      },
      "pin-08": {
        "left": 62.5796,
        "top": 17.7797
      },
      "pin-09": {
        "left": 90.2213,
        "top": 19.7613
      },
      "pin-10": {
        "left": 90.3153,
        "top": 27.6877
      }
    },
    "3": {
      "pin-01": {
        "left": 48.1401,
        "top": 9.21691
      },
      "pin-02": {
        "left": 40.75,
        "top": 9.5
      },
      "pin-03": {
        "left": 79.2197,
        "top": 19.8326
      },
      "pin-04": {
        "left": 76.6864,
        "top": 7.94307
      },
      "pin-05": {
        "left": 85.2994,
        "top": 8.08457
      },
      "pin-06": {
        "left": 66.1338,
        "top": 6.17313
      },
      "pin-07": {
        "left": 61.371,
        "top": 25.9892
      },
      "pin-08": {
        "left": 62.5796,
        "top": 17.7797
      },
      "pin-09": {
        "left": 90.2213,
        "top": 19.7613
      },
      "pin-10": {
        "left": 90.3153,
        "top": 27.6877
      }
    },
    "4": {
      "pin-01": {
        "left": 48.1401,
        "top": 9.21691
      },
      "pin-02": {
        "left": 40.75,
        "top": 9.5
      },
      "pin-03": {
        "left": 79.2197,
        "top": 19.8326
      },
      "pin-04": {
        "left": 76.6864,
        "top": 7.94307
      },
      "pin-05": {
        "left": 85.2994,
        "top": 8.08457
      },
      "pin-06": {
        "left": 44.0,
        "top": 27.5461
      },
      "pin-07": {
        "left": 53.0907,
        "top": 17.4966
      },
      "pin-08": {
        "left": 62.5796,
        "top": 17.7797
      },
      "pin-09": {
        "left": 90.2213,
        "top": 19.7613
      },
      "pin-10": {
        "left": 90.3153,
        "top": 27.6877
      }
    },
    "5": {
      "pin-01": {
        "left": 48.1401,
        "top": 9.21691
      },
      "pin-02": {
        "left": 40.75,
        "top": 9.5
      },
      "pin-03": {
        "left": 79.2197,
        "top": 19.8326
      },
      "pin-04": {
        "left": 76.6864,
        "top": 7.94307
      },
      "pin-05": {
        "left": 85.2994,
        "top": 8.08457
      },
      "pin-06": {
        "left": 44.0,
        "top": 27.5461
      },
      "pin-07": {
        "left": 53.0907,
        "top": 17.4966
      },
      "pin-08": {
        "left": 62.5796,
        "top": 17.7797
      },
      "pin-09": {
        "left": 90.2213,
        "top": 19.7613
      },
      "pin-10": {
        "left": 90.3153,
        "top": 27.6877
      }
    }
  };

  /* Corkboard push-pins — distinct colors; locked poses in DEFAULT_PIN_POSES */
  var CORK_PINS = [
    { id: "pin-01", color: "#c62828", label: "Crvena" },
    { id: "pin-02", color: "#1565c0", label: "Plava" },
    { id: "pin-03", color: "#2e7d32", label: "Zelena" },
    { id: "pin-04", color: "#f9a825", label: "Žuta" },
    { id: "pin-05", color: "#6a1b9a", label: "Ljubičasta" },
    { id: "pin-06", color: "#ef6c00", label: "Narandžasta" },
    { id: "pin-07", color: "#00838f", label: "Tirkiz" },
    { id: "pin-08", color: "#ad1457", label: "Roze" },
    { id: "pin-09", color: "#4e342e", label: "Braon" },
    { id: "pin-10", color: "#f5f5f5", label: "Bela" }
  ];

  var ORDINAL = ["", "prva", "druga", "treća", "četvrta", "peta"];
  var ORDINAL_ADJ = ["", "prve", "druge", "treće", "četvrte", "pete"];

  /**
   * Serbian COPY mails + solutions (structure from FPI stage cards / boss mails;
   * names & facts from Sandra archive: nalepnica + desk-intro-mail + evidence).
   */
  var ENVELOPES = [
    {
      id: 1,
      title: "Prva faza",
      question: "Da li je Aleksej ostavio poruku?",
      /* Note found at Aleksej’s door / question subject — not that he wrote it */
      answerId: 7,
      /* Phase 1: only Aleksej polaroid; Da/Ne on his card (correct = Ne) */
      answerMode: "yesno",
      focusId: 7,
      answerYesNo: "ne",
      objectiveTitle: "Cilj prve faze:",
      solutionTitle: "Rešenje prve faze",
      explain: [
        "Odlično urađeno! Poruka za otkup nije bila na Aleksejevoj prikolici kada se sastao sa gospođicom Gagom u 19:45 radi probe – ona bi je sigurno primetila!",
        "Aleksej je bio sa gospođicom Gagom i nastupao sve do 20:30, kada se završila pauza između nastupa.",
        "Gospođica Gaga se vratila u glavni cirkuski šator da kaže Alekseju da je Sandra nestala, ali on je morao da ostane do kraja predstave.",
        "Na dve Instagram objave cirkusa Beningin, vidi se kako Aleksej posmatra nastupe klovnova i Katarine.",
        "Zatim je morao da ostane u glavnom šatoru sve do završetka predstave."
      ],
      mail: {
        from: "DPA — Istraga <dpaistraga@gmail.com>",
        to: "istraživač@dpa.rs",
        date: "Pon 02/07/2024 11:05",
        subject: "FPI-477 — Nestala Sandra Suzanova (prva faza)",
        body: [
          "Dobro. Aleksej Beninging nas je unajmio. Kaže da nije umešan u Sandrin nestanak i traži da to dokažemo.",
          "U prvoj koverti su dokazi koje je prikupio: poster, mapa, poruka o otkupnini, pravila cirkusa, ključevi i izjave.",
          "Cilj prve faze: da li je Aleksej ostavio poruku? Pregledaj dokaze, pa stikliraj osumnjičenog.",
          "Manje priče — više traga. Javi kad imaš odgovor."
        ],
        sign: "— DPA"
      },
      brief: "Prvi koverat — dokazi prve faze (srpski COPY materijal).",
      openCover: "k1/Xprva-faza.jpg",
      items: [
        /* Xprva-faza / X9 / X10 excluded (filename starts with X) */
        /* K1 paper sizes: poster A3; poruka/pravila A4; mapa A5; ključ A6; ostale slike polaroid */
        {
          src: "k1/1-poster.jpg",
          deskSrc: "../img/fpi-poster-rolled.png",
          label: "Pano / poster",
          paper: "a3"
        },
        { src: "k1/2-mapa-cirkusa.jpg", label: "Mapa cirkusa", paper: "a5" },
        {
          src: "k1/program-februar.png",
          label: "Program za februar",
          paper: "a5",
          underSrc: "k1/2-mapa-cirkusa.jpg"
        },
        { src: "k1/3-slika-kljuca.jpg", label: "Slika ključa", paper: "a6" },
        { src: "k1/6-kljuc-francuski.png", label: "Ključ francuski", paper: "a6" },
        { src: "k1/4-poruka-o-otkupu.jpg", label: "Poruka o otkupu", paper: "a4" },
        { src: "k1/5-pravila-cirkusa.jpg", label: "Pravila cirkusa", paper: "a4" },
        /* Corkboard polaroid pair — framed stills (IG screenshots live as 1.png / 2.png) */
        { src: "k1/1.jpg", label: "Đukica i Suzica", paper: "polaroid" },
        { src: "k1/2.jpg", label: "Katarina Petrova", paper: "polaroid" },
        {
          src: "k1/gaga-p1.jpg",
          pages: ["k1/gaga-p1.jpg", "k1/gaga-p2.jpg"],
          label: "Gospođica GAGA Strongman",
          paper: "a4",
          zone: "desk"
        },
        {
          src: "k1/olivie-p1.jpg",
          pages: ["k1/olivie-p1.jpg", "k1/olivie-p2.jpg"],
          label: "Olivie Beninging",
          paper: "a4",
          zone: "desk"
        }
      ]
    },
    {
      id: 2,
      title: "Druga faza",
      question: "Ko je napisao poruku?",
      /* Aleksej izjava: Sandra staged the ransom note */
      answerId: 1,
      objectiveTitle: "Cilj druge faze:",
      solutionTitle: "Rešenje druge faze",
      explain: [
        "Sviđa mi se kako razmišljate. Sandra je sama ostavila poruku, koristeći makaze, lepak i selotejp sa spiska inventara.",
        "Takođe je upotrebila selotejp da prekrije CCTV kameru (sigurnosnu kameru), koja je prestala da prikazuje sliku u 20:25.",
        "Jedna važna stvar koja nedostaje na spisku inventara jesu časopisi naslagani u uglu Sandrine garderobe na fotografiji.",
        "Prvo crveno slovo na vrhu poruke za otkup isečeno je iz časopisa Cosmo, koji se nalazi na vrhu gomile na fotografiji.",
        "Ostale časopise iz te gomile morala je da iskoristi za preostala slova, a zatim je uklonila dokaze.",
        "Zaključak: Sandra Suzanova je sama napisala poruku za otkup i inscenirala sopstveni nestanak."
      ],
      mail: {
        from: "DPA šef <dpaistraga@gmail.com>",
        to: "istraživač@dpa.rs",
        date: "Uto 02/08/2024 12:48",
        subject: "RE: FPI-477 — Nestala Sandra (druga faza)",
        body: [
          "Odlično urađeno! Poruka za otkup nije bila na Aleksejevoj prikolici kada je otišao, jer bi je gospođica Gaga primetila. Takođe, njegovo kretanje je bilo pokriveno dokazima sve do njegovog povratka. Time ste proverili sve mogućnosti.",
          "To me čini veoma srećnim. Ali, nažalost po vas, to neće dugo trajati. Sada imamo novo pitanje.",
          "Ako Aleksej nije ostavio poruku, ko je onda to uradio?",
          "Evo nekoliko dokaza koji bi mogli da vam pomognu da to otkrijete.",
          "Čak smo uspeli da dođemo do fotografije garderobe gospođice Suzanove, snimljene samo nekoliko dana pre njenog nestanka. Fotografiju je napravio lokalni novinar koji je izveštavao o njenom padu.",
          "Pronašli smo i još jednu fotografiju na Instagramu cirkusa, snimljenu uveče 4. u mesecu, koju je objavio korisnik @miss_dianne_23. Pretpostavljamo da je ta osoba bila gost cirkusa.",
          "Ostatak istrage prepuštam vama.",
          "Sada mi donesite odgovore. Ne želim da čujem ni glasa od vas dok ih ne pronađete!"
        ],
        sign: "– DPA šef"
      },
      brief: "Drugi koverat — stigao na rokovnik nakon prve faze.",
      openCover: "k2/Xdruga-faza.jpg",
      items: [
        /* Xdruga-faza excluded; old K2 PDFs removed — DPA sheets on desk */
        {
          src: "k2/banovacke-novine-full.jpg",
          deskSrc: "k2/banovacke-novine-sto.png",
          label: "Banovačke Novine",
          paper: "rolled"
        },
        {
          src: "k2/prepiska-izjave.jpg",
          label: "Prepiska izjave (Aleksej)",
          paper: "a4",
          zone: "desk"
        },
        {
          src: "k2/popisni-list.jpg",
          label: "Popisni list",
          paper: "a4",
          zone: "desk"
        },
        { src: "k2/4-slika-1.jpg", label: "Slika 1" },
        { src: "k2/5-slika-2.jpg", label: "Slika 2" },
        { src: "k2/6-slika-3.jpg", label: "Slika 3" }
      ]
    },
    {
      id: 3,
      title: "Treća faza",
      question: "Zašto je Sandra pobegla, šta je uzrok i ko je uzrok?",
      /* Katarina: Gagy bitter after Sandra took top billing (alt: Olivie) */
      answerId: 5,
      objectiveTitle: "Cilj treće faze:",
      solutionTitle: "Rešenje treće faze",
      explain: [
        "Preteći imejl poslat je sa Katarininog telefona iPhone 13 Pro Max. Međutim, nije ga poslala ona.",
        "Na osnovu Aleksej-ovog snimka ekrana iz aplikacije Find My iPhone i računa iz prodavnice Dis, mogli ste da zaključite da je neko koristio Katarinin telefon nekoliko minuta pre slanja imejla.",
        "Ta osoba je sigurno bio Gagy.",
        "Olivije Benining mu je ranije te nedelje rekao da nabavlja hranu za lava na „jeftinijem mestu u DIS-u“.",
        "Gagy je verovatno „pozajmio“ Katarinin telefon kada je vraćao izgubljenog Bendzamina.",
        "Sve ovo objašnjava zašto je Gagy pokušao da na početku istrage podmetne Alekseju krivicu pomoću francuskog ključa.",
        "Zaključak: Gagy je poslao preteći imejl sa Katarininog telefona i pokušao da namesti Alekseju."
      ],
      mail: {
        from: "DPA šef <dpaistraga@gmail.com>",
        to: "istraživač@dpa.rs",
        date: "Sre 02/09/2024 14:03",
        subject: "RE: FPI-477 — Nestala Sandra (treća faza)",
        body: [
          "Sviđa mi se kako razmišljate.",
          "Na fotografiji Suzanove garderobe nalazilo se nekoliko časopisa, ali njih nije bilo na spisku stvari koje su ostale.",
          "Trebalo je da pretpostavim da ćemo naići na neku neobičnu zavrzlamu na ovakvom mestu.",
          "Prvo crveno slovo na poruci za otkup isečeno je iz časopisa koji se vidi na toj fotografiji.",
          "Postoji samo jedno moguće objašnjenje: Suzanova je ostavila poruku!",
          "Izgleda da je ova mlada dama odlučila da svoju tačku na trapezu zameni tačkom nestajanja...",
          "Kada je Aleksej saznao za ovo, insistirao je da otkrijemo zašto je pobegla.",
          "Nešto ju je nateralo da ode i on želi da zna šta je to bilo.",
          "Već znate proceduru. Imam nekoliko dokaza za vas.",
          "Pogledajte šta možete da otkrijete."
        ],
        sign: "– DPA šef"
      },
      brief: "Treći koverat — tragovi telefona i računa.",
      openCover: "k3/Xtreca-faza.jpg",
      items: [
        /* Xtreca-faza / X7-slika excluded; PDFs replaced by DPA sheets */
        {
          src: "k3/katarina-p1.jpg",
          pages: ["k3/katarina-p1.jpg", "k3/katarina-p2.jpg"],
          label: "Katarina Petrova",
          paper: "a4",
          zone: "desk"
        },
        {
          src: "k3/diks-p1.jpg",
          pages: ["k3/diks-p1.jpg", "k3/diks-p2.jpg"],
          label: "Đukica & Suzica Diks",
          paper: "a4",
          zone: "desk"
        },
        {
          src: "k3/aleksej-p1.jpg",
          label: "Aleksej Beninging",
          paper: "a4",
          zone: "desk"
        },
        {
          src: "k3/emailovi.jpg",
          label: "Emailovi",
          paper: "a4",
          zone: "desk"
        },
        {
          src: "k3/racun-dis.png",
          label: "Račun DIS",
          paper: "a6",
          zone: "desk"
        },
        {
          src: "k3/racun-rcolor.png",
          label: "Račun R Color",
          paper: "a6",
          zone: "desk"
        },
        {
          src: "k3/polaroid-gagy.jpg",
          label: "Stay wild! GAGY",
          paper: "polaroid"
        },
        { src: "k3/5b-find-my-phone.jpg", label: "Find My Phone" },
        { src: "k3/6-racuni-1-2.jpg", label: "Računi 1, 2" },
        { src: "k3/7-racun-3.png", label: "Račun 3" }
      ]
    },
    {
      id: 4,
      title: "Četvrta faza",
      question: "Zašto Sandra nije otišla u policiju?",
      /* Olivie: circus cash business, no police (alt: Katarina escape plan) */
      answerId: 8,
      objectiveTitle: "Cilj četvrte faze:",
      solutionTitle: "Rešenje četvrte faze",
      explain: [
        "Dobro razmišljanje!",
        "Novinski isečak pronađen u Suzanovoj garderobi pominjao je pljačku muzeja Macura, čija je adresa navedena na promotivnom letku koji je Suzanova ostavila u svojoj putnoj torbi za noćenje.",
        "U Suzanovom imejl sandučetu pronađen je YandexGo račun za vožnju do te iste adrese, koju je obavila uveče kada se dogodila pljačka.",
        "Suzanova je bila poznata umetnica na trapezu. Pljačka, čak i tako velikih razmera, bila je u okviru njenih sposobnosti.",
        "Zato nije otišla u policiju: posle takve krađe prijava bi je odmah otkrila.",
        "Ali ključni razlog — i zašto je tačan izbor Olivije Benining — jeste politika cirkusa: policija se ne meša zbog načina na koji posluju.",
        "Olivije je insistirao da sve probleme rešavaju sami, bez policije. Zato Suzanova nije smela da prijavi pretnje — morala je da ostane u okviru njegovih pravila.",
        "P. S. Nažalost, za sve one koji su mislili da rešenje ima veze sa kutijom kokica — to je bio samo lažni trag!"
      ],
      mail: {
        from: "DPA šef <dpaistraga@gmail.com>",
        to: "istraživač@dpa.rs",
        date: "Čet 02/10/2024 09:40",
        subject: "RE: FPI-477 — Nestala Sandra (četvrta faza)",
        body: [
          "Odlično! Još jedan korak ste bliže rešavanju ove komplikovane misterije, a oboje smo sve bliže tome da zaradimo lep novac. Ali još nije gotovo, zato ostani uz mene.",
          "Suočili smo Gagyja sa dokazima i on je sve priznao. Gagy je otkrio da su Suzanova i Aleksej bili, da tako kažemo, u tajnoj vezi. „Pozajmio“ je Katarinin telefon i poslao Suzanovoj imejl u kojem joj je pretio da će povrediti Alekseja ako ne napusti cirkusku postavu.",
          "Neki ljudi su spremni na sve samo da bi bili u centru pažnje...",
          "Kasnije ćemo obavestiti Olivijea i prepustiti mu da odluči šta će uraditi sa tim informacijama. Ali pre toga imamo još nekoliko nerazjašnjenih stvari koje moramo da rešimo pre nego što nam isplati novac.",
          "Potrebno je da otkriješ zašto Suzanova nije prijavila te pretnje policiji. Nije potrebno biti genije da bi se shvatilo da bi to bio njen sasvim prirodan sledeći korak.",
          "Aleksej nam je dao jedan dokaz u vidu putne torbe za noćenje koju je Suzanova ostavila u njegovoj prikolici.",
          "Nadamo se da će ti taj dokaz pomoći da otkriješ zašto policija nije bila umešana u ovaj slučaj."
        ],
        sign: "— Šef DPA"
      },
      brief: "Četvrti koverat — flajer, maske, popis.",
      openCover: "k4/Xcetvrta-faza.jpg",
      items: [
        /* Xcetvrta-faza / X3-maske / X5-stampa-za-kesu excluded; PDF zamenjen slikom */
        {
          src: "k4/popisni-list.jpg",
          label: "Popisni list",
          paper: "a4",
          zone: "desk"
        },
        /* Flajer obostran: 1× sto (open mock); lightbox = strana A + strelice → B */
        {
          src: "k4/flajer-strana-a.jpg",
          deskSrc: "k4/flajer-sto.png",
          pages: ["k4/flajer-strana-a.jpg", "k4/flajer-strana-b.jpg"],
          label: "Flajer Muzej Macura",
          paper: "a5",
          zone: "desk",
          posKey: "flajer-macura-desk",
          lightboxFlip: true
        },
        {
          src: "k4/lovers-candy.png",
          label: "Lovers Candy Shop",
          paper: "a6",
          zone: "desk"
        },
        {
          src: "k4/maska-arlekin.png",
          label: "Maska Arlekin",
          paper: "a6",
          zone: "desk"
        },
        { src: "k4/4-slika-1.jpg", label: "Slika 1" }
      ]
    },
    {
      id: 5,
      title: "Peta faza",
      question: "Gde je Sandra?",
      /* Place name — not polaroid pick */
      answerId: 2,
      answerMode: "text",
      answerText: "Village",
      objectiveTitle: "Cilj pete faze:",
      solutionTitle: "Rešenje pete faze",
      explain: [
        "Čestitamo!",
        "Kada je Suzanova sastavila sopstvenu poruku o otkupnini, ostavila je tajnu šifru napisanu crvenom bojom, kako bi Aleksej mogao da otkrije gde će se ona nalaziti.",
        "Na osnovu ovoga i novinskog isečka trebalo je da zaključiš da ga čeka u motelu Village, zajedno sa dijamantima koji je ukrala."
      ],
      mail: {
        from: "DPA šef <dpaistraga@gmail.com>",
        to: "istraživač@dpa.rs",
        date: "Pet 02/11/2024 16:20",
        subject: "RE: FPI-477 — Nestala Sandra (peta faza)",
        body: [
          "Dobro razmišljanje! Ima smisla da bi umetnica na trapezu bila odličan provalnik koji se bavi krađom dragocenosti...",
          "Na kraju si shvatio da novinski isečci koje smo pronašli u Suzanovoj garderobi govore o pljački muzeja. Kada si uzeo u obzir promotivni materijal muzeja iz njene putne torbe i YandexGo račun, postalo je jasno da je njena nevina spoljašnjost bila samo dimna zavesa.",
          "Da sam upravo izveo takvu pljačku, ni ja ne bih otišao u policiju.",
          "Objasnili smo sve ovo Alekseju. Sada želi da otkrijemo gde se Suzanova krije. Uveren je da ga je dovoljno volela i da ne bi tek tako nestala bez ikakvog traga.",
          "Problem je što nemamo nove dokaze na osnovu kojih bismo mogli da radimo.",
          "Ako je Suzanova bila dovoljno pametna da izvede pljačku dragulja, onda sigurno ima dovoljno inteligencije da negde sakrije poruku i ostavi je Alekseju.",
          "Ako takva poruka postoji, mora biti skrivena negde među dokazima koje već imamo.",
          "Ako uspemo da rešimo ovu misteriju, možda ćemo čak dobiti i veću nagradu.",
          "Hajde da jednom zauvek otkrijemo istinu. Kasnije ja častim prvim pićem ako budeš dovoljno brz i snalažljiv!",
          "Srećno!"
        ],
        sign: "— Šef DPA"
      },
      brief: "Peti koverat — završna faza.",
      openCover: "k5/xpeta-faza.jpg",
      items: [
        /* xpeta-faza = openCover only (X-prefix excluded from desk) */
        {
          src: "k5/k5-prepis-izjave.jpg",
          label: "Prepiska izjave (Aleksej) — DPA baza",
          paper: "a4",
          zone: "desk"
        }
      ]
    }
  ];

  /* Approximate % boxes over desk photo (1024×576). */
  var ZONE = {
    /* Full corkboard face */
    pano: { left: 28.5, top: 5.5, width: 43, height: 46 },
    /* Desk + lower corkboard strip — tall enough for full A3 portrait poster */
    desk: { left: 28, top: 28, width: 44, height: 56 },
    gomila: { left: 2, top: 48, width: 20, height: 42 },
    rokovnik: { left: 74, top: 72, width: 20, height: 22 }
  };

  function mailboxMessageFor(nextId) {
    /* Kept for API compat; desk no longer shows toast banners. */
    if (nextId < 2 || nextId > ENVELOPES.length) {
      return "";
    }
    var word = ORDINAL[nextId] || String(nextId);
    return "Nova koverta je stigla na rokovnik (" + word + ").";
  }

  /** Display label on right-side arrival envelope: „Prva Faza“ … „Peta Faza“. */
  function phaseFazaLabel(id) {
    var word = ORDINAL[id] || String(id);
    if (!word) {
      return "Faza";
    }
    return word.charAt(0).toUpperCase() + word.slice(1) + " Faza";
  }

  function storageGet(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }

  function storageSet(key, value) {
    try {
      if (value == null || value === "") {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, String(value));
      }
    } catch (e) { /* ignore */ }
  }

  function getMaxUnlocked() {
    var n = parseInt(storageGet(STORAGE_MAX, "1"), 10);
    if (isNaN(n) || n < 1) {
      return 1;
    }
    return Math.min(n, ENVELOPES.length);
  }

  function setMaxUnlocked(n) {
    storageSet(STORAGE_MAX, n);
  }

  function isCaseDone() {
    return storageGet(STORAGE_DONE, "") === "1";
  }

  function setCaseDone(done) {
    storageSet(STORAGE_DONE, done ? "1" : "");
  }

  function getMailboxMsg() {
    return storageGet(STORAGE_MAIL, "");
  }

  function setMailboxMsg(msg) {
    storageSet(STORAGE_MAIL, msg || "");
  }

  function getDeskView() {
    var n = parseInt(storageGet(STORAGE_VIEW, "0"), 10);
    if (isNaN(n) || n < 0) {
      return 0;
    }
    return Math.min(n, ENVELOPES.length);
  }

  function setDeskView(id) {
    storageSet(STORAGE_VIEW, id > 0 ? id : "");
  }

  /** Permanent desk frame face: "front" (selfie) | "back" (Srećan Rođendan). */
  function getOkvirFace() {
    return storageGet(STORAGE_OKVIR, "front") === "back" ? "back" : "front";
  }

  function setOkvirFace(face) {
    storageSet(STORAGE_OKVIR, face === "back" ? "back" : "front");
  }

  function okvirSrc(face) {
    return face === "back" ? OKVIR_BACK : OKVIR_FRONT;
  }

  function okvirLabel(face) {
    return face === "back" ? "Okvir — Srećan Rođendan" : "Okvir — cirkus selfie";
  }

  function findPrijatelj(id) {
    for (var i = 0; i < PRIJATELJI.length; i++) {
      if (PRIJATELJI[i].id === id) {
        return PRIJATELJI[i];
      }
    }
    return null;
  }

  function readOpenedEnvelopeIds() {
    try {
      var raw = localStorage.getItem(STORAGE_OPENED);
      if (raw) {
        var arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          return arr
            .map(function (n) {
              return parseInt(n, 10);
            })
            .filter(function (n) {
              return n >= 1 && n <= ENVELOPES.length;
            });
        }
      }
    } catch (e) { /* migrate below */ }
    /* Migrate legacy: ids below max were already packed on gomila */
    var migrated = [];
    var max = getMaxUnlocked();
    if (isCaseDone()) {
      for (var i = 1; i <= ENVELOPES.length; i++) {
        migrated.push(i);
      }
    } else {
      for (var j = 1; j < max; j++) {
        migrated.push(j);
      }
    }
    return migrated;
  }

  function persistOpenedEnvelopeIds(ids) {
    try {
      localStorage.setItem(STORAGE_OPENED, JSON.stringify(ids || []));
    } catch (e) { /* ignore */ }
  }

  function isEnvelopeOpened(id) {
    return readOpenedEnvelopeIds().indexOf(id) >= 0;
  }

  function markEnvelopeOpened(id) {
    var ids = readOpenedEnvelopeIds();
    if (ids.indexOf(id) < 0) {
      ids.push(id);
      ids.sort(function (a, b) {
        return a - b;
      });
      persistOpenedEnvelopeIds(ids);
    }
  }

  /** Phase solved = next envelope unlocked (or case finished for phase 5). */
  function isPhaseSolved(id) {
    if (isCaseDone()) {
      return id >= 1 && id <= ENVELOPES.length;
    }
    return getMaxUnlocked() > id;
  }

  /** Opened but not yet solved via Prijatelji — drives the deck question. */
  function getSolvePhaseId() {
    var opened = readOpenedEnvelopeIds();
    var pending = opened.filter(function (id) {
      return !isPhaseSolved(id);
    });
    if (!pending.length) {
      return 0;
    }
    var view = getDeskView();
    if (view && pending.indexOf(view) >= 0) {
      return view;
    }
    return pending[pending.length - 1];
  }

  /** Intro Aleksej mail must be read before first sealed envelope arrives. */
  function hasIntroMailRead() {
    if (storageGet(STORAGE_INTRO, "") === "1") {
      return true;
    }
    /* Mid/late progress saves: treat intro as already done */
    if (getMaxUnlocked() > 1 || isCaseDone() || getDeskView() > 0) {
      storageSet(STORAGE_INTRO, "1");
      return true;
    }
    return false;
  }

  function setIntroMailRead(done) {
    storageSet(STORAGE_INTRO, done ? "1" : "");
  }

  function ensureLayoutLocks() {
    try {
      var raw = localStorage.getItem(STORAGE_LAYOUT_LOCK);
      if (!raw) {
        localStorage.setItem(STORAGE_LAYOUT_LOCK, JSON.stringify(DEFAULT_LAYOUT_LOCK));
        return;
      }
      /* Merge missing default keys (e.g. koverta 4) without wiping unlock overrides */
      var obj = JSON.parse(raw);
      if (!obj || typeof obj !== "object") {
        localStorage.setItem(STORAGE_LAYOUT_LOCK, JSON.stringify(DEFAULT_LAYOUT_LOCK));
        return;
      }
      var changed = false;
      Object.keys(DEFAULT_LAYOUT_LOCK).forEach(function (id) {
        if (!Object.prototype.hasOwnProperty.call(obj, id)) {
          obj[id] = DEFAULT_LAYOUT_LOCK[id];
          changed = true;
        }
      });
      if (changed) {
        localStorage.setItem(STORAGE_LAYOUT_LOCK, JSON.stringify(obj));
      }
    } catch (e) { /* ignore */ }
  }

  function getLayoutLocks() {
    ensureLayoutLocks();
    try {
      var raw = localStorage.getItem(STORAGE_LAYOUT_LOCK);
      var obj = raw ? JSON.parse(raw) : null;
      if (!obj || typeof obj !== "object") {
        return Object.assign({}, DEFAULT_LAYOUT_LOCK);
      }
      return obj;
    } catch (e) {
      return Object.assign({}, DEFAULT_LAYOUT_LOCK);
    }
  }

  /** True while koverta layout is frozen (no drag/reorder). Progress unlock ≠ layout unlock. */
  function isLayoutLocked(envId) {
    var id = String(envId);
    var locks = getLayoutLocks();
    if (Object.prototype.hasOwnProperty.call(locks, id)) {
      return !!locks[id];
    }
    return !!DEFAULT_LAYOUT_LOCK[id];
  }

  /** Explicit layout unlock — call when layout may move again (not used by completeEnvelope). */
  function setLayoutLocked(envId, locked) {
    try {
      var locks = getLayoutLocks();
      locks[String(envId)] = !!locked;
      localStorage.setItem(STORAGE_LAYOUT_LOCK, JSON.stringify(locks));
    } catch (e) { /* ignore */ }
  }

  function getHotspotLayout() {
    try {
      var raw = localStorage.getItem(STORAGE_HOT);
      if (!raw) {
        localStorage.setItem(STORAGE_HOT, JSON.stringify(DEFAULT_HOT));
        return JSON.parse(JSON.stringify(DEFAULT_HOT));
      }
      var obj = JSON.parse(raw);
      if (!obj || typeof obj !== "object") {
        return JSON.parse(JSON.stringify(DEFAULT_HOT));
      }
      return {
        gomila: Object.assign({}, DEFAULT_HOT.gomila, obj.gomila || {}),
        rokovnik: Object.assign({}, DEFAULT_HOT.rokovnik, obj.rokovnik || {})
      };
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_HOT));
    }
  }

  function persistHotspotLayout(hot) {
    try {
      localStorage.setItem(STORAGE_HOT, JSON.stringify(hot || getHotspotLayout()));
    } catch (e) { /* ignore */ }
  }

  function applyHotspotBox(node, box) {
    if (!node || !box) {
      return;
    }
    node.style.left = box.left + "%";
    node.style.top = box.top + "%";
    node.style.width = box.width + "%";
    node.style.height = box.height + "%";
  }

  function itemPosKey(item) {
    if (item && item.posKey) {
      return String(item.posKey);
    }
    return assetBaseName((item && item.src) || "") || String((item && item.label) || "");
  }

  function clonePoseMap(src) {
    var out = {};
    if (!src || typeof src !== "object") {
      return out;
    }
    Object.keys(src).forEach(function (k) {
      var v = src[k];
      if (v && typeof v === "object") {
        out[k] = {
          left: v.left,
          top: v.top,
          width: v.width,
          height: v.height,
          rotate: v.rotate,
          scale: v.scale
        };
      }
    });
    return out;
  }

  /**
   * Locked layout source of truth = in-code DEFAULT_DOC_POSES only.
   * localStorage (fpi477-baked-props / positions-*) is ignored while locked.
   */
  function readBakedPropOverrides() {
    /* Legacy key kept for export/debug; no longer merges into locked layout. */
    try {
      var raw = localStorage.getItem(STORAGE_BAKED_PROPS);
      if (!raw) {
        return {};
      }
      var obj = JSON.parse(raw);
      return obj && typeof obj === "object" ? obj : {};
    } catch (e) {
      return {};
    }
  }

  function writeBakedPropOverrides(all) {
    try {
      localStorage.setItem(STORAGE_BAKED_PROPS, JSON.stringify(all || {}));
    } catch (e) { /* ignore */ }
  }

  /** In-code baked poses only (no browser overrides). */
  function getBakedPositions(envId) {
    return clonePoseMap(DEFAULT_DOC_POSES[String(envId)]);
  }

  /** Zaključaj / authoring: write pose into JS defaults (in-memory). */
  function bakePropPose(envId, posKey, pose) {
    if (!envId || !posKey || !pose) {
      return;
    }
    var id = String(envId);
    if (!DEFAULT_DOC_POSES[id] || typeof DEFAULT_DOC_POSES[id] !== "object") {
      DEFAULT_DOC_POSES[id] = {};
    }
    DEFAULT_DOC_POSES[id][posKey] = {
      left: pose.left,
      top: pose.top,
      width: pose.width,
      height: pose.height,
      rotate: pose.rotate,
      scale: pose.scale
    };
  }

  function bakePinPose(phaseId, pinId, left, top) {
    if (!pinId) {
      return;
    }
    var phase = String(pinPhaseId(phaseId));
    if (!DEFAULT_PIN_POSES[phase] || typeof DEFAULT_PIN_POSES[phase] !== "object") {
      DEFAULT_PIN_POSES[phase] = {};
    }
    DEFAULT_PIN_POSES[phase][pinId] = { left: left, top: top };
  }

  function clonePinMap(map) {
    var out = {};
    if (!map || typeof map !== "object") {
      return out;
    }
    Object.keys(map).forEach(function (k) {
      var v = map[k];
      if (v && typeof v === "object" && v.left != null && v.top != null) {
        out[k] = { left: v.left, top: v.top };
      }
    });
    return out;
  }

  /** Raw localStorage pose map (overrides only; never the locked source of truth). */
  function readStoredPositions(envId) {
    try {
      var raw = localStorage.getItem(STORAGE_POS + envId);
      if (!raw) {
        return {};
      }
      var obj = JSON.parse(raw);
      return obj && typeof obj === "object" ? obj : {};
    } catch (e) {
      return {};
    }
  }

  /**
   * Locked → baked DEFAULT_DOC_POSES only (ignores localStorage).
   * Unlocked → baked seeds merged with optional localStorage overrides.
   */
  function getEnvelopePositions(envId) {
    var baked = getBakedPositions(envId);
    if (isLayoutLocked(envId)) {
      return baked;
    }
    var stored = readStoredPositions(envId);
    var merged = clonePoseMap(baked);
    Object.keys(stored).forEach(function (k) {
      var v = stored[k];
      if (v && typeof v === "object" && v.left != null && v.top != null) {
        merged[k] = {
          left: v.left,
          top: v.top,
          width: v.width,
          height: v.height,
          rotate: v.rotate,
          scale: v.scale
        };
      }
    });
    return merged;
  }

  function readNodePose(node) {
    return {
      left: parseFloat(node.style.left),
      top: parseFloat(node.style.top),
      width: parseFloat(node.style.width),
      height: parseFloat(node.style.height),
      rotate: parseFloat(node.dataset.rotate || "0") || 0,
      scale: parseFloat(node.dataset.scale || "1") || 1
    };
  }

  function applyNodeTransform(node) {
    var rot = parseFloat(node.dataset.rotate || "0") || 0;
    var sc = parseFloat(node.dataset.scale || "1") || 1;
    node.style.transform = "rotate(" + rot + "deg) scale(" + sc + ")";
  }

  function saveEnvelopePosition(envId, key, pos, opts) {
    if (!envId || !key || !pos) {
      return;
    }
    opts = opts || {};
    /* Locked layout never writes localStorage — baked DEFAULT_DOC_POSES is authoritative. */
    if (isLayoutLocked(envId)) {
      return;
    }
    try {
      var all = readStoredPositions(envId);
      var next = {
        left: pos.left,
        top: pos.top
      };
      if (pos.width != null && !isNaN(pos.width) && pos.width > 0) {
        next.width = pos.width;
      }
      if (pos.height != null && !isNaN(pos.height) && pos.height > 0) {
        next.height = pos.height;
      }
      if (pos.rotate != null && !isNaN(pos.rotate)) {
        next.rotate = pos.rotate;
      }
      if (pos.scale != null && !isNaN(pos.scale) && pos.scale > 0) {
        next.scale = pos.scale;
      }
      all[key] = next;
      localStorage.setItem(STORAGE_POS + envId, JSON.stringify(all));
    } catch (e) { /* ignore */ }
  }

  function persistNodePose(envId, item, node, opts) {
    var pose = readNodePose(node);
    saveEnvelopePosition(envId, itemPosKey(item), pose, opts);
    node.dataset.posSaved = "1";
  }

  /**
   * Locked koverte: mark baked pose as applied; never seed provisional layout into localStorage.
   */
  function seedLockedPoseIfNeeded(envId, item, node) {
    if (!isLayoutLocked(envId) || !node) {
      return;
    }
    /* Chrome: never treat pose as ready while waiting for image natural size. */
    if (node.dataset.poseAwaitingImg === "1") {
      return;
    }
    if (node.dataset.posSaved === "1") {
      return;
    }
    if (lookupSavedPose(envId, item)) {
      node.dataset.posSaved = "1";
    }
  }

  function lookupSavedPose(envId, item) {
    var all = getEnvelopePositions(envId);
    var key = itemPosKey(item);
    if (all[key] && all[key].left != null && all[key].top != null) {
      return { key: key, pose: all[key] };
    }
    /* Edge/Chrome key drift: try basename with/without extension */
    var base = assetBaseName((item && item.src) || "");
    var bare = base.replace(/\.[a-z0-9]+$/i, "");
    var aliases = [base, bare, bare + ".jpg", bare + ".png", bare + ".webp"];
    if (item && item.deskSrc) {
      aliases.push(assetBaseName(item.deskSrc));
    }
    if (item && item.posKey) {
      aliases.push(String(item.posKey));
    }
    for (var i = 0; i < aliases.length; i++) {
      var k = aliases[i];
      if (k && all[k] && all[k].left != null && all[k].top != null) {
        return { key: k, pose: all[k] };
      }
    }
    return null;
  }

  function applySavedPosition(node, envId, item) {
    var hit = lookupSavedPose(envId, item);
    if (!hit) {
      return false;
    }
    var saved = hit.pose;
    node.style.left = saved.left + "%";
    node.style.top = saved.top + "%";
    if (saved.width != null && saved.width > 0) {
      node.style.width = saved.width + "%";
      node.style.maxWidth = "none";
    }
    if (saved.height != null && saved.height > 0) {
      node.style.height = saved.height + "%";
      node.style.aspectRatio = "auto";
      node.style.maxWidth = "none";
    } else {
      /* Width-only saves: let intrinsic image height settle (Chrome/Edge parity) */
      node.style.height = "";
      node.style.aspectRatio = "auto";
    }
    node.dataset.rotate = String(saved.rotate != null ? saved.rotate : 0);
    node.dataset.scale = String(saved.scale != null && saved.scale > 0 ? saved.scale : 1);
    applyNodeTransform(node);
    node.dataset.posSaved = "1";
    node.dataset.poseAwaitingImg = "";
    delete node.dataset.poseAwaitingImg;
    return true;
  }

  /** Image ready: restore locked pose, or place with real natural size then seed. */
  function finishDocImagePose(btn, envId, item, placeWithNatural) {
    if (applySavedPosition(btn, envId, item)) {
      btn.style.visibility = "visible";
      return;
    }
    delete btn.dataset.poseAwaitingImg;
    delete btn.dataset.posSaved;
    if (typeof placeWithNatural === "function") {
      placeWithNatural();
    }
    seedLockedPoseIfNeeded(envId, item, btn);
    btn.style.visibility = "visible";
  }

  function bindDocImageLoad(img, onReady) {
    function run() {
      if (img.dataset.poseLoadDone === "1") {
        return;
      }
      if (!(img.naturalWidth > 0)) {
        return;
      }
      img.dataset.poseLoadDone = "1";
      onReady();
    }
    img.addEventListener("load", run);
    /* Chrome often finishes cached decode before listener attaches */
    if (img.complete) {
      run();
    }
  }

  function clearDocSelection(scene) {
    var selected = scene.querySelectorAll(".fpi-doc.is-selected");
    for (var i = 0; i < selected.length; i++) {
      selected[i].classList.remove("is-selected");
    }
  }

  /**
   * Active pin layout phase (koverta 1–5). Empty desk → last opened / solve phase.
   */
  function pinPhaseId(envId) {
    var id = envId != null && envId !== "" ? Number(envId) : 0;
    if (id >= 1 && id <= ENVELOPES.length) {
      return id;
    }
    var view = getDeskView();
    if (view >= 1 && view <= ENVELOPES.length) {
      return view;
    }
    var solve = getSolvePhaseId();
    if (solve >= 1) {
      return solve;
    }
    var opened = readOpenedEnvelopeIds();
    if (opened.length) {
      return opened[opened.length - 1];
    }
    return 1;
  }

  /** True if store is legacy flat { pin-01: {left,top}, ... }. */
  function isLegacyFlatPinStore(obj) {
    if (!obj || typeof obj !== "object") {
      return false;
    }
    return Object.keys(obj).some(function (k) {
      return /^pin-\d+/i.test(k);
    });
  }

  /**
   * fpi477-cork-pins → { "1": { pin-01: {left,top}, ... }, "2": {...}, ... }
   * Migrates legacy flat layout by copying into every phase once.
   */
  function readPinStore() {
    try {
      var raw = localStorage.getItem(STORAGE_PINS);
      if (!raw) {
        return {};
      }
      var obj = JSON.parse(raw);
      if (!obj || typeof obj !== "object") {
        return {};
      }
      if (isLegacyFlatPinStore(obj)) {
        var flat = {};
        Object.keys(obj).forEach(function (k) {
          if (/^pin-\d+/i.test(k) && obj[k] && typeof obj[k] === "object") {
            flat[k] = { left: obj[k].left, top: obj[k].top };
          }
        });
        var migrated = {};
        for (var i = 1; i <= ENVELOPES.length; i++) {
          migrated[String(i)] = Object.assign({}, flat);
        }
        try {
          localStorage.setItem(STORAGE_PINS, JSON.stringify(migrated));
        } catch (eWrite) { /* ignore */ }
        return migrated;
      }
      return obj;
    } catch (e) {
      return {};
    }
  }

  function writePinStore(store) {
    try {
      localStorage.setItem(STORAGE_PINS, JSON.stringify(store || {}));
    } catch (e) { /* ignore */ }
  }

  /**
   * Pin poses for one phase.
   * Locked → DEFAULT_PIN_POSES in code only.
   * Unlocked → defaults merged with temporary LS edits for this phase.
   */
  function getPinPositions(phaseId) {
    var phase = String(pinPhaseId(phaseId));
    var base = clonePinMap(DEFAULT_PIN_POSES[phase]);
    if (arePinsLocked(phase)) {
      return base;
    }
    var store = readPinStore();
    var over = store[phase];
    if (!over || typeof over !== "object") {
      return base;
    }
    Object.keys(over).forEach(function (k) {
      var v = over[k];
      if (v && typeof v === "object" && v.left != null && v.top != null) {
        base[k] = { left: v.left, top: v.top };
      }
    });
    return base;
  }

  function savePinPosition(pinId, left, top, opts) {
    opts = opts || {};
    var phase = String(pinPhaseId(opts.phaseId));
    /* Locked: never write browser LS — bake into DEFAULT_PIN_POSES instead when forced */
    if (opts.pinsLocked && !opts.force) {
      var baked = DEFAULT_PIN_POSES[phase] || {};
      if (baked[pinId] && !opts.seed) {
        return;
      }
      if (opts.seed && baked[pinId]) {
        return;
      }
      bakePinPose(phase, pinId, left, top);
      return;
    }
    if (opts.force && opts.bakeDefault) {
      bakePinPose(phase, pinId, left, top);
      return;
    }
    /* Unlocked editing — temporary LS override for this phase only */
    try {
      var store = readPinStore();
      if (!store[phase] || typeof store[phase] !== "object") {
        store[phase] = {};
      }
      store[phase][pinId] = { left: left, top: top };
      writePinStore(store);
    } catch (e) { /* ignore */ }
  }

  function defaultPinPose(index) {
    var zone = ZONE.pano;
    var cols = 5;
    var col = index % cols;
    var row = Math.floor(index / cols);
    return {
      left: zone.left + 3 + col * ((zone.width - 6) / (cols - 1)),
      top: zone.top + 4 + row * (zone.height * 0.38)
    };
  }

  /** Pins freeze with that phase’s layout lock (1–4) or global lock for 5 / empty. */
  function arePinsLocked(envId) {
    var id = pinPhaseId(envId);
    if (id >= 1 && id <= 4) {
      return isLayoutLocked(id);
    }
    return areAllLayoutsLocked();
  }

  function enablePinDrag(node, scene, pinsLocked, phaseId) {
    if (pinsLocked) {
      node.classList.add("is-layout-locked");
      node.style.cursor = "default";
      node.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        e.stopPropagation();
      });
      return;
    }

    node.classList.remove("is-layout-locked");
    var phase = pinPhaseId(phaseId);
    node.dataset.pinPhase = String(phase);
    var dragging = false;
    var moved = false;
    var startX = 0;
    var startY = 0;
    var origLeft = 0;
    var origTop = 0;
    var pointerId = null;

    node.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button !== 0) {
        return;
      }
      dragging = true;
      moved = false;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      origLeft = parseFloat(node.style.left) || 0;
      origTop = parseFloat(node.style.top) || 0;
      node.classList.add("is-dragging");
      node.style.zIndex = "";
      try {
        node.setPointerCapture(pointerId);
      } catch (err) { /* ignore */ }
      e.preventDefault();
      e.stopPropagation();
    });

    node.addEventListener("pointermove", function (e) {
      if (!dragging || (pointerId != null && e.pointerId !== pointerId)) {
        return;
      }
      var sr = scene.getBoundingClientRect();
      if (sr.width < 1 || sr.height < 1) {
        return;
      }
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (!moved && Math.abs(dx) + Math.abs(dy) < DRAG_THRESHOLD_PX) {
        return;
      }
      moved = true;
      var left = origLeft + (dx / sr.width) * 100;
      var top = origTop + (dy / sr.height) * 100;
      /* Full scene (desk + corkboard + margins), keep tip on-screen */
      left = Math.max(-1, Math.min(99, left));
      top = Math.max(-1, Math.min(99, top));
      node.style.left = left + "%";
      node.style.top = top + "%";
    });

    function endDrag(e) {
      if (!dragging || (pointerId != null && e.pointerId !== pointerId)) {
        return;
      }
      dragging = false;
      node.classList.remove("is-dragging");
      node.style.zIndex = "";
      try {
        node.releasePointerCapture(pointerId);
      } catch (err) { /* ignore */ }
      pointerId = null;
      if (moved) {
        savePinPosition(
          node.dataset.pinId,
          parseFloat(node.style.left),
          parseFloat(node.style.top),
          { phaseId: phase }
        );
      }
      e.stopPropagation();
    }
    node.addEventListener("pointerup", endDrag);
    node.addEventListener("pointercancel", endDrag);
  }

  function mountCorkPins(scene, parent, envId) {
    var phase = pinPhaseId(envId);
    var layer = el("div", "fpi-pins-layer");
    layer.setAttribute("aria-label", "Čiode — faza " + phase);
    layer.dataset.pinPhase = String(phase);
    var pinsLocked = arePinsLocked(phase);
    if (pinsLocked) {
      layer.classList.add("is-layout-locked");
    }
    var saved = getPinPositions(phase);
    CORK_PINS.forEach(function (pin, index) {
      var pose = saved[pin.id];
      var seeded = false;
      if (!pose || pose.left == null || pose.top == null) {
        pose = defaultPinPose(index);
        seeded = true;
      }
      var btn = el("button", "fpi-pin");
      btn.type = "button";
      btn.dataset.pinId = pin.id;
      btn.dataset.pinPhase = String(phase);
      btn.title = pinsLocked
        ? "Čioda — " + pin.label + " (faza " + phase + ")"
        : "Čioda — " + pin.label + " (faza " + phase + ", prevuci)";
      btn.setAttribute("aria-label", "Čioda " + pin.label + ", faza " + phase);
      btn.style.left = pose.left + "%";
      btn.style.top = pose.top + "%";
      btn.style.setProperty("--pin-color", pin.color);
      btn.innerHTML =
        '<span class="fpi-pin__head" aria-hidden="true"></span>' +
        '<span class="fpi-pin__needle" aria-hidden="true"></span>';
      /* Seed missing poses into this phase only */
      if (pinsLocked && seeded) {
        savePinPosition(pin.id, pose.left, pose.top, {
          pinsLocked: true,
          seed: true,
          phaseId: phase
        });
      } else if (pinsLocked && !saved[pin.id]) {
        savePinPosition(pin.id, pose.left, pose.top, {
          pinsLocked: true,
          seed: true,
          phaseId: phase
        });
      }
      enablePinDrag(btn, scene, pinsLocked, phase);
      layer.appendChild(btn);
    });
    /* Same stacking parent as docs so hovered/zoomed paper (z=90) beats pins */
    (parent || scene).appendChild(layer);
  }

  /**
   * Move / rotate / scale / resize evidence.
   * Corner handles = shape; rotate handle = angle; wheel = scale.
   * Small pointer move = click → lightbox. Pose → fpi477-positions-{n}.
   */
  function enableDocDrag(node, scene, envId, item) {
    var mode = null; /* move | resize | rotate */
    var moved = false;
    var startX = 0;
    var startY = 0;
    var origLeftPct = 0;
    var origTopPct = 0;
    var origWPct = 0;
    var origHPct = 0;
    var origRotate = 0;
    var origScale = 1;
    var resizeCorner = "";
    var pointerId = null;
    var startAngle = 0;
    var layoutLocked = isLayoutLocked(envId);

    if (!node.dataset.rotate) {
      node.dataset.rotate = "0";
    }
    if (!node.dataset.scale) {
      node.dataset.scale = "1";
    }

    function sceneRect() {
      return scene.getBoundingClientRect();
    }

    function ensureHandles() {
      if (node.querySelector(".fpi-doc__handles")) {
        return;
      }
      var wrap = el("div", "fpi-doc__handles");
      wrap.setAttribute("aria-hidden", "true");
      ["nw", "ne", "sw", "se"].forEach(function (c) {
        var h = el("span", "fpi-doc__handle fpi-doc__handle--" + c);
        h.dataset.corner = c;
        wrap.appendChild(h);
      });
      var rot = el("span", "fpi-doc__handle fpi-doc__handle--rot");
      rot.title = "Rotiraj";
      wrap.appendChild(rot);
      node.appendChild(wrap);
    }

    applyNodeTransform(node);

    /* Locked koverta: click/lightbox only — no drag, resize, rotate, or reorder */
    if (layoutLocked) {
      node.classList.add("is-layout-locked");
      node.style.cursor = "zoom-in";
      node.title = item.label || "";
      seedLockedPoseIfNeeded(envId, item, node);
      var lockImg = node.querySelector("img");
      if (lockImg) {
        lockImg.addEventListener("load", function () {
          seedLockedPoseIfNeeded(envId, item, node);
        });
      }
      node.addEventListener("click", function (e) {
        e.stopPropagation();
        if (typeof item.onActivate === "function") {
          item.onActivate();
          return;
        }
        openLightbox(item, item && item.onLightboxClose);
      });
      return;
    }

    ensureHandles();
    node.classList.remove("is-layout-locked");
    node.style.cursor = "grab";

    function beginGesture(e, nextMode, corner) {
      if (e.button != null && e.button !== 0) {
        return;
      }
      clearDocSelection(scene);
      node.classList.add("is-selected");
      mode = nextMode;
      moved = false;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      var sr = sceneRect();
      var pose = readNodePose(node);
      origLeftPct = pose.left;
      origTopPct = pose.top;
      origWPct = pose.width > 0 ? pose.width : (node.getBoundingClientRect().width / sr.width) * 100;
      origHPct = pose.height > 0 ? pose.height : (node.getBoundingClientRect().height / sr.height) * 100;
      if (!(pose.width > 0)) {
        node.style.width = origWPct + "%";
      }
      if (!(pose.height > 0)) {
        node.style.height = origHPct + "%";
        node.style.aspectRatio = "auto";
      }
      node.style.maxWidth = "none";
      origRotate = pose.rotate;
      origScale = pose.scale;
      resizeCorner = corner || "";
      if (mode === "rotate") {
        var r = node.getBoundingClientRect();
        var cx = r.left + r.width / 2;
        var cy = r.top + r.height / 2;
        startAngle = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI - origRotate;
      }
      node.classList.add("is-dragging");
      try {
        node.setPointerCapture(pointerId);
      } catch (err) { /* ignore */ }
      e.preventDefault();
      e.stopPropagation();
    }

    function onPointerMove(e) {
      if (!mode || (pointerId != null && e.pointerId !== pointerId)) {
        return;
      }
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (!moved && Math.abs(dx) + Math.abs(dy) < DRAG_THRESHOLD_PX && mode === "move") {
        return;
      }
      moved = true;
      var sr = sceneRect();
      if (sr.width < 1 || sr.height < 1) {
        return;
      }

      if (mode === "move") {
        var leftPct = origLeftPct + (dx / sr.width) * 100;
        var topPct = origTopPct + (dy / sr.height) * 100;
        node.style.left = Math.max(-5, Math.min(95, leftPct)) + "%";
        node.style.top = Math.max(-5, Math.min(95, topPct)) + "%";
        applyNodeTransform(node);
      } else if (mode === "resize") {
        var dW = (dx / sr.width) * 100;
        var dH = (dy / sr.height) * 100;
        var w = origWPct;
        var h = origHPct;
        var left = origLeftPct;
        var top = origTopPct;
        if (resizeCorner.indexOf("e") >= 0) {
          w = origWPct + dW;
        }
        if (resizeCorner.indexOf("s") >= 0) {
          h = origHPct + dH;
        }
        if (resizeCorner.indexOf("w") >= 0) {
          w = origWPct - dW;
          left = origLeftPct + dW;
        }
        if (resizeCorner.indexOf("n") >= 0) {
          h = origHPct - dH;
          top = origTopPct + dH;
        }
        w = Math.max(3, Math.min(70, w));
        h = Math.max(3, Math.min(70, h));
        node.style.left = left + "%";
        node.style.top = top + "%";
        node.style.width = w + "%";
        node.style.height = h + "%";
        node.style.aspectRatio = "auto";
        applyNodeTransform(node);
      } else if (mode === "rotate") {
        var rr = node.getBoundingClientRect();
        var cx2 = rr.left + rr.width / 2;
        var cy2 = rr.top + rr.height / 2;
        var ang = (Math.atan2(e.clientY - cy2, e.clientX - cx2) * 180) / Math.PI - startAngle;
        node.dataset.rotate = String(Math.round(ang * 10) / 10);
        applyNodeTransform(node);
      }
    }

    function onPointerUp(e) {
      if (!mode || (pointerId != null && e.pointerId !== pointerId)) {
        return;
      }
      var wasMove = mode === "move";
      mode = null;
      node.classList.remove("is-dragging");
      try {
        node.releasePointerCapture(pointerId);
      } catch (err) { /* ignore */ }
      pointerId = null;
      if (moved) {
        persistNodePose(envId, item, node);
        node.dataset.skipClick = "1";
      } else if (wasMove) {
        /* plain click path handled in click listener */
      } else {
        node.dataset.skipClick = "1";
      }
      e.stopPropagation();
    }

    node.addEventListener("pointerdown", function (e) {
      var t = e.target;
      if (t && t.classList && t.classList.contains("fpi-doc__handle--rot")) {
        beginGesture(e, "rotate");
        return;
      }
      if (t && t.classList && t.classList.contains("fpi-doc__handle") && t.dataset.corner) {
        beginGesture(e, "resize", t.dataset.corner);
        return;
      }
      beginGesture(e, "move");
    });
    node.addEventListener("pointermove", onPointerMove);
    node.addEventListener("pointerup", onPointerUp);
    node.addEventListener("pointercancel", onPointerUp);

    node.addEventListener(
      "wheel",
      function (e) {
        e.preventDefault();
        e.stopPropagation();
        clearDocSelection(scene);
        node.classList.add("is-selected");
        var sc = parseFloat(node.dataset.scale || "1") || 1;
        var next = sc + (e.deltaY < 0 ? 0.06 : -0.06);
        next = Math.max(0.35, Math.min(3, Math.round(next * 100) / 100));
        node.dataset.scale = String(next);
        applyNodeTransform(node);
        persistNodePose(envId, item, node);
      },
      { passive: false }
    );

    node.addEventListener("click", function (e) {
      if (node.dataset.skipClick === "1") {
        e.preventDefault();
        e.stopPropagation();
        node.dataset.skipClick = "";
        return;
      }
      e.stopPropagation();
      /* Unlocked place-mode: click only selects (handles stay); do not open zoom/envelope. */
      if (!layoutLocked) {
        clearDocSelection(scene);
        node.classList.add("is-selected");
        return;
      }
      if (typeof item.onActivate === "function") {
        item.onActivate();
        return;
      }
      openLightbox(item, item && item.onLightboxClose);
    });
  }

  function defaultOkvirPose(face) {
    var baked = DEFAULT_DOC_POSES.okvir;
    var key = face === "back" ? "back" : "front";
    if (baked && baked[key] && baked[key].left != null && baked[key].top != null) {
      var p = baked[key];
      return {
        left: p.left,
        top: p.top,
        width: p.width,
        height: p.height,
        rotate: p.rotate != null ? p.rotate : 0,
        scale: p.scale != null && p.scale > 0 ? p.scale : 1
      };
    }
    if (face === "back") {
      return { left: 79.4044, top: 41.6213, width: 13.3854, height: 17.8865, rotate: -3.6, scale: 1 };
    }
    return { left: 82.2006, top: 26.4488, width: 10.0668, height: 30.5506, rotate: 4, scale: 1 };
  }

  function applyOkvirPose(node, pose) {
    if (!node || !pose) {
      return;
    }
    node.style.left = pose.left + "%";
    node.style.top = pose.top + "%";
    if (pose.width != null && pose.width > 0) {
      node.style.width = pose.width + "%";
      node.style.maxWidth = "none";
    }
    if (pose.height != null && pose.height > 0) {
      node.style.height = pose.height + "%";
      node.style.aspectRatio = "auto";
    }
    node.dataset.rotate = String(pose.rotate != null ? pose.rotate : 0);
    node.dataset.scale = String(pose.scale != null && pose.scale > 0 ? pose.scale : 1);
    applyNodeTransform(node);
  }

  function introMailItem() {
    return {
      src: INTRO_MAIL_SRC,
      label: "Poruka od Alekseja",
      posKey: "intro-mail"
    };
  }

  /** Open Aleksej mail; first close marks intro read and repaints into left pile. */
  function openIntroMailLightbox(paint) {
    var item = introMailItem();
    openLightbox(item, function () {
      if (!hasIntroMailRead()) {
        setIntroMailRead(true);
        if (typeof paint === "function") {
          paint();
        }
      }
    });
  }

  /**
   * Aleksej intro mail: alone on desk until read;
   * after read → lives in left gomila pile / fan for re-open.
   */
  function mountIntroMail(host, paint, tucked) {
    var item = introMailItem();
    var btn = el(
      "button",
      "fpi-doc fpi-desk-intro-mail is-layout-locked" + (tucked ? " is-tucked" : "")
    );
    btn.type = "button";
    btn.title = item.label;
    btn.setAttribute(
      "aria-label",
      tucked ? item.label + " (u gomili)" : item.label + " — klik za čitanje"
    );
    var img = document.createElement("img");
    img.src = INTRO_MAIL_SRC;
    img.alt = "";
    img.draggable = false;
    btn.appendChild(img);
    if (tucked) {
      /* Fallback peek under pile when no hit target yet */
      btn.style.left = "10%";
      btn.style.top = "38%";
      btn.style.width = "72%";
      btn.style.zIndex = "0";
      btn.dataset.rotate = "-12";
      btn.dataset.scale = "1";
      applyNodeTransform(btn);
      btn.dataset.posSaved = "1";
    } else {
      var saved = applySavedPosition(btn, "intro", item);
      if (!saved) {
        applyOkvirPose(btn, {
          left: 34,
          top: 52,
          width: 13.5,
          rotate: -6,
          scale: 1
        });
      }
    }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      openIntroMailLightbox(paint);
    });
    host.appendChild(btn);
    return btn;
  }

  /** Fan entries: intro first (when read), then opened envelope ids. */
  function buildGomilaFanEntries(openedIds, includeIntro) {
    var entries = [];
    if (includeIntro) {
      entries.push({
        kind: "intro",
        id: "intro",
        label: "P",
        aria: "Poruka od Alekseja",
        src: INTRO_MAIL_SRC
      });
    }
    (openedIds || []).slice().sort(function (a, b) {
      return Number(a) - Number(b);
    }).forEach(function (envId) {
      entries.push({
        kind: "env",
        id: envId,
        label: String(envId),
        aria: "Koverta " + envId,
        src: "../img/fpi-koverta-faza.png"
      });
    });
    return entries;
  }

  /**
   * Permanent desk frame (always on) — prednja/zadnja flip.
   * Locked click → lightbox; close flips face (persisted). Separate from Prijatelji spil.
   */
  function mountDeskOkvir(scene, paint) {
    var face = getOkvirFace();
    var locked = isLayoutLocked("okvir");
    var item = {
      posKey: face,
      label: okvirLabel(face),
      src: okvirSrc(face),
      onActivate: function () {
        var liveFace = getOkvirFace();
        openLightbox(
          {
            src: okvirSrc(liveFace),
            label: okvirLabel(liveFace)
          },
          function () {
            setOkvirFace(liveFace === "back" ? "front" : "back");
            if (typeof paint === "function") {
              paint();
            }
          }
        );
      }
    };
    var wrap = el(
      "div",
      "fpi-doc fpi-desk-okvir" + (locked ? " is-layout-locked" : " is-placeable")
    );
    wrap.setAttribute("role", "button");
    wrap.tabIndex = 0;
    wrap.title = locked
      ? item.label + " — klik za uvećanje (zatvaranje okreće)"
      : item.label + " — prevuci / ćoškovi uvećaj (klik ne otvara dok je otključano)";
    wrap.setAttribute(
      "aria-label",
      locked
        ? item.label + " — otvori, zatvori da okreneš"
        : item.label + " — otključano, prevuci i uvećaj"
    );
    wrap.setAttribute("data-pos-key", face);
    wrap.dataset.posKey = face;

    var img = document.createElement("img");
    img.src = item.src;
    img.alt = "";
    img.draggable = false;
    wrap.appendChild(img);

    var saved = applySavedPosition(wrap, "okvir", item);
    if (!saved) {
      applyOkvirPose(wrap, defaultOkvirPose(face));
    }
    enableDocDrag(wrap, scene, "okvir", item);
    scene.appendChild(wrap);
    return wrap;
  }

  function defaultPrijateljiPose() {
    var baked = getBakedPositions("prijatelji").deck;
    if (baked && baked.left != null && baked.top != null) {
      return {
        left: baked.left,
        top: baked.top,
        width: baked.width,
        height: baked.height,
        rotate: baked.rotate != null ? baked.rotate : 0,
        scale: baked.scale != null && baked.scale > 0 ? baked.scale : 1
      };
    }
    return defaultOkvirPose("front");
  }

  function defaultRokSealedPose() {
    var baked = getBakedPositions("rok").sealed;
    if (baked && baked.left != null && baked.top != null) {
      return {
        left: baked.left,
        top: baked.top,
        width: baked.width,
        /* Prefer natural kraft aspect — oversized baked height letterboxed to scene bg */
        height: baked.height,
        rotate: baked.rotate != null ? baked.rotate : 0,
        scale: baked.scale != null && baked.scale > 0 ? baked.scale : 1
      };
    }
    return { left: 68, top: 62, width: 26, rotate: -18, scale: 0.85 };
  }

  /** Size sealed kraft box to PNG aspect so empty pose height can't show scene #1a1510. */
  function fitArrivalEnvelopeToImage(envBtn) {
    if (!envBtn) {
      return;
    }
    var img = envBtn.querySelector("img");
    var scene = envBtn.closest(".fpi-desk-scene");
    if (!img || !scene) {
      return;
    }
    function applyFit() {
      var nw = img.naturalWidth || 0;
      var nh = img.naturalHeight || 0;
      if (nw < 1 || nh < 1) {
        return;
      }
      var sr = scene.getBoundingClientRect();
      if (sr.width < 1 || sr.height < 1) {
        return;
      }
      var wPct = parseFloat(envBtn.style.width);
      if (!(wPct > 0)) {
        wPct = (envBtn.getBoundingClientRect().width / sr.width) * 100;
      }
      var leftPct = parseFloat(envBtn.style.left) || 0;
      var rot = parseFloat(envBtn.dataset.rotate) || 0;
      var hPct = wPct * (nh / nw) * (sr.width / sr.height);
      /* Clamp so rotated AABB stays inside scene (overflow:hidden → black clip) */
      var rad = (Math.abs(rot) * Math.PI) / 180;
      var cos = Math.cos(rad);
      var sin = Math.sin(rad);
      var aabbW = wPct * cos + hPct * sin;
      if (aabbW > 94) {
        var shrink = 94 / aabbW;
        wPct *= shrink;
        hPct *= shrink;
        envBtn.style.width = wPct + "%";
        aabbW = 94;
      }
      var cx = leftPct + wPct / 2;
      if (cx + aabbW / 2 > 98.5) {
        cx = 98.5 - aabbW / 2;
        leftPct = Math.max(2, cx - wPct / 2);
        envBtn.style.left = leftPct + "%";
      }
      if (cx - aabbW / 2 < 1.5) {
        cx = 1.5 + aabbW / 2;
        leftPct = Math.max(2, cx - wPct / 2);
        envBtn.style.left = leftPct + "%";
      }
      envBtn.style.height = hPct + "%";
      envBtn.style.aspectRatio = "auto";
    }
    if (img.complete && img.naturalWidth > 0) {
      applyFit();
    } else {
      img.addEventListener("load", applyFit, { once: true });
    }
  }

  function arePropLayoutsLocked() {
    return areAllLayoutsLocked();
  }

  function areAllLayoutsLocked() {
    return ALL_LAYOUT_IDS.every(function (id) {
      return isLayoutLocked(id);
    });
  }

  function setPropLayoutsLocked(locked) {
    setAllLayoutsLocked(locked);
  }

  /** Unlock/lock docs (1–4) + okvir + Prijatelji spil + sealed koverta (+ pins via 1–4). */
  function setAllLayoutsLocked(locked) {
    ALL_LAYOUT_IDS.forEach(function (id) {
      setLayoutLocked(id, locked);
    });
  }

  /**
   * Capture DOM poses for Prijatelji + dolazna koverta into baked defaults
   * (DEFAULT_DOC_POSES + fpi477-baked-props). Clears unlocked LS overrides.
   */
  function bakePropLayoutsFromDom(root) {
    var host = root || document;
    var deck = host.querySelector(".fpi-prijatelji-deck");
    var sealed = host.querySelector(".fpi-arrival-envelope");
    var okvir = host.querySelector(".fpi-desk-okvir");
    if (deck) {
      bakePropPose("prijatelji", "deck", readNodePose(deck));
      try {
        localStorage.removeItem(STORAGE_POS + "prijatelji");
      } catch (e1) { /* ignore */ }
    }
    if (sealed) {
      bakePropPose("rok", "sealed", readNodePose(sealed));
      try {
        localStorage.removeItem(STORAGE_POS + "rok");
      } catch (e2) { /* ignore */ }
    }
    if (okvir) {
      bakePropPose("okvir", getOkvirFace(), readNodePose(okvir));
      try {
        localStorage.removeItem(STORAGE_POS + "okvir");
      } catch (e3) { /* ignore */ }
    }
  }

  /**
   * POST baked defaults to local dev server → rewrite case8-envelopes.js on disk.
   * Requires tools/fpi477-dev-server.py (not plain python -m http.server).
   */
  function persistBakedPosesToDisk(onDone) {
    var payload = {
      DEFAULT_DOC_POSES: DEFAULT_DOC_POSES,
      DEFAULT_PIN_POSES: DEFAULT_PIN_POSES
    };
    var url = "/fpi477-bake-poses";
    function finish(ok, detail) {
      if (typeof onDone === "function") {
        onDone(ok, detail);
      }
    }
    try {
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.json().then(function (body) {
            return { res: res, body: body };
          });
        })
        .then(function (pack) {
          if (pack.res.ok && pack.body && pack.body.ok) {
            finish(true, pack.body);
          } else {
            finish(false, (pack.body && pack.body.error) || "bake failed");
          }
        })
        .catch(function (err) {
          finish(
            false,
            (err && err.message) ||
              "Nema bake servera — pokreni: python tools/fpi477-dev-server.py"
          );
        });
    } catch (eFetch) {
      finish(false, (eFetch && eFetch.message) || "fetch unavailable");
    }
  }

  /**
   * Zaključaj: bake every movable layer into in-memory DEFAULT_* then POST to disk.
   */
  function bakeAllLayoutsFromDom(root) {
    var host = root || document;
    bakePropLayoutsFromDom(host);

    /* Visible desk/pano docs for current phase */
    var viewId = getDeskView();
    if (viewId >= 1) {
      var docs = host.querySelectorAll(".fpi-docs-layer .fpi-doc");
      docs.forEach(function (node) {
        var key =
          node.getAttribute("data-pos-key") ||
          (node.dataset && node.dataset.posKey) ||
          "";
        if (!key) {
          return;
        }
        bakePropPose(String(viewId), key, readNodePose(node));
      });
      try {
        localStorage.removeItem(STORAGE_POS + viewId);
      } catch (eView) { /* ignore */ }
    }

    /* Flush any remaining unlocked LS overrides for phases 1–4 into baked */
    [1, 2, 3, 4, 5].forEach(function (id) {
      var stored = readStoredPositions(id);
      Object.keys(stored).forEach(function (k) {
        bakePropPose(String(id), k, stored[k]);
      });
      try {
        localStorage.removeItem(STORAGE_POS + id);
      } catch (eId) { /* ignore */ }
    });
    try {
      localStorage.removeItem(STORAGE_POS + "prijatelji");
      localStorage.removeItem(STORAGE_POS + "rok");
      localStorage.removeItem(STORAGE_POS + "okvir");
      localStorage.removeItem(STORAGE_BAKED_PROPS);
    } catch (eClear) { /* ignore */ }

    /* Merge all LS pin phases into DEFAULT, then bake current DOM pins */
    try {
      var pinStore = readPinStore();
      Object.keys(pinStore).forEach(function (phase) {
        var map = pinStore[phase];
        if (!map || typeof map !== "object") {
          return;
        }
        Object.keys(map).forEach(function (pid) {
          var v = map[pid];
          if (v && v.left != null && v.top != null) {
            bakePinPose(phase, pid, v.left, v.top);
          }
        });
      });
    } catch (eMerge) { /* ignore */ }

    var pinPhase =
      (host.querySelector(".fpi-pins-layer") &&
        host.querySelector(".fpi-pins-layer").getAttribute("data-pin-phase")) ||
      pinPhaseId(getDeskView());
    var pins = host.querySelectorAll(".fpi-pin[data-pin-id]");
    pins.forEach(function (pin) {
      var pid = pin.getAttribute("data-pin-id");
      if (!pid) {
        return;
      }
      bakePinPose(
        pinPhase,
        pid,
        parseFloat(pin.style.left) || 0,
        parseFloat(pin.style.top) || 0
      );
    });
    try {
      writePinStore({});
    } catch (ePins) { /* ignore */ }

    return {
      DEFAULT_DOC_POSES: DEFAULT_DOC_POSES,
      DEFAULT_PIN_POSES: DEFAULT_PIN_POSES
    };
  }

  /**
   * Upper-right polaroid spil „Prijatelji“ — separate from permanent desk okvir.
   * Mount only when canShowPrijateljiDeck() (after first opened koverta).
   * Locked click → zoom; unlocked → drag/place then Zaključaj.
   */
  function mountPrijateljiDeck(scene, paint) {
    var locked = isLayoutLocked("prijatelji");
    var item = {
      posKey: "deck",
      label: "Spil fotografija",
      src: PRIJATELJI[0] && PRIJATELJI[0].src,
      onActivate: function () {
        openPrijateljiZoom(paint);
      }
    };
    var wrap = el(
      "div",
      "fpi-doc fpi-prijatelji-deck" + (locked ? " is-layout-locked" : " is-placeable")
    );
    wrap.setAttribute("role", "button");
    wrap.tabIndex = 0;
    /* No visible „Prijatelji“ word on the spil — photos only */
    wrap.title = locked
      ? "Spil fotografija"
      : "Spil fotografija — prevuci / ćoškovi uvećaj / točkić skala (klik ne otvara dok je otključano)";
    wrap.setAttribute(
      "aria-label",
      locked ? "Otvori spil osumnjičenih" : "Spil fotografija — otključano, prevuci i uvećaj"
    );

    var stack = el("span", "fpi-prijatelji-deck__stack");
    /* Sandra (id 1 / 01.png) first → top of spil via --deck-i 0 + CSS z-index */
    var show = PRIJATELJI.slice(0, 5);
    show.forEach(function (card, i) {
      var sheet = el("span", "fpi-prijatelji-deck__sheet");
      sheet.style.setProperty("--deck-i", String(i));
      var img = document.createElement("img");
      img.src = card.src;
      img.alt = card.name || "";
      img.draggable = false;
      sheet.appendChild(img);
      stack.appendChild(sheet);
    });
    wrap.appendChild(stack);

    var saved = applySavedPosition(wrap, "prijatelji", item);
    if (!saved) {
      applyOkvirPose(wrap, defaultPrijateljiPose());
    }
    if (!wrap.style.height) {
      wrap.style.aspectRatio = "3 / 4";
    }
    enableDocDrag(wrap, scene, "prijatelji", item);
    scene.appendChild(wrap);
    return wrap;
  }

  /** Sealed kraft on the right — absolute pose; always highest desk z while present. */
  function mountArrivalEnvelope(scene, paint, currentId, onOpen) {
    if (!currentId) {
      return null;
    }
    var locked = isLayoutLocked("rok");
    var item = {
      posKey: "sealed",
      label: "Dolazna koverta — faza " + currentId,
      src: "../img/fpi-koverta-faza.png",
      onActivate: function () {
        if (typeof onOpen === "function") {
          onOpen(currentId);
        }
      }
    };
    var envBtn = el(
      "div",
      "fpi-doc fpi-fascikla fpi-koverta fpi-arrival-envelope" +
        (locked ? " is-layout-locked is-sealed" : " is-placeable is-sealed")
    );
    envBtn.setAttribute("role", "button");
    envBtn.tabIndex = 0;
    /* Label = next envelope index only (same kraft art as left lepeza) */
    envBtn.setAttribute("aria-label", "Otvori kovertu " + currentId);
    envBtn.title = locked
      ? "Koverta " + currentId + " — klik otvara dokaze"
      : "Koverta " + currentId + " — prevuci / ćoškovi uvećaj (klik ne otvara dok je otključano)";
    var imgR = document.createElement("img");
    imgR.src = "../img/fpi-koverta-faza.png";
    imgR.alt = "";
    imgR.draggable = false;
    envBtn.appendChild(imgR);
    var numEl = el("span", "fpi-koverta__num", String(currentId));
    numEl.setAttribute("aria-hidden", "true");
    envBtn.appendChild(numEl);

    var saved = applySavedPosition(envBtn, "rok", item);
    if (!saved) {
      applyOkvirPose(envBtn, defaultRokSealedPose());
    }
    /* Drop baked height letterbox — fit to kraft PNG (avoids black scene fill) */
    envBtn.style.height = "";
    fitArrivalEnvelopeToImage(envBtn);
    /* Arriving sealed envelope always above docs / deck */
    envBtn.style.zIndex = "60";
    enableDocDrag(envBtn, scene, "rok", item);
    scene.appendChild(envBtn);
    return envBtn;
  }

  /** Serbian place-then-lock strip for Prijatelji + dolazna koverta. */
  function mountPropLayoutToolbar(root, paint) {
    var bar = el("div", "fpi-prop-layout-bar");
    var locked = arePropLayoutsLocked();
    bar.appendChild(
      el(
        "span",
        "fpi-prop-layout-bar__status",
        locked
          ? "Raspored: zaključan"
          : "Raspored: otključan — dokazi, spil, koverta, čiode (klik ne otvara)"
      )
    );
    var unlockBtn = el("button", "fpi-prop-layout-bar__btn", "Otključaj");
    unlockBtn.type = "button";
    unlockBtn.disabled = !locked;
    unlockBtn.title =
      "Omogući pomeranje svih dokaza, spila, koverte i čioda na tabli";
    unlockBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setAllLayoutsLocked(false);
      paint();
    });
    var lockBtn = el("button", "fpi-prop-layout-bar__btn is-primary", "Zaključaj");
    lockBtn.type = "button";
    lockBtn.disabled = locked;
    lockBtn.title =
      "Sačuvaj pozicije u js/case8-envelopes.js (DEFAULT_*) i zaključaj";
    var statusEl = bar.querySelector(".fpi-prop-layout-bar__status");
    lockBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      lockBtn.disabled = true;
      if (statusEl) {
        statusEl.textContent = "Raspored: upis u JS…";
      }
      bakeAllLayoutsFromDom(root);
      persistBakedPosesToDisk(function (ok, detail) {
        setAllLayoutsLocked(true);
        paint();
        var bar2 = document.querySelector(".fpi-prop-layout-bar__status");
        if (bar2) {
          bar2.textContent = ok
            ? "Raspored: zaključan (upisano u JS)"
            : "Raspored: zaključan — JS upis nije uspeo (dev server?)";
          bar2.title = ok
            ? detail && detail.file
              ? String(detail.file)
              : "DEFAULT_* upisani"
            : String(detail || "greška");
        }
      });
    });
    bar.appendChild(unlockBtn);
    bar.appendChild(lockBtn);
    root.appendChild(bar);
    return bar;
  }

  /**
   * After correct stikliraj: show phase explanation; only on Nastavi
   * does caller clear desk + spawn next sealed.
   */
  function phaseExplainParagraphs(env, phaseId) {
    if (env && env.explain) {
      if (Array.isArray(env.explain)) {
        return env.explain.slice();
      }
      return [String(env.explain)];
    }
    var who =
      env && env.answerId ? findPrijatelj(env.answerId) : null;
    var name = who && who.name ? who.name : "osumnjičeni";
    var q = (env && env.question) || "";
    if (q) {
      return ["Tačno. Odgovor: " + name + ". (" + q + ")"];
    }
    return [
      "Tačno. Faza " +
        (phaseId || "") +
        " — rešenje: " +
        name +
        "."
    ];
  }

  function phaseExplainText(env, phaseId) {
    return phaseExplainParagraphs(env, phaseId).join("\n\n");
  }

  function phaseObjectiveTitle(env, phaseId) {
    if (env && env.objectiveTitle) {
      return env.objectiveTitle;
    }
    var adj = ORDINAL_ADJ[phaseId] || String(phaseId);
    return "Cilj " + adj + " faze:";
  }

  function phaseSolutionTitle(env, phaseId) {
    if (env && env.solutionTitle) {
      return env.solutionTitle;
    }
    var adj = ORDINAL_ADJ[phaseId] || String(phaseId);
    return "Rešenje " + adj + " faze";
  }

  /**
   * Wheel / drag / pinch zoom-pan on open-zoom kraft+mail (same feel as lightbox).
   * viewport hosts canvas; close / Nastavi stay outside and keep clicks.
   */
  function attachOpenZoomPanZoom(viewport, canvas) {
    if (!viewport || !canvas) {
      return;
    }
    var view = {
      scale: 1,
      x: 0,
      y: 0,
      min: 0.35,
      max: 6,
      dragging: false,
      pid: null,
      lastX: 0,
      lastY: 0,
      pinchDist: 0
    };

    function applyView() {
      canvas.style.transform =
        "translate(" + view.x + "px," + view.y + "px) scale(" + view.scale + ")";
    }

    function zoomAt(clientX, clientY, nextScale) {
      nextScale = Math.max(view.min, Math.min(view.max, nextScale));
      if (view.scale < 0.0001) {
        view.scale = nextScale;
        applyView();
        return;
      }
      var rect = viewport.getBoundingClientRect();
      var cx = clientX - rect.left - rect.width / 2;
      var cy = clientY - rect.top - rect.height / 2;
      var ratio = nextScale / view.scale;
      view.x = cx - (cx - view.x) * ratio;
      view.y = cy - (cy - view.y) * ratio;
      view.scale = nextScale;
      applyView();
    }

    applyView();

    viewport.addEventListener(
      "wheel",
      function (e) {
        e.preventDefault();
        e.stopPropagation();
        var factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
        zoomAt(e.clientX, e.clientY, view.scale * factor);
      },
      { passive: false }
    );

    viewport.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button !== 0) {
        return;
      }
      /* Let buttons (if any inside) work; stage content is for pan */
      if (
        e.target &&
        e.target.closest &&
        e.target.closest("button, a, input, textarea")
      ) {
        return;
      }
      view.dragging = true;
      view.pid = e.pointerId;
      view.lastX = e.clientX;
      view.lastY = e.clientY;
      viewport.classList.add("is-panning");
      try {
        viewport.setPointerCapture(e.pointerId);
      } catch (err) { /* ignore */ }
      e.preventDefault();
    });
    viewport.addEventListener("pointermove", function (e) {
      if (!view.dragging || (view.pid != null && e.pointerId !== view.pid)) {
        return;
      }
      var dx = e.clientX - view.lastX;
      var dy = e.clientY - view.lastY;
      view.lastX = e.clientX;
      view.lastY = e.clientY;
      view.x += dx;
      view.y += dy;
      applyView();
    });
    function endPan(e) {
      if (view.pid != null && e.pointerId !== view.pid) {
        return;
      }
      view.dragging = false;
      view.pid = null;
      viewport.classList.remove("is-panning");
      try {
        viewport.releasePointerCapture(e.pointerId);
      } catch (err) { /* ignore */ }
    }
    viewport.addEventListener("pointerup", endPan);
    viewport.addEventListener("pointercancel", endPan);

    viewport.addEventListener(
      "touchstart",
      function (e) {
        if (e.touches && e.touches.length === 2) {
          var a = e.touches[0];
          var b = e.touches[1];
          view.pinchDist = Math.hypot(
            a.clientX - b.clientX,
            a.clientY - b.clientY
          );
          view.dragging = false;
        }
      },
      { passive: true }
    );
    viewport.addEventListener(
      "touchmove",
      function (e) {
        if (!e.touches || e.touches.length !== 2 || view.pinchDist < 1) {
          return;
        }
        e.preventDefault();
        var a = e.touches[0];
        var b = e.touches[1];
        var dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        var midX = (a.clientX + b.clientX) / 2;
        var midY = (a.clientY + b.clientY) / 2;
        zoomAt(midX, midY, view.scale * (dist / view.pinchDist));
        view.pinchDist = dist;
      },
      { passive: false }
    );
    viewport.addEventListener(
      "touchend",
      function () {
        view.pinchDist = 0;
      },
      { passive: true }
    );
  }

  /** Build Serbian mail paper DOM (FPI mail-print structure, DPA/Sandra COPY). */
  function buildPhaseMailPaper(env, phaseId) {
    var mail = (env && env.mail) || {};
    var paper = el("div", "fpi-open-zoom__blank-paper fpi-mail-paper");
    paper.setAttribute(
      "aria-label",
      (mail.subject || "Poruka") + " — faza " + phaseId
    );
    var head = el("div", "fpi-mail-paper__head");
    head.appendChild(
      el("p", "fpi-mail-paper__subject", mail.subject || ("Faza " + phaseId))
    );
    var meta = el("div", "fpi-mail-paper__meta");
    meta.appendChild(
      el("p", "fpi-mail-paper__row", "Od: " + (mail.from || "DPA"))
    );
    meta.appendChild(
      el("p", "fpi-mail-paper__row", "Datum: " + (mail.date || ""))
    );
    meta.appendChild(
      el("p", "fpi-mail-paper__row", "Za: " + (mail.to || "istraživač@dpa.rs"))
    );
    head.appendChild(meta);
    paper.appendChild(head);
    var body = el("div", "fpi-mail-paper__body");
    var lines = mail.body || [];
    lines.forEach(function (line) {
      body.appendChild(el("p", "fpi-mail-paper__p", line));
    });
    if (mail.sign) {
      body.appendChild(el("p", "fpi-mail-paper__sign", mail.sign));
    }
    paper.appendChild(body);
    return paper;
  }

  function showPhaseExplainModal(env, phaseId, onContinue) {
    var existing = document.getElementById("fpi-phase-explain");
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
    var modal = el("div", "fpi-phase-explain");
    modal.id = "fpi-phase-explain";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute(
      "aria-label",
      phaseSolutionTitle(env, phaseId)
    );

    /* FPI stage-card structure: objective above, solution card below */
    var wrap = el("div", "fpi-phase-explain__wrap");
    wrap.appendChild(
      el("h2", "fpi-phase-explain__objective-label", phaseObjectiveTitle(env, phaseId))
    );
    wrap.appendChild(
      el(
        "p",
        "fpi-phase-explain__objective-q",
        (env && env.question) || ""
      )
    );

    var card = el("div", "fpi-phase-explain__card");
    card.appendChild(
      el("h3", "fpi-phase-explain__title", phaseSolutionTitle(env, phaseId))
    );
    phaseExplainParagraphs(env, phaseId).forEach(function (para) {
      card.appendChild(el("p", "fpi-phase-explain__body", para));
    });

    var btn = el("button", "fpi-phase-explain__btn", "Nastavi");
    btn.type = "button";
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (modal.parentNode) {
        modal.parentNode.removeChild(modal);
      }
      if (typeof onContinue === "function") {
        onContinue();
      }
    });
    card.appendChild(btn);
    wrap.appendChild(card);
    modal.appendChild(wrap);

    var root = document.getElementById("fpi-desk-root") || document.body;
    root.appendChild(modal);
    btn.focus();
    return modal;
  }

  function openPrijateljiZoom(paint) {
    var existing = document.getElementById("fpi-prijatelji-zoom");
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
    var phaseId = getSolvePhaseId();
    var env = phaseId ? findEnvelope(phaseId) : null;
    var selectedId = 0;
    var selectedYesNo = "";
    var isYesNo =
      !!(env && env.answerMode === "yesno" && (env.focusId || env.answerId));
    var isText = !!(env && env.answerMode === "text");
    var focusId = isYesNo ? Number(env.focusId || env.answerId) : 0;

    var zoom = el("div", "fpi-prijatelji-zoom");
    zoom.id = "fpi-prijatelji-zoom";
    zoom.setAttribute("role", "dialog");
    zoom.setAttribute("aria-modal", "true");
    zoom.setAttribute(
      "aria-label",
      isText
        ? "Gde je Sandra — upis mesta"
        : isYesNo
          ? "Osumnjičeni — Da / Ne"
          : "Osumnjičeni — izbor fotografije"
    );
    if (isYesNo) {
      zoom.classList.add("is-yesno");
    }
    if (isText) {
      zoom.classList.add("is-text");
    }

    var closeBtn = el("button", "fpi-prijatelji-zoom__close", "×");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Zatvori");
    closeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (zoom.parentNode) {
        zoom.parentNode.removeChild(zoom);
      }
      document.body.classList.remove("fpi-prijatelji-open");
    });
    zoom.appendChild(closeBtn);

    var feedback = el("p", "fpi-prijatelji-zoom__feedback");
    var confirmBtn = null;
    var yesBtn = null;
    var noBtn = null;
    var placeInput = null;
    var placeSubmit = null;

    function markCorrectAndExplain() {
      feedback.textContent = "Tačno.";
      feedback.className = "fpi-prijatelji-zoom__feedback is-ok";
      if (confirmBtn) {
        confirmBtn.disabled = true;
      }
      if (yesBtn) {
        yesBtn.disabled = true;
      }
      if (noBtn) {
        noBtn.disabled = true;
      }
      if (placeInput) {
        placeInput.disabled = true;
      }
      if (placeSubmit) {
        placeSubmit.disabled = true;
      }
      showPhaseExplainModal(env, phaseId, function () {
        completeEnvelope(phaseId);
        clearDeskAfterSolve(phaseId);
        if (zoom.parentNode) {
          zoom.parentNode.removeChild(zoom);
        }
        document.body.classList.remove("fpi-prijatelji-open");
        if (typeof paint === "function") {
          paint();
        }
      });
    }

    function markWrong(msg) {
      feedback.textContent = msg || "Pogrešan izbor.";
      feedback.className = "fpi-prijatelji-zoom__feedback is-bad";
      zoom.classList.remove("is-shake");
      void zoom.offsetWidth;
      zoom.classList.add("is-shake");
    }

    /* Phase 5: dim overlay + place text only (no polaroids) */
    if (isText) {
      var panel = el("div", "fpi-prijatelji-zoom__text-panel");
      panel.appendChild(
        el("p", "fpi-prijatelji-zoom__phase", (env && env.title) || "Peta faza")
      );
      panel.appendChild(
        el(
          "p",
          "fpi-prijatelji-zoom__q",
          (env && env.question) || "Gde je Sandra?"
        )
      );
      var form = el("form", "fpi-prijatelji-zoom__text-form");
      form.setAttribute("autocomplete", "off");
      placeInput = document.createElement("input");
      placeInput.type = "text";
      placeInput.className = "fpi-prijatelji-zoom__text-input";
      placeInput.placeholder = "Upiši mesto…";
      placeInput.setAttribute("aria-label", "Mesto");
      placeInput.spellcheck = false;
      placeSubmit = el("button", "fpi-prijatelji-zoom__confirm", "Potvrdi");
      placeSubmit.type = "submit";
      form.appendChild(placeInput);
      form.appendChild(placeSubmit);
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (!env || !phaseId) {
          return;
        }
        if (isPhaseSolved(phaseId)) {
          feedback.textContent = "Ova faza je već rešena.";
          feedback.className = "fpi-prijatelji-zoom__feedback is-ok";
          return;
        }
        var typed = String(placeInput.value || "")
          .trim()
          .toLowerCase();
        var expect = String(env.answerText || "village")
          .trim()
          .toLowerCase();
        /* Accept if answer token appears anywhere (e.g. „u Village motel“) */
        if (typed && expect && typed.indexOf(expect) !== -1) {
          markCorrectAndExplain();
        } else {
          markWrong("Pogrešan odgovor.");
        }
      });
      panel.appendChild(form);
      panel.appendChild(feedback);
      zoom.appendChild(panel);
      document.body.classList.add("fpi-prijatelji-open");
      var rootText = document.getElementById("fpi-desk-root") || document.body;
      rootText.appendChild(zoom);
      setTimeout(function () {
        try {
          placeInput.focus();
        } catch (eFocus) { /* ignore */ }
      }, 40);
      return;
    }

    /* No „Prijatelji“ header — grid + question only */
    var grid = el("div", "fpi-prijatelji-zoom__grid");
    var cards = [];
    PRIJATELJI.forEach(function (person) {
      var isFocus = isYesNo && person.id === focusId;
      var card = el(
        "div",
        "fpi-prijatelji-zoom__card" +
          (isYesNo && !isFocus ? " is-inert" : "") +
          (isFocus ? " is-focus" : "")
      );
      if (!isYesNo) {
        card = el("button", "fpi-prijatelji-zoom__card");
        card.type = "button";
      } else if (isFocus) {
        card.setAttribute("role", "group");
      }
      card.setAttribute("data-id", String(person.id));
      card.setAttribute("aria-label", person.name);
      card.title = person.name;
      var img = document.createElement("img");
      img.src = person.src;
      img.alt = person.name;
      img.draggable = false;
      card.appendChild(img);

      if (isFocus) {
        var yn = el("div", "fpi-prijatelji-zoom__yesno");
        yesBtn = el("button", "fpi-prijatelji-zoom__yn fpi-prijatelji-zoom__yn--da", "Da");
        yesBtn.type = "button";
        yesBtn.setAttribute("aria-label", "Da — " + person.name);
        noBtn = el("button", "fpi-prijatelji-zoom__yn fpi-prijatelji-zoom__yn--ne", "Ne");
        noBtn.type = "button";
        noBtn.setAttribute("aria-label", "Ne — " + person.name);
        function pickYesNo(val) {
          selectedYesNo = val;
          selectedId = person.id;
          yesBtn.classList.toggle("is-selected", val === "da");
          noBtn.classList.toggle("is-selected", val === "ne");
          feedback.textContent = "";
          feedback.className = "fpi-prijatelji-zoom__feedback";
          if (!env || !phaseId) {
            return;
          }
          if (isPhaseSolved(phaseId)) {
            feedback.textContent = "Ova faza je već rešena.";
            feedback.className = "fpi-prijatelji-zoom__feedback is-ok";
            return;
          }
          var expect = String(env.answerYesNo || "ne").toLowerCase();
          if (val === expect) {
            markCorrectAndExplain();
          } else {
            markWrong();
          }
        }
        yesBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          pickYesNo("da");
        });
        noBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          pickYesNo("ne");
        });
        yn.appendChild(yesBtn);
        yn.appendChild(noBtn);
        card.appendChild(yn);
      } else if (!isYesNo) {
        var check = el("span", "fpi-prijatelji-zoom__check", "✓");
        check.setAttribute("aria-hidden", "true");
        card.appendChild(check);
        card.addEventListener("click", function (e) {
          e.stopPropagation();
          selectedId = person.id;
          cards.forEach(function (c) {
            c.classList.toggle("is-selected", c === card);
          });
          feedback.textContent = "";
          feedback.className = "fpi-prijatelji-zoom__feedback";
          if (confirmBtn) {
            confirmBtn.disabled = false;
          }
        });
      }
      cards.push(card);
      grid.appendChild(card);
    });
    zoom.appendChild(grid);

    var qWrap = el("div", "fpi-prijatelji-zoom__question");
    if (env && env.question) {
      qWrap.appendChild(
        el("p", "fpi-prijatelji-zoom__phase", env.title || "Faza " + phaseId)
      );
      qWrap.appendChild(el("p", "fpi-prijatelji-zoom__q", env.question));
    } else {
      qWrap.appendChild(
        el(
          "p",
          "fpi-prijatelji-zoom__q is-muted",
          "Otvori kovertu sa dokazima, zatim stikliraj osumnjičenog."
        )
      );
    }
    zoom.appendChild(qWrap);
    zoom.appendChild(feedback);

    if (!isYesNo) {
      var actions = el("div", "fpi-prijatelji-zoom__actions");
      confirmBtn = el("button", "fpi-prijatelji-zoom__confirm", "Stikliraj");
      confirmBtn.type = "button";
      confirmBtn.disabled = true;
      confirmBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (!env || !phaseId || !selectedId) {
          return;
        }
        if (isPhaseSolved(phaseId)) {
          feedback.textContent = "Ova faza je već rešena.";
          feedback.className = "fpi-prijatelji-zoom__feedback is-ok";
          return;
        }
        var expect = env.answerId;
        if (selectedId === expect) {
          markCorrectAndExplain();
        } else {
          markWrong();
        }
      });
      actions.appendChild(confirmBtn);
      zoom.appendChild(actions);
    }

    document.body.classList.add("fpi-prijatelji-open");
    var root = document.getElementById("fpi-desk-root") || document.body;
    root.appendChild(zoom);
  }

  function isUnlocked(id) {
    return id <= getMaxUnlocked();
  }

  /** Packed on left gomila after open (evidence available). */
  function isOnGomila(id) {
    return isEnvelopeOpened(id);
  }

  /**
   * Sealed kraft on rokovnik: arrived (max) but not yet opened.
   * After open, right stays empty until Prijatelji solve unlocks next.
   */
  function getCurrentEnvelopeId() {
    if (isCaseDone()) {
      return 0;
    }
    if (!hasIntroMailRead()) {
      return 0;
    }
    var max = getMaxUnlocked();
    if (isEnvelopeOpened(max)) {
      return 0;
    }
    return max;
  }

  /** Opened envelopes sitting on the left gomila pile. */
  function getOpenedEnvelopeIds() {
    return readOpenedEnvelopeIds();
  }

  /** Evidence may spread only after envelope was opened. */
  function canShowEvidence(id) {
    return id >= 1 && isEnvelopeOpened(id);
  }

  /**
   * Prijatelji photo spil: after first koverta opened, hidden again when
   * case is finished (final Nastavi → empty desk + postcard stub only).
   */
  function canShowPrijateljiDeck() {
    return !isCaseDone() && getOpenedEnvelopeIds().length > 0;
  }

  function hasPostcardFlipped() {
    return storageGet(STORAGE_POSTCARD, "") === "1";
  }

  function setPostcardFlipped(done) {
    storageSet(STORAGE_POSTCARD, done ? "1" : "");
    /* Drop legacy key so an old unlock cannot revive Kraj early */
    try {
      localStorage.removeItem("fpi477-postcard-flipped");
    } catch (e) { /* ignore */ }
  }

  /**
   * End-of-case desk: Bali airmail postcard (front) centered — click opens zoom.
   */
  function mountEndPostcard(scene, paint) {
    if (!scene) {
      return null;
    }
    var btn = el("button", "fpi-desk-postcard");
    btn.type = "button";
    btn.title = "Razglednica — klik za uvećanje";
    btn.setAttribute("aria-label", "Razglednica iz Balija — otvori");
    var img = document.createElement("img");
    img.src = POSTCARD_FRONT;
    img.alt = "Razglednica — Bali";
    img.draggable = false;
    btn.appendChild(img);
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      openPostcardZoom(paint);
    });
    scene.appendChild(btn);
    return btn;
  }

  /** Strip desk Kraj / Igraj bar (sibling under scene) so it cannot show during zoom. */
  function removeDeskEndBars(root) {
    var host = root || document.getElementById("fpi-desk-root");
    if (!host) {
      return;
    }
    var bars = host.querySelectorAll(".fpi-case-end, .fpi-case-restart");
    for (var i = 0; i < bars.length; i++) {
      if (bars[i].parentNode) {
        bars[i].parentNode.removeChild(bars[i]);
      }
    }
  }

  /**
   * Postcard zoom: Bali front first. Kraj / Igraj ispočetka mount ONLY after
   * flip to couple (back) — never on empty desk pre-click, never on Bali face.
   */
  function openPostcardZoom(paint) {
    var existing = document.getElementById("fpi-postcard-zoom");
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }

    var root = document.getElementById("fpi-desk-root") || document.body;
    /* Desk end UI must not peek under/beside Bali zoom */
    removeDeskEndBars(root);

    var face = 0; /* 0 Bali front — no end UI; 1 couple back — end UI */
    var zoom = el("div", "fpi-postcard-zoom");
    zoom.id = "fpi-postcard-zoom";
    zoom.setAttribute("role", "dialog");
    zoom.setAttribute("aria-modal", "true");
    zoom.setAttribute("aria-label", "Razglednica");

    var closeBtn = el("button", "fpi-postcard-zoom__close", "×");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Zatvori");
    closeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      close();
    });

    /* Row: [← strelica] [postcard] [strelica →] — arrows outside the card */
    var stage = el("div", "fpi-postcard-zoom__stage");
    var frame = el("div", "fpi-postcard-zoom__frame");
    var img = document.createElement("img");
    img.className = "fpi-postcard-zoom__img";
    img.alt = "Razglednica — prednja strana (Bali)";
    img.draggable = false;
    img.src = POSTCARD_FRONT;
    frame.appendChild(img);

    /* Same red strelica as flajer / lightbox flip (k4/flajer-strelica.png) */
    function makeStrelica(dir) {
      /* Postcard-only classes — do NOT reuse .fpi-lightbox__nav (absolute center stack) */
      var btn = el(
        "button",
        "fpi-postcard-zoom__nav fpi-postcard-zoom__nav--" + dir
      );
      btn.type = "button";
      btn.title = dir === "prev" ? "Prethodna strana" : "Sledeća strana";
      btn.setAttribute(
        "aria-label",
        dir === "prev" ? "Prethodna strana razglednice" : "Sledeća strana razglednice"
      );
      var arrow = document.createElement("img");
      arrow.src = FLAJER_ARROW_SRC;
      arrow.alt = "";
      arrow.draggable = false;
      btn.appendChild(arrow);
      return btn;
    }

    var navPrev = makeStrelica("prev");
    var navNext = makeStrelica("next");
    var endBar = null; /* created only on couple face — no early mount */

    function tearDownEndUi() {
      if (endBar && endBar.parentNode) {
        endBar.parentNode.removeChild(endBar);
      }
      endBar = null;
    }

    function renderEndUi() {
      /* Never on Bali front — remove any end UI entirely */
      if (face !== 1) {
        tearDownEndUi();
        return;
      }
      /* First arrival on couple side unlocks desk bar after zoom closes */
      setPostcardFlipped(true);
      if (endBar && endBar.parentNode) {
        return;
      }
      endBar = el("div", "fpi-postcard-zoom__end");
      endBar.appendChild(el("p", "fpi-postcard-zoom__kraj", "Kraj"));
      var restart = el("button", "fpi-case-restart__btn", "Igraj ispočetka");
      restart.type = "button";
      restart.addEventListener("click", function (e) {
        e.stopPropagation();
        close(true);
        resetCaseToIntro(paint);
      });
      endBar.appendChild(restart);
      zoom.appendChild(endBar);
    }

    function showFace(nextFace) {
      face = nextFace;
      img.src = face === 0 ? POSTCARD_FRONT : POSTCARD_BACK;
      img.alt =
        face === 0
          ? "Razglednica — prednja strana (Bali)"
          : "Razglednica — zadnja strana (par na plaži)";
      renderEndUi();
    }

    navPrev.addEventListener("click", function (e) {
      e.stopPropagation();
      showFace(face === 0 ? 1 : 0);
    });
    navNext.addEventListener("click", function (e) {
      e.stopPropagation();
      showFace(face === 0 ? 1 : 0);
    });

    function close(skipRepaint) {
      if (zoom.parentNode) {
        zoom.parentNode.removeChild(zoom);
      }
      document.body.classList.remove("fpi-postcard-open");
      if (!skipRepaint && typeof paint === "function") {
        paint();
      }
    }

    stage.appendChild(navPrev);
    stage.appendChild(frame);
    stage.appendChild(navNext);
    zoom.appendChild(closeBtn);
    zoom.appendChild(stage);
    /* endBar NOT appended until couple face */
    document.body.classList.add("fpi-postcard-open");
    root.appendChild(zoom);
    return zoom;
  }

  /** Strip open overlays left over from solve / zoom. */
  function dismissDeskOverlays() {
    document.body.classList.remove("fpi-prijatelji-open");
    document.body.classList.remove("fpi-postcard-open");
    [
      "fpi-prijatelji-zoom",
      "fpi-open-zoom",
      "fpi-phase-explain",
      "fpi-postcard-zoom"
    ].forEach(function (id) {
      var node = document.getElementById(id);
      if (node && node.parentNode) {
        node.parentNode.removeChild(node);
      }
    });
  }

  /**
   * Full progress reset → intro desk (unread Aleksej mail, max=1, no opened).
   * Keeps baked layout / hotspot tooling. Remount via paint().
   */
  function resetCaseToIntro(paint) {
    dismissDeskOverlays();
    setCaseDone(false);
    setMaxUnlocked(1);
    setMailboxMsg("");
    setDeskView(0);
    setIntroMailRead(false);
    setPostcardFlipped(false);
    persistOpenedEnvelopeIds([]);
    setOkvirFace("front");
    try {
      localStorage.removeItem(STORAGE_PINS);
      for (var i = 1; i <= ENVELOPES.length; i++) {
        localStorage.removeItem(STORAGE_POS + i);
      }
    } catch (e) { /* ignore */ }
    if (typeof paint === "function") {
      paint();
    }
  }

  /** After postcard flip: Kraj + Igraj ispočetka under empty desk. */
  function mountEndCaseBar(root, paint) {
    var bar = el("div", "fpi-case-restart fpi-case-end");
    bar.appendChild(el("p", "fpi-case-end__kraj", "Kraj"));
    var btn = el("button", "fpi-case-restart__btn", "Igraj ispočetka");
    btn.type = "button";
    btn.setAttribute("aria-label", "Igraj ispočetka — resetuj slučaj na početak");
    btn.title = "Obriši napredak i vrati sto na uvodnu poruku";
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      resetCaseToIntro(paint);
    });
    bar.appendChild(btn);
    root.appendChild(bar);
    return bar;
  }

  /**
   * Open sealed envelope → pack to gomila + show evidence.
   * Does NOT unlock the next arrival (that is Prijatelji solve).
   */
  function openEnvelope(id) {
    markEnvelopeOpened(id);
    setMailboxMsg("");
    return { openedId: id, max: getMaxUnlocked(), finished: isCaseDone() };
  }

  /**
   * Solve phase via Prijatelji checkmark → next envelope arrives on the right.
   * Caller must clearDeskAfterSolve so evidence leaves before the new kraft spawns.
   */
  function completeEnvelope(id) {
    markEnvelopeOpened(id);
    var max = getMaxUnlocked();
    if (id >= max && id < ENVELOPES.length) {
      var next = id + 1;
      setMaxUnlocked(next);
      setMailboxMsg("");
      return { max: next, mail: "", finished: false, openedId: id };
    }
    if (id >= ENVELOPES.length || (id === ENVELOPES.length && id === max)) {
      setMaxUnlocked(ENVELOPES.length);
      setCaseDone(true);
      /* Fresh end desk: postcard only — never inherit a prior flip unlock */
      setPostcardFlipped(false);
      setMailboxMsg("");
      return { max: ENVELOPES.length, mail: "", finished: true, openedId: id };
    }
    /* Already advanced (e.g. legacy save) */
    if (id < max || isCaseDone()) {
      return { max: max, mail: "", finished: isCaseDone(), openedId: id };
    }
    return { max: max, mail: "", finished: isCaseDone(), openedId: id };
  }

  /**
   * After correct stikliraj: wipe active desk evidence/view so paint shows
   * empty desk + newly unlocked sealed kraft only (not old docs + new letter).
   * Evidence remains available later via left gomila fan.
   */
  function clearDeskAfterSolve(phaseId) {
    setDeskView(0);
    /* phaseId kept for callers / future per-phase cleanup */
    void phaseId;
  }

  function findEnvelope(id) {
    for (var i = 0; i < ENVELOPES.length; i++) {
      if (ENVELOPES[i].id === id) {
        return ENVELOPES[i];
      }
    }
    return ENVELOPES[0];
  }

  function isPdf(src) {
    return /\.pdf$/i.test(src || "");
  }

  function isMultipage(item) {
    return !!(item && item.pages && item.pages.length > 1);
  }

  function isImage(src) {
    return /\.(jpe?g|png|gif|webp)$/i.test(src || "");
  }

  function assetBaseName(src) {
    var s = String(src || "").replace(/\\/g, "/");
    var i = s.lastIndexOf("/");
    return i >= 0 ? s.slice(i + 1) : s;
  }

  /** Hide anything whose filename, path segment, or label starts with X/x. */
  function isExcludedXItem(item) {
    if (!item) {
      return true;
    }
    var base = assetBaseName(item.src);
    if (/^[Xx]/.test(base)) {
      return true;
    }
    if (/^[Xx]/.test(String(item.label || "").replace(/^\s+/, ""))) {
      return true;
    }
    if (/\/[Xx][^/]*$/.test(String(item.src || "").replace(/\\/g, "/"))) {
      return true;
    }
    return false;
  }

  function visibleItems(items) {
    var out = [];
    (items || []).forEach(function (it) {
      if (!isExcludedXItem(it)) {
        out.push(it);
      }
    });
    return out;
  }

  function isPosterItem(item) {
    var key = ((item && item.label) || "") + " " + assetBaseName((item && item.src) || "");
    return /pano|poster/i.test(key) || (item && item.paper === "a3" && /poster|pano/i.test(key));
  }

  /** Rolled desk prop: deskSrc thumb on sto; click opens full src in lightbox. */
  function isRolledDeskItem(item) {
    if (!item) {
      return false;
    }
    /* lightboxFlip flyers use deskSrc as sto mock only — not a rolled poster */
    if (item.lightboxFlip) {
      return false;
    }
    if (item.deskSrc) {
      return true;
    }
    if (item.paper === "rolled") {
      return true;
    }
    var key = (item.label || "") + " " + assetBaseName(item.src || "");
    return /novine/i.test(key) || isPosterItem(item);
  }

  function deskThumbSrc(item) {
    return (item && item.deskSrc) || POSTER_ROLLED_SRC;
  }

  /**
   * Photos → corkboard (except rolled desk props / zone:desk sheets).
   * PDFs + zone:desk images → desk beside rolled prop.
   * X-prefixed assets never shown.
   */
  function distributeItems(items) {
    var pano = [];
    var desk = [];
    var poster = null;
    visibleItems(items).forEach(function (it) {
      if (isRolledDeskItem(it)) {
        poster = it;
      } else if (it.zone === "desk" || isPdf(it.src)) {
        desk.push(it);
      } else if (isImage(it.src)) {
        pano.push(it);
      } else {
        desk.push(it);
      }
    });
    return { pano: pano, desk: desk, poster: poster };
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) {
      n.className = cls;
    }
    if (text != null) {
      n.textContent = text;
    }
    return n;
  }

  function queryView() {
    var q = /[?&]view=(\d+)/.exec(location.search || "");
    return q ? parseInt(q[1], 10) : 0;
  }

  /* Relative board widths (% of scene) — ISO A series + polaroid */
  var PAPER_W = {
    a3: 20,
    a4: 13.5,
    a5: 9.8,
    a6: 7.2,
    polaroid: 6.4
  };

  function paperSizeForItem(item) {
    if (item && item.paper) {
      return item.paper;
    }
    var key = ((item && item.label) || "") + " " + assetBaseName((item && item.src) || "");
    key = key.toLowerCase();
    if (/pano|poster/.test(key)) {
      return "a3";
    }
    if (/poruka|otkup/.test(key)) {
      return "a4";
    }
    if (/pravila/.test(key)) {
      return "a4";
    }
    if (/mapa/.test(key)) {
      return "a5";
    }
    if (/klju[cč]|kljuca/.test(key)) {
      return "a6";
    }
    if (item && isImage(item.src) && !isPdf(item.src)) {
      return "polaroid";
    }
    return "a4";
  }

  /** Place a pano note just under an already-mounted anchor (e.g. program under mapa). */
  function placeUnderPanoAnchor(node, scene, envId, item, aspect, paper) {
    if (node && node.dataset.posSaved === "1") {
      return true;
    }
    if (!item || !item.underSrc || !scene) {
      return false;
    }
    var anchorKey = itemPosKey({ src: item.underSrc });
    var anchorBtn = null;
    var docs = scene.querySelectorAll(".fpi-doc");
    for (var i = 0; i < docs.length; i++) {
      var d = docs[i];
      var img = d.querySelector("img");
      var src = (img && img.getAttribute("src")) || "";
      if (src.indexOf(assetBaseName(item.underSrc)) >= 0 || d.dataset.posKey === anchorKey) {
        anchorBtn = d;
        break;
      }
    }
    var savedAnchor = getEnvelopePositions(envId)[anchorKey];
    var size = paper || paperSizeForItem(item) || "a5";
    var preferred = PAPER_W[size] || PAPER_W.a5;
    var ar = aspect && aspect > 0.15 && aspect < 6 ? aspect : 0.72;
    var pinW = preferred * 0.92;
    var pinH = (pinW * SCENE_AR) / ar;
    var left;
    var top;
    var tilt = 2.4;
    if (anchorBtn && anchorBtn.style.left) {
      var aPose = readNodePose(anchorBtn);
      var aH = aPose.height > 0 ? aPose.height : pinH * 0.85;
      left = aPose.left + 1.2;
      top = aPose.top + aH + 0.6;
    } else if (savedAnchor && savedAnchor.left != null) {
      var sH = savedAnchor.height > 0 ? savedAnchor.height : pinH * 0.85;
      left = savedAnchor.left + 1.2;
      top = savedAnchor.top + sH + 0.6;
    } else {
      return false;
    }
    node.style.left = Math.max(ZONE.pano.left, Math.min(ZONE.pano.left + ZONE.pano.width - pinW, left)) + "%";
    node.style.top = Math.max(ZONE.pano.top, Math.min(88, top)) + "%";
    node.style.width = pinW + "%";
    node.style.height = pinH + "%";
    node.style.aspectRatio = "auto";
    node.style.maxWidth = "none";
    if (!node.dataset.posSaved) {
      node.dataset.rotate = String(tilt);
      node.dataset.scale = node.dataset.scale || "1";
      applyNodeTransform(node);
    }
    return true;
  }

  /**
   * Spread every board item across the full corkboard so nothing is clipped.
   * Paper size still influences relative width within each cell.
   */
  function placePanoPin(node, index, total, aspect, paper) {
    if (node && node.dataset.posSaved === "1") {
      return;
    }
    var zone = ZONE.pano;
    var cols = total <= 2 ? total : total <= 4 ? 2 : total <= 6 ? 3 : 3;
    var rows = Math.max(1, Math.ceil(total / cols));
    var col = index % cols;
    var row = Math.floor(index / cols);
    var gapX = 1.4;
    var gapY = 1.5;
    var cellW = (zone.width - gapX * (cols - 1)) / cols;
    var cellH = (zone.height - gapY * (rows - 1)) / rows;
    var size = paper || "a4";
    var preferred = PAPER_W[size] || PAPER_W.a4;
    var ar = aspect && aspect > 0.15 && aspect < 6 ? aspect : size === "polaroid" ? 0.83 : 0.707;
    var pinW = Math.min(preferred, cellW * 0.92);
    var pinH = pinW / ar;
    if (pinH > cellH * 0.9) {
      pinH = cellH * 0.9;
      pinW = pinH * ar;
    }
    /* Keep a readable floor so small papers don’t vanish */
    var floorW = Math.min(cellW * 0.7, preferred * 0.85);
    if (pinW < floorW) {
      pinW = floorW;
      pinH = pinW / ar;
      if (pinH > cellH * 0.92) {
        pinH = cellH * 0.92;
        pinW = pinH * ar;
      }
    }
    var left = zone.left + col * (cellW + gapX) + (cellW - pinW) / 2;
    var top = zone.top + row * (cellH + gapY) + Math.max(0.3, (cellH - pinH) / 2);
    var tilt = ((index % 3) - 1) * 1.2;
    node.style.left = left + "%";
    node.style.top = top + "%";
    node.style.width = pinW + "%";
    if (!node.style.height || node.style.height === "auto") {
      node.style.height = "auto";
    }
    if (!node.dataset.posSaved) {
      node.dataset.rotate = String(tilt);
      if (!node.dataset.scale) {
        node.dataset.scale = "1";
      }
      applyNodeTransform(node);
    }
  }

  /* Desk photo design aspect — % width/height map to pixels via this. */
  var SCENE_AR = 1024 / 576;

  var POSTER_ROLLED_SRC = "../img/fpi-poster-rolled.png";
  var FLAJER_ARROW_SRC = "k4/flajer-strelica.png";

  /** Desk rolled prop (landscape). Lightbox opens full flat src. */
  function placeDeskPoster(node, scene, naturalW, naturalH, thumbSrc) {
    if (node && node.dataset.posSaved === "1") {
      return;
    }
    var zone = ZONE.desk;
    var maxW = Math.min(zone.width - 6, 38);
    var maxH = Math.min(zone.height - 8, 24);
    var ar = naturalW > 0 && naturalH > 0 ? naturalW / naturalH : 1024 / 356;
    var boxAr = (maxW / maxH) * SCENE_AR;
    var w;
    var h;
    if (ar <= boxAr) {
      h = maxH;
      w = (h * ar) / SCENE_AR;
    } else {
      w = maxW;
      h = (w * SCENE_AR) / ar;
    }
    var left = zone.left + (zone.width - w) * 0.22;
    var top = zone.top + zone.height * 0.52;
    var thumb = thumbSrc || POSTER_ROLLED_SRC;
    node.style.left = left + "%";
    node.style.top = top + "%";
    node.style.width = w + "%";
    node.style.height = h + "%";
    node.style.maxWidth = "none";
    node.style.zIndex = "22";
    node.style.backgroundImage = 'url("' + thumb + '")';
    node.style.backgroundSize = "contain";
    node.style.backgroundRepeat = "no-repeat";
    node.style.backgroundPosition = "center center";
    node.style.backgroundColor = "transparent";
    if (!node.dataset.posSaved) {
      node.dataset.rotate = "-2";
      node.dataset.scale = node.dataset.scale || "1";
      applyNodeTransform(node);
    }
  }

  /** Desk: PDF cards or A4 image sheets near rolled prop. */
  function placeDeskDoc(node, index, total, naturalW, naturalH, asImage) {
    if (node && node.dataset.posSaved === "1") {
      return;
    }
    var zone = ZONE.desk;
    var baseLeft = zone.left + zone.width * 0.55;
    var baseTop = zone.top + zone.height * 0.48;
    var docW = Math.min(asImage ? 14 : 11, zone.width * (asImage ? 0.28 : 0.22));
    if (asImage && naturalW > 0 && naturalH > 0) {
      var ar = naturalW / naturalH;
      var maxH = 28;
      var h = (docW * SCENE_AR) / ar;
      if (h > maxH) {
        h = maxH;
        docW = (h * ar) / SCENE_AR;
      }
      node.style.height = h + "%";
    }
    var jx = (index % 2) * 3.2 + (index * 0.35);
    var jy = Math.floor(index / 2) * 2.6 + (index % 2) * 0.9;
    var tilt = ((index % 5) - 2) * 2.0;
    node.style.left = baseLeft + jx + "%";
    node.style.top = baseTop + jy + "%";
    node.style.width = docW + "%";
    node.style.maxWidth = "none";
    node.style.zIndex = String(30 + index);
    if (!node.dataset.posSaved) {
      node.dataset.rotate = String(tilt);
      node.dataset.scale = node.dataset.scale || "1";
      applyNodeTransform(node);
    }
  }

  function ensureLightbox() {
    var box = document.getElementById("fpi-lightbox");
    if (box) {
      /* Rebuild if missing zoom viewport / old fit clamp (min 0.4) */
      if (
        box.getAttribute("data-fpi-fit") !== "contain-v10" ||
        box.querySelector(".fpi-lightbox__label") ||
        box.querySelector(".fpi-lightbox__stage") ||
        !box.querySelector(".fpi-lightbox__viewport") ||
        !box.querySelector(".fpi-lightbox__pages") ||
        !box.querySelector(".fpi-lightbox__nav--next img") ||
        typeof box._loadGomilaFan !== "function"
      ) {
        box.parentNode.removeChild(box);
        box = null;
      } else {
        return box;
      }
    }
    box = el("div", "fpi-lightbox");
    box.id = "fpi-lightbox";
    box.setAttribute("data-fpi-fit", "contain-v10");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-hidden", "true");
    box.innerHTML =
      '<button type="button" class="fpi-lightbox__close" aria-label="Zatvori">×</button>' +
      '<div class="fpi-lightbox__pager" hidden></div>' +
      '<button type="button" class="fpi-lightbox__nav fpi-lightbox__nav--prev fpi-lightbox__nav--strelica" hidden aria-label="Prethodna strana">' +
      '<img src="' +
      FLAJER_ARROW_SRC +
      '" alt="" draggable="false"></button>' +
      '<button type="button" class="fpi-lightbox__nav fpi-lightbox__nav--next fpi-lightbox__nav--strelica" hidden aria-label="Sledeća strana">' +
      '<img src="' +
      FLAJER_ARROW_SRC +
      '" alt="" draggable="false"></button>' +
      '<div class="fpi-lightbox__viewport">' +
      '<div class="fpi-lightbox__canvas">' +
      '<img class="fpi-lightbox__img" alt="">' +
      '<div class="fpi-lightbox__pages" hidden></div>' +
      '<iframe class="fpi-lightbox__pdf" title="PDF dokaz" hidden></iframe>' +
      "</div></div>";
    document.body.appendChild(box);

    var viewport = box.querySelector(".fpi-lightbox__viewport");
    var canvas = box.querySelector(".fpi-lightbox__canvas");
    var img = box.querySelector(".fpi-lightbox__img");
    var pagesEl = box.querySelector(".fpi-lightbox__pages");
    var pagerEl = box.querySelector(".fpi-lightbox__pager");
    var pdf = box.querySelector(".fpi-lightbox__pdf");
    var navPrev = box.querySelector(".fpi-lightbox__nav--prev");
    var navNext = box.querySelector(".fpi-lightbox__nav--next");
    var flipState = { pages: [], index: 0, label: "" };
    var view = {
      scale: 1,
      x: 0,
      y: 0,
      fit: 1,
      min: 0.02,
      max: 16,
      dragging: false,
      moved: false,
      pid: null,
      lastX: 0,
      lastY: 0,
      pinchDist: 0
    };

    function applyView() {
      canvas.style.transform =
        "translate(" + view.x + "px," + view.y + "px) scale(" + view.scale + ")";
      positionFlipNav();
    }

    function resetView() {
      view.scale = 1;
      view.x = 0;
      view.y = 0;
      view.dragging = false;
      applyView();
    }

    function contentSize() {
      if (!pdf.hidden) {
        var pr = pdf.getBoundingClientRect();
        var pw = pr.width || pdf.offsetWidth || 920;
        var ph = pr.height || pdf.offsetHeight || 1100;
        /* Undo current canvas scale so we measure unscaled content. */
        if (view.scale > 0) {
          pw /= view.scale;
          ph /= view.scale;
        }
        return { w: Math.max(1, pw), h: Math.max(1, ph) };
      }
      if (pagesEl && !pagesEl.hidden) {
        return {
          w: Math.max(1, pagesEl.offsetWidth || pagesEl.scrollWidth),
          h: Math.max(1, pagesEl.offsetHeight || pagesEl.scrollHeight)
        };
      }
      if (img.naturalWidth > 0) {
        return { w: img.naturalWidth, h: img.naturalHeight };
      }
      return { w: 0, h: 0 };
    }

    var fanPageTop = 2;

    function setPagerActive(index) {
      var btns = pagerEl.querySelectorAll("button");
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.toggle("is-active", i === index);
      }
    }

    function bringLightboxPageFront(page, index) {
      if (!page) {
        return;
      }
      fanPageTop += 1;
      page.style.zIndex = String(fanPageTop);
      var nodes = pagesEl.querySelectorAll(".fpi-lightbox__page");
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].classList.toggle("is-front", nodes[i] === page);
      }
      if (index != null) {
        setPagerActive(index);
      }
    }

    function goToPage(index) {
      if (!pagesEl || pagesEl.hidden) {
        return;
      }
      var pageNodes = pagesEl.querySelectorAll(".fpi-lightbox__page");
      if (!pageNodes.length || index < 0 || index >= pageNodes.length) {
        return;
      }
      bringLightboxPageFront(pageNodes[index], index);
    }

    function buildPager(count, sideLabels) {
      pagerEl.innerHTML = "";
      if (count < 2) {
        pagerEl.hidden = true;
        return;
      }
      pagerEl.hidden = false;
      for (var i = 0; i < count; i++) {
        (function (pageIndex) {
          var labelText =
            sideLabels && sideLabels[pageIndex]
              ? sideLabels[pageIndex]
              : String(pageIndex + 1);
          var b = el("button", "fpi-lightbox__page-btn", labelText);
          b.type = "button";
          b.setAttribute(
            "aria-label",
            sideLabels && sideLabels[pageIndex]
              ? sideLabels[pageIndex]
              : "Strana " + (pageIndex + 1)
          );
          if (pageIndex === 0) {
            b.className += " is-active";
          }
          b.addEventListener("click", function (e) {
            e.stopPropagation();
            goToPage(pageIndex);
          });
          pagerEl.appendChild(b);
        })(i);
      }
    }

    function clearFlipNavPos(btn) {
      if (!btn) {
        return;
      }
      btn.style.top = "";
      btn.style.left = "";
      btn.style.right = "";
      btn.style.transform = "";
    }

    /** Keep red strelice flush beside the flyer face (not screen edges). */
    function positionFlipNav() {
      if (
        !navPrev ||
        !navNext ||
        flipState.pages.length < 2 ||
        navPrev.hidden ||
        navNext.hidden ||
        img.hidden
      ) {
        return;
      }
      var boxRect = box.getBoundingClientRect();
      var imgRect = img.getBoundingClientRect();
      if (boxRect.width < 1 || imgRect.width < 8) {
        return;
      }
      var gap = 10;
      var aw = navPrev.offsetWidth || 54;
      var midY = imgRect.top + imgRect.height / 2 - boxRect.top;
      var prevLeft = imgRect.left - boxRect.left - gap - aw;
      var nextLeft = imgRect.right - boxRect.left + gap;
      prevLeft = Math.max(6, Math.min(prevLeft, boxRect.width - aw - 6));
      nextLeft = Math.max(6, Math.min(nextLeft, boxRect.width - aw - 6));
      navPrev.style.top = midY + "px";
      navPrev.style.left = prevLeft + "px";
      navPrev.style.right = "auto";
      navPrev.style.transform = "translateY(-50%)";
      navNext.style.top = midY + "px";
      navNext.style.left = nextLeft + "px";
      navNext.style.right = "auto";
      navNext.style.transform = "translateY(-50%)";
    }

    function hideFlipNav() {
      flipState.pages = [];
      flipState.index = 0;
      flipState.label = "";
      if (navPrev) {
        navPrev.hidden = true;
        clearFlipNavPos(navPrev);
      }
      if (navNext) {
        navNext.hidden = true;
        clearFlipNavPos(navNext);
      }
    }

    function syncFlipNav() {
      if (!navPrev || !navNext || flipState.pages.length < 2) {
        hideFlipNav();
        return;
      }
      /* Both arrows visible — cycle A↔B for flajer okretanje */
      navPrev.hidden = false;
      navNext.hidden = false;
      positionFlipNav();
    }

    function showFlipFace(index, done) {
      if (!flipState.pages.length || index < 0 || index >= flipState.pages.length) {
        return;
      }
      flipState.index = index;
      syncFlipNav();
      img.hidden = false;
      pagesEl.hidden = true;
      pdf.hidden = true;
      img.alt =
        (flipState.label || "Dokaz") +
        " — strana " +
        (index + 1);
      function afterLoad() {
        img.removeEventListener("load", afterLoad);
        if (done) {
          done();
        }
        requestAnimationFrame(function () {
          positionFlipNav();
        });
      }
      img.addEventListener("load", afterLoad);
      img.src = flipState.pages[index];
      if (img.complete && img.naturalWidth > 0 && img.getAttribute("src") === flipState.pages[index]) {
        afterLoad();
      }
    }

    /** One face at a time + red strelica arrows (flajer obostran). */
    function loadFlipSides(pageSrcs, label, done, startIndex) {
      clearPages();
      hideFlipNav();
      flipState.pages = pageSrcs.slice();
      flipState.label = label || "";
      var start = startIndex != null ? startIndex : 0;
      if (start < 0 || start >= flipState.pages.length) {
        start = 0;
      }
      showFlipFace(start, done);
    }

    function clearPages() {
      pagesEl.innerHTML = "";
      pagesEl.hidden = true;
      pagesEl.className = "fpi-lightbox__pages";
      pagesEl.style.width = "";
      pagesEl.style.height = "";
      pagerEl.hidden = true;
      pagerEl.innerHTML = "";
      pagerEl.className = "fpi-lightbox__pager";
      fanPageTop = 2;
      hideFlipNav();
      box.classList.remove("is-gomila-fan");
      view.lockPan = false;
    }

    function loadPages(pageSrcs, label, done, sideLabels) {
      clearPages();
      pagesEl.hidden = false;
      pagesEl.className = "fpi-lightbox__pages fpi-lightbox__pages--fan";
      img.hidden = true;
      pdf.hidden = true;
      buildPager(pageSrcs.length, sideLabels);
      var left = pageSrcs.length;
      var metas = [];
      var wraps = [];

      function unifyAndFinish() {
        var maxW = 1;
        var maxH = 1;
        for (var i = 0; i < metas.length; i++) {
          if (!metas[i]) {
            continue;
          }
          maxW = Math.max(maxW, metas[i].w);
          maxH = Math.max(maxH, metas[i].h);
        }
        /* Same page frame size for every sheet in the fan */
        for (var j = 0; j < wraps.length; j++) {
          wraps[j].style.width = maxW + "px";
          wraps[j].style.height = maxH + "px";
        }
        pagesEl.style.width = Math.round(maxW * 1.3) + "px";
        pagesEl.style.height = Math.round(maxH * 1.12) + "px";
        bringLightboxPageFront(wraps[0], 0);
        if (done) {
          done();
        }
      }

      pageSrcs.forEach(function (src, i) {
        var wrap = el("div", "fpi-lightbox__page fpi-lightbox__page--fan");
        wrap.dataset.page = String(i + 1);
        wrap.classList.add(i % 2 === 0 ? "is-fan-a" : "is-fan-b");
        wrap.style.zIndex = String(pageSrcs.length - i);
        var pageImg = document.createElement("img");
        pageImg.alt = (label || "Dokaz") + " — strana " + (i + 1);
        pageImg.decoding = "async";
        pageImg.draggable = false;
        pageImg.addEventListener("load", function () {
          metas[i] = { w: pageImg.naturalWidth, h: pageImg.naturalHeight };
          left -= 1;
          if (left <= 0) {
            unifyAndFinish();
          }
        });
        pageImg.addEventListener("error", function () {
          metas[i] = { w: 800, h: 1100 };
          left -= 1;
          if (left <= 0) {
            unifyAndFinish();
          }
        });
        wrap.addEventListener("pointerdown", function (e) {
          if (e.button != null && e.button !== 0) {
            return;
          }
          var wasFront = wrap.classList.contains("is-front");
          bringLightboxPageFront(wrap, i);
          if (!wasFront) {
            view.moved = true; /* avoid backdrop close on this raise */
          }
        });
        pageImg.src = src;
        wrap.appendChild(pageImg);
        wraps.push(wrap);
        pagesEl.appendChild(wrap);
      });
    }

    /**
     * Gomila pile zoom: lepeza of intro mail + opened kraft envelopes.
     * First click → bring to front; second click on front → onPick(entry).
     * entries: [{ kind:'intro'|'env', id, label, aria, src }, ...]
     */
    function loadGomilaFan(entries, onPick, done) {
      clearPages();
      hideFlipNav();
      img.hidden = true;
      pdf.hidden = true;
      pagesEl.hidden = false;
      pagesEl.className = "fpi-lightbox__pages fpi-lightbox__pages--fan fpi-lightbox__pages--gomila";
      box.classList.add("is-gomila-fan");
      view.lockPan = true;
      var list = (entries || []).slice();
      if (!list.length) {
        if (done) {
          done();
        }
        return;
      }
      var left = list.length;
      var metas = [];
      var wraps = [];

      function syncNumButtons(activeId) {
        var btns = pagerEl.querySelectorAll(".fpi-lightbox__gomila-btn");
        for (var bi = 0; bi < btns.length; bi++) {
          var bid = btns[bi].getAttribute("data-entry-id");
          if (bid === String(activeId)) {
            btns[bi].classList.add("is-active");
          } else {
            btns[bi].classList.remove("is-active");
          }
        }
      }

      function buildNumButtons() {
        pagerEl.hidden = false;
        pagerEl.className = "fpi-lightbox__pager fpi-lightbox__pager--gomila";
        pagerEl.innerHTML = "";
        list.forEach(function (entry) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className =
            "fpi-lightbox__gomila-btn" + (entry.kind === "intro" ? " is-intro" : "");
          btn.setAttribute("data-entry-id", String(entry.id));
          btn.setAttribute(
            "aria-label",
            entry.kind === "intro" ? "Otvori " + entry.aria : "Otvori fazu " + entry.id
          );
          btn.textContent = entry.label;
          btn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            if (typeof onPick === "function") {
              onPick(entry);
            }
          });
          pagerEl.appendChild(btn);
        });
      }

      function unifyAndFinish() {
        var maxW = 1;
        var maxH = 1;
        for (var i = 0; i < metas.length; i++) {
          if (!metas[i]) {
            continue;
          }
          maxW = Math.max(maxW, metas[i].w);
          maxH = Math.max(maxH, metas[i].h);
        }
        /* Larger sheets; arc still shows intro + up to 5 envelopes */
        var capW = list.length >= 6 ? 340 : list.length >= 5 ? 360 : list.length >= 4 ? 400 : list.length >= 3 ? 440 : 480;
        if (maxW > capW) {
          var ratio = capW / maxW;
          maxW = capW;
          maxH = Math.round(maxH * ratio);
        }
        for (var j = 0; j < wraps.length; j++) {
          wraps[j].style.width = maxW + "px";
          /* Intro = short peek strip under the krafts, not a full equal seat */
          if (list[j] && list[j].kind === "intro") {
            wraps[j].style.height = Math.round(maxH * 0.38) + "px";
            wraps[j].style.width = Math.round(maxW * 0.72) + "px";
          } else {
            wraps[j].style.height = maxH + "px";
          }
        }
        /* Tight frame — avoid tall empty black band under kraft bottoms */
        var envCount = 0;
        for (var ec = 0; ec < list.length; ec++) {
          if (list[ec] && list[ec].kind !== "intro") {
            envCount += 1;
          }
        }
        var spread = envCount > 1 ? 1.15 + envCount * 0.08 : 1.05;
        pagesEl.style.width = Math.round(maxW * spread) + "px";
        pagesEl.style.height = Math.round(maxH * 1.25) + "px";
        bringLightboxPageFront(wraps[wraps.length - 1], wraps.length - 1);
        for (var pi = 0; pi < wraps.length; pi++) {
          applyGomilaFanPose(
            wraps[pi],
            pi,
            list.length,
            wraps[pi].classList.contains("is-front")
          );
        }
        buildNumButtons();
        syncNumButtons(list[list.length - 1].id);
        if (done) {
          done();
        }
      }

      /* Keep arc seats for krafts; intro tucks as peek under left of fan */
      function applyGomilaFanPose(wrap, index, total, isFront) {
        var isIntro = wrap.dataset.entryKind === "intro";
        if (isIntro) {
          var peekScale = isFront ? 1.04 : 0.92;
          wrap.style.transform =
            "translate(calc(-50% - 28%), calc(-50% + 6%)) rotate(-14deg) scale(" +
            peekScale +
            ")";
          return;
        }
        /* Env seats ignore intro in arc spacing when present */
        var envTotal = 0;
        var envIndex = 0;
        var seenEnv = 0;
        for (var ti = 0; ti < total; ti++) {
          if (list[ti] && list[ti].kind === "intro") {
            continue;
          }
          if (ti === index) {
            envIndex = seenEnv;
          }
          seenEnv += 1;
        }
        envTotal = seenEnv || 1;
        var mid = (envTotal - 1) / 2;
        /* Near-stack overlap so kraft opaque regions cover join (no black V) */
        var angleStep = envTotal >= 5 ? 3.8 : envTotal >= 3 ? 4 : 3.5;
        var xStep = envTotal >= 5 ? 4.8 : envTotal >= 3 ? 5 : 4.5;
        var angle = (envIndex - mid) * angleStep;
        var x = (envIndex - mid) * xStep;
        var y = Math.abs(envIndex - mid) * 0.4;
        var scale = isFront ? 1.02 : 1;
        wrap.style.transform =
          "translate(calc(-50% + " +
          x +
          "%), calc(-50% + " +
          y +
          "%)) rotate(" +
          angle +
          "deg) scale(" +
          scale +
          ")";
      }

      list.forEach(function (entry, i) {
        var isIntro = entry.kind === "intro";
        var wrap = el(
          "div",
          "fpi-lightbox__page fpi-lightbox__page--fan fpi-lightbox__page--gomila" +
            (isIntro ? " is-intro-mail" : " fpi-koverta")
        );
        wrap.dataset.page = String(i + 1);
        wrap.dataset.entryId = String(entry.id);
        wrap.dataset.entryKind = entry.kind;
        wrap.dataset.fanIndex = String(i);
        wrap.style.zIndex = String(list.length - i);
        applyGomilaFanPose(wrap, i, list.length, false);
        wrap.setAttribute("role", "button");
        wrap.setAttribute("tabindex", "0");
        wrap.setAttribute(
          "aria-label",
          entry.aria + " — klik: podigni, ponovo: otvori"
        );
        var pageImg = document.createElement("img");
        pageImg.alt = entry.aria;
        pageImg.decoding = "async";
        pageImg.draggable = false;
        pageImg.addEventListener("load", function () {
          /* Intro in fan: half-height peek sheet (top half); full mail opens on pick */
          if (isIntro) {
            metas[i] = {
              w: pageImg.naturalWidth,
              h: Math.max(1, Math.round(pageImg.naturalHeight * 0.5))
            };
          } else {
            metas[i] = { w: pageImg.naturalWidth, h: pageImg.naturalHeight };
          }
          left -= 1;
          if (left <= 0) {
            unifyAndFinish();
          }
        });
        pageImg.addEventListener("error", function () {
          metas[i] = { w: isIntro ? 700 : 819, h: isIntro ? 450 : 545 };
          left -= 1;
          if (left <= 0) {
            unifyAndFinish();
          }
        });
        wrap.addEventListener("pointerdown", function (e) {
          if (e.button != null && e.button !== 0) {
            return;
          }
          e.preventDefault();
          e.stopPropagation();
          view.dragging = false;
          var wasFront = wrap.classList.contains("is-front");
          bringLightboxPageFront(wrap, i);
          syncNumButtons(entry.id);
          for (var ri = 0; ri < wraps.length; ri++) {
            applyGomilaFanPose(
              wraps[ri],
              ri,
              list.length,
              wraps[ri].classList.contains("is-front")
            );
          }
          if (!wasFront) {
            /* Bring forward only — consume this click; next click on front opens */
            wrap.dataset.skipPick = "1";
            view.moved = true;
          }
        });
        wrap.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          if (wrap.dataset.skipPick === "1") {
            delete wrap.dataset.skipPick;
            return;
          }
          if (!wrap.classList.contains("is-front")) {
            return;
          }
          if (typeof onPick === "function") {
            onPick(entry);
          }
        });
        pageImg.src = entry.src;
        wrap.appendChild(pageImg);
        if (!isIntro) {
          var numEl = el("span", "fpi-koverta__num", entry.label);
          numEl.setAttribute("aria-hidden", "true");
          wrap.appendChild(numEl);
        }
        wraps.push(wrap);
        pagesEl.appendChild(wrap);
      });
    }

    /** Open at full-document contain fit; minScale tracks fit (can be << 1). */
    function startReadableSize() {
      var vpW = viewport.clientWidth || window.innerWidth;
      var vpH = viewport.clientHeight || window.innerHeight;
      var pad = 24;
      vpW = Math.max(1, vpW - pad);
      vpH = Math.max(1, vpH - pad);
      var size = contentSize();
      if (size.w < 1 || size.h < 1) {
        view.fit = 1;
        view.min = 0.02;
        view.max = 16;
        view.scale = 1;
        view.x = 0;
        view.y = 0;
        applyView();
        return;
      }
      /* Room for gomila number buttons under the fan */
      if (box.classList.contains("is-gomila-fan")) {
        vpH = Math.max(1, vpH - 72);
      }
      var fit = Math.min(vpW / size.w, vpH / size.h);
      if (!isFinite(fit) || fit <= 0) {
        fit = 1;
      }
      /* Gomila: allow a bit of upscale, still keep all 5 visible */
      if (box.classList.contains("is-gomila-fan")) {
        fit = Math.min(fit, 1.35);
      }
      view.fit = fit;
      /* Allow zoom-out below fit; never block contain on open. */
      view.min = Math.max(0.02, fit * 0.2);
      view.max = box.classList.contains("is-gomila-fan") ? fit : Math.max(16, fit * 40);
      view.scale = fit;
      view.x = 0;
      view.y = 0;
      applyView();
    }

    function zoomAt(clientX, clientY, nextScale) {
      nextScale = Math.max(view.min, Math.min(view.max, nextScale));
      if (view.scale < 0.0001) {
        view.scale = nextScale;
        applyView();
        return;
      }
      var rect = viewport.getBoundingClientRect();
      var cx = clientX - rect.left - rect.width / 2;
      var cy = clientY - rect.top - rect.height / 2;
      var ratio = nextScale / view.scale;
      view.x = cx - (cx - view.x) * ratio;
      view.y = cy - (cy - view.y) * ratio;
      view.scale = nextScale;
      applyView();
    }

    function close() {
      box.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      document.body.classList.remove("fpi-lightbox-open");
      pdf.hidden = true;
      pdf.removeAttribute("src");
      img.removeAttribute("src");
      img.hidden = false;
      clearPages();
      resetView();
      if (typeof box._onCloseOnce === "function") {
        var once = box._onCloseOnce;
        box._onCloseOnce = null;
        once();
      }
    }

    box.querySelector(".fpi-lightbox__close").addEventListener("click", function (e) {
      e.stopPropagation();
      close();
    });
    /* Close only via × — no backdrop click, no Esc */

    viewport.addEventListener(
      "wheel",
      function (e) {
        if (!box.classList.contains("is-open")) {
          return;
        }
        /* Gomila envelope fan: no wheel-zoom / drag */
        if (view.lockPan || box.classList.contains("is-gomila-fan")) {
          e.preventDefault();
          return;
        }
        e.preventDefault();
        var factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
        zoomAt(e.clientX, e.clientY, view.scale * factor);
      },
      { passive: false }
    );

    viewport.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button !== 0) {
        return;
      }
      if (view.lockPan || box.classList.contains("is-gomila-fan")) {
        return;
      }
      if (
        e.target &&
        (e.target.classList &&
          (e.target.classList.contains("fpi-lightbox__close") ||
            e.target.classList.contains("fpi-lightbox__page-btn") ||
            e.target.classList.contains("fpi-lightbox__page--gomila")) ||
          (e.target.closest &&
            (e.target.closest(".fpi-lightbox__pager") ||
              e.target.closest(".fpi-lightbox__page--gomila"))))
      ) {
        return;
      }
      view.dragging = true;
      view.moved = false;
      view.pid = e.pointerId;
      view.lastX = e.clientX;
      view.lastY = e.clientY;
      viewport.classList.add("is-panning");
      try {
        viewport.setPointerCapture(e.pointerId);
      } catch (err) { /* ignore */ }
      e.preventDefault();
    });
    viewport.addEventListener("pointermove", function (e) {
      if (view.lockPan || box.classList.contains("is-gomila-fan")) {
        return;
      }
      if (!view.dragging || (view.pid != null && e.pointerId !== view.pid)) {
        return;
      }
      var dx = e.clientX - view.lastX;
      var dy = e.clientY - view.lastY;
      if (Math.abs(dx) + Math.abs(dy) > 3) {
        view.moved = true;
      }
      view.lastX = e.clientX;
      view.lastY = e.clientY;
      view.x += dx;
      view.y += dy;
      applyView();
    });
    function endPan(e) {
      if (view.pid != null && e.pointerId !== view.pid) {
        return;
      }
      view.dragging = false;
      view.pid = null;
      viewport.classList.remove("is-panning");
      try {
        viewport.releasePointerCapture(e.pointerId);
      } catch (err) { /* ignore */ }
    }
    viewport.addEventListener("pointerup", endPan);
    viewport.addEventListener("pointercancel", endPan);

    /* Optional pinch-to-zoom */
    viewport.addEventListener(
      "touchstart",
      function (e) {
        if (e.touches && e.touches.length === 2) {
          var a = e.touches[0];
          var b = e.touches[1];
          view.pinchDist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
          view.dragging = false;
        }
      },
      { passive: true }
    );
    viewport.addEventListener(
      "touchmove",
      function (e) {
        if (!e.touches || e.touches.length !== 2 || view.pinchDist < 1) {
          return;
        }
        e.preventDefault();
        var a = e.touches[0];
        var b = e.touches[1];
        var dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        var midX = (a.clientX + b.clientX) / 2;
        var midY = (a.clientY + b.clientY) / 2;
        zoomAt(midX, midY, view.scale * (dist / view.pinchDist));
        view.pinchDist = dist;
      },
      { passive: false }
    );
    viewport.addEventListener(
      "touchend",
      function () {
        view.pinchDist = 0;
      },
      { passive: true }
    );

    function onFlipNav(delta) {
      if (flipState.pages.length < 2) {
        return;
      }
      var len = flipState.pages.length;
      var next = (flipState.index + delta + len) % len;
      showFlipFace(next, function () {
        if (box._startReadable) {
          box._startReadable();
        }
      });
    }

    if (navPrev) {
      navPrev.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        onFlipNav(-1);
      });
    }
    if (navNext) {
      navNext.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        onFlipNav(1);
      });
    }

    window.addEventListener("resize", function () {
      if (box.classList.contains("is-open")) {
        positionFlipNav();
      }
    });

    box._close = close;
    box._startReadable = startReadableSize;
    box._resetView = resetView;
    box._loadPages = loadPages;
    box._loadFlipSides = loadFlipSides;
    box._loadGomilaFan = loadGomilaFan;
    box._clearPages = clearPages;
    box._goToPage = goToPage;
    return box;
  }

  /**
   * Click left pile → lightbox lepeza (intro mail + opened envelopes).
   * Raise sheet, then pick: intro → re-read mail; env → desk phase.
   */
  function openGomilaPileLightbox(openedIds, onPickPhase, opts) {
    opts = opts || {};
    var includeIntro = !!opts.includeIntro;
    var entries = buildGomilaFanEntries(openedIds, includeIntro);
    if (!entries.length) {
      return;
    }
    var box = ensureLightbox();
    if (box._resetView) {
      box._resetView();
    }
    if (box._clearPages) {
      box._clearPages();
    }
    box._onCloseOnce = null;
    function runFit() {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (box._startReadable) {
            box._startReadable();
          }
        });
      });
    }
    box.classList.add("is-open");
    box.setAttribute("aria-hidden", "false");
    document.body.classList.add("fpi-lightbox-open");
    box._loadGomilaFan(
      entries,
      function (entry) {
        if (box._close) {
          box._close();
        }
        if (!entry) {
          return;
        }
        if (entry.kind === "intro") {
          openIntroMailLightbox(opts.paint);
          return;
        }
        if (typeof onPickPhase === "function") {
          onPickPhase(entry.id);
        }
      },
      runFit
    );
  }

  function openLightbox(item, onCloseOnce) {
    var box = ensureLightbox();
    var img = box.querySelector(".fpi-lightbox__img");
    var pdf = box.querySelector(".fpi-lightbox__pdf");
    if (box._resetView) {
      box._resetView();
    }
    if (box._clearPages) {
      box._clearPages();
    }
    box._onCloseOnce = typeof onCloseOnce === "function" ? onCloseOnce : null;
    function runFit() {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (box._startReadable) {
            box._startReadable();
          }
        });
      });
    }
    box.classList.add("is-open");
    box.setAttribute("aria-hidden", "false");
    document.body.classList.add("fpi-lightbox-open");

    if (isMultipage(item) && item.lightboxFlip && box._loadFlipSides) {
      pdf.hidden = true;
      pdf.removeAttribute("src");
      var startPage = item._flipStart != null ? item._flipStart : 0;
      item._flipStart = 0;
      box._loadFlipSides(item.pages, item.label, runFit, startPage);
      return;
    }

    if (isMultipage(item) && box._loadPages) {
      pdf.hidden = true;
      pdf.removeAttribute("src");
      img.hidden = true;
      img.removeAttribute("src");
      box._loadPages(item.pages, item.label, runFit, item.sideLabels);
      return;
    }

    if (isPdf(item.src)) {
      img.hidden = true;
      img.removeAttribute("src");
      pdf.hidden = false;
      pdf.src = item.src;
      runFit();
    } else {
      pdf.hidden = true;
      pdf.removeAttribute("src");
      img.hidden = false;
      img.alt = item.label || "Dokaz";
      function afterLoad() {
        img.removeEventListener("load", afterLoad);
        runFit();
      }
      img.addEventListener("load", afterLoad);
      img.src = item.src;
      if (img.complete && img.naturalWidth > 0) {
        afterLoad();
      }
    }
  }

  function mountDesk(root) {
    if (!root) {
      return;
    }

    /* Clear any leftover toast from older builds */
    setMailboxMsg("");

    var state = {
      viewId: 0,
      openZoomId: 0
    };

    var urlView = queryView();
    if (urlView >= 1 && isUnlocked(urlView)) {
      if (canShowEvidence(urlView)) {
        state.viewId = urlView;
        setDeskView(urlView);
      } else if (urlView === getCurrentEnvelopeId()) {
        /* Sealed arrival — open zoom, don't spread evidence yet */
        state.openZoomId = urlView;
        state.viewId = 0;
        setDeskView(0);
      } else {
        state.viewId = 0;
        setDeskView(0);
      }
    } else {
      state.viewId = getDeskView();
      if (state.viewId && !canShowEvidence(state.viewId)) {
        state.viewId = 0;
        setDeskView(0);
      }
    }

    function makeDocButton(item, kind, index, total, scene, envId) {
      var btn = el("button", "fpi-doc fpi-doc--" + kind);
      btn.type = "button";
      btn.title =
        (item.label || "") +
        " — prevuci: pomeri · ćoškovi: veličina · tačka gore: rotacija · točkić: skala";
      btn.setAttribute(
        "aria-label",
        (kind === "pano" ? "Pano: " : kind === "poster" ? "Sto (poster): " : "Sto: ") + item.label
      );
      var saved = applySavedPosition(btn, envId, item);
      /* Locked layouts: never re-autoplace over a saved pose */
      if (saved && isLayoutLocked(envId)) {
        btn.dataset.posSaved = "1";
      }

      if (kind === "poster") {
        var rolledThumb = deskThumbSrc(item);
        btn.className += " fpi-doc--poster-under fpi-doc--poster-rolled";
        /* Desk = rolled prop; click opens full flat image (item.src). */
        btn.style.backgroundImage = 'url("' + rolledThumb + '")';
        btn.style.backgroundSize = "contain";
        btn.style.backgroundRepeat = "no-repeat";
        btn.style.backgroundPosition = "center center";
        btn.style.visibility = saved ? "visible" : "hidden";
        if (!saved) {
          btn.dataset.poseAwaitingImg = "1";
        }
        var posterImg = document.createElement("img");
        posterImg.alt = item.label || "Dokaz (smotano)";
        posterImg.draggable = false;
        posterImg.addEventListener("error", function () {
          if (btn.parentNode) {
            btn.parentNode.removeChild(btn);
          }
        });
        bindDocImageLoad(posterImg, function () {
          finishDocImagePose(btn, envId, item, function () {
            placeDeskPoster(
              btn,
              scene,
              posterImg.naturalWidth,
              posterImg.naturalHeight,
              rolledThumb
            );
          });
        });
        posterImg.src = rolledThumb;
        btn.appendChild(posterImg);
      } else if (kind === "desk" || (isPdf(item.src) && !isMultipage(item))) {
        if (isPdf(item.src) && !isMultipage(item)) {
          if (!saved) {
            placeDeskDoc(btn, index, total);
          }
          btn.className += " is-pdf";
          btn.appendChild(el("span", "fpi-doc__pdf", "PDF"));
          btn.appendChild(el("span", "fpi-doc__pdf-name", item.label));
        } else if (isMultipage(item) && item.lightboxFlip) {
          /* Obostran flajer: sto mock + crvena strelica → okreni / lightbox druga strana */
          btn.className += " fpi-doc--desk-sheet fpi-doc--paper-" + (item.paper || "a5");
          btn.style.visibility = saved ? "visible" : "hidden";
          if (!saved) {
            btn.dataset.poseAwaitingImg = "1";
          }
          var flipDeskImg = document.createElement("img");
          flipDeskImg.alt = item.label || "";
          flipDeskImg.draggable = false;
          flipDeskImg.addEventListener("error", function () {
            if (btn.parentNode) {
              btn.parentNode.removeChild(btn);
            }
          });
          bindDocImageLoad(flipDeskImg, function () {
            finishDocImagePose(btn, envId, item, function () {
              placeDeskDoc(
                btn,
                index,
                total,
                flipDeskImg.naturalWidth,
                flipDeskImg.naturalHeight,
                true
              );
            });
          });
          flipDeskImg.src = item.deskSrc || item.pages[0];
          btn.appendChild(flipDeskImg);
          /* Strelica samo u lightboxu — ne na stolu */
        } else if (isMultipage(item)) {
          /* Lepeza/fan on desk; click sheet → front; open → multipage lightbox */
          btn.className +=
            " fpi-doc--desk-sheet fpi-doc--desk-stack fpi-doc--desk-fan fpi-doc--paper-" +
            (item.paper || "a4");
          btn.style.visibility = saved ? "visible" : "hidden";
          if (!saved) {
            btn.dataset.poseAwaitingImg = "1";
          }
          var fan = el("span", "fpi-doc__fan");
          var fanTop = item.pages.length;
          function bringFanSheetFront(sheet) {
            fanTop += 1;
            sheet.style.zIndex = String(fanTop);
            var all = fan.querySelectorAll(".fpi-doc__fan-sheet");
            for (var si = 0; si < all.length; si++) {
              all[si].classList.toggle("is-front", all[si] === sheet);
            }
          }
          item.pages.forEach(function (pageSrc, pageIndex) {
            var sheet = document.createElement("img");
            sheet.className =
              "fpi-doc__fan-sheet fpi-doc__fan-sheet--" + (pageIndex === 0 ? "a" : "b");
            sheet.alt = pageIndex === 0 ? item.label || "" : "";
            sheet.draggable = false;
            sheet.style.zIndex = String(item.pages.length - pageIndex);
            if (pageIndex === 0) {
              sheet.classList.add("is-front");
            }
            sheet.addEventListener("pointerdown", function (e) {
              if (isLayoutLocked(envId)) {
                return;
              }
              if (e.button != null && e.button !== 0) {
                return;
              }
              var front = fan.querySelector(".fpi-doc__fan-sheet.is-front");
              if (front !== sheet) {
                bringFanSheetFront(sheet);
                btn.dataset.skipClick = "1";
              }
            });
            if (pageIndex === 0) {
              sheet.addEventListener("error", function () {
                if (btn.parentNode) {
                  btn.parentNode.removeChild(btn);
                }
              });
              bindDocImageLoad(sheet, function () {
                finishDocImagePose(btn, envId, item, function () {
                  placeDeskDoc(
                    btn,
                    index,
                    total,
                    sheet.naturalWidth,
                    sheet.naturalHeight,
                    true
                  );
                });
              });
            }
            sheet.src = pageSrc;
            fan.appendChild(sheet);
          });
          btn.appendChild(fan);
        } else {
          /* Desk image sheet (same file for thumb + lightbox) */
          btn.className += " fpi-doc--desk-sheet fpi-doc--paper-" + (item.paper || "a4");
          btn.style.visibility = saved ? "visible" : "hidden";
          if (!saved) {
            btn.dataset.poseAwaitingImg = "1";
          }
          var deskImg = document.createElement("img");
          deskImg.alt = item.label || "";
          deskImg.draggable = false;
          deskImg.addEventListener("error", function () {
            if (btn.parentNode) {
              btn.parentNode.removeChild(btn);
            }
          });
          bindDocImageLoad(deskImg, function () {
            finishDocImagePose(btn, envId, item, function () {
              placeDeskDoc(
                btn,
                index,
                total,
                deskImg.naturalWidth,
                deskImg.naturalHeight,
                true
              );
            });
          });
          deskImg.src = item.src;
          btn.appendChild(deskImg);
        }
      } else if (isMultipage(item)) {
        /* Corkboard dual-sided (flajer): show face A, flip → druga strana */
        var paperM = paperSizeForItem(item);
        var face = 0;
        btn.className += " fpi-doc--paper-" + paperM + " fpi-doc--flip";
        btn.dataset.paper = paperM;
        btn.dataset.posKey = itemPosKey(item);
        btn.style.visibility = saved ? "visible" : "hidden";
        if (!saved) {
          btn.dataset.poseAwaitingImg = "1";
        }
        var thumbM = document.createElement("img");
        thumbM.alt = item.label || "";
        thumbM.draggable = false;
        thumbM.addEventListener("error", function () {
          if (btn.parentNode) {
            btn.parentNode.removeChild(btn);
          }
        });
        bindDocImageLoad(thumbM, function () {
          finishDocImagePose(btn, envId, item, function () {
            var ar = thumbM.naturalWidth / Math.max(1, thumbM.naturalHeight);
            placePanoPin(btn, index, total, ar, paperM);
          });
        });
        thumbM.src = item.pages[0];
        btn.appendChild(thumbM);
        var panoFlip = el(
          "button",
          "fpi-doc__flip",
          (item.sideLabels && item.sideLabels[1]) || "Druga strana"
        );
        panoFlip.type = "button";
        panoFlip.setAttribute("aria-label", "Prikaži drugu stranu flajera");
        panoFlip.addEventListener("pointerdown", function (e) {
          e.preventDefault();
          e.stopPropagation();
        });
        panoFlip.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          btn.dataset.skipClick = "1";
          face = face === 0 ? 1 : 0;
          thumbM.src = item.pages[face];
          var nextLabel =
            item.sideLabels && item.sideLabels[face === 0 ? 1 : 0]
              ? item.sideLabels[face === 0 ? 1 : 0]
              : face === 0
                ? "Druga strana"
                : "Spolja";
          panoFlip.textContent = nextLabel;
        });
        btn.appendChild(panoFlip);
      } else {
        var paper = paperSizeForItem(item);
        btn.className += " fpi-doc--paper-" + paper;
        btn.dataset.paper = paper;
        btn.dataset.posKey = itemPosKey(item);
        btn.style.visibility = saved ? "visible" : "hidden";
        if (!saved) {
          btn.dataset.poseAwaitingImg = "1";
        }
        var thumb = document.createElement("img");
        thumb.alt = item.label || "";
        thumb.draggable = false;
        thumb.addEventListener("error", function () {
          if (btn.parentNode) {
            btn.parentNode.removeChild(btn);
          }
        });
        bindDocImageLoad(thumb, function () {
          finishDocImagePose(btn, envId, item, function () {
            var ar = thumb.naturalWidth / Math.max(1, thumb.naturalHeight);
            if (!(item.underSrc && placeUnderPanoAnchor(btn, scene, envId, item, ar, paper))) {
              placePanoPin(btn, index, total, ar, paper);
            }
          });
          /* Only default polaroid ratio when pose was not restored from storage */
          if (paper === "polaroid" && btn.dataset.posSaved !== "1") {
            btn.style.aspectRatio = "89 / 108";
          }
        });
        thumb.src = item.src;
        btn.appendChild(thumb);
      }
      enableDocDrag(btn, scene, envId, item);
      seedLockedPoseIfNeeded(envId, item, btn);
      return btn;
    }

    function paint() {
      root.innerHTML = "";
      root.className = "fpi-desk-root";

      /* Re-sync desk view from storage (solve clear / fan pick update LS) */
      state.viewId = getDeskView();
      if (state.viewId && !canShowEvidence(state.viewId)) {
        state.viewId = 0;
        setDeskView(0);
      }

      var scene = el("div", "fpi-desk-scene");
      scene.style.backgroundImage = 'url("../img/fpi-desk-background.jpg")';

      /*
       * Case finished: ONLY Bali postcard on desk (no Kraj yet).
       * Kraj + Igraj ispočetka only AFTER first flip to couple — and never
       * while postcard zoom is open (zoom owns that UI on the back face).
       */
      if (isCaseDone()) {
        state.openZoomId = 0;
        setDeskView(0);
        state.viewId = 0;
        mountEndPostcard(scene, function () {
          state.viewId = 0;
          state.openZoomId = 0;
          paint();
        });
        root.appendChild(scene);
        var zoomOpen = !!document.getElementById("fpi-postcard-zoom");
        if (hasPostcardFlipped() && !zoomOpen) {
          mountEndCaseBar(root, function () {
            state.viewId = 0;
            state.openZoomId = 0;
            paint();
          });
        }
        return;
      }

      scene.addEventListener("pointerdown", function (e) {
        if (e.target === scene || (e.target && e.target.classList && e.target.classList.contains("fpi-docs-layer"))) {
          clearDocSelection(scene);
        }
      });

      var currentId = getCurrentEnvelopeId();
      ensureLayoutLocks();
      var hot = getHotspotLayout();
      persistHotspotLayout(hot);

      /* Left gomila — stacked pile (0–5); click → lightbox lepeza (raise → pick phase) */
      var openedIds = getOpenedEnvelopeIds();
      var gomila = el("div", "fpi-hot fpi-hot--gomila is-layout-locked");
      gomila.setAttribute("aria-label", "Gomila");
      applyHotspotBox(gomila, hot.gomila);

      var pile = el(
        "div",
        "fpi-gomila-pile" + (openedIds.length || hasIntroMailRead() ? " has-mail" : "")
      );
      var introRead = hasIntroMailRead();
      /* Empty pile: no visible status label (cards appear once intro/koverte exist) */
      if (introRead || openedIds.length) {
        var pileBtn = el("button", "fpi-gomila-pile__hit");
        pileBtn.type = "button";
        pileBtn.setAttribute(
          "aria-label",
          introRead && openedIds.length
            ? "Izaberi poruku ili kovertu"
            : introRead
              ? "Otvori poruku od Alekseja"
              : "Izaberi kovertu"
        );
        pileBtn.title = introRead ? "Poruka / koverte" : "Izaberi kovertu";
        /* Stack: intro at bottom (when read), then envelopes; open phase on top */
        var pileSlots = [];
        if (introRead) {
          pileSlots.push({ kind: "intro", id: "intro" });
        }
        var pileOrder = openedIds.slice().sort(function (a, b) {
          return Number(a) - Number(b);
        });
        var openPhase =
          state.viewId && pileOrder.indexOf(state.viewId) >= 0
            ? state.viewId
            : pileOrder.length
              ? pileOrder[pileOrder.length - 1]
              : null;
        pileOrder
          .filter(function (oid) {
            return oid !== openPhase;
          })
          .forEach(function (oid) {
            pileSlots.push({ kind: "env", id: oid });
          });
        if (openPhase != null) {
          pileSlots.push({ kind: "env", id: openPhase });
        }
        /* Deterministic wobble per slot — not a neat vertical stack */
        var pileMess = [
          { x: -10, y: -2, r: -7 },
          { x: 14, y: -9, r: 5 },
          { x: -6, y: -16, r: -3.5 },
          { x: 11, y: -22, r: 8 },
          { x: 2, y: -28, r: -1.5 },
          { x: -8, y: -34, r: 4 }
        ];
        pileSlots.forEach(function (slot, oi) {
          var isTop = oi === pileSlots.length - 1;
          var mess = pileMess[oi] || {
            x: (oi % 2 ? 1 : -1) * (8 + oi * 2),
            y: -oi * 7,
            r: (oi % 2 ? 1 : -1) * (4 + oi)
          };
          var mini = el(
            "span",
            "fpi-gomila-pile__card" +
              (slot.kind === "intro" ? " is-intro-mail" : " fpi-koverta") +
              (isTop ? " is-top is-active" : "")
          );
          mini.style.setProperty("--pile-i", String(oi));
          mini.style.setProperty("--pile-x", mess.x + "px");
          mini.style.setProperty("--pile-y", mess.y + "px");
          mini.style.setProperty("--pile-r", mess.r + "deg");
          var miniImg = document.createElement("img");
          miniImg.src =
            slot.kind === "intro" ? INTRO_MAIL_SRC : "../img/fpi-koverta-faza.png";
          miniImg.alt = "";
          miniImg.draggable = false;
          mini.appendChild(miniImg);
          if (isTop && slot.kind === "env") {
            var miniNum = el("span", "fpi-koverta__num", String(slot.id));
            miniNum.setAttribute("aria-hidden", "true");
            mini.appendChild(miniNum);
          }
          pileBtn.appendChild(mini);
        });
        pileBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          openGomilaPileLightbox(
            openedIds,
            function (envId) {
              state.viewId = envId;
              setDeskView(envId);
              state.openZoomId = 0;
              paint();
            },
            { includeIntro: introRead, paint: paint }
          );
        });
        pile.appendChild(pileBtn);
      }
      gomila.appendChild(pile);
      scene.appendChild(gomila);

      /* Distributed documents — only after open (envelope on gomila) */
      var docsLayer = el("div", "fpi-docs-layer");
      if (state.viewId && canShowEvidence(state.viewId)) {
        var env = findEnvelope(state.viewId);
        var parts = distributeItems(env.items);
        var envId = state.viewId;
        if (parts.poster) {
          docsLayer.appendChild(makeDocButton(parts.poster, "poster", 0, 1, scene, envId));
        }
        parts.desk.forEach(function (item, i) {
          docsLayer.appendChild(makeDocButton(item, "desk", i, parts.desk.length, scene, envId));
        });
        var panoSorted = parts.pano.slice().sort(function (a, b) {
          var order = { a4: 0, a5: 1, a6: 2, polaroid: 3, a3: 4 };
          return (order[paperSizeForItem(a)] || 9) - (order[paperSizeForItem(b)] || 9);
        });
        panoSorted.forEach(function (item, i) {
          docsLayer.appendChild(makeDocButton(item, "pano", i, panoSorted.length, scene, envId));
        });
      }
      scene.appendChild(docsLayer);
      mountCorkPins(scene, docsLayer, state.viewId || 0);

      /* Before read: intro alone on desk. After read: already tucked under left pile. */
      if (!introRead) {
        mountIntroMail(scene, paint, false);
      }

      /* Permanent desk okvir (always on) — flip front/back; separate from Prijatelji */
      mountDeskOkvir(scene, paint);

      /* Upper-right Prijatelji spil — only after first koverta opened */
      if (canShowPrijateljiDeck()) {
        mountPrijateljiDeck(scene, paint);
      }

      /* Dolazna koverta — mail paper only in open-zoom after sealed click */
      mountArrivalEnvelope(scene, paint, currentId, function (id) {
        state.openZoomId = id;
        paint();
      });

      root.appendChild(scene);
      /* Player UI: no Otključaj / Zaključaj toolbar (baked poses stay locked). */

      /* Zoom: kraft behind, COPY mail paper in front, Nastavi → dokazi */
      if (state.openZoomId) {
        var zoomEnv = findEnvelope(state.openZoomId);
        var zoomPhase = String(state.openZoomId);
        var zoom = el("div", "fpi-open-zoom");
        zoom.id = "fpi-open-zoom";
        zoom.setAttribute("role", "dialog");
        zoom.setAttribute("aria-modal", "true");
        zoom.setAttribute("aria-label", "Otvaranje koverte — faza " + zoomPhase);

        var zoomClose = el("button", "fpi-open-zoom__close", "×");
        zoomClose.type = "button";
        zoomClose.setAttribute("aria-label", "Zatvori");
        zoomClose.addEventListener("click", function (e) {
          e.stopPropagation();
          state.openZoomId = 0;
          paint();
        });
        zoom.appendChild(zoomClose);

        /* Viewport + canvas: wheel/drag/pinch zoom like evidence lightbox */
        var viewport = el("div", "fpi-open-zoom__viewport");
        var canvas = el("div", "fpi-open-zoom__canvas");
        var stage = el("div", "fpi-open-zoom__stage");
        var envWrap = el("div", "fpi-open-zoom__envelope fpi-koverta");
        var envImg = document.createElement("img");
        envImg.src = "../img/fpi-koverta-faza.png";
        envImg.alt = "";
        envImg.draggable = false;
        envWrap.appendChild(envImg);
        var envNum = el("span", "fpi-koverta__num", zoomPhase);
        envNum.setAttribute("aria-hidden", "true");
        envWrap.appendChild(envNum);
        stage.appendChild(envWrap);

        var mailWrap = el("div", "fpi-open-zoom__mail fpi-open-zoom__mail--blank");
        mailWrap.setAttribute("data-phase", zoomPhase);
        mailWrap.appendChild(buildPhaseMailPaper(zoomEnv, state.openZoomId));
        stage.appendChild(mailWrap);
        canvas.appendChild(stage);
        viewport.appendChild(canvas);
        zoom.appendChild(viewport);
        attachOpenZoomPanZoom(viewport, canvas);

        if (zoomEnv.question) {
          var meta = el("div", "fpi-open-zoom__meta");
          meta.appendChild(
            el("p", "fpi-open-zoom__q", phaseObjectiveTitle(zoomEnv, state.openZoomId))
          );
          meta.appendChild(el("p", "fpi-open-zoom__q", zoomEnv.question));
          zoom.appendChild(meta);
        }

        var actions = el("div", "fpi-open-zoom__actions");
        var nastavi = el("button", "fpi-open-zoom__nastavi", "Nastavi sa slučajem");
        nastavi.type = "button";
        nastavi.addEventListener("click", function (e) {
          e.stopPropagation();
          var openedId = state.openZoomId;
          openEnvelope(openedId);
          state.openZoomId = 0;
          state.gomilaFan = false;
          state.viewId = openedId;
          setDeskView(openedId);
          paint();
        });
        actions.appendChild(nastavi);
        zoom.appendChild(actions);
        root.appendChild(zoom);
      }
    }

    paint();
  }

  /* Legacy hub/viewer kept for any leftover markup; desk is primary. */
  function mountHub(root) {
    if (!root) {
      return;
    }
    root.innerHTML = "";
    var note = el("p", "fpi-hub__status", "Hub je zamenjen radnim stolom.");
    root.appendChild(note);
    var a = el("a", "fpi-envelope__btn", "Otvori radni sto");
    a.href = HUB;
    root.appendChild(a);
  }

  function mountViewer(root) {
    if (!root) {
      return;
    }
    var id = (function () {
      var q = /[?&]faza=(\d+)/.exec(location.search || "");
      return q ? parseInt(q[1], 10) : 1;
    })();
    root.innerHTML = "";
    var a = el("a", "fpi-envelope__btn", "Otvori na radnom stolu");
    a.href = HUB + "?view=" + id;
    root.appendChild(a);
  }

  function boot() {
    mountDesk(document.getElementById("fpi-desk-root"));
    mountHub(document.getElementById("fpi-envelope-hub"));
    mountViewer(document.getElementById("fpi-envelope-viewer"));
  }

  global.fpi477Envelopes = ENVELOPES;
  global.fpi477Prijatelji = PRIJATELJI;
  global.fpi477GetMaxUnlocked = getMaxUnlocked;
  global.fpi477OpenEnvelope = openEnvelope;
  global.fpi477CompleteEnvelope = completeEnvelope;
  global.fpi477IsOnGomila = isOnGomila;
  global.fpi477GetCurrentEnvelopeId = getCurrentEnvelopeId;
  global.fpi477GetSolvePhaseId = getSolvePhaseId;
  global.fpi477IsLayoutLocked = isLayoutLocked;
  global.fpi477SetLayoutLocked = setLayoutLocked;
  global.fpi477SetPropLayoutsLocked = setPropLayoutsLocked;
  global.fpi477SetAllLayoutsLocked = setAllLayoutsLocked;
  global.fpi477BakePropLayoutsFromDom = bakePropLayoutsFromDom;
  global.fpi477BakeAllLayoutsFromDom = bakeAllLayoutsFromDom;
  global.fpi477GetBakedPropOverrides = readBakedPropOverrides;
  global.fpi477DefaultDocPoses = DEFAULT_DOC_POSES;
  global.fpi477DefaultPinPoses = DEFAULT_PIN_POSES;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
