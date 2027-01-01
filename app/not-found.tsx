import type { Metadata } from "next";
import Link from "next/link";
import Title from "@/components/ui/Title";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <section data-tone="tone-bordeaux" className="tone-bordeaux flex min-h-svh items-end">
      <div className="shell pb-20 pt-32">
        <h1 className="sr-only">Page introuvable</h1>
        <Title className="text-[clamp(3rem,10vw,11rem)] leading-[0.9] tracking-[-0.04em]" lines={[{ text: "Cette page" }, { text: "n'existe pas.", echo: true, indent: true }]} />
        <p className="mt-10 max-w-md text-xl text-muted">Erreur 404. Le lien est peut-être ancien ou mal recopié.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="button button-primary">Retour à l&apos;accueil</Link>
          <Link href="/#projets" className="button button-secondary">Voir les projets</Link>
        </div>
      </div>
    </section>
  );
}
