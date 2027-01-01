import { ArrowDown, ArrowRight } from "lucide-react";
import NeuralSphere from "@/components/3d/NeuralSphere";
import CvButton from "@/components/ui/CvButton";
import Picture from "@/components/ui/Picture";
import { site } from "@/data/site";
import { assets } from "@/lib/assets";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

function Portrait() {
  const { portrait } = assets;
  if (!portrait) return null;
  const sizes = "(min-width: 1024px) 420px, 260px";
  const alt = `Portrait de ${site.name}`;
  return portrait.cutout ? (
    <Picture image={portrait} alt={alt} sizes={sizes} priority className="portrait-fade absolute inset-x-[10%] bottom-[7%] w-[80%]" />
  ) : (
    <Picture
      image={portrait}
      alt={alt}
      sizes={sizes}
      priority
      className="absolute inset-x-[23%] top-[17%] h-[66%] w-[54%] object-cover [border-radius:50%_50%_22%_5%/42%_42%_18%_4%]"
    />
  );
}

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden lg:min-h-[46rem] lg:[height:min(100svh,62rem)]">
      <div className="shell grid h-full items-center pb-16 pt-[4.5rem] lg:grid-cols-12 lg:pb-10">
        <div className="relative mx-auto aspect-square w-[min(76vw,20rem)] sm:w-[26rem] lg:order-2 lg:col-span-5 lg:mx-0 lg:w-full lg:scale-[1.12]">
          <div aria-hidden className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.2),transparent_68%)]" />
          <NeuralSphere className="absolute -inset-[9%]" />
          <div className="rise absolute inset-0" style={delay(150)}>
            <Portrait />
          </div>
        </div>

        <div className="relative -mt-6 lg:order-1 lg:col-span-7 lg:mt-0 lg:pr-6">
          <h1>
            <span className="block text-xl font-medium tracking-tight text-ice sm:text-2xl">{site.name}</span>
            <span lang="en" className="mt-4 block text-[clamp(2.1rem,10.2vw,3.5rem)] lg:text-[clamp(3.5rem,6.1vw,5.75rem)] leading-[0.98] tracking-[-0.045em] lg:mt-6">
              {site.signature}
            </span>
          </h1>
          <p className="rise mt-5 max-w-xl leading-relaxed text-mist sm:text-lg lg:mt-8" style={delay(120)}>
            {site.intro}
          </p>
          <p className="rise mt-5 flex items-center gap-3 font-medium lg:mt-6 text-snow" style={delay(200)}>
            <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-cyan shadow-[0_0_0_4px_rgba(34,211,238,0.18)]" />
            {site.availability}
          </p>
          <div className="rise mt-6 flex flex-wrap items-center gap-3 lg:mt-8" style={delay(280)}>
            <a href="#projets" className="button button-primary [--shift-x:3px]">
              Découvrir mes projets
              <ArrowRight size={18} aria-hidden />
            </a>
            <CvButton />
            <a href="#contact" className="button !px-3 text-snow hover:text-ice">
              Me contacter
            </a>
          </div>
        </div>
      </div>

      <a
        href="#a-propos"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-sm text-mist transition-colors hover:text-ice lg:[@media(min-height:800px)]:flex"
      >
        <span className="sr-only">Aller à la section suivante</span>
        <span aria-hidden className="scroll-cue h-10 w-px bg-cyan" />
        <ArrowDown size={16} aria-hidden />
      </a>
    </section>
  );
}
