"use client";

import { useLanguage } from "./LanguageProvider";
import ScrollReveal from "./ScrollReveal";

interface Cocktail {
  name: string;
  price: string;
  desc: string;
  badge?: string;
  gradient: string;
}

const cocktails: Cocktail[] = [
  {
    name: "Sun Kissed",
    price: "8\u20AC",
    desc: "Sweet, but not too much.",
    badge: "NON-ALCOHOLIC",
    gradient: "from-rose-400/20 to-amber-400/20",
  },
  {
    name: "Purple Mirage",
    price: "8\u20AC",
    desc: "Drier than the first.",
    badge: "NON-ALCOHOLIC",
    gradient: "from-purple-500/20 to-pink-400/20",
  },
  {
    name: "Fig Storm",
    price: "12\u20AC",
    desc: "Thrills, pure pleasure.",
    gradient: "from-amber-500/20 to-yellow-300/20",
  },
  {
    name: "Negroni\u2019s Wife",
    price: "10\u20AC",
    desc: "Beautiful as a flower, you drive me wild.",
    gradient: "from-indigo-500/20 to-blue-400/20",
  },
  {
    name: "Daiquiri Frozen",
    price: "10\u20AC",
    desc: "To my father.",
    gradient: "from-rose-500/20 to-pink-300/20",
  },
  {
    name: "Queen G",
    price: "10\u20AC",
    desc: "Unfriendly.",
    gradient: "from-amber-400/20 to-orange-300/20",
  },
  {
    name: "Good Vibes",
    price: "10\u20AC",
    desc: "Fresh, colorful, irresistible.",
    gradient: "from-red-500/20 to-orange-400/20",
  },
  {
    name: "The Change",
    price: "12\u20AC",
    desc: "A surprise: let the bartender guide you.",
    gradient: "from-violet-500/20 to-blue-500/20",
  },
  {
    name: "American Love",
    price: "10\u20AC",
    desc: "An Americano in Ancona.",
    gradient: "from-red-600/20 to-rose-300/20",
  },
  {
    name: "Zafferoni",
    price: "12\u20AC",
    desc: "For those who want something light.",
    gradient: "from-yellow-400/20 to-amber-200/20",
  },
];

export default function Cocktails() {
  const { t } = useLanguage();

  return (
    <section id="cocktails" className="bg-[#0D0D0D] py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal>
          <p className="text-center text-xs tracking-[0.3em] uppercase text-gold/60">
            {t.cocktails.heading}
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cocktails.map((c, i) => (
            <ScrollReveal key={c.name} delay={i * 80}>
              <div className="group relative overflow-hidden rounded-sm border border-white/5 bg-[#1A1A1A] transition-all duration-500 hover:border-gold/20">
                <div
                  className={`h-48 bg-gradient-to-br ${c.gradient} flex items-center justify-center`}
                >
                  <span className="font-serif text-3xl text-white/20">
                    {c.name.charAt(0)}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-lg text-white">
                      {c.name}
                    </h3>
                    <span className="shrink-0 text-sm font-light text-gold">
                      {c.price}
                    </span>
                  </div>
                  {c.badge && (
                    <span className="mt-2 inline-block rounded-full border border-gold/30 px-2 py-0.5 text-[10px] tracking-wider text-gold/70">
                      {c.badge}
                    </span>
                  )}
                  <p className="mt-3 text-sm italic text-white/40">
                    {c.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200}>
          <div className="mt-12 text-center">
            <a
              href="#"
              className="inline-block border border-gold/40 px-8 py-3 text-sm tracking-widest uppercase text-gold transition-all hover:bg-gold/10"
            >
              {t.cocktails.viewMenu}
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
