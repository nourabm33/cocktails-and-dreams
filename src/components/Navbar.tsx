"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

export default function Navbar() {
  const { t, locale, toggleLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#cocktails", label: t.nav.cocktails },
    { href: "#experience", label: t.nav.experience },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D]/80 backdrop-blur-md border-b border-white/5">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="font-serif text-xl tracking-wider text-gold"
        >
          C&D
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm tracking-widest uppercase text-white/70 transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={toggleLocale}
            className="ml-4 rounded-full border border-gold/40 px-3 py-1 text-xs tracking-wider text-gold transition-all hover:bg-gold/10"
          >
            {locale === "en" ? "IT" : "EN"}
          </button>
        </div>

        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-white transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 bg-[#0D0D0D]/95 px-6 pb-6 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm tracking-widest uppercase text-white/70 transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={toggleLocale}
            className="mt-4 rounded-full border border-gold/40 px-4 py-2 text-xs tracking-wider text-gold transition-all hover:bg-gold/10"
          >
            {locale === "en" ? "Italiano" : "English"}
          </button>
        </div>
      )}
    </nav>
  );
}
