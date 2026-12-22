/*
 * Paladia site behavior. Content lives in js/content.js —
 * you normally don't need to edit this file.
 */
(function () {
  "use strict";

  // If content.js has a typo the browser skips the whole file. The page then
  // falls back to these links and hides the sections it can't fill.
  var contentLoaded = !!window.PALADIA;
  var C = window.PALADIA || {};
  C.links = Object.assign({
    email: "paladiasoundlab@gmail.com",
    instagram: "https://www.instagram.com/paladiasoundlab/",
    facebook: "https://www.facebook.com/paladiasoundlab/"
  }, C.links);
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

  // Reserve a photo's space before it loads, so nothing jumps around
  function setSize(img, photo) {
    if (photo.w && photo.h) { img.width = photo.w; img.height = photo.h; }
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
      setSize(img, bp);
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
        el("p", { class: "shows__empty-title", text: contentLoaded ? "New dates coming soon" : "Find our latest dates on Instagram" }),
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

    var needsInstagram = false;
    clips.forEach(function (c) {
      var player;
      if (/^https:\/\/(www\.)?facebook\.com\//.test(c.url)) {
        player = el("iframe", {
          class: "clip__facebook",
          src: "https://www.facebook.com/plugins/video.php?show_text=false&href=" + encodeURIComponent(c.url),
          title: c.title, loading: "lazy", allowfullscreen: "",
          allow: "autoplay; encrypted-media; picture-in-picture; web-share"
        });
      } else {
        needsInstagram = true;
        player = el("blockquote", {
          class: "instagram-media",
          "data-instgrm-permalink": c.url,
          "data-instgrm-version": "14"
        }, [
          el("a", { class: "clip__fallback", href: c.url, target: "_blank", rel: "noopener", text: "▶ Watch on Instagram" })
        ]);
      }
      wrap.appendChild(el("div", { class: "clip reveal" + (c.wide ? " clip--wide" : "") }, [
        el("h3", { class: "clip__title", text: c.title }),
        player,
        c.credit ? el("p", { class: "clip__credit" }, [
          el("a", { href: c.url, target: "_blank", rel: "noopener", text: "Video by " + c.credit })
        ]) : null
      ]));
    });

    if (!needsInstagram) return;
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
      // The grid uses the small copy; the photo viewer opens the full one.
      var img = el("img", { alt: p.alt, loading: "lazy" });
      setSize(img, p);
      img.addEventListener("error", function () { img.src = p.src; }, { once: true });
      img.src = p.src.replace("images/gallery/", "images/gallery/thumbs/");
      var btn = el("button", { class: "gallery__button", type: "button", "aria-label": "Open photo: " + p.alt }, [img]);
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
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || toggle.getAttribute("aria-expanded") !== "true") return;
      toggle.setAttribute("aria-expanded", "false");
      links.classList.remove("is-open");
      toggle.focus();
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

  /* ---------- Section links ----------
   * The Instagram clips change height as they load, which pushes the sections
   * below them down. After a section link is clicked, keep aiming at that
   * section until the visitor scrolls, taps or types (or 10 seconds pass).
   */
  function initSectionLinks() {
    if (!("ResizeObserver" in window)) return;
    var target = null;
    var timer;
    var watcher = new ResizeObserver(function () {
      if (target) target.scrollIntoView();
    });

    function release() {
      target = null;
      clearTimeout(timer);
      watcher.disconnect();
    }
    function aimAt(hash) {
      release();
      target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
      if (!target) return;
      watcher.observe(document.body);
      timer = setTimeout(release, 10000);
    }

    ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (type) {
      window.addEventListener(type, release, { passive: true });
    });
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href^='#']");
      if (a) aimAt(a.getAttribute("href"));
    });

    // Someone opened a link like /#booking: go straight there once the page is ready
    if (location.hash) {
      aimAt(location.hash);
      window.addEventListener("load", function () {
        if (target) target.scrollIntoView({ behavior: "instant" });
      });
    }
  }

  /* ---------- Show details for Google ----------
   * Describes each upcoming show in the format search engines read.
   */
  // "7:30–9:30 PM" -> { start: "19:30", end: "21:30" }; null if it can't be read
  function parseTimes(text) {
    var m = /^\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?(?:\s*[-–—]\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM))?\s*$/i.exec(text || "");
    if (!m || !(m[3] || m[6])) return null;
    function to24(h, min, half) {
      h = Number(h) % 12 + (/pm/i.test(half) ? 12 : 0);
      return (h < 10 ? "0" : "") + h + ":" + (min || "00");
    }
    var end = m[4] ? to24(m[4], m[5], m[6]) : null;
    var start = to24(m[1], m[2], m[3] || m[6]);
    if (end && end <= start) {
      if (!m[3]) return null;  // "10–1 AM": can't tell which half of the day it starts
      end = null;              // runs past midnight: the start time is enough
    }
    return { start: start, end: end };
  }

  // Baltimore's offset from UTC on a given day: "-05:00" in winter, "-04:00" in summer
  function baltimoreOffset(date) {
    var noon = new Date(date + "T17:00:00Z");
    var hour = Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", hourCycle: "h23" }).format(noon));
    return hour === 13 ? "-04:00" : "-05:00";
  }

  function describeShows() {
    var site = "https://paladiasoundlab.com/";
    var events = (C.shows || []).filter(function (s) { return parseDate(s.date) >= today(); }).map(function (s) {
      var times = parseTimes(s.time);
      var event = {
        "@context": "https://schema.org",
        "@type": "MusicEvent",
        name: "Paladia at " + s.venue,
        startDate: times ? s.date + "T" + times.start + baltimoreOffset(s.date) : s.date,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", name: s.venue, address: s.city },
        performer: { "@type": "MusicGroup", name: "Paladia", url: site },
        image: [site + "images/share.jpg"],
        description: s.note || "Paladia, BluesFunk JamRock from Baltimore, live at " + s.venue + ".",
        url: site + "#shows"
      };
      if (times && times.end) event.endDate = s.date + "T" + times.end + baltimoreOffset(s.date);
      return event;
    });
    if (events.length) document.head.appendChild(el("script", { type: "application/ld+json", text: JSON.stringify(events) }));
  }

  /* ---------- When content.js can't be read ---------- */
  function handleMissingContent() {
    if (contentLoaded) return;
    document.documentElement.classList.add("content-missing");
    // Only shown in the local preview, never on the live site
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
      document.body.prepend(el("p", {
        class: "content-error", role: "alert",
        text: "js/content.js has a mistake" + (window.PALADIA_ERROR ? " near " + window.PALADIA_ERROR : "") + ". Look for a missing comma or quote mark. Don't publish until this message is gone."
      }));
    }
  }

  // Run each part on its own, so a problem in one can't stop the others
  [
    handleMissingContent, renderMembers, renderShows, renderListen, renderClips, renderGallery,
    renderLinks, initNav, initSectionLinks, initReveal, describeShows
  ].forEach(function (part) {
    try { part(); } catch (err) { console.error(err); }
  });
})();
