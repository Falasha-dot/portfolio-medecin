/* ==========================================================================
   form.js — Demande de rendez-vous : validation, anti-spam, envoi Formspree.
   IMPORTANT : cette validation améliore l'expérience mais ne protège pas le
   serveur. Activez le filtre anti-spam / reCAPTCHA dans votre compte Formspree.
   Aucune donnée médicale n'est demandée : seul un motif GÉNÉRAL est proposé.
   ========================================================================== */
(function () {
  "use strict";

  window.Portfolio = window.Portfolio || {};

  const MIN_FILL_MS = 3000;       // un humain met plus de 3 s à remplir le formulaire
  const REQUEST_TIMEOUT_MS = 10000;
  const FIELDS = ["name", "phone", "email", "reason", "date", "consent"];
  const ENDPOINT_PATTERN = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/;

  /* --- Validation : chaque règle renvoie true, ou le message d'erreur ----- */
  const toIso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const addDays = (d, n) => { const copy = new Date(d); copy.setDate(copy.getDate() + n); return copy; };

  const VALIDATORS = {
    name: (v) => /^[\p{L}\s'’.-]{2,80}$/u.test(v) || "Saisissez votre nom (lettres uniquement, 2 caractères minimum).",
    phone: (v) => (/^\+?[\d\s().-]{6,20}$/.test(v) && v.replace(/\D/g, "").length >= 6) || "Saisissez un numéro de téléphone valide.",
    email: (v) => v === "" || (v.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) || "Saisissez un email valide ou laissez ce champ vide.",
    reason: (v) => SITE_DATA.appointment.reasons.some((r) => r.value === v) || "Choisissez un motif général.",
    date: (v) => v === "" || (v >= toIso(new Date()) && v <= toIso(addDays(new Date(), 365))) || "Choisissez une date à venir, dans les 12 mois.",
    consent: (v) => v === "on" || "Veuillez accepter pour pouvoir envoyer votre demande."
  };

  /** Retourne le message d'erreur d'un champ, ou "" s'il est valide. */
  function validateField(name, rawValue) {
    const result = VALIDATORS[name] ? VALIDATORS[name](String(rawValue).trim()) : true;
    return result === true ? "" : result;
  }

  /* --- Interface --------------------------------------------------------- */
  const readValue = (field) => (field.type === "checkbox" ? (field.checked ? "on" : "") : field.value);

  function checkField(form, name) {
    const field = form.elements[name];
    const message = validateField(name, readValue(field));
    form.querySelector('[data-error-for="' + name + '"]').textContent = message;
    field.setAttribute("aria-invalid", String(message !== ""));
    return message;
  }

  function setStatus(ui, message, type) {
    ui.status.textContent = message;
    ui.status.className = "form__status" + (type ? " is-" + type : "");
  }

  function setBusy(ui, busy) {
    ui.busy = busy;
    ui.button.disabled = busy;
    ui.button.querySelector("span").textContent = busy ? "Envoi en cours…" : "Envoyer ma demande";
  }

  function buildPayload(form) {
    const reason = form.elements.reason;
    return {
      _subject: "Demande de rendez-vous (site web)",
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      email: form.elements.email.value.trim(),
      reason: reason.selectedOptions[0].textContent,
      date: form.elements.date.value
    };
  }

  async function send(endpoint, payload) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
    } finally {
      clearTimeout(timer);
    }
  }

  async function handleSubmit(event, ui) {
    event.preventDefault();
    const form = ui.form;
    if (ui.busy || form.elements.website.value) return;       // double clic ou robot (champ piège rempli)

    const invalid = FIELDS.filter((name) => checkField(form, name));
    if (invalid.length) {
      form.elements[invalid[0]].focus();
      return setStatus(ui, "Merci de corriger les champs indiqués.", "error");
    }
    if (Date.now() - ui.loadedAt < MIN_FILL_MS) return setStatus(ui, "Relisez votre demande puis renvoyez-la.", "error");

    const endpoint = SITE_DATA.contact.formEndpoint;
    if (!ENDPOINT_PATTERN.test(endpoint)) {
      return setStatus(ui, "Formulaire non configuré : votre demande n'a pas été envoyée. Utilisez les coordonnées de la section Contact.", "error");
    }

    setBusy(ui, true);
    setStatus(ui, "", "");
    try {
      await send(endpoint, buildPayload(form));
      form.reset();
      setStatus(ui, "Demande envoyée. Le cabinet vous recontactera pour proposer un créneau : ce n'est pas encore une confirmation de rendez-vous.", "success");
    } catch (error) {
      setStatus(ui, "Envoi impossible pour le moment. Réessayez ou contactez directement le cabinet.", "error");
    } finally {
      setBusy(ui, false);
    }
  }

  window.Portfolio.form = {
    validateField,
    init() {
      const form = document.querySelector("[data-contact-form]");
      if (!form) return;
      const ui = { form, status: form.querySelector("[data-form-status]"), button: form.querySelector("[type=submit]"), loadedAt: Date.now(), busy: false };

      form.elements.date.min = toIso(new Date());
      form.elements.date.max = toIso(addDays(new Date(), 365));
      FIELDS.forEach((name) => form.elements[name].addEventListener("blur", () => checkField(form, name)));
      form.addEventListener("submit", (event) => handleSubmit(event, ui));
    }
  };
})();
