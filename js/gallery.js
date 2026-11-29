/* ==========================================================================
   gallery.js — Agrandissement des images dans une boîte de dialogue native
   (<dialog>) : fermeture par Échap, clic à l'extérieur ou bouton ; flèches
   du clavier pour naviguer. Lit les images déjà présentes dans la page.
   ========================================================================== */
(function () {
  "use strict";

  window.Portfolio = window.Portfolio || {};

  window.Portfolio.gallery = {
    init() {
      const dialog = document.querySelector("[data-lightbox]");
      const grid = document.querySelector('[data-render="gallery"]');
      if (!dialog || !grid || typeof dialog.showModal !== "function") return;

      const buttons = [...grid.querySelectorAll(".gallery__item")];
      const image = dialog.querySelector("[data-lightbox-img]");
      const caption = dialog.querySelector("[data-lightbox-caption]");
      let current = 0;

      const show = (index) => {
        current = (index + buttons.length) % buttons.length;
        const source = buttons[current].querySelector("img");
        image.setAttribute("src", source.getAttribute("src"));
        image.setAttribute("alt", source.getAttribute("alt") || "");
        caption.textContent = buttons[current].querySelector(".gallery__caption").textContent;
      };

      buttons.forEach((button, index) => button.addEventListener("click", () => { show(index); dialog.showModal(); }));
      dialog.querySelector("[data-lightbox-prev]").addEventListener("click", () => show(current - 1));
      dialog.querySelector("[data-lightbox-next]").addEventListener("click", () => show(current + 1));
      dialog.querySelector("[data-lightbox-close]").addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
      dialog.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") show(current - 1);
        if (event.key === "ArrowRight") show(current + 1);
      });
    }
  };
})();
