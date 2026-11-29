# Portfolio médical — Dr. Médecin Y.

Site vitrine d'une seule page pour présenter un médecin : présentation, domaines d'intervention, parcours, formations, compétences, galerie, témoignages, demande de rendez-vous et contacts.

> ⚠️ **Les contenus actuels sont provisoires.** Tant qu'ils ne sont pas remplacés, le site est volontairement marqué « noindex » (non référencé par Google). Voir « Avant la mise en ligne ».

## Technologies

HTML5 · CSS3 · JavaScript natif (ES6+) · Font Awesome 6.5.1 Free (hébergé dans le projet) · Google Fonts · Formspree (en option, pour le formulaire). Aucun framework, aucun serveur, aucune installation.

## Lancer le site chez soi

Double-cliquez sur `index.html`, ou utilisez l'extension *Live Server* de VS Code. Internet est nécessaire uniquement pour les polices Google.

## Structure

```
portfolio-medecin/
├── index.html          La page (toutes les sections)
├── css/                style.css (variables, base, header, hero) · sections.css · animations.css · responsive.css
├── js/
│   ├── data.js         ★ TOUS les contenus à modifier
│   ├── render.js       Construit les cartes et listes depuis data.js
│   ├── main.js         Relie les données, active les boutons téléphone/WhatsApp/email
│   ├── navigation.js   Menu mobile, lien actif, bouton « retour en haut »
│   ├── animations.js   Apparition des sections au défilement
│   ├── form.js         Validation et envoi du formulaire
│   ├── gallery.js      Agrandissement des photos
│   └── testimonials.js Affichage des témoignages autorisés
├── assets/
│   ├── images/         Vos photos (les fichiers *-placeholder.svg et gallery-*.svg sont provisoires)
│   ├── icons/          favicon.svg
│   └── fonts/fontawesome/   Icônes (ne pas modifier)
├── robots.txt          Consignes pour les moteurs de recherche
├── _headers            Sécurité pour Netlify
├── vercel.json         Sécurité pour Vercel
└── .nojekyll           Utile pour GitHub Pages
```

**Règle simple : pour changer un texte, un chiffre, une photo ou un contact, ouvrez `js/data.js`.** Ne touchez à `index.html` que pour le titre, la description et les balises de partage dans le `<head>`, qui ne dépendent pas de `data.js`.

## Remplacer les photos

1. Préparez l'image : photo du médecin environ 1280 × 1120 px ; photo « À propos » 800 × 800 px ; galerie 800 × 600 px (format 4:3).
2. Convertissez-la en **WebP** (ex. avec l'outil en ligne Squoosh, ou `cwebp`) et visez moins de 150 Ko. Le JPEG convient aussi.
3. Copiez le fichier dans `assets/images/`, avec un nom simple sans espace (`dr-photo.webp`).
4. Dans `data.js`, changez le chemin : `photo: "assets/images/dr-photo.webp"`, et écrivez un texte alternatif utile dans `photoAlt` (ex. « Portrait du Dr. Nom Prénom »).
5. Galerie : modifiez `src`, `alt` et `caption` de chaque entrée de `gallery`.

Formats acceptés : webp, avif, jpg, png, svg, uniquement dans `assets/images/`. N'utilisez que des photos dont vous avez les droits et le consentement des personnes visibles.

## Modifier les expériences et les diplômes

Dans `data.js`, chaque ligne de `experience` (parcours) et `education` (formations) ressemble à ceci :

```js
{ period: "2018 – 2021", title: "Médecin généraliste", org: "Nom de l'établissement",
  description: "Missions principales…", placeholder: false }
```

- Ajoutez ou supprimez des blocs `{ … },` selon le besoin ; l'ordre dans le fichier est l'ordre d'affichage.
- Passez `placeholder` à `false` (ou supprimez-le) : la mention « Contenu provisoire » disparaît.
- **Ne saisissez que des informations vérifiables** (diplômes et dates à confirmer avec le médecin).

## Configurer le téléphone et WhatsApp

Dans `data.js`, section `contact` :

```js
phone: "+225 07 00 00 00 00",       // utilisé par le bouton « Appeler »
whatsapp: "+225 07 00 00 00 00",    // utilisé par le bouton WhatsApp
email: "contact@exemple.ci",
whatsappMessage: "Bonjour, je souhaite demander un rendez-vous."
```

- Écrivez le numéro **au format international avec « + »** (indicatif du pays). C'est obligatoire pour WhatsApp ; sans « + », le bouton WhatsApp reste désactivé.
- Un champ vide = bouton grisé, marqué « Non configuré ». Aucun bouton ne trompe le visiteur.

## Configurer le formulaire (Formspree)

1. Créez un compte gratuit sur formspree.io, puis un nouveau formulaire : vous recevez une adresse du type `https://formspree.io/f/xxxxxxxx`.
2. Copiez-la dans `data.js` → `contact.formEndpoint`.
3. Dans le tableau de bord Formspree : vérifiez l'email qui reçoit les demandes et **activez la protection anti-spam** (reCAPTCHA ou filtre). C'est la vraie protection ; les contrôles du navigateur ne suffisent pas.
4. Faites un envoi test réel après la mise en ligne.

Le formulaire est une **demande** de rendez-vous : le cabinet rappelle ensuite le visiteur. Il ne demande aucune information médicale (motif général uniquement). Tant que l'adresse Formspree est vide, il affiche « non configuré » et n'envoie rien.

## Déployer

Le site est 100 % statique : il suffit de publier le dossier tel quel. Tous les chemins sont relatifs, ils fonctionnent à la racine d'un domaine comme dans un sous-dossier.

**GitHub Pages** — Poussez le dossier dans un dépôt → *Settings › Pages* → branche `main`, dossier `/ (root)` → cochez *Enforce HTTPS*. GitHub Pages ne permet pas d'ajouter des en-têtes : supprimez `_headers` et `vercel.json` (inutiles) ; la protection CSP repose alors sur la balise `<meta>` de `index.html`.

**Netlify** — *Add new site › Deploy manually* (glissez le dossier) ou liez le dépôt, sans commande de build, dossier de publication `/`. Le fichier `_headers` applique automatiquement la CSP et les en-têtes de sécurité. HTTPS est activé par défaut.

**Vercel** — Importez le dépôt, preset « Other », sans commande de build ni dossier de sortie. `vercel.json` applique les en-têtes. HTTPS est activé par défaut.

## Sécurité : ce qui est en place et ses limites

- Contenu affiché uniquement avec `textContent` ; aucune insertion de HTML, aucun `eval`.
- CSP : seules les ressources du site, Google Fonts et Formspree sont autorisées ; pas de script externe ni en ligne. Les versions « en-têtes » (`_headers`, `vercel.json`) ajoutent `frame-ancestors 'none'`, que la balise `<meta>` ne peut pas exprimer.
- Pas de clé secrète, de cookie ni de traceur. Le formulaire ne collecte que nom, téléphone, email facultatif, motif général et date souhaitée.
- Anti-spam côté navigateur (champ piège, délai minimum, anti double clic) : utile mais contournable. Le filtre Formspree reste indispensable.
- Google Fonts : le navigateur du visiteur contacte les serveurs de Google. Pour l'éviter, il faudrait héberger les polices localement (non fait).
- Aucun site n'est « sécurisé à 100 % » : gardez les comptes (hébergeur, Formspree, domaine) protégés par un mot de passe fort et la double authentification.

## Avant la mise en ligne (liste de contrôle)

1. Remplacer tous les contenus provisoires (voir `AUDIT.md`, section 4).
2. Mettre à jour le `<title>`, la description et les balises `og:` dans `index.html`, ainsi que le texte de secours du HTML si vous changez le nom.
3. **Supprimer** la ligne `<meta name="robots" content="noindex, nofollow">` dans `index.html`.
4. Ajouter `og:url` et `og:image` (image 1200 × 630) quand le domaine est connu ; décommenter la ligne `Sitemap` de `robots.txt` si vous créez un sitemap.
5. Configurer Formspree et tester un envoi.
6. Tester sur un vrai téléphone et un ordinateur : liens, menu, formulaire, galerie.
7. Après publication, vérifier les en-têtes (par ex. avec l'outil en ligne securityheaders.com) et que HTTPS est bien actif.
8. Ajouter une page ou une section de mentions légales selon la réglementation du pays.
