# Rapport final

Tests réalisés le 1er janvier 2027 sur le build de production, servi sous un sous-chemin comme sur GitHub Pages.

## Résultats

| Contrôle | Résultat |
|---|---|
| TypeScript, ESLint et build | Réussi |
| Liens internes et fichiers | 409 vérifiés sur 12 pages, aucun cassé |
| Débordement horizontal de 360 à 1920 px (8 largeurs) | Aucun |
| Téléchargement du CV | Fichier reçu, nom et taille corrects |
| Filtres, menu mobile, clavier, retour de focus | Réussi |
| Panneaux de projets au clavier | Le projet ciblé revient toujours à l'écran |
| Formulaire : validation et ouverture de la messagerie | Réussi |
| Formulaire : succès et échec Formspree | Réussi avec des réponses simulées, pas encore avec un vrai compte |
| Scène 3D | Fonctionne. Formes fixes si les animations sont réduites, contenu complet sans WebGL |
| Anciennes couleurs (cyan, rose) | Aucune dans le code ni dans le CSS construit. Les captures des sites gardent leurs vraies couleurs |
| Repli sans CV | Réussi |
| Page 404 | Réussi |

### Lighthouse

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| Accueil, ordinateur | 100 | 100 | 100 | 100 |
| Accueil, mobile (3 mesures) | 87, 90, 90 | 100 | 100 | 100 |
| Page projet, mobile | 90 | 100 | 100 | 100 |

Aucun test n'a été fait sur un téléphone physique ni sous Safari ou Firefox.

## Déploiement

Site en ligne : https://nassiachml.github.io/portfolio_2027/

Chaque envoi sur la branche `main` republie le site avec GitHub Actions.

## À vérifier

1. **Sites AS Chartreux et Centre Culturel.** Les données indiquent WordPress, mais les sites en ligne n'en montrent plus aucune trace (AS Chartreux charge une application JavaScript). S'ils ont été refaits par quelqu'un d'autre, remplacez les captures par celles de votre version.
2. **Makto Design.** Le domaine maktodesign.com n'existe plus. Le projet est conservé, sans lien. L'adresse figure encore dans le CV.
3. **Site personnel.** nassia-chemlal.fr, cité dans le CV, renvoie une erreur 502. diginasss.fr est en maintenance. Aucun des deux n'est affiché.
4. **CV.** Il annonce « Développeuse fullstack junior » et un stage en développement web, sans la date de septembre 2027. Il nomme aussi la formation « Ingénierie des systèmes d'information », alors que le site écrit « Informatique et Systèmes d'Information ».
5. **WebTV.** Le CV indique « 2023 - Auj. ». À confirmer, puisque le BUT est terminé.
6. **LinkedIn.** Le site bloque les vérifications automatiques : testez le lien à la main.

## Contenus à compléter

Ces rubriques sont masquées sur le site tant qu'elles sont vides, dans `data/projects.ts`.

| Projet | Manque |
|---|---|
| Tous | Problématique, lien GitHub |
| Tous sauf BoxnFit | Résultat |
| Makto Design, affiches, réseaux sociaux, trois captations | Images réelles |
| Centre Culturel, affiches, réseaux sociaux, trois captations | Objectifs |
| Réseaux sociaux, trois captations | Contexte |

BoxnFit ne figurait pas dans l'ancien portfolio. Ce projet a été ajouté à partir du CV.
