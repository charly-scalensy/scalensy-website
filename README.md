# scalensy.com

Source du site https://scalensy.com (Cloudflare Worker `sweet-wood-0bab`).

- Page d'accueil : `public/index.html`
- Styles, scripts et images : `public/assets/`
- Pages légales : `public/mentions-legales.html`, `public/confidentialite.html`

`worker.mjs` et `schema.mjs` sont générés par `npm run build` : ne pas les modifier à la main.

Chaque envoi sur la branche `main` publie le site. Pour préparer un changement sans le publier, utiliser une autre branche.
