import PracticeMap from "@/components/sections/PracticeMap";
import HeadingReveal from "@/components/ui/HeadingReveal";
import Picture from "@/components/ui/Picture";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/data/projects";
import { about } from "@/data/site";
import { assets } from "@/lib/assets";

export default function About() {
  return (
    <section id="a-propos" className="section">
      <div className="shell">
        <HeadingReveal>À propos</HeadingReveal>

        <Reveal className="mt-12 md:mt-16">
          <p className="max-w-5xl font-display text-[clamp(1.5rem,3.1vw,2.75rem)] font-medium leading-[1.25] tracking-[-0.025em]">{about.lead}</p>
        </Reveal>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-16">
          {assets.about && (
            <Reveal className="lg:col-span-7 lg:-ml-12 xl:-ml-24">
              <figure>
                <Picture
                  image={assets.about}
                  alt={about.photo.alt}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="aspect-[3/2] w-full rounded-lg object-cover lg:rounded-l-none"
                />
                <figcaption className="mt-3 text-sm text-mist lg:pl-12 xl:pl-24">{about.photo.credit}</figcaption>
              </figure>
            </Reveal>
          )}
          <Reveal className="space-y-6 text-lg text-mist lg:col-span-5 lg:self-center">
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </Reveal>
        </div>

        <Reveal className="mt-20 md:mt-28">
          <h3 className="text-2xl md:text-3xl">Des langues au code, du code à l&apos;ingénierie</h3>
          <ol className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-0">
            {about.path.map(({ year, label, detail }, index) => {
              const last = index === about.path.length - 1;
              return (
                <li key={year} className={`border-t pt-5 sm:pr-8 ${last ? "border-cyan" : "border-line"}`}>
                  <p className={`font-display text-4xl font-semibold tracking-tighter md:text-5xl ${last ? "text-cyan" : "text-snow"}`}>{year}</p>
                  <p className="mt-3 text-lg font-medium">{label}</p>
                  <p className="text-mist">{detail}</p>
                </li>
              );
            })}
          </ol>
        </Reveal>

        <PracticeMap projects={projects.map(({ slug, title, disciplines }) => ({ slug, title, disciplines }))} />
      </div>
    </section>
  );
}
