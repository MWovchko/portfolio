/* Maxwell Wovchko — interactions. No dependencies. */
(function () {
  var d = document;
  var html = d.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Start the hero animation once fonts are in, so lines don't jump.
  var readied = false;
  function ready() {
    if (readied) return;
    readied = true;
    html.classList.add("ready");
  }
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(ready);
  setTimeout(ready, 1400);

  // Reveal on scroll.
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -14% 0px", threshold: 0.12 }
    );
    d.querySelectorAll("[data-reveal],[data-in]").forEach(function (el) {
      io.observe(el);
    });
  } else {
    d.querySelectorAll("[data-reveal],[data-in]").forEach(function (el) {
      el.classList.add("in");
    });
  }

  // Nav: solid after scrolling, dark over night sections.
  var nav = d.querySelector(".nav");
  var darkSections = [].slice.call(d.querySelectorAll("[data-dark]"));
  function navState() {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 8);
    var y = nav.offsetHeight / 2;
    var dark = false;
    for (var i = 0; i < darkSections.length; i++) {
      var r = darkSections[i].getBoundingClientRect();
      if (r.top <= y && r.bottom >= y) {
        dark = true;
        break;
      }
    }
    nav.classList.toggle("dark", dark);
  }

  // The DarkDorms story: scroll slides the strip under the door and the room goes dark.
  var night = d.querySelector(".night");
  var scrub = null;
  if (night) {
    var strip = night.querySelector("#strip");
    var spill = night.querySelector("#spill");
    var bar = night.querySelector("#bar");
    var stars = night.querySelector("#stars");
    var zz = night.querySelector("#zz");
    var doorGroup = night.querySelector("#doorbody");
    var beats = [].slice.call(night.querySelectorAll(".beat"));
    var ticks = [].slice.call(night.querySelectorAll(".counter b"));
    var anns = [].slice.call(night.querySelectorAll(".ann"));
    var last = -1;
    var smooth = function (a, b, x) {
      var t = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    scrub = function () {
      var r = night.getBoundingClientRect();
      var total = night.offsetHeight - window.innerHeight;
      var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      var c = smooth(0.3, 0.62, p);
      var s = smooth(0.66, 0.86, p);
      strip.setAttribute("transform", "translate(" + (-236 * (1 - c)).toFixed(1) + " 0)");
      spill.setAttribute("opacity", (1 - c).toFixed(3));
      bar.setAttribute("opacity", (1 - c * 0.85).toFixed(3));
      stars.setAttribute("opacity", s.toFixed(3));
      doorGroup.setAttribute("opacity", (1 - c * 0.35).toFixed(3));
      night.style.setProperty("--dark", c.toFixed(3));
      var b = p < 0.3 ? 0 : p < 0.64 ? 1 : 2;
      if (b !== last) {
        beats.forEach(function (el, i) {
          el.classList.toggle("on", i === b);
        });
        ticks.forEach(function (el, i) {
          el.classList.toggle("on", i <= b);
        });
        anns.forEach(function (el) {
          el.classList.toggle("on", Number(el.getAttribute("data-beat")) === b);
        });
        zz.classList.toggle("on", b === 2);
        last = b;
      }
    };
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      navState();
      if (scrub) scrub();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  navState();
  if (scrub) scrub();

  // Buttons lean toward the cursor a little.
  if (!reduce && window.matchMedia("(pointer: fine)").matches) {
    d.querySelectorAll(".magnetic").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / r.width;
        var y = (e.clientY - r.top - r.height / 2) / r.height;
        el.style.transform = "translate(" + (x * 10).toFixed(1) + "px," + (y * 8).toFixed(1) + "px)";
      });
      el.addEventListener("mouseleave", function () {
        el.style.transform = "";
      });
    });
  }

  // Copy email.
  d.querySelectorAll("[data-copy]").forEach(function (btn) {
    var label = btn.textContent;
    var live = d.getElementById("copy-status");
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function () {
        btn.textContent = "Copied";
        btn.classList.add("ok");
        if (live) live.textContent = btn.getAttribute("data-done") || "Copied";
        setTimeout(function () {
          btn.textContent = label;
          btn.classList.remove("ok");
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          fallback(text);
          done();
        });
      } else {
        fallback(text);
        done();
      }
    });
  });
  function fallback(text) {
    var ta = d.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    d.body.appendChild(ta);
    ta.select();
    try {
      d.execCommand("copy");
    } catch (e) {}
    ta.remove();
  }

  // A drummer's site needs a rimshot.
  var badge = d.querySelector(".badge");
  if (badge) {
    badge.addEventListener("click", function () {
      badge.classList.remove("hit");
      void badge.offsetWidth;
      badge.classList.add("hit");
    });
  }
})();
