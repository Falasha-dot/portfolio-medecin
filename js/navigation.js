/* ==========================================================================
   navigation.js — Menu mobile, état du header, lien actif au défilement
   ========================================================================== */
(function () {
  "use strict";

  window.Portfolio = window.Portfolio || {};

  function initMobileMenu(toggle, nav) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      nav.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (event) => { if (event.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (event) => {
      // Échap n'agit que si le menu est ouvert (sinon il volait le focus ailleurs sur la page)
      if (event.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
  }

  /** Ajoute .is-scrolled au header dès que la page défile. */
  function initHeaderState(header) {
    const update = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /** Surligne le lien du menu correspondant à la section visible. */
  function initScrollSpy(links) {
    const targets = links
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    if (!targets.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-40% 0px -55% 0px" });

    targets.forEach((section) => observer.observe(section));
  }

  /** Bouton « retour en haut » : visible après 600 px de défilement. */
  function initBackToTop(button) {
    if (!button) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    window.addEventListener("scroll", () => button.classList.toggle("is-visible", window.scrollY > 600), { passive: true });
    button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" }));
  }

  window.Portfolio.navigation = {
    init() {
      const header = document.getElementById("site-header");
      const toggle = document.querySelector(".nav-toggle");
      const nav = document.getElementById("main-nav");
      if (!header || !toggle || !nav) return;

      initMobileMenu(toggle, nav);
      initHeaderState(header);
      initScrollSpy([...nav.querySelectorAll(".main-nav__list a")]);
      initBackToTop(document.querySelector("[data-back-to-top]"));
    }
  };
})();
