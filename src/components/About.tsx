"use client";

import { useLanguage } from "./LanguageProvider";
import ScrollReveal from "./ScrollReveal";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-[#0D0D0D] py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <ScrollReveal>
          <p className="mb-2 text-xs tracking-[0.3em] uppercase text-gold/60">
            {t.about.heading}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <blockquote className="mt-10 font-serif text-2xl italic leading-relaxed text-white/90 sm:text-3xl md:text-4xl">
            {t.about.quote}
          </blockquote>
          <p className="mt-4 text-sm tracking-widest text-gold">
            {t.about.quoteAuthor}
          </p>
        </ScrollReveal>

        <div className="mx-auto mt-16 max-w-2xl space-y-6 text-base leading-relaxed text-white/60 md:text-lg">
          <ScrollReveal delay={200}>
            <p>{t.about.p1}</p>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <p>{t.about.p2}</p>
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <p>{t.about.p3}</p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
