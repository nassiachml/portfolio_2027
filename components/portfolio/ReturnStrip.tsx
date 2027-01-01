"use client";

import { sansBarre } from "@/lib/chemin";
import Link from "next/link";
import { usePathname } from "next/navigation";

const simulated = ["/ecommerce", "/restaurant", "/fitness", "/landing-flowly", "/demo"];

/** Bandeau de retour au portfolio, posé au-dessus des démonstrations sans modifier leur code. */
export default function ReturnStrip() {
  const pathname = sansBarre(usePathname());
  if (pathname === "/" || pathname.startsWith("/projets/")) return null;
  const isSimulated = simulated.some((root) => pathname === root || pathname.startsWith(`${root}/`));
  return (
    <div className="tone-vin font-text text-[0.9375rem]">
      <div className="mx-auto flex min-h-11 max-w-[96rem] flex-wrap items-center justify-between gap-x-6 px-4 py-1 sm:px-8">
        <Link href="/#portfolio" className="inline-flex min-h-9 items-center underline decoration-kaki underline-offset-4 hover:decoration-current">
          Portfolio de Nassia Chemlal
        </Link>
        {isSimulated && <p>Démonstration : données et paiements simulés</p>}
      </div>
    </div>
  );
}
