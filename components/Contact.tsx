"use client";

import { chemin } from "@/lib/chemin";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { contact, emailHref, phoneHref } from "@/data/contact";
import { Reveal, Title } from "./portfolio/Reveal";

export default function Contact() {
  return (
    <section id="contact" className="bande tone-vin py-24 md:py-40">
      <div className="shell">
        <Title className="text-[clamp(2.9rem,9.2vw,9.5rem)] !leading-[0.94]" lines={[{ text: "Un stage" }, { text: "à pourvoir ?", echo: true, indent: true }]} />
        <Reveal className="mt-16 grid gap-x-10 gap-y-12 md:mt-24 md:grid-cols-12">
          <div className={emailHref ? "md:col-span-5" : "md:col-span-7 md:col-start-3"}>
            <p className="max-w-[34rem] text-xl leading-relaxed">
              Je cherche un stage ingénieur en informatique et développement logiciel, à partir de septembre 2027. Parlons de votre projet.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="bouton">
                M’écrire sur LinkedIn <ArrowUpRight size={18} aria-hidden />
                <span className="sr-only">(nouvel onglet)</span>
              </a>
              {emailHref && (
                <a href={emailHref} className="lien">
                  {contact.email}
                </a>
              )}
              {phoneHref && (
                <a href={phoneHref} className="lien">
                  {contact.phone}
                </a>
              )}
            </div>
            <p className="mt-9">
              <a href={chemin(contact.cv)} download className="lien">
                Télécharger mon CV (PDF)
              </a>
            </p>
            <p className="mt-6 text-t-muted">{contact.location}</p>
          </div>
          {/* Le formulaire a besoin d’une adresse : il apparaît dès qu’elle est renseignée dans data/contact.ts. */}
          {emailHref && (
            <div className="md:col-span-6 md:col-start-7">
              <ContactForm />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

const fields = [
  { name: "name", label: "Nom", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "E-mail", type: "email", autoComplete: "email", required: true },
  { name: "subject", label: "Sujet", type: "text", autoComplete: "off", required: false },
] as const;

/** Prépare un message dans la messagerie du visiteur : le site n’envoie rien lui-même. */
function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const update = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(values.subject || "Contact depuis le portfolio");
    const body = encodeURIComponent(`Bonjour Nassia,\n\n${values.message}\n\nCordialement,\n${values.name}\n${values.email}`);
    window.location.href = `${emailHref}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      {fields.map(({ name, label, required, ...input }) => (
        <div key={name}>
          <label htmlFor={name} className="mb-2 block">
            {label}
            {!required && <span className="text-t-muted"> (facultatif)</span>}
          </label>
          <input {...input} id={name} name={name} required={required} value={values[name]} onChange={update} className="champ" />
        </div>
      ))}
      <div>
        <label htmlFor="message" className="mb-2 block">
          Message
        </label>
        <textarea id="message" name="message" rows={5} required value={values.message} onChange={update} className="champ resize-y" />
      </div>
      <button type="submit" className="bouton">
        Préparer le message
      </button>
      <p className="text-base text-t-muted">Votre messagerie s’ouvrira avec le texte déjà rempli.</p>
    </form>
  );
}
