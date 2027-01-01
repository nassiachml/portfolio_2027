import { ArrowUpRight } from "lucide-react";
import CvButton from "@/components/ui/CvButton";
import HeadingReveal from "@/components/ui/HeadingReveal";
import Reveal from "@/components/ui/Reveal";
import { contact } from "@/data/site";
import { asset, assets } from "@/lib/assets";

export default function CvSection() {
  const { available, path, sizeKb } = assets.cv;
  return (
    <section id="cv" className="section bg-deep">
      <div className="shell grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <HeadingReveal>Mon parcours en une page</HeadingReveal>
          <p className="mt-6 max-w-lg text-lg text-mist">
            {available
              ? "Formation, expériences et compétences, à garder ou à transmettre à votre équipe."
              : "Mon CV est en cours de mise à jour. Écrivez-moi et je vous l'envoie dès qu'il est prêt."}
          </p>
        </div>
        <Reveal className="lg:col-span-5 lg:justify-self-end">
          {available ? (
            <>
              <div className="flex flex-wrap gap-3">
                <CvButton className="button button-primary" />
                <a href={asset(path)} target="_blank" rel="noopener noreferrer" className="button button-secondary [--shift-x:2px] [--shift-y:-2px]">
                  Ouvrir le PDF
                  <ArrowUpRight size={18} aria-hidden />
                </a>
              </div>
              <p className="mt-4 text-sm text-mist">PDF, {sizeKb} Ko</p>
            </>
          ) : (
            <a href={`mailto:${contact.email}?subject=${encodeURIComponent("Demande de CV")}`} className="button button-primary">
              Demander mon CV par e-mail
            </a>
          )}
        </Reveal>
      </div>
    </section>
  );
}
