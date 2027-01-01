# Portfolio de Nassia Chemlal

Site personnel statique : Next.js 14, TypeScript, Tailwind CSS, Framer Motion et React Three Fiber. Hébergement gratuit sur GitHub Pages.

## Démarrer

Node.js 20 ou plus récent est nécessaire.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Développement local |
| `npm run build` | Site statique dans `out/` |
| `npm start` | Sert `out/` comme GitHub Pages (après un build) |
| `npm run typecheck` | Vérification TypeScript |
| `npm run lint` | Vérification ESLint |
| `npm run assets` | Prépare les images (lancé automatiquement avant `dev` et `build`) |

## Modifier le contenu

Tout se trouve dans `data/`.

| Fichier | Contenu |
|---|---|
| `site.ts` | Identité, textes d'accueil, coordonnées, parcours |
| `education.ts` | Formations |
| `experiences.ts` | Expériences |
| `skills.ts` | Compétences |
| `projects.ts` | Projets |

### Remplacer le CV

Remplacez `public/documents/CV_Nassia_Chemlal.pdf` en gardant ce nom. Sans ce fichier, le site propose de demander le CV par e-mail.

### Remplacer le portrait

Remplacez `assets/portrait.jpg`. Les formats PNG, JPG et WebP sont acceptés, avec un seul fichier nommé `portrait`. Une photo verticale ou carrée d'au moins 800 px suffit : elle est affichée en petit, au format 4:5.

La photo de plateau, dans « Expériences », est `assets/a-propos.jpg`. L'aperçu affiché sur LinkedIn est `public/og.png` (1200 × 630) : il montre aussi le portrait, pensez à le remplacer.

### Changer les couleurs

Toutes les couleurs sont au début de `app/globals.css`. Le champ `tone` de `data/projects.ts` choisit le fond de chaque projet.

### Modifier ou ajouter un projet

1. Modifiez ou ajoutez une entrée dans `data/projects.ts`. Les champs facultatifs (`context`, `problem`, `objectives`, `result`, `link`, `github`) sont masqués s'ils sont absents.
2. Déposez les captures dans `assets/projects/<slug>/`, nommées `01-accueil.png`, `02-...`. La première sert de couverture.
3. Décrivez-les dans `imageAlts` pour les lecteurs d'écran.

Sans capture, un motif abstrait est affiché. La page du projet et le sitemap sont créés automatiquement.

## Formulaire de contact

Par défaut, le formulaire ouvre la messagerie du visiteur avec le message prêt. Pour un envoi direct :

1. Créez un formulaire sur [formspree.io](https://formspree.io).
2. Copiez son identifiant, c'est-à-dire la fin de `https://formspree.io/f/xxxxxxx`. Il est public, ce n'est pas une clé secrète.
3. Sur GitHub : Settings, Secrets and variables, Actions, onglet **Variables**. Créez `FORMSPREE_ID`.
4. En local : copiez `.env.example` en `.env.local` et remplissez `NEXT_PUBLIC_FORMSPREE_ID`.

## Déployer sur GitHub Pages

1. Créez un dépôt **public** vide sur [github.com/new](https://github.com/new).
2. Envoyez le code, en remplaçant l'adresse par celle de votre dépôt :

   ```bash
   git remote add origin https://github.com/UTILISATEUR/DEPOT.git
   git push -u origin main
   ```

3. Dans Settings, Pages, choisissez **Source : GitHub Actions**.
4. Si le premier déploiement a échoué avant ce réglage, relancez-le depuis l'onglet Actions.

Chaque envoi sur `main` publie ensuite le site. Le sous-chemin et l'adresse publique sont détectés par le workflow. Un dépôt nommé `UTILISATEUR.github.io` donne une adresse sans sous-chemin.

`robots.txt` n'est lu par les moteurs qu'à la racine d'un domaine. Sous `UTILISATEUR.github.io/DEPOT/`, il est sans effet, mais le site reste indexable.

## Organisation

```
app/            Pages, métadonnées, sitemap, page 404
components/
  scene/        Particules : formes, shaders, choix de qualité
  layout/       En-tête, pied de page
  projects/     Panneaux, affiches, filtres
  sections/     Sections de l'accueil
  ui/           Éléments partagés
data/           Contenus
assets/         Images d'origine
public/         CV et image de partage
scripts/        Préparation des images, serveur local
```

Voir aussi [AUDIT_PORTFOLIO.md](AUDIT_PORTFOLIO.md), [SPECIFICATIONS_DESIGN.md](SPECIFICATIONS_DESIGN.md) et [RAPPORT_FINAL.md](RAPPORT_FINAL.md).
