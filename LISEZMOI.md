# Damalia – site vitrine (statique)

Un site en simples fichiers HTML, CSS et JavaScript : pas de PHP, pas de base de données, pas d'extension à mettre à jour.

## Voir le site
Double-cliquer sur `index.html`. Il s'ouvre dans le navigateur, même sans connexion.

## Organisation
- `index.html`, `premiere-collection.html`, `sizee.html`, `popot-kreyol.html`, `tibanpoude.html` : les pages de présentation
- `catalogue.html` et `produit-*.html` : le catalogue et les 7 fiches produits
- `contact.html`, `mentions-legales.html`, `cgu.html`, `confidentialite.html`
- `images/` : les images, nommées `Page_Élément_imageN` (ex. `Accueil_Slider_image1.jpg`)
- `css/style.css` : toute la mise en forme (couleurs en haut du fichier)
- `js/main.js` : slider, carrousels, agrandissement des photos, menu mobile, formulaire
- `fonts/` : polices Rokkitt et Noto Serif, hébergées ici (aucun appel à Google)

## Modifier un texte ou une image
Ouvrir la page `.html` dans un éditeur de texte (VS Code, ou même l'éditeur de texte d'Ubuntu), changer le texte entre les balises, enregistrer.
Pour une image : remplacer le fichier dans `images/` en gardant exactement le même nom.

## À compléter avant la mise en ligne
1. **Formulaire de contact** : créer un formulaire gratuit sur https://formspree.io (connexion avec contact@damalia.com),
   puis remplacer `VOTRE_IDENTIFIANT` dans `contact.html` par l'identifiant fourni.
   Tant que ce n'est pas fait, le bouton « Envoyer » ouvre la messagerie du visiteur avec le message prérempli.
2. **Réseaux sociaux** : dans le pied de page de chaque page, remplacer `https://instagram.com` et `https://www.facebook.com`
   par les adresses des comptes Damalia (elles étaient génériques sur l'ancien site).
3. **Textes légaux** : les passages sur la vente en ligne et les cookies ont été retirés. Ils mentionnent encore
   l'hébergeur Gandi : à adapter en cas de changement d'hébergement.

## Mettre en ligne
Copier tout le dossier tel quel chez n'importe quel hébergeur (espace web classique, Netlify, GitHub Pages…).
