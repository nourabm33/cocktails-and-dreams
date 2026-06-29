"use client";

import { useLanguage } from "./LanguageProvider";
import ScrollReveal from "./ScrollReveal";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="bg-[#1A1A1A] py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-6">
        <ScrollReveal>
          <p className="text-center text-xs tracking-[0.3em] uppercase text-gold/60">
            {t.experience.heading}
          </p>
        </ScrollReveal>

        <div className="relative mt-16">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gold/10 md:left-1/2" />

          {t.experience.steps.map((step, i) => {
            const isLeft = i % 2 === 0;
            return (
              <ScrollReveal key={step.num} delay={i * 120}>
                <div
                  className={`relative mb-12 flex items-center gap-6 pl-14 md:pl-0 ${
                    isLeft
                      ? "md:flex-row md:text-right"
                      : "md:flex-row-reverse md:text-left"
                  }`}
                >
                  <div
                    className={`hidden flex-1 md:block ${isLeft ? "md:pr-12" : "md:pl-12"}`}
                  >
                    <span className="block font-serif text-3xl text-gold/20">
                      {step.num}
                    </span>
                    <h3 className="mt-1 font-serif text-xl text-white/80">
                      {step.title}
                    </h3>
                  </div>

                  <div className="absolute left-4 h-4 w-4 rounded-full border-2 border-gold bg-[#1A1A1A] md:static md:shrink-0" />

                  <div className="flex-1 md:hidden">
                    <span className="block font-serif text-2xl text-gold/20">
                      {step.num}
                    </span>
                    <h3 className="mt-1 font-serif text-lg text-white/80">
                      {step.title}
                    </h3>
                  </div>

                  <div
                    className={`hidden flex-1 md:block ${isLeft ? "md:pl-12" : "md:pr-12"}`}
                  />
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
