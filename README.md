# Roguelike site

Site statique pret pour un deploiement sur Vercel.

## Structure

- `index.html`: page d'accueil
- `support/index.html`: page de support
- `privacy/index.html`: politique de confidentialite
- `styles.css`: styles partages
- `script.js`: configuration centralisee du contenu
- `404.html`: page d'erreur pour route inconnue

## Avant publication

Mettez a jour les valeurs dans `script.js`:

- `projectName`
- `companyName`
- `supportEmail`
- `supportResponseTime`
- `buildLabel`
- `platforms`
- `lastUpdated`

## Deploiement Vercel

1. Importer ce dossier comme nouveau projet dans Vercel.
2. Laisser Vercel detecter un projet statique sans commande de build.
3. Definir le dossier racine du projet sur ce repertoire si necessaire.
4. Deployer.

Le fichier `vercel.json` active `cleanUrls`, conserve les URLs avec slash final, et ajoute quelques en-tetes de securite simples.
