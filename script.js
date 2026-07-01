/* ============================================================
   PORTFOLIO V3 — MINIMAL / PROFESSIONAL
   Scroll-open reveals that replay in both directions
   ============================================================ */
(function () {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* year */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- nav scrolled + burger ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- cursor glow ---------- */
  if (!reduced) {
    const glow = document.querySelector(".cursor-glow");
    let mx = -9999, my = -9999;
    let cx = -9999, cy = -9999;

    document.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
    });

    document.addEventListener("mouseleave", () => { mx = -9999; my = -9999; });

    (function loop() {
      // lerp: smooth follow with slight lag
      cx += (mx - cx) * 0.1;
      cy += (my - cy) * 0.1;
      glow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();
  }

  const burger = document.getElementById("burger");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav__links a").forEach((a) =>
    a.addEventListener("click", () => { nav.classList.remove("open"); burger.classList.remove("open"); })
  );

  /* ---------- progress bar ---------- */
  const bar = document.getElementById("bar");
  const prog = () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  };
  prog();
  window.addEventListener("scroll", prog, { passive: true });

  /* ---------- scroll-open reveals (replay both directions) ---------- */
  const items = Array.from(document.querySelectorAll("[data-anim]"));

  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
  } else {
    // stagger siblings that share a parent
    const groups = new Map();
    items.forEach((el) => {
      const p = el.parentElement;
      const arr = groups.get(p) || [];
      el.dataset.gi = arr.length;
      arr.push(el);
      groups.set(p, arr);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target;
          if (e.isIntersecting) {
            const i = +(el.dataset.gi || 0);
            el.style.setProperty("--d", Math.min(i * 70, 280) + "ms");
            el.classList.add("is-in");
          } else {
            // Re-close when element scrolls out — enables replay on scroll up
            // Skip hero elements so they don't vanish when you scroll back to top
            if (!el.closest(".hero")) {
              el.classList.remove("is-in");
            }
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ---------- hero title lines: animate the inner span ---------- */
  // ensure the masked title lines open on load
  requestAnimationFrame(() => {
    document.querySelectorAll(".hero__title .line").forEach((l, i) => {
      l.style.setProperty("--d", i * 90 + "ms");
    });
  });

  /* ---------- animated counters (replay each entry) ---------- */
  const fmt = (n) => (n >= 1000 ? Math.round(n / 1000) + "K" : String(n));
  const counters = document.querySelectorAll(".stat__n");
  const runCount = (el) => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || "";
    const big = target >= 1000;
    if (reduced) { el.textContent = (big ? fmt(target) : target) + suffix; return; }
    const dur = 1500, start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const v = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = (big ? fmt(v) : v) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!reduced && "IntersectionObserver" in window) {
    const cObs = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) runCount(e.target); }),
      { threshold: 0.7 }
    );
    counters.forEach((c) => cObs.observe(c));
  } else counters.forEach(runCount);

  /* ---------- active nav link ---------- */
  const map = {};
  document.querySelectorAll(".nav__links a").forEach((a) => (map[a.getAttribute("href").slice(1)] = a));
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting && map[e.target.id]) {
          document.querySelectorAll(".nav__links a").forEach((a) => a.classList.remove("active"));
          map[e.target.id].classList.add("active");
        }
      }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
  }

  /* ---------- email obfuscation — reveal on click ---------- */
  const emailBtn = document.getElementById("email-btn");
  if (emailBtn) {
    emailBtn.onclick = function () {
      const addr = ["dadakhalandar",".", "puletipalli75","@","gmail",".","com"].join("");
      const link = document.createElement("a");
      link.href = "mailto:" + addr;
      link.textContent = addr;
      link.className = "contact__mail";
      emailBtn.parentNode.replaceChild(link, emailBtn);
    };
  }
})();
