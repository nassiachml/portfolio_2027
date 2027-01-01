# Portfolio de Nassia Chemlal

Portfolio de Nassia Chemlal, étudiante ingénieure en Informatique et Systèmes d'Information à l'UTT.
Next.js 14, React 18, TypeScript et Tailwind CSS.

Les applications URBAN EDGE, SAKURA, FitTrack et Flowly sont des démonstrations : données, comptes, commandes et paiements sont simulés dans le navigateur.

## Commandes

```bash
npm ci
npm run dev    # http://localhost:3001
npm run build
npm start
```

## Modifier le contenu

- `data/contact.ts` : coordonnées et CV
- `data/projects.ts` : les 38 projets
- `data/case-studies.ts` : études de cas
- `data/project-notes.ts` : détails des créations

## Publication

Chaque envoi sur la branche `main` de `portfolio_2027` publie le site sur GitHub Pages (`.github/workflows/deploy.yml`).
`STATIC_EXPORT=1 npm run build` produit la même version dans `out/`.
