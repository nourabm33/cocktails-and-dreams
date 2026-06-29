"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import ScrollReveal from "./ScrollReveal";

const galleryItems = [
  { gradient: "from-amber-600/30 to-orange-400/30", label: "Cocktail Artistry" },
  { gradient: "from-rose-600/30 to-pink-400/30", label: "Live Preparation" },
  { gradient: "from-blue-600/30 to-indigo-400/30", label: "Event Setup" },
  { gradient: "from-emerald-600/30 to-teal-400/30", label: "Garnish Details" },
  { gradient: "from-purple-600/30 to-violet-400/30", label: "Fire Effects" },
  { gradient: "from-yellow-600/30 to-amber-300/30", label: "Premium Service" },
];

export default function Gallery() {
  const { t } = useLanguage();
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="bg-[#0D0D0D] py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <p className="text-center text-xs tracking-[0.3em] uppercase text-gold/60">
            {t.gallery.heading}
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <button
                onClick={() => setLightbox(i)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-sm"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-700 group-hover:scale-110`}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="font-serif text-lg text-white">
                    {item.label}
                  </span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className={`relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-sm bg-gradient-to-br ${galleryItems[lightbox].gradient}`}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif text-3xl text-white/60">
                {galleryItems[lightbox].label}
              </span>
            </div>
          </div>
          <button
            className="absolute right-6 top-6 text-white/60 transition-colors hover:text-white"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
