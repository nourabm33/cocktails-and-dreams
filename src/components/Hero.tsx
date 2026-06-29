"use client";

import { useLanguage } from "./LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        <h1 className="font-serif text-5xl font-light tracking-wider text-white sm:text-6xl md:text-8xl animate-fade-in">
          {t.hero.title}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl animate-fade-in-delay">
          {t.hero.subtitle}
        </p>
        <a
          href="#contact"
          className="mt-4 inline-block rounded-none border border-gold bg-transparent px-8 py-3 text-sm tracking-widest uppercase text-gold transition-all hover:bg-gold hover:text-[#0D0D0D] animate-fade-in-delay-2"
        >
          {t.hero.cta}
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(212,175,55,0.6)"
          strokeWidth="2"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
