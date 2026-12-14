/**
 * ST119-GB document / evidence viewer — list + preview, prev/next, Esc→hub.
 * Content catalog mirrors existing 1-arhiva-*.html / 1-dokazi.html assets only.
 */
(function (global) {
  var HUB = "slucaj1.html";
  var STORAGE_KEY = "st119-pročitano-v1";

  var ARCHIVE = [
    {
      id: "policijski",
      title: "Policijski izveštaj",
      thumb: "../img/s1-5.jpg",
      href: "1-arhiva-POLICIJSKI%20IZVESTAJ.html",
      pages: [
        { src: "assets/POLICIJSKI%20IZVESTAJ-1.jpg", label: "Policijski zapisnik" }
      ]
    },
    {
      id: "autopsija",
      title: "Izveštaj sa autopsije",
      thumb: "../img/s1-7.jpg",
      href: "1-arhiva-IZVESTAJ%20SA%20AUTOPSIJE.html",
      pages: [
        { src: "assets/Izvestaj%20sa%20autopsije%201.jpg", label: "Izveštaj sa autopsije" }
      ]
    },
    {
      id: "bolnicka",
      title: "Bolnička dokumentacija",
      thumb: "../img/s1-2.jpg",
      href: "1-arhiva-BOLNICKA%20DOKUMENTACIJA.html",
      pages: [
        { src: "assets/Karton.jpg", label: "Karton" },
        { src: "assets/Milan%20Jovanovic.jpg", label: "Milan Jovanović" }
      ]
    },
    {
      id: "svedoci",
      title: "Izjave svedoka",
      thumb: "../img/s1-3.jpg",
      href: "1-arhiva-IZJAVE%20SVEDOKA.html",
      pages: [
        { src: "assets/Ispitivanje%20Ana%20Cvijanovic.jpg", label: "Ana Cvijanović" },
        { src: "assets/Ispitivanje%20Ivan%20Melnik.jpg", label: "Ivan Melnik" },
        { src: "assets/Ispitivanje%20Jelica%20Saric.jpg", label: "Jelica Šarić" },
        { src: "assets/Ispitivanje%20Milan%20Jovanovic.jpg", label: "Milan Jovanović" },
        { src: "assets/Ispitivanje%20Nikolija%20Stojimirovic.jpg", label: "Nikolija Stojimirović" },
        { src: "assets/Ispitivanje%20Novak%20Horvat.jpg", label: "Novak Horvat" },
        { src: "assets/Ispitivanje%20Vlastimir%20Gilic.jpg", label: "Vlastimir Gilić" }
      ]
    },
    {
      id: "dnevnici",
      title: "Kopije dnevnika",
      thumb: "../img/s1-4.jpg",
      href: "1-arhiva-KOPIJE%20DNEVNIKA.html",
      pages: [
        { src: "assets/Dnevnik%20milan%20skeniran.jpg", label: "Dnevnik — Milan" },
        { src: "assets/Dnevnik%20Nikolija%20skeniran.jpg", label: "Dnevnik — Nikolija" },
        { src: "assets/Dnevnik%20Novak%20skeniran.jpg", label: "Dnevnik — Novak" }
      ]
    },
    {
      id: "porodica",
      title: "Izjave porodice",
      thumb: "../img/s1-6.jpg",
      href: "1-arhiva-IZJAVE%20PORODICA.html",
      pages: [
        { src: "assets/IZJAVA%201.jpg", label: "Izjava 1" },
        { src: "assets/IZJAVA%202.jpg", label: "Izjava 2" },
        { src: "assets/IZJAVA%203.jpg", label: "Izjava 3" },
        { src: "assets/IZJAVA%204.jpg", label: "Izjava 4" },
        { src: "assets/IZJAVA%205.jpg", label: "Izjava 5" },
        { src: "assets/IZJAVA%206.jpg", label: "Izjava 6" }
      ]
    },
    {
      id: "projekat",
      title: "Građevinski projekat",
      thumb: "../img/s1-8.jpg",
      href: "1-arhiva-GRADJEVINSKI%20PROJEKAT.html",
      pages: [
        { src: "assets/PROJEKAT.png", label: "Plan — IV sprat, blok B" }
      ]
    },
    {
      id: "pisma",
      title: "Pisma",
      thumb: "../img/s1-9.jpg",
      href: "1-arhiva-PISMA.html",
      pages: [
        { src: "assets/stolica.jpg", label: "Pošta Smiljana Gilić — Bratislava Pecić" }
      ]
    }
  ];

  var EVIDENCE = [
    { id: "crtez-jelica1", title: "Crtež Jelica 1", src: "assets/CRTEZ%20JELICA1.jpg" },
    { id: "crtez-jelica2", title: "Crtež Jelica 2", src: "assets/CRTEZ%20JELICA2.jpg" },
    { id: "crtez-andrijana", title: "Crtež Andrijana", src: "assets/CRTEZ%20ANDRIJANA.jpg" },
    { id: "crtez-milan", title: "Crtež Milan", src: "assets/CRTEZ%20MILAN.jpg" },
    { id: "crtez-nikolija", title: "Crtež Nikolija", src: "assets/CRTEZ%20NIKOLIJA.jpg" },
    { id: "crtez-novak", title: "Crtež Novak", src: "assets/CRTEZ%20NOVAK.jpg" },
    { id: "kancelarija", title: "Doktorska kancelarija", src: "assets/DOKTORSKA%20KANCELARIJA.jpg" },
    { id: "kompjuter", title: "Kompjuter", src: "assets/KOMPJUTER-2.png" },
    { id: "tabla", title: "Tabla koš sestre", src: "assets/TABLA%20KOS%20SESTRE.jpg" },
    { id: "poruka", title: "Poruka", src: "assets/PORUKA.jpg" },
    { id: "rengen", title: "Rendgen", src: "assets/rengen.jpg" },
    { id: "pano", title: "Pano", src: "assets/PANO-1.jpg" }
  ];

  /**
   * Unlocked laptop diary — sequential pages of one journal (1c–7c),
   * not separate documents.
   */
  var TECH_DIARY = {
    title: "Dnevnik sestre Bratislave Pecić",
    pages: [
      { src: "assets/1c.png" },
      { src: "assets/2c.png" },
      { src: "assets/3c.png" },
      { src: "assets/4c.png" },
      { src: "assets/5c.png" },
      { src: "assets/6c.png" },
      { src: "assets/7c.png" }
    ]
  };

  var TECH_BACK = "1-tehnologije.html";

  function loadRead() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function saveRead(map) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (e) { /* ignore */ }
  }

  function markRead(key) {
    var map = loadRead();
    map[key] = 1;
    saveRead(map);
  }

  function isRead(key) {
    return !!loadRead()[key];
  }

  function folderReadKey(folderId) {
    return "folder:" + folderId;
  }

  function pageReadKey(folderId, pageIndex) {
    return "page:" + folderId + ":" + pageIndex;
  }

  function evidenceReadKey(id) {
    return "dokaz:" + id;
  }

  function findFolder(id) {
    for (var i = 0; i < ARCHIVE.length; i++) {
      if (ARCHIVE[i].id === id) {
        return ARCHIVE[i];
      }
    }
    return ARCHIVE[0];
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) {
      node.className = cls;
    }
    if (text != null) {
      node.textContent = text;
    }
    return node;
  }

  function mountArchive(root) {
    var folderId = (location.hash || "").replace(/^#/, "") || root.getAttribute("data-folder") || ARCHIVE[0].id;
    var folder = findFolder(folderId);
    var pageIndex = 0;

    var side = el("aside", "st119-viewer__side");
    side.appendChild(el("h2", null, "Fascikle"));
    var list = el("ul", "st119-viewer__list");
    side.appendChild(list);

    var pagesHeading = el("h2", null, "Stranice");
    pagesHeading.style.marginTop = "0.85rem";
    side.appendChild(pagesHeading);
    var pageList = el("ul", "st119-viewer__list st119-viewer__pages");
    side.appendChild(pageList);

    var main = el("section", "st119-viewer__main");
    var toolbar = el("div", "st119-viewer__toolbar");
    var title = el("h1", "st119-viewer__title");
    var meta = el("p", "st119-viewer__meta");
    var nav = el("div", "st119-viewer__nav");
    var prevBtn = el("button", null, "‹ Prethodna");
    prevBtn.type = "button";
    var nextBtn = el("button", null, "Sledeća ›");
    nextBtn.type = "button";
    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);
    var back = el("a", "st119-viewer__back", "Nazad na hub");
    back.href = HUB;
    toolbar.appendChild(title);
    toolbar.appendChild(meta);
    toolbar.appendChild(nav);
    toolbar.appendChild(back);
    main.appendChild(toolbar);
    main.appendChild(el("p", "st119-viewer__hint", "Strelice ← → menjaju stranicu · Esc ili Nazad vraća na hub slučaja"));
    var frame = el("div", "st119-viewer__frame");
    var img = document.createElement("img");
    img.alt = "Dokument";
    frame.appendChild(img);
    main.appendChild(frame);

    root.className = (root.className ? root.className + " " : "") + "st119-viewer";
    root.innerHTML = "";
    root.appendChild(side);
    root.appendChild(main);

    function setHash(id) {
      if (history.replaceState) {
        history.replaceState(null, "", "#" + id);
      } else {
        location.hash = id;
      }
    }

    function renderFolderList() {
      list.innerHTML = "";
      ARCHIVE.forEach(function (f) {
        var li = document.createElement("li");
        var btn = el("button", "st119-viewer__item");
        btn.type = "button";
        if (f.id === folder.id) {
          btn.className += " is-active";
        }
        if (isRead(folderReadKey(f.id))) {
          btn.className += " is-read";
        }
        var thumb = document.createElement("img");
        thumb.className = "st119-viewer__thumb";
        thumb.src = f.thumb;
        thumb.alt = "";
        btn.appendChild(thumb);
        btn.appendChild(el("span", null, f.title));
        if (isRead(folderReadKey(f.id))) {
          btn.appendChild(el("span", "st119-viewer__mark", "pročitano"));
        }
        btn.addEventListener("click", function () {
          folder = f;
          pageIndex = 0;
          setHash(f.id);
          render();
        });
        li.appendChild(btn);
        list.appendChild(li);
      });
    }

    function renderPageList() {
      pageList.innerHTML = "";
      folder.pages.forEach(function (p, i) {
        var li = document.createElement("li");
        var btn = el("button", "st119-viewer__item");
        btn.type = "button";
        if (i === pageIndex) {
          btn.className += " is-active";
        }
        if (isRead(pageReadKey(folder.id, i))) {
          btn.className += " is-read";
        }
        btn.appendChild(el("span", null, (i + 1) + ". " + p.label));
        if (isRead(pageReadKey(folder.id, i))) {
          btn.appendChild(el("span", "st119-viewer__mark", "✓"));
        }
        btn.addEventListener("click", function () {
          pageIndex = i;
          render();
        });
        li.appendChild(btn);
        pageList.appendChild(li);
      });
    }

    function markCurrent() {
      markRead(pageReadKey(folder.id, pageIndex));
      var all = true;
      for (var i = 0; i < folder.pages.length; i++) {
        if (!isRead(pageReadKey(folder.id, i))) {
          all = false;
          break;
        }
      }
      if (all) {
        markRead(folderReadKey(folder.id));
      }
    }

    function render() {
      var page = folder.pages[pageIndex] || folder.pages[0];
      title.textContent = folder.title;
      meta.textContent = (pageIndex + 1) + " / " + folder.pages.length + " — " + page.label;
      img.src = page.src;
      img.alt = page.label;
      prevBtn.disabled = pageIndex <= 0;
      nextBtn.disabled = pageIndex >= folder.pages.length - 1;
      markCurrent();
      renderFolderList();
      renderPageList();
    }

    prevBtn.addEventListener("click", function () {
      if (pageIndex > 0) {
        pageIndex -= 1;
        render();
      }
    });
    nextBtn.addEventListener("click", function () {
      if (pageIndex < folder.pages.length - 1) {
        pageIndex += 1;
        render();
      }
    });

    global.addEventListener("hashchange", function () {
      var id = (location.hash || "").replace(/^#/, "");
      if (!id) {
        return;
      }
      folder = findFolder(id);
      pageIndex = 0;
      render();
    });

    global.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        window.location.href = HUB;
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevBtn.click();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        nextBtn.click();
      }
    });

    setHash(folder.id);
    render();
  }

  /**
   * Flat list + preview (dokazi / laptop zapažanja).
   * opts: { items, listTitle, readPrefix, backHref, backLabel, hint, prevLabel, nextLabel }
   */
  function mountFlatViewer(root, opts) {
    var items = opts.items || [];
    var readPrefix = opts.readPrefix || "item";
    var backHref = opts.backHref || HUB;
    var index = 0;

    function itemKey(id) {
      return readPrefix + ":" + id;
    }

    var side = el("aside", "st119-viewer__side");
    side.appendChild(el("h2", null, opts.listTitle || "Stavke"));
    var list = el("ul", "st119-viewer__list");
    side.appendChild(list);

    var main = el("section", "st119-viewer__main");
    var toolbar = el("div", "st119-viewer__toolbar");
    var title = el("h1", "st119-viewer__title");
    var meta = el("p", "st119-viewer__meta");
    var nav = el("div", "st119-viewer__nav");
    var prevBtn = el("button", null, opts.prevLabel || "‹ Prethodni");
    prevBtn.type = "button";
    var nextBtn = el("button", null, opts.nextLabel || "Sledeći ›");
    nextBtn.type = "button";
    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);
    var back = el("a", "st119-viewer__back", opts.backLabel || "Nazad");
    back.href = backHref;
    toolbar.appendChild(title);
    toolbar.appendChild(meta);
    toolbar.appendChild(nav);
    toolbar.appendChild(back);
    if (backHref !== HUB) {
      var hub = el("a", "st119-viewer__back", "Hub");
      hub.href = HUB;
      toolbar.appendChild(hub);
    }
    main.appendChild(toolbar);
    main.appendChild(
      el(
        "p",
        "st119-viewer__hint",
        opts.hint || ("Strelice ← → · Esc — " + (opts.backLabel || "nazad"))
      )
    );
    var frame = el("div", "st119-viewer__frame");
    var img = document.createElement("img");
    frame.appendChild(img);
    main.appendChild(frame);

    root.className = (root.className ? root.className + " " : "") + "st119-viewer";
    root.innerHTML = "";
    root.appendChild(side);
    root.appendChild(main);

    function render() {
      if (!items.length) {
        return;
      }
      var item = items[index];
      title.textContent = item.title;
      meta.textContent = index + 1 + " / " + items.length;
      img.src = item.src;
      img.alt = item.title;
      prevBtn.disabled = index <= 0;
      nextBtn.disabled = index >= items.length - 1;
      markRead(itemKey(item.id));
      list.innerHTML = "";
      items.forEach(function (ev, i) {
        var li = document.createElement("li");
        var btn = el("button", "st119-viewer__item");
        btn.type = "button";
        if (i === index) {
          btn.className += " is-active";
        }
        if (isRead(itemKey(ev.id))) {
          btn.className += " is-read";
        }
        var thumb = document.createElement("img");
        thumb.className = "st119-viewer__thumb";
        thumb.src = ev.src;
        thumb.alt = "";
        btn.appendChild(thumb);
        btn.appendChild(el("span", null, ev.title));
        if (isRead(itemKey(ev.id))) {
          btn.appendChild(el("span", "st119-viewer__mark", "pročitano"));
        }
        btn.addEventListener("click", function () {
          index = i;
          render();
        });
        li.appendChild(btn);
        list.appendChild(li);
      });
    }

    prevBtn.addEventListener("click", function () {
      if (index > 0) {
        index -= 1;
        render();
      }
    });
    nextBtn.addEventListener("click", function () {
      if (index < items.length - 1) {
        index += 1;
        render();
      }
    });

    global.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        window.location.href = backHref;
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevBtn.click();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        nextBtn.click();
      }
    });

    render();
  }

  function mountEvidence(root) {
    mountFlatViewer(root, {
      items: EVIDENCE,
      listTitle: "Dokazi",
      readPrefix: "dokaz",
      backHref: HUB,
      backLabel: "Nazad na hub",
      hint: "Strelice ← → · Esc ili Nazad vraća na hub"
    });
  }

  /** Single diary book: page-turn through connected pages. */
  function mountDiary(root) {
    var pages = TECH_DIARY.pages || [];
    var backHref = TECH_BACK;
    var index = 0;
    var total = pages.length;

    function pageKey(i) {
      return "diary:page:" + i;
    }

    root.className = (root.className ? root.className + " " : "") + "st119-viewer st119-viewer--diary";
    root.innerHTML = "";

    var main = el("section", "st119-viewer__main");
    var toolbar = el("div", "st119-viewer__toolbar");
    var title = el("h1", "st119-viewer__title", TECH_DIARY.title);
    var meta = el("p", "st119-viewer__meta");
    var nav = el("div", "st119-viewer__nav");
    var prevBtn = el("button", null, "‹ Prethodna strana");
    prevBtn.type = "button";
    var nextBtn = el("button", null, "Sledeća strana ›");
    nextBtn.type = "button";
    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);
    var back = el("a", "st119-viewer__back", "Nazad na tehnologije");
    back.href = backHref;
    var hub = el("a", "st119-viewer__back", "Hub");
    hub.href = HUB;
    toolbar.appendChild(title);
    toolbar.appendChild(meta);
    toolbar.appendChild(nav);
    toolbar.appendChild(back);
    toolbar.appendChild(hub);
    main.appendChild(toolbar);
    main.appendChild(
      el(
        "p",
        "st119-viewer__hint",
        "Jedan dnevnik · listaj stranice ← → · Esc — tehnologije"
      )
    );

    var frame = el("div", "st119-viewer__frame");
    var img = document.createElement("img");
    img.alt = "Stranica dnevnika";
    frame.appendChild(img);
    main.appendChild(frame);

    var strip = el("div", "st119-viewer__pagestrip");
    strip.setAttribute("aria-label", "Stranice dnevnika");
    main.appendChild(strip);

    root.appendChild(main);

    function renderStrip() {
      strip.innerHTML = "";
      pages.forEach(function (p, i) {
        var btn = el("button", "st119-viewer__pagebtn");
        btn.type = "button";
        if (i === index) {
          btn.className += " is-active";
        }
        if (isRead(pageKey(i))) {
          btn.className += " is-read";
        }
        var thumb = document.createElement("img");
        thumb.src = p.src;
        thumb.alt = "";
        btn.appendChild(thumb);
        btn.appendChild(el("span", null, "str. " + (i + 1)));
        btn.addEventListener("click", function () {
          index = i;
          render();
        });
        strip.appendChild(btn);
      });
    }

    function render() {
      if (!total) {
        return;
      }
      var page = pages[index];
      meta.textContent = "Strana " + (index + 1) + " / " + total;
      img.src = page.src;
      img.alt = "Dnevnik — strana " + (index + 1) + " od " + total;
      prevBtn.disabled = index <= 0;
      nextBtn.disabled = index >= total - 1;
      markRead(pageKey(index));
      renderStrip();
    }

    prevBtn.addEventListener("click", function () {
      if (index > 0) {
        index -= 1;
        render();
      }
    });
    nextBtn.addEventListener("click", function () {
      if (index < total - 1) {
        index += 1;
        render();
      }
    });

    global.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        window.location.href = backHref;
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevBtn.click();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        nextBtn.click();
      }
    });

    render();
  }

  function boot() {
    var archiveRoot = document.getElementById("st119-archive-viewer");
    if (archiveRoot) {
      mountArchive(archiveRoot);
    }
    var evidenceRoot = document.getElementById("st119-evidence-viewer");
    if (evidenceRoot) {
      mountEvidence(evidenceRoot);
    }
    var techRoot = document.getElementById("st119-tech-viewer");
    if (techRoot) {
      mountDiary(techRoot);
    }
  }

  global.st119ArchiveCatalog = ARCHIVE;
  global.st119EvidenceCatalog = EVIDENCE;
  global.st119TechDiary = TECH_DIARY;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
