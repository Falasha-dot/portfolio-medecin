/* ==========================================================================
   render.js — Construit les listes de la page à partir de SITE_DATA.
   Sécurité : uniquement createElement + textContent (jamais innerHTML).
   Les classes d'icônes et chemins d'images sont validés avant usage.
   ========================================================================== */
(function () {
  "use strict";

  window.Portfolio = window.Portfolio || {};

  const ICON_PATTERN = /^fa-(solid|regular|brands) fa-[a-z0-9-]+$/;
  const IMAGE_PATTERN = /^assets\/images\/[\w./-]+\.(?:webp|avif|jpe?g|jfif|png|svg)$/i;


  /** Crée un élément : el("p", { className, text, attrs }, [enfants]). */
  function el(tag, options = {}, children = []) {
    const node = document.createElement(tag);
    if (options.className) node.className = options.className;
    if (options.text != null) node.textContent = options.text;
    Object.entries(options.attrs || {}).forEach(([name, value]) => node.setAttribute(name, value));
    children.forEach((child) => node.appendChild(child));
    return node;
  }

  const icon = (classes) =>
    el("i", { className: ICON_PATTERN.test(classes) ? classes : "fa-solid fa-circle", attrs: { "aria-hidden": "true" } });

  /** Accepte uniquement les images locales du dossier assets/images/. */
  const safeImage = (path) => (IMAGE_PATTERN.test(path) && !path.includes("..") ? path : "");

  const filled = (value) => typeof value === "string" && value.trim() !== "";

  function mount(selector, nodes) {
    const target = document.querySelector(selector);
    if (target) target.replaceChildren(...nodes);
    return target;
  }

  /* --- Fabriques de composants ------------------------------------------- */

  /** Carte compacte (icône + titre + texte) ; "base" est la classe CSS de bloc. */
  const card = (base, item) =>
    el("li", { className: base + " glass" }, [
      el("span", { className: base + "__icon" }, [icon(item.icon)]),
      el("div", {}, [el("h4", { className: base + "__title", text: item.title }), el("p", { text: item.text })])
    ]);

  const serviceCard = (item) =>
    el("li", { className: "service-card glass" }, [
      el("span", { className: "service-card__icon" }, [icon(item.icon)]),
      el("h3", { className: "service-card__title", text: item.title }),
      el("p", { className: "service-card__text", text: item.text })
    ]);

  const valueItem = (item) =>
    el("li", { className: "value-item" }, [
      el("span", { className: "value-item__icon" }, [icon(item.icon)]),
      el("span", { text: item.text })
    ]);

  function timelineItem(item) {
    const body = [
      el("span", { className: "pill", text: item.period }),
      el("h3", { className: "timeline__title", text: item.title }),
      el("p", { className: "timeline__org", text: item.org })
    ];
    if (filled(item.description)) body.push(el("p", { className: "timeline__text", text: item.description }));
    if (item.placeholder) body.push(el("span", { className: "placeholder-tag", text: "Contenu provisoire" }));
    return el("li", { className: "timeline__item" }, body);
  }

  function galleryItem(item) {
    const src = safeImage(item.src);
    if (!src) return null;
    const image = el("img", {
      className: "gallery__img",
      attrs: { src, alt: item.alt || "", width: "400", height: "300", loading: "lazy", decoding: "async" }
    });
    const caption = el("span", { className: "gallery__caption", text: item.caption || "" });
    const button = el("button", {
      className: "gallery__item",
      attrs: { type: "button", "aria-label": "Agrandir l'image : " + (item.caption || item.alt || "") }
    }, [image, caption]);
    return el("li", {}, [button]);
  }

  /** Réseaux sociaux : seuls les liens https:// renseignés sont affichés. */
  function socialItem(item) {
    if (!/^https:\/\//.test(item.url || "")) return null;
    const link = el("a", {
      className: "social-link",
      attrs: { href: item.url, target: "_blank", rel: "noopener noreferrer", "aria-label": item.label + " (nouvel onglet)" }
    }, [icon(item.icon)]);
    return el("li", {}, [link]);
  }
  
  function reasonOptions(reasons) {
    const placeholder = el("option", { text: "Choisir un motif", attrs: { value: "", disabled: "", selected: "" } });
    return [placeholder, ...reasons.map((reason) => el("option", { text: reason.label, attrs: { value: reason.value } }))];
  }

  /* --- Point d'entrée ---------------------------------------------------- */
  function init(data) {
    mount('[data-render="about-paragraphs"]', data.about.paragraphs.map((text) => el("p", { text })));
    mount('[data-render="values"]', data.about.values.map(valueItem));
    mount('[data-render="services"]', data.services.map(serviceCard));
    mount('[data-render="experience"]', data.experience.map(timelineItem));
    mount('[data-render="education"]', data.education.map(timelineItem));
    mount('[data-render="skills-professional"]', data.skills.professional.map((s) => card("skill-card", s)));
    mount('[data-render="skills-human"]', data.skills.human.map((s) => card("skill-card", s)));
    mount('[data-render="gallery"]', data.gallery.map(galleryItem).filter(Boolean));
    mount('[data-render="reasons"]', reasonOptions(data.appointment.reasons));

    const socials = data.social.map(socialItem).filter(Boolean);
    mount('[data-render="social"]', socials);
    const socialWrap = document.querySelector("[data-social-wrap]");
    if (socialWrap) socialWrap.hidden = socials.length === 0;
  }

  window.Portfolio.dom = { el, icon, safeImage, filled };
  window.Portfolio.render = { init };
})();
