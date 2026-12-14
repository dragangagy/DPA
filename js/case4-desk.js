/**
 * DENZ-121 Nestali profesor — flat desk (all evidence at once, no envelopes).
 * Click-to-front z-order; layout always locked for players.
 */
(function (global) {
  var STORAGE_POS = "denz121-flat-positions";
  var STORAGE_BAKED = "denz121-flat-baked";
  var STORAGE_LOCK = "denz121-flat-layout-lock";
  var STORAGE_Z = "denz121-flat-ztop";
  var STORAGE_SOLVE = "denz121-flat-solve";
  var STORAGE_DONE = "denz121-case-done";
  /* One-shot wipe of LS poses after lb46 fill mangling — defaults unchanged. */
  var STORAGE_POSE_REV = "denz121-flat-pose-rev";
  var POSE_REV = "lb228";
  var STORAGE_ODNOSA = "denz121-odnosa-placed";
  var STORAGE_ODNOSA_POSES = "denz121-odnosa-poses";
  var STORAGE_ODNOSA_BAKED = "denz121-odnosa-baked";
  var STORAGE_ODNOSA_EDIT_REV = "denz121-odnosa-edit-rev";
  var STORAGE_ODNOSA_DONE = "denz121-odnosa-done";
  var STORAGE_KUTIJA_OPEN = "denz121-kutija-open";
  var STORAGE_SOLJA_ON_FLEKA = "denz121-solja-on-fleka";
  /* Zaključaj copies current solja → solja-fleka snap (author second pose). */
  var STORAGE_SOLJA_FLEKA = "denz121-solja-fleka-pose";
  /* After Nikola izjava last page → USB print → lična karta on desk */
  var STORAGE_LICNA_ON_DESK = "denz121-licna-on-desk";
  var STORAGE_NIKOLA_USB_DONE = "denz121-nikola-usb-done";
  var STORAGE_USB_ON_DESK = "denz121-usb-on-desk";
  /* Desk-side checklist marks (mapa / telefon opened). */
  var STORAGE_FOUND = "denz121-found-marks";
  /* Accrued reading ms: { izjave, obdukcija } — pauses when overlays close / tab hidden. */
  var STORAGE_READ_TIME = "denz121-read-time-ms";
  var READ_IZJAVE_MS = 20 * 60 * 1000;
  var READ_OBDUKCIJA_MS = 5 * 60 * 1000;
  /* Total visible play time on desk (pauses when tab hidden). */
  var STORAGE_PLAY_MS = "denz121-play-time-ms";
  var PLAY_TARGET_MS = 60 * 60 * 1000;
  /* Per-doc open counts (zoom / lepeza / lightbox / NoteAlarm / odnosa puzzle). */
  var STORAGE_DOC_VIEWS = "denz121-doc-view-counts";
  var DOC_VIEW_MIN = 1;
  /* NoteAlarm diary DOC unlocks (DOC1M / DOC2M / DOC3M) */
  var STORAGE_NOTEALARM = "denz121-notealarm-docs";
  var STORAGE_NOTEALARM_PIN = "denz121-notealarm-pin";
  var NOTEALARM_PIN = "23031970";
  /* Correct killer name for accuse click (Caner İnci → Luka Savić). Not a win flag. */
  var STORAGE_KILLER_OK = "denz121-killer-ok"; /* legacy clear only */
  var KILLER_NAME = "Luka Savić";
  var KILLER_ID = 9;
  /* Full Caner İnci confession, cast-localized (Aslı→Ana, Eray→Nikola, Professor→Dejan). */
  var PRIZNANJE_TEXT =
    "U redu, priznajem… ubio sam ga. Ali pre nego što me osudite, molim vas da prvo saslušate šta imam da kažem.\n\n" +
    "Ana i ja smo se upoznali pre tri godine u bolnici, ali nisam vam ispričao ostatak. Anin lekar ju je poslao na rendgen da proveri da bol nije psihološkog porekla. Ispalo je da jeste — imala je OKP. Počela je lekove i tada smo se sprijateljili. Viđali smo se češće i postali smo ljubavnici. Nekoliko meseci kasnije Ana je počela da radi sa profesorom Dejanom. Isprva je sve bilo u redu, bili smo srećni. Onda sam prošle godine saznao da imam rak… tačnije rak prostate. Hvala bogu, uspeli su da ga izleče jer je bio u prvoj fazi i skoro nestao — ali rak je onda stigao do pluća. To se, kako izgleda, mnogima dešava… Plakao sam kod kuće, sklupčan s Anom u krevetu, i ona mi je rekla nešto što mi je dalo nadu. Rekla je za Dejanov rad u piramidama i kako je videla njegove beleške o mogućem leku za rak. Rekla je i da će ove godine poneti ćelije raka sa sobom i eksperimentisati. Ako uspe, mogu opet da ozdravim. Te reči su mi dale nadu koju ne umem da opišem. Pitam: „U redu, šta radimo?“ Ana je rekla da je Dejan tajnovit, ali da ne bi pustio čoveka da umre — i da, čak i ako je teško pričati sa Dejanom, Nikola možda nešto zna. Rekla je: „Pokušaću da saznam nešto od njega.“ Tako je sve počelo.\n\n" +
    "Nisam hteo da Ana prilazi Nikoli, ali je mislila da je to najbolji način, pa je glumila da je zainteresovana za njega da bi dobila odgovore. Pitala je za Dejanov rad, a on je uvek tvrdio da ne zna ništa. Posle te beznadežne igre otišla je Dejanu kući i ispričala mu sve o meni, objasnila situaciju i rekla da je nenamerno videla beleške o ćelijama raka — bukvalno ga je molila za lek. Dejan je, jedva, rekao da ako u Egiptu dobije pozitivan odgovor na tim ćelijama, onda će te metode probati na meni. Čak joj je dao reč. Dotrčala je pravo kod mene i sve mi rekla. Poludeo sam od sreće kad sam čuo da mogu biti spašen. Uzimao sam tablete da usporim širenje i čekao lek. Posle vremena koje mi je izgledalo kao večnost, došao je Dejanov put u Egipat. Ana ga je opet molila da ide sa njim — zna za rad, može da pomogne. Nekako je pristao. Posle sam saznao da ide i Nikola. Isprva sam ljubomorio što Ana prilazi Nikoli, ali sam se usredsredio na ozdravljenje. Hteo sam samo da mi bude bolje; nije me bilo briga za Anu. Mogla je da ide sa drugim muškarcima dok god ozdravljam. Nisam toliko sebičan, ali znao sam da je Ana stvarno pala na tog tipa — iako Nikola nije znao ništa, i dalje se viđala sa njim… Žene su takve: kad vide jačeg muškarca, ostave te kao da ništa ne značiš. Je li me briga? Nimalo. Hteo sam samo lek. Na kraju su otišli u Egipat, a ja sam nestrpljivo čekao kod kuće i dopisivao se s Anom, čekajući čudo. Jedne noći rekla mi je da je otišla u Dejanovu sobu i rekla mu da je zavarava — jer je već našao lek i krije ga od nje. Dejan je rekao da bez provere rezultata u laboratoriji ne može ništa pouzdano da kaže. Prvo patent, pa tek onda lek meni. Ana se naljutila zbog patenta — to traje godinama. Ukratko, izbačena je iz sobe. Mislim da je Ana zapravo glupa: sačekaj dok dobiješ lek, pa tek onda psuj. Napila se, zvala me i pisala da je sa mnom samo iz sažaljenja. Pričala je o naklonosti prema Nikoli — već sam znao. Još nisam bio gotov sa njom, pa toga dana nisam uzvratio. Kad su se vratili s puta, izvinila se. Nisam joj oprostio; samo sam čekao te „magične“ pilule. Lažno sam je zagrlio i kao da je sve u redu. Prvo smo otišli u kafić blizu njenog posla. Posle ćaskanja rekoh da moram kući da odmorim. Ponudila je da mi da pilule iz kancelarije. Pošto Nikola nije bio u uredu, lako sam ušao, pa sam pristao. Dok smo se penjali stepenicama do njene sobe, uhvatio me napad kašlja i iskašljao sam krv na salvetu. Bila je neka žena koja je čistila; gledala je mene i krvavu salvetu. Ana me je brzo uvukla u kancelariju i pitala šta je to. Rekao sam: šta misliš? Misliš li da rak ikad prestaje da se širi? Očigledno mi je gore. Ili ću umreti, ili da se molim da hemoterapija uspe. Rekla mi je da prestanem tako da pričam; uzeo sam pilule i otišao kući. Posle je Ana pisala Dejanu — isti odgovor, priča o patentu. Kao poslednje sredstvo, saznao sam njegovu adresu i koji dan se vraća. Planirao sam razgovor lice u lice.\n\n" +
    "Znam da sam poneo „pomoć“ — špric i anestetike. Nisam imao šta da izgubim. Ili će mi pomoći, ili ću znati kako da nađem lek…\n\n" +
    "Otišao sam na tu adresu, zazvonio. Kad me je video ujutru, bio je pomalo iznenađen. Verovatno je tek stigao kući. Poznavali smo se sa medicinske konferencije, a Ana mu je već pričala o meni. U tom pogledu, pored iznenađenja, bilo je i sažaljenja… a to mrzim. Rekao sam da želim da pričam; pozvao me unutra, ali je ponovio što je već rekao Ani: ne može da me izleči dok ne dobije patent, jer bi inače svi saznali tajnu i pretekli ga sa lekom. Kad je rekao da patent traje najmanje šest meseci, planuo sam. Nisam imao šest meseci, a sa rakom na dva mesta stvari ne izgledaju dobro. Sve je eskaliralo — pokušavao sam da mu objasnim očekivano trajanje života, a on nije slušao; brinulo ga je samo bogatstvo i slava, taj gad… Kad mi je okrenuo leđa, zabio sam mu u ruku špric sa sedativom. Onda sam ga udario u glavu; pre nego što je stigao da se pribere, lek je preuzeo telo i pao je. Ostalo je da pretresem celu kuću. Počeo sam od male kancelarije. Uzeo sam rukavice — nisam hteo da umrem, ali nisam hteo ni da me uhvate. Obrisao sam alkoholom sve što sam dotakao. Pretresao sam kancelariju od vrha do dna; našao sam zaključanu kutiju o kojoj mi je Ana pričala. Mogao sam samo da uzmem laptop i pobegnem, ali bez sadržaja te kutije — verovatno lozinke — ne bih dobio ništa. Onda sam čuo zvuk iz sobe gde je Dejan ležao onesvešćen. Kad sam otišao da proverim, video sam ga sa nožem u ruci kako ide ka meni. Očigledno nisam dao dovoljnu dozu. Panika, ali shvatio sam da ja nisam pod sedativom — on jeste. Gurnuo sam ga pre nego što me je ubo. Uhvatio sam stolicu i uspeo da mu kontrolšem ruku s nožem. Kad mu je telefon zazvonio, znao sam: ili sada, ili ću biti uhvaćen. Sabrao sam snagu, oborio ga jednim udarcem stolice u glavu i, dok sam imao priliku, okrenuo mu ruku s nožem i zabio mu nož u stomak. Telefon je zvonio i zvonio; vreme je bilo da odem pre nego što neko uđe. Samo sam uzeo laptop i pobegao. Kod kuće sam spalio odeću. Uspeo sam da razbijem lozinku, ali u njemu nije bilo ničega. Verovatno nisam uzeo pravi laptop. Mislio sam da se vratim, ali nisam smeo.\n\n" +
    "Razmišljao sam o svemu; plan mi je bio savršen. Prošao sam svaku scenu, svaki mogući potez — i mislim da znam kako ste me pogodili… Recept / račun za lekove me je odao.\n\n" +
    "Da li žalim zbog onoga što sam uradio?\n" +
    "Zapravo ne. Jer takve sebične gadove treba obrisati sa sveta.\n\n" +
    "— Luka Savić";
  var ODNOSA_EDIT_REV = "lb82";
  var DESK_BG = "../img/denz-desk-background.jpg";
  var DRAG_THRESHOLD_PX = 6;
  var Z_BASE = 10;
  var KUTIJA_CACHE = "lb228";
  var KUTIJA_CLOSED = "k1/kutija-zatvorena.png?v=" + KUTIJA_CACHE;
  /* Empty open box (no tied papers) — desk + zoom */
  var KUTIJA_OPEN = "k1/kutija-otvorena-prazna.png?v=" + KUTIJA_CACHE;
  var KUTIJA_KEY = "k1/kljuc.png?v=" + KUTIJA_CACHE;
  var SOLJA_CACHE = "lb228";
  var SOLJA_SRC = "k1/solja.png?v=" + SOLJA_CACHE;
  var FLEKA_SRC = "k1/fleka.png?v=" + SOLJA_CACHE;
  var USB_CLOSEUP = "k1/usb-closeup.jpg?v=" + SOLJA_CACHE;
  var USB_STICK_SRC = "k1/usb-stick.png?v=" + SOLJA_CACHE;
  var LICNA_KARTA_SRC = "k1/licna-karta-dejan.jpg?v=" + SOLJA_CACHE;
  var EGIPAT_SCROLL_SRC =
    "k1/egipatski-simboli-scroll.png?v=" + SOLJA_CACHE;
  /* DOC3 route postcard: hotel → Menkaure → Muzej → Velika → Sfinga → hram */
  var EGIPAT_ROUTE_SRC =
    "k1/razglednica-egipat-6.jpg?v=" + SOLJA_CACHE;
  /* Desk DOC.1M collage; fan/zoom uses route postcard + originals. */
  var EGIPAT_COMBO_SRC = "k1/sfinga-desk-doc1m.png?v=" + SOLJA_CACHE;
  /* Desk = face-down white back; lightbox = crime scene photo */
  var CRIME_SCENE_PHOTO =
    "k1/crime-scene-photo.jpg?v=" + SOLJA_CACHE;
  var CRIME_SCENE_BACK =
    "k1/foto-bela-poledina.jpg?v=" + SOLJA_CACHE;
  var NOTEALARM_TABLET =
    "k1/notealarm-tablet.png?v=" + SOLJA_CACHE;
  var NOTEALARM_DIARY = [
    {
      id: "DOC1M",
      title: "DOC.1M",
      passwords: ["294310262624"],
      body:
        "11.10.2021 — Marriott, Egipat\n\n" +
        "Sutra se vraćam u Beograd. Ana traži udeo u otkriću pre patenta. " +
        "Rekoh joj da sačeka. Ona kaže da sam joj nešto obećao — mešala je posao i to drugo, lično.\n\n" +
        "Nikola je kukavica. Boji se žene, boji se mene. Ne znam više kome da verujem u laboratoriji.\n\n" +
        "Mila… još uvek u mislima.\nTa mala sveća još je kod mene."
    },
    {
      id: "DOC2M",
      title: "DOC.2M",
      passwords: ["aymntae"],
      body:
        "Isti dan — kasnije\n\n" +
        "Prvo ću napustiti hotel i ići do Menkaureove piramide, zatim do muzeja, " +
        "pa do Velike piramide, zatim do Velike sfinge odmah ispod, i na kraju do hrama — " +
        "pa da završim dan. Da vidim šta me čeka…\n\n" +
        "Brojevi na razglednici čuvaju rezervnu kopiju. " +
        "Poslovni laptop nosim odvojeno od ličnog.\n\n" +
        "Kutija u ormaru ima uzorke iz komore — vazduh NIJE isti. " +
        "Ako ovo objavim pre patenta, ukrašće. Milan ne sme da zna detalje.\n\n" +
        "Fioka u kancelariji… beleške sa lozinkama. Morao sam da ih promenim. Neko dira moj sto."
    },
    {
      id: "DOC3M",
      title: "DOC.3M",
      passwords: ["1382611", "1283116"],
      body:
        "12.10. — jutro, Beograd\n\n" +
        "Juče: hotel → Menkaure → muzej → Velika piramida → Sfinga → hram. " +
        "Ruta završena, brojevi ostaju na razglednici.\n\n" +
        "Ana je rekla da je trudna. Ne znam da li je moje ili Nikolino. " +
        "Zakazao sam jutarnji sastanak u kancelariji — pa kući da spavam posle leta.\n\n" +
        "Ako neko dira beleške u fioci: menjao sam šifre. Ništa više na papiru.\n\n" +
        "Ove godine je moja. Osećam to.\n\n— D.J."
    }
  ];

  var SUSPECTS = [
    { id: 2, src: "../img/denz-osumnjiceni/02-hikmet.jpg", name: "Milan Petrović" },
    { id: 3, src: "../img/denz-osumnjiceni/03-yaren.jpg", name: "Jelena Nikolić" },
    { id: 4, src: "../img/denz-osumnjiceni/04-selcuk.jpg", name: "Marko Đorđević" },
    { id: 5, src: "k3/nikola-mug.jpg?v=lb75", name: "Nikola Ilić" },
    { id: 6, src: "../img/denz-osumnjiceni/06-asli.jpg", name: "Ana Kostić" },
    { id: 7, src: "../img/denz-osumnjiceni/07-mihrimah.jpg", name: "Marija Stanković" },
    { id: 8, src: "../img/denz-osumnjiceni/08-tarik.jpg", name: "Stefan Popović" },
    { id: 9, src: "../img/denz-osumnjiceni/09-caner.jpg", name: "Luka Savić" },
    { id: 10, src: "../img/denz-osumnjiceni/10-karim.jpg", name: "Karim Salib" }
  ];

  var QUESTIONS = [
    {
      id: 1,
      mode: "text",
      q: "Koja grupa lekova je potvrđena u krvi žrtve?",
      answer: "benzodiazepin",
      aliases: ["benzo", "rohypnol", "midazolam", "klonazepam", "benzodiazepine"]
    },
    {
      id: 2,
      mode: "text",
      q: "Gde su završile mokre beleške sa lozinkama?",
      answer: "fioka",
      aliases: ["fioci", "fioku", "drawer"]
    },
    {
      id: 3,
      mode: "text",
      q: "Šta Ana krije o sebi?",
      answer: "trudnoca",
      aliases: ["trudnoća", "trudna", "pregnancy", "pregnant"]
    },
    {
      id: 4,
      mode: "text",
      q: "Koja je prva lozinka dnevnika (nadimak)?",
      answer: "mila",
      aliases: ["mile"]
    },
    {
      id: 5,
      mode: "suspect",
      q: "Ko je ubica?",
      answerId: 9
    }
  ];

  /* Fascikla: 1 lista po osobi (imena). Ako ima page2 → preklop lepeza + 1/2. */
  var IZJAVE_CACHE = "lb228";
  var IZJAVE = [
    {
      src: "izjave/hikmet-1.jpg?v=" + IZJAVE_CACHE,
      page2: "izjave/hikmet-2.jpg?v=" + IZJAVE_CACHE,
      label: "Milan Petrović",
      name: "Milan",
      tip: "Milan Petrović — šef / pronašao telo"
    },
    {
      src: "izjave/yaren-1.jpg?v=" + IZJAVE_CACHE,
      page2: "izjave/yaren-2.jpg?v=" + IZJAVE_CACHE,
      label: "Jelena Nikolić",
      name: "Jelena",
      tip: "Jelena Nikolić — bivša asistentkinja"
    },
    {
      /* Single page — Selçuk brief; Jelena mole / Egypt / photo */
      src: "izjave/selcuk-1.jpg?v=" + IZJAVE_CACHE,
      label: "Marko Đorđević",
      name: "Marko",
      tip: "Marko Đorđević — rival"
    },
    {
      /* Two pages — after last page close → USB print → lična karta */
      src: "izjave/eray-1.jpg?v=" + IZJAVE_CACHE,
      page2: "izjave/eray-2.jpg?v=" + IZJAVE_CACHE,
      label: "Nikola Ilić",
      name: "Nikola",
      tip: "Nikola Ilić — asistent"
    },
    {
      /* Single page — full EN brief */
      src: "izjave/asli-1.jpg?v=" + IZJAVE_CACHE,
      label: "Ana Kostić",
      name: "Ana",
      tip: "Ana Kostić — asistentkinja"
    },
    {
      /* Single page — full EN brief */
      src: "izjave/karim-1.jpg?v=" + IZJAVE_CACHE,
      label: "Karim Salib",
      name: "Karim",
      tip: "Karim Salib — Marriott, Egipat"
    },
    {
      /* Single page — Mihrimah brief; Mila nick; Stefan fight */
      src: "izjave/mihrimah-1.jpg?v=" + IZJAVE_CACHE,
      label: "Marija Stanković",
      name: "Marija",
      tip: "Marija Stanković — bivša žena (Mila)"
    },
    {
      /* Single page — Caner İnci brief */
      src: "izjave/caner-1.jpg?v=" + IZJAVE_CACHE,
      label: "Luka Savić",
      name: "Luka",
      tip: "Luka Savić — Anin prijatelj / radiolog"
    }
  ];

  /* Full-name role tips for fascikla name row (incl. žrtva if ever shown). */
  var PERSON_ROLE_TIP = {
    Dejan: "Dejan Jovanović — žrtva",
    Milan: "Milan Petrović — šef / pronašao telo",
    Jelena: "Jelena Nikolić — bivša asistentkinja",
    Marko: "Marko Đorđević — rival",
    Nikola: "Nikola Ilić — asistent",
    Ana: "Ana Kostić — asistentkinja",
    Marija: "Marija Stanković — bivša žena (Mila)",
    Stefan: "Stefan Popović — muž Marije / apotekar",
    Luka: "Luka Savić — Anin prijatelj / radiolog",
    Karim: "Karim Salib — Marriott, Egipat"
  };

  /* One desk polaroid spil (like case8 Prijatelji) — click → grid. */
  var CHARACTERS = [
    { src: "k1/zrtva-mugshot.jpg", name: "Dejan Jovanović" },
    { src: "k2/hikmet-mug.jpg", name: "Milan Petrović" },
    { src: "k2/yaren-mug.jpg", name: "Jelena Nikolić" },
    { src: "k2/selcuk-mug.jpg", name: "Marko Đorđević" },
    { src: "k3/nikola-mug.jpg?v=lb75", name: "Nikola Ilić" },
    { src: "k3/asli-mug.jpg", name: "Ana Kostić" },
    { src: "k3/karim-mug.jpg", name: "Karim Salib" },
    { src: "k4/mihrimah-mug.jpg", name: "Marija Stanković" },
    { src: "k4/tarik-mug.jpg", name: "Stefan Popović" },
    { src: "k4/caner-mug.jpg", name: "Luka Savić" }
  ];

  /*
   * Međusobni odnosi: 10 circles ↔ EN board roles (Victim…Karim).
   * Centers measured from red rings on mapa-odnosa-zum.png (819×545).
   * Karim Salib = unlabeled bottom mid-right circle (EN Karim, no arrow).
   */
  var ODNOSA_BOARD = "k1/mapa-odnosa-zum.png?v=lb162";
  /*
   * Placed polaroid poses on the board (left/top/width = % of board; rotate deg).
   * Locked desk uses these; unlocked uses live LS (then these; then slot center).
   * lb82: baked from Chrome file:// LS + slot centers; layout locked.
   */
  var DEFAULT_ODNOSA_POSES = {
    "victim": { left: 47.26, top: 17.51, rotate: -2, width: 10 },
    "kolega": { left: 16.84, top: 26.07, rotate: -2, width: 10 },
    "asistent-nikola": { left: 80.44, top: 22.2, rotate: -2, width: 10 },
    "bivsi-partner": { left: 16.58, top: 53.7, rotate: -2, width: 10 },
    "konkurencija": { left: 52.23, top: 60.93, rotate: -2, width: 10 },
    "asistent-ana": { left: 80.3, top: 52.97, rotate: -2, width: 10 },
    "bivsi-radnica": { left: 16.88, top: 80.19, rotate: -2, width: 10 },
    "novi-partner": { left: 41.25, top: 81.9, rotate: -2, width: 10 },
    "marriott": { left: 59.44, top: 81.9, rotate: -2, width: 10 },
    "prijatelj": { left: 79.38, top: 81.3, rotate: -2, width: 10 }
  };
  var ODNOSA_CARD_W = 10;
  var ODNOSA_SLOTS = [
    /* EN Victim */ { id: "victim", cx: 47.26, cy: 17.51, r: 7.5, personId: "dejan" },
    /* EN Hikmet / Colleague */ { id: "kolega", cx: 16.84, cy: 26.07, r: 7.5, personId: "milan" },
    /* EN Eray / Assistant */ { id: "asistent-nikola", cx: 80.44, cy: 22.2, r: 7.5, personId: "nikola" },
    /* EN Mihrimah / Ex-Wife */ { id: "bivsi-partner", cx: 16.58, cy: 53.7, r: 7.2, personId: "marija" },
    /* EN Selçuk / Rival */ { id: "konkurencija", cx: 52.23, cy: 60.93, r: 7.2, personId: "marko" },
    /* EN Aslı / Assistant */ { id: "asistent-ana", cx: 80.3, cy: 52.97, r: 7.5, personId: "ana" },
    /* EN Yaren / Ex-Employee */ { id: "bivsi-radnica", cx: 16.88, cy: 80.19, r: 7.5, personId: "jelena" },
    /* EN Tarık(Tank) / Husband → NOVI PARTNER */ { id: "novi-partner", cx: 41.25, cy: 81.9, r: 7.5, personId: "stefan" },
    /* EN Karim (no arrow) */ { id: "marriott", cx: 59.44, cy: 81.9, r: 7.5, personId: "amir" },
    /* EN Caner / Aslı's Friend */ { id: "prijatelj", cx: 79.38, cy: 81.3, r: 7.5, personId: "luka" }
  ];
  var ODNOSA_PEOPLE = [
    { id: "dejan", src: "k1/zrtva-mugshot.jpg", name: "Dejan Jovanović" },
    { id: "milan", src: "k2/hikmet-mug.jpg", name: "Milan Petrović" },
    { id: "jelena", src: "k2/yaren-mug.jpg", name: "Jelena Nikolić" },
    { id: "marko", src: "k2/selcuk-mug.jpg", name: "Marko Đorđević" },
    { id: "nikola", src: "k3/nikola-mug.jpg?v=lb75", name: "Nikola Ilić" },
    { id: "ana", src: "k3/asli-mug.jpg", name: "Ana Kostić" },
    { id: "amir", src: "k3/karim-mug.jpg", name: "Karim Salib" },
    { id: "marija", src: "k4/mihrimah-mug.jpg", name: "Marija Stanković" },
    { id: "stefan", src: "k4/tarik-mug.jpg", name: "Stefan Popović" },
    { id: "luka", src: "k4/caner-mug.jpg", name: "Luka Savić" }
  ];

  var DOCS = [
    {
      id: "izvestaj-zrtva",
      src: "k1/izvestaj-zrtva.jpg?v=lb67",
      label: "Izveštaj o žrtvi",
      paper: "a4"
    },
    {
      id: "obdukcija",
      src: "k4/obdukcija-sto.png",
      label: "Nalaz sa obdukcije",
      paper: "a4",
      lightboxSrc: "k4/obdukcija-zoom.jpg",
      cutout: true,
      noDeskCap: true
    },
    {
      /* Flat worksheet — hidden until smotano/zum puzzle solved; zoom = same jpg */
      id: "mapa-odnosa-papir",
      src: "k1/mapa-odnosa.jpg?v=lb162",
      label: "Međusobni odnosi",
      paper: "a4",
      odnosaGate: true,
      noDeskCap: true
    },
    {
      /* Rolled parchment — click unrolls to interactive zum puzzle; hover = mapa */
      id: "mapa-odnosa",
      src: "k1/mapa-odnosa-sto.png?v=lb162",
      label: "mapa",
      paper: "scroll",
      lightboxSrc: ODNOSA_BOARD,
      cutout: true,
      noDeskCap: true
    },
    {
      /* Face-down white back on desk; click/zoom → crime scene photo */
      id: "crime-scene-foto",
      src: CRIME_SCENE_BACK,
      lightboxSrc: CRIME_SCENE_PHOTO,
      label: "Fotografija",
      paper: "photo",
      noDeskCap: true
    },
    {
      /* NoteAlarm tablet — My Notes + planner + locked diary (NOTES.pdf / CLUES) */
      id: "notealarm-tablet",
      src: NOTEALARM_TABLET,
      label: "Tablet — NoteAlarm",
      paper: "phone",
      cutout: true,
      noDeskCap: true
    },
    {
      /* Closed until key drop; then open in place. Zoom open = tied papers interior. */
      id: "kutija",
      src: KUTIJA_CLOSED,
      srcClosed: KUTIJA_CLOSED,
      srcOpen: KUTIJA_OPEN,
      label: "Kutija",
      paper: "a5",
      cutout: true,
      noDeskCap: true
    },
    {
      id: "kutija-kljuc",
      src: KUTIJA_KEY,
      label: "Ključ",
      paper: "a6",
      cutout: true,
      kind: "kutija-key",
      noDeskCap: true
    },
    {
      /* Coffee stain — drop target for solja */
      id: "fleka",
      src: FLEKA_SRC,
      label: "Fleka",
      paper: "a6",
      cutout: true,
      noDeskCap: true
    },
    {
      /* Covers key until snapped onto fleka */
      id: "solja",
      src: SOLJA_SRC,
      label: "Šolja",
      paper: "a6",
      cutout: true,
      kind: "solja-cup",
      noDeskCap: true
    },
    {
      id: "osumnjiceni",
      src: CHARACTERS[0].src,
      label: "Osumnjičeni",
      paper: "polaroid",
      kind: "polaroid-deck",
      pages: CHARACTERS.map(function (c) {
        return c.src;
      }),
      pageLabels: CHARACTERS.map(function (c) {
        return c.name;
      }),
      /* Names only — never role tips on polaroid hover */
      pageTips: CHARACTERS.map(function (c) {
        return c.name;
      })
    },
    {
      id: "fascikla-izjave",
      src: "../img/denz-fascikla.png",
      label: "Izjave",
      paper: "folder",
      kind: "folder",
      /* One face per person; page2 → overlapping 1/2 fan on click */
      pages: IZJAVE.map(function (x) {
        return x.src;
      }),
      page2s: IZJAVE.map(function (x) {
        return x.page2 || "";
      }),
      pageLabels: IZJAVE.map(function (x) {
        return x.label;
      }),
      pageTips: IZJAVE.map(function (x) {
        return x.tip || PERSON_ROLE_TIP[x.name] || x.label;
      })
    },
    {
      id: "licna-karta-dejan",
      src: LICNA_KARTA_SRC,
      label: "Lična karta — Dejan Jovanović",
      paper: "photo",
      cutout: true,
      /* Hidden until USB print after Nikola izjava */
      licnaReveal: true
    },
    {
      /* Physical USB stick — appears with USB modal; not a paper document */
      id: "usb",
      src: USB_STICK_SRC,
      lightboxSrc: USB_CLOSEUP,
      label: "USB memorija",
      paper: "a6",
      cutout: true,
      kind: "usb-stick",
      noDeskCap: true,
      usbReveal: true
    },
    /* Dejanova WA → NoteAlarm app; Milanov telefon ostaje štampa na stolu */
    /* IG trag + crni HQ specijalni-zadatak skinuti — IG u telefonu */
    {
      id: "zadatak-hq",
      src: "k3/zadatak-hq.jpg?v=" + SOLJA_CACHE,
      label: "HQ zadatak",
      paper: "a4"
    },
    {
      id: "wa-telefon-milan",
      src: "k3/wa-milan-nikol.jpg",
      label: "Štampa WA — Milan Petrović",
      phoneOwner: "Milan",
      paper: "wa-print",
      kind: "wa-stack",
      /* Hikmet/Milan phone: Nikola, Sanja, Ana — 3-sheet clip stack on desk */
      pages: [
        "k3/wa-milan-nikol.jpg",
        "k2/wa-hikmet-2.jpg",
        "k3/wa-hikmet-asli.jpg"
      ],
      pageLabels: ["1", "2", "3"]
    },
    {
      id: "mapa-zlocina",
      src: "k4/mapa-sto.png",
      label: "Mapa mesta zločina",
      paper: "scroll",
      /* Desk = rolled prop only; lightbox = plan + legenda (swap) */
      lightboxSrc: "k4/mapa-plan.png",
      lightboxPrimaryLabel: "Plan",
      lightboxPairSrc: "k4/mapa-legenda.jpg",
      lightboxPairLabel: "Legenda",
      noDeskCap: true
    },
    {
      /* Desk: DOC.1M collage; click → fan (ruta + sfinga + simboli) */
      id: "sfinga",
      src: EGIPAT_COMBO_SRC,
      label: "Sfinga",
      paper: "photo",
      cutout: true,
      noDeskCap: true,
      zoomCaption:
        "Pronađeno u spavaćoj sobi žrtve. Smatra se da je neka vrsta enkripcije korišćena za otvaranje zaštićenog fajla."
    },
    {
      id: "priznanje",
      src: "k5/priznanje.jpg",
      label: "Priznanje",
      paper: "a4",
      reveal: true
    }
  ];

  /* Desk % paper sizes (scatter fallback when no DEFAULT_POSES / LS). */
  var PAPER_SIZE = {
    a4: { w: 11.2, h: 15.8 },
    a5: { w: 8.4, h: 11.8 },
    a6: { w: 6.2, h: 8.8 },
    polaroid: { w: 6.5, h: 7.8 },
    phone: { w: 5.4, h: 9.8 },
    /* Printed WA screenshots — h% accounts for 16:9 scene so px stay ~9:16 */
    "wa-print": { w: 6.2, h: 20.4 },
    folder: { w: 16.8, h: 12.3 },
    photo: { w: 8.8, h: 5.6 },
    /* rolled blueprint mapa-sto.png 1024×341 */
    scroll: { w: 14.5, h: 4.9 }
  };

  /**
   * Hardcoded bake defaults from live browser desk (2026-12-04).
   * forceDefaultPose() always prefers these over LS.
   */
  /**
   * Hardcoded bake defaults from live browser desk (game file — not localStorage).
   * Locked desk always loads these; boot wipes browser pose LS on rev bump.
   */
                        var DEFAULT_POSES = {
    "izvestaj-zrtva": {
      left: 5.9,
      top: 55.29,
      width: 11.47,
      height: 29.25,
      rotate: 7.35,
      skewX: 0,
      skewY: 0,
      z: 682
    },
    "obdukcija": {
      left: 75.90601504,
      top: 31.25792815,
      width: 12.89,
      height: 24.66,
      rotate: -5,
      skewX: 20.25,
      skewY: 1.75,
      z: 985
    },
    "osumnjiceni": {
      left: 79.96,
      top: 78.23,
      width: 5.84,
      height: 10.52,
      rotate: -1,
      skewX: 0,
      skewY: 0,
      z: 674
    },
    "fascikla-izjave": {
      left: 42.46924812,
      top: 51.13874687,
      width: 28.17,
      height: 37.7,
      rotate: 76.8,
      skewX: -6.2,
      skewY: 1.2,
      z: 970
    },
    "mapa-zlocina": {
      left: 2.04,
      top: 37.9,
      width: 34.52,
      height: 10.58,
      rotate: -6,
      skewX: -9.5,
      skewY: 0,
      z: 905
    },
    /* Chrome LS bake lb228 (sfinga) */
    "sfinga": {
      left: 21.65187969924812,
      top: 52.316290726817044,
      width: 15.121954887218045,
      height: 26.43751879699248,
      rotate: -2,
      skewX: -3.5,
      skewY: 1.8,
      z: 1001
    },
    "mapa-odnosa-papir": {
      left: 1.85,
      top: 59.03,
      width: 10.07,
      height: 29.16,
      rotate: -2,
      skewX: 0,
      skewY: 0,
      z: 698
    },
    "mapa-odnosa": {
      left: 3.07,
      top: 31.81,
      width: 37.04,
      height: 8.2,
      rotate: -6.25,
      skewX: 0,
      skewY: 0,
      z: 981
    },
    "licna-karta-dejan": {
      left: 61.18796992,
      top: 32.90342523,
      width: 12.26240602,
      height: 12.6,
      rotate: -3.5,
      skewX: -3.5,
      skewY: 4,
      z: 980
    },
    "kutija": {
      left: 9.34,
      top: 16.1,
      width: 13.99,
      height: 15.17,
      rotate: -4,
      skewX: 0,
      skewY: 0,
      z: 978
    },
    "kutija-kljuc": {
      left: 87.5,
      top: 38,
      width: 5.4,
      height: 4.8,
      rotate: 18,
      skewX: 0,
      skewY: 0,
      z: 716
    },
    "fleka": {
      left: 22.75,
      top: 88,
      width: 9.27,
      height: 6.97,
      rotate: -8,
      skewX: 16.75,
      skewY: 0,
      z: 742
    },
    "solja": {
      left: 86.05,
      top: 31.61,
      width: 8.77,
      height: 15.42,
      rotate: -1.05,
      skewX: 0,
      skewY: 0,
      z: 976
    },
    "solja-fleka": {
      left: 22.350751879699246,
      top: 78.92996658312447,
      width: 8.77,
      height: 15.42,
      rotate: -1.05,
      skewX: 0,
      skewY: 0,
      z: 840
    },
    "crime-scene-foto": {
      left: 54.579774440977445,
      top: 25.712071843625733,
      width: 12.8,
      height: 13.5,
      rotate: 4,
      skewX: -2,
      skewY: 1,
      z: 991
    },
    /* Chrome LS bake lb228 (notealarm-tablet) */
    "notealarm-tablet": {
      left: 39.13533834586467,
      top: 65.9030910609858,
      width: 6.0819548872180444,
      height: 20.405012531328317,
      rotate: -8,
      skewX: -2,
      skewY: 1,
      z: 1002
    },
    "wa-telefon-milan": {
      left: 70.87548872180452,
      top: 57.73168755221387,
      width: 5.97,
      height: 19.73,
      rotate: 15.44,
      skewX: 0,
      skewY: 0,
      z: 987
    },
    "zadatak-hq": {
      left: 42.826766917293234,
      top: 24.42096908939014,
      width: 8.76,
      height: 21.15,
      rotate: -7,
      skewX: 0,
      skewY: 0,
      z: 993
    },
    "usb": {
      left: 91.02781954887217,
      top: 74.57117794486214,
      width: 4.936842105263158,
      height: 6.6,
      rotate: -22,
      skewX: 0,
      skewY: 0,
      z: 982
    },
    "priznanje": {
      left: 25.95,
      top: 55.7,
      width: 11.2,
      height: 15.8,
      rotate: 2,
      skewX: 0,
      skewY: 0,
      z: 36
    }
  };


  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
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
      if (value == null || value === "") localStorage.removeItem(key);
      else localStorage.setItem(key, String(value));
    } catch (e) { /* ignore */ }
  }

  function readJson(key) {
    try {
      var raw = storageGet(key, "");
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function writeJson(key, obj) {
    try {
      localStorage.setItem(key, JSON.stringify(obj || {}));
    } catch (e) { /* ignore */ }
  }

  function isLayoutLocked() {
    var v = storageGet(STORAGE_LOCK, "1");
    return v !== "0";
  }

  function setLayoutLocked(locked) {
    storageSet(STORAGE_LOCK, locked ? "1" : "0");
  }

  function readZTop() {
    var n = parseInt(storageGet(STORAGE_Z, String(Z_BASE + DOCS.length)), 10);
    if (isNaN(n) || n < Z_BASE) return Z_BASE + DOCS.length;
    return n;
  }

  function writeZTop(n) {
    storageSet(STORAGE_Z, n);
  }

  function readSolveStep() {
    var n = parseInt(storageGet(STORAGE_SOLVE, "0"), 10);
    if (isNaN(n) || n < 0) return 0;
    return Math.min(n, QUESTIONS.length);
  }

  function writeSolveStep(n) {
    storageSet(STORAGE_SOLVE, n);
    if (n >= QUESTIONS.length) storageSet(STORAGE_DONE, "1");
  }

  function stripDiac(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[čć]/g, "c")
      .replace(/[šş]/g, "s")
      .replace(/[ž]/g, "z")
      .replace(/đ/g, "dj")
      .replace(/[ıíìîï]/g, "i")
      .replace(/[öóòô]/g, "o")
      .replace(/[üúùû]/g, "u")
      .replace(/[ğ]/g, "g")
      .replace(/[ç]/g, "c")
      .replace(/[^a-z0-9]+/g, "");
  }

  function textMatches(typed, q) {
    var t = stripDiac(typed);
    var expect = stripDiac(q.answer);
    if (t && expect && t.indexOf(expect) !== -1) return true;
    var aliases = q.aliases || [];
    for (var i = 0; i < aliases.length; i++) {
      if (t.indexOf(stripDiac(aliases[i])) !== -1) return true;
    }
    return false;
  }

  function seededScatter(index, total) {
    var cols = 8;
    var rows = Math.ceil(total / cols);
    var col = index % cols;
    var row = Math.floor(index / cols);
    var left = 4 + col * 10.8 + ((index * 17) % 7) * 0.35;
    var top = 8 + row * (62 / Math.max(rows, 1)) + ((index * 13) % 5) * 0.4;
    if (left > 78) left = 4 + (index % 6) * 11;
    if (top > 68) top = 10 + (index % 5) * 10;
    var rot = ((index * 37) % 17) - 8;
    return { left: left, top: top, rotate: rot };
  }

  function paperDims(paper) {
    return PAPER_SIZE[paper] || PAPER_SIZE.a5;
  }

  function docKey(doc) {
    return doc.id || doc.src;
  }

  /**
   * Locked: author DEFAULT_POSES always win (stable player desk).
   * Unlocked: live LS wins so resize/move sticks while editing.
   */
  function forceDefaultPose(key) {
    /* Ključ never leaves its baked desk pose (unlock must not park it on the box). */
    if (key === "kutija-kljuc") return !!DEFAULT_POSES[key];
    /* Game-file bake wins on locked desk (ignore browser LS / baked LS). */
    return !!DEFAULT_POSES[key] && isLayoutLocked();
  }

  /** Locked: DEFAULT_POSES only. Unlocked: live edit LS, else DEFAULT. */
  function resolvePose(key, index) {
    var locked = isLayoutLocked();
    var live = readJson(STORAGE_POS);
    var scatter = seededScatter(index, DOCS.length);
    var dims = paperDims(DOCS[index].paper);
    var code = DEFAULT_POSES[key] || {};
    var src = {};
    if (forceDefaultPose(key)) {
      src = DEFAULT_POSES[key];
    } else if (!locked && live[key]) {
      src = live[key];
    } else if (DEFAULT_POSES[key]) {
      src = DEFAULT_POSES[key];
    }
    return {
      left: src.left != null ? src.left : scatter.left,
      top: src.top != null ? src.top : scatter.top,
      rotate: src.rotate != null ? src.rotate : scatter.rotate,
      width: src.width != null ? src.width : dims.w,
      height: src.height != null ? src.height : dims.h,
      skewX: src.skewX != null ? src.skewX : code.skewX || 0,
      skewY: src.skewY != null ? src.skewY : code.skewY || 0,
      z: src.z != null ? src.z : code.z != null ? code.z : Z_BASE + index
    };
  }

  function poseTransform(pose) {
    return (
      "rotate(" +
      (pose.rotate || 0) +
      "deg) skew(" +
      (pose.skewX || 0) +
      "deg, " +
      (pose.skewY || 0) +
      "deg)"
    );
  }

  /** Razglednica path on every img inside the doc (face, stack sheets, folder, polaroids). */
  function syncStretchImg(node) {
    var imgs = node.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      /* Egypt clue: scroll + postcard keep independent sizes — never stretch one to the other. */
      if (
        img.classList.contains("denz-doc__sheet--egypt-over") ||
        img.classList.contains("denz-doc__sheet--egypt-under")
      ) {
        continue;
      }
      img.style.setProperty("object-fit", "fill", "important");
      img.style.setProperty("width", "100%", "important");
      img.style.setProperty("height", "100%", "important");
      img.style.setProperty("max-width", "none", "important");
      img.style.setProperty("max-height", "none", "important");
    }
  }

  function ensureDocFace(node) {
    var face = node.querySelector(":scope > .denz-doc__face");
    if (face) return face;
    face = el("span", "denz-doc__face");
    /* Move existing visual children (img / stack) into face; leave handles on outer. */
    var move = [];
    for (var i = 0; i < node.childNodes.length; i++) {
      var ch = node.childNodes[i];
      if (ch.nodeType === 1 && !(ch.classList && ch.classList.contains("denz-doc__handle"))) {
        move.push(ch);
      }
    }
    for (var j = 0; j < move.length; j++) face.appendChild(move[j]);
    node.insertBefore(face, node.firstChild);
    return face;
  }

  function applyPoseStyle(node, pose, sceneEl) {
    var scene = sceneEl || node.closest(".denz-desk-scene");
    var sr = scene ? scene.getBoundingClientRect() : null;
    node.style.left = pose.left + "%";
    node.style.top = pose.top + "%";
    /* Independent W% / H% → px on OUTER (axis-aligned). Never uniform scale(). */
    if (sr && sr.width > 0 && sr.height > 0) {
      node.style.width = (pose.width / 100) * sr.width + "px";
      node.style.height = (pose.height / 100) * sr.height + "px";
    } else {
      node.style.width = pose.width + "%";
      node.style.height = pose.height + "%";
    }
    node.style.maxWidth = "none";
    node.style.maxHeight = "none";
    node.style.aspectRatio = "auto";
    /*
     * Rotate/skew on INNER face only — outer box stays axis-aligned so edge/corner
     * resize cannot look like uniform AABB zoom.
     */
    node.style.transform = "none";
    var face = ensureDocFace(node);
    face.style.transform = poseTransform(pose);
    node.setAttribute("data-pose-w", String(pose.width));
    node.setAttribute("data-pose-h", String(pose.height));
    syncStretchImg(node);
    var hud = document.getElementById("denz-resize-hud");
    if (hud && node.classList.contains("is-editing")) {
      hud.textContent =
        "W " +
        (Math.round(pose.width * 100) / 100) +
        "% × H " +
        (Math.round(pose.height * 100) / 100) +
        "% · fit " +
        (function () {
          var img = node.querySelector(".denz-doc__face > img");
          return img ? getComputedStyle(img).objectFit : "?";
        })();
    }
  }

  function snapshotPose(node) {
    var p = node._denzPose || {};
    return {
      left: p.left,
      top: p.top,
      width: p.width,
      height: p.height,
      rotate: p.rotate || 0,
      skewX: p.skewX || 0,
      skewY: p.skewY || 0,
      z: parseInt(node.style.zIndex, 10) || Z_BASE
    };
  }

  function persistPose(key, node) {
    var snap = snapshotPose(node);
    var live = readJson(STORAGE_POS);
    live[key] = snap;
    writeJson(STORAGE_POS, live);
  }

  function isMultipage(doc) {
    return !!(doc && doc.pages && doc.pages.length > 1);
  }

  var activeFanDoc = null;
  var lbOpenTimer = null;

  function hideFanForLightbox() {
    var fan = document.querySelector(".denz-fan");
    if (!fan) return;
    fan.classList.add("is-behind-lb");
    fan.setAttribute("aria-hidden", "true");
  }

  function showFanAfterLightbox() {
    var fan = document.querySelector(".denz-fan");
    if (!fan) return;
    fan.classList.remove("is-behind-lb");
    fan.removeAttribute("aria-hidden");
  }

  /**
   * Lightbox with wheel-zoom + drag-pan.
   * opts.keepFan: return to lepeza on close (do not destroy fan).
   */
  function openLightbox(src, label, opts) {
    opts = opts || {};
    if (lbOpenTimer) {
      clearTimeout(lbOpenTimer);
      lbOpenTimer = null;
    }
    closeLightbox();
    if (!opts.keepFan) {
      activeFanDoc = null;
      closeFan();
    } else {
      hideFanForLightbox();
    }

    var overlay = el("div", "denz-lb" + (opts.waZoom ? " denz-lb--wa" : ""));
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", label || "Dokaz");
    overlay._returnToFan = !!opts.keepFan;
    overlay._izjavaOwner = opts.izjavaOwner || "";
    overlay._triggerUsbOnClose = !!opts.triggerUsbOnClose;
    overlay._lbPageIndex = 0;
    overlay._lbPageCount = 1;
    overlay._readBucket = readBucketFromLightbox(src, opts);
    if (!overlay._readBucket && opts.keepFan) {
      var fanForRead = document.querySelector(".denz-fan");
      if (fanForRead && fanForRead._readBucket) {
        overlay._readBucket = fanForRead._readBucket;
      }
    }
    if (overlay._readBucket) setActiveReadBucket(overlay._readBucket);
    else if (!opts.keepFan) setActiveReadBucket(null);

    var close = el("button", "denz-lb__close", "×");
    close.type = "button";
    close.setAttribute("aria-label", opts.keepFan ? "Nazad na lepezu" : "Zatvori");
    close.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      closeLightbox();
    });

    var stage = el("div", "denz-lb__stage");
    if (opts.pairSrc) stage.classList.add("denz-lb__stage--pair");
    var viewport = el("div", "denz-lb__viewport");
    if (opts.pairSrc) viewport.classList.add("denz-lb__viewport--pair");
    var img = el("img", "denz-lb__img");
    img.draggable = false;

    var primarySrc = src;
    var primaryLabel = opts.primaryLabel || label || "";
    var pairSrc = opts.pairSrc || "";
    var pairLabel = opts.pairLabel || "Legenda";

    var lbPages = opts.pages && opts.pages.length ? opts.pages.slice() : null;
    var lbPageIndex = 0;
    if (lbPages) {
      var startIx = lbPages.indexOf(src);
      lbPageIndex = startIx >= 0 ? startIx : 0;
      primarySrc = lbPages[lbPageIndex];
      overlay._lbPageCount = lbPages.length;
      overlay._lbPageIndex = lbPageIndex;
    } else {
      overlay._lbPageCount = 1;
      overlay._lbPageIndex = 0;
    }

    var captionText = opts.caption != null ? opts.caption : label || "";
    var cap = el("p", "denz-lb__cap", captionText);
    var hintText = opts.pairSrc
      ? "Skrol na legendi = zum legende · skrol na planu = zum plana · prevuci legendu · Esc / ×"
      : lbPages
        ? "Klik / ← → = druga strana · skrol = zum · prevuci = pomeri · Esc / ×"
        : "Skrol = zum · prevuci = pomeri · Esc / × = zatvori";
    var hint = el("p", "denz-lb__hint", hintText);

    var scale = 1;
    var tx = 0;
    var ty = 0;
    var pan = null;
    var ZOOM_MIN = 0.2;
    var ZOOM_MAX = 16; /* was ~4.5 — allow deep zoom past the fit window */

    function applyView() {
      img.style.transform =
        "translate(" + tx + "px, " + ty + "px) scale(" + scale + ")";
    }

    function showLbPage(ix) {
      if (!lbPages || !lbPages.length) return;
      lbPageIndex = ((ix % lbPages.length) + lbPages.length) % lbPages.length;
      overlay._lbPageIndex = lbPageIndex;
      overlay._lbPageCount = lbPages.length;
      primarySrc = lbPages[lbPageIndex];
      img.src = primarySrc;
      img.classList.toggle("is-transparent", /\.png$/i.test(primarySrc));
      scale = 1;
      tx = 0;
      ty = 0;
      applyView();
      if (lbPages.length > 1) {
        cap.textContent =
          (captionText ? captionText + " · " : "") +
          (lbPageIndex + 1) +
          " / " +
          lbPages.length;
      }
    }

    img.src = primarySrc;
    img.alt = primaryLabel || "";
    if (/\.png$/i.test(primarySrc)) img.classList.add("is-transparent");
    applyView();
    if (lbPages && lbPages.length > 1) {
      showLbPage(lbPageIndex);
      overlay._lbPagesNav = function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          showLbPage(lbPageIndex + 1);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          showLbPage(lbPageIndex - 1);
        }
      };
      document.addEventListener("keydown", overlay._lbPagesNav);
    }

    function onWheelZoom(e) {
      e.preventDefault();
      e.stopPropagation();
      var delta = e.deltaY > 0 ? -0.18 : 0.18;
      scale = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, scale + delta));
      applyView();
    }
    viewport.addEventListener("wheel", onWheelZoom, { passive: false });
    stage.addEventListener("wheel", onWheelZoom, { passive: false });

    var panMoved = false;
    viewport.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button !== 0) return;
      /* Don't pan plan when grabbing the legend paper */
      if (e.target && e.target.closest && e.target.closest(".denz-lb__legend")) {
        return;
      }
      if (e.target && e.target.closest && e.target.closest(".denz-lb__close")) {
        return;
      }
      e.preventDefault();
      panMoved = false;
      pan = { id: e.pointerId, x: e.clientX, y: e.clientY, tx: tx, ty: ty };
      viewport.classList.add("is-panning");
      try {
        viewport.setPointerCapture(e.pointerId);
      } catch (err) { /* ignore */ }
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
      if (panMoved || scale > 1.02) return;
      /* Multipage (izjava p1/p2): click paper flips; empty viewport still closes */
      if (
        lbPages &&
        lbPages.length > 1 &&
        e &&
        (e.target === img || (e.target && e.target.closest && e.target.closest(".denz-lb__img")))
      ) {
        showLbPage(lbPageIndex + 1);
        return;
      }
      if (e && e.target === viewport) {
        closeLightbox();
      }
    }
    viewport.addEventListener("pointerup", endPan);
    viewport.addEventListener("pointercancel", endPan);

    viewport.appendChild(img);

    /* Legend as ~⅓ paper sitting ON the plan; drag + own wheel zoom */
    if (pairSrc) {
      overlay.classList.add("denz-lb--pair");
      var legend = el("div", "denz-lb__legend denz-lb__pip");
      legend.setAttribute("role", "group");
      legend.setAttribute("aria-label", pairLabel + " — prevuci / zum");
      legend.title = pairLabel + " — prevuci · skrol = zum papira";
      var legendImg = el("img", "denz-lb__legend-img");
      legendImg.src = pairSrc;
      legendImg.alt = pairLabel;
      legendImg.draggable = false;
      legend.appendChild(legendImg);

      var legScale = 1;
      var legDrag = null;

      function applyLegendScale() {
        legend.style.transformOrigin = "top left";
        legend.style.transform = "scale(" + legScale + ")";
      }

      function legendLayoutSize() {
        var box = viewport.getBoundingClientRect();
        var baseW = legend.offsetWidth || box.width * 0.33;
        var baseH = legend.offsetHeight || box.height * 0.33;
        return { w: baseW * legScale, h: baseH * legScale };
      }

      function placeLegend(leftPx, topPx) {
        var box = viewport.getBoundingClientRect();
        var sz = legendLayoutSize();
        var maxL = Math.max(0, box.width - sz.w);
        var maxT = Math.max(0, box.height - sz.h);
        var L = Math.max(0, Math.min(maxL, leftPx));
        var T = Math.max(0, Math.min(maxT, topPx));
        legend.style.left = L + "px";
        legend.style.top = T + "px";
        legend.style.right = "auto";
        legend.style.bottom = "auto";
      }

      applyLegendScale();

      legend.addEventListener(
        "wheel",
        function (e) {
          e.preventDefault();
          e.stopPropagation();
          var delta = e.deltaY > 0 ? -0.18 : 0.18;
          var prev = legScale;
          legScale = Math.max(0.2, Math.min(16, legScale + delta));
          if (legScale === prev) return;
          var left = parseFloat(legend.style.left) || 0;
          var top = parseFloat(legend.style.top) || 0;
          applyLegendScale();
          placeLegend(left, top);
        },
        { passive: false }
      );

      legend.addEventListener("pointerdown", function (e) {
        if (e.button != null && e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        var rect = legend.getBoundingClientRect();
        var box = viewport.getBoundingClientRect();
        legDrag = {
          id: e.pointerId,
          ox: e.clientX - rect.left,
          oy: e.clientY - rect.top,
          boxLeft: box.left,
          boxTop: box.top
        };
        legend.classList.add("is-dragging");
        try {
          legend.setPointerCapture(e.pointerId);
        } catch (err) { /* ignore */ }
      });
      legend.addEventListener("pointermove", function (e) {
        if (!legDrag || e.pointerId !== legDrag.id) return;
        e.preventDefault();
        e.stopPropagation();
        placeLegend(
          e.clientX - legDrag.boxLeft - legDrag.ox,
          e.clientY - legDrag.boxTop - legDrag.oy
        );
      });
      function endLegDrag(e) {
        if (!legDrag || (e && e.pointerId !== legDrag.id)) return;
        legDrag = null;
        legend.classList.remove("is-dragging");
      }
      legend.addEventListener("pointerup", endLegDrag);
      legend.addEventListener("pointercancel", endLegDrag);

      viewport.appendChild(legend);
      /* Initial: over right half of plan (~⅓ width via CSS) */
      requestAnimationFrame(function () {
        var box = viewport.getBoundingClientRect();
        var sz = legendLayoutSize();
        placeLegend(box.width - sz.w - 16, Math.max(12, (box.height - sz.h) * 0.18));
      });
    }

    stage.appendChild(viewport);

    if (captionText) overlay.appendChild(cap);
    overlay.appendChild(hint);
    overlay.appendChild(close);
    overlay.appendChild(stage);

    /* Wheel on overlay too (blocks page scroll). Viewport is fullscreen — no shrink “ram”. */
    overlay.addEventListener("wheel", onWheelZoom, { passive: false });

    document.body.appendChild(overlay);
    document.documentElement.classList.add("denz-lb-open");
    document.body.classList.add("denz-lb-open");
    document.addEventListener("keydown", onOverlayKey);
    try {
      close.focus();
    } catch (err) { /* ignore */ }
  }

  /** Open lightbox after the current click fully finishes (avoids instant close). */
  function openLightboxSoon(src, label, opts) {
    if (lbOpenTimer) clearTimeout(lbOpenTimer);
    lbOpenTimer = setTimeout(function () {
      lbOpenTimer = null;
      openLightbox(src, label, opts);
    }, 0);
  }

  function onOverlayKey(e) {
    if (e.key !== "Escape") return;
    e.preventDefault();
    if (document.querySelector(".denz-notealarm")) closeNoteAlarm();
    else if (document.querySelector(".denz-lb")) closeLightbox();
    else if (document.getElementById("denz-odnosa")) closeOdnosaPuzzle();
    else if (document.querySelector(".denz-fan")) closeFan();
  }

  function closeLightbox() {
    if (lbOpenTimer) {
      clearTimeout(lbOpenTimer);
      lbOpenTimer = null;
    }
    var old = document.querySelector(".denz-lb");
    var retFan = !!(old && old._returnToFan);
    var usbAfter =
      old &&
      old._triggerUsbOnClose &&
      !isNikolaUsbDone() &&
      !isLicnaOnDesk() &&
      Number(old._lbPageCount || 1) > 0 &&
      Number(old._lbPageIndex || 0) === Number(old._lbPageCount || 1) - 1;
    if (old && old._lbPagesNav) {
      document.removeEventListener("keydown", old._lbPagesNav);
    }
    if (old && old.parentNode) old.parentNode.removeChild(old);
    document.documentElement.classList.remove("denz-lb-open");
    document.body.classList.remove("denz-lb-open");
    if (retFan) {
      showFanAfterLightbox();
      document.addEventListener("keydown", onOverlayKey);
      /* Still in fascikla/izjava lepeza — keep izjave timer running. */
      var fanKeep = document.querySelector(".denz-fan");
      if (fanKeep && fanKeep._readBucket) setActiveReadBucket(fanKeep._readBucket);
    } else {
      var fanLeft = document.querySelector(".denz-fan");
      if (fanLeft && fanLeft._readBucket) setActiveReadBucket(fanLeft._readBucket);
      else setActiveReadBucket(null);
      if (!fanLeft) document.removeEventListener("keydown", onOverlayKey);
    }
    if (usbAfter) {
      /* Close fan first so USB modal is frontmost */
      closeFan();
      setTimeout(openUsbPrintModal, 60);
    }
  }

  function closeFan() {
    if (lbOpenTimer) {
      clearTimeout(lbOpenTimer);
      lbOpenTimer = null;
    }
    var lb = document.querySelector(".denz-lb");
    if (lb && lb.parentNode) lb.parentNode.removeChild(lb);
    document.documentElement.classList.remove("denz-lb-open");
    document.body.classList.remove("denz-lb-open");
    var old = document.querySelector(".denz-fan");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    document.body.classList.remove("denz-fan-open");
    document.removeEventListener("keydown", onOverlayKey);
    activeFanDoc = null;
    setActiveReadBucket(null);
  }

  function pageCaption(doc, index) {
    if (doc.pageLabels && doc.pageLabels[index]) return doc.pageLabels[index];
    return (doc.label || "Dokaz") + " — strana " + (index + 1);
  }

  function shortPickName(doc, index) {
    var cap = pageCaption(doc, index);
    return String(cap || "")
      .replace(/^Izjava\s+/i, "")
      .trim() || String(index + 1);
  }

  function pickRoleTip(doc, index) {
    if (doc.pageTips && doc.pageTips[index]) return doc.pageTips[index];
    var short = shortPickName(doc, index);
    if (PERSON_ROLE_TIP[short]) return PERSON_ROLE_TIP[short];
    return pageCaption(doc, index);
  }

  /** Lepeza (diary / fascikla / WA prints); name/number row below; click → zoom. */
  function openFan(doc) {
    closeLightbox();
    closeFan();
    var initialPages = (doc.pages || []).slice();
    if (!initialPages.length) return;
    activeFanDoc = doc;
    var isFolder = doc.kind === "folder";
    var isWaStack = doc.kind === "wa-stack";

    var overlay = el(
      "div",
      "denz-fan" +
        (isFolder ? " denz-fan--folder" : "") +
        (isWaStack || doc.izjavaOwner ? " denz-fan--wa" : "")
    );
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", doc.label || "Dokazi");
    overlay._readBucket = readBucketFromFanDoc(doc);
    if (overlay._readBucket) setActiveReadBucket(overlay._readBucket);
    else setActiveReadBucket(null);
    var close = el("button", "denz-fan__close", "×");
    close.type = "button";
    close.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      closeFan();
    });

    var stage = el("div", "denz-fan__stage");
    var isIzjavaPair = !!doc.izjavaOwner;
    if (isWaStack || isIzjavaPair) {
      var fanTitle = el(
        "p",
        "denz-fan__title",
        isIzjavaPair
          ? "Izjava: " + doc.izjavaOwner
          : doc.phoneOwner
            ? "Telefon: " + doc.phoneOwner + " — štampa"
            : doc.label || "Štampa WA"
      );
      stage.appendChild(fanTitle);
    }
    var pagesEl = el("div", "denz-fan__pages denz-fan__pages--spread");
    var labelsEl = el(
      "div",
      "denz-fan__labels" + (isFolder ? " denz-fan__labels--names" : "")
    );
    var pages = [];
    var sheetCaptions = [];
    var fanTop = initialPages.length;
    var wraps = [];
    var labelBtns = [];
    var baseRot = [];

    function bringFront(wrap, index) {
      fanTop += 1;
      wrap.style.zIndex = String(fanTop);
      for (var i = 0; i < wraps.length; i++) {
        var on = wraps[i] === wrap;
        wraps[i].classList.toggle("is-front", on);
        var rot = baseRot[i] || 0;
        wraps[i].style.transform = on
          ? "rotate(" + rot + "deg) translateY(-10px)"
          : "rotate(" + rot + "deg)";
      }
      for (var j = 0; j < labelBtns.length; j++) {
        labelBtns[j].classList.toggle(
          "is-active",
          Number(labelBtns[j].dataset.pageIndex) === index
        );
      }
    }

    function zoomPage(src, index) {
      var cap = sheetCaptions[index] || pageCaption(doc, index);
      if (isWaStack) {
        cap =
          (doc.phoneOwner ? "Telefon: " + doc.phoneOwner + " · " : "") +
          "štampa " +
          (index + 1);
      } else if (isIzjavaPair) {
        cap =
          (doc.izjavaOwner ? doc.izjavaOwner + " · " : "") +
          "str. " +
          (index + 1);
      } else if (
        (doc.id === "egypt-fan" || doc.id === "sfinga") &&
        index === 0 &&
        doc.zoomCaption
      ) {
        /* Keep original razglednica lore under lightbox */
        cap = doc.zoomCaption;
      }
      var lbOpts = {
        keepFan: true,
        caption: cap,
        izjavaOwner: doc.izjavaOwner || ""
      };
      /* WA / 2-page izjava: lightbox flips sheets. Fascikla overview = single zoom. */
      if (!isFolder && pages.length > 1) {
        lbOpts.pages = pages.slice();
      }
      if (isWaStack) {
        /* Portrait WA prints — same centered frame for every sheet */
        lbOpts.waZoom = true;
      }
      if (isIzjavaPair && isNikolaIzjavaOwner(doc.izjavaOwner)) {
        lbOpts.triggerUsbOnClose = true;
      }
      openLightboxSoon(src, cap, lbOpts);
    }

    var leftLoad = pages.length;
    var metas = [];

    function finishLayout() {
      var n = wraps.length;
      var isEgyptFan = doc.id === "egypt-fan";
      /* Overlapping stack (offset + rot) — not a side-by-side grid. */
      var spread =
        isWaStack && n === 3 ? 12 : n > 6 ? 18 : n > 3 ? 14 : 10;
      var sizes = [];
      var maxH = 0;
      var maxW = 0;

      if (isEgyptFan) {
        /* Each sheet keeps its own aspect — stacked with peek offsets. */
        var baseH = Math.min(460, Math.max(280, window.innerHeight * 0.5));
        var maxSheet = Math.floor(window.innerWidth * 0.42);
        for (var ei = 0; ei < n; ei++) {
          var er =
            metas[ei] && metas[ei].h ? metas[ei].w / metas[ei].h : 0.75;
          var ew = Math.round(baseH * er);
          var eh = baseH;
          if (ew > maxSheet) {
            ew = maxSheet;
            eh = Math.round(ew / er);
          }
          sizes.push({ w: ew, h: eh });
          if (eh > maxH) maxH = eh;
          if (ew > maxW) maxW = ew;
        }
      } else {
        var ratio = metas[0] && metas[0].h ? metas[0].w / metas[0].h : 0.75;
        var waThree = isWaStack && n === 3;
        var frameH = Math.min(
          waThree ? 500 : n > 6 ? 380 : 460,
          Math.max(280, window.innerHeight * (waThree ? 0.56 : n > 6 ? 0.48 : 0.52))
        );
        var frameW = Math.round(frameH * ratio);
        var maxSheetShared = Math.floor(window.innerWidth * (waThree ? 0.28 : 0.36));
        if (frameW > maxSheetShared) {
          frameW = maxSheetShared;
          frameH = Math.round(frameW / ratio);
        }
        maxH = frameH;
        maxW = frameW;
        for (var si = 0; si < n; si++) {
          sizes.push({ w: frameW, h: frameH });
        }
      }

      var stepX =
        n <= 1
          ? 0
          : Math.max(
              8,
              Math.min(
                Math.round(maxW * (n > 6 ? 0.045 : n > 3 ? 0.07 : 0.1)),
                22
              )
            );
      var stepY =
        n <= 1 ? 0 : Math.max(3, Math.min(Math.round(maxH * 0.012), 8));
      var pad = 28;
      var stackW = maxW + stepX * Math.max(0, n - 1);
      var stackH = maxH + stepY * Math.max(0, n - 1);
      pagesEl.classList.add("denz-fan__pages--stack");
      pagesEl.style.width = stackW + pad * 2 + "px";
      pagesEl.style.height = stackH + pad + "px";
      pagesEl.style.margin = "0 auto";
      for (var j = 0; j < wraps.length; j++) {
        var sz = sizes[j] || sizes[0];
        var ox = Math.round(j * stepX);
        var oy = Math.round(j * stepY);
        wraps[j].style.width = sz.w + "px";
        wraps[j].style.height = sz.h + "px";
        wraps[j].style.left =
          pad + ox + Math.max(0, Math.round((maxW - sz.w) / 2)) + "px";
        wraps[j].style.top =
          10 + oy + Math.max(0, Math.round((maxH - sz.h) / 2)) + "px";
        wraps[j].style.zIndex = String(j + 1);
        var rot =
          n <= 1 ? 0 : -spread / 2 + (spread * j) / Math.max(1, n - 1);
        baseRot[j] = rot;
        wraps[j].style.transform = "rotate(" + rot + "deg)";
      }
    }

    function mountSheet(src, caption, personIndex) {
      var isEgyptScroll =
        doc.id === "egypt-fan" &&
        String(src || "").indexOf("egipatski-simboli-scroll") !== -1;
      var wrap = el(
        "div",
        "denz-fan__page denz-fan__page--diary" +
          (isWaStack || isIzjavaPair ? " denz-fan__page--wa" : "") +
          (isEgyptScroll ? " denz-fan__page--egypt-scroll" : "")
      );
      if (personIndex != null) wrap.dataset.personIndex = String(personIndex);
      wrap.title = caption + " — klik za uvećanje";
      var img = el("img");
      img.alt = caption;
      img.draggable = false;

      var sheetIndex = wraps.length;
      wraps.push(wrap);
      pages.push(src);
      sheetCaptions.push(caption);
      pagesEl.appendChild(wrap);

      wrap.dataset.page = String(sheetIndex + 1);
      leftLoad += 1;
      img.addEventListener("load", function () {
        var ix = wraps.indexOf(wrap);
        metas[ix] = { w: img.naturalWidth, h: img.naturalHeight };
        leftLoad -= 1;
        if (leftLoad <= 0) finishLayout();
      });
      img.addEventListener("error", function () {
        var ix = wraps.indexOf(wrap);
        metas[ix] = { w: 564, h: 752 };
        leftLoad -= 1;
        if (leftLoad <= 0) finishLayout();
      });
      wrap.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        /* Fascikla: 2 papira → preklop 1/2; inače krupni plan. */
        if (isFolder && personIndex != null) {
          openPersonIzjava(personIndex);
          return;
        }
        var ix = wraps.indexOf(wrap);
        bringFront(wrap, ix);
        zoomPage(src, ix);
      });
      img.src = src;
      wrap.appendChild(img);
      return wraps.indexOf(wrap);
    }

    var page2s = (doc.page2s || []).slice();

    /** 2-page izjava → overlapping fan with labels 1 / 2; single → zoom. */
    function openPersonIzjava(personIndex) {
      if (personIndex == null) return;
      var p1 = initialPages[personIndex];
      if (!p1) return;
      var p2 = String(page2s[personIndex] || "").trim();
      var name = pageCaption(doc, personIndex);
      if (!p2) {
        openLightboxSoon(p1, name, { caption: name, keepFan: true });
        return;
      }
      var fanDoc = {
        label: name,
        izjavaOwner: name,
        pages: [p1, p2],
        pageLabels: ["1", "2"]
      };
      setTimeout(function () {
        openFan(fanDoc);
      }, 0);
    }

    leftLoad = 0;
    initialPages.forEach(function (src, i) {
      mountSheet(src, pageCaption(doc, i), isFolder ? i : null);
    });

    /* Fascikla: imena. 2-page izjava / WA: brojevi 1…n. */
    var useNameLabels = isFolder;
    var pickOrder;
    if (isFolder) {
      pickOrder = [];
      for (var qi = 0; qi < initialPages.length; qi++) pickOrder.push(qi);
      pickOrder.sort(function (a, b) {
        return stripDiac(shortPickName(doc, a)).localeCompare(
          stripDiac(shortPickName(doc, b))
        );
      });
    } else {
      pickOrder = initialPages.map(function (_src, i) {
        return i;
      });
    }
    pickOrder.forEach(function (pageIndex) {
      var caption = pageCaption(doc, pageIndex);
      var text = useNameLabels
        ? shortPickName(doc, pageIndex)
        : String(pageIndex + 1);
      var tip = isFolder
        ? pickRoleTip(doc, pageIndex)
        : isIzjavaPair
          ? (doc.izjavaOwner || caption) + " — str. " + (pageIndex + 1)
          : "Uvećaj stranu " + (pageIndex + 1);
      var lab = el(
        "button",
        "denz-fan__label" + (useNameLabels ? " denz-fan__label--name" : ""),
        text
      );
      lab.type = "button";
      lab.dataset.pageIndex = String(pageIndex);
      lab.title = tip;
      lab.setAttribute("aria-label", tip + " — klik za uvećanje");
      lab.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (isFolder) openPersonIzjava(pageIndex);
        else {
          bringFront(wraps[pageIndex], pageIndex);
          zoomPage(pages[pageIndex], pageIndex);
        }
      });
      labelBtns.push(lab);
      labelsEl.appendChild(lab);
    });

    stage.appendChild(pagesEl);
    stage.appendChild(labelsEl);
    overlay.appendChild(close);
    overlay.appendChild(stage);
    var fanBackdropPress = false;
    overlay.addEventListener("pointerdown", function (e) {
      fanBackdropPress = e.target === overlay;
    });
    overlay.addEventListener("pointerup", function (e) {
      if (fanBackdropPress && e.target === overlay) closeFan();
      fanBackdropPress = false;
    });
    document.body.appendChild(overlay);
    document.body.classList.add("denz-fan-open");
    document.addEventListener("keydown", onOverlayKey);
  }

  function buildStackFace(doc) {
    var fan = el("span", "denz-doc__stack");
    if (doc.kind === "folder") {
      fan.classList.add("denz-doc__stack--folder");
      var face = el("img", "denz-doc__folder-face");
      face.src = doc.src;
      face.alt = "";
      face.draggable = false;
      fan.appendChild(face);
      return fan;
    }
    if (doc.kind === "polaroid-deck") {
      fan.classList.add("denz-doc__stack--polaroid-deck");
      var pages = doc.pages || [];
      var show = Math.min(5, pages.length);
      for (var i = 0; i < show; i++) {
        var sheet = el("span", "denz-doc__polaroid-sheet");
        sheet.style.setProperty("--deck-i", String(i));
        sheet.removeAttribute("title");
        var img = el("img");
        img.src = pages[i];
        img.alt = "";
        img.removeAttribute("title");
        img.draggable = false;
        sheet.appendChild(img);
        fan.appendChild(sheet);
      }
      return fan;
    }
    if (doc.kind === "wa-stack") {
      fan.classList.add("denz-doc__stack--wa");
      var waPages = doc.pages || [];
      var waShow = Math.min(4, waPages.length);
      for (var wi = waShow - 1; wi >= 0; wi--) {
        var wsheet = el(
          "img",
          "denz-doc__sheet denz-doc__sheet--wa denz-doc__sheet--" +
            (wi === 0 ? "front" : wi === 1 ? "mid" : "back")
        );
        wsheet.style.setProperty("--wa-i", String(wi));
        wsheet.src = waPages[wi];
        wsheet.alt = "";
        wsheet.draggable = false;
        fan.appendChild(wsheet);
      }
      var clip = el("span", "denz-doc__clip");
      clip.setAttribute("aria-hidden", "true");
      clip.title = "Spajalica";
      fan.appendChild(clip);
      return fan;
    }
    var diaryPages = doc.pages || [];
    var diaryShow = Math.min(3, diaryPages.length);
    for (var di = diaryShow - 1; di >= 0; di--) {
      var dsheet = el(
        "img",
        "denz-doc__sheet denz-doc__sheet--" +
          (di === 0 ? "front" : di === 1 ? "mid" : "back")
      );
      dsheet.src = diaryPages[di];
      dsheet.alt = "";
      dsheet.draggable = false;
      fan.appendChild(dsheet);
    }
    return fan;
  }

  function closePolaroidGrid() {
    var existing = document.getElementById("denz-polaroid-grid");
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
    document.body.classList.remove("denz-polaroid-grid-open");
    document.removeEventListener("keydown", onPolaroidGridKey);
  }

  function onPolaroidGridKey(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      closePolaroidGrid();
    }
  }

  function openPolaroidGrid(doc) {
    closeLightbox();
    closeFan();
    closePolaroidGrid();

    var overlay = el("div", "denz-polaroid-grid");
    overlay.id = "denz-polaroid-grid";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", doc.label || "Osumnjičeni");

    var close = el("button", "denz-polaroid-grid__close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Zatvori");
    close.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      closePolaroidGrid();
    });

    var grid = el("div", "denz-polaroid-grid__grid");
    var pages = doc.pages || [];
    var labels = doc.pageLabels || [];
    pages.forEach(function (src, i) {
      var name = labels[i] || "";
      var card = el("figure", "denz-polaroid-grid__card");
      card.removeAttribute("title");
      card.style.cursor = "zoom-in";
      card.title = (name || "Osumnjičeni") + " — klik za zum";
      var cimg = el("img");
      cimg.src = src;
      cimg.alt = name;
      cimg.removeAttribute("title");
      cimg.draggable = false;
      card.appendChild(cimg);
      if (name) {
        var cap = el("figcaption", "denz-polaroid-grid__name", name);
        cap.removeAttribute("title");
        card.appendChild(cap);
      }
      card.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        openLightboxSoon(src, name || doc.label || "Osumnjičeni", {
          caption: name || ""
        });
      });
      if (name && name !== "Dejan Jovanović") {
        var accuse = el("button", "denz-polaroid-grid__accuse", "Označi kao ubicu");
        accuse.type = "button";
        accuse.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          accuseKiller(name);
        });
        card.appendChild(accuse);
      }
      grid.appendChild(card);
    });

    overlay.appendChild(close);
    overlay.appendChild(grid);

    var backdropPress = false;
    overlay.addEventListener("pointerdown", function (e) {
      backdropPress = e.target === overlay;
    });
    overlay.addEventListener("pointerup", function (e) {
      if (backdropPress && e.target === overlay) closePolaroidGrid();
      backdropPress = false;
    });

    document.body.appendChild(overlay);
    document.body.classList.add("denz-polaroid-grid-open");
    document.addEventListener("keydown", onPolaroidGridKey);
  }

  function closeOdnosaPuzzle() {
    var existing = document.getElementById("denz-odnosa");
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
    document.body.classList.remove("denz-odnosa-open");
    document.removeEventListener("keydown", onOdnosaKey);
  }

  function onOdnosaKey(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeOdnosaPuzzle();
    }
  }

  function shuffleCopy(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function readOdnosaPlaced() {
    var map = readJson(STORAGE_ODNOSA);
    /* lb75: Nikol → Nikola id migrate */
    if (map["asistent-nikol"]) {
      map["asistent-nikola"] = map["asistent-nikol"] === "nikol" ? "nikola" : map["asistent-nikol"];
      delete map["asistent-nikol"];
    }
    Object.keys(map).forEach(function (k) {
      if (map[k] === "nikol") map[k] = "nikola";
    });
    /* Drop stale/wrong slots so remapped circles stay snap-able */
    var valid = {};
    ODNOSA_SLOTS.forEach(function (s) {
      valid[s.id] = s.personId;
    });
    Object.keys(map).forEach(function (k) {
      if (!valid[k] || map[k] !== valid[k]) delete map[k];
    });
    return map;
  }

  function writeOdnosaPlaced(map) {
    writeJson(STORAGE_ODNOSA, map || {});
  }

  function isOdnosaPuzzleSolved() {
    if (storageGet(STORAGE_ODNOSA_DONE, "") === "1") return true;
    var placed = readOdnosaPlaced();
    for (var i = 0; i < ODNOSA_SLOTS.length; i++) {
      var s = ODNOSA_SLOTS[i];
      if (placed[s.id] !== s.personId) return false;
    }
    storageSet(STORAGE_ODNOSA_DONE, "1");
    return true;
  }

  function markOdnosaPuzzleSolved() {
    storageSet(STORAGE_ODNOSA_DONE, "1");
  }

  function isKutijaOpen() {
    return storageGet(STORAGE_KUTIJA_OPEN, "") === "1";
  }

  function setKutijaOpen(open) {
    storageSet(STORAGE_KUTIJA_OPEN, open ? "1" : "");
    if (open) refreshFoundChecklist();
  }

  /** Key never relocates into/onto the box — always baked desk pose. */
  function restoreKutijaKeyDeskPose() {
    var home = DEFAULT_POSES["kutija-kljuc"];
    if (!home) return;
    var live = readJson(STORAGE_POS);
    if (live["kutija-kljuc"]) {
      delete live["kutija-kljuc"];
      writeJson(STORAGE_POS, live);
    }
  }

  function kutijaDeskSrc() {
    return isKutijaOpen() ? KUTIJA_OPEN : KUTIJA_CLOSED;
  }

  function isSoljaOnFleka() {
    return storageGet(STORAGE_SOLJA_ON_FLEKA, "") === "1";
  }

  function setSoljaOnFleka(on) {
    storageSet(STORAGE_SOLJA_ON_FLEKA, on ? "1" : "");
    if (on) refreshFoundChecklist();
  }

  function isLicnaOnDesk() {
    return storageGet(STORAGE_LICNA_ON_DESK, "") === "1";
  }

  function setLicnaOnDesk(on) {
    storageSet(STORAGE_LICNA_ON_DESK, on ? "1" : "");
  }

  function isNikolaUsbDone() {
    return storageGet(STORAGE_NIKOLA_USB_DONE, "") === "1";
  }

  function setNikolaUsbDone(on) {
    storageSet(STORAGE_NIKOLA_USB_DONE, on ? "1" : "");
    if (on) refreshFoundChecklist();
  }

  function isUsbOnDesk() {
    return storageGet(STORAGE_USB_ON_DESK, "") === "1";
  }

  function setUsbOnDesk(on) {
    storageSet(STORAGE_USB_ON_DESK, on ? "1" : "");
    if (on) refreshFoundChecklist();
  }

  function isNikolaIzjavaOwner(name) {
    return /nikola/i.test(String(name || ""));
  }

  function showDeskCloud(text, ms) {
    var old = document.querySelector(".denz-desk-cloud");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var cloud = el("div", "denz-desk-cloud", text);
    cloud.setAttribute("role", "status");
    document.body.appendChild(cloud);
    requestAnimationFrame(function () {
      cloud.classList.add("is-in");
    });
    setTimeout(function () {
      cloud.classList.remove("is-in");
      cloud.classList.add("is-out");
      setTimeout(function () {
        if (cloud.parentNode) cloud.parentNode.removeChild(cloud);
      }, 420);
    }, ms || 4200);
  }

  function closeUsbPrintModal() {
    var old = document.querySelector(".denz-usb-modal");
    if (old && old._usbKey) {
      document.removeEventListener("keydown", old._usbKey);
    }
    if (old && old.parentNode) old.parentNode.removeChild(old);
    document.body.classList.remove("denz-usb-open");
  }

  var USB_CLOUD_CODE = "6371";

  /** Place USB stick on clear wood; Cloud šifra 6371 → Print → lična karta. */
  function openUsbPrintModal() {
    if (isNikolaUsbDone() || isLicnaOnDesk()) return;
    closeUsbPrintModal();
    closeFan();
    if (!isUsbOnDesk()) {
      setUsbOnDesk(true);
      var deskRoot =
        document.getElementById("denz-desk-root") ||
        document.getElementById("fpi-desk-root");
      if (deskRoot) mountDesk(deskRoot);
    }

    var overlay = el("div", "denz-usb-modal");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "USB — štampa");

    var closeBtn = el("button", "denz-usb-modal__close", "×");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Zatvori");
    closeBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      closeUsbPrintModal();
    });

    var stage = el("div", "denz-usb-modal__stage");
    var img = el("img", "denz-usb-modal__img");
    img.src = USB_CLOSEUP;
    img.alt = "USB memorija";
    img.draggable = false;

    var cloud = el(
      "div",
      "denz-usb-modal__cloud",
      "Uspeli smo da sačuvamo sliku na klaudu što nam je Nikola poslao pre nego što je obrisao"
    );
    cloud.setAttribute("role", "status");

    var gate = el("div", "denz-usb-modal__gate");
    gate.appendChild(el("p", "denz-usb-modal__gate-label", "Šifra na Cloudu"));
    var inp = el("input", "denz-usb-modal__code");
    inp.type = "text";
    inp.inputMode = "numeric";
    inp.autocomplete = "off";
    inp.placeholder = "••••";
    inp.setAttribute("aria-label", "Šifra na Cloudu");
    var unlockBtn = el("button", "denz-usb-modal__unlock", "Otključaj");
    unlockBtn.type = "button";
    var err = el("p", "denz-usb-modal__err", "");
    gate.appendChild(inp);
    gate.appendChild(unlockBtn);
    gate.appendChild(err);

    var printBtn = el("button", "denz-usb-modal__print", "Print");
    printBtn.type = "button";
    printBtn.hidden = true;
    printBtn.disabled = true;

    function unlockCloud() {
      var val = String(inp.value || "").replace(/\s+/g, "");
      if (val !== USB_CLOUD_CODE) {
        err.textContent = "Pogrešna šifra.";
        try {
          inp.focus();
          inp.select();
        } catch (eFocus) { /* ignore */ }
        return;
      }
      err.textContent = "";
      gate.hidden = true;
      printBtn.hidden = false;
      printBtn.disabled = false;
      try {
        printBtn.focus();
      } catch (ePrint) { /* ignore */ }
    }

    unlockBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      unlockCloud();
    });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        unlockCloud();
      }
    });

    printBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (printBtn.disabled || printBtn.hidden) return;
      setNikolaUsbDone(true);
      setLicnaOnDesk(true);
      /* USB prop leaves the desk immediately after successful Print. */
      setUsbOnDesk(false);
      closeUsbPrintModal();
      showDeskCloud("Koleginica je donela odštampani papir.", 4500);
      var root =
        document.getElementById("denz-desk-root") ||
        document.getElementById("fpi-desk-root");
      if (root) mountDesk(root);
      else {
        var usbNode = document.querySelector('.denz-doc[data-doc-key="usb"]');
        if (usbNode && usbNode.parentNode) usbNode.parentNode.removeChild(usbNode);
      }
    });

    stage.appendChild(img);
    stage.appendChild(cloud);
    stage.appendChild(gate);
    stage.appendChild(printBtn);
    overlay.appendChild(closeBtn);
    overlay.appendChild(stage);
    document.body.appendChild(overlay);
    document.body.classList.add("denz-usb-open");

    function onUsbKey(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeUsbPrintModal();
      }
    }
    overlay._usbKey = onUsbKey;
    document.addEventListener("keydown", onUsbKey);

    try {
      inp.focus();
    } catch (errFocus) { /* ignore */ }
  }

  /** Cup home = over key; snap = fleka pose. */
  function soljaCoverPose() {
    return DEFAULT_POSES.solja || {
      left: 90.2,
      top: 39.8,
      width: 8.2,
      height: 8.4,
      rotate: -6,
      skewX: 0,
      skewY: 0,
      z: 730
    };
  }

  /** Cup snapped onto fleka — DEFAULT final bake 1:1 (LS override only if authored after). */
  function soljaFlekaPose() {
    var authored = readJson(STORAGE_SOLJA_FLEKA);
    var baked = readJson(STORAGE_BAKED);
    var snap = DEFAULT_POSES["solja-fleka"];
    if (authored && authored.left != null) snap = authored;
    else if (baked["solja-fleka"] && baked["solja-fleka"].left != null) snap = baked["solja-fleka"];
    if (snap && snap.left != null) {
      return {
        left: snap.left,
        top: snap.top,
        width: snap.width,
        height: snap.height,
        rotate: snap.rotate,
        skewX: snap.skewX,
        skewY: snap.skewY,
        z: snap.z
      };
    }
    var f = DEFAULT_POSES.fleka || {};
    var s = soljaCoverPose();
    return {
      left: f.left != null ? f.left : 78.2,
      top: f.top != null ? f.top - 1.2 : 53.2,
      width: s.width,
      height: s.height,
      rotate: s.rotate,
      skewX: 0,
      skewY: 0,
      z: Math.max(s.z || 760, (f.z || 705) + 5)
    };
  }

  /** Instant lift off the key so ključ shows on pointerdown (before drag threshold). */
  function liftSoljaRevealKey(node, scene, layer) {
    var cover = soljaCoverPose();
    var lifted = {
      left: Math.min(92, cover.left + 3.5),
      top: Math.max(-2, cover.top - 14)
    };
    node._denzPose.left = lifted.left;
    node._denzPose.top = lifted.top;
    applyPoseStyle(node, node._denzPose, scene);
    node.classList.add("is-solja-lifted");
    var keyNode = layer && layer.querySelector('[data-doc-key="kutija-kljuc"]');
    if (keyNode) {
      keyNode.classList.add("is-key-revealed");
      if (keyNode._denzPose) {
        keyNode.style.zIndex = String(Math.max(keyNode._denzPose.z || 716, 720));
      }
    }
    return lifted;
  }

  function clearSoljaLiftClass(node, layer) {
    if (node) node.classList.remove("is-solja-lifted");
    var keyNode = layer && layer.querySelector('[data-doc-key="kutija-kljuc"]');
    if (keyNode) keyNode.classList.remove("is-key-revealed");
  }

  function hitDocKeyAt(layer, docKey, clientX, clientY) {
    var node = layer.querySelector('[data-doc-key="' + docKey + '"]');
    if (!node || node.classList.contains("is-odnosa-hidden")) return false;
    var r = node.getBoundingClientRect();
    return (
      clientX >= r.left &&
      clientX <= r.right &&
      clientY >= r.top &&
      clientY <= r.bottom
    );
  }

  function slotById(slotId) {
    for (var i = 0; i < ODNOSA_SLOTS.length; i++) {
      if (ODNOSA_SLOTS[i].id === slotId) return ODNOSA_SLOTS[i];
    }
    return null;
  }

  function defaultOdnosaPose(slot) {
    return {
      left: slot.cx,
      top: slot.cy,
      rotate: -2,
      width: ODNOSA_CARD_W
    };
  }

  /** Locked: DEFAULT then baked then slot center. Unlocked: live → DEFAULT → baked → center. */
  function resolveOdnosaPose(slotId) {
    var slot = slotById(slotId);
    if (!slot) return { left: 50, top: 50, rotate: -2, width: ODNOSA_CARD_W };
    var locked = isLayoutLocked();
    var live = readJson(STORAGE_ODNOSA_POSES);
    var baked = readJson(STORAGE_ODNOSA_BAKED);
    var code = DEFAULT_ODNOSA_POSES[slotId];
    var src = null;
    if (locked && code) src = code;
    else if (!locked && live[slotId]) src = live[slotId];
    else if (code) src = code;
    else if (baked[slotId]) src = baked[slotId];
    else src = defaultOdnosaPose(slot);
    return {
      left: src.left != null ? src.left : slot.cx,
      top: src.top != null ? src.top : slot.cy,
      rotate: src.rotate != null ? src.rotate : -2,
      width: src.width != null ? src.width : ODNOSA_CARD_W
    };
  }

  function writeOdnosaPose(slotId, pose) {
    var live = readJson(STORAGE_ODNOSA_POSES);
    live[slotId] = {
      left: Math.round(pose.left * 100) / 100,
      top: Math.round(pose.top * 100) / 100,
      rotate: pose.rotate != null ? Math.round(pose.rotate * 10) / 10 : -2,
      width: pose.width != null ? Math.round(pose.width * 100) / 100 : ODNOSA_CARD_W
    };
    writeJson(STORAGE_ODNOSA_POSES, live);
    return live[slotId];
  }

  /** Snapshot placed cards from open overlay (or live LS) into baked + live. */
  function bakeOdnosaPoses() {
    var overlay = document.getElementById("denz-odnosa");
    var map = readJson(STORAGE_ODNOSA_POSES);
    if (overlay) {
      var cards = overlay.querySelectorAll(".denz-odnosa__card.is-placed[data-slot-id]");
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var sid = card.getAttribute("data-slot-id");
        if (!sid) continue;
        var left = parseFloat(card.style.left);
        var top = parseFloat(card.style.top);
        var width = parseFloat(card.style.width);
        var rot = -2;
        var m = /rotate\(([-\d.]+)deg\)/.exec(card.style.transform || "");
        if (m) rot = parseFloat(m[1]);
        if (!isNaN(left) && !isNaN(top)) {
          map[sid] = {
            left: left,
            top: top,
            rotate: isNaN(rot) ? -2 : rot,
            width: !isNaN(width) ? width : ODNOSA_CARD_W
          };
        }
      }
    }
    writeJson(STORAGE_ODNOSA_POSES, map);
    writeJson(STORAGE_ODNOSA_BAKED, map);
    return map;
  }

  /** Zoom panel: 5 polaroids/side, drag onto diagram circles. */
  function openOdnosaPuzzle() {
    closeLightbox();
    closeFan();
    closePolaroidGrid();
    closeOdnosaPuzzle();

    var editing = !isLayoutLocked();
    var placed = readOdnosaPlaced();
    var placedPerson = {};
    Object.keys(placed).forEach(function (slotId) {
      placedPerson[placed[slotId]] = slotId;
    });

    var overlay = el("div", "denz-odnosa" + (editing ? " is-edit" : ""));
    overlay.id = "denz-odnosa";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Međusobni odnosi");

    var close = el("button", "denz-odnosa__close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Zatvori");
    close.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      closeOdnosaPuzzle();
    });

    var title = el("h2", "denz-odnosa__title", "Međusobni odnosi");
    /* Player view: no subtitle. Edit mode keeps a short authoring hint. */
    var hint = editing
      ? el(
          "p",
          "denz-odnosa__hint",
          "Otključano — prevuci na krug, pa pomeraj snimljene polaroide · Zaključaj = bake"
        )
      : null;

    var layout = el("div", "denz-odnosa__layout");
    var railL = el("div", "denz-odnosa__rail denz-odnosa__rail--left");
    var boardWrap = el("div", "denz-odnosa__board-wrap");
    var board = el("div", "denz-odnosa__board");
    var boardImg = el("img", "denz-odnosa__board-img");
    boardImg.src = ODNOSA_BOARD;
    boardImg.alt = "";
    boardImg.draggable = false;
    board.appendChild(boardImg);
    var slotsLayer = el("div", "denz-odnosa__slots");
    board.appendChild(slotsLayer);
    var placedLayer = el("div", "denz-odnosa__placed");
    board.appendChild(placedLayer);
    boardWrap.appendChild(board);
    var railR = el("div", "denz-odnosa__rail denz-odnosa__rail--right");

    var slotEls = {};
    ODNOSA_SLOTS.forEach(function (slot) {
      var s = el("div", "denz-odnosa__slot");
      s.dataset.slotId = slot.id;
      s.style.left = slot.cx + "%";
      s.style.top = slot.cy + "%";
      /* width % of board; height matched via aspect-ratio 1 (circle) */
      s.style.width = slot.r * 2 + "%";
      slotsLayer.appendChild(s);
      slotEls[slot.id] = s;
    });

    var peopleById = {};
    ODNOSA_PEOPLE.forEach(function (p) {
      peopleById[p.id] = p;
    });

    var deck = shuffleCopy(ODNOSA_PEOPLE).filter(function (p) {
      return !placedPerson[p.id];
    });
    var leftPeople = deck.slice(0, Math.ceil(deck.length / 2));
    var rightPeople = deck.slice(Math.ceil(deck.length / 2));

    function makeCard(person) {
      var card = el("figure", "denz-odnosa__card");
      card.dataset.personId = person.id;
      card.setAttribute("aria-label", "Polaroid");
      var img = el("img");
      img.src = person.src;
      img.alt = "";
      img.draggable = false;
      card.appendChild(img);
      var cap = el("figcaption", "denz-odnosa__name");
      cap.hidden = true;
      card.appendChild(cap);
      return card;
    }

    function revealName(card, person) {
      var cap = card.querySelector(".denz-odnosa__name");
      if (!cap) return;
      cap.textContent = person.name;
      cap.hidden = false;
      card.classList.add("is-solved");
      card.setAttribute("aria-label", person.name);
    }

    function applyPlacedStyle(card, pose) {
      card.style.left = pose.left + "%";
      card.style.top = pose.top + "%";
      card.style.width = pose.width + "%";
      /* -38% Y: center photo (not whole polaroid) on the circle */
      card.style.transform =
        "translate(-50%, -38%) rotate(" + pose.rotate + "deg)";
      card.style.zIndex = "";
    }

    function placeCardInSlot(card, slotId, person, opts) {
      var slotEl = slotEls[slotId];
      if (!slotEl) return;
      var pose = resolveOdnosaPose(slotId);
      /* Fresh snap with no saved pose → land on circle center */
      if (opts && opts.freshSnap) {
        var live = readJson(STORAGE_ODNOSA_POSES);
        if (!live[slotId] && !DEFAULT_ODNOSA_POSES[slotId]) {
          pose = defaultOdnosaPose(slotById(slotId));
        }
      }
      card.classList.add("is-placed");
      card.dataset.slotId = slotId;
      applyPlacedStyle(card, pose);
      placedLayer.appendChild(card);
      slotEl.classList.add("is-filled");
      revealName(card, person);
      placed[slotId] = person.id;
      writeOdnosaPlaced(placed);
      if (editing) bindPlacedDrag(card, slotId);
      if (Object.keys(placed).length >= ODNOSA_SLOTS.length && isOdnosaPuzzleSolved()) {
        markOdnosaPuzzleSolved();
        refreshOdnosaGateDocs();
      }
    }

    function returnCardHome(card, homeRail, homeIndex) {
      card.classList.remove("is-dragging");
      card.style.left = "";
      card.style.top = "";
      card.style.width = "";
      card.style.transform = "";
      card.style.zIndex = "";
      var kids = homeRail.children;
      if (homeIndex >= kids.length) homeRail.appendChild(card);
      else homeRail.insertBefore(card, kids[homeIndex] || null);
    }

    function hitSlot(clientX, clientY) {
      var br = board.getBoundingClientRect();
      if (!br.width || !br.height) return null;
      var best = null;
      var bestD = Infinity;
      ODNOSA_SLOTS.forEach(function (slot) {
        var sx = br.left + (slot.cx / 100) * br.width;
        var sy = br.top + (slot.cy / 100) * br.height;
        var rad = (slot.r / 100) * br.width;
        var dx = clientX - sx;
        var dy = clientY - sy;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d <= rad && d < bestD) {
          bestD = d;
          best = slot;
        }
      });
      return best;
    }

    function bindPlacedDrag(card, slotId) {
      if (!editing) return;
      var drag = null;
      card.addEventListener("pointerdown", function (e) {
        if (e.button != null && e.button !== 0) return;
        if (!card.classList.contains("is-placed")) return;
        e.preventDefault();
        e.stopPropagation();
        var br = board.getBoundingClientRect();
        var pose = resolveOdnosaPose(slotId);
        /* Prefer live style if mid-drag values already on card */
        var curLeft = parseFloat(card.style.left);
        var curTop = parseFloat(card.style.top);
        if (!isNaN(curLeft) && !isNaN(curTop)) {
          pose.left = curLeft;
          pose.top = curTop;
        }
        drag = {
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          origLeft: pose.left,
          origTop: pose.top,
          boardW: Math.max(1, br.width),
          boardH: Math.max(1, br.height),
          rotate: pose.rotate,
          width: pose.width
        };
        card.classList.add("is-repositioning");
        card.style.zIndex = "30";
        try {
          card.setPointerCapture(e.pointerId);
        } catch (err) { /* ignore */ }
      });

      card.addEventListener("pointermove", function (e) {
        if (!drag || e.pointerId !== drag.pointerId) return;
        var dx = ((e.clientX - drag.startX) / drag.boardW) * 100;
        var dy = ((e.clientY - drag.startY) / drag.boardH) * 100;
        var left = Math.max(2, Math.min(98, drag.origLeft + dx));
        var top = Math.max(2, Math.min(98, drag.origTop + dy));
        applyPlacedStyle(card, {
          left: left,
          top: top,
          rotate: drag.rotate,
          width: drag.width
        });
        card.style.zIndex = "30";
      });

      function endRepo(e) {
        if (!drag || (e && e.pointerId !== drag.pointerId)) return;
        var left = parseFloat(card.style.left);
        var top = parseFloat(card.style.top);
        writeOdnosaPose(slotId, {
          left: left,
          top: top,
          rotate: drag.rotate,
          width: drag.width
        });
        drag = null;
        card.classList.remove("is-repositioning");
        card.style.zIndex = "";
      }

      card.addEventListener("pointerup", endRepo);
      card.addEventListener("pointercancel", endRepo);
    }

    function bindDrag(card, person, homeRail) {
      var drag = null;
      card.addEventListener("pointerdown", function (e) {
        if (e.button != null && e.button !== 0) return;
        if (card.classList.contains("is-placed")) return;
        e.preventDefault();
        e.stopPropagation();
        var homeIndex = Array.prototype.indexOf.call(homeRail.children, card);
        var rect = card.getBoundingClientRect();
        drag = {
          pointerId: e.pointerId,
          ox: e.clientX - rect.left,
          oy: e.clientY - rect.top,
          homeRail: homeRail,
          homeIndex: homeIndex < 0 ? homeRail.children.length : homeIndex,
          w: rect.width,
          h: rect.height
        };
        card.classList.add("is-dragging");
        card.style.width = rect.width + "px";
        card.style.zIndex = "40";
        overlay.appendChild(card);
        card.style.left = rect.left + "px";
        card.style.top = rect.top + "px";
        try {
          card.setPointerCapture(e.pointerId);
        } catch (err) { /* ignore */ }
      });

      card.addEventListener("pointermove", function (e) {
        if (!drag || e.pointerId !== drag.pointerId) return;
        card.style.left = e.clientX - drag.ox + "px";
        card.style.top = e.clientY - drag.oy + "px";
      });

      function endDrag(e) {
        if (!drag || (e && e.pointerId !== drag.pointerId)) return;
        var cr = card.getBoundingClientRect();
        var cx = cr.left + cr.width / 2;
        var cy = cr.top + cr.height / 2;
        var slot = hitSlot(cx, cy);
        var homeRailRef = drag.homeRail;
        var homeIndex = drag.homeIndex;
        drag = null;
        card.style.width = "";
        card.classList.remove("is-dragging");

        var ok =
          slot &&
          slot.personId === person.id &&
          !placed[slot.id];
        if (ok) {
          placeCardInSlot(card, slot.id, person, { freshSnap: true });
        } else {
          card.classList.add("is-returning");
          returnCardHome(card, homeRailRef, homeIndex);
          window.setTimeout(function () {
            card.classList.remove("is-returning");
          }, 280);
        }
      }

      card.addEventListener("pointerup", endDrag);
      card.addEventListener("pointercancel", endDrag);
    }

    leftPeople.forEach(function (p) {
      var card = makeCard(p);
      railL.appendChild(card);
      bindDrag(card, p, railL);
    });
    rightPeople.forEach(function (p) {
      var card = makeCard(p);
      railR.appendChild(card);
      bindDrag(card, p, railR);
    });

    /* Restore previously solved placements */
    ODNOSA_SLOTS.forEach(function (slot) {
      var pid = placed[slot.id];
      if (!pid || pid !== slot.personId) return;
      var person = peopleById[pid];
      if (!person) return;
      var card = makeCard(person);
      placeCardInSlot(card, slot.id, person);
    });

    layout.appendChild(railL);
    layout.appendChild(boardWrap);
    layout.appendChild(railR);
    overlay.appendChild(close);
    overlay.appendChild(title);
    if (hint) overlay.appendChild(hint);
    overlay.appendChild(layout);

    document.body.appendChild(overlay);
    document.body.classList.add("denz-odnosa-open");
    document.addEventListener("keydown", onOdnosaKey);
  }

  /** Fan: route postcard + hieroglifi (desk = DOC.1M collage). */
  function egyptClueFanDoc() {
    return {
      id: "egypt-fan",
      label: "Egipat",
      pages: [EGIPAT_ROUTE_SRC, EGIPAT_SCROLL_SRC],
      pageLabels: ["Razglednica — ruta", "Egipatski simboli"],
      zoomCaption:
        "Pronađeno u spavaćoj sobi žrtve. Smatra se da je neka vrsta enkripcije korišćena za otvaranje zaštićenog fajla."
    };
  }

  function readNoteAlarmDocs() {
    return readJson(STORAGE_NOTEALARM) || {};
  }

  function writeNoteAlarmDocs(map) {
    writeJson(STORAGE_NOTEALARM, map || {});
  }

  function isNoteAlarmDocOpen(id) {
    return !!readNoteAlarmDocs()[id];
  }

  function unlockNoteAlarmDoc(id) {
    var map = readNoteAlarmDocs();
    map[id] = 1;
    writeNoteAlarmDocs(map);
    refreshFoundChecklist();
  }

  function isNoteAlarmUnlocked() {
    return storageGet(STORAGE_NOTEALARM_PIN, "") === "1";
  }

  function setNoteAlarmUnlocked(on) {
    storageSet(STORAGE_NOTEALARM_PIN, on ? "1" : "0");
  }

  /**
   * Checklist pored stola (ne u telefonu). Auto ✓ — 12 slotova:
   * mapa, telefon, solja, kutija, USB, dnevnik 1/2/3,
   * read-izjave (≥20 min), read-obdukcija (≥5 min), play-60 (≥60 min),
   * docs-1x (svaki dostupni tracked doc ≥1 otvaranje).
   * Ubica NIJE na listi — posle svih ✓ nestaje check, ispod spila „označi ubicu“.
   */
  var FOUND_SLOTS = [
    { id: "mapa", label: "Mapa" },
    { id: "telefon", label: "Telefon" },
    { id: "solja", label: "Šolja" },
    { id: "kutija", label: "Kutija" },
    { id: "usb", label: "USB" },
    { id: "doc1", label: "Dnevnik 1" },
    { id: "doc2", label: "Dnevnik 2" },
    { id: "doc3", label: "Dnevnik 3" },
    { id: "read-izjave", label: "Izjave 20min" },
    { id: "read-obdukcija", label: "Obdukcija 5min" },
    { id: "play-60", label: "Igra 60min" },
    { id: "docs-1x", label: "Docs 1×" }
  ];

  var activeReadBucket = null;
  var readStartedAt = null;
  var readTickTimer = null;
  var playStartedAt = null;
  var playTickTimer = null;

  /**
   * docs-1x = paper evidence opened ≥1× (not props / phones / end seals).
   * Excluded blockers that never got a fair view count:
   * - priznanje (reveal, sealed until end)
   * - kutija (opens via key drop — no click/recordDocView; own checklist slot)
   * - mapa-odnosa-papir (odnosaGate duplicate of mapa-odnosa after puzzle)
   */
  function isViewTrackedDoc(doc) {
    if (!doc) return false;
    if (doc.kind === "usb-stick" || doc.kind === "kutija-key" || doc.kind === "solja-cup") {
      return false;
    }
    if (doc.id === "fleka" || doc.id === "kutija") return false;
    if (doc.reveal) return false;
    if (doc.odnosaGate || doc.id === "mapa-odnosa-papir") return false;
    /* Not on desk yet */
    if (doc.licnaReveal && !isLicnaOnDesk()) return false;
    /* Suspect deck + any phone / WA print / NoteAlarm tablet */
    if (doc.id === "osumnjiceni" || doc.kind === "polaroid-deck") return false;
    if (doc.id === "notealarm-tablet" || doc.paper === "phone") return false;
    if (
      doc.id === "wa-telefon-milan" ||
      doc.kind === "wa-stack" ||
      doc.phoneOwner ||
      doc.paper === "wa-print"
    ) {
      return false;
    }
    var id = String(doc.id || "");
    if (
      id.indexOf("telefon") !== -1 ||
      id.indexOf("phone") !== -1 ||
      id.indexOf("notealarm") !== -1
    ) {
      return false;
    }
    return true;
  }

  function viewTrackedDocs() {
    return DOCS.filter(isViewTrackedDoc);
  }

  function readDocViews() {
    return readJson(STORAGE_DOC_VIEWS) || {};
  }

  function writeDocViews(obj) {
    writeJson(STORAGE_DOC_VIEWS, obj || {});
  }

  function getDocViewCount(id) {
    return Number(readDocViews()[id] || 0) || 0;
  }

  /** Docs still below DOC_VIEW_MIN — for debug / sync. */
  function docs1xMissing() {
    return viewTrackedDocs()
      .filter(function (doc) {
        return getDocViewCount(docKey(doc)) < DOC_VIEW_MIN;
      })
      .map(function (doc) {
        return docKey(doc);
      });
  }

  function allDocsViewedOnce() {
    return viewTrackedDocs().length > 0 && docs1xMissing().length === 0;
  }

  function syncDocViewMarks() {
    if (allDocsViewedOnce()) markFound("docs-1x");
    else refreshFoundChecklist();
  }

  /** +1 open when player opens zoom / lepeza / lightbox / NoteAlarm / odnosa puzzle. */
  function recordDocView(doc) {
    if (!isViewTrackedDoc(doc)) return;
    var id = docKey(doc);
    var map = readDocViews();
    map[id] = (Number(map[id] || 0) || 0) + 1;
    writeDocViews(map);
    syncDocViewMarks();
  }

  function getPlayMs() {
    var n = Number(storageGet(STORAGE_PLAY_MS, "0")) || 0;
    if (playStartedAt) n += Math.max(0, Date.now() - playStartedAt);
    return n;
  }

  function flushPlayClock() {
    if (!playStartedAt) return;
    var elapsed = Math.max(0, Date.now() - playStartedAt);
    playStartedAt = null;
    if (elapsed <= 0) return;
    var n = (Number(storageGet(STORAGE_PLAY_MS, "0")) || 0) + elapsed;
    storageSet(STORAGE_PLAY_MS, String(n));
    syncPlayMark();
  }

  function syncPlayMark() {
    if (getPlayMs() >= PLAY_TARGET_MS) markFound("play-60");
    else refreshFoundChecklist();
  }

  function stopPlayTick() {
    if (playTickTimer) {
      clearInterval(playTickTimer);
      playTickTimer = null;
    }
  }

  function startPlayClock() {
    if (document.hidden) return;
    if (!playStartedAt) playStartedAt = Date.now();
    if (!playTickTimer) {
      playTickTimer = setInterval(function () {
        if (!playStartedAt) return;
        syncPlayMark();
      }, 10000);
    }
    syncPlayMark();
  }

  function pausePlayClock() {
    flushPlayClock();
    stopPlayTick();
  }

  function readFoundMarks() {
    return readJson(STORAGE_FOUND) || {};
  }

  function markFound(id) {
    if (!id) return;
    var map = readFoundMarks();
    if (map[id]) return;
    map[id] = 1;
    writeJson(STORAGE_FOUND, map);
    refreshFoundChecklist();
  }

  function isFoundMarked(id) {
    return !!readFoundMarks()[id];
  }

  function readReadTimeStore() {
    return readJson(STORAGE_READ_TIME) || {};
  }

  function writeReadTimeStore(obj) {
    writeJson(STORAGE_READ_TIME, obj || {});
  }

  function getReadMs(bucket) {
    var store = readReadTimeStore();
    var n = Number(store[bucket] || 0) || 0;
    if (activeReadBucket === bucket && readStartedAt) {
      n += Math.max(0, Date.now() - readStartedAt);
    }
    return n;
  }

  function flushActiveReadBucket() {
    if (!activeReadBucket || !readStartedAt) {
      readStartedAt = null;
      return;
    }
    var bucket = activeReadBucket;
    var elapsed = Math.max(0, Date.now() - readStartedAt);
    readStartedAt = null;
    if (elapsed <= 0) return;
    var store = readReadTimeStore();
    store[bucket] = (Number(store[bucket] || 0) || 0) + elapsed;
    writeReadTimeStore(store);
    syncReadTimeMarks();
  }

  function syncReadTimeMarks() {
    if (getReadMs("izjave") >= READ_IZJAVE_MS) markFound("read-izjave");
    if (getReadMs("obdukcija") >= READ_OBDUKCIJA_MS) markFound("read-obdukcija");
    refreshFoundChecklist();
  }

  function stopReadTick() {
    if (readTickTimer) {
      clearInterval(readTickTimer);
      readTickTimer = null;
    }
  }

  function startReadTick() {
    if (readTickTimer) return;
    readTickTimer = setInterval(function () {
      if (!activeReadBucket || !readStartedAt) return;
      syncReadTimeMarks();
    }, 5000);
  }

  /** Start/switch reading timer bucket, or null to pause. */
  function setActiveReadBucket(bucket) {
    if (bucket && activeReadBucket === bucket && readStartedAt) {
      startReadTick();
      return;
    }
    flushActiveReadBucket();
    activeReadBucket = bucket || null;
    readStartedAt = bucket ? Date.now() : null;
    if (bucket) {
      startReadTick();
      syncReadTimeMarks();
    } else {
      stopReadTick();
      refreshFoundChecklist();
    }
  }

  function readBucketFromFanDoc(doc) {
    if (!doc) return null;
    if (doc.kind === "folder" || doc.id === "fascikla-izjave" || doc.izjavaOwner) {
      return "izjave";
    }
    return null;
  }

  function readBucketFromLightbox(src, opts) {
    opts = opts || {};
    if (opts.readBucket) return opts.readBucket;
    if (opts.izjavaOwner) return "izjave";
    var s = String(src || "").toLowerCase();
    if (s.indexOf("obdukcija") !== -1) return "obdukcija";
    return null;
  }

  function isFoundSlotDone(slot) {
    if (!slot) return false;
    if (slot.id === "solja") return isSoljaOnFleka();
    if (slot.id === "kutija") return isKutijaOpen();
    if (slot.id === "usb") return isUsbOnDesk() || isNikolaUsbDone();
    if (slot.id === "doc1") return isNoteAlarmDocOpen("DOC1M");
    if (slot.id === "doc2") return isNoteAlarmDocOpen("DOC2M");
    if (slot.id === "doc3") return isNoteAlarmDocOpen("DOC3M");
    if (slot.id === "read-izjave") {
      return isFoundMarked("read-izjave") || getReadMs("izjave") >= READ_IZJAVE_MS;
    }
    if (slot.id === "read-obdukcija") {
      return (
        isFoundMarked("read-obdukcija") ||
        getReadMs("obdukcija") >= READ_OBDUKCIJA_MS
      );
    }
    if (slot.id === "play-60") {
      return isFoundMarked("play-60") || getPlayMs() >= PLAY_TARGET_MS;
    }
    if (slot.id === "docs-1x") {
      /* Live check — sticky mark alone is not enough if new docs unlock later. */
      return allDocsViewedOnce();
    }
    return isFoundMarked(slot.id);
  }

  function countFoundDone() {
    var n = 0;
    for (var i = 0; i < FOUND_SLOTS.length; i++) {
      if (isFoundSlotDone(FOUND_SLOTS[i])) n += 1;
    }
    return n;
  }

  function isFoundComplete() {
    return countFoundDone() >= FOUND_SLOTS.length;
  }

  function isCaseWon() {
    return storageGet(STORAGE_DONE, "") === "1";
  }

  function setCaseWon(on) {
    storageSet(STORAGE_DONE, on ? "1" : "");
  }

  function priznanjeDeskSrc() {
    var doc = DOCS.filter(function (d) {
      return d.id === "priznanje";
    })[0];
    return (doc && doc.src) || "k5/priznanje.jpg";
  }

  /* Kraj = checklist ✓ + optužba. Sto nestaje → samo papir; klik = priznanje. */
  function enterConfessionFromAccuse() {
    if (!isFoundComplete() || isCaseWon()) return false;
    setCaseWon(true);
    writeSolveStep(QUESTIONS.length);
    showEndingPaperDesk();
    return true;
  }

  function accuseKiller(name) {
    var n = String(name || "").trim();
    if (!n) return;
    if (n === KILLER_NAME) {
      if (enterConfessionFromAccuse()) return;
      showDeskCloud("Još nisu ispunjeni svi uslovi na listi.", 4200);
      return;
    }
    showDeskCloud("Pogrešan osumnjičeni.", 2800);
  }

  function resetCaseProgress() {
    try {
      [
        STORAGE_SOLVE,
        STORAGE_DONE,
        STORAGE_KILLER_OK,
        STORAGE_FOUND,
        STORAGE_READ_TIME,
        STORAGE_PLAY_MS,
        STORAGE_DOC_VIEWS,
        STORAGE_NOTEALARM,
        STORAGE_NOTEALARM_PIN,
        STORAGE_LICNA_ON_DESK,
        STORAGE_NIKOLA_USB_DONE,
        STORAGE_USB_ON_DESK,
        STORAGE_KUTIJA_OPEN,
        STORAGE_SOLJA_ON_FLEKA,
        STORAGE_ODNOSA_DONE,
        STORAGE_ODNOSA
      ].forEach(function (k) {
        try {
          localStorage.removeItem(k);
        } catch (e0) {}
      });
    } catch (e) {}
  }

  function closeConfessionEnding() {
    var node = document.getElementById("denz-confession");
    if (node && node.parentNode) node.parentNode.removeChild(node);
    document.body.classList.remove("denz-confession-open");
    document.removeEventListener("keydown", onConfessionKey);
  }

  function onConfessionKey(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      showConfessionChoices();
    }
  }

  function showConfessionChoices() {
    var host = document.getElementById("denz-confession");
    if (!host) return;
    var existing = host.querySelector(".denz-confession__choices");
    if (existing) return;
    var paper = host.querySelector(".denz-confession__paper");
    if (paper) paper.setAttribute("hidden", "");
    var x = host.querySelector(".denz-confession__close");
    if (x) x.setAttribute("hidden", "");
    var box = el("div", "denz-confession__choices");
    box.appendChild(el("p", "denz-confession__kraj", "Kraj"));
    var again = el("button", "denz-confession__btn", "Igraj ispočetka");
    again.type = "button";
    again.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      closeConfessionEnding();
      resetCaseProgress();
      var root =
        document.getElementById("denz-desk-root") ||
        document.getElementById("fpi-desk-root");
      if (root) {
        root.classList.remove("is-confession-end");
        mountDesk(root);
      }
    });
    var exit = el("button", "denz-confession__btn denz-confession__btn--ghost", "Izađi");
    exit.type = "button";
    exit.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      window.location.href = "index-main.html";
    });
    box.appendChild(again);
    box.appendChild(exit);
    host.appendChild(box);
  }

  /** Empty desk + single confession paper. Click opens fullscreen priznanje. */
  function showEndingPaperDesk() {
    closeLightbox();
    closeFan();
    closePolaroidGrid();
    closeNoteAlarm();
    closeOdnosaPuzzle();
    closeConfessionEnding();

    var root =
      document.getElementById("denz-desk-root") ||
      document.getElementById("fpi-desk-root");
    if (!root) return;
    root.innerHTML = "";
    root.classList.add("is-confession-end");

    var scene = el("div", "denz-desk-scene denz-desk-scene--ending");
    scene.style.backgroundImage = 'url("' + DESK_BG + '")';
    var layer = el("div", "denz-docs-layer");
    var paper = el("button", "denz-ending-paper");
    paper.type = "button";
    paper.setAttribute("aria-label", "Priznanje — otvori");
    paper.title = "Priznanje";
    var img = el("img");
    img.src = priznanjeDeskSrc();
    img.alt = "Priznanje";
    img.draggable = false;
    paper.appendChild(img);
    paper.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      showConfessionEnding();
    });
    layer.appendChild(paper);
    scene.appendChild(layer);
    root.appendChild(scene);
  }

  /** Fullscreen confession text — opened from ending paper click. */
  function showConfessionEnding() {
    closeConfessionEnding();

    var overlay = el("div", "denz-confession");
    overlay.id = "denz-confession";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Priznanje");

    var close = el("button", "denz-confession__close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Zatvori");
    close.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      showConfessionChoices();
    });

    var paper = el("article", "denz-confession__paper");
    paper.appendChild(el("p", "denz-confession__agency", "DPA — DETEKTIVSKA PRIVATNA AGENCIJA"));
    paper.appendChild(
      el(
        "p",
        "denz-confession__case",
        "Predmet: DENZ-121 — Ubistvo profesora Dejana Jovanovića"
      )
    );
    paper.appendChild(el("h1", "denz-confession__title", "PRIZNANJE"));
    paper.appendChild(el("p", "denz-confession__body", PRIZNANJE_TEXT));

    overlay.appendChild(close);
    overlay.appendChild(paper);
    document.body.appendChild(overlay);
    document.body.classList.add("denz-confession-open");
    document.addEventListener("keydown", onConfessionKey);
  }

  function ensureAccuseRing(deck) {
    if (deck.querySelector(".denz-doc__accuse-ring")) return;
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "denz-doc__accuse-ring");
    svg.setAttribute("viewBox", "0 0 120 120");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS(ns, "path");
    /* Slobodnom rukom — nepravilan elipsasti krug oko spila */
    path.setAttribute(
      "d",
      "M 58 10 C 88 8, 112 28, 110 55 C 108 84, 90 112, 58 111 " +
        "C 28 110, 8 88, 9 56 C 10 26, 30 11, 58 10 Z"
    );
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#d32f2f");
    path.setAttribute("stroke-width", "3.2");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    path.setAttribute("vector-effect", "non-scaling-stroke");
    svg.appendChild(path);
    var path2 = document.createElementNS(ns, "path");
    path2.setAttribute(
      "d",
      "M 62 14 C 86 12, 106 32, 105 58 C 103 86, 84 106, 55 105 " +
        "C 30 104, 14 84, 15 54 C 16 30, 36 15, 62 14"
    );
    path2.setAttribute("fill", "none");
    path2.setAttribute("stroke", "#c62828");
    path2.setAttribute("stroke-width", "1.6");
    path2.setAttribute("stroke-linecap", "round");
    path2.setAttribute("opacity", "0.85");
    path2.setAttribute("vector-effect", "non-scaling-stroke");
    svg.appendChild(path2);
    deck.appendChild(svg);
  }

  function syncAccuseReadyUi() {
    var ready = isFoundComplete() && !isCaseWon();
    var side = document.querySelector(".denz-side");
    if (side) {
      /* Sav check nestaje — nema praznog stub/slota za ubicu. */
      if (isFoundComplete()) {
        side.classList.add("is-accuse-ready");
        side.hidden = true;
        side.setAttribute("aria-hidden", "true");
      } else {
        side.classList.remove("is-accuse-ready");
        side.hidden = false;
        side.setAttribute("aria-hidden", "false");
      }
    }
    var deck = document.querySelector(".denz-doc--polaroid-deck");
    if (!deck) return;
    deck.classList.toggle("is-accuse-ready", ready);
    var existing = deck.querySelector(".denz-doc__accuse-prompt");
    var ring = deck.querySelector(".denz-doc__accuse-ring");
    if (ready) {
      ensureAccuseRing(deck);
      if (!existing) {
        existing = el("div", "denz-doc__accuse-prompt", "Označi ubicu");
        deck.appendChild(existing);
      }
      existing.hidden = false;
      existing.setAttribute("aria-hidden", "false");
    } else {
      if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
      if (ring && ring.parentNode) ring.parentNode.removeChild(ring);
    }
  }

  function mountFoundChecklist(panel) {
    if (!panel) return;
    panel.innerHTML = "";
    panel.className = "denz-found";
    panel.setAttribute("aria-label", "Pronađeni tragovi");
    /* Kad su uslovi za izbor ubice stečeni — ne crta se checklist (nema praznog slota). */
    if (isFoundComplete()) {
      panel.classList.add("is-complete");
      panel.hidden = true;
      panel.setAttribute("aria-hidden", "true");
      syncAccuseReadyUi();
      return;
    }
    panel.classList.remove("is-complete");
    panel.hidden = false;
    panel.setAttribute("aria-hidden", "false");
    var list = el("div", "denz-found__grid");
    FOUND_SLOTS.forEach(function (slot) {
      var ok = isFoundSlotDone(slot);
      var cell = el("div", "denz-found__cell" + (ok ? " is-done" : ""));
      cell.setAttribute("role", "status");
      cell.setAttribute("aria-label", ok ? "pronađeno" : "prazno");
      if (ok) cell.appendChild(el("span", "denz-found__mark", "✓"));
      list.appendChild(cell);
    });
    panel.appendChild(list);
    syncAccuseReadyUi();
  }

  function refreshFoundChecklist() {
    var box = document.querySelector(".denz-found");
    if (box) mountFoundChecklist(box);
    else syncAccuseReadyUi();
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      pausePlayClock();
      flushActiveReadBucket();
      /* keep activeReadBucket so we can resume; clear startedAt via flush */
      if (activeReadBucket) readStartedAt = null;
      stopReadTick();
    } else {
      startPlayClock();
      if (activeReadBucket) {
        var fan = document.querySelector(".denz-fan");
        var lb = document.querySelector(".denz-lb");
        var still =
          (lb && lb._readBucket === activeReadBucket) ||
          (fan &&
            fan._readBucket === activeReadBucket &&
            (!lb || lb._returnToFan));
        if (still) {
          readStartedAt = Date.now();
          startReadTick();
        } else {
          activeReadBucket = null;
        }
      }
    }
  });

  window.addEventListener("pagehide", function () {
    pausePlayClock();
    flushActiveReadBucket();
  });

  function closeNoteAlarm() {
    var old = document.querySelector(".denz-notealarm");
    if (old) {
      if (old._clockTimer) {
        clearInterval(old._clockTimer);
        old._clockTimer = null;
      }
      if (old._naOnResize) {
        window.removeEventListener("resize", old._naOnResize);
        old._naOnResize = null;
      }
      if (old.parentNode) old.parentNode.removeChild(old);
    }
    document.body.classList.remove("denz-notealarm-open");
    document.removeEventListener("keydown", onNoteAlarmKey);
  }

  function onNoteAlarmKey(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeNoteAlarm();
    }
  }

  /**
   * NoteAlarm phone UI — wallpaper + apps (Planer, Beleške, Dnevnik, WhatsApp, Slike);
   * local PC clock; WA chats (ex desk prints); diary DOC1–3M unlock text.
   */
  function openNoteAlarm(startView) {
    closeLightbox();
    closeFan();
    closeNoteAlarm();
    var view = startView || (isNoteAlarmUnlocked() ? "home" : "lock");
    var waChatSrc = null;
    var waChatPages = null;
    var statusTimeEl = null;
    var homeTimeEl = null;
    var pinBuf = "";

    var NOTEALARM_PHOTOS = [
      {
        title: "Hieroglifi",
        src: "k1/hieroglyph-chart.jpg?v=" + SOLJA_CACHE
      }
    ];

    /* Dejanov telefon — WA lista (Milan = jedan stitched scroll thread; sto i dalje 3 lista) */
    var NOTEALARM_WA = [
      {
        name: "Nikola Ilić",
        preview: "Poslednji chat — Dejan",
        src: "k3/wa-eray.jpg?v=" + SOLJA_CACHE
      },
      {
        name: "Ana Kostić",
        preview: "Poslednji chat — Dejan",
        src: "k3/wa-asli.jpg?v=" + SOLJA_CACHE
      },
      {
        name: "Milan Petrović",
        preview: "Šef — mokre beleške / fioka",
        /* Jedan kontinuirani scroll thread (stitched hikmet-1+3). */
        src: "k2/wa-hikmet-milan-thread.jpg?v=" + SOLJA_CACHE
      }
    ];

    var NOTEALARM_IG = {
      handle: "@nikolailic",
      displayName: "Nikola Ilić",
      avatar: "k3/nikola-mug.jpg?v=" + SOLJA_CACHE,
      searchKeys: [
        "nikolailic",
        "nikola ilic",
        "nikola ilić",
        "@nikolailic",
        "nikola iliç"
      ],
      /* Treće lice traži Nikola Ilić → njegove objave (Ana trudna = tajna). */
      posts: [
        {
          src: "k3/ig-nikola-terasa-kafa.jpg?v=" + SOLJA_CACHE,
          likes: "94",
          caption:
            "Asistent na terenu. Beleške kasnije — sad samo kafa. #ured #posao"
        },
        {
          /* Indirektan trag: Ana trudna — tajna (čaj umesto vina). */
          src: "k3/ig-nikola-ana-vecera.jpg?v=" + SOLJA_CACHE,
          likes: "71",
          caption:
            "Večera sa koleginicom. Naručila je čaj umesto vina od sad očajavamo :) #tajna #novi momenti #no alkohol"
        },
        {
          src: "k3/ig-ana-promenada.jpg?v=" + SOLJA_CACHE,
          likes: "112",
          caption:
            "Mala sijaš nešto se čudno dešava sa tobom ili u tebi :) :) :)",
          comments: [
            {
              user: "anakostic",
              text: "hvala na komplimentu ali neke stvari moraju ubrzo da se reše"
            },
            {
              user: "nikolailic",
              text: "vreme je da to završite"
            }
          ]
        }
      ]
    };

    var overlay = el("div", "denz-notealarm");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "NoteAlarm");

    var stage = el("div", "denz-notealarm__stage");
    var device = el("div", "denz-notealarm__device");
    var notch = el("div", "denz-notealarm__notch");
    var status = el("div", "denz-notealarm__status");
    statusTimeEl = el("span", "denz-notealarm__status-time", "");
    status.appendChild(statusTimeEl);
    status.appendChild(el("span", "denz-notealarm__status-icons", "▮▮▮ 🔋"));
    var chrome = el("div", "denz-notealarm__chrome");
    var backBtn = el("button", "denz-notealarm__back", "←");
    backBtn.type = "button";
    backBtn.setAttribute("aria-label", "Nazad");
    var title = el("div", "denz-notealarm__chrome-title", "NoteAlarm");
    var xBtn = el("button", "denz-notealarm__x", "×");
    xBtn.type = "button";
    xBtn.setAttribute("aria-label", "Zatvori");
    chrome.appendChild(backBtn);
    chrome.appendChild(title);
    chrome.appendChild(xBtn);
    var screen = el("div", "denz-notealarm__screen");
    var homeBar = el("div", "denz-notealarm__homebar");
    device.appendChild(notch);
    device.appendChild(status);
    device.appendChild(chrome);
    device.appendChild(screen);
    device.appendChild(homeBar);
    stage.appendChild(device);
    overlay.appendChild(stage);

    /* Fit on open; wheel/pinch zoom. Phone stays centered — no pan. */
    var NA_BASE_W = 390;
    var NA_BASE_H = 780;
    var NA_ZOOM_MIN = 0.45;
    var NA_ZOOM_MAX = 3.2;
    var naFit = 1;
    var naScale = 1;
    var naPinch = null;

    function applyNaView() {
      stage.style.transform = "scale(" + naScale + ")";
    }

    function fitNaDevice() {
      var pad = 10;
      var availW = Math.max(160, window.innerWidth - pad * 2);
      var availH = Math.max(160, window.innerHeight - pad * 2);
      naFit = Math.min(availW / NA_BASE_W, availH / NA_BASE_H);
      naScale = naFit;
      applyNaView();
    }

    function setNaScale(nextScale) {
      naScale = Math.max(
        NA_ZOOM_MIN * naFit,
        Math.min(NA_ZOOM_MAX * naFit, nextScale)
      );
      applyNaView();
    }

    function onNaWheel(e) {
      e.preventDefault();
      e.stopPropagation();
      var delta = e.deltaY > 0 ? -0.12 * naFit : 0.12 * naFit;
      setNaScale(naScale + delta);
    }

    /* Capture so zoom works even when pointer is over the phone screen. */
    overlay.addEventListener("wheel", onNaWheel, { passive: false, capture: true });

    overlay.addEventListener("dblclick", function (e) {
      e.preventDefault();
      fitNaDevice();
    });

    overlay.addEventListener(
      "touchstart",
      function (e) {
        if (e.touches.length === 2) {
          e.preventDefault();
          var a = e.touches[0];
          var b = e.touches[1];
          var dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
          naPinch = { dist: dist, scale: naScale };
        }
      },
      { passive: false, capture: true }
    );
    overlay.addEventListener(
      "touchmove",
      function (e) {
        if (!naPinch || e.touches.length < 2) return;
        e.preventDefault();
        var a = e.touches[0];
        var b = e.touches[1];
        var dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        if (!naPinch.dist) return;
        setNaScale(naPinch.scale * (dist / naPinch.dist));
      },
      { passive: false, capture: true }
    );
    overlay.addEventListener(
      "touchend",
      function () {
        naPinch = null;
      },
      true
    );
    overlay.addEventListener(
      "touchcancel",
      function () {
        naPinch = null;
      },
      true
    );

    overlay._naOnResize = fitNaDevice;
    window.addEventListener("resize", overlay._naOnResize);

    function pad2(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function localClockText() {
      var d = new Date();
      return pad2(d.getHours()) + ":" + pad2(d.getMinutes());
    }

    function tickClock() {
      var t = localClockText();
      if (statusTimeEl) statusTimeEl.textContent = t;
      if (homeTimeEl) homeTimeEl.textContent = t;
    }

    function setTitle(t) {
      title.textContent = t;
    }

    function setHomeMode(on) {
      device.classList.toggle("is-home", !!on);
      device.classList.toggle("is-lock", view === "lock");
      chrome.style.display = on || view === "lock" ? "none" : "flex";
    }

    function go(next) {
      if (next !== "lock" && !isNoteAlarmUnlocked()) {
        view = "lock";
        pinBuf = "";
        render();
        return;
      }
      view = next;
      if (next !== "wa-chat") {
        waChatSrc = null;
        waChatPages = null;
      }
      render();
    }

    function makeAppIcon(opts) {
      var btn = el("button", "denz-notealarm__app");
      btn.type = "button";
      var icon = el(
        "span",
        "denz-notealarm__app-icon denz-notealarm__app-icon--" + opts.tone
      );
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = opts.glyph;
      btn.appendChild(icon);
      btn.appendChild(el("span", "denz-notealarm__app-label", opts.label));
      btn.addEventListener("click", opts.onClick);
      return btn;
    }

    function renderLock() {
      setTitle("Zaključano");
      setHomeMode(true);
      homeTimeEl = null;
      var wrap = el("div", "denz-notealarm__lock");
      var wall = el("div", "denz-notealarm__wallpaper");
      wall.appendChild(el("div", "denz-notealarm__wallpaper-glow"));
      wall.appendChild(el("div", "denz-notealarm__wallpaper-grain"));
      wrap.appendChild(wall);

      var clock = el("div", "denz-notealarm__lockclock");
      homeTimeEl = el("div", "denz-notealarm__lockclock-time", localClockText());
      clock.appendChild(homeTimeEl);
      clock.appendChild(
        el("div", "denz-notealarm__lockclock-date", "Dejan Jovanović")
      );
      wrap.appendChild(clock);

      var panel = el("div", "denz-notealarm__pin");
      panel.appendChild(el("p", "denz-notealarm__pin-label", "Unesi PIN"));
      var dots = el("div", "denz-notealarm__pin-dots");
      for (var di = 0; di < 8; di++) {
        dots.appendChild(
          el(
            "span",
            "denz-notealarm__pin-dot" + (di < pinBuf.length ? " is-on" : "")
          )
        );
      }
      panel.appendChild(dots);
      var err = el("p", "denz-notealarm__pin-err", "");
      panel.appendChild(err);

      function paintPin() {
        var kids = dots.children;
        for (var i = 0; i < kids.length; i++) {
          kids[i].classList.toggle("is-on", i < pinBuf.length);
        }
      }

      function tryUnlock() {
        if (pinBuf.length < 8) return;
        if (pinBuf === NOTEALARM_PIN) {
          setNoteAlarmUnlocked(true);
          pinBuf = "";
          go("home");
          return;
        }
        err.textContent = "Pogrešan PIN.";
        panel.classList.add("is-shake");
        setTimeout(function () {
          panel.classList.remove("is-shake");
          pinBuf = "";
          paintPin();
          err.textContent = "";
        }, 420);
      }

      function pushDigit(d) {
        if (pinBuf.length >= 8) return;
        err.textContent = "";
        pinBuf += String(d);
        paintPin();
        if (pinBuf.length === 8) tryUnlock();
      }

      var pad = el("div", "denz-notealarm__pin-pad");
      var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];
      keys.forEach(function (k) {
        if (!k) {
          pad.appendChild(el("span", "denz-notealarm__pin-spacer"));
          return;
        }
        var b = el("button", "denz-notealarm__pin-key", k);
        b.type = "button";
        b.addEventListener("click", function () {
          if (k === "⌫") {
            pinBuf = pinBuf.slice(0, -1);
            paintPin();
            err.textContent = "";
            return;
          }
          pushDigit(k);
        });
        pad.appendChild(b);
      });
      panel.appendChild(pad);
      wrap.appendChild(panel);
      screen.appendChild(wrap);
      tickClock();
    }

    function renderHome() {
      setTitle("NoteAlarm");
      setHomeMode(true);
      var wrap = el("div", "denz-notealarm__home");
      var wall = el("div", "denz-notealarm__wallpaper");
      wall.appendChild(el("div", "denz-notealarm__wallpaper-glow"));
      wall.appendChild(el("div", "denz-notealarm__wallpaper-grain"));
      wrap.appendChild(wall);

      var clock = el("div", "denz-notealarm__lockclock");
      homeTimeEl = el("div", "denz-notealarm__lockclock-time", localClockText());
      clock.appendChild(homeTimeEl);
      clock.appendChild(
        el("div", "denz-notealarm__lockclock-date", "Dejan Jovanović")
      );
      wrap.appendChild(clock);

      var grid = el("div", "denz-notealarm__apps");
      grid.appendChild(
        makeAppIcon({
          label: "Planer",
          tone: "planer",
          glyph: "<svg viewBox='0 0 24 24' width='28' height='28' fill='none' stroke='currentColor' stroke-width='1.8'><rect x='3' y='5' width='18' height='16' rx='2'/><path d='M8 3v4M16 3v4M3 10h18'/><path d='M8 14h3M13 14h3M8 18h3'/></svg>",
          onClick: function () {
            go("planner");
          }
        })
      );
      grid.appendChild(
        makeAppIcon({
          label: "Beleške",
          tone: "notes",
          glyph: "<svg viewBox='0 0 24 24' width='28' height='28' fill='none' stroke='currentColor' stroke-width='1.8'><path d='M7 3h8l4 4v14H7z'/><path d='M15 3v5h5M9 12h6M9 16h6'/></svg>",
          onClick: function () {
            go("notes");
          }
        })
      );
      grid.appendChild(
        makeAppIcon({
          label: "Dnevnik",
          tone: "diary",
          glyph: "<svg viewBox='0 0 24 24' width='28' height='28' fill='none' stroke='currentColor' stroke-width='1.8'><path d='M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3z'/><path d='M5 4v16M9 8h6M9 12h6'/></svg>",
          onClick: function () {
            go("diary");
          }
        })
      );
      grid.appendChild(
        makeAppIcon({
          label: "WhatsApp",
          tone: "wa",
          glyph: "<svg viewBox='0 0 24 24' width='28' height='28' fill='currentColor'><path d='M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.26-1.38A9.9 9.9 0 1 0 12.04 2zm5.78 14.05c-.24.68-1.4 1.25-1.93 1.33-.5.07-1.13.1-1.82-.11a16.4 16.4 0 0 1-7.2-5.6 6.7 6.7 0 0 1-1.4-3.5c-.05-.75.3-1.53.9-1.84.2-.1.44-.12.7-.02l1.7.72c.24.1.4.34.4.6 0 .2-.06.4-.18.56l-.55.72c-.1.13-.12.3-.05.45.4.8 1.3 2.05 2.35 2.85.3.22.66.3 1 .2l1-.4c.2-.08.43 0 .55.17l1.05 1.52c.14.2.12.47-.05.64z'/></svg>",
          onClick: function () {
            go("whatsapp");
          }
        })
      );
      grid.appendChild(
        makeAppIcon({
          label: "Slike",
          tone: "photos",
          glyph: "<svg viewBox='0 0 24 24' width='28' height='28' fill='none' stroke='currentColor' stroke-width='1.8'><rect x='3' y='5' width='18' height='14' rx='2'/><circle cx='9' cy='10' r='1.6'/><path d='M3 16l5-4 4 3 3-2 6 4'/></svg>",
          onClick: function () {
            go("photos");
          }
        })
      );
      grid.appendChild(
        makeAppIcon({
          label: "Instagram",
          tone: "ig",
          glyph: "<svg viewBox='0 0 24 24' width='28' height='28' fill='none' stroke='currentColor' stroke-width='1.8'><rect x='3' y='3' width='18' height='18' rx='5'/><circle cx='12' cy='12' r='4.2'/><circle cx='17.2' cy='6.8' r='1.1' fill='currentColor' stroke='none'/></svg>",
          onClick: function () {
            go("instagram");
          }
        })
      );
      wrap.appendChild(grid);
      screen.appendChild(wrap);
      tickClock();
    }

    var NOTEALARM_NOTES = [
      {
        id: "milan-soba",
        tag: "#ured",
        tone: "rose",
        title: "Milan u sobi",
        body:
          "Uhvatio sam Milana kako nešto traži u mojoj sobi danas. Nisam razumeo zašto bi to radio.\nPitao sam ga šta radi — rekao je samo da je verovatno zaboravio neke fajlove kad je dolazio da pričamo o sastanku.\nPoslednjih dana se čudno ponaša..",
        cats: ["sve", "nesortirano"]
      },
      {
        id: "ana-nikola",
        tag: "#kolege",
        tone: "butter",
        title: "Ana i Nikola",
        body:
          "Nešto se dešava između Ane i Nikole.\nMislim da Ana izlazi sa tim momkom sa medicine partyja.\nNe verujem Ani — jedva čeka da stavi ruke na moje istraživanje..\nNadam se da je samo radoznala. Ne želim još jednu „Jelenu“ u uredu.",
        cats: ["sve", "kategorije"]
      },
      {
        id: "egipat-lista",
        tag: "#egipat",
        tone: "lilac",
        title: "Spisak za put",
        checklist: ["Pasoš", "Punjač", "Beleške sa piramida", "Lekovi"],
        cats: ["sve", "kategorije"]
      },
      {
        id: "lab",
        tag: "#posao",
        tone: "white",
        body: "Podsetnik: predaja uzoraka laboratoriji pre polaska u Egipat.",
        cats: ["sve", "nesortirano"]
      },
      {
        id: "sastanak",
        tag: "#kalendar",
        tone: "mint",
        title: "Sastanak — Milan",
        body: "Dogovoriti predaju izveštaja pre odlaska. Ne zaboraviti rezervnu kopiju.",
        cats: ["sve", "kalendar"]
      }
    ];

    var NOTEALARM_CAL_YEAR = 2026;
    var NOTEALARM_CAL_MONTH = 2; /* March (0-based) */
    var NOTEALARM_CAL_EVENTS = [
      {
        day: 17,
        tag: "Uzorke",
        color: "teal",
        title: "Moram da odlučim koje uzorke da ponesem sa piramida",
        time: "09:00"
      },
      {
        day: 18,
        tag: "Fioka",
        color: "pink",
        title: "Nisu sve tablete u Aninoj fioci za OKP. Saznati koje?",
        time: "14:30"
      },
      {
        day: 19,
        tag: "Marija",
        color: "orange",
        title: "Videti se sa Marijom pre Egipta",
        time: "18:00"
      },
      {
        day: 20,
        tag: "Milan",
        color: "teal",
        title: "Pripremiti izveštaje koje je Milan tražio",
        time: "11:00"
      },
      {
        day: 22,
        tag: "Prtljag",
        color: "green",
        title: "Spakovati prtljag",
        time: "10:00"
      }
    ];

    function renderNotes() {
      setTitle("Beleške");
      setHomeMode(false);
      device.classList.add("is-notes-app");
      device.classList.remove("is-calendar-app");
      homeTimeEl = null;
      backBtn.style.visibility = "visible";
      backBtn.textContent = "☰";
      backBtn.setAttribute("aria-label", "Meni / nazad");

      var activeTab = "sve";
      var wrap = el("div", "denz-notealarm__notes");

      var tabs = el("div", "denz-notealarm__notes-tabs");
      var tabDefs = [
        { id: "sve", label: "Sve" },
        { id: "kategorije", label: "#Kategorije" },
        { id: "kalendar", label: "Kalendar" },
        { id: "nesortirano", label: "Nesortirano" }
      ];
      var masonry = el("div", "denz-notealarm__notes-masonry");

      function paintNotes() {
        masonry.innerHTML = "";
        NOTEALARM_NOTES.forEach(function (note) {
          if (activeTab !== "sve" && (note.cats || []).indexOf(activeTab) === -1) {
            return;
          }
          var card = el(
            "article",
            "denz-notealarm__note-card denz-notealarm__note-card--" +
              (note.tone || "white")
          );
          var top = el("div", "denz-notealarm__note-card-top");
          top.appendChild(el("span", "denz-notealarm__note-card-ico", "☆"));
          if (note.tag) {
            top.appendChild(el("span", "denz-notealarm__note-card-tag", note.tag));
          }
          card.appendChild(top);
          if (note.title) {
            card.appendChild(el("h4", "denz-notealarm__note-card-title", note.title));
          }
          if (note.checklist && note.checklist.length) {
            var ul = el("ul", "denz-notealarm__note-check");
            note.checklist.forEach(function (item) {
              var li = el("li", null, item);
              ul.appendChild(li);
            });
            card.appendChild(ul);
          } else if (note.body) {
            card.appendChild(
              el("p", "denz-notealarm__note-card-body", note.body)
            );
          }
          masonry.appendChild(card);
        });
      }

      tabDefs.forEach(function (tdef) {
        var btn = el(
          "button",
          "denz-notealarm__notes-tab" +
            (tdef.id === activeTab ? " is-active" : ""),
          tdef.label
        );
        btn.type = "button";
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          activeTab = tdef.id;
          var all = tabs.querySelectorAll(".denz-notealarm__notes-tab");
          for (var ti = 0; ti < all.length; ti++) {
            all[ti].classList.toggle(
              "is-active",
              all[ti].textContent === tdef.label
            );
          }
          paintNotes();
        });
        tabs.appendChild(btn);
      });

      paintNotes();
      wrap.appendChild(tabs);
      wrap.appendChild(masonry);

      var fab = el("button", "denz-notealarm__notes-fab", "+");
      fab.type = "button";
      fab.setAttribute("aria-label", "Nova beleška");
      fab.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
      });
      wrap.appendChild(fab);
      screen.appendChild(wrap);
    }

    function renderPlanner() {
      setTitle("Kalendar");
      setHomeMode(false);
      device.classList.add("is-calendar-app");
      device.classList.remove("is-notes-app");
      homeTimeEl = null;
      backBtn.style.visibility = "visible";
      backBtn.textContent = "←";
      backBtn.setAttribute("aria-label", "Nazad");

      var wrap = el("div", "denz-notealarm__planner");
      var selectedDay = 18;
      var y = NOTEALARM_CAL_YEAR;
      var m = NOTEALARM_CAL_MONTH;
      var monthNames = [
        "Januar",
        "Februar",
        "Mart",
        "April",
        "Maj",
        "Jun",
        "Jul",
        "Avgust",
        "Septembar",
        "Oktobar",
        "Novembar",
        "Decembar"
      ];
      var dow = ["N", "P", "U", "S", "Č", "P", "S"];

      function eventsForDay(day) {
        return NOTEALARM_CAL_EVENTS.filter(function (ev) {
          return ev.day === day;
        });
      }

      var nav = el("div", "denz-notealarm__cal-nav");
      var prevBtn = el("button", "denz-notealarm__cal-nav-btn", "‹");
      prevBtn.type = "button";
      prevBtn.setAttribute("aria-label", "Prethodni mesec");
      var monthLabel = el(
        "div",
        "denz-notealarm__cal-month",
        monthNames[m] + " " + y
      );
      var nextBtn = el("button", "denz-notealarm__cal-nav-btn", "›");
      nextBtn.type = "button";
      nextBtn.setAttribute("aria-label", "Sledeći mesec");
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      nav.appendChild(prevBtn);
      nav.appendChild(monthLabel);
      nav.appendChild(nextBtn);

      var dowRow = el("div", "denz-notealarm__cal-dow");
      dow.forEach(function (d, di) {
        dowRow.appendChild(
          el(
            "span",
            "denz-notealarm__cal-dow-cell" + (di === 3 ? " is-accent" : ""),
            d
          )
        );
      });

      var grid = el("div", "denz-notealarm__cal-grid");
      var detail = el("div", "denz-notealarm__cal-detail");

      function paintDetail(day) {
        detail.innerHTML = "";
        var list = eventsForDay(day);
        if (!list.length) {
          detail.classList.add("is-empty");
          detail.appendChild(
            el("p", "denz-notealarm__cal-detail-empty", "Nema događaja.")
          );
          return;
        }
        detail.classList.remove("is-empty");
        var ev = list[0];
        var bar = el("div", "denz-notealarm__cal-detail-inner");
        bar.appendChild(el("span", "denz-notealarm__cal-detail-check", "✓"));
        var meta = el("div", "denz-notealarm__cal-detail-meta");
        meta.appendChild(el("strong", null, ev.title));
        meta.appendChild(el("span", null, ev.time));
        bar.appendChild(meta);
        detail.appendChild(bar);
        if (list.length > 1) {
          for (var ei = 1; ei < list.length; ei++) {
            var more = el("div", "denz-notealarm__cal-detail-inner is-more");
            more.appendChild(el("span", "denz-notealarm__cal-detail-check", "✓"));
            var mm = el("div", "denz-notealarm__cal-detail-meta");
            mm.appendChild(el("strong", null, list[ei].title));
            mm.appendChild(el("span", null, list[ei].time));
            more.appendChild(mm);
            detail.appendChild(more);
          }
        }
      }

      function paintGrid() {
        grid.innerHTML = "";
        var first = new Date(y, m, 1);
        var startDow = first.getDay(); /* 0=Sun */
        var daysInMonth = new Date(y, m + 1, 0).getDate();
        var prevDays = new Date(y, m, 0).getDate();
        var cells = [];
        var i;
        for (i = 0; i < startDow; i++) {
          cells.push({
            day: prevDays - startDow + i + 1,
            other: true
          });
        }
        for (i = 1; i <= daysInMonth; i++) {
          cells.push({ day: i, other: false });
        }
        var nextDay = 1;
        while (cells.length % 7 !== 0) {
          cells.push({ day: nextDay++, other: true });
        }
        cells.forEach(function (cell) {
          var cellEl = el(
            "button",
            "denz-notealarm__cal-cell" +
              (cell.other ? " is-other" : "") +
              (!cell.other && cell.day === selectedDay ? " is-selected" : "")
          );
          cellEl.type = "button";
          cellEl.disabled = !!cell.other;
          cellEl.appendChild(
            el("span", "denz-notealarm__cal-cell-num", String(cell.day))
          );
          if (!cell.other) {
            var evs = eventsForDay(cell.day);
            evs.slice(0, 2).forEach(function (ev) {
              cellEl.appendChild(
                el(
                  "span",
                  "denz-notealarm__cal-tag denz-notealarm__cal-tag--" +
                    ev.color,
                  "✓ " + ev.tag
                )
              );
            });
            cellEl.addEventListener("click", function (e) {
              e.preventDefault();
              e.stopPropagation();
              selectedDay = cell.day;
              paintGrid();
              paintDetail(selectedDay);
            });
          }
          grid.appendChild(cellEl);
        });
      }

      paintGrid();
      paintDetail(selectedDay);
      wrap.appendChild(nav);
      wrap.appendChild(dowRow);
      wrap.appendChild(grid);
      wrap.appendChild(detail);
      screen.appendChild(wrap);
    }

    function normalizePass(s) {
      return String(s || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "")
        .replace(/č/g, "c")
        .replace(/ć/g, "c")
        .replace(/š/g, "s")
        .replace(/ž/g, "z")
        .replace(/đ/g, "dj");
    }

    function renderPhotos() {
      setTitle("Slike");
      setHomeMode(false);
      homeTimeEl = null;
      backBtn.style.visibility = "visible";
      var wrap = el("div", "denz-notealarm__photos");
      wrap.appendChild(el("h3", null, "Galerija"));
      NOTEALARM_PHOTOS.forEach(function (photo) {
        var card = el("figure", "denz-notealarm__photo");
        var img = el("img");
        img.src = photo.src;
        img.alt = photo.title;
        card.appendChild(img);
        card.appendChild(el("figcaption", null, photo.title));
        wrap.appendChild(card);
      });
      screen.appendChild(wrap);
    }

    function igNorm(s) {
      return String(s || "")
        .trim()
        .toLowerCase()
        .replace(/^@/, "")
        .replace(/\s+/g, "")
        .replace(/ć/g, "c")
        .replace(/č/g, "c")
        .replace(/š/g, "s")
        .replace(/ž/g, "z")
        .replace(/đ/g, "dj");
    }

    function igQueryMatches(q) {
      var n = igNorm(q);
      if (!n) return false;
      return NOTEALARM_IG.searchKeys.some(function (k) {
        return igNorm(k) === n || n.indexOf(igNorm(k)) !== -1;
      });
    }

    function renderInstagram() {
      setTitle("Instagram");
      setHomeMode(false);
      homeTimeEl = null;
      backBtn.style.visibility = "visible";
      var wrap = el("div", "denz-notealarm__ig");

      if (view === "ig-posts") {
        var head = el("div", "denz-notealarm__ig-head");
        var profile = el("div", "denz-notealarm__ig-profile");
        var av = el("img", "denz-notealarm__ig-avatar");
        av.src = NOTEALARM_IG.avatar;
        av.alt = "";
        var who = el("div", "denz-notealarm__ig-who");
        who.appendChild(el("strong", null, NOTEALARM_IG.handle));
        who.appendChild(
          el("span", null, NOTEALARM_IG.displayName || "Nikola Ilić")
        );
        profile.appendChild(av);
        profile.appendChild(who);
        head.appendChild(profile);
        head.appendChild(
          el(
            "span",
            "denz-notealarm__ig-tabs",
            "Objave · " + (NOTEALARM_IG.posts || []).length
          )
        );
        wrap.appendChild(head);

        var feed = el("div", "denz-notealarm__ig-feed");
        (NOTEALARM_IG.posts || []).forEach(function (post, pi) {
          var card = el("article", "denz-notealarm__ig-post");
          var row = el("div", "denz-notealarm__ig-post-head");
          var pav = el("img", "denz-notealarm__ig-avatar denz-notealarm__ig-avatar--sm");
          pav.src = NOTEALARM_IG.avatar;
          pav.alt = "";
          row.appendChild(pav);
          row.appendChild(el("strong", null, NOTEALARM_IG.handle.replace(/^@/, "")));
          card.appendChild(row);
          var img = el("img", "denz-notealarm__ig-shot");
          img.src = post.src;
          img.alt = "Objava " + (pi + 1);
          card.appendChild(img);
          var meta = el("div", "denz-notealarm__ig-meta");
          meta.appendChild(
            el("p", "denz-notealarm__ig-likes", "♥ " + (post.likes || "0") + " oznaka")
          );
          if (post.caption) {
            meta.appendChild(
              el(
                "p",
                "denz-notealarm__ig-cap",
                NOTEALARM_IG.handle.replace(/^@/, "") + " " + post.caption
              )
            );
          }
          if (post.comments && post.comments.length) {
            var cwrap = el("div", "denz-notealarm__ig-comments");
            post.comments.forEach(function (c) {
              var line = el("p", "denz-notealarm__ig-comment");
              line.appendChild(
                el("strong", null, String(c.user || "").replace(/^@/, ""))
              );
              line.appendChild(
                document.createTextNode(" " + (c.text || ""))
              );
              cwrap.appendChild(line);
            });
            meta.appendChild(cwrap);
          }
          card.appendChild(meta);
          feed.appendChild(card);
        });
        wrap.appendChild(feed);
        screen.appendChild(wrap);
        return;
      }

      /* Search → @nikolailic / Nikola Ilić → njegove objave */
      wrap.classList.add("denz-notealarm__ig--search");
      var searchHead = el("div", "denz-notealarm__ig-search-head");
      searchHead.appendChild(el("strong", null, "Pretraga"));
      wrap.appendChild(searchHead);
      var form = el("form", "denz-notealarm__ig-search");
      var inp = el("input");
      inp.type = "search";
      inp.placeholder = "@korisničkoime";
      inp.autocomplete = "off";
      inp.setAttribute("aria-label", "Instagram pretraga");
      var err = el("p", "denz-notealarm__ig-err", "");
      var btn = el("button", null, "Traži");
      btn.type = "submit";
      form.appendChild(inp);
      form.appendChild(btn);
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!igQueryMatches(inp.value)) {
          err.textContent = "Nema rezultata. Probaj drugi nalog.";
          return;
        }
        view = "ig-posts";
        render();
      });
      wrap.appendChild(form);
      wrap.appendChild(err);
      wrap.appendChild(
        el(
          "p",
          "denz-notealarm__ig-hint",
          "Unesi korisničko ime da vidiš objave."
        )
      );
      screen.appendChild(wrap);
      setTimeout(function () {
        try {
          inp.focus();
        } catch (eFocus) {}
      }, 0);
    }

    function renderWhatsApp() {
      setTitle("WhatsApp");
      setHomeMode(false);
      homeTimeEl = null;
      backBtn.style.visibility = "visible";
      var wrap = el("div", "denz-notealarm__wa");
      if (waChatSrc || (waChatPages && waChatPages.length)) {
        var shots = waChatPages && waChatPages.length ? waChatPages : [waChatSrc];
        var thread = el("div", "denz-notealarm__wa-thread");
        shots.forEach(function (src, si) {
          var img = el("img", "denz-notealarm__wa-shot");
          img.src = src;
          img.alt =
            shots.length > 1
              ? "WhatsApp chat — deo " + (si + 1)
              : "WhatsApp chat";
          thread.appendChild(img);
        });
        wrap.appendChild(thread);
        screen.appendChild(wrap);
        return;
      }
      wrap.appendChild(el("h3", null, "Ćaskanja"));
      NOTEALARM_WA.forEach(function (chat) {
        var row = el("button", "denz-notealarm__wa-row");
        row.type = "button";
        var av = el("span", "denz-notealarm__wa-av", chat.name.charAt(0));
        var meta = el("span", "denz-notealarm__wa-meta");
        meta.appendChild(el("strong", null, chat.name));
        meta.appendChild(el("span", null, chat.preview));
        row.appendChild(av);
        row.appendChild(meta);
        row.addEventListener("click", function () {
          waChatSrc = chat.src;
          waChatPages =
            chat.pages && chat.pages.length ? chat.pages.slice() : null;
          view = "wa-chat";
          render();
        });
        wrap.appendChild(row);
      });
      screen.appendChild(wrap);
    }

    function renderDiary() {
      setTitle("Dnevnik");
      setHomeMode(false);
      homeTimeEl = null;
      backBtn.style.visibility = "visible";
      var wrap = el("div", "denz-notealarm__diary");
      wrap.appendChild(el("h3", null, "LIČNI DNEVNIK"));
      wrap.appendChild(
        el(
          "p",
          "denz-notealarm__hint",
          "Tri dokumenta (DOC.1M–3M). Jedna šifra otključava odgovarajući dokument."
        )
      );
      var lockedLeft = NOTEALARM_DIARY.some(function (d) {
        return !isNoteAlarmDocOpen(d.id);
      });
      if (lockedLeft) {
        var gate = el("div", "denz-notealarm__diary-gate");
        var inp = el("input");
        inp.type = "text";
        inp.placeholder = "Šifra…";
        inp.autocomplete = "off";
        var err = el("p", "denz-notealarm__err", "");
        var btn = el("button", null, "Otključaj");
        btn.type = "button";
        function tryUnlock() {
          var val = normalizePass(inp.value);
          if (!val) {
            err.textContent = "Unesi šifru.";
            return;
          }
          var hit = null;
          NOTEALARM_DIARY.some(function (doc) {
            if (isNoteAlarmDocOpen(doc.id)) return false;
            var ok = (doc.passwords || []).some(function (p) {
              return normalizePass(p) === val;
            });
            if (ok) {
              hit = doc;
              return true;
            }
            return false;
          });
          if (!hit) {
            err.textContent = "Pogrešna šifra.";
            return;
          }
          unlockNoteAlarmDoc(hit.id);
          render();
        }
        btn.addEventListener("click", tryUnlock);
        inp.addEventListener("keydown", function (e) {
          if (e.key === "Enter") {
            e.preventDefault();
            tryUnlock();
          }
        });
        gate.appendChild(inp);
        gate.appendChild(btn);
        gate.appendChild(err);
        wrap.appendChild(gate);
      }
      NOTEALARM_DIARY.forEach(function (doc) {
        var open = isNoteAlarmDocOpen(doc.id);
        var card = el(
          "div",
          "denz-notealarm__doc" + (open ? " is-open" : "")
        );
        var head = el("div", "denz-notealarm__doc-head");
        head.appendChild(el("span", null, doc.title));
        head.appendChild(
          el("span", null, open ? "otključano" : "zaključano")
        );
        card.appendChild(head);
        if (open) {
          card.appendChild(el("p", "denz-notealarm__doc-body", doc.body));
        }
        wrap.appendChild(card);
      });
      screen.appendChild(wrap);
    }

    function render() {
      screen.innerHTML = "";
      device.classList.remove("is-notes-app", "is-calendar-app");
      if (view !== "notes") {
        backBtn.textContent = "←";
        backBtn.setAttribute("aria-label", "Nazad");
      }
      if (view === "lock") renderLock();
      else if (view === "notes") renderNotes();
      else if (view === "planner") renderPlanner();
      else if (view === "diary") renderDiary();
      else if (view === "photos") renderPhotos();
      else if (view === "instagram" || view === "ig-posts") renderInstagram();
      else if (view === "whatsapp" || view === "wa-chat") renderWhatsApp();
      else renderHome();
      tickClock();
    }

    backBtn.addEventListener("click", function () {
      if (view === "lock") closeNoteAlarm();
      else if (view === "wa-chat") {
        waChatSrc = null;
        waChatPages = null;
        go("whatsapp");
      } else if (view === "ig-posts") {
        go("instagram");
      } else if (view === "home") closeNoteAlarm();
      else go("home");
    });
    xBtn.addEventListener("click", function (e) {
      e.preventDefault();
      closeNoteAlarm();
    });
    homeBar.addEventListener("click", function () {
      if (view === "lock" || view === "home") closeNoteAlarm();
      else go("home");
    });
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeNoteAlarm();
    });

    document.body.appendChild(overlay);
    document.body.classList.add("denz-notealarm-open");
    document.addEventListener("keydown", onNoteAlarmKey);
    tickClock();
    overlay._clockTimer = setInterval(tickClock, 15000);
    fitNaDevice();
    render();
  }

  function openDoc(doc) {
    if (doc.id === "fleka") {
      /* Drop target only — no zoom/lightbox */
      return;
    }
    if (doc.kind === "solja-cup" && isSoljaOnFleka()) {
      /* On fleka: static prop — no zoom */
      return;
    }
    /* Count real opens of tracked evidence docs (not props). */
    recordDocView(doc);

    if (doc.kind === "polaroid-deck") openPolaroidGrid(doc);
    else if (doc.id === "sfinga") openFan(egyptClueFanDoc());
    else if (doc.id === "notealarm-tablet") openNoteAlarm();
    else if (doc.kind === "folder" || doc.kind === "wa-stack" || isMultipage(doc)) {
      if (doc.id === "wa-telefon-milan" || doc.kind === "wa-stack") markFound("telefon");
      openFan(doc);
    } else if (doc.id === "mapa-odnosa") {
      markFound("mapa");
      openOdnosaPuzzle();
    } else if (doc.kind === "usb-stick") {
      markFound("usb");
      if (!isNikolaUsbDone() && !isLicnaOnDesk()) openUsbPrintModal();
      else
        openLightbox(doc.lightboxSrc || USB_CLOSEUP, doc.label, {
          caption: doc.label
        });
    } else if (doc.id === "kutija") {
      /* Open box zooms interior (tied papers). Closed = closed prop only. */
      var zoomSrc = isKutijaOpen()
        ? doc.srcOpen || KUTIJA_OPEN
        : doc.srcClosed || KUTIJA_CLOSED;
      openLightbox(zoomSrc, doc.label, {
        caption: isKutijaOpen() ? "Kutija (otvorena — prazna)" : doc.label
      });
    } else if (doc.kind === "kutija-key") {
      openLightbox(doc.src, doc.label, { caption: doc.label });
    } else if (doc.kind === "solja-cup") {
      openLightbox(doc.src, doc.label, { caption: doc.label });
    } else {
      if (doc.id === "mapa-zlocina") markFound("mapa");
      openLightbox(doc.lightboxSrc || doc.src, doc.label, {
        caption: doc.zoomCaption || (doc.lightboxPairSrc ? "" : doc.label),
        primaryLabel: doc.lightboxPrimaryLabel || null,
        pairSrc: doc.lightboxPairSrc || null,
        pairLabel: doc.lightboxPairLabel || null,
        readBucket: doc.id === "obdukcija" ? "obdukcija" : null
      });
    }
  }

  var revealNodes = [];
  var odnosaGateNodes = [];
  var deskCtx = null;

  function refreshRevealDocs() {
    var done = readSolveStep() >= QUESTIONS.length;
    revealNodes.forEach(function (node) {
      node.classList.toggle("is-sealed", !done);
      node.setAttribute("aria-hidden", done ? "false" : "true");
      node.style.pointerEvents = done ? "" : "none";
    });
  }

  /** Flat «Međusobni odnosi» stays off-desk until zum puzzle is solved (persist). */
  function refreshOdnosaGateDocs() {
    var show = isOdnosaPuzzleSolved() || !isLayoutLocked();
    odnosaGateNodes.forEach(function (node) {
      node.classList.toggle("is-odnosa-hidden", !show);
      node.setAttribute("aria-hidden", show ? "false" : "true");
      node.style.pointerEvents = show ? "" : "none";
    });
    /* Newly available odnosa papir enters docs-1x set. */
    syncDocViewMarks();
  }

  function bringToFront(node, key) {
    if (!deskCtx) return;
    deskCtx.zTop += 1;
    writeZTop(deskCtx.zTop);
    node.style.zIndex = String(deskCtx.zTop);
    var live = readJson(STORAGE_POS);
    var cur = snapshotPose(node);
    cur.z = deskCtx.zTop;
    live[key] = cur;
    writeJson(STORAGE_POS, live);
    if (isLayoutLocked()) {
      var baked = readJson(STORAGE_BAKED);
      if (baked[key]) {
        baked[key].z = deskCtx.zTop;
        writeJson(STORAGE_BAKED, baked);
      }
    }
  }

  function bakeFromDom(layer) {
    var map = {};
    var nodes = layer.querySelectorAll(".denz-doc");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var key = node.getAttribute("data-doc-key");
      if (!key || !node._denzPose) continue;
      map[key] = snapshotPose(node);
    }
    /* Zaključaj: current solja pose becomes fleka snap 1:1 */
    if (map.solja) {
      map["solja-fleka"] = {
        left: map.solja.left,
        top: map.solja.top,
        width: map.solja.width,
        height: map.solja.height,
        rotate: map.solja.rotate,
        skewX: map.solja.skewX,
        skewY: map.solja.skewY,
        z: map.solja.z
      };
      writeJson(STORAGE_SOLJA_FLEKA, map["solja-fleka"]);
    }
    writeJson(STORAGE_BAKED, map);
    writeJson(STORAGE_POS, map);
    return map;
  }

  function attachEditHandles(node, scene, key, getPose, setPose) {
    var kinds = [
      { cls: "denz-doc__handle--nw", mode: "resize", corner: "nw", title: "Slobodna W×H (Shift = srazmerno)" },
      { cls: "denz-doc__handle--ne", mode: "resize", corner: "ne", title: "Slobodna W×H (Shift = srazmerno)" },
      { cls: "denz-doc__handle--sw", mode: "resize", corner: "sw", title: "Slobodna W×H (Shift = srazmerno)" },
      { cls: "denz-doc__handle--se", mode: "resize", corner: "se", title: "Slobodna W×H (Shift = srazmerno)" },
      { cls: "denz-doc__handle--n", mode: "resize", corner: "n", title: "Samo visina" },
      { cls: "denz-doc__handle--e", mode: "resize", corner: "e", title: "Samo širina" },
      { cls: "denz-doc__handle--s", mode: "resize", corner: "s", title: "Samo visina" },
      { cls: "denz-doc__handle--w", mode: "resize", corner: "w", title: "Samo širina" },
      { cls: "denz-doc__handle--rot", mode: "rotate", title: "Rotacija" },
      { cls: "denz-doc__handle--skewx", mode: "skewX", title: "Iskošenje X" },
      { cls: "denz-doc__handle--skewy", mode: "skewY", title: "Iskošenje Y" }
    ];
    kinds.forEach(function (k) {
      var h = el("span", "denz-doc__handle " + k.cls);
      h.title = k.title;
      h.setAttribute("data-resize-corner", k.corner || "");
      h.setAttribute("role", "presentation");
      h.addEventListener("pointerdown", function (e) {
        if (e.button != null && e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        bringToFront(node, key);
        var pose = getPose();
        var sceneRect = scene.getBoundingClientRect();
        var edit = {
          id: e.pointerId,
          mode: k.mode,
          corner: k.corner || "se",
          startX: e.clientX,
          startY: e.clientY,
          sceneW: Math.max(1, sceneRect.width),
          sceneH: Math.max(1, sceneRect.height),
          aspect: pose.width / Math.max(0.01, pose.height),
          orig: {
            left: pose.left,
            top: pose.top,
            width: pose.width,
            height: pose.height,
            rotate: pose.rotate || 0,
            skewX: pose.skewX || 0,
            skewY: pose.skewY || 0
          }
        };
        node.classList.add("is-editing");
        var hud = document.getElementById("denz-resize-hud");
        if (!hud) {
          hud = el("div", "denz-resize-hud");
          hud.id = "denz-resize-hud";
          document.body.appendChild(hud);
        }
        hud.hidden = false;

        function onMove(ev) {
          if (ev.pointerId !== edit.id) return;
          ev.preventDefault();
          var dx = ev.clientX - edit.startX;
          var dy = ev.clientY - edit.startY;
          /* Always start from drag-start pose — never accumulate / never AABB. */
          var p = {
            left: edit.orig.left,
            top: edit.orig.top,
            width: edit.orig.width,
            height: edit.orig.height,
            rotate: edit.orig.rotate,
            skewX: edit.orig.skewX,
            skewY: edit.orig.skewY
          };
          if (edit.mode === "resize") {
            var c = edit.corner;
            var dw = (dx / edit.sceneW) * 100;
            var dh = (dy / edit.sceneH) * 100;
            /*
             * FREE STRETCH (default): edges touch ONE axis; corners set W from dx and H from dy independently.
             * No uniform scale. Aspect lock ONLY if Shift held on a corner.
             */
            if (c === "e") {
              p.width = Math.max(1.2, edit.orig.width + dw);
              p.height = edit.orig.height;
            } else if (c === "w") {
              p.width = Math.max(1.2, edit.orig.width - dw);
              p.height = edit.orig.height;
              p.left = edit.orig.left + (edit.orig.width - p.width);
            } else if (c === "s") {
              p.width = edit.orig.width;
              p.height = Math.max(1.2, edit.orig.height + dh);
            } else if (c === "n") {
              p.width = edit.orig.width;
              p.height = Math.max(1.2, edit.orig.height - dh);
              p.top = edit.orig.top + (edit.orig.height - p.height);
            } else if (c === "se") {
              p.width = Math.max(1.2, edit.orig.width + dw);
              p.height = Math.max(1.2, edit.orig.height + dh);
            } else if (c === "sw") {
              p.width = Math.max(1.2, edit.orig.width - dw);
              p.height = Math.max(1.2, edit.orig.height + dh);
              p.left = edit.orig.left + (edit.orig.width - p.width);
            } else if (c === "ne") {
              p.width = Math.max(1.2, edit.orig.width + dw);
              p.height = Math.max(1.2, edit.orig.height - dh);
              p.top = edit.orig.top + (edit.orig.height - p.height);
            } else if (c === "nw") {
              p.width = Math.max(1.2, edit.orig.width - dw);
              p.height = Math.max(1.2, edit.orig.height - dh);
              p.left = edit.orig.left + (edit.orig.width - p.width);
              p.top = edit.orig.top + (edit.orig.height - p.height);
            }
            if (ev.shiftKey && (c === "nw" || c === "ne" || c === "sw" || c === "se")) {
              if (Math.abs(dw) >= Math.abs(dh)) {
                p.height = Math.max(1.2, p.width / edit.aspect);
              } else {
                p.width = Math.max(1.2, p.height * edit.aspect);
              }
              if (c === "nw" || c === "sw") {
                p.left = edit.orig.left + (edit.orig.width - p.width);
              }
              if (c === "nw" || c === "ne") {
                p.top = edit.orig.top + (edit.orig.height - p.height);
              }
            }
            if (typeof console !== "undefined" && console.debug) {
              console.debug(
                "[denz-resize]",
                c,
                "W",
                edit.orig.width.toFixed(2),
                "→",
                p.width.toFixed(2),
                "H",
                edit.orig.height.toFixed(2),
                "→",
                p.height.toFixed(2),
                "dW",
                (p.width - edit.orig.width).toFixed(2),
                "dH",
                (p.height - edit.orig.height).toFixed(2)
              );
            }
          } else if (edit.mode === "rotate") {
            p.rotate = edit.orig.rotate + dx * 0.45;
          } else if (edit.mode === "skewX") {
            p.skewX = edit.orig.skewX + dx * 0.25;
          } else if (edit.mode === "skewY") {
            p.skewY = edit.orig.skewY + dy * 0.25;
          }
          setPose(p);
          applyPoseStyle(node, p, scene);
        }

        function onUp(ev) {
          if (ev.pointerId !== edit.id) return;
          document.removeEventListener("pointermove", onMove, true);
          document.removeEventListener("pointerup", onUp, true);
          document.removeEventListener("pointercancel", onUp, true);
          node.classList.remove("is-editing");
          var hudEl = document.getElementById("denz-resize-hud");
          if (hudEl) hudEl.hidden = true;
          persistPose(key, node);
        }

        document.addEventListener("pointermove", onMove, true);
        document.addEventListener("pointerup", onUp, true);
        document.addEventListener("pointercancel", onUp, true);
      });
      node.appendChild(h);
    });
  }

  function mountLayoutBar() {
    /* Player UI: no Otključaj / Zaključaj / „Raspored zaključan“ bar. */
  }

  function mountDesk(root) {
    if (!root) return;
    root.innerHTML = "";
    revealNodes = [];
    odnosaGateNodes = [];

    var remount = function () {
      mountDesk(root);
    };

    var scene = el("div", "denz-desk-scene");
    scene.style.backgroundImage = 'url("' + DESK_BG + '")';
    var layer = el("div", "denz-docs-layer");
    scene.appendChild(layer);

    var locked = isLayoutLocked();
    if (!locked) scene.classList.add("is-layout-unlocked");
    deskCtx = { zTop: readZTop(), locked: locked };

    DOCS.forEach(function (doc, index) {
      var key = docKey(doc);
      /* After kutija unlock: remove ključ from desk */
      if (doc.id === "kutija-kljuc" && isKutijaOpen()) return;
      /* Lična karta appears only after Nikola USB print */
      if (doc.licnaReveal && !isLicnaOnDesk()) return;
      /* USB stick only while Cloud/Print pending — gone after successful Print. */
      if (doc.usbReveal && (isNikolaUsbDone() || !isUsbOnDesk())) return;
      var pose = resolvePose(key, index);
      /* Locked only: home over key, or Zaključaj-baked fleka snap. Author = free pose. */
      if (doc.id === "solja" && locked) {
        var forced = isSoljaOnFleka() ? soljaFlekaPose() : soljaCoverPose();
        pose = {
          left: forced.left,
          top: forced.top,
          width: forced.width,
          height: forced.height,
          rotate: forced.rotate,
          skewX: forced.skewX || 0,
          skewY: forced.skewY || 0,
          z: Math.max(pose.z || 0, forced.z || 760)
        };
      }
      /* Keep key under cup while cup is still covering it */
      if (doc.id === "kutija-kljuc" && locked && !isSoljaOnFleka()) {
        var cupZ = (soljaCoverPose().z || 760);
        pose = Object.assign({}, pose, { z: Math.min(pose.z || 716, cupZ - 10) });
      }
      if (pose.z > deskCtx.zTop) deskCtx.zTop = pose.z;

      var isWaStack = doc.kind === "wa-stack";
      var multi = isMultipage(doc) || isWaStack;
      var isFolder = doc.kind === "folder";
      var isPolaroidDeck = doc.kind === "polaroid-deck";
      var isMapRoll = doc.paper === "scroll";
      var isKutijaKey = doc.kind === "kutija-key";
      var isSoljaCup = doc.kind === "solja-cup";
      var isUsbStick = doc.kind === "usb-stick";
      var soljaFixedOnFleka = isSoljaCup && isSoljaOnFleka();
      var isCutout = !!doc.cutout || isMapRoll;
      var deskSrc =
        doc.id === "kutija" ? kutijaDeskSrc() : doc.src;
      /* EVERY desk item uses razglednica stretch path (denz-doc--photo + fill). */
      var node = el(
        "button",
        "denz-doc denz-doc--" +
          (doc.paper || "a5") +
          " denz-doc--photo" +
          (multi ? " denz-doc--stack" : "") +
          (isFolder ? " denz-doc--folder" : "") +
          (isPolaroidDeck ? " denz-doc--polaroid-deck" : "") +
          (isWaStack ? " denz-doc--wa-stack denz-doc--wa-print" : "") +
          (isMapRoll ? " denz-doc--map-roll" : "") +
          (doc.cutout ? " denz-doc--cutout" : "") +
          (isKutijaKey ? " denz-doc--kutija-key" : "") +
          (isSoljaCup ? " denz-doc--solja" : "") +
          (isUsbStick ? " denz-doc--usb" : "") +
          (doc.id === "fleka" ? " denz-doc--fleka" : "") +
          (doc.id === "kutija" ? " denz-doc--kutija" : "") +
          (doc.id === "kutija" && isKutijaOpen() ? " is-kutija-open" : "") +
          (isSoljaCup && isSoljaOnFleka() ? " is-solja-on-fleka" : "") +
          (doc.paper === "photo" ? " denz-doc--razglednica" : "") +
          (!isWaStack && (doc.paper === "wa-print" || doc.paper === "phone")
            ? " denz-doc--wa-print"
            : "") +
          (locked ? " is-layout-locked" : " is-placeable")
      );
      if (doc.phoneOwner) {
        node.setAttribute("data-phone-owner", doc.phoneOwner);
      }
      node.type = "button";
      var tip = isPolaroidDeck
        ? "Osumnjičeni"
        : isWaStack
          ? "Telefon: " +
            (doc.phoneOwner || doc.label || "WA") +
            " — štampa sa spajalicom"
          : isFolder
            ? (doc.label || "Izjave") + " — fascikla"
            : doc.id === "mapa-odnosa" || doc.id === "mapa-odnosa-papir"
              ? doc.label
              : doc.id === "kutija"
                ? isKutijaOpen()
                  ? "Kutija (otvorena)"
                  : "Kutija (zaključana)"
                : isKutijaKey
                  ? isSoljaOnFleka()
                    ? "Ključ — prevuci na kutiju"
                    : "Ključ"
                  : isSoljaCup
                    ? soljaFixedOnFleka
                      ? "Šolja"
                      : "Šolja — prevuci na fleku"
                    : isUsbStick
                      ? doc.label || "USB"
                      : doc.id === "fleka"
                        ? "Fleka"
                        : isMapRoll
                          ? "Mapa mesta zločina"
                          : multi
                            ? (doc.label || "Dnevnik") +
                              " — " +
                              doc.pages.length +
                              " strane"
                            : doc.label || key;
      /* Razglednica / polaroid: no role tooltips on hover */
      if (doc.id === "sfinga" || isPolaroidDeck || soljaFixedOnFleka) {
        node.setAttribute("aria-label", tip);
        node.removeAttribute("title");
      } else {
        node.setAttribute("aria-label", tip);
        node.title = tip;
      }
      node.setAttribute("data-doc-key", key);
      node._denzPose = {
        left: pose.left,
        top: pose.top,
        width: pose.width,
        height: pose.height,
        rotate: pose.rotate || 0,
        skewX: pose.skewX || 0,
        skewY: pose.skewY || 0
      };
      node.style.zIndex = String(pose.z);

      if (doc.reveal) {
        node.classList.add("denz-doc--reveal");
        revealNodes.push(node);
      }
      if (doc.odnosaGate) {
        node.classList.add("denz-doc--odnosa-gate");
        odnosaGateNodes.push(node);
      }

      if (multi) {
        node.appendChild(buildStackFace(doc));
      } else {
        var img = el("img");
        img.src = deskSrc;
        img.alt = doc.id === "sfinga" ? "" : doc.label || "";
        img.draggable = false;
        node.appendChild(img);
        /* No on-desk text — name only via hover tooltip (title) */
      }
      /* Accuse label + ring only via syncAccuseReadyUi when checklist complete. */
      layer.appendChild(node);
      applyPoseStyle(node, node._denzPose, scene);
      syncStretchImg(node);

      /* Solja on fleka: fixed prop — no author handles while snapped */
      if (!locked && !soljaFixedOnFleka) {
        attachEditHandles(
          node,
          scene,
          key,
          function () {
            return node._denzPose;
          },
          function (p) {
            node._denzPose = p;
          }
        );
      }

      var drag = null;
      node.addEventListener("pointerdown", function (e) {
        if (e.button != null && e.button !== 0) return;
        if (node.classList.contains("is-sealed")) return;
        if (e.target && e.target.closest && e.target.closest(".denz-doc__handle")) {
          return;
        }
        /* Solja on fleka: forever fixed — no move / no click-zoom */
        if (soljaFixedOnFleka) {
          e.preventDefault();
          return;
        }
        e.preventDefault();
        bringToFront(node, key);
        var rect = scene.getBoundingClientRect();
        /* Player: key→kutija and solja→fleka drag even when layout locked. */
        if (locked && (isKutijaKey || isSoljaCup)) {
          var oL = node._denzPose.left;
          var oT = node._denzPose.top;
          if (isSoljaCup && !isSoljaOnFleka()) {
            var lifted0 = liftSoljaRevealKey(node, scene, layer);
            oL = lifted0.left;
            oT = lifted0.top;
          }
          drag = {
            id: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            origLeft: oL,
            origTop: oT,
            moved: false,
            rect: rect,
            keyDrop: isKutijaKey,
            soljaDrop: isSoljaCup,
            soljaLifted: isSoljaCup && !isSoljaOnFleka()
          };
          try {
            node.setPointerCapture(e.pointerId);
          } catch (err) { /* ignore */ }
          node.classList.add("is-dragging");
          return;
        }
        if (locked) {
          drag = {
            id: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            moved: false,
            lockedClick: true
          };
          try {
            node.setPointerCapture(e.pointerId);
          } catch (err2) { /* ignore */ }
          return;
        }
        node.setPointerCapture(e.pointerId);
        var uL = node._denzPose.left;
        var uT = node._denzPose.top;
        if (isSoljaCup && !isSoljaOnFleka()) {
          var lifted1 = liftSoljaRevealKey(node, scene, layer);
          uL = lifted1.left;
          uT = lifted1.top;
        }
        drag = {
          id: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          origLeft: uL,
          origTop: uT,
          moved: false,
          rect: rect,
          keyDrop: isKutijaKey,
          soljaDrop: isSoljaCup,
          soljaLifted: isSoljaCup && !isSoljaOnFleka()
        };
        node.classList.add("is-dragging");
      });

      node.addEventListener("pointermove", function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        if (drag.lockedClick) {
          if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) >= DRAG_THRESHOLD_PX) {
            drag.moved = true;
          }
          return;
        }
        var dx = e.clientX - drag.startX;
        var dy = e.clientY - drag.startY;
        if (!drag.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
        drag.moved = true;
        var pctX = (dx / drag.rect.width) * 100;
        var pctY = (dy / drag.rect.height) * 100;
        node._denzPose.left = Math.max(-2, Math.min(92, drag.origLeft + pctX));
        node._denzPose.top = Math.max(-2, Math.min(88, drag.origTop + pctY));
        applyPoseStyle(node, node._denzPose, scene);
      });

      function endDrag(e) {
        if (!drag || e.pointerId !== drag.id) return;
        var wasClick = !drag.moved;
        var keyDrop = !!drag.keyDrop;
        var soljaDrop = !!drag.soljaDrop;
        var soljaLifted = !!drag.soljaLifted;
        var dropX = e.clientX;
        var dropY = e.clientY;
        var origLeft = drag.origLeft;
        var origTop = drag.origTop;
        var wasLockedPuzzleDrag = (keyDrop || soljaDrop) && locked;
        node.classList.remove("is-dragging");
        drag = null;

        if (soljaDrop && !wasClick) {
          clearSoljaLiftClass(node, layer);
          if (!locked) {
            /* Author: never auto-return to key — free place + persist */
            if (hitDocKeyAt(layer, "fleka", dropX, dropY)) setSoljaOnFleka(true);
            else setSoljaOnFleka(false);
            persistPose(key, node);
            return;
          }
          if (hitDocKeyAt(layer, "fleka", dropX, dropY)) {
            setSoljaOnFleka(true);
            remount(); /* snaps to Zaključaj-baked solja-fleka */
            return;
          }
          /* Locked miss → return over key */
          setSoljaOnFleka(false);
          var cover = soljaCoverPose();
          node._denzPose.left = cover.left;
          node._denzPose.top = cover.top;
          node._denzPose.width = cover.width;
          node._denzPose.height = cover.height;
          node._denzPose.rotate = cover.rotate;
          applyPoseStyle(node, node._denzPose, scene);
          return;
        }

        if (soljaDrop && wasClick && soljaLifted && locked) {
          /* Locked click only — restore cover, then zoom cup */
          var coverClick = soljaCoverPose();
          node._denzPose.left = coverClick.left;
          node._denzPose.top = coverClick.top;
          applyPoseStyle(node, node._denzPose, scene);
          clearSoljaLiftClass(node, layer);
        }

        if (keyDrop && !wasClick && !isKutijaOpen()) {
          if (hitDocKeyAt(layer, "kutija", dropX, dropY)) {
            /* Unlock box in place — key snaps back to baked desk pose (never into box) */
            restoreKutijaKeyDeskPose();
            setKutijaOpen(true);
            remount();
            return;
          }
          if (wasLockedPuzzleDrag) {
            node._denzPose.left = origLeft;
            node._denzPose.top = origTop;
            applyPoseStyle(node, node._denzPose, scene);
            return;
          }
        }

        /* Never persist key drop pose onto the box; ključ pose is forced from bake. */
        if (!wasClick && !wasLockedPuzzleDrag && !soljaDrop && !keyDrop) {
          persistPose(key, node);
        }

        if (wasClick) openDoc(doc);
      }

      node.addEventListener("pointerup", endDrag);
      node.addEventListener("pointercancel", endDrag);
    });

    writeZTop(deskCtx.zTop);

    var side = el("aside", "denz-side");
    var found = el("div", "denz-found");
    syncReadTimeMarks();
    syncDocViewMarks();
    syncPlayMark();
    mountFoundChecklist(found);
    side.appendChild(found);
    startPlayClock();

    mountLayoutBar(root, scene, layer, remount);
    /* Checklist sits outside scene, immediately right of the frame. */
    root.appendChild(scene);
    root.appendChild(side);
    /* Scene now has layout — re-apply px sizes from independent W%/H%. */
    var placed = layer.querySelectorAll(".denz-doc");
    for (var pi = 0; pi < placed.length; pi++) {
      if (placed[pi]._denzPose) applyPoseStyle(placed[pi], placed[pi]._denzPose, scene);
    }
    refreshRevealDocs();
    refreshOdnosaGateDocs();
  }

  function boot() {
    try {
      /* Stale LS from older Print path kept USB on desk after success — clear it. */
      if ((isNikolaUsbDone() || isLicnaOnDesk()) && isUsbOnDesk()) {
        setUsbOnDesk(false);
      }
      var poseRevBump = storageGet(STORAGE_POSE_REV, "") !== POSE_REV;
      if (poseRevBump) {
        localStorage.removeItem(STORAGE_POS);
        localStorage.removeItem(STORAGE_BAKED);
        localStorage.removeItem(STORAGE_SOLJA_FLEKA);
        storageSet(STORAGE_POSE_REV, POSE_REV);
      }
      /* lb82: poses baked into DEFAULT_ODNOSA_POSES — lock layout */
      if (storageGet(STORAGE_ODNOSA_EDIT_REV, "") !== ODNOSA_EDIT_REV) {
        setLayoutLocked(true);
        storageSet(STORAGE_ODNOSA_EDIT_REV, ODNOSA_EDIT_REV);
      }
      /* Player desk: layout always locked (no Otključaj bar). */
      setLayoutLocked(true);
    } catch (err) { /* ignore */ }
    var bootRoot =
      document.getElementById("denz-desk-root") ||
      document.getElementById("fpi-desk-root");
    if (isCaseWon()) {
      showEndingPaperDesk();
    } else {
      mountDesk(bootRoot);
    }
  }

  global.denz121FlatDesk = {
    docs: DOCS,
    questions: QUESTIONS,
    docs1xMissing: docs1xMissing,
    docs1xTracked: function () {
      return viewTrackedDocs().map(function (d) {
        var id = docKey(d);
        return { id: id, views: getDocViewCount(id) };
      });
    },
    remount: boot,
    bakeFromDom: function () {
      var root = document.getElementById("denz-desk-root");
      var layer = root && root.querySelector(".denz-docs-layer");
      if (layer) return bakeFromDom(layer);
      return null;
    },
    bakeOdnosaPoses: bakeOdnosaPoses,
    setLayoutLocked: setLayoutLocked,
    isLayoutLocked: isLayoutLocked
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
