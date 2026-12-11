"use client";

import Image from "next/image";
import { Counter } from "./counter";
import { site } from "@/lib/content";
import { useLocale } from "@/lib/locale";
import { MaskReveal, Reveal } from "./motion";
import { SectionLabel } from "./section-label";

export function About() {
  const { c, locale } = useLocale();
  const a = c.about;

  return (
    <section id="about" className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <Reveal>
          <SectionLabel index="02">{a.label}</SectionLabel>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <MaskReveal delay={0.05}>
              <h2 className="max-w-[20ch] font-display text-[clamp(2.1rem,4.6vw,3.7rem)] font-medium leading-[1.02] tracking-[-0.035em] text-bone">
                {a.title} <span className="font-serif italic text-lime/90">{a.accent}</span>
              </h2>
            </MaskReveal>
          </div>
          <div className="lg:col-span-5 lg:pt-3">
            <Reveal delay={0.12}>
              <p className="max-w-[42ch] text-sm leading-relaxed text-bone-dim">{a.lede}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* portrait */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-[radial-gradient(circle_at_28%_18%,#1d2612,#0a0b0b_62%)]">
                <div className={`relative ${site.photo ? "aspect-square" : "aspect-[4/5]"}`}>
                  {site.photo ? (
                    <Image
                      src={site.photo}
                      alt={`Portrait of ${site.name}`}
                      fill
                      sizes="(max-width: 1024px) 90vw, 38vw"
                      className="object-cover object-center"
                    />
                  ) : (
                    <>
                      <div className="absolute inset-0 grid-veil opacity-40" />
                      <div className="noise absolute inset-0 opacity-20 mix-blend-soft-light" />
                      <div className="absolute inset-0 grid place-items-center">
                        <span className="font-display text-[clamp(4rem,9vw,7rem)] font-medium tracking-tight text-white/[0.08]">
                          {site.initials}
                        </span>
                      </div>
                    </>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/5 to-transparent" />

                  {!site.photo ? (
                    <span className="absolute left-4 top-4 h-5 w-5 border-l border-t border-lime/50" />
                  ) : null}
                  {!site.photo ? (
                    <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-ink/60 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-bone-dim backdrop-blur">
                      {a.photoLabel}
                    </span>
                  ) : null}

                  <div className="absolute inset-x-4 bottom-4">
                    <p className="font-display text-lg tracking-tight text-bone">{site.name}</p>
                    <p className="mt-0.5 text-[11.5px] text-bone-dim">{site.role[locale]}</p>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone-faint">
                <span>{a.yearsLabel}</span>
                <span>{site.location[locale]}</span>
              </div>
            </div>
          </Reveal>

          {/* story */}
          <div className="flex flex-col gap-10 lg:col-span-7">
            <div className="space-y-5">
              {a.bio.map((paragraph, index) => (
                <Reveal key={index} delay={0.08 + index * 0.06}>
                  <p className="max-w-[54ch] text-[15px] leading-[1.75] text-bone-dim sm:text-[16.5px]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.12}>
              <figure className="relative rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
                <span className="absolute left-0 top-6 h-10 w-px bg-lime sm:top-8" />
                <span className="font-serif text-2xl italic text-lime/70">&ldquo;</span>
                <blockquote className="mt-1 font-display text-lg leading-snug tracking-tight text-bone sm:text-[22px]">
                  {a.quote}
                </blockquote>
                <figcaption className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.2em] text-bone-faint">
                  {a.quoteNote}
                </figcaption>
              </figure>
            </Reveal>

            <div className="grid grid-cols-2 gap-x-6 gap-y-6">
              {a.facts.map((fact, index) => (
                <Reveal key={fact.label} delay={0.05 * index}>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">
                      {fact.label}
                    </p>
                    <p className="mt-2 text-sm text-bone">{fact.value}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-4">
                {a.stats.map((stat) => (
                  <div key={stat.label} className="bg-ink px-4 py-5 sm:px-5 sm:py-6">
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="font-display text-2xl font-medium tracking-tight text-bone sm:text-3xl">
                        <Counter to={stat.value} suffix={stat.suffix} />
                      </span>
                      <span className="mt-1.5 block text-[10.5px] leading-tight text-bone-faint">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-bone-faint">
                {a.note}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
