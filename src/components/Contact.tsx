"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <section id="contact" className="bg-[#1A1A1A] py-28 md:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <ScrollReveal>
          <p className="text-center text-xs tracking-[0.3em] uppercase text-gold/60">
            {t.contact.heading}
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-16 md:grid-cols-2">
          <ScrollReveal delay={100}>
            <div className="space-y-8">
              <div>
                <p className="text-xs tracking-widest uppercase text-white/40">
                  {t.availability.heading}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {t.availability.text}
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-gold"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
                <a
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-gold"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                  Instagram
                </a>
                <a
                  href="mailto:info@cocktailsanddreams.it"
                  className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-gold"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7l-10 7L2 7" />
                  </svg>
                  info@cocktailsanddreams.it
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                required
                type="text"
                placeholder={t.contact.name}
                className="w-full border-b border-white/10 bg-transparent px-0 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50"
              />
              <input
                required
                type="text"
                placeholder={t.contact.eventType}
                className="w-full border-b border-white/10 bg-transparent px-0 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50"
              />
              <input
                required
                type="date"
                placeholder={t.contact.date}
                className="w-full border-b border-white/10 bg-transparent px-0 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50"
              />
              <input
                required
                type="text"
                placeholder={t.contact.location}
                className="w-full border-b border-white/10 bg-transparent px-0 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50"
              />
              <textarea
                rows={4}
                placeholder={t.contact.message}
                className="w-full resize-none border-b border-white/10 bg-transparent px-0 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50"
              />
              <button
                type="submit"
                className="mt-4 w-full border border-gold bg-transparent py-3 text-sm tracking-widest uppercase text-gold transition-all hover:bg-gold hover:text-[#0D0D0D]"
              >
                {submitted ? "\u2713" : t.contact.submit}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
