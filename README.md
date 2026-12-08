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

## Limitations connues (reprises de l'audit du site d'origine)

- Plusieurs icônes de technologies (Argo CD, Octopus Deploy, Helm, OpenShift,
  ServiceNow, Oracle, NGINX) ne s'affichent pas : Font Awesome **Free**
  6.4.0 ne couvre pas ces marques. Remplacer par des icônes
  [simple-icons.org](https://simpleicons.org) réglerait le problème.
- Un `<script>` inline et un attribut `onsubmit="..."` empêchent une
  Content-Security-Policy stricte sans `'unsafe-inline'`.
