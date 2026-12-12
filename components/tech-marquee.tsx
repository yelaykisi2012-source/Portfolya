"use client";

import { useLocale } from "@/lib/locale";

const tools = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "PHP",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "Vercel",
];

export function TechMarquee() {
  const { c } = useLocale();

  return (
    <section
      aria-label={c.skills.marqueeLabel}
      className="relative overflow-hidden border-y border-white/[0.07] bg-ink-soft/50 py-10 sm:py-12"
    >
      <p className="eyebrow mb-7 text-center">{c.skills.marqueeLabel}</p>

      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {tools.map((tool) => (
              <li
                key={`${copy}-${tool}`}
                className="flex items-center gap-8 pr-8 font-display text-[clamp(1.5rem,3.4vw,2.4rem)] font-medium tracking-tight text-bone/85"
              >
                {tool}
                <span aria-hidden className="text-[0.6em] text-lime">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </section>
  );
}
