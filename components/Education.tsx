import { education } from "@/data/profile";
import { Reveal, Title } from "./portfolio/Reveal";

const [current, ...past] = education;

export default function Education() {
  return (
    <section id="education" className="bande tone-blanc py-24 md:py-36">
      <div className="shell grid gap-x-10 gap-y-14 md:grid-cols-12">
        <div className="md:col-span-12">
          <Title lines={[{ text: "Formation" }]} />
        </div>
        <Reveal className="md:col-span-6">
          <div className="tone-foret rounded-[3px] p-7 md:p-11">
            <p className="text-t-muted">{current.period}</p>
            <h3 className="mt-16 text-[clamp(1.9rem,3.3vw,3.25rem)] md:mt-28">{current.degree}</h3>
            <p className="mt-5">
              {current.school}. {current.detail}.
            </p>
          </div>
        </Reveal>
        <ul className="md:col-span-5 md:col-start-8 md:self-end">
          {past.map(({ degree, school, period, detail }) => (
            <li key={degree} className="border-t border-t-line py-6">
              <h3 className="text-xl !leading-tight !tracking-[-0.015em] md:text-2xl">{degree}</h3>
              <p className="mt-2">
                {school}, {period}
              </p>
              <p className="text-t-muted">{detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
