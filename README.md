# Mohamed EL MALLOULI — Portfolio DevOps

Miroir du site initialement hébergé sur `m-elmallouli.pages-perso.free.fr`,
migré vers GitHub Pages. Site statique (HTML/CSS/JS), sans build ni
dépendance autre que des CDN publics (Font Awesome, Google Fonts, jsDelivr).

## Pages

- `index.html` — Accueil
- `cv.html` — CV détaillé
- `astuces.html` — Astuces
- `projets.html` — Projets
- `contact.html` — Contact

## Déployé sur

GitHub Pages, branche `main`, racine `/`.

## À propos du fichier `.htaccess`

Ce fichier (headers de sécurité : CSP, HSTS, X-Frame-Options...) a été écrit
pour l'hébergement Apache de free.fr. **Il ne fait rien sur GitHub Pages**,
qui ne lit pas `.htaccess` et ne permet pas de définir des en-têtes HTTP
personnalisés. Il est conservé ici à titre de référence, au cas où ce site
serait un jour hébergé sur une plateforme qui le supporte (Apache classique)
ou migré vers un hébergeur qui accepte un fichier `_headers` équivalent
(Netlify, Cloudflare Pages).

## Icônes de technologies — corrigé

Plusieurs icônes de la page d'accueil (Argo CD, OpenShift, Splunk, ServiceNow,
IBM MQ, IIS) s'affichaient comme des images cassées. Cause réelle (et non
Font Awesome, comme supposé dans l'audit initial du site d'origine) : des URLs
CDN pointant vers des fichiers qui n'existent pas ou plus sous ce nom.

- **Argo CD, OpenShift, Splunk** : vraies icônes de marque disponibles, mais
  sous un autre chemin — corrigées vers `simple-icons@latest/icons/argo.svg`,
  `simple-icons@latest/icons/redhatopenshift.svg` et
  `devicon/icons/splunk/splunk-original-wordmark.svg`.
- **ServiceNow, IBM MQ, IIS** : aucun logo SVG libre n'existe pour ces trois
  produits (ni simple-icons, ni devicon) — remplacés par une icône Font
  Awesome sémantiquement proche (`fa-ticket`, `fa-right-left`,
  `fa-brands fa-microsoft`), avec les règles CSS `.category-tool i` /
  `.tech-logos i` ajoutées pour garder le même rendu (taille, grayscale au
  repos, surbrillance au survol) que les icônes `<img>` existantes.
- Vérifié : 0 image cassée sur les 5 pages du site (test `naturalWidth === 0`
  sur chaque `<img>` après chargement).
- Helm, Oracle et NGINX, soupçonnés cassés dans l'audit initial, se chargent
  en réalité correctement (logos sombres qui se fondent dans le thème dark).

## CSP script-src — corrigé

Chaque page avait un `<script>` inline, et `cv.html` avait en plus un
`onclick="window.print()"` et un `href="javascript:window.print()"`,
`contact.html` un `onsubmit="..."` sur son formulaire — autant de choses
qui obligent une CSP à garder `'unsafe-inline'` sur `script-src`.

Tout ce code a été déplacé dans des fichiers externes par page
(`home.js`, `astuces.js`, `projets.js`, `cv.js`, `contact.js`), les
attributs `onclick`/`onsubmit`/`href="javascript:..."` remplacés par des
`addEventListener()`, et le `.htaccess` retire désormais `'unsafe-inline'`
de `script-src`. Comportement inchangé (vérifié : filtres, menu mobile,
impression du CV, formulaire de contact).

## CSP style-src — corrigé

Chaque page avait un gros bloc `<style>` inline (2000 lignes au total sur les
5 pages) plus une vingtaine d'attributs `style="..."` éparpillés dans le HTML
(boîtes à dégradé des vignettes Astuces/Projets, dégradé SVG du logo, marges
ponctuelles, un `<footer>` dupliqué masqué en `display:none`...).

- Chaque bloc `<style>` déplacé vers un fichier externe par page
  (`home.css`, `astuces.css`, `projets.css`, `cv.css`, `contact.css`),
  chargé via `<link rel="stylesheet">`.
- Les attributs `style="..."` remplacés par des classes utilitaires :
  `.thumb-box`/`.thumb-grad-a`...`-g` pour les vignettes à dégradé
  (mutualisées dans `style.css`, 7 dégradés distincts), `.logo-stop-start`/
  `.logo-stop-end` pour le dégradé SVG du logo, et une classe dédiée par cas
  ponctuel (`.hidden`, `.mb-15`, `.form-group-elevated`, etc.) dans le CSS de
  la page concernée.
- `.htaccess` : `style-src` ne contient plus `'unsafe-inline'`.
- Vérifié en ligne sur les 5 pages : rendu visuel identique, 0 erreur
  console, 0 attribut `style="..."` et 0 balise `<style>` restants.

Les animations réglées en JavaScript (`element.style.opacity = '1'`, etc.)
ne sont pas concernées par cette limitation : les navigateurs n'appliquent
`style-src` qu'aux attributs `style="..."` écrits dans le HTML et aux
balises `<style>`, pas aux propriétés changées dynamiquement en JS.

## Modernisation de la page d'accueil

- **Mockup terminal animé** dans le hero (`.terminal-mockup`), à la place de
  l'icône générique seule : fenêtre façon shell avec commandes `kubectl`/
  `terraform` statiques et curseur clignotant, superposée au blob dégradé
  d'origine (conservé en fond, flouté).
- **Rotation du sous-titre** (`#roleRotator` dans `home.js`) : le mot après
  « Spécialiste » change toutes les 2,6s parmi CI/CD, Kubernetes, Cloud
  Native, Terraform, Ansible, Coordination d'équipes, avec un fondu CSS.
- **Bandeau de statistiques** (`.stats-strip`) avec compteur animé
  (`requestAnimationFrame`) déclenché au scroll via `IntersectionObserver` :
  15+ ans, 50+ projets, 10+ outils, 100% télétravail.
- **Nouvelle section « Comment je travaille »** (`.process-steps`) : 4 étapes
  (Audit & Diagnostic, Plan d'action, Implémentation, Transfert & Support).
- **Composants ajoutés à `script.js`** (donc sur les 5 pages) : barre de
  progression de scroll en haut de page, bouton flottant de retour en haut,
  et une classe `.scrolled` sur la navbar après 40px de défilement.

## Page Astuces — articles complets avec modale de lecture

Les cartes n'étaient que des résumés sans suite : clic impossible, aucun
contenu technique réel derrière le texte d'accroche.

- Chacune des 9 astuces (les 6 d'origine + 3 nouvelles : sécurisation des
  secrets Kubernetes, gestion du state Terraform en équipe, déploiement
  progressif/rollbacks avec Argo Rollouts) a maintenant un bouton
  « Lire l'article » qui ouvre une modale (`#astuceModal`) avec un article
  complet : sous-titres, listes à puces, bloc de code, encadré « à retenir ».
- Le contenu complet de chaque article vit dans un `<div class="astuce-full
  hidden">` à l'intérieur de sa carte (texte présent dans la page pour le
  référencement) ; `astuces.js` clone son `innerHTML` dans la modale à
  l'ouverture — contenu statique et entièrement maîtrisé, pas de risque XSS.
- Nouvelle catégorie de filtre **Sécurité** (`data-filter="security"`), avec
  sa propre couleur de badge dans `astuces.css`.
- Temps de lecture affiché par carte (`.astuce-read-time`).
- Vérifié en ligne : filtres, ouverture/fermeture de la modale (clic sur le
  fond, bouton de fermeture, touche Échap), 0 erreur console.

## Assistant IA (widget de chat)

- Bouton flottant en bas à gauche (`.chat-widget`, ajouté par `script.js`
  sur les 5 pages), ouvrant un panneau de discussion avec suggestions
  rapides (compétences, disponibilité, contact) et historique de la
  conversation en mémoire (non persisté).
- Backend : un **Worker Cloudflare** séparé (dossier `cloudflare-worker/`,
  non servi par GitHub Pages) qui proxy les appels vers l'API Claude
  (Anthropic). Le site statique n'embarque jamais de clé API — elle vit
  uniquement comme secret côté Worker (`wrangler secret put`).
- Le Worker impose : origine autorisée (CORS limité à
  `melmallouli-stack.github.io`), limitation de débit par IP via Cloudflare
  KV (20 messages / 10 min), longueur de message plafonnée, et un prompt
  système qui restreint l'assistant au profil/contact de Mohamed (pas de
  support technique générique, refus poli de toute tentative de détournement
  de rôle).
- Avant mise en service : déployer le Worker (voir
  `cloudflare-worker/README.md`) puis remplacer `CHAT_API_URL` dans
  `script.js` par l'URL réelle obtenue après `wrangler deploy`.
- `.htaccess` (référence pour free.fr) mis à jour : `connect-src` autorise
  `https://*.workers.dev` pour ne pas bloquer les appels du widget si la CSP
  y est un jour active.
