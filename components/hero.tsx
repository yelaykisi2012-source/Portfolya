"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Fragment, useRef } from "react";
import { site } from "@/lib/content";
import { useLocale } from "@/lib/locale";
import { ArrowRight, ArrowUpRight } from "./icons";
import { FadeIn, Magnetic, Word } from "./motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { c, locale } = useLocale();
  const h = c.hero;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  let wordIndex = 0;

  return (
    <section
      ref={ref}
      className="relative isolate flex flex-col justify-center overflow-hidden pb-10 pt-24 sm:pt-28 lg:min-h-[100svh] lg:pt-32"
    >
      {/* atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-veil mask-radial opacity-[0.45]" />
        <div className="absolute -left-[22%] -top-[24%] h-[72vw] w-[72vw] rounded-full bg-[radial-gradient(circle,rgba(201,244,90,0.12),transparent_62%)] blur-[40px]" />
        <div className="absolute -right-[14%] top-[26%] h-[52vw] w-[52vw] rounded-full bg-[radial-gradient(circle,rgba(120,180,60,0.10),transparent_66%)]" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-b from-transparent to-ink" />
        <div className="noise absolute inset-0 opacity-[0.18] mix-blend-soft-light" />
      </div>

      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          {/* portrait card */}
          <motion.div
            style={reduce ? undefined : { y: portraitY, scale: portraitScale }}
            className="relative order-2 mx-auto w-full max-w-[400px] lg:order-1"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] border border-white/10 bg-ink-card shadow-[0_40px_120px_-50px_rgba(0,0,0,0.9)]">
              {site.photo ? (
                <Image
                  src={site.photo}
                  alt={`${site.name} — ${site.role[locale]}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 32vw"
                  className="object-cover object-top"
                />
              ) : (
                <div className="grid h-full place-items-center font-display text-6xl text-lime">
                  {site.initials}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/50 px-3 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-lime" />
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-bone">
                  {h.availability}
                </span>
              </div>
              <div className="absolute inset-x-5 bottom-5">
                <p className="font-display text-[clamp(1.35rem,2.4vw,1.8rem)] font-medium tracking-tight text-bone">
                  {site.name}
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-3">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-bone-dim">
                    {site.role[locale]}
                  </p>
                  <span className="rounded-full border border-lime/30 bg-lime/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-lime">
                    {locale === "en" ? "1+ yr" : "1+ yil"}
                  </span>
                </div>
              </div>
            </div>

            <div className="glass mt-5 w-full rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">
                  {h.now}
                </span>
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-lime" />
              </div>
              <p className="mt-2 text-[12px] leading-snug text-bone">{h.nowText}</p>
            </div>
          </motion.div>

          {/* copy */}
          <div className="order-1 lg:order-2">
            <FadeIn delay={0.05}>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[9.5px] uppercase tracking-[0.22em] text-bone-faint sm:text-[10px]">
                <span className="h-px w-8 bg-lime/60" />
                <span>{site.role[locale]}</span>
                <span className="hidden h-1 w-1 rounded-full bg-bone-faint/50 sm:block" />
                <span>{site.location[locale]}</span>
              </div>
            </FadeIn>

            <h1 className="mt-6 font-display text-[clamp(2.7rem,7.2vw,5.4rem)] font-medium leading-[0.92] tracking-tightest text-bone">
              {h.headline.lines.map((line, lineIndex) => (
                <span key={`${locale}-${lineIndex}`} className="block">
                  {line.words.map((word) => (
                    <Fragment key={word}>
                      <Word delay={0.12 + wordIndex++ * 0.05}>{word}</Word>{" "}
                    </Fragment>
                  ))}
                  {line.accent ? (
                    <Word
                      delay={0.12 + wordIndex++ * 0.05}
                      className="lime-gradient shimmer font-serif italic tracking-[-0.02em]"
                    >
                      {line.accent}
                    </Word>
                  ) : null}
                </span>
              ))}
            </h1>

            <FadeIn delay={0.5}>
              <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-bone-dim sm:text-base">
                {h.intro}
              </p>
            </FadeIn>

            <FadeIn delay={0.62}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic strength={12}>
                  <a
                    href="#work"
                    data-cursor={h.ctaWork}
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-lime px-6 py-3.5 text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.02] active:scale-[0.99]"
                  >
                    <span className="relative z-10">{h.ctaWork}</span>
                    <ArrowRight className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                    <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.55),transparent)] transition-transform duration-700 ease-premium group-hover:translate-x-full" />
                  </a>
                </Magnetic>

                <Magnetic strength={10}>
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-bone backdrop-blur-sm transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.06]"
                  >
                    {h.ctaTalk}
                    <span className="grid h-6 w-6 place-items-center rounded-full border border-white/15 transition-all duration-300 group-hover:rotate-45 group-hover:border-lime/50 group-hover:text-lime">
                      <ArrowRight className="-rotate-45" />
                    </span>
                  </a>
                </Magnetic>
              </div>
            </FadeIn>

            <FadeIn delay={0.75}>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/[0.07] pt-5 text-[11px] text-bone-faint">
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors hover:text-bone"
                >
                  GitHub
                </a>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors hover:text-bone"
                >
                  LinkedIn
                </a>
                <a
                  href={site.links.telegram}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors hover:text-bone"
                >
                  Telegram
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-lime"
                >
                  {site.email}
                  <ArrowUpRight />
                </a>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="hero-dots mt-14 h-2 w-full" aria-hidden />

        <div className="mt-6 flex items-center justify-between">
          <a
            href="#about"
            className="group flex items-center gap-3 text-bone-faint transition-colors hover:text-bone"
          >
            <span className="relative h-10 w-px overflow-hidden bg-white/15">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[float_2.6s_ease-in-out_infinite] bg-lime" />
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.24em]">{h.scroll}</span>
          </a>
          <span className="font-mono text-[10px] tracking-[0.2em] text-bone-faint">01 / 05</span>
        </div>
      </div>
    </section>
  );
}
