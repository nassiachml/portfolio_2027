# Audit du portfolio avant refonte

Audit réalisé le 1er janvier 2027 sur la version d'origine (conservée dans le premier commit git).

## Verdict

**Le site d'origine ne se compile pas** : `npm run build` échoue. Deux causes, vérifiées :

| Fichier | Problème |
|---|---|
| `components/Experience.tsx` | Fichier vide, donc pas un module. `app/page.tsx` l'importe : erreur TypeScript bloquante. |
| `components/Skills.tsx` | Importe l'icône `Tools`, absente de `lucide-react`. Aurait fait planter la page à l'affichage. |

## Architecture d'origine

- Next.js 14 (App Router), TypeScript strict, Tailwind 3, Framer Motion, React Intersection Observer.
- Une seule page, 9 composants, tous rendus côté client.
- Contenus écrits directement dans les composants. Coordonnées répétées dans trois fichiers.
- `app/page.tsx` renvoyait `null` avant le montage React : HTML livré vide, donc invisible pour les moteurs de recherche et les aperçus LinkedIn.

## Contenus obsolètes ou incohérents

| Sujet | Constat | Traitement |
|---|---|---|
| Situation | « 3e année de BUT », « stage de 14 semaines en avril 2026 » | Remplacé : cycle ingénieur ISI, stage à partir de septembre 2027 |
| Téléphone | Le lien composait un numéro incomplet | Retiré du site : le numéro figure seulement dans le CV |
| Formation | L'entrée UTT manquait | Ajoutée, dates issues du CV |
| Expériences | Aucune donnée dans le code | Reconstruites depuis le CV (PDF présent à la racine) |
| Catégorie « audiovisuel » | Filtre ne contenant aucun projet | Fusionnée avec « WebTV » |

## Liens vérifiés

| Adresse | État au 1er janvier 2027 |
|---|---|
| aschartreux.fr | En ligne, redirige vers aschartreux.com |
| 3c-chartreux.fr | En ligne |
| boxnfit.fr (cité dans le CV) | En ligne |
| maktodesign.com | **Le domaine n'existe plus** |
| nassia-chemlal.fr (cité dans le CV) | **Erreur 502** |
| diginasss.fr (cité dans l'ancien site) | **En maintenance** |

## Images

`public/` ne contenait aucune image, alors que huit chemins `/projects/*.jpg` étaient déclarés. Ils n'étaient jamais affichés : un dégradé les remplaçait. Deux fichiers utiles se trouvaient à la racine : le CV et une photo de profil.

## Accessibilité et SEO

- Cartes de projet cliquables mais inaccessibles au clavier (`div` avec `onClick`).
- Fenêtre de détail sans rôle, sans fermeture au clavier, sans gestion du focus.
- Aucune prise en compte de `prefers-reduced-motion`.
- Ni Open Graph, ni sitemap, ni robots, ni favicon, ni page 404.

## Compatibilité GitHub Pages

- Pas d'export statique configuré, et optimisation d'images par serveur, incompatible.
- Aucune gestion du sous-chemin `/nom-du-depot/`.
- Aucune route serveur ni API : la conversion en site statique est possible sans perte.

## Dépendances

- Next 14.2.33 passe en 14.2.35, dernier correctif de la branche 14.
- `react-intersection-observer` retiré : Framer Motion et l'API native couvrent le besoin.
- `npm audit` signale encore des alertes sur Next 14, corrigées seulement en version 16. L'export statique n'exécute aucun serveur Next en production, ce qui écarte les failles côté serveur. Une migration reste souhaitable à terme.
