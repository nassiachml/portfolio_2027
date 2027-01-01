import data from "@/public/fashion-data.json";

/** Une page par fiche, générée à la publication. */
export const generateStaticParams = () => data.products.map(({ id }) => ({ id: String(id) }));

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
