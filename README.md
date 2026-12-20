# Portfolio — Camille Villa

Site statique (HTML / CSS / JS, sans dépendance).

## Lancer en local
Ouvrir `index.html` dans un navigateur.

## Mettre en ligne sur GitHub Pages
1. Créer un dépôt public sur GitHub (ex. `portfolio`, ou `<ton-pseudo>.github.io` pour avoir l'URL racine).
2. Dans ce dossier :
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<ton-pseudo>/<nom-du-depot>.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Source : Deploy from a branch → `main` / `(root)` → Save**.
4. Après 1 à 2 minutes, le site est en ligne sur `https://<ton-pseudo>.github.io/<nom-du-depot>/`.

## Ajouter un logo
Placer le fichier dans `images/`, puis copier une ligne de la liste « J'ai travaillé pour » dans `index.html`.

## Changer les couleurs
Elles sont toutes en haut de `style.css` (`--nuit`, `--canard`, `--pluie`, `--feuille`).

## Ajouter une capture
Placer l'image dans `images/`, puis copier le bloc `<div class="vue">` d'un projet existant.

## Afficher un site dans la page
Un bouton avec `data-site` charge le site au clic (voir `script.js`). Certains sites refusent
d'être affichés ainsi : garder le lien « Ouvrir » à côté.
