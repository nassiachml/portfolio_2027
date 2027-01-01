import ContactForm from "@/components/sections/ContactForm";
import HeadingReveal from "@/components/ui/HeadingReveal";
import Reveal from "@/components/ui/Reveal";
import { contact } from "@/data/site";

export default function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <HeadingReveal>Travaillons ensemble</HeadingReveal>
          <p className="mt-6 max-w-md text-lg text-mist">
            Je recherche un stage en ingénierie informatique et développement logiciel, à partir de septembre 2027.
          </p>
          <Reveal className="mt-12">
            <a href={`mailto:${contact.email}`} className="link break-words font-display text-[clamp(1.2rem,2.3vw,1.875rem)] font-medium tracking-tight">
              {contact.email}
            </a>
            <dl className="mt-12 grid gap-7 sm:grid-cols-2">
              <div>
                <dt className="text-mist">Téléphone</dt>
                <dd className="mt-1"><a className="link" href={contact.phone.href}>{contact.phone.label}</a></dd>
              </div>
              <div>
                <dt className="text-mist">LinkedIn</dt>
                <dd className="mt-1">
                  <a className="link" href={contact.linkedin} target="_blank" rel="noopener noreferrer">nassia-chemlal</a>
                </dd>
              </div>
              <div>
                <dt className="text-mist">Localisation</dt>
                <dd className="mt-1">{contact.location}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-6" delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
