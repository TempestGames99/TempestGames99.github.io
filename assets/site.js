// Mozma Games: the little behaviour the pages need. Everything is driven by the HTML,
// so a game page never needs its own script:
//
//   <a class="btn store" href="">            empty href: "coming soon" (or hidden, see below)
//   <div class="trailer" data-youtube="">     a YouTube link or video id: plays here, muted
//   <div class="shots"><a href="big.webp">    screenshots open in a lightbox
//
// <body data-status="coming-soon"> shows empty store buttons and the trailer as "coming
// soon"; on any other page they are hidden until they are filled in.

(function () {
  "use strict";
  var soon = document.body.dataset.status === "coming-soon";

  // ---------- store buttons ----------
  document.querySelectorAll("a.store").forEach(function (a) {
    if ((a.getAttribute("href") || "").trim()) {
      a.target = "_blank";
      a.rel = "noopener";
      return;
    }
    if (!soon) { a.remove(); return; }
    a.removeAttribute("href");
    a.classList.add("soon");
    a.setAttribute("aria-disabled", "true");
    var top = a.querySelector("small");
    if (top) top.textContent = "Coming soon to";
  });
  // ---------- trailer ----------
  document.querySelectorAll(".trailer").forEach(function (box) {
    var id = videoId(box.dataset.youtube || "");
    var section = box.closest("section");
    if (!id) {
      if (!soon && section) section.remove();
      document.querySelectorAll('a[href="#trailer"]').forEach(function (a) { if (!soon) a.remove(); });
      return;
    }
    box.querySelectorAll(".soon-note, .poster").forEach(function (el) { el.remove(); });

    function play() {
      if (box.querySelector("iframe")) return;
      var frame = document.createElement("iframe");
      // Privacy-enhanced mode: YouTube sets no cookies until the viewer interacts.
      frame.src = "https://www.youtube-nocookie.com/embed/" + id +
        "?autoplay=1&mute=1&loop=1&playlist=" + id + "&playsinline=1&rel=0&modestbranding=1";
      frame.title = (box.dataset.title || "Game") + " trailer";
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      box.appendChild(frame);
    }
    // Starts once it scrolls into view, so the page itself loads fast.
    if ("IntersectionObserver" in window) {
      var seen = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) { play(); seen.disconnect(); }
      }, { rootMargin: "200px" });
      seen.observe(box);
    } else {
      play();
    }
  });

  // A row left with no buttons goes too.
  document.querySelectorAll(".actions").forEach(function (row) {
    if (!row.children.length) row.remove();
  });

  function videoId(value) {
    value = value.trim();
    if (!value) return "";
    var m = value.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    if (m) return m[1];
    return /^[\w-]{11}$/.test(value) ? value : "";
  }

  // ---------- screenshot lightbox ----------
  var links = Array.prototype.slice.call(document.querySelectorAll(".shots a"));
  if (!links.length) return;

  var box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.innerHTML =
    '<figure style="margin:0"><img alt=""><figcaption></figcaption></figure>' +
    '<button class="close" aria-label="Close">×</button>' +
    '<button class="prev" aria-label="Previous">‹</button>' +
    '<button class="next" aria-label="Next">›</button>';
  document.body.appendChild(box);
  var img = box.querySelector("img"), caption = box.querySelector("figcaption");
  var at = 0, opener = null, startX = null;

  function show(i) {
    at = (i + links.length) % links.length;
    var thumb = links[at].querySelector("img");
    img.src = links[at].href;
    img.alt = thumb ? thumb.alt : "";
    caption.textContent = thumb ? thumb.alt : "";
  }
  function open(i) { opener = document.activeElement; show(i); box.classList.add("open"); box.querySelector(".close").focus(); }
  function close() { box.classList.remove("open"); if (opener) opener.focus(); }

  links.forEach(function (a, i) {
    a.addEventListener("click", function (e) { e.preventDefault(); open(i); });
  });
  box.querySelector(".close").onclick = close;
  box.querySelector(".prev").onclick = function () { show(at - 1); };
  box.querySelector(".next").onclick = function () { show(at + 1); };
  box.addEventListener("click", function (e) { if (e.target === box) close(); });
  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
  box.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();

// ---------- motion ----------
// The top bar firms up once the page scrolls, sections and cards rise in as they come into
// view, and <a class="featured snow"> gets gently falling snow. Nothing moves for visitors
// who ask for reduced motion (site.css switches the rest off for them too).
(function () {
  "use strict";
  var bar = document.querySelector(".bar");
  if (bar) {
    var ticking = false;
    var update = function () { bar.classList.toggle("scrolled", window.scrollY > 8); ticking = false; };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !("IntersectionObserver" in window)) return;

  // ---------- reveal on scroll ----------
  var targets = document.querySelectorAll(
    ".section > .wrap > h2, .section > .wrap > .eyebrow, .featured, .card, .trailer, " +
    ".about > div > *, .pillar, .about-game > div > :not(.features), .features li, .facts, .shots a");
  var reveal = new IntersectionObserver(function (entries) {
    var n = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.style.setProperty("--d", Math.min(n++, 6) * 90 + "ms");
      e.target.classList.add("in");
      reveal.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  targets.forEach(function (el) {
    if (el.closest(".studio-hero, .game-hero")) return;
    el.classList.add("reveal");
    reveal.observe(el);
  });

  // ---------- snow on the featured banner ----------
  document.querySelectorAll(".featured.snow").forEach(function (banner) {
    var canvas = document.createElement("canvas");
    canvas.className = "snowfall";
    canvas.setAttribute("aria-hidden", "true");
    banner.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var flakes = [], w = 0, h = 0, ratio = 1, running = false, onScreen = false, last = 0;

    function size() {
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = banner.clientWidth; h = banner.clientHeight;
      canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio);
      var want = Math.round(Math.min(110, Math.max(30, w / 11)));
      while (flakes.length < want) flakes.push(flake(true));
      flakes.length = want;
    }
    function flake(anywhere) {
      var r = Math.random() * 2.2 + 0.8;
      return {
        x: Math.random() * w, y: anywhere ? Math.random() * h : -6,
        r: r, vy: 14 + r * 12 + Math.random() * 10, drift: Math.random() * Math.PI * 2,
        sway: 6 + Math.random() * 14, a: 0.45 + Math.random() * 0.5
      };
    }
    function frame(t) {
      if (!running) return;
      var dt = Math.min((t - (last || t)) / 1000, 0.05); last = t;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy * dt; f.drift += dt * 0.8;
        var x = f.x + Math.sin(f.drift) * f.sway;
        if (f.y > h + 6) { flakes[i] = flake(false); continue; }
        ctx.globalAlpha = f.a;
        ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = "#fff"; ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    function toggle() {
      var go = onScreen && !document.hidden;
      if (go && !running) { running = true; last = 0; requestAnimationFrame(frame); }
      if (!go) running = false;
    }
    size();
    if ("ResizeObserver" in window) new ResizeObserver(size).observe(banner);
    else window.addEventListener("resize", size);
    new IntersectionObserver(function (entries) {
      onScreen = entries[entries.length - 1].isIntersecting; toggle();
    }).observe(banner);
    document.addEventListener("visibilitychange", toggle);
  });
})();
