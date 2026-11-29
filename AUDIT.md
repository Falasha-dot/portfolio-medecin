# Rapport d'audit — Phase 3

Ce rapport distingue ce qui a **réellement été vérifié** de ce qui **ne l'a pas été**. Aucun navigateur réel n'était disponible dans l'environnement de travail.

## 1. Contrôles effectués (méthode → résultat)

| Domaine | Méthode | Résultat |
|---|---|---|
| Ancres de navigation | Script : chaque `href="#…"` a un `id` cible | 0 lien cassé |
| Fichiers locaux | Script : chaque `src`/`href` local existe ; images de `data.js` | 0 fichier manquant |
| Ressources externes | Analyse de `index.html` | Seuls Google Fonts et Formspree (Font Awesome est désormais local) |
| Icônes | Chaque classe `fa-…` utilisée existe dans Font Awesome 6.5.1 Free | Toutes présentes |
| Code dangereux | Recherche `innerHTML`, `eval`, `document.write`, `style=`, stockage navigateur | Aucun usage (seulement dans des commentaires) |
| Secrets | Recherche clés, tokens, mots de passe | Aucun |
| Liens `_blank` | Script : présence de `rel="noopener noreferrer"` | Conformes (statiques et générés) |
| Images | `alt`, `width`, `height` ; lazy-loading des images secondaires | Conformes (l'image de la visionneuse reçoit son alt à l'ouverture) |
| Titres | Ordre des niveaux | h1 unique, puis h2 / h3 / h4 cohérents |
| Contrastes | Calcul WCAG sur les paires principales (texte sur fonds unis) | Voir corrections 1 à 3 |
| XSS | Test (DOM simulé jsdom) : données piégées (`<img onerror>`, `<script>`, classe d'icône, image externe, `..`, lien `javascript:`) | Tout neutralisé |
| Boutons | Test jsdom : état configuré / non configuré (tel, WhatsApp, email) | Conforme ; boutons non configurés désactivés |
| Menu mobile | Test jsdom : ouverture, Échap, clic sur un lien, focus | Conforme après correction 4 |
| Formulaire | Test jsdom : 8 règles de validation, envoi trop rapide, champ piège, endpoint invalide / vide, envoi simulé (fetch fictif), champs envoyés, absence de champ médical | 35 vérifications fonctionnelles, 0 échec |
| Syntaxe | `node --check` sur les 8 scripts ; équilibre des accolades CSS ; `vercel.json` valide | OK |

## 2. Problèmes trouvés et corrigés

1. **Contraste du texte blanc des boutons** : 3,89:1 au début du dégradé → 5,17:1 (nouvelle variable `--color-blue-550`).
2. **Texte secondaire sur le hero** : 3,9:1 → 4,61:1 (`--color-text-muted`).
3. **Icône blanche WhatsApp** : 1,98:1 sur le vert → 3,24:1 (minimum de 3:1 pour une icône). Le vert est donc un peu plus foncé que sur la maquette.
4. **Touche Échap** : elle déplaçait le focus vers le bouton du menu même menu fermé (gênant dans la galerie ou le formulaire). Elle n'agit plus que si le menu est ouvert.
5. **Lien téléphonique** : un « + » était toujours ajouté, ce qui produisait un faux numéro pour un numéro local. Il n'est maintenant conservé que s'il est saisi ; numéros de 8 à 15 chiffres uniquement ; WhatsApp exige le format international.
6. **Formulaire sans JavaScript** : il aurait pu envoyer les données dans l'URL (GET). Ajout de `method="post"` (la CSP bloque de plus tout envoi hors Formspree).
7. **Font Awesome depuis un CDN sans contrôle d'intégrité** : la bibliothèque (même version, licence incluse) est maintenant hébergée dans `assets/fonts/fontawesome/`. Cela supprime une ressource externe et resserre la CSP.
8. **CSP** : mise à jour (retrait de cdnjs, `font-src 'self'`, `object-src 'none'`), et versions complètes avec `frame-ancestors 'none'` dans `_headers` et `vercel.json`.
9. **Performance** : `background-attachment: fixed` (coûteux au défilement, surtout sur mobile) remplacé par un pseudo-élément fixe de rendu identique.
10. **Images dynamiques** : seules les extensions webp, avif, jpg, png, svg sont acceptées.
11. **Répétitions CSS** : propriétés communes des pastilles d'icônes factorisées en une règle.
12. **SEO / production** : favicon SVG, balises Open Graph (sans `og:url` ni `og:image` : domaine inconnu), `theme-color`, `robots.txt`, `.nojekyll`, et balise **noindex temporaire** pour éviter l'indexation de contenus provisoires.

## 3. Contrôles NON effectués (à faire avant le lancement)

- Rendu visuel réel et comparaison avec la maquette, sur ordinateur et sur smartphones (aucun navigateur disponible) ; vérification d'absence de défilement horizontal.
- Contraste du texte superposé aux photos et dégradés (légende du hero) : non mesuré.
- Navigation complète au clavier, lecteur d'écran, zoom 200 %.
- Audit Lighthouse / axe, mesure réelle de performance, test multi-navigateurs.
- Envoi réel d'un formulaire à Formspree (seul un `fetch` simulé a été testé).
- Vérification des en-têtes HTTP après déploiement.
- Optimisation de photos réelles (le projet ne contient que des illustrations SVG provisoires).
- Fluidité visuelle des animations.

## 4. Informations provisoires à remplacer

Dans `js/data.js` (lignes `// PROVISOIRE`) : nom et titre, numéro d'ordre, accroche, diplômes affichés sous le nom, photo du hero et photo « À propos », textes « À propos » et engagements, nom du cabinet et adresse, services, compétences, expériences, formations et certifications (marquées « Contenu provisoire »), images et légendes de galerie, motifs de rendez-vous, coordonnées (téléphone, WhatsApp, email), réseaux sociaux, témoignages (aucun fourni, aucun inventé), indicateurs (`stats.verified` à passer à `true` après saisie de chiffres exacts).
Dans `index.html` : `<title>`, description, balises `og:`, texte de secours du hero et du footer (« Médecin • Votre santé, ma priorité »), `noindex`, `og:url` / `og:image`.

## 5. Services externes à configurer

- **Formspree** : compte, formulaire, adresse dans `contact.formEndpoint`, email de réception, anti-spam.
- **Hébergement** (GitHub Pages, Netlify ou Vercel) et **nom de domaine**, avec HTTPS actif.
- **Google Fonts** : service tiers utilisé tel quel (voir limites de confidentialité dans le README).
- Éventuellement : comptes de réseaux sociaux, outil de vérification des en-têtes.

## 6. Limites connues

- La CSP en `<meta>` ne couvre pas `frame-ancestors` ; sur GitHub Pages (pas d'en-têtes personnalisables), la protection contre l'inclusion dans un autre site n'est donc pas assurée.
- Le fichier Font Awesome référence une police de compatibilité v4 non fournie : elle n'est demandée que si des icônes de l'ancienne nomenclature sont utilisées (ce n'est pas le cas).
- Les protections anti-spam du navigateur sont contournables ; la protection réelle dépend de la configuration Formspree.
- Le projet n'est pas déclaré « sécurisé » : il applique de bonnes pratiques, vérifiées dans les limites ci-dessus.
