# Worker Cloudflare — Assistant IA du portfolio

Backend du widget de chat affiché sur les 5 pages du site (`script.js`).
Reçoit les messages du navigateur, appelle l'API Claude (Anthropic) avec la
clé API gardée secrète côté serveur, et renvoie la réponse. Le navigateur
n'a jamais accès à la clé API.

## Pourquoi un Worker et pas un appel direct depuis le site

Le site est hébergé sur GitHub Pages (100% statique, aucun serveur). Une clé
API placée directement dans le JavaScript du site serait visible par
n'importe qui (code source, onglet réseau du navigateur) et pourrait être
volée et utilisée aux frais du compte Anthropic. Le Worker sert d'intermédiaire :
lui seul connaît la clé, le site ne lui envoie que le message de l'utilisateur.

## Ce que ce dossier contient

- `src/worker.js` — le code du Worker (CORS, limitation de débit, appel à
  l'API Claude, prompt système décrivant le profil de Mohamed).
- `wrangler.toml` — configuration de déploiement.

## Étapes de déploiement (à faire vous-même)

Ces étapes nécessitent votre propre compte Cloudflare et votre propre clé
API Anthropic — je ne peux pas les créer ni m'y connecter à votre place.

1. **Installer Wrangler** (CLI Cloudflare), si ce n'est pas déjà fait :
   ```
   npm install -g wrangler
   ```

2. **Se connecter à votre compte Cloudflare** (ouvre une fenêtre de
   navigateur pour autoriser Wrangler) :
   ```
   cd cloudflare-worker
   wrangler login
   ```

3. **Créer le namespace KV** pour la limitation de débit par IP :
   ```
   wrangler kv namespace create CHAT_RATE_LIMIT
   ```
   Copier l'`id` renvoyé dans `wrangler.toml`, à la place de
   `REPLACE_WITH_YOUR_KV_NAMESPACE_ID`.

4. **Créer votre clé API** sur [console.anthropic.com](https://console.anthropic.com)
   (section API Keys), puis la configurer comme secret Cloudflare (elle n'est
   jamais écrite dans un fichier du dépôt) :
   ```
   wrangler secret put ANTHROPIC_API_KEY
   ```
   Coller la clé quand Wrangler la demande.

5. **Déployer** :
   ```
   wrangler deploy
   ```
   Wrangler affiche l'URL du Worker, du type
   `https://mohamed-portfolio-chat.<votre-sous-domaine>.workers.dev`.

6. **Brancher le site sur le Worker** : dans `script.js` (à la racine du
   site, pas dans ce dossier), remplacer :
   ```js
   const CHAT_API_URL = 'https://REMPLACER-PAR-VOTRE-WORKER.workers.dev';
   ```
   par l'URL obtenue à l'étape 5, puis commiter/pousser.

## Coûts et limites

- Cloudflare Workers : gratuit jusqu'à 100 000 requêtes/jour (largement
  suffisant pour un portfolio).
- Anthropic API : facturée à l'usage (modèle `claude-haiku-5-5`, choisi pour
  son coût réduit et sa rapidité, adapté à un assistant de présentation).
  Suivre la consommation sur console.anthropic.com.
- Le Worker limite chaque visiteur (par IP) à 20 messages / 10 minutes pour
  éviter une dérive de coût en cas d'abus.

## Modifier le profil décrit par l'assistant

Le texte que l'assistant connaît sur Mohamed est dans `SYSTEM_PROMPT`, en
haut de `src/worker.js`. Le modifier puis relancer `wrangler deploy` pour
appliquer le changement.
