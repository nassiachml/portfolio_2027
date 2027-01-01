"use client";

import { AnimatePresence, m, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CvButton from "@/components/ui/CvButton";
import { navigation, site } from "@/data/site";

export default function Header() {
  const onHome = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) {
      setActive("projets");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navigation.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [onHome]);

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
      const last = links?.[links.length - 1];
      if (event.shiftKey && document.activeElement === toggle) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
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

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`relative z-10 border-b transition-colors duration-300 ${
          scrolled || open ? "border-line/60 bg-ink/95" : "border-transparent"
        }`}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between">
          <Link
            href="/#accueil"
            onClick={() => setOpen(false)}
            aria-label={`${site.name}, accueil`}
            className="font-display text-xl font-bold tracking-tighter transition-colors hover:text-ice"
          >
            {site.initials}
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
            {navigation.map(({ id, label }) => (
              <Link
                key={id}
                href={`/#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`relative py-2 text-[0.9375rem] transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:bg-cyan after:transition-transform after:duration-300 ${
                  active === id ? "text-snow after:scale-x-100" : "text-mist after:scale-x-0 hover:text-snow"
                }`}
              >
                {label}
              </Link>
            ))}
            <CvButton className="button button-secondary !min-h-10 !px-4 !py-1.5 text-[0.9375rem]">CV</CvButton>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="relative -mr-3 h-12 w-12 lg:hidden"
          >
            <span className={`absolute left-3 right-3 top-[1.2rem] h-0.5 bg-snow transition-transform duration-300 ${open ? "translate-y-[0.25rem] rotate-45" : ""}`} />
            <span className={`absolute left-3 right-3 top-[1.7rem] h-0.5 bg-snow transition-transform duration-300 ${open ? "-translate-y-[0.25rem] -rotate-45" : ""}`} />
          </button>
        </div>
        <m.div aria-hidden className="absolute inset-x-0 -bottom-px h-px origin-left bg-cyan" style={{ scaleX: progress }} />
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            ref={menuRef}
            id="menu-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 overflow-y-auto bg-ink pt-[4.5rem] lg:hidden"
          >
            <nav aria-label="Navigation mobile" className="shell flex min-h-full flex-col justify-between gap-10 py-8">
              <ul>
                {navigation.map(({ id, label }, index) => (
                  <m.li key={id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * index }}>
                    <Link
                      href={`/#${id}`}
                      onClick={() => setOpen(false)}
                      className={`block py-2.5 font-display text-3xl font-semibold tracking-tight ${active === id ? "text-cyan" : "text-snow"}`}
                    >
                      {label}
                    </Link>
                  </m.li>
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
