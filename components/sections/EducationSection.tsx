import { Check } from "lucide-react";
import HeadingReveal from "@/components/ui/HeadingReveal";
import Reveal from "@/components/ui/Reveal";
import TimelineProgress from "@/components/sections/TimelineProgress";
import { education, type Education } from "@/data/education";

const statusLabel: Record<Education["status"], string | null> = { current: "En cours", graduated: "Diplôme obtenu", past: null };

function Marker({ status }: { status: Education["status"] }) {
  if (status === "current")
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-cyan bg-ink">
        <span className="h-2.5 w-2.5 rounded-full bg-cyan" />
      </span>
    );
  if (status === "graduated")
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-abyss text-ice">
        <Check size={15} strokeWidth={3} />
      </span>
    );
  return <span className="mx-2 mt-2 block h-3 w-3 rounded-full bg-line" />;
}

export default function EducationSection() {
  return (
    <section id="formation" className="section bg-deep">
      <div className="shell">
        <HeadingReveal>Formation</HeadingReveal>
        <div className="relative mt-14 md:mt-20">
          <TimelineProgress />
          <ol className="space-y-16 md:space-y-20">
            {education.map(({ title, school, period, detail, status }) => {
              const current = status === "current";
              const label = statusLabel[status];
              return (
                <li key={title} className="relative pl-12 md:pl-20">
                  <div aria-hidden className="absolute left-0 top-1 bg-deep py-1">
                    <Marker status={status} />
                  </div>
                  <Reveal className="grid gap-3 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-3">
                      <p className="text-lg text-snow">{period}</p>
                      {label && <p className={current ? "font-medium text-cyan" : "text-mist"}>{label}</p>}
                    </div>
                    <div className="lg:col-span-9">
                      <h3 className={current ? "max-w-3xl text-[clamp(1.75rem,3.6vw,3.25rem)]" : "max-w-2xl text-xl leading-snug md:text-2xl"}>{title}</h3>
                      <p className={`mt-3 ${current ? "text-xl" : ""}`}>{school}</p>
                      {detail && <p className="mt-1 text-mist">{detail}</p>}
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
