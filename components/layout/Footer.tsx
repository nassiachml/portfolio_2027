import { contact, site } from "@/data/site";

export default function Footer() {
  return (
    <footer data-tone="tone-noir" className="tone-noir">
      <div className="shell grid gap-10 py-14 md:grid-cols-12 md:items-end">
        <p lang="en" className="font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] md:col-span-6 md:text-4xl">
          From ideas to <span className="text-echo">intelligent digital solutions.</span>
        </p>
        <ul className="flex gap-8 md:col-span-3">
          <li><a className="link" href={`mailto:${contact.email}`}>E-mail</a></li>
          <li><a className="link" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        </ul>
        <p className="text-muted md:col-span-3 md:text-right">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
