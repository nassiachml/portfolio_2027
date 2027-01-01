import type { Metadata } from "next";
import Link from "next/link";
import Shell from "@/components/portfolio/Shell";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <Shell>
      <section data-forme="orbits" className="shell py-24 md:py-40">
        <h1 className="text-[clamp(2.9rem,9.5vw,9.5rem)] !leading-[0.92] !tracking-[-0.045em]">Page introuvable</h1>
        <p className="mt-8 text-lg">Le lien est peut-être ancien ou mal recopié.</p>
        <Link href="/#portfolio" className="bouton mt-8">
          Voir les projets
        </Link>
      </section>
    </Shell>
  );
}
