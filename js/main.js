/* ==========================================================================
   main.js — Point d'entrée : affiche les données et démarre les modules.
   Sécurité : textContent / setAttribute uniquement, jamais innerHTML.
   ========================================================================== */
(function () {
  "use strict";

  window.Portfolio = window.Portfolio || {};

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /** Lit une valeur imbriquée : getByPath(SITE_DATA, "stats.patients.label"). */
  function getByPath(object, path) {
    return path.split(".").reduce((node, key) => (node == null ? undefined : node[key]), object);
  }

  /** Remplit [data-bind="chemin"]. Une valeur vide garde le texte par défaut du HTML. */
  function bindTexts(data) {
    document.querySelectorAll("[data-bind]").forEach((element) => {
      const value = getByPath(data, element.dataset.bind);
      if (typeof value === "string" && value.trim() !== "") element.textContent = value;
    });
  }

  /** Numéro valide : 8 à 15 chiffres. Le "+" (format international) n'est gardé que s'il est saisi. */
  function parsePhone(value) {
    const raw = String(value).trim();
    const digits = raw.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15 ? { digits, international: raw.startsWith("+") } : null;
  }

  /** Construit les liens d'action ; une chaîne vide signifie « non configuré ». */
  function buildContactLinks(contact) {
    const phone = parsePhone(contact.phone);
    const whatsapp = parsePhone(contact.whatsapp);
    return {
      phone: phone ? "tel:" + (phone.international ? "+" : "") + phone.digits : "",
      // wa.me exige le format international : sans "+", le bouton reste désactivé
      whatsapp: whatsapp && whatsapp.international
        ? "https://wa.me/" + whatsapp.digits + "?text=" + encodeURIComponent(contact.whatsappMessage || "")
        : "",
      email: EMAIL_PATTERN.test(contact.email) ? "mailto:" + contact.email : ""
    };
  }

  /** Rend un bouton clairement inactif quand sa donnée n'est pas renseignée. */
  function markUnconfigured(link) {
    link.removeAttribute("href");
    link.removeAttribute("target");
    link.setAttribute("aria-disabled", "true");
    link.classList.add("is-disabled");
    link.title = "Non configuré : à renseigner dans js/data.js";
  }

  function bindLinks(data) {
    const links = buildContactLinks(data.contact);
    document.querySelectorAll("[data-link]").forEach((element) => {
      const href = links[element.dataset.link];
      if (href) element.setAttribute("href", href);
      else markUnconfigured(element);
    });
  }

  /** Images : chemin local validé ; le texte alternatif vient de la clé « …Alt ». */
  function bindPhotos(data) {
    document.querySelectorAll("[data-photo]").forEach((image) => {
      const path = image.dataset.photo;
      const src = window.Portfolio.dom.safeImage(String(getByPath(data, path) || ""));
      const alt = getByPath(data, path.replace(/photo$/, "photoAlt"));
      if (src) image.setAttribute("src", src);
      if (typeof alt === "string") image.setAttribute("alt", alt);
    });
  }

  /** Les indicateurs du hero restent masqués tant que stats.verified n'est pas true. */
  function showVerifiedContent(data) {
    if (!data.stats.verified) return;
    document.querySelectorAll("[data-verified-only]").forEach((element) => { element.hidden = false; });
  }

  function start() {
    window.Portfolio.render.init(SITE_DATA);
    bindTexts(SITE_DATA);
    bindLinks(SITE_DATA);
    bindPhotos(SITE_DATA);
    showVerifiedContent(SITE_DATA);
    document.querySelectorAll("[data-current-year]").forEach((e) => { e.textContent = String(new Date().getFullYear()); });
    ["navigation", "animations", "form", "gallery", "testimonials"].forEach((name) => window.Portfolio[name]?.init());
  }

  document.addEventListener("DOMContentLoaded", start);
})();
