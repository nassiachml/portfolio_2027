import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import { education } from "@/data/education";

export default function EducationSection() {
  const current = education.filter(({ status }) => status === "current");
  const [degree, ...earlier] = education.filter(({ status }) => status !== "current");
  return (
    <section id="formation" data-tone="tone-ivoire" className="tone-ivoire chapter">
      <div className="shell">
        <Title lines={[{ text: "Un diplôme obtenu," }, { text: "un autre en cours.", echo: true, indent: true }]} />

        <div className="mt-20 grid gap-16 md:mt-32 lg:grid-cols-12 lg:gap-x-10">
          {current.map(({ title, school, period, detail }) => (
            <Reveal key={title} className="lg:col-span-7">
              <article className="tone-bordeaux rounded-[3px] p-7 md:p-12 lg:min-h-[32rem] lg:-ml-14 lg:rounded-l-none lg:pl-14">
                <p className="flex items-center gap-3 font-medium">
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-kaki" />
                  En cours
                </p>
                <h3 className="mt-10 max-w-[14em] text-[clamp(1.9rem,3.7vw,3.75rem)] leading-[1.02] md:mt-24">{title}</h3>
                <div className="mt-8 grid gap-2 border-t border-line pt-5 sm:grid-cols-2">
                  <p>{school}</p>
                  <p className="text-muted sm:text-right">{detail}<br />{period}</p>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal className="lg:col-span-4 lg:col-start-9 lg:mt-48" delay={0.1}>
            <article>
              <p className="font-medium text-foret">Diplôme obtenu</p>
              <h3 className="mt-5 text-[clamp(1.75rem,2.6vw,2.6rem)] leading-[1.04]">{degree.title}</h3>
              <p className="mt-6">{degree.school}</p>
              <p className="text-muted">{degree.detail}<br />{degree.period}</p>
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-20 md:mt-28">
          <h3 className="text-xl tracking-[-0.02em] lg:pl-[calc(100%/12*4)]">Auparavant</h3>
          <ul className="mt-5 lg:pl-[calc(100%/12*4)]">
            {earlier.map(({ title, school, period, detail }) => (
              <li key={title} className="grid gap-x-10 gap-y-1 border-t border-line py-6 md:grid-cols-[1fr_1fr_auto]">
                <p className="max-w-[26rem] font-medium">{title}</p>
                <p className="text-muted">{school}<br />{detail}</p>
                <p className="whitespace-nowrap text-muted">{period}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
