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

## Limitation connue restante

Un `<script>` inline et un attribut `onsubmit="..."` empêchent une
Content-Security-Policy stricte sans `'unsafe-inline'`.
