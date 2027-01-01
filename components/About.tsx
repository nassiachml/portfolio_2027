import { interests } from "@/data/profile";
import { Reveal, Title } from "./portfolio/Reveal";

export default function About() {
  return (
    <section id="about" className="bande tone-vin py-24 md:py-40">
      <div className="shell">
        <Title
          className="text-[clamp(2.9rem,9.2vw,9.5rem)] !leading-[0.94]"
          lines={[{ text: "Des langues" }, { text: "au web,", indent: true }, { text: "puis à l’ingénierie", echo: true }]}
        />
        <Reveal className="mt-16 grid gap-x-10 gap-y-8 text-lg md:mt-24 md:grid-cols-12">
          <p className="md:col-span-5 md:col-start-3">
            Après une première année consacrée aux langues, j’ai appris à concevoir des sites et des interfaces pendant mon BUT MMI à Troyes. J’y ai touché au développement, au
            design, à la communication et à la captation vidéo.
          </p>
          <div className="space-y-5 md:col-span-4 md:col-start-9">
            <p>
              Diplômée en 2026, je poursuis en cycle ingénieur à l’UTT, en Informatique et Systèmes d’Information. Je m’intéresse surtout à l’ingénierie logicielle et à
              l’architecture des applications.
            </p>
            <p className="text-t-muted">En dehors des cours : {interests.join(", ")}.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
