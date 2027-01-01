import Title from "@/components/ui/Title";
import Reveal from "@/components/ui/Reveal";
import { journey } from "@/data/site";

/**
 * Le parcours, en une seule phrase étalée sur trois écrans.
 * La scène (components/scene) se transforme à chaque étape marquée data-step.
 */
export default function Journey() {
  return (
    <section id="a-propos" data-tone="tone-bordeaux" className="tone-bordeaux">
      <h2 className="sr-only">Mon parcours</h2>
      {journey.map(({ year, title, caption, paragraphs }, index) => (
        <div key={year} data-step className={index === journey.length - 1 ? "min-h-svh lg:h-[135svh]" : "min-h-svh lg:h-[150svh]"}>
          <div className="shell relative z-20 flex min-h-svh flex-col justify-end pb-16 pt-[46svh] lg:sticky lg:top-0 lg:justify-center lg:py-28">
            <div className="lg:w-[56%] xl:w-1/2">
              <p className="mb-5 font-display text-2xl font-medium tracking-[-0.02em] text-echo md:text-3xl">
                {year}
                <span className="ml-4 font-sans text-base tracking-normal text-muted">{caption}</span>
              </p>
              <Title as="h3" className="text-[clamp(3rem,8.4vw,8.75rem)] leading-[0.9] tracking-[-0.04em]" lines={title} />
              <Reveal className="mt-8 max-w-[31rem] space-y-4 text-lg leading-relaxed text-muted" delay={0.15}>
                {paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
