/* ==========================================================================
   DataPath Academy — Shared app shell: nav, footer, mobile menu, SW register
   ========================================================================== */

window.DPA = window.DPA || {};

DPA.App = (function () {
  const NAV_LINKS = [
    { href: "index.html", label: "Dashboard" },
    { href: "curriculum.html", label: "Curriculum" },
    { href: "projects.html", label: "Projects" },
    { href: "resources.html", label: "Resources" },
  ];

  function _sunIcon() {
    return `<svg data-mode-icon="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;
  }

  function renderNav(activePage) {
    const el = document.getElementById("app-nav");
    if (!el) return;
    el.outerHTML = `
    <nav class="nav" id="site-nav">
      <div class="container nav__inner">
        <a href="index.html" class="nav__brand"><span class="dot"></span> DataPath Academy</a>
        <div class="nav__links" id="nav-links">
          ${NAV_LINKS.map(
            (l) => `<a href="${l.href}" class="nav__link${activePage === l.href ? " is-active" : ""}">${l.label}</a>`
          ).join("")}
          <a href="settings.html" class="nav__link${activePage === "settings.html" ? " is-active" : ""}">Settings</a>
        </div>
        <div class="nav__actions">
          <button class="icon-btn" data-theme-icon aria-label="Toggle theme">${_sunIcon()}</button>
          <button class="icon-btn nav__toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </div>
    </nav>
    <div class="offline-banner" id="offline-banner">You're offline — everything already loaded still works. New pages/images may not load until you're back online.</div>`;

    const toggle = document.getElementById("nav-toggle");
    const links = document.getElementById("nav-links");
    if (toggle && links) {
      toggle.addEventListener("click", () => {
        const open = links.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      links.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
          links.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        })
      );
    }
  }

  function renderFooter() {
    const el = document.getElementById("app-footer");
    if (!el) return;
    el.outerHTML = `
    <footer class="footer">
      <div class="container footer__inner">
        <p class="text-faint" style="margin:0;font-size:0.85rem;">DataPath Academy — a self-paced, offline-first path to real Python data-analysis skill.</p>
        <p class="text-faint" style="margin:0;font-size:0.85rem;">Built to work with or without the internet. Your progress lives only in this browser.</p>
      </div>
    </footer>`;
  }

  function _updateOfflineBanner() {
    const banner = document.getElementById("offline-banner");
    if (!banner) return;
    banner.classList.toggle("is-visible", !navigator.onLine);
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (location.protocol === "file:") return; // SW requires http(s)
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {
        /* offline shell simply won't be available yet — non-fatal */
      });
    });
  }

  function init(activePage) {
    renderNav(activePage);
    renderFooter();
    DPA.Theme.init();
    _updateOfflineBanner();
    window.addEventListener("online", _updateOfflineBanner);
    window.addEventListener("offline", _updateOfflineBanner);
    registerServiceWorker();
  }

  return { init, NAV_LINKS };
})();
