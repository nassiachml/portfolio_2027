# Spécifications de design

## Idée directrice

Un récit en sept séquences plutôt qu'une suite de blocs. Une même matière de particules traverse le site et change de forme selon ce qui est raconté : orbites à l'accueil, « hello / bonjour » pour les langues, squelette de page pour le web, trois couches reliées pour l'ingénierie, trajectoire ouverte pour la suite.

## Référence : tessere.fr

| Principe retenu | Traduction ici |
|---|---|
| Une matière continue qui se transforme | Particules qui illustrent chaque étape du parcours |
| Titres en deux tons, très grands | Titres bordeaux et vert, ou ivoire et kaki |
| Une idée par écran | Un écran par étape, puis par projet web |
| Grand visuel, légende décalée | Panneaux de projets asymétriques |

La police, la galaxie, les boutons, le fond toujours noir et les textes de Tessere n'ont pas été repris.

## Couleurs

Déclarées une seule fois dans `app/globals.css`, sous forme de variables.

| Variable | Valeur | Usage |
|---|---|---|
| `--bordeaux` | #3B2027 | Titres, sections sombres, action principale |
| `--bordeaux-mid` | #542E35 | Réserve, nuance intermédiaire |
| `--bordeaux-old` | #66383A | Filets sur fond sombre, un projet |
| `--foret` | #4D5A3F | Seconde voix des titres, survol, projets |
| `--kaki` | #938A61 | Détails et seconde voix sur fond sombre |
| `--ivoire` | #F4F1EA | Fond clair principal |
| `--blanc` | #FAF9F5 | Fond clair secondaire |
| `--noir` | #211D1B | Texte, pied de page |
| `--sable`, `--ombre` | dérivées du kaki | Filets et textes secondaires |

Le bordeaux n'est jamais éclairci par transparence : il virerait au rose.

Chaque section choisit un ton (`tone-ivoire`, `tone-bordeaux`, `tone-foret`...). Le ton fixe des rôles (`--bg`, `--title`, `--echo`, `--action`...) et les composants n'utilisent que ces rôles. Pour changer une couleur, il suffit donc de modifier la variable.

## Typographie

- **Bricolage Grotesque** pour les titres, jusqu'à 208 px.
- **Geist** pour le texte.

Les deux polices sont servies par le site, sans requête externe.

## Séquences

| Séquence | Ton | Structure |
|---|---|---|
| Accueil | Ivoire | Titre en escalier, portrait de 200 px au plus (120 px sur mobile) |
| Parcours | Bordeaux | Trois étapes, des langues à l'ingénierie |
| Formation | Ivoire | Formation en cours dans un bloc sombre, puis liste |
| Expériences | Blanc cassé | Titres décalés, filets, photo de plateau |
| Compétences | Bordeaux | Liste typographique, puis carte disciplines / projets |
| Projets | Un ton par projet | Un écran par site web, affiches en quinconce |
| Et maintenant ? | Bordeaux | Stage recherché, CV, formulaire |

Un projet sans image réelle reçoit un signe abstrait. Il n'imite jamais une capture.

## Scène 3D

React Three Fiber, dans un canvas unique placé entre les fonds et les textes.

| Situation | Comportement |
|---|---|
| Ordinateur | 3 200 points |
| Mobile | 1 300 points, démarrage au premier geste ou après 4 s. Les formes défilent avec leur étape |
| Images par seconde trop basses | Définition réduite, puis rendu pendant le défilement seulement |
| Hors des sections concernées | Rendu suspendu |
| Animations réduites | Formes fixes, sans transition |
| Pas de WebGL | Pas de scène, contenu complet |

## Mouvement

Titres révélés ligne par ligne, images dévoilées, léger décalage des captures mobiles, panneaux de projets qui se recouvrent. Chaque animation joue une seule fois. Tout est coupé si le système demande moins d'animations.

## Données

Tout le contenu vit dans `data/`. Un champ absent masque sa rubrique.
