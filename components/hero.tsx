"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Fragment, useRef } from "react";
import { site } from "@/lib/content";
import { useLocale } from "@/lib/locale";
import { ArrowRight } from "./icons";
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
  const orbY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const orbOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);
  const driftX = useSpring(0, { stiffness: 45, damping: 18, mass: 0.6 });
  const driftY = useSpring(0, { stiffness: 45, damping: 18, mass: 0.6 });

  const moveVisual = (event: React.PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    driftX.set((event.clientX / window.innerWidth - 0.5) * 26);
    driftY.set((event.clientY / window.innerHeight - 0.5) * 18);
  };

  let wordIndex = 0;

  return (
    <section
      ref={ref}
      onPointerMove={moveVisual}
      onPointerLeave={() => {
        driftX.set(0);
        driftY.set(0);
      }}
      className="relative isolate overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-32 lg:min-h-[100svh] lg:pt-36"
    >
      {/* atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-veil mask-radial opacity-[0.55]" />
        <div className="absolute -left-[18%] -top-[20%] h-[70vw] w-[70vw] rounded-full bg-[radial-gradient(circle,rgba(214,255,63,0.13),transparent_62%)] blur-[30px]" />
        <div className="absolute -right-[10%] top-[18%] h-[48vw] w-[48vw] rounded-full bg-[radial-gradient(circle,rgba(140,255,120,0.08),transparent_65%)]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-ink" />
        <div className="noise absolute inset-0 opacity-[0.16] mix-blend-soft-light" />
      </div>

      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
          <div>
            <FadeIn delay={0.05}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-lime/25 bg-lime/[0.07] py-2 pl-2.5 pr-4">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime/60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-lime-bright sm:text-[10px]">
                    {h.availability}
                  </span>
                </span>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint sm:inline">
                  {site.location[locale]}
                </span>
              </div>
            </FadeIn>

            <h1 className="mt-7 font-display text-[clamp(2.65rem,7.4vw,5.6rem)] font-medium leading-[0.93] tracking-tightest text-bone">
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
              <p className="mt-7 max-w-[46ch] text-[15px] leading-relaxed text-bone-dim sm:text-base">
                {h.intro}
              </p>
            </FadeIn>

            <FadeIn delay={0.62}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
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
              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/[0.07] pt-5 text-[11px] text-bone-faint">
                <a href={site.links.github} target="_blank" rel="noreferrer noopener" className="transition-colors hover:text-bone">
                  GitHub
                </a>
                <a href={site.links.linkedin} target="_blank" rel="noreferrer noopener" className="transition-colors hover:text-bone">
                  LinkedIn
                </a>
                <a href={site.links.telegram} target="_blank" rel="noreferrer noopener" className="transition-colors hover:text-bone">
                  Telegram
                </a>
                <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.2em] sm:block">
                  {site.role[locale]}
                </span>
              </div>
            </FadeIn>
          </div>

          {/* abstract visual */}
          <motion.div
            style={reduce ? undefined : { y: orbY, opacity: orbOpacity }}
            className="relative mx-auto w-full max-w-[420px] sm:max-w-[500px] lg:max-w-[560px] lg:pl-6 lg:pr-6"
          >
            <motion.div
              style={reduce ? undefined : { x: driftX, y: driftY }}
              className="relative aspect-square"
            >
              <div aria-hidden className="pointer-events-none absolute inset-0">
                {[
                  { left: "6%", top: "18%", delay: "0s" },
                  { left: "88%", top: "12%", delay: "-1.6s" },
                  { left: "78%", top: "76%", delay: "-3.2s" },
                  { left: "14%", top: "68%", delay: "-4.8s" },
                  { left: "48%", top: "4%", delay: "-2.4s" },
                ].map((dot) => (
                  <span
                    key={`${dot.left}-${dot.top}`}
                    style={{ left: dot.left, top: dot.top, animationDelay: dot.delay }}
                    className="absolute h-1 w-1 animate-float rounded-full bg-lime/70 shadow-[0_0_12px_3px_rgba(214,255,63,0.25)]"
                  />
                ))}
              </div>
              <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_45%_40%,rgba(214,255,63,0.28),rgba(80,120,20,0.06)_55%,transparent_72%)] blur-2xl" />

              <motion.div
                initial={reduce ? undefined : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full w-full"
              >
                <div className="absolute inset-[7%] animate-spin-slow rounded-full border border-dashed border-white/[0.12]" />
                <div className="absolute inset-[3%] rounded-full border border-white/[0.06]" />
                <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-lime/80 shadow-[0_0_24px_6px_rgba(214,255,63,0.35)]" />

                <div
                  className="absolute inset-[4%] overflow-hidden rounded-full"
                  style={{
                    WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 60%, transparent 76%)",
                    maskImage: "radial-gradient(circle at 50% 50%, #000 60%, transparent 76%)",
                  }}
                >
                  <Image
                    src="/images/hero-orb.jpg"
                    alt="Abstract chrome form lit with electric lime light"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 46vw"
                    className="animate-float object-cover"
                  />
                </div>

                <div className="absolute -inset-[2%] rounded-full bg-[conic-gradient(from_140deg,transparent_0deg,rgba(214,255,63,0.22)_40deg,transparent_110deg,transparent_240deg,rgba(255,255,255,0.12)_300deg,transparent_360deg)] opacity-70 blur-[1px]" />
              </motion.div>

              <div className="glass absolute left-0 top-[16%] rounded-full px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-bone-dim animate-float [animation-delay:-2s]">
                TypeScript
              </div>
              <div className="glass absolute right-[2%] top-[34%] rounded-full px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-bone-dim animate-float [animation-delay:-4s]">
                Next.js
              </div>

              <motion.div
                initial={reduce ? undefined : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="glass absolute -bottom-2 left-0 w-[220px] rounded-2xl p-4 sm:left-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">
                    {h.now}
                  </span>
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-lime" />
                </div>
                <p className="mt-2 text-[12.5px] leading-snug text-bone">{h.nowText}</p>
                <div className="mt-3 flex items-end gap-1">
                  {[30, 46, 38, 62, 54, 78, 68, 92].map((height, index) => (
                    <span
                      key={index}
                      style={{ height: `${height * 0.22}px` }}
                      className={`w-full rounded-sm ${index > 5 ? "bg-lime/80" : "bg-white/15"}`}
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-16 flex items-center justify-between sm:mt-20">
          <a href="#about" className="group flex items-center gap-3 text-bone-faint transition-colors hover:text-bone">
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
