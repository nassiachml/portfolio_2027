import Link from "next/link";
import { skills } from "@/data/profile";
import { Title } from "./portfolio/Reveal";

export default function Skills() {
  return (
    <section id="skills" className="bande tone-ivoire py-24 md:py-36">
      <div className="shell">
        <Title lines={[{ text: "Compétences" }]} />
        <dl className="mt-14 border-b border-t-line md:mt-20">
          {skills.map(({ title, items }) => (
            <div key={title} className="grid gap-x-10 gap-y-1 border-t border-t-line py-5 md:grid-cols-12 md:items-baseline">
              <dt className="text-t-muted md:col-span-3">{title}</dt>
              <dd className="font-display text-[clamp(1.3rem,2.3vw,2.1rem)] font-medium leading-snug tracking-[-0.02em] text-t-title md:col-span-9">{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10">
          <Link href="/dashboard" className="lien">
            Voir mes compétences de BUT MMI, projet par projet
          </Link>
        </p>
      </div>
    </section>
  );
}
