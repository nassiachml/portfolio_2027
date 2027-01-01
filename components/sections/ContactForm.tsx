"use client";

import { Send } from "lucide-react";
import { useRef, useState } from "react";
import { contact, site } from "@/data/site";

const fields = ["nom", "email", "sujet", "message"] as const;
type Field = (typeof fields)[number];
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "mail" | "error";

const empty: Values = { nom: "", email: "", sujet: "", message: "" };

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.nom.trim()) errors.nom = "Indiquez votre nom.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = "Indiquez une adresse e-mail valide, par exemple nom@entreprise.fr.";
  if (values.message.trim().length < 10) errors.message = "Écrivez votre message (10 caractères minimum).";
  return errors;
}

const messages: Partial<Record<Status, string>> = {
  sent: "Message envoyé. Merci, je vous réponds dès que possible.",
  mail: `Votre messagerie devrait s'ouvrir avec le message prêt. Il partira quand vous l'enverrez. Si rien ne s'ouvre, écrivez à ${contact.email}.`,
  error: `L'envoi n'a pas abouti et votre texte est conservé. Réessayez, ou écrivez à ${contact.email}.`,
};

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const online = Boolean(site.formspreeId);

  const update = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = fields.find((field) => found[field]);
    if (first) {
      setStatus("idle");
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const subject = values.sujet.trim() || "Contact depuis le portfolio";
    if (!online) {
      const body = `${values.message.trim()}\n\n${values.nom.trim()}\n${values.email.trim()}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mail");
      return;
    }

    setStatus("sending");
    const trap = new FormData(event.currentTarget).get("_gotcha");
    try {
      const response = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name: values.nom, email: values.email, _subject: subject, message: values.message, _gotcha: trap }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setValues(empty);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const control = (field: Field) => ({
    id: field,
    name: field,
    value: values[field],
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(field, event.target.value),
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-erreur` : undefined,
    className: `mt-1 w-full border-b bg-transparent py-3 text-lg text-fg transition-colors duration-300 focus:border-fg focus:outline-none focus:[box-shadow:0_1px_0_rgb(var(--fg))] ${
      errors[field] ? "border-fg" : "border-kaki hover:border-fg"
    }`,
  });
  const error = (field: Field) =>
    errors[field] && <p id={`${field}-erreur`} className="mt-2 font-medium"><span aria-hidden>↑ </span>{errors[field]}</p>;

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="nom">Nom</label>
          <input type="text" autoComplete="name" required {...control("nom")} />
          {error("nom")}
        </div>
        <div>
          <label htmlFor="email">E-mail</label>
          <input type="email" autoComplete="email" required {...control("email")} />
          {error("email")}
        </div>
      </div>
      <div>
        <label htmlFor="sujet">Sujet <span className="text-muted">(facultatif)</span></label>
        <input type="text" {...control("sujet")} />
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea rows={5} required {...control("message")} />
        {error("message")}
      </div>
      {/* Piège à robots, invisible pour les visiteurs. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button type="submit" disabled={status === "sending"} className="button button-primary [--shift-x:2px] [--shift-y:-2px] disabled:opacity-60">
        {status === "sending" ? "Envoi en cours…" : online ? "Envoyer le message" : "Ouvrir dans ma messagerie"}
        <Send size={17} aria-hidden />
      </button>
      <p role="status" className={`min-h-[1.65em] ${status === "error" ? "font-medium" : ""}`}>{messages[status]}</p>
    </form>
  );
}
