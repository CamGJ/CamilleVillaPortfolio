# Portfolio — Camille Villa

Site statique (HTML / CSS / JS, sans dépendance), thème sombre par défaut et bascule clair.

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

## Ajouter une photo plus tard
Placer `photo.jpg` dans le dossier et remplacer `<span>CV</span>` dans `.avatar` (index.html) par
`<img src="photo.jpg" alt="Camille Villa">`, puis ajouter dans style.css :
`.avatar img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; }`
