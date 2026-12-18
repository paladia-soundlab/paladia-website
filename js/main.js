/*
 * Paladia site behavior. Content lives in js/content.js —
 * you normally don't need to edit this file.
 */
(function () {
  "use strict";

  var C = window.PALADIA || {};
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function $(sel) { return document.querySelector(sel); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "text") node.textContent = attrs[k];
        else if (k === "class") node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  // "2027-02-06" -> local Date at midnight (avoids timezone shifts)
  function parseDate(s) {
    var p = String(s).split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }

  function today() {
    var d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  /* ---------- Members ---------- */
  function renderMembers() {
    var list = $("#members-list");
    if (!list) return;

    var bp = C.bandPhoto;
    var img = $("#band-photo");
    if (bp && bp.src) {
      img.src = bp.src;
      img.alt = bp.alt || "Paladia";
      img.hidden = false;
    } else {
      $(".band-photo__ltr").hidden = true;
    }

    (C.members || []).forEach(function (m) {
      list.appendChild(el("li", { class: "member" }, [
        el("span", { class: "member__name", text: m.name }),
        el("span", { class: "member__role", text: m.role })
      ]));
    });
  }

  /* ---------- Shows ---------- */
  function showItem(s) {
    var d = parseDate(s.date);
    var dateBox = el("p", { class: "show__date" }, [
      el("span", { class: "show__month", text: MONTHS[d.getMonth()] }),
      el("span", { class: "show__day", text: String(d.getDate()) }),
      el("span", { class: "show__year", text: String(d.getFullYear()) })
    ]);

    var metaBits = [s.city, s.time].filter(Boolean).join(" · ");
    var info = el("div", { class: "show__info" }, [
      el("h4", { class: "show__venue", text: s.venue }),
      metaBits ? el("p", { class: "show__meta", text: metaBits }) : null,
      s.note ? el("p", { class: "show__note", text: s.note }) : null
    ]);

    var actions = el("div", { class: "show__actions" });
    if (s.ticketUrl) actions.appendChild(el("a", { class: "btn btn--primary", href: s.ticketUrl, target: "_blank", rel: "noopener", text: s.ticketLabel || "Tickets" }));
    if (s.infoUrl) actions.appendChild(el("a", { class: "btn btn--ghost", href: s.infoUrl, target: "_blank", rel: "noopener", text: "Details" }));

    return el("li", { class: "show reveal" }, [dateBox, info, actions.childNodes.length ? actions : null]);
  }

  function renderShows() {
    var now = today();
    var shows = (C.shows || []).slice();
    // Only upcoming shows are listed; past dates drop off automatically.
    var upcoming = shows.filter(function (s) { return parseDate(s.date) >= now; })
      .sort(function (a, b) { return parseDate(a.date) - parseDate(b.date); });

    var up = $("#upcoming-shows");
    if (upcoming.length) {
      var ul = el("ul", { class: "show-list" });
      upcoming.forEach(function (s) { ul.appendChild(showItem(s)); });
      up.appendChild(ul);
    } else {
      up.appendChild(el("div", { class: "shows__empty reveal" }, [
        el("p", { class: "shows__empty-title", text: "New dates coming soon" }),
        (function () {
          var p = el("p");
          p.append("Follow ");
          p.appendChild(el("a", { href: C.links.instagram, target: "_blank", rel: "noopener", text: "@paladiasoundlab" }));
          p.append(" for the next show, or ");
          p.appendChild(el("a", { href: "#booking", text: "book us for yours" }));
          p.append(".");
          return p;
        })()
      ]));
    }

    var venues = $("#venue-list");
    (C.venues || []).forEach(function (v) { venues.appendChild(el("li", { text: v })); });
    if (!(C.venues || []).length) venues.parentNode.hidden = true;
  }

  /* ---------- Watch & Listen ---------- */
  function renderListen() {
    var box = $("#listen");
    var ep = C.ep || {};
    if (ep.released && (ep.tracks || []).length) {
      box.appendChild(el("h3", { class: "listen__title", text: ep.title || "The EP" }));
      if (ep.note) box.appendChild(el("p", { text: ep.note }));
      var ul = el("ul", { class: "listen__tracks" });
      ep.tracks.forEach(function (t) {
        ul.appendChild(el("li", {}, [el("a", { href: t.url, target: "_blank", rel: "noopener", text: "▶ " + t.title })]));
      });
      box.appendChild(ul);
    } else {
      box.appendChild(el("h3", { class: "listen__title", text: "The EP is on its way" }));
      box.appendChild(el("p", { text: ep.note || "New music coming soon." }));
    }
  }

  function renderClips() {
    var wrap = $("#clips");
    var clips = C.clips || [];
    if (!clips.length) { wrap.hidden = true; return; }

    clips.forEach(function (c) {
      var quote = el("blockquote", {
        class: "instagram-media",
        "data-instgrm-permalink": c.url,
        "data-instgrm-version": "14"
      }, [
        el("a", { class: "clip__fallback", href: c.url, target: "_blank", rel: "noopener", text: "▶ Watch on Instagram" })
      ]);
      wrap.appendChild(el("div", { class: "clip reveal" }, [
        el("h3", { class: "clip__title", text: c.title }),
        quote
      ]));
    });

    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.instagram.com/embed.js";
    document.body.appendChild(s);
  }

  /* ---------- Gallery + lightbox ---------- */
  function renderGallery() {
    var grid = $("#gallery-grid");
    var photos = C.gallery || [];

    if (!photos.length) {
      // Placeholder tiles until real photos are added in content.js
      ["a", "b", "c", "b", "a", "c"].forEach(function (v) {
        grid.appendChild(el("li", { class: "gallery__item" }, [
          el("div", { class: "gallery__placeholder gallery__placeholder--" + v, text: "Photo coming" })
        ]));
      });
      return;
    }

    photos.forEach(function (p, i) {
      var btn = el("button", { class: "gallery__button", type: "button", "aria-label": "Open photo: " + p.alt }, [
        el("img", { src: p.src, alt: p.alt, loading: "lazy" })
      ]);
      btn.addEventListener("click", function () { openLightbox(i); });
      grid.appendChild(el("li", { class: "gallery__item reveal" }, [btn]));
    });

    var box = $("#lightbox");
    var img = box.querySelector(".lightbox__img");
    var current = 0;

    function show(i) {
      current = (i + photos.length) % photos.length;
      img.src = photos[current].src;
      img.alt = photos[current].alt;
    }
    function openLightbox(i) {
      show(i);
      if (typeof box.showModal === "function") box.showModal();
    }

    box.querySelector(".lightbox__close").addEventListener("click", function () { box.close(); });
    box.querySelector(".lightbox__nav--prev").addEventListener("click", function () { show(current - 1); });
    box.querySelector(".lightbox__nav--next").addEventListener("click", function () { show(current + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  /* ---------- Links ---------- */
  function renderLinks() {
    var L = C.links || {};
    if (L.email) {
      var subject = encodeURIComponent("Booking inquiry: Paladia");
      var body = encodeURIComponent("Hi Paladia,\n\nDate(s):\nVenue / event:\nCity:\nSet length:\nAnything else:\n\nThanks!");
      $("#book-email").href = "mailto:" + L.email + "?subject=" + subject + "&body=" + body;

      // Many visitors (e.g. Gmail-in-the-browser users) have no email app
      // set up, so the mailto link silently does nothing. After a click,
      // offer Gmail and copy-to-clipboard as backups.
      $("#book-gmail").href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(L.email) + "&su=" + subject + "&body=" + body;
      $("#book-email").addEventListener("click", function () {
        setTimeout(function () { $("#book-fallback").hidden = false; }, 700);
      });
      $("#book-copy").addEventListener("click", function () {
        var btn = this;
        var done = function () { btn.textContent = "copied " + L.email + "!"; };
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(L.email).then(done, function () { btn.textContent = L.email; });
        } else {
          btn.textContent = L.email; // no clipboard access (e.g. plain http): show it to copy by hand
        }
      });
      var t = $("#booking-email-text");
      t.href = "mailto:" + L.email;
      t.textContent = L.email;
    }
    if (L.epk) {
      var epk = $("#epk-link");
      epk.href = L.epk;
      epk.hidden = false;
    }
    if (L.instagram) $("#ig-link").href = L.instagram;
    if (L.facebook) $("#fb-link").href = L.facebook;
    $("#year").textContent = String(new Date().getFullYear());
  }

  /* ---------- Nav ---------- */
  function initNav() {
    var header = $(".site-header");
    var toggle = $(".nav__toggle");
    var links = $("#nav-links");

    // Logo: scroll back to the top without reloading, and clear any
    // "#section" from the address bar so it shows the plain main URL.
    $(".nav__brand").addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (location.hash || location.search) history.replaceState(null, "", location.pathname);
      toggle.setAttribute("aria-expanded", "false");
      links.classList.remove("is-open");
    });

    function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 20); }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      links.classList.toggle("is-open", !open);
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        toggle.setAttribute("aria-expanded", "false");
        links.classList.remove("is-open");
      }
    });

    // Highlight the nav link for the section on screen
    if ("IntersectionObserver" in window) {
      var navLinks = Array.prototype.slice.call(links.querySelectorAll("a[href^='#']"));
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
    }
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (n) { n.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (n) { io.observe(n); });
  }

  renderMembers();
  renderShows();
  renderListen();
  renderClips();
  renderGallery();
  renderLinks();
  initNav();
  initReveal();
})();
