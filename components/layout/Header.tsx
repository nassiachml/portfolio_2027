"use client";

import { AnimatePresence, m } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CvButton from "@/components/ui/CvButton";
import { navigation, site } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  /** Ton de la section située sous l'en-tête. */
  const [tone, setTone] = useState("tone-ivoire");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // L'en-tête s'efface à la descente, revient à la remontée, et prend la couleur de la section.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      setAtTop(y < 16);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        last = y;
      }
      const below = document.elementsFromPoint(window.innerWidth / 2, 36).find((element) => element.closest("main, footer"));
      const section = below?.closest<HTMLElement>("main [data-tone], footer[data-tone]");
      if (section?.dataset.tone) setTone(section.dataset.tone);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!onHome) {
      setActive(pathname.startsWith("/projets/") ? "projets" : "");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navigation.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [onHome, pathname]);

  // Menu mobile : blocage du défilement, touche Échap, focus gardé entre le bouton et le menu.
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle?.focus();
      }
      if (event.key !== "Tab" || !toggle) return;
      const links = menuRef.current?.querySelectorAll<HTMLElement>("a");
      const final = links?.[links.length - 1];
      if (event.shiftKey && document.activeElement === toggle) {
        event.preventDefault();
        final?.focus();
      } else if (!event.shiftKey && document.activeElement === final) {
        event.preventDefault();
        toggle.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const shown = open || !hidden;
  return (
    <header
      onFocus={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-out ${shown ? "" : "-translate-y-full"}`}
    >
      <div
        className={`relative z-10 transition-colors duration-500 ${open ? "tone-bordeaux" : tone} ${atTop && !open ? "!bg-transparent" : ""}`}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between">
          <Link
            href="/#accueil"
            onClick={() => setOpen(false)}
            aria-label={`NC, ${site.name}, accueil`}
            className="font-display text-2xl font-semibold tracking-tighter"
          >
            {site.initials}
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navigation.map(({ id, label }) => (
              <Link
                key={id}
                href={`/#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`relative py-2 text-[0.9375rem] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-current after:transition-transform after:duration-500 after:ease-out ${
                  active === id ? "after:origin-left after:scale-x-100" : "after:origin-right after:scale-x-0 hover:after:origin-left hover:after:scale-x-100"
                }`}
              >
                {label}
              </Link>
            ))}
            <CvButton className="button button-secondary !min-h-10 !px-4 text-[0.9375rem]">CV</CvButton>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="-mr-2 flex h-12 items-center gap-3 px-2 lg:hidden"
          >
            <span aria-hidden>{open ? "Fermer" : "Menu"}</span>
            <span aria-hidden className="relative h-4 w-4">
              <span className="absolute left-0 top-[0.4375rem] h-0.5 w-4 bg-current" />
              <span className={`absolute left-0 top-[0.4375rem] h-0.5 w-4 bg-current transition-transform duration-500 ease-out ${open ? "" : "rotate-90"}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            ref={menuRef}
            id="menu-mobile"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className="tone-bordeaux fixed inset-x-0 top-0 h-dvh overflow-y-auto pt-[4.5rem] lg:hidden"
          >
            <nav aria-label="Navigation mobile" className="shell flex min-h-full flex-col justify-between gap-8 py-8">
              <ul>
                {navigation.map(({ id, label }, index) => (
                  <li key={id} className="line-mask">
                    <m.div initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.08 + 0.04 * index, ease: [0.19, 1, 0.22, 1] }}>
                      <Link
                        href={`/#${id}`}
                        onClick={() => setOpen(false)}
                        className={`block py-1.5 font-display text-[2.6rem] font-medium leading-[1.1] tracking-[-0.035em] ${active === id ? "text-echo" : ""}`}
                      >
                        {label}
                      </Link>
                    </m.div>
                  </li>
                ))}
              </ul>
              <CvButton className="button button-primary self-start" />
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
