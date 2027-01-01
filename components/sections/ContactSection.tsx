import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/sections/ContactForm";
import CvButton from "@/components/ui/CvButton";
import Reveal from "@/components/ui/Reveal";
import Title from "@/components/ui/Title";
import { contact } from "@/data/site";
import { asset, assets } from "@/lib/assets";

export default function ContactSection() {
  const { available, path, sizeKb } = assets.cv;
  return (
    <section id="contact" data-tone="tone-bordeaux" className="tone-bordeaux">
      <div className="shell relative z-20 pb-28 pt-28 md:pb-40 md:pt-44">
        <div className="lg:min-h-[70svh]">
          <Title className="text-[clamp(3.2rem,11.5vw,12.5rem)] leading-[0.88] tracking-[-0.04em]" lines={[{ text: "Et maintenant ?" }]} />
          <Reveal className="mt-10 lg:mt-14 lg:pl-[41.66%]">
            <p className="max-w-xl font-display text-[clamp(1.6rem,2.8vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.03em]">
              Un stage en ingénierie informatique et développement logiciel, <span className="text-echo">à partir de septembre 2027.</span>
            </p>
          </Reveal>
        </div>

        <div id="cv" className="mt-20 grid scroll-mt-28 gap-8 border-t border-line pt-10 lg:mt-0 lg:grid-cols-12 lg:gap-10">
          <h3 className="text-3xl md:text-4xl lg:col-span-5">Mon CV, en une page</h3>
          <div className="lg:col-span-7">
            {available ? (
              <div className="flex flex-wrap items-center gap-3">
                <CvButton className="button button-primary" />
                <a href={asset(path)} target="_blank" rel="noopener noreferrer" className="button button-secondary [--shift-x:2px] [--shift-y:-2px]">
                  Ouvrir le PDF
                  <ArrowUpRight size={18} aria-hidden />
                </a>
                <p className="ml-1 text-muted">{sizeKb} Ko</p>
              </div>
            ) : (
              <>
                <p className="mb-6 max-w-md text-lg text-muted">Il est en cours de mise à jour. Écrivez-moi et je vous l&apos;envoie dès qu&apos;il est prêt.</p>
                <a href={`mailto:${contact.email}?subject=${encodeURIComponent("Demande de CV")}`} className="button button-primary">Demander mon CV par e-mail</a>
              </>
            )}
          </div>
        </div>

        <div className="mt-20 grid gap-14 border-t border-line pt-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h3 className="text-3xl md:text-4xl">Écrivez-moi</h3>
            <a href={`mailto:${contact.email}`} className="link mt-8 inline-block text-xl md:text-2xl">{contact.email}</a>
            <dl className="mt-10 space-y-5">
              <div>
                <dt className="text-muted">LinkedIn</dt>
                <dd><a className="link" href={contact.linkedin} target="_blank" rel="noopener noreferrer">nassia-chemlal</a></dd>
              </div>
              <div>
                <dt className="text-muted">Localisation</dt>
                <dd>{contact.location}</dd>
              </div>
            </dl>
          </div>
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
