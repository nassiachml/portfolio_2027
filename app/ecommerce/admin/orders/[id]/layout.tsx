/** Les commandes sont créées dans le navigateur : une page unique les affiche avec /detail?id=… */
export const generateStaticParams = () => [{ id: "detail" }];

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
