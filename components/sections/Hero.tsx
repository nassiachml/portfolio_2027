import { ArrowRight } from "lucide-react";
import CvButton from "@/components/ui/CvButton";
import Picture from "@/components/ui/Picture";
import { site } from "@/data/site";
import { assets } from "@/lib/assets";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

/** Les lignes du titre se décalent comme un escalier. */
const steps = ["", "pl-[0.95em] lg:pl-[1.15em]", "pl-[0.32em]"];

export default function Hero() {
  return (
    <section id="accueil" data-tone="tone-ivoire" className="tone-ivoire overflow-hidden">
      <div className="shell relative z-20 flex min-h-svh flex-col pb-10 pt-[5.75rem] lg:pb-[5svh]">
        <div className="fade-in flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1" style={delay(500)}>
          <p className="font-display text-2xl font-medium tracking-[-0.03em] text-title md:text-3xl">{site.name}</p>
          <p className="hidden font-medium text-foret md:block">{site.availability}</p>
        </div>

        <h1 className="my-auto py-7 lg:py-[2.5svh] text-[15.4vw] lg:text-[clamp(5rem,min(11.8vw,27svh-86px),13rem)] leading-[0.86] tracking-[-0.04em]">
          <span className="sr-only">{site.name}. </span>
          <span lang="en">
            {site.signatureLines.map((line, index) => (
              <span key={line} className={`line-mask ${steps[index]}`}>
                <span className="line-rise" style={delay(90 * index)}>{line} </span>
              </span>
            ))}
          </span>
        </h1>

        <div className="grid items-end gap-8 sm:grid-cols-[1fr_auto] lg:grid-cols-12">
          <div className="fade-in order-2 sm:order-1 lg:col-span-6" style={delay(650)}>
            <p className="max-w-[34rem] text-xl leading-snug md:text-2xl md:leading-snug">{site.role}</p>
            <p className="mt-3 max-w-[30rem] text-muted">{site.pitch}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projets" className="button button-primary [--shift-x:4px]">
                Découvrir mes projets
                <ArrowRight size={18} aria-hidden />
              </a>
              <CvButton />
            </div>
          </div>
          {assets.portrait && (
            <div className="order-1 flex items-end gap-5 sm:order-2 lg:col-span-3 lg:col-start-10 lg:justify-end">
              <div className="unveil w-[7.5rem] shrink-0 overflow-hidden rounded-[3px] md:w-[12.5rem] lg:w-[min(12.5rem,24svh)]" style={delay(450)}>
                <Picture image={assets.portrait} alt={`Portrait de ${site.name}`} sizes="(min-width: 768px) 200px, 120px" priority className="aspect-[4/5] w-full object-cover object-[50%_30%]" />
              </div>
              <p className="fade-in max-w-[9rem] font-medium leading-snug text-foret md:hidden" style={delay(700)}>{site.availability}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
