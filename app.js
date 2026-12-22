(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("agv_theme");
  if (saved === "dark" || saved === "light") {
    root.setAttribute("data-theme", saved);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  function updateThemeLabel(btn) {
    if (!btn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "Light mode" : "Dark mode";
    btn.setAttribute("aria-pressed", String(isDark));
  }

  document.addEventListener("DOMContentLoaded", () => {
    const themeBtn = document.getElementById("theme-toggle");
    updateThemeLabel(themeBtn);
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("agv_theme", next);
        updateThemeLabel(themeBtn);
        document.dispatchEvent(new CustomEvent("themechange", { detail: next }));
      });
    }

    const navBtn = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    if (navBtn && navLinks) {
      navBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        navBtn.setAttribute("aria-expanded", String(open));
      });
    }
  });

  window.AGV = {
    cssVar(name) {
      return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    },
    svgEl(tag, attrs) {
      const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
      for (const [k, v] of Object.entries(attrs || {})) {
        el.setAttribute(k, String(v));
      }
      return el;
    }
  };
})();
