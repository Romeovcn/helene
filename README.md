# Chez Hélène — site vitrine

Site statique de l'institut de beauté « Chez Hélène » à Saint-Ouen (https://www.helenerouas.com).
HTML + Tailwind (CDN) + un peu de CSS/JS. Aucun build : les fichiers sont servis tels quels.

## Structure

```
.
├── index.html                 # Accueil
├── soins-visage.html          # Une page par prestation
├── soins-corps.html
├── epilation.html
├── epilation-definitive.html
├── detatouage.html
├── cils.html
├── hollywood-peel.html
├── contact.html
├── assets/
│   ├── css/custom.css         # Styles communs (polices, nav, boutons…)
│   ├── js/main.js             # Nav au scroll, menu mobile
│   └── images/                # Photos du site, un dossier par page (accueil/, cils/…)
│                              # hero.jpg (desktop 16:9) + hero-mobile.jpg (portrait 9:16)
├── docs/                      # Documents de travail (non publiés)
├── sitemap.xml                # À mettre à jour si une page est ajoutée
└── robots.txt
```

Les pages HTML restent à la racine pour garder des URLs stables (`/cils.html`, etc.), déjà référencées dans `sitemap.xml` et par Google.

## Lancer en local

```sh
python3 -m http.server 8000
# puis http://localhost:8000
```

Utiliser un serveur plutôt que d'ouvrir le fichier directement : les liens de navigation sont absolus (`/cils.html`).

## Ajouter une page

1. Dupliquer une page prestation existante (ex. `cils.html`).
2. Mettre à jour `<title>`, meta description, canonical, Open Graph et le bloc JSON-LD.
3. Ajouter le lien dans la nav desktop, le menu mobile et le footer de **toutes** les pages.
4. Ajouter l'URL dans `sitemap.xml`.

## Déploiement

Le dossier `docs/` ne doit pas être publié. Tout le reste est publié à la racine du domaine.

## Réservation

Les boutons « Prendre rendez-vous » renvoient vers Planity.
