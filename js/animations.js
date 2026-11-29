/* ==========================================================================
   animations.js — Révélation au défilement pour les sections de la phase 2.
   Usage : ajouter la classe "js-reveal" à un élément. Rien n'est animé dans le
   hero ici : son entrée est gérée en CSS (animations.css).
   ========================================================================== */
(function () {
  "use strict";

  window.Portfolio = window.Portfolio || {};

  window.Portfolio.animations = {
    init() {
      document.documentElement.classList.add("has-js"); // les contenus ne sont masqués que si JS fonctionne
      const items = document.querySelectorAll(".js-reveal");
      if (!items.length) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion || !("IntersectionObserver" in window)) {
        items.forEach((item) => item.classList.add("is-visible"));
        return;
      }

      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target); // une seule fois
        });
      }, { threshold: 0.15 });

      items.forEach((item) => observer.observe(item));
    }
  };
})();
