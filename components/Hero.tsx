import { chemin } from "@/lib/chemin";
import Image from "next/image";
import { contact, emailHref, phoneHref } from "@/data/contact";

const delay = (ms: number) => ({ "--delai": `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
  return (
    <section id="hero" className="shell pb-20 pt-8 md:pb-28 lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:flex-col lg:justify-between lg:pb-14 lg:pt-10">
      {/* Le portrait se loge dans le blanc laissé par le prénom. */}
      <div className="relative pt-[13vw] sm:pt-[10vw] lg:pt-0">
        <h1 className="!leading-[0.86] !tracking-[-0.055em]" style={{ fontSize: "clamp(4.4rem, 18.2vw, 18.5rem)" }}>
          <span className="ligne">
            <span>Nassia</span>{" "}
          </span>
          <span className="ligne text-right text-t-echo lg:pr-[0.12em]">
            <span style={delay(110)}>Chemlal</span>
          </span>
        </h1>
        <div className="devoile absolute right-0 top-0 w-[22vw] max-w-[12.5rem] sm:w-[20vw] lg:right-[6vw] lg:top-2 lg:w-[11vw]" style={delay(450)}>
          <Image unoptimized src={chemin("/photos/portrait.webp")} alt="Portrait de Nassia Chemlal" width={720} height={720} sizes="(min-width: 1024px) 200px, 22vw" priority className="aspect-[4/5] w-full rounded-[3px] object-cover" />
        </div>
      </div>

      <div className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-12 lg:mt-10 lg:items-end">
        <p className="font-display text-[clamp(1.6rem,2.7vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.025em] text-t-title md:col-span-7">
          Étudiante ingénieure en informatique à l’UTT, je conçois et développe des applications web, de l’idée à la mise en ligne.
        </p>
        <div className="md:col-span-5 lg:col-span-4 lg:col-start-9">
          <p className="text-lg">Je cherche un stage ingénieur en développement logiciel à partir de septembre 2027.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#portfolio" className="bouton">
              Voir les projets
            </a>
            <a href="#contact" className="bouton bouton-filet">
              Me contacter
            </a>
          </div>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-t-muted">
            <span>{contact.location}</span>
            <a href={chemin(contact.cv)} download className="lien">
              Télécharger mon CV
            </a>
            {emailHref && (
              <a href={emailHref} className="lien">
                {contact.email}
              </a>
            )}
            {phoneHref && (
              <a href={phoneHref} className="lien">
                {contact.phone}
              </a>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
