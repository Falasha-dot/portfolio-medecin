
/* ==========================================================================
   PROJET : PORTFOLIO MÉDICAL
   FICHIER : realisations.js

   OBJECTIFS :
   - Gérer le menu mobile de la page Réalisations.
   - Gérer l'état du header au défilement.
   - Filtrer les réalisations par catégorie.
   - Afficher automatiquement l'année actuelle.

   Sécurité :
   - Aucun innerHTML.
   - Aucun code externe.
   - Utilisation des attributs HTML existants.
   ========================================================================== */

(function () {

  "use strict";

  /* 1. MENU MOBILE
     ---------------------------------------------------------------------- */

  function initMobileMenu() {

    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("main-nav");

    if (!toggle || !nav) return;

    function setOpen(open) {

      toggle.setAttribute(
        "aria-expanded",
        String(open)
      );

      toggle.setAttribute(
        "aria-label",
        open ? "Fermer le menu" : "Ouvrir le menu"
      );

      nav.classList.toggle("is-open", open);

    }

    // Ouvrir et fermer le menu.

    toggle.addEventListener("click", function () {

      const isOpen =
        toggle.getAttribute("aria-expanded") === "true";

      setOpen(!isOpen);

    });

    // Fermer après avoir cliqué sur un lien.

    nav.addEventListener("click", function (event) {

      if (event.target.closest("a")) {
        setOpen(false);
      }

    });

    // Fermer avec la touche Échap.

    document.addEventListener("keydown", function (event) {

      if (
        event.key === "Escape" &&
        nav.classList.contains("is-open")
      ) {

        setOpen(false);
        toggle.focus();

      }

    });

  }

  /* 2. HEADER AU DÉFILEMENT
     ---------------------------------------------------------------------- */

  function initHeader() {

    const header = document.getElementById("site-header");

    if (!header) return;

    function updateHeader() {

      header.classList.toggle(
        "is-scrolled",
        window.scrollY > 24
      );

    }

    updateHeader();

    window.addEventListener(
      "scroll",
      updateHeader,
      { passive: true }
    );

  }

  /* 3. FILTRAGE DES RÉALISATIONS
     ---------------------------------------------------------------------- */

  function initFilters() {

    const filters = document.querySelectorAll(
      ".real-filter"
    );

    const cards = document.querySelectorAll(
      ".real-card"
    );

    if (!filters.length || !cards.length) return;

    filters.forEach(function (button) {

      button.addEventListener("click", function () {

        const selectedCategory =
          button.dataset.filter;

        // Mettre à jour le bouton actif.

        filters.forEach(function (filter) {

          const active = filter === button;

          filter.classList.toggle(
            "is-active",
            active
          );

          filter.setAttribute(
            "aria-pressed",
            String(active)
          );

        });

        // Afficher uniquement les cartes correspondantes.

        cards.forEach(function (card) {

          const category = card.dataset.category;

          const shouldShow =
            selectedCategory === "all" ||
            category === selectedCategory;

          card.hidden = !shouldShow;

        });

      });

    });

  }

  /* 4. ANNÉE AUTOMATIQUE
     ---------------------------------------------------------------------- */

  function initCurrentYear() {

    const elements = document.querySelectorAll(
      "[data-current-year]"
    );

    const currentYear = new Date().getFullYear();

    elements.forEach(function (element) {

      element.textContent = String(currentYear);

    });

  }

  /* 5. INITIALISATION
     ---------------------------------------------------------------------- */

  function init() {

    initMobileMenu();

    initHeader();

    initFilters();

    initCurrentYear();

  }

  // Le script est chargé avec defer.
  // Le DOM est donc disponible au moment de son exécution.

  init();

})();