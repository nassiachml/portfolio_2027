import { contact, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line/60">
      <div className="shell flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p lang="en" className="max-w-md font-display text-xl font-semibold tracking-tight">
            {site.secondarySignature}
          </p>
          <p className="mt-3 text-sm text-mist">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          <li>
            <a className="link" href={`mailto:${contact.email}`}>E-mail</a>
          </li>
          <li>
            <a className="link" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
