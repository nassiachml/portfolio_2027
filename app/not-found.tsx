import type { Metadata } from "next";
import Link from "next/link";
import NeuralSphere from "@/components/3d/NeuralSphere";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[90svh] items-center overflow-hidden">
      <NeuralSphere className="absolute -right-[20%] top-1/2 aspect-square w-[min(90vw,44rem)] -translate-y-1/2 opacity-60 lg:right-0" />
      <div className="shell relative">
        <h1 className="max-w-2xl text-[clamp(2.5rem,7vw,5.5rem)]">Cette page n&apos;existe pas</h1>
        <p className="mt-6 max-w-md text-lg text-mist">Erreur 404. Le lien est peut-être ancien ou mal recopié.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="button button-primary">Retour à l&apos;accueil</Link>
          <Link href="/#projets" className="button button-secondary">Voir les projets</Link>
        </div>
      </div>
    </section>
  );
}
