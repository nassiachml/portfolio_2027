"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/data/site";

export default function Navigation() {
  const onHome = usePathname() === "/";
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // L’en-tête s’efface à la descente et revient à la remontée.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 200);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navigation.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [onHome]);

  // Menu mobile : défilement bloqué, Échap pour fermer, focus gardé dans le menu.
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    document.documentElement.style.overflow = "hidden";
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
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header
      onFocus={() => setHidden(false)}
      className={`sticky top-0 z-50 transition-transform duration-700 ease-lent ${hidden && !open ? "-translate-y-full" : ""}`}
    >
      <div className={`relative z-10 ${open ? "tone-vin" : "tone-ivoire"}`}>
        <div className="shell flex h-[4.5rem] items-center justify-between">
          <Link href="/#hero" onClick={() => setOpen(false)} className="font-display text-xl font-semibold tracking-[-0.03em]">
            {site.name}
          </Link>

          <nav aria-label="Navigation principale" className="hidden gap-7 lg:flex xl:gap-9">
            {navigation.map(({ id, label }) => (
              <Link
                key={id}
                href={`/#${id}`}
                aria-current={onHome && active === id ? "true" : undefined}
                className={`relative py-2 text-[0.9375rem] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-current after:transition-transform after:duration-500 after:ease-lent ${
                  onHome && active === id ? "after:origin-left after:scale-x-100" : "after:origin-right after:scale-x-0 hover:after:origin-left hover:after:scale-x-100"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="-mr-2 flex h-12 items-center px-2 lg:hidden"
          >
            <span aria-hidden>{open ? "Fermer" : "Menu"}</span>
          </button>
        </div>
      </div>

      <div
        ref={menuRef}
        id="menu-mobile"
        className={`tone-vin fixed inset-x-0 top-0 h-dvh overflow-y-auto pt-[4.5rem] transition-[clip-path,visibility] duration-500 ease-lent lg:hidden ${
          open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav aria-label="Navigation mobile" className="shell py-8">
          <ul>
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block py-2 font-display text-[clamp(2rem,9.5vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em] ${onHome && active === id ? "text-t-echo" : ""}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
