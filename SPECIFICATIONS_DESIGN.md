# Spécifications de design : Digital Frontier

## Idée directrice

Une sphère de particules représente un système numérique vivant. Le portrait se tient au centre, sans cadre : la personne est au cœur du système. Tout le reste du site est volontairement calme, pour que cette scène reste le seul moment spectaculaire.

Le motif du réseau revient une seconde fois, avec une fonction : dans « À propos », une carte relie les disciplines aux projets où elles ont servi.

## Couleurs

Déclarées dans `tailwind.config.ts`.

| Jeton | Valeur | Usage |
|---|---|---|
| `ink` | #080B13 | Fond principal |
| `deep` | #0D1421 | Fond secondaire |
| `surface` | #111827 | Champs, visuels |
| `cyan` | #22D3EE | Action principale, état actif |
| `ice` | #67E8F9 | Survol, liens |
| `abyss` | #164E63 | Profondeur, traits secondaires |
| `snow` | #F8FAFC | Texte principal |
| `mist` | #94A3B8 | Texte secondaire |
| `line` | #263449 | Filets |

Le cyan signale une action ou un état. Il ne sert pas de décoration.

## Typographie

- **Sora** pour les titres : géométrique, large, affirmée.
- **Geist** pour le texte : neutre et très lisible. Police embarquée, sans requête externe.

## Mise en page

- Grille de 12 colonnes, largeur maximale de 1320 px.
- Filets et espace plutôt que cartes. Chaque section a sa propre structure :

| Section | Structure |
|---|---|
| Accueil | Texte à gauche, scène à droite. Sur mobile, scène au-dessus |
| À propos | Mise en page éditoriale, photo, carte disciplines / projets |
| Formation | Ligne de temps verticale, formation en cours agrandie |
| Expériences | Titre fixe à gauche, missions à droite |
| Compétences | Grille irrégulière séparée par des filets, sans niveaux chiffrés |
| Projets | Grille asymétrique filtrable, une page par projet |
| CV | Bandeau d'action |
| Contact | Coordonnées en grand, formulaire |

## Scène 3D

- React Three Fiber, sans Drei : aucune de ses aides n'était nécessaire.
- Points répartis selon une spirale de Fibonacci, animés dans le shader (aucun calcul par point côté processeur).
- Liaisons entre points voisins, parcourues par des impulsions lumineuses. Deux orbites discrètes.
- Réaction légère à la souris et au défilement.

| Situation | Comportement |
|---|---|
| Chargement | Image SVG de la sphère, remplacée quand la scène est prête |
| Ordinateur | 2 200 points |
| Mobile | 800 points, définition réduite, démarrage au premier geste ou après 4 s |
| Machine modeste | 800 points, définition réduite |
| Images par seconde trop basses | Définition réduite, puis scène figée |
| Hors écran | Rendu suspendu |
| `prefers-reduced-motion` | Une seule image fixe |
| Pas de WebGL, ou économie de données | Image SVG conservée |

## Mouvement

Framer Motion, chargé en version allégée. Une seule apparition par bloc, courte, jamais rejouée. Le mouvement est coupé si le système le demande.

## Données

Tout le contenu vit dans `data/`. Un champ absent masque sa rubrique : le site n'affiche jamais « à compléter ». Une version anglaise pourra s'ajouter en dupliquant ce dossier par langue.
