import data from "@/public/restaurant-data.json";

/** Une page par fiche, générée à la publication. */
export const generateStaticParams = () => data.dishes.map(({ id }) => ({ id: String(id) }));

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
