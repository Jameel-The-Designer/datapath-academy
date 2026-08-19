/* ==========================================================================
   DataPath Academy — Theme toggle (light / dark, persisted, system-aware)
   ========================================================================== */

window.DPA = window.DPA || {};

DPA.Theme = (function () {
  function apply(theme) {
    const root = document.documentElement;
    if (theme === "dark" || theme === "light") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
    _syncIcons(theme);
  }

  function _syncIcons(theme) {
    const isDark =
      theme === "dark" ||
      (!theme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.querySelectorAll("[data-theme-icon]").forEach((btn) => {
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.dataset.mode = isDark ? "dark" : "light";
    });
  }

  function toggle() {
    const state = DPA.Storage.get();
    const current =
      state.theme ||
      (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    DPA.Storage.set((s) => (s.theme = next));
    apply(next);
  }

  function init() {
    const state = DPA.Storage.get();
    apply(state.theme);
    document.querySelectorAll("[data-theme-icon]").forEach((btn) => {
      btn.addEventListener("click", toggle);
    });
  }

  return { init, apply, toggle };
})();
