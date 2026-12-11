"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/locale";
import { EASE, MaskReveal, Reveal } from "./motion";
import { SectionLabel } from "./section-label";

export function Experience() {
  const { c } = useLocale();
  const j = c.journey;

  return (
    <section id="experience" className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionLabel index="05">{j.label}</SectionLabel>
              </Reveal>
              <MaskReveal delay={0.06}>
                <h2 className="mt-6 max-w-[14ch] font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-medium leading-[1.03] tracking-[-0.035em] text-bone">
                  {j.title}
                </h2>
              </MaskReveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-bone-dim">{j.lede}</p>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-bone-faint">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                  {j.note}
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative">
              <motion.span
                aria-hidden
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                transition={{ duration: 1.6, ease: EASE }}
                style={{ transformOrigin: "top" }}
                className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-lime/50 via-white/10 to-transparent"
              />
              {j.entries.map((job, index) => (
                <Reveal key={`${job.company}-${index}`} delay={index * 0.06}>
                  <li className="group relative pb-12 pl-7 last:pb-0 sm:pl-10">
                    <motion.span
                      aria-hidden
                      initial={{ scale: 0.4, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="absolute left-0 top-2 h-2 w-2 -translate-x-1/2 rounded-full border border-white/30 bg-ink transition-all duration-500 group-hover:border-lime group-hover:bg-lime group-hover:shadow-[0_0_0_6px_rgba(214,255,63,0.12)]"
                    />

                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime/80">
                        {job.period}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone-faint">
                        {job.location}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-bone sm:text-2xl">
                      {job.position}
                    </h3>
                    <p className="mt-1 text-[13px] text-bone-dim">{job.company}</p>

                    <ul className="mt-4 space-y-2">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex gap-3 text-[13.5px] leading-relaxed text-bone-dim">
                          <span className="mt-[9px] h-px w-3 shrink-0 bg-white/25" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {job.achievements.length ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {job.achievements.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 rounded-full border border-lime/20 bg-lime/[0.06] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-lime/90"
                          >
                            <span className="h-1 w-1 rounded-full bg-lime" />
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
