// ---------- Theme toggle ----------
(function () {
  const root = document.documentElement;
  const btn = document.querySelector(".theme-btn");
  if (!btn) return;
  const saved = localStorage.getItem("fas4a-theme");
  if (saved === "dark") root.classList.add("dark");

  function applyTheme(next, x, y) {
    const isDark = next === "dark";
    const doSwap = () => { root.classList.toggle("dark", isDark); localStorage.setItem("fas4a-theme", next); };
    if (!document.startViewTransition) {
      root.classList.add("theme-transition");
      doSwap();
      setTimeout(() => root.classList.remove("theme-transition"), 450);
      return;
    }
    const transition = document.startViewTransition(doSwap);
    transition.ready.then(() => {
      const endRadius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const clipPath = [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`];
      document.documentElement.animate(
        { clipPath: isDark ? clipPath : [...clipPath].reverse() },
        { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: isDark ? "::view-transition-new(root)" : "::view-transition-old(root)" }
      );
    });
  }

  btn.addEventListener("click", () => {
    const r = btn.getBoundingClientRect();
    applyTheme(root.classList.contains("dark") ? "light" : "dark", r.left + r.width / 2, r.top + r.height / 2);
  });
})();

// ---------- Mobile menu ----------
(function () {
  const btn = document.querySelector(".menu-btn");
  const menu = document.querySelector(".mobile-menu");
  if (!btn || !menu) return;
  btn.addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("open")));
})();

// ---------- Active nav link ----------
(function () {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach((a) => {
    if (a.getAttribute("href") === path) a.classList.add("active");
  });
})();

// ---------- Scroll reveal ----------
(function () {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-visible")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
  els.forEach((e) => io.observe(e));
})();

// ---------- Smooth page transitions & Hash scrolling ----------
(function () {
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href) return;

    // hash links: scroll natively, never intercept
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    if (!document.startViewTransition) return;
    if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:") || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    document.startViewTransition(() => { location.href = href; });
  });
})();

// ---------- Count-up animation ----------
(function () {
  const counters = document.querySelectorAll(".count-up");
  if (!counters.length) return;

  const formatNumber = (val) => String(val).padStart(2, "0");

  const animate = (el) => {
    const target = parseInt(el.getAttribute("data-target"), 10);
    const duration = 1800;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 4);
      
      const currentVal = Math.floor(easeOut * target);
      el.textContent = formatNumber(currentVal);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = formatNumber(target);
      }
    };
    requestAnimationFrame(update);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((c) => io.observe(c));
})();

// ---------- Spotlight Hover Animation ----------
(function () {
  const section = document.getElementById("contact-spotlight");
  if (!section) return;

  section.addEventListener("mousemove", (e) => {
    const rect = section.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    section.style.setProperty("--mouse-x", `${x}px`);
    section.style.setProperty("--mouse-y", `${y}px`);
  });
})();

// ---------- Footer year ----------
document.querySelectorAll(".year").forEach((e) => { e.textContent = new Date().getFullYear(); });