/* ==========================================================================
   testimonials.js — Affiche UNIQUEMENT les témoignages marqués
   "authorized: true" dans data.js. Sans témoignage autorisé, un message
   d'attente est affiché : aucun faux avis n'est jamais généré.
   ========================================================================== */
(function () {
  "use strict";

  window.Portfolio = window.Portfolio || {};

  function renderEmpty(container, el, icon) {
    container.replaceChildren(el("div", { className: "testimonial testimonial--empty" }, [
      icon("fa-regular fa-comment-dots"),
      el("p", { text: "Les témoignages de patients seront publiés ici, avec leur accord, dès qu'ils seront disponibles." })
    ]));
  }

  function renderSlider(container, items, { el, icon }) {
    let current = 0;
    const quote = el("p", { className: "testimonial__quote" });
    const author = el("strong", { className: "testimonial__author" });
    const role = el("span", { className: "testimonial__role" });
    const slide = el("blockquote", { className: "testimonial", attrs: { "aria-live": "polite" } },
      [icon("fa-solid fa-quote-left"), quote, el("footer", {}, [author, role])]);
    const nodes = [slide];

    const show = (index) => {
      current = (index + items.length) % items.length;
      quote.textContent = items[current].quote;
      author.textContent = items[current].author;
      role.textContent = items[current].role ? " — " + items[current].role : "";
    };

    if (items.length > 1) {
      const button = (label, symbol, step) => {
        const b = el("button", { className: "carousel__btn", attrs: { type: "button", "aria-label": label } }, [icon(symbol)]);
        b.addEventListener("click", () => show(current + step));
        return b;
      };
      nodes.push(el("div", { className: "carousel__controls" }, [
        button("Témoignage précédent", "fa-solid fa-chevron-left", -1),
        button("Témoignage suivant", "fa-solid fa-chevron-right", 1)
      ]));
    }
    container.replaceChildren(...nodes);
    show(0);
  }

  window.Portfolio.testimonials = {
    init() {
      const container = document.querySelector("[data-testimonials]");
      if (!container) return;
      const dom = window.Portfolio.dom;
      const items = SITE_DATA.testimonials.filter((t) => t.authorized === true && dom.filled(t.quote) && dom.filled(t.author));
      if (items.length) renderSlider(container, items, dom);
      else renderEmpty(container, dom.el, dom.icon);
    }
  };
})();
