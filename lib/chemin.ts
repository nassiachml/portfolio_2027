/** Préfixe de publication : "/portfolio_2027" sur GitHub Pages, vide en local. */
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Chemin d'un fichier de public/ ou d'une page, hors <Link> et router qui ajoutent déjà le préfixe. */
export const chemin = (path: string) => (path.startsWith("/") ? `${base}${path}` : path);

/** Retire la barre finale ajoutée par l'export statique, pour comparer les adresses. */
export const sansBarre = (path: string | null) => (path || "/").replace(/(.)\/$/, "$1");
