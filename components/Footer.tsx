import Link from "next/link";
import { contact, emailHref, phoneHref } from "@/data/contact";
import { navigation, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bande tone-encre py-14">
      <div className="shell flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl font-medium tracking-[-0.03em]">{site.name}</p>
          <p className="mt-2 text-t-muted">© {new Date().getFullYear()}</p>
        </div>
        <nav aria-label="Pied de page" className="flex flex-wrap gap-x-7 gap-y-1">
          {navigation.map(({ id, label }) => (
            <Link key={id} href={`/#${id}`} className="inline-flex min-h-11 items-center hover:underline">
              {label}
            </Link>
          ))}
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:underline">
            LinkedIn
          </a>
          {emailHref && (
            <a href={emailHref} className="inline-flex min-h-11 items-center hover:underline">
              E-mail
            </a>
          )}
          {phoneHref && (
            <a href={phoneHref} className="inline-flex min-h-11 items-center hover:underline">
              Téléphone
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
