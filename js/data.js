/* ==========================================================================
   data.js — SOURCE UNIQUE DES CONTENUS MODIFIABLES
   --------------------------------------------------------------------------
   Règles d'or :
   - Les lignes marquées "// PROVISOIRE" sont des exemples à remplacer ou confirmer.
   - Ne publiez jamais de diplôme, chiffre, avis ou coordonnée non vérifié.
   - Une valeur vide ("") = non configurée : le bouton ou le bloc concerné est
     désactivé ou masqué automatiquement.
   - Ce fichier est lisible par tous les visiteurs : aucun secret ici.
   ========================================================================== */

const SITE_DATA = Object.freeze({
  doctor: {
    fullName: "Dr. Médecin Y.",                                                        // PROVISOIRE
    title: "Médecin généraliste",                                                      // PROVISOIRE
    registration: "N° d'ordre : à renseigner",                                         // PROVISOIRE
    tagline: "Prenez rendez-vous et bénéficiez d'un suivi médical clair et attentif.", // PROVISOIRE
    credentials: "Doctorat en Médecine • Spécialité à renseigner",                     // PROVISOIRE
    photo: "assets/images/doctor-placeholder.jfif",                                     // à remplacer
    photoAlt: "Portrait du Dr. Médecin Y."
  },

  /* Indicateurs du hero : affichés UNIQUEMENT si verified vaut true
     et après avoir saisi des chiffres vérifiés. */
  stats: {
    verified: false,
    patients:   { label: "Patients suivis", value: "" },
    experience: { label: "Expérience", value: "", badge: "" }
  },

  practice: {
    name: "Cabinet médical (à renseigner)",                                            // PROVISOIRE
    address: "Abidjan, Côte d'Ivoire"                                                  // PROVISOIRE
  },

  /* Coordonnées : laissez "" tant qu'elles ne sont pas confirmées. */
  contact: {
    phone: "",                              // ex. "+225 07 00 00 00 00"
    whatsapp: "+225 0789186022",                           // ex. "+225 07 00 00 00 00"
    email: "",                              // ex. "contact@exemple.ci"
    whatsappMessage: "Bonjour, je souhaite demander un rendez-vous.",
    formEndpoint: ""                        // ex. "https://formspree.io/f/xxxxxxxx" (voir README)
  },

  /* Réseaux sociaux : seuls ceux dont "url" (https://...) est renseignée s'affichent. */
  social: [
    { label: "Facebook", icon: "fa-brands fa-facebook-f", url: "" },
    { label: "LinkedIn", icon: "fa-brands fa-linkedin-in", url: "" },
    { label: "YouTube",  icon: "fa-brands fa-youtube", url: "" }
  ],

  about: {
    photo: "assets/images/doctor-placeholder.jfif",                                     // à remplacer
    photoAlt: "Le Dr. Médecin Y. en consultation",
    paragraphs: [                                                                      // PROVISOIRE : à rédiger avec le médecin
      "Présentation à rédiger avec le médecin : parcours, manière de pratiquer, valeurs.",
      "Je place l'écoute, la clarté des explications et le suivi dans la durée au cœur de chaque consultation."
    ],
    values: [                                                                          // PROVISOIRE
      { icon: "fa-solid fa-heart", text: "Écoute attentive et bienveillance" },
      { icon: "fa-solid fa-shield-heart", text: "Soins de qualité et sécurité" },
      { icon: "fa-solid fa-handshake", text: "Accompagnement personnalisé" }
    ]
  },

  /* Domaines d'intervention : exemples à confirmer avec le médecin. */
  services: [                                                                          // PROVISOIRE
    { icon: "fa-solid fa-stethoscope", title: "Consultation médicale", text: "Un suivi médical professionnel et personnalisé." },
    { icon: "fa-solid fa-microscope", title: "Diagnostic médical", text: "Des examens précis pour un diagnostic fiable." },
    { icon: "fa-solid fa-shield-heart", title: "Prévention et sensibilisation", text: "Agir aujourd'hui pour une meilleure santé." },
    { icon: "fa-solid fa-heart-pulse", title: "Suivi des patients", text: "Un accompagnement continu pour votre santé." }
  ],

  /* Parcours et formations : NE PAS inventer. "placeholder: true" ajoute la
     mention « Contenu provisoire » ; retirez-la une fois la ligne vérifiée. */
  experience: [
    { period: "Période à renseigner", title: "Poste à renseigner", org: "Établissement à renseigner",
      description: "Missions à décrire : responsabilités, activités, patientèle.", placeholder: true },
    { period: "Période à renseigner", title: "Poste à renseigner", org: "Établissement à renseigner",
      description: "", placeholder: true }
  ],
  education: [
    { period: "Année à renseigner", title: "Diplôme à renseigner", org: "Établissement à renseigner", description: "", placeholder: true },
    { period: "Année à renseigner", title: "Certification à renseigner", org: "Organisme à renseigner", description: "", placeholder: true }
  ],

  /* Compétences : cartes descriptives, sans pourcentage. Exemples à confirmer. */
  skills: {
    professional: [                                                                    // PROVISOIRE
      { icon: "fa-solid fa-notes-medical", title: "Examen clinique", text: "Évaluation complète de la situation du patient." },
      { icon: "fa-solid fa-microscope", title: "Orientation diagnostique", text: "Démarche rigoureuse et examens adaptés." },
      { icon: "fa-solid fa-shield-heart", title: "Prévention", text: "Conseils et actions pour préserver la santé." },
      { icon: "fa-solid fa-clipboard-check", title: "Suivi médical", text: "Continuité des soins dans la durée." }
    ],
    human: [                                                                           // PROVISOIRE
      { icon: "fa-solid fa-ear-listen", title: "Écoute", text: "Prendre le temps de comprendre chaque patient." },
      { icon: "fa-solid fa-comments", title: "Clarté", text: "Des explications simples et compréhensibles." },
      { icon: "fa-solid fa-hand-holding-heart", title: "Bienveillance", text: "Un accueil respectueux et rassurant." },
      { icon: "fa-solid fa-people-group", title: "Travail d'équipe", text: "Collaboration avec les autres soignants." }
    ]
  },

  /* Galerie : déposez vos photos dans assets/images/ (format 4:3, ~800×600 px,
     WebP ou JPEG < 150 Ko) puis changez "src". Texte alternatif obligatoire. */
  
gallery: [
    {
        src: "assets/images/gallery-1.jfif",
        alt: "Photographie du cabinet médical",
        caption: "Le cabinet médical"
    },
    {
        src: "assets/images/gallery-2.jfif",
        alt: "Photographie d'une consultation médicale",
        caption: "Consultation médicale"
    },
    {
        src: "assets/images/gallery-3.jfif",
        alt: "Photographie de l'environnement professionnel",
        caption: "Environnement professionnel"
    },
    {
        src: "assets/images/gallery-4.jfif",
        alt: "Photographie des équipements médicaux",
        caption: "Équipements médicaux"
    }
],


  /* Témoignages : UNIQUEMENT des avis réels, avec accord écrit de l'auteur.
     Format : { quote: "…", author: "Prénom N.", role: "Patient", authorized: true }
     Sans "authorized: true", l'avis n'est pas affiché. */
  testimonials: [],

  appointment: {
    reasons: [                                                                         // motifs GÉNÉRAUX uniquement
      { value: "consultation", label: "Consultation générale" },
      { value: "suivi", label: "Suivi médical" },
      { value: "prevention", label: "Prévention et conseils" },
      { value: "autre", label: "Autre demande" }
    ]
  }
});
